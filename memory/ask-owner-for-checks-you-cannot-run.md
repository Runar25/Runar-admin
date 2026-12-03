---
name: ask-owner-for-checks-you-cannot-run
description: "Když ověření pomůže a Code se k němu sám nedostane (logy edge funkcí, přihlášená appka, mimo Supabase), napřed zkusit, pak vyžádat po Kukym — ne dedukovat; produkční DB Code umí"
metadata:
  node_type: memory
  type: feedback
nosic: hooks/claude/runar-zprava-check.py — pravidlo 7 (ověřitelné „neověřeno“)
---

Co jde ověřit čtením kódu, dotazem do DB (`supabase db query --linked`) nebo skriptem, ověř sám a napiš výsledek — bez ptaní a bez „neověřeno“.
- Code umí sám: čtení i zápis produkční DB, nasazení edge funkcí, `supabase secrets list`.
- Code nevidí: logy edge funkcí, appku v přihlášeném stavu, nic mimo Supabase (DPA, SMTP, účet ElevenLabs).
- Než ownerovi něco zadáš, zkus to spustit — neschopnost se dokazuje pokusem, ne vzpomínkou.
- Co opravdu nejde: požádej ownera jedním spustitelným krokem (hotové SQL, celá cesta), řekni, co z výsledku poznáš a co podle které varianty uděláš.
- „Neověřeno“ jen s důvodem, proč to nejde (budoucí chování modelu, ownerův záměr).
Hlídá hooks/claude/runar-zprava-check.py (pravidlo 7). Doklady: docs/archive/pamet-doklady/ask-owner-for-checks-you-cannot-run.md
