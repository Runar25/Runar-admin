// Supabase Edge Function: elevenlabs-proxy
// Real-time TTS — returns base64 audio blob + word start times of the reading (casy, 2026-12-19; _shared/voice_casy.ts).
// Hlas patří ke čtení (2026-10-11, DECISIONS (61)): reading_id (text z deníku, audio se uloží, další přehrání zdarma) · podpis
// neuloženého čtení z claude-proxy (_shared/voice_ticket.ts) · admin text (Teach ve shrine). Každé čtení zazní jednou.
// Rate limit: 5 req/min per logged-in user (anonymous is rejected with 401 — 2026-10-09: „or IP for anonymous“ pryč, neplatilo)
// Deploy: supabase functions deploy elevenlabs-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";
import { logVoice, denniSnimek, fetchQuota, saveQuota, brzdaHlasu } from "../_shared/voice_usage.ts";
// ID hlasu, modely a nastavení hlasu: JEDINÉ místo je _shared/el_voice.ts (2026-10-11) — dřív tu stály vlastní kopie (důvod tam).
import { EL_VOICE_ID, EL_VOICE_SETTINGS, elModel, kredityHlasu } from "../_shared/el_voice.ts";
import { textKHlasu, normalizuj } from "../_shared/voice_ticket.ts";
import { SERVER_KLIC, overServer } from "../_shared/klic.ts";   // klíč a podpis hlasu z jednoho místa (2026-11-01)
import { prihlaseniNejde } from "../_shared/prihlaseni.ts";
import { hlasovyText, HLAS_REZIE_MODEL } from "../_shared/voice_direction.ts";   // recept hlasu výkladu (2026-10-29, owner „R3 zní dobře pro výklad“)
import { ADMIN_EMAILS } from "../_shared/admini.ts";   // seznam adminů na jednom místě (2026-10-22, DECISIONS 2026-10-22 (5))
import { casySlov, bajtyZBase64 } from "../_shared/voice_casy.ts";   // časy slov hlasu pro výklad (2026-12-19, owner „ano, zapni ukládání časů“)

const EL_API_KEY     = Deno.env.get("ELEVENLABS_API_KEY");

// Měsíční strop 5 pro všechny (od 2026-09-11) ZRUŠEN 2026-10-11 — byl to ownerův pokyn pro testery, omylem pro všechny (DECISIONS
// 2026-10-11 (49)); owner: „žádný měsíční strop 5 hlasů není!!!“. Hlas teď drží ČTENÍ: jednou ke každému čtení, a čtení drží jednotky
// tarifu (DECISIONS 2026-10-11 (61), níž „K čemu hlas patří“).
// Testeři (is_tester) 15 hlasů měsíčně, dokud jedeme Starter — ZRCADLÍ v2/runar-config.js VOICE_MONTHLY_LIMIT_TESTER (důvod tam; owner
// 2026-10-11, BACKLOG část 43). Shodu hlídá scripts/verify_monthly_limits.js. Hladinu kvóty VOICE_SAFE_SHARE 2026-10-11 nahradila brzda
// kreditů (brzdaHlasu v _shared/voice_usage.ts, DECISIONS (48)).
const VOICE_MONTHLY_LIMIT_TESTER = 15;
// Admin smí nechat přečíst text bez čtení — Teach ve shrine (text tam upravuje ručně, podpis mít nemůže). Seznam: _shared/admini.ts.
// Úložiště hlasu uložených čtení — soukromé (sql/2026-10-11_hlas_ke_cteni.sql); přehrání přes podepsaný odkaz na hodinu.
const BUCKET = "reading-voice";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function monthKey(d = new Date()): string { return d.toISOString().slice(0, 7); }

const cors = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors, "Content-Type": "application/json" } });

function sb() {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    SERVER_KLIC,
  );
}

// 2026-10-13 (owner „ano udělej“, DECISIONS 2026-10-13 (6)): ElevenLabs drží v historii našeho účtu text i zvuk každého vygenerování
// (enable_logging je výchozí, vypnout smí jen Enterprise — ověřeno v jejich dokumentaci 2026-10-12) a smazání účtu v Rúnaru tam
// nedosáhne. Po vygenerování proto položku smažeme. Odpověď streamu id položky nenese → hledá se v posledních položkách našeho hlasu
// podle textu; nenajde-li se ani na třetí pokus, jen se zaloguje (položka pak zůstane, jak tomu bylo dosud).
// 2026-10-14: první skutečný hlas (14. 10. 08:25:56 UTC) v historii ZŮSTAL — log „EL history item not found“ po 3 pokusech za ~5 s;
// výpis prošel, klíč historii číst smí. Jestli položka ještě nebyla zapsaná, nebo nesouhlasil text (posíláme ho normalizovaný), log
// nerozliší → teď se hledá podle request_id (hlavička `request-id`, kterou ElevenLabs vrací pro navazování požadavků; položka historie
// ho nese), text je záloha (normalizovaný na obou stranách), a čeká se ~50 s (na pozadí, čtenář nečeká). Bez „nejnovější položky
// našeho hlasu“ jako zálohy: smazala by i ownerův pokus na webu ElevenLabs. Log říká, čím se našlo, nebo co bylo vidět (počty, ne text).
const CEKANI_HISTORIE_MS = [2000, 3000, 5000, 8000, 12000, 20000];
// Výsledek každého mazání do ops_events (kind „purge“, job el_history — registr MAZANI v _shared/ops_souhrn.ts), 2026-10-16, owner:
// „chci vždy potvrzení … kde a co smazala. musíme mít kontroly!“ Hlídání ohlásí selhání, ranní souhrn počet. Jen výsledek a kód chyby,
// žádný text čtení. Zápis nesmí hlas nikdy shodit.
// Selhání nese req a od (2026-12-29): podle nich to ranní běh ops-watch zkusí znovu (_shared/el_history.ts) — do té doby se nezkusilo nikdy.
async function hlasMazani(ok: boolean, chyba?: string, kde?: { req: string | null; od: number }): Promise<void> {
  try {
    const { error } = await sb().from("ops_events").insert({ kind: "purge",
      detail: ok ? { job: "el_history", ok: true, deleted: 1 } : { job: "el_history", ok: false, deleted: 0, error: chyba ?? "unknown", ...(kde ?? {}) } });
    if (error) console.error("ops_events purge insert failed:", error.message);
  } catch (e) { console.error("ops_events purge insert failed:", (e as Error).message); }
}
// Hlas selhal (2026-12-29): do té doby o tom věděl jen člověk, který viděl „zkus to později“, a log, který stroj nečte — hlas mohl být
// týden rozbitý bez jediného upozornění. ops-watch z toho pozná poruchu (stav „voice“ v _shared/ops_souhrn.ts). Jen místo a kód, žádný text.
function hlasChyba(stage: string, status?: number): void {
  const zapis = sb().from("ops_events").insert({ kind: "voice_error", detail: { stage, status: status ?? null } })
    .then(({ error }: { error: { message: string } | null }) => { if (error) console.error("ops_events insert failed:", error.message); });
  // deno-lint-ignore no-explicit-any
  const er = (globalThis as any).EdgeRuntime;
  if (er?.waitUntil) er.waitUntil(zapis);
}
async function smazHistorii(text: string, odUnix: number, reqId: string | null): Promise<void> {
  const hlavicky = { "xi-api-key": EL_API_KEY! };
  let videno = 0;
  const kde = { req: reqId, od: odUnix };
  try {
    for (let pokus = 0; pokus <= CEKANI_HISTORIE_MS.length; pokus++) {
      const r = await fetch(`https://api.elevenlabs.io/v1/history?voice_id=${EL_VOICE_ID}&date_after_unix=${odUnix}&page_size=50`,
        { headers: hlavicky, signal: AbortSignal.timeout(15000) });
      if (!r.ok) { console.warn(`EL history list ${r.status}: ${(await r.text()).slice(0, 200)}`); await hlasMazani(false, "list " + r.status, kde); return; }
      const d: any = await r.json();
      const pol: any[] = d?.history || [];
      videno = pol.length;
      const podleId = reqId ? pol.find((h) => h?.request_id === reqId) : undefined;
      const naj = podleId || pol.find((h) => normalizuj(h?.text ?? "") === normalizuj(text));
      if (naj?.history_item_id) {
        const del = await fetch(`https://api.elevenlabs.io/v1/history/${naj.history_item_id}`, { method: "DELETE", headers: hlavicky, signal: AbortSignal.timeout(15000) });
        if (!del.ok) { console.warn(`EL history delete ${del.status}: ${(await del.text()).slice(0, 200)}`); await hlasMazani(false, "delete " + del.status, kde); }
        else { console.log(`EL history deleted (match: ${podleId ? "request_id" : "text"}, try ${pokus + 1})`); await hlasMazani(true); }
        return;
      }
      if (pokus < CEKANI_HISTORIE_MS.length) await new Promise((ok) => setTimeout(ok, CEKANI_HISTORIE_MS[pokus]));
    }
    console.warn(`EL history item not found — left in history (request-id ${reqId ? "present" : "missing"}, items of our voice since start: ${videno})`);
    await hlasMazani(false, "not_found", kde);
  } catch (e) {
    console.warn("EL history cleanup failed:", (e as Error).message);
    await hlasMazani(false, "exception", kde);
  }
}

const ZAMEK_VISI_MS = 600000;   // zámek hlasu bez souboru starší než tohle už nikdo nedodělá (funkce běží nejvýš minuty)

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")    return json({ error: "Method not allowed" }, 405);

  // Pro `catch` na konci (2026-12-29): kdo se ptá a zámek, který ještě nemá svůj hlas. Pád mezi zámkem a hlasem dřív zámek nechal ležet
  // a čtení už nikdy nepromluvilo („voice_used“).
  let kdo: string | null = null;
  let vraceni: (() => Promise<void>) | null = null;

  try {
    if (!EL_API_KEY) return json({ error: "ELEVENLABS_API_KEY not set" }, 500);

    // ── Auth (required — anonymous gets 401 below; until 2026-10-09 this said „optional“) ──
    const authHeader = req.headers.get("Authorization");
    let userId: string | null = null;
    let email = "";

    if (authHeader) {
      const { data: { user }, error: uErr } = await sb().auth.getUser(authHeader.replace("Bearer ", ""));
      if (!user && prihlaseniNejde(uErr)) { console.error("auth unavailable:", uErr?.message); return json({ error: "voice_unavailable" }, 503); }
      if (user) { userId = user.id; email = (user.email ?? "").toLowerCase(); }
    }

    // SECURITY: require a logged-in user. Visitor has only the static Rune Collection,
    // no live voice -> anonymous is rejected here before any ElevenLabs cost.
    if (!userId) return json({ error: "unauthorized" }, 401);
    kdo = userId;

    // ── Rate limit: 5 req/60s per user ──
    const rlKey = `elevenlabs:user:${userId}`;
    const { data: allowed, error: rlErr } = await sb().rpc("check_rate_limit", {
      p_key:            rlKey,
      p_window_seconds: 60,
      p_max_requests:   5,
    });
    if (rlErr) {   // výpadek databáze, ne spěch člověka (2026-12-31)
      console.error("rate limit check failed:", rlErr.message); hlasChyba("rate_limit");
      return json({ error: "voice_unavailable" }, 503);
    }
    if (!allowed) {
      return json({ error: "rate_limited", message: "Too many requests. Please wait a moment." }, 429);
    }

    // ── Parse body ──
    const body = await req.json().catch(() => ({}));
    const { reading_id, ticket, voice_text } = body ?? {};
    let lang: string = body?.lang === "is" ? "is" : "en";

    // ── K čemu hlas patří (2026-10-11, DECISIONS (61)) ──
    // Do té doby se přečetl JAKÝKOLI text do 3 000 znaků, 5× za minutu — „jedno čtení = jeden hlas“ hlídalo jen tlačítko v prohlížeči
    // a kdo poslal požadavek sám, spálil 6 000 kreditů ElevenLabs za minutu. Teď:
    //   1) uložené čtení: text z deníku (bez řádku ✦, jako appka), jednou; audio se uloží a další přehrání je zdarma,
    //   2) neuložené čtení: podpis z claude-proxy — přesně ten text, tomu uživateli, jednou,
    //   3) admin: text bez čtení (Teach ve shrine),
    //   jinak nic.
    let text: string | null = null;
    let zamek: string | null = null;    // id ve voice_tickets: „tohle už jednou zaznělo“ (admin bez zámku)
    let ulozit: string | null = null;   // cesta audia v úložišti (jen uložené čtení)
    if (typeof reading_id === "string" && UUID.test(reading_id)) {
      const { data: r } = await sb().from("readings")
        .select("id, lang, area, short_text, deep_text").eq("id", reading_id).eq("user_id", userId).maybeSingle();
      if (r) {
        // Zakládací Norny se nečtou nahlas — textový rituál, jeho bezplatnost stojí na tom, že se hlas nekoná (runar-reading.js).
        // Do 2026-10-11 to hlídalo jen skryté tlačítko („EL proxy o typu čtení neví“).
        const { data: pf } = await sb().from("user_profiles").select("founding_reading_id").eq("id", userId).maybeSingle();
        if (pf?.founding_reading_id === r.id) return json({ error: "voice_not_offered" }, 403);
        zamek  = "r:" + r.id;
        ulozit = `${userId}/${r.id}.mp3`;
        lang   = r.lang === "is" ? "is" : "en";
        text   = normalizuj(textKHlasu(r.area === "spread" ? r.deep_text : r.short_text));
        // select("*"), ne seznam sloupců: sloupec casy (sql/2026-12-19_casy_hlasu.sql) nemusí ještě existovat — s jeho jménem by dotaz
        // bez něj selhal, uz by bylo prázdné a uložený hlas by se přestal pouštět („voice_used“).
        const { data: uz } = await sb().from("voice_tickets").select("*").eq("id", zamek).maybeSingle();
        if (uz) {
          // Už jednou zaznělo → pustit uložené (ElevenLabs nic nestojí, nic se nepočítá). Časy slov jdou s ním, jsou-li uložené.
          // Ztracený hlas (2027-01-01) se vyrobí znovu: soubor v úložišti chybí (třeba po obnově databáze ze zálohy, zvuky v ní nejsou),
          // nebo platforma funkci utnula mezi zámkem a hlasem. Do té doby navždy „už zaznělo“, i když ho člověk neslyšel.
          let ztraceny = false;
          if (uz.path) {
            const { data: u, error: sErr } = await sb().storage.from(BUCKET).createSignedUrl(uz.path, 3600);
            if (u?.signedUrl) return json({ audio_url: u.signedUrl, stored: true, casy: Array.isArray(uz.casy) ? uz.casy : undefined });
            ztraceny = /not.?found/i.test(sErr?.message || "");
            if (!ztraceny) { console.error("voice sign failed:", sErr?.message); hlasChyba("store"); return json({ error: "voice_failed" }, 503); }   // výpadek úložiště, hlas tam je
          } else if (Date.now() - Date.parse(uz.created_at) > ZAMEK_VISI_MS) {
            // Zámek bez souboru: hlas zazněl a jen se neuložil (je v evidenci voice_usage), nebo nikdy nevznikl.
            const { data: zazneni, error: zazErr } = await sb().from("voice_usage").select("id").eq("user_id", userId)
              .gte("created_at", uz.created_at).lte("created_at", new Date(Date.parse(uz.created_at) + ZAMEK_VISI_MS).toISOString()).limit(1);
            ztraceny = !zazErr && !zazneni?.length;
          }
          if (!ztraceny) return json({ error: "voice_used" }, 409);
          // created_at: dvě ťuknutí naráz — druhé už nesmaže nový zámek prvního
          await sb().from("voice_tickets").delete().eq("id", zamek).eq("created_at", uz.created_at);
        }
      }
    }
    if (text === null && ticket) {
      const vt = typeof voice_text === "string" ? voice_text : "";
      const nonce = await overServer(ticket, userId, vt);
      if (!nonce) return json({ error: "voice_unbound" }, 403);
      zamek = "t:" + nonce;
      text  = normalizuj(vt);
    }
    if (text === null && ADMIN_EMAILS.includes(email) && typeof body?.text === "string") text = body.text;
    if (text === null) return json({ error: "voice_unbound" }, 403);
    if (!text) return json({ error: "text is required" }, 400);
    // Text is billed per character — clamp it. Longest legit narration (Yggdrasil) ~1661.
    if (text.length > 3000) return json({ error: "text too long" }, 400);

    // ── Měsíční strop — jen testeři (15, dokud jedeme Starter) ──
    // Čtené PŘED voláním ElevenLabs: když je vyčerpáno, nesmí se nic zaplatit. Započítává se až PO úspěšné odpovědi (níž) — když
    // ElevenLabs spadne, tester nemá přijít o hlas kvůli cizí chybě. Počítadlo se vede všem (statistika), strop jen testerům.
    const vKey = monthKey();
    const { data: vprof } = await sb()
      .from("user_profiles").select("voice_month_key, voice_month_count, is_tester")
      .eq("id", userId).maybeSingle();
    const vUsed = vprof?.voice_month_key === vKey ? (vprof?.voice_month_count ?? 0) : 0;
    if (vprof?.is_tester && vUsed >= VOICE_MONTHLY_LIMIT_TESTER) {
      return json({ error: "voice_monthly_limit", used: vUsed, limit: VOICE_MONTHLY_LIMIT_TESTER }, 429);
    }

    // lang determines model — NEVER trust frontend for voice/model selection. Model je potřeba už pro brzdu (kredity na znak).
    const resolvedModel = elModel(lang);

    // ── Zámek „jednou“ — PŘED režií i voláním ElevenLabs: dvě souběžná ťuknutí nezaplatí hlas ani režii dvakrát (režie byla do
    // 2026-11-23 před zámkem). Selže-li ElevenLabs níž, zámek se
    // smaže (člověk o hlas nepřijde kvůli cizí chybě). Bez tabulky voice_tickets (SQL nespuštěno) radši nic než hlas bez hlídání.
    if (zamek) {
      const { error: zErr } = await sb().from("voice_tickets").insert({ id: zamek, user_id: userId });
      if (zErr) {
        if (zErr.code === "23505") return json({ error: "voice_used" }, 409);
        console.error("voice lock failed:", zErr.message);
        hlasChyba("lock");
        return json({ error: "voice_lock_failed" }, 500);
      }
    }
    const pustZamek = async () => { vraceni = null; if (zamek) await sb().from("voice_tickets").delete().eq("id", zamek); };
    vraceni = pustZamek;

    // ── Text pro hlas: úvodní značka, pauzy a intonační značky od modelu výkladu (_shared/voice_direction.ts). Slova = čtení (pojistka
    // overZnacky); selže-li režie, jde hlas bez značek. Brzda, ElevenLabs, evidence i úklid historie počítají s TÍMHLE textem.
    // Brzda už tady s délkou samotného čtení (2026-12-26): do té doby se nejdřív zaplatila režie a teprve pak se zjistilo, že hlas nepůjde.
    const kvota = await fetchQuota(EL_API_KEY);
    const zastav = async (znaku: number) => {
      const brzda = brzdaHlasu(kvota, kredityHlasu(resolvedModel, znaku));
      if (!brzda.pustit) {
        console.warn(`voice brake: ${brzda.spotreba} + ${brzda.novych} > ${brzda.hladina}`);
        await saveQuota(sb(), kvota!, "brake");   // každé zastavení brzdou = snímek — owner to musí vidět (48)
        await pustZamek();   // 2026-11-23: zámek je od teď před brzdou — zastavený hlas nesmí čtení „spotřebovat“
        return json({ error: "voice_quota_rest", used: brzda.spotreba, safe: brzda.hladina }, 429);
      }
      if (brzda.hladina === null) console.error("ElevenLabs quota unknown — allowing voice (brake not checked)");
      return null;
    };
    const stop1 = await zastav(text.length);
    if (stop1) return stop1;
    const hlas = await hlasovyText(text, lang, Deno.env.get("OPENAI_API_KEY"));
    if (hlas.rezie !== "tagged") console.warn("voice direction " + hlas.rezie + " — reading voiced without tags");
    const recText = hlas.text;
    // Evidence nákladů režie (2026-11-23; do té doby se nezapisovala). Selhání zápisu hlas nezastaví.
    if (hlas.usage) {
      const { error: muErr } = await sb().from("model_usage").insert({
        user_id: userId, mode: "voice_direction", model: HLAS_REZIE_MODEL,
        usage: { ...hlas.usage, rezie: hlas.rezie }, reading_id: ulozit ? ulozit.split("/")[1].replace(".mp3", "") : null,
      });
      if (muErr) console.error("model usage write failed:", muErr.message);
    }

    // ── Brzda kreditů ElevenLabs (2026-10-11, DECISIONS (48): převod se smí vyčerpat, dobití ne) ──
    // Podle JEJICH počítadla (vidí i audio Kolekce a pokusy na webu EL), v kreditech. Pravidlo a důvod: brzdaHlasu v _shared/voice_usage.ts.
    // Stav nezjištěn → pustit (fail open); osobní strop výš platí dál. Podruhé s délkou i se značkami režie.
    const stop2 = await zastav(recText.length);
    if (stop2) return stop2;


    // ── Call ElevenLabs ──
    // Od kdy hledat položku historie ke smazání (smazHistorii). Rezerva 60 s (do 2026-10-14 jen 5 s) proti rozdílu hodin u ElevenLabs;
    // cizí položku nesmaže — hledá se podle request_id, záložně podle celého textu.
    const odUnix = Math.floor(Date.now() / 1000) - 60;
    // /with-timestamps (do 2026-12-19 /stream): týž hlas za stejnou cenu, navíc čas každého znaku vstupu → časy slov čtení
    // (_shared/voice_casy.ts), podle nichž appka u výkladu zlatí právě čtenou část. Lab docs/eval/2026-12-19-casy-hlasu/.
    const elRes = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${EL_VOICE_ID}/with-timestamps`,
      {
        method: "POST",
        headers: {
          "xi-api-key":   EL_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: recText,
          model_id: resolvedModel,
          voice_settings: EL_VOICE_SETTINGS,
        }),
        // Zaseknuté spojení (2026-12-29): bez stropu by funkci ukončila až platforma a zámek hlasu by zůstal. Kratší než strop appky (150 s).
        signal: AbortSignal.timeout(120000),
      },
    ).catch(async (e) => { await pustZamek(); throw e; });

    if (!elRes.ok) {
      const err = await elRes.text();
      await pustZamek();
      console.error(`ElevenLabs ${elRes.status}: ${err.slice(0, 300)}`);
      hlasChyba("elevenlabs", elRes.status);
      // Důvod patří do logu, ne do prohlížeče čtenáře (do 2026-12-29 mu šla celá odpověď ElevenLabs).
      return json({ error: "voice_failed" }, 502);
    }
    const reqId = elRes.headers.get("request-id");   // ke smazání položky z historie (smazHistorii), 2026-10-14
    const elData: any = await elRes.json().catch(async (e) => { await pustZamek(); throw e; });
    if (typeof elData?.audio_base64 !== "string" || !elData.audio_base64) {
      await pustZamek();
      hlasChyba("no_audio");
      return json({ error: "voice_failed" }, 502);
    }
    vraceni = null;   // hlas je zaplacený a jde ven — zámek zůstává
    // Časy slov čtení; nesedí-li slova hlasu na čtení, null → appka odhaduje z délky textu jako dřív (žádné zlato u špatné runy).
    const casy = casySlov(text, elData.alignment);
    if (!casy) console.warn("voice timing: words of the voice do not match the reading — no timings");

    // Zapocitat az ted — hlas se opravdu ozval. Server-owned sloupce, klient je psat nesmi.
    // Zapis se vedome NEHLIDA: kdyby selhal, clovek hlas uz dostal a shodit mu odpoved kvuli
    // ucetnictvi by bylo horsi nez o jeden nezapocitany hlas prijit.
    await sb().from("user_profiles")
      .update({ voice_month_key: vKey, voice_month_count: vUsed + 1 }).eq("id", userId);

    // Evidence hlasu (2026-09-25, handoff CODE-read): znaky × model × jazyk × uživatel — bez ní nejde hlas rozdělit na
    // admin / tester / uživatel ani ocenit podle modelu. Plus nejvýš jednou denně snímek stavu EL (od 2026-10-11, do té doby týdně —
    // DECISIONS (48), owner to musí vidět); uloží se stav, který proxy přečetla kvůli brzdě. Obojí jen loguje chyby, hlas už se ozval.
    await logVoice(sb(), { user_id: userId, source: "dynamic", lang: lang === "is" ? "is" : "en", model: resolvedModel, chars: recText.length });
    await denniSnimek(sb(), kvota);

    // Zvuk přichází jako base64 (/with-timestamps); bajty potřebuje jen úložiště.
    const b64: string = elData.audio_base64;

    // Hlas uloženého čtení se uloží — v deníku i ve čtení se pak pouští odsud a ElevenLabs už nic nestojí (DECISIONS (61)).
    // Když uložení selže, hlas člověk stejně dostal; zámek zůstane bez cesty (podruhé „voice_used“) — radši než platit znovu.
    if (ulozit && zamek) {
      const { error: upErr } = await sb().storage.from(BUCKET).upload(ulozit, bajtyZBase64(b64), { contentType: "audio/mpeg", upsert: true });
      if (upErr) { console.error("voice store failed:", upErr.message); hlasChyba("store"); }
      else {
        await sb().from("voice_tickets").update({ path: ulozit }).eq("id", zamek);
        // Časy zvlášť: bez sloupce casy (SQL ještě nespuštěné) selže jen tenhle zápis, cesta k hlasu zůstane a přehrání v deníku jde dál.
        if (casy) {
          const { error: cErr } = await sb().from("voice_tickets").update({ casy }).eq("id", zamek);
          if (cErr) console.warn("voice timings not stored:", cErr.message);
        }
      }
    }

    // Položka z historie ElevenLabs pryč — na pozadí (EdgeRuntime.waitUntil), čtenář na hlas nečeká.
    const uklid = smazHistorii(recText, odUnix, reqId);
    const er = (globalThis as any).EdgeRuntime;
    if (er?.waitUntil) er.waitUntil(uklid); else await uklid;

    return json({ audio_url: `data:audio/mpeg;base64,${b64}`, casy: casy ?? undefined });

  } catch (e) {
    console.error("elevenlabs-proxy threw:", (e as Error)?.stack || (e as Error)?.message || e);
    if (kdo) hlasChyba("exception");
    // deno-lint-ignore no-explicit-any
    const vrat = vraceni as any;
    if (vrat) try { await vrat(); } catch (e2) { console.error("voice lock release failed:", (e2 as Error).message); }
    return json({ error: "voice_failed" }, 500);
  }
});
