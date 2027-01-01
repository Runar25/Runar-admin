# Runa dne a nota: jeden efekt noty, zlatá věta, kdo co uvidí, otázka runy v Kolekci

Náhled: [`../2027-01-01-runa-dne-a-nota.html`](../2027-01-01-runa-dne-a-nota.html) · sestavení `python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka.py`

**Stav:** část 1 (nota) vybraná, viz níž; části 2 až 4 předané CODE-v4 (owner 2027-01-01: *„tady delame spis design, web, apka. navrhy nechame na code v4“*), nic z nich neschválil.

**Owner 2027-01-01 (W-52):** *„ano, nota ať všude dýchá a a jeste ji svetlo obtekav klidu stojí. to obkresleni se mi libi. asi ho muzeme pouzit nekde jkjinde kde se bude hodit. for today jsem myslel, ze by bylo soucasti te cary jako mame mesic v journal. chtel bych drzet stejny styl vsude.“*
Druhý náhled: [`../2027-01-01-nota-a-nadpis-v-care.html`](../2027-01-01-nota-a-nadpis-v-care.html), `stranka2.py`.

| co | jak | stav |
|---|---|---|
| nota, ťuknutí | stáhne se, zvětší (až 1,34×) a rozsvítí, 0,7 s; světlo ji jednou obteče, 0,8 s | ✅ dech a světlo · 🔶 čísla |
| nota, hlas hraje | dýchá 1 až 1,15×, 2,8 s; světlo jde kolem dokola stejně dlouho | ✅ · 🔶 čísla |
| nota, čeká se na hlas | totéž rychleji (1,5 s) a tlumeně; světlo za notou (`svpDech`) pryč. Když iPhone hlas nepustí, dvojí bliknutí „ťukni znovu“ ukáže nota sama | 🔶 |
| nota v klidu, při pauze, při omezeném pohybu | stojí | ✅ klid · 🔶 ostatní |
| světlo | jedna dráha přes celou notu (`.ob` ve `stranka2.py`), ne tři zvlášť, jinak to vypadá jako blikání | 🔶 |
| nadpis nad oddělenou částí textu | stojí v zlaté čáře jako měsíc v deníku (`.j-month`), všude stejně | ✅ styl · slova a texty vede CODE-v4 |
| světlo po obrysu jinde | vybraný kámen při tahu (jednou), tažený kámen při čekání na text (dokola) | ✅ W-57 |

## Čekání na text (✅ W-57, W-58, `stranka3.py` → [`../2027-01-01-cekani-na-text.html`](../2027-01-01-cekani-na-text.html))
Owner k W-57: *„ano. to je moc povedene. tim se nam meni nacitani runy ci spreadu? podivej se na to kdyz se objevi runarovo R pri nacitani nebo to je prave ten cekajici text? na kolika mistech to mame?“*
Dýchající ᚱ s textem je jedna komponenta (`_cekaniHtml`, ve čtení `#reading-loading`), v kódu v2 na šesti místech:

| místo | kámen při čekání dnes | nově | stav |
|---|---|---|---|
| čtení jedné runy | není (hlavička se kreslí až s textem) | kámen zůstane, světlo ho obíhá | ✅ W-57 |
| runa dne | je, ᚱ pod ním | ᚱ pryč, světlo na kameni | ✅ W-57 |
| životní runa | je, ᚱ pod ním | totéž | ✅ W-57 |
| výklady | nejsou | kameny ve tvaru výkladu (`.vt-*`), světlo od jednoho k druhému v pořadí tahu, 1,5 s na kámen | ✅ W-58 |
| Ask | není | ᚱ zůstane, světlo projde jeho tahem | ✅ W-58 |
| význam jména | není | jako Ask | ✅ W-58 |

Načítání profilu u životní runy (`_treeCekani('')`) kámen nemá, platí pro ně totéž co pro Ask. Text a heslo pod kamenem se nemění.

Owner k W-58: *„ano, udělej čekání všude jako v náhledu / single ceka na jeden kamen! stejne pro runu dne a zivotni runu. pro runu dne by mohlo byt nahodne losovani jako je v single nez hned primo nahodne vybrana runa.“* · *„to ASK a runarovo R vypada moc dobre! ale ask budeme do budoucna rusit. ale o tenhle navrh nechci prijit.“* Předáno CODE-tune ke stavbě.

## Kámen se promění v text (W-59, W-60, `stranka4.py` → [`../2027-01-01-kamen-se-promeni-v-text.html`](../2027-01-01-kamen-se-promeni-v-text.html))
Owner: *„jak by to mohlo vypadat kdyby se runa jako kamen po nacteni textu rozlozila na text toho cteni? jake jsou moznosti. pro spredy kdyby kazdy kamen runy sel na svoje misto kde je v textu a taky se zmenil na text. jako by se runy rozlosili, rozestoupili do svych pozic a premenili na text. / asi by runy mohli taky mirne dychat. / u spreadu by ta probihajici carakolem kamene kohla byt jako komunikace mezi runami. jejich pojistko jedna na druhou podle vazeb ve cteni.“*

| podoba | jak | pro a proti |
|---|---|---|
| A řádky (doporučeno) | obrys kamene se rozdělí na tolik dílů, kolik má text řádků; každý se narovná pod svůj řádek (0,95 s, další po 75 ms) a z čáry vystoupí slova | drží řeč zlaté čáry; u textu 8 řádků hotovo asi za 2 s |
| B prach | tečky z obrysu a plochy kamene doletí na místa slov, 2,6 s | nejdoslovnější rozklad; nejvíc efekt, pomalejší telefon ho pozná |
| C světlo píše | světlo seběhne z kamene a jede po řádcích, 0,34 s na řádek | nejklidnější, ale kámen se nerozloží; podobá se hlasu (zlacení textu) |

- Kámen nahoře po proměně zase stojí: ťuká se na něj pro význam a za hlasu svítí. Text se jen odkrývá, řádky se nehýbou. Při omezeném pohybu se text prostě objeví.
- Dech: 1 až 1,045×, 3,4 s, kameny ve výkladu každý jindy; jen při čekání, v klidu stojí jako nota.
- **Světlo mezi runami** jde při čekání podle tvaru výkladu (`VYK.*.c`), protože čtení v tu chvíli ještě není. Vazby přímo ze čtení jdou ukázat až po něm a jen budou-li u textu zapsané (V4 má vazby run jako návrh, `kostra-v4/vyklady.md` N30, H155).
- **Rozestup kamenů** potřebuje text rozdělený po runách. V4 to má (jméno runy nad její částí), dnešní výklad je jeden souvislý text, tam by kámen neměl kam jít. Části pod okrajem obrazovky se promění, až k nim člověk dojede.
- Navazuje na H297 (přechod z runy dne do čtení, text po větách): zmenšení kamene platí, mění se jen to, jak se text objeví.
- Text jedné runy v náhledu je hotové čtení Kenazu z appky, texty výkladů jsou výplň z popisů v Kolekci.

## Text se vypíše, kameny a návody čekají v liště (W-61, W-62, `stranka5.py` → [`../2027-01-01-kameny-a-navody-v-liste.html`](../2027-01-01-kameny-a-navody-v-liste.html))
Owner k W-59 a W-60: *„1. svetlo se nepresune k textu, ale zmizi z runy a objevi se a pise text. ale nebude to ta vodorovna cara. nechame jen text text. postupne se objevovanat to ze zacina ze zlate a prechazi na bilou se mi libi. neco na zpusob co mame ted. / 2. . libi se mi jak se runy posunou do svych pozic. to je dobre. pak by jen meli zmizet a text vypat jako u single. myslim, ze kameny by pak meli zmizet a zustat jen text. je tam jasne popsane kde je jejich pozice. kamney by se mohli zasunout do panelu nahoru. tak jak mame hlas a zustane jen popis ze se sipkou na rozbaleni pokud se chce clovek znova podivat na pozice kamenu, ale text se neposouva. kamney vysuvou a zasunout s krizkem jak u hlasu na vyponuti. tak by jsm emohli resit to co potrebujem nejam uklidit, ale tak aby k tomu byl pristup. tak by jsme mohli udelat i how a reading works a before we begin. krasne viditelne. pripravene pro vysunuti. jak to mame ted?“*
A řádky a B prach z předchozího náhledu tím odpadly.

| co | jak | stav |
|---|---|---|
| text | slovo po slovu po 55 ms (za tečkou a čárkou 165), každé se objeví zlaté se září a za 1,5 s zbělá; světlo na kameni předtím dohasne (0,45 s) | ✅ podoba · 🔶 časy |
| kámen jedné runy | zůstává nahoře | 🔶 mluvil o kamenech výkladu |
| kameny výkladu | dojdou ke svým částem (1 s, další po 130 ms), nad každou svítí jméno a místo; když na část přijde řada, kámen zmizí a text se vypíše | ✅ |
| místo nahoře | při čekání leží tvar přes prázdnou stránku, text začíná hned nahoře a po kamenech nezůstane díra | 🔶 |
| lišta | pod názvem obrazovky řádek 34 px s popiskem a šipkou, panel vyjede zpod něj přes text, text stojí; zavře ho křížek, šipka i ťuknutí vedle | 🔶 W-61 |
| lišta a hlas | pruh hlasu vyjede nad ni, popisek se posune pod něj. Dnes je při hlasu přilepený celý tvar (varianta D, D 2026-12-19 (1)); nově by zlatil jen text a kdo chce vidět čtený kámen, vysune si panel, kde svítí | 🔶 W-61 |
| návody | dnes dva řádky ve formuláři a panel z boku (D 2026-12-29 (1)); nově oba popisky v téže liště, text, hlas a listování v panelu shora | 🔶 W-62 |

Hranice: rozestup kamenů potřebuje text rozdělený po runách, dnešní výklad je jeden souvislý text (jen V4). Islandské názvy návodů se vedle sebe nevejdou: 215 + 163 px proti 360 px telefonu, musely by dostat užší rozpal nebo menší písmo. Popisek SHOW THE RUNES je nový, IS znění chybí.

## Jedna runa a výklad stejně, význam runy, návody na střed (W-63, `stranka6.py` → [`../2027-01-01-stejna-stavba-a-vyznam.html`](../2027-01-01-stejna-stavba-a-vyznam.html))
Owner k předchozímu náhledu: *„v how a reading works a before we begin nemas dobre zarovnany text. na byt na stred. / rozdil mezi single kde je runa a spread kde je nazev runy v care a hlavne nad ni je hlas nesedi. / a mizi nam tim rozkliknuti runy pro jeji definici, vznamy ze?“*

| co | jak | stav |
|---|---|---|
| A: nadpis, hlas, text | jedna runa jako dnes (kámen, jméno, hlas); výklad má nahoře své jméno stejně velké jako jméno runy, pod ním hlas; jména run v čáře jsou až pod tím | 🔶 W-63, doporučeno |
| B: hlas v liště | HEAR RÚNAR SPEAK stojí v liště (u výkladu vedle SHOW THE RUNES), pod kamenem hned text, výklad začíná první runou | 🔶 W-63 |
| název obrazovky | u A i B je v horní liště RUNE READING, ať jméno výkladu nestojí dvakrát | 🔶 |
| význam runy ve výkladu | dvě cesty ke stejné scéně jako v appce (`.vyz`): ťuknutí na jméno runy v textu vysune panel rovnou s ní, nebo SHOW THE RUNES a ťuknutí na kámen; zpět ke všem ťuknutím na runu | 🔶 |
| význam u jedné runy | ťuknutí na kámen jako dnes | beze změny |
| návody | text na střed | ✅ |

Hranice: hlas v návodu je v tomhle náhledu jen nakreslený. Jméno runy v čáře potřebuje text rozdělený po runách (V4).

## Výklad: jména run s místem, nebo souvislý text (W-64, `stranka7.py` → [`../2027-01-01-vyklad-jmena-nebo-souvisly.html`](../2027-01-01-vyklad-jmena-nebo-souvisly.html))
Owner k W-63: *„A. tohle uz muzeme dat do apky ne? je to vlastne stejne jako pro v2 nebo ne? / nmavrh B neni spatny, jen si nejsem jisty je jde jednoznacne poznat ze ma cteni hlas. / A. mozna jmena run a hned vedle jeji pozici? / mozna show the runes of compass? bez compass ve cteni / zadne jmena run myslim nejsou mezi carami. nevim jestli je to dobry smer. ale otazka je jak bude cely sread presne udealny. zatim jsme ho moc neresili. takze sam nevim.“*

**Oprava:** výš u W-61 a W-63 stojí, že dnešní výklad je jeden text bez částí. Není to pravda: model vrací část ke každé runě (pole `rune`/`text`, `_parseSegments` v `v2/runar-character.js`, na obrazovce `.rseg`). Pokyn ale zároveň chce, aby se části četly jako jeden plynulý celek, a proto je appka spojuje.

| co | jak | stav |
|---|---|---|
| A, hlas nad textem | platí pro jednu runu i výklad | ✅ W-63 |
| název výkladu ve čtení | není, stojí v liště: COMPASS · SHOW THE RUNES (tečka místo „of“, ať se islandsky nemusí skloňovat čtyři jména) | ✅ že není ve čtení · 🔶 znění |
| vlevo: jména run | jméno a hned vedle něj místo, bez čar; kameny dojdou ke svým částem; ťuknutí na jméno otevře význam | 🔶 až s výkladem V4 (H237) |
| vpravo: souvislý text | text jako dnes, kameny odejdou do lišty; ťuknutí na kámen v panelu ukáže význam a jeho část textu zezlátne, po zavření panelu svítí ještě 5 s | 🔶 W-64, doporučeno pro dnešní appku |

Proč vpravo pro dnešek: text je psaný jako jeden obraz a jména nad ním by ho rozsekala; výklad, který zní jako čtení každé runy zvlášť, je vada, kvůli které stojí práce na Compassu (H144, karta `vyklady.md`).
Text v náhledu: skutečné čtení z promptu v4.9 (`docs/eval/2026-08-23-spready-v49/kriz-en.jsonl`), na části rozdělené tady po větách.

## Kameny výkladu se usadí u svých jmen (W-65, `stranka8.py` → [`../2027-01-01-kameny-u-jmen.html`](../2027-01-01-kameny-u-jmen.html))
Owner k W-64: *„Jména run s místem / Jméno a hned vedle něj místo, bez čar. Kameny dojdou ke svým částem a zmizí.. / plus kamen runy vlevo od jmena runy. / takze rozlozeni run a tedy jejich kameny by se napriklad jako compass zmensili a a pripnuli prave ke svym radkum. snad si rozumime. jak to chapes co rikam. nebo chces jeste neco dovysvetlit?“*

| co | jak | stav |
|---|---|---|
| řádek nad částí | malý kámen (30 px), jméno runy, místo; bez čar, na střed | ✅ |
| příchod textu | při čekání stojí kameny ve tvaru výkladu, pak se každý zmenší, sjede do svého řádku a zůstane tam (0,95 s, další po 90 ms); text se píše odshora | ✅ pohyb · 🔶 časy |
| ťuknutí na kámen nebo jméno | vysune panel s významem, text stojí | 🔶 |
| hlas | svítí kámen u jména čtené runy a její text se zlatí; tvar výkladu už nahoře stát nemusí (řeší W-61) | 🔶 |
| lišta COMPASS · SHOW THE RUNES | zůstává, ukáže celý tvar s místy | 🔶 |

Hranice: dnešní text je psaný jako jeden plynulý celek, jména ho rozdělí na části po jedné až dvou větách. Owner k tomu: *„to je nejvetsi otazka na kterou ted nemam odpoved. bud to mame zapsane tady pro v4 nebo se to bude vymyslet.“*
Zapsané to je: tvar „jméno runy, pod ním výklad, další jméno a pokračování“ řekl owner 2026-12-23 (H237, `vyklady.md` řádky „name of the rune“ a „parts act on each other“, obojí návrh; lab výkladů oddíl 44). Chybí schválený způsob psaní; texty výkladů stojí, dokud není hotové čtení jedné runy (H6, H26). Doporučení: podobu nechat na V4. Zlatý přechod slov dělat jen barvou, bez průhlednosti (CODE-tune změřil u Yggdrasilu pokles snímků).

## Rozhodnuto (W-62, W-65)
Owner: *„ano, kameny počkají na V4, návody přesuň do lišty“*
- **Kameny u jmen run** (`stranka8.py`): podoba pro výklady V4; dnešní výklad zůstává, tvar nahoře i za hlasu. Tím padá i lišta SHOW THE RUNES pro dnešní appku (W-61, W-64).
- **Návody v liště** (`stranka6.py`, část 2): do dnešní appky. Oba názvy v jednom řádku pod názvem obrazovky, každý přesně půl šířky, výška 44 px, text na střed a smí se zalomit na dva řádky (15 px na řádek, `text-wrap:balance`).
  Změřeno při 10,5 px: EN i IS se vejdou na 360 px, IS i na 320 px, nejvýš dva řádky. Oprava řádku „Hranice“ u W-62: užší rozpal ani menší písmo není potřeba.

## Kratší názvy návodů (W-66, W-67)
Owner: *„muzeme IS verze udelat jinak lepe kratsi?“* Šířka na jeden řádek při 10,5 px; na 360 px telefonu má každý název 164 px.

| název | šířka | kontrola |
|---|---|---|
| Hvernig lestur verður til (dnes) | 207 | dva řádky |
| **Svona les Rúnar** | 133 | Greynir čisté · korpus „svona les“ 26 · slepý korektor 4/5 · sedí i do věty `wts_note` |
| Um lesturinn | 111 | korpus 73 · 4/5, ale vede čtenáře k tomuhle jednomu čtení |
| Svona virkar lestur | — | 2/5, „lestur“ bez členu zní jako čtení knih → ne |
| **Áður en við byrjum** (dnes) | 155 | 5/5, vejde se → neměnit |
| Fyrir lesturinn | 128 | korpus 556 · 3/5, dvojznačné („před čtením“ i „pro čtení“) → ne |
| How a reading works (dnes) | 171 | dva řádky |

Korektor (podagent, bez původu vět) našel obě nastražené chyby a správnou větu nechal. Korpus na obraty o čtyřech a více slovech neodpovídá (chyba 500).

## Kolik místa berou návody (W-68, `stranka9.py` → [`../2027-01-01-navody-kolik-mista.html`](../2027-01-01-navody-kolik-mista.html))
Owner: *„popripade font tvochu mensi, ale lista stejne velka. / me spis jde o to aby to nezabiralo moc mista pro neco co muze byt dulezitejsi. kde se ted vsude na zacatku objevuji tyto dve vety? porovnej pro v4 sedign.“*

**Kde dnes jsou** (appka v1050): oba názvy jen na obrazovce čtení, ve formuláři nad kameny, i pro návštěvníka. Okno WHERE TO START na první návod odkáže větou (`wts_note`). Novému účtu se po prvním přihlášení otevře sám, jednou (`_navodPoPrvnimPrihlaseni`).

| podoba | posune stránku o | stav |
|---|---|---|
| dnes: dva řádky | 116 px (změřeno v appce na 360 px) | — |
| lišta s oběma názvy, písmo 9,5 px | 34 px | 🔶 |
| jedno slovo na řádku s názvem obrazovky, oba návody jako záložky v panelu | 0 | ✅ W-68 „ano, dej do dnešní appky jen HOW IT WORKS“ → CODE-tune |
| návrh V4: HOW IT WORKS na řádku s volbami SINGLE RUNE a FOR ME, oba návody jako záložky | 0 | `rozhrani-v4.md` krok 1, rozmístění 🔶 |

Vpravo na řádku s názvem dnes nic není; vlevo bývá ‹ BACK. Na počítači řádek nese šipky ‹ ›, tam se místo musí ověřit při stavbě.

## První otevření a výběr výkladu ve V4 (W-69, W-70, `stranka10.py` → [`../2027-01-01-prvni-otevreni-a-vyber.html`](../2027-01-01-prvni-otevreni-a-vyber.html))
Owner: *„to okno na zactku bude potreba pro V4 opravit aby zapadalo do stylu. prijde mi ze je hodne agresivni. mozna jen okno s vyberem. nejaky jednoduchy navod pro nekoho kdo nikdy nedelal s runami nebo ma problme s mobily a potrebuje porozumnet co pred nim je.“* · *„musime rozhodnout jka se dostat do spreadu. moje predbezne ocekavani je ze spis lidi pujdou do single cteni primo z denni runy, pak ze do nej pujdou jako prvni volba mimo denni runu. panel. okno, choose your reading? / mozna navrh V4 0px minimalisticke, trochu by sedelo na to co uzivatel pouziva nejvic ma hned nastavene. pokud chce pro nekoho jineho musi zmenit a nastavi spread.“*

Dnešní okno WHERE TO START má na telefonu 375 × 740 výšku 498 px (změřeno v appce v1050) a hlavní tlačítko vede do Kolekce, ne k runě.

| věc | návrh | stav |
|---|---|---|
| první okno | dvě volby, YES, SHOW ME HOW a I KNOW MY WAY, bez rámečku a plného tlačítka; dole velikost textu | ✅ owner „tohle je vyborne. urcite novy navrh“ · 🔶 znění |
| pomoc | žádný zvláštní návod: člověk si vytáhne první runu dne a u tří kroků má dole jednu větu. Navazuje na ownerovo „Denni runa ma byt onboarding pro cele cteni jedne runy“ (2026-12-10) | 🔶 W-69 |
| z runy dne | vždy čtení té jedné runy, nic se nevybírá | ✅ W-70 |
| mimo runu dne | řádek SINGLE RUNE · FOR ME ⌄ nad kameny, panel CHOOSE YOUR READING s tvarem, jednou větou a cenou (varianta A) | ✅ W-70 |
| co je nastavené | na začátku SINGLE RUNE, potom to, co člověk dělá nejčastěji; FOR SOMEONE platí jen pro jedno čtení, protože se neukládá do deníku (`setup_someone_note`) | ✅ W-70 |
| výběr pokaždé (varianta B) | o krok víc u každého čtení | 🔶 nedoporučeno |

Jednoslovné volby co a pro koho ze dřívějšího návrhu V4 (`2026-12-28-prostredi-v4.html`) jsou tu spojené do jednoho panelu. Věty u výkladů vycházejí ze záměru v `RUNAR_SPREADY.md` (What the user should feel at the end), znění je ukázka. U výkladů V4 stojí před kameny ještě volba oblasti života (H227), náhled ji nekreslí.

Owner 2027-01-01 k W-70 a W-71: *„ano, průchod výkladem i předem nastavený výběr sedí“*. Znění vět tím schválené není.

## Nápověda ke každému výkladu (W-71, `stranka11.py` → [`../2027-01-01-napoveda-vyklady.html`](../2027-01-01-napoveda-vyklady.html))
Owner k náhledu 10: *„tohle je vyborne. urcite novy navrh. takze vysvetli denni runu a hned za nim single cteni. pokud uzivatel pozdeji rozklikne poprve jakykoliv sread mela by se mu objevit take napoveda jestli vi jak na to nebo si chce nechat nejaky spread vysvetlit. … how a reading works by vlastne melo mit tuhle nabidku asi ze? asi by se mi libilo udelat quiide ktery dokazal projit kazdy sread a popsat jednotlive kroky, u kazde runy ve spreadu co popisuje a proc. tak aby to pochcopil fakt kazdy. … a je to stejne jako pro vyber vykladu takze clovek bude mit presnou verzi napovedy ajko je samotna apka. sready se mozna budou v budoucnu taky rosirovat.“*

| věc | návrh | stav |
|---|---|---|
| podoba | HOW IT WORKS je stejný seznam jako CHOOSE YOUR READING: runa dne, jedna runa a čtyři výklady; místo ceny šipka. BEFORE WE BEGIN dole pod seznamem | ✅ W-71 |
| průchod | k čemu výklad je → místo po místu (jeho kámen svítí, ostatní ztlumené): jméno místa, co ukazuje, proč tam je → jak číst celek. Na kámen jde ťuknout | ✅ W-71 |
| první otevření výkladu | nad kameny se zdola ukáže „First time with the Norns?“ SHOW ME / I KNOW HOW; u každého výkladu jednou, po vysvětlení se vrátí ke kamenům | ✅ W-71 |
| po prvním okně | průvodce runou dne a hned za ní čtením jedné runy | ✅ |
| nový výklad | jeden řádek dat v `NAP`, seznam i průchod z něj vzniknou samy | 🔶 |

**Odkud jsou věty:** co které místo ukazuje je zkrácené z pozic, podle kterých dnes appka čte (`RP_NORNS`, `RP_KRIZ`, `RP_HORSESHOE`, `RP_YGGDRASIL`), jména míst ze `SPREAD_CONFIG`; „proč tam je“ a „jak číst celek“ je ukázka. Čtení výkladů ve V4 ještě není hotové (H6, H26), takže konečné znění nápovědy až po něm. Při té práci nalezeno: `RUNAR_SPREADY.md` popisuje místa 3, 5, 6 a 7 Podkovy jinak než appka, předáno CODE-v4 (vlastník dokumentu).

## Celá cesta a co V4 ještě chybí (W-72 až W-74, `stranka12.py` → [`../2027-01-01-cela-cesta.html`](../2027-01-01-cela-cesta.html))
Owner: *„prvni okno by melo rict kde muze priste najit pomoc. co jeste nam chybi pro navrh v4? kde jsou mezery? co neni rozhodnuto?“*

První okno teď říká: pomoc je příště pod HOW IT WORKS nahoře na obrazovce; slovo se po zavření okna dvakrát rozsvítí. Aby to platilo, stojí HOW IT WORKS na jednom místě, vpravo u názvu obrazovky, u runy dne i u čtení (do té doby bylo ve V4 na řádku s výběrem výkladu). 🔶 W-72

| mezera v obrazovkách V4 | stav |
|---|---|
| návštěvník bez účtu: runu dne vidí, ale čtení mu server nedá (401); chvíle, kdy se má přihlásit, není nakreslená | ✅ W-73, nakreslené v `stranka13.py`; souvisí V-187 |
| čtení došla: co stojí místo OPEN THE READING a u ceny výkladu | ✅ dokreslit (W-74), podoba 🔶 `stranka13.py` |
| runa dne už je vytažená a člověk se ten den vrátí | 🔶 nakreslené v `stranka13.py` (W-74) |
| celý výklad: volba oblasti před tahem (✅ H227), nový panel výběru a čtení výkladu nejsou spojené do jedné cesty | čeká na čtení jedné runy (H6, H26) |
| které části se čtou nahlas | ❓ karta, Missing 3 |
| konec čtení: pořadí a znění pozvánky pro Rune Seekera | 🔶 |
| Lantern 1: kolik oblastí a slov pod nimi | ❓ |
| Blank | owner 2026-12-30: později |
| počítač, skutečný telefon, islandské popisky | počítač podle dneška; na telefonu nezkoušeno nic |
| přechod z dnešní appky | pořadí stavby 🔶; pro všechny až s texty všech run |

Domovská obrazovka mezerou není: V4 drží dnešní vzhled, takže appka začíná Rúnarem a tlačítkem runy dne. Mezery v obsahu (definice vrstev, schválené cesty má jen Kenaz) vlastní `kostra/vrstvy-v4.md`.

## Zkušební V4 na celou obrazovku (W-72 až W-76, `stranka13.py` → [`../2027-01-01-v4-na-zkousku.html`](../2027-01-01-v4-na-zkousku.html))

**Zadání, owner 2027-01-01:** *„ano, dokresli ty tři chybějící obrazovky / 4. dodelat co jde. / 5. dodelat co IS? / 6. muzes mi dat verzy to shrine. / 8.ano / 9.ano / 10.ano“* ·
*„jestli mas neco lepsio nez shrine tak sem stim.“*

**Proč ne shrine:** soukromý odkaz (claude.ai/artifact/BAha6uhFTyVmkvLD5Gm6sN) vidí jen ownerův účet, otevře se v telefonu na celou obrazovku, nečeká na nahrání appky a po
úpravě má stejnou adresu. Soubor je tentýž jako náhled. Menu vpravo nahoře mění účet, počet čtení, stav runy dne, jazyk a velikost textu.

| část | jak je to nakreslené | stav |
|---|---|---|
| HOW IT WORKS | na každé obrazovce totéž místo vpravo u názvu; v nápovědě svítí a zavře ji | ✅ W-72 |
| *Aa* | do lišty se vedle HOW IT WORKS nevejde, je v menu a v prvním okně | ✅ W-76 |
| návštěvník | celá runa dne; OPEN THE READING vede na obrazovku s jeho runou, větou z appky (`visitor_join_note`) a SIGN IN; po přihlášení se otevře čtení téže runy | ✅ W-73 · 🔶 podoba |
| došlá čtení | místo OPEN THE READING věta `err_no_credits`, tlačítko na Rúnakort a na kód; runa dne i věta zůstávají. V CHOOSE YOUR READING je cena dál vidět, řádek je ztlumený. Kameny se před nedostupným čtením nedají táhnout, aby nikdo netáhl runu, kterou neotevře | 🔶 |
| návrat k runě dne | datum, táž runa a věta bez postupného objevování, BACK TO THE READING po otevřeném čtení, poznámka, dole že zítra čeká nová | 🔶 |
| pomoc při prvním průchodu | pět kroků: tři u runy dne, dva u čtení (cesty runy, samotné čtení) | 🔶 znění |
| první Lucerna | svítí na celý obraz a neptá se, oblast bez textu se neukazuje (H213, H332); podoba s pěti oblastmi je v menu | podle karty |
| hlas | nota u čtení, u odrazu a u první Lucerny (pevné texty, W-35); druhá Lucerna je ticho | ✅ W-75 |
| konec čtení | pořadí W-41: ✦, SEE THE REFLECTION, poznámka, DRAW AGAIN; ze čtení otevřeného z runy dne DRAW AGAIN není | 🔶 |
| islandsky | popisky z appky, z `kostra/rozhrani-v4.is.md` a nové v `popisky13.json`; co v IS není napsané, je šedý pruh | 🔶 |

Owner 2027-01-01 k W-75 a W-76: *„ano, druhá Lucerna bez hlasu a Aa do menu“*.

**Ohlas ownera 2027-01-01:** *„uplne to neodpovida tomu jak ted apka funguje. takze porad vidim jen utrzky. nerikam delat celou stavbu. to jen aby jsi vedel.“*
Jak tomu rozumíme: zkušební verze ukazuje jednotlivé obrazovky, chování celku se z ní posoudit nedá. Celá stavba se teď nedělá. Jeho „ano“ k obrazovce
proto platí pro tu obrazovku, ne pro to, jak V4 drží pohromadě.

**Islandština ověřená 2027-01-01:** GreynirCorrect bez skutečného nálezu; slepý korektor našel všechny tři nastražené chyby a jednu skutečnou (*Allt í einu* = „najednou“, opraveno na *Rúnirnar saman*);
korpus u části obratů neodpověděl (chyba 500: *lestur um rúnina*, *láta hér við sitja*, *á fleiri en einn veg*), ty drží jen korektor a Greynir.

**Změřeno** v prohlížeči na 360 a 430 px, 19 obrazovek × EN a IS × dvě velikosti písma × návštěvník a nejvyšší účet × 0 a 10 čtení: nic nepřetéká do strany, v IS nezůstala anglická
věta, 0 chyb. **Neověřeno:** skutečný telefon; hlas ve zkušební verzi nehraje.

## Kde Rúnar klade otázku (2027-01-01, k *„prijde mi ze rikame otazku na hodne mistech“*)
| místo | dnes | V4 |
|---|---|---|
| runa dne | výjimečně, většinou věta | návrh: vždy jedna otázka runy (H355) |
| čtení | konec je někdy otázka | poslední věta se ptá vždy (Kenaz 10 z 10) |
| myšlenka ✦ | smí se ptát, u Kompasu EN vždy | asi napůl (H226, zkouška); Kenaz 0 z 10 |
| Zrcadlo | nemá | nikdy |
| Lucerna 2 | nemá | jedna otázka na cestu |
| Kolekce | 25 z 25 run | otevřené (H353) |

Souběh: otázka runy dne i otázka v Kolekci mají být z téhož, z jádra runy, a z runy dne vede okno rovnou do Kolekce. Předáno CODE-v4, obsah vede on.

**Proč:** owner 2027-01-01 (k hlášením c2eccded, dc6fc4b8 a ke screenshotu runy dne Othila): *„vsude ma jit stejny efekt … muze mirne pulsoval. zvetsit se a zmensit se.“* ·
*„pro denni runu musi byt uzivatel registrovany, ale pro neregitronave by to chtelo udelat teaser v podobe cele deni runy jak bude vypadat kdyz se registruje“* ·
*„[zamyšlení na den] asi az od standard uctu“* · *„druha muze byt zlate. mezi nema zlata cara. mela by dostat nejaky nazev?“* ·
*„[otázka runy] muze byt nel stylove jinak a mozna i jina slova“*.

| část | možnosti | doporučení |
|---|---|---|
| 1 nota | A dnes v kódu (blikne) · B dech: ťuknutí stáhne a zvětší, za hlasu klidně dýchá, při čekání rychleji · C zvonek · D kruh na vodě · E světlo ji obkreslí | vybráno: B a k tomu světlo z E |
| 2 text | 1 dnes · 2 ownerův popis, slova beze změny · 3 zkrácené se jménem runy · 4 zkrácené jako otázka; nadpis FOR TODAY / TO CARRY TODAY / THOUGHT OF THE DAY / bez | 3, FOR TODAY |
| 3 kdo co uvidí | Visitor: celá ukázka z jiného dne, označená · Rune Seeker: první den celá, pak první část a začátek zlaté věty · Rune Walker a Wanderer: celá | jak nakresleno |
| 4 otázka runy | 1 dnes (zlatá kurzíva) · 2 nadpis TIWAZ ASKS, otázka světlá a rovná · 3 jen čára · 4 A QUESTION TO KEEP, zlatá zůstává | 2 |

**Změřeno 2027-01-01** na knihovně runy dne: všech 75 textů EN i 206 IS má přesně dva odstavce (možnost · dnešek), rozdělit jde tedy bez přepisování.
Druhá část EN má 13–35 slov, medián 21, a vždy začíná dneškem (*On a day like this*, *For today*, *This is a day*); nadpis ten začátek nahradí.
Jméno runy je v EN v první části u 14 textů a ve druhé u 4 ze 75.

**Na co u toho myslet:** placenou část musí zadržet server (appka dnes čte celý text z tabulky `rune_day`, skrytí na obrazovce by nestačilo) ·
věta *„costs nothing“* v úvodu runy dne (`rod_about`) by přestala platit pro zlatou větu · mění se H298 a W-24 (*runa dne zůstává zdarma*) · ve V4 má věta
runy dne přivést ke čtení (`runa-dne.md`), Rune Seekera k němu tedy vede první část.

Texty se zlatou zkrácenou větou, nadpisy a pozvánky jsou návrh, owner je neschválil. Islandské znění vznikne zvlášť.
