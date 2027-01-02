# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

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
- Affected doc(s): `kostra/rozhrani-v2.md`, `kostra/rozhrani-v4.md`, `RUNAR_DESIGN.md`.

## 2027-01-02 (1) — Zkoušení kontrol běží až po nahrání, na strojích GitHubu

- **Rozhodl:** owner 2027-01-01 (rozhodnutí, T-62): *„přesuň zkoušení kontrol až za nahrání.“* Zároveň chtěl vědět, jestli to jde ještě lépe, i kombinací.
- **Co:** před nahráním zůstávají všechny kontroly appky (rychlé a celý smoke, asi 6 minut místo 39). Podstrčené chyby, kterými se zkoušejí kontroly samy, pouští po pushi `zkousky-kontrol.yml` až na 16 strojích: jen změněné a ty, které minule nesedly; v noci všechny. Co nesedí déle než 24 hodin, zastaví další nahrání.
- **Proč GitHub a ne jen „později tady“:** počítač ownera by po nahrání půl hodiny jel dál; víc prohlížečů naráz ho už jednou zaseklo.
- **Hranice:** zdarma jen u veřejného repa (po převodu na soukromé 2 000 minut měsíčně, Windows dvojnásob, BACKLOG). Dvě kontroly (`JEN_DOMA`) potřebují tenhle počítač a běží tu po nahrání. Zkouška nesmí čekat pevný čas, tamní stroje jsou pomalejší.
- **Nosič:** `scripts/utils/utoky_github.py` (`--dluh` ve smoke ㊵, samotest), `scripts/utils/nahraj.py`, `.github/workflows/zkousky-kontrol.yml`.
- Affected doc(s): `docs/pravidla.md`. Postup údržby, BACKLOG a paměť o nahrávání změnil už commit d2f3268 (1. 1.).

## 2027-01-02 (2) — Pozdní odpověď na pomalé síti nepřepíše, co člověk mezitím udělal

- **Rozhodl:** CODE-tune v kole hledání děr (owner 2027-01-02, pokyn: *„pokračuj v hledání dalších děr a oprav je“*).
- **Co:** okno a text se po úspěchu smažou jen tehdy, když je člověk mezitím nezměnil (zpráva Rúnarovi, hlášení, kód z karty); nezdar se zavřeným oknem řekne toast. Přepínač, který se ukládá, je do odpovědi vypnutý (soukromí, otázka, upozornění). Odeslané smazání účtu nejde zavřít, jako by se zrušilo. Druhé ťuknutí neposílá totéž znovu (hlášení, datum narození, kód na e-mail nejdéle 10 s).
- **Vložený odkaz nebo dlouhé slovo** se v appce zlomí; do té doby roztáhly stránku telefonu do strany (runa dne, životní runa, deník, čtení).
- **Hranice:** hlídá se v Chromu se zadrženou odpovědí a s `RUNAR_POMALU=1200,3`; skutečná slabá síť na telefonu nezkoušena. Kredity ze dvou zařízení naráz se srovnají až po návratu do appky.
- **Nosič:** `scripts/verify_neztratit.js` (Ú), `scripts/verify_vstupy.js` (F), 11 podstrčených chyb v `scripts/protipriklady.py`.
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2027-01-02 (3) — Appka se zkouší i v jádru Safari a ve Firefoxu; odhlášení platí jen na tomto zařízení

- **Rozhodl:** owner 2027-01-02 (rozhodnutí, T-59: *„urcite ano. at to mame otestovane vsude.“*; T-44: *„ano“*).
- **Zkoušky:** všech 14 zkoušek chování appky běží i ve WebKitu (jádro Safari) a ve Firefoxu, po každém nahrání změny appky a každou noc na GitHubu. Nález ukáže smoke a týdenní úklid, nahrávání nezastaví: vada v jednom prohlížeči by blokovala i práci, která s appkou nesouvisí. Hlas se zkouší na tomto počítači hned po nahrání (`nahraj.py`): stroje GitHubu nemají zvukovou kartu.
- **Co našly:** po přerušené nahrávce nechaly Safari i Firefox přehrávač „hrát“, nota svítila a první klepnutí po návratu signálu jen zastavilo ticho; obálku v nabídce kreslilo jádro Safari jako barevný obrázek, teď je to (i šipka u INSTALL) naše čára; stránka za nabídkou se v Safari nerozostřovala.
- **Odhlášení:** ostatní zařízení zůstanou přihlášená. Ztracený telefon tedy odhlášením jinde neodhlásíš; smazání účtu platí dál všude.
- **Hranice:** zkušební WebKit ve Windows není iPhone: neumí upozornění, větší písmo telefonu, čtečku ani zákaz zvuku bez klepnutí (zkoušky to vypíšou jako VYNECHÁNO). Prohlížeč Samsungu a skutečný telefon dál nezkoušené. Prohlížeče leží mimo repo v `~/.runar-prohlizece`.
- **Nosič:** `.github/workflows/jine-prohlizece.yml`, `scripts/utils/jiny_prohlizec.js`, `scripts/verify_odchod_uctu.js` (A), `scripts/verify_neztratit.js` (J), `scripts/verify_jine_zobrazeni.js` (F).
- Affected doc(s): `RUNAR_BACKLOG.md`, `RUNAR_UDRZBA.md`, `docs/stav/CODE-tune.md`.

## 2027-01-02 (4) — Pravidla pro texty zapsaná dvakrát mají jedno znění

- **Rozhodl:** owner 2027-01-02 (rozhodnutí, T-58: *„ano“* na „Mám sloučit deset pravidel pro texty, která jsou dnes zapsaná na dvou místech, na jedno? Význam se nezmění.“).
- **Co:** znění T01–T03, T05–T13 vlastní jen `kostra/pravidla-textu.json` (beze změny). Karta `kostra/runar.md` u nich nechává název, váhu a zdroj, v definici číslo pravidla a jen to, co v JSON není (nahodilé losování není znalost o člověku, výjimka uvítacích textů, „embrace“, „your truth“, „the universe“, wellness).
- **Pisatel o nic nepřišel:** balíček jednoho čtení V4 nově dostává T06, T07 a T12 z JSON, protože je dřív bral z karty; balíčky šesti druhů porovnané před a po.
- **Hranice:** session, která píše nebo soudí text bez balíčku, si znění musí otevřít; karta to říká v hlavičce. Spor výjimky u T06 zůstává otevřený (T-48).
- **Nosič:** `scripts/verify_zdroje.js`, `scripts/verify_pravidla_textu.js`.
- Affected doc(s): `kostra/runar.md`, `docs/stav/CODE-tune.md`.

## 2027-01-02 (5) — Šest vět na začátku CLAUDE.md místo pravidel, která nahrazují

- **Rozhodl:** owner 2027-01-02 (rozhodnutí, T-60: *„ano“* na „Mám do hlavních pravidel (CLAUDE.md) zapsat připravených šest vět a smazat pravidla, která nahrazují?“). Znění je doslova z `docs/eval/2026-12-19-kontrola-systemu/naprava.md`, krok 2.
- **Kam co odešlo:** paměti `napred-existujici-postup` a `napred-dohledej-co-uz-je` → věta 1 · `ownerovo-slovo-neni-spec` → věta 4 · `write-for-owner-not-process` → věta 6; postupy, které věta neříká, drží `docs/pravidla.md` „Šest vět“, čtyři soubory paměti jsou smazané.
- **Co se mění ve významu:** „při sporu vyhrává produkce“ (CLAUDE.md §20, KOSTRA.md, MEMORY.md) nahrazuje věta 5: jak to má být, říká ownerovo poslední potvrzené slovo; appka říká jen, jak to je. Nový ownerův výrok jde do řádku karty až po jeho „ano“ k přesné větě.
- **Zároveň** opravy z údržby 2026-12 v §2, §32, řádcích CODE-tree a CODE-web a v předponách otázek. Vždy načtený text má o 1,2 kB méně než ráno (strop 43 000 → 42 200 B).
- **Hranice:** věty 2, 3 a 5 nehlídá stroj. Jestli pomohly, ukáže, kolikrát owner napíše totéž podruhé (vyhodnotit 2027-01-16).
- **Nosič:** `scripts/verify_kostra_v4.js` (věta 4), `hooks/claude/runar-zprava-check.py` (věta 6), `scripts/utils/pravidla_mapa.json` (postupy při dotyku), `scripts/verify_doc_length.js` (strop).
- Affected doc(s): `CLAUDE.md`, `docs/pravidla.md`, `kostra/KOSTRA.md`, `memory/MEMORY.md`, `docs/stav/CODE-tune.md`, `docs/udrzba/2026-12.md`.

## 2027-01-02 (6) — Velký deník je na telefonu rychlý; upozornění na runu dne jdou po deseti naráz

- **Rozhodl:** CODE-tune 2027-01-02 podle ownerova pokynu *„pokračuj v hledání dalších děr a oprav je“*.
- **Deník:** se 400 záznamy (rok denního používání) se na šestkrát zpomaleném procesoru otvíral 1,0 s a jazyk měnil 1,7 s, protože prohlížeč rozměřoval i řádky mimo obrazovku. Do 999 px je teď vynechá (`content-visibility`); měřeno 0,5 s a 0,5 s. Od 1000 px ne: čára vybraného řádku stojí mimo něj a uřízla by se.
- **Návrat ze záznamu** se srovná podle řádku, ne podle čísla posuvu: po uložené poznámce se seznam kreslí znovu a výšky nad ním se pohnou.
- **Upozornění:** `rune-day-push` posílal telefonům po jednom; u tisíce by serveru došel čas a ti na konci by nedostali nic.
- **Zkoušky hlasu** nezní z reproduktoru (owner 2027-01-02: *„muzes ten hlas zkouset bez toho aby mi sel z repraku nahlas?“*).
- **Nosič:** `verify_neztratit.js` (Ď), `verify_web_push.js` (5), `scripts/utils/jiny_prohlizec.js` (TICHO).
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2027-01-02 (7) — Text runy dne přichází po slovech jako čtení

- **Rozhodl:** owner 2027-01-02 (rozhodnutí, W-77): *„ano, text runy dne ať se objevuje ze zlaté do bílé“*.
- **Jak:** po tahu světlo na kameni dohasne a slova naskakují zlatá (`stream` v `v2/runar-utils.js`, totéž jako čtení).
- **Kde ne (CODE-tune):** uložený dnešní text, návrat na obrazovku a text v jiném jazyce, než má appka, stojí hned celý; přepisoval by se před očima.
- **Nosič:** `verify_cekani.js` (M).
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2027-01-02 (8) — Poznámka uložená během načítání deníku z obrazovky nezmizí

- **Rozhodl:** CODE-tune 2027-01-02 podle ownerova pokynu *„pokračuj v hledání dalších děr a oprav je“*.
- **Díra:** kdo na pomalé síti uložil poznámku, než se deník donačetl, tomu ji odpověď puštěná před uložením smazala z obrazovky i z pole. V databázi zůstala. Našla ji zkouška velkého deníku na GitHubu.
- **Oprava:** uložení zapíše poznámku do záznamu, který platí teď, a běžící načtení nahradí novým; starší odpověď s runami dne se zahodí, i když patří jinému účtu.
- **Nosič:** `verify_neztratit.js` (Ě).
- Affected doc(s): žádný.

## 2027-01-02 (9) — Nepovedené čtení vrátí tah i s runami; volby po přihlášení, iPad a opuštěný účet

- **Rozhodl:** CODE-tune 2027-01-02 podle ownerova pokynu *„pokračuj v hledání dalších děr a oprav je“*.
- **Čtení:** po chybě se vrátí tah s vybranými runami a další klepnutí to zkusí znovu (do té doby se vybíraly znovu). Předplatitel se o nedostatku dozví před tahem. Po přihlášení kódem se volby odemknou hned. Změna druhu výkladu zruší vybranou runu a táž runa nejde do výkladu dvakrát. Neuložené čtení pro někoho jiného přežije přepnutí jazyka. Ztracená odpověď se hledá 30 s od ztráty, ne od odeslání; opakovaný Ask nese totéž číslo.
- **Účet a zařízení:** opuštěný je účet, který tři roky nikdo neotevřel; do té doby rozhodovalo jen přihlášení, a kdo zůstal přihlášený, o účet by přišel. iPad, který se hlásí jako Mac, dostane návod k instalaci. Strop 55 s u modelu platí i pro tělo odpovědi.
- **Nosič:** `verify_cesty_cteni.js` (P až V), `verify_fronta_ucet.js`, `verify_necinne_ucty.js`, `verify_jine_zobrazeni.js` (G).
- Affected doc(s): RUNAR_PRIVACY.md, kostra/rozhrani-v2.md.
