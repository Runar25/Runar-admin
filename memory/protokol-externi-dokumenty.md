---
name: protokol-externi-dokumenty
description: "Protokol pro externí dokumenty (patche, design docy): jak je přijímat a kam zapsat"
metadata:
  type: feedback
spoust_soubor: docs/inbox/**, docs/zdroje/**
spoust_zprava: (?i)<pasted_content|share\.gemini\.google|gemini|chatgpt
---

Dokument zvenku (patch, design doc, vložený text, rozbor GPT / Gemini):
0. **Napřed zadání, pak rozbor** (owner 2026-12-14: *„ty ani nectes co pisu.. je to jasne napsane v konverzaci s gemini“* — Tiwaz poslal
   jako ukázku stylu a lab hodnotil jeho obsah; záznam `docs/audit/selhani/2026-12-14-220500-19d97179.json`):
   - z rozhovoru vypiš **jen ownerovy věty, doslova** — jsou to jeho slova i pro mě; text GPT / Gemini je podklad, nikdy zadání ani rozhodnutí;
   - jednou větou „owner chce, abych …“ — teprve pak rozbor; každý bod rozboru se proti té větě zkontroluje; nejistota → zeptat se tady, ne po rozboru;
   - nejnovější ownerovo slovo přebíjí starý zápis labu i karty: starý zápis označ jako překonaný, nový směr nesuď podle něj;
   - „nelíbí se mi to“ = **nová ukázka v žádaném směru**, ne rozbor proč a nové otázky.
   Totéž dělá řemeslo: analytik požadavek napřed parafrázuje a potvrdí, pak analyzuje (requirements elicitation, active listening);
   copywriter na připomínky odpoví přepracovaným textem, nesporné body nerozebírá.
0a. **Ownerův rozhovor s Gemini = otázky i pro mě** (owner 2026-12-15: *„delas navrhy na moje otazky v konverzaci s gemini a kontolujes co napsal jestli je
   tam neco zajimaveho pro nas … a to se opakuje“*): ke každé ownerově otázce napřed vlastní návrh, pak kontrola odpovědi Gemini (platí · neplatí · doložené
   čím), pak co si z toho bereme a kam (encyklopedie, kostra, zásobník). Vzor: `docs/eval/2026-12-14-encyklopedie-run/zivotni-runa.md` oddíl 18.
0b. **Sklizeň nápadů z každého rozhovoru, i když se na ni owner neptá** (owner 2026-12-15: *„pokud je nikdo z vas neidentifikuje a nezapise tak ja
   na to zapomenu“*): vypsat všechno, co by stálo za vyzkoušení (i z jeho polovičních vět), ověřit grepem, že to ještě nikde není, a zapsat do karty
   tématu, oddíl „Nápady, které čekají“ (číslo N, odkud, jak vyzkoušet). Ve zprávě ownerovi: kolik jich bylo a kam šly. Bez tématu → `docs/zasobnik.md`.
0c. **Rozhovor s Gemini zpracuje jedna session, proti kartě, ne proti všemu** (owner 2026-12-20 k otázce „stavět Gemini × můj pohled × lab ×
   owner?“: *„7. ano“* a *„6. moje znění se může zapsat doslova, ale taky je potřeba to zapsat, jak tomu rozumíš, ať nedochází k šumu!“*):
   - **ownerovy věty** = zadání: doslova + hned pod ně „jak tomu rozumím“ (definice + váha) — pravidlo i nosič už stojí v [[ownerovo-slovo-neni-spec]];
     owner to 2026-12-20 zopakoval, takže tu platí bez výjimky i pro rozhovor s Gemini;
   - **návrh Gemini** se porovná **jen s kartou** (co platí): už tam je → zahodit; odporuje → zahodit s jednou větou proč; nové → čekající nápad
     v kartě (N, odkud, jak vyzkoušet) podle 0b; lab není strana srovnání, jen dílna;
   - **můj vlastní návrh** jen k otázkám, které owner v rozhovoru položil (0a);
   - **kdo:** rozhovor o kostře V4, heslech run a obrazech zpracuje CODE-v4, o výkladech CODE-read, o appce CODE-tune — nikdy dvě session týž rozhovor.
1. Přečíst celý. 2. Audit: co už je v kódu, co je jen návrh, co je nové rozhodnutí (tvrzení ověřit — [[verify-agent-claims-about-code]]).
3. Text, ze kterého se rozhoduje, uložit doslova do `docs/eval/<lab>/konzultace/` nebo `docs/zdroje/` (hlavička Zdroj / Datum / Využito; soukromý do `soukrome/`).
4. Zapsat ke správnému vlastníkovi: rozhodnutí → DECISIONS · pravidlo → CLAUDE.md · strom → RUNAR_TREE · úkoly → BACKLOG.
5. Implementovat, co jde bez stromu a DB; co čeká, do BACKLOGu. 6. Říct, co bylo zapsáno kam.
Doklady a historie: docs/archive/pamet-doklady/protokol-externi-dokumenty.md
