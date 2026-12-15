# Encyklopedie run — rozbor návrhu, slepá místa, tři jiná řešení a doporučení (CODE-read, 2026-12-14)

**Stav labu:** 📦 podklad z 2026-12-14 — **neplatí** tam, kde se liší od hesla `docs/runy/tiwaz.md` a postupu `docs/postup-zivotni-runa.md` (ty vznikly týž večer s ownerem a nahradily návrh hesla A–N, „Sestup do runy“ i tři varianty cesty). Jak se k nim došlo: [zivotni-runa.md](zivotni-runa.md). **Předání: [PREDANI.md](PREDANI.md).** **Celý návrh na jednom místě: [navrh-encyklopedie.md](navrh-encyklopedie.md)** (nahrazuje návrhové části oddílů 5, 9, 12 a 13; tenhle soubor je rozbor a historie). Zkouška básní: [runove-basne-is.md](runove-basne-is.md). Bez API.
**Zdroj:** tři rozhovory ownera s Gemini, přečtené celé (2026-12-14): rejstřík a kam myšlenka došla v
[../2026-11-26-v4-sfery/konzultace/zdroj-gemini-encyklopedie-2026-12-14.md](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-encyklopedie-2026-12-14.md).
**Na kostře:** řádek „Na stole“ v [../2026-11-26-v4-sfery/kostra-v4.md](../2026-11-26-v4-sfery/kostra-v4.md); karta vznikne, až owner rozhodne, kde
encyklopedie bydlí (otázka 1). Do historie kostry (H) se jeho slova zapíšou s rozhodnutím, ne dřív.

**Zadání ownera (2026-12-14, doslova):** *„kazda runa bude popsana od A do Z. a bude to navrzeno tak aby to vyhovovalo jak cteni tak staticke
cteni, osobni vyklad jeden an jednoho.“* — *„je to vlastne doplneni V4 takze na to neporovnavas s V4 ale klades si otazku, jak celou strukturu
navrhnou, aby pasovala do systemu.“* — *„osobni vyklad jedna na jedna bude vyuzivat zatim jen admin … to ted resit nebudeme, ale musi se stim
pocitat.“* — *„kdy tvorime novou runu do encyklopedije je potreba hlidat ze kazda navrhovana veta jako vzorova je skontorlovana s tim co se v rune
uz pise. ze obrazy nepopisuji porad to stejne.“*

Ownerova slova ke Gemini, ze kterých to vyrostlo: *„sami sebe limitujeme jelikoz potrebujem neco co bych nazval encyklopedii runy a run“* ·
*„zatim.pracovat s minimem tak aby jsme udelali kompletni cteni od zivotni runy, pres denni runu az po lucernu 2“* · *„Encyklopedije bude pozdeji
nejspis pouzita pro rucni vykladani run s klientem jeden na jednoho“* · *„Cele by to melo byt napsane anglicky.“*

## 1. Kam myšlenka došla (návrh Gemini, zkráceně)
1. Každá runa = jeden soubor ve třech zónách. **Zóna A** (zákulisí): kořeny a fakta, hmotná paleta, tělo a psychologie, otázky pro výklad 1:1,
   typované vazby na runy (prev, next, friction, scale, balance), hranice tónu. Terapeutický slovník tu smí, do appky ani do promptu nejde nikdy.
2. **Zóna B** (jeviště): sféry, runa dne ve třech typech, čtení se dvěma větvemi, ✦, Zrcadlo, Lucerna 1 (6 tlačítek), Lucerna 2 — v EN, psané předem,
   pro slepého čtenáře A a B. Varianty (víc ✦, víc Zrcadel, tři Lucerny 2) se jen pojmenují, zatím se nepíšou.
3. **Zóna C**: životní runa jako šest týdnů složených z A a B (obrys → tělo → paradox → cena a stín → sousední runy → ticho a deník).
4. Hlavička YAML (id, weight light/neutral/heavy, status DRAFT / BLIND_TESTED / APPROVED), sféry S1–S3 = osy tabulky v zóně A, stroj hlídá,
   že kód sahá jen do zóny B. Vzor: Kenaz, pak Hagalaz jako těžká runa.

## 2. Co už máme — encyklopedie je z velké části napsaná, jen rozházená
Návrh Gemini o ničem z toho neví a staví vedle. To je největší slepé místo: druhý zdroj pravdy vedle prvního je přesně ten „bordel“, který owner
nechce, a kostra to zakazuje (nový pojem nestaví vedle karty nic nového).

| část encyklopedie | kde to už je | kolik run |
|---|---|---|
| páteř významu (ownerův hlas) | `RUNAR_POPISY_RUN.md` — statický popis, Tiwaz a Ehwaz ve dvou zněních | 25 |
| síly runy s citací z popisu, jejich fyzické podoby | `knihovna/sfery-vrstvy.json` → `vrstvy` | 7 (Kenaz, Hagalaz, Isa, Raidho, Gebo; Jera a Othila částečně) |
| sféry = děj mezi silami, lidská situace, stín, souboj | týž soubor → `sfery` | 7 |
| obrazy se známkami, co owner pochválil a odmítl | `knihovna/obrazy*.json`, `pochvalene-obrazy.json`, `stare/` | Kenaz, Hagalaz |
| lidské situace (archetypy pro Zrcadlo) | `knihovna/lidske-situace.md` | Kenaz |
| napětí runy jednou větou, 77 obrazů | `2026-11-09-v2-vyklad-z-v3/napeti/` | 25 |
| dnešní významy a stíny, cesty run | `2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md`, `2026-11-23-kostra-cteni/cesty-25-run-v2.md` | 25 |
| mapa 68 sfér od Gemini (k projití, otázka 15b) | `retezec-gemini.md` oddíl 5 | 25 |
| mytologie, roční doby, svátky | `RUNAR_MYTOLOGIE.md` | 25 |
| data runy (aett, pořadí, klíčová slova, element, svět) | `v2/runar-runes.js` (`RUNES`) | 25 |
| obrazy v2 do promptu | `RUNE_IMAGES` v `v2/runar-character.js` | 25 |
| životní runa (půlměsíc narození, výklad ve třech částech) | DECISIONS 2026-09-27 (5), `RUNAR_DESIGN.md` „Life Rune výklad“ | 24 (Blank nikdy) |
| statické čtení s hlasem v Kolekci, veřejné stránky run | `runar_static_audio`, DECISIONS 2026-11-02 (7) | 25 |

Závěr: encyklopedie nemá být nový text, ale **jeden domov**, do kterého se tohle sestěhuje, doplní a odkud se všechno čte. Tím se zároveň vyřeší
otevřené body kostry 4 a 5 (třídění podkladů V4).

## 3. Slepá místa návrhu Gemini
1. **Druhý zdroj pravdy** (oddíl 2). Zóna A Kenazu je napsaná znovu a chudší než to, co v `sfery-vrstvy.json` už je s citacemi z ownerova popisu.
2. **Model runy se vrací o krok zpět.** U nás má runa **síly** a sféra je **děj mezi nimi** (H56, H57, souboj H71). Gemini dělá ze sféry osu
   „světlá strana × stín × cena“ a dává jim pevně 1:1 tři osy = tři sféry. To je dvojice dobro–zlo z v2 a ztrácí se děj, ze kterého stojí obraz.
   Navíc to natvrdo fixuje počet sfér na tři, kdežto karta říká „tolik, kolik význam dovolí, začít málem“ (H3, H95).
3. **Ownerův význam se ztrácí.** V Kenazu od Gemini chybí to nejsilnější z ownerova popisu: *„světlo, které ukáže něco, co bychom raději neviděli“*
   a *„už ji nemůžeš vidět tak jako předtím“* (u nás sféra Odhalení). Encyklopedie psaná modelem bez páteře se od ownera vzdaluje.
4. **Fakta bez zdroje, místy chybná.** Historie u nás není argument pro ani proti (RUNAR_DESIGN „Jaké čtení Rúnar dělá“), ale nový význam
   nevydáváme za doložený (CLAUDE.md §23) — a u stolu s klientem padne „báseň říká…“ doslova. Příklady (moje znalost textů, v pramenech před
   zápisem do kmene ověřit):
   - „Old English and Norwegian rune poems associate Tiwaz with a guiding star“ — hvězdu má staroanglická báseň; norská říká, že Týr je jednoruký.
   - Zeigarnikové efekt jako mechanismus celé životní runy — jako jev paměti je sporný; nevím, jestli obstojí, nestavěl bych na něm.
   - „Peripheral vision signals the nervous system to exit threat mode“ — populární tvrzení, pevný důkaz neznám.
   - Vazby friction, scale a balance (Kenaz + Jera jako vyvážení) smí být, ale jsou náš výklad; tradiční je jen pořadí ve futharku a aett.
   Každé tvrzení proto potřebuje značku původu: **pramen** (báseň, etymologie) · **moderní tradice** · **náš výklad** · **owner**.
5. **Opakování je zabudované do stavby** — oddíl 4. Všechny vrstvy sféry se píšou z jednoho řádku tabulky (světlo, stín, cena = tři myšlenky)
   a vrstev je kolem sedmnácti. Opakovat se musí.
6. **Jádro V4 porušené i v „čisté“ zóně B:** *„Notice when the eyes narrow…“* a *„Notice when the body is still braced…“* jsou pokyny (4J3);
   *„The body keeps track of unfinished strain…“* je plošné tvrzení o těle a mysli (E8); runa dne a čtení sdílejí slova (*„the noise stops“*), což
   kruh zakazuje (H101); ✦ Kenazu stojí na figuře „X does not Y; it only Z“, kterou kostra připouští, jen když se nestaví ve všech textech.
7. **Těžká runa může zranit.** Hagalaz ✦ *„…it only shows what could not take the weight“* a Lucerna 1 *„…shows where the weight was actually resting“*
   řeknou člověku, kterému po náhlé ztrátě něco prasklo (vztah, zdraví), že to bylo slabé. To je výčitka (E6), ne „co zůstane“ z ownerova popisu (4J5, T3).
8. **Životní runa jako nálepka.** Šest týdnů „tvá runa je Hagalaz“ a sestup do jejího stínu je tvrzení o člověku (4J2), jen rozložené v čase.
   Všech šest těžkých run je i v kalendáři životních run (6 z 24 půlměsíců), takže těžkou životní runu má zhruba každý čtvrtý uživatel. Gemini
   v prvním rozhovoru navrhuje „Lidé nesoucí tento otisk často vnímají…“ — to je řeč horoskopu.
9. **Háčky na příště** stojí na udržení pozornosti, ne na tom, co si člověk odnese. Kostra chce návrat, protože si něco odnese (H11), a ukázat
   směr bez úzkosti (H128); věty typu „To brnění má ale svou stinnou tvář…“ jsou cliffhanger, ne pozvání.
10. **Návaznost na to, co už v appce je:** životní runa má dnes jedno vygenerované čtení (datum, runa, tvar, mýtus, dar, stín). Šest týdnů na něj
    nenavazuje a stín by řekly podruhé. Statické čtení s hlasem v Kolekci a veřejné stránky run Gemini vůbec nezná, a právě statické čtení owner zmínil.
11. **Jen dvě publika, potřebujeme tři.** Zákulisí pro autory (zdroje, pracovní poznámky), **vykladač 1:1** (čitelná příručka, otázky, slovník smí)
    a **jeviště** (Rúnarův hlas). Gemini slévá vykladače do zákulisí, takže by admin u stolu s klientem četl pracovní poznámky.
12. **Objem.** Řez jedné sféry podle Gemini = 19 textů. Tři sféry × 25 run = 1 425 textů v EN, s islandštinou 2 850. Životní runa: 24 run × 6 týdnů
    × 4 části = 576, s islandštinou 1 152. Dohromady skoro 4 000 textů a každý má projít slepým čtením. Bez pořadí a bez stroje na opakování to
    nejde ohlídat.

## 4. Opakování — zkouška na textech Gemini (to, co owner viděl)
Každý text jsem zařadil k myšlence (motivu), kterou nese. Kenaz = sféra Keeping the Flame, 16 textů; Hagalaz = sféra What Remains Standing, 16 textů.
**Hranice:** zařazení k motivům dělal já, ne slepý čtenář; n = 32 textů ze dvou sfér.

**Kenaz — 16 textů, 5 myšlenek:**
| motiv | texty | kolikrát |
|---|---|---|
| tichá péče, kterou nikdo nevidí | sféra „Others need it and stay quiet“ · runa dne „long before anyone notices the work“ · Zrcadlo „without making noise“ · L1 práce „on nobody's list“ · L1 vztahy „rarely announces itself“ | 5 |
| odložené nezmizí, jen jde z očí | runa dne „still takes up room“ · čtení (napůl psaná stránka) · ✦ „only moves it out of sight“ · L1 tělo „unfinished strain“ | 4 |
| okraj světla, co je mimo kruh | L1 celek „outside its circle“ · Lucerna 2 „outside the edge of that light“ · týden 1 „Light always has an edge“ · týden 2 „at the edge of the room“ | 4 |
| bez péče to nepraskne, vychladne | runa dne „it simply cools“ · Zrcadlo „goes quiet on its own“ · L1 návyky „left alone for weeks“ | 3 |
| co volá hlasitěji | Zrcadlo „calls louder“ · L1 směr „the loudest one“ (to je naše sféra S4 Co volá o pozornost, ne S3) | 2 |

**Hagalaz — 16 textů, jedna myšlenka v jedenácti z nich:** „co vydrželo × co prasklo“ nese sféra, runa dne 1 (skoro doslova jako sféra), runa dne 3,
věta 4 v obou větvích, ✦, L1 práce, L1 vztahy, L1 návyky, Lucerna 2 a týden 4. Dál „hluk ustane“ (runa dne 2 a věta 4 B), „plán padl“ (Zrcadlo,
L1 směr, sféra S1), „přišlo bez ptaní“ (L1 celek, sféra S2), „tělo zůstane ztuhlé“ (L1 tělo, týden 2).

**Co chytí stroj** (prostý překryv slov po odstranění spojek, 32 textů): ze skutečných opakování našel 4 — Lucerna 2 × týden 2 Kenazu, sféra ×
runa dne 1 Hagalazu, L1 tělo × týden 2 Hagalazu, runa dne 2 × věta 4 B. **Ostatní minul**, protože tutéž myšlenku nesou jiná slova („cools“ ×
„goes quiet“ × „left alone for weeks“). Zároveň hlásí šum („thing“, „attention“). Slova tedy stačí jen jako první síto; myšlenku musí nést
značka a hlídat čtenář.

**Proč to vzniká:** Gemini píše každou vrstvu ze stejného řádku tabulky. Oprava není „pozor na opakování“, ale **každá vrstva bere z jiného pole
encyklopedie** (oddíl 6) a každý text nese značku motivu (oddíl 9).

## 5. Tři jiná řešení, Gemini a kombinace
| | řešení | jak vypadá | silné | slabé |
|---|---|---|---|---|
| G | **Zóny A/B/C** (Gemini) | soubor na runu: zákulisí, jeviště, životní runa | jasná hranice zákulisí × appka; jeden řez napřed | druhý zdroj pravdy, osa místo sil, opakování, dvě publika místo tří |
| 1 | **Datový kmen** | runa = strukturovaná data: síly s citací, sféry jako děj, stíny, paleta po pěti doménách, motivy, vazby se značkou původu, fakta se zdrojem. Texty pro appku, vykladače i statické čtení jsou **pohledy** z dat | stroj ohlídá pokrytí, opakování, původ i hranici zón; navazuje na `sfery-vrstvy.json` | suché, chybí souvislý text pro 1:1 a pro ownera; data se špatně čtou |
| 2 | **Popis jako páteř, dossier na runu** | ownerův statický popis se rozroste do dlouhého textu po kapitolách (A–Z) a texty appky odkazují na odstavce | čitelné, drží ownerův hlas, hned použitelné u stolu s klientem | stroj v próze opakování ani původ nehlídá; za půl roku se rozjede |
| 3 | **Sféra jako jednotka, encyklopedie roste zdola** | žádná velká encyklopedie napřed; každá sféra je karta se vším (děj, síly, stín, motivy, texty celého kruhu), runa má jen tenkou hlavičku (fakta, vazby) | sedí na dnešní karty V4 a na postup přes Kenaz; nic se nepíše měsíce napřed | celek runy (životní runa, 1:1) je rozdrobený; vazby mezi runami a překryvy sfér (Kenaz S3 × S7, otázka 54) nemají domov |

**Kombinace, kterou doporučuji — „kmen a pohledy“ (1 + 2 + 3, s hranicí zón od Gemini):**
1. **Jeden domov na runu**, např. `docs/runy/kenaz/`:
   - *kmen.json* — data (řešení 1): převezme `sfery-vrstvy.json` (síly s citací, sféry s dějem, situací, stínem a souboji), přidá fakta se
     značkou původu, paletu po pěti doménách se zakázanými klišé, **rejstřík motivů**, vazby (pořadí ve futharku jako pramen, ostatní jako náš
     výklad), u těžké runy co nesmí zaznít (4J5). Nic se nekopíruje — starý soubor se sem přestěhuje.
   - *encyklopedie.md* — souvislý text A–Z v EN pro vykladače 1:1 a pro ownera (řešení 2). Kostru generuje stroj z kmene, prózu píšeme. Každý
     odstavec nese značku síly nebo sféry. Terapeutický slovník smí, pracovní poznámky ne.
   - *jeviste.json* — jen texty, které jdou ven: runa dne, věty čtení, ✦, Zrcadlo, Lucerna 1 a 2, statické čtení, týdny životní runy. Každý text
     má sféru, motiv, pole kmene, ze kterého vzešel, stav (návrh / slepě přečteno / schváleno ownerem) a otisk pokynu slepého čtenáře.
   - Ownerův popis zůstává v `RUNAR_POPISY_RUN.md` jako páteř; kmen na něj odkazuje citací, nepřepisuje ho.
2. **Roste po sférách** (řešení 3): Kenaz celý svisle (už se zkouší v appce), druhá Hagalaz jako těžká runa (sféry už jsou), pak runy v pořadí,
   jak je owner chce mít v appce. Nikdy 25 run naráz.
3. **Stroj** (rozšíření `verify_kostra_v4.js` nebo nový *verify_runy.js*): kód appky a promptu čte jen *jeviste.json*; každý text má motiv a zdroj;
   v jednom kruhu sféry se motiv neopakuje; pokrytí (sféra bez Zrcadla nebo bez Lucerny je vidět); fakta bez značky původu neprojdou.

**Postavit úplně nový systém? Ne.** V4 je forma (kruh, jádro, kdo co dostane) a ta se na Kenazu ověřuje. Encyklopedie mění zdroj, ne formu:
karta „síly, sféry a obrazy“ se z ní stane přímo a ostatní karty z ní čtou. Nový systém by zahodil kruh, jádro a slepého čtenáře, které teprve
začaly fungovat.

## 6. Jak spolupracuje s V4 — co bere která vrstva (a z jiného pole, aby se neopakovala)
| vrstva V4 | bere z kmene | nesmí brát |
|---|---|---|
| runa dne | souboj sféry jako otázku, ne odpověď | pointu čtení |
| čtení (4 věty) | obraz z palety (doména, předmět) + děj mezi silami | slova runy dne |
| ✦ | pointu větve, která padla (co se v obraze ukázalo) | myšlenku runy dne jinými slovy |
| Zrcadlo | lidskou situaci sféry: opěrný bod → tření | obraz, větu z čtení |
| Lucerna 1 | **jinou sílu runy pro každé jeviště** (tělo, vztahy, práce…), ne tutéž větu sféry šestkrát | motiv Zrcadla |
| Lucerna 2 | odstup přes smysl, tělo nebo čas | motiv Lucerny 1 téhož jeviště |
| statické čtení, Kolekce | celou runu přes všechny síly (z popisu) | konkrétní sféru (ta patří čtení) |
| životní runa, týdny | každý týden jiná síla nebo sféra, navazuje na dnešní výklad životní runy | motiv, který člověk už v single čtení dostal (paměť motivů, oddíl 8) |
| výklady (spready) | vazby runy na runy | vazbu z našeho výkladu vydávanou za pramen |

## 7. Výklad 1:1 — co s tím teď nemusíme dělat, ale musí na to být místo
1. **Pohled vykladače** = *encyklopedie.md* a jedna obrazovka v adminu na runu: rychlá mapa sil a sfér, otázky do rozhovoru po sférách, co u
   téhle runy neříkat (4J5), vazba na runu vedle při tahu víc kamenů.
2. Otázky pro 1:1 od Gemini jsou dobrý základ, ale podsouvají („What in your life are you still tending out of habit…“). U stolu je kontroluje
   člověk, v appce by neprošly. Proto patří jen do pohledu vykladače.
3. ~~Poznámky ze sezení s klientem do databáze~~ — opraveno v 12.6: poznámky si dělá ten, kdo výklad dostává; vykladač si zapisuje, jak by věc řekl příště.
4. Struktura musí unést, že výklad 1:1 jednou dostane i jiný vykladač než owner — proto značky původu a hranice zón už teď.

## 8. Co dalšího by systém obohatilo
1. **Paměť motivů u člověka.** Dnes Rúnar hlídá, který obraz člověk četl (H17). S rejstříkem motivů může hlídat i myšlenku — kdo dostal „okraj
   světla“ v Lucerně, nedostane ho v týdnu životní runy ani u jiné runy hned znovu.
2. **Cesta runou pro každého, nejen pro vlastní životní runu.** Šest týdnů napsaných pro Hagalaz by jinak četl jen ten, kdo má Hagalaz v kalendáři
   (1 z 24). Jako „projít runu“ z Kolekce to využije každý a stejná práce se vrátí 24×.
3. **Runové básně** (staroanglická, norská, islandská) v originále s naším překladem jako pramen v kmeni: zdroj pro obrazy (hagall =
   „kaldakorn“, nejstudenější zrno) a jistota pro vykladače, že cituje správně.
4. **Roční doba a islandský kalendář** z `RUNAR_MYTOLOGIE.md` jako pole kmene (kdy runa sedí, Þorri, svátky podle H98).
5. **Statické čtení a veřejné stránky run** z jeviště — jeden zdroj pro appku, web i hlas, žádné rozcházení.
6. **Deník jednou větou** (od Gemini, „tichý deník“) napojit na kartu návrat: šest vlastních vět člověka na konci cesty runou.
7. **Vazby pro výklady** odvodit ze sil (Kenaz světlo × Isa chlad), ne psát ručně 276 dvojic; ručně jen tam, kde to výklad potřebuje.

## 9. Hlídání opakování při tvorbě runy — postup pro každou novou větu a obraz
1. Autor napřed zapíše **motiv** (jednou větou, co text říká) a **pole kmene**, ze kterého bere (oddíl 6). Bez toho text nevznikne.
2. **Stroj**: zkontroluje, že motiv v kruhu sféry ještě není, a vypíše tři nejbližší existující texty runy podle překryvu slov (první síto;
   oddíl 4 ukázal, že samo nestačí).
3. **Slepý čtenář opakování** (nový agent podle `docs/postup-agenti.md`, pevný pokyn): dostane novou větu a všechny texty runy po vrstvách a
   odpoví jen „říká totéž jako X / nové“. Zkušební sada je oddíl 4, až k ní owner dá verdikt.
4. **Obrazy**: každý obraz má v kmeni doménu, předmět a děj (sloveso). Stejný předmět nebo stejný děj ve dvou obrazech jedné sféry stroj zastaví;
   v celé runě ukáže. Tak se nestane, že všechny obrazy Kenazu jsou svíčka a krb.
5. Teprve pak slepý čtenář A nebo B (jak dnes) a owner.

## 10. Kde je prostor ke zlepšení i na našem dnešním stavu
1. `sfery-vrstvy.json` nemá u sil značku původu kromě citace a nemá motivy — kmen je to první, co se doplní.
2. Kenaz má v appce štítky S1–S7, ale ve V4 jen tři sféry: kmen to srovná a S4–S7 přesune pod sféry jako napětí (rozhodnuto H120).
3. Otázka 54 (předané světlo jako vlastní sféra) a 15b (mapa 68 sfér) se v kmeni řeší přirozeně: sféra = děj mezi silami s citací, ne seznam.
4. Myšlenka ✦ a Lucerna 2 psané předem místo modelem (Gemini) — ✦ už dnes jde z kódu; Lucerna 2 až po zkoušce.

## 11. Otázky na ownera
1. Má encyklopedie být jeden domov run, do kterého se přestěhuje, co už máme (sféry a síly, obrazy, napětí, mytologie), místo nového souboru vedle?
2. ~~Má být celá v angličtině…?~~ — owner: EN a IS, islandština primární (12.6).
3. Smí šestitýdenní cesta být otevřená pro jakoukoli runu z Kolekce, ne jen pro vlastní životní runu?
4. Začneme Kenazem celým svisle a druhá bude Hagalaz kvůli těžké runě?

## 12. Ownerova odpověď (2026-12-14) a co z ní plyne
Owner odpovídal na body zprávy (číslo = bod zprávy). Doslova: *„nic nikam nedavame nasilim, ale premyslime nad tim jako to plni funkci nebo jestli
to plni to co by melo. tazke jako vzdy musi byt popsano proc a za jakym ucelem je to receno a kam to ma jit pokud nekam. ptati pro vsechno bez
definice. jen veta bez definice neni to co mi delame.“* · *„bude to potreba predelat aby to melo flow. jedno vede k druheme, prirozene.“* ·
*„mas lepsi napad na zivotni runu? navrhni 3 jine varianty … ma gradovat stejne jako cele single steni od denni runy az to lucernu. nema byt udelana
stejne!!!“* · *„1:1 bude i IS. to je nas primarni jazyk.“* · *„vzdy se vymysli alespo tri navrhy a vybere se znej ten nejlepsi, jelikoz mi prijde ze
ten prvni je vzdy ten co se nejvice podoba vyznamu runy“* · *„je potreba vymyslet system jak urcit ktera slova jsou pro runu stezejni … z databaze
odskrtavaji jelikoz je na ne udelany a hlavne schvaleny obraz“* · *„poznamky si ma delat ten kdo dostane vyklad, a vykladac si dela poznamky pro to
jak by neco rekl jinak priste.“* · k otázkám: *„runove basne v originale? rekni vic., jeden zdroj ano.“* · *„en a IS jelikoz je to zdroj z ktereho
budeme cerpat.“* · *„jak by jsi tohle navrhoval?“* (cesta pro jakoukoli runu) · *„ano.“* (Kenaz, pak Hagalaz).
Otázka 1 (jeden domov run) zůstává otevřená: owner chce napřed vidět, jak by to fungovalo (oddíl 12.3).

### 12.1 Věta o světle — odkud je a jakou má definici
1. *„A někdy jako světlo, které ukáže něco, co bychom raději neviděli.“* stojí v popisu Kenazu, který owner vložil 2026-09-22 do session 12b7cce8
   spolu se všemi popisy; popisy vznikly jeho zadáním *„Udělej mi čtení runy X. Jako bys mi říkal, co znamená.“* Hlavička `RUNAR_POPISY_RUN.md`
   je vede jako ownerovy texty. Jestli větu napsal owner sám, nebo ji vrátil model a owner ji přijal, z přepisu nepoznám.
2. **Funkci už plní:** z ní stojí sféra S1 Odhalení (`sfery-vrstvy.json`, citace) a pravidlo věty 3 v kartě single: *„u odhalení se věc nezmění,
   ale už nejde nevidět“*. Bez ní by Kenaz byl jen příjemné poznání.
3. ⚠️ *Opraveno v 13.1 — encyklopedie má i volné věty bez definice.* **Pravidlo pro encyklopedii (owner):** každá položka nese definici — **proč** to tam je, **k čemu** to slouží, **kam** to smí jít (a kam ne)
   a **odkud** to je. Položka bez definice je „jen věta“ a nikam nejde. Pro tuto větu: proč — Kenaz není jen příjemné poznání; k čemu — dává
   sféře Odhalení napětí (vidět se nedá vzít zpátky); kam — sféra S1, věta 3 čtení, výklad 1:1; doslova do čtení ne (4J8); odkud — popis 2026-09-22.

### 12.2 Flow — jedno vede k druhému
Tabulka v oddílu 6 říkala jen, co která vrstva **nesmí** brát. To brání opakování, ale nedělá tok. Každá položka jeviště proto dostane dvě pole:
**přebírá** (čím navazuje na konec předchozí vrstvy) a **přidává** (co nového jde dál). Kenaz S3, jen jako popis toku (ne věty pro appku):
1. runa dne otevře otázku sféry (komu patří péče, kterou nikdo nevidí) → 2. čtení ji ukáže v ději (konvice × napůl psaná stránka) → 3. ✦
   pojmenuje, co se ve větvi, která padla, ukázalo → 4. Zrcadlo to přenese z obrazu na lidi obecně → 5. Lucerna 1 do části života, kterou si
   člověk vybral, přes **jinou sílu** runy → 6. Lucerna 2 ustoupí od myšlenky ke smyslům a k dnešnímu dni.
Kontrola toku: slepý čtenář přečte celý kruh **v pořadí** a u každého kroku odpoví: navazuje na předchozí? přidává? — to dnešní čtenáři A a B
nedělají, protože soudí věty jednotlivě.

### 12.3 Jak by „kmen a pohledy“ fungoval — na příkladu
**Co je kde.** Každá runa má složku. V ní jsou tři věci, ale **píše se jen do dvou**:
1. **kmen** — všechno, co o runě víme, po položkách. Každá položka má definici (12.1). Příklad položky (Kenaz, síla V1):
   - text: *„Neosvítí celý svět. Jen malý prostor před tebou“* (popis) + EN a IS znění
   - proč: světlo Kenazu je malé, pozornost je omezená · k čemu: z ní stojí sféry S1, S3, S4 · kam: věta 2 a 3 čtení jako děj, Lucerna 1
     (práce, směr), výklad 1:1, statické čtení; doslova do runy dne ne · odkud: popis 2026-09-22; staroanglická báseň (cen = pochodeň)
   - slova: stěžejní / nosná / kulisy (12.5) · použito v: seznam schválených textů a obrazů (odškrtává stroj)
2. **jeviště** — každý text, který jde ven (appka, web, hlas), jako záznam: EN a IS znění, ze které položky kmene bere, motiv, přebírá,
   přidává, stav (návrh → slepě přečteno → schváleno ownerem). Appka čte **jen** tohle.
3. **příručka** (výklad 1:1) se **nepíše ručně**: stroj ji z kmene vygeneruje jako čitelný text v IS a EN (síly, sféry, báseň, otázky, co neříkat).
   Proto se nemůže rozejít s tím, co jde do appky.

**Co se děje v praxi:**
1. **Píšu novou Lucernu 1 pro Kenaz, jeviště Práce:** v kmeni vyberu sílu, kterou předchozí vrstvy kruhu nepoužily → napíšu 3 varianty →
   stroj ukáže, jestli motiv v kruhu už není, a tři nejpodobnější existující texty → slepý čtenář vybere nejlepší → owner ano/ne → schválený
   text se zapíše do jeviště a položka v kmeni ho má v „použito v“.
2. **Uživatel otevře Lucernu:** appka vezme text z jeviště. Nic jiného nevidí.
3. **Owner u stolu s klientem otevře Kenaz:** vidí příručku v islandštině — síly, sféry, báseň v originále, otázky do rozhovoru, co u téhle
   runy neříkat. Napadne ho, jak něco říct líp → zapíše to k položce kmene jako návrh (12.6).
4. **Někdo se zeptá „proč tahle věta v appce je?“:** záznam v jevišti ukáže položku kmene a její definici.
**Co se přestěhuje:** síly a sféry ze `sfery-vrstvy.json`, obrazy z knihovny, lidské situace, napětí — do kmene, beze změny obsahu; staré
soubory pak jen odkazují. Nic se nepíše dvakrát.

### 12.4 Životní runa — tři jiné varianty (ne kruh single, ne šest týdnů od Gemini, ne dnešní jedno čtení)
Ve všech třech je runa **runa tvého období roku**, ne „ty jsi Hagalaz“ (4J2). Gradace jde zvenku dovnitř, jako single od runy dne k Lucerně.

**A — Kámen (od znaku k tobě), 7 kroků, krok za návrat:**
1. **znak** — jak se runa ryje a proč má jen rovné čáry (dřevo, vlákno), kde ten tvar člověk potká v přírodě;
2. **jméno** — co slovo znamenalo ve staré řeči a co z něj žije v dnešní islandštině;
3. **báseň** — sloka runové básně v originále a v našem překladu (12.7), islandská první;
4. **místo v řadě** — rod (aett), runa před a po, co ji obklopuje;
5. **síly** — jak runu čteme dnes, ze kmene; nejméně čekaná síla až na konec;
6. **tvůj čas** — tvůj půlměsíc: co se v ty dny děje v islandské přírodě, starý název měsíce, svátky;
7. **pečeť** — jedna věta, která runu shrne, a místo pro jednu vlastní větu člověka.
Krátká (7 textů na runu, 168 v EN pro 24 run), nese historii, kterou owner chce, a je úplně jiná než kruh: žádný obraz, žádná sféra.

**B — Rok s runou (kalendář):** životní runa je půlměsíc roku, takže cestou je sám rok. Na šesti místech roku přijde **setkání**: runa
období potká tvoji runu — sousední období, začátek tvého rodu, runa na opačné straně roku (půl roku od narození, druhá strana runy) a nakonec
tvoje vlastní období kolem narozenin s celým portrétem. Tempo dává skutečný rok za oknem; každý rok se může vrátit s jinými setkáními.
Stojí na vazbách runa–runa z kmene.

**C — Stopy (z vlastních čtení):** síly životní runy jsou malá mapa. Když člověk ve svých čteních potká téma, které patří k síle jeho runy,
nebo si runu vytáhne, ta část mapy se rozsvítí a Rúnar k ní přidá jeden odstavec. Když svítí celá, otevře se celý portrét i historie.
Každý ji odkrývá v jiném pořadí; když se týden nic nestane, rozsvítí se jedna síla sama. Potřebuje paměť motivů (oddíl 8.1).

**Doporučení:** A jako základ — je hotová v rozumném čase, nese nejvíc o runě a nejméně se podobá ostatnímu. B později jako roční rituál kolem
narozenin. C až bude paměť motivů. Dnešní vygenerované čtení životní runy by se stalo vstupem do kroku 1, nebo by ho A nahradila.

### 12.5 Obrazy: tři návrhy, slova runy a odškrtávání
1. **Vždy aspoň tři návrhy**, slepý čtenář vybere nejlepší, owner ano/ne (owner). První nápad bývá doslovný význam runy (Hagalaz → kroupy).
   Pravidlo: **nejvýš jeden ze tří** smí stát na stěžejním slově runy.
2. **Slova runy** v kmeni, ve třech vrstvách: **stěžejní** (ze jména, básně a popisu — Hagalaz: kroupy, ledové zrno, z nebe, náhle) · **nosná**
   (nesou mechaniku bez doslovnosti — Hagalaz: zvenku a během chvíle se změní, na co se člověk spoléhal: vlna dál než ostatní, sesuv, průvan
   zabouchne dveře) · **kulisy** po pěti doménách (Land, Craft, Hearth, Wayfaring, Body).
3. **Obraz je kombinace**, ne slovo: kulisa × předmět × děj. Stroj zapisuje, které kombinace mají **schválený** obraz (odškrtnuto), a k novému
   obrazu nabídne ty, které ještě nemají žádný. Starý obraz z V4 smí dát kulisu, děj se přepracuje na sféru.
4. **Pozná slepý soudce, že jde o tentýž příběh? Vyzkoušeno 2026-12-14** (jeden agent, tři sady, pevné zadání: u každého obrazu děj a co ho
   způsobuje, seskupit stejné příběhy, verdikt sady):
   - sada 1 = všech 12 obrazů Hagalazu, které máme (8 z banky v2, 3 z V4, 1 od Gemini): **MONOTONE** — „v 9 z 12 udeří počasí a něco zničí,
     kroupy samy třikrát“. Sedí s ownerovým „všechno byla bouřka“ — a týká se i naší banky, ne jen Gemini.
   - sada 2 = 5 obrazů Kenazu z V4: **VARIED**, každý příběh jiný.
   - sada 3 = 8 obrazů Kenazu z banky v2: **PARTLY MONOTONE** — „lampa nebo sirka ve tmě něco ukáže“ 3–4×, světlo ve tmě je kulisa 6 z 8.
   Hranice: jedno spuštění, n = 3 sady; ownerův verdikt má jen sada 1. **Závěr:** soudit jednu větu na opakování nestačí (oddíl 4), soudit
   **celou sadu** soudce umí. Proto se každý nový obraz posoudí spolu s celou sadou runy, ne sám.

### 12.6 Výklad 1:1 (oprava oddílu 7)
1. Příručka je **v islandštině i angličtině**; islandština je primární a píše se a ověřuje islandsky (4J7), ne překladem.
2. Poznámky si dělá **ten, kdo výklad dostává**. Vykladač si zapisuje, **jak by něco řekl příště jinak** — to není údaj o klientovi, ale návrh
   k položce kmene. Tak se příručka zlepšuje z praxe.

### 12.7 Runové básně v originále
1. Jsou tři: **staroanglická** (29 run, rukopis shořel 1731, známe ji z tisku z roku 1705), **norská** (16 run mladšího futharku, 13. stol.) a
   **islandská** (16 run, rukopisy z 15. stol., každá sloka tři opisy runy a latinský překlad jména). Údaje z paměti — před zápisem ověřit v edici.
2. Mladší futhark má jen 16 run, takže islandská a norská báseň **nemají** Gebo, Wunjo, Perth, Ehwaz, Ingwaz, Dagaz ani Othilu (ty má jen staroanglická); Eihwaz a Algiz
   splývají v runě ýr (tis). Pro islandské čtenáře je to silné: u 15–16 run je sloka v jejich staré řeči — u Hagalazu *„Hagall er kaldakorn“*
   (nejstudenější zrno), u Kenazu *kaun* = vřed, bolák.
3. **K čemu:** v kmeni jako pramen (odkud se bere význam a slova pro obrazy), v příručce 1:1, v životní runě (varianta A, krok 3), na webu.
   **Ne do čtení** — čtení nedělá historický výklad (`RUNAR_DESIGN.md` „Jaké čtení Rúnar dělá“). Básně jsou staré, volně užitelné; překlady
   píšeme vlastní, islandsky i anglicky.
4. Báseň runu **nesvazuje**: Kenaz má v islandské básni vřed, a přesto ve V4 sféru nemoci nemá (H8). Kmen to zapíše jako definici: proč tam
   báseň je a kam smí.

### 12.8 Cesta pro jakoukoli runu (otázka 11 — jak bych to navrhl)
1. V Kolekci u každé runy tlačítko **„Projít runu“** — tatáž cesta jako životní runa (varianta A), jen bez kroku 6 „tvůj čas“, ten patří
   jen vlastní životní runě.
2. Najednou běží **jedna** cesta, aby se z toho nestalo čtení na jeden zátah; krok se otevře návratem, ne časovačem.
3. Kolik kroků dostane který tarif, rozhodne owner.
4. Tatáž práce (7 textů na runu) se tak vrátí každému uživateli, ne jen každému čtyřiadvacátému.

### 12.9 Otázky na ownera
1. Je popis v 12.3 jasný — mám encyklopedii postavit takhle jako jeden domov run?
2. Kterou životní runu z 12.4 chceš: A, B, C, nebo jejich kombinaci?
3. Mám udělat kmen Kenazu jako první ukázku (položky s definicí, slova, EN a IS), než se cokoli přestěhuje?

## 13. Druhá ownerova odpověď (2026-12-14) — opravy a lepší verze
Doslova: *„pozor u te encyklopedied. overil jsi ze to encyklopedie muze splnovat? co dostane znacku kam ma jit je definovane, co nema je jen veta,
kterou muze pouzit a tim definovat ci zmenit.“* · k flow *„ok. jde to udelat jeste lepe?“* · *„kmen. takze to zni jako muj bod 2 nebo se pleru?“* ·
k životní runě *„prinasi to neco zajimaveho o cloveku? … napsdal jsi to tak ze me to nezaujalo. zkus to znova a mnohem lepe!“* · k cestě pro každou
runu *„v cem je to dobre? jak to bude casovane? to davame zadarmo kazdou runu?“* · k obrazům *„je muj navrh nejlepsi nebo to jde jeste lepe?“* ·
k básním *„muze to zkusit. IS verzy.“* → [runove-basne-is.md](runove-basne-is.md).

### 13.1 Oprava: encyklopedie má dva druhy obsahu (12.1 bod 3 a 12.3 byly špatně)
Napsal jsem „každá položka nese definici, bez ní nikam nejde“. Neověřil jsem, jestli to encyklopedie může splnit — a nemůže: popis runy od A do Z
obsahuje mnohem víc, než kolik má zrovna kam jít. Správně (owner):
1. **definovaná položka** — má značku proč, k čemu, kam smí; jen ta jde do appky, na web, do hlasu;
2. **volná věta** — patří k runě, zatím nemá určené místo. Je to zásoba. Kdo ji použije, **tím ji definuje** (doplní proč, k čemu, kam), nebo ji
   změní. Volná věta se nemaže a do appky sama nejde.
Stroj hlídá jen to, že ven odchází definovaná položka; volných vět může být kolik chce.

### 13.2 Kmen = ownerův bod 2
Ano. Kmen je jen jméno pro to, co owner popsal: položky, u kterých víme proč, k čemu a kam (a volné věty vedle nich). Nové jsou jen dvě věci:
appka čte jen definované položky a příručka pro 1:1 se z kmene generuje. Celé je v **islandštině a angličtině** (owner už řekl; otázka byla zbytečná).

### 13.3 Flow — jde to líp
Pole „přebírá / přidává“ u každého textu (12.2) hlídá tok mezi dvěma texty. Líp:
1. **Napřed osnova sféry, pak texty.** Ke každé sféře owner jednou schválí její oblouk v šesti krocích (otázka → děj → co se ukázalo → lidé →
   tvoje oblast → odstup). Texty se píšou proti oblouku. Tok tak vlastní sféra, ne každá věta zvlášť, a owner schvaluje jednu osnovu místo
   desítek spojů.
2. **Kruh není jedna cesta, ale strom.** Čtení má dvě větve, Lucerna 1 šest jevišť, tarif rozhoduje mezi ✦ a Zrcadlem — ze sféry je tak přes
   dvacet různých cest. Tok musí držet na každé. Proto: **co přijde po čtení, navazuje na větev, která padla** (Zrcadlo pro větev A a pro větev B),
   a **Lucerna 2 navazuje na jeviště, které si člověk vybral** (tělo, vztahy, směr — to navrhl i Gemini). Čtenář toku pak čte náhodně vybrané
   celé cesty, ne jednu.

### 13.4 Obrazy — ownerův návrh a co ho posílí
Ownerův postup (tři návrhy, slepý čtenář vybere, owner ano/ne, slova runy a odškrtávání schválených) je dobrý základ. Líp dopadne s pěti doplňky:
1. **Napřed semínka, pak obrazy.** Šest krátkých zárodků (kulisa + děj, 4–6 slov) z různých domén; teprve tři **nejvzdálenější** se dopíšou. Brání
   to tomu, aby tři návrhy byly tři verze krup.
2. **Odškrtává se kombinace a druh děje, ne slovo.** Slovo „kroupy“ může zůstat volné, ale „počasí udeří a něco zničí“ má Hagalaz už 9× (zkouška
   v 12.5) — druh děje se zablokuje dřív než slovo.
3. **Soudce vybírá na pozadí celé sady.** Dostane tři návrhy **i všechny schválené obrazy runy** a vybere ten, který sadu nejvíc obohatí. Že sadu
   posoudit umí, ukázala zkouška 12.5.
4. **Obraz musí unést obě větve.** Dobrý obraz začíná ve chvíli, kdy ještě není rozhodnuto (karta single, věta 1), takže z něj musí jít obě
   pokračování věty 3. Návrh, ze kterého jde jen jedno, padá.
5. **Ownerovo ne s důvodem se zapíše.** Důvody se stanou vzory pro soudce (podle `docs/postup-agenti.md` jen ownerovy verdikty) — soudce se tak
   učí ownerův vkus, ne Geminiho.

### 13.5 Životní runa — znovu a lépe (ukázka na Ise)
**Co může životní runa říct o člověku, aniž by o něm něco tvrdila (4J2)?** Tři věci, které jsou pravdivé: (1) **jeho čas** — v jakém období roku
se narodil a co se tehdy děje v přírodě; (2) **jeho sousedé** — runy lidí narozených těsně před ním a po něm a runa na opačné straně roku;
(3) **jeho vlastní volby** — co si cestou vybere, to mu Rúnar na konci ukáže jako zrcadlo. Runa nic nehádá; člověk se pozná v tom, co sám zvolil.
Životní runa je dnes zdarma a je to vstup do stromu života (`RUNAR_PRICING.md`) — cesta má strom krmit, ne stát vedle něj.

Ukázka je Isa (narození 28. 11. – 12. 12.). Fakta o roce a o Islandu jsou z paměti, ověří se před zápisem; báseň je ověřená
([runove-basne-is.md](runove-basne-is.md)).

**A — Kámen, který se otevírá** (7 kroků, jeden za každý návrat, nejvýš jeden denně; zhruba dva týdny)
1. **Čára.** Isa je jediný svislý tah — ten, ze kterého se staví většina ostatních run. Kdo nese Isu, nese základní čáru abecedy.
   Volba na konec: *Co v jedné čáře vidíš napřed — hranici, osu, nebo zastavení?*
2. **Jméno.** *īsaz* → staroseversky *íss* → islandsky *ís*. A ze stejného slova je **Ísland**: Isa je runa, jejíž jméno nese celá země.
3. **Báseň.** *Íss er árbörkr / ok unnar þak / ok feigra manna fár.* Odkrývá se po jednom opisu: kůra řek → střecha vlny → nebezpečí pro ty,
   kdo jsou odsouzení. Sloka sama jde od klidu k vážnosti. Volba: *který z těch tří obrazů je ti nejblíž?*
4. **Rod.** Isa stojí v druhém rodu mezi Nauthiz (nouze) a Jerou (rok, sklizeň): před ledem je nouze, po něm se rok obrací. Člověk se tu dozví,
   kdo stojí vedle něj.
5. **Síly.** Tři sféry Isy jako krátké scény (Zastavení, ne konec · Nedá se urychlit · Jedna věc v tichu). U každé jedno ťuknutí: *znám /
   neznám / někdy*.
6. **Tvůj čas.** Nejtemnější týdny islandského roku: v Reykjavíku je světlo jen pár hodin kolem poledne. Staroislandský měsíc ýlir. A den, kdy
   období Isy končí, slézá z hor první vánoční skřítek (Stekkjastaur). Tenhle krok patří jen vlastní životní runě.
7. **Zrcadlo z tvých voleb.** Rúnar složí, co člověk cestou vybral: *ze tří pohledů na čáru jsi viděl zastavení; z básně ti je nejblíž střecha
   vlny; sílu „Nedá se urychlit“ znáš, „Jednu věc v tichu“ ne.* K tomu jedna věta runy a místo na jednu vlastní větu. Tohle je to „zajímavé
   o člověku“ — z jeho rukou, ne z hádání.
Graduje od věci k člověku: čára → slovo → hlas předků → rodina run → dnešní síly → tvůj čas → tvé zrcadlo.

**B — Rok s runou** (6 setkání za rok, každý rok znovu)
Životní runa je jeden půlměsíc z 24; zbylých 23 roků obejde kolem ní. Na šesti místech přijde setkání, vždy v den, kdy začíná období té runy:
1. **Hagalaz (28. 10.)** — začíná rod, do kterého Isa patří.
2. **Nauthiz (13. 11.)** — soused před: nouze, která ledu předchází.
3. **Isa (28. 11.)** — tvoje období, celý portrét.
4. **Jera (13. 12.)** — soused po, v jeho období je slunovrat: od tvého období se světlo obrací.
5. **Sowilo (13. 2.)** — islandská báseň říká o slunci *ísa aldrtregi*, „zhouba ledu“: setkání tvé runy s její protivou.
6. **Othila (29. 5.)** — opačná strana roku, světlé noci: druhá strana tvé runy.
Každé setkání: co se právě teď děje venku, co ty dvě runy dělají spolu (z kmene a z básní), jedna otázka na jedno ťuknutí nebo větu. **Za rok
uvidí svou loňskou odpověď vedle letošní** — to je druhé zrcadlo, které o člověku něco říká a nic netvrdí.

**C — Stopy** (bez pevného tempa)
Síly životní runy jsou malá mapa. Když si člověk Isu vytáhne, nebo když v Lucerně posvítí na téma, které patří k síle Isy, kus mapy se rozsvítí
a k němu přibude odstavec. Na konci ukáže, **kde v jeho čteních se runa objevovala** (*třikrát v práci, jednou ve vztazích*) — zase jen jeho data.
Když se týden nic nestane, rozsvítí se jedna síla sama. Potřebuje paměť motivů (8.1), proto až později.

| | délka | o runě | o člověku | práce |
|---|---|---|---|---|
| A Kámen | 7 kroků, ~2 týdny | nejvíc: znak, jméno, báseň, rod, síly, čas | zrcadlo z jeho voleb | 7 textů × 24 run, v EN a IS |
| B Rok s runou | 6 setkání za rok | runa mezi ostatními | jeho rok, loni × letos | 6 setkání × 24 run |
| C Stopy | otevřené | síly | kde se runa ukazuje v jeho čteních | paměť motivů v kódu |

**Doporučení:** A hned po založení stromu (zdarma, jako dnes), B jako tichá vrstva roku, C až s pamětí motivů. Dnešní vygenerované čtení životní
runy by A nahradila: je hlubší, ověřená a nepíše ji model.

### 13.6 Cesta pro každou runu — k čemu, jak časovaná, za kolik
1. **K čemu:** tatáž práce (cesta A bez kroku „tvůj čas“) se vrátí každému, ne jen čtyřiadvacetině uživatelů; Kolekce přestane být jen
   seznam run; kdo runu zná, čte její čtení s větším porozuměním; a je to důvod se vrátit, který nestojí na háčku.
2. **Časování:** krok se otevře návratem (čtení, runa dne), nejvýš jeden krok denně; najednou běží jedna cesta; po dokončení Rúnar nabídne runu,
   kterou si člověk táhl nejčastěji.
3. **Za kolik (rozhodne owner):** texty jsou napsané předem, žádné volání modelu, takže jeden uživatel nestojí nic navíc. Návrh: vlastní životní
   runa celá zdarma (jako dnes); u ostatních run kroky 1–2 zdarma, celá cesta od Standardu.

## 14. Statický popis run: návrh Gemini × můj návrh (CODE-read, 2026-12-15) — rozhodnuto, D 2026-12-15 (4)
**Owner 2026-12-15:** *„9. ano musi zapadat do kostry a encyklopedie!! code tune o tom musi vedet. 10. jen původ. vsechno co je cesky a je to povazovano
za zdroj bude EN a IS, ceska verze bude jen puvod.“* → Collection text je oddíl hesla runy (ne nový soubor); `RUNAR_POPISY_RUN.md` je jen původ.
**Zadání ownera:** *„gemini a jeho navrh na vylepseni popisu. musi byt v EN a IS., napred delame en az bude bude hotovy tak udelame IS! … precti si co
navrhuje. udelej ty sam svuj navrh a porovnej je. zapracujeme to co bude nejsilnejsi.“* Rozhovor: https://share.gemini.google/vx29m74rd7oS (owner se
ptal: dává popis smysl, jaký je to popis, je dobrý materiál pro kostru V4 a encyklopedii, co udělat lépe; pak *„udelej svuj navrh v EN … tak, ze z toho
muze cerpat kostra v4 a encyklopedie“*).
**O čem je řeč:** `RUNAR_POPISY_RUN.md` — 25 textů, ke každé runě jeden, česky, vznikly 2026-09-22 ze zadání *„Udělej mi čtení runy X. Jako bys mi
říkal, co znamená.“*; v appce je jejich anglická a islandská podoba pod runou v Kolekci (`UI_TEXT.coll_rune`), čerpá z nich ✦ a teď encyklopedie.

**Kritika Gemini — ověřeno v souboru:**
| tvrzení | jak to je |
|---|---|
| Uruz a Eihwaz říkají skoro stejnou větu (*staré už nestačí, nové ještě nemá tvar*) | ✅ ř. 71 a 383 |
| Jera × Ingwaz (semeno, které zraje skrytě) a Kenaz × Sowilo (světlo, po kterém už nejde nevidět) se slévají | ✅ obsahově; mezi runami chybí hranice |
| šablona *„Není to X. Je to spíš Y“* a odstavce začínající *„Možná…“* | ✅ „není to“ 5×, řádků začínajících „Možná“ 26 |
| překlepy: Thurisaz *„neříká odej“*, Fehu *„Může to být peníze“* | ✅ ř. 91 a 39 |
| u Blank první osoba (*„Proto bych ji nečetl…“*) | ✅ ř. 898 — proti D 2026-12-15 (1) (Rúnar nemluví sám za sebe) |
| Tiwaz a Ehwaz mají dvě znění | ✅ záměr ownera 2026-09-23 (*„obě“*), ne chyba |
| Perth / Othila proti běžnějšímu Perthro / Othala | jména v kódu jsou Perth a Othila — v našich datech se nebijí; jiné jméno by byla změna, ne oprava | <!-- check-docs:ok 2026-12-15 cituje Gemini, jméno v kódu je Perth -->
| Blank je moderní (Ralph Blum, 80. léta) | ⚠ neověřeno pramenem (§23); patří do zákulisí hesla, ne do textu pro člověka |

**Návrh Gemini:** nový samostatný soubor profilů run (EN); ke každé runě „V4 Engine Data“ (anchor image, core axis, everyday mirrors, shadow,
boundary *not this*, mirror questions) + „Encyclopedia Copy“ (90–130 slov). Ukázky Jera, Ingwaz, Blank.

**Můj návrh:** žádný nový soubor. Heslo runy v encyklopedii (`docs/runy/<runa>.md`, vzor Isa) už má skoro všechna pole Gemini — mít je
podruhé jinde je přesně ten chaos, který teď uklízíme. Statický popis se stane **jedním oddílem hesla: „Collection text“ (EN, pak IS)** —
text, který stojí v Kolekci pod runou. Píše se ze schválených definic hesla, ne znovu od nuly. `RUNAR_POPISY_RUN.md` zůstane jako záznam
původu; do appky ani do promptu z něj nic nového nepůjde, až bude mít runa heslo.
| pole Gemini | kde to v hesle už je (Isa) | co z Gemini vzít |
|---|---|---|
| core axis | 2 Meaning without images, 8 Approved definitions | — |
| everyday mirrors | 5 Life situations | — |
| shadow | 4 Too much, and missing | — |
| boundary (not this) | 3 „beside the runes it is mistaken for“ | **ano** — dvojice Jera/Ingwaz, Kenaz/Sowilo, Uruz/Eihwaz do hesel těch run |
| anchor image | 6 Images (záměrně až za významem, H158) | ne jako první pole: obraz napřed je proti H158 |
| mirror questions 2–3 | 8.8 jedna otázka runy ✅ | víc znění na los — jen bez „right now“ a bez tvrzení o čtenáři |
| encyclopedia copy | chybí | **ano, to je ten „Collection text“** |
**Kde Gemini nesedí:** jeho texty tvrdí věci o čtenáři (*„You do the work on Tuesday and expect proof by Friday“*, *„What has already finished
ripening inside you“* — 4J2); obraz dává před význam (H158); zakládá třetí místo pro tytéž údaje.
**Jazyková kontrola** (z kritiky Gemini, platí pro každý Collection text): bez „It is not X, it is Y“, bez odstavců na „Perhaps“, žádná první osoba.

**Ukázka — Isa, Collection text (EN), složený ze schválených definic hesla Isy (oddíl 8 ✅); věta o nutkání tlačit je z M3 (🔶, owner ji neviděl):**
> Isa is the moment a movement stops. Nothing is lost and nothing is settled; the thing stays exactly as it was when it stopped.
>
> That is what makes Isa hard. Pushing changes nothing, or breaks what it meant to free, and the urge to push grows anyway. Isa gives up the one thing that usually works: trying harder.
>
> Stopped is not finished. Not everything that has stopped is dead, and not everything that waits will start again by itself. When everything around has gone still, one thing is left in view.
>
> What in your life stands still — and what might you see if, this time, you let it be?

**Hranice:** jedna ukázka, jeden autor; islandsky až po schválení EN. Opravy překlepů a první osoby v `RUNAR_POPISY_RUN.md` jsou obsah, který
dnes nikde nebydlí jinde — opravím je, až owner řekne, jestli ten soubor ještě žije, nebo už jen dosvědčuje původ.
