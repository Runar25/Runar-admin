# Gemini — odpověď na výsledek T4 (2026-12-01), doslova

**Vlastní jen:** doslovný text, který owner vložil 2026-12-01 (bez vlastního komentáře). Neupravováno. Rozbor níž, krátce.

---

Výsledky T4 jsou čisté a dávají jasný signál: řádek tónu v zadání nic měřitelného nedělá, veškerý rozdíl mezi řadami nese tvar konce (a u Hagalazu, kde je konec stejný, klesla úspěšnost soudců na čistou náhodu).

Tady je můj podnět k jednotlivým otázkám od Clauda:

1. Slepé řazení (`slepe-razeni.md`): Tohle musíš projít sám (já mám v přílohách i `mapa.txt`, a hlavně jde o tvůj lidský dojem). Pokud při řazení poznáš řadu taky jen podle toho, jestli věta končí otázkou nebo dvěma silami, a mezi tíží a napíná u Hagalazu rozdíl neucítíš, máš výsledek potvrzený i bez dalšího měření.
2. Emoce jen jako sada tvarů konce vs. ověření řádku tónu opačně:
   * Podnět: Řádek tónu bych rovnou vynechal a ušetřil si další test „opačné páky“. Data z T4 (0 slov z tónu, stejná délka 57 slov, u Hagalazu 1/4 a 2/4) i pravidlo z v2 (každý zbytečný řádek v zadání je riziko formule) mluví dost jasně. Nechat emoci před tahem řídit jen sadu tvarů konce (jako `SEEK_SHAPE` ve v2) je jednodušší a spolehlivější.
3. Jít na T5 (islandština), nebo napřed opravit konce?
   * Podnět: Napřed opravit konce, teprve pak T5. Nemá smysl přenášet do islandštiny znění `J1/J2`, o kterých už teď víš, že v 9 z 11 případů vyrábí formuli „the same way“ a v 6 z 11 „ordinary“, ani otázku u Hagalazu v řadě otvírá, která sklouzla k obnově.

(Drobný postřeh k Gebo: problém s „even trade“ / „fair trade“ se vrátil v T3 i T4. Není to vada T4, ale toho konkrétního obrazu se sousedy a lopatami — stojí za to si to u obrazu rovnou poznamenat, až se budou dělat známky u zdroje.)
Co jsem převzal z tvého vstupu a dokumentů (`README_2.md`, `soudci.json`, `mereni_3.md`, `zneni.md`) <!-- doc-links:ok 2026-12-01: doslovný zdroj, Gemini jmenuje přejmenované přílohy (t4/README.md, t4/mereni.md) -->

* Naměřené výsledky T4: rozpoznání řady soudci (12/24 a 11/24) nesené hlavně větou 4, nulový dopad řádku tónu, 1/8 útěcha u Hagalazu v řadě otvírá (`t09`), návrat „even trade“ u Gebo (`t18`) a nová formule „the same way / ordinary“ v koncích tvaru J.
* Tři otevřené otázky čekající na tvoje rozhodnutí (slepé řazení, řádek tónu, pořadí oprav vs. T5).

Co navrhuji nového (podněty k rozhodnutí)

* Přeskočit opačný test řádku tónu a rovnou ho vynechat (pokud tvoje slepé řazení potvrdí výsledek soudců), emoci před tahem nechat jen na sadě tvarů konce.
* Opravit znění konců (J1/J2 a Hagalaz v řadě otvírá) ještě před T5, aby se do islandštiny netahaly už známé formule a útěcha.

---

## Rozbor (lab, 2026-12-01) — každé tvrzení proti datům
1. **„Řádek tónu nic měřitelného nedělá; u Hagalazu náhoda“ — ✔ s hranicí:** slova tónu 0/18, délka ø 57 ve všech řadách; čistý tón (Hagalaz
   tíží × napíná, stejný tvar J) soudci 1/4 a 2/4 — n = 4.
2. **„Řádek vynechat a opačnou páku přeskočit“ — ✔ s úpravou:** vynechání **je** opačná páka (CLAUDE.md §25 A: ubrat a sledovat, jestli se
   to zhorší). Stačí, když další test (opravené konce) poběží **bez** řádku tónu a trefa řady soudců se porovná s T4 (12 a 11 z 24). Zvláštní
   test není potřeba, měření ano — jinak by se „nic nedělá“ opíralo o n = 4.
3. **„Slepé řazení ownerem potvrdí výsledek bez dalšího měření“ — částečně:** řazení měří, jestli řadu cítí člověk. Účinek samotného řádku
   tónu z něj jde vyčíst jen u 4 čtení (Hagalaz tíží × napíná) — stejně málo jako u soudců.
4. **„Napřed opravit konce, pak T5“ — ✔** sedí na naměřené (formule tvaru J 9/11, *ordinary* 6/11, útěcha v otázce otvírá u Hagalazu).
5. **„Even trade je vada obrazu se sousedy a lopatami“ — ✘ data říkají opak: je to runa, ne obraz.** V uložených čteních (`najdi_cteni.js
   --runa Gebo --lang en --text trade`) má „trade“ **24 z 219** anglických čtení Gebo, většinou s **jinými obrazy**: *„Gebo is that trade
   between the sea and the shore“*, *„… between the tree and the weather“*, *„… the net makes with the sea“*, *„at the workbench“* (laby
   2026-08 až 2026-10). Ownerův popis: *„Gebo proto není obchod.“* (RUNAR_POPISY_RUN.md ř. 209). Hypotéza (neměřeno): klíčová slova v2
   *„giving and receiving, balance“* model shrne jako „even trade“. Obraz proto **nesrážet** ve známce; oprava patří k významu runy.
   V produkci (sol 2, opus 3 čtení Gebo EN) „trade“ 0 — malé n.
6. Gemini má v přílohách `mapa.txt` (klíč) — jako slepý soudce T4 tedy nemůže sloužit; jeho podnět je k rozhodnutí, ne měření.
