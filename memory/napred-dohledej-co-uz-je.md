---
name: napred-dohledej-co-uz-je
description: Než začneš měřit/analyzovat/zakládat položku — prohledej RUNAR_PRICING/DECISIONS/BACKLOG a git log ostatních lane za poslední dny; paralelní session to často už udělaly
metadata:
  type: feedback
nosic: scripts/utils/pravidla_pri_dotyku.py — připomínka uz_vime před zápisem do docs
---

Než začneš měřit, zakládat položku, psát nástroj nebo odpovídat „co zbývá“, dohledej, co už existuje — repo mezitím mění jiné session.
- `node scripts/utils/uz_vime.js <pojmy>` (rozhodnuto, hotovo, zamítnuto) · `git log --since=2.days` všech lane · grep v PRICING, DECISIONS, BACKLOG, `scripts/`.
- Pokus přes API až když odpověď nemají data, která už leží: `node scripts/utils/najdi_cteni.js` (produkce, zálohy, laby); co v datech bylo, napiš do zprávy.
- „To už máme“ nikdy bez důkazu: to, co se právě probralo, porovnej s nalezeným bod po bodu a ukaž, co chybí (owner 2027-01-01, H362; v osmi otázkách chyběly čtyři věci).
- Doklad ownerovi jen z čtení pod současným promptem (`najdi_cteni.js` ukazuje verzi a datum); starší jen s poznámkou proč.
Hlídá scripts/utils/pravidla_pri_dotyku.py (připomínka uz_vime před zápisem) a Stop hook (návrh bez dohledání). Doklady: docs/archive/pamet-doklady/napred-dohledej-co-uz-je.md
