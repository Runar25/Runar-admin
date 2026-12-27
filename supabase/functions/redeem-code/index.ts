// Supabase Edge Function: redeem-code
// Verifies a gift code, adds credits to user account, marks code as used.
// Rate limit: 5 attempts / 15 min per IP and per account — brute-force protection
// Deploy: supabase functions deploy redeem-code --project-ref pmitxjvkeovijreepror --no-verify-jwt

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.117.3";
import { SERVER_KLIC } from "../_shared/klic.ts";   // serverový klíč Supabase z jednoho místa (2026-11-01, krok 9 plánu)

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

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST")    return json({ error: "Method not allowed" }, 405);

  try {
    const { code } = await req.json();
    if (!code?.trim()) return json({ error: "Missing code" }, 400);

    // ── Rate limit: 5 attempts / 15 min per IP ──
    const ip    = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const rlKey = `redeem:ip:${ip}`;
    const { data: allowed } = await sb().rpc("check_rate_limit", {
      p_key:            rlKey,
      p_window_seconds: 900,   // 15 minutes
      p_max_requests:   5,
    });
    if (!allowed) {
      return json({ error: "rate_limited", message: "Too many attempts. Please wait 15 minutes." }, 429);
    }

    // ── Verify user from JWT ──
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return json({ error: "Not authenticated" }, 401);

    const { data: { user }, error: authErr } = await sb().auth.getUser(
      authHeader.replace("Bearer ", ""),
    );
    if (authErr || !user) return json({ error: "Invalid session" }, 401);

    // Druhý strop na účet (2026-12-27, zkouška odolnosti): adresu výš bere funkce z hlavičky, kterou si klient může napsat sám, takže
    // hádání kódů s vymyšlenou adresou nic nezastavilo. Účet si vymyslet nejde.
    const { data: ucetSmi } = await sb().rpc("check_rate_limit", { p_key: `redeem:user:${user.id}`, p_window_seconds: 900, p_max_requests: 5 });
    if (!ucetSmi) return json({ error: "rate_limited", message: "Too many attempts. Please wait 15 minutes." }, 429);

    // ── Find code (code is the PK) ──
    const normalized = code.trim().toUpperCase();
    const { data: gift, error: fetchErr } = await sb()
      .from("gift_codes")
      .select("code, credits, rune_name, used_by, used_at")
      .eq("code", normalized)
      .maybeSingle();

    if (fetchErr || !gift) return json({ error: "Code not found" }, 404);
    // Použitý = used_by NEBO used_at (2026-10-09, kontrola architektury). delete-account nuluje used_by (FK bez kaskády),
    // used_at nechá — dokud se hlídalo jen used_by, kód smazaného účtu šel uplatnit znovu (v produkci 2 takové kódy).
    if (gift.used_by || gift.used_at) return json({ error: "Code already used" }, 409);

    // ── Atomic: mark as used (race-condition guard via .is null filter) ──
    const { data: markedRows, error: markErr } = await sb()
      .from("gift_codes")
      .update({ used_by: user.id, used_at: new Date().toISOString() })
      .eq("code", normalized)
      .is("used_by", null)
      .is("used_at", null)   // viz výš: kód smazaného účtu má used_by null, ale used_at drží
      .select();   // returns updated rows — empty array = someone else won the race

    if (markErr) return json({ error: "Failed to redeem: " + markErr.message }, 500);
    if (!markedRows || markedRows.length === 0) return json({ error: "Code already redeemed" }, 409);

    // ── Add credits atomically via RPC ──
    const { data: newBalance, error: creditErr } = await sb().rpc("add_credits", {
      p_user_id: user.id,
      p_amount:  gift.credits,
    });
    if (creditErr) {
      // Kompenzace (2026-10-11, nález CODE-read kolo 2 / 9): kód se výš označil jako použitý a kredity se připisují až tady. Bez
      // vrácení by zaplacená karta propadla — kód spotřebovaný, kredity žádné a další pokus by četl „already used“. Vrací se jen
      // označení tohohle uživatele (CAS na used_by), ať jde zkusit znovu. Selže-li i to, zůstane to v logu s kódem.
      const { error: undoErr } = await sb().from("gift_codes")
        .update({ used_by: null, used_at: null })
        .eq("code", normalized).eq("used_by", user.id);
      if (undoErr) console.error("redeem compensation failed — code stays used without credits:", normalized, undoErr.message);
      return json({ error: "Failed to add credits: " + creditErr.message }, 500);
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
    return json({ error: (e as Error).message }, 500);
  }
});
