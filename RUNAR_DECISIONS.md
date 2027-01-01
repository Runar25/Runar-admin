# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-30 (1) — Večerní verzi appky nahraje záložní plán, když GitHub první běh vynechá

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Nález:** večerní běh z 29. 12. GitHub nespustil vůbec. Lidé zůstali na v1010, i když v1011 až v1017 byly nahrané v gitu, a další pokus by přišel až za den.
- **Co:** workflow má tři záložní plány (21:47, 23:37, 02:47 UTC). Nahrají jen verzi, která měla večer jít ven a venku není; nepřijde-li ani jeden, splatí dluh první push appky po 04:17. Pravidlo jedna verze za den (T-28) platí dál, zpožděný běh nepřidá druhou.
- **Dál:** čekající vážnou opravu už nezruší jiný push, který sám nic nenahrává: pořadí hlídá jen samotné nahrávání.
- **Nosič:** `scripts/appka_nasad.py --rozhodni` a `--test` (pouští `verify_samotesty.py`), tři útoky v `scripts/protipriklady.py`.
- Affected doc(s): `memory/push-jednou-na-ukol.md`.

## 2026-12-30 (2) — Cesty kolem čtení: krok zpět, jiný jazyk, odchod a dvojí klepnutí už nic neztratí ani nezablokují

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Nález:** kdo měl jedno čtení zdarma, vybral výklad, dostal odmítnutí a po ‹ BACK už jednu runu nespustil. Odmítnuté „mluvit znovu“ jazyk stejně uložilo; když čtení v druhém jazyce selhalo, zmizelo i původní. Po přepnutí jazyka zůstala pod textem myšlenka a Ask druhého čtení. START OVER nechal hlas hrát. Hlášení ukázalo „Sent“, i když neodešlo.
- **Co:** nedostatek čtení řekne appka už u volby výkladu a krok zpět vrátí jednu runu. Každé čtení si drží vlastní myšlenku, otázky i hlas a přepnutí jazyka vrátí celek. Losování runy ruší klepnutí na kámen. Volby formuláře jsou tlačítka (klávesnice, čtečka obrazovky). „Sent“ až po odpovědi databáze.
- **Hranice:** ověřeno v prohlížeči počítače s falešným serverem, na telefonu ne.
- **Nosič:** `scripts/verify_cesty_cteni.js` (14 situací, smoke ㊨), společný spodek `scripts/utils/appka_situace.js`, 13 útoků v `scripts/protipriklady.py`.
- Affected doc(s): žádný.

## 2026-12-30 (3) — Server: výpadek není „nemáš čtení“, useknutá odpověď se neplatí a hlídač hlásí i sám sebe

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Čtení a kredity:** když databáze na chvíli neodpověděla, předplatitel dostal „nemáš čtení“; teď „zkus to za chvíli“. Useknutou odpověď modelu (syrový JSON) převezme záloha, a není-li ani ta celá, nic se nestrhne. Selhaný odečet se hlásí provozu. Ztracená odpověď při připsání dárkového kódu ho už nevrátí jako nepoužitý (kredity by přišly dvakrát).
- **Soukromí:** žádost o smazání účtu hned vypne upozornění na runu dne. Přehled čtení v administraci při výpadku neukáže čtení lidí, kteří s prohlížením nesouhlasili. Text hlasu, který se z ElevenLabs nesmazal, se zkouší a hlásí 30 dní (dřív 7 a úspěch u dalšího hlasu ho schoval).
- **Provoz:** když přestane běžet kontrola po 15 minutách, řekne to ranní souhrn a stavy si spočítá sám. Součty hlasu a čtení v administraci jdou přes tisíc řádků.
- **Hranice:** patnáctý hlas testera jde souběhem o jeden dva překročit (brzda kreditů platí dál). Přestane-li běžet celý plánovač, nepřijde ani souhrn; to pozná noční záloha na počítači.
- **Nosič:** `scripts/verify_server_podvrh.js` (68 zkoušek na skutečném kódu), `scripts/verify_el_historie.js`, 19 útoků v `scripts/protipriklady.py`.
- Affected doc(s): žádný.

## 2026-12-30 (4) — Administrace ukládá pod správné jméno; po přerušené záloze nezůstanou nezašifrovaná data

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Teach:** hlas i uložení patří runě a jazyku, pro které text vznikl; do té doby se vzalo to, co bylo vybrané při klepnutí. Každé uložení dostane vlastní číslo verze. Náhled hlasu od přechodu na Cloudflare nešel, protože ostrá adresa zakazuje číst nahrávku tímhle způsobem.
- **Opravy textu a dárkové kódy:** neuložená oprava to řekne a pole nechá (dřív zeleně „Saved locally“ a do čtení se nedostala). Dávka kódů vznikne celá, nebo vůbec; kódy a CSV jdou otevřít i později.
- **PAYBACK:** ceník na ostré adrese není, záložka ho teď dostane přes `list-reports` jen pro adminy. Zdroj zůstává `RUNAR_PRICING.md`. Až bude repo soukromé, funkce ho přestane číst a záložka to řekne.
- **Zálohy:** přerušený běh nechal v dočasné složce rozbalená data. Záloha i zkouška obnovy teď takové zbytky smažou, starší než dvě hodiny; složku z 29. 12. nechají, o té rozhodne owner (T-45). Když databáze v noci neodpoví vůbec, uslyší to každá session při další zprávě.
- **Nosič:** `scripts/verify_administrace.js` (10 zkoušek v prohlížeči s pravidly ostré adresy, smoke ㊩, 12 útoků), `scripts/utils/zbytky_tmp.js --test`, `scripts/utils/zaloha_db.js --test-hlidka`.
- Affected doc(s): `docs/projekt-mapa.md`, `RUNAR_BACKLOG.md`.

## 2026-12-30 (5) — Význam runy: světlo po kameni místo „?“, jedna scéna na všech místech

- **Rozhodl:** owner 2026-12-30 (rozhodnutí, W-26): *„světlo po kameni, a všude stejně“*; k výkladům *„dobry. souhlasim.“*
- **Co:** po kameni přejede světlo a pod jménem stojí jeden řádek, obojí jen do prvního ťuknutí. Po ťuknutí kámen ustoupí a slova stojí vedle něj, zavře ‹ BACK nebo druhé ťuknutí. Platí pro cesty runy, čtení, výklad, životní runu, runu dne a záznam deníku; Runes Collection, mřížka a seznam deníku beze změny. Výklad je podoba vybraná 2026-12-29 (4).
- **Proč:** v appce má týž význam tři podoby a nápovědu jen čtení s jednou runou; „?“ za jménem k vzhledu neladil.
- **Kdy:** už do dnešní appky, nečeká na V4 (W-27, *„ano“* na doporučení). Slova nesmí kámen přesáhnout (*„nemelo by to pretekat“*): napřed povyroste kámen, pak se zmenší písmo.
- **Hranice:** zatím jen v náhledu, na telefonu nezkoušeno.
- **Nosič:** žádný — zatím jen náhled `docs/nahledy/2026-12-30-vyznam-runy/stranka.py`; kontrola přijde se stavbou v appce.
- Affected doc(s): `kostra/rozhrani-v4.md`, `kostra/rozhrani-v2.md`, `docs/stav/CODE-web.md`.

## 2026-12-30 (6) — Význam runy postavený v dnešní appce

- **Rozhodl:** owner 2026-12-30 (rozhodnutí, W-27): *„ano“* na stavbu už do dnešní appky; podoba podle (5).
- **Co:** čtení, výklad, životní runa, runa dne a otevřený záznam deníku mají tutéž scénu; okno, řádek pod jménem i řádek pod tvarem skončily. Kámen je skutečné tlačítko, jde i klávesnicí. Původ životní runy je pod řádkem „Where this rune comes from“ pod textem, islandsky „Hvers vegna þessi rún?“ (doslovný překlad zněl cize).
- **Co z toho plyne:** čtení jedné runy a jeho záznam v deníku mají kámen uprostřed a jméno pod ním jako ostatní obrazovky, jen menší; dřív stál malý kámen vedle jména.
- **Slova se vejdou vždy:** změřeno 450× (25 run, EN i IS, šířky 320, 390 a 1200, nejmenší, běžné a největší „Aa“), nejmenší písmo 14 px.
- **Hranice:** když hraje hlas výkladu, ťuknutí dál posouvá hlas a význam se neotevře. Světlo přejede po kameni desetkrát, pak přestane, ať nevybíjí telefon. Na skutečném telefonu nezkoušeno.
- **Nosič:** `scripts/verify_vyznam_runy.js` (7 oddílů ve skutečném prohlížeči, smoke ㊪), 9 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `kostra/rozhrani-v4.md`, `docs/projekt-mapa.md`.

## 2026-12-30 (7) — Kenaz: poslední dřevo vyřazené, dvě boty nejdou po sobě, runa dne neopakuje posledních 7 dní

- **Rozhodl:** owner 2026-12-30 (rozhodnutí): *„ted rusim i posledni driftwood“* (H302) a *„platí všechny čtyři“* (H305).
- **Co:** obraz K62 i s jeho stálým čtením je vypnutý (kovárna byla vypnutá už dřív); oba obrazy s botou mají motiv `bota`, takže nepřijdou po sobě;
  „Let the runes decide“ u runy dne nevybere runu z posledních `RUNE_OF_DAY.no_repeat_days` (7) dní, ruční výběr z mřížky se neomezuje.
- **Proč ne balíček 25 bez vracení:** ke konci by se dalo uhodnout, která runa přijde.
- **Hranice:** motiv hlídá jen dva tahy po sobě; losování runy dne čeká na databázi nejdéle 2,5 s a při výpadku losuje ze všech run.
- **Nosič:** motiv hlídá `scripts/verify_image_motifs.js` (smoke ㉟); losování runy dne žádný — zkoušeno jednou 2026-12-30, chyba by se ukázala jen jako opakovaná runa.
- Affected doc(s): `docs/runy/kenaz.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md`.

## 2026-12-30 (8) — Vadný záznam nebo dlouhý stav zastaví commit svého autora, ne nahrávání všem

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Proč:** záznam bez nosiče a stav přes 4000 B ten den dvakrát zastavily nahrávání celé fronty, pokaždé až po čtvrt hodině kontrol.
- **Co:** forma záznamu a stav session se kontrolují už před commitem; cizí vada commit nezastaví. Slib opravy dokumentu se dál ověřuje až při nahrávání.
- **Nosič:** `scripts/utils/rychle_kontroly.py`, útok na obě v `scripts/verify_rychle_kontroly.py` (smoke ㊆).
- Affected doc(s): žádný.

## 2026-12-30 (9) — Tvar výkladu drží nahoře jen za hlasu; cizí práci před nahráním zkontrolovat a opravit

- **Rozhodl:** owner 2026-12-30 (rozhodnutí, T-46): *„ano“* na „má tvar výkladu zůstat přilepený nahoře, jen když hraje hlas?“; (pokyn): *„pred zapisem zkontrloujes ze to jina  session udelal spravne. pokud je neco off tak opravis.“*
- **Tvar výkladu:** bez hlasu odjede s textem (u devíti run bral půl obrazovky), pauza ho pustí. Po konci hlasu se nad textem zvětší a stránka se posune o totéž, takže čtený řádek neuskočí. Ťuknutí na kámen svítí jen v čtení, které je vidět.
- **Cizí práce:** nahrávání dosud radilo cizí chybu neopravovat; teď vypíše cizí změny kódu ke kontrole a říká opravit a dát autorovi vědět. Texty a ownerova rozhodnutí se takhle nemění.
- **Nosič:** `scripts/verify_vyznam_runy.js` (H), 4 útoky; `hooks/pre-push.py` (`cizi_kod`), paměť `verify-agent-claims-about-code`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `memory/verify-agent-claims-about-code.md`.

## 2026-12-30 (10) — Co člověk zadal, mu zůstane, a když něco nejde, dozví se to

- **Rozhodl:** owner 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Životní runa:** datum zadané před přihlášením se do databáze nezapsalo; jakmile vznikl text, databáze datum zamkla a po novém otevření text zmizel natrvalo. Datum se teď uloží dřív než text, hotový text patří své runě i bez data a neuložené datum člověka nepustí dál. V produkci postižený účet nebyl (0 z 9).
- **Rozepsané a zvolené:** ťuknuté upozornění běžící appku nenačte znovu, rozepsaná poznámka přežije obnovení stránky, ohlédnutí nepřepíše poznámku z jiného zařízení, oslovení zvolené před přihlášením zůstane, zpět telefonu zavře okno místo appky, text hlášení přežije zavření panelu.
- **Upozornění a runa dne:** upozornění patří účtu, který je zapnul (druhý člověk je nezdědí, zaniklý odběr se obnoví); po ztracené odpovědi se ukáže runa, která padla; text se nepřepíše do jazyka, ve kterém appka jen startuje.
- **Selhání se řekne:** výpadek při zadání kódu už není „kód nefunguje“, dotaz do databáze končí po 15 s hláškou, hlas bez signálu a chyba životní runy se řeknou a jde to zkusit znovu. Hotový rozbor jména je vidět hned.
- **Obnovení appky:** jde jen přes `nactiZnovu()` (`v2/runar-pohyb.js`), protože krok zpět v historii rozjeté načtení zruší.
- **Nosič:** `scripts/verify_neztratit.js` (21 zkoušek, smoke), 21 útoků v `scripts/protipriklady.py`.
- Affected doc(s): `kostra/rozhrani-v2.md`, `RUNAR_BACKLOG.md`.

## 2026-12-30 (11) — Svislá svíčka nikdy nesahá pod text

- **Rozhodl:** owner 2026-12-30 (pokyn): *„text v how a reading work a before we begin by mel byt vedle svikcy tak aby svicky nepretekla dolu pod text. zkontolovat i na ostatnich mistech. text muze pretekat svicku ale ne obracene.“*
- **Co se změnilo:** krabička textu měla pevných 280 px a svíčka u krátkého textu visela až 109 px pod ním. Teď ji drží jen text: návod, BEFORE WE BEGIN, runa dne i Kolekce. V návodu má svíčka na všech stránkách výšku podle té nejkratší, protože hlas stránky otáčí sám a hořící svíčka by jinak skákala.
- **Nosič:** `scripts/verify_svicka.js` (54 míst: EN i IS, tři velikosti písma, telefon 390 a 320 px; smoke), 4 útoky.
- **Hranice:** na skutečném telefonu nezkoušeno.
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2026-12-30 (12) — Tlačítko runy dne u Rúnara jen do vytažení; Android při startu ukáže zlaté ᚱ

- **Rozhodl:** owner 2026-12-30 (rozhodnutí): *„prijde mi ze okno denni runy je porad v home page runara, ikdyz by se mela byt jen v tabu denni runa. pri nacitani apky se objevi jeste zmensena ikona runara. to uz bych tam radeji videl zlate runarovo R nez spatnou ikonu.“* A týž den, když tlačítko zmizelo úplně: *„nema jit pryc.oby nez si uzivatel necha runu dne vylozit a pak ma zmizet do druheho dne. tak jak to bylo predtim.“* Mění 2026-12-27 (4), kde tlačítko zůstávalo pořád.
- **Runa dne:** RUNE OF THE DAY je u Rúnara, dokud dnes není taženo; pak zmizí a vrátí se další islandský den. Telefon si vytažení pamatuje (účet a den), takže bez signálu ani před odpovědí databáze neproblikne. Nový den pozná i appka, která je celou dobu na očích; kvůli téhle půlnoci bylo tlačítko 27. 12. napořád.
- **Start:** zmenšeného Rúnara kreslí Android z manifestu, ne appka. Chrome bere na plochu obrázek nejblíž nad 83 dp a na start nejblíž nad 192 dp (zdrojový kód Chromia, čteno 2026-12-30). Rúnar je proto ve velikostech 192 a 336 px a zlaté ᚱ v 512 px, na barvě pozadí startu. Ikona na ploše zůstává.
- **Hranice:** na telefonu nezkoušeno. Nainstalovaná appka si obrázek vymění, až ji Chrome sám obnoví, nebo po nové instalaci. iPhone při startu ikonu neukazuje. Samsung Internet vybírá ikony po svém, neověřeno.
- **Nosič:** `scripts/ikona_startu.py`, `scripts/verify_sw_shell.js` (výběr ikon na osmi displejích), `scripts/verify_tlacitko_runy.js`, 7 útoků.
- Affected doc(s): `kostra/rozhrani-v2.md`, `v2/assets/README.md`.

## 2026-12-30 (13) — Text pod runou uprostřed stojí na střed; zlatá linka je v deníku i v Kolekci stejná

- **Rozhodl:** owner 2026-12-30 (rozhodnutí): *„ano, dej proužek na všechna tři místa a srovnej měsíc. k textu. kde je nadpis centrolavnu doprostred. to plati i pro runy centrovane do prostred, v deniku je runa zarovnana v levo take text zustane v levo. atd.“*
- **Na střed:** výklad a všechny spready, Kolekce, životní runa, runa dne, text v otevřeném záznamu deníku. **Vlevo:** řádky deníku, poznámka, návod, odpověď pod otázkou.
- **Linka:** 1 px, 264 px, uprostřed nejjasnější (.75); u měsíce byla přes celou šířku a slabší, v Kolekci 34 px vlevo.
- **Psaní výkladu:** slova se jen odkrývají na svém místě. Přidávaná by u textu na střed posouvala rozepsaný řádek do stran.
- **Otevřené:** svislá svíčka posouvá osu textu proti runě v Kolekci a u runy dne (otázka W-45).
- **Nosič:** `scripts/verify_pohyb.js`, 3 útoky.
- Affected doc(s): `kostra/rozhrani-v2.md`.

## 2026-12-30 (14) — Pisatel nedostává vypnuté obrazy ani nepotvrzené stíny; karta rozhraní má čidlo

- **Rozhodl:** CODE-v4 (technické); k čidlu owner 2026-12-30 (hodnocení, výtka): *„jak je mozne ze tyhle podstatne veci mines a nezkontrolujes to?“*
- **Co:** pisatel bez obrazů `v2: off` a bez řádků končících 🔶; §8.4 nebere řádek s ✅ i ❌ bez citace; `verify_kostra_v4.js --cidlo` hlásí změnu karty rozhraní.
- **Nosič:** `scripts/utils/zdroje.js --test` (30, 31), `scripts/utils/stav_runy.js --test` (9b, 9c), `scripts/verify_kostra_v4.js --test` (rozhraní).
- Affected doc(s): `docs/eval/2026-12-19-jadro-cteni/README.md` §95.

## 2026-12-30 (15) — Vynechané večerní vydání splatí kterýkoli push, ještě týž večer

- **Rozhodl:** CODE-tune podle ownera 2026-12-30 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*. Jedna verze denně večer (T-28, 2026-12-27 (8)) platí dál. Mění (1): push platil dluh až po 04:17 a jen s appkou.
- **Proč:** GitHub nespustil večerní plán 29. ani 30. 12. (podruhé měl od 20:05 poruchu Actions), pushe ale běhy spouštěly.
- **Co:** od 21:47 splatí dluh první push do main, ať mění cokoli. Je-li večerní verze venku, push nenahraje nic.
- **Hranice:** když se GitHubu nespustí ani push, nevyjde nic; pozná to noční `nasazene_vs_repo.py --provoz`.
- **Nosič:** `scripts/appka_nasad.py --test` (přes `verify_samotesty.py`), útok v `scripts/protipriklady.py`.
- Affected doc(s): `.github/workflows/appka-cloudflare.yml`, `docs/stav/CODE-tune.md`.

## 2026-12-30 (16) — Bez schváleného rozkladu pod obrazem se k obrazu nepíše

- **Rozhodl:** CODE-v4 (technické: prosazení ✅ řádku „breakdown under the image“, H288); podnět owner 2026-12-30 (pochybnost): *„vytvaris pravidla bez kontroly“*.
- **Proč a co:** řádek platil, rozklad nevznikl a balíček říkal „write without it“; čtení V4 teď bere jen obraz se schváleným rozkladem v hesle (oddíl 7.1); ✦, Zrcadlo a Lucerna bez rozkladu hlásí MISSING.
- **Nosič:** `scripts/utils/zdroje.js` (testy 32, 33) a `scripts/verify_zdroje.js`.
- Affected doc(s): `docs/runy/kenaz.md` §7.1 · `docs/eval/2026-12-19-jadro-cteni/README.md` §96.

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
- **Nosič:** `scripts/protipriklady.py --test-cache` (pouští `scripts/verify_samotesty.py`). Affected doc(s): žádný.
