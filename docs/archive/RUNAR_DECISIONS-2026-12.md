# RUNAR_DECISIONS — archiv 2026-12
# Záznamy přesunuté z RUNAR_DECISIONS.md (scripts/utils/rozhodnuti.py). Neměnit — oprava = nový záznam v RUNAR_DECISIONS.md.
# Co platí dnes, říká kostra (kostra/KOSTRA.md); tady je jen doklad, proč.

## 2026-12-01 (1) — Hledání samo ke každé zprávě ownera; synonyma, nejlepší nálezy nahoře, zrušená rozhodnutí označená; přepisy po kusech

- **Rozhodl:** owner 2026-12-01 *„jde to udělat ještě lépe?“* k systému z 2026-11-28 (5); podobu vybral CODE-tune (owner 2026-11-28: „najdi nejlepší řešení“).
- **Proč (změřeno na skutečných dotazech):** (1) „runa dne V4“ = 332 řádků v 17 sekcích, týž záznam 4× — session to nečte; (2) „day rune“ 1 nález,
  „runa dne“ 61, „rún dagsins“ 3 — jeden pojem, tři jazyky; (3) DECISIONS 2026-11-26 (8) vypadal platně, ač ho (9) zrušil; (4) uz_vime vynucoval
  Stop hook jen před návrhem — na ownerovu otázku mohla session odpovědět z hlavy; (5) `soukrome/` a „Claude outputs/“ bez zálohy;
  (6) přepisy nad ~512 MB (strop řetězce v Node) se v hledání i v rejstříku tiše přeskočily — největší session (758 MB) nešla prohledat.
- **Co:** `uz_vime.js` — nahoře NEJLEPŠÍ NÁLEZY napříč vším, seskupené po záznamu (místo + počet řádků), pod tím vrstvy po 3 místech (`--vse` =
  vše po řádcích, `--strucne` = 8 míst); synonyma `scripts/utils/pojmy.json` (skupina = jeden pojem, skóre počítá pojmy, ne slova); záznam DECISIONS,
  který pozdější ruší („(N) neplatí“, „ruší (N)“, „opravuje (N) z DATUM“), nese ⚠ ZRUŠENO → kým. Hook `hooks/claude/runar-oznameni.py`
  (UserPromptSubmit) ke každé zprávě ownera s aspoň 3 vzácnými slovy pustí `uz_vime --strucne` a 8 míst dá session do kontextu (~1 s).
  Přepisy se čtou po kusech 32 MB (`najdi_v_konverzacich.radkySouboru`) — rejstřík 4 535 → 6 631 zpráv. Noční `zaloha_konverzaci.js` balí i
  `soukrome/` a „Claude outputs/“ (šifrovaně, nový archiv jen při změně).
- **Mez:** hledání je slovní, ne významové — co je řečeno úplně jinými slovy a není ve skupině synonym, nenajde (vektorové hledání by chtělo
  model a posílání textu ven; zatím ne). Obsah souborů, které owner jen připojí (@soubor mimo repo), v rejstříku není — jen jeho zpráva s cestou.
- Affected doc(s): memory/working-style.md.

## 2026-12-01 (2) — Registr vad: každé hlášení se zařadí jednou (vada VDxx nebo „mimo“), přehled ukáže, co se vrátilo po opravě

- **Proč:** owner 2026-12-01 *„tohle čtení hlášení děláme pořád dokola místo toho, aby to bylo jednou provždy hotové, tak aby se z toho dalo číst …
  co navrhuješ?“* → *„1. ano 2. ano 3. dělej to ty“*. Do té doby se u hlášení ukládal jen stav a poznámka (stará zavřena „hromadně: staré,
  zpracované v konverzacích“), takže každé načtení třídilo všechno znovu (kniha selhání 2026-12-01-203359).
- **Co:** vady v `docs/kostra/kostra.json` mají stálé id **VDxx** (V už značí vstup), `kde` vznikají (banka · los · pokyn · kombinace · model · ask)
  a u vyřešených `od` (datum opravy). Přibylo 16 vad z rozboru 350 hlášení (VD23–VD38). Vazba hlášení → vada bydlí JEN v
  `docs/kostra/hlaseni.json` (id8, datum, verze; bez textů). `nacti_cteni.js --hotovo/--backlog` bez `--vada` neprojde a hlášení zapíše.
  `verify_kostra.js`: hlášení s neznámou vadou nebo nezařazené = FAIL; hlášení k vyřešené vadě po datu opravy = POZOR „vrátilo se“; `--vady` = přehled.
  Označování hlášení v DB dělá od teď i CODE-read (owner „3. dělej to ty“).
- **Ověřeno:** `verify_kostra.js --test` 24 útoků (7 nových); registr sám ukázal VD04 šeď (5 hlášení po opravě) a VD15 tvrzení o čtenáři (3 po opravě).
  Slepé ověření obecného soudce na 69 nahlášených + 69 nenahlášených čteních: správný druh u 6 z 19 ownerových vad, plané u 10 z 23 chválených
  → obecný soudce jako automatická kontrola nestačí (`docs/eval/2026-12-01-rozbor-hlaseni/README.md`).
- Affected doc(s): `CLAUDE.md` §29, `docs/kostra/KOSTRA.md` (generováno), `docs/eval/2026-12-01-rozbor-hlaseni/README.md` — v témže commitu.

## 2026-12-01 (3) — P22: obrazy Kenaz se sférami v produkci, sféra viditelná pro admina (v5.25-kenaz-sfery)

- **Rozhodl:** owner 2026-12-01 *„udělej mi to na Kenaz a já ho budu testovat na produkci“* a *„musím ale vědět, co testuju. U obrazu ať je
  napsané zkráceně na začátku, že je to sféra … to stejné platí v reportu“*; obsah (obrazy, slova sfér, IS ověřená) dodal CODE-read
  (`docs/eval/2026-12-01-kenaz-sfery/README.md`, pokus P22), zapsal CODE-tune.
- **Co:** RUNE_IMAGES Kenaz — zápalka → svíčka; pochodeň, prasklina v hrnku, svíčka, prázdná židle = S1 „what the light shows“; výheň + skica
  + hlína = S2 „creative power“; popel přes uhlíky, táborák, nápad na ubrousku = S3 „fire that needs feeding“. 12. sloupec banky = štítek
  sféry (prompt ho nečte); admin ho vidí ve volbě obrazu („S1 · …“) a v READING COMPOSITION („sphere: S1 (…)“). Uhlíky, lampa nad hoblicí
  a hobliny beze změny (owner „nech je tam“). Platí pro každého, kdo vytáhne Kenaz, ne jen pro admina.
- **Výjimka z kontroly ㉤ (aspekt = klíč runy):** slova sfér v `k` Kenazu nejsou — záměrně, to je předmět testu. Výjimka jen pro řádky se
  štítkem sféry, vypisuje se žlutě. Po vyhodnocení P22 se slova sfér buď stanou klíčem runy, nebo štítek i výjimka odejdou.
- **Golden:** 8 ze 40 vzorků (výklady) mají jiný obraz — banka Kenaz má víc řádků, sáček obrazů se posunul; jiný rozdíl není
  (`golden_dump.js` proti baseline, jen řádek IMAGE/MYND). Baseline obnovena. Stav P22 vede CODE-read v kostře pokusů; popis sloupců
  banky stojí u RUNE_IMAGES v kódu (§20).
- Affected doc(s): scripts/golden/golden_baseline.json.

## 2026-12-01 (4) — Hagalaz bez útěchy: do zadání jen první půlka otázky runy (test v produkci, v5.26-hagalaz-no-comfort)

- **Rozhodl:** owner 2026-12-01 na otázku „je u Hagalazu ‚co zůstane‘ kánon, nebo útěcha?“: *„otestujem bez útěchy“*; podobu vybral CODE-tune.
- **Proč:** produkce sol (v4.89–v5.20) — konec Hagalazu nabídne nadějnou stranu v ~17 z 19 čtení, u každého tvaru konce (jedna možnost 2/2,
  dvě 8/9, otázka 4/4, napětí 3/4) a u každého významu (disruption 8, clearing 6, transformation 4). Společné má 15 z 19 otázku runy v zadání
  *„… — and what will remain when the storm has passed?“* (z Kolekce, `coll_rune`), kterou konec převypráví (*„…or it may still be holding“*);
  těžký konec „without comfort“ to nepřebil. Předávka V4 (útěchu dělá tvar se dvěma možnostmi) se na solu nepotvrdila.
- **Co:** `RUNE_Q_JEN_PRVNI = ['Hagalaz']` (runar-utils.js) — do zadání jde jen *„what is falling in your life now?“* / *„Hvað er að falla í lífi
  þínu núna?“*. Text v Kolekci zůstává celý. Jen single bez vlastní otázky a s koncem, který otázku runy dostává (ne konec-otázka).
- **Hranice:** n = 19, útěchu jsem počítal sám (ne slepý soudce). Konec-otázka (4/4 útěcha) otázku runy nedostává — tam tahle změna nic
  nezmění; zůstane-li útěcha i jinde, další na řadě je význam (`clearing`, `transformation`) a obraz stromu s hlubokými kořeny.
- **Vyhodnocení:** owner testuje v produkci; drží-li čtení bez útěchy, zůstane, jinak se vrátí a hledá se dál.
- **Nasazeno 2026-12-01** (owner *„10. ano“*): `claude-proxy` v114 (P22, Kenaz se sférami) a v115 (tahle změna);
  `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-12-02 (1) — Pravdivé obrazy: Berkana, Eihwaz a Kenaz (hlína) opraveny (v5.27-true-images)

- **Rozhodl:** owner 2026-12-02 *„13. ano“* (opravit dva nepravdivé obrazy) a *„14. změň“* (obraz Kenaz s hlínou před testem P22).
- **Proč:** kontrola pravdivosti celé banky (`docs/eval/2026-12-02-pravdivost-obrazu/README.md`): ovce na Islandu rodí v květnu, ne
  v zimě; dřevnatý jeřáb se poryvem nepoloží a nenarovná; suchá hlína praská a teplo rukou ji vysouší víc.
- **Co:** Berkana *„In the darkest of winter the ewes carry their lambs inside the warm sheep-house“* (význam nurturing, motiv lamb drží) ·
  Eihwaz *„The young birch by the farmhouse bends low in the gust and rights itself…“* (resilience) · Kenaz S2 *„He works the clay with
  wet hands until it stops cracking and holds its shape“*. IS Greynir OK, vazby v korpusu (README labu). Identita obrazu (sáček, volba
  admina) se mění s IS textem — starý pin na tyto tři obrazy přestane platit.
- **Nasazeno 2026-12-02:** `claude-proxy` v116; `nasazene_vs_repo.py claude-proxy` = HEAD.
- **Návrhy k 21 pochybným** čekají na ownerův výběr (README labu).
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-12-02 (2) — Po pathspec commitu už nezůstane v indexu starý balík promptu (post-commit + ㉞)

- **Rozhodl:** owner 2026-12-02 *„Do this task here: Fix stale bundle left in git index after commit“*; provedl CODE-tune.
- **Proč:** 3× za 2026-12-01/02 (po 8a6f87a, 4f8658b, da69230) `git status` ukázal `MM supabase/functions/_shared/prompt_skladani.mjs`:
  HEAD i strom nesly nový balík, hlavní index starý (staged diff vracel změnu). Holý commit kterékoli session by na server poslal
  starý prompt; smoke by to chytil až při pushi. Příčina: pre-commit od 2026-10-21 balík přegeneruje a git-adduje, ale při
  `git commit -- <cesty>` dostane přidaný soubor jen dočasný index commitu, ne hlavní — táž mina jako sw.js 2026-08-02. post-commit
  srovnával jen `sw.js` a `runar-verze.js` (podle čísla verze) a ㉞ hlídal jen ty dva. Nebyla to vada `commit_vlastni`.
- **Co:** `hooks/post-commit.py` srovná index i u balíku, podle OBSAHU: index ≠ HEAD a strom = HEAD → `git restore --staged`
  (cizí rozdělanou práci, kde strom ≠ HEAD, nechá). `scripts/verify_shared_tree.js` (㉞) tentýž stav hlásí jako minu; útok
  v `protipriklady.py` (starší balík do indexu).
- **Ověřeno:** dočasný klon s nainstalovanými hooky — pathspec commit zdroje promptu: balík v commitu, index čistý, ㉞ OK; cizí staged
  práce v balíku zůstane staged. Obrácená páka: se starým post-commit týž commit nechá `MM` a nová ㉞ spadne. Útoky na ㉞ 3/3.
- Affected doc(s): hooks/install-hooks.py.

## 2026-12-02 (3) — Hagalaz: myšlenka ✦ už neroste z útěchy v Kolekci (v5.28-hagalaz-thought)

- **Rozhodl:** owner 2026-12-02 *„8. neni problem utechy nekde jinde nez v obraze?“* (k testu *„otestujem bez utechy“*, 2026-12-01 (4));
  podobu vybral CODE-tune.
- **Proč:** je. Řádek ✦ (každý přihlášený tarif s `reading_thought`, admin taky) dostával u Hagalazu jako zdroj 3. odstavec Kolekce —
  *„It is not punishment, and it does not say everything must fall. Some things remain because their roots go deep.“* To je útěcha
  sama. Sol v4.89–v5.20 (produkce): ✦ 18/18 o tom, co zůstane nebo drží; v těle čtení ozvěny téhož odstavce (*„without calling it
  punishment“*, *„not a verdict against you“*, *„without erasing everything“* ×2, *„not the loss of everything“*). v5.26 ubrala jen
  druhou půlku otázky runy; tenhle druhý zdroj v zadání zůstal. Táž ✦ na totéž téma už v auditu `RUNAR_EVAL_LOG.md` 2026-10-07 (1)
  (typ 2: Hagalaz 20/23); jeho typ 9 (*not a verdict / not a punishment*, vše Hagalaz), připsaný zákazům verdiktu, má doslovný zdroj tady. Obraz stromu s kořeny je v losu 9 z 80 zadání (seed), ✦ ve všech.
- **Co:** `THOUGHT_ODSTAVEC` (runar-character.js) bez Hagalazu → ✦ z 1. odstavce (*„hail that falls without warning… changes what looked
  solid“*). Text v Kolekci zůstává celý. Ve hře zůstávají významy `clearing` (22/80 zadání) a `transformation` (7/80) a obraz stromu.
- **Hranice:** n = 18 čtení s ✦, útěchu jsem počítal sám; ozvěna v těle čtení je souběh, ne dokázaná příčina (bez obrácené páky).
- **Vyhodnocení:** spolu s v5.26 v ownerově testu v produkci. Neudrží-li čtení bez útěchy, vrátit `Hagalaz: 2`.
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-12-02 (4) — Obrazy pravdivě a srozumitelně: 18 pochybných řádků banky + 2 EN (v5.29-clear-images)

- **Rozhodl:** owner 2026-12-02 *„15. ano“* (navrhni opravy) a na otázku, které návrhy zapsat: *„7. udelej to tak aby jste to vsichni
  pochopili“*; provedl CODE-tune.
- **Jak jsem to pochopil:** zapsat všechny a měřítkem je, že obraz pochopí každý čtenář (model, soudce, člověk) napoprvé správně. Zkouška:
  slepý čtenář (čerstvý subagent, jen 21 obrazů IS + EN, bez mých důvodů) u každého řekne, co se děje, co je nepravda, co je nejasné
  a jestli IS = EN.
- **Výsledek slepého čtení:** nepravdivé 0/21; špatně pochopitelné nebo IS ≠ EN 7: rostlina „flat to the glass“, „scree“ ≠ *skriða*
  a kořeny bez vlastníka, *lágnætti* ≠ „bright small hours“, kámen u rokle (jak trhá rukáv), *„carry their lambs“* (čte se jako jehňata
  v zimě — i v produkci od v5.27), *„it drops“* u břízy (čte se jako bříza — taky v5.27), neohrabaná IS u stromu (*átti*, *enn*). Vše
  přepsáno. IS: Greynir 7/7 čisté; obrat bez dokladu v korpusu (*um bjarta sumarnóttina* 0×) nahrazen *í bjartri sumarnóttinni* (43×).
- **Co:** 20 řádků `RUNE_IMAGES` (runar-character.js); seznam starých a nových znění je v labu `docs/eval/2026-12-02-pravdivost-obrazu/README.md`.
  Golden 2/40 vzorků, jen řádek obrazu (baseline obnovena). Nechány: 2 Fehu a 74 Fehu (nález slabý).
- **Hranice:** jeden slepý čtenář (Claude, islandština „dobrá, ne rodilá“, jak sám uvedl); jen znalost modelu. Téměř dvojice
  (Hagalaz élið × kroupy, dva Thurisaz s růží) nechány — jiná sezóna, nic nepravdivého.
- Affected doc(s): RUNAR_BACKLOG.md, docs/eval/2026-12-02-pravdivost-obrazu/README.md.

## 2026-12-02 (5) — Obrazy z pěti domén (Land, Craft, Hearth, Wayfaring, Body); moderní obrazy zatím vyřazené

- **Rozhodl:** owner 2026-12-02 k návrhu Gemini (`docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-pet-domen.md`):
  *„1. všech pět 2. moderní asi zatím vyřadíme a budeme doplňovat až později 3. ano předej“* (V4).
- **Co:** nové obrazy (sféry v2, P22, a dál) berou hmotu z pěti domén: Land (krajina, živly, zvířata) · Craft (nástroje, dílna, kov, dřevo,
  vlna, kámen) · Hearth (dům, oheň, jídlo, nádoby, dveře) · Wayfaring (cesta, loď, lano, brod, náklad) · Body (dech, ruka, zrak, chůze, únava
  — tělo postavy ve scéně, nikdy tvrzení o čtenáři, J2). Moderní technika (telefon, auto, kancelář, plast, výpadek proudu…) zatím ne.
  Rozšiřuje 2026-11-26 (6) (V4: Land a Craft, Current zatím ne) — předáno V4. Mění postup obrazu 2.4 („dnešní doba“) pro nové obrazy:
  scéna, kterou člověk zná, ale bez moderní techniky.
- **Vynucuje:** `scripts/verify_obrazy_navrh.js` (pole domena povinné, moderní slova = FAIL; 10 útoků).
- Affected doc(s): `docs/postup-obraz.md` oddíl 5 bod 8 — v témže commitu.

## 2026-12-02 (6) — P22: Kenaz v produkci jen na třech obrazech sfér, ostatních 12 vypnuto, ne smazáno (v5.30-kenaz-three-spheres)

- **Rozhodl:** owner 2026-12-02 (session CODE-read) *„1. pak bude potřeba vypnout ostatní obrazy. nechci je úplně odstranit, něco půjde
  přepracovat.“*; obrazy navrhl CODE-read (`docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json`, prošly `verify_obrazy_navrh.js`) a předal
  CODE-tune k zapsání; provedl CODE-tune.
- **Co:** v bance S1 *„Under the lamp, a hairline crack shows in the cup.“* (přepis téže scény na místě — id obrazu se nemění), nově
  S2 *„On the anvil, the glowing iron gives way under the hammer.“* a S3 *„Putting a log onto the embers brings the flames back to life.“*
  (IS v návrhu ověřena Greynirem a korpusem). Nový datový seznam `IMG_VYPNUTE` (runar-character.js, id obrazů): vypnutý obraz nenabídne
  los, výběr obrazu u admina ani dřívější volba admina; v bance zůstává kvůli párování starých čtení v shrine, sféře v reportu a
  přepracování. Vrátit = smazat id ze seznamu. Vypnuto 12 obrazů Kenazu (i sféry z v5.25).
- **Ověřeno:** ㉲ nově hlídá, že vypnutý obraz nepadne (EN, IS, s oblastí i bez); obrácená páka bez filtru 3/3 FAIL. Islandský případ ㉲
  přesunut z dílny Kenazu na prodej u Fehu (dílna je vypnutá, test by jinak padal nebo prošel naprázdno). Golden 8/40, jen řádek obrazu.
- **Hranice:** Kenaz má teď tři obrazy, všechny `any` — po sobě se střídají jen tři scény (sáček obrazů hlídá, aby nepadl tentýž dvakrát
  za sebou). Platí do vyhodnocení testu; pak se rozhodne, co z vypnutých přepracovat.
- Affected doc(s): žádný — stav testu P22 vede lab CODE-read (`docs/eval/2026-12-01-kenaz-sfery/README.md`), zpráva předána.

## 2026-12-02 (7) — P22: ke třem obrazům sfér Kenazu tři atmosférické varianty vedle nich (v5.31-kenaz-atmosphere)

- **Rozhodl:** owner 2026-12-02 (session CODE-read) *„1. vedle nich“* — atmosférické varianty přidat vedle dnešních tří, ať jde srovnat
  obyčejný × atmosférický obraz; návrh CODE-read (`docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json`, id s příponou `-atm`); zapsal CODE-tune.
- **Co:** S1 *„By candlelight, a hairline crack shows in the cup.“* · S2 *„On the anvil, sparks fly as the glowing iron gives way under the
  hammer.“* · S3 *„On a cold evening, putting a log onto the embers brings the flames back to life.“* (IS v návrhu; Greynir u mě čisté).
  Id se s žádným obrazem Kenazu (ani vypnutým) nekříží — hlídá to patch. `IMG_VYPNUTE` beze změny; Kenaz losuje ze šesti, dva na sféru
  (ověřeno `_runeImageCandidates`). Golden 8/40, jen řádek obrazu.
- **Hranice:** který obraz padl (obyčejný × atmosférický), ukáže admin ve volbě obrazu a v READING COMPOSITION podle textu; zvláštní
  štítek varianty nemá. Rozšiřuje 2026-12-02 (6).
- **Nasazeno 2026-12-02** (owner *„3. ano“*): `claude-proxy` v117 = v5.28 (3), v5.29 (4), v5.30 (6) a v5.31 (tenhle záznam) naráz;
  `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): žádný — stav testu P22 vede lab CODE-read (`docs/eval/2026-12-01-kenaz-sfery/README.md`).

## 2026-12-02 (8) — P22: sféra obrazu Kenazu řídí i úhel, konec a ✦ (jen single, v5.32-kenaz-sphere-steers)

- **Rozhodl:** owner 2026-12-02 (session CODE-read) k návrhu „jak sféru dostat do čtení, stačí jen pro Kenaz“: *„1. ano 2. všechny tři“*;
  data navrhl CODE-read (`docs/eval/2026-12-01-kenaz-sfery/sfery-data.json`), zapsal CODE-tune.
- **Proč:** sféra řídila jen obraz a „focus on“. Ownerova čtení 2026-12-02: S2 *„dull patch“* a S3 *„grey ash“* z úhlu [1] „smallest
  detail“; ✦ u S2 i S3 o světle na další krok, protože zdroj ✦ byl Kolekce Kenaz[0] = S1.
- **Co:** data `SFERY_RUN` (runar-character.js; produkční kopie dat z labu — prompt lab nečte). Padne-li u single obraz se sférou
  (12. sloupec): úhel jen z indexů sféry (S1 0·1·4, S2 0·2·5, S3 6·2·5), za slosovaný tvar konce věta sféry (*„The ending stays with …“*),
  ✦ ze zdroje sféry (S2, S3; S1 zůstává Kolekce[0]). Obraz bez sféry a spready beze změny. Vidět: `prompt_draws` (`sfera`, `sfera_runa`,
  `sfera_mysl`, úhel jako dosud) a READING COMPOSITION („sphere steering: …“).
- **Ověřeno:** ㉶ oddíl 6 — všech 6 obrazů Kenazu zvolených jako admin, 144 zadání EN+IS produkční cestou (builder → `_promptKonec` →
  `_promptDraws`): úhel vždy ze sady a každá sféra prošla všechny své úhly, věta konce 144/144, ✦ správný zdroj, Fehu a Kenaz v Nornách bez
  sféry. Mutace (úhel bez sféry · konec bez věty · ✦ jen z Kolekce · sféra i ve spreadu) 4/4 chyceny. IS vět konce: Greynir čisté. Golden
  40/40 beze změny (golden Kenaz single nemá).
- **Hranice:** registr pravidel ㉜ věty sféry nevidí (skenuje bez zvoleného obrazu Kenazu) — prověřeno ručně vedle `_noColdRead` a zákazu
  rady: věta konce říká, u čeho konec zůstane, nic o člověku. Riziko k měření (CODE-read po ownerových čteních): věta konce jako formule
  (RUNAR_DESIGN „Slova…“ bod 12) a doslova u solu (bod 1); úhlů je na sféru jen tři.
- Affected doc(s): žádný — stav testu P22 vede lab CODE-read (`docs/eval/2026-12-01-kenaz-sfery/README.md`).

## 2026-12-03 (1) — claude-proxy nasazuje CODE-tune sám po ověření, bez ptaní (trvalé zmocnění ownera); nasazeno v118 (v5.32)

- **Rozhodl:** owner 2026-12-02 (session CODE-read) *„řekni mu, ať to dělá automaticky. tohle je otravný.“* a v session CODE-tune
  2026-12-03 na otázku „Platí trvalý souhlas, že `claude-proxy` po ověření nasazuju vždy sám?“: *„3. platí“*.
- **Co:** ověřenou a pushnutou změnu `claude-proxy` CODE-tune nasadí hned, ověří `nasazene_vs_repo.py` a ownerovi napíše verzi promptu
  a SW. Postup a hranice → memory `nasazuj-claude-proxy-sam`. Ptaní posledních dvou týdnů způsobila kontrola automatického režimu
  (nasazení bez ownerova ano v konverzaci zastavila); povolení v `~/.claude/settings.json` (`Bash(supabase functions deploy *)`) existuje.
- **Nasazeno 2026-12-03:** `claude-proxy` v118 = v5.32-kenaz-sphere-steers (2026-12-02 (8)); `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): memory/nasazuj-claude-proxy-sam.md, memory/MEMORY.md.

## 2026-12-03 (2) — Myšlenka ✦ jen u single, ze všech spreadů pryč (v5.33-thought-single-only)

- **Rozhodl:** owner, hlášení z appky 1df15b4c (2026-12-03, účet Kuky): *„Měli by jsme odstranit myšlenku že všech spreadu.“*; předal
  CODE-read, provedl CODE-tune. Mění 2026-09-30 (✦ u Kříže a Norn) a 2026-10-03 (KUKY *„myšlenku ✦ i pro Podkovu a Yggdrasil“*).
- **Co:** `_THOUGHT_SOURCE = { SINGLE: 0 }` (runar-character.js) — Kříž, Norny, Podkova ani Yggdrasil ✦ nedostanou, ani Premium. Single beze
  změny (i sféry Kenazu, 2026-12-02 (8)). Parser a kresba ✦ ve spreadu zůstávají kvůli starým záznamům v deníku.
- **Ověřeno:** ㉱ `verify_thought.js` hlídá, že žádný spread ✦ nemá (EN+IS); obrácená páka (Kříž zpět do mapy) → FAIL v obou jazycích.
  Golden 40/40 beze změny. Důvod, proč ✦ ve spreadu vadila, owner neuvedl — návrat jen s ním (§21).
- **Nasazeno 2026-12-03** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v119 = v5.33; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): žádný — doc o spreadech myšlenku ✦ nezmiňuje (ověřeno grepem).

## 2026-12-03 (3) — P22: ke Kenazu dva obrazy „místo s událostí“ vedle dnešních (v5.34-kenaz-events)

- **Rozhodl:** owner 2026-12-03 (session CODE-read) *„1. ano“* na srovnání „jen místo“ × „místo s událostí“; návrh CODE-read
  (`docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json`, `K-S1-host-ud`, `K-S3-mokre-ud`; brána run Kenaz 3/3 a 2/3); zapsal CODE-tune.
- **Co:** S1 *„Setting out the best cup for a guest, you see the crack by candlelight.“* · S3 *„The log you add is still wet, and the fire
  hisses and smokes before it catches.“* Nic nevypnuto — Kenaz losuje z osmi (3× S1, 2× S2, 3× S3). Sféra řídí úhel, konec a ✦ i u nich
  (2026-12-02 (8)); ve volbě obrazu u admina je pozná text. Id se s žádným obrazem Kenazu nekříží (assert v patchi). IS Greynir čisté,
  golden 8/40 jen řádek obrazu.
- **Otevřené po testu (CODE-read):** oba obrazy mají seekera v ději; sada úhlů S1 [0,1,4] úhel [6] „seeker inside“ nemá — sady se nemění.
- **Nasazeno 2026-12-03** (zmocnění 2026-12-03 (1)): `claude-proxy` v120 = v5.34; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): žádný — stav testu P22 vede lab CODE-read (README labu Kenaz se sférami).

## 2026-12-03 (4) — P22: Kenaz S2 dostal obraz „místo s událostí“ vedle dnešních (v5.35-kenaz-s2-event)

- **Rozhodl:** owner 2026-12-03 (session CODE-read) *„1. ano“* na hledání obrazu s událostí i pro S2; návrh CODE-read (`K-S2-cara-ud`,
  brána run Kenaz 2/3, 1× Ansuz); zapsal CODE-tune. Doplňuje 2026-12-03 (3).
- **Co:** S2 *„The line you keep drawing wrong comes right at last, late at night by the lamp.“* (IS Greynir čisté). Nic nevypnuto —
  Kenaz losuje z devíti, ke každé sféře tři (místo · atmosféra · událost). Sféra řídí úhel, konec a ✦ (2026-12-02 (8)). Golden 8/40,
  jen řádek obrazu.
- **Kód je v commitu a465748**, který nese omylem zprávu „[docsync] DECISIONS 2026-12-03 (3): nasazeno claude-proxy v120“
  (zůstala ve slotu zprávy po zablokovaném pokusu; obsah = obraz S2, verze, golden). Pushnuto — historie sdílené větve se nepřepisuje.
- **Nasazeno 2026-12-03** (zmocnění 2026-12-03 (1)): `claude-proxy` v121 = v5.35; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): žádný — stav testu P22 vede lab CODE-read.

## 2026-12-03 (5) — Pořádek pravidel změřen; úklid kořene a ztišení šumu hooků (první krok)

- **Rozhodl:** owner 2026-12-03 *„jak dobře jsou všechna pravidla, paměť a další pomocné soubory organizované? čekám tam chaos.“* →
  *„13. ano 14. ano“* (13 = připravit plán sloučení pravidel do jednoho domova spolu se spoušťmi pravidel z paměti; 14 = začít ztišením
  šumu a úklidem). Provedl CODE-tune.
- **Změřeno:** tvar v pořádku — 391 živých docs bez mrtvého odkazu, z 322 ownerových citací v kánonu jen 1 na dvou místech, index paměti
  62/62, kontroly zelené. Nepořádek je v množství a rozptylu: pravidla bydlí nejméně na sedmi místech (CLAUDE.md 196 ř., working-style 180,
  52 feedback pamětí 1 696, pravidla-duvody 421, postup obrazu 93, KOSTRA 383, RUNAR_DESIGN „Slova“), 30 z 52 pamětí bez nosiče, `docs`
  1 773 souborů / 98 labů, DECISIONS 791 záznamů (48 za 7 dní).
- **Šum hooků** (`scripts/utils/sum_hooku.py`, všechny přepisy od 2026-11-01): „podobná místa v kánonu“ 116 zarážek, po 60 zápis zopakován
  beze změny, 27 vedlo ke změně; síla shody (3–6 slov) ani záznam téhož dne užitečné od planých neoddělily; zásahy jen do BACKLOGu 11 —
  10 beze změny, 0 změněno. Pasti v příkazech (44), hlídač API (5) a „napřed si přečti“ (22, z toho 14 přečetl a pokračoval) zabírají.
- **Co:** (a) „podobná místa“ už neukazují BACKLOG (`pravidla_pri_dotyku.py`, samotest 67, případ 66 obrácenou pákou FAIL); zbytek kontroly
  zůstává — nemám rozlišovač, který by plané oddělil. (b) Úklid kořene: pryč stará kopie `golden_dump.js` (nic ji nevolá, 70ae232).
  `is-grammar-qa.py` smazán a hned vrácen — je to náhrobek s odkazem na §2 a míří na něj paměť i podklady Dverg Tarotu (smoke: odkaz do prázdna). Nechány: `scripts/paka.js` (funguje, jen o něm nikdo neví), `scripts/utils/vypadky_sim.js` (nástroj
  z DECISIONS 2026-10-22 (9)), `_savepng.js` / `_savestate.js` (nástroje CODE-tree). 37 nepropojených dokumentů leží v labech — historie, beze změny.
- **Dál:** plán „jeden domov pro pravidla“ (bod 13) se spoušťmi pravidel z paměti — napřed ownerovi.
- Affected doc(s): žádný — stav vlastní kód a nástroj `sum_hooku.py`.

## 2026-12-03 (6) — Pravidla v paměti se k session skoro nedostanou; krok 0 plánu ukázal, že paměť je jen čtvrtina problému

- **Rozhodl:** owner 2026-12-03 *„11. ano 12. všude“* (11 = začít měřením a inventurou plánu `docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md`;
  12 = zarážka na ownerovy citace platí všude, i v DECISIONS) a otázka *„52 pravidel v paměti… tohle je vyřešené? proč mají pravidla 52
  a jsou k něčemu. čte je někdo? jak to udělat ještě lépe.“* Měřil CODE-tune.
- **Dosah** (`scripts/utils/pamet_ctenost.py`, přepisy 24 session od 2026-11-01): z 52 feedback pamětí (1 696 ř.) se do žádné session
  nedostalo 34; session samy otevřely soubor paměti 4× za měsíc; hook vypsal 18 z nich celkem 104×. Inventura s návrhem po pravidlech:
  `INVENTURA.md` vedle plánu (stroj 15 · spoušť 31 · vždy 1 · pryč/jinam 5) — návrh, schvaluje owner. Doklad z téhož dne:
  `bash-no-cd-prefix` porušen v desítkách příkazů této session, nic nezastavilo.
- **Krok 0 (zpětně, 121 stížností: audit 2026-11-25 + kniha selhání):** pravidlo bydlelo v paměti 33× (27 %; z toho 18 v paměti dnes
  sloučené), v CLAUDE.md / docs / DECISIONS 34× (24 „zapsáno-neukázáno“), jen v kódu 13×, nikde nebo nejasně 41×. Z 55 případů
  „zapsáno-neukázáno“ by spouště jen pro paměť pokryly nejvýš 14 (25 %) — pod prahem plánu (50 %), plán se proto vrací ownerovi rozšířený:
  stejnou cestu (nosič, nebo pryč) musí projít i pravidla schovaná v DECISIONS a docs.
- **Hranice:** třídy a „kde bydlelo“ jsou z auditu (ruční zařazení), dosah měří jen Read a výpis hooku (ne Grep ani čtení skriptem).
- Affected doc(s): docs/audit/2026-12-03-pravidla-jeden-domov/INVENTURA.md.

## 2026-12-03 (7) — Pravidla z paměti převzal stroj (první část inventury); DECISIONS od 2026-12-04 s řádkem Nosič a typem ownerovy věty

- **Rozhodl:** owner 2026-12-03 (pokyn) *„12. ano 13. ano 14. proveď podle návrhu“* — 12 = začít pravidly, která převezme stroj; 13 = povinný
  řádek „co pravidlo drží“ v DECISIONS; 14 = provést inventuru (`docs/audit/2026-12-03-pravidla-jeden-domov/INVENTURA.md`) podle návrhu.
  Dřív týž den (pokyn) *„12. všude“* — zarážka na ownerovy citace všude. Provedl CODE-tune.
- **Co (hotovo):**
  1. ⑮ `verify_decisions_followthrough.js`: záznam od 2026-12-04 musí mít `- **Nosič:**` (soubor nebo § musí existovat, jinak „žádný — proč“)
     a v `- **Rozhodl:**` typ ownerovy věty (rozhodnutí · pokyn · směr · otázka · pochybnost · příklad · hodnocení · stížnost · přemýšlení);
     citace, které jsou samé otázky, nesmí stát jako rozhodnutí. Samotest `--test-nosic` 11 stavů, 2 útoky v protipříkladech.
  2. Stroj místo paměti: past `cd <repo> && …` (pravidla_pri_dotyku.py, případy 67–70) · Stop hook: celá cesta k souboru, SQL odkazem
     „jako minule“, extrémní výsledek (0/N, N/N, 100 %) bez protipříkladu (verify_hooky_claude 42/42, obrácená páka 3 FAIL) · post-commit
     připomene nasazení claude-proxy · hláška hlídače API vysvětlí planý poplach.
  3. Hook `commit-msg` (hooks/commit-msg.py, instaluje install-hooks.py): zpráva nesmí být kopií posledních 30 commitů. Týž den 2× odešel
     commit se zprávou minulého — a465748 (obraz S2) a f932b91 (bod 2 výš) — když hook zablokoval příkaz se zápisem zprávy.
  4. Pryč tři paměti, které celé drží stroj: `api-guard-py-false-positive`, `ceske-nazvy-spreadu-v-kodu`, `read-the-check-before-push`.
     Oprava návrhu inventury: dvě pravidla „jen pro Cowork“ zůstávají v paměti — Cowork čte tutéž paměť (junction) a jeho skill Code neupravuje.
- **Dál (rozpracované):** spouště pro pravidla v situaci (31) a zkrácení textů na pravidlo + jak, historie do `docs/pravidla-duvody.md`;
  zbylé „stroj“ paměti zkrátit na odkaz na nosič; zarážka na ownerovy citace i mimo DECISIONS (paměť, kostry, docs).
- **Nosič:** scripts/verify_decisions_followthrough.js, scripts/utils/pravidla_pri_dotyku.py, hooks/claude/runar-zprava-check.py, hooks/commit-msg.py
- Affected doc(s): memory/MEMORY.md, docs/audit/2026-12-03-pravidla-jeden-domov/INVENTURA.md.

## 2026-12-03 (8) — Pravidla v paměti mají spoušť nebo nosiče; registr nosičů nepustí paměť bez nich

- **Rozhodl:** owner 2026-12-03 (pokyn) *„14. proveď podle návrhu“* (inventura `docs/audit/2026-12-03-pravidla-jeden-domov/INVENTURA.md`);
  navazuje na (7). Provedl CODE-tune.
- **Co:**
  1. Spoušť v hlavičce paměti — jediné místo, kde bydlí: `spoust_soubor: glob, …` a `spoust_obsah: <regex>` čte `pravidla_pri_dotyku.py`
     (pravidlo ukáže při dotyku / zápisu, jednou za session a znovu po compactu), `spoust_zprava: <regex>` čte `runar-oznameni.py` (pravidlo
     přidá ke zprávě ownera nebo jiné session, neblokuje). Pravidla, která drží hook nebo kontrola, mají `nosic:` (soubor / §); pravidla
     jen pro Cowork `nosic: nevynutitelné v Code — …` (Cowork čte tutéž paměť, hooky nemá).
  2. 38 pamětí dostalo spoušť nebo nosiče (zbylé jsou v mapě pravidel). `verify_nosice.js` hlídá všech 49 feedback pamětí: bez nosiče FAIL
     (samotest `--test-pamet` 12 stavů, útok v protipříkladech).
- **Ověřeno:** živě — zápis do `docs/zdroje` ukázal dvě paměti se spouští soubor, příkaz s pokusem paměť o nejlevnějším měření, zpráva jiné
  session paměti o ověřování předávek; ownerovo „3. ano“ nic. Spouště zabraly i na práci téže session (zápis paměti, `git push`).
  Testy hooků 44/44, protipříklady 4/4. Neplatný regex (`(?i)` uprostřed) by hook tiše přeskočil — test platnosti regexů ho chytil.
- **Hranice a co zbývá:** PreToolUse hook běží jen u Edit/Write/Bash — spoušť „volám podagenta / čtu web“ by chtěla změnu nastavení Claude
  Code (ownerovo rozhodnutí, nedělal jsem). Texty pamětí se zatím nezkrátily (průměr 32 ř.; cíl pravidlo + jak, historie do
  `docs/pravidla-duvody.md`). Seznamy `pamet` v mapě pravidel zůstávají vedle spouští — převést je do hlaviček je další krok (nosič nahrazuje,
  nepřidává). Zarážka na ownerovy citace mimo DECISIONS je zatím připomínka (spoušť `ownerovo-slovo-neni-spec` na `memory/*.md`, kostry), ne zastavení.
  Účinnost se změří `pamet_ctenost.py` a knihou selhání za dva týdny.
- **Nosič:** scripts/verify_nosice.js, scripts/utils/pravidla_pri_dotyku.py, hooks/claude/runar-oznameni.py
- Affected doc(s): žádný další — inventura (7) už nese stav.

## 2026-12-03 (9) — Hook při dotyku dostává i podagenta a web (matcher PreToolUse v nastavení Claude Code)

- **Rozhodl:** owner 2026-12-03 (pokyn) *„12. připrav“* a pak (pokyn) *„tenhle soubor nemůžu upravovat… proč to neuděláš sám?“*; změnil CODE-tune.
- **Co:** v uživatelském nastavení Claude Code (`settings.json` v ~/.claude, mimo repo; doc-links:ok 2026-12-03) matcher druhého PreToolUse hooku
  (`scripts/utils/pravidla_pri_dotyku.py`) rozšířen o `Agent|Task|WebFetch|WebSearch|mcp__Claude_Browser__navigate|mcp__Claude_Browser__preview_start`.
  Hook u nich bere jen spouště z pamětí (značka `[[nastroj:Agent]]` / `[[nastroj:web]]`, bf18e35), mapu pravidel ne. Nic se neoslabuje —
  přidávají se nástroje, u kterých se pravidla ukážou. Platí v nově spuštěných session.
- **Ověřeno:** nastavení je platný JSON; samotest hooku 75 (případy 71–74, obrácená páka 3 FAIL).
- **Nosič:** scripts/utils/pravidla_pri_dotyku.py
- Affected doc(s): žádný — nastavení je mimo repo, zapsáno tady.

## 2026-12-03 (10) — Pravidla v paměti zkrácená na pravidlo + jak; doklady a historie doslova v archivu

- **Rozhodl:** owner 2026-12-03 (pokyn) *„pokračuj se zkrácením textů pamětí“* (plán `docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md`,
  krok 3); provedl CODE-tune.
- **Co:** 29 feedback pamětí delších než 12 řádků zkráceno na pravidlo a „jak“ (nejvýš ~10 řádků) s odkazem na
  `docs/archive/pamet-doklady/<jméno>.md`, kde je původní text DOSLOVA (důvody, ownerovy citace, doklady). Hlavičky se spouštěmi beze změny.
  Feedback paměti: 1 696 → 850 řádků celkem, tělo průměrně 7 řádků, nejdelší 13. Hook je tak ukazuje celé, ne „začátek — přečti si zbytek“.
- **Hranice:** obsah pravidel jsem zhušťoval sám — co zůstalo jen v archivu, je historie, ne pravidlo. Odstavec V4 v `ownerovo-slovo-neni-spec`
  (2af1554, týž den) zkrácen s `RUNAR_CIZI_OK`, V4 o tom ví. Pravidla pro Cowork zkrácena taky — Cowork má celé znění v archivu.
  Ověřeno: memory index, nosiče, doc odkazy, mapa pravidel, jedno místo kontroly IS — zelené.
- **Nosič:** scripts/verify_nosice.js, scripts/utils/pravidla_pri_dotyku.py
- **Kde co bydlí:** pravidlo = paměť; doklady k paměti = archiv (v rozcestníku MEMORY.md vedle `docs/pravidla-duvody.md`, který je zamrzlý
  záznam ke CLAUDE.md a nové důvody nebere).
- Affected doc(s): memory/MEMORY.md.

## 2026-12-03 (11) — Spoušť pravidla z paměti bydlí jen v jeho hlavičce; mapa pravidel seznamy pamětí nenese

- **Rozhodl:** owner 2026-12-03 (pokyn) *„pokračuj s převodem mapy do hlaviček pamětí“* (plán `docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md`:
  nosič nahrazuje, nepřidává); provedl CODE-tune. Uzavírá bod „seznamy pamet v mapě zůstávají vedle spouští“ z 2026-12-03 (8).
- **Co:** 11 oblastí `scripts/utils/pravidla_mapa.json` předalo 17 pamětem své cesty (`spoust_soubor`), oblast „text pro model“ i vzor obsahu
  (`spoust_obsah`); klíč `pamet` z mapy pryč. Mapa dál nese § CLAUDE.md, sekce docs, hlavičky kontrol a bránu uz_vime; pravidla z paměti
  ukazuje hook podle jejich hlaviček (jednou za session a po compactu).
- **Ověřeno:** živě 6/6 — dotyk configu, promptu, stromu, labu, kontrol a skript pokusu ukázaly tytéž paměti jako dřív mapa (sdílený soubor
  nástrojem Edit hook zastaví dřív, jako předtím). Samotest hooku 75, nosiče 49/49, útok „klíč pamet zpět v mapě“ registr shodí (protipříklady 5/5).
- **Kolize při převodu:** pathspec commit 53c927c vzal i necommitnuté přídavky V4 v mapě (oblast „tvorba obrazů“) s přeformátováním celého
  souboru, které rozbilo dva útoky v protipříkladech. 13fbdec vrátil kompaktní formát (obsah beze změny, přídavky V4 v něm), V4 o tom ví.
  Proto je od 8a0296d mapa v `_SDILENE` (`hooks/pre-commit.py`): zápis jen přes `commit_vlastni`, Edit ji zastaví.
- **Nosič:** scripts/verify_nosice.js, hooks/pre-commit.py
- Affected doc(s): žádný — mapa a paměti jsou samy změnou.

## 2026-12-04 (1) — Čtení se sférou bez otázky runy z Kolekce v konci (v5.36); rozklad čtení ca12831e po větách

- **Rozhodl:** owner 2026-12-04 (stížnost) *„závěrečná je úplně špatně. Jako z předtím“* + (pokyn) *„Chci to rozložit na prvočinitele,
  jak přesně každá věta vznikla“* — hlášení 4f2fb126 ke čtení ca12831e (Kenaz, obraz mokrého polena, sféra S3). Opravu a její tvar
  rozhodl CODE-tune; o větě 2 a 3 (*„druhá věta pro sféry má mít jiný charakter. 3 věta je taková obyčejná“*) rozhodne owner.
- **Co:** do konce čtení šla i u obrazu se sférou otázka runy z Kolekce; u Kenazu je to obsah sféry S1 („what do you see more clearly“)
  a sol z ní poskládal začátek poslední věty i u S3. Od v5.36 konec čtení se sférou řídí jen věta sféry (`_konecSferou` v
  `v2/runar-character.js`), otázka runy zůstává jen čtením bez sféry. Pořadí losů beze změny.
- **Ověřeno:** rekonstrukce zadání serverovým balíkem v5.35 (seed se stejnými losy jako `prompt_draws` v DB) ukázala otázku S1 v konci;
  v5.36 ji nemá. ㉶ oddíl 6: 0 z 216 zadání se sférou nese otázku runy, s vrácenou chybou 146 z 216 (obrácená páka).
- **Rozklad po větách:** `docs/eval/2026-12-04-rozklad-ca12831e/README.md` — věta 1 obraz + úhel, věta 2 essence line + focus doslova
  (o sféře neví), věta 3 pravidlo „second picture… one step on“ + délka, věta 4 tvar konce + otázka S1 + věta S3, ✦ myšlenka S3.
  Nález (rozbor zadání, n = 1, neměřeno): důvod „proč to stojí za to“ jde jen do ✦, věta 2 ho dostat nesmí.
- **Nosič:** scripts/verify_image_pin.js (oddíl 6, smoke ㉶)
- Affected doc(s): nový rozklad v docs/eval (tento commit); kód je změnou sám.

## 2026-12-04 (2) — Kenaz: 7 obrazů ze „skládačky“ V4 k testu v produkci; sféry, které SFERY_RUN nezná, jedou bez řízení (v5.37)

- **Rozhodl:** owner 2026-12-04 20:23 (rozhodnutí) *„1. ano“* na otázku CODE-read *„Mám těch pět silných obrazů a dva opravené (lžíci a
  svíčku) pustit přes soudce, který zná Kenaz, a pak je předat Tune k testu v produkci?“* (přepis session CODE-read, ověřeno
  `najdi_v_konverzacich.js`). Zapojení do kódu rozhodl CODE-tune podle předání CODE-read (proti 70fe238).
- **Co:** 7 řádků Kenazu v `RUNE_IMAGES` vedle dnešních, nic se nevypíná; data a slova významu z
  `docs/eval/2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md` oddíl „K testu v produkci“. Nové sféry A, B, D, E, G, H mají ve 12. sloupci
  pracovní štítek, který `SFERY_RUN` nezná → `_sfera` vrátí nic a obraz jede jako obraz bez sféry (úhel, konec i ✦ jako dřív); štítek vidí
  admin ve volbě obrazu a v READING COMPOSITION. Sféra F (oheň potřebuje potravu) má stejné slovo významu jako dnešní S3, proto štítek S3
  a řízení S3 — ať se testuje stejně jako ostatní obrazy S3.
- **Ověřeno:** id (runa + 24 znaků IS) bez kolize s 21 řádky Kenazu; IS sedm vět Greynir čisté. ㉶: 6 obrazů × EN/IS = 48 zadání bez věty
  a ✦ sféry, se slovem významu z řádku a se štítkem nalezeným dotazem READING COMPOSITION; mutace „neznámý štítek → řízení S1“ kontrolu
  shodí (protipříklad). Kontroly ㉟ a aspekt↔klíč pouštějí štítek A–Z vedle S1–S9.
- **Nosič:** scripts/verify_image_pin.js (oddíl 6), scripts/protipriklady.py
- Affected doc(s): žádný — data obrazů vlastní lab CODE-read, kód je změnou sám.

## 2026-12-04 (3) — Kenaz sféry A–H: věty 1–4 ze zdrojů sféry, jen angličtina, test v produkci (v5.39)

- **Rozhodl:** owner 2026-12-04 20:56 (rozhodnutí) *„1. zkusime to. 2. ano“* na otázky CODE-read *„Dává ti smysl, co by model dostal u
  jednotlivých vět?“* a *„Mám to předat Tune k nasazení na test, jen v angličtině?“* (přepis session CODE-read, ověřeno
  `najdi_v_konverzacich.js`). Zapojení do kódu podle předání CODE-read (proti 9d31ed4); co neřekla, rozhodl CODE-tune (níž).
- **Co:** u obrazu Kenazu se štítkem A, B, D, E, G nebo H a jen v EN: bez úhlu; za obrazem *„Open with this picture in your own words, adding
  nothing that is not in it.“* místo věty o vlastním vidění; věta 2 ze ZDROJE 2 sféry místo rámce esence (jméno runy v ní); nová věta 3 ze
  ZDROJE 3 (kus SENTENCE-3, kostra K2); konec otázkou z NAPĚTÍ sféry místo losovaného tvaru konce i otázky runy. Z pravidel obrazu pro tyto
  obrazy ven věta *„A second picture … one step on“* (oddělit šla). Zůstává NO COLD READING, jméno pozdě, délka, focus, ✦ z Kolekce.
  Data jedna tabulka `SFERY_VETY` + `SFERY_VETY_POKYN`, jedna cesta `_vetyPlan` (`v2/runar-character.js`); zdroje doslova z
  `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 3. prompt_draws nese `vety`, READING COMPOSITION řádek „sentence plan: sphere X“.
  IS čtení téhož obrazu beze změny. Rozhodl CODE-tune: zdroj končí tečkou, tak za uvozovkami už druhá ne (tvar jako zdroj ✦).
- **Ověřeno:** zadání produkční cestou (serverový balík) pro 6 obrazů × 6 EN: každý pokyn plánu doslova 1×, bez úhlu, rámce esence,
  losovaného konce, otázky runy a věty o druhém obrazu, ✦ z Kolekce, draws nese vety i celý obraz; IS téhož obrazu, obraz S3 a Fehu bez plánu
  (㉶ oddíl 7). Obrácená páka: plán vždy null · plán i pro IS · úhel u plánu ponechán → každá FAIL. Registr ㉜ dostal pooly věty konce sfér
  (SFERY_RUN — do dneška slepé místo) a plánu vět: 25 nových řádků prošlo vedle zákazů, zaregistrováno (402). Islandsky zatím nic (§2: zdroje
  se napíšou islandsky po testu).
- **Nosič:** scripts/verify_image_pin.js (oddíl 7), scripts/verify_prompt_rules_registry.js
- Affected doc(s): kostra (kus SENTENCE-3, commit 06beae7); návrh vlastní lab CODE-read, kód je změnou sám.

## 2026-12-05 (1) — BACKLOG: u každé položky datum opravy a datum kontroly; hotové hlášení neuzavře otevřenou položku

- **Rozhodl:** owner 2026-12-05 (pokyn) k bodu 8 přehledu BACKLOGu: *„myslím, že jsme to už opravili. zkontroluj to. přijde mi, že
  backlog není aktualizovaný. pokud někdo něco opraví i bez toho, aby se díval, jestli je to v backlogu, tak pak to tam zůstane ležet. má
  se vždy zapsat třeba čas, kdy se provedla kontrola a kdy oprava.“*
- **Proč:** kontrola téhož dne našla dvě položky opravené 2026-11-01 a měsíc vedené jako otevřené (statické čtení Dagazu, Ask pro Rune
  Seekera — závoj z 2026-11-01 (11)); 2026-12-04 už dvě další (rozbor dvou jmen, upozornění pro Android). Oprava žila v DECISIONS nebo
  v DB, položka v BACKLOGu nikoho nezastavila.
- **Co:** (1) odškrtnutá položka nese *„opraveno RRRR-MM-DD <commit/zdroj> · ověřeno RRRR-MM-DD <jak>“* (u otevřené, kterou někdo prošel,
  *„kontrola RRRR-MM-DD: <stav>“*); nově odškrtnutý řádek bez obou dat zastaví commit. (2) `nacti_cteni.js --hotovo <id>` hlášení neuzavře,
  dokud v BACKLOGu visí otevřená položka s jeho id; výjimka `--backlog-ok "<proč>"`. Hranice: oprava bez hlášení a bez pohledu do BACKLOGu
  stroj nechytí — chytí ji až měsíční údržba nebo čtení BACKLOGu; staré odškrtnuté řádky bez dat zůstávají.
- **Nosič:** scripts/verify_backlog_data.js (rychlé kontroly při commitu), scripts/nacti_cteni.js (--hotovo)
- Affected doc(s): RUNAR_BACKLOG.md (12 položek dnes zapsaných novým tvarem, v témže commitu).

## 2026-12-05 (2) — Odpovědi na přehled BACKLOGu: Fehu, READING COMPOSITION, upozornění, kniha kreditů, ㉼ (v5.40)

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) k bodům přehledu z 2026-12-04: *„2. ano problém“* · *„3. kráva na prodej pryč, mléko po okraj
  může být klidně mléko, ale ve sklenici, voda ve sklenici“* · *„4. dodělej“* · *„6. opravit“ · „7. opravit“* · *„1. neřešíme, není v produkci“*.
- **Co:** (3) Fehu: vědro mléka → *„You fill the glass with milk right up to the brim.“* / *„Þú fyllir glasið af mjólk alveg upp að barmi.“*
  (z ownerových možností mléko × voda vybral CODE-tune mléko, voda ve sklenici pod kohoutkem už dvakrát vyšla k jiné runě), kráva prodaná na
  podzim pryč bez náhrady; v5.40. (4) READING COMPOSITION: řádek vstupů (oblast, hledání, záměr, otázka, pro koho, životní runa) a kam los
  poslal jméno (`draws.jmeno`, server). (2) `rune-day-push` posílá Urgency high (normal Android ve spánku drží). (6) `credit_ledger.actor`
  = role z JWT, bez JWT session_user (`sql/2026-12-05_credit_ledger_actor.sql`, puštěno CODE-tune po „opravit“). (7) „+“ u jména účtu
  v panelu .97em = 1,35× textu (bylo 1,18×; ㉼ ho viděla jen náhodou).
- **Ověřeno:** Fehu — golden jen řádky obrazu, Greynir bez nálezu, korpus „fyllir glasið af“ 6×; composition — 120 zadání serverovou cestou
  (EN, IS, se jménem i bez) `draws.jmeno` = věta v zadání; kniha — v transakci s rollbackem service_role / authenticated / postgres, v DB
  0 DEFINER funkcí s current_user, počet záznamů po zkoušce beze změny; ㉼ — před opravou CSS 2× FAIL, po ní OK. Upozornění: neověřeno
  (doručení na telefon odsud neměřím) — rozhodne další ráno na ownerově Androidu se zavřenou appkou.
- **Nosič:** scripts/verify_zaklad_produkce.js (㉼), scripts/verify_write_surface.js (⑩ DEFINER × current_user)
- Affected doc(s): RUNAR_BACKLOG.md (položky Fehu, composition, upozornění, kniha, ㉼ — v témže commitu).

## 2026-12-05 (3) — READING COMPOSITION: celé zadání doslova, seřazené podle věty, kterou řádek řídí

- **Rozhodl:** owner 2026-12-05 09:39 (pokyn) v session CODE-read: *„v reportech potřebuju vidět, co přesně jde do čtení, tak abych mohl vidět,
  proč to asi zní tak, jak to zní“* (ověřeno `najdi_v_konverzacich.js`); návrh rozdělení po větách předala CODE-read, zapojil CODE-tune.
- **Co:** pod štítky složení oddíl *„WHAT THE MODEL WAS TOLD — word for word, by the sentence each line steers“*: runa a focus · věta 1
  (úhel, obraz) · věta 2 (esence / zdroj sféry) · věta 3 (zdroj sféry / oblast) · věta 4 (konec: tvar z losu, věta sféry, napětí) · jméno ·
  ✦ · zbytek zadání v pořadí. Řádky se berou ze serverového zadání (`prompt_admin`), neskládají se z dat; každý řádek právě jednou.
  Neodešle-li server zadání, výpis to napíše („browser prompt — the server draws its own“). Kód `_zadaniPoVetach` (`v2/runar-reading.js`)
  odešel v commitu 1f6da61 spolu s opravou DECISIONS (1) — commit_vlastni vzal obě změny souboru naráz.
- **Ověřeno:** 25 zadání serverovou cestou — Fehu bez sféry 6 × EN/IS, Kenaz se sférou S1–S3 × EN/IS, plán vět A, B, D, E, G, Norny
  EN/IS: každý řádek zadání ve výpisu právě 1×, obraz ve větě 1, u plánu zdroj ve větě 2 a napětí ve větě 4, u sféry její věta konce ve
  větě 4. Test zároveň odhalil, že připíchnutí vypnutého obrazu (pochodeň, výheň, skica) tiše padne na jiný obraz — kontrola sféry to chytila.
  Hranice: spready věty 1–4 nemají, u nich stojí skoro vše ve „zbytku“.
- **Nosič:** žádný — je to výpis pro admina, ne pravidlo; jednorázové ověření výš (test mimo repo, scratchpad session).
- Affected doc(s): žádný — výpis vlastní kód.

## 2026-12-05 (4) — V4: kruh runa dne → single téže sféry → myšlenka ✦; ✦ je to, co si člověk odnese

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) — sdílená konverzace s Gemini (doslova `docs/eval/2026-11-26-v4-sfery/konzultace/zdroj-gemini-kruh-2026-12-05.md`):
  *„myšlenka … by měla mít největší váhu na konec, a pokud je myšlenka silná, tak přebije i ne moc dobré čtení runy“* · *„destilát by měl
  vycházet ze sfér, jelikož chci mít možnost pro uživatele udělat si denní runy zdarma“*; odpovědi labu v session CODE-read: délka runy dne
  *„10-16“*, ✦ *„má to být spojka u denní runy přes sféry k single čtení“*, po prokliku *„znova ta sféra a hned čtení té sféry“*.
- **Co (lab V4, kód beze změny):** runa dne = destilát jedné sféry (10–16 slov, bez modelu) → proklik otevře hned single téže sféry →
  myšlenka ✦ z principu sféry jako to hlavní, co si člověk odnese → Ask. Mění 2026-11-26 „neodsouhlaseno: sféry V4 jako jediný zdroj významů
  runy dne“ a ownerovo 2026-12-02 „myšlenka ✦ … tu vůbec neřešíme“. Věta 4 s losovaným závěrem a souboj sil ve větě 1 (jen Kenaz) jsou směr k testu.
- **Ověřeno:** proti jádru V4 (4J3 bez rady — ownerův vzor ✦ je otázka; 4J10 nikdy všechno naráz) a proti produkci: ✦ jen u single
  (2026-12-03 (2)), zdroj ✦ dnes Kolekce nebo `SFERY_RUN.mysl`, nikdy obraz (`_thoughtLine`). Gemini „každá runa má 3 sféry“ neplatí (kostra H3).
- **Nosič:** `scripts/verify_kostra_v4.js` (kostra H66–H70 zapracované).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` (oddíly 1, 2, 4, 5, 8), `kostra-v4-historie.md`, `kostra-v4-zdroje.json`,
  `runa-dne.md`, nový `kruh-rozbor.md`.

## 2026-12-05 (5) — Oprava (4): souboj sil ve větě 1 není směr; věta 4 a myšlenka ✦ v kostře přepsané na to, co znamenají

- **Rozhodl:** owner 2026-12-05 (stížnost) v session CODE-read: *„ty jsi tam zase zapsal moje poznámky jako pravidlo bez toho, aby to bylo
  jasně řečeno, co to znamená!!!“*
- **Co:** záznam (4) psal „věta 4 s losovaným závěrem a souboj sil ve větě 1 (jen Kenaz) jsou směr k testu“. Souboj sil owner nazval
  přemýšlením nahlas a ptal se, jestli lab rozumí principu — z kostry vyndán (H70 = přemýšlení). Věta 4 zůstává hypotézou k testu, přepsaná
  na význam (sada napětí na sféru, los jednoho na čtení). Řádek ✦ přepsán z ownerových slov na to, co znamená v systému (princip sféry jako
  zdroj runy dne i ✦; ✦ přidá směr, který v obraze není). Kruh, runa dne a proklik (owner „13. ano“) beze změny.
- **Ověřeno:** `node scripts/verify_kostra_v4.js` OK. Proč to stroj nechytil: typ ownerovy věty zapisuje lab sám (kostra-v4-zdroje.json)
  a stroj mu věří — rozbor `docs/eval/2026-11-26-v4-sfery/podklady/kruh-rozbor.md` oddíl 11.
- **Nosič:** `scripts/verify_kostra_v4.js` (H70 typ přemýšlení → nesmí stát v platném řádku).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md`, `kostra-v4-zdroje.json`, `kruh-rozbor.md`.

## 2026-12-05 (6) — Runa dne zdarma napořád a ve stejném jazyce jako appka; obrazy banky v2 se už neopravují; edge funkce nasazuje Code sám

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) na otázky CODE-tune: *„1. ano“* (ostatní edge funkce po ověření a pushi nasazovat sám) ·
  k třetímu odmítnutému obrazu Fehu *„3. to už je jedno. jedeme a doděláváme V4 a to je teď priorita. až bude V4 v produkci, tak nebude
  potřeba řešit opravy.“* · k runě dne po přepnutí jazyka *„4. platí pro všechno stejné pravidlo. není nic jako tohle z toho vynecháme
  a bude to v jiném jazyce než zbytek!“* · *„6. bude pořád zdarma.“*
- **Co:** (1) zmocnění k nasazení platí pro všechny edge funkce (memory `nasazuj-claude-proxy-sam`). (3) Obrazy banky v2 (`RUNE_IMAGES`)
  se dál neopravují — priorita je V4; obraz lodi u Fehu zůstává. (4) Nic v appce není v jiném jazyce než zbytek: runa dne uložená v jiném
  jazyce se po přepnutí jazyka (i při načtení dne) ukáže jako TÁŽ runa z knihovny v jazyce appky a řádek dne se přepíše (`claude-proxy`
  větev rune_day, `_rodJazyk` v `v2/runar-runa-dne.js`); bez modelu. (6) Runa dne je zdarma napořád — žádná zkušební doba; komu se otevře,
  řídí dál `RUNE_OF_DAY.open_to` (dnes testeři).
- **Ověřeno:** knihovna má všech 25 run v EN i ve třech islandských rodech (281 schválených textů) — překlad dne vždy bez modelu;
  kontroly claude-proxy (mapa ochran, nic před přihlášením, zápisy do DB, importy) OK. Doručení po přepnutí jazyka ověří první přepnutí
  na zařízení (Deno lokálně není).
- **Nosič:** scripts/i18n-diff.js (statické texty v jednom jazyce); text runy dne drží kód claude-proxy a v2/runar-runa-dne.js, kontrola na něj zatím není.
- Affected doc(s): RUNAR_BACKLOG.md (runa dne zdarma, 12967a15, Fehu — v témže commitu), memory/nasazuj-claude-proxy-sam.md.

## 2026-12-05 (7) — Ikona appky je modrá runa ᚱ v kameni; převyprávění v Asku se řeší až v Asku V4

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) na otázky CODE-tune *„Mám teď upravit, co Ask dostává, aby vysvětloval a nepřevyprávěl, nebo to
  necháme pro Ask ve V4?“* a *„Mám modrou runu převést na ikonu appky a nasadit ji?“*: *„1. až ve V4. 2. ano“*.
- **Co:** (1) `RP_ASK` v produkci se kvůli převyprávění nemění; měření 2026-12-05 (32/46 vět opakuje čtení, BACKLOG 9ae64c17) jde jako podklad
  do Asku V4 (předáno CODE-read). (2) `v2/icons` z `v2/assets/runar-icon-blue-rune.jpg` skriptem `scripts/ikona_appky_modra.py` (výřez a
  maskovatelná verze z `web_test_ikon.py` — táž, kterou owner 2026-11-03 viděl na telefonu); manifest nese „any“ a „maskable“ zvlášť
  (do té doby obě velikosti jen „maskable“, tedy bez celé verze pro iPhone a prohlížeč). Mění 2026-11-02 (10) „kdy do appky, čeká na ownera“.
- **Hranice:** iPhone si ikonu uloží při přidání na plochu a už ji nemění — kdo appku má na ploše, uvidí novou až po odebrání a novém
  přidání; Android ji obnoví sám, nepravidelně (dny). Ikonu nejde měnit z appky — webová appka bere ikonu z manifestu, alternativní
  ikony umí jen nativní appky.
- **Nosič:** scripts/verify_sw_shell.js (ikony v precache)
- Affected doc(s): RUNAR_BACKLOG.md (Ikona appky, Ask 9ae64c17 — v témže commitu), v2/assets/README.md.

## 2026-12-05 (8) — V4: souboj sil je směr ověřovaný u každé sféry; figura „X does not Y; it only Z“ povolená

- **Rozhodl:** owner 2026-12-05 večer (směr + pokyn) v session CODE-read: *„pokud jsme se s Gemini dohodli na tom, že by to měl být souboj
  sil, tak to tak je. ty máš snad ověřit, jestli to tak je ve skutečnosti!!! každá runa je jiná … pokud to nemůžeš hned ověřit, tak uděláš
  maximum pro to, abychom to zapsali tak, že se na to nezapomene“*; (rozhodnutí) k figuře popření *„takže to povolujeme“*.
- **Co:** opravuje (5) — souboj sil je směr (kostra H71), ne jen přemýšlení. Ověřen na 13 sférách: tah proti (stín) má každá, přímo v obraze
  jde souboj ukázat jen u 3 (Isa S2, Raidho S1, Kenaz zrnko), u 4 jedna síla vyhraje vždy, u 6 je sféra stav nebo odhalení; sporné 4 se
  vyzkouší. Každá sféra v `knihovna/sfery-vrstvy.json` nese zápis `souboj` (A/B/C + proč). Věta 4: základ aspoň jedno napětí na sféru (H72).
  Emoce u věty 4 a ✦ až po čtení bez emocí (H73). Figura „X does not Y; it only Z“ není zakázaná, vadí opakování a útěcha (H74); audit všech
  zákazů dostala Runar-read, místa, kde se počítá a nikdo to nečte, Runar-tune.
- **Ověřeno:** slepý soudce + lab (shoda 9/13), `docs/eval/2026-11-26-v4-sfery/podklady/kruh-rozbor.md` oddíl 14; figura: `najdi_cteni.js` — produkce
  5/277 EN, v5.x 0 (oddíl 12). Hranice: jeden soudce, třídění popisů sfér, ne čtení.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (sféra bez `souboj` neprojde; útoky „sféra bez ověřeného souboje“, „souboj bez důvodu“) +
  `scripts/verify_kostra_v4.js` (H71–H74).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md`, `kostra-v4-zdroje.json`, `kruh-rozbor.md`,
  `system-obrazu.md`, `knihovna/sfery-vrstvy.json`.

## 2026-12-05 (9) — Počítání, které nikoho nezastaví: buď brána, nebo pryč; monitor ozvěn vypnutý do V4

- **Rozhodl:** owner 2026-12-05 (pokyn) v session V4 *„můžeme počítat četnost, ale k čemu nám to bude, pokud to bude jen někde ležet jako
  počítání, na které si nikdo nevzpomene? kolik takových míst … máme? ať to najde code tune“*; na přehled CODE-tune a otázky „Mám to takhle
  předělat …?“ a „Má ti monitor ozvěn hlásit opisování obrazu …, nebo ho do spuštění V4 vypnout?“: *„1. ano, ale nevím, k čemu pomůže, že to
  dostanu do denního hlášení. jestli je to problém, tak se má řešit. 2. vypnout do spuštění V4“*.
- **Co:** varování nejde do e-mailu ani do souboru — zastaví práci, dokud se problém nevyřeší, nebo zmizí. (1) Inbox ㉓: soubor po lhůtě
  bez otevřené položky BACKLOGu, která ho drží, zastaví push (dřív jen ⚠; dva handoffy 46 dní). (2) Doc hodnoty ⑰: opis kapacity 50/75
  = FAIL (dřív ℹ; PRICING odkazuje na config, číslo z měření stromu nese `doc-values:ok`). (3) Druhá kopie tvrzení ㉘: i starší opakování
  = FAIL (dvě dnešní byly popisky, ne fakta — odtučněny). (4) Aspekt↔klíč: „zkontroluj okem“ → seznam ověřených párů, nový neověřený =
  FAIL; Uruz EN 3 × IS 2 je vědomé rozhodnutí 2026-10-20 (5), ne dluh. (5) Plýtvání: každé varování je závazek, který drží Stop-hook,
  dokud session nenapíše, co udělala (`nacti_cteni.js --plytvani-vyreseno`); varování o starém snímku kreditů hlasu bylo planý poplach
  (snímek vzniká s hlasem, nejvýš 1× za 24 h) — teď jen, když hlas běžel déle po snímku a nový nevznikl. (6) Monitor ozvěn se při
  načítání hlášení nepouští (`MONITOR_OZVEN` v `scripts/nacti_cteni.js`) — zapnout, až poběží V4; od 2026-11-03 čtyřikrát „Upozornit
  ownera“ bez následku. (7) Smazány skripty, které nikdo nepouštěl: `measure_sameness.js`, `oblouk.py` (RUNAR_SPREADY a komentář v kódu
  opraveny). Měřítka V4 4M1–4M7 nespouští žádný stroj — návrh prahů předán V4 (kostra-v4.md oddíl 8, otevřené 41).
- **Hranice:** vědomé výjimky s koncem zůstávají jako výpis: 25 obrazů se sférou do vyhodnocení P22, dluh délky docs (má lhůtu 30 dní,
  pak zastaví). Pravidelné souhrny (ops-watch e-mail) se neměnily.
- **Nosič:** scripts/verify_inbox_freshness.js, scripts/verify_doc_values.js, scripts/verify_new_duplicates.js, scripts/verify_image_aspect_key.js, scripts/nacti_cteni.js
- Affected doc(s): RUNAR_SPREADY.md (oblouk), RUNAR_PRICING.md (kapacity odkazem), RUNAR_TREE.md, RUNAR_EVAL_LOG.md (odtučněné popisky) — v témže commitu.

## 2026-12-05 (10) — Audit zákazů: ownerovy odpovědi (co se uvolňuje, co zůstává, co se ještě projde)

- **Rozhodl:** owner 2026-12-05 v session CODE-read na body auditu `docs/eval/2026-12-05-zakazy-audit/README.md` (typy vět u každého bodu):
  - (rozhodnutí) T2 already/remind: *„ano, o runách povolit“* — výroky o tom, co runy dělají („runy připomínají“), smí; zákaz zůstává
    jen pro tvrzení o tom, co člověk cítí, ví nebo prožívá.
  - (rozhodnutí) T3 těžké runy: *„ano“* — útěcha (zjemnění, slib, falešná naděje) zakázaná × „co zůstane, není to konec“ z popisu runy povolené.
  - (směr) T4 definice runy: *„definice runy z podstaty není chyba, ale záleží na tom, kde a jak ji použijeme“* — žádné plošné povolení
    ani zákaz; místo a podoba se určí u každého místa čtení zvlášť.
  - (rozhodnutí) T5 rada: *„ano“* — pokyn, co v životě udělat, zakázaný × podmíněné pozorování („když X, stane se Y“) a pozvání podívat se povolené.
  - (pokyn) T7 spready: *„spready mají mít závěr takový, jaký patří spreadům … Norns mají mít Norns závěr, Kříž, Horseshoe, Yggdrasil také.
    všechny mají mít svůj osobitý závěr, který je pro ně typický.“* — ne „otázka na konci“ obecně. Stav: designový záměr (RUNAR_SPREADY.md
    „Co má uživatel cítit na konci“) každému spreadu konec dává, ale Kříž, Horseshoe a Yggdrasil sdílí formuli „what has become visible…“
    a liší se jen předmětem; Norny mají vlastní (Skuld, dvě možnosti). Moje opora „otázka = znak silného čtení“ byla ownerova chvála
    otázky ve Vegvísíru 2026-08-26 („Do you kneel at the quiet rim…“), ne u spreadů — přenos byl chybný.
  - (rozhodnutí) T9 pointa: *„ano“* — zakázat verdikt o životě, ne pointu.
  - (pokyn) T11 slova hlídače: *„myslím, že ten zákaz je úplně mimo. pravděpodobně pochází z doby, kdy jsme nevěděli, že změnou vstupu
    vyřešíme problém s nechtěným slovem. tohle bych ještě prošel pořádně, protože podobných věcí může být víc. zákaz není řešení, pokud
    nechceme vyloženě, aby o nějaké věci Rúnar nemluvil nebo o ní mluvil jinak.“* → projít všechny slovní zákazy (slova.json, seznamy
    v promptu, kontroly) a u každého zjistit, jestli vadu neřeší vstup.
  - (rozhodnutí) dobře podložená pravidla: *„slova, která vyloženě svádí překládat obraz jinak, než je žádoucí, což asi může být may be,
    tak nechat zákaz“* — zákazy, které drží tvar konce („may be“) a brání opisování vstupu, zůstávají.
- **Hotové dřív:** figura „X does not Y; it only Z“ povolená (2026-12-05 (8)).
- **Nosič:** žádný — rozhodnutí o obsahu; převede lab V4 (`docs/eval/2026-11-26-v4-sfery/kostra-v4.md`), v2 se nemění (2026-12-05 (11), (12)); revize slovních zákazů v `docs/eval/2026-12-05-zakazy-audit/README.md`.
- Affected doc(s): `docs/eval/2026-12-05-zakazy-audit/README.md` oddíl 5 — v témže commitu.

## 2026-12-05 (11) — Audit zákazů jen do V4; produkční zadání v2 se nemění

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) *„jen do V4“* — odpověď na otázku CODE-tune, zda změny z (10) promítnout do produkčního
  zadání v2 (každou s malým ověřením a nasazením), nebo jen do V4.
- **Co:** rozhodnutí z 2026-12-05 (10) (útěcha × co zůstane, rada × pozorování, verdikt × pointa, výroky o runách, vlastní závěr každého
  výkladu) se do `v2/runar-character.js` ani `v2/runar-utils.js` nepromítají; nesou se do V4 (lab CODE-read). Upřesňuje (10) „Nosič:
  produkční znění mění CODE-tune“ — neplatí. Navazuje na 2026-12-05 (6) (v2 se do spuštění V4 neopravuje).
- **Nosič:** žádný — rozhodnutí o rozsahu, nic se nemění v kódu.
- Affected doc(s): žádný.

## 2026-12-05 (12) — Audit zákazů platí pro V4, ne pro v2; obraz 10–16 slov; co je „verdikt o životě“ a co „pointa“

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) k tomu, zda rozhodnutí z auditu promítnout do v2 teď, nebo jen do V4 (otázka CODE-tune přes CODE-read):
  *„1. už řešíme jen V4, všechny informace se staví podklad pro V4, kde má být všechno organizované a navazovat na sebe, každá informace má
  na sebe navazovat. všechno musí být dohledatelné. 2. žádné API.“* · (rozhodnutí) k délce obrazu *„5. 10-16“* · (pokyn) k pointě *„chci
  příklad … abys ty sám vůbec věděl, až to někdy budeš číst, co to znamená.“*
- **Co:** (1) rozhodnutí 2026-12-05 (10) se do produkční v2 nepřenášejí; jsou podklad pro V4 (kostra V4 je převezme a naváže). Žádné API.
  (2) Obraz má **10–16 slov** — sjednocuje tři hranice (kontrola návrhů ≤ 16, kontrola tvaru > 20, RUNAR_DESIGN „kolem 12“).
  (3) **Pointa × verdikt o životě:**
  - **Pointa (smí):** poslední věta, která sváže, co obraz ukázal — mluví o obraze a o tom, co se v něm stalo viditelným. Příklad: *„Only
    the knot stayed in the wood, and the spoon had to go around it.“* · u Kříže *„Gathered round the centre, the five forces show one
    thing: the fire holds only while someone keeps feeding it.“*
  - **Verdikt o životě (nesmí):** věta, která rozhodne, co v životě člověka JE, BUDE nebo co MUSÍ udělat. Příklad: *„So it is time to stop
    waiting for others.“* · *„This is why your plans keep failing.“* · *„Your relationship has run its course.“*
  - Zkouška: dá se ta věta říct, aniž víme cokoli o životě čtenáře? Ano → pointa. Ne → verdikt.
- **Nosič:** `RUNAR_DESIGN.md` „Délka a tvar obrazu“ bod 5 (10–16); `docs/eval/2026-09-26-obrazy/kontrola_tvaru.py` DELKA_MAX 16; dolní mez
  10 v `scripts/verify_obrazy_navrh.js` předána session V4 (soubor drží V4); kostra V4 převezme audit (předáno).
- Affected doc(s): `RUNAR_DESIGN.md` (bod 5), `docs/eval/2026-12-05-zakazy-audit/README.md` oddíl 6 — v témže commitu.

## 2026-12-05 (13) — Oprava (12): 10 slov není dolní mez obrazu; spready jedou na v2, závěry spreadů k návrhu

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) *„spodní hranice není, že to musí být minimálně 10, může to být klidně míň. ale musí to splňovat
  kritéria pro tvorbu obrazu.“* · (rozhodnutí) *„spready zatím zní celkem dobře na v2, takže dokud je nevyladíme pro V4, budeme používat
  v2 pro spready“* · (pokyn) *„závěry ze spreadů ano … takže to potřebuju vidět jinak.“*
- **Co:** obraz nejvýš 16 slov; 10 je orientační, ne mez — rozhoduje, jestli obraz splní kritéria tvorby (postup-obraz oddíl 5, systém V4).
  Dolní mez se do kontrol nepřidává (zrušeno, co šlo session V4). Spready zůstávají na v2; závěry Kříže, Horseshoe a Yggdrasilu dostanou
  návrh osobitého závěru (Norny už ho mají) — `docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md`, čeká na ownerovo ano ke znění.
- **Nosič:** `RUNAR_DESIGN.md` „Délka a tvar obrazu“ bod 5 (opraveno); `scripts/verify_obrazy_navrh.js` jen horní mez 16.
- Affected doc(s): `RUNAR_DESIGN.md` (bod 5), `docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md` — v témže commitu.

## 2026-12-05 (14) — Kříž má vlastní závěr: co střed drží pohromadě (v5.41)

- **Rozhodl:** owner 2026-12-05 23:32 (rozhodnutí) *„1. ano, napřed kříž“* v session CODE-read k návrhu závěrů Kříže, Podkovy a Yggdrasilu
  (`docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md` oddíl 4; ověřeno `najdi_v_konverzacich.js`). Navazuje na (13): spready jedou na v2.
- **Co:** `landing` Kříže (`v2/runar-character.js`, EN i IS) místo sdíleného „what has become visible …“: *„End on what the centre holds
  together: the one thing the four around it all press on … and no verdict on the seeker's life.“* / *„Endaðu á því sem miðjan heldur saman …
  Ekki heldur dómur um líf leitandans.“* — záměr Kříže integration (RUNAR_SPREADY „Co má uživatel cítit na konci“). Podkova a Yggdrasil
  beze změny (další na řadě). Islandské uvozovky „…“ (dřív zavírací ").
- **Ověřeno (bez API, owner 2026-12-05 „žádné API“):** zadání serverovou cestou EN + IS: nový závěr 1×, starý 0×, Podkova svůj 1× / nový 0×;
  golden jen 4 vzorky Kříže, jen řádek závěru; registr pravidel 402 OK. IS: Greynir bez nálezu kromě šumu „Endaðu“ (W001) a uvozovek
  (opraveno); „þrýsta á“ 9888×, „allar fjórar“ 640×, „dómur um“ 1231×. Jak model závěr napíše, změřeno není (API ne) — ukáže čtení.
- **Nosič:** scripts/golden/golden_baseline.json (golden ⑥), scripts/verify_prompt_rules_registry.js
- Affected doc(s): žádný — znění bydlí v kódu; návrh vlastní lab CODE-read.

## 2026-12-05 (15) — Upozornění na runu dne i pro iPhone a iPad (appka z plochy)

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) *„6. ok. udělej. řeknu jí to.“* na nabídku CODE-tune zapnout upozornění pro iPhone (zkouší Sigrún).
- **Co:** `_rodPushUmi` (`v2/runar-runa-dne.js`) pouští Apple, když appka běží z plochy (standalone); v kartě Safari web push neexistuje
  (PushManager chybí) a přepínač se dál neukáže. Server Apple službu bere od 2026-11-18 (CHECK v `push_subscriptions`, `SLUZBY`), podpis
  VAPID nese `sub`, který Apple vyžaduje. Mění 2026-11-18 (1) „iPhone později“.
- **Ověřeno:** `verify_web_push.js` OK (podpis, brána služeb = SQL, výběr adresátů). Doručení na iPhonu neověřeno — zkouší Sigrún
  (iOS 16.4+, appka přidaná na plochu, v menu NOTIFICATIONS zapnout). Push bez obsahu u Applu odsud ověřit nejde.
- **Nosič:** scripts/verify_web_push.js
- Affected doc(s): RUNAR_BACKLOG.md (5b0c7375 — iPhone) — v témže commitu.

## 2026-12-06 (1) — Pre-push nesmí viset: strop smoke 20 min, hlášení „nevisí“, úklid osiřelého smoke, útoky se ukládají průběžně

- **Rozhodl:** owner 2026-12-05 (pokyn) *„jak to, že se to stalo! už nechci, aby se to opakovalo! vyřeš to“* — po pushi, na který
  session čekaly přes 30 min.
- **Proč (doloženo výpisem procesů 2026-12-05 23:43):** smoke 362176 a jeho `protipriklady.py` běžely dál, ač jejich pre-push 355408 byl
  mrtvý. Protipříklady po změně v2 souborů pouštěly znovu ~15 útoků na ㊔ telefon (každý ~1 min). Smoke drží jejich výstup
  v capture_output, takže 15+ min nepřišel ani řádek a push vypadal zaseknutý. Zabitý hook nezabije své děti: osiřelý smoke dál
  vytěžoval procesor. Test proti staré verzi hooku: smoke, který visí, držel push 303 s (bez stropu). Smoke, který skončil, ale rouru
  držel jeho vnuk, držel push 304 s. Osiřelý smoke přežil.
- **Co:** `hooks/pre-push.py`:
  1. strop smoke `RUNAR_PREPUSH_LIMIT_S` (1200 s), potom taskkill celého stromu, puštění zámku a hlášení proč;
  2. bez výstupu 60 s hook vypíše „smoke běží N min — nevisí“;
  3. zámek nese pid smoke a kdo ho přebírá po mrtvém hooku, zabije osiřelý smoke (jen proces se `smoke.py` v `runar-prepush-*`);
  4. výstup se čte, dokud smoke běží, ne dokud se zavře roura;
  5. kontroly nad sdíleným stromem mají limit 3 min.

  Zámek se přebírá po stropu + 5 min (dřív 30 min — mění to 2026-11-14 (3), zbytek zámku platí). `scripts/protipriklady.py` ukládá cache po každém úspěšném útoku (dřív jen na
  konci), takže přerušený běh nepřijde o hotovou práci.
- **Nosič:** `scripts/utils/test_prepush.py` — 10/10, z toho 3 nové případy (strop, roura, sirotek) a jeden obranný (cizí proces se
  zrecyklovaným pid se nezabije). Proti staré verzi hooku spadnou všechny 3 nové případy (7/10).
- Affected doc(s): žádný — popis a důvod bydlí v hlavičce `hooks/pre-push.py` (vlastník chování), test v `scripts/utils/test_prepush.py`.

## 2026-12-06 (2) — Yggdrasil má vlastní závěr: co ukáže jen celek (v5.42)

- **Rozhodl:** owner 2026-12-05 (rozhodnutí) *„1. ano, napřed kříž“* (23:32) k tabulce závěrů Kříže, Podkovy a Yggdrasilu a (pokyn)
  *„vyřeš to, pak yggdrasil“* (23:41), obojí v session CODE-read (ověřeno `najdi_v_konverzacich.js`). Znění
  `docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md` oddíl 5. Navazuje na 2026-12-05 (14) (Kříž).
- **Co:** `landing` Yggdrasilu (`v2/runar-character.js`, EN i IS) místo sdíleného „what has become visible … Set the changed image down
  beside what the seeker asked about“: *„End on the one thing that only the whole picture shows: something none of the nine runes showed
  on its own …“* / *„Endaðu á því eina sem kemur í ljós þegar myndin sést í heild. Engin rúnanna níu sýndi það ein og sér …“* — záměr
  Yggdrasilu revelation (RUNAR_SPREADY). Podkova zatím beze změny.
- **Ověřeno (bez API, owner „žádné API“):** zadání serverovou cestou EN + IS: nový závěr 1×, starý 0×, Kříž a Podkova svůj 1×; golden jen
  4 vzorky Yggdrasilu; registr pravidel 402 OK. IS: Greynir bez nálezu kromě šumu „Endaðu“ (W001); „kemur í ljós“ 39759×, „ein og sér“
  9938×, „sést í heild“ 6×; „engin rúnanna“ 0× jen pro vzácné slovo (týž tvar „engin þeirra“ 2314×). Jak model závěr napíše, neměřeno.
- **Nosič:** scripts/golden/golden_baseline.json (golden ⑥), scripts/verify_prompt_rules_registry.js
- Affected doc(s): žádný — znění bydlí v kódu; návrh vlastní lab CODE-read.

## 2026-12-06 (3) — Podkova má vlastní závěr: kam se celý oblouk naklání (v5.43)

- **Rozhodl:** owner 2026-12-06 10:52 (rozhodnutí) *„1. ano“* na otázku CODE-read, zda se pustit do závěru Podkovy (ověřeno
  `najdi_v_konverzacich.js`); znění ze schválené tabulky, `docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md` oddíl 6. Navazuje na
  2026-12-05 (14) (Kříž) a 2026-12-06 (2) (Yggdrasil) — všechny čtyři výklady teď mají svůj závěr.
- **Co:** `landing` Podkovy (`v2/runar-character.js`, EN i IS) místo „what has become visible about where the whole movement is tending“:
  *„End on the way the whole arc leans, not the last rune alone: a movement still under way in the image, not a place it must arrive …“* /
  *„Endaðu á því hvert þetta stefnir, öll leiðin en ekki aðeins síðasta rúnin. Það er hreyfing sem er enn í gangi í myndinni, ekki áfangastaður …“*
  — záměr Podkovy direction (RUNAR_SPREADY).
- **Ověřeno (bez API):** zadání serverovou cestou EN + IS: nový závěr 1×, starý 0×, Kříž a Yggdrasil svůj; golden jen 4 vzorky Podkovy;
  registr pravidel 402 OK. IS: Greynir bez nálezu kromě šumu „Endaðu“ (W001); „hvert þetta stefnir“ 108×, „enn í gangi“ 4119×,
  „ekki áfangastaður“ 83×, „öll leiðin“ 66×. Jak model závěr napíše, neměřeno.
- **Nosič:** scripts/golden/golden_baseline.json (golden ⑥), scripts/verify_prompt_rules_registry.js
- Affected doc(s): žádný — znění bydlí v kódu; návrh vlastní lab CODE-read.

## 2026-12-06 (4) — Práce podle témat: jedna session = jedno téma od návrhu po nasazení; ownerovi jen vlastní výsledek

- **Rozhodl:** owner 2026-12-06 (rozhodnutí) *„1. může být“* na návrh CODE-tune k jeho stížnosti *„práce má být jasně rozdělená … jedna session
  pracuje na jedné věci, tu dodělá a druhá to nemá komentovat … jedna dělá spready, jedna dělá obrazy. kontrolu EN může udělat každá session.
  vy si tady přehazujete něco, co může ta session udělat sama … tohle se musí okamžitě změnit“* (kniha selhání 2026-12-06-110630).
- **Co:** lanes v CLAUDE.md podle témat místo „read měří, tune převádí do kódu“: CODE-tune = appka a provoz (+ single v2 do V4); Runar-read
  = výklady včetně kódu a nasazení; Rúnar V4 = obrazy a V4 včetně převodu do produkce. Každá si sama ověří IS i EN a nasadí. Ownerovi jen
  vlastní výsledek — Stop-hook CIZÍ PRÁCE (`hooks/claude/runar-zprava-check.py`, pravidlo 10). Při vadě zprávy hook chce jen doplněk, ne
  celou zprávu znovu (owner 11:11 *„proč mi pořád píšeš jednu zprávu dvakrát??? … napíšeš ji jednou a je to!“*). `runar-character.js`
  do `_SDILENE` nejde: hook pravidel při dotyku by u něj zastavil zápis dřív, než ukáže pravidla zadání (samotest 9–11, 50).
- **Nosič:** hooks/claude/runar-zprava-check.py (pravidla 10 a DOPLNĚK), scripts/verify_hooky_claude.py
- Affected doc(s): CLAUDE.md (lanes) — v témže commitu.

## 2026-12-06 (5) — Kód karty z menu do nabídky pod jménem: pod jménem osobní věci, v menu obecné

- **Rozhodl:** CODE-tune na ownerovu otázku 2026-12-06 *„můžeme přesunout kód karty pod jméno uživatele, kde jsou spíš jeho personální věci, a menu držet
  to, co je spíš obecné?“* (směr: osobní pod jménem, obecné v menu) — po opravě prázdného pruhu pod MENU (060af42, b102b07). Mění 2026-10-27 (5), kde kód karty zůstal v menu.
- **Co:** položka „ENTER … CODE“ / „SLÁÐU INN KÓÐANN Á …“ (`redeem_card_code`) je v nabídce pod jménem mezi zůstatkem a UPGRADE YOUR
  JOURNEY, vzhled jako SIGN OUT (bez ikony — nabídka pod jménem ikony nemá); vidí ji jako dřív jen ten, kdo kartu může uplatnit (ne
  standard a premium). V menu sekce s kódem karty není. Nápověda (EN i IS) vede „ťukni na své jméno nahoře“ místo „otevři menu → + karta“
  (položku „+ {card}“ appka neukazuje od 2026-10-28).
- **Ověřeno (náhled 412 px):** Rune Seeker vidí položku pod jménem (EN i IS), premium ne; klepnutí zavře nabídku a otevře pole pro kód;
  v menu položka ani prázdná sekce není. IS nápovědy: Greynir bez nálezu, „ýtt á nafnið“ 12×, „nafnið þitt efst“ 11×; statické HTML
  a slovník nápovědy shodné (verify_page_copies).
- **Nosič:** žádný — umístění položky drží markup `v2/runar-reader.html` a `updateDropdown` v `v2/runar-app.js`, nic se neopakuje.
- Affected doc(s): žádný (menu a nabídku vlastní kód; nápověda `v2/runar-help.html` v témže commitu).

## 2026-12-06 (6) — Výklady: myšlenka ✦ zpět jako pointa celého čtení bez obrazu; závěr Yggdrasilu ustoupí od deváté runy (v5.44)

- **Rozhodl:** owner 2026-12-06 nad prvními čteními s novými závěry (hlášení 6e86f8a6, 9761c318, b3611915) a na otázky CODE-read:
  (rozhodnutí) *„cítím, že to tam patří … myšlenka jako nosič toho, co si má seeker odnést, speciálně z dlouhého příběhu, mi přijde ještě
  víc důležitá“* · (pokyn) *„myšlenka musí mít například význam té runy čtený z obrazu … měla by říct, co si má uživatel odnést z toho
  čtení … musí to hodně vystupovat a zapůsobit na seekera“* · (pokyn) *„v myšlence nemá být obraz vůbec přítomný, má to být význam toho
  sdělení“* · (rozhodnutí) *„nechal bych konec, jak je, zatím kromě Yggdrasilu“*. Mění 2026-12-03 (2): ✦ už ne jen u single.
- **Co:** `_THOUGHT_SOURCE` zase s výklady (Kříž střed, Norny Skuld, Podkova runa 7, Yggdrasil runa 4 — volba z 2026-09-30 (12) a 2026-10-03 (7)) a vlastní znění
  `THOUGHT_LINE_VYKLAD`: jedna věta, nejvýš `THOUGHT_MAX_SLOV` slov, pointa celého čtení, která nese klíčovou runu; bez obrazu, scény
  a věcí z čtení, bez jména runy, ne otázka, bez rady, tvrzení o člověku a útěchy. Bez odstavce z Kolekce (single ho dál má). Tarif
  jako u single (`reading_thought`). Závěr Yggdrasilu: poslední věta leží podle formátu JSON v textu deváté runy a čtení f805890a
  skončilo jejím obrazem → doplněno, že věta přijde za částí deváté runy a ustoupí k celku (EN + IS). Podkova beze změny.
- **Ověřeno (bez API, owner 2026-12-05 „žádné API“):** IS Greynir 0 nálezů, korpus u kódu; ㉱ `verify_thought.js` hlídá ✦ výkladů
  (zdrojová pozice, věta bez obrazu, žádný odstavec Kolekce) — obrácená páka ve 2 útocích chycena (`protipriklady.py`). Golden: jen
  4 vzorky Yggdrasilu. Jak ✦ zní, ukážou až čtení v appce.
- **Nosič:** `scripts/verify_thought.js` (㉱) + útoky v `scripts/protipriklady.py`; ㉶ `verify_image_pin.js` hlídá dál, že sféra výklad neřídí (119152a).
- **Nasazeno 2026-12-06** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v132 = v5.44, SW v945; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): `docs/eval/2026-12-06-vyklady-myslenka/README.md` (lab výkladů, oddíl 4) — commit 380079c.

## 2026-12-06 (7) — DELETE ACCOUNT v patě menu červeně a dál od PRIVACY POLICY

- **Rozhodl:** owner 2026-12-06 (rozhodnutí) *„1. ano“* na návrh CODE-tune k jeho úvaze *„přemýšlím, jestli by delete the account nemělo být jiné
  barvy, třeba červená … je kousek od privacy policy, tak aby to náhodou člověk nezmáčkl“*.
- **Co:** barva `--danger` (jako potvrzení v okně smazání), mezi položkami paty větší mezera; velikost a místo dole v menu beze změny
  (pod jménem by stálo hned u SIGN OUT). Potvrzovací okno a třicetidenní lhůta: 2026-11-23 (6).
  Nález při ověření: menu vyšší než obrazovka se neposouvalo a pata zůstala pod okrajem → menu se posouvá.
- **Nosič:** žádný — vzhled jedné položky drží `v2/runar-reader.css` (`#sp-pata`).
- Affected doc(s): žádný (vzhled vlastní CSS).

## 2026-12-06 (8) — V4: runa dne není obraz, ale věta jako myšlenka ✦ z napětí sféry; zkouší se na Kenazu

- **Rozhodl:** owner 2026-12-06 (rozhodnutí) *„denní runa by neměla být obraz. je to podobné jako myšlenka, ale navázané na sféry, třeba jejich napětí …
  je to kruh, který je potřeba držet“* · (směr) *„myšlenka nemá být převyprávění obrazu, ale jeho hlubší verze“* · (směr) *„máme Kenaz, na
  kterém všechno teď zkoušíme“*.
- **Co:** mění 2026-11-26 (7) („obraz i význam v jedné větě“) — neplatí; délka 10–16 slov, třetí osoba, knihovna bez modelu a vazba na sféru
  (2026-12-05 (4)) platí dál. Lidská situace (jak lidé reagují) není obraz a větu 1 nenahradí. Návrh 25 vět z 2026-12-05 je psaný podle
  starého pravidla, zůstává jen jako podklad. Pole „tichý předpoklad“ se nezavádí: jeho práci dělá napětí sféry.
- **Nosič:** kostra V4 oddíly 1, 2, 4 a 5 (H77–H80); k ownerově zprávě o runě dne, ✦, sféře nebo obrazu vypíše `hooks/claude/runar-oznameni.py`
  živé řádky kostry (testy `scripts/verify_hooky_claude.py`).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md` oddíl 11 — týž den.

## 2026-12-06 (9) — Kenaz B a G: obraz s otevřeným začátkem, pokračování ve větě 3, ✦ ze sféry — jen angličtina, test v produkci (v5.45)

- **Rozhodl:** owner 2026-12-06 (rozhodnutí) *„ok. zkusíme v appce.“* na otázku, zda nasadit zrnko a oheň v nové podobě; k ukázkám *„mnohem lepší. všechno.“*
- **Proč:** dosavadní obrazy B a G střet zavřely v 1. větě a u G si zdroje vět 2 a 3 odporovaly (hlášení 9a4cdde0 *„to nedává smysl“*). Slova ohně ve všech zdrojích
  držela čtení v jednom slovníku (owner *„klec, která nás drží“*).
- **Co:** mění 2026-12-04 (3) pro sféry B a G. Nový obraz končí nerozhodnutý; `SFERY_VETY.pokr` = dvě pokračování, každé se svým napětím, střídají se ze sáčku; pokračování jde
  jen do věty 3. Zdroj věty 2, napětí a ✦ (`mysl`, místo Kolekce) mluví o člověku bez věcí z obrazu. Dva staré obrazy v `IMG_VYPNUTE`. `prompt_draws` nese `vety_pokr`
  a `vety_mysl`, READING COMPOSITION je ukáže. Islandsky jen nový obraz s běžným čtením; plán vět dál jen EN. Sféry A, D, E, H beze změny.
- **Ověřeno (bez API):** server skládá totéž co appka (40/40 golden beze změny) · 12 zadání: vždy jedno pokračování, střídá se, ✦ ze sféry · IS Greynir bez nálezu. Co s tím
  udělá sol, ukážou až čtení v appce.
- **Nosič:** scripts/verify_image_pin.js (oddíl 7) + tři útoky v scripts/protipriklady.py
- **Nasazeno 2026-12-06** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v133 = v5.45, SW v948; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 7, kostra V4 (H89, H90) — týž den.

## 2026-12-07 (1) — Kenaz A–H: myšlenka ✦ ze sféry u všech a bez obracení na čtenáře; pokyn věty 2 bez slov, která model opisoval (v5.46)

- **Rozhodl:** owner 2026-12-07 (pokyn) hlášeními z appky: fa8567cd *„nevím, jestli je správně takhle na závěr věty říct including you. to je celkem rozkaz“*, 6fdc986d *„koukám, že
  myšlenka je pořád nějak zaseklá“*. Provedl lab V4 v mezích testu 2026-12-06 (9).
- **Proč:** všechny tři vady dělalo naše zadání. ✦ u A, D, E, H brala zdroj z Kolekce a pokaždé mluvila o světle a kroku před sebou; *„turn it toward the seeker“* přilepilo k postřehu
  *„including you“*; *„say in plain words what the picture holds“* dalo ve čtyřech ze šesti čtení *„Kenaz holds this (plain fact)“*.
- **Co:** `SFERY_VETY.mysl` u všech šesti sfér; ✦ plánu vět má vlastní znění `THOUGHT_LINE_PLAN` (otázka nebo postřeh, a tím končí); nový pokyn věty 2. Jen EN a jen plán vět Kenazu — ostatní
  runy, výklady a islandština beze změny.
- **Ověřeno (bez API):** každé zadání plánu má zdroj ✦ sféry a nové znění, staré slovní obraty v něm nejsou; dvě ukázky s konečným zněním bez obracení na čtenáře. Sol ukážou čtení v appce.
- **Nosič:** scripts/verify_image_pin.js (oddíl 7)
- **Nasazeno 2026-12-07** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v134 = v5.46, SW v950; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 8, kostra V4 (H91–H94) — týž den.

## 2026-12-07 (2) — Kenaz: konvice, tužka a druhá svíčka vedle starších obrazů, sféry v jedné řadě S1–S8, sváteční obrazy jen kolem svátku (v5.47)

- **Rozhodl:** owner 2026-12-07 (pokyn): *„žádný místo. písek v botě chci. prostě ho přidej“*, *„není důvod odstraňovat lžíci. prostě přidej tužku“*, *„máš S1, 2, 3 a pak A–F … to je asi nějaká chyba“*; ke svátkům
  (týden před a po, každému nejvýš jednou za rok, začít Vánocemi a slunovratem) *„15. ok.“* Druhou svíčku a třetí konec ohně přidal lab v mezích testu 2026-12-06 (9).
- **Proč:** nový obraz starý nevytlačuje, sada se rozšiřuje. Písmena byla pracovní a tři z nich opakovala S1–S3. Štědrý den směl padnout od října do února.
- **Co:** štítek sféry je jen S1–S9; plán vět se drží obrazu (13. sloupec `RUNE_IMAGES`), protože sféra má víc obrazů. `IMG_SVATKY`: slunovrat 14.–28. 12., Vánoce 17.–31. 12.; v okně má sváteční obraz u své runy přednost,
  rok se pamatuje na serveru. Plán vět dál jen EN; islandsky nově řídí sféra S1 a S2 i vrchol, lžíci a tužku.
- **Ověřeno (bez API):** `verify_image_pin.js` včetně podstrčených dat a útoků; 400 zadání Kenazu přes serverový balík: nové obrazy padají stejně často jako ostatní, svíčky 7. 12. ani jednou. Islandské věty prošly Greynirem.
  Texty od solu ukážou čtení v appce.
- **Nosič:** scripts/verify_image_pin.js (oddíly 6–8), scripts/verify_image_motifs.js (štítek)
- **Nasazeno 2026-12-07** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v135 = v5.47, SW v952; z čisté kopie odeslaného commitu 9745d65, stažený kód = ten commit.
- Affected doc(s): `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 9, `kenaz-skladacka.md` oddíl 3, kostra V4 (H95–H98), `system-obrazu.md` oddíly 9 a 10, `kruh-rozbor.md` oddíl 17 — týž den.

## 2026-12-07 (3) — Kompas podle významu: co runy na svých místech říkají a jedno sdělení celku, ne příběh v obraze; nad = opora, pod = překážka (v5.48)

- **Rozhodl:** owner 2026-12-07 k Kompasu s dějem v obraze: (pokyn) *„je to to stejné v bledě modrém. čtu nějaký příběh, ale jsou to jeden obraz za druhým. jen obrazy … zjisti mi, jak má
  cross výklad run vypadat. jak se má dělat. co má říct!“* · k ukázce podle rešerše (směr) *„je to lepší než náš příběh, který je dlouhý a nic neřekne“* · ke změně míst nad a pod na to,
  co pomáhá a co stojí v cestě (rozhodnutí) *„ano“*.
- **Proč:** zadání Kříže zakazovalo to, čím kříž je — jmenovat runy a místa, říct, co znamenají, porovnat osy a uzavřít sdělením. Rešerše osmi popisů a dvou celých ukázek:
  `docs/eval/2026-12-06-vyklady-myslenka/README.md` oddíl 7; zkouška oddíl 8.
- **Co:** EN Kompas bez obrazu, klíčových slov a „one continuous weave“; za runu jde zdroj významu pro její místo (`KRIZ_VYZNAM`, 25 run: co přináší · jak umí stát v cestě), runy se
  jmenují, konec = jedna věta, kterou žádná runa sama neříká, ✦ = otevřená otázka. Místa nad a pod v EN i IS (zadání, appka, Ask). Islandský styl se nemění, dokud owner EN neschválí.
  Pro Kříž EN mění 2026-08-23 („zatím nejmenuj“, v4.9), 2026-12-05 (14) (závěr slovy obrazu) a 2026-12-06 (6) (✦ jako pointa). Norny, Podkova a Yggdrasil beze změny.
- **Ověřeno (bez API):** 5 zkušebních textů od podagentů, ne od produkčního modelu; golden jen 4 vzorky Kříže; IS Greynir 0 nálezů, „stendur í vegi“ 1368× v korpusu.
- **Nosič:** `scripts/verify_contract_wiring.js`, `scripts/verify_prompt_levers.js`, `scripts/verify_thought.js` + útoky v `scripts/protipriklady.py`.
- **Nasazeno 2026-12-07** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v136 = v5.48, SW v953; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): `RUNAR_SPREADY.md` (Kříž: místa a jak se čte) — v témže commitu; lab oddíl 8 — commit bf24127.

## 2026-12-08 (1) — Sváteční obrazy pro Jeru, Gebo a Othilu; výběr obrazu ukazuje sféry jménem a počtem; ownerova otázka není pravidlo (v5.49)

- **Rozhodl:** owner 2026-12-08 (pokyn): k návrhům obrazů *„zkus to“*; ke značení *„S1 mělo třeba 2 obrazy pro jednu sféru, tím jsme snad věděli, kolik máme sfér“*; k „no a co?“ *„byla to prostě moje otázka“*; k paměti na
  sdělení *„zapiš, že se to musí dodělat, než to půjde ven“*.
- **Proč:** v seznamu se S1 opakovalo u několika obrazů beze jména, takže z něj nešlo poznat, kolik je sfér. Otázku k jedné větě lab zapsal jako zkoušku všech obrazů.
- **Co:** tři sváteční obrazy (Jera jen po slunovratu, protože říká, že nejdelší noc je pryč). Výběr obrazu a složení čtení: sféra se jménem a počtem, obrazy S4.1, S4.2. Zkouška „no a co?“ zrušená, Ask beze změny.
- **Ověřeno (bez API):** kontroly s podstrčeným datem 18. a 24. 12.; dvě z nich by v těch dnech zastavily push všem, opraveno. Islandské věty Greynir a korpus. Čtení od modelu zatím žádné.
- **Nosič:** scripts/verify_image_pin.js (oddíl 8), scripts/verify_kostra_v4.js (otázka jako pravidlo)
- **Nasazeno 2026-12-08** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v137 = v5.49, SW v955; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): kostra V4 (H92, H99), `system-obrazu.md` oddíly 9 a 10, `kruh-rozbor.md` oddíl 17, `kenaz-vety-navrh.md` oddíl 10, RUNAR_BACKLOG.md — týž den.

## 2026-12-08 (2) — Kostra V4 zkontrolovaná proti původním zprávám; do kruhu přibyly Zrcadlo, Lucerna a návrat; zápis bez dohledaného originálu neprojde

- **Rozhodl:** owner 2026-12-08 (pokyn): *„máš projet celou kostru a udělat kompletní prověření, že na sebe všechno navazuje a kruh se uzavírá“*, *„máš si v tom udělat takový systém, že se to dít nebude“*; (směr) *„Lucerna zatím
  zůstane ASK v novém kabátu, jen bude mít novou nápovědu otázek“*.
- **Proč:** lab podruhé za týden zapsal ownerovu otázku jako pravidlo. Rejstřík přitom u bodů ověřoval jen, že neodporují jádru, nikdy proti tomu, co owner opravdu napsal.
- **Co:** 99 bodů proti originálům: žádný není celý vymyšlený, asi dvacet řádků kostry říkalo víc, něco jiného nebo starší verzi a je opravených. Nové body H100–H114. Zrcadlo = lidská situace sféry v jedné části života, bez obrazu;
  Lucerna = Ask. Z návrhů Gemini nepřevzata dvoukroková Lucerna, jména emocí ani seznam částí života.
- **Ověřeno:** čtyři nezávislé posudky bez API, 28 jejich citací znovu dohledaných strojem. V appce se nic nezměnilo.
- **Nosič:** scripts/utils/citace_ownera.py, scripts/verify_kostra_v4.js
- Affected doc(s): kostra V4, `kruh-rozbor.md` oddíl 18, `zrcadlo-lucerna.md`, `knihovna/lidske-situace.md`, `system-obrazu.md`, RUNAR_BACKLOG.md — týž den.

## 2026-12-08 (3) — Obraz V4 do appky jen přes návod; konvice, tužka a druhá svíčka přepracované (v5.50); Rúnar si pamatuje, co řekl

- **Rozhodl:** owner 2026-12-08 (pokyn) otázkami, na které lab neměl dobrou odpověď: *„děláš návrhy těch obrazů podle našeho návodu?“*, *„to, že se voda vypaří … dává to něco navíc tomu čtení?“*, *„od kdy má být denní runa dělaná na
  obraze?“*; a opravou *„Rúnar si pamatuje, co člověku řekl … zjisti si to“*.
- **Proč:** osm obrazů šlo od 2026-12-06 rovnou do kódu. Kontrola návodu viděla jen knihovnu, ne appku. Tvrzení „Rúnar si nepamatuje“ lab nikdy neověřil; text i původ každého čtení je v deníku a server podle něj střídá obrazy a pokračování.
- **Co:** síly a sféry Kenazu podle ownerova popisu v knihovně, všech osm obrazů s významem slov a posudkem. Konvice: práce, která nepustí (smysl, který owner pochválil u Gemini); vyvařená voda pryč. Tužka: tenký papír, obě cesty něco
  stojí. Svíčka: druhá cesta už neobviňuje. Runa dne S4 ze sféry, ne z pískání. Položka „PŘED SPUŠTĚNÍM: Rúnar si nepamatuje“ zrušená.
- **Ověřeno (bez API):** posudek jednoho podagenta, kontroly zadání, Greynir a korpus. Přepsaná tužka a pokračování znovu posouzené nejsou; čtení od modelu zatím žádné.
- **Nosič:** scripts/verify_obrazy_navrh.js (obraz v appce = obraz v knihovně)
- **Nasazeno 2026-12-08** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v138 = v5.50, SW v956; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): kostra V4 (H115, H116), `kruh-rozbor.md` oddíly 17 a 18, `kenaz-vety-navrh.md` oddíl 10, `zrcadlo-lucerna.md`, knihovna, RUNAR_BACKLOG.md — týž den.

## 2026-12-08 (4) — Zrcadlo má pět jevišť, před čtením pět nálad; Lucerna zatím stejná jako Ask a přístupná i ze Zrcadla

- **Rozhodl:** owner 2026-12-08 (rozhodnutí): *„pět částí života v Zrcadle ok. pět nálad ok. Lucerna bude teda, jak jsem říkal, zatím to stejné jako ASK. bude přístupné i pro Zrcadlo a dál to budeme řešit, až bude vyřešeno to předtím“*.
- **Co:** jeviště: vztahy · práce a tvoření · směr a rozhodnutí · já a moje návyky · tělo a energie. Nálady: nadšení · klid · napětí · nejistota · únava. V appce zatím nic. Runu dne řeší owner napřed s CODE-tune.
- **Proč i kontrola:** z rozhovoru s Gemini lab ohlásil jen tři návrhy z 28 výměn. Nově má každá výměna řádek, co s ní a proč.
- **Nosič:** scripts/verify_kostra_v4.js (rozhovor bez názoru ke každé výměně neprojde)
- Affected doc(s): kostra V4 (H117, H118), `zrcadlo-lucerna.md` oddíl 3, RUNAR_BACKLOG.md — týž den.

## 2026-12-08 (5) — Ask se přejmenuje na Lucernu; pod Zrcadlem odpovídá bez obrazu a otázky nabízíme my; myšlenka se podle nálady nemění

- **Rozhodl:** owner 2026-12-08 (rozhodnutí): *„ASK se bude jmenovat Lucerna“*, *„v lucerně pod zrcadlem žádný obraz používat nebude! to, na co se může uživatel zeptat, je to, co mu máme my nabídnout“*, *„myšlenka bez nálady“*.
- **Co:** ukázka labu pro Kenaz Tvoření: pět Zrcadel a ke každému tři otázky. Dnešní Ask posílá modelu text čtení i s obrazem; pod Zrcadlem ho nedostane. Souhrn týdne je v BACKLOGu. V appce se nic nezměnilo.
- **Staženo:** návrh labu nechat větu 4 u obrazu — vycházel z vět Gemini, které byly samy chybné.
- **Nosič:** žádný — Zrcadlo ani Lucerna v kódu nejsou; až se budou stavět, kontrola zadání ověří, že pod Zrcadlem model nedostane text čtení ani obraz
- Affected doc(s): kostra V4 (H119), `zrcadlo-lucerna.md`, `kruh-rozbor.md` oddíl 18, RUNAR_BACKLOG.md — týž den.

## 2026-12-08 (6) — Kenaz má tři sféry se srozumitelnými jmény; další se přidávají postupně

- **Rozhodl:** owner 2026-12-08 (rozhodnutí): *„8? to je trochu hodně. jak to má pak uživatel poznat, na co kliknout“*, *„teď je méně více. pak můžeme postupně přidávat nebo obměňovat“*, ke třem sférám *„1. souhlas“*, ke jménům
  *„srozumitelná. pořád se to testuje“*.
- **Proč:** osm vzniklo sečtením dvou sad (1. a 4. 12.) bez výběru; původní návrh s Gemini měl tři. Rozbor: `docs/eval/2026-12-08-sfery-kontrola/README.md`.
- **Co:** What the Light Shows · Taking Shape · Keeping the Flame. Ostatní dosavadní sféry jsou napětí a obrazy pod nimi, žádný pochválený obraz se neruší. Mění 2026-12-07 (2) v počtu sfér. V appce zatím štítky S1–S7.
- **Nosič:** scripts/verify_kostra_v4.js (H120 zapracovaný v kostře)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md` — v témže commitu.

## 2026-12-09 (1) — Runa dne: bez obrazu, téma sféry jako nadpis kapitoly, styl neosobního aforismu; pravidla Gemini a GPT zapsaná k výběru

- **Rozhodl:** owner 2026-12-09 (rozhodnutí) k přehledu, jak se runa dne vyvíjela: *„denní runa by neměla mít žádný obraz, ale popisovat to, co runa nebo pak sféra vyjadřují … ne obrazu ve sféře“*, *„nadpis spot on přesně na téma,
  nad kterým jsem přemýšlel“*, *„denní runa má zaujmout a nepustit … myšlenka je … výtažek“*; (pokyn) k pravidlům Gemini *„přidat. já z toho budu vyzobávat … je potřeba, aby bylo zaznamenáno, co děláme, proč a odkud to bereme“*.
- **Co:** kostra H121 a řádek runy dne; `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md` oddíl 0 = definice a tabulka pravidel Gemini a GPT se zdrojem a stavem. Rozhovor s GPT z 2026-11-25, který v repu chyběl, uložen jako výtah s citacemi.
  Otevřené: jedna nebo dvě věty (runa + sféra), znak runy (pochodeň) ve větě, délka (vzor 19 slov, kostra 10–16), počet vět na sféru.
- **Nosič:** scripts/verify_kostra_v4.js (H121 v kostře, rozhovor s řádkem v rejstříku)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md`, `runa-dne.md` — v témže commitu.

## 2026-12-10 (1) — Řetěz V4 od runy dne po Lucernu 2: Zrcadlo je jedno a obecné, jeviště až v Lucerně 1, Lucerna 2 je mindfulness

- **Rozhodl:** owner 2026-12-10 (rozhodnutí): *„dám ti teď verzi od Gemini, co bude ta správná … to, co je jako poslední, je většinou to, co vyšlo nejlépe“*; (pokyn) *„budou tam asi i chyby, tak pokud je najdeš, navrhni řešení“*.
  K částem v rozhovorech s Gemini: *„Zrcadlo jako univerzální průsečík je myslím přesně to, co potřebujeme“*, *„v denní runě se člověk musí poznat“*, k mapě sfér (směr) *„dobrý základ pro další práci“*.
- **Co:** kostra H122–H125. Zrcadlo jedno na sféru bez oblasti života (mění 2026-12-08 (4) v tom, kde se jeviště vybírá); Lucerna má dva kroky, první s připravenými volbami a s celým obrazem bez oblasti, druhý mindfulness skrytě ve větě.
  Jména sfér 2–4 slova a pod nimi věta, která ukáže obě strany. Rozbor, chyby, opravy a ukázka Gebo: `docs/eval/2026-11-26-v4-sfery/podklady/retezec-gemini.md`. Oba rozhovory uložené doslova.
- **Otevřené:** tarify vrstev (owner: rychlý náčrt); zůstane-li čtení celé v obraze a kdo ho píše; opravy labu k textům Gemini. V appce se nic nezměnilo.
- **Nosič:** scripts/verify_kostra_v4.js (H122–H125 v kostře, každá výměna rozhovoru s řádkem, co s ní)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md`, `retezec-gemini.md`, `zrcadlo-lucerna.md`, `zrcadleni-psychologie.md` — týž den.

## 2026-12-11 (1) — V4: kdo kterou vrstvu dostane; čtení celé v obraze s runou uvnitř děje a otázkou na konci; opěrný bod; vzorce jen pro nás

- **Rozhodl:** owner 2026-12-11 (rozhodnutí) k otázkám labu *„1. ano 2. ano 3. ano“*; k Lucerně 1 (pokyn) *„budeme porovnávat jeho variantu a tvoji novou, než to rozhřešíme“*. V rozhovoru s Gemini (rozhodnutí): otázka *„musí být vždy přítomna ve čtení,
  jelikož je to základ pro všechny“*; termoska, spacák, teplá bunda *„jsou v pořádku“*; ke vzorcům v pozadí *„souhlasím, použijeme“*. (Směr) opěrný bod *„mi přijde důležité“*; břemeno si *„identifikovat musí on sám a sundat ho musí taky on sám“*.
- **Co:** kostra H126–H131. Rune Seeker čtení a ✦, Standard čtení, Zrcadlo a Lucerna 1, Premium navíc Lucerna 2 (od Standardu Zrcadlo ✦ nahrazuje). Věta 2 pojmenuje runu uvnitř děje, na lidi ji překládá až Zrcadlo (mění H57). Věty 2–4 píše model.
  Rozbor, chyby, opravy a celý řetěz na Kenazu: `docs/eval/2026-11-26-v4-sfery/podklady/retezec-gemini.md` oddíly 8–13.
- **Zjištěno:** větve, které Gemini navrhuje jako „posun“, jsou v kódu od 2026-12-06 (`SFERY_VETY.pokr`). Pokyn pro větu 2 v appce říká opak nového rozhodnutí. V appce se nic nezměnilo.
- **Nosič:** scripts/verify_kostra_v4.js (H126–H131 v kostře, výměny 25–31 s řádkem, co s nimi)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4-historie.md`, `retezec-gemini.md` — týž den.

## 2026-12-13 (1) — Jedna definice na pojem: „Jaké čtení Rúnar dělá“ na jednom místě a kontrola rozporů; neplatné oddíly labů se poznají

- **Rozhodl:** owner 2026-12-13 (rozhodnutí) *„už dávno neděláme to, co je tradice … doopravdu neděláme tradiční ani historické výklady. je potřeba tohle opravit … napsat to tak, aby tomu každý rozuměl“*; (pokyn) *„jelikož tohle sám dodržovat nebude, udělej na to kontrolu. to jak ji navrhneš, nechávám na tobě … platí to i pro ostatní konflikty“*.
- **Co:** definice bydlí v `RUNAR_DESIGN.md` „Jaké čtení Rúnar dělá“ (runy jako zdroj sil, od tarotu tvar, dnešní život, mindfulness; žádný tradiční ani historický výklad). Pojem s jedinou definicí se zapisuje do `scripts/utils/pojmy.json` → `definice` (vlastník, spoušť, věty, které ho definují jinak). `uz_vime.js` při shodě vytiskne platnou definici jako první a u oddílů labů se značkou ⛔ píše „⛔ NEPLATÍ“.
- **Zjištěno:** hledání v celém repu nenašlo kánon, který by tvrdil tradiční výklad; definice ale nestála nikde celá (paměť, kostra V4, DECISIONS, postup obrazu). Týž den Claude ownerovi poslal jako hotovou Lucernu 1 text z oddílu labu, který byl od 2026-12-11 vyřazený (⛔) — uz_vime to dřív neukazoval. Útok na novou kontrolu našel tiché zelené při prázdných datech; opraveno.
- **Hranice:** kontrola chytí jen známé věty (`nesmi`); jinými slovy napsaná jiná definice projde, proto spoušť v uz_vime. Laby, archiv a zdroje se nekontrolují.
- **Nosič:** scripts/verify_definice.js (smoke ㊞, útoky v scripts/protipriklady.py) · scripts/utils/uz_vime.js (platná definice, ⛔)
- Affected doc(s): `RUNAR_DESIGN.md` „Jaké čtení Rúnar dělá“, `memory/vyznamy-run-historie-jen-zdroj.md` — týž den.

## 2026-12-13 (2) — Agenti, kteří posuzují text: jeden postup, pevný pokyn se vzory od ownera, zkouška na vyvážené sadě; hook ho ukáže při spuštění

- **Rozhodl:** owner 2026-12-13 (rozhodnutí) *„bude potřeba vymyslet pravidla pro tvorbu podobných agentů tak, aby každá session šla a věděla, co má dělat, věděla, jaká pravidla jsou, a hledat zlepšení!“*; k návrhu labu po kontrole Gemini (výměny 40 a 41) *„ano, zapiš“*.
- **Co:** postup v `docs/postup-agenti.md`: agent měří proti platné definici (čtení V4 = kostra oddíl 5), vidí jen to, co uživatel, má jeden úkol; vzory jen ownerovy z téže verze a vrstvy, nejvýš pět v části; před použitím vyvážená zkušební sada (půl schválených, půl zamítnutých); pokyn se mění až při opakované chybě a mění se definice, ne přidaná otázka. Pokyn slepého čtenáře `docs/slepy-ctenar.md` (A čtení, B věty o lidech).
- **Zjištěno:** pokyn čtenáře se psal každé kolo znovu a otázky se k němu lepily; vzor dobré věty V4 byl kluk se sušenkou z V2 (vzor citu, kostra H59, H109) — owner: *„tohle je krok zpět“*. Pravidla pro soudce ležela v pěti pamětech.
- **Hranice:** zkouška části A neplatí (čeká na čtení V4 z appky s hlášením); v části B mají ownerův verdikt dvě věty ze čtyř. Hook pozná soudce jen podle slov v zadání (soudce, judge, blind reader, slepý čtenář).
- **Nosič:** scripts/utils/pravidla_pri_dotyku.py (oblast „soudci a slepí čtenáři“ při spuštění podagenta, samotest 76 a 77) · scripts/utils/pravidla_mapa.json · scripts/verify_obrazy_navrh.js (otisk pokynu u vět z appky od 2026-12-14)
- Affected doc(s): `docs/postup-agenti.md`, `docs/slepy-ctenar.md`, `docs/postup-obraz.md` oddíl 3 bod 8, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` oddíl 5 — týž den.

## 2026-12-13 (3) — Kostra V4 je rozcestník a karty pojmů se stavem; stroj hlídá stav, blok z kódu a ukáže, kde se pracuje

- **Rozhodl:** owner 2026-12-13 (pokyn) *„sesions ted na nicem nepracjuji. aktualizuj kostru.“* — nad shrnutím verze 3 návrhu, které vložil od Gemini (`docs/eval/2026-11-26-v4-sfery/podklady/kostra-stavba-navrh.md` oddíl 11); zadání téhož dne *„každá session bude vždy vědět, že pokud něco děláme k V4, tak to má být zapsané do kostry … code read teď vytvořil spready mimo kostru“*; (pokyn) *„pak jim řekni, co se udělalo, aby věděli, kde mají navázat, kam zapisovat“*.
- **Co:** `kostra-v4.md` je rozcestník (cíl a kruh, karty se stavem, jádro, Na stole, otevřené napříč, Mapa); deset karet v `kostra-v4/` (runa dne, single, ✦, Zrcadlo, Lucerna, návrat, výklady, síly sféry a obrazy, emoce, měření). Karta má stav STABILNÍ / V POHYBU → lab / ODLOŽENO, co to je, co je v appce dnes, co platí ve V4 a hluchá místa (otevřené otázky pod svými čísly z dřívějšího oddílu 8). Karta ✦ má blok z kódu (tarify, Asky, zdrojová runa výkladů), který kontrola porovnává s kódem.
- **Zjištěno:** výklady žily 11.–13. 12. jen v labu a kontrola byla zelená (hlídala jen řádek v mapě); kostra měla 37 tisíc znaků a řádky přes 1 300 znaků, strop v řádcích se tím obcházel. Přenos: všech 117 bodů H, které kostra citovala, je v rozcestníku nebo kartách; nic se nepřepisovalo věcně, dlouhé řádky se jen rozdělily. Inbox s úklidem „jednou za čas“ (návrh Gemini) se nezavádí: `docs/inbox/` čekal na úklid 2026-07-30 až 2026-11-28.
- **Hranice:** stroj nepozná, že je pravidlo v kartě zapsané špatně — jen že stojí na ownerově rozhodnutí; čidlo (lab se hýbe a není na kartě ani na stole) nepozná, kdy práce skončila, proto jen upozorní; H na konec řádku mají jen nově psané řádky, přenesené ne.
- **Nosič:** scripts/verify_kostra_v4.js (pre-commit; 45 útoků `--test`; `--kod` obnoví blok, `--cidlo` pro kartu session) · hooks/claude/runar-oznameni.py (k pojmu ve zprávě karta se stavem, nově i výklady) · hooks/claude/runar-context.py (karta session: karty V POHYBU, Na stole, POZOR) · scripts/verify_hooky_claude.py · scripts/utils/pravidla_mapa.json (dramaturgie vět = karta single)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` a `kostra-v4/`, `memory/v4-otevrene-otazky-8a.md`, `RUNAR_SPREADY.md` — týž den.

## 2026-12-13 (4) — Kompas EN: Ehwaz na místě překážky jen jeden význam, z ownerova popisu runy (v5.51)

- **Zjištěno:** zkouška 1 výkladů (lab výkladů oddíl 17, texty podagentů, jeden slepý čtenář): Ehwaz měl v `KRIZ_VYZNAM` dva významy spojené „or“
  (*„two pulling different ways, or a task handed over but never let go of“*); čtenář ho ve dvou textech nepochopil. Druhá polovina nestojí v ownerově
  popisu runy ani v lidských situacích — připsal ji CODE-read 2026-12-07, ačkoli komentář u dat tvrdí, že zdroj je ownerův popis.
- **Co:** Ehwaz na místě překážky = *„two pulling different ways, until the movement falls apart“* (popis Ehwaz A: *„Když jeden táhne jinam než druhý,
  pohyb se rozpadá.“*). Prompt `v5.51-ehwaz-one`. IS Kompas `KRIZ_VYZNAM` nepoužívá; golden vzorky beze změny (Ehwaz v nich není).
- **Rozhodl:** CODE-read jako opravu vlastní vady v datech (§20) podle obecného ownerova pokynu téhož dne *„vsechny tyhle spatne informace maji
  byt eliminovany“* (řečeno ke špatným informacím o Rune Seekerovi, o Ehwazu owner nic neřekl); rozbor Gemini, který opravu doporučuje, je jen podklad
  (`docs/eval/2026-12-06-vyklady-myslenka/konzultace/2026-12-13-gemini-zkouska1.md`).
- **Nosič:** komentář u `KRIZ_VYZNAM` Ehwaz (`v2/runar-character.js`) — žádná kontrola: že je zdroj z ownerova popisu, stroj neověří, hlídá to slepé čtení zkoušek.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` (otevřené 63 vyřízeno) — v témže commitu.
- **Nasazeno 2026-12-13** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v140 = v5.51, SW v958; `nasazene_vs_repo.py claude-proxy` = HEAD.

## 2026-12-14 (1) — Kostra V4 zná celého Rúnara: karta životní runy a oddíl „Celý Rúnar“, kde má místo každá záložka appky

- **Rozhodl:** owner 2026-12-14 (pokyn) *„v kostre nam cybi zivotni runa!. projdi celeho runara a zjisti co jeste chybi!“*
- **Zjištěno:** životní runa vypadla z kostry při přestavbě 2026-12-03 (oddíl 4.8 staré kostry, `2c1438e`) a pak žila jen v labu encyklopedie run;
  ownerova slova o ní (2026-12-14) nebyla v historii. Stejně vypadl Blank (oddíl 4.7). Kostra vznikala z pojmů labu, ne z appky: z šesti záložek appky
  neměly kartu dvě (Life Rune, Tree of Life), Kolekce jen řádek v kartě sfér; o hlasu, čtení pro druhého a návštěvníkovi ve V4 nestálo nic.
- **Co:** karta `kostra-v4/zivotni-runa.md` (V POHYBU → lab encyklopedie, CODE-read) s H137 a H138; oddíl „Celý Rúnar“ v rozcestníku: každá záložka
  a funkce čtení míří na kartu, nebo nese otevřenou otázku (nové 65–74: cesta životní runy, staré čtení životní runy, Lucerna a životní runa, těžká
  životní runa, rozbor jména, Blank, čtení pro druhého, hlas, návštěvník, strom).
- **Hranice:** stroj bere ze zdroje jen záložky (`atab_*`); funkci uvnitř záložky (hlas, Blank, čtení pro druhého) do tabulky zapsal člověk a novou
  takovou funkci stroj nepozná. Co o těch částech V4 platí, se nerozhodlo — jsou to otázky, ne pravidla.
- **Nosič:** scripts/verify_kostra_v4.js (pre-commit; záložka bez řádku zastaví commit kostry i překladů; 8 útoků `--test`, 2 v protipriklady.py) ·
  hooks/claude/runar-oznameni.py (zpráva o životní runě nebo rozboru jména ukáže kartu).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4/zivotni-runa.md`, `kostra-v4/single.md`, `kostra-v4-historie.md` — týž den.

## 2026-12-14 (2) — Schválený výstup má zapsaný postup, aby stejnou práci udělala kterákoli session; první je postup textů životní runy

- **Rozhodl:** owner 2026-12-14 (pokyn), po schválení portrétu Tiwazu a stránky „cena“ pro životní runu V4: *„co schaliveme tak ty vis jak si to
  vytvoril a kazda session by mela byt schopna udelat stejnou praci jako ty. to plati vsude a pro vsechny.“*
- **Co:** když owner schválí text, obraz nebo jiný výstup, session v témže tahu zapíše, jak vznikl (zdroj, kroky, zkoušky, co se nesmí), do
  `docs/postup-<věc>.md` nebo do postupu, který už existuje, a odkáže ho z místa, kam session při té práci přijde. První: `docs/postup-zivotni-runa.md`
  (portrét runy a její stránky; kroky gradace, mostu k člověku a islandštiny jsou v něm označené jako návrh).
- **Hranice:** postup je zapsaný podle dvou schválených textů jedné runy (Tiwaz, pracovní angličtina); jestli podle něj jiná session napíše
  stejně dobrý text jiné runy, zatím nikdo nezkusil.
- **Nosič:** `memory/working-style.md` „Explore → Plan → Implement“ bod 6 (čte se na začátku session) · karta
  `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md`, řádek „postup“ (kartu při zprávě o životní runě ukáže hook). Stroj, který by
  poznal schválený výstup bez postupu, není.
- Affected doc(s): `memory/working-style.md`, `docs/postup-zivotni-runa.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` — týž den.

## 2026-12-15 (1) — Rúnar nikdy nemluví v první osobě, popisuje; encyklopedie run jen v EN a IS; zásobník pro dobré věci bez místa

- **Rozhodl:** owner 2026-12-15 (rozhodnutí: první osoba, jazyk hesel; směr: zásobník), v chatu a ke Gemini: *„hlas 1 velmi spatne. runar tohle nedela. nemluvi sam za sebe.“* · *„Runar nikdy nebude mluvit
  v prvni osobe me ctenari. On popisuje.“* · *„Encyklopedie je striktne v EN a IS. Tedy primarni jazyky kde muze byt vsechno do podrobna vysvetleno bez
  dalsich prekladu.“* · *„nevim jak resite to co se pro nejakou cast nehodi, ale mozna bude pro jinou tak aby session o tom vedeli“*.
- **Co:** (1) texty čtení, životní runy a výkladů jsou ve třetí osobě; řádek „Viděl jsem…“ v `RUNAR_DESIGN.md` „Hlas a styl“ nahrazen. (2) Hesla `docs/runy/`
  se píšou anglicky a islandsky, výjimka z CLAUDE.md §31 (docs česky); první převedená je Isa, Tiwaz po schválení stavby. (3) `docs/zasobnik.md`: věc, která
  se nehodila tam, kam vznikla, ale je dobrá, má jeden řádek; kdo ji použije, zapíše kam. `uz_vime.js` ho prohledává spolu s hesly run a postupy — do
  dneška je neprohledával.
- **Hranice:** produkční prompt první osobu nevyžaduje (v `runar-character.js` nenalezena); uvítací věty a okno „Where to start“ v první osobě jsou, owner o nich
  nerozhodl (kostra V4 ot. 84).
- **Nosič:** `RUNAR_DESIGN.md` „Hlas a styl“ (ukáže hook při psaní textu pro model) · CLAUDE.md §31 (výjimka jazyka) · `scripts/utils/uz_vime.js`
  (zásobník, hesla a postupy v hledání) · `memory/protokol-externi-dokumenty.md` body 0a a 0b. Stroj, který by první osobu v textu poznal, není.
- Affected doc(s): `RUNAR_DESIGN.md`, `CLAUDE.md`, `docs/postup-zivotni-runa.md`, `docs/zasobnik.md`, `docs/runy/isa.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` — týž den.

## 2026-12-15 (2) — Kostra celého Rúnara: rozcestník a karty témat jen s platným, rejstřík ownerových slov s naším výkladem, DECISIONS do archivu po měsících

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), na návrh CODE-tune po stížnosti *„code V4 vůbec nevěděl, jaká je definice Rúnara, jak mluví … je
  něco s naší architekturou špatně“*: *„1. ano 2. ano 3. navrhni nejlepší řešení! udělej kritiku a postav.“* · *„naplánuj to na 23:55 dnes. a udělej je
  všechny postupně bez mého potvrzení“* · *„moje slova se sice můžou zapsat doslova, ale vzápětí musí přijít, jak tomu rozumíš!“*
- **Co:** dokumentace se přestaví na kostru: rozcestník `kostra/KOSTRA.md` + karta na téma (jen platné, řádek = naše definice + váha + zdroj,
  appka dnes a V4 na jedné kartě), rejstřík ownerových slov s povinným „jak tomu rozumíme“, laby se stavem; karta „Rúnar“ a rozcestník se
  načtou každé session při startu; DECISIONS se rozdělí do archivu po měsících; nový .md jen na povoleném místě; audit hooků a kontrol.
  Dělá jedna session (CODE-tune) v nočním běhu podle plánu `docs/eval/2026-12-15-kostra-runara/README.md`.
- **Hranice:** změřeno jen tolik, kolik je v plánu oddíl 1; že nová stavba orientaci zlepší, ověří zkouška orientace (plán oddíl 5) po běhu.
- **Nosič:** plán `docs/eval/2026-12-15-kostra-runara/README.md` (kroky K0–K11) · paměť `ownerovo-slovo-neni-spec.md` (ownerova věta = doklad,
  pravidlo = naše definice + váha) · naplánovaná úloha 23:55. Kontroly vzniknou v krocích K1, K2, K4.
- Affected doc(s): `docs/eval/2026-12-15-kostra-runara/README.md`, `memory/ownerovo-slovo-neni-spec.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

## 2026-12-15 (3) — Obsah Rúnara jen v EN a IS: soubor EN a IS vznikají naráz, IS se doplní po schválení EN; české zdroje obsahu se převedou

- **Rozhodl:** owner 2026-12-15 (pokyn): *„encyklopedie je výhradně v EN a IS. koukám, že některé další soubory, z kterých čerpá kostra nebo
  encyklopedie, jsou česky. to známe, že se musí překládat do EN. to je špatně. vše musí být v EN a IS po tom, co je schválena EN. oba soubory
  jsou založené ve stejnou dobu, jen do IS se doplňuje potom, co je schváleno EN.“*
- **Jak tomu rozumíme:** obsah = co Rúnar říká nebo z čeho to vzniká (hesla run, popisy run, mytologie, sféry a vrstvy, obrazy, lidské situace).
  Ten se píše rovnou anglicky; ke každému souboru EN vznikne týž den soubor IS (kostra s nadpisy), islandský text se do něj napíše islandsky
  (§2), až owner schválí EN. Česky obsah nevzniká. Česky zůstává práce session: pravidla, karty kostry, laby, postupy, DECISIONS (§31).
  Ruší „ownerův popis zůstává česky jako originál“ (`docs/eval/2026-12-14-encyklopedie-run/navrh-encyklopedie.md` oddíl 2).
- **Hranice:** české zdroje obsahu, které už existují (`RUNAR_POPISY_RUN.md`, `RUNAR_MYTOLOGIE.md`, knihovna kostry V4…), se převedou
  v nočním běhu (plán `docs/eval/2026-12-15-kostra-runara/README.md`, krok K5a) jako EN návrh ke schválení; do schválení zůstává čeština
  jako zdroj k převodu. Jestli pravidlo platí i pro samotné karty kostry, owner neřekl — bereme, že ne (karty jsou pravidla pro session).
- **Nosič:** `scripts/verify_jazyk_ui.js` sekce OBSAH (pre-commit + smoke ㉹; owner: *„za chvilku to bude každé session u prdele … jak to vynutíš?“*):
  ve složkách obsahu (dnes `docs/runy/`) má každý `<x>.md` dvojici `<x>.is.md` se stejným počtem nadpisů a v žádném není čeština;
  3 útoky v `scripts/protipriklady.py`, výjimka Tiwaz s důvodem. Neumí: česky psaný obsah uvnitř labu. Další složky přidá noční přestavba (K5a).
- Affected doc(s): `CLAUDE.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

## 2026-12-15 (4) — Text runy v Kolekci bude oddíl hesla „Collection text“; statický popis run je jen původ; cena je znak silného čtení

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), odpovědi na tři otázky CODE-read: k ceně *„8. ano“*; ke „Collection text“ jako oddílu hesla místo
  nového souboru profilů run *„9. ano musi zapadat do kostry a encyklopedie!! code tune o tom musi vedet.“*; k `RUNAR_POPISY_RUN.md` *„10. jen původ.
  vsechno co je cesky a je to povazovano za zdroj bude EN a IS, ceska verze bude jen puvod. najdi dalsi a predej code tune“*.
- **Proč:** Gemini navrhl nový soubor profilů run (pole jádro, situace, stín, hranice, otázky, text pro encyklopedii); heslo runy ta pole už má
  (vzor `docs/runy/isa.md`), třetí místo pro tytéž údaje by byl další chaos. Rozbor: `docs/eval/2026-12-14-encyklopedie-run/README.md` oddíl 14.
- **Co:** (1) text pod runou v Kolekci se bude psát jako oddíl hesla runy „Collection text“ (EN, IS po schválení EN), ze schválených definic hesla;
  (2) `RUNAR_POPISY_RUN.md` dosvědčuje jen původ, nepíše se do něj a nic nového se z něj nebere; doplňuje (3): česká verze zdroje není
  „zdroj k převodu“, ale původ; (3) cena (každý střet něco stojí) je znak silného čtení vedle napětí a dynamiky. V appce se zatím nic nemění.
- **Nosič:** paměť `co-dela-cteni-silnym` bod 8 (spoušť při psaní čtení) · hlavička `RUNAR_POPISY_RUN.md` „Stav: jen původ“ · noční přestavba
  kostry, krok K5/K5a (`docs/eval/2026-12-15-kostra-runara/README.md`; CODE-tune dostal zprávu).
- Affected doc(s): `memory/co-dela-cteni-silnym.md`, `RUNAR_POPISY_RUN.md`, `docs/eval/2026-12-14-encyklopedie-run/README.md` — týž den.

## 2026-12-15 (5) — V EN a IS je všechno, z čeho se čerpá text: i karty kostry, jejich definice a pravidla pro texty (oprava hranice (3))

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), na otázku CODE-tune, jestli karty kostry zůstanou česky: *„en a IS budou všechny texty, ze kterých se
  čerpá!“* · *„jak chceš jinak vyřešit, že se nepřekládá z češtiny do EN nebo dokonce IS?? rozumíme si?“* (řečnická otázka k první větě)
- **Jak tomu rozumíme:** cokoli, z čeho session nebo model píše text pro uživatele — karty kostry (řádky s definicemi), karta „Rúnar“, pravidla pro
  texty (`kostra/pravidla-textu.json`), hesla run, popisy, mytologie, sféry, obrazy, situace — je v EN a k němu IS (soubor naráz, islandský text po
  schválení EN). Česky zůstává jen pracovní řeč, ze které se text nepíše: chat owner ↔ Claude, laby, kroky postupu, commity, DECISIONS, komentáře
  v kódu, paměť, CLAUDE.md. Ownerova věta v rejstříku zůstává doslova česky jako doklad (původ); „jak tomu rozumíme“ k ní je EN.
- **Mění:** hranici v 2026-12-15 (3) („karty kostry bereme, že ne“) — neplatí; karty kostry jsou EN a IS.
- **Nosič:** CLAUDE.md §31 · `scripts/verify_jazyk_ui.js` sekce OBSAH (noční přestavba přidá do `OBSAH` složku `kostra/`) · plán
  `docs/eval/2026-12-15-kostra-runara/README.md` oddíl 2 a K2–K5a.
- Affected doc(s): `CLAUDE.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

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

---

## 2026-12-22 (3) — Kenaz: věta 2 uvnitř obrazu, otázka bez ankety, vrchol v napětí 3.1b, ✦ konvice schválená (v5.58)

- **Rozhodl:** owner 2026-12-22 (pokyn, H224) k odpovědi Gemini na otázky 19, 21, 22: *„dava ti gemini odpoved smysl. pokud ano tak udelej.“*
- **Co:** `v2/runar-character.js` `SFERY_VETY_POKYN` v2 a v4, osm zdrojů věty 2, dvě pokračování vrcholu, `n` písku a konvice, `mysl` konvice. Jen EN single u obrazů Kenazu s plánem vět; IS a ostatní runy beze změny. Napětí 3.3e přidáno do hesla (do promptu nejde).
- **Proč:** pokyn „about people rather than the picture“ odporoval kartě V4 (H127) a vracel větu, kterou owner odmítl (188461b1); věta 4 vycházela jako „A, nebo B?“ (H208).
- **Hranice:** nové znění vět 2 a vrcholu schválil směr, ne slova; ověřeno slepým čtením a zkušebním čtením podagenta, ne produkčním modelem. Tvar ✦ (výrok × otázka) zůstává na ownerovi (V-23).
- **Nosič:** `scripts/verify_image_pin.js` (věta 2 jmenuje runu, nevyplněné `{R}`) · `scripts/verify_obrazy_navrh.js`.
- Affected doc(s): `docs/runy/kenaz.md` (oddíly 3, 6, 7) · `docs/runy/kenaz.zkouseno.md` (#180–#183) · karty `single.md`, `myslenka.md` · lab jádra §24, §25

---

## 2026-12-22 (4) — Kenaz: ✦ zhruba napůl výrok a otázka, tvar určují data, ne model (v5.59)

- **Rozhodl:** owner 2026-12-22 (rozhodnutí, H226): *„takze od ted to delame cca 50 na 50 uvidime co bude sedel lepe“*. Mění H210 (✦ jen výrok).
- **Co:** `SFERY_VETY`: `konec: 1` u pokračování, které děj uzavře, `otaz` = otázka pro ✦; `THOUGHT_LINE_PLAN` dostává tvar; `prompt_draws.vety_otaz`. Jen EN single u obrazů Kenazu s plánem vět.
- **Hranice:** pravidlo „otevřený děj → výrok, uzavřený → otázka“ je návrh labu ke zkoušce; ostatní runy, IS a výklady beze změny.
- **Nosič:** `scripts/verify_image_pin.js` (tvar ✦ odpovídá pokračování, otázek aspoň čtvrtina).
- Affected doc(s): karta `docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md` · `docs/runy/kenaz.zkouseno.md` (#184) · lab jádra §26

---

## 2026-12-22 (5) — Appka běží i na app.therunekeeper.com, soubory v kořeni; cesty v appce jsou relativní

- **Rozhodl:** owner 2026-12-22 (rozhodnutí): *„ano, zapni app.therunekeeper.com“*; podobu adresy (kořen, ne `/Runar-admin/v2/`) zvolil CODE-tune.
- **Co:** `sw.js`, `manifest.json` a registrace workeru mají relativní cesty, takže tytéž soubory běží na GitHub Pages i na Cloudflare. `/` a stará cesta přesměrují na reader. Hlavní adresa zůstává GitHub Pages, nová má do přepnutí `noindex`.
- **Proč:** s pevnou cestou by se na nové adrese worker nenainstaloval; dvě verze souborů pro dvě adresy by se rozešly (§18).
- **Hranice:** nová adresa = nový původ, přihlášení a nainstalovaná appka se z dnešní nepřenesou. Přihlášení Googlem čeká na Redirect URL v Supabase (owner).
- **Nosič:** `scripts/verify_sw_shell.js` (pevná cesta = FAIL) + 2 útoky v `scripts/protipriklady.py`.
- Affected doc(s): `RUNAR_BACKLOG.md` („Plán infrastruktury před spuštěním“, kroky 4 a 8) · `docs/stav/CODE-tune.md`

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

