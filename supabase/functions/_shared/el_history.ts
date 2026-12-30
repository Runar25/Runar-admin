// supabase/functions/_shared/el_history.ts
// Doúklid historie ElevenLabs (2026-12-29, BACKLOG „ElevenLabs, noční doúklid“). Zásady slibují, že text a zvuk čtení z účtu ElevenLabs
// smažeme hned, jak je hlas hotový. Dělá to elevenlabs-proxy (smazHistorii) na pozadí po každém hlasu; když to nevyšlo, zapsala selhání
// do ops_events a tím to skončilo — text čtení tam zůstal. Teď to jednou denně zkusí znovu ops-watch před ranním souhrnem.
//
// Podle čeho: selhaný záznam nese `req` (request-id hlasu) a `od` (od kdy hledat, unix). Maže se JEN položka s tímhle request-id — ownerův
// pokus na webu ElevenLabs ani cizí hlas se nedotkne. V okně toho hlasu žádná položka našeho hlasu není → není co mazat, slib platí.
// Jsou tam jen jiné položky → nejde poznat, čí jsou: nic se nemaže a selhání zůstává viset (stav „purge“), dokud se na to někdo nepodívá.
// Bez Deno API: scripts/verify_el_historie.js modul importuje v Node (§19). Log ani záznam nenesou text čtení.
import { EL_VOICE_ID } from "./el_voice.ts";
import { vsechny } from "./stranky.ts";

const DNI = 30;           // kolik dní zpátky se selhání zkouší a hlásí (ops_events se mažou po 90 dnech); do 2026-12-30 jen 7, pak se na text zapomnělo
const OKNO_S = 15 * 60;   // hlas vzniká do pár vteřin od `od`; položka se zapisuje se zpožděním, čas nese ale z okamžiku vzniku

// Hlasy, které se z historie smazat nepodařilo a žádný pozdější záznam je neuzavřel. Čte to doúklid i stav „purge“ (ops-watch): do 2026-12-30
// se stav řídil jen posledním záznamem, takže úspěch u dalšího hlasu předchozí selhání schoval.
// deno-lint-ignore no-explicit-any
export async function nesmazane(db: any, ted: Date): Promise<{ req: string | null; od: number }[]> {
  const od = new Date(ted.getTime() - DNI * 864e5).toISOString();
  const { data, error } = await vsechny((a, b) => db.from("ops_events").select("created_at, detail").eq("kind", "purge").eq("detail->>job", "el_history")
    .gte("created_at", od).order("created_at", { ascending: true }).order("id").range(a, b));
  if (error) throw new Error(error.message);
  const klic = (d: Record<string, unknown>) => String(d.req ?? "") + "|" + String(d.od ?? "");
  // deno-lint-ignore no-explicit-any
  const zaznamy = (data ?? []).map((r: any) => r.detail ?? {}).filter((d: any) => typeof d.od === "number");
  // deno-lint-ignore no-explicit-any
  const hotove = new Set(zaznamy.filter((d: any) => d.ok !== false).map(klic));
  const cekaji = new Map<string, { req: string | null; od: number }>();
  for (const d of zaznamy) if (d.ok === false && !hotove.has(klic(d))) cekaji.set(klic(d), { req: d.req ?? null, od: d.od });
  return [...cekaji.values()];
}

// deno-lint-ignore no-explicit-any
export async function doklidHistorii(db: any, key: string, ted: Date, f: typeof fetch = fetch): Promise<{ smazano: number; zbyva: number }> {
  let smazano = 0, zbyva = 0;
  for (const { req, od: odS } of await nesmazane(db, ted)) try {
    const h = { "xi-api-key": key };
    const r = await f(`https://api.elevenlabs.io/v1/history?voice_id=${EL_VOICE_ID}&date_after_unix=${odS}&date_before_unix=${odS + OKNO_S}&page_size=1000`, { headers: h, signal: AbortSignal.timeout(15000) });
    if (!r.ok) { console.warn("EL history retry: list " + r.status); zbyva++; continue; }
    // deno-lint-ignore no-explicit-any
    const pol: any[] = (await r.json())?.history ?? [];
    const nase = req ? pol.find((p) => p?.request_id === req) : undefined;
    if (nase?.history_item_id) {
      const del = await f(`https://api.elevenlabs.io/v1/history/${nase.history_item_id}`, { method: "DELETE", headers: h, signal: AbortSignal.timeout(15000) });
      if (!del.ok) { console.warn("EL history retry: delete " + del.status); zbyva++; continue; }
    } else if (pol.length) { console.warn("EL history retry: item not recognised among " + pol.length); zbyva++; continue; }
    const { error: zErr } = await db.from("ops_events").insert({ kind: "purge",
      detail: { job: "el_history", ok: true, deleted: nase ? 1 : 0, retry: true, req, od: odS } });
    if (zErr) console.error("ops_events purge insert failed:", zErr.message);
    if (nase) smazano++;
  } catch (e) { console.warn("EL history retry: " + (e as Error).message); zbyva++; }   // jeden spadlý dotaz nezastaví ostatní (2026-12-30)
  return { smazano, zbyva };
}
