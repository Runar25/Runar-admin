# Výběr sféry, Zrcadlo, Lucerna 2 a deník — vybráno, čeká W-46

Stránka `docs/nahledy/2026-12-30-sfery-a-lucerna2.html`, skládá ji `stranka.py` (telefon a styly z náhledu `2026-12-30-vyznam-runy`). Co platí, drží karta `kostra/rozhrani-v4.md`.

**Zadání, owner 2026-12-30, první kolo:** *„urcite muzeme zacit od textu a popripade grafiku doplnit“* · *„u sfery ktera uz byla taze driv je navrh rika read before. premium by mohlo mit presne datum“* ·
*„lucerna 2 je mindfullness a tak by mela vizualne vysputovat“* · k tarotu dřív: *„sfery … mi celkem hodne pripominaji tarot karty. Coz neni spatne.“*

**Odpověď ownera, druhé kolo (2026-12-30):**
- W-30: *„A,ale oznacena sfera zustane viditelna ostani se ztlumi. tlacitko Open the readinig bude pod sferama stlumene dokud se nejak sfera neoanci. let the rune decide by spravne a bude to tlacitko
  stejne jako mame jinde ted v produkci. pozor na to aby jsme zbytecne nevytvareli neco co uz mame. … B jako zaloha.“*
- W-31: *„mindfulness by melo byt ticho bez dekoraci. ale lucernu jako odstup bych nechat. animace musi byt lepsi, lucerna se pohne nez zacne odstupovat. … text jako 1. lucerna jako 2.“*
- W-32: věty musí projít testem: neukazovat obrazy, mít napětí, snést různé obrazy; pracuje na nich CODE-v4, tady jde jen o vzhled.
- přesné datum: *„ok“*
- Zrcadlo: *„je to zrdcadlo nebo druha strana runy … kdyz se runa natoci proti zrcadlu tak je to vlastne zrcadlova runa“*
- deník: *„bude uzivatel chcit si treba ukladat a videt jen lucernu 2? nekdo jiny treba kombinace. … jinak kde da poznamku se mu v deniku objevi podobne jako dnes?“*

**Odpověď ownera, třetí kolo (2026-12-30):**
- Lucerna 2: *„zhoupne a jednou vzdali, uz se dal nezmensuje. jeste bych ji videl posunout se vic nahoru.do oblasti runy kenaz … jeste premyslim, o dalsi verzi kde lucerna uplne zmizi. odejde do dalky
  a tim necha cele okno jen pro zpravu mindfullness.“*
- B: *„Open the reading bude taky viditelne a umistene stejne jako A nelibi se mi jak se obe okna posouvaji kdy se otevre sfera.“*
- W-36 (prosvitnutí) *„ano“* · W-37 (deník) *„ano“* · W-34 prázdná runa *„se teprve budeme zabivat“* · W-35 hlas *„pokud je to staticke da se to udelat pokud ne musi se to napred spocitat“* (spočítáno v kartě, Missing 3)

**Čtvrté kolo, owner 2026-12-30:** *„co kdyby se lucerna amenila na zlaty prozek? pouzivame ten prouizek uz nekde jinde. jako by se lucerna rozlila do svetla. spis rychleji nez pomalu. zhoupne se a uz se
presunuje do horni pozice, mizi a meni se na svetelny prouzek. cca na sirku textu?“* · *„zrcadlo. ukaz mi zalozni hladina. jeste rozhodnu ktere pouzijeme.“*
Proužek = linka u měsíců v deníku (`.j-month`), 264 px; lucerna je nahoře za 1,8 s, proužek celý za 2,4 s, první věta hned po něm. Hladina je beze změny z `2026-12-28-prostredi-v4`, vedle ní rub kamene;
přepínač ukáže i Norns a The Cross. Končí také linkou nahoře, takže hladina a proužek by dvě různé obrazovky zakončily skoro stejně.

**Páté kolo, owner 2026-12-30:** *„1. prouzek. nejlepsi.“* · *„2. zrcadlo. ty co padaji do vody jsi udelal znova a pritom uz je mame hotove. vidim ze runy nepadaji do vody jako obrazec spreadu ale vedle sebe. najdi tu predchozi verzy.“* ·
*„3. stejny prouzek je i v zrcadle hladina a mel by byt i na podobne pozici.“*
Lucerna 2 = proužek (verze 1 a 2 z náhledu pryč, jsou v historii `7a5bed1`). Hladina, kde kameny dopadnou do tvaru výkladu, je z `27a29c6` (2026-12-29 11:21); `stranka.py` si ji čte přímo z gitu. Pád v jedné řadě přišel až
v `5e4ca3c` podle slov „runy byt viditelne od zacatku u spreadu v jedne linii a padat polameji“, proto je vedle i spojení obojího: od začátku v řadě, padají pomaleji, dopadnou do tvaru.
Změřeno u všech pěti výkladů: linka hladiny i proužek Lucerny 2 leží 130 px od horního okraje telefonu a jsou široké 264 px; míst dopadu je 1, 3, 5, 7 a 9.

**Rozhodnutí, owner 2026-12-30:** *„ok maji byt viditelne, ale padat do vody v obrzu spreadu.“* · *„zatim nechavame rub kamene. zaloha je pripravena.“*
Zrcadlo = rub kamene; v záloze hladina, kde jsou kameny vidět od začátku v řadě a dopadnou do tvaru výkladu. Verze, kde kameny přilétnou shora, je z náhledu pryč (historie `9616033`).

**Z appky převzato, nic nového:** LET THE RUNES DECIDE (`.btn-random`, `random_btn`), plné zlaté tlačítko a jeho zamčená podoba (`.btn-full`, `.3`), ztlumení ostatních po výběru (`.vybrano`), světlo, které
běží a zpomaluje (`drawRandomRune`, kratší, protože sféry jsou tři), cena (`spread_cost`), WHAT STAYED WITH YOU, *One line is enough.*, SAVE, řádky, záložky a výběr v deníku. Nová jsou jen slova OPEN THE READING.

**Sféry:** druhé ťuknutí výběr zruší; bez výběru zůstává zlaté tlačítko zamčené. Vyřazeno: C (tarotová karta s kresbou, 68 kreseb), čtvrtá volba „The Whole Rune“, LET RÚNAR CHOOSE.
Zlaté tlačítko je poslední, stejně jako na obrazovce tahu.

**Šesté kolo, owner 2026-12-30:** *„pouzijeme hladinu. krasne se hodi k ostatnim pro jeji zlaty prouzek. musime ale zkontrolovat ze sila prouzku, delka , intenzita svetla je stejna. at se nam to nerozchazi? vidim
ze podobny prouzek pouzivame v deniku s mesicem uprostred. kde jeste by jsme to mohli pouzit?“*
Zrcadlo = hladina, rub kamene je záloha. Proužek má jednu definici ve stylu; změřeno v prohlížeči, Zrcadlo i Lucerna 2 stejně: 1 px, 264 px, jas .75, záře .3 (69 px), 130 px od horního okraje. Měsíc v dnešní appce je 328 px a .55;
v náhledu je sjednocený, bez záře. Návrh dalších míst (oddíl 7, W-44): The Mirror a The Lantern v otevřeném záznamu deníku, jména run ve výkladu, krátká čárka v Kolekci.

**Sedmé kolo, owner 2026-12-30:** *„ano, dej proužek na všechna tři místa a srovnej měsíc. k textu. kde je nadpis centrolavnu doprostred. to plati i pro runy centrovane do prostred, v deniku je runa zarovnana
v levo take text zustane v levo.“* Proužek je v deníku, ve výkladu i v Kolekci (oddíl 7), text pod vystředěnou runou nebo nadpisem je na střed ve všech náhledech. Vlevo zůstaly řádky deníku, poznámka a panel návodu.
Svíčka vpravo by posunula osu textu proti runě, proto má text stejný okraj i vlevo; čtení má pak 11 řádků místo 8. Ležící svíčku nad textem owner 2026-12-30 odmítl: *„svicku chci vedle textu“* (W-45). Od 2026-12-31 ukazuje oddíl 8 hlas jako světlo na proužku nad textem (W-46), text má celou šířku; svíčka je v záloze. Změřeno v živé appce na šířce 375 px, čtyři runy: dnes text 293 px a osa 25 px vlevo od kamene (IS 48 řádků, EN 42); u kraje 295 px, osa 0, IS 48 a EN 41 řádků, mezera mezi textem a svíčkou 11 px; stejný okraj z obou stran bez posunu svíčky 243 px, IS 59 a EN 51 řádků.
Dnešní appka, kde je runa na střed a text vlevo: čtení i výklady, Kolekce, životní runa, runa dne, otevřený záznam deníku; web: 50 stránek run.

**B (záloha):** věta vybrané sféry má pod názvy pevné místo, takže se nic neposune; tlačítka a cena stojí na pixel stejně jako v A.

**Lucerna 2:** lucerna z Lucerny 1 se zhoupne a jedním pohybem se vzdálí tam, kde na jiných obrazovkách stojí kámen runy; tam zůstane v poloviční velikosti. Druhá verze: odejde do dálky a zmizí. Světlo má jen své vlastní. Texty přicházejí po jednom, bez světýlek, plamene a čáry. Ťuknutí ukáže vše hned.

**Rub kamene (záloha):** při otočení na okamžik prosvitne znak runy převráceně a zhasne dřív, než přijde text. Proč jen na okamžik: převrácená runa se jinde čte jako
obrácená a Rúnar obrácené runy nepoužívá (D 2026-12-29 (1)). U souměrných run (Gebo, Isa, Ingwaz, Dagaz) převrácení vidět není.

**Deník:** Zrcadlo a Lucerna pod čtením, pak poznámka. Do dnešního výběru přibyly dvě volby, The Mirror a The Lantern: seznam pak u každého čtení ukáže jen tu jednu větu.

**Změřeno** v prohlížeči (telefon 360 × 720, EN): A se vejde celé bez posouvání s datem i s *read before*; výběr sféry neposune nic v A ani v B; lucerna končí 130 px od horního okraje, střed kamene je na 131; text Lucerny 2 se nekryje s lucernou ani s poznámkou; prosvitnutí zhasne, než je text čitelný;
‹ BACK vrací z Lucerny, Zrcadla i záznamu; 0 chyb v konzoli. Neměřeno: islandština, největší písmo, skutečný telefon.
