# Jeden obraz, víc pokračování — jak se mají měnit věty 2–4, a definiční věta (2026-11-28)

**Vlastní jen:** cesty, jak udělat, aby jeden obraz z knihovny (věta 1) měl víc pokračování, a cesty pro větu 2 (definice runy ano/ne/jak).
Všechno je **návrh k testu** 🔶, nic rozhodnutého. Owner 2026-11-28 (kostra 2.28, 2.30): *„můžeme zkusit mít celý obraz, ale ten pak bude
pořád stejný … jak to můžeme vyřešit, aby se věty 2–3 víc měnily. Jestli může být proměna například životní situace či příklady ze života …
pokud jeden obraz jedné věty může mít víc pokračování, tak ani ten jeden obraz se nestává nudným … zkus najít řešení i jiné, než které
navrhuji“*; k definiční větě: *„jak se na to dívat, jaké máme cesty … tyto varianty pak můžeme otestovat“*.

**Značky:** 🔶 návrh · 📏 změřeno ve v2 nebo v labu v3 · [Z] / [O] rešerše se zdrojem / odhad (oddíl 4).

---

## 1. Princip: čtení = obraz × pokračování
Obraz je **jedna věta z knihovny** (sféra, Land/Craft). Za ním model píše věty 2–4 ze vstupů, které se losují **zvlášť** (kostra 2.20, 2.23).
Rozmanitost pak nedává jen počet obrazů, ale **násobek**:

| osa | věta | co se losuje | odkud z v2 / v3 |
|---|---|---|---|
| A — co z obrazu vede | 2 | cesta věty 2 (oddíl 3) | esence a slovesa (K2), P05, P06, P15 |
| B — kam obraz přenést | 3 | **druh pokračování** (oddíl 2) | P09, P16, P20, lab v3 krok 38 |
| C — jak to skončí | 4 | tvar konce × rejstřík emoce | ENDING_OPEN/HEAVY, SEEK_SHAPE |

Hrubý počet: 1 obraz × 2 cesty věty 2 × 5 druhů pokračování × 4–5 tvarů konce ≈ 40–50 různých čtení **jednoho** obrazu. Se třemi obrazy
na sféru ~150. **Paměť** (v2 ji má: `prompt_draws`, `prompt_state`) pak hlídá i pokračování, ne jen obraz: když se obraz vrátí, přijde
s druhem pokračování, který člověk u něj ještě neviděl.

## 2. Druhy pokračování pro větu 3 (osa B)
Všechny ve **třetí osobě** (kostra 2.27). Třetí osoba je tu výhoda: věta o „někom“ není tvrzení o čtenáři (J2), takže smí být konkrétní
— a konkrétnost je to, na co se člověk chytí.

| # | druh | co dělá | příklad (ilustrace, ne vzor do promptu — S11) | co už víme |
|---|---|---|---|---|
| B1 | **situace ze života** (ownerův návrh) | tentýž mechanismus v lidské situaci jiné osoby | Kenaz: *dílna → člověk, který přepisuje dopis, dokud nenajde větu, kterou se bál napsat* | 📏 v3 krok 38: „situace“ (muž lepí celou sobotu židli, na které nikdo nesedí) — owner: čtení obecně dobrá, humor *„to by šlo“*; oblast slepý soudce poznal 5/12 |
| B2 | **zákonitost jinde** | stejný zákon na úplně jiné věci | Isa: zaseknutý zip | 📏 v3 krok 38: zip *„se fakt povedl“* (owner) |
| B3 | **napětí runy** | dvě strany · bod zlomu · přehlížená stránka (směna / stopa) | — | 📏 P09 data pro 5 run hotová; P16 bez nálepky 6/6; owner 5/5 pro větu, která ukáže, co v obraze není (směna, stopa) |
| B4 | **chybějící síla / stín** | co se stane, když síla runy chybí nebo je jí moc | Kenaz: kladivo do studeného železa (Gemini, „dveře 2“) | 📏 P20 stín vlastními slovy 3/3 (zdroj stínu neověřený) |
| B5 | **fáze** | tentýž obraz před / během / po | — | 📏 P15: fáze mění řečené, ne obraz; owner *„fáze vypadá dobře“*; slovo pokynu vysloveno 2/4 |
| B6 | **dvě rozuzlení** (nové) | dva lidé ve stejné scéně, každý to dotáhne jinak; čtenář sám pozná, kde stojí | Kenaz: jeden čeká na žár, druhý buší do studeného | blízko ownerem potvrzené *„otázky se skutečnou volbou“* (memory co-dela-cteni-silnym); netestováno |
| B7 | **měřítko** (nové) | tentýž zákon v jednom dni × v celém životě | — | netestováno |
| B8 | **jiný účastník scény** (nové) | tutéž scénu vidí jiný v ní (ten, kdo čeká na nůž) | — | netestováno; riziko K1.4 (osoba navíc) |

**Situace ze života (B1) — jak ji psát, aby fungovala** 🔶:
1. **Zdroj, ne věta:** situace jde modelu jako „svět“ (práce, domov, blízcí, tělo, učení, začátek, konec něčeho) + druh, ne hotová věta
   (S10, S11: hotovou větu opíše).
2. **Svět z losu, ne z volby člověka** — volba oblasti je ve V4 v Asku (4R2). Tím ale svět nemusí sedět na život čtenáře; v3 ukázal, že
   přesný příklad zabere i tak (zip u Love).
3. **Banka světů na sféru**, ne volně: model jinak opakuje své oblíbené situace (kostra 2.14 — *„jinak opakuje favority“*).
4. Nesmí to být **činnost, kterou čtenář nejspíš nemá, podaná jako jeho** (RUNAR_DESIGN „Cold reading“) — ve třetí osobě to splněno je.

## 3. Definiční věta (věta 2) — cesty
**Co víme z historie** (důležité, protože V4 má v jádře 🔶 4J8 „runa se nevysvětluje slovníkem“):
- 📏 **2026-09-09:** když prompt zakazoval *„not 'Fehu is wealth'“*, nesla prostý význam runy jen **17 %** čtení (statická čtení z května 93 %);
  owner: *„extrémně metaforické“*. Pokus to spravit instrukcí selhal (17 %). Kořen: zákaz slova, ne tvar věty (EVAL_LOG 2026-09-09).
- Owner 2026-08-26 o *„Tiwaz is the choosing to finish one thing well and leave the rest unmade“*: *„člověk si z toho hned něco vezme“*;
  **Rúnar je ta knížka významů**, kterou runy nemají. Vada nebyla definice, ale **stejná konstrukce** ve všech čteních (memory co-dela-cteni-silnym).
- Owner 2026-10-30: *„chybí vysvětlení, čím runa sama je“* (K2).
- 📏 P05 (bez definice, čtyři pohyby): runa nejmenovaná 3/3, věta 2 je parafráze zdroje. P06: slovo samo = štítek 3/3, dvě strany vlastnější.

⚠️ **Závěr pro V4:** 4J8 tak, jak je napsané, jde proti tomu, co owner u v2 potvrdil, a zákaz už jednou vzal čtením obsah. Tvrdím jen to;
co z cest níž je lepší, rozhodne test.

| # | cesta věty 2 | jak | pro | proti |
|---|---|---|---|---|
| D1 | **definice jako ve v2** | „<Runa> <sloveso z losu> …“ | 📏 owner chválil; nese význam | v2 konstrukce; ve V4 sféra už význam ukazuje |
| D2 | **definice sféry, ne runy** | co tahle stránka runy je, prostými slovy | člověk si vybral sféru — dostane její „knížku“ | nové, netestováno |
| D3 | **zákon z obrazu** (Gemini věta 2) | fyzikální pravidlo scény bez jména runy (*„Heat does not do the work of the hand…“*) | drží obraz; bez slovníku | 📏 riziko 2026-09-09 (metafora bez obsahu) |
| D4 | **dvě strany** (P06) | jedna síla, dvě podoby | 📏 vlastnější než slovo | Hagalaz opsal stranu |
| D5 | **fáze** (P15) | kde v procesu runy obraz stojí | 📏 owner „vypadá dobře“ | slovo pokynu vysloveno 2/4 |
| D6 | **definice mimo čtení** | věta 2 bez definice; význam sféry stojí v UI (Kolekce, pod jménem sféry) | čtení zůstane obrazem, význam je vidět | člověk, který UI nečte, význam nedostane |

**Test 🔶:** 3 runy (různé povahy, např. Kenaz · Isa · Gebo) × jeden obraz × D1–D4 (D5, D6 podle výsledku). Stroj: nese čtení prostý význam
(měřák z 2026-09-09) · soudce, který runu zná, posoudí, jestli věta nese její význam (záměna není vada — DECISIONS 2026-11-28 (1)). **Owner čte texty** a rozhoduje, z které věty si *„člověk hned něco vezme“*.

## 4. Co říká psychologie a praxe
Rešerše přes web (subagent, 2026-11-28). Většina studií je čtená z abstraktu nebo sekundárního popisu, velikosti účinků se neuvádějí.
Praxe tarotu je z webů a recenzí (slabý zdroj).

**Třetí osoba a příklady ze života:**
1. **Zájmeno mění perspektivu** [Z]: „you“ vede k prožívání zevnitř (aktér), „he/she“ k pohledu zvenčí (pozorovatel) — Brunyé et al. 2009
   (spolehlivě drží jen 2. osoba v přítomném čase). Pohled zvenčí podporuje reflexi a hledání smyslu (Kross et al. 2014; Libby et al. 2009).
   → Pro zrcadlo spíš výhoda: třetí osoba mění pohlcení za přemýšlení [O].
2. **Nejsilněji podložené: obecná osoba** [Z] (Orvell, Kross & Gelman 2020, PNAS, 4 pokusy, n ≈ 1 900): myšlenka podaná obecnou osobou
   (*people who…*, *whoever…*, anglické obecné *you*) víc rezonuje; ve zvýrazňovaných úryvcích knih je obecná osoba 40 % proti 6 %.
   ⚠️ Pro nás háček: nejčastější anglický tvar obecné osoby je právě **obecné „you“** („you never know until…“). Owner chce zkusit bez „you“
   (2.27) → obecnou osobu nést jinak: *someone who…*, *whoever…*, *anyone who has…*, *people…*; islandsky *maður*, *sá sem…* (ověřit nástroji).
3. **Vztáhnout na sebe je silnější než na druhého** [Z] (Symons & Johnson 1997, metaanalýza), ale rozdíl se zmenšuje, když je ten druhý
   blízký. → Situace B1 o „někom“ je slabší než oslovení, pokud ten někdo není rozpoznatelný jako „kdokoli z nás“ [O].
4. **Příběh tlumí odpor vůči zprávě** [Z] (Moyer-Gusé 2008); odpor vyvolává **direktivní** jazyk („musíš“), ne prokazatelně zájmeno (Miller
   et al. 2007). Srovnání „you“ × „lidé“ bez přesvědčování: **nenalezeno**.
5. **I-ťing** [Z] má v každém oddílu „Obraz“ stejnou stavbu: obraz přírody → „tak ušlechtilý člověk…“ — vzorová osoba ve třetí osobě
   (u něj ovšem jako rada). Nejbližší tradiční obdoba „obraz → situace ze života“.

**Jeden příklad, nebo víc:**
6. Ze dvou různých příkladů člověk společný princip pozná, z jednoho skoro ne [Z] (Gick & Holyoak 1983; Gentner 2009). Ale slabý přidaný
   příklad silný rozředí [Z] (Weaver et al. 2012). → **nejvýš dva silné, z různých světů** [O] — to sedí na B6 „dvě rozuzlení“.
7. **Barnum** [Z] (Forer 1949): přijetí roste s vágností a lichotkou. **Poctivá cesta:** konkrétní je **scéna**, ne tvrzení o čtenáři —
   shodu najde čtenář sám [O]. Pokrytí obou možností („jsi tichý, ale umíš být hlučný“) je trik studeného čtení — tomu se vyhnout.

**Praxe výkladu:**
8. Tarotové výklady obcházejí opakování **dělením podle oblastí života** (táž karta jinak ve vztahu, jinak v práci) [Z, slabý]; Greer
   (*21 Ways to Read a Tarot Card*) dělá rozmanitost **úhlem pohledu**, ne synonymy [Z, jen recenze]. → Sedí na osu B: měnit druh
   pokračování, ne přeformulovat.

**Vysvětlit symbol, nebo nechat smysl vyplynout:**
9. **Naznačit, ne vysvětlit celé** [Z] (Phillips 2000, J. of Advertising): titulek, který smysl obrazové metafory **naznačí**, zvýší porozumění
   i oblibu; titulek, který ho **úplně vysvětlí**, zvýší porozumění, ale sníží oblibu (bere radost z vlastního výkladu). → Prostřední cesta
   mezi D1 a D3: definice, která řekne, **čím** runa je, ale nechá, **jak** to platí tady — a to je přesně tvar, který owner chválil
   (*„the choosing to finish one thing well and leave the rest unmade“*) [O].
10. **Začátečník × zkušený** [Z] (expertise reversal, Sweller et al. 2003): vodítko pomáhá začátečníkům, zkušeným překáží. → Definice
    víc v prvních čteních runy, pak méně (paměť to umí — ví, kolikrát člověk runu četl) [O]. Nová cesta **D7**.
11. **Zvědavost** [Z] (Loewenstein 1994): mezera v informaci táhne. → Co čtení nechá nedořečené, má smysl, když je kam jít dál (Ask,
    další sféra) [O].

**Nejsilnější argument proti** [O]: situace ve třetí osobě se dá číst jako povídka o cizím („to nejsem já“) a čtení pak působí odtažitě.
Studie, která by to srovnala mimo přesvědčování, **neexistuje** → rozhodne test a ownerovo čtení.

**Kombinace D2 + D7** (Gemini 2026-11-28, [odpoved-5-rozbor.md](../konzultace/odpoved-5-rozbor.md)): definice sféry, plnější při prvním setkání,
pak jen naznačená. Ověřeno: databáze ví, kolikrát kdo kterou runu četl (jen přihlášení, uložená čtení).

**D7 — definice podle zkušenosti** (z bodu 10): první čtení runy (nebo sféry) s definicí, další s naznačením nebo bez. Doplněno do tabulky
v oddílu 3 jen jako cesta; test až po D1–D4.

## 5. Co testovat napřed 🔶
1. **Jeden obraz × pět druhů pokračování** (B1–B5) u tří run, bez „you“, bez úhlu (kostra 2.27, 2.29); čte owner. Otázka: mění se čtení
   dost, aby jeden obraz nezevšedněl? A které druhy člověka vtáhnou?
2. **Definiční věta D1–D4** (oddíl 3); D7 (podle zkušenosti) až potom.
4. **Třetí osoba × obecná osoba bez „you“** (oddíl 4 bod 2): situaci B1 zkusit jako *someone who…* i jako konkrétní postavu — která čtenáře
   vtáhne víc, posoudí owner nad texty. Neptat se „sedělo to?“ (Barnum), ale jestli si čtenář vybavil vlastní situaci.
3. Nové druhy (B6–B8) až podle 1.
