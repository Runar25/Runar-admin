# Plán testů V4 — single čtení (2026-11-28)

**Vlastní jen:** pořadí testů single čtení V4, co který test rozhodne, **co čekáme podle v2** (předpověď napřed, §25) a jak se měří. Stav V4:
[kostra-v4.md](kostra-v4.md) (směr ownera oddíl 2, otevřené 8a). Owner 2026-11-28: *„naplánuj, jak budeme testovat. Něco bylo už testované
ve v2, takže můžeme mít určité předpoklady.“*

**Značky:** 📏 změřeno ve v2 / labu v3 (model gpt-6-sol, EN, není-li řečeno jinak) · 🔶 předpověď, neměřeno.

## 0. Jak se testuje (platí pro všechny testy)
1. **Zadání produkční cestou:** lab skládá zadání V4 z funkcí v2 (charakter, jádro, tvary konce, NO COLD READING) přes `vm`, nové kusy vedle
   (kostra 2.33). Každé zadání se před během vytiskne a projde hlídačem slov S01–S15.
2. **Model:** chování na změnu zadání se testuje **na produkčním modelu přes API** (`gpt-6-sol`; paměť naklady-testovani, výjimka 2 —
   subagent produkční chování nenapodobí). Každý test dostane číslo pokusu v `docs/kostra/pokusy.json` (P22…) a **počet volání schvaluješ
   ty** před během; napřed malý pilot.
3. **Soudci (předplacení, subagenti):** tvrzení o člověku (M5, kalibrovaný 20/20 a 19/20) · **nese význam téhle runy** (nový soudce, runu
   zná a má tvůj popis; DECISIONS 2026-11-28 (1)) — před prvním použitím ho kalibruju na sadě se známou odpovědí, jako v2 (P11).
4. **Stroj:** doslovný úsek z obrazu · vlastní slova modelu · „you“ · slovo emoce · opakovaný začátek a stejná konstrukce na stejném místě
   (formule) · věta 3 nepřeformuluje větu 2 (M6, kalibrováno) · nese prostý význam runy (měřák EVAL_LOG 2026-09-09).
5. **Ty čteš texty** a rozhoduješ, co táhne a z čeho si člověk něco vezme. Pocit přesnosti se neměří (Barnum).
6. **Všechno se ukládá** (zadání, čtení, nastavení) — paměť ukladej-cteni-a-hlasy.

**Runy pro testy čtení:** **Raidho · Gebo · Hagalaz** — různá povaha (pohyb · vztah · těžká runa) a mají nejvíc dat z v2 (data úhlů pohledu
P09, druhá strana P16, P17, P20). **Obraz** = jedna věta z banky v2 (směr 2.28: obraz o jedné větě; Raidho 6, Gebo 7, Hagalaz 8 obrazů).
Nové obrazy V4 nejsou podmínkou prvních testů. **Sféra** v prvních testech = slovo významu obrazu (sféra je stránka runy — mapa bod 1).

## 1. Pořadí
| # | test | rozhodne | API | závisí na |
|---|---|---|---|---|
| T0 | podklady bez modelu: zadání V4 vytištěné · třídění obrazů v2 pro prvních 5 run · kalibrace soudce „nese význam“ | z čeho testujeme | ne | — |
| T1 | model + hotový obraz + charakter bez „you“ | jak zadání obraz drží a jestli drží 3. osoba | ~18 | T0 |
| T2 | **druhy pokračování věty 3** (jeden obraz, víc rozuzlení) | které druhy jdou do losu | ~36 | T1 |
| T3 | **definiční věta** D1–D4 | jak má znít věta 2 | ~24 | T2 |
| T4 | **emoce jako tón** (před tahem) | jestli emoce před tahem dává znatelný rozdíl | ~24 | T2, T3 |
| T5 | islandština vítězných variant | co smí model v IS měnit | ~12 | T1–T4 |
| T6 | celé čtení V4 vedle v2 + Ask | jde do produkce? | ~20 | T1–T5 |

**Doplněno 2026-11-28** (Gemini upozornil, že chybí; [konzultace/odpoved-6-rozbor.md](konzultace/odpoved-6-rozbor.md)) — větve, které musí
projít **před T6**, jinak by do produkce šla jen část V4:

| # | test | rozhodne | API | závisí na |
|---|---|---|---|---|
| T7 | **volné čtení bez sféry** + **Blank** (nemá sféry) | co člověk dostane, když sféru nevybere | ~12 | tvoje definice volného čtení (8a) · T2, T3 |
| T8 | **názvy sfér** pro 5 run | táhnou? rozumí jim nováček? sféry téže runy se nepřekrývají (4M3)? | ne | sféry 5 run |
| R1 | **runa dne → single** (most a volba sféry) | jestli věta runy dne pozve do single čtení | ne | runa dne ([runa-dne.md](runa-dne.md)) · T8 |

**Land / Craft** vstupuje už v **T0**: při třídění obrazů v2 dostane každý obraz značku režimu (Land · Craft · jiné). Obraz s „jiné“ se do testů
nebere, nebo se rozepíše; nové obrazy V4 se píšou rovnou v režimu.

Později (v kostře, ne teď): emoce **po** čtení (reflexe → Ask) · otázky k sebepoznání (tři cesty, 2.16) · D2 + D7 (definice podle zkušenosti) ·
paměť objevování · spready (2.26).

## 2. Testy jeden po druhém

### T0 — podklady (bez modelu)
- **Zadání V4** pro Raidho/Gebo/Hagalaz vytisknout a projít slovo po slově otázkou *„vadilo by mi to ve čtení doslova?“* (RUNAR_DESIGN „Slova“).
- **Třídění obrazů v2** (owner 2.32, začít pěti runami: Raidho, Gebo, Hagalaz + Kenaz, Isa — u těch dvou máme pracovní sféry): síto stroj →
  soudci → tvůj výběr ([v2-v4-rozbor.md](v2-v4-rozbor.md) oddíl 5). Výstup: 2–3 kandidáti na runu, ty vybereš výborné.
- **Kalibrace soudce „nese význam“:** sada se známou odpovědí (texty, které význam nesou × prázdné metafory jako v září 2026).

### T1 — model a hotový obraz
**Co se mění:** (a) charakter bez řádky *„Second person, consistent“* (owner 2.27) · (b) obraz podaný jako text, který má zaznít (ne jako
zdroj) · (c) bez úhlu otevření (2.29). Obrácená páka: malé rameno **s** řádkou „you“.
**Předpověď z v2:**
- Řádka „Second person“ v charakteru převede obraz do „you“ 🔶 (ve v2 věta 1 nese „you“ podle úhlu; K1.6).
- Obraz podaný jako text se opíše **skoro celý** 🔶 — 📏 sloveso kolem vloženého textu řídí opis (IS 12 % → 56 % při „použij tenhle“, S10);
  dnes 66 % čtení bere z obrazu ≥ 3 slova za sebou.
- Bez úhlu přidá model **méně vlastních slov** než dnešních 5–7 🔶 (📏 vlastní slova věty 1 jdou hlavně za úhlem; P21: past 28 % × kryto 5 %),
  ale jeho oblíbená slova (*beneath, still, thin*) zůstanou 🔶 — nejsou z úhlu.
**Měří:** doslovný úsek z obrazu, vlastní slova, „you“, délka. **n:** 3 runy × 2 obrazy × (bez „you“ 2 + s „you“ 1) = 18.

### T2 — druhy pokračování věty 3 (jádro V4: jeden obraz, víc rozuzlení)
**Co se mění:** druh pokračování z [pokracovani-obrazu.md](pokracovani-obrazu.md) oddíl 2: B1 situace ze života · B2 zákonitost jinde ·
B3 napětí runy (P09) · B4 stín · B5 fáze · B6 dvě rozuzlení. Obraz, věta 2 a konec stejné. B7, B8 až podle výsledku (8a bod 6).
**Předpověď z v2 / v3:**
- B3 bez nálepky „stín“ 🔶 — 📏 P16 6/6.
- B4 vlastními slovy 🔶 — 📏 P20 3/3 (zdroj stínu tehdy neověřený; teď z tvých popisů).
- B5: slovo z pokynu se vysloví ve zhruba polovině 🔶 — 📏 P15 2/4 → pokyn napsat slovy, která nevadí doslova.
- B1 bez banky světů skončí u oblíbených situací modelu (kuchyň, stůl) 🔶 — 📏 model přidává *kitchen, table, stove* u obrazů-myšlenek.
- B6 dá formuli *„one … the other …“* na stejném místě ve většině čtení 🔶 — 📏 S15 (každý přidaný požadavek → formule ve stejném slotu);
  proto víc znění pokynu na los.
- Třetí osoba bez „you“ bude působit odtažitěji než v2 🔶 — **tohle stroj nezměří, rozhodneš ty nad texty** (rešerše: nikdo to nesrovnal).
**Měří:** tvrzení o člověku (M5) · nese význam · M6 · formule · „you“; **ty** seřadíš druhy podle toho, co tě vtáhne. **n:** 3 runy × 6 druhů
× 2 = 36. **Rozhodne:** které druhy jdou do losu.

### T3 — definiční věta (věta 2)
**Co se mění:** D1 definice jako ve v2 · D2 definice sféry · D3 zákon z obrazu · D4 dvě strany ([pokracovani-obrazu.md](pokracovani-obrazu.md)
oddíl 3). Pokračování = vítěz T2, pevně.
**Předpověď z v2:**
- D1 nese význam téměř vždy 🔶 — 📏 definiční věta se objeví v 78/80 čtení (EVAL_LOG 2026-10-06); prostý význam nesla statická čtení
  z května v 93 %, se zákazem definice 17 %. Riziko stejné konstrukce → los sloves (📏 sloveso z pokynu převzato 56/56).
- D3 nese prostý význam málokdy 🔶 — 📏 2026-09-09: bez definice 17 %, oprava pokynem nepomohla.
- D4 vlastnější než slovo, ale stranu občas opíše 🔶 — 📏 P06 (Hagalaz opsal).
- D2 netestováno — sféra je ve V4 vidět, takže definice sféry nemusí znít jako slovník 🔶.
**Měří:** nese prostý význam · nese význam (soudce) · stejná konstrukce · **ty:** z které věty si člověk *„hned něco vezme“*. **n:** 3 × 4 × 2 = 24.

### T4 — emoce jako tón (před tahem)
**Co se mění:** tři řady (tíží · napíná · otvírá) × bez emoce; každá řada = skrytá věta tónu (víc znění na los) + sada tvarů konce
([v2-v4-rozbor.md](v2-v4-rozbor.md) oddíl 4). Humor jen v řadě „otvírá“, ne u Hagalazu.
**Předpověď z v2:**
- Slovo emoce ve čtení 0 🔶 — 📏 skrytá věta „co hledá“ bez nálepky: ozvěna 0/20; naopak pocit napsaný slovem pojmenován 4/4 (P10).
- Rozdíl se ukáže hlavně v poslední větě 🔶 — 📏 tvar konce ve 4. větě 77 %.
- Rozdíl mezi řadami bude malý 🔶 — 📏 P10 *„rozdíl malý“* → **měřit naslepo:** dostaneš čtení bez označení a řekneš, ke které řadě patří.
  Když řady nepoznáš, emoce před tahem nedává znatelný rozdíl → zůstane jen po čtení (záložní cesta, Gemini).
- Hagalaz zůstane bez útěchy i u „otvírá“ 🔶 — 📏 ENDING_HEAVY drží J5.
- Humor ve zhruba 2–3 z 12 čtení s povolením 🔶 — 📏 lab v3 krok 38.
**Měří:** slovo emoce · formule · tvoje slepé přiřazení řad. **n:** 3 runy × 4 (3 řady + bez) × 2 = 24.

### T5 — islandština
Vítězné varianty T1–T4 islandsky (zadání psané islandsky od začátku, J7). **Předpověď:** chyby vzniknou hlavně tam, kde model mění hotový
islandský obraz 🔶 (📏 dvě ze čtyř islandských vět od Gemini neprošly kontrolou). **Měří:** Greynir, is-vazba, kolik model z islandského obrazu
změnil. **Rozhodne:** co smí model v IS měnit (8a bod 13). **n:** ~12.

### T7 — volné čtení bez sféry a Blank
**Napřed potřebuje tvoji definici** (kostra 2.15: *„není hotové“*). Návrh k rozhodnutí 🔶: volné čtení = obraz z kteréhokoli obrazu runy
(los ze sáčku přes všechny sféry), věta 2 nese **celou** runu, ne stránku (definice runy, ne sféry). Blank = totéž bez sfér. „Nechat Rúnara
vybrat“ je jiná volba (los sféry, člověk ji pak uvidí).
**Předpověď z v2:** volné čtení se bude chovat jako dnešní single bez vstupů 🔶 (📏 mapa: v2 bez vstupů = výchozí stav) — tedy dobře změřený
stav, jen bez oblasti a času. Blank: ve v2 má obrazy v bance i vlastní sáček.
**Měří:** totéž jako T2/T3; ty porovnáš se čtením přes sféru — liší se dost, aby volba „žádná“ dávala smysl?

### T8 — názvy sfér (bez modelu čtení)
**Co:** názvy sfér pro 5 run (Kenaz, Isa, Wunjo, Nauthiz, Ansuz mají pracovní návrhy; Raidho, Gebo, Hagalaz z testů). **Měří:** (a) soudce
„nováček“ (nezná runy): z názvu řekne, co čeká, že dostane — sedí to na sféru? · (b) 4M3: sféry téže runy se nepřekrývají · (c) **ty:** který
název táhne. Podobnost s jinou runou se neměří (DECISIONS 2026-11-28 (1)).
**Předpověď:** názvy typu *Finding Direction* nováček pochopí, ale netáhnou; obrazové (*Stone Cairn*) táhnou, ale nováček neví, co dostane 🔶
(z rozhovoru GPT 2026-11-27 — proto návrh dvojice směr + titulek obrazu).

### R1 — runa dne → single (most)
Věta runy dne a přechod do výběru sféry. **Stroj ani soudce to nezměří** — jestli věta pozve dál, ukáže až chování lidí v appce (testeři),
a do té doby tvoje čtení. Patří do labu runy dne ([runa-dne.md](runa-dne.md)); tady jen pořadí: až budou názvy sfér (T8).

### T6 — celé čtení V4 vedle v2
Stejné runy, čtení V4 (vítězné volby) a v2 z produkce, naslepo. Plus Ask nad čtením V4. **Rozhodne:** schválení pro produkci (2.33).

## 3. Co dnes neumíme předpovědět (proto to testujeme)
1. Jestli třetí osoba bez „you“ čtenáře vtáhne (T2) — žádná data z v2 ani studie.
2. Definice sféry (D2) — ve v2 nemá obdobu.
3. Jestli emoce před tahem dává rozdíl, který člověk pozná (T4).

## 4. Co je potřeba od tebe
Před T1: ano k počtům volání (T1 ~18) a ke třem runám. Ostatní otázky jsou v kostře 8a; ty, na kterých stojí nejbližší test, jsou 6 (druhy
pokračování), 7 (definice) a 9 (pořadí).
