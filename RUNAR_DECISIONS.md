# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-29 (1) — Návod v panelu z boku; okno runy bez kamene; Zrcadlo bez převrácené runy, Lucerna na vlastní obrazovce

- **Rozhodl:** owner 2026-12-29 (rozhodnutí): *„je dobra. pouzijem“* (panel, T-37) · hlášení 76737b42, 3e976e7b, 38c393a0, fc8ab887 · k Lucerně *„ten kuzel vubec neni dobry … kolecko bylo OK … by si myslim mela take dostat svoje okno a nebyt soucasti mirror“* (směr, T-40).
- **Panel:** jeden pro návod i rituál místo dvou papírů přes formulář. Návod se listuje po dvou větách a s hlasem se otáčí sám (`strany` v `RUNAR_NAVOD_HLAS`, z pomlk v nahrávce); nová nahrávka = změřit znovu. Zavře ho křížek, ťuknutí vedle, Esc, zpět v telefonu i odsunutí prstem.
- **Okno runy:** kámen v okně neměl šířku a roztáhl se přes celé okno. Teď jen řádek: u velké runy pod jménem, ve výkladu pod tvarem, při mluvení zůstává malé okno. Řádky výkladů jsou vyšší než sloupce, protože kámen je vyšší než širší (překrývaly se o 5 až 8 px).
- **Našla kontrola:** hlas zastavený dřív, než se svíčka zapálila, začal mluvit až po odchodu ze záložky (platilo všude, kde je svíčka) · tlačítko hlášení leželo přes šipku návodu.
- **Zrcadlo (návrh, T-39):** převrácená runa se jinde čte jako obrácená runa; Rúnar je nepoužívá, takže odraz by říkal něco, co nemyslíme. Hladina s odrazem i dvojice vypadly.
- **Hranice:** na skutečném telefonu nezkoušeno. Zrcadlo a Lucerna jsou jen v náhledu.
- **Nosič:** `scripts/verify_telefon.js`, `scripts/verify_zpet.js` (skutečná ťuknutí, zpět, tah) a útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/nahledy/2026-12-28-prostredi-v4/README.md`, `docs/stav/CODE-tune.md`, `RUNAR_BACKLOG.md`.

## 2026-12-29 (2) — Lucerna 1 se rozsvítí dotykem; hladina zpátky ve hře; oblast života u výkladu je táž lucerna

- **Rozhodl:** owner 2026-12-29 (rozhodnutí): *„lucerna 1. rozsviti se dotykem“* (T-40) · pod kamenem *„by mel byt obecny vyznam run“*, dnešní věty patří sférám · (směr) *„hladina se mi libi asi nejvic“*, rub kamene *„nechal bych ho jako potencialni navrhr“* (T-39) · (směr) *„area of life mela byt lucerna 1“* (T-41).
- **Mění (1):** hladina se vrací. Odraz je vidět jen na okamžik pádu a pak ho text překryje, takže se nečte jako obrácená runa.
- **Výklady:** kameny dopadají podle tvaru výkladu, poslední a největší ten, který výklad nese; stejná data jako u myšlenky (`_THOUGHT_SOURCE`), žádný vlastní seznam vah.
- **Hranice:** vše jen v náhledu, do karet V4 až po ownerově volbě. Na telefonu nezkoušeno.
- **Nosič:** žádný — zatím jen náhled `docs/nahledy/2026-12-28-prostredi-v4/stranky.py`; kontrola přijde se stavbou v appce.
- Affected doc(s): `docs/nahledy/2026-12-28-prostredi-v4/README.md`, `docs/stav/CODE-tune.md`.

## 2026-12-29 (3) — V4: Zrcadlo je rub kamene, Lucerna 1 i výběr oblasti jsou kruh

- **Rozhodl:** owner 2026-12-29 (rozhodnutí): *„rub kamen vyhrava. hladina v zaloze.“* (T-39) · *„lucerna kruh je nejlepsi, kolecko v zaloze“* · *„taky kruh“* u oblasti života (T-41) · k významu runy *„text by nemel byt vetsi nez runa“*.
- **Mění (2):** Lucerna 1 už není seznam textů na dotyk, ale kruh s lucernou uprostřed; ťuknutí na místo zůstává. Hladina je záloha.
- **Význam runy u výkladu:** owner nevěděl jak; návrh v náhledu je táž scéna jako u jedné runy (kámen vystoupí doprostřed, slova vedle něj).
- **Hranice:** jen v náhledu. Rub má pevnou výšku: delší Zrcadlo nebo největší písmo řešit při stavbě.
- **Nosič:** žádný — zatím jen náhled `docs/nahledy/2026-12-28-prostredi-v4/stranky.py`; zarovnání a výšku slov bude hlídat kontrola při stavbě v appce.
- Affected doc(s): `docs/nahledy/2026-12-28-prostredi-v4/README.md`, `docs/stav/CODE-tune.md`.

## 2026-12-29 (4) — V4: rub kamene bez vnitřního rámečku a s přiblížením; návrat z detailu runy; slova pod oblastí života

- **Rozhodl:** owner 2026-12-29 (rozhodnutí): *„rub kamene bez vnitřního ramecku“* · význam runy u výkladu *„vypada to dobre“* (T-42) · oblast života jako kruh, uprostřed celý výklad, *„ano“* · (směr) přiblížení na Zrcadlo, drobné upozornění na návrat, pod oblastí pár slov, co všechno do ní patří.
- **Rub:** jen vnější obrys kamene (vybírá se z kresby runy, žádná druhá kresba). Konečná velikost skoro na šířku obrazovky, takže se na něj vejde písmo čtení.
- **Hladina (záloha):** kameny padají z jedné řady rovně dolů, ne do tvaru výkladu; mění (2).
- **Slova pod oblastí:** jen ke čtení, nevybírají se. Dva kroky výběru (oblast, pak její kout) zrušilo H123, tohle je nevrací. Slova napíše až vlastník karty Lucerny, dnes pro ně není schválený řádek (T-43).
- **Hranice:** jen v náhledu, na telefonu nezkoušeno.
- **Nosič:** žádný — zatím jen náhled `docs/nahledy/2026-12-28-prostredi-v4/stranky.py`; kontrola přijde se stavbou v appce.
- Affected doc(s): `docs/nahledy/2026-12-28-prostredi-v4/README.md`, `docs/stav/CODE-tune.md`.

## 2026-12-29 (5) — V4: Zrcadlo nemá vlastní pozadí; slova pod oblastí života jen ke čtení

- **Rozhodl:** owner 2026-12-29 (rozhodnutí): *„v zrcadle ma byt stejna barva jako na pozadi. zrcadlo ndela nove pozadi. originalni rub kamen take zustane jako zaloha.“* · T-43 *„ano“*.
- **Mění (4):** rub kamene je jen čára obrysu, uvnitř je vidět pozadí obrazovky. Zálohy jsou dvě: původní rub s vnitřním rámečkem a hladina.
- **Slova pod oblastí:** tři až čtyři, jen ke čtení, nic se z nich nevybírá; znění teprve vznikne podle karty Lucerny.
- **Hranice:** jen v náhledu, na telefonu nezkoušeno.
- **Nosič:** žádný — zatím jen náhled `docs/nahledy/2026-12-28-prostredi-v4/stranky.py`; kontrola přijde se stavbou v appce.
- Affected doc(s): `docs/nahledy/2026-12-28-prostredi-v4/README.md`, `docs/stav/CODE-tune.md`.

## 2026-12-29 (6) — Díry z dalšího kola: ztracená odpověď, souběh, němý hlas, mazání opuštěných účtů

- **Rozhodl:** owner 2026-12-29 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Ztracená odpověď:** spadne-li spojení během tahu, server čtení strhne a uloží, appka ale hlásila chybu a druhý pokus platil znovu. Appka teď hotový text dohledá v databázi (čtení, výklad, Ask, životní runa). Čtení pro někoho jiného se neukládá, tam to nejde.
- **Souběh:** životní runa, Norny, rozbor jména a Ask berou týž zámek jako čtení; dva požadavky naráz platily model dvakrát a obešly strop Asků.
- **Co nikdo nehlásil:** selhaný hlas a pád serveru jdou do `ops_events` (hlas dvakrát za hodinu = e-mail), hlas, který dorazil a nehrál, hlásí appka; člověku se neukazuje text dodavatele. Prázdná zaplacená odpověď je v účtu; souhrn počítá cenu ze všech volání, ne jen z deníku.
- **Opuštěné účty:** úklid četl nejvýš 1000 profilů (platícího za tisícím by smazal) a řídil se jen přihlášením, které se v trvale přihlášené appce neobnovuje. Čte po stránkách, počítá i poslední čtení a runu dne a před smazáním čte profil znovu. Nikoho se to nedotklo.
- **Dál:** historie ElevenLabs se po selhaném smazání zkouší znovu každý den; deník se načte celý i přes 1000 čtení.
- **Hranice:** kolik čtení se takhle ztratilo, z dat nejde poznat; na skutečném telefonu se ztráta spojení nezkoušela.
- **Nosič:** `verify_server_podvrh.js`, `verify_fronta_ucet.js`, `verify_el_historie.js`, `verify_ops_souhrn.js`, `verify_denik.js` + útoky v `protipriklady.py`.
- Affected doc(s): `RUNAR_BACKLOG.md`, `RUNAR_PRIVACY.md`, `docs/stav/CODE-tune.md`.

## 2026-12-29 (7) — Dárkový kód: ztracená odpověď a pád před připsáním kreditů

- **Rozhodl:** owner 2026-12-29 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Co:** druhý pokus téhož účtu se řídí účetní knihou (`credit_ledger`): připsáno → do 15 minut táž odpověď jako napoprvé, potom „už použitý“; nepřipsáno → kredity se připíšou teď, jen jednou. Výpadek databáze už netvrdí „kód neexistuje“. Každá porucha kódu pošle e-mail (stav `redeem`).
- **Proč:** po ztracené odpovědi appka hlásila „už použitý“, i když kredity přišly; po pádu mezi označením a připsáním by zaplacená karta propadla.
- **Hranice:** v provozu se to zatím nestalo (8 použitých kódů, poslední v říjnu). Kódů starších než účetní kniha se oprava netýká.
- **Nosič:** `verify_server_podvrh.js`, `verify_ops_souhrn.js` + útoky v `protipriklady.py`.
- Affected doc(s): žádný (kód a kontroly).

## 2026-12-29 (8) — Odpověď Asku a hlas patří čtení, u kterého vznikly

- **Rozhodl:** owner 2026-12-29 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Co:** odpověď Asku nebo hlas, které dorazí až po START OVER a dalším tahu, se do nového čtení nedostanou; uložené jsou u svého čtení v deníku. START OVER ve chvíli, kdy se čtení píše, ho jen odloží jako ‹ BACK a po dopsání se ukáže.
- **Proč:** stará odpověď se vypsala do nového čtení a sebrala mu otázku, starý hlas mu sebral tlačítko; zaplacené čtení po START OVER zmizelo z obrazovky.
- **Dál:** neuložené čtení, které server odmítne kvůli podpisu, se neposílá navždy (bez podpisu pryč hned, s podpisem po pátém odmítnutí; výpadek nezahodí nic). Když selže žádost o smazání účtu, jde záznam do `ops_events`.
- **Hranice:** odpověď Asku ke čtení pro někoho jiného se neukládá, po START OVER je pryč.
- **Nosič:** `verify_hlas_appka.js` (I), `verify_fronta_ucet.js` + útoky v `protipriklady.py`.
- Affected doc(s): žádný (kód a kontroly).

## 2026-12-29 (9) — Appka je po nové verzi celá z jedné verze a otevře se i bez signálu; odhlášení platí vždy

- **Rozhodl:** owner 2026-12-29 (pokyn): *„pokračuj v hledání dalších děr a oprav je“*.
- **Co:** `v2/sw.js` podává stránky (čtení, návod, zásady) i skripty z cache téže verze; do té doby šla stránka ze sítě a skripty z cache. Verzi proto zvedá i změna HTML, ikon, písem a hlaviček hostingu (`hooks/pre-commit.py`). Nová verze převezme okno, až je načtené.
- **Proč:** změřeno v prohlížeči: první otevření po nové verzi (vychází denně) jelo na nové stránce se starým kódem a po výměně verze se appka bez signálu neotevřela vůbec.
- **Cena:** po nahrání jede první otevření celé na předchozí verzi a nabídne obnovení; skripty tak jely už dřív.
- **Dál:** odhlášení platí i s vypršelou relací bez odpovědi serveru (do té doby tlačítko neudělalo nic) a odpojí upozornění na runu dne; odběr patřící jinému účtu se zruší · kód z QR karty se předvyplní i v už otevřené appce · runa dne po odhlášení se neukáže a po přepnutí jazyka skončí v novém · životní runa se uloží s jazykem, ve kterém vznikla, i když ho člověk během psaní přepne · jiný účet přihlášený v druhém okně začne na čisté stránce · zpráva Rúnarovi, která nedošla e-mailem, pošle upozornění (stav `line`) a člověku nehlásí chybu · volba o soukromí se nehlásí jako uložená, když se nezapsala.
- **Časový strop:** každé volání ze serveru ven i z appky na server ho má (e-mail, hlas, upozornění, dárkový kód); do té doby jedno zaseknuté spojení zdrželo všechno za ním. Hlídá `verify_mapa_ochran.js`.
- **Večerní verze:** GitHub běh z 28. 12. zdržel o 6 h 43 min a 29. 12. do 23:10 nespustil; plán je nově ve 20:17 UTC (mimo špičku) a noční kontrola čeká na zpožděný běh 10 h, pak pošle e-mail.
- **Fronta kontrol s prohlížečem:** lístek po zabité kontrole platil 15 min, když její číslo procesu dostal jiný program; dvě nahrání tak narazila na strop 20 min. Kdo čeká nebo drží místo, se nově hlásí každých 5 s, po 30 s ticha o něj přijde (`scripts/utils/prohlizec_fronta.js`).
- **Hranice:** zkoušeno v prohlížeči na počítači, ne na telefonu. Lidé s verzí před touhle ji poprvé dostanou ještě postaru.
- **Nosič:** `verify_verze_hlaseni.js` (C), `verify_sw_shell.js`, `verify_odchod_uctu.js`, `verify_server_podvrh.js` (11), `verify_ops_souhrn.js` + útoky v `protipriklady.py`.
- Affected doc(s): `docs/pravidla.md` §4, `docs/projekt-mapa.md`.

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
- **Balíček pisatele:** bez obrazů `v2: off` a bez řádků schváleného oddílu hesla končících 🔶.
- **§8.4 hesla:** řádek s ✅ i ownerovým ❌ bez citace schválených vět do seznamu nepouští nic; `stav_runy.js --over` selže.
- **Karta rozhraní:** `verify_kostra_v4.js --cidlo` hlásí změnu od posledního srovnání (`--srovnano`); commit nezastaví.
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
- **Proč:** řádek platil, žádný rozklad nevznikl a balíček pisateli říkal „write without it“.
- **Co:** čtení V4 bere jen obraz se schváleným rozkladem v hesle (oddíl 7.1); ✦, Zrcadlo a Lucerna bez rozkladu hlásí MISSING.
- **Nosič:** `scripts/utils/zdroje.js` (testy 32, 33) a `scripts/verify_zdroje.js`.
- Affected doc(s): `docs/runy/kenaz.md` §7.1 · `docs/eval/2026-12-19-jadro-cteni/README.md` §96.

