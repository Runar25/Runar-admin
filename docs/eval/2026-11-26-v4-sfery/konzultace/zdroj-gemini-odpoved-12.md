# Gemini — odpověď na výsledek T3 (2026-12-01), doslova

**Vlastní jen:** doslovný text, který owner vložil 2026-12-01 (bez vlastního komentáře). Neupravováno. Rozbor níž, krátce.

---

T3 ukázal dvě důležité věci: těžké znění ve větě 3 u Hagalazu zafungovalo (0/8 útěch) a kombinace D1 + rozuzlení z T2 už drží čtení pohromadě mnohem lépe než v T1. Tady je můj podnět k těm třem otázkám:
1. Věta 2 = D1, D3 vyřadit a D2 nechat až na schválené sféry?

* Doporučuji ano. V `mereni_2.md` je D1 jasně nejstabilnější — dává čtení čistou kotvu bez zbytečných vad, zatímco D3 podruhé propadlo a D4 má sklon opakovat obraz (u Gebo znovu popisuje dveře). <!-- doc-links:ok 2026-12-01: doslovný zdroj, Gemini jmenuje soubor, který neexistuje (je to t3/mereni.md) -->
* D2 má smysl vrátit do hry až ve chvíli, kdy model dostane skutečnou, schválenou definici sféry, aby si ji nemusel domýšlet (jako u Gebo „fair trade“).

2. Raidho se stezkou kolem lávy: vypnout B6, nebo dopsat fakt o lávě do zadání?

* Doporučuji pro tento obraz B6 vypnout (nedopisovat fakt o lávě do zadání).
* Dopisování geografických faktů k jednotlivým obrazům do promptu je slepá ulička — zbytečně bobtná zadání a hrozí, že model ten řádek doslovně zopakuje (stejně jako u „for someone now“). Navíc u Raidho už z T0 víš, že tenhle obraz má jen částečný mechanismus, takže nemá smysl kvůli němu ohýbat prompt.

3. Zkusit teď „you“ jako pozorovatele, nebo jít rovnou na T4?

* Doporučuji jít rovnou na T4 (emoce jako tón).
* V `mereni_2.md` už 3. osoba s dobrým pokračováním (např. Hagalaz 1 s projektem nebo Gebo 2 s počítáním lopat) funguje překvapivě dobře a nepůsobí odtažitě. Hlavní slabina teď není absence „you“, ale šablonovité konce („For someone now…“) — a právě konce a tón bude řešit T4. Pozorovatele s „you“ má smysl zkusit až později, jen pokud ti po T4 bude v celém čtení pořád chybět vtáhnutí. <!-- doc-links:ok 2026-12-01: doslovný zdroj (t3/mereni.md) -->

Co jsem převzal z tvého vstupu a `mereni_2.md` <!-- doc-links:ok 2026-12-01: doslovný zdroj (t3/mereni.md) -->

* Výsledky T3 (D1 5/6 bez vad, D2 3/6 s 1 vadou, D3 2/6, D4 3/6 s 1 vadou), fungující těžké znění ve větě 3 u Hagalazu a novou formuli „for someone now“ v koncích.
* Opakovanou nepravdu u Raidho + B6 (celkem 3×) a texty všech 24 čtení v `mereni_2.md`. <!-- doc-links:ok 2026-12-01: doslovný zdroj (t3/mereni.md) -->
* Tři otevřené otázky (10–12) čekající na tvoje rozhodnutí.

Co navrhuji nového (podněty k rozhodnutí)

* U Raidho s lávou raději vyřadit B6 z losu pro tento konkrétní obraz, než do promptu lepit výjimku o rychlosti chůze po lávě.
* Přeskočit zatím test „you“ jako pozorovatele a pustit rovnou T4, protože v T3 se ukázalo, že 3. osoba s funkční 2. a 3. větou drží a větší prioritou je teď vyladit konce a tón.

---

## Rozbor (lab, 2026-12-01) — každé tvrzení proti datům
1. **„D4 má sklon opakovat obraz (u Gebo dveře)“ — ✔ a platí šířeji:** věta 2 sdílí obsahové slovo s obrazem u **D4 v 5 z 6** (Gebo *door* 2×,
   Raidho *bend* 2×, Hagalaz *bank*), u D1 ve 2 z 6 (Raidho *bends*), u D2 a D3 v 0 z 6 (shoda prvních 4 písmen slov delších než 3 znaky,
   bez spojek; nad `t3/cteni.json`). Hranice: n = 6 na cestu, jen tvar slova (opis jinými slovy — t23 *„water“* místo *„river“* — nepočítá).
   Dvě strany síly model staví z rekvizit obrazu. Ve výsledku T3 jsem to nevykázal — Gemini to viděl, já ne.
2. **„Raidho s lávou má z T0 jen částečný mechanismus“ — ✔** `t0/vyber.md`: mechanismus *castecne*, síla 6 (oba obrazy Raidho).
3. **„Fakt dopsaný do zadání model zopakuje“ — sedí na naměřené:** slovo ze zadání konce se vrací (K0 *„for someone now“* 3/4, dřív *„in a life“*;
   RUNAR_DESIGN „Slova, která dáváme modelu“ bod 1 a 3). Nepřímý doklad (jiné místo zadání), ne měření faktu u obrazu.
4. **„D1 + rozuzlení drží čtení pohromadě mnohem lépe než v T1“ — ✘ data tomu neodpovídají:** T1 už měl ve větě 2 definici jako v2
   (*„THE ESSENCE LINE … begins "Gebo symbolizes"“*, `t0/zadani/`), tedy D1 s pevným slovesem. Celek nese význam T1 **18/18**, T2 36/36,
   T3 23/24 — soudržnost byla vysoká už v T1. Co se od T1 změnilo: **věta 3 se přestala opakovat** (podobnost 0,14–0,44 → 0,03, T2)
   a útěcha u Hagalazu (T1 4/6 → T3 ve větě 3 0/8).
5. **„Konce řeší T4“ — ✔ částečně:** T4 podle plánu nese ke každé řadě emoce vlastní sadu tvarů konce, víc znění konce tedy přijde s ním.
   Ozvěnu „For someone now“ ale T4 sám neodstraní — příčina je slovo ve znění konce, ne emoce (RUNAR_DESIGN „Slova“ bod 4: jiná slova
   formuli přesunou, neodstraní). Znění konce musí být víc a bez slova, jehož návrat by vadil (oprava labu, ne otázka T4).
6. „Hagalaz 1 s projektem“ (t12) a „Gebo 2 s počítáním lopat“ (t01, t11, t21) — ✔ ta čtení existují. „`mereni_2.md`“ = `t3/mereni.md`. <!-- doc-links:ok 2026-12-01: jméno z Geminiho textu -->
7. Gemini nic nepovyšuje na rozhodnutí. Otázky 10–12 rozhoduje owner.
