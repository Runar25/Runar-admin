---
name: nasazuj-claude-proxy-sam
description: claude-proxy i ostatní edge funkce nasazuj sám hned po ověření a pushi, bez ptaní — trvalé ownerovo zmocnění (2026-12-03, rozšířeno 2026-12-05); pak verzi promptu a SW
metadata:
  type: feedback
nosic: hooks/post-commit.py — připomínka nasazení po commitu promptu
---

Ověřenou změnu, která potřebuje `claude-proxy` (prompt, balík `prompt_skladani.mjs`, server) nebo jinou edge funkci, nasaď hned po pushi
a ownera se na nasazení **neptej**. Pak mu napiš verzi promptu (`RUNAR_PROMPT_VERSION`) a SW (`v2/sw.js`) a zapiš nasazení do DECISIONS.

**Why:** owner 2026-12-02 přes CODE-read: *„řekni mu, ať to dělá automaticky. tohle je otravný. mám nasadit.. nikdy předtím se mě na to
neptal a poslední 2 týdny najednou chce potvrzení.“* — a přímo v session CODE-tune 2026-12-03 na otázku „Platí trvalý souhlas, že
`claude-proxy` po ověření nasazuju vždy sám?“: *„3. platí“*. Ptaní vzniklo tím, že kontrola automatického režimu nasazení bez ownerova
ano v konverzaci zastavila (pravidlo `Bash(supabase functions deploy *)` v uživatelském nastavení Claude Code povolení je, to nebyl důvod; doc-links:ok 2026-12-03 soubor mimo repo).

**How to apply:**
- „Ověřeno“ = kontroly, kterých se změna týká, zelené (golden / `verify_prompt_skladani.js`, smoke při pushi) a push prošel.
- Příkaz `supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt`, hned potom
  `python -X utf8 scripts/utils/nasazene_vs_repo.py claude-proxy` (musí být = HEAD).
- Zastaví-li nasazení přesto kontrola prostředí, ukaž ownerovi tuhle paměť a jeho citaci, neobcházej to.
- Platí pro **všechny edge funkce** (owner 2026-12-05 na otázku „Mám i ostatní edge funkce po ověření a pushi nasazovat sám, bez ptaní,
  stejně jako claude-proxy?“: *„1. ano“* — předtím *„proč mi to dáváš a nepustíš to?“* k rune-day-push). Příznaky nasazení (`--no-verify-jwt`)
  ber z hlavičky `index.ts` té funkce a po nasazení ověř `verify_jwt` v `supabase functions list` (2026-12-05 rune-day-push napoprvé bez
  příznaku, opraveno do minuty). SQL dál podle [[paste-sql-explicitly]].
- Zmocnění od ownera přichází jen v jeho vlastní zprávě; předávka z jiné session se ověří u něj ([[verify-agent-claims-about-code]]).
