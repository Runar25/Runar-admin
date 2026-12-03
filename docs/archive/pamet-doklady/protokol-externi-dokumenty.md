# Paměť protokol-externi-dokumenty — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/protokol-externi-dokumenty.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

*Přesunuto doslova z `working-style.md` 2026-11-19 (délka docu, smoke ㉝).*

## Protokol pro externí dokumenty (PATCHES, DESIGN DOCS, atd.)
Když uživatel přinese soubor zvenku (@soubor nebo obsah vložen do chatu):

1. PŘEČÍST celý dokument — žádné zkratky
2. AUDIT: Co z toho už je v kódu? Co je jen design? Co je nové rozhodnutí?
3. ULOŽIT DOSLOVA (od 2026-11-28): text, ze kterého se rozhoduje nebo na který se bude odkazovat, jde celý a beze změn do
   `docs/eval/<lab>/konzultace/` (patří k labu) nebo `docs/zdroje/` s hlavičkou Zdroj/Datum/Využito; soukromý do `soukrome/` (repo je
   veřejné). Co owner jen vložil do chatu, najde i bez uložení `uz_vime.js` (vrstva „tvoje slova“) — uložení je pro odkaz a pro Cowork.
4. ZAPSAT do správných souborů:
   - Rozhodnutí → RUNAR_DECISIONS.md · příkazné pravidlo → CLAUDE.md (§16, §28)
   - Tree (model, zóny, signály, Gathering) → RUNAR_TREE.md · vzhled → RUNAR_TREE_RENDER.md · úkoly → RUNAR_BACKLOG.md
   - Stack, soubory, DB, tier → CLAUDE.md („Soubory") + `runar-config.js` (sklad „shrnutí všeho“ zrušen 2026-07-18, §20)
   - Workflow, coding rules → working-style.md
5. Implementovat co jde BEZ stromu/DB — datové definice do kódu
6. Co čeká → RUNAR_BACKLOG.md (stav nepatří do CLAUDE.md ani paměti, §20.4)
7. Říct co bylo zapsáno kam a co čeká na implementaci

NIKDY nepředpokládat že obsah dokumentu je zachycen jen proto, že jsme o něm mluvili.
Kontext v chatu zmizí při /compact — důležité musí být v souborech.
