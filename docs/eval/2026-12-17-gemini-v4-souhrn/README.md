# Gemini × kostra V4 — jeden souhrnný návrh (2026-12-17)

**Otázka:** co ze všeho, co Gemini ke V4 řekl, kostru doplní, co je slabé a které jeho texty stojí za zachování?
**Výsledek:** oddíly 1–4 níž; 16 silných míst, 8 vzorců slabin, sbírka textů bez duplicit; 6 otázek pro ownera.
**Stav labu:** uzavřený 2026-12-20 (H204): otázky oddílu 6 owner zodpověděl 17. 12. (H183, oddíl 8); silná místa a doplňky z oddílu 1, které v kartách ještě nebyly, stojí v kartách jako čekající nápady N10–N29 (mereni, runa-dne, myslenka, sfery-a-obrazy, single, zrcadlo, lucerna, navrat, zivotni-runa); typované vazby výkladů předány session výkladů. Oddíl 4 zůstává surovina, ne zdroj.

**Zadání (owner 2026-12-17, doslova):** *„projdi vsechny dokumenty od gemini, chci vsechno co se tykalo kostry V4. zivotni runa, denni runa,
vyklady, myslenka, zrcadlo, lucerna 1,2. vsechno co rekl tak projet udelat z toho jeden kompletni navrh. zjistit slaba a silna mista. pokud
uvedl dobre priklady, textu vykladu atd. tak je dat dohromady tak aby se neopakovali, ale aby jsme je meli zachovane. jeho texty bych chtel
projet tak aby jsme meli to co je v nich silne ikdyz je tam problem s treba s necim co nesedi presne do naseho systemu, ale ma to pointu.
pokud to nejsi schopny sam vyhodnotit predam mu to znova. aby z toho udelal jeden kompaktni system.“*

**Jak vzniklo:** pět čtenářů prošlo celé všechny rozhovory s Gemini ke V4 (~1,2 MB, 52 souborů) a podklad zapsali do `podklad/`
(každý se zdroji soubor:řádek, oddíly A ownerova slova · B návrhy · C silné · D slabé · E texty · F odmítnuto). Tento README je jejich
souhrn a můj úsudek proti platným kartám. **Nic z toho není schválené** — platí karty kostry; tady je návrh a zásoba.

**Zdroje se citují** `[podklad] zkratka:řádek`; zkratky vysvětluje hlavička každého podkladu:
[VM] `podklad/vyklady-myslenka.md` · [ZL] `podklad/zrcadlo-lucerna.md` · [RK] `podklad/runa-dne-kruh.md` ·
[SO] `podklad/single-sfery-obrazy.md` · [ZR] `podklad/zivotni-runa-rane.md`. Karty: `kostra-v4/<x>.md:řádek` (v `docs/eval/2026-11-26-v4-sfery/`).

**Tři hlasy — co NENÍ od Gemini** (nepřipisovat mu, i když to v rozhovorech stojí):
- ✦ *„What comes into view when you look just one step ahead?“* — produkční model v5.40 [RK] KR:12–14.
- 25 vět runy dne (i Wunjo *„joy does not wait for the summit“*, owner „core našeho Rúnara“) — lab/CODE-tune [RK] RD25:3.
- Portrét Tiwazu, sestry, „Led, který unese“, stuha, Isa loď/sekera, „tah bez ničeho“ — lab [ZR] hlavička, [VM] KA:66.
- Termoska Gebo (Claudův obraz, Gemini ho přepsal), konvice (ownerův nápad), *„Movement between two…“*, *„Isa stops the answer…“* — [VM] hlavička, [RK] OC:473.
- Platná L2 *„Most days have short pauses…“*, L1 *„In work and in making things…“*, popis sféry *„Some things ask for care…“* — lab [ZL] konec, [VM] hlavička.
- 7 podob napětí, jména sfér Raidho, „Význam řídí výběr. Losování řídí rozmanitost.“ — GPT [SO] GS:87–180; věty *„The first attempts often feel clumsy…“* — GPT [RK] GPT:34.

---

## 1. Systém V4 jedním pohledem — co platí a co z Gemini by ho doplnilo

Každý článek kruhu má **jinou práci a jiný jazyk**; to je hlavní systémová myšlenka Gemini a karta ji už drží (owner Z:1045 *„maji na sebe
navazovat … pokud vycerpas vsechno v zrcadle, lucerna nerika nic noveho“*). Gemini ji pojmenoval tabulkou [ZL] Z:868–874:
čtení = hmota · ✦ = zákonitost · Zrcadlo = lidská situace bez metafor · Lucerna = rozlišení v oboru · L2 = pozornost teď.

| článek | platí (karta) | Gemini doplňuje (prošlo kontrolou) | hranice k sousedům |
|---|---|---|---|
| **runa dne** | distilát sféry, ne obraz; láká do čtení téže sféry; zdarma, bez API, 3–5 variant (`runa-dne.md:10–15`) | **rotace formátů** A kontrast · C signál bez rozkazu · D aforismus, E (nedokončená scéna) ne [VM] S:1001–1036; **nulové překrytí slov se sférou a obrazem** [VM] S:1102; každá věta má **třecí bod**, jinak „toxicky pozitivní diář“ [SO] KO:51 | nesmí říct pointu čtení — ta patří ✦/Zrcadlu [VM] S:430–438 |
| **single: sféra** | 2–4 slova, živý stav, srozumitelné bez run; pod ní věta s oběma stranami (`single.md:15`) | **neutrální póly** (Poddajnost ↔ Pevný tvar, ne Tvárnost ↔ Ztuhlost), aby sféra nepředpokládala potíž [VM] S:400–407; **paměť sfér** v UI („Explored“) [RK] AR:690 | sféra = mechanismus runy, oblast = jeviště Lucerny 1 [ZL] Z:524–533 |
| **single: obraz + 4 věty** | obraz z knihovny ≤ 16 slov, otevřený začátek; věta 2 jmenuje runu v ději; věta 3 pokračování losem; věta 4 otázka v obraze (`single.md:24–34`) | **tři typy obrazu** (akce · stav · odhalení) a jedno pole `posun` se 2–3 spárovanými větvemi — rozdíl dělá knihovna, ne model bez přemýšlení [VM] S:1608–1638; **sada úhlů věty 4** (zrnko A–D) [RK] KR:142–148; test **„No a co?“** [RK] OC:505; **jedna scéna, víc proměnných** (míra síly, načasování, vedlejší efekt) [SO] VO:159–212; **oddělené sloty** začátek/pokračování [SO] KL:42–82 | věta 4 se ptá uvnitř obrazu, L2 v reálném dni bez obrazu [VM] S:1443 |
| **✦ (Rune Seeker)** | princip sféry o krok dál, bez obrazu, do 12 slov, nemění se s náladou (`myslenka.md:25–29`) | ✦ smí být ostrá, nesmí být výčitka — **test výčitky** místo „testu umírajícího“ [VM] S:1846; ✦ jako **postoj do dne**, nejen pohled [RK] KR:226–256; kalibrační protipříklady (shrnutí · rada · klišé · koučování) [RK] KD:25–28 | Zrcadlo ✦ **nahrazuje**, nenavazuje (H126) [VM] S:1518 |
| **Zrcadlo (Standard+)** | jedno obecné, bez obrazu a oblasti, napřed opora, pak kde drhne, 2–3 věty, statické (`zrcadlo.md:10–14`) | **průsečík**: jedno Zrcadlo, kam si každý dosadí své téma + **šest typů otázek** jako test pokrytí (směr · odpor · vlastní reakce · slepé místo · zdroj · načasování) [ZL] P:519–579; **definice opory** *„věcné pojmenování funkční síly, legitimního účelu nebo pevné země, která existuje dřív, než se ukáže tření“* [VM] S:1385; **sedm podob zrcadlení** — i „potvrzení probíhajícího procesu“ a „chybně položená otázka“, aby Zrcadla jedné runy nekončila vždy na problému [ZL] P:19–27 | Zrcadlo nedává řešení [ZL] Z:1054 |
| **Lucerna 1 (Standard+)** | volba jeviště (5 + celý obraz), 1–2 věty do 25 slov, ukazuje, podle čeho se pozná, na které straně věc je (`lucerna.md:11–14`) | **rozlišovací bod místo překladu** — ne Zrcadlo se slovem „práce“ [VM] S:803–810; **matice fází** jako skrytý test (sedí text na začátek i na pozdní ztuhlost?) [ZL] Z:477–510; **podmínková věta** „Když… děje se X“ [ZL] Z:785; ostrý řez: **L1 končí tečkou** [VM] S:992 | L1 nedává mentální model ani otázku [ZL] Z:1073 |
| **Lucerna 2 (Premium)** | bez volby, pauza + otázka na teď, sedí nadšenému i člověku pod tlakem, smí „you“ (`lucerna.md:13–15`) | **věta popisuje pohyb pozornosti, ne emoci** — tak splynou oba směry [ZL] P:678; **rotace čtyř typů otázky** (signál · míra · směr · prostor) proti 68× téže otázce [VM] S:916–920; dva pilíře jádra: **brzda** (pauza mezi podnětem a reakcí) a **přivítání bez boje** — jen jako zadání autorovi [ZL] P:159–161 | L2 neopakuje L1; žádné dýchací cvičení jako pokyn [ZL] Z:444 |
| **návrat** | runa dne → deník a týden (`navrat.md`) | **poznámka k uložení** („Save with a note“) — při dalším tahu téže runy vidět, co člověk tehdy řešil [RK] AR:745 | — |
| **výklady** | jeden střed = síla středové runy; ostatní s ní něco dělají; žádný obraz; vazby run do hesla (`vyklady.md:16–20`) | **hierarchie vah**: jedna runa přinese střet, ostatní jen rámují — jinak „série nárazů“ [VM] O23:30–33; **otázka runy se nezodpoví** [VM] O23:34; **zásah → následek** u tvrdé runy [VM] VR:38; **vyřčená × nevyřčená otázka** + třetí stav (jeviště bez otázky) [VM] VR:42, O23:25; **typované vazby** (prev · next · friction · scale · balance) [ZR] E:33; Yggdrasil po patrech [VM] VR:36 | výklad je jeden text o napětí mezi runami, ne tři čtení [ZR] O1:141 |
| **životní runa** | portrét, pak stránky z významu runy; text o runě, ne o člověku (`zivotni-runa.md:14–21`) | **portrét na začátku** (Gemini řekl dřív než lab) [ZR] ZR:134; **tichý deník** — ztotožnění dělá člověk, ne text [ZR] ZR:79; **runa před a po** = vrstva, kterou single nemá [ZR] ZR:77; **kotva v týdnech narození** [ZR] ZR:1044; **„najít se, nebo ne“** (owner „to presne sedi“) [ZR] ZR:660 | nesmí být single čtení pomalu (H137) [ZR] ZR:82 |

**Pojistky napříč kruhem** (Gemini, platí pro všechny články): hranice zrcadlení × manipulace a tři testy — **odmítnutí** (*„dávají prostor
říct ne, tohle se mě netýká“*), **děj** a **rozhodnutí** (*„končí text u pojmenování, nebo radí?“*) + zákaz **zpětného ohýbání** (*„když
mu obraz nesedí, systém tvrdí, že je to jeho vnitřní odpor“*) [ZL] P:67–90. Psychologie (projekce, přerámování) jen jako naše kontrola,
nikdy slovník pro uživatele [RK] AR:610–650. Titrace hloubky **proklikem člověka**, ne pamětí stroje („příště přitvrdí“ ne) [VM] S:1310–1345.

---

## 2. Silná místa Gemini (sloučená, podle užitku)

1. **Každý článek jiná práce a jiný jazyk** — pointa: kruh se nesmí opakovat jinými slovy; Gemini sám pak přiznal, že hlídal slova, ne
   myšlenku [VM] S:1219, [ZL] Z:1029–1045. → kontrola kruhu (`mereni.md`): *říkají dva články tutéž myšlenku?*
2. **Opora napřed, pak tření** + jeho definice opory — owner *„tohle mi prijde dulezite“* (H128) [VM] S:1384–1390, [ZL] P:623, [RK] PV:20.
   → `zrcadlo.md:11` má jen „point of support“; definice by šla do řádku.
3. **Průsečík + šest typů otázek** — Zrcadlo se nepíše pro obory, ale pro dynamiku; šest typů je hotový test [ZL] P:519–579. → `zrcadlo.md`, test.
4. **Hranice manipulace, tři testy, zpětné ohýbání** [ZL] P:67–90. → `docs/slepy-ctenar.md` a `kostra/runar.md` „no claim“ (zpětné ohýbání tam není).
5. **Rozlišovací bod v Lucerně 1** („podle čeho se pozná“, ne „kde ti drhne“) [ZL] Z:450–457, [VM] S:803, S:1234 — už v kartě; Gemini
   dodal nejlepší ukázky (oddíl 4).
6. **Los konce / sada úhlů** — single věta 4 (zrnko A–D) [RK] KR:132–148, spárované větve [VM] S:1539–1588, typy otázek L2 [VM] S:916.
   Pointa: pestrost dělá knihovna a los, ne model. → `single.md:34` (sada napětí čeká), lab výkladů oddíl 33 (los konce výkladu).
7. **Test výčitky** místo testu platnosti — aforismus smí být ostrý [VM] S:1749–1846; dnes v `slepy-ctenar.md` (E6).
8. **Hierarchie vah a nezodpovězená otázka ve výkladu** [VM] O23:30–35 — předpověděla, co pak ukázaly pokusy P23/P24 (třetí runa = samostatná
   reakce). → `vyklady.md` (dnes chybí).
9. **Lidský význam napřed, obraz potom** + mapovací klíč jen pro nás [SO] LV:20–37, MV:9–16 — už v `docs/postup-obraz.md` 5.7.
10. **Pět domén hmoty** (Land, Craft, Hearth, Wayfaring, Body) [SO] PD:6–41 — přijato (`sfery-a-obrazy.md:28`).
11. **Stejné prostředí, jiný děj — runu odliší sloveso a stav materiálu** [SO] AT:136–176 — nástroj proti záměně run i proti „každá runa svůj oheň“.
12. **Nedávat modelu popis runy z Kolekce** [SO] HA:9–45 — vysvětlil 17 z 19 selhání Hagalazu; dnes H116.
13. **Tichý deník a runa před a po** u životní runy [ZR] ZR:56–79.
14. **Kritika stavby věty** (kolébka A + B, šev, poslední věta má stát sama; „120 kontrol nic neříká o textu“) [ZR] ZR:1040–1089 — sedí na H177.
15. **Systém kostry:** stavy karet, blok z kódu v kartě, „On the table“ [RK] KS:22–67 — vše převzato.
16. **Známka u zdroje** [ZR] O9:23–38 — převzato (`sfery-a-obrazy.md:35`).

## 3. Slabá místa Gemini (vzorce, které se opakují)

1. **Porušuje pravidla, která sám vyhlásil — ve vlastních ukázkách.** Vytkne minulost jako fakt a o pár řádků níž napíše *„Everything here
   began with room to grow“* a předpověď *„Ahead stands…“* [VM] KA:23 × KA:120–124; chce zakázat tik „X does not Y; it simply Z“ [ZR] O1:18
   a sám ho píše [RK] KR:360, [ZR] E:72, [SO] AT:438–452; ✦ bez obrazu, a ✦ s trhlinou z obrazu [ZL] Z:190 × Z:250.
2. **Útěcha u těžkých run.** *„Stillness on the surface is not failure…“*, *„not mourning the trail“*, *„before the thaw“*, *„What is frozen
   is not dead“*, *„Friction is never wasted energy“* [RK] KR:286, KR:284, [SO] VO:117, [VM] S:1012; „těžké runy“ počítá 4, kánon 6 [RK] KR:322.
3. **Tvrzení o čtenáři a skrytá rada** — *„Únava z dávání málokdy vzniká z cizích nároků, častěji z vlastní neochoty…“* [ZL] R:34; *„kolik už
   bereš z vlastního dna?“* [ZL] R:58; *„Kde dnes stačí o kousek povolit tlak…“* [VM] S:841; „baseline filter“ životní runy [RK] AR:737;
   podmínkové rady „only as long as“ (sám je správně kritizoval [VM] Z1:16).
4. **Fyzikální nesmysly a nepřesnosti** — „hvízdání v rukou“ [VM] S:1415, dvě lodě na laně [RK] OC:175, ruka drží plachtu [RK] OC:219,
   zamrzlý fjord [SO] GS:75, *„Led nic neničí“* [ZR] ZR:977.
5. **Výmysl faktu** — „nouzový oheň“ Nauthiz, ostřice u Algiz, chléb a sůl [SO] GS:71–140; „smlouva a držení slova“ u Tiwazu (pramen říká
   opak) [ZR] ZR:344; ceny a parametry modelu [ZL] Z:808–826. (§23)
6. **Tlačí už rozhodnuté jinak** — emoce do vět 1–3 a do ✦ [RK] AR:902–971, KK:17; technologie a režim Current [RK] AR:327–475;
   pevné 4 sféry a 60slovné obrazy [RK] AR:59–169; runa dne jako obraz [SO] KO:52; L1 jen Premium [ZL] P:675.
7. **Délky mimo kartu** — runa dne 10–20 slov / 1 věta, Zrcadlo 18–25 slov, obraz ~40–60 slov [VM] S:462, [ZL] Z:1011, [ZR] O1:134.
8. **Sebejistota bez měření** — „neprůstřelný recept“, „100% kontrola“, „nulové halucinace“, interpretace dat silnější, než data dovolí
   [SO] VO:252, [ZL] Z:379, [ZR] O12:44–47. Chválí, co owner pak zamítne (oddíl 21 výkladů, sestry, „Led, který unese“) [VM] VR:31, [ZR] ZR:767.

---

## 4. Sbírka textů — zachováno, bez duplicit (SUROVINA, neověřeno: pisatel odsud nebere bez schválení)

Doslova, v původním jazyce. **Síla** = proč stojí za zachování; **oprava** = co by potřeboval, než by šel kamkoli dál. Stav: ✅ owner
pochválil · — bez verdiktu. Odmítnuté ownerem jsou v oddílu 5, ne tady. Stejné nebo skoro stejné znění = jedna položka se všemi zdroji.
**Úplné znění všech položek včetně variant** zůstává v `podklad/` (oddíly E); sem jsem vybral každý text jednou.

### 4.1 Runa dne (distilát, bez obrazu)
| # | text | zdroj | síla · oprava | stav |
|---|---|---|---|---|
| R1 | *Generosity stops being a gift the moment it starts costing the ground you stand on.* | [VM] S:1133 | krátké, úderné, člověk se pozná · pozor na šablonu „X přestává být Y, když…“ | ✅ H125 |
| R2 | *Clarity helps only while things are still moving; once a shape is locked in, certainty can easily turn into blindness.* | [VM] S:1164 | obrat jistota → slepota · — | — |
| R3 | *A pause protects strength when the ground is unclear, until staying still becomes a way of avoiding the step.* | [VM] S:1166 | Isa: opora, pak tření, bez útěchy · — | — |
| R4 | *A boundary keeps what matters safe, right up to the point where the wall leaves no door to walk through.* | [VM] S:1168 | Algiz obě strany · „wall/door“ je skoro obraz | — |
| R5 | *What feels like a lack of space is often just too much carried at once.* | [VM] S:1003 | nejlepší paradox Nauthizu; „often“ chrání · — | — |
| R6 | *Hranice se málokdy pozná ve chvíli, kdy se překročí – obvykle až tehdy, když se nedá vrátit krok.* | [VM] S:1035 | signál bez rozkazu · EN napsat nově | — |
| R7 | *Dokud je všeho dost, všechno vypadá důležitě. Teprve úzké místo oddělí nezbytné od zbytečného.* | [VM] S:511, S:526 | čistý zákon Nauthizu · EN chybí | — |
| R8 | *A gift only stays a gift when neither side counts the weight.* | [RK] KR:330 | Gebo, místo zlomu, nic o čtenáři · — | — |
| R9 | *True generosity leaves no ledger behind.* | [RK] KR:282, KR:330, KD:32 | stopa hmoty (ledger) · „True…“ zní moralizačně | — |
| R10 | *What still stands after the storm did not need shelter to survive.* | [RK] KR:332 | Hagalaz bez útěchy · ověřit, že nezní jako pochvala | — |
| R11 | *The line of a journey only becomes clear when looking back at the tracks.* | [RK] KR:336 | Raidho bez rady · — | — |
| R12 | *Clear sight begins the moment guessing stops.* | [RK] KR:276, KR:328 | Kenaz úderně · kandidát na „větu o runě samé“ (`runa-dne.md:14`) | — |
| R13 | *Forcing frozen ground only dulls the blade before the thaw.* | [RK] KR:334 | cena tlačení u Isy · „before the thaw“ = slib | — |
| R14 | *Attention keeps a thing alive long before anyone notices the work.* · *What gets no care rarely breaks all at once; it simply cools.* · *What waits until later still takes up room in the day.* | [ZR] E:70; třetí i [VM] S:1804 (úprava věty appky) | Kenaz S3 bez obrazu · druhá má tik „; it simply“ | — |
| R15 | *An impact leaves a clear line between what held and what did not.* · *After a sudden break, the noise stops before the ground is clear.* | [ZR] E:80 | Hagalaz střízlivě · — | — |
| R16 | Isa: *Muddy water never clears while it is still being stirred.* · *Frost preserves the shape of a footprint long after the traveler has gone.* · *Thin ice carries the same smooth reflection as thick ice, right up until the first step.* | [SO] KO:57–61 | drsné, nezaměnitelné · mají obraz (runa dne ho dnes nemá) → zásoba pro obrazy/heslo | — |
| R17 | Ansuz: *A fear without a name fills the entire room; once given the right word, it shrinks to its true size.* · *Thought remains a mist until breath and language give it edges.* · *What is left unsaid in a room often shapes the air more than everything spoken aloud.* · *Silence holds all possibilities open; the first spoken word chooses which one becomes real.* | [SO] KO:68–72 | mechanika řeči bez „komunikuj“ · „true size“ se kryje s Kenazem | — |
| R18 | Raidho: *Two wheels pulling slightly apart can wear down an axle faster than a heavy load.* · *The rim of a wheel must constantly turn to move forward, yet it only holds together because the hub stays still.* · *Straight lines exist on maps, while real roads bend around mountains and follow the contour of the land.* · *The next bend in the road never reveals itself to someone still standing at the gate.* | [SO] KO:79–83 | owner „Tohle je vyborne“ (KO:89) · obraz → spíš zásoba hesla Raidho | ✅ |
| R19 | Kenaz: *In the dark, all shapes appear equal and harmless; it takes only a single spark to show what has actually been standing in the room all along.* · *A torch does not illuminate the entire path to the horizon, only the single step that lies directly ahead.* | [SO] KO:14 | Kenaz bez rady · obraz | — |
| R20 | fyzika (owner: spíš pro obraz): *Weight rarely announces itself at the start of a climb. Only when the air thins does the body know what was packed out of habit.* · *Heat buys time while material is still willing to move. Once it cools, every small adjustment demands twice the force.* · *Cold does not destroy what it touches; it simply holds everything in the exact position it was in when the movement stopped.* | [VM] S:962–972 | Isa věta je nejsilnější přesná fyzika bez útěchy → heslo Isy · tik „; it simply“ | owner: „výborné pro čtení obrazu“ |

### 4.2 Single — obrazy, věta 3, věta 4
**Semena obrazů** (jeden fyzikální zákon, jedno napětí; dnes jako obrazy pod sférou, ne jména sfér; zkrátit ≤ 16 slov):
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| O1 | *Stone Cairn — Mohyla postavená v horské mlze; nezkracuje cestu, ale brání bloudění v kruhu.* | [SO] GS:59 | owner „ikonické“ (GS:66) |
| O2 | *Bow Drill — Dvě suchá dřeva tlačená proti sobě pod velkým tlakem; teprve z tvrdého odporu a únavy rukou vyskočí první jiskra.* · Nauthiz EN: *Two dry sticks rubbed together in cold air produce no flame until the wood itself begins to scorch and blacken.* | [SO] GS:71 · [ZR] O1:134 | teplo z odporu, odlišné od Kenazu |
| O3 | *Black Ice — … nese váhu jen dokud člověk neudělá prudký pohyb, jinak praskne bez varování.* | [SO] GS:74 | — |
| O4 | *Charred Post — dřevo zuhelnatělé v ohni, které díky tomu nehnije v mokré půdě* · *Dice Cup — dokud kostky chrastí, existují všechny možnosti; jakmile dopadnou, padne jediný obraz* · *Sedge Blade — zdálky měkká tráva, ostré hrany pořežou* · *Crossed Beam — jeden bez druhého spadne, společně unesou tíhu sněhu* · *Winter Grain — na povrchu se nic neděje, uvnitř tichá příprava* · *Two Oars — když zabírá jen jedno, loď se točí v kruhu* · *Loose Rein — příliš utažená ruka bere koni rovnováhu, příliš volná ztrácí směr* (zkrácené; doslova v podkladu) | [SO] GS:79–140 (celý katalog GS:47–140 v podkladu) | ověřit fakta (ostřice, chléb a sůl, fjord) |
| O5 | Fehu: *Teplý kabát, který nasákl deštěm* · *Plné ruce věcí, přes které neotevřeš dveře* · *Zadržený dech v mrazu* · *První stopa v čerstvém sněhu* · *Horký pramen s ucpaným odtokem* · slepá skvrna kabátu: *Zvenku to pořád vypadá jako ten samý teplý kabát. To, že mokrá vlna už teplo neudrží, ale naopak ho z těla odvádí, je znát až ve chvíli, kdy se člověk zastaví.* | [VM] S:74–88, S:175 | vzor věty typu „odhalení“ |
| O6 | Gebo: *At the start of the crossing, passing a full canteen between two walkers makes the load lighter for both. Halfway up the ridge, one keeps pouring without checking how much remains inside. The gesture looks the same as at the trailhead. Only the hollow sound of the metal tells that the vessel is dry.* · *A woven wool blanket stretches easily to cover two shoulders beside a cold wall. Pulled an inch wider than its weave allows, the threads begin to part along the seam. Nothing tears all at once. The fabric simply loses its thickness until the wind passes straight through.* | [VM] S:1067, S:1070 | „stejné gesto, jiný výsledek“; nejhmatatelnější · póly Gebo nerovnocenné, „an inch“ → metricky |
| O7 | Wunjo: *Two strings tuned to the same pitch stop fighting the air and carry a single clear note.* · *Two timber beams cut to the exact same bevel lock tight without a single iron spike.* · *Forcing a joint with extra nails only splits the wood when the house settles.* · *Steady flames crackle inside a ring of stones while cold sea wind passes overhead.* | [RK] AR:782 · [SO] VO:123–127, AT:156 | soulad jako fyzika, bez klišé |
| O8 | Kenaz světlo: *A match is struck in the dark room, and the walls get their shape back.* · *A single flare dropped into a lava tube exposes the jagged basalt walls long hidden in pitch darkness. Light does not smooth the rock; it simply reveals where the ground drops away.* · *A fresh crack in the black lava crust reveals the bright orange glow that has been moving underneath all along.* | [ZR] O8:37 · [RK] AR:438, RDA:68 | světlo nic neopraví, jen ukáže · tik, láva není místo, které zná každý |
| O9 | Kenaz výheň: *Too little fire leaves the ore brittle, while too much turns the edge to slag. Between ash and flame lies the brief window where hard matter becomes willing to take a new form.* · *Iron softens only in the narrow spot where the coals glow red.* · *Inside the dark shed, only the tip of the iron bar glows red where the coals press tightest against it.* (celé VO:36) · *Hot iron changes shape only when it is caught between a heavy hammer and a solid anvil.* (celé VO:245) | [RK] AR:931 · [SO] VO:89, VO:36, VO:245 | moc × málo × okno · ověřit fyziku („ore brittle“) |
| O10 | Isa: *Clear ice locks the surface of a mountain river into complete stillness while dark water continues to move unseen beneath the crust.* · *Hard frost strips the mist from a basalt valley, leaving every jagged ridge exposed under pale winter light.* · *A seed stays locked inside frozen ground through the dark months, held back from sprouting by the hard crust of winter soil.* · *Fresh concrete poured into a wooden frame must stand completely untouched while chemical bonds lock the aggregate into stone.* · *Yet only inside an uncrowded space can a single clear note be heard at its true pitch.* · *Clear ice looks solid from the shore, yet its strength depends entirely on the unseen temperature beneath it.* · *Yet a winter that never breaks turns preservation into permanent dormancy.* | [SO] VO:341, VO:465, VO:477 · [RK] AR:351, AR:344, AR:229, AR:243 | tři různé sféry Isy, Isa i mimo led (stereotyp) · zkrátit, hlídat útěchu |
| O11 | Berkana: *Křehký výhonek zakrslé břízy se v těžké hlíně sotva zvedá nad zem.* · A *Kolem kořene se jen zlehka uvolní krusta a stonek se narovná.* · B *Snaha vytáhnout ho výš přetrhne tenký kořínek pod povrchem.* | [RK] OC:106 | ✅ owner „Berkana dobry“; moc × málo péče · EN/IS chybí |
| O12 | polena: *Half the split wood is stacked under the roof, the rest lies scattered on the ground beneath a darkening sky.* · A *The last armful is carried inside before the first drops hit the bare ground.* · B *Rain falls onto the unstacked logs, soaking wood that had already been split.* · varianta *Polovina polen je naštípaná, zbytek kulatiny leží na zemi vedle prasklého topůrka sekery.* | [RK] OC:525–539, OC:589 | ✅ owner „mnohem lepší“ · „half“ je počet, 21 slov, runa nejistá |
| O13 | uhlíky: *Pod vrstvou šedého popela v ohništi stále drží žhavé.* · *Tichý dech u dna ohniště probudí tenký plamen v suchém chrastí.* · *Prudký závan rozfouká popel po místnosti a uhlík zhasne.* | [RK] OC:146, OC:116 | nerozhodnutý stav, dvě cesty |
| O14 | Ehwaz plachta (mechanika): *Přetažená plachta = vítr ji jen nakloní a brzdí trup. Povolená (plápolající) plachta = vítr proteče bez tahu. Správný úhel (tak akorát) = plachta chytí tah a loď zrychlí.* | [RK] OC:293–297 | ownerova fyzika „tak akorát“ (N5) · samotné věty OC:219 mají chybnou fyziku |
| O15 | jezero: *Lodička položená na jezero bez větru a proudu zůstane stát přesně tam, kam jsi ji položil. Ne proto, že by byla rozbitá, ale proto, že chybí vnější impuls.* | [RK] OC:423 | ownerova fyzika |
| O16 | stav bez činnosti: *Těžký mokrý sníh leží na tenké větvi břízy a vítr teprve začíná foukat.* · *Dveře mezi dvěma místnostmi zůstaly pootevřené v průvanu.* · *Potok pod tenkým ledem stále teče, zatímco mráz od břehů dál svírá hladinu.* · *Proti proudu ledové vody stojí tělo v plné váze, zatímco dno pod nohama ujíždí.* | [RK] OC:160–174 | pozorovatel, ne děj (H92) · runa neurčena |
| O17 | živly: *Thick white mist pours slowly over the mountain ridge, swallowing the trail one stone at a time.* · *A heavy cold swell rises against the dark basalt rocks, breaks into white foam, and pulls back into the deep.* · *Morning sunlight hits the thin ice on a still pool, and hairline cracks spread quietly across the surface.* · *Za kruhem kamenů na noční pláži drží plamen teplo proti mořskému větru.* | [SO] EM:25, AT:46 | ownerova mlha bez přirovnání · bez runy |
| O18 | pět domén: *Dva lidé nesoucí jeden těžký stůl úzkými dveřmi – když jeden zabere moc rychle, druhý narazí do zárubní.* · *Veslo ponořené do silného proudu – když ho držíš kolmo proti vodě, zlomí se nebo tě strhne; když ho natočíš po proudu, vede loď.* · *Páry dechu ve studeném vzduchu – slovo je vidět až ve chvíli, kdy opustí ústa a potká se s vnějším chladem.* | [SO] PD:15, PD:22, PD:29 | stůl spíš Ehwaz; pára dechu (Ansuz) originální · „ty“ u vesla pryč |
| O19 | konvice (ownerův nápad): *The kettle whistles on the stove, yet the hand will not let go of the unfinished work on the table.* · A *The tool is set down on the table, the kettle comes off the heat, and the room goes quiet.* · B *The whistle fades as the water boils dry, while the work on the table still lies unfinished.* · Kenaz S3 celé čtení: *The kettle whistles, yet the page on the table is only half written. / Kenaz lights that page, while the kettle stays behind. / A: The pen moves faster, and the letters begin to lean. — How much of that hurry will still show on the page tomorrow? / B: The chair is pushed back, the whistle dies, and half a sentence stays on the page. — When the pen returns to the page, what is left of the line that stopped halfway?* | [RK] OC:545–559 · [ZR] E:71 | ✅ konvice „dobře“; celé čtení v obraze, dvě větve · „tomorrow“ proti 4J12; píšťala „never into the hands“ |
| O20 | Hagalaz S3 celé čtení: *Hail rattles on the tin roof, and a single pane in the shed window gives way. / Hagalaz strikes the glass, leaving the frame bare to the cold. / A: Glass crunches underfoot, and the wind blows straight across the bench. — What on that bench was too heavy for the wind to move? / B: The rattling slows, the hail turns to slush, and the broken pane stays open. — Once the noise stops, what is the first thing still standing inside?* | [ZR] E:81 | těžká runa bez útěchy v ději · obě otázky na hraně „co vydrželo“ |

**Věty 3 a 4 (otázka uvnitř obrazu)**:
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| V1 | zrnko: *A grain of sand inside the boot presses like a sharp stone with every step.* · *Left unexamined, a tiny irritation grows in weight until it dictates every move.* · úhly věty 4: A *What stays hidden only because the boot has not come off yet?* · B *How much of the weight comes from guessing in the dark instead of looking?* · C *Where is the stride already adjusting around a pressure that could simply be shaken out?* · D *What comes into view once the next step no longer has to guard against the pain?* · CZ *Co by se ukázalo, kdyby se krok zastavil dřív, než bolest přeroste samotnou příčinu?* · Gemini věta 3 *Telling oneself it can be borne is easier than stopping to look, until a tiny weight dictates every step.* | [RK] KR:116–148, KR:194; [SO] OZ:45–48 | první hotová sada napětí jedné sféry · C a D hlídat radu |
| V2 | *At what point does the pace stop serving the walk and start serving the stone?* · *When does the warmth itself become the reason no one steps into the cold for wood?* · *Where does the weight come from when the thing itself is small?* · *What changes the moment a hidden weight is finally seen for what it is?* · mimo obraz (spíš ✦): *What happens to a good thing when everyone only moves closer to enjoy it?* · *What fades the fastest once it is taken for granted?* | [SO] KL:124–182 | hrana mezi silami, ownerova pointa ohně (KL:140) |
| V3 | konvice: *Ruka se natáhne po konvici a nedopsaná věta se v tichu rozplyne.* / *Když konvice ztichne, co zůstane z toho, co bylo těsně před dokončením?* · *Když se práce dokončí za pískání konvice, co z toho spěchu v ní zůstane vidět?* · *Once the kettle goes quiet, what waits at the end of that half-written line?* | [VM] S:1514, S:1696, S:1929 | čistý zlom, nejde odbýt „ne“ |
| V4 | Isa: *Pushing heavy weight onto thin ice before the thaw does not force the river to open; it only cracks the cover holding the structure together.* · *Without mist to soften the ground, every weak spot and steep drop stands in plain view with nowhere left to hide.* · *Which sharp edge in plain sight is hardest to look at without softening it?* · *What happens when silence is treated as an ending instead of preparation?* · *What is being held still right now simply because its season has not arrived?* | [SO] VO:456, VO:469, VO:413, VO:403, VO:423 | drží vrstvu obrazu · „before the thaw“, „season“, „preparation“ hraničí s útěchou |
| V5 | Hagalaz CZ: *Co se stane s plánem cesty ve chvíli, kdy to, na čem stál, zmizí jedním rázem?* · *Co zůstává stát na očích ve chvíli, kdy bouře smete všechno, co to dosud zakrývalo?* · *Kolik síly se ještě vydává na cestu, která už pod sutí neexistuje?* | [SO] HA:24–30 | bez útěchy, cena · EN a IS napsat |
| V6 | hrnek: *Kolik horké vody ještě unese stěna, na které už je prasklina vidět?* · *Kde se dál nalévá plnou měrou do nádoby, která už prosakuje?* · *Kde se dál tlačí plnou silou na něco, u čeho už je vidět slabé místo?* | [ZL] Z:184–188, Z:120 | otázka v obraze; poslední owner měl rád · fyziku ověřit; poslední předpokládá tlak |
| V7 | věta 2 v ději: *V tomhle rozdělení je Kenaz: světlo míří jen tam, kam hledí oči, zatímco všechno kolem se hlásí o slovo.* · *Kenaz is the light that shows what is actually there once the pace slows enough to look.* | [VM] S:1426 · [SO] OZ:42 | runa uvnitř děje bez psychologie · EN nově; druhá se blíží definici |
| V8 | emoce mimo čtení: *Někdy to, co teď přikládáš, není suché poleno, ale mokré dřevo – potřebuje čas vyschnout, než začne hřát.* | [SO] EM:15 | ✅ owner „tohle zni dobre“ · „teď přikládáš“ míří na čtenáře |

### 4.3 Myšlenka ✦
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| M1 | *What waits until later still takes a place in the day.* | [VM] S:1804 | Gemini úprava věty appky („your“ → „the“); slepý čtenář ji má jako vzor PROJDE |
| M2 | *Vidět trhlinu neznamená ztratit věc, ale přestat zacházet naslepo.* | [ZL] Z:190 | „konec nevědomosti“ Kenazu · slovo z obrazu |
| M3 | *Leaving a thing unfinished does not pause it; it only moves it out of sight.* | [ZR] E:72 | krok dál než děj · tik, zkrátit pod 12 |
| M4 | *Nothing shared stays warm on its own.* · *The fire that warms everyone is easiest to leave to someone else.* · *Who keeps the fire going when everyone only moves closer?* | [SO] KL:184, KL:64 | ownerova pointa péče · „warm/fire“ z kulisy → spíš věta 3–4 |
| M5 | *What was never bolted down does not ask permission before it leaves.* · *When the storm strips the shore, only what carries its own weight remains.* | [SO] HA:37–38 | Hagalaz střízlivě · obraz uvnitř |
| M6 | *Only the part in the fire needs to bend.* · *What fits well needs no force to stay together.* · *Cold air hides nothing behind mist.* · *What flies off under the hammer is often what never belonged inside the metal.* | [SO] VO:103, VO:131, VO:357, VO:199 | krátké, pamatovatelné · obraz |
| M7 | *Warmth shared across a room does not drain the stove that gives it, yet it changes the air for everyone inside. Some things carry their highest value precisely because they cost nothing to offer.* | [SO] VO:318 | ownerovo „Laskavost nic nestojí, ale je k nezaplacení“ bez moralizování → spíš runa dne Gebo |
| M8 | *What comes into view when the stride stops guarding against a small weight?* | [RK] KR:240 | Kenaz o krok dál bez rozkazu · nese „stride“ ze scény |

### 4.4 Zrcadlo a lidské situace
| # | text | zdroj | síla · oprava | stav |
|---|---|---|---|---|
| Z1 | *Některé věci v životě potřebují zůstat otevřené, aby mohly růst, jiné potřebují uzavřít, aby začaly sloužit. Obtíž nastává, když se s otevřeným zachází jako s hotovým, nebo naopak.* | [VM] S:412 · [ZL] R:38 | obě cesty mají hodnotu — nejlepší vzor Zrcadla · „uzavřít“ → „se uzavřít“; EN zkusit | — |
| Z2 | *Dokud je věc v pohybu, dá se snadno upravit směr i tvar. Jakmile ale ztuhne do hotové podoby, každá další změna stojí mnohem víc síly.* | [ZL] P:571, P:610, P:629, P:740 | owner „skoro dokonalá“ · druhá strana je jen cena (viz otázka 3) | ✅ |
| Z3 | *Steady attention holds a thing together without making noise. Left unattended for too long, it either calls louder or goes quiet on its own.* | [ZR] E:73 | opora, pak tření, bez rady · „for too long“ | — |
| Z4 | *A sudden break strips away the version of the day that was planned. What is left is smaller, colder, and immediately real.* | [ZR] E:83 | těžká runa bez útěchy · chybí opora napřed | — |
| Z5 | *Ochota podělit se přináší lehkost, dokud člověk dává z toho, co skutečně má. Jakmile ale začne rozdávat i vlastní rezervu, z velkorysosti se potichu stane vyčerpání.* | [VM] S:1095 | silná pointa · póly Gebo nerovnocenné | — |
| Z6 | *Tlak v životě buď ukáže, co skutečně drží pohromadě, nebo jen pomalu vyčerpá sílu tam, kde se tlačí proti zdi.* | [VM] S:837, S:946 | Nauthiz dvě cesty · „zeď“ je obraz | — |
| Z7 | *Soustředit se na jednu věc dává práci hloubku. Když ale vedle čeká něco nedořešeného, bere si to část klidu, i když se na to člověk nedívá.* | [VM] S:1436 | vzor opora → tření · psáno na konvici, ne celou sféru | — |
| Z8 | prasklina v lidské situaci: *Vztah, ve kterém se objeví první tichá trhlina, kterou dřív nebylo vidět. / Dlouholetý návyk, práce nebo projekt, u kterého si pod lepším světlem všimneš, že už neunese plnou zátěž. / Představa o sobě nebo o druhém člověku, která najednou nesedí. / Samotná prasklina tedy nepředstavuje „špatnou zprávu“, ale konec nevědomosti — chvíli, kdy už víš, kde je slabé místo, a nemůžeš dělat, že tam není.* | [ZL] Z:24–27 | owner „přesně ono“ · do katalogu situací, ne výčet oblastí; „všimneš/víš“ neosobně | ✅ |
| Z9 | otevřený cyklus: *Nedokončená věc visí ve vzduchu — člověk nechá rozdělanou práci nebo rozhovor otevřený „na později“, místo aby udělal poslední krok a uzavřel cyklus.* · *Odložená drobnost na později — člověk vidí malý zádrhel, ale řekne si „vyřeším to příště“, až na něj zapomene a věc mu mezitím vezme tah.* · *Odložený pohled nic neulehčí — jen nechá malou věc řídit celé tempo chůze.* · *Čím déle se okamžik odkládá, tím víc z toho, co bylo připravené, potichu vystydne.* | [RK] OC:349–394 | katalog situací · „místo aby“ hodnotí | — |
| Z10 | lavička, čtyři možnosti jedné scény: *Oba čekají, až promluví ten druhý … Jeden chce něco říct, ale bojí se, jak to ten druhý vezme … Slovo už visí ve vzduchu … Nebo mezi nimi není vzdor, jen ticho před větou, která všechno změní.* | [SO] LA:25–28 | jedna scéna nese víc čtení (H75) → materiál Zrcadla | — |
| Z11 | reakční smyčky: *rozpracuje deset věcí najednou a žádnou nedotáhne do tvaru* (Kenaz) · *drží důležitou větu v kapse a čeká na ‚čistý stůl‘, až chvíle sama odejde* (Ansuz) · *postaví tak vysokou zeď, že dovnitř neprojde ani pomoc* (Algiz) · *nenechá druhou stranu udělat vlastní chybu* (Berkana) | [SO] KS6:23–48 | dnešní situace bez techniky → katalog | — |
| Z12 | tři póly (stíny): *Nutkání zaplnit ‚ještě nevím‘ unáhleným závěrem nebo domněnkou.* (Perth) · *Přehlížení tiché, postupné proměny při čekání na dramatický zlom.* / *Rozpoznání, že změna už tiše proběhla a den už začal.* (Dagaz) · *Podmiňování klidu a radosti až dosažením cíle* (Wunjo) · *Uhýbání pohledem před drobnou trhlinou, která potmě narůstá.* (Kenaz) | [SO] TP:17–35 | konkrétní stíny → surovina pro hesla run | — |
| Z13 | sedm podob zrcadlení — dvě bez potíže: *Chybně položenou otázku (korekce rámce) … skutečným tématem není výhra, ale otázka, proč v tom sporu vůbec zůstává.* · *Potvrzení už probíhajícího procesu (rezonance) … jen čistě pojmenuje a zviditelní to, co už je uvnitř rozhodnuté* | [ZL] P:26–27 | Zrcadla nemusí končit na problému · obecně, ne o tazateli | — |
| Z14 | kovadlina v lidských scénách: *Zažiješ něco silného (úspěch, ztrátu, zlom), co tě na chvíli otevře a změkčí staré obrany.* | [ZL] Z:347–350 | Kenaz jako chvíle tvárnosti i pro dobré věci · 2. osoba | — |

### 4.5 Lucerna 1 (rozlišovací bod v oboru)
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| L1 | *Rozdíl mezi užitečným třením a marným odporem se málokdy pozná podle únavy. Častěji se ukáže podle toho, jestli se pod tlakem něco mění, nebo se jen opakuje totéž s větším vypětím.* | [VM] S:839 | nejsilnější L1; těžká runa bez útěchy |
| L2 | *Nový nápad snese škrty bez odporu. Hotový plán ale budí dojem, že už je pozdě ptát se, jestli míří správně.* | [ZL] P:630, P:742 · [VM] S:388 | dvě poznávací znamení · končí na stínu; EN chybí |
| L3 | *Rozdíl mezi přípravou a odkládáním bývá v tom, jestli se v tichu skutečně něco skládá, nebo se jen čeká na jistotu, která nepřijde.* | [VM] S:809 | „která nepřijde“ zní jako verdikt |
| L4 | *Zvenku může přicházet tlak na rychlé uzavření, ale uvnitř zůstává prostor nechat věc ještě otevřenou. Hotová podoba často vzniká dřív v hlavě než ve skutečnosti.* | [VM] S:950 | druhá věta silná |
| L5 | *Okolnosti dokážou zúžit prostor, ale vnitřní spěch z toho teprve dělá sevření.* | [VM] S:947 | owner „styl je dokonalý“ · jen první věta (druhá slibuje) |
| L6 | *Tempo okolních událostí se nedá zastavit, ale vnitřní odpor vůči němu se dá pustit. Většina únavy nevzniká ze samotného pohybu, ale ze snahy držet se břehu.* | [VM] S:953 | „držet se břehu“ silné · „dá se pustit“ = rada, „většina“ tvrdí |
| L7 | *V rozjeté práci už málokdo zpochybní zadání, i když cítí, že nesedí.* · *V rozjeté práci už jednotlivé kroky běží setrvačností a další tlak na výkon jen zvyšuje odpor celku.* | [ZL] P:625, Z:1061 | přesné pozorování · jen stinná strana; druhá z dávky, kterou owner celou odmítl |
| L8 | *In relationships, what stays warm rarely announces itself; it shows in small, repeated turns toward the other person.* · *When several things ask for attention at once, the loudest one is not always the one that matters most.* · *Attention is finite, and everything outside its circle keeps changing on its own.* | [ZR] E:74 | každé jeviště ukáže stranu bez tvrzení o čtenáři (první L1 Kenazu „In work…“ je lab) |
| L9 | *Bracing against a hit takes force; staying braced after the hit has passed takes even more.* · *Disruption arrives without asking, and it leaves without explaining why.* · *Losing a planned route removes the illusion of one straight line, leaving only the ground directly ahead.* | [ZR] E:84 | Hagalaz bez útěchy · „illusion“ hlídat |
| L10 | Kenaz rozlišení (materiál, ne text): *Rozdíl mezi tmou a malým světlem: Kenaz je pochodeň, ne polední slunce — učí rozhodovat se podle nejbližšího osvětleného kroku, ne podle dokonalého výhledu na celý rok dopředu.* · *Hranice tvarování: Učí poznat okamžik, kdy je tvar hotový a každý další úder už materiál jen ztenčuje nebo kazí.* · *Setrvačnost vs. skutečná síla: Rozlišuje mezi zdravým tahem (kdy oheň hoří z paliva) a setrvačností (kdy už se jen pálí samotná nádoba).* · *Místo vůle teplota: Ukazuje, že měnit ztuhlý návyk „na studeno“ vede ke zlomení, zatímco změna prostředí nebo načasování změkčí odpor.* | [ZL] Z:683–715 | „jiný pohled“ (owner Z:654) · psáno jako výuka a obrazem |
| L11 | *Jak v práci poznám chvíli, kdy je věc ještě tvárná?* (tvar dnešní L1) · *Téma mezi dvěma lidmi je tvárné, dokud je rozhovor otevřený; když se odloží a vychladne v tichu, pozdější tlak už jen zraňuje, místo aby věc srovnal.* · *V práci, ve financích nebo na projektu se ukáže první drobná odchylka — ještě nemá pevnou strukturu a stačí jeden přesný zásah.* | [ZL] Z:454, Z:332, Z:344 | sedí na jeviště vztahy/práce · „vychladne“ zbytek obrazu |
| L12 | otázky („dveře“): *How is the right heat recognized before the metal turns to slag?* · *What happens when the hammer strikes cold iron without fire?* · *How does stillness differ from stagnation beneath a frozen surface?* · *What happens when force is used to break ice before the thaw arrives?* · *Where is the line between clear sight and cold detachment?* · *What signs reveal whether frozen ground can carry real weight?* · *When does protection inside the ice turn into being trapped?* · *What happens to a structure when one part carries all the tension alone?* · *When does keeping the peace turn into hiding what is real?* · *What breaks when a bow stays strung long after the shot?* · *Why does trying to hold onto a peaceful moment break its stillness?* | [RK] AR:117–832 | každá má dvě skutečné možnosti · obraz; dnes L1 nemá otázku → zásoba pro heslo / 1:1 |
| L13 | odraz pro malíře: *Pigment stays inert on the palette until friction and heat force a first mark onto raw canvas. Inspiration rarely arrives before the brush meets the surface; it gathers around the movement already started.* · *Jiskra nevzniká v prázdné hlavě před plátnem, ale až ve chvíli, kdy surový nástroj narazí na odpor povrchu a začne ho měnit.* · *Nový tvar se neobjeví uprostřed hluku a neustálého přidávání dalších podnětů; vynoří se až tehdy, když se hladina úplně zastaví a kal klesne ke dnu.* | [RK] AR:35, AR:518–526 | ownerovo N2 (specifikace oboru), ven × dovnitř · fyzika palety nepřesná |
| L14 | most Zrcadlo → Lucerna: *Zrcadlo ukázalo obrys. Kam v něm chceš posvítit lucernou?* (EN *The mirror showed the outline. Where do you want to hold the lantern?*) · *Too many reflections scatter the eye. Choose the one surface you want to look into.* | [ZL] Z:624, Z:408 | UI přechod bez rozporu ve fyzice · „v něm“ míří do zrcadla; „Choose“ rozkaz |

### 4.6 Lucerna 2 (pozornost teď)
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| P1 | *I pod velkým tlakem nebo v plném tempu může krátké zastavení ukázat detail, který v běhu mizí.* | [ZL] P:744, P:631 | přesně ownerův tvar (P:692) · bez druhé věty (radí); EN chybí |
| P2 | *Krátké zastavení uprostřed rozjeté věci nebrzdí nadšení ani neprohlubuje pochybnost — jen dá prostor všimnout si detailu, který v tempu mizí.* | [ZL] P:680 | oba směry splynou · skoro totéž co P1 — vybrat jedno |
| P3 | *Všimnout si rozdělené pozornosti neznamená hned všechno odložit, ale na chvíli ji přiznat. Která jedna odložená věc dnes potichu bere nejvíc ticha?* | [VM] S:1442 | owner „To je presny“ (otázka) · první věta skoro pokyn; předpokládá odloženou věc |
| P4 | *Mezi jednou věcí a druhou bývá krátká mezera, kdy se nic nemusí. Co se v tom tichu ozve jako první?* | [VM] S:1740 | předloha dnešní platné L2 (lab) · „nic se nemusí“ neplatí pro každého |
| P5 | *Focus narrows a room to one bright point. What is sitting just outside the edge of that light right now?* · *When something breaks, the eye goes straight to the damage. What is sitting right next to it, untouched?* | [ZR] E:75, E:85 | odstup v jedné větě · obraz; Hagalaz hrana útěchy |
| P6 | typy otázek: *Podle čeho dnes poznáš chvíli, kdy…?* · *Kolik síly tahle věc skutečně vyžaduje oproti tomu, kolik jí dostává?* · *Kam by se ten pohyb stočil, kdyby na něj nikdo netlačil?* · *Co se uvolní, když jedna věc zůstane dnes nedokončená?* | [VM] S:917–920 | nástroj rozmanitosti |
| P7 | *Déšť není nepřítel, je to jen stav krajiny.* | [VM] S:208 | obraz odstupu · druhá věta byla pokyn |
| P8 | jádro L2 jen pro autora: *Zastavit pohyb dřív, než vznikne čin nebo slovo. Vložit mezi podnět a reakci fyzickou pauzu (nádech, odstup)…* · *Vzít vyskočenou reakci jako objekt k pozorování. Neodsuzovat ji, jen si ji v klidu prohlédnout.* | [ZL] P:159, P:161 | ownerova metoda (P:141) · imperativy a fyziologie, ne text pro uživatele |
| P9 | placeholdery: *Ask where the heat is needed (e.g., "Where to look for inspiration in my painting?")* · *Ask what needs to be paused (e.g., "Why does my current project feel frozen?")* | [RK] AR:545 | učí ptát se na směr, ne budoucnost (UI) |

### 4.7 Výklady
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| X1 | *Ehwaz is not speed; it is the quiet trust of two moving in step, where neither pulls and the pace still holds.* · *Trust between two does not remove the unknown; it is simply the willingness to keep pace without seeing the whole road.* | [VM] KA:118–126 | klid a pointa — jen tón; Kompas jako celek owner zamítl |
| X2 | *What keeps that rhythm intact is a clear boundary: open enough to move, firm enough not to scatter in every direction.* | [VM] KP:58–66 | přesná dvojice sil, jeden podmět · každá věta pořád definice → doklad směru H160, ne vzor |
| X3 | *A sudden squall hits the pace without warning …* (Ehwaz + Hagalaz, zásah → následek) | [VM] VR:39 | jen začátek — celé znění v repu není (oddíl 7) |

### 4.8 Životní runa
| # | text | zdroj | síla · oprava |
|---|---|---|---|
| Ž1 | *Light always has an edge where darkness begins.* | [ZR] E:76 | nadčasový aforismus o runě, ne o člověku → dveře portrétu Kenazu |
| Ž2 | *Otisk Kenazu nebere svět z nadhledu, ale zblízka — přes detail, řemeslo a přesnost. Kde jiní vidí hotovou věc, tahle stopa vidí spáru, která ještě nesedí. Její síla je v tom, že dokáže věci dotáhnout do tvaru. Její daň je v tom, že když světlo míří jen na jeden bod, všechno okolo chladne.* | [ZR] ZR:129 | síla a daň v jedné myšlence · „otisk / kde jiní“ dělá typ člověka → runa jako postava |
| Ž3 | *Staring only at the wreckage vs. seeing what actually held.* | [ZR] E:86 | pointa Hagalazu po úderu · osnova; hrana útěchy |
| Ž4 | *Tiwaz is not only a hand and a price. It is also a fixed sign above the mists of night…* | [ZR] ZR:556 | vzor navazující věty mezi stránkami — obsah owner odmítl; „fixed“ v prameni není |

### 4.9 Měřítka (ne texty pro Rúnara)
- **Kalibrace slepého čtenáře:** PROJDE *„What waits until later still takes a place in the day.“* · PROJDE *„Generosity stops being a gift…“* ·
  NEPROJDE *„Exhaustion rarely comes from others—mostly from your own unwillingness to look.“* (výčitka) · NEPROJDE *„Some things are caught in
  time, others still wait.“* (vata) [VM] S:1850–1853. Test výčitky: *„Zněla by tahle věta jako výčitka, obvinění nebo výsměch někomu, kdo je
  v těžké životní situaci?“* [VM] S:1846.
- **Protipříklady ✦:** *„A small grain inside the boot can make every step painful.“* (shrnutí) · *„Take off your boot and check what is slowing
  you down.“* (rada) · *„Truth always reveals itself in the end.“* (klišé) · *„Stop ignoring small problems and fix them today.“* (koučování) [RK] KD:26–28, KR:238, KR:276.
- **Polohy jako volby** (hlas člověka, ne Rúnara): *„Co když už to tlačilo tak dlouho, že z toho vyrostla velká věc?“* · *„Má smysl zastavit hned
  u prvního malého tlaku?“* · *„Proč to bolelo tolik, když to nakonec byla drobnost?“* [RK] KR:204–208.
- **Mapovací klíč kovárny** (jen pro nás): surové železo = zatuhlý návyk · žár = soustředěná pozornost · kladivo = rozhodnutí · kovadlina =
  pevná realita, limity · okuje/jiskry = balast · vychladnutí = ztráta tempa [SO] VO:232–238.
- **Sféra jednou větou bez věcí z obrazu** (vzor `single.md:15`): Hagalaz *„When the impact passes, the line between what held and what broke is plain.“* [ZR] E:79;
  Nauthiz *What You Actually Carry* — *„When space runs short, only what truly matters stays.“* · *Where It Rubs* — *„Pressure either wears you down or strikes the first heat.“* ·
  *The Narrow Edge* — *„A hard limit stops a drift and shows the only way through.“* [VM] S:584–586.

---

## 5. Co owner odmítl nebo rozhodl jinak (sloučeně)
- **Runa dne:** jako obraz/scéna, jedna věta 10–16 slov, Kenaz Fever & Exposure, „vlastní obraz jen pro runu dne“, „A vessel that never
  stops pouring…“ [VM] S:1113–1148, [RK] RDlab:56–63, [SO] KO:52.
- **Single:** jména sfér jako předměty (H120); věta 2 jako lidský princip (H127); věta 4 bez otázky (S:1363); „hvízdání v rukou“ (H132);
  zákaz termosky (H130); technologie; emoce ve větách 1–3 a v ✦ (H119); pevné 4 sféry; dvě lodě, sekera ve špalku („No a co?“), Fehu konvice,
  Isa závora, Uruz, Ehwaz kůň („slabé“) [RK] OC:127–473; Isa čtení v1 a v2 [SO] VO:383, VO:433; „5 závazných pravidel“ („je to smer“) [SO] GS:203.
- **Zrcadlo:** obrazem (H101), konkrétní „jako bys ho znal“, start „V práci a tvoření…“, Zrcadlo s pěti jevišti (H122), texty Z:1029–1068
  („Uz dalsi texty netvor“) [ZL] Z:863–1080; hlubinná terapie, kořen, dětství (H129).
- **Lucerna:** „kde ti to v práci drhne“; dva volené kroky s podskupinami (H123); 3–4 věty / 50–75 slov; vlastní otázka v první verzi;
  L1 jen Premium; ochutnávka L1 pro Rune Seekera [ZL] Z:437–776, [VM] LAB:606.
- **Výklady:** Kompas jako archetyp i „jeden princip“ (*„porad spatny … nechto uz byt“*); Gemini „Tohle je přesně ono“ k oddílu 21;
  Tiwaz jako obsah; statický popis run jako zdroj [VM] LAB:832–846.
- **Životní runa:** šest týdnů (pochvala patřila jinému textu); krajina („tahle definice vubec nesedi“); šířka z básní („jen wikipedia“);
  Gemini Isa „Anatomie“; Kenaz jako vřed; „tah bez ničeho“ [ZR] F1–F13.

---

## 6. Rozpory a díry — otázky pro ownera

**Díry, které Gemini nikde nezaplnil:** principy sfér, ze kterých se má psát ✦ (`myslenka.md:35`); jak napsat 3–5 variant runy dne tak, aby
nevznikla šablona (jeho šablona „X přestává být Y“ selhala sama, [VM] S:1221); Blank (jen náčrt [ZR] O1:74).

**Rozpory, kde se karta a Gemini (nebo owner sám) rozcházejí:**
1. Runa dne: karta chce 3–5 vět kolem 20 slov (`runa-dne.md:15`, H121), ale věta, kterou owner nazval „to je ono“ (R1), je **jedna věta,
   15 slov** — a Gemini drží 1–2 věty. Má karta znít „kolem 20 slov“ bez počtu vět?
2. ✦: owner 2026-12-11 napsal *„myslenka … je taky jen lehci verze zrcadla kterou dostanou az vyssi ucty“* ([VM] S:1371), karta podle H126
   říká ✦ = Rune Seeker, Zrcadlo od Standardu. Byl to přeřek a platí H126?
3. Zrcadlo: jako vzor owner pochválil Z2 *„Dokud je věc v pohybu…“* (druhá strana je jen cena), Gemini a lab pokládají za lepší Z1 *„Některé
   věci potřebují zůstat otevřené…“* (obě cesty mají hodnotu, sedí na H128). Který z nich má být vzor Zrcadla?
4. Výklady: zapsat do karty `vyklady.md` dvě pojistky od Gemini — **hierarchii vah** (jedna runa nese střet, ostatní rámují) a **otázka
   runy se v textu nezodpoví** — jako řádky ➜ směr?
5. Lucerna 2: zapsat do karty `lucerna.md` jako čekající nápad **rotaci čtyř typů otázky** (signál · míra · směr · prostor), aby 68 sfér
   nemělo jednu otázku?
6. Zrcadlo a Lucerna: přidat do `docs/slepy-ctenar.md` test **zpětného ohýbání** a **šest typů otázek** jako test pokrytí Zrcadla?

## 7. Co by šlo zpátky Gemini
Sám vyhodnotit umím všechno výš kromě textů, které v repu **nejsou doslova** — znám je jen z přepisu labu nebo začátku:
- plná ukázka Ehwaz + Hagalaz *„A sudden squall…“*, temperamenty a varianty středobodu A–D ([VM] VR je jen výtah, odkaz share.gemini.google/tFKl2uB5uV6a);
- Gemini Isa „Anatomie životní runy“, šest týdnů, F2 Archetyp a 15 šuplíků hesla ([ZR] jen přepis labu);
- celé znění rozhovoru o emocích mimo čtení ([SO] EM je výtah).
Pokud je chceš mít zachované doslova, stačí je sem vložit (nebo dát odkaz, který jde otevřít); předávat mu kvůli tomu celý souhrn není potřeba.
Kdybys chtěl jeho vlastní syntézu, smysl by měla jen otázka: *„Tady je souhrn (oddíly 1–3). Co z tvých návrhů v něm chybí nebo je
převyprávěné špatně?“* — jako kontrola, ne jako nový systém.

---

## 8. Owner k otázkám 12–17 a posudek Gemini na tento souhrn (2026-12-17) — H183
**Owner:** 12 runa dne zní moc dlouze, má být něco k zamyšlení pro tento den · 13 *„myslenka je pro kazdeho!! vzdy byla“* · 14 netestované nikdo
neví, radši víc variant, testovat a vyřadit (platí pro všechny části) · 15 ano, je-li to dobrý směr · 16 ano · 17 ano, je-li to dobrý nápad.

**Co jsem dohledal a opravil:**
1. **✦:** tvoje slova byla náčrt (*„Tohle je jen rychly nacrt v tuhle chvily“*, zdroj-gemini-psychologie-zrcadleni ř. 641–643) a věta
   *„…lehci verze zrcadla kterou dostanou az vyssi ucty standard a premium“* (zdroj-gemini-sfery-vykladu ř. 1371) říká, že vyšší účty dostanou
   **Zrcadlo**. H126 z toho udělalo „✦ jen Rune Seeker“ a já to v otázce 13 citoval jako tvé slovo. Opraveno: ✦ pro každého, Zrcadlo od Standardu
   po ní (karty myslenka, zrcadlo, lucerna, single, vyklady, rozcestník; H126 přebito v tom jediném bodě). Kód to tak dělá už dnes.
2. **Runa dne:** *„3-5 muze byt ten pocet“* (2026-12-09) byl počet návrhů, ne počet vět; karta z toho udělala „3–5 vět“ a „smí být delší“.
   Tvoje slova k délce jsou v rozhovoru s Gemini: *„Kratke uderne a spousta lidi se v tom pozna“* (H125) a *„ma spis na prvni pohled zaujmout“*.
   Karta teď: krátká a úderná, k zamyšlení na den, jedna věta, nejvýš kolem 20 slov; 3–5 = počet různých vět v knihovně.
3. **15:** dobrý směr — pokusy P23/P24 ukázaly přesně to, před čím pojistka chrání (třetí runa jako samostatná reakce). Zapsáno do `vyklady.md` jako ➜.
4. **16:** zapsáno do `lucerna.md` jako čekající nápad N8.
5. **17:** jako nová chyba slepého čtenáře **ne** — zpětné ohýbání se děje v odpovědi na člověka, kterému text nesedí; V4 takovou odpověď zatím
   nemá, čtenář by neměl co chytit, a výčitku už chytá E6. Šest typů otázek jako **kontrola pokrytí sady Zrcadel jedné runy** ano: `zrcadlo.md` N9.
6. **14:** vzor Zrcadla neurčuju; Z1 i Z2 zůstávají jako varianty k testu.

**Posudek Gemini na souhrn (vložený text) — co beru a co ne:**
- ✅ **Přeregulování:** sečteno je to přes deset sad a matic na pár vět; souhlasí s H177 a „120 kontrol nic neříká o textu“. Proto jsem z bodů 15–17
  do karet dal jen dvě pojistky výkladu a dva čekající nápady; zbytek zůstává surovina.
- ✅ **Oddíl 4 je surovina, ne zdroj** — pisatel ho nedostane (balíček `zdroje.js` laby nenese); doplněno do nadpisu oddílu 4.
- ✅ UX věci (Explored, Save with a note) nejsou pravidla textu — v kartě nejsou, zůstávají jen v souhrnu.
- ✖ **„4 světy“** z novějších debat o encyklopedii — v repu ani v našich rozhovorech nic takového není (`uz_vime.js "4 světy"`: jen jeho text).
- ✖ Jeho odpovědi na otázky 2 a 3 (potvrdit H126; kombinovat Z1 a Z2) — owner rozhodl jinak (13, 14).
- ➜ Jeho poznámka k těžkým runám v Zrcadle (opora napřed nesmí být útěcha) je správná a už ji říká karta (`zrcadlo.md` ř. 11: „It is neither comfort nor praise“).
