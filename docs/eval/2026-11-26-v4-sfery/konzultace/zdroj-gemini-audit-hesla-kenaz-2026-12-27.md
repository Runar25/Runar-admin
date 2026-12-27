# Gemini: oprava vět 65–68 a audit hesla Kenaz (2026-12-27)

Vložil owner. Zdroj, ne kánon; co z toho platí po ověření, je v `docs/eval/2026-12-19-jadro-cteni/README.md` §46.

## 1. K větám 65–68

Návrh je čistý a dobře drží pravidlo nepojmenovávat jiné runy. Dva řádky (65 a 67) můžou jít dál, dva (66 a 68) mají drobné háčky proti `kenaz.md`, a celek 65–68 mírně ujíždí jen k první sféře (samé vidění, nic z tvarování a držení).

Rozbor po číslech

* 65 — platí (`One thing comes clear; everything else is looked at as before.`): Dobře odlišuje od Dagazu a přitom opravuje problematickou větu z oddílu 4 („In Kenaz the thing has [changed]“), která neseděla na `M2` ani na písek v botě.
* 66 — uprav (`It has to be seen; being told is not enough.`): Naráží na dvě věci v `kenaz.md`:
   * Tře se s `3.1b` a schválenými Zrcadly `#206` a `#220`: V `#206` doslova stojí „Once it is said, two people know it, and neither can hand it back“ — věta being told is not enough by mohla model mást, že sdělení ke Kenazu nikdy nepatří.
   * Vynechává `S2` (práci s věcí): Vychází jen z dívání. Čistší je: `It comes from looking at or working with the thing itself, not only from hearing about it.`
* 67 — platí (`What it shows is ready to be looked at, not still ripening out of sight.`): Přesně sedí na `M2` i na hranici s Ingwazem z oddílu 4. (Drobnost: kdybys chtěl odstranit i lehkou metaforu ripening, šlo by napsat `already there to be looked at`, ale ani takhle to nevadí.)
* 68 — uprav (`Seeing a thing is the start; it does not yet mend it.`): Slovo `mend` tiše předpokládá, že to, co se ukázalo, je rozbité — přitom `M5` zná make, mend or change a pravidla nemají předpokládat potíž. Neutrálnější a použitelné i na dobrý den je: `Seeing a thing is the start; it does not yet change it.` (případně `…settle it`).
* Poznámka k Sowilu a Berkaně: Sedí — `M1` + `M6` pokrývají rozdíl oproti Sowilu a `M2` (nothing new arrives) oproti Berkaně. U Sowila jen zůstává v oddílu 4 zapsaný `⚠` překryv v nepříjemné jasnosti, který bude potřeba vyřešit až v hesle Sowila.

(Když se pak budeš vracet k oddílu 4, ať se při přechodu na sféry sladí starší věty pro Dagaz a Ansuz s 65 a 66, aby v souboru nezůstaly dvě rozdílné verze.)

Co rovnou poslat Claudeovi
65 a 67 platí.
66 uprav: being told is not enough se trochu tře se schváleným `3.1b` a Zrcadly `#206` / `#220` (Once it is said, two people know it) a mluví jen o vidění bez `S2` (práce). Lepší: It comes from looking at or working with the thing itself, not only from hearing about it.
68 uprav: mend předpokládá, že je něco rozbité (nejde dobře na dobrý den ani na make z `M5`). Neutrálnější: Seeing a thing is the start; it does not yet change it.

Sowilo a Berkana: souhlas, stačí `M1`, `M6` a `M2` (u Sowila si jen hlídat `⚠` překryv z oddílu 4, až přijde na řadu jeho heslo).

Při zápisu prosím srovnej i starší řádky pro Dagaz a Ansuz v oddílu 4 s 65 a 66, ať se v hesle nehádají. (A připomínka do hygieny, než z toho uděláš vzor pro další runy: v oddílu 7 nesedí počty `K41/K42/K71/K72`, v `8.3` je pořád None yet. a v `8.4` leží duplicity.)

## 2. Audit hesla

Ano, v souboru `kenaz.md` je několik skutečných chyb v počtech, přímých rozporů mezi oddíly i nepokrytých míst. Seřazeno od nejzávažnějších po drobnosti:

projdi to napres sam a hledej chyby pak s tim co nasel gemini

1. Skutečné chyby a rozpory (stojí za opravu hned)

* Rozbité počty a seznamy v oddílu 7 (`Count`):
   * Řádek `Owner ❌` uvádí 17, ale vyjmenovává jen 16 ID (`K05, K08, K23, K38, K47, K48, K55, K61, K65, K66, K70, K73, K74–K77`). Přitom v tabulce přímo nad tím mají `❌` i `K41` a `K42` (`anvil out`), které v seznamu chybí — s nimi je to 18 (což přesně sedí s `18 rows` v úvodu oddílu 7).
   * `K41` a `K42` navíc porušují pravidlo v úvodu oddílu 7 i oddílu 13, že odmítnuté obrazy v hesle neleží.
   * Řádek `Owner ✅` vypisuje 20 ID včetně `K71` (který v tabulce nemá `✅`, jen `⇄ K72`), ale úplně vynechává `K72`, které v tabulce `✅ H206` má.
   * (Samotné součty řádků 51 a rozmístění 10 `on`, 1 `jol`, 16 `off`, 1 `V4 library only`, 23 `nowhere/replaced` sedí.)
* Živé obrazy (`v2: on`) napojené na neschválené položky:
   * `K61` (mokrý špalek) běží živě v `v2: on`, i když jeho napětí `3.3e` je pořád `🔶` a čeká mimo první vlnu.
   * `K51` běží v `v2: on`, i když má stav `🔶 not judged after rewrite (#68)` (přestože v 8.4 je jeho čtení schválené pod `#215`). Bez `✅` od vlastníka v tabulce jsou živé i `K21` (`v2: on`) a `K68` (`v2: jol`).
* Hranice v oddílu 4 (`🔶`) se bijí s `3.1b`, `M2` i schválenými Zrcadly:
   * Kenaz × Ansuz: tabulka tvrdí `Ansuz comes through a word, said or heard. Kenaz through looking and making.` — to se přímo tře se schváleným napětím `3.1b` (saying what was seen × keeping quiet) i se schválenými Zrcadly `#206` (Once it is said…) a `#220` (What is said and not heard is often said again, louder.). V jedné větě tam chybí rozlišení odkud pochází samotná jasnost vs. co se s ní pak řekne.
   * Kenaz × Dagaz: věta `In Dagaz the one who looks has changed. In Kenaz the thing has.` nesedí na `M2` (there all along) ani na čtení s pískem v botě (`#235`), kde se nezměnilo zrnko písku, ale pohled/vnímání toho, kdo se dívá.
   * Kenaz × Sowilo: zůstává explicitně označený `⚠` překryv v nepříjemné jasnosti.
* Rozházená struktura jádra a prázdný oddíl 8.3:
   * Oddíl 2 říká, že první část jádra je oddíl 2, druhá je oddíl 5 a třetí (`what it is not`) není schválená — přitom v souboru to skáče 2 → 5 → 4 (třetí část leží zpátky v oddílu 4).
   * Oddíl 8.3 (`Approved definitions`) pořád říká `None yet.`, i když oddíly 2 (`M1–M7`) a 5 (`too much, missing`) už schválené jsou (stálo by za to buď je tam vypsat, nebo upřesnit, co jiného do 8.3 patří).
* Duplicity, urvané fragmenty a konflikty v oddílu 8.4 (generovaný blok):
   * Urvaný dvouslovný fragment v `reading`: `*Kenaz shows*` (#195).
   * Doslovné duplicity v `reading`: It is often easier to keep going than to find out what hurts. (`#195`, `#196`), Much effort can go into simply working around something. (`#195`, `#199`, plus s `Kenaz shows how` v `#190`), Something can be there and still not come across. (`#199`, `#215`, plus v `#190`).
   * Skoro duplicitní `✦`: `#117` (takes a place in your day) vs. `#182` (takes up room in the day).
   * Neúplná věta s výpustkou a `you`: `#113` (Sometimes what you add now is not a dry log but wet wood…).
   * Vedle sebe leží starší a novější verze téhož motivu (např. `#190` lžíce v jedné větě, otázka u boty a svíčka v kostele jinými slovy než `K68` vs. `#215`, `#191`, `#235`).
* Nepřesné napojení `3.3e` v oddílu 6 (`Life situations`):
   * Položky #11–#13 (`3.3e`) jsou označené jako `M6` (It lasts only while it is fed), ale žádná z nich nepopisuje blednutí bez péče — všechny tři řeší počáteční cenu/odpor kroku. Položka #13 (step in the right direction, and the first answer is resistance) navíc zní tak obecně, že by mohla patřit ke spoustě jiných run.

2. Chybějící pokrytí (díry ve vzoru pro ostatní runy)

* Oddíl 6 (`Life situations`): chybí situace pro schválená napětí první vlny `3.1b` (říct × mlčet; #2 řeší jen všimnutí) a `3.2a` (další tah, který to zlepší × zkazí), a také pro stíny see nothing but the flaw (3.1) a guard one and see nothing else (3.3).
* Oddíl 8.4 — chybějící texty podle vrstev a napětí:
   * Mirror: u první vlny chybí schválené Zrcadlo pro `3.1a` (bota/písek) a `3.2b` (lžíce). Navíc u `Mirror` ani `✦` není uvedeno, ke kterému čtení/napětí patří.
   * rune of the day: nulové pokrytí pro S2 (`Taking Shape`) (`#126` je S1, `#127–#128` jsou S3).
   * Lantern: není rozlišeno, co je Lucerna 1 a co Lucerna 2.
* Oddíl 7 — vazba na napětí a pravidlo `one image per motif`:
   * Kromě `K61 → 3.3e` nemají obrázky vazbu na konkrétní napětí (u `K09` `vrchol`, `K21` prasklý hrnek a `K62` naplavené dřevo dokonce ani není zjevné, pod které schválené napětí první vlny spadají).
   * Dva motivy jsou v `v2: on` dvakrát: bota (`K27` + `K29`) a oheň na pláži (`K62` + `K64`), přestože u `K22`, `K58` a `K59` se jako důvod vypnutí uvádí `H215: one image per motif`.
* Oddíl 9 (`Beside other runes`): protože má být `kenaz.md` vzorem pro každou runu, chybí tu jedna krátká věta o tom, jakou operaci Kenaz obecně dělá druhé runě ve spreadu (zatím jsou tu jen 4 páry z 24 ostatních run). U páru `Kenaz + Jera` navíc fráze „wants to make at once … keeps the making from burning out“ zužuje Kenaz na S2 a sahá po ohraném burning out.
* Oddíl 8.2 (`Life rune texts`) je prázdný a v oddílu 12 (`Backstage`) jsou 3 ze 4 bodů (staroanglická báseň, norská báseň, etymologie) pořád to be verified a islandská sloka nemá kontrolu proti edici rukopisů.

3. Drobnosti a hygiena souboru

* Oddíl 5: štítek řádku `missing` vs. text `Too little:` (drobné rozjetí pojmu chybí × málo) a zbytečné opakování `Too much:` na začátku buňky.
* Oddíl 4 / 11 (`light, fire, torch in at most one sentence of a group`): není přesně definováno, co znamená „a group of texts“ (jedno čtení? jeden spread? jedna sada?); starý produkční text v 8.1 má `light` ve dvou větách/odstavcích a jeho závěrečná otázka se dotýká `T02` (what do you see more clearly than before). V oddílu 11 by se také vyplatil odkaz na externí pravidlo o UI názvech sfér (pokud je zapsané v `sfery-a-obrazy.md`), aby čtenář samostatného hesla nevycházel z toho, že chybí.
* Oddíl 11 (`No dates and no lengths of time`): zní tak široce, že formálně zasahuje i `until morning` (`K03`), `Christmas Eve` (`K68`), `out of today` (`#142`) nebo `Some evenings` (`#198`) — stačí upřesnit, že jde o předpovědi/údaje o čase čtenáře.
* Zastaralé křížové odkazy a nekonzistence v oddílu 7:
   * `K69` odkazuje na `meaning in K71`, ačkoli `K71` už nahradilo `K72`.
   * `K32` zmiňuje `old S8 bit by bit`, ale oddíl 3 mapuje jen `S1–S7`.
   * `K52` (`anvil`) leží v zásobníku jako `🔶`, i když `K41`/`K42` vypadly pro `anvil out`.
   * `K25` je prázdný český zástupný řádek; `K39` používá `"He"` (na rozdíl od vyčištěného oddílu 6); u `K26, K27, K49, K62, K67, K68, K71` a starších textů v `8.4` (`#113`, `#117`, `#190`) se míchá 2. osoba (`you/your`) s novějšími 3. osobou bez `you` (`#215`, `#235`).
* Oddíl 8.4 — interpunkce: Zrcadlo `#138` a Lucerna `#141` nemají na konci tečku.
* Changelog na začátku končí datem `2026-12-17` — chybí záznamy `H206`, `H215`, `H224`, kontrola kódu `2026-12-23` i `H266` (`2026-12-27`).
* Oddíl 8.1 má v produkci text, který jsi podle poznámky konkrétně pro Kenaz před nasazením nečetl (schvaloval jsi tón na třech jiných runách).

Největší praktickou páku mají opravy v oddílu 7 (počty `K41/K42/K71/K72` a živé `K61/K51`), vyčištění duplicit v 8.4 a upřesnění hranic Ansuz/Dagaz v oddílu 4 — ty samé chyby by se jinak při zakládání dalších 24 run podle tohoto vzoru rozmnožily.
