# Systém tvorby obrazu V4 — a proč obrazy dosud selhávaly (CODE-read 2026-12-03)

**Vlastní:** příčiny selhání obrazů V4 a jeden systém, jak obraz vzniká (pojmy, postup, data, měření, stroj). Kostra V4 na něj odkazuje
([kostra-v4.md](kostra-v4.md) oddíl 4); pravidla psaní věty dál bydlí v [docs/postup-obraz.md](../../postup-obraz.md).

**Proč:** owner 2026-12-03 odmítl 12 obrazů — anglicky v mílích místo kilometrů, nemocný v posteli místo obrazu, který člověka zasáhne,
a u Hagalazu jen krupobití, ačkoli runa znamená víc. Chtěl najít příčinu a jeden systém, jak obraz tvořit: začít se smí sférou i slovy,
ale na konci musí být jasné, kterou sílu runy nese které slovo a jaký děj sféry obraz ukazuje (kostra H56).

## 1. Příčiny (každá s dokladem)
| # | příčina | doklad | co ji teď zastaví |
|---|---|---|---|
| P1 | **Záměna pojmů: „vrstvou“ jsem nazval sféru.** Owner 2026-12-02 popsal vrstvy jako síly runy, které se dají vyložit každá zvlášť, a sféry jako to, co se mezi nimi děje; postup-obraz 5.1 říkal totéž (prvek scény = vrstva s lidským významem). Já v postupu 5.10 a v souboru vrstev Isy (dnes `knihovna/stare/vrstvy-2026-12-03-zamena-pojmu.json`) napsal „vrstva runy = sféra“. Každá sféra pak dostala vlastní scénu bez společných sil a děj mezi silami, který owner v obraze chce (kostra H55), neměl kde vzniknout. | `stare/vrstvy-2026-12-03-zamena-pojmu.json` (soubor jménem vrstvy, uvnitř sféry) | oddíl 2 (pojmy); `sfery-vrstvy.json` má vrstvy a sféry zvlášť; stroj chce u sféry děj mezi ≥ 2 vrstvami |
| P2 | **Měřítko táhlo k symbolu runy.** Bránou byl soudce „runa z 25 jednořádkových významů“ — proti DECISIONS 2026-11-28 (1): záměna s jinou runou není vada, protože člověk ví, jakou runu táhl. Jednořádek Hagalazu začíná „hail“, Isy „ice“, Raidho „the road“ — obraz prošel, jen když symbol nesl. | Hagalaz S3: strom přes cestu → Raidho, zahrada s břízou → Eihwaz; po přidání slova „hail“ → Hagalaz. Konečná sada: Hagalaz 3/3 kroupy, Isa 3/3 led/mráz/sníh, Raidho 3/3 cesta | soudce runu ZNÁ a posuzuje, jestli obraz nese její význam podle ownerova popisu (pole `posouzeni`); stroj zastaví runu, jejíž ≥ 3 obrazy všechny stojí na symbolu |
| P3 | **Ownerův vkus jsem nahradil soudcem-modelem.** Ownerovy vzory (oheň v krbu, chůze po pláži, výšlap, cesta lesem; dva u ohně na pláži; mokré dřevo) jsem nepoužil jako měřítko; „sám se vidí 1–5“ dal nemocnému v posteli 5/5. A ztratila se islandská příroda, přitom podle ownera (2026-12-02) je obraz právě cesta, jak čtení udělat poutavým a dostat do něj Island. | 5 z 12 odmítnutých obrazů bez přírody (nemocný, dopis, deštník, zahradní slavnost, šála) | jeviště z pěti domén (oddíl 2); ownerovy vzory jsou měřítko síly — soudce je dostává se silnými i odmítnutými jako stupnici; poslední slovo má owner |
| P4 | **Míle v angličtině.** Anglická věta měla míle, islandská km — owner počítá v kilometrech a metrech. | R-S2 „counting miles“ (IS „kílómetra“) | stroj zastaví míle, stopy, yardy, libry |
| P5 | **Oprava po kouscích.** Šest kol slepých soudců za odpoledne, přes 25 znění; každé kolo opravilo jednu větu podle posledního soudce. Celek (rozmanitost runy, příroda, ownerův vkus) nehlídal nikdo. | knihovna/stare/… pole `nahrazuje` | postup v oddílu 3 začíná celou runou (vrstvy a sféry napřed, pak sada obrazů), soudce posuzuje sadu runy, ne větu |
| P6 | **Kostra byla zápis, ne návrh.** 55 ownerových výroků chronologicky; novější rušil starší bez škrtu (emoce: bod 21 → 47 → 52); otevřené otázky na dvou místech; oddíly 4–11 opravované jen poznámkami ⚠️. | kostra-v4.md do 2026-12-03 → [kostra-v4-historie.md](kostra-v4-historie.md) | nová [kostra-v4.md](kostra-v4.md): podle částí systému, u každé části „co platí teď“ a odkaz na zdroj; historie zvlášť, beze změny |
| P7 | **Pravidla obrazu na šesti místech** (postup-obraz oddíl 5, kostra, knihovna/README, Kenaz README, rešerše „proč se člověk pozná“, Gemini konzultace); hook je ukazuje po kusech. | — | tenhle soubor je jediný průchod; ostatní na něj odkazují |

## 2. Pojmy (jeden význam každý)
- **Runa** — výchozím zdrojem významu jsou ownerovy popisy run (`RUNAR_POPISY_RUN.md`), ne jediným (kostra H61): z nich jdou citace pro
  vrstvy a sféry; klíčová slova v2, mytologie, cesty runy, moderní významy a nápady Gemini doplňují — ověří se proti popisu, a lidských
  situací je víc než ve zdrojích.
- **Vrstva** — jedna síla nebo prvek runy s lidským významem, společná pro celou runu (Hagalaz: síla zvenčí · co vypadalo pevně · co je pryč ·
  co se ukázalo · co zůstalo · jinak než předtím). Každá má citaci z popisu a **víc fyzických podob** (síla zvenčí = kroupy, vlna, skriða,
  vichr) — aby obraz nestál pořád na symbolu.
- **Sféra** — jeden děj mezi vrstvami (Hagalaz S1: „síla zvenčí během chvíle změní, co vypadalo pevně“). Má citaci, situaci obyčejnou řečí
  a stín. Proto má runa víc sfér: každá je jiný děj mezi týmiž silami (kostra H50, H57).
- **Slovo** — konkrétní podoba síly v jedné scéně (vlna je jedna z podob „síly zvenčí“). Když víme, co se ve sféře má stát, hledáme
  pro každou sílu slovo; obráceně ze slov skládáme obraz (kostra H56).
- **Jeviště** — zážitek, který zná skoro každý, vždy z jedné z **pěti domén** (Land, Craft, Hearth, Wayfaring, Body — D 2026-12-02 (5)).
  Seznam se rozšiřuje systematicky po doménách (brod přes řeku, loď na vlnách, dílenský stůl, práh dveří, dech v mrazu …), aby se pro 25 run
  neopakovala pořád pláž a výšlap. Ownerovy vzory jsou dvojí a měří dvě různé věci (kostra H58, H59): **vzor citu** (kluk posune poslední sušenku sestře — malý čin, který něco stojí;
  člověk tu chvíli zná ze svého života a něco v něm pohne) říká, jakou váhu má obraz mít; **vzory prostředí** (chůze po pláži, výšlap,
  cesta lesem, oheň v krbu) jsou místa, která zná skoro každý a ve kterých se člověk snadno cítí být — samy o runě nic neříkají. Obraz
  pro sféru vznikne, až se do takového prostředí dostanou vrstvy runy a mezi nimi se odehraje děj sféry s citovou vahou jako u sušenky. Seznam jevišť tím nekončí. Krásné místo je jen kulisa — obraz je, **co se na něm stane** (rešerše
  [proc-se-clovek-pozna.md](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md)).
- **Obraz** — jeviště + slova + děj sféry v jedné větě (nejvýš 16 slov, kolem 10 orientačně — D 2026-12-05 (12), (13)). Každé plnovýznamové slovo nese vrstvu nebo jeviště.
- **Věrohodnost** — obraz je mýtický; islandská příroda je zdroj obrazů, ne místo, které obraz tvrdí. Pravdivý musí být jen v tom, co
  člověk zná ze zkušenosti (fyzika, příroda, běžný život) — jako mohyly, které za jasna vidíš jinak než v mlze. Předpisy, povolení,
  vlastnictví a podobná „realita aplikace“ se neřeší (kostra H42, H63). 2026-12-03 to lab porušil: vyřadil oheň na pláži kvůli povolení.

## 3. Postup (oba směry vedou do stejných dat)
1. **Runa celá napřed:** vrstvy (3–6) s citacemi a podobami → sféry (děj mezi vrstvami, situace, stín). Zapisuje se do
   [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json).
2. **Sféra → slova:** pro každou vrstvu v ději sféry vyber podobu — u každé runy aspoň jednou jinou než symbol (Hagalaz ne vždy kroupy).
3. **Slova → jeviště → obraz:** které jeviště z pěti domén tu podobu přirozeně má (vlna → pláž, skriða → výšlap) a co se na něm stane.
   Obráceně je to stejně dobré (owner to dovolil, kostra H56): začnu jevištěm nebo slovy a zpětně zapíšu, kterou vrstvu které slovo
   nese a který děj je sféra — stroj kontroluje totéž.
4. **Sada runy, ne věta:** 1–3 obrazy na sféru (owner 2026-12-03); posuzuje se celá runa: různé podoby vrstev, různá jeviště, žádné opakování
   symbolu.
5. **Posouzení** (soudce runu zná, dostane ownerův popis, sféry a ownerovy silné i odmítnuté vzory): nese sféru · nese význam runy podle popisu ·
   věrohodnost (zkušenost člověka) · ownerova škála silný/střední/slabý · útěcha nebo rada · pět znaků z rešerše. Hádání runy z 25 jednořádků se už
   nepoužívá (P2).
6. **Islandsky** psáno islandsky, Greynir + korpus (CLAUDE.md §2).
7. **Owner** dává konečnou známku; jen owner dává A. Odmítnuté obrazy jdou do `knihovna/stare/` s jeho slovy.

## 4. Co hlídá stroj (`scripts/verify_obrazy_navrh.js`, pre-commit; `--test` 34 útoků; figura popření nejvýš 1× na runu a 1 z 10 textů)
Vrstvy 3–6 s citací doslova z popisu a ≥ 2 podobami · sféra s dějem mezi ≥ 2 existujícími vrstvami, citací, situací a stínem · u každé sféry
zapsané, jestli je **souboj dvou sil** (A v obraze · B jedna síla vyhraje vždy · C stav, odhalení, srovnání) a proč — kostra H71 · seznam jevišť,
každé s jednou z pěti domén ·
obraz: sféra existuje, jeviště ze seznamu, každé slovo začíná vrstvou (V1…) nebo J, všechny vrstvy děje sféry v obraze jsou, ≤ 16 slov,
osoba se zdůvodněním, seeker, doména, žádná moderní technika, **žádné míle a stopy**, časové slovo (*for years*, *all evening*, *in June*) jen s důvodem `cas_nese`, islandština s ověřením, škrtací zkouška, **posouzení** ·
runa s ≥ 3 obrazy nesmí mít symbol ve všech. Stroj nepozná vkus ani pravdu — ty posoudí soudce a owner.

## 5. Ukázka: Hagalaz podle systému (2026-12-03)
| sféra | děj | slova (vrstva) | jeviště | obraz |
|---|---|---|---|---|
| S1 Narušení | V1 během chvíle změní V2 | vlna (V1) · boty a deka (V2) | pláž | *On the beach one wave runs far past the rest and takes the shoes and blanket.* |
| S2 Po bouři | V3, V4, V5 vedle sebe | břeh pryč (V3) · vrak odkrytý (V4) · skála (V5) | pláž | *A walk after the storm shows the shore cut back, a wreck uncovered, the rock unmoved.* |
| S3 Postaru to nejde | V1 vzala V2, zbývá V6 | skriða (V1) · stará stezka (V2) · z vedlejšího údolí (V6) | výšlap | *After the landslide the old trail is gone, and the climb starts from the next valley.* |

Soudce (runu znal): každý obraz nese svou sféru (S1 a S2 jistě, S3 pravděpodobně), všechny nesou význam Hagalazu podle popisu, všechny jsou
věrohodné (vlna, která doběhne dál než ostatní, podemletý břeh s odkrytým vrakem, sesuv přes stezku), všechny řadí k ownerovým
silným vzorům; mírná útěcha u skály a „jde to jinudy“. Kroupy v žádném. Islandsky Greynir OK, korpus u obrazu. Hranice: jeden soudce, model.
Data: [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json).

## 6. Oprava podle Gemini (2026-12-03 večer) — co bylo špatně a proč
Owner 2026-12-03 přijal opravu od Gemini jako platnou a chtěl, aby lab u každé chyby našel, proč vznikla — hlavně proč se jeho
pochybnosti a otázky dostaly do kostry jako pravidla (kostra H57).

| # | co bylo špatně | proč to vzniklo | co platí teď |
|---|---|---|---|
| G1 | **Věta 2 = „definice runy jako ve v2“** | Vzal jsem starší ownerovo ano (H44, 1. 12., k testu T3) a nepřiložil novější dramaturgii čtyř vět, kterou owner předal 2. 12. (`konzultace/2026-12-02-gemini-metodika-vrstev.md`). Ownerova věta z 3. 12. *„vysvětlí, co se skrývá v obrazu“* popisuje právě vnitřní kompas — četl jsem ji jako podporu definice. | věta 2 = vnitřní kompas: překlad vrstev obrazu do lidského principu, bez slovníkové definice (kostra oddíl 5, 4J8) |
| G2 | **Ownerova pochybnost u vět 3 a 4 jako obsah kostry** („3. věta teď už nevím, co má dělat“, „4. věta nedělá dobrotu“) a jako otevřené otázky 33–34 | Zapisoval jsem každou ownerovu větu jako pravidlo — totéž, co měla přestavba kostry zastavit (P6), jen v nové podobě. Odpověď už existovala v dramaturgii z 2. 12. a nehledal jsem ji. | věta 3 = třecí bod, věta 4 = závěrečný hrot; stav „neověřeno — ukáže test“, bez citace pochybnosti |
| G3 | **Emoce cesta (b): emoce přepíše děj v obraze** („nevšimne si praskliny, protože je rozrušený“) | Ownerovy otázky nahlas z 18:10 (*„jak by tohle mohlo fungovat? kde je pro to u nás místo? je to dobrý nápad?“*, *„nevím, jestli je to dobrá cesta“*) jsem převzal z předání jiné session jako směr a nezkontroloval proti jádru: mění ověřený obraz (vrstvy, islandština — 4J7, H14) a tvrdí něco o člověku (4J2). | obraz a věty 1–3 se podle emoce nemění; emoce jen ve větě 4 nebo v jedné větě mimo čtení (kostra oddíl 6) |
| G4 | **Jeviště jen z pěti ownerových příkladů**, rozšíření jako otevřená otázka 36 | Přehnaná oprava P3: ownerovy příklady jsem vzal doslova jako seznam místo jako měřítko — a přehlédl, že systém domén už je rozhodnutý (D 2026-12-02 (5)). | jeviště z pěti domén, systematicky; stroj chce u jeviště doménu |
| G5 | **H-S2 jako telegrafický výčet s dvojtečkou** | Islandštinu jsem ověřil nástrojem, angličtinu jen počtem slov — plynulost nehlídal nikdo. Geminiho návrh má 17 slov (limit 16) → bez „out“ a „and“. Dvě další znění soudce hodnotil hůř (obraz zvenku; „co je pryč“ jen tušené) — zůstává Geminiho věta zkrácená na limit (pole `nahrazuje`). | věta se slovesem („a walk … shows“), člověk v chvíli; výčet tří stavů zůstává |

**Společná příčina G1–G4 (P8): zápis místo úsudku.** Ownerovu větu jsem zapsal, aniž bych určil, čím je — rozhodnutí, směr, otázka,
pochybnost, nebo příklad — a aniž bych ji přiložil k jádru a k novějšímu zdroji. **Pravidlo:** do kostry jde jen rozhodnutí a směr; otázka,
pochybnost a přemýšlení nahlas zůstávají v historii (kostra-v4.md „Jak číst a jak psát“). Předání od jiné session je taky jen zpráva —
ownerova slova se čtou celá v přepisu, ne ve shrnutí.

## 7. Návod krok za krokem (na ownerovu žádost 2026-12-03)
Příklad v každém kroku: Hagalaz ([knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json)). Citace pro vrstvy a sféry se berou z ownerova popisu runy
(`RUNAR_POPISY_RUN.md` — výchozí zdroj, ne jediný; kostra H61). Všechno, co přijde odjinud (Gemini, jiná session, i ownerova věta), se napřed ověří — čím je a jestli sedí s jádrem.

**Krok 1 — Vrstvy (síly runy).** Přečti celý popis a vypiš síly a prvky, které v něm působí — 3 až 6.
Ke každé zapiš: **název** · **lidský význam** (co to je v životě člověka, obyčejnou řečí) · **citaci doslova** z popisu · **podoby** (aspoň dvě
fyzické, z různých domén — ne jen symbol runy).
| vrstva | lidský význam | citace | podoby |
|---|---|---|---|
| V1 síla zvenčí | co přijde bez zavolání a nikdo to neřídí; není to trest | „Je to narušení, které nepřišlo na zavolání.“ | kroupy · vlna, která doběhne dál · sesuv (skriða) · vichr · příval |
| V2 co vypadalo pevně | na co se člověk spoléhal | „…změní něco, co ještě před chvílí vypadalo pevně.“ | věci na pláži · stará stezka · plán dne · stan · plot |
| V3 co je pryč | ztráta, beze slova o smyslu | „Některé věci jsou pryč.“ | podemletý břeh · odnesené věci |
| V4 co se ukázalo | co bylo zakryté a teď je vidět | „Některé se ukázaly.“ | vrak v písku · kámen pod drnem · díra ve střeše |
| V5 co zůstalo | co drželo samo (kořeny), ne odměna | „…některé možná přežily … pevné kořeny.“ | skála · stará bříza · brambory pod zemí |
| V6 jinak než předtím | postaru to nejde — ne slib, že bude líp | „…kdy už není možné pokračovat přesně tak jako předtím.“ | výstup z vedlejšího údolí · zavřená stará cesta |
Kontrola: každá vrstva má citaci z popisu; nápad odjinud (Gemini, moderní významy) se proti popisu ověří; podoby nejsou všechny symbol (kroupy).

**Krok 2 — Sféry (děje mezi vrstvami).** Najdi v popisu místa, kde se něco **děje mezi dvěma a více vrstvami**. Každé takové místo je sféra;
runa jich má, kolik popis dovolí. Ke každé zapiš: **název** · **děj** („V1 během chvíle změní V2“) · **citaci** · **situaci** obyčejnou řečí (co se
stane člověku) · **stín** (co když je toho moc, málo, nebo přijde ve špatnou chvíli) · **seznam vrstev** v ději.
| sféra | děj | situace | stín |
|---|---|---|---|
| S1 Narušení, které nepřišlo na zavolání | V1 během chvíle změní V2 | s čím člověk počítal, se během chvíle změní zvenčí, bez varování a bez jeho viny | hledat trest nebo vinu; zastavovat, co zastavit nejde |
| S2 Po bouři | když V1 odejde, jsou vedle sebe V3, V4, V5 | po všem člověk obchází, co bylo: co je pryč, co se ukázalo, co stojí | útěcha, že vše bylo k dobru; nebo vidět jen ztrátu |
| S3 Postaru to už nejde | V1 vzala V2 a zbývá V6 | po události už nejde dělat věci postaru | postavit totéž znovu, jako by nic; vidět jen zkázu |
Kontrola: dvě sféry téže runy nemají stejný děj; situace bez terapeutického slovníku; stín není rada; těžká runa bez útěchy (4J5).

**Krok 3 — Slova (podoby pro sféru).** Pro každou vrstvu v ději sféry vyber jednu podobu ze seznamu z kroku 1. V sadě runy podoby střídej.
Kontrola: hmatatelné a nadčasové (žádná moderní technika); věrohodné podle zkušenosti člověka; jednotky metrické. Příklad S1: V1 = vlna, V2 = boty a deka.

**Krok 4 — Jeviště.** Vyber zážitek, ve kterém ta slova přirozeně jsou, z jedné z pěti domén (Land · Craft · Hearth · Wayfaring · Body).
Vzory prostředí (pláž, výšlap, les, krb) jsou jen prostředí: kde se k runě hodí, použij je a dostaň do nich vrstvy runy. Jeviště je kulisa:
**na jevišti se musí stát děj sféry** a mít citovou váhu jako vzor citu (sušenka sestře). Příklad S1: vlna → pláž (Land).

**Krok 5 — Věta obrazu.** Jeviště + slova + děj sféry v jedné větě: přítomný čas, jeden děj, nejvýš 16 slov. Každé plnovýznamové slovo nese
vrstvu nebo jeviště (co nenese nic, jde pryč). Osoba jen, když bez ní děj není (seeker: v ději · pozorovatel · jen čtenář).
Příklad S1: *„On the beach one wave runs far past the rest and takes the shoes and blanket.“*
| slovo | nese |
|---|---|
| beach | J — chůze po pláži |
| wave · runs far past the rest · takes | V1 — síla zvenčí, během chvíle, není to trest |
| shoes and blanket | V2 — co vypadalo bezpečně položené |
Škrtací zkouška: kdo + sloveso („vlna vezme boty a deku“) = děj sféry S1.

**Krok 5b — Co s obrazem udělá model.** Podle oddílu 8 odhadni, co model k obrazu přidá (okolí, detail, co si vezme úhel) a jestli obraz
má, na co se úhly a věta 3 odvolají. Zapiš do pole `model_odhad`; když odhad ukáže díru, uprav obraz, nebo úhel k obrazu nelosuj.

**Krok 6 — Islandsky.** Napsat islandsky, ne přeložit; GreynirCorrect; vazby v korpusu (Risamálheild), počty zapsat u obrazu, nula = přepsat
nebo přiznat. Příklad: *„Á ströndinni nær ein aldan miklu lengra en hinar og tekur skóna og teppið.“*

**Krok 7 — Posouzení.** Soudce (subagent bez kontextu) runu **zná** a dostane ownerův popis, sféry a ownerovy silné i odmítnuté vzory
(pochválené: [knihovna/pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json); odmítnuté: `knihovna/stare/`, krok43 oddíl 1).
Otázky: nese tuhle sféru, a jen ji? · nese význam runy podle popisu (ne jen slovo „kroupy“)? · věrohodné podle zkušenosti? · ownerova škála
silný/střední/slabý? · útěcha nebo rada? · pět znaků (všední chvíle · čin s cenou · dvě síly nebo zadrhnutí · lidský stav přes fyziku · co se
stane). Hádání runy z 25 jednořádků ne (táhne k symbolu).

**Krok 8 — Sada runy.** 1–3 obrazy na sféru. Celá runa: různá jeviště, různé podoby vrstev; symbol runy nesmí být ve všech obrazech.

**Krok 9 — Zápis a stroj.** Vrstvy a sféry do `knihovna/sfery-vrstvy.json`, obrazy do `knihovna/obrazy-navrh.json`;
`node scripts/verify_obrazy_navrh.js` — při commitu běží sám a nepustí, co nesplní kroky 1–8 (oddíl 4).

**Krok 10 — Owner.** Owner dává známku (A jen on). Odmítnuté jdou do `knihovna/stare/` s jeho slovy; z důvodu odmítnutí se může stát
pravidlo — pak do tohoto souboru a do stroje.

**Obráceně** (dovoleno, kostra H56): začni jevištěm nebo slovy, napiš větu a zpětně ke každému slovu zapiš vrstvu a k ději sféru.
Slovo bez vrstvy jde pryč; děj, který žádnou sféru nenese, není obraz runy. Kroky 6–10 stejně.

**Kde obraz stojí ve čtení:** věta 1 = obraz · věta 2 = vnitřní kompas (vrstvy přeložené na lidský princip) · věta 3 = třecí bod (další vrstva
v akci) · věta 4 = závěrečný hrot (otázka; emoce smí měnit jen ji) · definice runy jako samostatná věta pod čtením. Věty 3 a 4 v téhle podobě
zatím neověřené (kostra oddíl 5).
**Kázání ve čtení — zkouška pro soudce (owner 2026-12-04, „8. ano“):** věta, která trochu moralizuje, se automaticky nevyřazuje. Soudce se
ptá: **přidá věta nový pohled, nebo jen zopakuje ponaučení, které už obraz řekl?** Soudce odpověď zapíše jako údaj; nevyřazuje ani opakované
ponaučení — o větě rozhoduje čtení jako celek a owner. Owner: *„nechtěl bych aby byla automaticky vyloučena jelikož tohle zrovna dodává něco do čtení.
díky tomu není suché“* — k větě *„What would be left in the hut if each one who passed had only taken?“* (průchod chaty, oddíl 8.7). Platí pro
soudce a výběr; věta zadání pro model (*„Rúnar never judges, moralizes or lectures.“*) se tím nemění — co v zadání stojí, model zesílí (oddíl 8).

## 8. Co s obrazem udělá model (změřeno ve v2 — platí bez ohledu na verzi zadání)
Owner 2026-12-03: model obraz hlavně sám upravuje a přidává do něj podle instrukcí; co asi udělá, je potřeba vědět dřív, než obraz napíšeme
(kostra H64). Změřeno na 53 produkčních čteních (EN, model sol) — celý rozbor:
[../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) oddíly 4 a 5.
1. **Obraz jde vždy do první věty** a ve dvou třetinách čtení z něj model opíše aspoň tři slova za sebou → obraz se píše tak, jak má
   zaznít; co v něm nemá zaznít, v něm nesmí být.
2. **Model přidá 5–7 vlastních slov** do první věty: dotvoří místo a okolí (krátký obraz rozvine do scény — kuchyň, kamna, zeď, zem), přidá
   detail, který mu zadání přikáže, a dotvoří to, na co ukazuje úhel. Nejvíc přidává u obrazů, které jsou spíš myšlenka než scéna.
3. **Když úhel chce něco, co obraz nemá, model to vyrobí** — úhel „jediná věc, která stojí pevně“ u obrazu bez pevné věci dal pant, okno,
   sloupek plotu (proto je mimo los). Totéž hrozí u úhlů „nejmenší detail“ a „co je mimo dohled“. → Obraz musí mít to, na co se úhly ukazují,
   nebo se k němu ty úhly nelosují. Stejné je to s větou 3: síla, kterou použije, musí v obraze být (jinak vada „detail navíc“, VD23).
4. **Model má oblíbená slova** napříč runami: *beneath, still, thin, while, cannot see* — nejsou z žádného vstupu. Do obrazu je nepsat,
   jinak se ve čtení zdvojí (úsudek labu, neměřeno).
5. **Co stojí v zadání, model vysloví** (slovo z pokynu, „focus on …“, sloveso z rámce) → do zadání jen slova, která nevadí doslova.
6. **Runa a její slova táhnou slovník vět 2 a 3** (klíčová slova runy 81 %, slovo významu 74 %).
**Hranice:** jen angličtina, jen sol, n = 53; shoda slova neříká, odkud přišlo — příčinu dokáže jen pokus s odebraným vstupem. Islandsky
nezměřeno. **Ve tvorbě:** každý obraz má pole `model_odhad` — co k němu model nejspíš přidá a čeho se tím obraz musí vyvarovat; hlídá stroj.

## 9. Zkoušky věty obrazu od ownera (2026-12-07, kostra H92)
Z konverzace s Gemini ([doslova](konzultace/zdroj-gemini-otevreny-cyklus-2026-12-07.md)); pouští se po kroku 5:
1. **Je v první větě o co jít?** Po přečtení jen věty 1 má být cítit, že něco táhne proti sobě, a čtenář má chtít vědět, jak to dopadne. *Dřevo je nasekané a sekera ve špalku*: všechno je hotové, není na co čekat.
   *Část dřeva je pod střechou a nad zbytkem se stahuje obloha*: stihne se to, nebo ne? (Do 2026-12-07 se zkouška jmenovala „No a co?“ podle ownerovy poznámky ke Gemini; jako název nebyla srozumitelná.)
2. **Je to ve větě, nebo jen v hlavě autora?** *„Tím jsi neřekl, že je práce rozdělaná. To v tom nikde není.“*
3. **Zaslouží si to místo?** Runa o dvou stranách nepotřebuje dvě lodě; stačí vítr a plachta. Dvojice, která jen ilustruje význam, jde pryč.
4. **Počet jen tehdy, když nese runu.** *Žhavé pod popelem*, ne *jeden uhlík* — model číslo vezme jako téma, stejně jako dobu (H76).
5. **Fyzika platí.** Loď proti proudu jede, jen to stojí víc sil; na jezeře bez větru stojí. Plachta má moc, málo a akorát.
6. **Nemusí to být činnost ani předmět v ruce.** Čtenář smí být pozorovatel a scéna může být jen stav mezi dvěma silami.
7. **Žádné pokračování není to správné** (lab): každé něco dá a něco vezme. Když jedno vyjde jako chyba a druhé jako řešení, je to ponaučení v přestrojení — tak byly postavené dvojice od Gemini („správná
   míra“ × „přetlačení“).
**Společný obraz víc run:** owner to dovolil 2026-12-04, když je děj jiný ([kenaz-skladacka.md](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) oddíl 3b), a 2026-12-07 přidal výměnu jednoho prvku: dřevo a mračno → Ingwaz
(dokončit), dřevo a zlomená sekera → Nauthiz (chybí nástroj). Je to táž metoda jako zárodek s proměnnou (bota + kámen, písek, tříska). Nápad ke kontrole: výměna mění síly, tedy i runu, takže
každá varianta projde celým postupem. Potká-li člověk týž začátek u jiné runy, je to v pořádku, i záměr: věty 2–4 ho vedou jinam, takže vidí týž děj z jiné strany (H96).

## 10. Sváteční obrazy (2026-12-07, kostra H98)
**Jak to běží (v5.47):** obraz má místo sezóny jméno svátku (`IMG_SVATKY` v `v2/runar-character.js`). Okno je týden před svátkem a týden po něm, zatím u slunovratu a Vánoc; přesná data drží kód. Mimo okno nepadne. V okně má u své runy přednost, aby na něj vůbec
došlo, a pak ho tentýž člověk do konce roku nedostane, u žádné runy. Volba admina okno přeskočí a rok nečerpá. Dnes ho mají obě svíčky Kenazu; slunovrat zatím žádný obraz nemá.
**Návrhy pro další runy** (lab; owner neschválil, v appce nejsou, islandsky se napíšou až po schválení). Vybrané podle popisu runy, začátek je otevřený:
| svátek | runa | začátek | o co jde | opora v popisu runy |
|---|---|---|---|---|
| slunovrat | Jera | *The longest night is over, and the morning is no lighter.* (11) | obrat už nastal, ale není vidět: věřit mu, nebo čekat na důkaz? | „Dlouho se nic neděje — alespoň ne tak, aby to bylo vidět.“ |
| Vánoce | Gebo | *A Christmas gift lies in your hands, and you have nothing to give back.* (14) | přijmout dar, nebo hned hledat, čím ho splatit | „co dokážeš přijmout, aniž bys za to musel okamžitě něco vracet?“ |
| Vánoce | Othila | *At Christmas the table is laid the old way, and someone asks why.* (13) | zvyk držet, nebo si říct, co z něj je ještě naše | „Co z nich chceš skutečně nést dál?“ |
