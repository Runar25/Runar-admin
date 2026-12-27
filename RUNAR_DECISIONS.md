# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží jen posledních 7 dní; starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-23 (1) — Appku na Cloudflare nahrává GitHub Actions po každé změně, ne počítač ownera

- **Rozhodl:** owner 2026-12-23 (rozhodnutí): *„ano, priprav automaticke nahravani na cloudflare“*; podobu zvolil CODE-tune.
- **Co:** změna `v2/` nebo `hosting/` na `main` → balíček z gitu, zkouška bez nahrání, nahrání, pak porovnání každého souboru na adrese s gitem. Neshoda nebo chyba = červený běh a e-mail od GitHubu.
- **Proč:** `cf deploy` s kódem 0 neříká, co lidé dostanou (§19); nahrávání z počítače by stálo na širokém přihlášení `cf`, které se po přechodu ruší. Klíč umí jen Workers a dostane ho jediný krok.
- **Hranice:** dokud klíč `CLOUDFLARE_API_TOKEN` v GitHubu není, běh jen varuje a nenahraje nic; po prvním úspěšném běhu se z varování stane chyba. U soukromého repa se běhy počítají do 2 000 minut měsíčně.
- **Nosič:** `.github/workflows/appka-cloudflare.yml` · `scripts/appka_nasad.py --over`.
- Affected doc(s): `RUNAR_BACKLOG.md` („Plán infrastruktury před spuštěním“) · `docs/stav/CODE-tune.md`

## 2026-12-23 (2) — Kenaz zatím z hotových textů, cílem zůstává model (v5.60); obraz čáry vypnutý

- **Rozhodl:** owner 2026-12-23 (rozhodnutí, H238): *„17. bez obrazu. 18. zatim jdeme staticky, at muzeme dokoncit kenaz, ale ultimatne to bude na modelu.“*
- **Co:** `SFERY_VETY.Kenaz` nese jedenáct celých čtení i s ✦ a model je vrací slovo od slova. Věta 2 losuje ze čtyř míst, jméno runy je nejvýš na jednom. K47 v `IMG_VYPNUTE` (mění D 2026-12-03 (4)). Plán vět ze zdrojů (v5.39–v5.59) z kódu pryč.
- **Hranice:** jen EN bez vlastní otázky tazatele; islandsky a s otázkou dosavadní cesta. Oblast, hledání, záměr a jméno člověka text nemění. Doslovnost na produkčním modelu nezměřená (podagent 4/4).
- **Nosič:** `scripts/verify_image_pin.js` (oddíl 7) a útoky v `scripts/protipriklady.py` · slepé čtení vět `scripts/verify_obrazy_navrh.js`.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md`, `docs/runy/kenaz.md` — v témže commitu.

## 2026-12-23 (3) — Hlavní adresa appky je app.therunekeeper.com; stará na ni přesměruje

- **Rozhodl:** owner 2026-12-23 (rozhodnutí, T-15): *„ano, přepni hlavní adresu na app.therunekeeper.com“*; podobu přesměrování zvolil CODE-tune.
- **Co:** `v2/runar-adresa.js`, první skript každé stránky, na staré adrese přejde na novou i s `#kort`, `?rod`, `?src`. Čeká-li přihlášenému neuložené čtení, Ask nebo hlášení, stará appka ho napřed odešle. Upozornění na runu dne ze staré adresy se zruší, jinak by po zapnutí na nové chodilo dvakrát. Mění (5) z 2026-12-22: `noindex` pro `app.` pryč.
- **Proč skript:** GitHub Pages neumí přesměrovat na serveru; ostatní soubory tam zůstávají, web z nich bere písma, styly a config.
- **Hranice:** nová adresa = nové přihlášení a nová ikona na ploše. GitHub Pages a veřejné repo vypnout až po přesunu webu.
- **Nosič:** `v2/runar-adresa.js` · dostupnost nové adresy hlídá `ops-watch`.
- Affected doc(s): `CLAUDE.md`, `RUNAR_PRIVACY.md`, `docs/projekt-mapa.md`, `RUNAR_BACKLOG.md` (krok 8) — v témže commitu.

## 2026-12-24 (1) — Ikona appky je zase Rúnar s kamenem, modrá runa ᚱ končí

- **Rozhodl:** owner 2026-12-24 (rozhodnutí): *„chci zmenit ikonu R na obrzek runara co tam byl predtim.“* Mění 2026-12-05 (7).
- **Co:** `v2/icons` z `v2/assets/runar-app-icon.svg` skriptem `scripts/ikona_appky_runar.py`; jména souborů i manifest beze změny. Pro iPhone a Android výřez bez černých rohů.
- **Hranice:** iPhone si ikonu uloží při přidání na plochu; kdo si appku přidal dřív, musí ji přidat znovu.
- **Nosič:** `scripts/verify_sw_shell.js` (ikony v precache).
- Affected doc(s): `v2/assets/README.md` — v témže commitu.

## 2026-12-24 (2) — Mezi kameny účtů nic: stopy bot pryč v appce i na webu

- **Rozhodl:** owner 2026-12-24 (rozhodnutí): *„odstranime boot print mezi ucty. na vsechn mistech. jsou i v apce.“* Mění jeho přání z 2026-10-20 (hlášení bd915d60).
- **Co:** okno cesty v appce a stránka `/ferdin/` na webu. Kresbu (`stopyRozmisti`) měl web z appky, s ní zmizela i tam; prázdné prvky ve stránce uklízí CODE-web. Nic je nenahrazuje, čárkovaná čára z doby před nimi se nevrací.
- **Nosič:** `scripts/verify_komponenty.js` (třída `journey-stopy` už není v základu, vrácená = FAIL).
- Affected doc(s): žádný — stopy žádný živý doc nepopisoval.

## 2026-12-24 (3) — Audit vzhledu, část appky: jeden zlatý křížek 44 × 44 px, nápověda a zásady s pozadím appky, tabulka zásad se vejde

- **Rozhodl:** owner 2026-12-24 (rozhodnutí) k šesti nálezům CODE-web: *„ano, oprav všech šest věcí“*. **Co:** křížky `.modal-close` a tři další v `runar-reader.css`; nápověda a zásady ho načítají místo vlastní kopie barev.
- **Nosič:** `scripts/verify_telefon.js` (šířka zásad a nápovědy i na 1024 px). Affected doc(s): žádný — hodnoty jen v CSS, soupis komponent v téže změně.

## 2026-12-24 (4) — Úklid pravidel jednou týdně, celá údržba dál jednou za měsíc

- **Rozhodl:** owner 2026-12-24 (rozhodnutí, odpověď na T-20): *„ano, týdně jen úklid, celá údržba jednou za měsíc“*.
- **Co:** úklid = jen pravidla změněná od minula a rychlé kontroly, bez agentů, nejdéle po 14 dnech; celá údržba (A–I) ho zapíše také. `udrzba.py` s neznámým přepínačem vypíše nápovědu, dřív spustil celou údržbu.
- **Nosič:** úlohy `uklid` a `udrzba` v `BEHY` (`supabase/functions/_shared/ops_souhrn.ts`), e-mail po lhůtě; obě lhůty zkouší `scripts/verify_ops_souhrn.js`. **Nasazeno** 2026-12-24: ops-watch v25; claude-proxy v152 (jen odebraný kód stop bot z (2), prompt beze změny).
- Affected doc(s): `RUNAR_UDRZBA.md` — v tomtéž commitu.

## 2026-12-24 (5) — Výklady a kontrola systému přecházejí z CODE-read na CODE-v4

- **Rozhodl:** owner 2026-12-24 (pokyn): *„vsechno predej code v4 at to muze dat vsechno dohromady a nikde se nam to nerozchazi.“*
- **Co:** karta a lab výkladů, `RUNAR_SPREADY.md`, výklady v appce, lab kontroly systému, položky BACKLOGu CODE-read a otevřené otázky. Rozcestník: `docs/eval/2026-12-19-kontrola-systemu/predavka-v4.md`.
- **Hranice:** pravidla, hooky, paměť a údržbu dál mění CODE-tune. Lane CODE-read zůstává v mapě bez tématu.
- **Nosič:** `scripts/utils/lane_mapa.json` (čtyři cesty).
- Affected doc(s): `CLAUDE.md`, `kostra/KOSTRA.md` — v tomtéž commitu.

## 2026-12-24 (6) — Náprava systému platí: šest vět, týden s méně textem, nepotvrzený řádek karty je návrh

- **Rozhodl:** owner 2026-12-24 (rozhodnutí, odpověď na V-41, registr kostry H245): *„Ano, platí“* — krok 1 a šest vět nastavuje CODE-tune, karty V4 označil CODE-v4.
- **Nosič:** žádný — kontrola „ano k přesné větě“ (CODE-v4) a vypnutí textu (CODE-tune) ještě nejsou postavené.
- Affected doc(s): `docs/eval/2026-12-19-kontrola-systemu/naprava.md` — v tomtéž commitu.

## 2026-12-25 (1) — Týden s méně textem: hooky nepřidávají pravidla ke zprávám a nevracejí zobrazenou zprávu, jeden vypínač

- **Rozhodl:** owner 2026-12-25 (rozhodnutí, odpověď na T-21): *„ano, vypni to na týden, šest vět až potom“*. Krok 1 nápravy z 2026-12-24 (6).
- **Co:** `hooks/claude/mene-textu.json` (`zapnuto: true`, 2026-12-25 až 2027-01-01). Ke zprávě se nepřidá paměť, souhrn runy, „co už víme“ ani kostra V4, jen jeden řádek o změně systému; u nástroje jen odkaz na pravidlo, jednou; karta po zhuštění do 2 500 znaků (zkouška na přepisu CODE-tune: 7 594 → 1 896); vadu podoby zprávy kontrola nevrací, připomene ji na začátku dalšího tahu.
- **Platí dál beze změny:** hlídač API, pasti v příkazech, sdílené soubory, podagent bez balíčku, kniha selhání, kontroly commitu a pushe.
- **Zpět:** `zapnuto: false` vrátí všechno. Po týdnu se nic nepřepne samo: karta CODE-tune a CODE-v4 od 2027-01-01 řekne změřit a předložit ownerovi; co chybělo, vrací se po jednom. Teprve pak šest vět do `CLAUDE.md`.
- **Nosič:** `hooks/claude/_mene_textu.py`; oba stavy zkouší `scripts/verify_hooky_claude.py` a samotest `scripts/utils/pravidla_pri_dotyku.py`.
- Affected doc(s): `docs/pravidla.md` (§30) — v tomtéž commitu.

## 2026-12-25 (2) — Appka nezapomíná přihlášení, začíná Rúnarem a jmenuje se jen „Rúnar“

- **Rozhodl:** owner 2026-12-25 (pokyn): *„uz jsem to hlasil neni to oprave … rikal jsem ze to chci napravit“* · *„kdy se znova otevru runara v apce tak si me nepamatuje ani moje nastaveni“*; podoba obrazovky 2026-12-24: *„Runara na uvodu apkky … na 1-2 sec“* (T-17). Název „Rúnar“ doporučil CODE-tune (T-18).
- **Příčina:** (a) přepnutí adresy 2026-12-23 (3): telefon drží přihlášení pro každou adresu zvlášť, na nové začínal prázdný. (b) Po víc než hodině se přihlášení obnovuje po síti; do odpovědi appka ukazovala SIGN IN, ač uložené bylo, a při 429/402 ho supabase-js smazal. Server žádné ownerovo přihlášení nezrušil. (c) Modré ᚱ = ikona z 2026-12-05 v nainstalované appce; oprava 2026-12-24 (1) šla pod stejnými jmény souborů, a tu Android nepozná.
- **Co:** účet z uložené relace platí od první chvíle; 429 a 402 ji nemažou, 400 odhlásí dál; nainstalovaná appka žádá o trvalé úložiště. Úvodní obrazovka `html.uvod` 1–3 s, skripty na konci stránky. Ikony `runar-ikona-*`, `name` „Rúnar“. Hlášení bere jméno z účtu (659b3fef). Chyby appky z nové adresy se od 2026-12-22 zahazovaly, už ne.
- **Hranice:** že (b) byla příčina i u ownerových přihlášení 24. a 25. 12., je nejpravděpodobnější, ne dokázané; smazání úložiště telefonem odsud vidět není. Appka proto opakované přihlášení ohlásí (`repeat sign-in`, ops_events). Appku přidanou na plochu dřív je třeba odebrat a přidat znovu.
- **Nosič:** `scripts/verify_prihlaseni_drzi.js` (smoke, 5 útoků) · `scripts/verify_sw_shell.js`.
- Affected doc(s): `RUNAR_PRIVACY.md`, `v2/assets/README.md`, `docs/stav/CODE-tune.md` — v témže commitu.

## 2026-12-25 (3) — Balíček zdrojů hlásí chybějící stavbu textu a pisatele zastaví

- **Rozhodl:** owner 2026-12-25 (rozhodnutí): *„ano, platí, začni opravou té chyby“* (registr kostry H246).
- **Proč:** po označení 74 řádků jako návrh nedostal pisatel stavbu čtení a balíček hlásil „nothing missing“; zvrat a otázka na konci takhle vypadávaly už předtím.
- **Co:** karta větou „Needed to write — <druh>: …“ říká, bez kterých řádků se text nepíše; neschválený řádek i karta bez věty = MISSING a BLOCKED. Větu má jedno čtení (čtyři věty) a obraz; Zrcadlo, Lucerna, ✦, výklady a životní runa stojí, dokud na ně nepřijde řada. v2 beze změny. Commit kontroluje štítky návrhů jen v přidaných řádcích.
- **Hranice:** hlídá jen balíček; kdo píše bez něj, toho nezastaví. Stroj nepozná, že schválené řádky na dobrý text stačí.
- **Nosič:** `scripts/utils/zdroje.js` (samotest 22–24) · `scripts/verify_zdroje.js` (útoky 10, 11).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`.

## 2026-12-25 (4) — Start appky „Rúnar mluví“; telefon si pamatuje jméno a počet čtení

- **Rozhodl:** owner 2026-12-25 (rozhodnutí, T-22 a T-23): *„runar speaks vzpada nejlepe. jen bych jako prvni … the run keeper a pak RUNAR“*, *„RUNE OF THE DAY jako posledni co se objevi“*, *„delsi varianta pro dlouhe nahravani. nebo po uzavreni apky a calm po znovunacteni. jinak souhlasim.“*
- **Co:** fotka → THE RUNE KEEPER po slovech → RÚNAR vcelku → věta u hlavy → věta dole s horní lištou → tlačítko runy dne. Celé po zavření appky, klidně po obnovení stránky; čeká-li se na síť, mluví i tam. Ťuknutí = všechno hned.
- **Proč účet v telefonu (`runar_ucet`):** na pomalé síti trvá přihlášení 8 s a jméno, počet a tlačítko naskakovaly po odkrytí. Teď jsou hned a server je potvrdí; o čtení a zůstatku rozhoduje dál jen server. Účet se zároveň přestal načítat dvakrát.
- **Tlačítko roste jen z 86 % na 100 %** (owner T-24 nad nahrávkou tří podob: *„dame jedna.“*): růst z ničeho strhne pozornost od vět a působí jako reklama.
- **Past:** neplatnou relaci (400) smaže supabase-js už uvnitř `getSession`, dřív než appka slyší SIGNED_OUT → účet se zapomíná podle stavu „nikdo není přihlášený“, ne podle události.
- **Hranice:** měřeno v prohlížeči s podvrženým serverem, ne na ownerově telefonu. Úplně první přihlášení na telefonu na účet pořád čeká (nejvýš 6 s).
- **Nosič:** `scripts/verify_prihlaseni_drzi.js` (A–K) + útoky v `scripts/protipriklady.py`.
- Affected doc(s): `docs/eval/2026-12-25-start-appky/README.md` · `RUNAR_PRIVACY.md` · `v2/runar-privacy.html` · `RUNAR_BACKLOG.md` · `docs/stav/CODE-tune.md`

## 2026-12-25 (5) — Platný řádek karty jen s ownerovým „platí“ k přesné větě

- **Rozhodl:** owner 2026-12-25 (rozhodnutí): *„Ano, postav“* (registr kostry H247; krok 2 nápravy H245).
- **Proč:** značku ✅ si dávala session, která řádek psala; kontrola kostry pustila všechno, co citovalo výrok, který táž session vedla jako rozhodnutí.
- **Co:** nový nebo změněný obsahový řádek karty V4, řádek jádra 4J a pravidlo textu platí jen se záznamem v `kostra-v4-ano.json`; záznam píše jen `ano.py` z přepisu (moje zpráva s větou pod číslem + jeho „platí“ k číslu). Řádky platné před 12-25 jsou v základu zamčeném otiskem.
- **Hranice:** stroj neporovná anglický řádek s českou větou, kterou viděl. Pouští se při odeslání (smoke), ne při commitu — `hooks/pre-commit.py` patří CODE-tune. Mapu mimo řádky 4J nehlídá.
- **Nosič:** `scripts/verify_kostra_v4.js` (`zkontrolujAno`, útoky v `--test`) · `scripts/utils/ano.py` (`--test`) · `smoke.py` (KOSTRA V4).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `docs/eval/2026-12-19-kontrola-systemu/naprava.md`.

## 2026-12-25 (6) — Kontrola „ano“ porovnává anglický text karty, ne český překlad

- **Rozhodl:** owner 2026-12-25 (pokyn): *„navrhy se delaji jen anglicky! mi komunikujeme cesky, ale texty pro runara anglictky. tim nerikam nic noveho.“* (registr kostry H248).
- **Proč:** kontrola z (5) chtěla českou větu — ukazoval by se mu překlad a stroj by ho se souborem neporovnal.
- **Co:** v mé zprávě musí pod číslem stát anglický text řádku (všechny jeho buňky kromě značky stavu); `ano.py zapis` už nebere `--veta`. Ověření záznamu bere text ze souboru karty, ne ze záznamu. Nahrazuje hranici z (5) o české větě.
- **Hranice:** nepozná, jestli textu rozuměl; český výklad vedle textu nehlídá.
- **Nosič:** `scripts/utils/ano.py` (`--test`, 33 případů).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `docs/eval/2026-12-19-kontrola-systemu/naprava.md`.

## 2026-12-25 (7) — Text ke čtení písmem Literata, v appce i na webu; velikost si člověk nastaví

- **Rozhodl:** owner 2026-12-25 (rozhodnutí): *„libi se mi tvoje navigace, vetsi text runy. gemini text, tvoje tlacitka“* · *„ano, udělej to v appce i na webu s dnešní zlatou“* (W-6, W-7).
- **Proč:** dlouhý text kurzívou Cormorant se špatně četl; nápověda v poli Ask měla kontrast 2,0 : 1.
- **Co:** Literata (rovně, 18 px, #E6E2D8) nahrazuje Cormorant všude; Rúnarova zlatá myšlenka zůstává kurzívou. Cinzel, kameny a zlatá #FFBF00 beze změny, navigace, jméno runy u čtení a tlačítka o něco větší. „Aa“ u čtení mění velikost a řádkování Rúnarova textu.
- **Nevzato z Gemini:** Inter v navigaci a tlačítkách, tlumenější barvy a Google Fonts odkazem (písmo hostujeme u nás, 2026-10-10 (32)).
- **Nosič:** zadání pro appku `docs/nahledy/2026-12-25-literata/README.md`; web `web/site/`, `scripts/web_runy.py`. Nasazuje se appka a hned po ní web.
- **Nasazení pozastavil owner 2026-12-26:** *„ma to byt promyslene predtim nez se to nekam posle!“* Appka zůstává v podobě v987. Vyzkoušená verze písma je v commitu 594d8b6 (velikosti, měření, kontroly), „Aa“ v `docs/nahledy/2026-12-25-literata/aa.patch`. Nasadí se naráz podle jednoho zadání velikostí pro celou appku, které připraví CODE-web a schválí owner.
- Affected doc(s): `docs/stav/CODE-web.md`.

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
