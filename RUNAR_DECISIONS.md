# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží jen posledních 7 dní; starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-16 (1) — RUNAR_DECISIONS.md drží 7 dní, starší záznamy v archivu po měsících

- **Rozhodl:** owner 2026-12-15 (rozhodnutí): *„decision přece nemůže mít 15 000!!“* · *„1. ano“* k návrhu přestavby (DECISIONS 2026-12-15 (2)).
- **Co:** 14 892 řádků → 7 souborů `docs/archive/RUNAR_DECISIONS-RRRR-MM.md` + hlavní soubor se záznamy od 2026-12-09; obsah i pořadí beze změny (ověřeno spojením). Posun okna: `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`. Celou historii čtou nástroje jen přes `scripts/utils/rozhodnuti.js` (uz_vime, čísla záznamů, append-only pořadí); kontrola nosiče a „Affected doc“ běží jen na hlavním souboru — archivované záznamy ji prošly, když vznikly.
- **Hranice:** odkazy „DECISIONS 2026-10-21 (4)“ najde uz_vime a grep v `docs/archive/`; čtenář, který otevře jen hlavní soubor, starší záznam nevidí.
- **Nosič:** `scripts/utils/rozhodnuti.py` (samotest ve smoke u ㉩) · `scripts/verify_doc_length.js` (výjimka „trvalá“ zrušena — přeteče-li soubor strop, archivuj).
- Affected doc(s): `RUNAR_DECISIONS.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

---

## 2026-12-16 (2) — Kostra celého Rúnara: rozcestník a karta „Rúnar“ se načtou každé session, pravidla pro texty jsou data

- **Rozhodl:** owner 2026-12-15 (rozhodnutí): *„1. ano 2. ano“* k přestavbě (D 2026-12-15 (2)); stížnost *„code V4 vůbec nevěděl, jaká je definice Rúnara, jak mluví“*.
- **Co:** `kostra/KOSTRA.md` (jediný rozcestník obsahu, EN) a `kostra/runar.md` (kdo je Rúnar, jak mluví, co čtení musí — EN, definice „druh čtení“ přešla sem z RUNAR_DESIGN.md) importuje CLAUDE.md, takže je session má od startu i po compactu; `kostra/pravidla-textu.json` = 13 pravidel pro každý text s naším výkladem, vzory a odmítnutými větami; IS soubory založené. MEMORY.md už jen pracovní rozcestník; §20: při sporu produkce, pak karta, pak záznam.
- **Hranice:** karty V4 zůstávají česky v `docs/eval/2026-11-26-v4-sfery/kostra-v4/`, dokud je převedou jejich session (mění se právě teď); rozcestník na ně ukazuje.
- **Nosič:** CLAUDE.md (import) · `scripts/verify_pravidla_textu.js` (pre-commit, smoke) · `scripts/verify_jazyk_ui.js` OBSAH + `kostra/` · `scripts/verify_definice.js`.
- Affected doc(s): `CLAUDE.md`, `memory/MEMORY.md`, `RUNAR_DESIGN.md`, `kostra/KOSTRA.md`, `kostra/runar.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

---

## 2026-12-16 (3) — Přestavba na kostru celého Rúnara dokončena; zkouška orientace 9/10, karty V4 převedou jejich session

- **Rozhodl:** owner 2026-12-16 (pokyn): *„už to konečně udělej“* · *„chci, aby proběhla celá automaticky, bez mého zásahu“* (noční běh se zastavil na povolení).
- **Co:** kroky K1–K11 plánu, souhrn a zkoušky v `docs/eval/2026-12-15-kostra-runara/ZPRAVA.md`. Zkouška orientace ze startovního textu: PŘED 3 z 10 bez odpovědi, PO 9 z 10 správně s odkazem na kartu. Texty agentů bez porušení pravidel před (životní runa) i po (Zrcadlo — druh, jehož karta pravidla neměla).
- **Hranice:** karty V4 a RUNAR_DESIGN (stavba čtení, obraz) zůstávají česky; rejstřík zůstal v labu V4; obrácená páka na textech neproběhla; zkouška orientace byla nad sestaveným startovním textem, ne nad živou novou session.
- **Nosič:** CLAUDE.md (import karty a rozcestníku) · `scripts/verify_pravidla_textu.js` · `scripts/verify_ulozeni.js` · `scripts/verify_jazyk_ui.js`.
- Affected doc(s): `docs/eval/2026-12-15-kostra-runara/README.md`, `kostra/KOSTRA.md` — týž den.

---

## 2026-12-16 (4) — Karty a rozcestník kostry V4, mytologie a postupy psaní jsou anglicky (+ prázdné IS); Zrcadlo 2–3 věty, střed výkladu bez obrazu

- **Rozhodl:** owner 2026-12-16 (pokyn a rozhodnutí, rejstřík H167–H170): *„vsechno z ceho se cerpa.“* · *„zrcadlo musi byt delsi. 2-3 vety“* · *„jestli spready tak spis ne“* · *„1. zatim nechame.“*
- **Co:** `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` a všech 11 karet v `kostra-v4/` přepsané do EN beze změny obsahu, k nim prázdné `.is.md`; `RUNAR_MYTOLOGIE.md`, `RUNAR_SPREADY.md`, `docs/postup-obraz.md`, `docs/postup-zivotni-runa.md` totéž. Stroje čtou anglické štítky karet (`**State:** STABLE | MOVING | POSTPONED`, `## Gaps and open`, `## On the table`, `## Cards`, `## Map`, `## All of Rúnar`). Karta Zrcadla: 2–3 věty, délka se ověří na ukázkách (H167); jádro 4J4 má výjimku pro výklady (H168); ❓84 uzavřena (H170) — karta `kostra/runar.md`.
- **Hranice:** rejstřík ownerových slov (`kostra-v4-historie.md`) zůstává česky jako doklad; `RUNAR_DESIGN.md` zůstává český původ a doklady; platné z něj přechází do karet `kostra/cteni-v2.md` a `kostra/slova-pro-model.md` (další commit); `RUNAR_POPISY_RUN.md` je jen původ a nahrazují ho hesla run. Překlad dělali agenti; obsah ověřen kontrolou kostry (H-značky, odkazy, stavy), ne čtením každé věty proti originálu.
- **Nosič:** `scripts/verify_jazyk_ui.js` (OBSAH + kostra V4, mytologie, výklady v2, postupy) · `scripts/verify_kostra_v4.js` (EN štítky) · hooky `runar-oznameni.py`, `runar-context.py` (testy `verify_hooky_claude.py`).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra/runar.md`, `kostra/KOSTRA.md`, `RUNAR_MYTOLOGIE.md` — týž den.

---

## 2026-12-16 (5) — Věta nad čtením: „They show where to look.“; návod smí mluvit jako Rúnar, ale vypráví tentýž kruh; jedno místo pro pravdu

- **Rozhodl:** owner 2026-12-16 (rozhodnutí): *„1. a jen nejlepsi.“* · *„3. tak jak je“* (věta a beze změny) · k návodu *„pokud to mluvi jako runar tak jo. ale cely pribeh musi zapadat do sebe“* (H171) · *„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda“* (H172, potvrzeno „1. ano 2. ano“).
- **Co:** `UI_TEXT.hero_quote` EN „The runes do not predict your fate. They show where to look.“, IS „Rúnirnar spá ekki fyrir um örlög þín. Þær sýna hvert á að líta.“ (Greynir čisté, korpus „sýna hvert“ 344). Stará věta tvrdila něco o člověku (❓R1 uzavřena). Karta „Rúnar“: výjimka z třetí osoby pro texty, které Rúnara představují, s podmínkou téhož příběhu (H171). H172 v rejstříku a rozcestníku V4; mechanismus čeká na plán.
- **Hranice:** návod „How a reading works“ zůstává, jak je — popisuje dnešní appku (v2); Zrcadlo a Lucerna v něm budou, až V4 přejde do appky.
- **Nosič:** `UI_TEXT.hero_quote` (`v2/runar-translations.js`, jediné místo věty) · `scripts/verify_kostra_v4.js` (H171, H172 musí stát v kartě) · H172 mechanismus čeká na plán.
- Affected doc(s): `kostra/runar.md`, `kostra/cteni-v2.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

---

## 2026-12-16 (6) — Balíček zdrojů: kdo píše text, bere jen schválené z jednoho místa a řekne, jestli podle v2, nebo V4

- **Rozhodl:** owner 2026-12-16 (rozhodnutí; H172, H174–H179): *„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda“* · *„1. ano mer napred“* · *„1. ano udelje. 2. ano.“*
- **Co:** tabulka „Sources by kind of work“ v `kostra/KOSTRA.md`; `scripts/utils/zdroje.js` skládá jen schválené (návrh jen jménem jako „není zdroj“, díra = MISSING APPROVED SOURCE, runa bez hesla dočasně text z Kolekce, sféry povinné u single, Zrcadla, Lucerny, ✦ a obrazu, „už zkoušeno“ zvlášť, `--nove`, hlavička s otiskem). Podagent bez balíčku nevyrazí; zpráva ownerovi s ukázkou textu chce řádek „Podle:“. Měření před (`docs/eval/2026-12-16-zdroje-podle-prace/`): 3 ze 3 agentů otevřeli laby, 2 na nich postavili obsah.
- **Hranice:** stroj vidí, co balíček nesl a co hlavička tvrdí, ne co pisatel opravdu četl; zkouška s balíčkem na stejných třech úkolech je další krok.
- **Nosič:** `scripts/verify_zdroje.js` (commit, smoke) · `scripts/utils/pravidla_pri_dotyku.py` (podagent) · `hooks/claude/runar-zprava-check.py` (pravidlo 12).
- Affected doc(s): `kostra/KOSTRA.md` — týž den.

## 2026-12-17 (1) — Záznam pokusů runy leží vedle hesla; pisatel ho nedostává, hotový návrh se proti němu kontroluje
- **Rozhodl:** owner 2026-12-17 (rozhodnutí; H182): *„takze protoze jsem nekde rekl ma tam byt vsechno tak to budes delat i kdyz to neni dobre? … udelej lepsi reseni.“* · *„3. ano 4. ano“*. Podnět Gemini (soubor nafouklý, model odmítnutá znění recykluje).
- **Co:** heslo `docs/runy/<runa>.md` nese jen platné; „už zkoušeno“ a rozpory v `docs/runy/<runa>.zkouseno.md` (Kenaz první, Isa a Tiwaz zatím oddíl v hesle). `zdroje.js`: balíček místo záznamu jen počet a cestu (Kenaz single 501 → 319 řádků); `--check` zastaví větu blízkou odmítnutému řádku a vypíše řádky téže části pro session. IS hesla stejně silná jako EN (`docs/postup-zivotni-runa.md` oddíl 8). **Hranice:** shoda je po písmenech: přeformulovanou kopii chytí (hvízdání 0,47), tentýž nápad jinými slovy ne (0,18) — ten hlídá session čtením řádků téže části.
- **Nosič:** `scripts/utils/zdroje.js --test` (18–21) · `scripts/verify_jazyk_ui.js` (záznam bez IS dvojčete, čeština hlídaná).
- Affected doc(s): `kostra/KOSTRA.md`, `docs/postup-zivotni-runa.md` — týž den.

## 2026-12-17 (2) — Konvice v appce bez hvízdání v rukou; napětí sfér se píšou pěti posuny
- **Rozhodl:** owner 2026-12-17 (rozhodnutí; H184): *„1. ano 2. ano 3. ano 4. ano“* na mé otázky (hvízdání pryč, pět posunů, vějíř jen obsahem, sféry tří obrazů).
- **Co:** `SFERY_VETY.Kenaz.konvice` má jedno pokračování (produkční `_vetyPlan`, 20 losů: hvízdání 0, dřív 9); záznam slepého čtení překlíčován |1 → |0. Jak se píše napětí: karta `sfery-a-obrazy.md` řádek tension.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (otisk věty k slepému čtení) · `scripts/verify_kostra_v4.js` (H184 v kartě). **Nasazeno** 2026-12-17: `claude-proxy` v141 = v5.52-kettle-one, SW v960; `nasazene_vs_repo.py` = HEAD.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

## 2026-12-17 (3) — Přihlášení kódem: čekající kód přežije nové načtení stránky
- **Rozhodl:** owner 2026-12-17 (rozhodnutí): *„1. ano, oprav to a nasaď“* na plán opravy hlášení 8a780beb (tester kód dostala, neměla kam ho vložit).
- **Co:** e-mail a čas žádosti v `localStorage` (`runar_auth_code`) nejvýš `AUTH_CODE_VALID_MIN` (`v2/runar-config.js`, kopie „Email OTP Expiration“ v Supabase); po startu okno rovnou u políčka; „request this after“ ukáže políčko; prošlý kód poznán z času (`auth_code_expired`); věta o spamu v `auth_code_sent` EN + IS; smaže přihlášení i „Use a different email“. Commit 54f8ddf.
- **Nosič:** `scripts/verify_prihlaseni_kodem.js` (smoke, 9 stavů, `--test` 4 útoky) · `scripts/protipriklady.py`. **Nasazeno** 2026-12-17: SW v962; `claude-proxy` v142 (balík nese jen novou konstantu configu, prompt v5.52-kettle-one beze změny); `nasazene_vs_repo.py` = HEAD.
- Affected doc(s): `RUNAR_PRIVACY.md` (řádek „účet a přihlášení“) — týž den.

## 2026-12-17 (4) — „Kdo co dostane“ má jedno místo a kontrola definic čte i karty V4; kontrola významu runy měří schváleným heslem

- **Rozhodl:** owner 2026-12-17 (pokyn): *„tohle je komentoani a opravovani niceho. jak to ze se to deje. najdi reseni a udelje nejlepe jak to jde!“* (H187, k ✦ „jen Rune Seeker“ × „pro každého“) a (pokyn) *„6. takze asi je potreba najit reseni a opravit“* (kontrola vytkla čtením Kenazu jiný smysl než starý popis). **Provedl:** CODE-read (Rúnar V4).
- **Co:** (a) příčina opakované opravy: `scripts/verify_definice.js` nečetl karty kostry, rozcestník a karty V4 ani hesla run, takže po opravě H183 zůstalo v rozcestníku V4 „✦ (Rune Seeker)“. Teď je čte a „Who gets what“ je definice `who-gets-what` na jednom místě (`docs/eval/2026-11-26-v4-sfery/kostra-v4.md`); tytéž vzory hlídají i zprávu ownerovi. Ownerova otázka, zda Standard a Premium vidí ✦ i Zrcadlo, nebo Zrcadlo místo ✦, zůstává otevřená (karta myšlenky, bod 87). (b) soudce VD29 (`docs/kostra/soudci/VD29.md`) bere za měřítko oddíl 2 hesla runy, nese-li ✅; starý popis jen u run bez něj; výstup nese `zdroj`.
- **Ověřeno:** kontrola definic chytí starou větu rozcestníku i „only for Rune Seeker“, čistý stav projde (222 souborů). VD29 na týchž 17 čteních: dřív ano 6, teď ano 1 (předaná svíčka: sdílení bez ztráty nekryje žádný řádek M), dvě těsná „ne“. **Hranice:** soudce je shovívavý (kalibrace 1 z 12) a sedm řádků M mu dává víc míst, kde se chytit; změna ubírá plané nálezy, nové vady nenajde. n = 14 čtení Kenazu, jeden soudce.
- **Nosič:** `scripts/verify_definice.js` + `scripts/utils/pojmy.json` (`who-gets-what`) · útoky v `scripts/protipriklady.py` (㊞) · `docs/kostra/soudci/VD29.md`.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — v témže commitu.

## 2026-12-19 (2) — Pravidla pro obraz mají jedno místo: řádky T14+ v pravidlech pro texty, se všemi jmény a zdroji; hledání je ukáže pod kterýmkoli jménem

- **Rozhodl:** owner 2026-12-19 (rozhodnutí, H191): *„pokud mame 4 definice na jednu vec, ale nic co by je spojilo tak to neni dobre. mam byt jedno misto ktere vezme ty definice a udela z jich jenu a porad dokaze ukazat na to z ceho to vniklo“*; k novým slovům *„jak to vyresit? poradne!“*. Spouštěč: zkouška skutečnosti stála na pěti místech pod čtyřmi jmény a session ownerovi napsala, že chybí.
- **Co:** nic nového se nestaví, rozšiřuje se „jedna definice na pojem“ (2026-12-13 (1)) a jedno místo pravidel pro texty (2026-12-16): 11 pravidel pro obraz jako řádky T14–T24 v `kostra/pravidla-textu.json` (`applies_to: image`), každý s jedním zněním, výkladem, `also_called` (všechna jména téhož pravidla, česky i anglicky), `source` (všechna místa, ze kterých vznikl) a `phase` (psaní / kontrola). `zdroje.js` je dává pisateli obrazu; `uz_vime.js` vytiskne řádek jako „PLATNÉ PRAVIDLO“, zazní-li kterékoli jeho jméno.
- **Nové slovo pro starou věc** = položka do `also_called`, ne nové pravidlo.
- **Hranice:** jméno, které v `also_called` není, projde poprvé bez povšimnutí; síto se zahušťuje. Řádky jsou výklad session, owner je ještě nečetl. `docs/postup-obraz.md` zatím nese i stará znění (při sporu vyhrává řádek); zkrátí se, až owner řádky přečte. Pravidla Zrcadla, Lucerny a otázky v řádcích nejsou.
- **Nosič:** `kostra/pravidla-textu.json` · `scripts/utils/zdroje.js` (`DRUH_PRAVIDEL`) · `scripts/utils/uz_vime.js` · `scripts/verify_pravidla_textu.js` (tvar řádků).
- Affected doc(s): `kostra/pravidla-textu.json`, `docs/postup-obraz.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` — commit před tímto záznamem.

## 2026-12-19 (1) — Výklad při hlasu: tvar výkladu nahoře, svítí čtený kámen, pod ním jeho místo, zlatí se jeho text (varianta D)
- **Rozhodl:** owner 2026-12-19 (rozhodnutí): *„D bych udelal ted pro V2 na vyzkouseni. a C v zaloze, je mozne ze ho pouzijeme pro V4“* po náhledu `docs/nahledy/2026-12-17-vyklad-hlas-tvar.html` (hlášení 7a9be37d).
- **Co:** u výkladů (Norny, Kříž, Podkova, Yggdrasil) místo řady run tvar výkladu (rozmístění jako sloty tahu); za hlasu se přilepí pod horní lištu a zmenší, svítí kámen čtené části, pod tvarem její místo (`SPREAD_CONFIG` positions), text se zlatí a stránka ho posouvá; klepnutí na kámen posune hlas. Kde hlas je, se odhaduje z délky textu — časy hlasu (`/stream/with-timestamps`) čekají na ownera. Single beze změny.
- **Nosič:** žádný — vzhled na vyzkoušení, ověřeno v prohlížeči (Podkova s tichou nahrávkou: kámen, místo, zlato, klepnutí, konec; tvary Kříže, Norn a Yggdrasilu); kontrola přijde, až owner variantu potvrdí.
- Affected doc(s): `RUNAR_BACKLOG.md` (7a9be37d) — týž den.

## 2026-12-19 (3) — Výklad při hlasu jde podle časů slov z ElevenLabs, ne podle odhadu z délky textu
- **Rozhodl:** owner 2026-12-19 (rozhodnutí): *„ano, zapni ukládání časů“* po zkušebním hlasu (`docs/eval/2026-12-19-casy-hlasu/`: stejná cena, odhad předbíhá o 0,4–1,0 s).
- **Co:** `elevenlabs-proxy` volá `/with-timestamps` místo `/stream` a z času znaků spočítá začátek každého slova čtení (`_shared/voice_casy.ts`); vrací je jako `casy` u nového hlasu a u uloženého čtení je drží ve `voice_tickets.casy`, aby šly i s přehráním z úložiště. Appka (`_vtZacatky`) bere začátek první věty každé části z časů; nesedí-li slova hlasu na čtení (počet nebo slovo), časy nejsou a jede odhad jako dřív.
- **Hranice:** starší nahrávky časy nemají (odhad). Bez sloupce `casy` (`sql/2026-12-19_casy_hlasu.sql`) jde nový hlas s časy, jen opakované přehrání uloženého hlasu odhaduje. Vzorek: jedna odpověď EN a jedna IS (3 části, 2 značky režie).
- **Nosič:** `scripts/verify_casy_hlasu.js` (smoke ㊠): skutečná odpověď ElevenLabs EN+IS (`scripts/golden/casy_hlasu_vzorek.json`), nesoulad → null, `_vtZacatky` z appky s časy i bez nich, cesta kódem v proxy. **Nasazeno** 2026-12-19: `elevenlabs-proxy` v54 (`nasazene_vs_repo.py` = HEAD, bez přihlášení 401), SW v965; na živé stránce (v966) `_vtZacatky` s časy i bez nich. Sloupec `casy` čeká na SQL.
- Affected doc(s): `RUNAR_PRIVACY.md` (Retence + práva: časy u záznamu „zaznělo“), `RUNAR_BACKLOG.md` (7a9be37d) — v tomtéž commitu.

## 2026-12-20 (1) — Runa podle jména: kdo ji zmíní nebo o ní píše, dostane sám její záznam pokusů
- **Rozhodl:** owner 2026-12-20 (pokyn) k větám runy dne Jery: *„stop chaosu. vsechno musi byt zapsane tak ze ho ostatni session automaticky najdou kdy se jen dotknout JERA!“*
- **Co:** záznam pokusů `docs/runy/<runa>.zkouseno.md` (jediné místo všeho, co se s runou myslelo a zkoušelo, H178) je teď oblast hooku `pravidla_pri_dotyku.py` (`oblasti_run`): zápis nebo příkaz, který runu jmenuje (i v českém pádu: „s jerou“, „k Jeře“), nebo dotyk jejího hesla jednou za session zastaví a ukáže záznam, dlouhý chce napřed Read. Zpráva ownera nebo jiné session, která runu jmenuje, dostane odkaz na záznam (`runy_ve_zprave` v `hooks/claude/runar-oznameni.py`). Seznam run = soubory záznamů; runa bez záznamu nic nespustí, takže materiál k runě bez hesla patří do jejího záznamu, ne do zásobníku.
- **Hranice:** jméno se pozná jen anglicky (a v českých pádech), islandské jméno runy ne. Text, který runu nejmenuje (jen její obraz), záznam nespustí.
- **Nosič:** samotest `pravidla_pri_dotyku.py --test` (66–68) · `scripts/verify_hooky_claude.py` (runa ve zprávě).
- Affected doc(s): žádný — mechanismus popisuje sám sebe v hlavičkách funkcí; KOSTRA „Rune meaning“ místo záznamu už jmenuje.

## 2026-12-20 (2) — Rúnar V4 dostala vlastní jméno CODE-v4; pravidla při dotyku připomínají, nezastavují
- **Rozhodl:** owner 2026-12-20 (rozhodnutí) k otázkám 23–24 kontroly systému: *„ok. takze rozdelit code read a code V4. v4 dela vesmes kostru v4, jadro, a vsechno kolem v4 23.-24. udelej to tak aby to fungovalo! najdi reseni sam.“*
- **Zjištěno:** jméno CODE-read nesly dvě session (Runar-read a Rúnar V4), git ani karta session nepoznaly, kdo co udělal; od 2026-12-17 obě upravily 11 stejných souborů. Od 2026-11-01 98 zastavení „přečti pravidla a zopakuj“ — 65× následoval týž nebo skoro týž krok (`docs/eval/2026-12-19-kontrola-systemu/README.md` oddíl 8).
- **Co:** (1) lane **CODE-v4** `[v4]` = Rúnar V4 (kostra V4, jádro čtení, hesla run, obrazy, vše kolem V4); CODE-read `[read]` = jen Runar-read (výklady). Jméno znají `verify_commit_identity.js`, `commit_vlastni.py`, karta session (`hooks/claude/runar-context.py`), mapa témat. (2) `pravidla_pri_dotyku.py`: pravidla k oblasti, výzva k dohledání a podobná místa jdou jako připomenutí k výsledku nástroje (krok proběhne); už viděné pravidlo se neukáže; zastaví dál jen škody (pasti v příkazech, sdílený soubor mimo commit_vlastni, §11 escape, neviditelné znaky, podagent bez balíčku).
- **Měří se týden:** % zastavených kroků (bylo 6 %), porušení pravidel (smoke, výtky Stop hooku, ownerovy výtky). Pravidlo porušené podruhé se vrací mezi zastavující (§30). Další kroky (vlastník souboru, soubor stavu lane, pravidla podle cesty, kratší CLAUDE.md) až po měření.
- **Nosič:** samotest `pravidla_pri_dotyku.py --test` (86 případů, 2b a 5 upravené) · `verify_commit_identity.js` (smoke ㉛) · `verify_hooky_claude.py`.
- Affected doc(s): CLAUDE.md („N paralelních session“) · kostra/KOSTRA.md · docs/eval/2026-11-26-v4-sfery/kostra-v4.md

## 2026-12-20 (3) — Stav run skládá stroj ze záznamu pokusů: fáze, další krok, čeká na ownera; schválené texty v hesle

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H203): *„ano postav to“* k řešení z labu jádra oddíl 13.4 (H201: *„kenaz je rozdělaný, a ty nevíš, v jaké je fázi, pokud ti neřeknu … tvoje lepší řešení je jen krátkodobé“*).
- **Co:** `scripts/utils/stav_runy.js` skládá `docs/kostra/stav-run.md` (sféra × vrstva se schválenými a čekajícími kusy, další krok podle pořadí vzoru Kenazu, „čeká na ownera“ podle stáří, rozpor sféry heslo × appka) a v hesle Kenazu oddíl 8.4 schválené texty vrstev; ručně se nic nepíše. `scripts/verify_stav_run.js` (smoke, útoky) spadne, když se po zápisu do záznamu stav nepřeskládá.
- **Proč takhle:** z 23 opatření od 1. 11. vydrželo jen to, co se skládá strojem nebo hlídá na souboru; ukazování textu a ručně psaný stav se vracely (lab jádra oddíl 13.2).
- **Hranice:** „čeká na ownera“ pozná jen řádky označené „shown/waiting for the owner“ nebo „🔶 open“; brána podle fáze na úrovni sféry zatím není (štítek návrhu sféru nenese); appka Kenazu jede dál na sedmi sférách (přechod na tři = změna produkce, jen s ownerovým ano); automatické přeskládání v pre-commitu a změnu hooku „runa podle jména“ dělá CODE-tune.
- **Nosič:** `scripts/verify_stav_run.js` (smoke) · `scripts/protipriklady.py` (útok: schválený řádek bez přeskládání).
- Affected doc(s): `docs/eval/2026-12-19-jadro-cteni/README.md` (oddíl 13) · `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` · `docs/runy/kenaz.md` (oddíl 8.4)

## 2026-12-20 (4) — Hesla a záznamy run píše jen CODE-v4; stav run se přeskládá v témže commitu; zmínka runy dostane souhrn, ne celý záznam
- **Rozhodl:** dohoda CODE-tune × CODE-v4 2026-12-20 na ownerův pokyn *„stop chaosu“* a jeho *„ano, postav to“* ke stavu run (H201); Kenaz psaly za tři dny tři session.
- **Co:** (1) pre-commit zastaví commit, který mění `docs/runy/*` a nepodepisuje ho CODE-v4 (výjimka `RUNAR_RUNY_OK="<důvod>"`, log `.git/runar-runy.log`). (2) Nese-li commit záznam, heslo, `v2/runar-character.js` nebo skladač, pre-commit složí `docs/kostra/stav-run.md` a blok schválených textů v hesle z INDEXU (dočasná kopie, `RUNAR_ROOT`) a přidá je do commitu; post-commit srovná hlavní index (`GENEROVANE_OBSAH`). (3) Hook „runa podle jména“ (2026-12-20 (1)) dává při zmínce runy souhrn (`souhrn_runy`: stav, oddíly záznamu s počty, řádky s ownerovým ✅/👍, cesta); celý záznam jen při zápisu do záznamu nebo hesla.
- **Hranice:** zkoušeno ve worktree (brána bez výjimky stojí, s výjimkou projde; přeskládání jde do commitu a index zůstane čistý). Ostrý commit CODE-v4 přes `commit_vlastni` neověřen.
- **Nosič:** `hooks/pre-commit.py` · `hooks/post-commit.py` · samotest `pravidla_pri_dotyku.py --test` (66, 66b) · `scripts/verify_hooky_claude.py` · `scripts/verify_stav_run.js` (smoke).
- Affected doc(s): žádný — pravidlo „docs/runy píše jen CODE-v4“ stojí v `kostra/KOSTRA.md` (keeps it: CODE-v4) a hlídá ho stroj.

## 2026-12-20 (5) — Každý soubor má jednoho vlastníka (mapa, brána v pre-commitu); každá lane má krátký soubor stavu s otázkami ownerovi pod trvalým číslem
- **Rozhodl:** owner 2026-12-20 (pokyn) ke krokům 2 a 3 plánu z labu kontroly systému (oddíl 8): *„23.-24. udělej to tak aby to fungovalo! najdi řešení sám“* a *„pokračuj s vlastníkem souborů a souborem stavu lane“*.
- **Co:** (1) `scripts/utils/lane_mapa.json` = kdo vlastní kterou cestu (nejdelší shoda vyhrává, co tam není, je společné). Pre-commit zastaví commit lane, který nese cizí cestu; výjimka `RUNAR_VLASTNIK_OK="<důvod>"` (log `.git/runar-vlastnik.log`). Brána „docs/runy jen CODE-v4“ z (4) je teď řádkem mapy (`RUNAR_RUNY_OK` platí dál). (2) `docs/stav/<lane>.md`: téma, cíl, další krok, pozor na, otázky ownerovi s trvalým číslem (R- read, V- v4, T- tune, S- tree, W- web), strop 4000 B; karta session ho ukáže po startu i compactu. Výjimka z „stav session nepiš do docu“: jen tenhle soubor, přepisuje se.
- **Proč takhle:** za týden do 2026-12-20 upravovaly tytéž karty kostry V4 tři session a owner slyšel totéž ze dvou stran; otázky číslované znovu v každé zprávě owner nevěděl přiřadit (*„odkazuj, na který bod se to vztahuje“*, H196). Ručně psaný stav se dřív vracel (2026-12-20 (3)) — proto ho hlídá smoke a karta ho ukazuje sama.
- **Hranice:** brána zkoušena ve worktree (CODE-read na `docs/runy/` stojí, s důvodem projde a zapíše se, CODE-v4 projde). Soubor stavu zatím má jen CODE-read; ostatním lane karta a smoke žlutě řeknou, ať ho založí. Zda session stav opravdu přepisují, měří týden 2026-12-27 (lab kontroly systému 8.3).
- **Nosič:** `hooks/pre-commit.py` · `scripts/utils/lane.py` (`--test`) · `scripts/verify_lane.py` (smoke ㊡) · `hooks/claude/runar-context.py` (`blok_stav`).
- Affected doc(s): `CLAUDE.md` („N paralelních session“, řádek Git)

## 2026-12-20 (6) — Kenaz v appce na tři sféry hesla; pokračování věty 3 podle dávky B; konvice a lžíce s novou větou 1; svíčka vypnutá (v5.53)

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H206): *„1. ano 2. ano 3.ano“* k napětím A1–A7, pokračováním B1–B9 podle sloupce výsledek (lab jádra oddíl 14) a k dokončení přechodu appky ze sedmi sfér na tři (H120).
- **Co:** `v2/runar-character.js`: obrazy Kenazu S4–S7 pod S1 a S3 podle záznamu pokusů; `SFERY_JMENA` jen S1–S3 (taking shape, keeping the flame; IS ověřené korpusem); `SFERY_VETY` nová pokračování (písek a lžíce po dvou, konvice, bota, vrchol, tužka, oheň); konvice věta 1 *…the page on the table is only half written* (IS *…blaðið á borðinu er aðeins hálfklárað*), lžíce věta 1 končí u suku; svíčka vypnutá a bez plánu (Vánoce nese plamen). Prompt `v5.53-kenaz-three-spheres`. Knihovna V4 (`obrazy-navrh.json`) na tři sféry; `verify_obrazy_navrh.js` dovolí, aby vrstvu děje neslo pokračování věty 3 (`pokracovani_nese`, T25).
- **Ověřeno:** golden 40/40 beze změny (Kenaz s plánem do vzorků nepadá); sonda produkční cestou (`_vetyPlan`, `SFERY_JMENA`, `_imgVypnuto`) 11/11, proti staré verzi spadne; slepé čtení nových vět 3 (pevný pokyn): 7 projde, 3 mají nález (písek I, vrchol, oheň III), zapsané s `ceka` na ownera.
- **Hranice:** islandská čtení plán vět nemají (jen věta 1 je IS); měření ve čtení z appky zatím žádné.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (věty 3 se slepým čtením, obraz v appce = knihovna) · `docs/kostra/stav-run.md` (rozpor sfér heslo × appka zmizel).
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 3 a 7) · `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` · `docs/eval/2026-11-26-v4-sfery/knihovna/obrazy-navrh.json`

## 2026-12-20 (7) — Platby přes Rapyd, posudek právníka se nezadává
- **Rozhodl:** owner 2026-12-20 (rozhodnutí) na otázky CODE-tune: *„10. pokud to pujde bude rapyd. mensi poplatky.“* · *„11. pravnika asi resit nebudeme.“*
- **Co:** Rúnakort se bude prodávat přímo přes Rapyd (Shopify u cizí brány přidává vlastní poplatek 0,2–2 %, BACKLOG „Pro OWNERA — Rapyd“); podmínka „pokud to půjde“ = účet Agndofy smí přes Rapyd prodávat digitální zboží. Právní/DPO posudek se nezadává; soukromí dál vede `RUNAR_PRIVACY.md` a kontroly.
- **Hranice:** „asi“ u právníka = směr, ne zákaz; změní se novým záznamem. Ceny v `RUNAR_PRICING.md` dál počítají se Shopify ~2,9 % — přepočet až se smlouvou Rapydu.
- **Nosič:** `RUNAR_BACKLOG.md` („Musí být hotové PŘED prvním cizím přihlášením“ → Platby; „Pro OWNERA — Rapyd“; „Právní/DPO review“).
- Affected doc(s): `RUNAR_BACKLOG.md` — v tomtéž commitu.

## 2026-12-20 (8) — Vždy načtený text menší: v CLAUDE.md jedna věta na pravidlo, plné znění v docs/pravidla.md; rozpočet hlídá stroj
- **Rozhodl:** owner 2026-12-20 (pokyn) k T-2 „zmenšit vždy načtený text“: *„pokud nam ted neco zacalo fungovat tak je to asi dobry smer. jinak cokoliv co vas zrychli“* a *„pust se do toho.“*
- **Co:** plné znění §1–§32, pasti systémů a DB `user_profiles` přešlo doslova do `docs/pravidla.md`; `CLAUDE.md` nese u každého § nadpis a jednu závaznou větu (24,6 → 11,9 kB). Hook při dotyku (`pravidlo()` v `scripts/utils/pravidla_pri_dotyku.py`) ukazuje plné znění z `docs/pravidla.md`. `memory/MEMORY.md` bez opakované tabulky a výčtu snímků (13,3 → 10,5 kB). Vždy načtený text (CLAUDE.md + importy + MEMORY.md) 57 → 41,6 kB; `verify_doc_length.js` hlídá strop 43 000 B, který jen klesá.
- **Hranice:** 15 kB z návrhu nejde bez vyjmutí karty Rúnara a rozcestníku z importu (dohromady 19 kB) — to je samostatné rozhodnutí. Mění-li se pravidlo, mění se obojí (věta v CLAUDE.md, znění v docs/pravidla.md) v jednom commitu; kontrola shody vět a znění zatím není.
- **Nosič:** `scripts/verify_doc_length.js` (rozpočet) · `scripts/protipriklady.py` (útok na index paměti) · `scripts/utils/pravidla_pri_dotyku.py` (`pravidlo()`).
- Affected doc(s): `CLAUDE.md`, `docs/pravidla.md`, `memory/MEMORY.md`, `kostra/KOSTRA.md` — v tomtéž commitu.

## 2026-12-20 (9) — Karta session doporučí novou session, když přepis přeroste 300 MB nebo je dnes třetí compact
- **Rozhodl:** owner 2026-12-20 (pokyn) k T-4 „další práci v nové session?“: *„cokoliv co vas zrychli“* a *„pust se do toho.“*
- **Co:** `hooks/claude/runar-context.py` (`blok_nova_session`) dá na začátek karty doporučení: dokončit krok, přepsat `docs/stav/<lane>.md` a napsat ownerovi, ať otevře novou session se zadáním „pokračuj podle docs/stav/<lane>.md“. Spouští ho přepis nad 300 MB nebo třetí compact téhož dne (počítadlo v `~/.claude/runar-lane/`).
- **Hranice:** novou session neotevře stroj, jen owner; prahy jsou odhad z jedné session (838 MB, 6 compactů za týden), přeměřit po měsíci.
- **Nosič:** `scripts/verify_hooky_claude.py` (malý přepis nedoporučí, třetí compact doporučí).
- Affected doc(s): žádný — chování popisuje hlavička funkce v hooku.

## 2026-12-20 (10) — Přehled otevřených položek BACKLOGu skládá stroj (lane, kdy naposledy, stáří, čeká na ownera)
- **Rozhodl:** owner 2026-12-20 (pokyn) k T-3 „BACKLOG nahradit přehledem skládaným strojem“: *„cokoliv co vas zrychli“* · *„pust se do toho.“*
- **Co:** `scripts/utils/backlog_prehled.js` skládá z `RUNAR_BACKLOG.md` soubor `docs/stav/backlog-prehled.md`: souhrn počtů po lane, oddíl „Čeká na ownera“ a po lane seznam od nejstaršího (lane = první session jmenovaná v položce, datum = nejnovější v položce, 🟡 = bez data nebo přes 30 dní). Přeskládá ho pre-commit z indexu, post-commit srovná index, smoke ㊢ (`scripts/verify_backlog_prehled.js`) hlídá, že sedí.
- **Zjištěno při prvním složení:** 102 otevřených, z toho 85 🟡 a 50 bez lane — většina BACKLOGu nikomu nepatří a léta se nehýbe.
- **Hranice:** BACKLOG zůstává zdrojem; přehled ho nezkracuje. Vyčistit 85 🟡 položek (uzavřít, přidělit lane, nebo smazat) je další krok; otázky „čeká na ownera“ se zatím do souboru stavu lane nepřenášejí samy.
- **Nosič:** `scripts/verify_backlog_prehled.js` (smoke ㊢) · `scripts/protipriklady.py` (útok: položka bez přeskládání) · `hooks/pre-commit.py` · `hooks/post-commit.py`.
- Affected doc(s): `docs/stav/backlog-prehled.md` (nový, generovaný) — v tomtéž commitu.

## 2026-12-20 (11) — Kenaz bez obrazů kovadliny (v5.54); nasazeno

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H209): *„2. ano kovadlina pryc“* k otázce V-5.
- **Co:** `v2/runar-character.js` `IMG_VYPNUTE` + K41, K42 (kovadlina; bez ownerova verdiktu, slepý soudce 1/5). Prompt `v5.54-kenaz-no-anvil`, `claude-proxy` nasazen. Poleno K59 čeká (owner se ptá, které to je).
- **Ověřeno:** obrazy Kenazu v kódu 33, vypnuto 17; `verify_image_pin`, `verify_image_motifs`, `verify_obrazy_navrh` bez FAIL; golden: 8 vzorků spreadů má jiný vylosovaný obraz (sáček se posunul o dva obrazy), text pokynů beze změny → zlatá sada přepsaná; server = prohlížeč 40/40.
- **Nosič:** `scripts/verify_image_pin.js` (vypnutý obraz se nelosuje) · `scripts/golden/golden_baseline.json`.
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 7) · `docs/runy/kenaz.zkouseno.md` (#59, #60)

## 2026-12-20 (12) — Kenaz: písek, vrchol a mokré poleno s otevřeným začátkem, nové pokračování vrcholu a ohně III (v5.55); nasazeno

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H213): *„7. ok“* k otázce, jestli dát do appky písek, mokré poleno, nový vrchol a oheň O1.
- **Co:** `v2/runar-character.js` `RUNE_IMAGES`: K27 *On the way up the slope, something small starts rubbing inside your boot.*, K26 *At dusk on the summit, your lantern reaches only the first steps down.*, K61 *The log you add is still wet, and the fire starts to hiss.* (IS Greynir OK, korpus u řádku); `SFERY_VETY` vrchol z2 a z3 (*…one the dusk had hidden.*), oheň pokr III (*…for a moment the embers glow red.*). Prompt `v5.55-kenaz-open-images`, `claude-proxy` nasazen.
- **Ověřeno:** golden 40/40 beze změny; `verify_image_pin`, `verify_image_motifs`, `verify_obrazy_navrh` bez FAIL; sonda produkční cestou: plán vrcholu a ohně dává nové věty; slepé čtení nových vět 3 zapsané (`vety-zkouska.json`; písek I dál neprošel, čeká na ownera).
- **Hranice:** věty plánu jen EN; IS čtení plán nemá.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (věta 3 bez slepého čtení nepustí) · `scripts/verify_prompt_rules_registry.js`.
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 7) · `docs/runy/kenaz.zkouseno.md` (#164, #166, #168, #172)

## 2026-12-20 (13) — Kenaz: z každého motivu jeden obraz (v5.56); nasazeno

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H215): *„8.9.ano“* — napětí 3.2b a 3.3d v novém znění a jeden obraz z motivu.
- **Co:** `IMG_VYPNUTE` + K22 (hrnek u svíčky), K23 (hrnek pro hosta), K58, K59 (poleno, plameny ožijí); hrnek K21 a mokré poleno K61 zůstávají. Varianty vznikly jako srovnání 2.–3. 12. bez konce (lab jádra §18). Prompt `v5.56-kenaz-one-per-motif`, `claude-proxy` nasazen.
- **Ověřeno:** Kenaz v kódu 33 obrazů, vypnuto 21; kontroly obrazů bez FAIL; golden: 8 spreadů jiný vylosovaný obraz, jiné řádky 0 → zlatá sada přepsaná; server = prohlížeč 40/40.
- **Nosič:** `scripts/verify_image_pin.js` · `scripts/golden/golden_baseline.json`.
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 3 a 7) · `docs/runy/kenaz.zkouseno.md` (#75, #169)

## 2026-12-20 (14) — Nasazené edge funkce proti repu každou noc, ne jen v pondělí
- **Rozhodl:** owner 2026-12-20 (pokyn) na otázku CODE-tune „kontrolu nasazený prompt = repo pouštět denně?“: *„10 ano“*.
- **Zjištěno:** 2026-12-20 23:26 stálo v DECISIONS (13) „v5.56 nasazeno“, produkce běžela na verzi z 22:36 (`nasazene_vs_repo.py claude-proxy` → ROZDÍL); týdenní kontrola z noční zálohy by to našla až v pondělí.
- **Co:** `scripts/utils/zaloha_db.js` pouští `nasazene_vs_repo.py --provoz` každou noc; hlídání běhů (`BEHY` v `supabase/functions/_shared/ops_souhrn.ts`) čeká výsledek do 26 h, ne 8 dní — chybějící běh ohlásí ranní souhrn.
- **Nosič:** `scripts/verify_ops_souhrn.js` (smoke) · ranní souhrn (`ops-watch`). **Nasazeno** 2026-12-20: `ops-watch` v22, `elevenlabs-proxy` (`nasazene_vs_repo.py` = HEAD).
- Affected doc(s): žádný — kroky popisují hlavičky skriptů.

## 2026-12-20 (15) — Kenaz: vrchol na pochodni K09, mokré poleno před volbou, nové pokračování písku I (v5.57); nasazeno

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H217): *„2. ok 3.ok“* · *„8. ano 9. ano The fire is getting low, and the only log within reach is still wet. tohle je dobre“*.
- **Co:** `v2/runar-character.js`: plán `vrchol` přesunut na pochodeň K09 (z `IMG_VYPNUTE` ven), lucerna na vrcholu vypnutá; vrchol z3 *…one the dark had hidden*; mokré poleno K61 *The fire is getting low, and the only log within reach is still wet.* (IS *Eldurinn er að dofna og eini viðarkubburinn innan seilingar er enn blautur.*, Greynir OK); písek pokr I *You stop on the slope and sit down on a stone, the boot half unlaced.* Prompt `v5.57-kenaz-torch-wet-log`, `claude-proxy` nasazen. Pravidla pro texty T27 (Lucerna 2 = mindfulness) a T28 (pohyby místo počtu vět).
- **Ověřeno:** golden 40/40 beze změny; kontroly obrazů bez FAIL; slepé čtení nových vět 3 a obrazu polena PASS (`vety-zkouska.json`).
- **Nosič:** `scripts/verify_obrazy_navrh.js` · `scripts/verify_pravidla_textu.js`.
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 7) · `docs/runy/kenaz.zkouseno.md` (#174, #175, #177) · `kostra/pravidla-textu.json`

---

## 2026-12-22 (1) — Appka na Cloudflare půjde přes Workers se soubory, ne přes Pages

- **Rozhodl:** CODE-tune, technická volba; přechod sám schválil owner 2026-12-21 (rozhodnutí): *„ano, začneme. zalozeno ted.“*; firma, cena (zdarma) i cíl z DECISIONS 2026-10-15 (2) beze změny.
- **Proč:** (a) Pages přesměruje `runar-reader.html` na `/runar-reader` a vypnout to nejde; service worker bere ze sítě jen adresy s `.html`, takže by lidem držel starou verzi appky. Workers mají `htmlHandling: none`. (b) Cloudflare sám pro nové projekty doporučuje Workers (docs, 2026-12-22). (c) Pages mají 500 sestavení měsíčně, u nahrání přes `cf` se tenhle strop neřeší.
- **Co:** `hosting/` (nastavení, `_headers` s CSP, `src/index.ts`) + `scripts/appka_nasad.py` (balíček z commitu, ne ze složky: ve `v2/` leží i soubory, které ven nesmějí; neshoda s gitem nasazení zastaví).
- **Past:** Workers na `Range` vrací celý soubor a Safari pak zvuk nepřehraje (docs „Range requests“) → `v2/audio/` jde přes malou funkci, která posílá kusy (206). Zdarma 100 000 volání denně; ostatní soubory bez stropu.
- **Hranice:** ověřeno na místním běhu Cloudflare jako host, ne na veřejné adrese a ne v Safari; přihlášení na nové adrese nezkoušené. Produkce zůstává na GitHub Pages, soubory `v2/` se nezměnily.
- **Nosič:** `scripts/appka_nasad.py` (shoda s gitem) · `hosting/cloudflare.config.ts`.
- Affected doc(s): `RUNAR_BACKLOG.md` („Plán infrastruktury před spuštěním“, krok 4), `RUNAR_PRICING.md`, `docs/stav/CODE-tune.md` — týž den.

## 2026-12-22 (2) — Strukturovaná data na webu; provoz webu a schránky runar@ vede zase CODE-web

- **Rozhodl:** owner 2026-12-22 (pokyn) na otázky CODE-web: *„ano, ved web i schranku a pridej strukturovana data“*. Mění 2026-12-20 *„8. zatim jo“* (provoz webu a schránky u CODE-tune).
- **Co:** JSON-LD (schema.org) vkládá `scripts/web_runy.py`: úvodní stránka = značka Rúnar s profily na sítích a Agndofou, web IS + EN; stránka runy = heslo ze sbírky a cesta Rúnar › Safn rúna › runa; rejstřík = sbírka 25 run.
- **Proč takhle:** popis v datech je týž text, který stojí na stránce (nic navíc proti tomu, co vidí návštěvník). Instagram se čte z configu appky; TikTok a YouTube v něm nejsou, bydlí v `PROFILY` v generátoru. Úvodní stránka se píše ručně, proto do ní generátor jen vkládá blok.
- **Hranice:** data nezaručují bohatší výsledek ve vyhledávání, rozhoduje Google.
- **Nosič:** `scripts/verify_web_runy.py` (smoke; ruční úprava nebo chybějící blok = FAIL, změna v appce jen upozornění) + 3 útoky v `scripts/protipriklady.py`.
- Affected doc(s): `RUNAR_BACKLOG.md` (Veřejné stránky run, Domovská stránka, Sociální sítě) · `docs/stav/CODE-web.md`
