// Supabase Edge Function: redeem-code
// Verifies a gift code, adds credits to user account, marks code as used.
// Rate limit: 5 attempts / 15 min per IP and per account — brute-force protection
// Deploy: supabase functions deploy redeem-code --project-ref pmitxjvkeovijreepror --no-verify-jwt

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";
import { SERVER_KLIC } from "../_shared/klic.ts";   // serverový klíč Supabase z jednoho místa (2026-11-01, krok 9 plánu)
import { prihlaseniNejde } from "../_shared/prihlaseni.ts";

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

// Porucha u kódu = zaplacená karta, která nedala kredity (2026-12-29) → ops-watch pošle e-mail hned po první (stav „redeem“). Bez kódu.
async function kodChyba(stage: string): Promise<void> {
  try {
    const { error } = await sb().from("ops_events").insert({ kind: "redeem_error", detail: { stage } });
    if (error) console.error("ops_events insert failed:", error.message);
  } catch (e) { console.error("ops_events insert failed:", (e as Error).message); }
}
// Kód, který tenhle účet už uplatnil (2026-12-29). Do té doby druhý pokus dostal „už použitý“ i tehdy, když se první odpověď cestou
// ztratila (kredity přišly, člověk to nevěděl) nebo funkce spadla mezi označením kódu a připsáním (kredity nepřišly nikdy).
// Rozhoduje účetní kniha (credit_ledger, píše ji trigger): připsáno → do OPAKOVANI_MS táž odpověď jako napoprvé, potom „už použitý“;
// nepřipsáno → připsat teď. Před tím CAS na used_at: ze dvou souběžných pokusů projde jeden. Na kódy starší než kniha se nesahá, a dokud
// první pokus může ještě běžet (BEH_MS), nic se nepřipisuje. Hledá se jen připsání do BEH_MS po označení (2026-12-30): pozdější připsání stejné
// částky patří jinému kódu a nepřipsaný kód by se kvůli němu tvářil jako vyřízený.
const KNIHA_OD = Date.parse("2026-07-20T00:00:00Z"), OPAKOVANI_MS = 15 * 60000, BEH_MS = 60000;
// deno-lint-ignore no-explicit-any
async function mujKod(gift: any, userId: string): Promise<"credited" | "credit_now" | "running" | "used"> {
  const kdy = Date.parse(gift.used_at ?? "");
  if (gift.used_by !== userId || !(kdy > KNIHA_OD)) return "used";
  const { data, error } = await sb().from("credit_ledger").select("id").eq("user_id", userId).eq("asset", "credit").eq("delta", gift.credits)
    .gte("at", new Date(kdy - 5000).toISOString()).lte("at", new Date(kdy + BEH_MS).toISOString()).limit(1);
  if (error) throw new Error("ledger: " + error.message);
  if (data?.length) return Date.now() - kdy < OPAKOVANI_MS ? "credited" : "used";
  if (Date.now() - kdy < BEH_MS) return "running";
  const { data: vzato, error: vErr } = await sb().from("gift_codes").update({ used_at: new Date().toISOString() })
    .eq("code", gift.code).eq("used_by", userId).eq("used_at", gift.used_at).select();
  if (vErr) throw new Error("gift claim: " + vErr.message);
  return vzato?.length ? "credit_now" : "running";
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")    return json({ error: "Method not allowed" }, 405);

  try {
    const { code } = (await req.json().catch(() => null)) ?? {};
    if (typeof code !== "string" || !code.trim()) return json({ error: "Missing code" }, 400);

    // ── Rate limit: 5 attempts / 15 min per IP ──
    const ip    = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const rlKey = `redeem:ip:${ip}`;
    // Výpadek databáze není „příliš mnoho pokusů“ (2026-12-31): majitel karty čekal 15 minut naprázdno. Do ops_events se zapisuje až po
    // ověření přihlášení (verify_nic_pred_prihlasenim.js), tady jen do logu funkce.
    const { data: allowed, error: rlErr } = await sb().rpc("check_rate_limit", {
      p_key:            rlKey,
      p_window_seconds: 900,   // 15 minutes
      p_max_requests:   5,
    });
    if (rlErr) { console.error("rate limit check failed:", rlErr.message); return json({ error: "server_error" }, 503); }
    if (!allowed) {
      return json({ error: "rate_limited", message: "Too many attempts. Please wait 15 minutes." }, 429);
    }

    // ── Verify user from JWT ──
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Not authenticated" }, 401);

    const { data: { user }, error: authErr } = await sb().auth.getUser(
      authHeader.replace("Bearer ", ""),
    );
    if (prihlaseniNejde(authErr)) { console.error("auth unavailable:", authErr?.message); return json({ error: "server_error" }, 503); }
    if (authErr || !user) return json({ error: "Invalid session" }, 401);

    // Druhý strop na účet (2026-12-27, zkouška odolnosti): adresu výš bere funkce z hlavičky, kterou si klient může napsat sám, takže
    // hádání kódů s vymyšlenou adresou nic nezastavilo. Účet si vymyslet nejde.
    const { data: ucetSmi, error: ucErr } = await sb().rpc("check_rate_limit", { p_key: `redeem:user:${user.id}`, p_window_seconds: 900, p_max_requests: 5 });
    if (ucErr) { console.error("rate limit check failed:", ucErr.message); await kodChyba("rate_limit"); return json({ error: "server_error" }, 503); }
    if (!ucetSmi) return json({ error: "rate_limited", message: "Too many attempts. Please wait 15 minutes." }, 429);

    // ── Find code (code is the PK) ──
    const normalized = code.trim().toUpperCase();
    const { data: gift, error: fetchErr } = await sb()
      .from("gift_codes")
      .select("code, credits, rune_name, used_by, used_at")
      .eq("code", normalized)
      .maybeSingle();

    // Výpadek databáze není „kód neexistuje“ (2026-12-29) — majitel karty by ji pokládal za neplatnou.
    if (fetchErr) { console.error("gift lookup failed:", fetchErr.message); await kodChyba("lookup"); return json({ error: "server_error" }, 503); }
    if (!gift) return json({ error: "Code not found" }, 404);
    // Použitý = used_by NEBO used_at (2026-10-09, kontrola architektury). delete-account nuluje used_by (FK bez kaskády),
    // used_at nechá — dokud se hlídalo jen used_by, kód smazaného účtu šel uplatnit znovu (v produkci 2 takové kódy).
    const drive = gift.used_by || gift.used_at ? await mujKod(gift, user.id) : null;
    if (drive === "used") return json({ error: "Code already used" }, 409);
    if (drive === "running") return json({ error: "in_progress" }, 409);
    if (drive === "credited") {
      const { data: pr } = await sb().from("user_profiles").select("credits_balance").eq("id", user.id).maybeSingle();
      return json({ success: true, credits_added: gift.credits, new_balance: pr?.credits_balance ?? gift.credits, rune_name: gift.rune_name ?? null });
    }
    if (drive === "credit_now") await kodChyba("credits_missing");   // první pokus spadl — kredity se připíšou níž, provoz se to dozví

    // ── Atomic: mark as used (race-condition guard via .is null filter) ──
    const { data: markedRows, error: markErr } = drive === "credit_now" ? { data: [gift], error: null } : await sb()
      .from("gift_codes")
      .update({ used_by: user.id, used_at: new Date().toISOString() })
      .eq("code", normalized)
      .is("used_by", null)
      .is("used_at", null)   // viz výš: kód smazaného účtu má used_by null, ale used_at drží
      .select();   // returns updated rows — empty array = someone else won the race

    if (markErr) { console.error("gift mark failed:", markErr.message); await kodChyba("mark"); return json({ error: "server_error" }, 500); }
    if (!markedRows || markedRows.length === 0) return json({ error: "Code already redeemed" }, 409);

    // ── Add credits atomically via RPC ──
    const { data: newBalance, error: creditErr } = await sb().rpc("add_credits", {
      p_user_id: user.id,
      p_amount:  gift.credits,
    });
    if (creditErr && !creditErr.code) {
      // Bez kódu chyby databáze = spojení spadlo a nevíme, jestli se kredity připsaly (2026-12-30). Do té doby se kód vrátil jako nepoužitý a druhý
      // pokus je připsal podruhé. Zůstane označený; další pokus po BEH_MS rozhodne podle účetní knihy (mujKod).
      console.error("add_credits: no answer:", creditErr.message);
      await kodChyba("credits_unknown");
      return json({ error: "server_error" }, 503);
    }
    if (creditErr) {
      // Kompenzace (2026-10-11, nález CODE-read kolo 2 / 9): kód se výš označil jako použitý a kredity se připisují až tady. Bez
      // vrácení by zaplacená karta propadla — kód spotřebovaný, kredity žádné a další pokus by četl „already used“. Vrací se jen
      // označení tohohle uživatele (CAS na used_by), ať jde zkusit znovu. Selže-li i to, zůstane to v logu s kódem.
      const { error: undoErr } = await sb().from("gift_codes")
        .update({ used_by: null, used_at: null })
        .eq("code", normalized).eq("used_by", user.id);
      if (undoErr) console.error("redeem compensation failed — code stays used without credits (user " + user.id.slice(0, 8) + "):", undoErr.message);
      console.error("add_credits failed:", creditErr.message);
      await kodChyba(undoErr ? "credits_lost" : "credits");
      return json({ error: "server_error" }, 500);
    }

    // ── Upgrade tier to 'rune_seeker' if still on free/trial ──
    await sb().from("user_profiles")
      .update({ tier: "rune_seeker" })
      .eq("id", user.id)
      .in("tier", ["free", "free_trial"]);

    return json({
      success:       true,
      credits_added: gift.credits,
      new_balance:   newBalance,
      rune_name:     gift.rune_name ?? null,
    });

  } catch (e) {
    console.error("redeem-code threw:", (e as Error)?.stack || (e as Error)?.message || e);
    await kodChyba("exception");
    return json({ error: "server_error" }, 500);
  }
});
