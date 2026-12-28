# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-26 (1) — Návrh celé appky schválen (dvě hustoty textu, barvy podle významu, „Aa“); strom života z appky pryč

- **Rozhodl:** owner 2026-12-26 (rozhodnutí): *„dobre je to. schvaluju s pripominkama.“* (W-10) · *„strom muzeme ted odstanit z apky. ted s nim vubec nepocitam. mozna se vrati v budoucnu.“*
- **Co:** platí `docs/nahledy/2026-12-26-cela-appka/` (styly `navrh.css`, meze `README.md`). Strom se vypne jedním vypínačem (`treeVisibleFor` v `v2/runar-tree.js`), kód zůstává; dnes ho vidí jen admin, testerům se nic nezmění.
- **Připomínky:** uvítací zpráva v horní liště potřebuje místo → „Aa“ ven z lišty, vpravo vedle šipky; tlačítko runy dne po vytažení zmizí (hlášení 68d0ea5b); místo šipky dolů pohyb do stran a malá šipka s nabídkou pod horní lištou (čeká na W-11).
- **Změřeno:** islandský pozdrav `greet_again` se na 360 a 390 px dnes nevejde, appka ho proto neukáže; vejde se, když na tu chvíli zmizí nápis RÚNAR.
- **Nosič:** `docs/nahledy/2026-12-26-pohyb-do-stran.html` a `docs/nahledy/2026-12-26-pohyb-do-stran/README.md`. Nasazuje se až celek, appka a hned web (2026-12-25 (7)).
- Affected doc(s): `docs/stav/CODE-web.md`, `RUNAR_BACKLOG.md`.

## 2026-12-26 (2) — Pohyb do stran místo dolů, malá šipka s nabídkou; na počítači se nabídka dá připnout

- **Rozhodl:** owner 2026-12-26 (rozhodnutí): *„10. ano.“* (W-11) · k přidaným věcem *„je vyborne“* · *„bez R Runar. zabira to misto a nerika nic navic“* · *„na pocitaci muzeme pridat pin … aby zustala porad rozbalena“* · hotové čtení zůstane i po odchodu: *„to je super!“*
- **Co:** Rúnar je vlastní obrazovka; šest obrazovek v kruhu bez konce. Šipka pod horní lištou, u ní název obrazovky a „Aa“ (*„zatim dobre. uvidime jak se osvedci“*). Nabídka má pět položek, k Rúnarovi vede posun a nápis RÚNAR v liště. Na počítači ‹ ›, nabídka v jednom řádku a připnutí; Rúnar se pod ní vejde celý.
- **Proč:** profil zůstane čistý, na všech obrazovkách zmizí dvě řady záložek; bez názvu u šipky by nebylo vidět, kde člověk je.
- **Nosič:** `docs/nahledy/2026-12-26-pohyb-do-stran/README.md` (jediné zadání pro appku); modely `docs/nahledy/2026-12-26-pohyb-do-stran.html` a `docs/nahledy/2026-12-26-pocitac.html`.
- Affected doc(s): `docs/stav/CODE-web.md`, `RUNAR_BACKLOG.md`.

## 2026-12-26 (3) — Na počítači Journal a Runes Collection vedle sebe; vzhled deníku se navrhne znovu

- **Rozhodl:** owner 2026-12-26 (rozhodnutí): *„ano, Journal a Runes Collection vedle sebe.“* (W-12) · k deníku (pokyn): *„vizualne je nejvice rozilny oproti ostatnim. co navrhujes? neni potreba to drzet jak je. zmenit se u nej muze vsechno.“*
- **Co:** od 1000 px seznam vlevo, text vpravo. Runes Collection se staví hned; Journal až s novým vzhledem (návrh čeká na W-13).
- **Proč:** na počítači je místo; vysvětlení runy se dnes otevírá až pod mřížkou. Deník ve starém vzhledu by se stavěl dvakrát.
- **Nosič:** `docs/nahledy/2026-12-26-pohyb-do-stran/README.md` (zadání pro appku), `docs/nahledy/2026-12-26-denik/README.md` (deník, návrh).
- Affected doc(s): `docs/stav/CODE-web.md`.

## 2026-12-26 (4) — Nový deník podle modelu: čtení a runa dne v jednom seznamu

- **Rozhodl:** owner 2026-12-26 (rozhodnutí): *„ano, schvaluju nový deník podle modelu.“* (W-13)
- **Co:** seznam kámen, jméno, datum a věta ✦ bez rámečků; čtení i runa dne spolu podle data s přepínačem; výběr runy kamenem místo tří polí; otevřené čtení jako obrazovka čtení, na počítači vpravo.
- **Proč:** deník se od ostatních obrazovek lišil nejvíc a dva oddělené deníky nutily hledat týž den dvakrát. Ruší ownerovo „jiný deník než runový“ z 2026-11-17.
- **Nosič:** `docs/nahledy/2026-12-26-denik/README.md` (zadání), model `docs/nahledy/2026-12-26-denik.html`.
- Affected doc(s): `docs/nahledy/2026-12-26-pohyb-do-stran/README.md`, `docs/stav/CODE-web.md`.

## 2026-12-26 (5) — Celý nový vzhled a pohyb appky postavený naráz; co se při stavbě rozhodlo

- **Rozhodl:** CODE-tune, technická volba; zadání schválil owner dřív (rozhodnutí 2026-12-25 (7), 2026-12-26 (1), (2), (3)).
- **Co navíc proti zadání:** fotka Rúnara na telefonu `100svh - 184px` místo 160 (s tlačítkem runy dne a třířádkovou větou přesahovala o 21 px na 640 px) · okno „Where to start“ letí do šipky, „How a reading works“ se rozsvítí, až člověk přijde na čtení · na počítači má Collection napoprvé otevřenou první runu, ať vpravo není prázdno · přepnutí jazyka mimo čtení vrátí formulář, když hotové čtení v novém jazyce není · při otevřeném „Aa“ zmizí i tlačítko hlášení (leželo přes DONE).
- **Deník, co zadání neříkalo:** Rune Seekerovi v ALL končí seznam jeho posledním čtením, i když starší runy dne má (jinak by to vypadalo, že starší čtení nejsou); všechny je má pod RUNE OF THE DAY a tam je výběr runy volný · na počítači je vpravo napoprvé nejnovější záznam · výběr runy najde i výklady, ve kterých byla · dokud server obnovuje přihlášení, deník mlčí místo „zatím žádná čtení“.
- **Past:** web `/heim` a `/kort` načítá `runar-reader.css` appky → pravidla obrazovek jen pod `.appka` (`<body>` appky); proužek `#hero-down` v `runar-utils.js` má už jen web.
- **Změnilo se:** přepnutí obrazovky nemaže rozdělané ani hotové čtení (do té doby `_resetReadingTab` při každém návratu); nové začíná START OVER.
- **Hranice:** setrvačnost prstu a krok zpět od okraje na iPhonu ověří jen skutečný telefon.
- **Nosič:** `scripts/verify_pohyb.js` (smoke ㋀, skutečné dotyky a klávesy) + 11 útoků; `scripts/verify_denik.js` (smoke ㋁, poznámky, návrat, limity) + 11 útoků; `verify_zaklad_produkce.js` a `verify_wts.js` převedené na nové obrazovky.
- Affected doc(s): `docs/projekt-mapa.md`, `kostra/KOSTRA.md` (strom), `v2/runar-privacy.html`, `docs/stav/CODE-tune.md`.

## 2026-12-26 (6) — Údržba 2026-12: co našla, proč to vzniklo, co to od teď hlídá

- **Rozhodl:** CODE-tune podle `RUNAR_UDRZBA.md`; owner 2026-12-24 (T-20, rozhodnutí): *„ano, týdně jen úklid, celá údržba jednou za měsíc“*. Čtení se neměnilo.
- **Server:** `resave` v `claude-proxy` uložil jakýkoli text přihlášeného jako jeho čtení, a to pak dostalo hlas i Asky → server neuložený text podepíše a zpátky přijme jen podepsaný. Placená režie hlasu běžela před brzdou kreditů → brzda napřed. ⚠️ Edge funkce NENASAZENÉ, čekají na ano ownera (T-25).
- **Appka:** hlas v deníku nešel po zavření a otevření pustit znovu · přepnutí jazyka uprostřed tvorby čtení text ztratilo (teď počká) · výpadek runy dne vypadal jako „netaženo“ · anglické bubliny u tlačítek v islandské appce.
- **Sliby:** zásady neuváděly, že text čtení jde i do OpenAI, e-maily před smazáním účtu, doručení přes Apple a záznam volání modelu; nápověda tvrdila, že hlas je pokaždé jiný. Export účtu nevydával runu dne s poznámkami a pět dalších tabulek.
- **Provoz:** zkouška obnovy 14. 12. selhala, protože zkušební projekt spal → budí si ho sama. Tři selhané zálohy = nepřipojený Google Drive, místní kopie byla.
- **Past:** kontrola hlasu v deníku chybu propouštěla, protože přehrávač zůstal v paměti z předchozího kroku → stav, který drží jiná pojistka, před krokem vyčistit.
- **Nosič:** `scripts/utils/export_uctu.js --test` (rychlé kontroly údržby) · `verify_hlas_ke_cteni.js` (1b, brzda), `verify_fronta_ucet.js`, `verify_hlas_appka.js` (E, G), `verify_denik.js` + 8 útoků · `obnova_db.js`.
- Affected doc(s): `docs/udrzba/2026-12.md`, `RUNAR_BACKLOG.md` („Údržba 2026-12“), `RUNAR_PRIVACY.md`, `docs/pravidla.md`, `docs/projekt-mapa.md`, `memory/`.

## 2026-12-26 (7) — Runes Collection podle modelu, stejná podoba runy všude; ‹ BACK stále vidět

- **Rozhodl:** owner 2026-12-26 (rozhodnutí): *„ano, schvaluju Runes Collection podle modelu, i všude jinde uprava pro back. chtel bych ho videt porad, primov levo vedle tady runes colletion, ale to ma platit i pro dalsi okna kde je to potreba“* (W-14)
- **Co:** je-li tématem runa, stojí velký kámen uprostřed a jméno pod ním (Kolekce, Life Rune, Rune of the Day); mřížky run bez rámečků; otevřená runa na celou obrazovku. ‹ BACK stojí v řádku se šipkou vlevo vedle názvu a zůstává vidět i po sjetí dolů, na každé hlubší obrazovce.
- **Proč:** zlatý rámeček a vlastní styl Kolekce neladily se zbytkem; návrat byl na každém místě jinde a po sjetí dolů zmizel.
- **Nosič:** `docs/nahledy/2026-12-26-kolekce/README.md` (zadání), model `docs/nahledy/2026-12-26-kolekce.html`. Zbytek sjednocení je návrh, čeká na W-15.
- Affected doc(s): `docs/stav/CODE-web.md`.

## 2026-12-27 (1) — Jednotný vzhled celé appky podle prohlídky, naráz s Runes Collection a ‹ BACK

- **Rozhodl:** owner 2026-12-27 (rozhodnutí): *„schvaluju.“* na otázku W-15 „Schvaluješ sjednocení celé appky podle bodů 1 a 3, aby se postavilo naráz s Runes Collection a ‹ BACK?“
- **Co:** velikosti kamenů, mřížky, tlačítka, „?“ v řádku, křížek v okně, nápověda a zásady podle tabulky v zadání; tlačítko zpět v telefonu udělá totéž co ‹ BACK; runa dne se táhne na obrazovce, ne v okně.
- **Proč:** prohlídka 33 stavů našla na stejných věcech různé velikosti, barvy a místa; po kouskách by se appka zase rozešla.
- **Nosič:** `docs/nahledy/2026-12-26-kolekce/README.md` (zadání) a `docs/nahledy/2026-12-26-jednotny-vzhled.html` (dnes a po úpravě).
- Affected doc(s): `docs/nahledy/2026-12-26-kolekce/README.md`, `docs/stav/CODE-web.md`.

## 2026-12-27 (2) — Jednotný vzhled, Runes Collection a ‹ BACK jsou v appce; co se při stavbě doplnilo

- **Rozhodl:** CODE-tune, technická volba; podobu schválil owner dřív (rozhodnutí 2026-12-26 (7), 2026-12-27 (1)).
- **Co:** kam ‹ BACK vede, říká jediné místo (`_hloubka()` v `v2/runar-pohyb.js`); hlouběji má historie prohlížeče o krok víc, takže zpět telefonu udělá totéž a appku nezavře. Je-li nahoře okno, zavře se napřed ono. Čtení, od kterého člověk odešel, zatímco se psalo, se po dopsání ukáže samo (je zaplacené) a BEGIN k němu vrátí, druhé nezačne. Runa v popisku tlačítka z appky odešla, má ji jen shrine.
- **Opraveno cestou:** po START OVER zůstával popis runy z minula a zapnuté tlačítko; po výpadku databáze zahodilo překreslení účtu rozdělaný tah runy dne.
- **Hranice:** gesto zpět na skutečném telefonu kontrola neumí, zkouší ho člověk. Web bere tytéž styly: devět stránek na telefonu i počítači změřeno beze změny, jen tlačítko tisku v `/kort/` je celé velkými písmeny.
- **Nosič:** `scripts/verify_zpet.js` (smoke ㋂) a útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/projekt-mapa.md`, `docs/stav/CODE-tune.md` — v témže commitu.

## 2026-12-27 (3) — Opravené `claude-proxy` a `elevenlabs-proxy` nasazené; e-mail testerům je jeden pro všechny

- **Rozhodl:** owner (T-25, souhlas): *„ano, nasaď claude-proxy a elevenlabs-proxy“*; (T-16, rozhodnutí): *„nech je tam ale priprav novy email.“*
- **Co:** `claude-proxy` v153 a `elevenlabs-proxy` v56 = HEAD (`nasazene_vs_repo.py`), `verify_jwt` false, bez přihlášení vrací 401. Končí poznámka NENASAZENÉ v 2026-12-26 (6).
- **E-mail:** oba koncepty přepsané tak, aby sedly i člověku bez účtu (kdo jsem, nová adresa a vzhled, přihlásit se adresou, na kterou přišel); příjemci beze změny. Odesílá owner.
- **Hranice:** ostatních 13 funkcí se od repa liší jen nepoužitou funkcí ve sdíleném `voice_ticket.ts` a komentáři; noční hlídání je proto dál hlásí (T-26). Čtení a hlas s přihlášeným účtem po nasazení nezkoušené.
- **Nosič:** `scripts/utils/nasazene_vs_repo.py` — porovná nasazené funkce s repem, každou noc i v hlídání provozu.
- Affected doc(s): `docs/stav/CODE-tune.md`.

## 2026-12-27 (4) — Nápověda je „?“ s pár slovy v řádku; tlačítko runy dne zůstává; mřížka run se vejde na každou obrazovku

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, T-27): *„takze kombinace 1 a 2. plus moje uprava.“*, *„zmizelo tlacitko … chci ho zpet. pak muze dojit hned k presmerovani na tab“*, *„text asi uz nemusi zlate blikat“*; mřížka, záložka při půlnoci a znění vět CODE-tune.
- **Co:** „?“ = je tu vysvětlení, po ťuknutí se na jeho místě ukáže pár slov (překryje „(optional)“), otevřená je jedna; šipka = rozbalí další obsah; „+“, papíry nápovědy a „?“ v horním řádku pryč. RUNE OF THE DAY je u Rúnara vždy a vede na záložku. Runes Collection má uvítání. Text se nerozsvěcí, rámeček tlačítka ano.
- **Proč tlačítko zmizelo:** den se ověřoval jen při přihlášení, appka otevřená přes půlnoc držela včerejší „už taženo“ (zopakováno pokusem). Teď se ověří při každém návratu do appky a před tahem.
- **Mřížka:** `mrizkaVejdi` spočítá velikost kamene z výšky, která je opravdu vidět (100svh, tedy i s lištami prohlížeče), při otočení znovu; pod 40 px schová islandský význam pod jménem, tlačítko pod runami drží u spodního okraje. Dřív chybělo na 375×647 103 px, na 375×553 197 px.
- **Hranice:** změřeno v Chromu na 14 velikostech EN i IS, ne na skutečném iPhonu. U tří islandských obratů korpus neodpověděl; mluvnici potvrdil GreynirCorrect.
- **Nosič:** `scripts/verify_pohyb.js` (půlnoc, mřížka) · `scripts/verify_zpet.js`, `scripts/verify_citelnost.js` („?“) · `scripts/verify_zaklad_produkce.js` („+“ se nevrátí) · `scripts/verify_wts.js` (text nebliká) · útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/projekt-mapa.md`, `docs/stav/CODE-tune.md`, `docs/nahledy/2026-12-27-napoveda/README.md` — v témže commitu.

## 2026-12-27 (5) — Otevřená runa v Runes Collection: sousední runy nahoře jako stojan

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, W-16): *„ano, schvaluju stojan s runami nahoře.“*
- **Co:** vedle velké vybrané runy stojí menší sousedé; tah po kamenech otáčí, ťuknutí vybere, pořadí jde dokola. Řádek se sousedy pod textem zmizí. Tah jinde na obrazovce dál mění záložku.
- **Proč:** sousední runy byly až pod textem, kde je člověk nevidí. Celý kruh 25 run ne: kameny 25 px jsou na prst malé a kruh odsune text; všechny runy ukazuje mřížka.
- **Nosič:** `docs/nahledy/2026-12-27-stojan/README.md` (zadání), model `docs/nahledy/2026-12-27-stojan.html`.
- Affected doc(s): `docs/nahledy/2026-12-27-stojan/README.md`, `docs/stav/CODE-web.md`.

## 2026-12-27 (6) — Zbylých 13 serverových funkcí nasazeno; produkce = repo

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, T-26): *„ano, nasaď i těch 13 funkcí.“*
- **Co:** všechny funkce kromě `claude-proxy` a `elevenlabs-proxy`; lišily se jen nepoužitým `textUlozeni` ve `_shared/voice_ticket.ts` a komentáři. Po nasazení stažené a shodné, bez přihlášení odmítají, `verify_jwt` beze změny.
- **Nosič:** `scripts/utils/nasazene_vs_repo.py --provoz` (noční porovnání).
- Affected doc(s): `docs/stav/CODE-tune.md` — v témže commitu.

## 2026-12-27 (7) — Stojan run je v appce

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, W-16): *„ano, schvaluju stojan s runami nahoře.“* Provádí 2026-12-27 (5).
- **Co:** `_stojanPostav` a další `_stojan*` v `v2/runar-app.js`; řádek se sousedy pod textem v Kolekci zrušen. Jméno a významy se mění během otáčení, text a hlas po ustálení (změřeno 0,58 s). Hlavička drží výšku nejdelší runy, ať text neskáče. Návštěvník točí jen odemčených pět. ‹ BACK vede z každé runy do mřížky.
- **Hranice:** ověřeno v Chromu se simulovaným prstem (360, 390 a 1280 px, EN i IS), ne na skutečném telefonu.
- **Nosič:** `scripts/verify_zpet.js` (tah, ťuknutí, šipka, skok textu, návštěvník), `scripts/verify_coll_shape.js`, útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/stav/CODE-tune.md`.

## 2026-12-27 (8) — Appka jde ven jednou denně ve 20:00, vážná chyba hned

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, odpověď na T-28): *„spis si myslim, ze to ma byt ano, ale kdyz bude oprav vic tak at toho zase neni extremne moc..“* Mění 2026-12-23 (1).
- **Co:** GitHub nahrává appku denně ve 20:00 místo po každém pushi. Hned jde jen commit se značkou `[ihned: důvod]` (přihlášení, čtení, ztráta dat, peníze). Push se nezastavuje: větev je společná a stála by i práce mimo appku.
- **Hranice:** nad 8 čekajících verzí hook řekne, ať další změny počkají na příští den (běžný den 3–5, 2026-12-26 jich bylo 11); nezastaví je.
- **Nosič:** `.github/workflows/appka-cloudflare.yml` · `verze_appky()` v `hooks/pre-push.py`.
- Affected doc(s): `memory/push-jednou-na-ukol.md`, hlavička `scripts/appka_nasad.py` — v témže commitu.

## 2026-12-27 (9) — Zkouška odolnosti s přihlášeným účtem: databáze drží, server měl čtyři cesty kolem ochran

- **Rozhodl:** owner 2026-12-27 (rozhodnutí): *„t-19 ano“*. Databáze na Runar Testing (jen schéma, žádná data lidí), server na skutečném kódu s falešným modelem a databází; produkce se nezkoušela.
- **Co:** přihlášený si uměl brát odpovědi modelu zdarma a dokola (rozbitý zápis čtení, prázdná životní runa, Ask se stejným číslem) a hádat dárkové kódy bez omezení. V záznamech provozu po tom není stopa. Opraveno. Texty z prohlížeče neměly strop délky: `sql/2026-12-27_stropy_delky.sql` (spouští owner).
- **Hranice:** nezkoušelo se přihlášení samotné, soubory ve Storage, ostatní serverové funkce ani web. Není to potvrzení, že další díra nezbyla.
- **Nosič:** `scripts/verify_server_podvrh.js` (smoke ㊤, 7 útoků) · `scripts/utils/zkouska_odolnosti.js` (měsíční údržba, sebezkouška `--dira`).
- Affected doc(s): `docs/eval/2026-12-22-bezpecnost/README.md`, `RUNAR_UDRZBA.md` — v témže commitu.

## 2026-12-27 (10) — Hlas v appce od 23. 12. nehrál; rámeček životní runy nad čtením pryč

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, hlášení a1c0f651): *„Rámeček s zivotni runou můžeme schovat. Nebude potřeba.“* Hlas je vada (hlášení 5e52b27a, příčinu našla CODE-web).
- **Co:** appka převáděla nový hlas přes `fetch()` adresy `data:`, a tu bezpečnostní hlavička ostré adresy zakazuje. Teď ho rozloží sama (`hlasBlob`), hlavička se nemění. Týkalo se to dvou ownerových hlasů. Rámeček nad jednou runou i výklady je smazaný, životní runa zůstává v Asku. Islandská věta na úvodu podle testerky: „legðu það til hliðar“.
- **Proč to neprošlo dřív kontrolou:** kontroly pouštěly appku bez hlaviček ostré adresy.
- **Nosič:** `scripts/utils/hlavicky_appky.js`, čtou ho `verify_hlas_appka.js` (tři cesty hlasu) a `verify_prihlaseni_drzi.js`.
- Affected doc(s): žádný — chování žádný živý doc nepopisoval.

## 2026-12-27 (11) — Vybraná runa před čtením, věty u životní runy a čtení na stejném pozadí jako ostatní stránky

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, W-17 a W-18): *„ano, schvaluju vybranou runu i věty u životní runy“* a k pozadí čtení: *„chci ho stejne jako ho maji ostatni stranky.“*
- **Co:** vybraná runa je větší a ostatní kameny ztmavnou, po výběru drží u okraje HEAR RÚNAR SPEAK. Původ životní runy je pod „?“, jméno má jednu větu za čarou. Text čtení nemá vlastní tmavší podklad, ani ve výkladech a v deníku.
- **Proč:** označená runa se poznala jen podle slabé záře. Podklad pod čtením zbyl při sjednocení vzhledu jako jediný: Life Rune, Kolekce i runa dne ho nemají.
- **Nosič:** `docs/nahledy/2026-12-27-hlaseni/README.md` (zadání), náhled `docs/nahledy/2026-12-27-hlaseni.html`.
- Affected doc(s): `docs/nahledy/2026-12-27-hlaseni/README.md`, `docs/stav/CODE-web.md`.

## 2026-12-27 (12) — Úvodní věta zkrácená; doslovné překlady v islandštině hledá slepý korektor, ne GPT API

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, W-19): *„ano, schvaluju zkrácení úvodní věty v obou jazycích“* a (pokyn) *„to muzes zkontrolovat tady nepotrebujes volat GPT API ne?“*
- **Co:** „Draw when you are ready. There is no wrong moment.“ / „Dragðu þegar þér hentar. Engin stund er röng.“ Třetí krok kontroly IS je subagent, který dostane jen věty a mezi nimi známé chyby.
- **Proč:** věta „settu það niður“ (doslovný překlad z května) prošla v říjnu gramatickou kontrolou. `is-gpt-check.py` idiomy nepozná (má to v hlavičce) a klíč vypršel. Slepý korektor našel všechny 4 nastražené chyby, jedinou jistě správnou větu nechal být a vytkl dvě nové věty W-18.
- **Hranice:** jedno kolo na 18 větách, korektor je týž model jako autor; o nálezu rozhoduje korpus.
- **Nosič:** `docs/pravidla.md` §2, krok 3.
- Affected doc(s): `docs/pravidla.md`, `docs/nahledy/2026-12-27-hlaseni/README.md`, `docs/stav/CODE-web.md`.

## 2026-12-27 (13) — Heslo záloh není v příkazové řádce; heslo zůstává stejné

- **Rozhodl:** owner 2026-12-27 (rozhodnutí, W-20): *„ano, uprav zálohování a heslo nech stejné“*
- **Co:** 7z dostává heslo vstupem, ne argumentem, a to ve všech šesti skriptech, které archivy balí nebo otevírají. Po zabalení se nově ověří i to, že bez hesla archiv otevřít nejde.
- **Proč:** příkazovou řádku vidí každý program téhož uživatele; 2026-11-23 se tak heslo dostalo do přepisu session. Neměnit ho: starší archivy by dál otevřelo jen to dnešní.
- **Hranice:** heslo dál stojí v pěti přepisech konverzací; ty jsou jen na ownerově počítači (kde leží i soubor s heslem) a v šifrované záloze. V repu není.
- **Nosič:** `scripts/utils/sedmz.js`, jeho `--test` ve smoke ㊊ shodí každý skript, který by heslo dal do příkazu.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka uzavřena), `docs/stav/CODE-web.md`.

## 2026-12-28 (1) — Když hlídač nestihne odpovědět nebo spadne, session se to dozví; spadlý hlídač placeného API skripty nepustí

- **Rozhodl:** owner 2026-12-28 (pokyn): *„obvjevili jsme spoustu der a chtel bcyh aby jsi se koukal po dalsi a opravil je“*, *„pokračuj v hledání dalších děr a oprav je“*.
- **Proč:** za 14 dní hook 294× nestihl limit a 11× skončil chybou; krok pokaždé proběhl bez kontroly a zapsané to bylo jen v přepisu. Dělo se to při nedostatku paměti; od restartu 2026-12-28 00:37 ani jednou.
- **Co:** další ownerova zpráva přinese session počet a seznam kroků bez kontroly. Pád hlídače API znamenal „pusť dál“, teď zastaví příkazy, které umějí volat ven. Archiv rozhodnutí odsune i záznamy mladší 7 dní, když se soubor nevejde pod strop.
- **Hranice:** vypršení hlídače API Claude Code dál pustí (zastavit to neumí), session se to jen dozví. Kroky podagentů se nehlásí.
- **Nosič:** `hooks/claude/_bez_kontroly.py`, 5 případů ve `scripts/verify_hooky_claude.py`, útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/pravidla.md` (§30) — v tomtéž commitu.

## 2026-12-28 (2) — Samotesty, které nikdo nepouštěl, běží při každém odeslání; selhaná záloha konverzací pošle e-mail

- **Rozhodl:** owner 2026-12-28 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Proč:** samotesty zálohy konverzací, mazání osobních údajů, hesla databáze a další existovaly, ale nic je nespouštělo. Selhaná záloha konverzací zůstala jen v logu na počítači (zatím neselhala ani jednou).
- **Co:** kontrola si nespouštěné samotesty najde sama a pustí je (32, všechny prošly). Záloha konverzací hlásí výsledek do `ops_events` (`talks_backup`), hlídání provozu se ozve po selhání nebo po 50 h ticha.
- **Hranice:** úloha, která se neozvala ještě nikdy, se nehlásí jako chyba, jen „no run yet“ v ranním souhrnu.
- **Nosič:** `scripts/verify_samotesty.py` (smoke ㊥), registr BEHY v `supabase/functions/_shared/ops_souhrn.ts`, útok v `scripts/protipriklady.py`.
- Affected doc(s): žádný.

## 2026-12-28 (3) — Supabase Pro už teď, tři měsíce z kreditu 75 $

- **Rozhodl:** owner 2026-12-28 (rozhodnutí, W-21): *„ano, využijeme nabídku supabase.“* Mění načasování z 2026-10-15 (2) („dokud se neprodává“), plán sám ne.
- **Co:** kredit se uplatní do 2026-12-31 pro organizaci Agndofa, pak Pro. Strop útraty zůstane zapnutý, výkon se přepne na Micro (v ceně). Testovací projekt je v jiné organizaci a zůstává zdarma.
- **Proč:** nabídka končí 31. 12. a na později ji schovat nejde. Hned přinese denní zálohy mimo ownerův počítač a appku, která se po přetažení přenosu nezastaví (odklad na Free vypršel).
- **Hranice:** kredit platí 93 dní od uplatnění a čtvrtá platba (kolem 2027-03-28) jde z karty → v půlce března 2027 rozhodnout, jestli Pro zůstane. Podmínky kódu známe jen z e-mailu. Noční záloha běží dál.
- **Nosič:** připomínka v `docs/stav/CODE-web.md`; zálohy u Supabase ukáže `supabase backups list`.
- Affected doc(s): `RUNAR_BACKLOG.md` (plán infrastruktury, krok 2), `docs/stav/CODE-web.md`; `RUNAR_PRICING.md` až po přepnutí.

## 2026-12-28 (4) — Klíč nebo heslo do veřejného repa nejde commitnout; hlídání provozu a večerní nahrání appky mají vlastního hlídače

- **Rozhodl:** owner 2026-12-28 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Nález:** v historii veřejného repa je od 2026-05-09 (`index.html`, 90206f3) tajný klíč Supabase. Neplatí: projekt má jediný tajný klíč, založený 2026-11-01, a je jiný. Kdy přesně starý skončil, z CLI zjistit nejde. Prověrka z 2026-10-10 tenhle tvar nehledala, prověrka z 2026-12-22 četla jen současné soubory.
- **Co:** commit s klíčem (11 tvarů) nebo s hodnotou z `~/.claude/runar-*.txt` se zastaví, hodnota se nevypíše. Noční záloha ověří, že odešel ranní souhrn ops-watch; když ne, řekne to hook každé session (e-mail v tu chvíli nemusí chodit). Zmizelé nebo vyměněné heslo záloh zálohu zastaví nahlas, dřív si potichu vyrobila nové a staré archivy by nikdo neotevřel. Noční porovnání nasazení pozná i appku starší než verze z posledních 20:00.
- **Hranice:** klíč rozdělený na kusy nebo v binárním souboru kontrola nepozná. Historie se nepřepisuje, mrtvý klíč nikomu neškodí.
- **Nosič:** `scripts/verify_tajemstvi.js` (`hooks/pre-commit.py`, smoke), `hlidkaZije` a `heslo` ve `scripts/utils/zaloha_db.js`, `appka_vada` ve `scripts/utils/nasazene_vs_repo.py`, `hooks/claude/_bez_kontroly.py`; útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/eval/2026-12-22-bezpecnost/README.md`.

## 2026-12-28 (5) — Útoky na kontroly běží souběžně, výsledky se neztrácejí a vadný push je nepouští

- **Rozhodl:** owner 2026-12-28 (pokyn): *„optimalizace celeho systemu je vice nez zadana!“*
- **Proč:** dva běhy naráz si přepisovaly seznam hotových útoků (21 zmizelo); další odeslání je zkoušelo znovu po jednom, asi čtvrt hodiny, a drželo frontu všem. Dělal to i push, který už měl jinou kontrolu červenou.
- **Co:** výsledky se k seznamu přidávají pod zámkem; víc než 5 útoků běží po dávkách ve 4 kopiích naráz, útok bez výsledku je chyba. Když ve smoke už něco selhalo, útoky počkají na opravený běh.
- **Prohlížeče:** útoky puštěné mimo smoke jdou taky frontou (nejvýš dva naráz). Předtím ji obcházely a dopoledne po nich zbylo přes 40 profilů, které ESET zamkl; po opravě 455 útoků a žádný nový.
- **Hranice:** žádný útok se nevynechal, jen odložil; push s červenou kontrolou neprojde ani tak.
- **Nosič:** `scripts/protipriklady.py` (`--test-cache` pouští `scripts/verify_samotesty.py`), `smoke.py`.
- Affected doc(s): žádný.

## 2026-12-28 (6) — Deník: runa se vybírá slovy, pero pryč, poznámka má jeden řádek; svíčka v Kolekci svisle

- **Rozhodl:** owner 2026-12-28 (hlášení z appky, rozhodnutí): ff8a031d, 83f03805, 875277ca, 2d17a6ed, d9c50090. Podobu výběru zvolil CODE-tune.
- **Co:** místo prázdného kamene je pod přepínačem řádek ALL RUNES ⌄; po výběru ukazuje kámen, jméno runy, oblast a křížek na zrušení. Vybraná runa se zvětší a rozzáří jako při tahu, ostatní ztmavnou. Čára s perem u nadpisu měsíce zmizela. Obě pole u runy dne začínají jedním řádkem a rostou s textem. Hlas v Kolekci má svislou svíčku vedle textu jako runa dne.
- **Proč:** prázdný kámen vypadal jako runa Blank a neříkal, co dělá. Mění výběr kamenem z 2026-12-26 (4) a ležatou svíčku Kolekce z 2026-10-29 (3).
- **Hranice:** naležato zůstává svíčka ve čtení a v otevřeném záznamu deníku (otázka T-34).
- **Nosič:** `scripts/verify_denik.js`, `scripts/verify_zpet.js`, `scripts/verify_citelnost.js`; svíčku runy dne i Kolekce skládá jedna funkce `svickaSvisleHtml` (`v2/runar-svicka.js`).
- Affected doc(s): `docs/projekt-mapa.md`, `docs/nahledy/2026-12-26-denik/README.md`.

## 2026-12-28 (7) — Kolekce: runa vystoupí z mřížky a vrátí se; poznámku jde psát i ke čtení

- **Rozhodl:** owner 2026-12-28 (rozhodnutí): *„kolekce 3. nejlepsi!“* (T-36) a *„10. chtel jsem ke cteni.“* (T-35).
- **Kolekce:** na telefonu se ťuknutá runa rozzáří, vyletí na místo velkého kamene a text se rozsvítí (0,66 s). ‹ BACK ji vrátí do mřížky k runě, u které člověk skončil, a ta krátce zasvítí; je-li mimo obrazovku, mřížka se k ní posune. Obrazovka se přepíná hned jako dřív, let je jen kresba nad ní a ťuknutí ho utne. Při omezeném pohybu a na počítači (mřížka i popis vedle sebe) bez letu.
- **Poznámka:** otevřené čtení v deníku má táž dvě pole jako runa dne (co zůstalo, od druhého dne i ohlédnutí). Vlastní věta je pak v seznamu místo věty ze čtení. Zapisuje se jen to, co databáze potvrdí; když nic nezapíše, text v poli zůstane.
- **Díra nalezená cestou:** `readings` měla plošné právo zápisu pro přihlášené i nepřihlášené a držela ji jen chybějící řádková pravidla. Samotné přidání pravidla by člověku dovolilo přepsat text i cenu svého čtení (ověřeno na zkušební databázi). SQL proto práva napřed odebere a vrátí jen dva sloupce poznámek.
- **Hranice:** dokud owner SQL nepustí, deník se načte bez poznámek a pole u čtení se neukážou.
- **Nosič:** `scripts/verify_zpet.js`, `scripts/verify_denik.js`, `scripts/verify_write_surface.js`, útoky v `scripts/protipriklady.py`; SQL `sql/2026-12-28_poznamka_ke_cteni.sql`.
- Affected doc(s): `RUNAR_PRIVACY.md`, `v2/runar-privacy.html`, `RUNAR_BACKLOG.md`.
