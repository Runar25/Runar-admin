# Prostředí pro V4 a otevírání run v Kolekci — návrhy

Stránky `docs/nahledy/2026-12-28-prostredi-v4.html` (T-37) a `docs/nahledy/2026-12-28-kolekce-otevreni.html` (T-36), obě skládá `stranky.py`.
Zadání: hlášení ownera 2026-12-28 50122d0b a 6944b32b (prostředí, návod z boku) a 66bb9175 (Kolekce). Zdroj obrazovek jsou jen karty V4
(`docs/eval/2026-11-26-v4-sfery/kostra-v4/`: single, zrcadlo, lucerna, vyklady, navrat); kde karta mlčí, je to tady označené jako návrh.

## Obrazovky
| krok | co na ní je | odkud |
|---|---|---|
| 1 Tah | žádný formulář; co táhneš a pro koho jsou dvě slova nad kameny, vpravo HOW IT WORKS | single „inputs“; rozmístění návrh |
| 1 Tah u výkladu | navíc oblast života, jednou a dobrovolně (pět míst z karty lucerna) | vyklady „area of life“ |
| 2 Cesta runy | tři jména sfér, pod každým jedna věta s oběma stranami, LET RÚNAR CHOOSE; „read before“ u té, kterou už člověk četl | single „choice of sphere“, „name of the sphere“, otevřené 17 |
| 3 Čtení | čtyři věty, svíčka svisle; Rune Seeker má pod nimi ✦, ostatní tlačítko TURN THE STONE OVER (od W-43 LOOK INTO THE MIRROR) | single „flow“, zrcadlo |
| 4 Zrcadlo | kámen je vidět zezadu, text nahradí čtení, ‹ BACK ho vrátí | zrcadlo „turns it over“; kámen zezadu návrh |
| 5 Lucerna 1 | vlastní obrazovka po Zrcadle: celý obraz, nebo jedno z pěti míst; u výkladu rovnou zvolená oblast | lucerna |
| 6 Lucerna 2, poznámka | jen Rune Wanderer; nakonec vlastní poznámka a deník | lucerna; navrat (R-3, návrh) |

Návod: jeden panel zprava přes 86 % šířky, stejné pozadí jako stránka, dvě záložky (HOW IT WORKS, BEFORE WE BEGIN), listuje se po stránkách.
Z deseti vět návodu zůstává šest: první čtyři mluví o formuláři, který ve V4 není.

## Co jde stavět hned a co ne
- **Hned, i pro dnešní čtení:** panel návodu místo dvou rozbalovacích papírů, otevírání run v Kolekci, výběr druhu tahu a „pro koho“ slovy.
- **Za vypínačem jen pro admina:** obrazovky 2 až 6 na Kenazu, protože je vzor a má schválené sféry. Lucerna 1 má schválený jen styl (`docs/runy/kenaz.zkouseno.md` #141), pro sféru z náhledu text chybí.
- **Zatím ne:** odebrat dnešní formulář všem. Dokud čtení ostatních run píše model z oblasti, hledání a času, přišlo by o vstupy a zhoršilo by se.
- **Výklady:** obrazovky ano, texty stojí (karta vyklady).

## Co na to owner (2026-12-28 večer) a druhé kolo náhledu
| obrazovka | jeho slova | co je v náhledu teď |
|---|---|---|
| Kolekce | „kolekce 3. nejlepsi!“ | postavené v appce (DECISIONS 2026-12-28 (7)) |
| návod | „me to dava smysl. jak bude vyjizdet a zajizdet?“ | živý pohyb: vyjede za 0,34 s, zavře se za 0,26 s křížkem, ťuknutím vedle, zpět v telefonu nebo odsunutím prstem |
| cesty runy | „nastaveni ano, grafika ne … tak dobry“; významy po ťuknutí na velkou runu, po slovech, runa uhne stranou, „aby clovek chapal proc to ma takova jmena“ | kámen uhne doleva, píšou se tři věty o Kenazu (M2, M5, M6 z hesla) a s každou se rozsvítí cesta, která z ní vychází. Věty pro ostatní runy a jejich konečné znění se teprve napíšou |
| čtení | „dobry“ | beze změny |
| Zrcadlo | „musime vymyslet jak bude vypada … odraz runy v zrcadle nebo neco jineho“ | hladina (návrh) · rub kamene · dvojice |
| Lucerna | „where should it shine se mi libi. okna s textem uz ne … lepsi geometrie“, totéž u „The whole image“ | kužel · kruh s plamenem uprostřed (návrh) · kolečko; vybrané jméno stojí ve světle bez rámečku |

## Třetí kolo (2026-12-29)
| obrazovka | jeho slova | co je v náhledu teď |
|---|---|---|
| návod | „je dobra. pouzijem“ | postavený v appce (DECISIONS 2026-12-29 (1)), z náhledu pryč |
| cesty runy | „tohle se mi neobjevilo“ | chyba náhledu: neviditelné pole s větami leželo přes kámen. Opraveno, ověřeno skutečným ťuknutím; významy ukáže i ťuknutí na jméno |
| Zrcadlo | „neni ten odraz v zrcadle spis stin runy? protoze tam se pouziva reverse rune?“ | žádná převrácená runa: rub kamene (návrh) · hladina, do které se kámen ponoří |
| Lucerna | „kuzel vubec neni dobry … kolecko bylo OK … svoje okno … stlumene texty jevist a celeho obrazu a kdyz na text kliknu … se rosviti jako osvetlene lucernou“ | vlastní obrazovka: texty ve tmě a rozsvítí se dotykem (návrh) · světlo pod prstem · kolečko |

Ve tmě je z textu vidět jen první řádek a rozmazaně: nic se nepřečte omylem a všech šest míst se vejde na obrazovku. Světlo nemá hrany,
aby z něj nebylo zase okno. Kolikrát smí člověk posvítit jinam, karta lucerna neříká; náhled to nechává volné.

Hladina (druhé kolo, vyřazená): odraz je vzhůru nohama, takže je poznat i u souměrných run (Isa, Gebo, Dagaz), u kterých dvojice nic neukáže. Vlnění dělá filtr SVG;
před stavbou změřit na starším telefonu, náhrada je pouhé prolnutí. Kruh má pět míst: šesté (otevřené v kartě lucerna) znamená přepočítat úhly.

## Čtvrté kolo (2026-12-29 odpoledne)
| obrazovka | jeho slova | co je v náhledu teď |
|---|---|---|
| Zrcadlo: hladina | „hladina se mi libi asi nejvic … ty kameny jakoby spadnou do vodu … the mirrror se ze svoji pozice pod runou posune nahoru a prekrije ten cely efekt“ | kámen spadne, na okamžik mu jde naproti odraz, kruhy, pak nadpis s textem vyjede nahoru a zůstane jen čára vody; asi 2 s |
| Zrcadlo: rub kamene | „rub kamene vypada zajimave … klidne muze zacinat u single jako mensi kamen te runy a zvetsit se a otacet“ | malý kámen vyroste a otočí se; rub je kresba téže runy bez jejího znaku, obrys zrcadlově |
| obojí u výkladů | „v rycheljsim sledu. klidne vice zaraz. klidne podle toho jakou maji vahu ve spredu nebo rozlozeni“ | kameny padají na místa podle tvaru výkladu, poslední a největší je ten, který výklad nese (`_THOUGHT_SOURCE` v `v2/runar-character.js`); u rubu se otočí jen on |
| cesty runy | „tenhle text bude primo pro sfery. tady by mel byt obecny vyznam run“ | po ťuknutí obecná slova runy (`k` v `v2/runar-runes.js`); věty M2, M5, M6 stojí pod jmény svých cest |
| Lucerna 1 | „lucerna 1. rozsviti se dotykem“ | jen dotyk, ostatní podoby pryč |
| oblast života u výkladu | „area of life mela byt lucerna 1 a tam by se mozna hodil spis kolecko nebo by se to muselo jeste vymyslet jinak“ | táž lucerna před tahem: kruh s lucernou uprostřed (návrh) · kolečko · dotyk; střed = celý výklad, takže není co přeskakovat (H227) |

Odraz je teď vidět jen na okamžik, takže ho nikdo nemá čas číst jako obrácenou runu (námitka z třetího kola). Pohyb nemá filtr SVG, jen posun
a průhlednost. Přiřazení vět M2, M5, M6 ke jménům cest je v náhledu návrh, ne schválený text hesla.

## Vybráno (2026-12-29, po čtvrtém kole)
| obrazovka | jeho slova | platí |
|---|---|---|
| Zrcadlo | „rub kamen vyhrava. hladina v zaloze.“ | malý kámen vyroste a otočí se, text stojí na rubu; hladina zůstává v náhledu jako záloha |
| význam runy | „je to dobre. bude potreba hlidat zarovnani runa text a obrazovka. text by nemel byt vetsi nez runa. nevim jak tohle udelame u sreadu“ | kámen a slova jsou jedna skupina na střed obrazovky; slova nejsou nikdy vyšší než kámen (řádkování se přizpůsobí) |
| význam u výkladu | (odpověď na „nevim“, návrh) | táž scéna: ťuknutý kámen vystoupí z tvaru doprostřed, ostatní ustoupí, slova vedle něj, pod ním jméno a místo ve výkladu; druhé ťuknutí ho vrátí |
| Lucerna 1 i oblast života | „lucerna kruh je nejlepsi, kolecko v zaloze“ · „taky kruh“ | kruh s lucernou uprostřed na obou místech; u jedné runy se pod ním rozsvítí text. Řádky na dotyk pryč |

Změřeno: 25 run a všechny kameny čtyř výkladů (49 měření), střed skupiny do 1 px od středu obrazovky, žádná slova vyšší než kámen.
Text Zrcadla (41 slov) se do rubu vejde u všech 25 run. **Hranice pro stavbu:** kámen má pevnou výšku, takže výrazně delší Zrcadlo nebo největší
písmo z „Aa“ se do něj nevejde; při stavbě buď strop délky, nebo kámen, který s textem povyroste.

## Páté kolo (2026-12-29 večer)
| obrazovka | jeho slova | co je v náhledu teď |
|---|---|---|
| Zrcadlo: rub | „bez vnitřního ramecku … by mel vic vyplnt obrazovku. nebo se mozue ve svoji posledni fazy jeste vice priblizit. a tim jako by ukazat focus“ | jen vnější obrys kamene, uvnitř pozadí obrazovky (viz níž); po otočení se kámen přiblíží až na šířku obrazovky (352 z 360 px) a text má stejné písmo jako čtení |
| Zrcadlo: hladina (záloha) | „runy byt viditelne od zacatku u spreadu v jedne linii a padat polameji. kolem 2sec max. mozna delsi srerad … trochu vic“ | jedna řada od první chvíle, pád 0,85 s; text vyjíždí po 1,5 s u jedné runy, 2,0 a 2,1 s u Norn a Kříže, 2,4 a 2,5 s u Podkovy a Yggdrasilu. Do tvaru výkladu už nepadají |
| návrat z detailu runy | „tap to close … drobne pismo nebo znam nebo neco“ | jméno s × jako u jedné runy, pod ním drobně *Tap to see all the runes*; vrátí i ťuknutí na kámen, vedle něj a ‹ BACK |
| slova pod oblastí | „pod textem … co vsechno se da pod pojmem napriklad relationship predstavit, at nevytvarime jen jednu skatulku“ | místo pod textem Lucerny (u výkladu pod kruhem) jako šedý pruh. Slova napsaná nejsou: balíček zdrojů hlásí chybějící schválený zdroj |

Změřeno: text Zrcadla leží uvnitř obrysu kamene u všech 25 run (každý řádek s rezervou 6 px); návrat pěti cestami skutečným ťuknutím.

Dodatek téhož večera: *„v zrcadle ma byt stejna barva jako na pozadi. zrcadlo ndela nove pozadi. originalni rub kamen take zustane jako zaloha.“*
Kámen proto nemá vlastní výplň a v náhledu stojí tři podoby: rub (platí), původní rub ze čtvrtého kola a hladina (zálohy). T-43 *„ano“*:
slova pod oblastí jsou jen ke čtení.

## Otevřené z karet, náhled o nich nerozhoduje
Čtení bez sféry (17) · Blank (70) · čtení pro někoho jiného (71) · jméno a čas (11, 12) · jestli výklad bude mít i otázku (vyklady „with and without a question“).

## Srovnání s tím, co je vybrané (2026-12-30)
Owner: *„vsiml jsem si ze rikas turn the stone over kdyz prechazime na zrcadlo. to nedava smysl … kde jeste mame nejake nesrovnalosti?“* a *„ano, změň tlačítko na
LOOK INTO THE MIRROR a oprav náhledy“* (W-43). Celá cesta teď běží na stroji z `../2026-12-30-sfery-a-lucerna2/stranka.py`: označení cesty a OPEN THE READING, světlo po
kameni bez „?“, konec pro Rune Seeker, zlatý proužek Lucerny 2, poznámka místo KEEP IT IN THE JOURNAL. Tabulky výš popisují starší kola; co platí, je v `kostra/rozhrani-v4.md`.
