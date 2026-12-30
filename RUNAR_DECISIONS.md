# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží nejvýš posledních 7 dní (nevejde-li se to pod strop řádků, méně); starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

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
