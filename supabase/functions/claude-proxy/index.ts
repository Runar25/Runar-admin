// Supabase Edge Function: claude-proxy
// Forwards to the reading model (GPT-6 sol, Claude as fallback — see GPT-6 SOL below). Enforces tier logic:
//   anonymous — rejected with 401 before any model call (see SECURITY in the handler); the visitor has no live reading
//   rune_seeker — BALANCE SYSTEM (model B, 2026-06-12):
//     free_balance in user_profiles: 1 at onboarding, NO replenish (no weekly drip)
//     free readings: SINGLE rune only — a spread (spread_cost > 1) takes the paid path even with use_credit:false
//       (2026-10-09; until then the free branch ignored spread_cost and one free_balance bought e.g. a Yggdrasil)
//     paid credits: any spread, cost = spread_cost param (reading units from SPREAD_COSTS, not runes)
//     -> only error this path returns is no_credits (402); no weekly/monthly error
//   standard / premium — monthly cast cap (MONTHLY_LIMITS); a follow-up (ask) does not count
// Rate limit: 10 requests / 60s per logged-in user (anonymous never gets this far)
//   + one METERED reading at a time per account (reading_locks, see CONCURRENCY below)
// Vrstvy A/B/C (paměť o člověku z tabulky tree_state, stav sezení, škála hlasu) — vypnuté od 2026-07-04, SMAZANÉ 2026-10-14
//   (owner „to je hodně staré. smaž to“, DECISIONS 2026-10-14 (6)). Návrat jen jako nový návrh (CLAUDE.md §21).
//
// CREDIT SAFETY (2026-07-04): the balance/credit is deducted ONLY AFTER a
//   verified-successful reading. Eligibility is checked up front (402 if the
//   seeker cannot afford it) but the actual deduction runs after the model returns
//   real text — so a transient failure never costs a credit.
// CONCURRENCY (2026-10-11): because the deduction runs AFTER the reading, parallel requests all passed the up-front check and
//   each got a reading — several readings for one credit / one free reading, a subscriber past the monthly cap (found by
//   CODE-read, BACKLOG part 40). A metered reading now takes a per-account lock (acquire_reading_lock, sql/2026-10-11_reading_lock.sql)
//   BEFORE the balance is read, and releases it in the handler's finally. A concurrent request gets 429 reading_in_progress.
//   Not a reservation on purpose: a function killed after reserving would keep the credit without a reading; the lock just
//   expires (10 min). Since 2026-12-29 rituals and Asks take the same lock (their caps are read from the DB too); only the rune of the day does not.
// RESILIENCE (2026-07-04): the Claude fetch has an AbortController timeout and
//   retries transient upstream errors (429/5xx/529) with backoff, then returns a
//   clean 503 with a friendly message instead of leaking a platform 503 or
//   masking overload as a 400.
// MODEL FALLBACK (2026-07-10): on a SUSTAINED overload of a model (all retries
//   exhausted), fall through the Claude chain in MODELS (at the call site below) before
//   giving up, so even a broad Anthropic overload returns a reading instead of a 503. A
//   genuine 4xx (bad request) never falls through. The chain lives ONLY in MODELS — until
//   2026-10-09 this header listed it (Opus 4.8 -> 4.7 -> Sonnet 5) and outlived two changes
//   of it (found by CODE-read 2026-10-09; §20).
// GPT-6 SOL (2026-09-24 admin test; od 2026-10-09 VŠICHNI, DECISIONS 2026-10-09 (13)): každé volání modelu jde
//   napřed na gpt-6-sol; admin si přepínačem vyžádá Claude (body.engine = 'opus', rozhoduje isAdmin z JWT).
//   Selže-li sol, čtení jde na MODELS a usage nese model, který opravdu běžel. Viz callSol().
// Deploy: supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";
import { textKHlasu, normalizuj, odvozId, textUlozeni } from "../_shared/voice_ticket.ts";
import { SERVER_KLIC, podepisServer, overServer } from "../_shared/klic.ts";   // klíč a podpis hlasu z jednoho místa (2026-11-01)
import { prihlaseniNejde } from "../_shared/prihlaseni.ts";
import { ADMIN_EMAILS } from "../_shared/admini.ts";
import { rozdelRunuDne } from "../_shared/runa_dne_cast.mjs";   // popis runy pryč z runy dne (2026-12-31, owner H351)
import { KNIHOVNA } from "../_shared/runa_dne_knihovna.mjs";   // texty runy dne (2026-11-17, scripts/runa_dne_knihovna.js)   // seznam adminů na jednom místě (2026-10-22, DECISIONS 2026-10-22 (5))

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

// Provozní události pro hlídání provozu (2026-10-14, owner „ano, pg_cron + Brevo … ano udělej“, DECISIONS 2026-10-14 (13)): edge funkce
// ops-watch z nich pozná, že model čtení padá víc než obvykle, a pošle upozornění. Do té doby šly chyby modelu jen do logu funkce, který
// stroj nepřečte. Jen druh, model a stav — žádný text čtení ani otázka. Na pozadí (EdgeRuntime.waitUntil): čtenář na zápis nečeká a selhání
// zápisu (např. tabulka ještě nevznikla) čtení nezastaví.
function logOps(kind: "model_fallback" | "model_error", detail: Record<string, unknown>) {
  const zapis = sb().from("ops_events").insert({ kind, detail })
    .then(({ error }: { error: { message: string } | null }) => { if (error) console.error("ops_events insert failed:", error.message); });
  const er = (globalThis as any).EdgeRuntime;
  if (er?.waitUntil) er.waitUntil(zapis);
}

// ── Shoda serverového promptu s textem appky (F2 2026-10-21 stín → od F3a 2026-11-02 server skládá sám) ──────────────────────────
// Do ops_events „prompt_stin“ jde jen builder, shoda, místo prvního rozdílu, délky a spotřeba náhody — žádný text čtení ani otázka.
// Neshoda = appka a server se rozešly (nová verze appky před nasazením proxy, nebo naopak); čtení jede na serverovém promptu.
// Na pozadí (waitUntil); chyba zápisu čtení nezastaví.
function zapisStin(detail: Record<string, unknown>) {
  const prace = (async () => {
    const { error } = await sb().from("ops_events").insert({ kind: "prompt_stin", detail });
    if (error) console.error("ops_events prompt_stin insert failed:", error.message);
  })();
  const er = (globalThis as any).EdgeRuntime;
  if (er?.waitUntil) er.waitUntil(prace);
}

// ── Stav skládání na uživatele (F3b, 2026-11-02): sáček obrazů, poslední motiv a obraz runy — do F3b v localStorage prohlížeče ──────
// Tabulka prompt_state (sql/2026-11-02_prompt_state.sql): jen service_role, řádek se smaže s účtem. Výpadek DB = prázdný stav (los jako
// na novém zařízení) — čtení nezastaví. Poslední obraz téže runy z deníku dělala appka (_loadServerLastImage) jen u jedné runy; tady taky.
async function stavZDb(userId: string): Promise<Record<string, string>> {
  const { data, error } = await sb().from("prompt_state").select("data").eq("user_id", userId).maybeSingle();
  if (error) { console.error("prompt_state read failed (empty state):", error.message); return {}; }
  return (data?.data && typeof data.data === "object") ? data.data as Record<string, string> : {};
}
async function ulozStav(userId: string, data: Record<string, string>) {
  const { error } = await sb().from("prompt_state").upsert({ user_id: userId, data, updated_at: new Date().toISOString() });
  if (error) console.error("prompt_state write failed:", error.message);
}
async function posledniObrazZDb(userId: string, zapis: any): Promise<{ runa: string; img: string } | null> {
  if (String(zapis?.prompt?.builder) !== "buildReadingPrompt") return null;
  const runa = zapis?.prompt?.args?.[1]?.__runa;
  if (typeof runa !== "string" || !runa) return null;
  const { data, error } = await sb().from("readings").select("prompt_draws").eq("user_id", userId).eq("rune_name", runa)
    .order("drawn_at", { ascending: false }).limit(1);
  if (error) { console.error("last image read failed:", error.message); return null; }
  const img = data?.[0]?.prompt_draws?.image;
  return typeof img === "string" && img ? { runa, img } : null;
}

// Text čtení pro Ask ze SERVERU (2026-11-02, owner „3. ano“): uložené čtení z deníku (jen vlastní — user_id), jinak text z podpisu hlasu
// neuloženého čtení (overServer — podepsal ho tenhle server, jen tomuhle uživateli). Nic z toho = null: Ask bez ověřitelného čtení
// (účtuje se jako čtení) a prompt_server.mjs mu dá jen strop délky. Výklad má text v deep_text, jedna runa v short_text (persistJournal).
async function askCteniZeServeru(userId: string, journal: any, listek: any): Promise<string | null> {
  if (journal?.kind === "ask" && journal?.reading_id) {
    const { data, error } = await sb().from("readings").select("short_text, deep_text, rune_glyph")
      .eq("id", journal.reading_id).eq("user_id", userId).maybeSingle();
    if (error) console.error("ask reading read failed:", error.message);
    else if (data) return String((data.rune_glyph === "✦" ? data.deep_text : data.short_text) ?? "");
  }
  if (listek && typeof listek === "object" && listek.ticket) {
    const nonce = await overServer(listek.ticket, userId, String(listek.text ?? ""));
    if (nonce) return String(listek.text ?? "");
  }
  return null;
}

// Korekce slov pro prompt (runar_corrections) — server je čte sám, od prohlížeče je nebere (F3a). Tabulku čte appka taky celou
// (pravidlo runar_corrections_public_read: true), takže prompt vyjde stejně. 5 min v paměti instance; výpadek DB = poslední známé.
let _korekce: { kdy: number; data: unknown[] } | null = null;
async function korekceZDb(): Promise<unknown[]> {
  if (_korekce && Date.now() - _korekce.kdy < 300000) return _korekce.data;
  const { data, error } = await sb().from("runar_corrections").select("*").order("created_at");
  if (error) { console.error("corrections read failed (using last known):", error.message); return _korekce?.data ?? []; }
  _korekce = { kdy: Date.now(), data: data ?? [] };
  return _korekce.data;
}

// Řádek účtu plateb za model (sql/2026-11-16_model_usage.sql). Selhání zápisu čtení nezastaví.
async function ucetModelu(userId: string, mode: unknown, model: string | null, usage: Record<string, unknown>, readingId: string | null = null) {
  const { error } = await sb().from("model_usage").insert({ user_id: userId, mode: String(mode ?? ""), model, usage, reading_id: readingId });
  if (error) console.error("model usage write failed:", error.message);
}

// (getISOWeekKey odstraněn 2026-10-09: nikdo ho nevolal — týdenní příděl skončil s modelem B 2026-06-12.)

// ── Claude call with timeout + retry on transient upstream errors ────────────
// Returns { ok:true, data } on a 2xx, or { ok:false, status, error } otherwise.
// Retries 408/409/429/5xx/529 with exponential backoff + jitter; each attempt is
// bounded by an AbortController so a hung upstream cannot push the invocation
// past the platform execution limit (which is what surfaced as a raw 503).
async function callClaudeWithRetry(
  payload: unknown,
  apiKey: string,
  tries: string[] = [],   // 2026-09-28: záznam pokusů do usage (model + výsledek), viz `ms`/`tries` u persistJournal
): Promise<{ ok: true; data: any } | { ok: false; status: number; error: string }> {
  const RETRYABLE = new Set([408, 409, 429, 500, 502, 503, 504, 529]);
  const MAX_ATTEMPTS = 3;
  const PER_ATTEMPT_MS = 55000; // the 9-rune Yggdrasil reading legitimately takes ~40s; 30s cut it off
  let lastStatus = 503;
  let lastError = "no response";
  const m = String((payload as any)?.model ?? "?");

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PER_ATTEMPT_MS);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (res.ok) {   // strop platí i pro tělo odpovědi (2027-01-02): spojení zaseknuté za hlavičkou drželo čtení i jeho zámek bez konce
        const data = await res.json();
        clearTimeout(timer);
        tries.push(m);
        return { ok: true, data };
      }

      // Read the body defensively — it may be JSON (Anthropic error) or an HTML
      // gateway page. Never assume .json() succeeds on a non-2xx.
      const raw = await res.text().catch(() => "");
      clearTimeout(timer);
      lastStatus = res.status;
      lastError = `status ${res.status}: ${raw.slice(0, 300)}`;
      tries.push(m + ":" + res.status);

      if (!RETRYABLE.has(res.status) || attempt === MAX_ATTEMPTS) {
        return { ok: false, status: res.status, error: lastError };
      }
    } catch (e) {
      clearTimeout(timer);
      const aborted = (e as Error).name === "AbortError";
      lastStatus = aborted ? 504 : 503;
      lastError = aborted ? "upstream timeout" : ((e as Error).message || "network error");
      tries.push(m + (aborted ? ":timeout" : ":net"));
      // A timeout = the generation is slow, not a transient blip — retrying just burns the
      // invocation budget. Return immediately (a network error still retries).
      if (aborted || attempt === MAX_ATTEMPTS) {
        return { ok: false, status: lastStatus, error: lastError };
      }
    }

    // Backoff before the next attempt (400ms, 800ms, ... + jitter).
    const backoff = 400 * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 250);
    await new Promise((r) => setTimeout(r, backoff));
  }

  return { ok: false, status: lastStatus, error: lastError };
}

// ── GPT-6 sol jako čtecí engine — od 2026-10-09 PRO VŠECHNY (DECISIONS 2026-10-09 (13)) ──────────
// 2026-09-24 – 2026-10-08 jen admin (test, DECISIONS 2026-09-24 (17)); krok 4 (srovnání s Opus 5) dělal owner sám čtením.
// Krok 5, KUKY 2026-10-09: „začínáme používat výhradně GPT sol 6 pro čtení. Opus 5 bude přepínač pro adminy.“
// Engine ROZHODUJE server (useSol níž), klient posílá jen adminovu volbu 'opus'. Soukromí: OpenAI (USA) jako zpracovatele
// jmenuje souhlas testerů (UI_TEXT.*.tcm_body), souhlas daný na starém znění vynulován v témže nasazení — týž krok jako
// 2026-09-11 (8). Vrací null při jakékoli chybě → čtení jde na Claude.
// reasoning_effort: u gpt-6-sol bylo 'none' (jako gpt-review: přemýšlení stálo víc než polovinu výstupu).
// 2026-10-02 gpt-6.1-sol (KUKY „vyšel sol 6.1, zkusíme ho“): 'none' ani 'minimal' NEpřijme (400 unsupported_value,
// ověřeno voláním API) → nejnižší je 'low'. Test 3 čtení: přemýšlení 190–330 tokenů, cena čtení ~0,0042 → ~0,0063 USD
// (EVAL_LOG 2026-10-02 (1)). 2026-10-03 owner: 6.1 zatím NE (dražší, sol 6 se ještě ladí) — proxy zůstává na 6-sol.
// (Do 2026-10-04: přepnutí na 6.1 = SOL_MODEL + ["low"]; od 2026-10-04 je `low` i u 6 → stačí SOL_MODEL.)
// Časový strop 50 s: když sol selže pozdě, fallback na Claude (55 s na pokus) se musí vejít do limitu funkce.
// ⚠️ Přepnutí na gpt-6.1-sol NENÍ „jen SOL_MODEL“ (jak tvrdí řádky níž z 2026-10-04): 6.1 nepřijme 'none' ani 'minimal'
//   (400), takže s dnešním SOL_EFFORTS by každé volání tiše spadlo na Claude. Pro 6.1 i SOL_EFFORTS = ["low"].
//   (Nalezeno kontrolou architektury 2026-10-09: poznámky z doby, kdy SOL_EFFORTS bylo ["low"], přežily návrat na none.)
// 2026-10-04 (KUKY „vidím že čtení potřebuju s low“, DECISIONS 2026-10-04 (3)): sol 6 přemýšlí na `low` (dřív none/minimal).
// Pilot EVAL_LOG 2026-10-04 (3): čtení 58 slov, přemýšlení 230–380 tok., ~6 s, $0,0057; useknuté 0/6. Přemýšlení se POČÍTÁ do
// max_completion_tokens → SOL_REASONING_HEADROOM navíc, jinak by u Asku (strop 320) mohlo sníst odpověď. gpt-6.1-sol: stejná
// cena, `low` je jeho nejnižší → přepnutí = jen SOL_MODEL.
// 2026-10-04 (KUKY „nasadíme sol 6.1 low“, DECISIONS 2026-10-04 (5)): gpt-6.1-sol. Stejný ceník jako 6 ($2 / $10, zápis cache
// $2,50), v pilotu levnější na čtení ($0,0046 × $0,0057 — méně přemýšlí), méně koncovek v Asku (5/14 × 8/14, na hraně šumu),
// ale pomalejší (8,7 × 6,3 s). EVAL_LOG 2026-10-04 (3).
// 2026-10-05 ZPĚT na gpt-6-sol BEZ přemýšlení (KUKY „vracíme se ke stabilní sol 6 bez effort“, DECISIONS 2026-10-05 (3)). Živá
// čtení 6.1 `low`: obraz si vymýšlí detaily a protiřečí si (*„bare forearms… sleeves wet“*, *„dark seam between two tiles“* — owner:
// „úplný nesmysl… Sol6.1.low je zatím nejhorší“), čtení 8,5–17,4 s proti 2,8–4,1 s u solu 6 bez přemýšlení. Přemýšlející modely
// se k tomuhle promptu chovají jinak — zkoumat jen v labu (CODE-read), ne v produkci. Rezerva tokenů níž se pro none/minimal
// nepoužije; explicitní cache zůstává (jen cena, chování nemění).
const SOL_MODEL = "gpt-6-sol";
const SOL_EFFORTS = ["none", "minimal"];
const SOL_REASONING_HEADROOM = 1000;
async function callSol(system: string, prompt: string, maxTokens: number, key: string):
  Promise<{ text: string; usage: Record<string, unknown> | null } | null> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 50000);
  try {
    for (const eff of SOL_EFFORTS) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + key },
        body: JSON.stringify({
          model: SOL_MODEL, reasoning_effort: eff,
          max_completion_tokens: maxTokens + (eff === "none" || eff === "minimal" ? 0 : SOL_REASONING_HEADROOM),
          // 2026-10-04: implicitní cache zapisovala skoro celý vstup (zápis = 1,25× ceny vstupu) a nikdy se z ní nečetlo —
          // 23 čtení od 1. 10.: zápis 30 855 z 30 924 tokenů, čtení 0. Explicitní režim bez zarážek zápis vypne (ověřeno
          // voláním API: cache_write_tokens 1220 → 0). Prompty se mezi čteními liší, takže cache nic neušetří.
          prompt_cache_options: { mode: "explicit" },
          messages: [...(system ? [{ role: "system", content: system }] : []), { role: "user", content: prompt }],
        }),
        signal: ctl.signal,
      });
      if (res.status === 400 && eff !== SOL_EFFORTS[SOL_EFFORTS.length - 1]) continue;
      if (!res.ok) {
        console.warn("sol failed:", res.status, (await res.text().catch(() => "")).slice(0, 300));
        return null;
      }
      const d = await res.json().catch(() => null);
      const text = String(d?.choices?.[0]?.message?.content ?? "").trim();
      // Prázdná odpověď se platí taky (2026-12-29): spotřeba jde ven, volající ji zapíše do model_usage a čtení převezme záloha.
      if (!text) { console.warn("sol: empty text, finish_reason", d?.choices?.[0]?.finish_reason); return { text: "", usage: d?.usage ?? null }; }
      return { text, usage: d?.usage ?? null };
    }
    return null;
  } catch (e) {
    console.warn("sol threw:", (e as Error).name === "AbortError" ? "timeout" : (e as Error).message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ── Deduction plan — decided up front, applied only after a successful reading ─
// Monthly cast cap for the paid tiers. MIRROR of TIERS.standard/premium.monthly_readings
// in v2/runar-config.js — the proxy is Deno and cannot import the client config, so the two
// copies are kept honest by smoke ⑨ (scripts/verify_monthly_limits.js), which fails if they
// drift. Counting unit = reading-units (SPREAD_COSTS), not runes: Yggdrasil costs 5, not 9.
const MONTHLY_LIMITS: Record<string, number> = { standard: 50, premium: 75 };
// Kolik Asků na jedno čtení, všechny zdarma (KUKY 2026-09-24/25: „dva asky pro premium už pusť a standard bude mít 1 ASK“).
// ZRCADLÍ TIERS.<tier>.asks_per_reading v v2/runar-config.js — shodu hlídá smoke ⑨ (scripts/verify_monthly_limits.js).
const ASKS_PER_READING: Record<string, number> = { free_trial: 0, rune_seeker: 0, standard: 1, premium: 2 };

// Calendar month key, e.g. "2026-07". Stored next to the counter so the month rolls over
// on first use instead of needing a scheduled reset.
function monthKey(d = new Date()): string { return d.toISOString().slice(0, 7); }

type DeductPlan =
  | { kind: "paid"; cost: number }
  | { kind: "free"; freeBalance: number }
  | { kind: "monthly"; used: number; cost: number; mKey: string }
  | { kind: "none" };

// Apply the deduction AFTER the model returned real text. Returns the remaining
// credit balance for a paid reading (undefined otherwise; null = the deduction failed and the balance is unknown).
// Selhaný odečet (2026-12-30): čtení je hotové a člověk ho dostane, ale provoz se to dozví (do té doby kredity a volné čtení mlčely) a appka
// nedostane vymyšlený zůstatek (odečet s chybou vracel 0).
// `ref` = klientske id cteni (journal.id, existuje uz PRED odectem) — jde do ledgeru
// jako p_ref, at ma kazdy odecet sve cteni. `reason` odlisi reading/ask.
async function applyDeduction(plan: DeductPlan, userId: string | null, reason: string, ref: string | null): Promise<number | null | undefined> {
  const selhal = (co: string, e: { message: string }) => { console.error("deduction failed (" + co + "):", e.message); logOps("model_error", { stage: "deduct", co }); };
  if (plan.kind === "paid" && userId) {
    let remaining = 0;
    for (let i = 0; i < plan.cost; i++) {
      const { data, error } = await sb().rpc("use_credit", { p_user_id: userId, p_reason: reason, p_ref: ref });
      if (error) { selhal("credit", error); return null; }
      if (data === -1) break; // ran out mid-deduct (rare race) — reading already delivered
      remaining = data as number;
    }
    return remaining;
  }
  if (plan.kind === "monthly" && userId) {
    // Roll the counter forward. Same posture as the credit deduction: applied only after a
    // verified-successful reading, so a failed generation never eats a subscriber's cast.
    // Atomic (sql/2026-07-16_monthly_cap_atomic.sql) — writing back plan.used + cost would
    // lose a count whenever two readings are in flight, and that window is the whole
    // Claude call. use_credit and the free_balance CAS guard the same race.
    const { error } = await sb().rpc("bump_month_units", {
      p_user_id: userId, p_cost: plan.cost, p_key: plan.mKey, p_reason: reason, p_ref: ref,
    });
    if (error) selhal("month", error);
    return undefined;
  }
  if (plan.kind === "free" && userId) {
    // Tyz CAS jako drive, ale pres RPC — primy UPDATE z PostgREST neumi nastavit
    // duvod pro ledger trigger (set_config zije jen v transakci RPC). Soubeh = no-op.
    const { error } = await sb().rpc("use_free_balance", {
      p_user_id: userId, p_expected: plan.freeBalance, p_reason: reason, p_ref: ref,
    });
    if (error) selhal("free", error);
  }
  return undefined;
}

// ─────────────────────────────────────────────────────────────────────────────

// Compose the stored reading text from the model's segmented output.
// MIRROR of runar-reading.js `_parseSegments(...).reading` — keep the two in sync.
// The model returns a JSON array [{rune, text}] (+ optional prose tail); the readable
// reading is the joined segment texts. Non-JSON output is stored as-is (robust fallback).
function composeReading(raw: string): string {
  if (!raw) return "";
  const s = String(raw);
  const a = s.indexOf("["), b = s.lastIndexOf("]");
  if (a !== -1 && b > a) {
    try {
      const j = JSON.parse(s.slice(a, b + 1));
      if (Array.isArray(j) && j.length && j[0] && typeof j[0].text === "string") {
        let reading = j.map((x: any) => (x.text || "").trim()).join(" ").trim();
        const tail = s.slice(b + 1).replace(/```/g, "").trim();
        if (tail) reading = (reading + " " + tail).trim();
        return reading;
      }
    } catch (_e) { /* not segmented JSON — fall through */ }
  }
  return String(raw);
}

// Useknutá nebo rozbitá odpověď (2026-12-30): začíná jako segmenty `[{`, ale nejde rozebrat. Do té doby šel člověku syrový JSON jako čtení a
// zaplatil za něj. Bere se jako prázdná: po solu převezme záloha, po záloze se nic nestrhne.
function rozbitaOdpoved(raw: string): boolean {
  const s = String(raw).replace(/^\s*```(?:json)?\s*/i, "");
  return /^\s*\[\s*\{/.test(s) && composeReading(raw) === String(raw);
}

// ── Durable journal write, idempotent — used by the live path AND the resave retry ──
// Reading insert is keyed on the client-generated id (a duplicate = code 23505 = already saved,
// so a retry never double-inserts). Ask follow-up is deduped by ask_entry_id. `creditsUsed` is
// server-authoritative (never trusted from the client): resave passes false. ⚠️ That is only a guess:
// the deduction and the insert are SEPARATE writes (deduction first), so a reading whose insert failed
// may have been charged and still lands with credits_used = false (2026-10-09 kontrola architektury;
// until then this said the deduction „failed with the insert“, which the code does not guarantee).
// Strop polí deníku od prohlížeče (2026-12-27): řádek jinak mohl mít megabajty a databáze má 500 MB na všechno. Appka pustí otázku do
// 160 znaků, takže poctivý vstup strop nikdy nepotká; text modelu (answer, model_text) se nezkracuje. Vyměněný řetězec, ne odmítnutí:
// čtení už je zaplacené a hotové.
const DENIK_POLE_MAX = 2000, DENIK_LOSY_MAX = 20000;
// deno-lint-ignore no-explicit-any
function stropDeniku(j: any): any {
  const o: Record<string, unknown> = { ...j };
  for (const k of Object.keys(o)) if (k !== "answer" && k !== "model_text" && typeof o[k] === "string") o[k] = (o[k] as string).slice(0, DENIK_POLE_MAX);
  if (o.draws && JSON.stringify(o.draws).length > DENIK_LOSY_MAX) o.draws = null;
  return o;
}
async function persistJournal(
  journalVstup: any, userId: string, text: string, creditsUsed: boolean,
  usage: Record<string, unknown> | null = null,
): Promise<{ readingId: string | null; askSaved: boolean }> {
  const journal = stropDeniku(journalVstup);
  let readingId: string | null = null;
  let askSaved = false;
  try {
    if (journal.kind === "ask") {
      const rid = journal.reading_id;
      if (rid) {
        // 2026-09-27 (KUKY „ano jeď 1 a 2“): ATOMICKY v databázi — dřív přečti pole → přidej → zapiš celé, takže dva souběžné
        // Asky (Premium má od 2026-09-25 dva) si přepsaly výsledek a jedna odpověď z deníku zmizela. append_follow_up přidá
        // prvek jedním UPDATE a v témže příkazu hlídá idempotenci podle id (retry / resave nepřidá duplikát).
        // sql/2026-09-27_append_follow_up.sql; volat smí jen service_role.
        // usage (2026-09-23): cena Asku z dat, ne odhadem — větev ask ho do té doby zahazovala.
        const entry = { id: journal.ask_entry_id ?? null, q: journal.question ?? "", a: journal.answer ?? composeReading(text),
                        ...(usage ? { usage } : {}) };
        const { data: st, error: fuErr } = await sb().rpc("append_follow_up",
          { p_reading_id: rid, p_user_id: userId, p_entry: entry });
        if (fuErr) console.error("follow_up append failed:", fuErr.message);
        else if (st === "appended" || st === "duplicate") askSaved = true;   // duplicate = už uloženo → idempotentní úspěch
        else console.error("follow_up append: reading not found", rid);   // 2026-10-10 §31: log čtou admini → anglicky
      }
    } else {
      const isSpread = journal.kind === "spread";
      const row: Record<string, unknown> = {
        user_id:        userId,
        rune_name:      journal.rune_name  ?? null,
        rune_glyph:     journal.rune_glyph ?? null,
        lang:           journal.lang       ?? "en",
        short_text:     isSpread ? (journal.rune_display ?? "") : composeReading(text),
        deep_text:      isSpread ? composeReading(text) : "",
        area:           journal.area       ?? null,
        aol:            journal.aol        ?? null,
        seeking:        journal.seeking    ?? null,
        intention:      journal.intention  ?? null,
        question:       journal.question   ?? null,
        life_rune:      journal.life_rune  ?? null,
        prompt_version: journal.prompt_version ?? null,
        address:        journal.address ?? null,
        reading_mode:   journal.reading_mode ?? null,
        // Co si prompt pro tohle čtení vylosoval (úhel/obraz/konec/jméno). Klient to
        // čte zpětně z hotového promptu (_promptDraws). Bez toho nejde u reálného
        // čtení říct, která páka za výsledek může.
        // Sloupec `prompt_draws jsonb` — sql/2026-08-10_readings_prompt_draws.sql (spuštěno: produkční
        // čtení ho nesou, najdi_cteni.js --draws 2026-10-09; varování „nasadit až po migraci“ odstraněno).
        prompt_draws:   journal.draws ?? null,
        // Co cteni STALO + ktery model z retezce odpovedel. Claude to vraci u kazde
        // odpovedi a do 2026-08-15 se to zahazovalo. Bez toho nejde rict ani cenu,
        // ani jestli se trefujeme do cache, ani ze jsme spadli na zalozni model.
        // Vyzaduje sloupec `usage jsonb` — sql/2026-08-15_readings_usage.sql (spusteno).
        usage:          usage,
        credits_used:   creditsUsed,
      };
      if (journal.id) row.id = journal.id; // client-generated id = idempotency key
      const { data: ins, error: journalErr } = await sb().from("readings")
        .insert(row).select("id").maybeSingle();
      if (journalErr) {
        if (journalErr.code === "23505") readingId = journal.id ?? null; // duplicate = already saved
        else console.error("journal insert failed:", journalErr.message);
      } else if (ins?.id) {
        readingId = ins.id;
      }
    }
  } catch (e) {
    console.error("persistJournal threw:", (e as Error).message);
  }
  return { readingId, askSaved };
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")    return json({ error: "Method not allowed" }, 405);

  // Zámek účtovaného čtení (2026-10-11, CONCURRENCY v hlavičce) — vezme se níž, uvolní ho `finally` na konci handleru.
  let zamek: { user: string; token: string } | null = null;
  // Kdo se ptá — pro `catch` na konci: pád u přihlášeného je porucha k hlášení, rozbité tělo od kohokoli ne (2026-12-29).
  let kdo: string | null = null;
  // deno-lint-ignore no-explicit-any
  const body: any = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return json({ error: "bad_request" }, 400);

  try {
    let {   // let: system, prompt a cenu od F3a (2026-11-02) přepíše server ze zápisu appky — níž u „F3a“
      system,
      prompt,
      max_tokens  = 600,
      use_credit  = false,
      mode        = "",
      spread_cost = 1,     // reading units to deduct (SPREAD_COSTS — Yggdrasil 9 runes costs 5; sanitised below)
      journal     = null,  // reading meta to persist server-side (null = do not save)
      engine      = "",    // 'opus' = admin chce Claude místo solu (od 2026-10-09; do té doby 'sol' = admin chtěl sol). Ne-adminovi se ignoruje.
      eval: evalFlag = false,   // true = nástroj (gen_batch.js, shrine teach), ne čtení v appce — mimo počítadlo JEN pro admina (bezPocitani níž)
    } = body;
    // life_rune_reset (2026-09-14) nevola Clauda, prompt nema — stejna vyjimka jako resave.
    // Nalezeno sondou na zivem endpointu: reset s prazdnym promptem koncil 400 pred auth.
    if (!prompt && mode !== "resave" && mode !== "life_rune_reset") return json({ error: "Missing prompt" }, 400);

    // Strop delky promptu. Merene maximum LEGITIMNIHO provozu (2026-08-16): user prompt
    // 3942 znaku (yggdrasil IS, vse vyplnene) + az ~1800 korekcni blok = ~5750;
    // system prompt 4906. 8000 na kazdy = ~40 % rezerva.
    // Bez toho neni delka promptu omezena NIKDE — klient ani server ji nekontroloval
    // a otazka o 20 000 znacich dala prompt 21 747 znaku.
    // ODMITNOUT, ne oriznout: oriznuti by useklo instrukci o JSON kontraktu a uzivatel
    // by zaplatil kredit za nesmysl. Proto je kontrola PRED odectem.
    // 2026-09-22: follow-up (mode 'ask') ma VLASTNI strop. Duvod: Ask posila cele hotove
    // cteni zpet do promptu, plus kontext spreadu a klicova slova tazenych run — u Yggdrasilu
    // (9 run, IS) to pri ctenim 1812 zn. (zmerene maximum produkce) delalo 8302 zn., takze
    // server odmital LEGITIMNI dotaz hlaskou "zkus kratsi otazku", za kterou otazka nemohla.
    // 12000 odvozeno z dat: yggdrasil max_tokens 1800 x nejvyssi ZMERENY pomer znaky/token
    // 2,88 (readings.usage, n=107) = ~5200 zn. cteni -> Ask ~11,9k. Puvodni utok (otazka 20k
    // -> prompt 21747 zn.) je i tak odmitnut. Cteni zustava na 8000 — tam otazku pise clovek
    // a prave tudy ten utok vedl. System prompt 8000 beze zmeny (merene maximum 4906).
    const MAX_PROMPT_CHARS = mode === "ask" ? 12000 : 8000;
    const MAX_SYSTEM_CHARS = 8000;
    if (String(prompt ?? "").length > MAX_PROMPT_CHARS ||
        String(system ?? "").length > MAX_SYSTEM_CHARS) {
      return json({ error: "too_long",
        message: "That is more than the runes can hold at once. Try a shorter question." }, 400);
    }

    // Clamp max_tokens (client-supplied, passed straight to Claude). Largest legit request = the highest `tokens` / `max_tokens`
    // in v2/runar-config.js (today the Yggdrasil spread, SPREAD_CONFIG); 2500 is headroom above it. Stops a crafted request ordering
    // an oversized, expensive generation. (Do 2026-10-11 tu stálo „life_rune_premium at 2000“ — režim zrušen, DECISIONS 2026-10-11 (22).)
    let cappedMaxTokens = Math.min(Math.max(1, Number(max_tokens) || 600), 2500);

    // spread_cost prichazi od KLIENTA a jde primo do stropu i odectu. NaN je tu zbran:
    // Math.max(1, NaN) = NaN, `used + NaN > limit` = false a odecitaci smycka `i < NaN`
    // nikdy nebezi -> crafted request projde KOLEM mesicniho stropu i odectu (audit
    // 2026-08-03 CRITICAL, opraveno 2026-08-22). Od F3a (2026-11-02) cenu
    // urcuje server (spreadCost = sv.cena ze SPREAD_COSTS); cislo od klienta zbyva jen adminovi bez zapisu — pro nej plati: cele cislo,
    // podlaha 1, strop 9 (vic run nez Yggdrasil zadne cteni nema; cena v jednotkach je nejvys 5 — strop je volny nahoru,
    // podvrh nad cenu by jen preplatil).
    let spreadCost = Math.min(9, Math.max(1, Math.round(Number(spread_cost)) || 1));

    // ── Auth & tier check ──
    const authHeader = req.headers.get("Authorization");
    let userId: string | null = null;
    let userTier = "anonymous";
    let isAdmin = false;
    let creditsBalance = 0;
    let profilNejde = false;


    if (authHeader) {
      const { data: { user }, error: uErr } = await sb().auth.getUser(authHeader.replace("Bearer ", ""));
      if (!user && prihlaseniNejde(uErr)) {
        console.error("auth unavailable:", uErr?.message);
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
      }
      if (user) {
        userId = user.id;
        if (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
          userTier = "premium";
          isAdmin  = true;   // admin = premium; od 2026-10-11 se i počítá (75 jednotek, obnova) — výjimka jen pro nástroje, viz bezPocitani
        } else {
          const { data: profile, error: pErr } = await sb()
            .from("user_profiles")
            .select("tier, credits_balance")
            .eq("id", user.id)
            .maybeSingle();
          // Profil nejde přečíst (2026-12-30): do té doby byl předplatitel na tu chvíli Rune Seeker bez kreditů a dostal „nemáš čtení“.
          if (pErr) { console.error("profile read failed:", pErr.message); profilNejde = true; }   // odpověď až za bránou identity
          userTier       = profile?.tier           ?? "rune_seeker";
          creditsBalance = profile?.credits_balance ?? 0;
        }
      }
    }

    if (userTier === "free" || userTier === "credits") userTier = "rune_seeker";

    // SECURITY: require a logged-in user. Visitor has only the static Rune Collection,
    // no live reading -> anonymous is rejected here before any Claude cost.
    if (!userId) return json({ error: "unauthorized" }, 401);
    if (profilNejde) {
      logOps("model_error", { stage: "profile" });
      return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
    }
    kdo = userId;
    // ── Rate limiting ── (hned po přihlášení; do 2026-12-30 až za skládáním promptu, které stojí výpočet a čtyři dotazy do databáze)
    const rlKey = `claude:user:${userId}`;
    const { data: allowed, error: rlErr } = await sb().rpc("check_rate_limit", {
      p_key: rlKey, p_window_seconds: 60, p_max_requests: 10,
    });
    if (rlErr) {   // výpadek databáze, ne spěch člověka (2026-12-31)
      console.error("rate limit check failed:", rlErr.message); logOps("model_error", { stage: "rate_limit" });
      return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
    }
    if (!allowed) {
      return json({ error: "rate_limited", message: "Too many requests. Please wait a moment." }, 429);
    }
    // ── F3a (2026-11-02, owner „ok, pokračuj s F3a“): prompt skládá SERVER ze zápisu appky (`stin`), text od prohlížeče se nepoužije ──
    // Proč a co server od prohlížeče nebere (postava, korekce, engine, myšlenka ✦, cena, strop odpovědi): hlavička _shared/prompt_server.mjs.
    // Až po přihlášení — tarif rozhoduje o myšlence ✦ a skládání stojí CPU. Admin bez zápisu (shrine, gen_batch, evaly) jede dál na svém
    // textu; komukoli jinému bez zápisu proxy čtení odmítne (appka zápis posílá od 2026-10-21, F2). Zápis, který nejde složit, se odmítne
    // i jemu: jinak by stačilo poslat rozbitý zápis a model by dostal vlastní text. Jen selhání načtení balíčku (útočník ho nevyvolá)
    // pustí čtení po staru — výpadek kódu nesmí zastavit všechna čtení; jde do ops_events jako chyba.
    let zivotniServer: { cislo: number; lang: string } | null = null;   // životní runa ze skládání — zapíše se po úspěchu (níž)
    let denServer: { runa: string; lang: string; otevreno: string; losy?: Record<string, unknown> | null; verze?: string | null; rod?: string | null } | null = null;   // runa dne ze skládání — runa, jazyk, komu je otevřená
    // F3b: stav sáčku po skládání (uloží se po úspěchu, jen když se změnil) · los do deníku a appce · prompt pro admina (rozbor čtení)
    let stavServer: Record<string, string> | null = null, stavPuvodni = "", drawsServer: unknown = null, promptAdmin = "";
    if (prompt && mode !== "resave" && mode !== "life_rune_reset") {
      const zapis = body.stin && typeof body.stin === "object" ? body.stin : null;
      if (!zapis && !isAdmin) {
        return json({ error: "update_app", message: "The runes are quiet. Reload the app and try again." }, 400);
      }
      if (zapis) {
        // 2026-12-27 (zkouška odolnosti, T-19): načtení balíčku a skládání zvlášť. Do té doby je držel jeden try, takže i zápis, na kterém
        // skládání SPADLO (mode "constructor", builder jako objekt), dopadl jako výpadek balíčku a k modelu šel text prohlížeče — v režimu
        // životní runy zdarma a dokola. Teď je pád skládání odmítnutí jako každá jiná chyba zápisu. Hlídá verify_server_podvrh.js.
        // deno-lint-ignore no-explicit-any
        let sv: any = null, slozPromptServer: any = null, detail: Record<string, unknown> = {};
        try { ({ slozPromptServer } = await import("../_shared/prompt_server.mjs")); }
        catch (e) { detail = { server: true, chyba: "import: " + String((e as Error)?.message || e).slice(0, 180) }; }
        if (slozPromptServer) try {
          // F3b (2026-11-02, owner „1. ano“): losuje server — náhoda serveru, sáček z prompt_state, poslední obraz z deníku.
          // Text appky se tím od serverového liší (jiný los), proto se už neporovnává; shodu se stejným losem hlídá smoke ㊍.
          const [uloz, posledniObraz, askCteni] = await Promise.all([stavZDb(userId as string), posledniObrazZDb(userId as string, zapis),
            mode === "ask" ? askCteniZeServeru(userId as string, journal, body.ask_listek) : Promise.resolve(null)]);
          stavPuvodni = JSON.stringify(uloz);
          sv = slozPromptServer(zapis, { mode, tier: userTier, admin: isAdmin, korekce: await korekceZDb(), vlastni: { uloz, posledniObraz }, askCteni });
          detail = sv.chyba ? { server: true, vlastni: true, chyba: sv.chyba }
            : { server: true, vlastni: true, builder: sv.builder, delka_server: String(sv.prompt).length, nahod: sv.los?.nahod ?? null,
                ...(mode === "ask" ? { ask_overeno: askCteni !== null, ask_nahrazeno: !!sv.askNahrazeno } : {}) };
        } catch (e) { sv = { chyba: "compose_failed" }; detail = { server: true, vlastni: true, chyba: "compose: " + String((e as Error)?.message || e).slice(0, 180) }; }
        zapisStin(detail);
        if (sv && sv.chyba) {
          if (!isAdmin) return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 400);
        } else if (sv) {
          system = sv.system; prompt = sv.prompt; spreadCost = sv.cena;
          if (sv.maxTokens) cappedMaxTokens = sv.maxTokens;
          if (journal && sv.denik) Object.assign(journal, sv.denik);   // druh a runy do deníku z vlastního skládání, ne od prohlížeče
          zivotniServer = sv.zivotni || null;
          denServer = sv.dne || null;
          stavServer = sv.stav || null; drawsServer = sv.draws || null;
          if (journal && sv.draws) journal.draws = sv.draws;   // co si prompt vylosoval — ze serverového losu, ne z textu prohlížeče
          if (isAdmin) promptAdmin = sv.prompt;
          // strop délky znovu na serverovém textu — otázka v zápisu může být delší než text, který prohlížeč poslal
          if (prompt.length > MAX_PROMPT_CHARS || system.length > MAX_SYSTEM_CHARS) {
            return json({ error: "too_long", message: "That is more than the runes can hold at once. Try a shorter question." }, 400);
          }
        }
      }
    }

    // ── RESAVE: re-persist a reading/ask the client stashed locally when the DB was down.
    // No Claude call, no deduction, no cap — but rate-limited (same bucket, above) so a client
    // cannot spam its own journal. Idempotent on the client id / ask_entry_id; returns { saved }.
    if (mode === "resave") {
      if (!journal || !userId) return json({ saved: false });
      // 2026-12-26 (údržba): jen text, který napsal server — podpis dostala appka s čtením, které se nepovedlo zapsat (textUlozeni).
      const psano = String(journal.model_text ?? "");
      if (!(await overServer(journal.podpis, userId, textUlozeni(journal, psano)))) return json({ saved: false, error: "unsigned" }, 403);
      delete journal.answer;   // odpověď Asku do deníku z podepsaného textu (jako při prvním zápisu), ne z pole navíc
      const r = await persistJournal(journal, userId, psano, false);
      return json({ saved: journal.kind === "ask" ? r.askSaved : !!r.readingId });
    }

    // ── ADMIN: reset zivotni runy (KUKY 2026-09-14) ─────────────────────────
    // Navrat tlacitka odstraneneho 2026-07-19 (§26). Tehdejsi vada: klient mazal sam pod roli
    // `authenticated` (trigger trg_life_rune_immutable ho blokoval) a tlacitko v DOM nebyla
    // brana. Ted: admin se overuje TADY z JWT (ne z DOM) a maze service_role. Sloupce zrcadli
    // sql/admin_reset_life_rune.sql — vc. zalozeni, jinak by zustal strom „zalozeny" bez runy
    // (§13). Cteni v `readings` se nemazou: reset rusi zalozeni, ne historii. Zadny Claude call.
    if (mode === "life_rune_reset") {
      if (!isAdmin) {
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 403);
      }
      const { error: rerr } = await sb().from("user_profiles").update({
        life_rune_number: null, life_rune_text: null, life_rune_lang: null,
        dob_day: null, dob_month: null, dob_year: null,
        tree_name: null, tree_founded_at: null, founding_reading_id: null,
      }).eq("id", userId);
      if (rerr) {
        console.error("life_rune_reset failed:", rerr.message);
        return json({ error: "server_error" }, 500);
      }
      return json({ reset: true });
    }

    // ── Eligibility (rune_seeker only) — decide the plan, DO NOT deduct yet ──
    // Deduction is applied after a verified-successful reading (credit safety).
    let deductPlan: DeductPlan = { kind: "none" };
    // 2026-10-11 (owner „předěláme admin. bude mít přesně to co má premium, takže 75 čtení a pak automatickou obnovu, ať to vidím, jak
    // to vypadá“): admin se v appce počítá jako premium — zámek, měsíční strop i odečet jednotek. Do té doby se neúčtoval vůbec. Mimo
    // počítadlo zůstávají jen nástroje, které jdou adminovým tokenem — gen_batch.js (evaly a pokusy by jinak jedly jeho 75 jednotek
    // a souběžné volání by narazilo na zámek) a shrine teach. Ohlásí se eval:true; ne-adminovi se příznak ignoruje, strop si nikdo nevypne.
    const bezPocitani = isAdmin && evalFlag === true;
    // Zámek: jedno volání modelu naráz na účet. 2026-10-11 jen účtovaná čtení (BACKLOG část 40, nález CODE-read (m)); od 2026-12-29 i Ask
    // a rituály (životní runa, Norny, rozbor jména): jejich strop se čte z databáze, a než se první odpověď zapsala, prošly souběžné
    // požadavky všechny — model se zaplatil víckrát a Ask nad limit prošel. Bere se VŽDY před čtením stropu nebo zůstatku, jinak by
    // požadavek se starou hodnotou prošel po uvolnění. Runa dne ne: běží vedle čtení a víc než jeden řádek za den nedovolí klíč tabulky.
    const vezmiZamek = async (): Promise<Response | null> => {
      if (zamek || bezPocitani) return null;
      const token = crypto.randomUUID();
      const { data: vzat, error: zErr } = await sb().rpc("acquire_reading_lock", { p_user_id: userId, p_token: token, p_ttl_seconds: 600 });
      if (zErr) {
        // Fail OPEN jako měsíční strop: výpadek DB (nebo proxy nasazená dřív než SQL) nesmí zastavit čtení — cena omylu je
        // stav před 2026-10-11 bez zámku. Jde do logu.
        console.error("reading lock unavailable (allowing):", zErr.message);
        return null;
      }
      // Klient každé 429 ukáže jako „počkej chvíli“ (err_rate_limited); po dokončení běžícího čtení projde.
      if (!vzat) return json({ error: "reading_in_progress", message: "A reading is already being drawn. Wait for it to finish." }, 429);
      zamek = { user: userId as string, token };
      return null;
    };

    // ── Ask Rúnar: počet na čtení podle tarifu (2026-09-25) ───────────────────────────
    // Dřív „PREMIUM ONLY“ a zdarma jen PRVNÍ Ask — druhý by prémiovému uživateli strhl měsíční čtení a Standard by
    // dostal 403. Teď: tarif bez Asku (askLimit 0) → 403 jako dřív (skrytý box není brána); pravý follow-up (kind 'ask'
    // na vlastním čtení) je zdarma, dokud follow_up nemá askLimit položek; nad limit se ODMÍTNE a NIC se nestrhne.
    // Ask bez ověřitelného čtení (neuložené čtení pro někoho) dál počítá jako čtení — „any doubt -> it counts“.
    // (isAdmin výš dává userTier 'premium' → admin má 2.) ⚠️ Dva souběžné Asky od 2026-12-29 neprojdou (vezmiZamek); do té doby
    // oba viděly starý počet. Zápis do deníku je od 2026-09-27 atomický (append_follow_up).
    const askLimit = ASKS_PER_READING[userTier] ?? 0;
    // Číslo výměny jen krátký text; cokoli jiného = bez čísla (výměna se vždycky přidá a počítá).
    if (journal?.kind === "ask" && !(typeof journal.ask_entry_id === "string" && journal.ask_entry_id.length <= 64)) journal.ask_entry_id = null;
    if (mode === "ask" && askLimit < 1) {
      return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 403);
    }
    let legitAsk = false;
    if (mode === "ask") { const stuj = await vezmiZamek(); if (stuj) return stuj; }
    if (mode === "ask" && journal?.kind === "ask" && journal?.reading_id && userId) {
      const { data: parent } = await sb().from("readings")
        .select("follow_up").eq("id", journal.reading_id).eq("user_id", userId).maybeSingle();
      if (parent) {
        const vymeny = Array.isArray(parent.follow_up) ? parent.follow_up : [];
        const used = vymeny.length;
        // Výměna se stejným číslem už ve čtení je (2026-12-27): append_follow_up ji podruhé nepřidá, takže `used` nerostlo a Premium se
        // ptal dokola zdarma. Teď dostane uloženou odpověď bez modelu — totéž, co potřebuje appka, které se odpověď cestou ztratila.
        const uz = journal.ask_entry_id ? vymeny.find((v: { id?: unknown }) => v?.id === journal.ask_entry_id) : null;
        if (uz) return json({ text: String(uz.a ?? ""), ask_saved: true, stored: true });
        if (used >= askLimit) {
          return json({ error: "ask_limit", message: "The runes have answered all they will for this reading." }, 403);
        }
        legitAsk = true;
      }
    }
    // ── Ask k NEuloženému čtení (pro někoho jiného) — owner 2026-10-31: „pro někoho jiného bude mít to stejné jako pro samotného
    // uživatele“. Do té doby takové čtení nemělo reading_id, Ask spadl mezi čtení a strhl jednotku. Čtení se neukládá (třetí osoba nic
    // neodsouhlasila), takže strop Asků nejde počítat z follow_up — počítá se ve voice_tickets: podpis čtení (týž, který nese hlas,
    // _shared/voice_ticket.ts) + sloty „t:<odvozId(nonce, ask-N)>“, N = 1..askLimit. Slot se zapíše až PO úspěšné odpovědi (níž),
    // jako u uloženého čtení follow_up — selhaný model otázku nesebere. Bez platného podpisu se Ask účtuje jako dřív.
    let askSloty: string[] | null = null;
    const askListek = body.ask_listek;
    if (mode === "ask" && !legitAsk && userId && askListek && typeof askListek === "object") {
      const nonce = await overServer(askListek.ticket, userId, String(askListek.text ?? ""));
      if (nonce) {
        askSloty = [];
        for (let n = 1; n <= askLimit; n++) askSloty.push("t:" + await odvozId(nonce, "ask-" + n));
        const { data: pouz, error: pErr } = await sb().from("voice_tickets").select("id").in("id", askSloty);
        if (pErr) console.error("ask slots read failed (allowing):", pErr.message);   // fail open jako zámek a strop: výpadek DB Ask nezastaví
        if (!pErr && (pouz?.length ?? 0) >= askLimit) return json({ error: "ask_limit", message: "The runes have answered all they will for this reading." }, 403);
        legitAsk = true;
      }
    }
    // ── Zivotni runa je ZDARMA — a cenu urcuje SERVER, ne klient ─────────────
    // Neceni se podle `spread_cost` (to je cislo od klienta, proto ta podlaha
    // Math.max(1,...) niz), ale podle `mode`. Druha pulka je stejne dulezita:
    // bez overeni, ze runa jeste neexistuje, by slo mode:'life_rune' spamovat —
    // zapis by DB trigger odmitl, ale Claude by se zavolal (a zaplatil) pokazde.
    const isLifeRune = mode === "life_rune";
    const isFounding = mode === "founding";
    // Rozbor jmena (2026-09-11): samostatna volba vedle zivotni runy, taky zdarma a taky
    // jednou za ucet — jinak by byl volny mod dirou na penize.
    const isNameLore = mode === "name_lore";
    // Runa dne (2026-11-15, KUKY 2026-11-14 „jen text… jednou denně… jen přihlášení“; DECISIONS 2026-11-14 (6)): zdarma, jen text,
    // JEDNOU za islandský den (= UTC) na účet — při znovuotevření týž text z tabulky rune_day (sql/2026-11-15_rune_day.sql), model se
    // nevolá. Komu je otevřená, říká config (RUNE_OF_DAY.open_to, přes skládání): 'testers' = testeři a admin, 'all' = každý přihlášený.
    // Na rozdíl od ostatních rituálů fail CLOSED: bez tabulky by „jednou denně“ nic nehlídalo a zdarma režim by byl dírou na peníze.
    const isRuneDay = mode === "rune_day";
    const denDnes = new Date().toISOString().slice(0, 10);   // islandský čas = UTC (owner 2026-11-14: „4. islandský“)
    // Dva RITUALNI mody. Oba zdarma, oba textove (hlas = 95 % ceny cteni, a ten se
    // nekona). Zdarma je nedela cislo od klienta, ale tenhle `mode` — proto zustava
    // podlaha Math.max(1, spread_cost) niz: klient si zdarma rict nesmi.
    const isRitual = isLifeRune || isFounding || isNameLore || isRuneDay;
    // Admin smí táhnout runu dne znovu týž den (KUKY 2026-11-15 „reset tlačítko pro opakování vícekrát za den“): uložený text se nevrátí,
    // nový ho přepíše. isAdmin je z JWT (výš) — příznak od ne-admina nic nezmění.
    const rodZnovu = isRuneDay && isAdmin && body.rod_znovu === true;
    // Rozbor jmena: kolikrat smi model psat. 1. rozbor + JEDNO precteni po zmene severskeho
    // jmena (KUKY 2026-09-12). ZRCADLI v2/runar-config.js NAME_LORE_LIMIT — Deno klientsky
    // config neimportuje; shodu hlida smoke (verify_monthly_limits.js).
    const NAME_LORE_LIMIT = 2;
    let nameLorePrev: { count: number; name: string } | null = null;
    if (isRitual) {
      if (!userId) {
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 401);
      }
      if (!isRuneDay) { const stuj = await vezmiZamek(); if (stuj) return stuj; }
      const { data: pr, error: prErr } = await sb()
        .from("user_profiles").select("life_rune_text, tree_founded_at, name_lore_text, norse_name, name_lore_for, name_lore_count, is_tester")
        .eq("id", userId).maybeSingle();
      if (isRuneDay) {
        if (!denServer) return json({ error: "update_app", message: "The runes are quiet. Reload the app and try again." }, 400);
        if (prErr) {
          console.error("rune day profile read failed:", prErr.message);
          return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
        }
        if (denServer.otevreno !== "all" && !isAdmin && !pr?.is_tester) {
          return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 403);
        }
        const { data: dr, error: dErr } = await sb().from("rune_day").select("rune, text, lang, text_id")
          .eq("user_id", userId).eq("den", denDnes).maybeSingle();
        if (dErr) {
          console.error("rune day read failed:", dErr.message);
          return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
        }
        // 2026-12-05 (hlášení 12967a15: Sigrún dostala runu dne anglicky, appku měla islandsky; owner „platí pro všechno stejné pravidlo …
        // nic nebude v jiném jazyce než zbytek“): uložený text dne v jiném jazyce, než ve kterém appka teď žádá → TÁŽ runa z knihovny
        // v jazyce požadavku (přednost má varianta se stejným číslem), řádek dne se přepíše. Bez modelu, cena 0; jednou denně dál platí
        // (runa dne se nemění, mění se jen jazyk). Knihovna má všech 25 run v EN i ve třech islandských rodech (ověřeno 2026-12-05).
        if (dr && !rodZnovu && dr.lang && dr.lang !== denServer.lang) {
          const rodP = denServer.rod || "hk";
          const vJazyce = (KNIHOVNA.texty as Array<Record<string, any>>).filter((t) => t.ok && t.runa === dr.rune
            && t.lang === denServer!.lang && (t.lang !== "is" || t.rod === rodP));
          const cislo = String(dr.text_id || "").split("-")[1];
          const t = vJazyce.find((x) => String(x.id).split("-")[1] === cislo) || vJazyce[0];
          if (t) {
            const { error: pErr } = await sb().from("rune_day").update({ lang: denServer.lang, text: t.text, text_id: t.id,
              prompt_version: t.verze ?? null, draws: t.losy ?? null }).eq("user_id", userId).eq("den", denDnes);
            if (pErr) console.error("rune day language switch persist failed:", pErr.message);   // text vydat i tak — je to týž den a táž runa
            return json({ text: t.text, rune: dr.rune, stored: true, library: true });
          }
          console.error("rune day language switch: no library text for", dr.rune, denServer.lang);
        }
        if (dr && !rodZnovu) return json({ text: dr.text, rune: dr.rune, stored: true });
        // Knihovna (2026-11-17, owner „vyrobíme jich několik a budeme je střídat … čtení jedné runy se nesmí opakovat“): schválený text
        // téže runy, jazyka a (v islandštině) rodu, jehož VARIANTU člověk u té runy ještě neviděl — bez volání modelu, cena 0.
        // Viděné varianty = jeho řádky rune_day s text_id (sql/2026-11-17_rune_day_text_id.sql). Dojdou-li, píše model jako dosud a ten
        // text se později převezme do knihovny ke kontrole (scripts/runa_dne_knihovna.js --z-produkce).
        const variantaZ = (id: string) => id.replace(/-(kk|kvk|hk)$/, "");
        const kandidati = (KNIHOVNA.texty as Array<Record<string, any>>).filter((t) => t.ok && t.runa === denServer!.runa
          && t.lang === denServer!.lang && (t.lang !== "is" || t.rod === (denServer!.rod || "hk")));
        if (kandidati.length) {
          const { data: hist, error: hErr } = await sb().from("rune_day").select("text_id")
            .eq("user_id", userId).eq("rune", denServer.runa).not("text_id", "is", null);
          if (hErr) console.error("rune day history read failed:", hErr.message);   // bez sloupce text_id (před SQL) = nic neviděl
          const videno = new Set((hist || []).map((h: { text_id: string }) => variantaZ(String(h.text_id))));
          const volne = kandidati.filter((t) => !videno.has(variantaZ(String(t.id))));
          if (volne.length) {
            const t = volne[Math.floor(Math.random() * volne.length)];
            const radek = { user_id: userId, den: denDnes, rune: denServer.runa, lang: denServer.lang, text: t.text,
              prompt_version: t.verze ?? null, draws: t.losy ?? null, text_id: t.id };
            const zapis = (r: Record<string, unknown>) => rodZnovu
              ? sb().from("rune_day").upsert(r, { onConflict: "user_id,den" }) : sb().from("rune_day").insert(r);
            let { error: kErr } = await zapis(radek);
            if (kErr && (kErr.code === "42703" || kErr.code === "PGRST204")) {
              const { text_id: _bez, ...bezId } = radek; ({ error: kErr } = await zapis(bezId));
            }
            if (kErr && kErr.code === "23505") {
              const { data: d2 } = await sb().from("rune_day").select("rune, text").eq("user_id", userId).eq("den", denDnes).maybeSingle();
              if (d2) return json({ text: d2.text, rune: d2.rune, stored: true });
            }
            if (kErr) {
              // Bez uloženého řádku by „jednou denně“ nic nehlídalo — text z knihovny nevydat, ať se nedá brát zdarma dokola.
              console.error("rune day library persist failed:", kErr.message);
              return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
            }
            return json({ text: t.text, rune: denServer.runa, library: true });
          }
        }
      }
      if (prErr) {
        // Fail OPEN, stejna posture jako mesicni strop: vypadek cteni nesmi zablokovat
        // zalozeni stromu. Cena omylu je jedno textove volani za ~$0.005 a zapis
        // zivotni runy stejne hlida trigger trg_life_rune_immutable.
        console.error("ritual precheck failed (allowing):", prErr.message);
      } else if (isLifeRune && pr?.life_rune_text) {
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 409);
      } else if (isFounding && !pr?.life_rune_text) {
        // Zalozeni je KROK 2. Bez zivotni runy neni z ceho stavet kmen — a hlavne
        // by tenhle mod jinak byl Norny zdarma pro kohokoli, kdo si o nej rekne.
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 409);
      } else if (isFounding && pr?.tree_founded_at) {
        return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 409);
      } else if (isNameLore) {
        // Rozlisene kody, at klient umi rict PROC (bez nich by clovek cetl „zkus pozdeji" a cekal marne).
        const nn = String(pr?.norse_name ?? "").trim();
        const cnt = Number(pr?.name_lore_count ?? 0);
        if (!nn) {
          return json({ error: "name_lore_no_name", message: "The runes are quiet. Try again shortly." }, 409);
        }
        // Admin testuje rozbory nekonecne (KUKY 2026-09-14: „potrebuju mit moznost menit
        // jmeno nekonecne") — `done` i strop se preskakuji. Rozhoduje JWT (isAdmin vyse),
        // ne nic od klienta; bezne ucty drzi strop dal.
        if (String(pr?.name_lore_for ?? "") === nn && !isAdmin) {
          return json({ error: "name_lore_done", message: "The runes are quiet. Try again shortly." }, 409);
        }
        if (cnt >= NAME_LORE_LIMIT && !isAdmin) {
          return json({ error: "name_lore_limit", message: "The runes are quiet. Try again shortly." }, 409);
        }
        nameLorePrev = { count: cnt, name: nn };
      }
    }

    const countsAsCast = !legitAsk && !isRitual;
    // Účtované čtení: zámek PŘED čtením zůstatku (vezmiZamek výš) — kdyby se bral až po něm, požadavek, který zůstatek přečetl před
    // cizím odečtem a zámek dostal až po jeho uvolnění, by prošel podruhé. Nástroje s eval:true ne (bezPocitani).
    if (countsAsCast) { const stuj = await vezmiZamek(); if (stuj) return stuj; }
    if ((userTier === "standard" || userTier === "premium") && userId && countsAsCast && !bezPocitani) {
      const limit = MONTHLY_LIMITS[userTier];
      const mKey = monthKey();
      const { data: prof, error: mErr } = await sb()
        .from("user_profiles").select("month_units, month_key").eq("id", userId).maybeSingle();
      if (mErr) {
        // Columns missing / read failed: fail OPEN. Blocking a paying subscriber over an
        // infrastructure hiccup is worse than letting one reading through; it is logged.
        console.error("monthly cap read failed (allowing reading):", mErr.message);
      } else {
        const used = prof?.month_key === mKey ? (prof?.month_units ?? 0) : 0;
        const cost = spreadCost;   // sanitizovano vys — NaN/zaporne/Infinity neprojde
        if (used + cost > limit) {
          return json({
            error:   "monthly_limit",
            message: "This month's readings are all drawn. They return with the new month.",
          }, 402);
        }
        deductPlan = { kind: "monthly", used, cost, mKey };
      }
    }

    if (userTier === "rune_seeker" && !isRitual) {
      // 2026-10-09 (KUKY „opravit obě chyby, co našel code-read“; BACKLOG „Kontrola architektury — claude-proxy“ bod 1): volné čtení
      // je jen na single. Spread (spreadCost > 1 — každý spread v SPREAD_COSTS stojí 2–5 jednotek, single 1) jde placenou větví i
      // s use_credit:false. Do té doby free větev cenu nečetla a nový Rune Seeker si za své jedno volné čtení poctivým UI vzal třeba
      // Yggdrasil (klient posílal use_credit:false, kdykoli měl free_balance > 0). Kdo kredity má, zaplatí jimi a volné čtení mu
      // zůstane na single; kdo nemá, dostane 402 no_credits — klient to od téhož dne pozná už před tahem (startReading).
      if (use_credit || spreadCost > 1) {
        // ── Paid credit reading — spread_cost = reading units from SPREAD_COSTS (not runes) ──
        const cost = spreadCost;   // sanitizovano vys — NaN/zaporne/Infinity neprojde
        // 2026-10-11: zůstatek znovu PO zámku — `creditsBalance` z ověření přihlášení se četl před ním a souběžný požadavek
        // mohl mezitím odečíst. Selže-li čtení, platí původní hodnota (jako do té doby).
        const { data: kp, error: kErr } = await sb().from("user_profiles").select("credits_balance").eq("id", userId).maybeSingle();
        if (!kErr && kp) creditsBalance = kp.credits_balance ?? 0;
        if (creditsBalance < cost) {
          return json({ error: "no_credits", message: "Not enough credits. Redeem a reading gift card or upgrade." }, 402);
        }
        deductPlan = { kind: "paid", cost };

      // (Removed here: an empty `else if (mode === "ceremonial")` that handed a free reading
      // — no deduction, no check — to ANY request carrying the client string mode:'ceremonial'.
      // The Gathering reading that used it is unreachable from the UI, so it served only
      // crafted abuse. When the Gathering returns with the Tree it pays its credits via the
      // paid path above, not a bypass.)
      } else {
        // ── Free balance reading (single rune only) — 1 at registration, no replenish (model B) ──
        if (userId) {
          const { data: profile, error: fErr } = await sb()
            .from("user_profiles")
            .select("free_balance")
            .eq("id", userId)
            .maybeSingle();
          if (fErr) {   // jako u profilu výš: výpadek není „volné čtení je pryč“
            console.error("free balance read failed:", fErr.message); logOps("model_error", { stage: "profile" });
            return json({ error: "unavailable", message: "The runes are quiet. Try again shortly." }, 503);
          }

          const freeBalance = profile?.free_balance ?? 0;
          if (freeBalance <= 0) {
            return json({
              error:   "no_credits",
              message: "Your free reading has been drawn. Redeem a reading gift card to continue.",
            }, 402);
          }
          deductPlan = { kind: "free", freeBalance };
        }
      }
    }

    // ── Build system array ────────────────
    // 2026-10-11 bez cache_control (nález CODE-read (n), BACKLOG část 41): zápis do cache se platí 1,25× vstupu a skoro se z něj
    // nečte (za 30 dní z cache 1 % vstupu u opus-4-8, 13 % u opus-5) — přirážka bez návratu. Claude je záloha za sol.
    const baseSystem = system || "";
    const systemParts: Array<{ type: "text"; text: string }> = [];
    if (baseSystem)      systemParts.push({ type: "text", text: baseSystem });

    // ── GPT-6 sol — od 2026-10-09 každé volání modelu (DECISIONS 2026-10-09 (13)); při chybě níž normální cesta přes Claude ──
    let data: any = null;
    let text = "";
    // 2026-09-28 (KUKY: „ano zapisovat, ať víme“): doba odpovědi a pokusy do usage — druhý Ask u Mannaz trval dlouho a z dat
    // nešlo říct proč (usage neslo jen model, který nakonec odpověděl).
    const t0 = Date.now();
    const tries: string[] = [];
    // Sem dojdou jen režimy, které volají model (resave a life_rune_reset se vrátily výš): čtení, spready, založení, Ask,
    // životní runa i rozbor jména. Všechny jdou na sol — KUKY „výhradně“, a souhlas testerů jmenuje Anthropic jen jako zálohu:
    // kdyby sem kterýkoli režim šel mimo sol bez výpadku, text souhlasu by přestal platit. Opus 5 jen admin (engine 'opus' —
    // srovnávací přepínač; ne-admin by si jinak za stejný kredit vybral model 2,5× dražší za token).
    const useSol = !(isAdmin && engine === "opus");
    if (useSol) {
      const openaiKey = Deno.env.get("OPENAI_API_KEY");
      const sol = openaiKey ? await callSol(baseSystem, String(prompt ?? ""), cappedMaxTokens, openaiKey) : null;
      if (sol && !sol.text && sol.usage) await ucetModelu(userId, mode, SOL_MODEL, { ...sol.usage, ms: Date.now() - t0, empty: true });
      if (sol?.text && rozbitaOdpoved(sol.text)) {
        console.warn("sol: broken segments, " + sol.text.length + " characters");
        if (sol.usage) await ucetModelu(userId, mode, SOL_MODEL, { ...sol.usage, ms: Date.now() - t0, broken: true });
        sol.text = "";
      }
      if (sol?.text) { text = sol.text; data = { model: SOL_MODEL, usage: sol.usage }; tries.push("sol"); }
      else { tries.push("sol:fail"); console.warn("sol unavailable — falling back to Claude"); logOps("model_fallback", { from: SOL_MODEL }); }
    }

    if (!text) {
    // ── Call Claude (timeout + retry) ──
    const anthropicKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!anthropicKey) return json({ error: "API key not configured" }, 500);

    // Na přetížení (429/5xx po vyčerpání interních pokusů) jde čtení na další model řetězu, ať místo 503 přijde čtení.
    // 4xx (skutečně špatný požadavek) dál NEpropadá. (Do 2026-10-04 tu stálo „Primary Opus 4.8 … fall back to Opus 4.7“ —
    // od 2026-09-24 neplatí, platný řetěz stojí o pár řádků níž.)
    // sonnet-5 dropped as last-resort 2026-08-17: unpredictable thinking-token cost,
    // owner wanted it gone not replaced (see RUNAR_PRICING.md "Volba modelu čtení").
    // 2026-09-24: primární claude-opus-5, fallback claude-opus-4-8 (owner „chci přejít na Opus 5“; slepí soudci 20 : 8,
    // v IS 8 : 0; stejná cena — RUNAR_EVAL_LOG 2026-09-24 (1)+(2)). Opus 4.7 z řetězu vypadl, fallback je dnešní model.
    // 2026-10-13: Opus 4.8 z řetězu ven — jeho API vyprší (owner 2026-10-13); poslední článek by jen vracel chybu modelu místo chyby
    // přetížení. Za sol tak zůstává Opus 5; další zálohu owner nechtěl (Sonnet 5 pryč 2026-08-17, viz výš).
    const MODELS = ["claude-opus-5"];
    let result: { ok: true; data: any } | { ok: false; status: number; error: string } =
      { ok: false, status: 503, error: "no attempt" };
    for (const model of MODELS) {
      result = await callClaudeWithRetry({
        model,
        max_tokens: cappedMaxTokens,
        system:   systemParts.length > 0 ? systemParts : undefined,
        messages: [{ role: "user", content: prompt }],
        // Opus 5 bez vypnutého přemýšlení na max_tokens 700 spálí vše na thinking a vrátí PRÁZDNÝ text
        // (změřeno CODE-read: stop_reason max_tokens, 0 znaků).
        ...(model.indexOf("opus-5") !== -1 ? { thinking: { type: "disabled" } } : {}),
      }, anthropicKey, tries);
      if (result.ok) break;
      // Fall back only on a genuine overload (429/5xx), NOT on a timeout (504) — a slow
      // generation would just time out again on the next model and blow the time budget.
      const overloadClass = result.status === 429 || (result.status >= 500 && result.status !== 504);
      if (!overloadClass) break;   // 4xx or timeout = a fallback model won't help
      console.warn(`model ${model} overloaded (${result.status}) — trying fallback`);
    }

    // Upstream failure — NOTHING was deducted, so no credit is lost. The USER only ever
    // sees the graceful "runes are quiet" message — NEVER the real cause (billing / auth /
    // config / overload). The real status is logged server-side only (edge logs), for the
    // keeper to diagnose. Do NOT surface the cause to the client — that is intentional.
    if (!result.ok) {
      console.error("claude call failed:", result.status, result.error);
      logOps("model_error", { stage: "claude", status: result.status });
      return json({
        error:   "overloaded",
        message: "The runes are quiet right now — please try again in a moment.",
      }, 503);
    }

    data = result.data;
    // A 2xx body that still carries an error object = a genuine bad request; do
    // not retry, do not deduct.
    if (data?.error) {
      console.error("claude 2xx with error:", data.error.message ?? "");
      logOps("model_error", { stage: "body_error" });
      return json({ error: "server_error", message: "The runes are quiet. Try again shortly." }, 400);
    }

    // Text podle TYPU bloku, ne první blok (2026-09-24): kdyby model vrátil napřed blok přemýšlení,
    // content[0].text by byl prázdný a čtení by skončilo chybou „empty“, přestože text přišel.
    text = (Array.isArray(data?.content) ? data.content : [])
      .filter((c: any) => c && c.type === "text").map((c: any) => c.text || "").join("");
    const rozbita = !!text && rozbitaOdpoved(text);
    if (!text || rozbita) {
      logOps("model_error", { stage: rozbita ? "broken" : "empty", model: data?.model ?? null });
      if (data?.usage) await ucetModelu(userId, mode, data?.model ?? null, { ...data.usage, ms: Date.now() - t0, ...(rozbita ? { broken: true } : { empty: true }) });
      return json({
        error:   "empty",
        message: "No reading came through — please try again.",
      }, 503);
    }
    }   // konec cesty přes Claude (sol ji přeskočí, když vrátil text)

    // ── Reading succeeded — NOW deduct the credit/balance ──
    const creditsRemaining = await applyDeduction(deductPlan, userId,
      mode === "ask" ? "ask" : "reading", journal?.id ?? null);

    // Ask k neuloženému čtení: zapsat první volný slot (viz askSloty výš). Obsazený slot = 23505, zkusit další; jiná chyba jen do logu.
    if (askSloty && userId) {
      for (const id of askSloty) {
        const { error: sErr } = await sb().from("voice_tickets").insert({ id, user_id: userId });
        if (!sErr) break;
        if (sErr.code !== "23505") { console.error("ask slot write failed:", sErr.message); break; }
      }
    }

    // ── Persist to the journal SERVER-SIDE, in the same request right after the deduction ──
    // Not one transaction (2026-10-09: until then this said „atomic … charged <=> journaled“): the
    // deduction and the insert are two writes. It survives the app being backgrounded/killed (the
    // server does it, not the client); if the insert itself fails, the client re-sends via
    // mode:'resave' — see persistJournal for what that does to credits_used. The client passes the
    // reading meta; the model text is composed + stored here. Non-fatal: a save failure
    // must never break a reading that already succeeded (logged for the keeper).
    // The client sends a `journal` either for a reading (insert) or an Ask Rúnar follow-up
    // (update) — so the stored record carries EVERYTHING, incl. the Ask Q&A + intention.
    // Persist server-side (idempotent). A save failure is non-fatal — the reading already
    // succeeded; the client stashes it locally and re-sends via mode:'resave' when the DB is back.
    let readingId: string | null = null;
    let askSaved = false;
    if (journal && userId) {
      const u = data?.usage ?? null;
      const r = await persistJournal(journal, userId, text, deductPlan.kind === "paid",
        u ? { ...u, model: data?.model ?? null, ms: Date.now() - t0, tries } : null);
      readingId = r.readingId;
      askSaved  = r.askSaved;
    }

    // Účet plateb za model (2026-11-16, owner „jak to, že se neukládá? platíme, tak se to má ukládat!“): KAŽDÉ úspěšné volání, i to,
    // které do deníku nejde (čtení pro někoho, životní runa, rozbor jména, runa dne). Do té doby jen readings.usage = jen čtení v deníku.
    // Tabulka: sql/2026-11-16_model_usage.sql. Selhání zápisu čtení nezastaví (jen log) — text už je hotový a zaplacený.
    if (userId && data?.usage) await ucetModelu(userId, mode, data?.model ?? null, { ...data.usage, ms: Date.now() - t0, tries }, readingId);

    // ── Hlas ke čtení, které se neuložilo (2026-10-11, DECISIONS (61)) ──
    // Uložené čtení si elevenlabs-proxy najde podle reading_id; tohle (pro někoho jiného, nebo když zápis selhal) dostane podpis —
    // elevenlabs-proxy pak přečte jen PŘESNĚ tenhle text, jen tomuhle uživateli a jen jednou. Jen obyčejná čtení (mode ""):
    // zakládací Norny se nečtou nahlas, Ask, životní runa a rozbor jména hlas nemají.
    let voice: { text: string; ticket: string } | null = null;
    if (userId && !readingId && mode === "") {
      const vt = normalizuj(textKHlasu(composeReading(text)));
      const tk = await podepisServer(userId, vt);
      if (tk) voice = { text: vt, ticket: tk };
    }
    // Zápis do deníku selhal → podpis, se kterým ho appka pošle znovu (resave přijme jen podepsaný text).
    const ulozeni = journal && userId && (journal.kind === "ask" ? !askSaved : !readingId)
      ? await podepisServer(userId, textUlozeni(journal, text)) : null;

    // Evidence pohybu (credit_ledger) tu ZAMERNE neni: zapisuje ji DB trigger na
    // user_profiles (sql/2026-07-19_credit_ledger.sql) — chyti i rucni zasah, ktery
    // by kod nikdy nevidel. Proxy dodava jen DUVOD: p_reason/p_ref v odecitacich RPC
    // (faze 2, sql/2026-08-22_ledger_faze2_attribution.sql). Primy insert odsud byl
    // 2026-08-22 na par hodin — duploval by trigger a INSERT stejne nema ani
    // service_role. Nevracet.

    // Zalozeni se znaci AZ PO uspesnem cteni, a CAS (`is null`): dva soubezne
    // pozadavky tak zalozi strom jednou. Kdyby se znacilo pred volanim Claude,
    // selhani modelu by uzivateli sebralo zalozeni a uz by ho nezopakoval.
    if (isFounding && userId) {
      const { error: fErr } = await sb().from("user_profiles")
        .update({ tree_founded_at: new Date().toISOString(), founding_reading_id: readingId })
        .eq("id", userId).is("tree_founded_at", null);
      if (fErr) console.error("founding mark failed:", fErr.message);
    }

    // Životní runa (2026-11-02, F3a (d) — audit 2026-08-03 #3): brána „jen jednou“ výš (`isLifeRune && pr?.life_rune_text`) stála na
    // sloupci, který psal jen prohlížeč — kdo ho nezapsal, nechal si čtení životní runy psát znovu a znovu zdarma. Teď ho po úspěšném
    // čtení zapíše server: CAS `is null` (dva souběžné požadavky zapíšou jednou), service_role (trigger trg_life_rune_immutable první
    // zápis pouští). Runa a jazyk ze serverového skládání, text = `text`, který dostane prohlížeč — appka pak zapíše tytéž hodnoty
    // (runar-tree.js) a trigger je propustí, protože se nic nemění. Bez skládání (admin bez zápisu) se nezapisuje nic, jako dřív.
    // F3b: stav sáčku po úspěšném čtení (selhaný model sáček nečerpá); jen když se změnil
    if (userId && stavServer && JSON.stringify(stavServer) !== stavPuvodni) await ulozStav(userId, stavServer);

    if (isLifeRune && userId && zivotniServer) {
      const { error: lErr } = await sb().from("user_profiles")
        .update({ life_rune_number: zivotniServer.cislo, life_rune_text: text, life_rune_lang: zivotniServer.lang })
        // I prázdný text = nezapsaná (2026-12-27): prázdný si smí zapsat prohlížeč, brána výš ho bere jako žádnou runu a zápis jen přes
        // `is null` ho minul → životní runa zdarma dokola.
        .eq("id", userId).or('life_rune_text.is.null,life_rune_text.eq.""');
      if (lErr) console.error("life rune persist failed:", lErr.message);
    }

    // Runa dne: zápis dne po úspěšném čtení (service_role; appka do rune_day psát nesmí). Primární klíč (user_id, den) = jednou denně
    // i při dvou souběžných požadavcích: druhý zápis narazí (23505) a vrátí se text, který se uložil první — člověk vidí jeden text dne.
    let runaDne: string | null = null;
    if (isRuneDay && userId && denServer) {
      runaDne = denServer.runa;
      // 2026-12-31 (owner H351): člověk dostane text bez popisu runy; popis zůstane v draws.popis, ať se dá použít jinde.
      const cast = rozdelRunuDne(text);
      text = cast.text;
      const zaklad = { user_id: userId, den: denDnes, rune: denServer.runa, lang: denServer.lang, text };
      // 2026-11-16: verze promptu a losy (sql/2026-11-16_rune_day_draws.sql). Chybí-li sloupce (42703), zapíše se řádek bez nich —
      // bez řádku by „jednou denně“ nic nehlídalo a runa dne by šla táhnout zdarma znovu a znovu.
      const zapisDne = (radek: Record<string, unknown>) => rodZnovu
        ? sb().from("rune_day").upsert(radek, { onConflict: "user_id,den" })
        : sb().from("rune_day").insert(radek);
      let { error: dwErr } = await zapisDne({ ...zaklad, prompt_version: denServer.verze ?? null, draws: cast.popis ? { ...((denServer.losy as Record<string, unknown>) || {}), popis: cast.popis } : denServer.losy ?? null });
      if (dwErr && (dwErr.code === "42703" || dwErr.code === "PGRST204")) {
        console.error("rune day draws columns missing:", dwErr.message);
        ({ error: dwErr } = await zapisDne(zaklad));
      }
      if (dwErr && dwErr.code === "23505") {
        const { data: d1 } = await sb().from("rune_day").select("rune, text").eq("user_id", userId).eq("den", denDnes).maybeSingle();
        if (d1) { text = d1.text; runaDne = d1.rune; }
      } else if (dwErr) console.error("rune day persist failed:", dwErr.message);
    }

    // Rozbor jmena se uklada TADY, ne v klientovi — klient uz na `name_lore_text` grant nema.
    // CAS na `name_lore_count`: dva soubezne pozadavky zapisou jen jeden a ten druhy nic nepripocte.
    // `nameLorePrev` je null jen pri fail-open prechecku (DB vypadek) — pak se nic neuklada.
    let nameLoreSaved = false;
    if (isNameLore && userId && nameLorePrev) {
      const { data: nRows, error: nErr } = await sb().from("user_profiles")
        .update({ name_lore_text: text, name_lore_for: nameLorePrev.name, name_lore_count: nameLorePrev.count + 1 })
        .eq("id", userId).eq("name_lore_count", nameLorePrev.count).select("id");
      if (nErr) console.error("name lore persist failed:", nErr.message);
      else nameLoreSaved = Array.isArray(nRows) && nRows.length > 0;
    }

    return json({
      text,
      // Pocty tokenu + skutecny model. Bez toho davka nevi, co stala, a nejde rict,
      // jestli sedá cache (`cache_read_input_tokens` > 0). Zadny obsah, jen cisla.
      ...(data?.usage ? { usage: { ...data.usage, model: data?.model ?? null } } : {}),
      ...(readingId ? { reading_id: readingId } : {}),
      ...(voice ? { voice } : {}),
      ...(ulozeni ? { ulozeni } : {}),
      ...(mode === "ask" ? { ask_saved: askSaved } : {}),
      ...(runaDne ? { rune: runaDne } : {}),
      // F3b: los serveru (deník, Ask — význam runy) a adminovi i prompt (složení čtení v reportu); appka bez nich jede na svém
      ...(drawsServer ? { draws: drawsServer } : {}),
      ...(promptAdmin ? { prompt_admin: promptAdmin } : {}),
      ...(isNameLore && nameLorePrev
        ? { name_lore_for: nameLorePrev.name, name_lore_count: nameLorePrev.count + 1, name_lore_saved: nameLoreSaved }
        : {}),
      ...(deductPlan.kind === "paid" && creditsRemaining !== null
        ? { credits_remaining: creditsRemaining ?? Math.max(0, creditsBalance - deductPlan.cost) }
        : {}),
    });

  } catch (e) {
    // 2026-12-29: do té doby šel text výjimky jen člověku do prohlížeče — v logu ani v hlídání provozu po pádu nezbylo nic.
    console.error("claude-proxy threw:", (e as Error)?.stack || (e as Error)?.message || e);
    if (kdo) logOps("model_error", { stage: "exception", name: (e as Error)?.name ?? null });
    return json({ error: "server_error", message: "The runes are quiet. Try again shortly." }, 500);
  } finally {
    // Uvolnit zámek účtovaného čtení na KAŽDÉ cestě (čtení, 402, 503, výjimka). Selhání uvolnění nevadí — zámek vyprší sám;
    // vlastní try, protože výjimka ve finally by přebila už hotovou odpověď.
    // deno-lint-ignore no-explicit-any
    const drzi = zamek as any;   // bere se ve vezmiZamek — bez přetypování tu TypeScript vidí jen null
    if (drzi) {
      try {
        const { error: uErr } = await sb().rpc("release_reading_lock", { p_user_id: drzi.user, p_token: drzi.token });
        if (uErr) console.error("reading lock release failed (expires on its own):", uErr.message);
      } catch (e) {
        console.error("reading lock release threw (expires on its own):", (e as Error).message);
      }
    }
  }
});
