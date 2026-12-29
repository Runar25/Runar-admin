// supabase/functions/elevenlabs-static/index.ts
// Admin only — generuje statické audio pro runu a ukládá do Storage
// Deploy: supabase functions deploy elevenlabs-static --no-verify-jwt   (admina ověřuje funkce sama)
// Používá service_role pro zápis do runar_static_audio a Storage

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "npm:@supabase/supabase-js@2.117.3"
import { logVoice, fetchQuota, saveQuota, brzdaHlasu } from "../_shared/voice_usage.ts"
// ID hlasu, modely a nastavení hlasu: JEDINÉ místo je _shared/el_voice.ts (2026-10-11) — dřív tu stály vlastní kopie včetně
// nepoužitého ID pro IS s jinou hodnotou (důvod tam).
import { EL_VOICE_ID, EL_VOICE_SETTINGS, elModel, kredityHlasu } from "../_shared/el_voice.ts"
import { SERVER_KLIC } from "../_shared/klic.ts";   // serverový klíč Supabase z jednoho místa (2026-11-01)
import { ADMIN_EMAILS } from "../_shared/admini.ts";   // seznam adminů na jednom místě (2026-10-22, DECISIONS 2026-10-22 (5))

const EL_API_KEY     = Deno.env.get('ELEVENLABS_API_KEY')
const SB_URL       = Deno.env.get('SUPABASE_URL')
const SB_KEY       = SERVER_KLIC
// Brzda kreditů ElevenLabs: brzdaHlasu v _shared/voice_usage.ts (2026-10-11, DECISIONS (48)) — do té doby VOICE_SAFE_SHARE 0,7 tady.

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })

  try {
    if (!EL_API_KEY)  throw new Error('ELEVENLABS_API_KEY not set')
    if (!SB_URL)      throw new Error('SUPABASE_URL not set')
    if (!SB_KEY)      throw new Error('Supabase server key not set')

    // ── Admin only — enforced here, not just claimed in a comment (was: not at all). ──
    // This tool spends the ElevenLabs key and overwrites shared Collection audio; a public
    // caller must not reach it. Verified against the real user JWT, same as claude-proxy.
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return new Response(JSON.stringify({ error: 'unauthorized' }),
      { status: 401, headers: { ...cors, 'Content-Type': 'application/json' } })
    const authClient = createClient(SB_URL, SB_KEY)
    const { data: { user: caller } } = await authClient.auth.getUser(authHeader.replace('Bearer ', ''))
    if (!caller?.email || !ADMIN_EMAILS.includes(caller.email.toLowerCase()))
      return new Response(JSON.stringify({ error: 'forbidden' }),
        { status: 403, headers: { ...cors, 'Content-Type': 'application/json' } })

    const body = await req.json()
    // ── Smazání verze (2026-11-01): shrine ✕ DELETE mazal soubor hlasu z klienta, ale úložiště klientovi mazat nedovolí (žádná
    // politika) a chyba se tiše spolkla → u Dagazu zůstaly dva soubory bez řádku. Teď maže server: napřed soubor, pak řádek.
    if (body.delete_id !== undefined) {
      if (typeof body.delete_id !== 'string' || !/^[0-9a-f-]{36}$/.test(body.delete_id)) throw new Error('delete_id invalid')
      const db = createClient(SB_URL, SB_KEY)
      const { data: row, error: rErr } = await db.from('runar_static_audio').select('id, audio_url').eq('id', body.delete_id).maybeSingle()
      if (rErr) throw new Error(rErr.message)
      if (!row) throw new Error('version not found')
      const cesta = String(row.audio_url || '').split('?')[0].split('/runar-audio/')[1] || ''
      if (cesta) {
        const { error: sErr } = await db.storage.from('runar-audio').remove([cesta])
        if (sErr) throw new Error('storage: ' + sErr.message)
      }
      const { error: dErr } = await db.from('runar_static_audio').delete().eq('id', row.id)
      if (dErr) throw new Error(dErr.message)
      return new Response(JSON.stringify({ ok: true, deleted: row.id, file: cesta || null }),
        { status: 200, headers: { ...cors, 'Content-Type': 'application/json' } })
    }
    const { text, rune_name, rune_glyph, lang, version, audio_b64 } = body

    if (!text)       throw new Error('text is required')
    if (typeof text !== 'string' || text.length > 3000) throw new Error('text too long')
    if (!rune_name)  throw new Error('rune_name is required')
    if (!rune_glyph) throw new Error('rune_glyph is required')
    if (!lang)       throw new Error('lang is required')
    if (!version)    throw new Error('version is required')

    const resolvedVoiceId = EL_VOICE_ID       // týž hlas pro oba jazyky — eleven_v3 islandštinu pozná z textu
    const resolvedModel   = elModel(lang)     // rozhoduje server, klientovi se nevěří

    // ── mp3 z náhledu (2026-10-31, owner „shrine opravit“) ──
    // Shrine pustí náhled přes elevenlabs-proxy (zaplacený a zapsaný v evidenci tam) a při uložení pošle jeho mp3. Dřív se tady hlas
    // generoval znovu → ElevenLabs 2× za každé audio Kolekce. S náhledem se ElevenLabs nevolá, brzda ani evidence se nepočítají podruhé.
    // Jen admin (výš); bez audio_b64 jako dřív. Kontrola: rozumná velikost a hlavička MP3 (ID3 nebo rámec 0xFFEx).
    let nahled: Uint8Array | null = null
    if (audio_b64 !== undefined) {
      if (typeof audio_b64 !== 'string' || audio_b64.length > 8_000_000) throw new Error('audio_b64 invalid')
      const bin = atob(audio_b64)
      nahled = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i++) nahled[i] = bin.charCodeAt(i)
      const id3 = nahled[0] === 0x49 && nahled[1] === 0x44 && nahled[2] === 0x33
      const ramec = nahled[0] === 0xff && (nahled[1] & 0xe0) === 0xe0
      if (nahled.length < 1000 || !(id3 || ramec)) throw new Error('audio_b64 is not mp3')
    }

    // Brzda kreditů (2026-10-11, DECISIONS (48)): audio Kolekce bere z téže kvóty jako hlas ve čtení — táž brzda jako elevenlabs-proxy
    // (převod se smí vyčerpat, dobití ne; pravidlo v _shared/voice_usage.ts). Stav nezjištěn = pustit (fail open).
    if (!nahled) {   // s mp3 z náhledu se ElevenLabs nevolá — brzda jen tam, kde se platí
    const kvota = await fetchQuota(EL_API_KEY)
    const brzda = brzdaHlasu(kvota, kredityHlasu(resolvedModel, text.length))
    if (!brzda.pustit) {
      await saveQuota(createClient(SB_URL, SB_KEY), kvota!, 'brake')   // každé zastavení brzdou = snímek (48)
      return new Response(JSON.stringify({ error: 'voice_quota_rest', used: brzda.spotreba, safe: brzda.hladina }),
        { status: 429, headers: { ...cors, 'Content-Type': 'application/json' } })
    }
    }

    // 1. Generuj audio přes ElevenLabs — jen když náhled nepřišel
    let audioBuffer: ArrayBuffer | Uint8Array
    const sb = createClient(SB_URL, SB_KEY)
    if (nahled) {
      audioBuffer = nahled
    } else {
    const elRes = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${resolvedVoiceId}/stream`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': EL_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: resolvedModel,
          voice_settings: EL_VOICE_SETTINGS,
        }),
        signal: AbortSignal.timeout(120000),
      }
    )

    if (!elRes.ok) {
      const err = await elRes.text()
      throw new Error(`ElevenLabs ${elRes.status}: ${err}`)
    }

    audioBuffer = await elRes.arrayBuffer()
    // Evidence hlasu (2026-09-25): i statické audio stojí znaky ElevenLabs — zapsat hned po vygenerování, ne až po
    // uložení (když Storage selže, znaky už jsou zaplacené). user_id = admin, který generoval.
    await logVoice(sb, { user_id: caller.id, source: 'static', lang: lang === 'is' ? 'is' : 'en', model: resolvedModel, chars: text.length })
    }

    // 2. Ulož audio do Supabase Storage
    const fileName = `static/${lang}/${rune_name.toLowerCase()}_${version}.mp3`

    const { error: uploadError } = await sb.storage
      .from('runar-audio')
      .upload(fileName, audioBuffer, {
        contentType: 'audio/mpeg',
        upsert: true,  // přepíše existující
        // 2026-10-22 (owner „4. b“, DECISIONS 2026-10-22 (7)): rok v prohlížeči místo výchozí hodiny — Supabase Free přetažen na egressu
        // a každé přehrání stahovalo celý soubor znovu. Bezpečné, protože URL níž nese otisk času nahrání.
        cacheControl: '31536000',
      })

    if (uploadError) throw new Error(`Storage upload failed: ${uploadError.message}`)

    // 3. Získej public URL
    const { data: urlData } = sb.storage
      .from('runar-audio')
      .getPublicUrl(fileName)

    // ?v=<čas nahrání>: upsert přepíše soubor pod TÝMŽ jménem (stejná verze) — bez otisku by prohlížeč s rokem v cache hrál starý zvuk.
    const audioUrl = urlData.publicUrl + '?v=' + Date.now()

    // 4. Ulož záznam do runar_static_audio
    const { error: dbError } = await sb
      .from('runar_static_audio')
      .upsert({
        rune_name,
        rune_glyph,
        lang,
        version,
        text,
        audio_url: audioUrl,
        ready: true,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'rune_name,lang,version',
      })

    if (dbError) throw new Error(`DB insert failed: ${dbError.message}`)

    return new Response(
      JSON.stringify({ success: true, audio_url: audioUrl, version }),
      { headers: { ...cors, 'Content-Type': 'application/json' } }
    )

  } catch (e) {
    console.error('elevenlabs-static error:', e.message)
    return new Response(
      JSON.stringify({ error: e.message }),
      { status: 400, headers: { ...cors, 'Content-Type': 'application/json' } }
    )
  }
})