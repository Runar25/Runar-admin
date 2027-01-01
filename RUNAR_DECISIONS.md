# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-31 (1) — Hlas v dnešní appce je světlo na zlatém proužku; svíčka je v záloze

- **Rozhodl:** owner 2026-12-31 (rozhodnutí): *„svetlo 1. jako hlas … oistatni v zaloze“* · *„ano, SEE THE REFLECTION a světlo i do dnešní appky“*. Uzavírá T-34 (svíčka svisle i do čtení a deníku).
- **Co:** jeden přehrávač všude (čtení, runa dne, Kolekce, deník, návod): v klidu nota uprostřed čáry, za hlasu nota vlevo a po čáře jde světlo; text má celou šířku. Hlas začne hned, svíčka se napřed až 1,4 s zapalovala.
- **Náš návrh, owner ho ještě neviděl:** čára zůstává za hlasu na očích (nad textem nahoře, pod čtením a v deníku dole), při čekání na hlas světlo u noty dýchá, čas a délka se nepíšou (T-51 až T-53).
- **Záloha:** svíčka celá v gitu, `git show 87594fd:v2/runar-svicka.js` a `v2/runar-reader.css` tamtéž.
- **Nosič:** `scripts/verify_svicka.js` (osa, místo, na očích), `scripts/verify_telefon.js` (čekání, posun, zamčená obrazovka), útoky v `scripts/protipriklady.py`. Skutečný telefon nezkoušen.
- Affected doc(s): `docs/projekt-mapa.md`, `docs/stav/CODE-tune.md`.

## 2026-12-31 (2) — Hlas nikde v rámečku; hlas se po návratu z druhého jazyka neztratí; výpadek není „přihlášení vypršelo“

- **Rozhodl:** owner 2026-12-31 (pokyn): *„nechci nikde zvuk v zvlastnim ramecku. ani poziice neni dobre zvola. nevidim poradne pro co to je.“* a *„pokračuj v hledání dalších děr a oprav je“*.
- **Hlas:** přehrávač ve čtení je bez rámečku. Podoba vybraná z náhledu `docs/nahledy/2026-12-31-hlas-misto-a-podoba.html` (T-51 až T-53), owner: *„prehravac muze zustat nahore, bez text. mit svoje vyhranene misto na ktere se pripne … nebume byt prusvitne“*, *„jen kolik zbyva ale presne za carou. vycetrovane stred cisel na caru“*. Tedy: vlastní místo pod runou, při rolování připnutý pod lištou, neprůhledný a bez slov; při čekání světlo u noty dýchá; zbývající čas na konci čáry, střed číslic na čáře. Tlačítko: ownerovi se líbí nota a slova hned pod runou (T-55 B, *„pokud chce hlas hned to vidi pokud chce jen text scrooluje dolu“*). Jeho nápad na přehrávač: *„vysuvny z listy … kliknes na notu a otevre se prehravac. uplne v pravo krizek na zavreni“*. Náš návrh podle něj na všech obrazovkách: `docs/nahledy/2026-12-31-hlas-pruh-z-listy.html` (T-56); po potvrzení se postaví naráz.
- **Návrat k hlasu:** kdo během čekání přepnul jazyk a vrátil se, viděl vypnuté „RÚNAR HAS SPOKEN“, i když hlas neslyšel. Hlas teď zůstává u svého čtení. V runě dne (admin) hlas starého textu nehraje přes nový.
- **Výpadky:** když neodpoví databáze nebo přihlašovací služba, hlas, dárkový kód, zpráva Rúnarovi a smazání účtu to řeknou jako výpadek (503), ne „příliš mnoho pokusů“ nebo „přihlášení vypršelo“. Společné pravidlo `_shared/prihlaseni.ts`; čtení to umělo od 2026-12-30 (3).
- **Přelom roku:** zkontrolovaný (měsíční čtení, runa dne, sváteční obrazy, večerní vydání), nic neopravováno. Hlídač smazaných zpráv by se spletl jen 31. srpna, opraveno.
- **Nosič:** `scripts/verify_cesty_cteni.js` (M), (O), `scripts/verify_server_podvrh.js`, devět útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `docs/stav/CODE-tune.md`, `RUNAR_BACKLOG.md`.

## 2026-12-31 (3) — Přehrávač se vysouvá z lišty, nota pod runou stojí pořád

- **Rozhodl:** owner 2026-12-31 (rozhodnutí, T-56): *„ano, postav pruh z lišty a notu pod runou. nevim jestli neni lepsi mizejici notu nechat kde je. prijde mi zbytecne aby mizela a zase se objevovala.“*
- **Co:** ve čtení, výkladech, runě dne, Kolekci a deníku stojí nota a slova pod runou nad textem a za hlasu se nemění. Přehrávač vyjede pod lištou: nota (pauza), čára, zbývající čas, křížek úplně vpravo; po dohrání se zasune sám. Návod a BEFORE WE BEGIN mají přehrávač v panelu.
- **Naše volby:** hlas po načtení začne sám (ve čtení do té doby čekal na druhé ťuknutí). Kdo při čekání dá křížek nebo odejde, tomu nezačne a pustí si ho notou. V Kolekci se Rúnarova slova rozvinou pod notou, popis runy zůstane pod nimi. Čtený řádek při zasunutí pruhu neuskočí.
- **Slova při čekání:** *RÚNAR GATHERS HIS VOICE…* (stálo v náhledu) a *RÚNAR TEKUR TIL MÁLS…* místo „RÚNAR IS SPEAKING…“, které svítilo, i když ještě mlčel.
- **Hranice:** iPhone smí hlas, který dorazil až po ťuknutí, odmítnout; pak zůstane pruh venku, světlo u noty blikne a stačí ťuknout. Skutečný telefon nezkoušen.
- **Nosič:** `scripts/verify_svicka.js` (nota, pruh, čas, křížek), `verify_telefon.js`, `verify_vyznam_runy.js` (H), útoky v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `docs/projekt-mapa.md`, `docs/stav/CODE-tune.md`, `docs/nahledy/2026-12-31-hlas-misto-a-podoba/README.md`.

## 2026-12-31 (4) — Telefon na šířku, vypršelé přihlášení mimo čtení a falešné potvrzení registrace

- **Rozhodl:** owner 2026-12-31 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Telefon na šířku:** citát ležel přes Rúnarovo jméno, z fotky zbyl pruh a u výkladu s hlasem zůstalo na text 9 až 83 px. Rúnar teď stojí vlevo a text vpravo, vše bez rolování; za hlasu drží nahoře jen Norny, ostatní tvary odjedou s textem (na výšku platí T-46 beze změny).
- **Vypršelé přihlášení:** zpráva Rúnarovi, smazání účtu a dárkový kód řekly obecnou chybu a další pokusy byly marné. Teď otevřou přihlášení jako čtení; napsaná zpráva i kód zůstanou.
- **Registrace na webu:** po dvou pokusech, které selhaly, třetí ukázal „potvrď e-mail“, ač žádný neodešel. Tichý úspěch dostane jen adresa, které potvrzení odešlo, jinak „zkus to později“.
- **Účet bez profilu:** nepovedlo-li se ho kvůli síti založit při prvním přihlášení, appka ho dál brala jako prázdný účet (nula čtení, jméno ani datum se neuložily). Založí ho při dalším spuštění; nejde-li to, řekne to. V databázi takový účet není (9 z 9 má profil).
- **Vydání:** verze 1047 (14 najednou) jde ven hned, ne až večer (owner 2026-12-31 *„nahraj ty opravy ted. pokud toho je uz hodne.“*).
- **Hranice:** na skutečném telefonu nezkoušeno. Jestli se na registraci takhle někdo ztratil, zjistit nejde (adresy se neukládají).
- **Nosič:** `scripts/verify_na_sirku.js` (smoke ㊮), `scripts/verify_server_podvrh.js` (73 zkoušek), `scripts/verify_neztratit.js` (Z), 15 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2026-12-31 (5) — Poškozené údaje v telefonu appku nezastaví; kód z karty se smí opsat i bez pomlček

- **Rozhodl:** owner 2026-12-31 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Neznámý jazyk** uložený v telefonu nebo v účtu appku nespustil vůbec. Platí jen `is` a `en`, jinak výchozí. V databázi má dnes každý účet jeden z nich.
- **Fronty** (neuložená čtení, hlášení): jediná poškozená položka zastavila odeslání všech ostatních. Berou se jen platné.
- **Kód z karty:** bez pomlček, s mezerami nebo s jinou pomlčkou byl „neexistuje“ a po pěti pokusech čtvrt hodiny čekání. Appka ho srovná sama, Enter ho odešle a rozepsaný druhý kód po úspěchu prvního nezmizí. Psaní uprostřed už nehází kurzor na konec.
- **iPhone:** pole kódu a hlášení měla 13,6 a 14 px, takže Safari při psaní stránku přiblížilo. Každé pole má aspoň 16 px. Boční menu má výšku i na iOS pod 15.4.
- **Prošlo bez nálezu:** novější zápisy v JS mají pojistku, velké písmo prohlížeče nic neuřízne, deník a profil s chybějícími hodnotami.
- **Hranice:** přiblížení se pozná jen podle velikosti písma, na skutečném iPhonu nezkoušeno.
- **Nosič:** `scripts/verify_vstupy.js` (smoke ㊯), 10 útoků v `scripts/protipriklady.py`.
- Affected doc(s): žádný.

## 2026-12-31 (6) — Jeden účet na dvou zařízeních: poznámka se nepřepíše a kredity přidané jinde appka po návratu zná

- **Rozhodl:** owner 2026-12-31 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*, *„mas jeste kde hledat dalsi diry?“*.
- **Poznámka v deníku:** deník otevřený na počítači neví, co člověk mezitím napsal v telefonu, a uložením to tiše přepsal. Appka se teď před uložením podívá do databáze. Změnil-li se text jinde, zůstanou oba pod sebou; smazání starého textu nový nesmaže. Platí u čtení i runy dne.
- **Kredity a účet:** appka v telefonu zůstává otevřená celé dny a dál tvrdila nula čtení, i když kredity mezitím přibyly jinde. Při návratu si je přečte, nejvýš jednou za minutu.
- **Prošlo bez nálezu:** runa dne, životní runa, rozbor jména a otázky k čtení (hlídá je server), jména prvků pro čtečku a klávesnice.
- **Hranice:** dva zápisy v téže vteřině se pořád můžou minout. Na dvou skutečných zařízeních nezkoušeno.
- **Nosič:** `scripts/verify_dve_zarizeni.js` (smoke ㊰), 7 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2026-12-31 (7) — Runa dne bez popisu runy na začátku; druhé věty Kenazu bez jména runy

- **Rozhodl:** owner 2026-12-31 (rozhodnutí, H351): *„jen jsem chtel z dennich run  odstranit prvni cast kde je popis runy. ale ten popis je tak dobry ze bych ho chtel schovat a pouzit“*, *„udelej to bez kenaz“*.
- **Runa dne:** všech 296 textů knihovny má popis zvlášť (pole `popis`), člověk dostane zbytek. 29 textů se na popis odkazovalo, ty mají upravené znění. Když text píše model, server popis oddělí a uloží do `rune_day.draws.popis`. Prompt se nezměnil.
- **Druhá věta:** stálá čtení Kenazu už nelosují „Kenaz shows how …“ (5 vět), prompt v5.61.
- **Hranice:** texty vytažené před nasazením zůstávají celé, i v deníku. Kde se popis použije, rozhodnuto není.
- **Nosič:** `scripts/verify_server_podvrh.js` (runa dne na skutečném kódu serveru), `scripts/verify_image_pin.js`, útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md`, `RUNAR_BACKLOG.md`.

## 2026-12-31 (8) — Kontroly nesmějí zastavit nahrávání jen proto, že uplynul čas

- **Rozhodl:** owner 2026-12-31 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Appka přes Nový rok:** s posunutým datem bez vady (nový měsíc, runa dne, deník s rokem u loňských zápisů). Bez vady i v prohlížeči bez úložiště, upozornění a dalších funkcí.
- **Od 1. 3. by neprošlo žádné nahrání:** vzorky promptu závisejí na ročním období a byly uložené v prosinci. Mají pevné datum a server se s prohlížečem porovnává ve všech šesti obdobích.
- **Od 19. 1. by neprošlo žádné nahrání:** vypršel by odklad tří dlouhých doců. Zkrácené (BACKLOG, PRICING, EVAL_LOG), odklad obnoven a kontrola varuje 12 dní předem.
- **Každou půlnoc mohlo přestat projít:** přehled BACKLOGu porovnával i součet položek starších 30 dní, který se mění sám. 2027-01-01 to zastavilo nahrání.
- **Spotřeba hlasu ve shrine:** období končící 29. až 31. dne začínalo o pár dní později, než mělo.
- **Hranice:** kontroly v prohlížeči se s jiným datem nepouštěly. Firefox a Safari naživo nezkoušeny.
- **Nosič:** `scripts/verify_prompt_skladani.js` (smoke ㊌), `scripts/verify_doc_length.js` (smoke ㉝), `scripts/utils/backlog_prehled.js --test` (smoke ㊢).
- Affected doc(s): `RUNAR_BACKLOG.md`, `RUNAR_PRICING.md`, `RUNAR_EVAL_LOG.md`.

## 2027-01-01 (1) — Uspaný počítač není zaseknutá kontrola

- **Rozhodl:** owner 2026-12-31 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Vada:** strop 840 s běžel i ve spánku. 2026-12-31 po zavření víka spadlo pět správných útoků, push se nekonal a útoky se pouštěly znovu.
- **Co:** trvá-li jedno pětivteřinové čekání přes minutu, počítač spal. Ten čas se do stropu nepočítá a kontrola se zopakuje, nejvýš dvakrát.
- **Hranice:** ověřeno podvrženými hodinami, skutečným zavřením víka ne. Jen pro útoky; smoke při pushi spánek nepozná.
- **Postup:** změna spouštěče zneplatní všech 673 útoků (přes hodinu). Napřed celá v odděleném worktree se sdílenou mezipamětí, teprve pak commit.
- **Nosič:** `scripts/protipriklady.py --test-cache` (pouští `scripts/verify_samotesty.py`).
- Affected doc(s): žádný.

## 2027-01-01 (2) — Appku jde ovládat klávesnicí a čtečkou obrazovky; ovladatelné je jen to, co je navrchu

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Vada:** Tab procházel zavřenou nabídkou za okrajem obrazovky (až k „Delete account“) a z otevřeného okna utekl na stránku pod ním. Escape nabídku nezavřel. Křížky oken a popisky formuláře čtečka četla beze jména a neřekla, co je vybrané.
- **Oprava záznamu 2026-12-31 (6):** ten tvrdil, že jména prvků a klávesnice jsou bez nálezu. Nebyla to pravda.
- **Co:** je-li otevřené okno nebo nabídka, zbytek stránky je mimo ovládání, zaostření jde dovnitř a po zavření zpátky na tlačítko. Jedno místo pro všechna okna (`_oknaSrovnej`). Vzhled se nemění.
- **Hranice:** jména bere kontrola ze stromu přístupnosti v Chrome, skutečná čtečka v telefonu nezkoušená. Hlášení a administrace mimo.
- **Nosič:** `scripts/verify_klavesnice.js` (smoke ㊱), 8 útoků.
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2027-01-01 (3) — Špatné hodiny v telefonu appku nezastaví

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Vada:** konec přihlášení píše server, appka ho měřila hodinami telefonu. Telefon napřed o víc než hodinu obnovoval přihlášení pořád dokola (712× za sedm vteřin proti podvrženému serveru). Telefon pozadu ho držel za platné, i když ho server odmítal. Runa dne se hledala pod jiným dnem.
- **Co:** konec platnosti se přepočítá na hodiny telefonu, den a měsíc bere appka podle serveru (`denServeru`). Přihlášení uložené se špatným časem se při otevření hned obnoví. Rozdíl do pěti minut nic nemění.
- **Prošlo bez nálezu:** jiná časová pásma, deník s 2 500 čteními, nejdelší jméno a cizí značky v textu na telefonu 320 px, trojí rychlé ťuknutí na pomalé síti (odejde jedno placené čtení).
- **Hranice:** jen appka, administrace ne. Kolik lidí má hodiny špatně, nevíme.
- **Nosič:** `scripts/verify_hodiny.js` (smoke ㊲), 5 útoků.
- Affected doc(s): žádný.

## 2027-01-01 (4) — Uvnitř Instagramu a podobných appek nabídne přihlášení jen kód na e-mail

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Vada:** odkaz ťuknutý v Instagramu nebo Facebooku se otevře v prohlížeči uvnitř té appky. Google v něm přihlášení odmítá stránkou „403: disallowed_useragent“, a naše tlačítko Google tam člověka poslalo.
- **Co:** v takovém prohlížeči je tlačítko Google skryté a zůstane kód na e-mail (`_vCiziAppce`). Stejný e-mail vede do téhož účtu. Jinde se nic nemění.
- **Prošlo bez nálezu:** zakázané a plné úložiště telefonu, překladač prohlížeče, soulad dat v databázi, 80 kol po všech obrazovkách (nic nenarůstá), v klidu appka nekreslí.
- **Hranice:** prohlížeč se pozná jen podle jména, skutečný Instagram nezkoušený. Hláška o příliš mnoha pokusech tam dál zmiňuje Google.
- **Nosič:** `scripts/verify_vstupy.js` (E), 3 útoky.
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2027-01-01 (5) — Ztracený hlas čtení se vyrobí znovu

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Vada:** čtení smí zaznít jednou, pak se pouští uložený zvuk. Když soubor chyběl nebo server práci utnul před vznikem hlasu, appka navždy tvrdila, že už zazněl. Noční záloha zvuky čtení neobsahuje, po obnově databáze by tak oněměla všechna čtení s hlasem. V produkci teď takový případ není (22 hlasů, 22 souborů).
- **Co:** chybí-li soubor, nebo zůstal jen zámek starší než 10 minut a hlas není v evidenci, vyrobí se znovu. Výpadek úložiště hlásí chybu a neplatí se podruhé.
- **Hranice:** nový hlas zní trochu jinak než původní a počítá se do měsíčního stropu testera.
- **Prošlo bez nálezu:** práva v databázi, zbytky po smazaných účtech, noční úlohy, zkouška obnovy (26. 12. celá), růst databáze, kód z karty při uříznutí.
- **Nosič:** `scripts/verify_server_podvrh.js`, 3 útoky.
- Affected doc(s): žádný.

## 2027-01-01 (6) — Nota u hlasu dýchá a obtéká ji světlo

- **Rozhodl:** owner 2027-01-01 (rozhodnutí, W-52): *„ano, nota ať všude dýchá a a jeste ji svetlo obtekav klidu stojí. to obkresleni se mi libi.“* a *„chtel bych drzet stejny styl vsude“* (nadpis v čáře).
- **Co:** nota pod runou, v pruhu z lišty i v návodu se hýbe stejně a naráz: ťuknutí, hlas, čekání; v klidu, při pauze a při omezeném pohybu stojí. Světlo za notou při čekání zmizelo. Čísla (1,34× a 0,7 s; 1,15× a 2,8 s; 1,5 s) jsou návrh.
- **Zatím nestavíme:** nadpis FOR TODAY u runy dne, otázku runy v Kolekci a světlo po obrysu kamene.
- **Hranice:** na skutečném telefonu nezkoušeno; v prohlížeči za hlasu 60 snímků/s a 8 % práce.
- **Nosič:** `scripts/verify_svicka.js`, `scripts/verify_telefon.js`, 4 nové útoky.
- Affected doc(s): `kostra/rozhrani-v2.md`, `kostra/rozhrani-v4.md`.

## 2027-01-01 (7) — Při čekání na text stojí tažený kámen se světlem; runa dne losuje jako čtení

- **Rozhodl:** owner 2027-01-01 (rozhodnutí, W-57, W-58): *„ano, udělej čekání všude jako v náhledu“*, *„pro runu dne by mohlo byt nahodne losovani jako je v single nez hned primo nahodne vybrana runa“* a o ᚱ v Asku *„o tenhle navrh nechci prijit“*.
- **Co:** dýchající ᚱ při čekání skončilo. Kámen stojí od začátku tam, kde zůstane nad textem, a světlo jde po jeho vnějším obrysu; ve výkladu od kamene ke kameni (pořadí `_SVETLO_PORADI` v `v2/runar-reading.js`). Kde kámen není, jde světlo značkou ᚱ.
- **Jinak než náhled:** kameny výkladu mají při čekání velikost, kterou mají nad hotovým textem (40 px, v náhledu 54 a 42), jinak by s příchodem textu poskočily. Časy jsou návrh.
- **Runa dne:** los trvá asi 5 s místo okamžiku. Při omezeném pohybu padne runa hned, to platí nově i u čtení.
- **Hranice:** na skutečném telefonu nezkoušeno. Dýchání kamenů, vlákna mezi runami a proměna kamene v text se nestaví (vybírá se z náhledů).
- **Nosič:** `scripts/verify_cekani.js` (14 zkoušek), 14 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `kostra/rozhrani-v4.md`.

## 2027-01-01 (8) — V4: jedna stránka všech vrstev, návrhy oddělené od platného, pracovní soubory stranou

- **Rozhodl:** owner 2027-01-01 (pokyn, H364–H366): *„chci napred zavrit diry … rad bych videl cistou V4 pripravenou na dalsi praci.“* Jak to postavit, je naše volba.
- **Proč:** v návrhu o otázkách (H363) stálo, že Lucerna 2 se ptá na další krok, a Lucerna 1 chyběla; karta i T27 říkaly správně. Změřeno: 733 z 886 čtení karet v příkazové řádce mělo řádky uříznuté.
- **Co:** (1) `kostra/vrstvy-v4.md` (ze `vrstvy-v4.json`): u každé vrstvy co dělá, jestli se ptá, „you“, obraz, délka; každá buňka je doslovná citace řádku, který ji vlastní, a platnost se čte z něj. (2) V kartách V4 jsou návrhy ve vlastním oddílu. (3) 220 souborů rozborů a testů je v `podklady/` labu V4, nic se nesmazalo. (4) Audity jsou uzavřené tabulkou v labu kontroly systému §17.
- **Platná znění:** žádné nové; řádky se jen přesunuly, sloučily nebo označily jako návrh.
- **Hranice:** stroj nepozná rozpor napsaný jinými slovy ani špatné shrnutí citace. Čtení uříznutého výpisu zatím nezastavuje nic; návrh zarážky dostala CODE-tune.
- **Nosič:** `scripts/utils/vrstvy_v4.js` (volá ji `scripts/verify_kostra_v4.js`, oba s útoky v `--test`), `scripts/utils/pojmy.json` „layers“ (`uz_vime.js` stránku vytiskne před návrhem).
- Affected doc(s): `kostra/KOSTRA.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` a karty, `docs/eval/2026-12-19-kontrola-systemu/README.md`, `docs/stav/CODE-v4.md`.

## 2027-01-01 (9) — Text čtení naskakuje zlatý a zbělá; při psaní nic nečeká

- **Rozhodl:** owner 2027-01-01 (rozhodnutí, W-59): *„svetlo se nepresune k textu, ale zmizi z runy a objevi se a pise text. ale nebude to ta vodorovna cara. nechame jen text text. postupne se objevovanat to ze zacina ze zlate a prechazi na bilou se mi libi.“*
- **Co:** světlo na kameni dohasne (0,45 s) a slova naskakují jedno po druhém, každé zlaté, do 1,6 s v barvě textu. 55 ms na slovo, za interpunkcí trojnásobek (`APP.stream_delay_ms`), celý text nejvýš 15 s (`stream_max_ms`); časy jsou návrh.
- **Proč se změnil i zámek čtení:** psaní trvá déle než dřív a START OVER, ‹ BACK i přepnutí jazyka čekaly na jeho konec, nota taky. Zámek se teď pouští, sotva text přijde (`_pustZamek`), a hlas jde pustit hned; myšlenka a Ask přijdou po posledním slově.
- **Jen barvou, ne průhledností:** s `opacity` u 600 slov spadl výklad na 4× zpomaleném procesoru na 37 až 46 snímků za sekundu, barvou drží 61.
- **Hranice:** na skutečném telefonu nezkoušeno. Runa dne a životní runa ukazují text hned celý.
- **Nosič:** `scripts/verify_cekani.js` (I, J, K, H), 9 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2027-01-01 (10) — V4: definice platí, až když se z ní psalo a výsledek obstál

- **Rozhodl:** owner 2027-01-01 (pokyn, H370): *„pokud neni definice vyznousena jak muze obstat jako definice? za me je to cerna dira ktera nas vtahuje do problemu.“* Jak to postavit, je naše volba.
- **Proč:** z osmi druhů textu měly zkoušku platného znění dva: runa dne (neobstála) a čtyři věty čtení, ty jen na Kenazu. Z platných řádků o Lucerně 1 vzniklo menu otázek, o Lucerně 2 dechové cvičení a u ✦ prošly všechny tři texty, které owner odmítl.
- **Co:** zkouška má dvě strany: pisatel bez znalosti projektu píše jen ze znění a slepý čtenář čte; soudce podle znění třídí texty, o kterých owner už rozhodl. Výsledek patří k otisku znění: změněné slovo ho ruší. „Obstála“ = aspoň 6 textů na 3 runách, projdou dvě třetiny, pustí všechny schválené a zastaví všechny odmítnuté; čísla jsou návrh.
- **Platná znění:** žádné nové. Opravené definice runy dne, ✦, Zrcadla a Lucerny jsou návrhy V-194, V-196 až V-198; Lucerna 1 neobstála. Než owner řekne ano, balíček pro ✦, Zrcadlo, Lucernu a runu dne hlásí MISSING.
- **Hranice:** malý vzorek, čtenář je táž rodina modelů, jen EN. Životní runa, výklady a obraz zkoušku nemají.
- **Nosič:** `scripts/utils/zkousky_v4.js` s útoky v `--test` (volá ho `scripts/utils/vrstvy_v4.js`, a tím `scripts/verify_kostra_v4.js`), `scripts/utils/ano.py` (ano bez zkoušky nezapíše), `scripts/utils/zdroje.js` (varování pisateli).
- Affected doc(s): `kostra/zkousky-v4.json`, `kostra/vrstvy-v4.md`, karty V4, `docs/eval/2027-01-01-zkousky-definic/README.md`, `docs/stav/CODE-v4.md`.

## 2027-01-01 (11) — Větší písmo telefonu, vysoký kontrast, tisk a překladač

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Nález:** při větším písmu telefonu se uřízla rada pod jménem runy (islandsky už při 130 %), při 160 až 200 % i nabídka, přepínač jazyka, záložky cesty, zásady soukromí a tlačítka výkladů. Vysoký kontrast smazal tlačítko nabídky, šipku u jména a čáry u noty. Vytištěné čtení bylo žluté a světle šedé na bílém. Překladač v prohlížeči dostával nově vypisovaný text po jednom slově.
- **Co:** co se nevejde, se zalomí; při běžném písmu se nic nezměnilo (rozměry před a po na šířkách 320 až 1200). Překládá-li stránku prohlížeč, ukáže se text najednou. Tisk je černě na bílém, jen kámen a text, bez lišt a tlačítek.
- **Past:** `runar-reader.css` načítá i web a tiskne s ním kartu Rúnakort v barvách → tisková pravidla platí jen pod `.appka` a `.strana`.
- **Hranice:** písmo zvětšuje v Chrome táž vlastnost jako na Androidu, skutečný telefon ani skutečný překladač nezkoušen. iPhone písmo stránek sám nezvětšuje, tam slouží „Aa“.
- **Nosič:** `scripts/verify_jine_zobrazeni.js` (smoke), 8 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `RUNAR_BACKLOG.md`.

## 2027-01-01 (12) — V4: každé pravidlo se porovná se všemi ostatními, dřív než na něj owner řekne ano

- **Rozhodl:** owner 2027-01-01 (pokyn, H371): *„bohuzel tvuj audit vynechal zavazne chyby. cerne diry jak hluboky vesmir.“* · ke Gemini *„musi overit ze nemaji duplikaty, odporuji si atd.“* Jak to postavit, je naše volba.
- **Proč:** inventura 24. 12. porovnávala řádky s ownerovými slovy a zkoušky (10) každou definici zvlášť; mezi sebou se řádky neporovnaly nikdy. Dva čistí čtenáři pak našli 26 rozporů a 10 duplikátů.
- **Co:** zkouška má třetí stranu, křížem. Porovnané znění drží otisk v `cross.rows`; nový nebo změněný řádek je neporovnaný. Rozpor, který čeká na ownera, stojí v `cross.disagree` s číslem otázky a je vidět na stránce vrstev.
- **Bez otázky opraveno:** rozsah T04 (platí pro všechny vrstvy, říká to samo) a dvě zastaralé věty. Platné znění se jinak neměnilo: rozpory čekají pod V-177, V-179, V-180, V-182, V-194 až V-199, V-201 a V-202.
- **Hranice:** rozpor hledá model, ne stroj; co oba čtenáři přehlédli, se nepozná. Stroj hlídá jen to, že se porovnávalo. Duplikáty se neslučují samy, pokaždé by zmizelo jedno platné znění.
- **Nosič:** `scripts/utils/zkousky_v4.js` (`--tabulka`, `--krizem`, útoky v `--test`, volá ho `scripts/verify_kostra_v4.js`), `scripts/utils/ano.py` (k neporovnanému řádku „ano“ nezapíše, ani v `kostra/pravidla-textu.json`), `scripts/utils/vrstvy_v4.js` (rozpory na stránce).
- Affected doc(s): `kostra/zkousky-v4.json`, `kostra/vrstvy-v4.md`, `kostra/pravidla-textu.json`, karty V4, `docs/eval/2027-01-01-zkousky-definic/README.md`, `docs/eval/2026-12-19-kontrola-systemu/README.md`, `docs/stav/CODE-v4.md`.

## 2027-01-01 (13) — Čtečka obrazovky řekne, že se čeká, a přečte došlý text

- **Rozhodl:** owner 2027-01-01 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Nález:** při čekání na text i po jeho příchodu appka čtečce nic neřekla, ohlašovaly se jen chyby. Kdo nevidí, nevěděl, že čtení dorazilo.
- **Co:** skryté místo `#sr-say` a `ohlas()` v `v2/runar-utils.js`: čtení, výklad, Ask, runa dne, životní runa a rozbor jména. Používá texty, které v appce už jsou.
- **Hranice:** ve skutečné čtečce v telefonu nezkoušeno. Rozbor jména zkoušku nemá.
- **Nosič:** `scripts/verify_cekani.js` (L), 3 útoky v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2027-01-01 (14) — Nahrávání končí první chybou a výsledek bere ze serveru; pády se procházejí každý týden

- **Rozhodl:** owner 2027-01-01 (pokyn): *„projdi ty ukoly ktere ti spadly, nedokoncili se nebo meli jiny problem“*.
- **Nález:** od 2026-12-30 skončilo 17 úloh CODE-tune jako „failed“. Pět jich nahrálo (pre-push pošle commit sám a původní push vrátí chybu), sedm zastavila zkouška, o které se vědělo až po doběhnutí všech (34 minut až 3 hodiny), tři zastavil smoke, jedna měla chybný příkaz, jedna vypršela. Nic se neztratilo a žádná nezůstala nedodělaná.
- **Co:** `scripts/utils/nahraj.py` (rychlé kontroly → útoky, změněné kontroly první → push) skončí první chybou a běží z kopie commitu, takže mezitím jde pracovat. `scripts/utils/pady.py` vypíše, co v konverzacích spadlo; krok 3 týdenního úklidu.
- **Hranice:** smoke v pre-push zůstává celý a rozhoduje. Rozběhnuté útoky po chybě doběhnou. Proč úloha spadla, pady.py neříká.
- **Nosič:** smoke ㊆ (`verify_rychle_kontroly.py` pouští samotest), dva útoky v `scripts/protipriklady.py`.
- Affected doc(s): `RUNAR_UDRZBA.md`, `docs/pravidla.md`, `memory/push-jednou-na-ukol.md`

## 2027-01-01 (15) — V4: zkouška definice se zelenou nezíská přetříděním ani jedním zákazem

- **Rozhodl:** naše volba, po ownerově pokynu H370 a H371 a rozboru Gemini 0XsjAL4270yO (oprávněná výtka).
- **Proč:** ✦ dostala ✅, přestože její znění se po psaní změnilo a texty se jen znovu třídily; všechny odmítnuté texty byly navíc otázky, takže se zkoušel jediný zákaz.
- **Co:** ✅ jen když se psalo z téhož znění (`resorted` ji ruší) a zastavovaly aspoň dvě různé části definice (`reasons`). Texty schválně zkažené se počítají zvlášť (`built`), za ownerův verdikt se nevydávají.
- **Výsledek:** ✅ má jen runa dne. ✦ klesla na 5 z 9, Lucerna 2 čeká na jednu hraniční otázku.
- **Hranice:** důvody zapisuje člověk nebo session, stroj jen počítá, že jsou aspoň dva. Devět textů je malý vzorek.
- **Nosič:** `scripts/utils/zkousky_v4.js` (`MIN_DUVODU`, útoky v `--test`, volá ho `scripts/verify_kostra_v4.js`).
- Affected doc(s): `kostra/zkousky-v4.json`, `kostra/vrstvy-v4.md`, `docs/eval/2027-01-01-zkousky-definic/README.md`, karty V4, `docs/stav/CODE-v4.md`.

## 2027-01-01 (16) — Návody jsou jedno slovo u názvu obrazovky a panel shora

- **Rozhodl:** owner 2027-01-01 (rozhodnutí, W-68): *„ano, dej do dnešní appky jen HOW IT WORKS“*. Důvod: *„aby to nezabiralo moc mista pro neco co muze byt dulezitejsi“*. Mění 2026-12-29 (1), panel z boku.
- **Co:** oba řádky nad formulářem pryč (116 px), HOW IT WORKS / SVONA LES RÚNAR vpravo u názvu obrazovky čtení, oba návody jako záložky panelu zpod lišty, text na střed. Kde se slova nevejdou, stojí „?“. **Naše volba, owner ji ještě neviděl:** kadidlo přešlo z nadpisu do záložky BEFORE WE BEGIN; jméno člověka za nadpisem zaniklo s ním; u hotového čtení stojí na tom místě „Aa“.
- **Nosič:** `verify_zpet.js`, `verify_telefon.js`, `verify_jine_zobrazeni.js` (E), `verify_wts.js`, šest útoků. Skutečný telefon nezkoušen.
- Affected doc(s): `kostra/rozhrani-v2.md`, `kostra/rozhrani-v4.md`, `RUNAR_DESIGN.md`; řádek „heading“ v `kostra/cteni-v2.md` předán CODE-v4.
