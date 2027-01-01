# Runa dne ve V4 — pracovní záznam (od 2026-11-26)

**Platná pravidla runy dne jsou v [kostra-v4.md](../kostra-v4.md) oddíl 2.** Kruh runa dne → čtení → ✦ (owner + Gemini 2026-12-05):
[kruh-rozbor.md](kruh-rozbor.md). Tenhle soubor je pracovní záznam: rozhodnutí v pořadí, jak přišla,
návrhy vět od Gemini a jejich kontrola.

**Vlastní jen:** obsah runy dne podle V4 (sféry, režimy obrazu, návrhy od Gemini a jejich kontrolu). Knihovnu v produkci vlastní CODE-tune
(`supabase/functions/_shared/runa_dne_knihovna.mjs`, DECISIONS 2026-11-17 (1)); dřívější lab runy dne `docs/eval/2026-11-14-runa-dne/`.
Rozhovor ownera s Gemini o runě dne přeposílá CODE-tune (owner 2026-11-26: *„zatím ti sem budu vkládat, co řešíme kolem denní runy s Gemini.
Budeš to předávat Code V4“*).

## 0. Pravidla runy dne se zdrojem a stavem (podklad — co platí, je v kartě [runa dne](../kostra-v4/runa-dne.md); owner 2026-12-09, H121)
1. **Statický text bez obrazu.** Popisuje, co vyjadřuje runa nebo její sféra, a dotýká se **tématu sféry, ne obrazu ve sféře**.
2. **Jako nadpis kapitoly**, který sedí přesně na to, nad čím člověk zrovna přemýšlí.
3. **Úkol:** zaujmout, nepustit a ideálně přivést ke čtení téže runy.
4. **Proti myšlence ✦:** stejná síla, opačná strana. Runa dne táhne do čtení; ✦ je výtažek toho, co čtení řeklo, krátká úderná věta k zapamatování.
5. **Styl:** neosobní aforismus ve třetí osobě, „jako vytesaný nápis na kameni“ (Gemini). Vzor: *„A torch does not illuminate the entire path to the horizon, only the single step
   that lies directly ahead.“* a tři pochválené věty Kenazu (oddíl 11). Kde se pochválená věta hodí víc pro ✦, smí jít tam.
6. **Dva druhy denní věty** (owner 2026-12-09 večer): jedna popisuje **význam runy samé** (jako pochodeň), jiná denní runa **míří na sféru**. Každý den jedna věta, druhy se
   střídají. Věta o runě vede do čtení, kde si sféru vybere člověk sám; věta o sféře vede rovnou do čtení té sféry (owner potvrdil 2026-12-09, „1. ano“).
7. **Délka:** smí být delší, kolem 20 slov jako vzor s pochodní (owner *„ano, takhle je delší“*). **Počet:** 3–5 vět (owner *„3–5 může být ten počet“*).
8. **Znak runy** (pochodeň, oheň, světlo u Kenazu) ve větě smí: je to význam runy, ne scéna z obrazu sféry. Návrh labu ho zakázat byl bez důvodu, stažen. **Smí neznamená všude**
   (owner 2026-12-09 *„to, že všechno bude světlo, nic neřeší“*): nanejvýš jedna věta ze skupiny, ostatní říkají, co symbol znamená v životě (klec slovníku, kostra H89).
9. **Člověk se v ní musí poznat** (owner 2026-12-10, [Sféry runového výkladu](../konzultace/zdroj-gemini-sfery-vykladu-2026-12-10.md) výměna 23, kostra H125). Vzor: *„Generosity stops being a gift the moment it starts costing the ground
   you stand on.“* — owner *„to je ono. Krátké, úderné a spousta lidí se v tom pozná a hned si řeknou, to jsem já. Co mám dělat?“*. Věta řekne pravdu o světě a místo, kde se zlomí; o čtenáři nic
   netvrdí a odpověď nedá. **Žádná slova ze jména sféry**, aby se vrstvy neopakovaly (výměna 22).
10. **Denní runa je pozvánka do čtení, ne jeho náhrada** (výměna 11). Co si člověk odnese na zbytek dne, dává až ✦ a Zrcadlo. Variant je potřeba víc, runa může padnout i třikrát za týden.
11. **Nedořešené:** Gemini z vzoru udělal šablonu *[hodnota] přestává být [přínosem] ve chvíli, kdy …* a owner ji pochválil (výměna 24); stejná stavba pořád dokola se ale omrzí (H74). Návrh labu V4: tři věty
   na sféru, každá jiným tvarem, aspoň jedna končí na silné straně ([retezec-gemini.md](retezec-gemini.md) oddíl 3 bod 4). Ukázky jsou všechny ze sféry; jestli dál platí i věta o runě samé (bod 6), tam
   owner nezrušil, ve výměně 11 naopak chtěl víc variant *„podle mechaniky runy samotné“*.

### Pravidla od Gemini a GPT — z čeho owner vybírá
Stav: **sedí** = shodné s bodem 1–6 nebo kostrou · **konflikt** = rozhodne owner · **přebité** = novější ownerovo slovo platí jinak.
| pravidlo | odkud | stav |
|---|---|---|
| jedna věta, karta = jméno, znak runy a věta, žádné vysvětlení | Gemini [architektura](../konzultace/zdroj-gemini-runa-dne-architektura.md) 1, 3.1; GPT [návrh](../konzultace/zdroj-gpt-navrh-denni-runy-2026-11-25.md) 4, 6 | sedí: jedna věta denně, dva druhy vět (bod 6) |
| obstojí sama, i pro člověka, který runy nezná; ne hádanka, ne definice | Gemini architektura 1; GPT 2.3 | sedí |
| třetí osoba, bez „you“ | Gemini architektura 3.2; owner 2026-11-26 „začneme 3. osobou“ | sedí |
| žádná rada, pokyn ani předpověď; žádné „Today, notice…“ | Gemini architektura 3.3; GPT 2.1, 4 | sedí (jádro 4J1, 4J3) |
| žádné „because“, druhá půlka nesmí vysvětlovat první; kontrast místo vysvětlení | Gemini architektura 3.5, hodnocení 25 vět; GPT 5 | sedí |
| pestrá stavba vět, ne pořád „X does not Y; it only Z“ | Gemini architektura 3.6 | sedí s výhradou: figura smí, nejvýš jednou na runu (H74). Vzor s pochodní je právě tahle figura |
| nezaměnitelný otisk runy, nesmí jít splést s jinou | Gemini architektura 3.4; GPT 6 | **nepožaduje se**: runa je člověku ukázaná i s významem, nikdo ji z věty nehádá (owner 2026-12-09; D 2026-11-28 (1)). Otisk přijde sám z toho, že věta stojí na významu runy |
| hmotný obraz runy ve větě, sféra × Land/Craft | Gemini architektura 2, 4 | scéna ze sféry **přebitá** bodem 1; znak runy samé smí (bod 8) |
| víc vět na runu, aby se neomrzela; při opakování jiný úhel | Gemini (kenaz-oblasti); GPT 6, 7 | sedí; počet 3–5 (bod 7) |
| vnitřní napětí jako dva póly téže síly, ne dobro a zlo | Gemini (kenaz-oblasti); GPT 3 | sedí (napětí sféry) |
| konkrétní lidská zkušenost, něco i trochu nepohodlného | GPT 2.2, 2.4 | **zčásti sedí**: člověk se ve větě musí poznat (bod 9), situaci ale věta nepopisuje, ta patří Zrcadlu ([retezec-gemini.md](retezec-gemini.md)) |
| čtyři vrstvy (kotva, jádro, napětí, bod pozornosti) jsou nástroje autora, ne části textu | Gemini (kenaz-oblasti); GPT 3 | sedí |
| délka 10–16 slov | kostra H67 (owner 2026-12-05) | **přebité**: smí být delší, kolem 20 (bod 7) |
| věta se čte za pět vteřin, konkrétní, ale otevřená pro vlastní projekci | Gemini velký rozhovor výměna 22 | sedí |
| islandsky psát islandsky, ne překládat | Gemini architektura 5.4 | sedí (§2, 4J7) |

## 1. Rozhodnutí ownera
- **2026-11-26:** *„vidím to tak, že Land a Craft by pro nás měly být směry, kudy se vydat“* (⚠️ přebito 2026-12-02: domén je **pět** — Land, Craft, Hearth, Wayfaring, Body; D 2026-12-02 (5)) → režimy obrazu **Land** (islandská příroda) a
  **Craft** (práce rukou); **Current** (město, technologie) zatím ne. Varianty runy dne = sféra × režim (otázka CODE-tune 16, owner potvrdil
  vlastním slovem Land + Craft).
- ⚠️ **2026-12-06 přebilo řádek níž: runa dne není obraz** — je to věta jako myšlenka ✦, z napětí sféry (kostra H77, D 2026-12-06 (8)). Oddíl 10 vznikl před tím.
- **2026-11-26 (přes CODE-tune, otázka 13):** *„obraz i význam v jedné větě“* → věta runy dne není čistý obraz; nese obraz i význam a je kratší.
  Důvod otázky: věta stojí sama a nic pod ní význam nevysvětlí (hlášení af3970a4, Sowilo: *„obraz je v pohodě, ale … hůř chápe, co má
  znázorňovat“*); vzor d1dce7ef. Věty Gemini v oddílu 3 a 4b (čistý obraz, 19–20 slov) proto v té podobě neprojdou.
- **2026-11-26 (9):** *„sorry. změna. bude to řešit V4. všechno.“* → věty runy dne (návrhy, překryv s jinými runami, IS od základu, fakta)
  navrhuje a kontroluje lab V4; CODE-tune přeposílá rozhovor s Gemini a hotové věty nasadí do knihovny. (8) neplatí.
- **2026-11-26 (10):** *„začneme 3. osobou“* → věty runy dne ve třetí osobě (varianty s „you/today“ zatím ne). Kenaz **bez** sféry
  vředu / horečky (*„obojí mi zní divně“*).
- ~~Otevřené — sféry jako jediný zdroj významů runy dne~~ (otázka CODE-tune 15). **Rozhodnuto 2026-12-05** vlastním slovem ownera: věta runy
  dne je destilát jedné sféry, 10–16 slov, proklik otevře hned čtení té sféry (kostra H67, H68; [kruh-rozbor.md](kruh-rozbor.md)).
- **Dřívější, platí dál:** knihovna bez API, varianty se člověku neopakují (DECISIONS 2026-11-17 (1)); jedna kratší věta (BACKLOG 18,
  owner 2026-11-21). Další body, jak je předal CODE-tune (neověřeno v DECISIONS): „you/today“ není nutné, zkusí se s ním i bez něj; víc
  moderních významů, u některé runy víc, u jiné míň; variant víc, než se použije, ale musí sedět.

*Oddíly 2–9 (návrhy Gemini, 25 vět a jejich kontrola) stály na pravidle „obraz i význam“ a na doménách jen Land a Craft. Přesunuto 2026-12-06 do
`docs/archive/v4/runa-dne-oddily-2-9.md`; nebrat odsud věty ani pravidla.*

## 10. Proč Wunjo funguje — rozbor labu (2026-12-06), aby se to neztratilo
Věta: *„Halfway up, they share the coffee and laugh; joy does not wait for the summit.“* Owner: *„vyvolá to v něm otázku, na kterou si může
krásně sám najít odpověď, jelikož si ji bude hledat v sobě na základě vlastních zkušeností … má tahle věta ve skutečnosti více variant, jak
ji chápat“*; owner o tom: *„je to core našeho Rúnara. jeho sdělení“*.
**Co v ní je (lab):**
1. **Obraz, který zná skoro každý** — přestávka na výšlapu, káva, smích (vzor prostředí výšlap + malá sdílená chvíle). Nese čtyři kusy
   ownerova popisu Wunja naráz: *„radost, která se může sdílet“* (share), *„smích u stolu“* (laugh), *„uprostřed cesty“* (halfway up),
   *„nemusí být odměnou za to, že je všechno hotové“* (does not wait for the summit).
2. **Pravda o světě, ne o čtenáři.** Druhá půlka říká něco o radosti, ne o člověku (4J2), a nic mu neradí (4J3). Přesto se ho dotkne,
   protože **popírá přesvědčení, které možná nosí** — že radost přijde až po cíli. Ten střet si člověk musí vyřešit v sobě: *„a já?“*.
   Tím se čtení děje v něm, ne na obrazovce — zrcadlo, ne orákulum.
3. **Víc pravdivých čtení najednou:** radost je k mání už teď · radost není odměna za výkon · radost nepočká — kdo ji odkládá na vrchol,
   mine ji. Každé sedí na Wunjo a každý člověk si vezme to, které se ho týká.
4. **Abstraktní půlka stojí na slově z obrazu** (*summit* ← *halfway up*), takže myšlenka nevisí ve vzduchu (stopa hmoty).
5. **Figura popření tu pracuje správně** (H74): „does not wait“ nepopírá obraz, popírá běžný předpoklad čtenáře.
6. **„Does not wait“ dává radosti vlastní vůli** — ona nečeká na nás; to je to svěží místo věty.
**Zkouška, kterou z toho lab čte (návrh, owner nepotvrdil):** (a) dá se věta vztáhnout na sebe, aniž by o čtenáři něco tvrdila? · (b) posune
nebo popře přesvědčení, které člověk běžně má? · (c) jde číst aspoň dvěma způsoby, které oba sedí na runu? · (d) myšlenka stojí na slově
z obrazu?
**Kritický pohled labu:**
- **Blízko klišé „cesta je cíl“** — sdělení je stejné; větu zachraňuje konkrétní káva se smíchem a „joy does not wait“. Bez obrazu by to byl
  plakát.
- **Chybí napětí před radostí.** Ownerův Wunjo: *„okamžik, který si všimneš právě proto, že přijde po napětí“*. „Halfway up“ námahu jen
  naznačí. Varianta (16 slov): *„Breathless halfway up, they share the coffee and laugh; joy does not wait for the summit.“* — „breathless“
  dá tělesnou námahu, po které smích přijde. Neověřeno, IS zatím ne.
- **„Summer“ místo „summit“:** owner četl „léto“ a našel v tom čekání na lepší časy — na Islandu silné. Roční období jsou ale teď stranou
  (kostra H38) a obraz je výšlap, proto „summit“; „summer“ jako možná další věta Wunja, až se období vrátí.
**Owner 2026-12-06:** *„moje chyba, já to špatně přečetl. na summit to taky sedí. a co si tedy myslíš o té verzi se summer?“* — lab:
„summer“ do obrazu výšlapu nesedí (myšlenka by nestála na slově z obrazu, zkouška d). Sedí do **zimního** obrazu jako druhá věta Wunja
(kruh počítá se 2–3 destiláty na sféru): *„In the long dark they share the coffee and laugh; joy does not wait for summer.“* (16 slov) ·
IS *„Í skammdeginu drekka þau kaffi og hlæja; gleðin bíður ekki eftir sumrinu.“* — Greynir OK, korpus «í skammdeginu» 2542, «eftir sumrinu»
467, «bíður ekki eftir» 189. Silnější než summit v tom, že čekání na lepší časy zná každý (ne každý má „vrchol“), a islandská tma je
přesně ta chvíle. Riziko: věta patří do zimy — zobrazit ji v červenci by drhlo; roční období jsou teď stranou (H38), rozhodne owner.
**Owner 2026-12-06 k zimní větě (směr):** *„klidně. zní to jako dobrý směr“* — „summit“ celý rok, „summer“ jako zimní věta téže sféry. Nasadit
ji půjde, až se rozhodne, jak appka pozná období (H38). Víc než ta věta ownera zajímá její princip pro další runy →
[tichy-predpoklad.md](../../../archive/v4/tichy-predpoklad.md).

## 11. Runa dne z napětí sféry — Kenaz (lab, 2026-12-06; EN, návrh)
**Owner k větám (2026-12-06):** B *„zní dobře“* · H *„výborné“* · G napřed *„nevím, možná“*, s podmínkou *„pokud to bude tak, jak jsi to opravil, tak dobrý“* (kenaz-vety-navrh oddíl 5). Celý kruh
na zrnku: *„zatím asi to nejlepší, co jsi dnes ukázal. myslím, že to vystihuje podstatu. ale je to jen jedna runa“*.

Owner: runa dne je *„podobná jako myšlenka, ale navázaná na sféry, třeba jejich napětí“* (H77). Napětí sfér Kenazu jsou zapsaná a běží v testu
([../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md](../../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) oddíl 3), takže se nic nevymýšlí:
| sféra | napětí (zapsané) | runa dne | co v ní jde najít |
|---|---|---|---|
| B pravá velikost věcí | velikost věci × velikost, kterou jí dá to, že se nikdo nepodívá | *In the dark, a thing is free to be any size.* (11) | strach, který roste · nápad, kterému nikdo nestanovil meze · věc, která je ve skutečnosti malá |
| G oheň svolá lidi | sejít se u tepla × udržet ho | *The fire everyone gathers at is the easiest one to leave unfed.* (12) | společné teplo · každý spoléhá na druhé · kdo vlastně přikládá |
| H světlo předané dál | dát světlo × bát se, že ubude | *What does a light lose when another is lit from it?* (11) | štědrost beze ztráty · strach, že se člověk rozdá |
U H je to ownerem pochválená otázka (*„je to hluboká otázka … tohle je potřeba v člověku vyvolat“*, kenaz-skladacka.md 3b).

**Kruh na sféře B** (obraz věty 1 má novější návrh s otevřeným začátkem, kenaz-vety-navrh oddíl 5)**:** runa dne *In the dark, a thing is free to be any size.* → proklik → věta 1 je obraz z banky *At the top you shake out a grain of sand that
felt like a stone.* → věta 3 dostane lidskou situaci jako zdroj: *Telling oneself it can be borne is easier than stopping to look.* → ✦ *Looking is lighter than
carrying.* Ráno tedy postřeh o tmě, ve čtení situace, za kterou se skrýval, na konci jeho hlubší verze. Žádná z vět neopakuje jinou.
- **Věta 3:** dnešní zdroj B nese úlevu místo stínu (kruh-rozbor oddíl 9 bod 4, známá vada). „To ještě vydržím“ je ownerovo (O5). Produkce se nemění, dokud
  to owner neschválí.
- **Řádek Kenazu v tabulce Gemini** (uhýbání před trhlinou · nasvícení · přímý pohled) popisuje to, co už nesou sféry S4, S5 a S1, a na konci S2. Nové v něm není
  nic; sféry S2, S6 a S7 v něm chybí. Jeden řádek na celou runu je málo — napětí patří sféře.
- **Hranice:** bez islandštiny, bez korpusu, soudce neběžel; posoudí owner.

## 12. Z čeho je dnešní text složený a otázka místo něj (lab, 2027-01-01, H354–H356)
**Složení** (`buildDayRunePrompt`, knihovna 75 EN textů): popis runy (od H351 schovaný) · „You may…“ podle losu *chybí / nevidíš / je toho moc* · dnešek s losovaným začátkem. Změřeno:
první část začíná možností 75/75, druhá dneškem 75/75. Jméno runy je v první části u 14 textů a ve 13 z nich jen nahlas opakuje pravidlo ze zadání („nic netvrď jako fakt“): *Kenaz brings that possibility into view
without telling you what it means*. Odtud „zase něco přináší Kenaz“. Druhá část stojí u 48 ze 75 na rozlišení dvou věcí (39× doslova *difference* nebo *distinction*), a to je síla, která se ownerovi líbí.
**Přebývá:** začátek dne, pokyn *notice / consider*, věta se jménem. **Chybí:** otázka. **Cesta:** z druhé části vzít rozlišení a položit ho jako jednu otázku.

| odkud může otázka vycházet | otevírá | zavírá |
|---|---|---|
| ze sféry | nejplynulejší cesta do čtení | schválené sféry má jen Kenaz, 1 z 25 run; kdo se ve sféře nenajde, nemá kam |
| z jádra runy | jde u každé runy hned; sféru si člověk vybere | bez ostrosti sklouzne k obecnému |
| ze ✦ nebo Zrcadla | silné věty už existují | řekne předem, s čím má člověk ze čtení odejít (H121: opačná strana) |
| ze životní situace | člověk se pozná hned | to je místo Lucerny 1; mimo jeho situaci se otázka mine |

**Závěr:** zdroj je jádro runy, sféra jen značka, když se jí otázka dotkne. ✦ a Zrcadlo smí být zásobárna nápadů, ne zdroj.
**Pohledy:** osm otázek k významu runy (`docs/postup-zivotni-runa.md` oddíl 3). U Kenazu už mají odpověď: moc a chybí (heslo §5), čím není (§5.1), otázka runy (M7).

**Porovnání s Gemini** (0NSxuQPjJDfY, čteno až po vlastní odpovědi). *Shoda:* „Kenaz brings“ a „For today, notice“ pryč, z textů brát jen napětí, nezamykat do sféry, popisy do Kolekce až po očištění od dvojího obsahu.
*Jeho přínos:* #235 napřed přečíst naslepo (potvrdilo se, prozrazuje třetí větu). *Kde se liší:* obecné „you“ jako jediné povolené nesedí s H351 („you“ v runě dne je v pořádku) ·
nové menu pěti pohledů by bylo třetí seznam vedle osmi otázek a §6.1 · hybrid se dvěma druhy vět a odkazem „jiná sféra“ je zbytečný, když se sféry ukážou vždy všechny.
**Slepé čtení** (pokyn `docs/slepy-ctenar.md`, tři čtenáři, každý text jeden): věty a výsledky jsou v záznamech pokusů run. Hranice: n = 1, čtenáři viděli celý text naráz, EN, IS zatím není; šablona „When does X become Y“ se při 75 otázkách omrzí, tvary se musí střídat.

## 13. Pohledy na význam: co v osmi otázkách chybělo (lab, 2027-01-01, H358–H362)
V oddílu 12 jsem napsal, že pohledy už máme jako osm otázek k významu runy. **Nebyla to pravda.** Otázky samy jsou 🔶 (✅ je jen směr), jsou psané pro životní runu a z toho, co se probíralo, v nich chybí čtyři věci:
kdy význam slouží · co zůstává mimo pohled · mezi lidmi · kdy se to láme. Zjistil jsem to porovnáním po řádcích, Gemini došel nezávisle k témuž.

| co se probíralo | v osmi otázkách | v návrhu teď |
|---|---|---|
| od významu dolů, ne od slova (H356) | ano | ano |
| runy jsou různé | jen „co nemá odpověď, vynech“ | ano: 2–3 pohledy, které runa opravdu má |
| cena, moc, chybí | ano (4, 5, 6) | ano, jeden pohled |
| kdy to slouží | ne | ano; u těžkých run ne jako útěcha (T05) |
| mezi lidmi · mimo pohled · kdy se to láme | ne | ano, tři pohledy |
| kde se to v životě děje | ne, jen Kenaz §6.1 (návrh) | ano, druhý krok |
| s názvem významu i bez něj (H359) | ne | ano, v kartě runy dne |
| věta má v člověku vyvolat otázku (H358) | ne | ano, v definici runy dne |

**Zkouška na třech runách z různých skupin:** Kenaz M1 (volba), Isa M1 a M3 (síla zvenku), Gebo (dvě strany; heslo nemá, zdroj je text Kolekce). U Isy pohled „kdy to slouží“ vynechán. Otázky jsou ty z oddílu 12, nic nového se nepsalo:
balíček `zdroje.js` (otisk 02a4810dd3) psaní runy dne zatím zastavuje, protože karta nemá řádek „Needed to write“ a Gebo a Jera nemají sféry. Po schválení V-186 řádek doplnit a sféru z podmínky vyndat (H361).

**Čistý test druhé věty u boty** (čtenář dostal jen začátek, n = 1 na variantu): že v botě bude něco menšího, čekal na 58 % po samotné první větě, na 55 % s #284 a na 77 % s #235. Napovídá tedy hlavně *like a stone* v první větě;
#235 velikost neřekne, ale říct „keeps the size it feels“ napoví, že se změní. Všichni tři čtenáři jmenovali tytéž dvě situace: neotevřený dopis a nevyslovenou věc mezi dvěma lidmi.

## 14. Kde všude se Rúnar ptá (lab, 2027-01-01, H363)
Počty ověřené v kódu: Kolekce končí otázkou u 25 z 25 run (EN i IS) · věta 4 pevných čtení Kenazu 10 z 10 · jejich ✦ 0 z 10.

⚠️ *Tabulka, která tu stála, byla chybná (owner a Gemini 2027-01-01, H364, H365): u Lucerny 2 „další krok“ místo toho, co je tady teď, a Lucerna 1, životní runa a výklady chyběly. Kdo se ptá a kdo říká, je jen na stránce [všechny vrstvy V4](../../../../kostra/vrstvy-v4.md). Lucerna 2 zůstává otevřená, po ní už Rúnar nic neříká.*

**Proč:** runa dne a Kolekce čerpají z téhož jádra a z jedné vede okno na druhou, takže by se člověk ptal dvakrát na totéž. ✦ stojí hned za otázkou věty 4 a dvě otázky po sobě se ruší. Nejdelší cesta má tři otázky, cesta Rune Seekera dvě.
**Pozor:** dnešní čtení v2 bere otázku z Kolekce jako zdroj konce (`_runeQuestion`), takže mizí z obrazovky, ne z dat; její obsah je zároveň zásoba pro runu dne. Nezměřeno, jak to působí na člověka.

## 15. Co z definice opravdu vyjde (zkouška, 2027-01-01, H369)
Owner: *„pokud mi das zneni definice mas vedet jaky zni bude vystup.“* Pisatel bez znalosti projektu dostal jen znění pravidel a význam tří run (Kenaz a Isa z hesel, Gebo z textu Kolekce) a napsal dvanáct vět.
Napřed podle definice, která dnes dostala „platí“ (H367), pak podle zpřesněné. Čtenář, který nevěděl, co je odkud, přečetl všech 24 vět a k nim tři, které owner chválil.

**Podle definice z H367:**

| runa | se slovem významu | bez něj | zůstane v hlavě (1–5) |
|---|---|---|---|
| Kenaz | *Light falls on one thing. What is standing just outside it?* / *How long can a thing be in plain view before it is seen?* | *The noise in the cellar: how big is it before anyone goes down to look?* / *Once the stain on the ceiling has been noticed, the rest of the ceiling is gone.* | 3 · 3 · 4 · 5 |
| Isa | *Everything around has stopped. What can be heard now that the movement was covering?* / *How much of what gets done while waiting is done only because waiting is harder?* | *A sentence broken off halfway: is it still being said?* / *A key stuck in a lock, and a hand already turning harder. Which of them gives first?* | 4 · 3 · 2 · 3 |
| Gebo | *A gift has left one hand and not yet reached the other. Whose is it?* / *Can something be given if it cannot be refused?* | *Two people carry a wardrobe up the stairs. Which of them is carrying it?* / *What does the wood bring to the table that the carpenter did not put there?* | 2 · 1 · 2 · 3 |

**Podle zpřesněné (V-194, ještě bez dvou posledních zákazů):**

| runa | se slovem významu | bez něj | zůstane v hlavě (1–5) |
|---|---|---|---|
| Kenaz | *How much of what people call not knowing is having seen and looked away?* / *Why does a thing seem to begin on the day someone sees it?* | *Does a fear shrink once it has a name, or does it only stop growing?* / *Who goes without attention because they never seem to need it?* | 3 · 2 · 2 · 5 |
| Isa | *Of the things that stand still between two people, which are finished and which only look it?* / *Whom does it help when someone does something only because standing still is unbearable?* | *How many apologies does it take before the apology is the problem?* / *From the inside, how does patience differ from being afraid to decide?* | 2 · 2 · 4 · 4 |
| Gebo | *If a gift cannot be refused, what is it?* / *After a gift, whose is whatever has started between the two?* | *Between people who are close, who first notices that someone has started counting?* / *Can work give something back, or does it only feel that way to the one who loves it?* | 2 · 2 · 5 · 3 |

| | H367 | zpřesněná |
|---|---|---|
| připomene vlastní život | 2 z 12 | 7 z 12 |
| scéna, u které se zůstane stát | 6 z 12 | 0 z 12 |
| hádanka | 4 z 12 | 5 z 12 |
| zůstane v hlavě, průměr | 2,9 | 3,0 |

**Co z toho plyne.** (1) Zpřesnění otočí otázku k životu, samo ale nedělá věty silnější. (2) Nejslabší jsou věty se slovem významu (průměr 2,4, bez něj 3,5): vznikají tak, že se k větě významu přidá otazník.
Jde to i dobře, *When does a gift start to feel like a debt?* si čtenář dřív pamatoval do poledne. Proto zákaz „věta významu s otazníkem“. (3) Dvě věty nabídly odpovědi na výběr a čtenář to slyšel jako vadu; proto druhý zákaz.
(4) Čtenáři se nejvíc líbila scéna (skvrna na stropě). Scénu ale runa dne mít nemá (4J4, platí), je to místo první věty čtení; věta se hodí tam, ne sem.
**Hranice:** jeden pisatel, jeden čtenář, táž rodina modelů, jen EN. V první zkoušce jsem pisateli nedal zákaz obrazu (4J4), který v balíčku bude; definice sama ho neříkala. Čtenář dal ownerově vzorové větě (*Generosity stops…*) jen 2
a slyšel v ní radu, takže jeho vkus není ownerův. 

**Třetí zkouška: konečné znění V-194 i s oběma zákazy.** Nový pisatel, nový čtenář; mezi dvanáct vět jsem mu přidal čtyři známé pro srovnání.

| runa | se slovem významu | bez něj | zůstane v hlavě (1–5) |
|---|---|---|---|
| Kenaz | *When does seeing one fault in someone turn into seeing nothing else?* / *How long can a person see something before admitting that they have seen it?* | *How big is a worry that nobody has put into words yet?* / *At what point does coping well become the reason nobody asks how you are?* | 4 · 4 · 3 · 4 |
| Isa | *Why does standing still need an explanation when pointless activity does not?* / *How do you tell standing still from having given up, when both look the same from outside?* | *After how many times does asking again make an answer less likely?* / *What do two people notice about each other once there is nothing left to arrange?* | 3 · 3 · 3 · 5 |
| Gebo | *How does a gift come to feel like a debt when nobody asked for anything back?* / *Is it still a gift if saying no to it was never possible?* | *Why does being helped sometimes ask more of a person than helping does?* / *Nobody can name the moment when two people stopped being strangers.* | 3 · 2 · 4 · 5 |

Vlastní život připomnělo **9 z 12** (předtím 7 a 2), scéna 1, hádanka 2; průměr 3,6 (předtím 3,0 a 2,9). Čtenář nebyl mírnější: tři věty z minulých zkoušek dostaly 5, 1 a 1, minule 5, 2 a 1.
**Co definice nezastavila:** *Is it still a gift if saying no to it was never possible?* je věta významu s otazníkem, pisatel ji přesto napsal (čtenář: hádanka, vyřadit); *How do you tell standing still from having given up…* čtenář slyšel jako nabídku odpovědí.
Definice tedy vede pisatele správně, hotové věty ale musí dál číst slepý čtenář a vybírá se z víc pokusů. Isa se slovem „standing still“ je zatím jen průměrná (3 a 3).
**Hranice:** jeden pisatel a jeden čtenář na zkoušku, čtenáři se mezi zkouškami lišili, táž rodina modelů, jen EN.
