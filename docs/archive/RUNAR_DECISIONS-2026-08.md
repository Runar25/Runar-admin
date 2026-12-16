# RUNAR_DECISIONS — archiv 2026-08
# Záznamy přesunuté z RUNAR_DECISIONS.md (scripts/utils/rozhodnuti.py). Neměnit — oprava = nový záznam v RUNAR_DECISIONS.md.
# Co platí dnes, říká kostra (kostra/KOSTRA.md); tady je jen doklad, proč.

## 2026-08-02 — Strom = jádro Rúnara (vize) + metadata „proč" ZÚŽENO po kritice [tree]

- **Typ:** intent (owner vize + směr; zúženo vlastní kritikou PŘED zápisem — KUKY: „chci kritický pohled").
- **Vize (KUKY):** Strom života = **hlavní znak Rúnara**; přidaná hodnota = **čtení v čase**
  (databáze osobnosti). Hypotéza: i samostatná appka (vkládáš čtení z tarotu/run → journal → strom).
  ⚠️ **Caveat:** hodnota přijde až s retencí + dost čteními (do ~27 čtení jen 3 větve) → strom musí
  **ohromit BRZO**, jinak je „hlavní hodnota" pro nového uživatele neviditelná. Standalone = jen
  hypotéza, teď neřídí stavbu.
- **Metadata „proč" — ZÚŽENO (kritika).** Síly, co tvar dělají, se UŽ počítají (vstupy §3–§5).
  Původní nápad „uložit proč u každé části + krmit tím Rúnara" má tři díry: (1) u PEVNÉ kostry
  (kmen / tvar runy z Life Rune) je „proč" **tautologie** (převyprávěný vstup) a v čase se nemění =
  nízká hodnota; (2) riziko **falešné hloubky** (pseudo-vhled = věštba, proti „zrcadlo ne věštba");
  (3) **sekvenční riziko** — stavět datovou vrstvu + výklad na admin-beta stromu krmeném regexem,
  bez DB = střecha před základy.
- **Co DĚLÁME:** „proč" **ukázat v labu** (inspekce) — levné, pro NÁS k ladění. **Nestavět**
  produkční metadata vrstvu ani výklad z nich, dokud (a) nebude `tree_state` DB a (b) neověříme na
  reálných stromech, že výklad řekne něco pravdivého a neotřelého. Číst se má hlavně **měnící se**
  signál (rozložení v čase), ne pevný skelet.
- **Pořadí:** kořeny (vizuál) → tree DB → teprve pak metadata měnících se signálů + test výkladu.
- **Reality note:** NEPOSTAVENO, směr. Metadata odvozená (ne nový vstup).
- **Affected doc(s):** RUNAR_TREE.md (§7 „proč zatím jen lab") · RUNAR_BACKLOG.md (úkoly).
- **Reversibility:** easy (směr, zatím bez kódu).

---

## 2026-07-30 — IS Native Checklist: fronta pro Sigrún → učící smyčka

- **Typ:** intent + doc-fix
- **Co se změnilo:** `IS_NATIVE_CHECKLIST.md` přerámován z „fronty pro Sigrún" (odkládání nedodělané IS) na **učící smyčku**: my píšeme IS hotovou a ověřenou → native (Sigrún + islandští testeři) ji opraví při živém testování → z každé opravy uděláme jedno pravidlo. Přidán **bod 6 „Kolokace a idiom"** se třemi Sigrúninými opravami (réttir sig aftur → réttir aftur úr sér · stígur af hvernum → rís upp frá hvernum · þokan taki → þokan yfirtaki). Smazáno falešné tvrzení „is-grammar-qa.py píše E001 do needs-native-eye listu" (kód říká REWRITE). §19.2 dostal řádek rozlišující zrušenou frontu od učící smyčky.
- **Proč:** Meta-poznatek (Cowork): všechny tři opravy jsou tool-green (platná slova + platná gramatika) → přesně třída, kterou BÍN/GreynirCorrect minou. Ukazuje konkrétní slabý bod modelu: sloveso + předložka/částice, ne shody. Dokument na disku byl z 10.7. = předcházel zrušení fronty (18.7.), proto zněl jako rozpor s §19.2 a jednu session skutečně zmátl. Rozlišení „odkládat nedodělané ≠ sbírat opravy do pravidel" žije teď na JEDNOM místě (§19.2), §20.
- **Affected doc(s):** IS_NATIVE_CHECKLIST.md (přepis), CLAUDE.md §19.2 (rozlišovací řádek).
- **Reality note:** Tři opravy = Sigrúniny (native-authoritative). „Proč" u nich = Coworkova interpretace, v dokumentu označena „ověřit se Sigrún před zatvrdnutím v pravidlo" — nekanonizováno. Operativní pravidla (kolokační průchod) patří časem do IS gramatického bloku v `v2/runar-character.js` (§20 = jeden domov gramatiky); checklist drží jen scan-guide + příklady.
- **Reversibility:** easy (doc přepis; §19.2 řádek vratný).

---

## 2026-07-30 — Yggdrasil bytosti do RUNAR_DESIGN: Dvergar · zvířata stromu · Óðinovi vlci

- **Typ:** intent (kánon obsahu) + implementation (Cowork handoff, commit CODE)
- **Co se změnilo:** Do `RUNAR_DESIGN.md` přidány tři bloky: **A) Dvergar** (roster + katalog: čtyři směroví, Mótsognir, Durinn, Dvalin, Brokkr/Eitri, synové Ivaldiho, Fjalar/Galar, Alvíss, Andvari + agndofští Móberg/Lyngri + „další známí" + Dvergatal roll-call) do „Klíčové bytosti světa"; **B) zvířata Yggdrasilu** (Veðrfölnir, čtyři jeleni, hadi pod kořenem) k Ratatoskrovi; **C) Geri a Freki** za Huginn/Muninn.
- **Proč:** Rozšíření mytologického základu Agndofy. Provenience taguje text: [kánon] = z pramenů (Grímnismál 33, World History Encyclopedia, vikingr.org, The Warrior Lodge, Wikipedia), [Agndofa] = naše umístění/výtvor. **Klíčové rozhodnutí: „čtyři jeleni = čtyři větry" je AGNDOFA (ne elementy)** — proto v textu tag [Agndofa].
- **Affected doc(s):** RUNAR_DESIGN.md.
- **Reality note:** §20 hlídáno — Örn/Níðhöggr/Ratatoskr/Huginn/Muninn se NEduplikují, jen se na ně odkazuje („viz Eagle vzorce" / „viz Níðhöggr vzorce"). Ověřeno auditem 2026-07-30 (žádná skutečná duplikace v kánonu). Roll-call z Dvergatalu = jen jména, obsah se nevymýšlí (dokud bytost nedostane roli).
- **Reversibility:** easy (čistě aditivní doc obsah).

---

## 2026-08-02 — Fáze 1 security: require-auth na obou proxy (NASAZENO)

- **Typ:** security fix + deploy (git deploy NEVIDÍ — proto sem)
- **Co se změnilo:** `claude-proxy` (v50→**v51**) i `elevenlabs-proxy` (v27→**v28**) dostaly `if(!userId) return json({error:"unauthorized"},401)` — visitor nemá živé čtení ani hlas (jen statická Rune Collection). Rate-limit klíčovaný **jen na `userId`** (odstraněna spoofovatelná XFF cesta). Zdroj = commit `fd78a91`; nasazeno `supabase functions deploy claude-proxy|elevenlabs-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt`.
- **Proč:** audit 2026-08-02 (workflow, ověřeno proti zdroji): anonym z jakéhokoli originu dostal free Opus 4.8 s libovolným promptem (claude-proxy) **a** neomezený hlas (elevenlabs-proxy, který nekontroloval NIC — hlas = 95 % ceny). Rozhodnutí ownera: „nechci to mít děravé, zavřeme to; visitor = jen statická Collection."
- **Affected doc(s):** RUNAR_BACKLOG.md (C10 auth-část odškrtnuta; Fáze 2 díry zapsány).
- **Reality note:** **OVĚŘENO NAŽIVO** — anonymní POST na obě proxy → `{"error":"unauthorized"}` HTTP 401 (zpráva z našeho kódu, ne gateway). DB write-surface (`sql/audit_write_surface.sql` B) = 0 řádků, granty na prod live. Zbývající díry (Fáze 2: voice→zaplacené čtení #2b, spread_cost #4, life_rune flag #3, tree-update #6/#7) → BACKLOG.
- **Reversibility:** easy (`supabase functions deploy` předchozí verze z git historie).

---

## 2026-08-03 — Fáze 2 #2b: hlas jen na zaplacené čtení + readings zamčené na SELECT (NASAZENO)

- **Typ:** security fix + deploy + SQL (owner spustil) — git nevidí ani deploy, ani SQL
- **Co se změnilo:** (1) **`readings` zamčené klientovi na SELECT-only** — RLS policy `„Users manage own readings"` (cmd=ALL, `auth.uid()=user_id`) nahrazena `„Users read own readings"` (SELECT). Klient si přes veřejný anon klíč mohl PŘÍMO (mimo appku) podvrhnout/přepsat/smazat vlastní řádky readings. Zápis teď JEN server (claude-proxy, service_role). (2) **Voice gate #2b:** `readings.voiced_at timestamptz` + RPC `mark_voiced(id,user)` (SECURITY DEFINER, CAS jako `use_credit`; revoke z public/anon/authenticated, service_role smí). Klient posílá `reading_id` (`_lastReadingId`); elevenlabs-proxy (**v29**) atomicky zabere hlas přes `mark_voiced` PŘED EL, při selhání EL claim uvolní (`voiced_at=null`). Commit `a1d9d10`.
- **Proč:** audit #2b: elevenlabs-proxy po Fázi 1 vyžadoval login, ale NEMĚŘIL nic → přihlášený rune_seeker s 0 kredity měl neomezený hlas (95 % ceny). Model: hlas dědí metering čtení (čtení už odečteno v claude-proxy); kdo nemá zaplacené čtení, nemá `reading_id`, nemá hlas. Produktové rozhodnutí (KUKY 2026-08-03): **hlas jednou za čtení** (ne debit voice-unitu).
- **Affected doc(s):** RUNAR_BACKLOG.md (#2b odškrtnuto, navazující flagy zapsány).
- **Reality note:** OVĚŘENO: `readings` má teď jen SELECT policy · `voiced_at`+`mark_voiced` existují · service_role smí `mark_voiced`, authenticated ne · `mark_voiced` na neexistující řádek = null (ne error) · anonym → 401. **Owner musí naživo (admin):** čtení → hlas jednou; retry → blok. Otevřené (backlog): „someone" čtení se neukládá → nemá hlas; premium „question gate" jen klientsky.
- **Reversibility:** medium (SQL: obnovit ALL policy + drop voiced_at/mark_voiced; proxy: redeploy předchozí).

---

## 2026-08-03 — #2b voice gate VRÁCENO (rozbil tree/life-rune hlas)

- **Typ:** oprava předchozího záznamu (append-only) + deploy + SQL (owner)
- **Co se změnilo:** #2b (výše) VRÁCENO. Voice gate vyžadovala `reading_id` (= `_lastReadingId`), ale ten se nastavuje JEN v hlavním reader toku (`runar-reading.js:113/781`) — **tree/life-rune čtení (`runar-tree.js`) ani „someone" ho nenastaví** → jejich hlas dostal 403 „resting" (owner to nahlásil na reálném life-rune čtení). Proxy vrácena na Fázi 1 (require-auth, bez gate; redeploy), klient zpět na `body:{text,lang}` (commit `c58c8a1`). **`readings`→SELECT-only ZŮSTALO** (samostatný fix, nic nerozbíjí — ověřeno: čtení/hlas/Ask jedou). Owner spustil úklid: `drop function mark_voiced` + `drop column voiced_at`.
- **Proč selhalo:** postavena brána na jedné voice cestě bez zmapování VŠECH (reader · tree/life-rune · someone) a **nasazeno do živého toku bez reálného E2E testu** (jen logika + DB kontroly). Poučení: money-critical změna živého toku = napřed zmapovat všechny cesty + proklikat reálný user-flow, teprve pak deploy.
- **Affected doc(s):** RUNAR_BACKLOG.md (#2b znovu otevřeno s podmínkou).
- **Reality note:** OVĚŘENO NAŽIVO — hlas i Ask Rúnar zas fungují (owner potvrdil). Anonym stále 401 (Fáze 1 drží). DB: `readings` jen SELECT policy, `voiced_at`/`mark_voiced` smazané.
- **Reversibility:** n/a (návrat do funkčního stavu).

---

## 2026-08-03 — Fáze 2 #4: cena spreadu = server-authoritative (klient posílá slug)

- **Typ:** security fix + implementation (transitional deploy) — kód hotový, deploy + test dělá owner
- **Co se změnilo:** claude-proxy si cenu čtení počítá SÁM z nové kopie `SPREAD_COSTS` (mirror configu) přes `costFor()`, podle **slugu spreadu**, který klient nově posílá (8. param `callProxy(..., spread)`; `runar-app.js` → do body, `runar-reading.js` odvozuje slug z `o.kind`, single/ask = `single`, `runar-tree.js` life_rune). Číslo `spread_cost` už NENÍ směrodatné (dá se podvrhnout). Neznámý slug → 400 `invalid_spread`. Free větev je single-only → podvržený free spread (např. Yggdrasil zdarma) → 402 `spread_needs_credits`. Mirror hlídá smoke ⑳ (verify_spread_prices.js sekce C). **Transitional:** starý klient bez slugu spadne na `spread_cost` (+warn) → nic se nerozbije, dokud SW nepropadne; pak zpřísnit (odebrat fallback).
- **Proč:** audit Fáze 2 #4: `spread_cost` bylo klientem řízené číslo → přihlášený rune_seeker mohl podvrhnout `spread_cost:1` pro Yggdrasil (cena 5), nebo `use_credit:false` na spread a dostat drahé čtení za free-jednotku. Cenu smí určit jen server — mirroring configu na serveru je týž vzor jako `MONTHLY_LIMITS` (Deno neumí importovat runar-config).
- **Affected doc(s):** RUNAR_BACKLOG.md (#4 odškrtnout po deployi).
- **Reality note:** OVĚŘENO lokálně — smoke 24/24 (⑳ mirror 6 spreadů == config, life_rune vyloučen = rituál), `node --check` všech souborů, per-path audit: **žádná poctivá cesta se nemění** (honest slug → stejná cena jako dnes; stale klient → fallback = dnešní chování; jen podvrhy dostanou 400/402). life_rune/founding = rituál → cenové bloky se přeskočí, `costFor` se nevolá. **Pending (owner):** deploy proxy + E2E na test-účtu (Yggdrasil odečte 5 & funguje, single 1) + volitelně token → curl podvrh (402). Pak zpřísnit na strict.
- **Reversibility:** easy (proxy redeploy předchozí; klient posílá slug navíc, který starý proxy ignoruje).

---

## 2026-08-03 — #4 VRÁCENO (spoof se jen přesunul z čísla na slug; navíc regrese + odhalen pre-existující CRITICAL)

- **Typ:** oprava předchozího záznamu (append-only) + revert + redeploy
- **Co se změnilo:** #4 (výše) VRÁCENO na pre-#4 (`git checkout 6217f2d --` proxy + app.js + reading.js + tree.js + verify_spread_prices.js; proxy redeploy). Adversariální re-audit (14 agentů, Workflow) našel, že #4 **neřeší podstatu**: server oceňuje podle slugu, ale obsah čtení (`system`+`prompt`) posílá KLIENT a server ho nikdy nekontroluje → klient pošle Yggdrasil prompt se `spread:'single'` a platí 1 místo 5. Spoof se jen přesunul z čísla `spread_cost` na slug. Navíc #4 PŘIDAL regresi: nový rune_seeker s nevyčerpaným `free_balance` + kredity dostal na spread **402 spread_needs_credits** místo zaplacení (klientský `shouldUseCredit()` je slepý na typ spreadu → posílá `use_credit:false` i na spread).
- **Odhalený pre-existující CRITICAL (NENÍ z #4, ale zůstal otevřený):** cena z klienta přes `Math.max(1, x)`, kde `x` může být nečíselné (`spread_cost:"constructor"` už před #4; po #4 navíc `spread:"constructor"` → `SPREAD_COSTS[key]` dědí z Object.prototype) → **NaN**. NaN poráží VŠECHNY kontroly (`0 < NaN`=false → přeskočí zůstatek; odečítací smyčka `for i<NaN` = 0 odečteno) → **neomezená čtení zdarma** pro přihlášeného rune_seekera z nulového zůstatku. Reálná expozice teď ~nula (žádní veřejní users, jen test-účet), ale je to landmine → BACKLOG.
- **Proč selhalo:** stejný kořen jako #2b — našel jsem „díru" (klient posílá cenu) a opravil TVAR (číslo→slug), aniž bych vyřešil PODSTATU (server nezná pravý spread, protože klient renderuje celý prompt). **Poučení:** metering nejde postavit na klientem deklarovaných metadatech, dokud prompt staví klient. Skutečný fix = server staví prompt ze strukturovaných vstupů (runy + typ spreadu), nebo se cena/limit přeruší na něčem, co server vlastní. To je **architektonické rozhodnutí → owner (§21)**, ne další rychlá záplata.
- **Affected doc(s):** RUNAR_BACKLOG.md (#4 znovu otevřeno + pre-existující CRITICAL NaN + „prompt není svázán s cenou").
- **Reality note:** OVĚŘENO NAŽIVO — anonym → 401 (pre-#4 auth drží), regrese 402 pryč. Pre-#4 = stejný underpay přes `spread_cost` jako předtím (nezhoršeno, nevyřešeno). `readings` SELECT-only (samostatný fix) drží. Audit report: `tasks/wqxu3uuar.output` (9 confirmed, 0 uncertain).
- **Reversibility:** n/a (návrat do funkčního known-good).

---

## 2026-08-03 — Reading-UI regrese z Tree/Norns founding: 3 opravy + Norns dual-role

- **Typ:** bugfix (regrese) + vyjasnění Norns dual-role
- **Co se změnilo:** Tři regrese, co přinesla práce na founding ritualu (Norns) + chybějící full-path wiring (§13):
  1. **Redeem nepřekreslil pilulky** — `redeemCode()` (runar-auth.js) volal jen `updateAuthUI()`; area/seeking pilulky (tier-lock přes `_isRSnoCredits`) se refreshovaly jen v `updateUIText`/`fetchUserProfile`. Po dobití kreditu zůstaly zamčené. Fix: redeem po `updateAuthUI()` volá `buildPills()` + `_updateAreaSeekLabels()`.
  2. **Norns skrytý jako normální spread** — `_syncNornsGate()` (runar-reading.js) skrýval `mode-btn-norns`, dokud uživatel neměl životní runu (`_lifeRuneText`). To zaměnilo **normální placený Norns spread (2 kredity)** s **founding ritualem**. Fix: `var has = !!currentUser` → Norns viditelný pro každého přihlášeného. Founding se rozlišuje `_foundingPending` (ne viditelností tlačítka), takže free founding drží.
  3. **Setup formulář se vracel přes rozdělané čtení** — `_syncFoundingLock()` při `lock=false` bezpodmínečně ukázal `reader-setup`; běží i z async `fetchUserProfile` ~1-2s po startu čtení → překryl rozdělané čtení. Fix: v else-větvi ukázat setup jen když neběží čtení (`reader-rune-card`/`reader-output` skryté).
- **Norns dual-role (vyjasnění):** Norns je SOUČASNĚ (a) normální placený 3-rune spread (2 kredity, `SPREAD_COSTS.norns`) pro každého přihlášeného, a (b) zakládací ritual stromu (zdarma). Rozlišuje je `_foundingPending` + server přes `mode='founding'`. NENÍ to „jen founding".
- **Affected doc(s):** — (čísla/labely beze změny; jen chování UI).
- **Reality note:** smoke 24/24, node --check OK. **Owner ověří naživo** (přihlášený klient, Code nevidí): po redeem se pilulky odemknou · Norns je v selektoru (5 tlačítek) · setup nepřeskočí přes čtení · founding Norns (z tree tabu) je pořád zdarma. Bug 5 (Ask v Yggdrasilu) NEřešen — čeká na vyjasnění (admin vs rune_seeker; Ask je premium/admin-only).
- **Reversibility:** easy (3 malé UI patche).

---

## 2026-08-04 — Living-tree vizuál viditelný i pro TESTERY (is_tester), ne jen adminy

- **Typ:** beta access change (CODE-tune sáhl do CODE-tree domény — flag)
- **Co se změnilo:** `renderLivingTree` gate (runar-tree.js:246) rozšířen z `isAdmin` na `isAdmin || is_tester`. Owner (rune_seeker) potřebuje vidět strom při testování **jako rune_seeker, bez admin práv**. Tester (`is_tester=true`) teď strom vidí; normální rune_seeker pořád ne (beta drží). Voice/Ask/nic jiného se nemění — `is_tester` ovlivňuje JEN viditelnost stromu.
- **Proč:** test rune_seeker cesty vyžaduje vidět strom bez toho stát se adminem (admin = premium + všechna práva → nečistý test).
- **⚠️ CODE-tree:** `renderLivingTree` je váš vizuál. Tohle je JEN access gate (1 řádek), ne rendering. Beta stromu (root composer) řešíte vy — tester teď uvidí i rozdělaný stav.
- **⚠️ Caveat:** `is_tester` je client-writable (grant set) → gate je teoreticky self-grantable. Přijatelné pro vizuál (žádné peníze); kdyby na `is_tester` viselo něco placeného, přehodnotit.
- **Affected doc(s):** —
- **Reality note:** Owner nastaví `is_tester=true` na svém účtu (SQL). Voice je per reading-MODE (RUNAR_MODES.voice), NE per-tier/tester — is_tester hlas nedává. node --check OK.
- **Reversibility:** easy (vrátit gate na isAdmin).

---

## 2026-08-05 — Strom: kořeny přestavěny (branch engine, bezešvě do kmene) + zákon 25=25 [tree]

- **Typ:** tree engine (lab crown-composer; port do produkce zatím NE)
- **Zákon (KUKY):** **1 pramen = 1 runa = větev nahoru + kořen dolů (kořen = zrcadlo větve). Max 25 = 25 run.** Kořen kreslí TÝŽ branch-composer engine (`buildBranch`, per-runa `RUNE_TUNE`) co větev.
- **Co se udělalo (po krůčcích, každý ověřen):**
  - **Krok 1:** `trunkT.strandMax = maxMains` před `buildTrunk` → prameny = větve = max 25. Dřív trunk-engine `strandMax=28` dělal „random" prameny navíc (reinforce) → vypnuto. **Kmen mohutní tloušťkou (girth), ne přibýváním pramenů.**
  - **Krok 2:** kořen každého pramene = táž runa jako jeho větev (párově sedí).
  - **Krok 3:** kořen `buildBranch` vpleten do JEDNOHO tahu s kmenem (spine reversed + kmen = souvislá limba, bezešvě jako větev). Báze se hledá od VRCHU (backward scan) → vlastní kořen trunk-enginu se vždy vyloučí. Minor floatery (nedodělané prameny) se nekreslí.
- **Bug (dny hledaný):** kořen `buildBranch` s `dev:0` zplošťoval per-runa tvar na svislý prut (všechny kořeny stejné). Oprava: `dev` NEposílat.
- **⚠️ NIKDY neshlukovat větve.** Od začátku cíl = větve **rozprostřené** (emergence spread). Pokus o shlukování rodin/elementů „vedle sebe" (#1) rozbil korunu → **REVERTOVÁNO**. Neopakovat.
- **Affected doc(s):** RUNAR_TREE.md
- **Reality note:** ověřeno v labu (crown-composer.html; tvrdý reload — HTML se necachebustuje, jinak owner vidí starou verzi). Produkce (`build_tree_production.py`) zatím netknuta. Zbývá backlog: #3 curl per-runa · #4 twigs = kreslené runy elementu · #5 „proč" v inspekci · #6 port do produkce.
- **Reversibility:** lab, snadné.

---

## 2026-08-05 — Enforcement „piš průběžně": tree-guard hook pro VŠECHNY session [meta]

- **Typ:** proces / infrastruktura (Claude Code hooks, ne app kód)
- **Problém (KUKY):** „všechny session nakonec serou na vytvořená pravidla." Soft pravidlo „zapisuj průběžně" každá session dřív nebo později ignoruje → znalost se ztrácí při compactu.
- **Rozhodnutí:** udělat z pravidla KONTROLU (princip: co musí hlídat člověk, spadne na ownera → dej to do checku). Dva hooky v `C:\Users\zkuku\.claude\settings.json` volají `C:\Users\zkuku\.claude\tree-guard.sh`:
  - **SessionStart:** vloží do kontextu KAŽDÉ session nepřekročitelná pravidla (zákon stromu + „piš průběžně") a orazítkuje čas startu session.
  - **Stop:** když session sáhla TUTO session do TREE ENGINE (`build_*composer.py`, `build_tree_production.py`, `runar-branch/trunk/tree-prod.js` — hlas ani config se NEhlídají, mají domov jinde dle §20) a NEzapsala rozhodnutí do `RUNAR_DECISIONS.md` NEBO `RUNAR_TREE.md` → **jednou zablokuje stop**. Blok-once (sentinel) = žádná nekonečná smyčka.
  - **Rozsah zúžen 2026-08-07:** původně hlídal celé `v2/runar-*.js` → nutil CODE-tune duplikovat změnu hlasu i do DECISIONS (domov hlasu = EVAL_LOG) = porušení §20. Teď hlídá jen tree engine a přijme oba tree domovy.
- **Proč „změněno tuto session", ne git dirty:** pracovní strom je TRVALE špinavý necommitnutými lab soubory → `git status` je jako signál k ničemu. Signál = mtime souboru novější než session-start marker.
- **Stav:** skript napsán + logika ověřena (5/5 scénářů v sandboxu s řízenými mtime). Zapnutí = RUČNÍ (owner), protože zápis do `~/.claude/settings.json` je gated auto-mode klasifikátorem (správně — trvalá změna nastavení = rozhodnutí ownera).
- **Affected doc(s):** — (jen user-global infra mimo git)
- **Reality note:** vlastní fire hooku nejde ověřit v této session (fire mimo turn); logika ověřena sandboxem. Hook je user-global → platí pro všechny Rúnar session (Code i tune).
- **Reversibility:** snadné (smazat hooks blok ze settings.json + tree-guard.sh).

---

## 2026-08-04 — Tree-of-Life copy oblouk sladěn (pryč „first breath"; rodina kořen/vzpomenout)

- **Typ:** copy (harmonizace oblouku, KUKY vybral)
- **Co se změnilo:** `tree_rs_teaser` (translations.js) přepsán — **pryč „first breath"** (jen metafora, ne timestamp) i „Rúnar has seen it / it waits" (věštba). EN: „This rune is the root you grew from, carried since birth. Rúnar does not foretell it — he helps you remember it." IS napsán **vlastním obrazem** (rótin undir öllu sem þú ert · les enga framtíð úr henni · muna), ověřeno `is-vazba` + `is-grammar-qa` (0 flagů). `founding_story_text` zkrácen (smazána 1. věta o životní runě — uživatel ji právě dočetl, redundance).
- **Proč:** celý Tree-of-Life copy má jednu rodinu obrazů (**kořen/strom · vzpomenout, ne věštit**); teaser byl jediný, co se lámal. **Pravidlo pro budoucí copy:** nikdy „first breath" doslova · nikdy Muninn/interní bytosti · Rúnarův spořivý hlas, jeden obraz. Analýza celého oblouku: `tasks/wi34g1nmq.output`. → [[copy-always-in-runar-voice]]
- **Affected doc(s):** — (copy shipnuta zvlášť; konkrétní soubor viz tělo záznamu)
- **Reversibility:** easy.

---

## 2026-08-08 — Vlastní životní runa v single čtení se čte NORMÁLNĚ (pryč „významný okamžik")

- **Typ:** chování čtení (prompt), owner rozhodl variantu C
- **Co se změnilo:** `buildReadingPromptSingle` — při `drawn == life` (a) se **neposílá druhá kopie téže runy** jako `LIFE RUNE:` kontext (runa už je v `DRAWN RUNE:`), (b) **smazána hotová věta** „The drawn rune IS the life rune — X. This is rare… \"The trunk speaks of itself.\"" / IS „…\"Stofninn talar um sig sjálfan.\"" včetně mrtvé copy `lifeRuneNote` v obou `RP_SINGLE` packech (§22), (c) `_priorityContext` už nespouští **sama** životní runa, když byla tažena (jinak prompt odkazoval na čočku, svět i hledání, které tam nejsou).
- **Proč:** eval (self-reference probe, 25 run, v1.2 EN): **self-reference 24/25** — model tu citovanou větu opisoval doslova. **Je to stejná třída defektu jako „already/þegar"** (tag v1.2): pojmenovaná/ocitovaná fráze v promptu = vzor ke kopírování. Varianta C navíc sedí na už existující kánon (`_lensContext`, komentář ř. 555): *životní runa nemůže být zároveň čočka i předmět téhož čtení, proto ustupuje, když byla sama tažena* — `lifeRuneNote` šla proti tomu (dělala z runy předmět mluvící o sobě). Zamítnuto D (ponechat významnost přerámovaně) = riskovalo návrat „runy o sobě samé". Owner: „C".
- **Ověřeno (§18.3 + §19.1):** do `scripts/golden/golden_dump.js` přidán **trvalý fixture `single_selflife_*`** (drawn==life dosud nebyl pokryt). Golden diff: změněny **jen 2 selflife klíče, ostatních 14 builderů byte-identických** (nulová kolaterál). Seed-and-assert: runa už není 2×, citovaná věta pryč, `DRAWN` blok + gates + ending zůstaly; probe bez area/seeking → fantomová čočka pryč.
- **Zbytek (do dalšího commitu):** když area/seeking JSOU, `_priorityContext` pořád říká „let the life-rune lens recede", ačkoli čočka neexistuje — týká se i všech 4 spreadů (life ∈ tažené runy). Řeší commit se spready (D4).
- **Affected doc(s):** RUNAR_EVAL_LOG.md (naměřená čísla + tag v1.3)
- **Reversibility:** easy (revert commitu; `lifeRuneNote` je v gitu).

---

## 2026-08-08 — Životní runa se v čtení jmenuje JEDNOU a prompt nemluví o čočce, která tam není

- **Typ:** chování čtení (prompt) — 4 spready + single
- **Co se změnilo:** (a) **D4:** všechny 4 spready psaly `LífsRúna: X` do kontextu i tehdy, když ta runa byla mezi taženými — a tam ji position-blok jmenoval znovu. Teď se kontextový řádek pošle jen tehdy, když životní runa **skutečně dělá čočku** (nebyla tažena). (b) **Fantomová čočka:** `_priorityContext` říkal „nech životní-runovou čočku ustoupit" i v promptech, kde žádná čočka není. Klauzule je teď podmíněná (`lensOn`). (c) Pravidlo „byla životní runa tažena?" má **jedno místo** — `_lifeWasDrawn`, sdílí ho `_lensContext` i buildery (§18.1), aby si nikdy neodporovaly.
- **Proč:** táž třída defektu jako self-reference (v1.3): prompt upozorňuje model zpět na životní runu, i když má ustoupit. **Změřeno na golden fixtures: fantom byl ve 3 ze 4 případů** — včetně `single_noq`, tedy uživatele, který **životní runu vůbec nemá** (nezadal datum narození), a přesto se modelu říkalo, ať nechá „čočku" ustoupit. Handoff (CODE-reader) hlásil jen Kříž a jen D4; audit ukázal, že D4 je ve **všech 4** spreadech a fantom sahá i mimo ně.
- **Ověřeno (§18.3 + §19.1):** golden diff = změněno 12 klíčů (4 spready ×2 jazyky + `single_noq` + `single_selflife`); **kontrolní případ `single_*`, kde čočka legitimně existuje, zůstal byte-identický**. Seed-and-assert 14/14: fantom pryč ve všech třech bezčočkových případech, runa dál v position-bloku, tie-breaker nezmizel, u reálné čočky klauzule ZŮSTALA.
- **Nezměněno vědomě:** IS věta tie-breakeru se nepřepisovala — `E001` (nerozparsovatelná) má **i původní shipnutá verze**, takže tohle není regrese; přepis = vlastní tag + golden → `RUNAR_BACKLOG.md`.
- **Affected doc(s):** RUNAR_BACKLOG.md (E001 + rozdíl Kříže), RUNAR_EVAL_LOG.md (jede v tagu v1.3)
- **Reversibility:** easy (revert commitu).

---

## 2026-08-08 — Life-rune prompt: pryč dva stylové vzory, které porušovaly vlastní gate

- **Typ:** chování čtení (prompt) — životní runa, IS
- **Co se změnilo:** z `buildLifeRunePromptIS` smazán blok „Stíllíkan — læra af tóni, ekki nota beint" se dvěma vzorovými větami. `buildLifeRunePromptEN` žádný takový blok nemá → smazáním se navíc **srovnala asymetrie** mezi jazyky.
- **Proč (měřeno na reálném promptu, ne odhadem):** týž prompt obsahuje `_noColdRead` (dispečer ho přidává, `:757`) — a hned nad ním dva vzory, které ten zákaz **předvádějí porušený**: „…orkan sem er **þegar** á leið" (energie, která *už* je na cestě) a „**Rúnirnar sjá hvað þú ert að ganga í gegnum**" (runy vidí, čím procházíš = přímé tvrzení o vnitřku tazatele). Navíc byly uvozené jako „uč se z tónu" — **demonstrace je silnější instrukce než zákaz**. Táž třída defektu jako „already/þegar" (v1.2) a „the trunk speaks of itself" (v1.3): vzor v promptu se kopíruje. Ironií komentář o pár řádků výš (`:748`) sám říká, že životní runa je *„čtení nejvíc vystavené cold readingu"*.
- **Ověřeno (§18.3 + §19.1):** do golden harness přidány **4 nové klíče** (`liferune_*` + `liferune_prem_*`, IS+EN) — životní runa **nebyla vůbec pokrytá**, proto v ní defekt přežil. Golden diff: změněny **jen 2 IS klíče**, ostatních 18 builderů byte-identických. Obsah čtení (HLUTI 1+2), gate i zbytek pravidel zachovány.
- **Pozor na slepé počítání tokenů:** v promptu zbylo jedno „þegar" — ale je to **spojka „když"** („hvað var að gerast í landinu **þegar** Anna kom til sögunnar"), ne cold-readové „už". Jiný význam téhož slova → není to únik. → [[sanity-check-measurements]]
- **OPRAVA (týž den, měřeno):** původně tu stálo, že IS životní runa teď nemá žádný tónový vzor a Cowork by musel napsat náhradu. **Není to pravda — má čtyři.** Výklad životní runy posílá i **system prompt** (`runar-tree.js:613` → `buildSysPrompt`), a v něm je `VOICE_PROFILES.focused.is` se čtyřmi ověřenými vzorovými větami („Hvernig setning á að landa — fjórar ólíkar gerðir", v1.2a). Změřeno na sestaveném payloadu (IS 7 370 znaků): 4 vzory ✓ · no-cold-read ✓ · describe-rule ✓ · IS gramatický blok ✓ · smazané vadné vzory pryč ✓; proxy `baseSystem` pouze podává dál (dynamicContext vypnutý). **Smazané vzory tedy byly navíc i vadné — žádná náhradní copy se neobjednává.**
- **Dopad na čtení (změřeno, ne odhad):** v celé DB existují **2 výklady životní runy** (1 IS, 1 EN) — režim nemá provoz. Ten jediný IS vznikl ještě **se** vzory a **nežádnou jejich formulaci nezkopíroval** („Þú stendur" / „stendur á mörkum" / „Rúnirnar sjá" / „orkan sem er" = 0×); jeho 4× „þegar" jsou **všechna spojka „když"**, ne cold-readové „už". Odstranění tedy sundalo **riziko**, ne fungujucí věc. Limit poctivě: n=1 na jazyk → skutečná kontrola je další IS výklad. → [[measure-dont-eyeball]]
- **Affected doc(s):** RUNAR_EVAL_LOG.md
- **Reversibility:** easy (revert commitu).

---

## 2026-08-08 — Export reálných čtení k evalu jde MIMO repo (repo je veřejné)

- **Typ:** privacy / nástroj (Cowork si vyžádal feed testerských čtení; owner rozhodl umístění)
- **Co se změnilo:** nový `scripts/utils/export_readings.js` — jedna dávka = JSONL + `.meta.json` (system prompt, sha, verze 1×). Default cíl **`~/runar-eval/tester-<datum>.jsonl`**, tedy **mimo git**. Skript **odmítne zapsat kamkoli do repa** (i do podadresáře). Pseudonymní user-key (`md5(user_id)` zkrácené, stabilní napříč dávkami), `analytics_opt_out = true` se **neexportuje**, `question` se neexportuje (nikdo si ho nevyžádal — minimalizace).
- **Proč:** Cowork navrhl `docs/inbox/` s odkazem na „už ověřený mechanismus". **Ten precedens ale neplatí:** `probe-self-life.jsonl` byla **syntetická** data z `gen_batch` (vymyšlená „Anna"), zatímco `readings` je **osobní údaj** (RUNAR_PRIVACY.md). A **repo `Runar25/Runar-admin` je VEŘEJNÉ** (ověřeno přes GitHub API: `private:false`) → commit by znamenal zveřejnit cizí čtení i s `area`/`seeking` na internetu, proti privacy §4 (opt-out), §5 (nikdy osobní čtení mimo EU) a celé pseudonymizační bázi. Owner zvolil variantu „mimo repo"; Cowork si soubor vytáhne přes device_bash, smyčka zůstává stejná.
- **Odpovědi na Coworkovy otázky (změřeno na schématu, netvrzeno):** `angle_idx`/`angle` se u reálných čtení **nepersistují** — v `readings` takové sloupce nejsou → angle-korelace jde jen přes `gen_batch`. Stabilní user-key **ano** (`readings.user_id`), `is_tester` **ano** (`user_profiles`, join), `is_admin` v DB **není** (plyne z `ADMIN_EMAILS` v configu proti `auth.users.email`), samostatný sloupec `spread` **není** (odvozuje se z `rune_name`, jako to dělá strom).
- **Ověřeno (§19):** ostrý běh na produkční DB — 271 čtení / 3 uživatelé; ve výstupu **žádný UUID ani e-mail**; `runes[]`, spready i follow-up sedí. Pojistka proti zápisu do repa otestována (relativní cesta i podadresář → odmítnuto, exit 1). Chyba chycená sanity kontrolou: `const RUNES` ve vm kontextu **není** na sandbox objektu → `runes[]` vycházelo prázdné u 271/271; čte se teď zevnitř kontextu a skript při prázdné mapě glyfů rovnou umře. → [[sanity-check-measurements]]
- **Affected doc(s):** — (nástroj + tento záznam; pravidla ochrany osobních údajů se nemění, jen se dodržují)
- **Reversibility:** easy (skript smazat; nic se nepublikovalo).

---

## 2026-08-08 — Obraznost klíčovaná runou (v1.4): sezónu řeší VÝBĚR, ne další zákaz

- **Typ:** chování čtení (obraznost) — owner rozhodl osu i pravidlo pro spready
- **Co se změnilo:** vedle `SEASON_POOLS` (sezónní, 133 obrazů) přibyl `RUNE_IMAGES_IS` — **67 Coworkových obrazů klíčovaných RUNOU** (50 přírodních + 17 lidských/domácích, ty plní „víc domén" z v1.2b). Padne-li runa, která má vlastní obraz **vhodný do aktuální části roku**, použije se on; jinak jede sezónní pool jako dosud. Věta kolem obrazu je **doslova ta nasazená** — mění se jen obraz (§18.1, jedna formulace).
- **Proč tak, a ne jinak (KUKY 2026-08-08):** owner: *„spíš aby převládala sezóna … zákazy nejsou to, kterým směrem bychom měli jít."* Proto sezónnost **nehlídá nové pravidlo v promptu, ale výběr**: obraz smí soutěžit jen tehdy, když sedí do aktuální části roku, takže srpnový obraz se v lednu **vůbec nenabídne** a není o čem modelu psát zákaz. Coworkovy tagy `[bright]/[cold]/[any]` jsou proto čteny jako **sezónní vhodnost** (světlá půlka / tmavá půlka / celý rok), NE jako dnešní osa `bright/cold`, která znamená valenci runy — kdyby se to smíchalo, teplá runa v lednu by vytáhla letní obraz.
- **Spready:** obraz určuje **náhodně vylosovaná runa z tažených** (owner), ne první pozice — jinak by obraz systémově seděl jen k jednomu slotu výkladu.
- **Ověřeno (§18.3 + §19.1):** golden — změněno **8 IS builderů**, všech **12 ostatních (celé EN + obě life-rune) byte-identických**. Sezónní pravidlo protlačeno napříč buckety: Fehu v zimě nenabídne srpnové bobule · Hagalaz v létě nemá kandidáta → fallback · Sowilo v lednu → fallback · Hagalaz v zimě a Sowilo v létě kandidáty mají. IS všech 67 obrazů přes `is-grammar-qa`: 4 flagy = doložené false-pos (`móann`, `urðina`, `skíman`, `garnið`).
- **Jedna oprava obsahu (§19.2):** Ehwaz „Hestarnir tveir fylgja hvor öðrum upp á fjall." byl **E001** (nerozparsovatelný) → „**Hestarnir tveir fylgjast að upp fjallið.**" — parsuje čistě a `fylgjast að` je doložená kolokace, jejíž korpusový příklad (*„þau hafa fylgst að í gegnum mest allt lífið"*) nese přesně ten Ehwaz význam.
- **Vědomé omezení:** obrazy jsou **jen islandsky** — Cowork EN verze nedodal a CODE si obraznost nevymýšlí (§2 / [[copy-always-in-runar-voice]]). EN čtení proto zůstávají na sezónním poolu; efekt v1.4 se ukáže **jen v IS dávkách**. Pokrytí ~2–3 obrazy na runu (Coworkův vlastní cíl je 5–8) → u často opakované runy se bude opakovat; druhá dávka je vítaná.
- **Affected doc(s):** RUNAR_EVAL_LOG.md
- **Reversibility:** easy (revert commitu; sezónní pool zůstal nedotčený).
---

## 2026-08-09 — Úklid promptu: dvě duplicity a jeden rozpor ven (T1 + T3 z kritiky)

- **Typ:** chování čtení (prompt) — úklid, ne nová funkce
- **Proč teď:** KUKY 2026-08-09: *„nerad bych rozbíjel něco co funguje, ale chci se zaměřit na ty chyby které jsou viditelné, duplicity a čistotu… každou změnu musí být možné zvrátit."* Kritika z 2026-08-06 tyhle body označila jako **první v pořadí** (nejbezpečnější signál) a tři dny ležely.
- **Tři samostatné commity, aby šel každý vrátit zvlášť** (`git revert <hash>`):
  1. **T1a — „studená runa v létě" bylo na dvou místech.** Docházelo modelu v jednom čtení dvakrát: ve `VOICE_PROFILES.focused` (system prompt = slabá páka) a v `_seasonalImagery` (reading prompt = silná). Zůstala ta silná. Změřeno na sestaveném promptu: **2 → 1 výskyt**, EN i IS.
  2. **T1b — otázka tazatele stála v promptu doslova dvakrát.** Kontextová hlavička `QUESTION: "…"` a hned pod ní `qBranch` („Open with X answering: …"). `qBranch` ji nese sám → hlavička byla vždy nadbytečná; s ní odešlo i mrtvé pole `Q` z obou `RP_SINGLE` packů. **Jen single** — spready `qBranch` nemají (ověřeno).
  3. **T3 — úhel č. 8 „životní runa mluví první" vyřazen.** Byl vadný ve **dvou** režimech: když čočka je, přímo si odporují (*„mluv jí první"* × `_lensContext`: *„never name or explain it"*); když uživatel životní runu nemá, odkazoval na runu, která v promptu vůbec nestojí (fantom — táž třída jako fantomová čočka, opravená 2026-08-08). Pool 8 → 7 úhlů, oba jazyky. Důvod je zapsaný přímo u poolu, ať ho nikdo nevrátí bez kontextu.
- **Ověřeno (§18.3):** golden u každého kroku zvlášť. T1b: 6 single klíčů, **spready byte-identické**, otázka u spreadů zůstává. T3: 8 single klíčů (úhel jede jen u single), **spready + system prompt + life-rune identické**. Smoke 24/24 u všech tří.
- **Vedlejší nález — harness měl slepou skvrnu:** golden dumpoval jen reading buildery, takže změna voice profilu (system prompt) prošla jako „0 změn", přestože mění **každý** prompt. Doplněno `system_is`/`system_en` (22 klíčů). Bez toho by T1a nešlo poctivě ověřit.
- **Bez bumpu tagu:** jde o odstranění duplicity a rozporu, ne o novou páku; jede ve v1.4. Kdyby se ukázala regrese, `git revert` vrátí kterýkoli krok samostatně.
- **Affected doc(s):** RUNAR_EVAL_LOG.md
- **Reversibility:** easy — tři nezávislé commity, každý revertovatelný sám.

---

## 2026-08-09 — T4: vzhled Rúnara přestěhován do DESIGN, „posbírej kontext" ven z promptu

- **Typ:** systémový prompt — úklid pozůstatků z doby vzniku appky (KUKY: *„tyhle všechny věci jsou pozůstatky vzniku téhle appky, proto děláme úklid"*)
- **T4a — vzhled Rúnara PŘESUNUT, ne smazán.** Z `DEF_CHAR.identity` (EN i IS) odešel odstavec o zapletených vlasech, rouchu a obsidiánovém přívěsku. Byl to **popis postavy, kterou nikdo nikdy neuvidí** — výstup je text a hlas, model Rúnara nekreslí; jelo to do promptu každého čtení nadarmo. Vzhled je ale 📜 **kánon**, takže dostal domov v `RUNAR_DESIGN.md` → „Kdo je Rúnar / Jak vypadá", i s poznámkou proč se přestěhoval. Zůstává první odstavec identity — **kdo Rúnar je**.
- **T4b — PURPOSE „napřed posbírá kontext" VEN.** Věta *„Before giving a reading, he naturally gathers context: the person's name, date of birth, area of life…"* popisovala **konverzačního** Rúnara, který se doptává. Kontext ale sebral formulář a je **vložený v promptu** (`PERSON`, `LIFE RUNE`, `AREA`, `SEEKING`) — instrukce tedy zadávala hotovou věc a **sváděla model ptát se tazatele**, což jednorázové čtení dělat nesmí. Pozůstatek dřívějšího návrhu, kdy měl být Rúnar chat. Zůstává první věta — **k čemu tu je**.
- **Ověřeno (§18.3):** golden — změněny **jen `system_is`/`system_en`**, všechny reading buildery byte-identické. **EN 756 → 670 slov (−86), IS 883 → 806 (−77).** Kdo Rúnar je, k čemu tu je i celý blok zákazů (`never`) zůstaly. Bez bumpu tagu (úklid, ne páka); poctivě: system prompt je slabá páka → **čekej nulovou změnu kvality**, cena je přehlednost.
- **Pozn. k ověřitelnosti:** tohle by bez dnešního doplnění `system_*` do golden harnessu prošlo jako „0 změn" — harness dumpoval jen reading buildery.
- **Affected doc(s):** RUNAR_DESIGN.md (vzhled dostal domov), RUNAR_EVAL_LOG.md
- **Reversibility:** easy — `git revert` vrátí prompt i doc naráz.

---

## 2026-08-09 — `applyISCorrections` ODSTRANĚN: vypnutá funkce, kterou kód pořád volal na 5 místech

- **Typ:** úklid mrtvého kódu (bez změny chování)
- **Scope:** tune
- **Co se změnilo:** smazána funkce `applyISCorrections` (`v2/runar-character.js`), flag `CORRECTIONS_POSTPROCESS` (`v2/runar-config.js`) a **5 živých volání** — `v2/runar-gathering.js`, `v2/runar-reading.js` (3×, jedno z nich byla odpověď Ask Rúnar), `v2/runar-tree.js`. Volání nahrazeno přímým přiřazením.
- **Proč:** funkce byla vypnutá od 2026-07-10 (vracela vstup beze změny), ale volala se dál. Kód se tím dal číst za pravdu: `text = applyISCorrections(text, lang, corrections)` říká „tady se aplikují korekce" — a neaplikovaly se. Owner si toho všiml na Ask odpovědi a řekl „oprav to". Pravidlo „žádná 4. vrstva" tím nezaniká, jen se přestěhovalo tam, kam patří: **CLAUDE.md §2 je jeho jediný domov** (§20 — dosud žilo jako pravidlo + mrtvá funkce + flag + test, čtyři místa o jedné věci).
- **Ověřeno:** golden dump 22 klíčů **PŘED/PO = prázdný diff** (mrtvý kód → prompt se nezměnil, proto se NEbumpuje `RUNAR_PROMPT_VERSION`) · `node --check` na 6 souborech · smoke **24/24**. Kontrakt ⑥ (`golden_contracts.js`) dál testuje **živou** cestu (DB řádek → `normalizeCorrections` → `getCorrPrompt` → replacement přežil do promptu, žádné „undefined"); zmizela jen assertion, že vypnutý post-processor je no-op.
- **Vedlejší nález (opraveno tady):** `check-docs.py` lintoval i `_cowork_snap/` — gitignored snapshot repa, který se přepíše při dalším snapu, takže „oprava" v něm nemá kde přežít. Přidán do `SKIP_DIRS`. Ověřeno protipříkladem (podstrčený mrtvý pojem linter dál chytí — nezhasl tím, že mu ubyla plocha).
- **Affected doc(s):** `CLAUDE.md` (§2 + seznam souborů + §19.1), `RUNAR_DESIGN.md`, `RUNAR_SEGMENTATION_SPEC.md`, `memory/working-style.md`
- **Reversibility:** easy — jeden `git revert`; chování se nemění, takže revert je bez rizika.

---

## 2026-08-09 — Ask Rúnar = POUZE Premium, a server to teď hlídá (dosud jen klient)

- **Typ:** rozhodnutí (ruší návrh z 08-06) + bezpečnostní oprava
- **Scope:** tune
- **Rozhodnutí ownera:** *„rune seeker by vůbec neměl mít přístup k ASK Rúnar. To má jen Premium."* Ruší návrh z 2026-08-06 (Ask jako **teaser** pro rune_seeker + standard: vidět, ale nemít). Teaser se nestaví — položka v `RUNAR_BACKLOG.md` uzavřena jako ZRUŠENO.
- **Co se našlo při ověřování:** `TIERS.*.ask` bylo nastavené správně (jen `premium: true`), ale **gate byl pouze na klientovi** (`canAsk`, `v2/runar-reading.js`). `supabase/functions/claude-proxy/index.ts` se na tier u `mode:'ask'` **neptal vůbec**. Dopad: (a) **standard** dostal follow-up **zdarma** — `legitAsk` ho dělá cap-exempt a odečtová větev pro `rune_seeker` na něj nesedí, takže neproběhla žádná kontrola ani odpočet; (b) **rune_seeker** ho dostal za kredit nebo za své jedno čtení zdarma — tier, který se k featuře nesmí dostat vůbec. Skrytý input není brána.
- **Co se změnilo:** do claude-proxy přidán entitlement gate `mode === "ask" && userTier !== "premium"` → **403**, umístěný **před** monthly cap i před odečtovou větev, tedy před jakýkoli náklad na Claude. Hláška je neutrální („The runes are quiet…"), stejná posture jako ostatní brány — neprozrazuje tier. Admin projde, protože `isAdmin` výš nastaví `userTier='premium'`.
- **Ověřeno / NEOVĚŘENO:** gate je čtený v kódu a umístěný před náklad; **běh proti nasazené funkci ověřený NENÍ** — edge funkci Code nedeployuje. → **Owner musí nasadit claude-proxy**, jinak platí dál jen klientský gate.
- **Zbývá (mimo tuto opravu):** `mode:'resave'` s `kind:'ask'` dovolí zapsat text do `follow_up` **vlastního** čtení bez volání Claude. Není to přístup k featuře (nic se negeneruje) ani cizí data, proto se neřeší tady — ale je to jediná další cesta, jak se v žurnálu objeví „ask".
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy — gate je jeden `if`; revert vrátí předchozí (děravý) stav.

---

## 2026-08-09 — Ask Rúnar: teaser pro ty, kdo na něj nedosáhnou (vidět ano, použít ne)

- **Typ:** feature + oprava mého špatného čtení předchozího rozhodnutí
- **Scope:** tune
- **Rozhodnutí ownera:** *„ASK RÚNAR má být teaser pro ty, co ho nemůžou použít!"* Spolu s 08-06 (*„měl by vidět tuhle featuru, ale neměl by mít přístup"*) a s dnešním *„rune seeker by vůbec neměl mít přístup"* to dává **jedno konzistentní zadání: vidět ano, použít ne.** Zápis z dnešního rána, který uzavřel teaser jako ZRUŠENÝ, byl **moje chyba** — owner rušil *přístup*, ne *viditelnost*. Opraveno v `RUNAR_BACKLOG.md`.
- **Co se změnilo:** přihlášený bez `TIERS[tier].ask` vidí blok Ask celý — štítek, pole i tlačítko — ale inertní (`disabled`), plus jedna řádka `ask_teaser`, která jmenuje tier **z configu** (§8/§15). Nový `_refreshAskTeaser()` v `v2/runar-reading.js`; `updateUIText()` (`v2/runar-app.js`) ho volá, protože řádka nese tier **i jazyk** a musí přežít přepnutí jazyka (§13/§14 — stavová logika zůstala v reading.js).
- **Co se vědomě NEudělalo:** (a) **žádné CTA tlačítko** — v readeru dnes neexistuje cíl, kam by upgrade přihlášeného vedl (`upgrade-gate-btn` nemá handler), takže by vedlo nikam; dodržen domácí tvar „zamčená featura = věta, ne tlačítko" (`gathering_upgrade`). (b) **visitor teaser nedostane** — jeho další krok je registrace, ne Premium; dvě různá CTA na jedné obrazovce si překážejí.
- **Vizuál se nevymýšlel:** ztlumení dělá už existující `.ask-btn:disabled` (opacity 0.35, not-allowed); přibyl jen protějšek `.ask-input:disabled` a `.ask-teaser` v registru `.ask-lbl`. → [[match-existing-visual-first]]
- **IS copy vymyšlena, ne přeložena (§2), a ověřena nástrojem:** GreynirCorrect 0 flagů. Původní znění stálo na vazbě `eiga ósagt`, kterou **nešlo doložit** → zahozena ve prospěch doložené `eiga eftir <þf>` (*„eiga eftir tvo kafla"*, Íslensk nútímamálsorðabók). Doložené místo chytrého.
- **Ověřeno v prohlížeči, ne odvozeno** (5 stavů: visitor / rune_seeker EN+IS / standard / premium): blok skrytý jen visitorovi, teaser jen neoprávněným, premium beze změny. Obcházka klienta (`disabled` zrušen, `_askUsed` vynulován) → **0 volání proxy** u rune_seekera i standardu, **1 u premia** (kontrolní případ — bez něj by test nedokazoval nic). Dva falešné poplachy cestou: `opacity 0.35` u premia byl artefakt (bez kompozice snímků nedoběhne `transition`), a první běh testu neprokázal nic, protože `askRunar` padal dřív na prázdném textu čtení. → [[sanity-check-measurements]]
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy — `git revert`; server-side brána je nezávislá a zůstává i po revertu UI.

---

## 2026-08-09 — Úhly čtení [0] a [1] míří na PROJEV, ne na vlastnost runy (+ golden přestal být slepý)

- **Typ:** změna promptu (Cowork obsah) + oprava měřicího harnessu
- **Scope:** tune
- **Co se změnilo:** `READING_ANGLES` / `_IS` [0] a [1] (`v2/runar-utils.js`). Původní znění se ptalo na **vlastnost runy** („what it offers / demands") → model odpovídal definicí. Nové míří na **projev v životě leitanda**, stejně jako úhly, které definice nevyrábějí (land / body / timing). Obsah = Cowork handoff proti `9b54cf8` (ověřeno jako předek HEAD; na `runar-utils.js` od té doby nikdo nesáhl).
- **Dvě odchylky od doslovného znění handoffu, obě ověřené nástrojem:**
  - **EN[0]** — vypuštěno „already". Úhel by přímo zadával cold-read pohyb, proti kterému stojí `_noColdRead`, a nasazoval modelu přesně to slovo, které měříme (baseline EN 32 %). „already … right now" je navíc redundantní.
  - **IS[0]** — `liggur á` → `hvílir á`. `is-vazba.py` ukázal, že `liggja á` je obsazené idiomem naléhavosti: `<mér> liggur á` = „spěchám", `<henni> liggur **lífið á**` = „jde jí o život" — a Coworkova věta zněla *„hvar hann liggur … á lífi leitandans"*, tedy přesně do toho idiomu. `hvíla á` je doložené pro abstraktní tíhu spočívající na něčem (*„það hvílir bölvun á þessum stað"*). **BÍN + GreynirCorrect tohle chytit nemohou** — dávají tvar a gramatiku, ne vazbu; proto je `is-vazba.py` vrstva nad nimi (§2). → [[is-vazba-check]]
  - IS[1] beze změny; `biðja` + eignarfall potvrzeno, takže Coworkovo `hvers það biður` sedí.
- **Golden harness byl na tuhle změnu SLEPÝ** a je to opraveno: `Math.random` je v `scripts/golden/golden_dump.js` připnutá na 0.5, takže se vždy vybral úhel [3] — změna [0]/[1] by prošla jako „0 změn" (§19.2 tiché zelené). Přibyl klíč `angles_<lang>`, který dumpuje **celý pool**. Ověřeno přímým čtením poolu uvnitř vm kontextu (7 úhlů v obou jazycích, 0 duplicit, 0 zbytků „already"/„þegar"/„liggur á").
- **NEZMĚŘENO:** dopad na výstup (baseline: EN otevřeno definicí 28 %, IS 0 %) — vyžaduje probe dávku, tedy platný eval token. Metoda i baseline → `RUNAR_EVAL_LOG.md`.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy — čtyři řetězce v jednom poli; `git revert`.
---

## 2026-08-09 — [tree] Graduant může být pramen (verze B, přepínač) — ruší 2026-08-07

- **Typ:** intent + implementation (lab)
- **Co se změnilo:** 7. 8. jsme rozhodli, že *„zrcadlový podkořen se NETVOŘÍ — graduace je událost nad zemí"*. KUKY 9. 8.: 2./3. dominantní větev má být **robustnější, ideálně vlastní pramen až do kořene**. Postaveno jako **verze B za přepínačem `gradStrand` (výchozí 0 = dnešní stav)**, aby šlo obojí porovnat okem.
- **Proč:** graduant je runa jako každá jiná — dát jí pramen + kořen model **zpřesní** směrem k zákonu „1 pramen = 1 runa", ne rozvolní. KUKY: *„potřebuju to vidět"* → přepínač, ne výměna.
- **Zvolena varianta B (zůstává na rodiči), ne A (odejde z kmene):** A by z graduanta udělala 10./11. hlavní větev a zabila hierarchii „dominanta a její pobočka" (F2). B ji drží.
- **Affected doc(s):** RUNAR_TREE.md §5
- **Reality note:** `build_crown_composer.py` — `graduatesFor()` (jeden zdroj pravdy pro výběr graduantů) + `buildRootFor()` (jeden zdroj pravdy pro kořen, sdílí ho hlavní větev i graduant) + předpočet pramenů před `buildTrunk`. `runar-trunk.js` — tři **nepovinné** knoflíky `laneOrder` / `bornOrder` / `strandMin`; bez nich bit po bitu shodný výstup (5 733 bodů, 8 sad parametrů, rozdíl 0,000000 px). Ověřeno také: kořen po refaktoru do funkce bod po bodu stejný; spojka končí **přesně** v místě odlepení (0,0000 px); žádná runa nemá dva prameny; 19 ≤ 25. V prohlížeči na živém logu (2 290 čtení): prameny 9 → 19, kořeny 109 → 123, 0 chyb ve všech polohách posuvníků.
- **Dva nálezy modelu, které to odhalilo:** (1) táž runa graduuje na obou větvích téhož elementu → bez ošetření 27 pramenů u 25 run; (2) věk pramene se odvozuje z pořadí, takže pramen přidaný na konec má záporný věk a **vůbec nevznikne**.
- **Zálohováno:** `v2/tree-snapshots/crown-F10-pre-gradstrand-2026-08-09/` (builder je untracked — git by ho nevrátil).
- **Reversibility:** easy (přepínač na 0 = přesně dnešní stav; snapshot pro úplný návrat)

---

## 2026-08-10 — Čtení si nově pamatuje, co si vylosovalo (`readings.prompt_draws`)

- **Typ:** nové perzistované pole + SQL migrace (owner pouští)
- **Scope:** tune
- **Rozhodnutí ownera:** *„teď už budeme měřit jen na základě reálných čtení testerů."* Správný směr, ale narážel na tvrdé omezení: `readings` **nepersistovala ani jeden z pěti losů promptu**, takže u reálného čtení nešlo říct, kterým úhlem přišlo ani který obraz dostalo. Měřit z produkce by tím pádem odpovídalo na „jak čtení vypadají", ne na „která páka za to může". A zpětně to dodělat nejde — proto teď, ne až se ukáže, že to chybí.
- **Co se změnilo:** nový detektor `_promptDraws(prompt, lang)` v `v2/runar-utils.js` čte losy **zpětně z hotového promptu** (úhel · obraz · tvar konce · umístění jména). Klient je přikládá k journalu (`v2/runar-reading.js`, single i spread), proxy je ukládá do `readings.prompt_draws jsonb`, exportér je vydává jako `draws` a `measure_readings --balance` z nich staví rozložení.
- **Proč zpětné čtení a ne zápis z builderů:** builderů se to nedotkne, takže **výstup modelu je bit po bitu stejný** — golden dump PŘED/PO = prázdný diff. Jakákoli varianta se sáhnutím do builderů by musela projít §18.3 a nesla by riziko změny čtení kvůli měření.
- **Jeden detektor, ne dva (§20):** `gen_batch.js` měl vlastní `detectAngle`; nahrazen sdíleným `_promptDraws`. Dva detektory by se rozešly a probe dávka by měřila něco jiného než produkce.
- **Ověřeno proti nezávislé pravdě, ne odhadem:** detektor souhlasí s úhlem, který si `gen_batch` zapsal sám, na **50/50** promptech (EN i IS); obraz a konec nalezeny ve všech 50. Umístění jména: 60 promptů se skutečným jménem → všechny 4 varianty detekovány, „jméno vynecháno" ve 32/60 = 53 % (návrh říká ~55 %). Na `null`, `''`, čísle a objektu detektor **nevyhodí výjimku** — visí na cestě generování čtení, takže tam pád nesmí být. Čtecí cesta ověřena na obou tvarech dávky (produkční s `draws` bez promptu · probe s promptem) včetně řádků bez `draws`, které se hlásí jako nezapočítané, ne jako nula.
- **⚠️ POŘADÍ NASAZENÍ (jinak se čtení přestanou ukládat):** 1. owner pustí `sql/2026-08-10_readings_prompt_draws.sql` · 2. teprve pak `supabase functions deploy claude-proxy`. Klient smí `draws` posílat i dřív — proxy neznámé pole v journalu ignoruje. Do doby deploye se losy neukládají.
- **Rámec měření (KUKY tentýž den):** *„nejde nám o to zbavit se například `already` úplně. To byla chyba a nedorozumění. Chceme mít čtení vyvážená. Nejdeme hardcore zákaz na 0."* Losy jsou páky na **rozložení**, ne zákazy; `--balance` je proto vypisuje jako rozdělení a sám hlásí, když na možnost připadá méně než 5 pozorování.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy pro kód (`git revert`; prompt se nemění). Sloupec je aditivní a nullable — když se nechá, nikomu nevadí; zahozením se ztratí jen záznam losů.

---

## 2026-08-10 — Eval export: vždy vše, jeden přepisovaný soubor

- **Typ:** implementation (tooling konvence)
- **Scope:** tune
- **Co se změnilo:** `export_readings.js` default = VŽDY všechna čtení (kromě `analytics_opt_out`) do JEDNOHO fixního souboru `~/runar-eval/readings.jsonl` (+ `.meta.json`), který se při každém běhu PŘEPÍŠE. Zrušen datovaný `tester-<datum>.jsonl` i nepoužitý `stamp()`.
- **Proč:** KUKY 2026-08-10 — Cowork ať čte JEDNU stabilní cestu s aktuálním plným datasetem, ne aby honil datované soubory. Historie se neztrácí: každý řádek nese `ts` + `prompt_version`, kohorty se filtrují uvnitř souboru.
- **Affected doc(s):** `scripts/utils/export_readings.js`, tento záznam.
- **Reality note:** Mimo repo (PII, RUNAR_PRIVACY.md); Cowork čte přes device_bash. Spouštět z rootu repa (`node scripts/utils/export_readings.js`) — supabase CLI hledá `supabase/.temp` v cwd. Staré `~/runar-eval/tester-*.jsonl` jsou redundantní (obsah je v `readings.jsonl`), lze smazat.
- **Reversibility:** easy (vrátit datovaný default).

---

## 2026-08-10 — EN obrazy klíčované runou (v1.6): rune-keyed výběr běžel jen v islandštině

- **Typ:** oprava vady + obsah od Coworku (81 EN obrazů)
- **Scope:** tune
- **Co se našlo:** živé EN čtení Raidho — runy cesty — dostalo obraz *„sun on the green turf roof of an old farmhouse"*. Owner: *„mluví o cestě a skočí na střechu."* Nešlo o smůlu při losování: rune-keyed blok v `_seasonalImagery` byl uzavřený v `if (lang === 'is')`, takže **celá anglická větev** padala na `SEASON_POOLS`, které znají jen sezónu, ne runu. Od zavedení obrazů klíčovaných runou (v1.4) tedy EN nikdy ani jeden nedostalo.
- **Co se změnilo:** řádek pole se rozšířil na `[runa, tag, IS, EN]` a pole se přejmenovalo `RUNE_IMAGES_IS` → **`RUNE_IMAGES`**. Rune-keyed výběr platí pro oba jazyky; mění se jen **zdrojový sloupec**, výběr kandidátů (`_runeImageCandidates`), sezónní filtr i sáček proti opakování zůstávají beze změny. `RUNAR_PROMPT_VERSION` → **v1.6**.
- **Proč jeden zdroj a ne `RUNE_IMAGES_EN` vedle (§18):** dvě paralelní pole by se musela ručně držet ve stejném pořadí. Přesně z toho tvaru vznikl měsíc oprav u IS/EN builderů. Jeden řádek nese obě řeči, takže se nemají jak rozejít.
- **Ověřeno:**
  - **Opsání tabulky proti živému poolu: 81/81 trojic `runa|tag|IS` bajt po bajtu.** Coworkův handoff nesl IS sloupec vedle EN právě proto — je to kontrolní součet mého přepisu, ne dekorace. Kdyby seděla jen délka, o věrnosti EN sloupce by to neříkalo nic.
  - **Golden (§18.3): 8 změněných klíčů, všechny EN, IS 0.** Změna je jediná řádka — ta s obrazem. Přesně zamýšlený rozsah.
  - **Pokrytí 150/150** (25 run × 6 sezón): každá runa má kandidáta v každé sezóně, takže se na starý slepý `SEASON_POOLS` nespadne vůbec. Vada je zavřená celá, ne z části.
  - EN sanity dle handoffu: každý obraz končí tečkou, žádné islandské písmeno (= nic nepřeloženého), 0 duplicit, apostrofy přežily (§1).
- **NEZMĚŘENO:** jak to čtou lidé. Rune-fit EN scén je editorský soud Coworku, převzatý z už odsouhlasených IS scén — ukáže se až na živých čteních.
- **Affected doc(s):** mapa promptu (artifact, překreslena na v1.6 týmž tahem)
- **Reversibility:** easy — `git revert`; pole i logika jsou jedna změna.

---

## 2026-08-10 — Rúnaþula: mechanika pryč, ne jen vypnutá. A revize dvou spících pák

- **Typ:** úklid mrtvé větve + dopsání chybějícího záznamu
- **Scope:** tune
- **Zadání ownera:** *„udělej úklid. Zapiš proč vypnuté. Co mají vůbec za úkol dělat?"*

**Co ta větev dělala.** Do islandského promptu vkládala hotovou větu z `formula_is`
(`runar-runes.js`) — např. *„Raidho er rún leiðarinnar, hreyfingar og innri takts."* Měla to
být opora islandského tónu: doložená rúnaþula, kterou si Rúnar jednou vplete do čtení.
Anglický pack měl obal té věty taky, ale **data jsou jen islandská**, takže EN větev nemohla
vystřelit nikdy — byl to mrtvý obal od začátku.

- **Proč byla vypnutá (2026-08-09, měřeno):** byla to hotová **DEFINICE runy tři řádky nad
  zákazem definic** (`_describeRule`: „řekni co runa DĚLÁ, nikdy co ZNAMENÁ"), a model ji
  **opisoval doslova — 2/2 v ostrých IS čteních**. Tatáž třída jako „trunk speaks of itself"
  (15/25): citovaná věta se přenáší, ať v ní stojí cokoli.
- **Proč se teď maže, a nenechává vypnutá:** byla ponechána jako cesta zpět („`useFormula`
  na true"). Přesně tenhle tvar tento týden dojel `CORRECTIONS_POSTPROCESS` — měsíc vypnutý
  flag, jehož funkce se pořád volala na pěti místech, takže kód tvrdil něco, co nedělal.
  **Cesta zpět je `git revert`, ne vypnutá větev čekající v kódu.**
- **Co zůstává:** `formula_is` u všech 25 run zůstává jako lore. Není to jen archiv — čte ho
  `runar-yggdrasil.html`.
- **Chybějící záznam doplněn:** rozhodnutí z 08-09 mělo jen commit message, žádný datovaný
  zápis (§16). Proto je odůvodnění celé tady.
- **Ověřeno:** golden PŘED/PO = **prázdný diff** (větev nikdy nevystřelila, takže odstranění
  nemůže hnout výstupem) · 0 zbytků `useFormula`/`S.formula` v kódu · data 25/25 nedotčena.

**Revize druhé páky — a oprava mého tvrzení.** Navrhl jsem k úklidu i
`ENABLE_DYNAMIC_CONTEXT` (vrstvy A/B/C: paměť stromu, stav sezení, škála hlasu). **Byl to
špatný návrh.** Ten flag zetlelý není: má u sebe komentář, který říká co dělá, proč je vypnutý
(audit našel ~8 protichůdných tónových direktiv na placené čtení) i co ho vrátí, a
`RUNAR_BACKLOG.md` nese tytéž podmínky. Nechává se beze změny — a znovu se to sem **neopisuje**
(§20), domov je ten komentář a backlog.

**Rozdíl, který z toho plyne a stojí za pravidlo:** vypnutá páka je v pořádku, dokud u sebe
nese *co dělá · proč je vypnutá · co ji vrátí*. Chybí-li třetí bod, není to čekající páka, ale
odložené rozhodnutí — a to patří dodělat, ne skladovat. Rúnaþula třetí bod neměla.

- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy — `git revert`; výstup se nemění, takže revert je bez rizika.

---

## 2026-08-10 — `--without`: postavit čtení bez jednotlivých částí promptu (žebřík k holému promptu)

- **Typ:** nástroj (probe, mimo produkci)
- **Scope:** tune
- **Zadání ownera:** *„začínali jsme úplně s holým promptem a začali přidávat. Chtěl bych vidět, jestli některé věci nejsou zbytečné … postupně vypínat, až se dostat na raw prompt, a pak začít systematicky přidávat."*
- **Co vzniklo:** `gen_batch.js --without a,b,c` (a `--without all` · `--without list`) — 14 přepínačů pro části promptu: obraz · zákaz definic · cold-read · čočka · oblast · registr · záměr · konec · tie-breaker · ÁVARP · jméno · hlasový profil · úhel · délka. K tomu `scripts/utils/compare_readings.js A.jsonl B.jsonl`, které dvě dávky spáruje podle runy a vypíše čtení za sebou.
- **Proč mimo produkci:** přepínač jen přebije helper **v sandboxu** `gen_batch` (týž postup jako `--angle`). Produkční buildery se nemění — `git status v2/` po celé práci prázdný. Kdyby to byly flagy v `runar-character.js`, přibylo by 14 větví, které se musí udržovat a které podle historie tohohle repa zůstanou vypnuté a zetlí (dnes ráno kvůli tomu odešla rúnaþula).
- **Tvrdý důkaz místo důvěry:** u prvního čtení se postaví i **referenční** prompt s původními funkcemi a porovná se. Nezkrátilo-li vypnutí prompt, dávka se **nespustí**. Bez toho by přejmenovaný helper znamenal tiché „vypnuto" a celá dávka by pod hlavičkou „bez X" měřila plný prompt.
- **Kontrola sama musela být opravena dvakrát, a obojí je poučení:** (a) referenční prompt se stavěl **po** tom vypnutém, takže se mezi nimi znovu vylosoval úhel i obraz — rozdíl délky nebyl slot, ale šum; `--without domain` bez `--area` tak ukázal −1 znak a **prošel**, ačkoli ten slot v promptu vůbec nebyl. Obě stavby proto dostaly připnutou náhodu **i sáček obrazů**. (b) `voice` sedí v **systémovém** promptu, ne ve čtecím — porovnávalo se špatné plátno, takže by prošel vždycky. → [[sanity-check-measurements]]
- **Chování, které je záměr:** slot, který v daném čtení není (`domain` bez `--area`, `lens` bez `--life-rune`), kontrolu **neprojde** a řekne, který vstup chybí. „Vypnul jsem něco, co tam nebylo" je tiše falešný experiment.
- **Ověřeno na všech 14 přepínačích** (lifecycle, ne jen dobrý případ): každý zvlášť prokazatelně zkrátil svou plochu · `--without all` 3161 → 852 znaků čtecího promptu (zbývá kontext run, otevírací větev, závěr a JSON kontrakt) · systémový 5061 → 3390 · pět přepínačů závislých na vstupu správně zastaví, když vstup chybí. → [[guard-test-the-lifecycle]]
- **Metodická poznámka (proč přidávat, ne odebírat):** páky se překrývají — definice runy dnes potlačuje `_describeRule`, vypnutá rúnaþula i přepsané úhly. Vypínání po jedné z plného promptu proto každou ukáže jako „nic to nezměnilo" a svede k závěru, že jsou zbytečné všechny. Přidávání na holý základ tuhle past nemá.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy — dva soubory v `scripts/utils/`, produkce se nedotkly.

---

## 2026-08-12 — Životní runa = čočka JEN do závěru (v1.7). Polohou, ne dalším zákazem

- **Typ:** změna promptu (rozhodnutí owner + měřený důkaz Cowork; mechanika CODE)
- **Scope:** tune
- **Rozhodnutí ownera:** životní runa se smí projevit **jen v závěru** čtení (poslední věta / otázka). Nesmí barvit tělo. Dál se **nejmenuje**.
- **Důkaz (Cowork, v1.6 EN dávka):** ze 4 čtení `mine` s `life=Gebo` nesla **3 v těle** jazyk dávání/braní bez ohledu na taženou runu. Kontrola: 3 čtení `someone` / bez životní runy → **0×**. Není to náhoda textu — sedí to na životní runu.
- **Ověřeno, že důkaz platí i proti dnešku:** handoff byl psán proti `3bc3715`, HEAD je dál. Golden `3bc3715` vs HEAD = **bajt po bajtu shodný** (mezitím padl jen mrtvý kód rúnaþuly), takže se mezitím nic nezměnilo.

**Proč to prosakovalo (mechanika, ne náhoda).** Životní runa vstupovala **nahoře** v kontextovém bloku — u single dokonce i s klíčovými slovy, realmem a živly — a k tomu měla direktivu *„let it shape HOW you read X"*. Model to četl jako **profil uživatele** a barvil jím celé čtení. Tělo pak přestalo být o tažené runě, tedy o tom, co si člověk vytáhl.

**Mechanika opravy (volba CODE):** životní runa vstupuje do promptu už **jen na jednom místě** — `_lensContext` — a to **těsně před závěrečnou instrukcí**. Horní řádka zmizela ze **všech pěti** builderů. **Poloha JE ta páka:** co stojí nahoře, čte model jako rámec celého čtení. Zároveň zmizela **klíčová slova** životní runy (single je posílal, spready jen jméno) — právě ten seznam byl palivo. Vedlejší zisk: pět builderů má teď tentýž tvar (§18) místo dvou.

- **Nepřidal se žádný nový zákaz.** Stejná linie jako u sezónnosti („řeší to VÝBĚR, ne další zákaz") — prompt je přeplněný a další „nedělej" by ho jen protáhl.
- **`_priorityContext` záměrně beze změny:** jeho klauzule o ustupující čočce zůstává platná a měnit dvě věci naráz by rozmazalo měření (Cowork chce před/po na jedné páce). Kandidát na příště, kdyby se závěr začal přeplňovat.
- **IS znění vymyšleno, ne přeloženo (§2), a ověřeno nástrojem:** `móta` + þolfall · `sleppa` + þágufall · `fjalla um` + þolfall — vše doložené v Íslensk nútímamálsorðabók. GreynirCorrect 0 flagů (jediný `Z002` „po dvojtečce velké písmeno" vyřešen velkým `Láttu`, ne výjimkou).

**Golden odhalil slepý bod, který tu byl celou dobu.** První běh ohlásil jen **4 změněné klíče, všechny single** — přestože změna sáhla na pět builderů. Důvod: **žádný spread fixture čočku necvičil**, protože fixture má životní runu `Fehu`, která je zároveň v tažené sadě → `_lifeWasDrawn` → čočka vypnutá. Doplněn uživatel `u3` (životní runa mimo sadu) a čtyři fixtures `*_lens_*`. Po doplnění: **12 změněných klíčů z 32**, všechny nesou čočku, ostatní nedotčené. Bez toho by se spready ověřily jen okem (§19.2).

- **Smoke ⑧ correctly selhal** — hlídá, že kontrakt čočky dorazí do všech builderů, a znal staré znění. Naučen novému (kotví na `CLOSING LENS` / `LOKALINSA`); případ „životní runa byla sama tažena → čočka ustupuje" dál prochází.
- **NEZMĚŘENO:** jestli to prosakování opravdu ustalo. To měří Cowork na nové dávce (baseline v1.6: 3/4 bleed). ⚠️ Jejich vlastní výhrada platí: dosavadní důkaz stojí skoro jen na `Gebo`. Probe s vynucenými **různými** životními runami umí `gen_batch --life-rune <runa>`; tažená ≠ životní je nutná podmínka, jinak čočka ustoupí a neměří se nic.
- **Affected doc(s):** mapa promptu (artifact, překreslena na v1.7 týmž tahem)
- **Reversibility:** easy — `git revert`; jedna funkce a pět jednořádkových přesunů.

---

## 2026-08-12 — Dvergar: Rúnar o nich ví, ale mluví JEN na Ask Rúnar

- **Typ:** nová schopnost (úzká) + hranice vlastnictví
- **Scope:** tune
- **Rozhodnutí ownera:** *„Jen na Ask Rúnar — když se člověk zeptá, ví; jinak mlčí."* Odpověď **pár slov**. Každá postava má svůj text, kdo je zač a kde bydlí.
- **V jaké to bylo fázi:** lore **hotové od 2026-07-30** v `RUNAR_DESIGN.md` (katalog, 12 postav, kánon + umístění v Agndofě). Do promptu z toho nevedla **ani řádka** — v `v2/*.js` nebyl `dvergar` ani jednou. Chybělo tedy zapojení, ne obsah.
- **Co vzniklo:** `DVERGAR` v `v2/runar-character.js` (jedna věta na postavu, IS + EN) a `_dvergarContext(question, lang)`, volaný **výhradně** z `buildAskPrompt`. Bez shody v otázce vrací prázdno.
- **Proč NE do čtecího promptu:** katalog je víc textu než celý dnešní reading prompt, a ten se poslední dva dny naopak zkracoval. Design to sám říká: *„Znát ≠ odříkávat."* Blok navíc stojí **za** `S.rules` — ta zakazuje odpovídat na nesouvisející otázky, a tohle je vymezená výjimka, která ji musí přebít, ne naopak.
- **§20 hranice:** `RUNAR_DESIGN.md` vlastní **lore** (kánon, zdroje, umístění); kód vlastní **tu jednu větu, kterou Rúnar smí říct**. Do DESIGN doplněn ukazatel, aby další postava šla nejdřív tam a teprve pak do kódu.
- **Ověřeno:** golden **prázdný diff** (do čtení to nevede) · ask prompt bez dotazu na dvergar **bajt po bajtu stejný**, s dotazem +251 znaků · blok sedí na indexu 3, hned za pravidly · 10 stavů: běžná otázka → nic · obecné „dvergar/dwarves" → rod · konkrétní jméno → ta postava · **obojí v jedné otázce → konkrétní vyhrává** · IS i EN · prázdná a `null` otázka → nic.
- **IS ověřena nástrojem, ne odhadem:** první znění (fragmenty se středníkem) dalo **9/12 nerozparsovatelných (E001)**. Přepsáno na celé věty → 3/12. Protipříklad s běžnými jmény (Jón, Pétur, Ólafur) dal **0/3**, čímž je doloženo, že zbylé E001 působí **neznámá vlastní jména**, ne gramatika — táž třída jako runová jména, která nástroj už potlačuje. → [[sanity-check-measurements]]
- **`RUNAR_PROMPT_VERSION` se NEbumpuje:** čtecí prompt se nezměnil (golden to dokládá). Změna se týká jen follow-upu.
- **Zbývá:** druhá půlka katalogu („další známí dvergové" — Regin, Fáfnir, Otr, Litr, Völundr…) zatím výtah v kódu nemá; ti jsou v DESIGN jako výzkumná příloha. Doplnit, až budou potřeba.
- **Affected doc(s):** `RUNAR_DESIGN.md`
- **Reversibility:** easy — jedna tabulka, jedna funkce, jeden řádek v ask builderu.

---

## 2026-08-13 — Věta, která vkládá obraz, mu přestala říkat „přírodní" (v1.8)

- **Typ:** oprava promptu (nález z reálného čtení)
- **Scope:** tune
- **Jak se to našlo:** Sigrún dostala Mannaz a napsala *„I don't understand this."* Text zněl *„the old letter you **carved** as a child … reaching for a wider line"* — smíšená metafora, rukopis se píše, neryje. **Poprvé se nemuselo hádat:** `prompt_draws` u toho čtení říká `angle: 4`, `image: "You know your own handwriting though the years have changed it"`. Cowork úhel odvodil správně; databáze to potvrdila.
- **Co model udělal a proč:** dostal dvě instrukce, které nešly splnit obě — úhel 4 *„Lead with the land"* a jediný povolený obraz, kterým byl **rukopis**. Převedl tedy rukopis na něco, co se dá vyrýt. Neblouznil, poslechl.
- **⚠️ Příčina je ale širší než ten úhel.** **17 z 81 obrazů (21 %) nejsou krajiny** — chléb z pece, káva stydnoucí na stole, klíče od starého domu, první krok dítěte. A vkládací věta **všechny** prohlásila za přírodní: *„if a **nature image** appears in the reading, let it come from this Icelandic **season** — You know your own handwriting…"*. 52 slov, sedm zmínek o sezóně, a uprostřed rukopis. **Nesouvislé samo o sobě, u pětiny všech čtení, bez ohledu na úhel.** Kolize s úhlem 4 je ~3 % čtení; tahle vada 21 %.
- **A kód to už tři dny říkal sám:** komentář o pár řádek výš tvrdil *„Sezónnost hlídá VÝBĚR výš, ne další věta v promptu"* — a ta věta přednášela dál. Výběr je klíčovaný runou i sezónou, pokrytí 150/150; poučky o sněhu v létě hlídaly něco, co je vyřešené jinde.
- **Co se změnilo:** `IMAGE — if a picture arises in this reading, use this one: …` / `MYND — ef mynd birtist í lestrinum, notaðu þessa: …`. **Žádný nový zákaz** — „jeden obraz" říká `DEF_CHAR` pravidlo 4 a opakovat to tady by byl přesně ten §20 duplikát, který tohle způsobil.
- **§13 full-path:** na starou větu kotvily **dva** další nástroje — `_promptDraws` (záznam losů) a `injectedImage` v `measure_readings.js`. Obojí překotveno; měření navíc umí i **starý tvar**, aby dávky z doby před 08-13 zůstaly čitelné.
- **Ověřeno:** golden 24 z 32 klíčů, mění se **jediná řádka** · prompt **−29 slov** na čtení · detektor obrazu **8/8** po přeznačení (EN i IS, čtyři runy) · IS 0 flagů a 0 E001 (varianta s dvojtečkou v návěstí dávala E001, s em-dash prochází) · žádný z 81 obrazů neobsahuje `": "`, takže poslední dvojtečka je jednoznačná kotva.
- **NEZMĚŘENO / riziko:** zmizela věta „nikdy z jiné sezóny". Obraz, který si model vymyslí **navíc**, teď není sezónně hlídaný — mělo by to krýt pravidlo „jeden obraz", ale ověří to až dávka.
- **Zbývá (pořadí podle ownera):** 2. změřit · 3. teprve pak úhel 4. Kdyby se šlo obráceně, opraví se 3 % a nechá běžet 21 %.
- **Affected doc(s):** mapa promptu (artifact, překreslena na v1.8 týmž tahem)
- **Reversibility:** easy — jedna věta a dvě kotvy.

---

## 2026-08-13 — Popis světa se v promptu neopakuje (v1.9). První oprava nalezená nástrojem

- **Typ:** oprava promptu (nález `lint_prompts.js`)
- **Scope:** tune
- **Co se našlo:** popis světa (`rworld`) stál v promptu **dvakrát** — v hlavičce `DRAWN RUNE: … · World: the living moment, what is active now` a znovu v otevírací větvi `Open with X — let its quality (…) arrive through image`. Zdvojovalo se **jen u čtení bez otázky**: `qBranch` svět nenese, `noqBranch` ano.
- **Co se změnilo:** zůstává **hlavička** — tam ta data patří. Větev je instrukce a funguje i bez zopakovaného popisu. Parametr `world` se packu dál předává (nemění se signatura), ale s komentářem PROČ ho větev nevypisuje — jinak to za měsíc někdo „uklidí" a zdvojení se vrátí.
- **Ověřeno:** golden **2 změněné klíče, oba `single_noq_*`** — přesně čtení bez otázky, jak předpovězeno. Linter: duplicitní instrukce **3 → 1**, řádky s angličtinou v islandském promptu **50 → 25**.
- **Vedlejší zisk:** až Cowork dodá islandské popisy světů (`rworld` má dnes jen anglické, viz nález níž), překládat se bude **jedno místo místo dvou**.
- **Zbývá z těch tří nálezů:** (a) `rworld()` bez islandské větve — 25 řádek angličtiny v IS promptu, blokuje obsah od Coworku; (b) islandský pokyn o rodu dvakrát (`DEF_CHAR_IS.grammar` 5 + `ÁVARP`) — čeká na znění.
- **Poznámka k metodě:** tohle je **první oprava, kterou našel nástroj místo člověka**. Předchozí (věta o obrazu) se našla tak, že testerka narazila na 3 % kombinací a napsala „nerozumím". `lint_prompts.js` staví všech 2100 a stojí to nula.
- **Affected doc(s):** mapa promptu (artifact)
- **Reversibility:** easy — jeden řetězec ve dvou packech.

---

## 2026-08-13 — Islandský prompt je celý islandský (v2.0). Obě pravidla lintu na nule

- **Typ:** obsah od Coworku zadrátován + úklid duplicit
- **Scope:** tune
- **Co se změnilo:** (1) `rworld()` dostal **islandskou větev** — pět popisů světa; do dneška měl jen anglické, takže každý islandský prompt nesl anglickou frázi. (2) `DEF_CHAR_IS.grammar` **pravidlo 5 zkráceno** na ukazatel `Kynið er tilgreint í ÁVARP; fylgdu því.` — detail shody zůstává v `ÁVARP`, kde je konkrétní rod. (3) **Úhel [5]** přepsán: `name the movement this rune makes visible` → `how it wakes in their life, long before it has a name` (a IS obdoba). Ptal se NA RUNU, tedy táž vada, kterou Cowork odstranil z [0] a [1].
- **⚠️ Jedna změna proti Coworkovu znění, a je to přesně to, na co si vyžádali nástroj:** Jotunheim měl `streitist gegn formi`. **`streitast gegn` se doložit nepodařilo** — Íslensk nútímamálsorðabók zná `streitast við að` a `streitast á móti`, korpus dává *„hann streitist á móti"* a *„þau streittust á móti storminum"*. `gegn` tam není. Nasazeno `streitist á móti forminu` (doložená vazba, určitý tvar jako v korpusu). `liggja + undir` (Hel) a `fylgja` + þágufall (pravidlo 5) **potvrzeny**.
- **E001 u descriptorů se NEopravuje a je to správně:** Cowork argumentuje, že jde o **fráze**, ne mluvené věty — táž třída jako `k_is` klíčová slova, kde je fragment žádoucí tvar. Plná věta `X er Y` by navíc vrátila přesně ten opis, kvůli kterému 9. 8. odešla rúnaþula (model ji kopíroval 2/2). Argument přijat; flagy jsou Z002 + fragmentové E001, žádná reálná chyba.
- **Ověřeno — a poprvé jsou obě pravidla lintu na nule:**
  - `lint_prompts.js --lang`: **50 → 25 → 0** řádek s angličtinou v islandském promptu.
  - `lint_prompts.js --dup`: **3 → 1 → 0** duplicitních instrukcí.
  - golden 7 z 32 klíčů (IS čtení + pool úhlů + `system_is`), IS hlavička teď nese `Heimur: líðandi stund`.
- **Drženo záměrně:** úhel [4] (`Lead with the land`) má znění připravené, ale owner chce **nejdřív změřit v1.8**. Kdyby se šlo obráceně, opraví se 3 % a nechá běžet zbytek.
- **Affected doc(s):** mapa promptu (artifact)
- **Reversibility:** easy — tři řetězcové změny, `git revert`.

---

## 2026-08-14 — Doslovné opisování obrazu: příčina nalezena, částečně opraveno (v2.1)

- **Typ:** regrese + oprava + poučení
- **Scope:** tune
- **Jak se to našlo:** ablation Stage 0+1 (8 ramen × 10, IS). Nehledali jsme tohle — hledali jsme efekt jednotlivých pák. Vyskočilo to, protože jsem místo vlastního čítače sáhl po **zavedené metrice** (`measure_readings.js`).

**Regrese, kterou jsem způsobil.** Zkrácení vkládací věty (v1.8) skončilo u `notaðu þessa` = „POUŽIJ tenhle". Doslovné opsání celého obrazu: **12 % → 56 %**, nejdelší úsek 34 % → 73 % fráze, Fisher **p = 0,002**.

**Rozhodující test — příčina je islandsky specifická.** Táž krátká věta ve dvou jazycích:

| jazyk | dlouhá věta | krátká věta |
|---|---|---|
| EN | 0 % | **9 %** (v šumu) |
| IS | 12 % | **44 %** |

Angličtina se nehnula, islandština 3,5×. Nejde tedy o samotnou stavbu věty. Nejpravděpodobnější mechanismus: **islandský prompt jsme zkrátili mnohem víc než anglický** (rúnaþula, čočka, svět, pravidlo 5 — z ~484 na ~306 slov), takže jediná hotová islandská věta v něm má nesrovnatelně větší váhu; a model se v islandštině opře o předložený text ochotněji.

**Oprava (v2.1):** obraz dostal zpět **kontext za sebou** a rámec „odkud to je" místo „tady to máš" — `MYND — héðan kemur myndin í þessum lestri: ⟨X⟩. Láttu hana verða að þinni eigin sýn í textanum.` Bez zákazu: pojmenovat zakázanou věc ji přivolává (viz `_noColdRead`).

- **Výsledek, poctivě:** **44 % → 32 %**, nejdelší úsek 73 % → 52 %. Ale `p = 0,56` — samotné to zlepšení není odlišitelné od šumu, a proti baseline 12 % je 32 % pořád výš (p = 0,17). **Směr sedí, hotové to není.**
- **⚠️ Málem jsem ohlásil 0 %.** První měření po opravě dalo 0 % doslovného opsání a 92 % přepsáno. Byla to **vada mého extraktoru**: věta má nově ocas za obrazem, takže se do „fráze" počítal i on — délka vyšla **19 slov místo 10** a „celá fráze doslova" se stala nesplnitelnou. Chytil to sanity check na příliš čisté číslo, ne náhoda. Extraktor teď kotví na **oba** konce, v `_promptDraws` i v `measure_readings.js`. → [[sanity-check-measurements]]
- **Zbývá:** dostat 32 % zpět k baseline. Hypotéza k testu: vrátit islandskému promptu část hmoty, o kterou přišel — ne konkrétní zrušenou větu, ale jeho celkovou délku. Netestováno.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy.

---

## 2026-08-14 — Hmota islandského promptu NENÍ příčina doslovného opisování (vyvráceno měřením)

- **Typ:** measurement (uzavírá otevřenou hypotézu z předchozího záznamu téhož dne)
- **Scope:** reading / IS
- **Rozhodnutí:** hypotézu „vrátit IS promptu hmotu, o kterou přišel" **zavrhnout**. Nepřisypávat slova.
- **Test byl obrácený, a proto levný:** je-li viník délka, další **zkrácení musí opisování zvednout**.
  Zkrátil jsem čtecí prompt o 509 znaků (−17 %, `--without describe,coldread`, připnutá náhoda i sáček).
  Doslovné opsání celé fráze **32 % → 24 %** (25 IS run, táž metoda `scripts/utils/measure_readings.js`).
  **Fisher exact p = 0,75** — nehnulo se. Šlo to navíc opačným směrem, než hypotéza čekala.
- **Druhý, silnější důkaz proti:** EN a IS mají dnes skoro stejně dlouhý čtecí prompt (321 vs **307** slov)
  a **islandský systémový je delší** (781 vs 681) — přesto EN opisuje 9 % a IS 32 % (p = 0,07).
  Víc hmoty, víc opisování. Délka to nevysvětluje.
- **Co z toho plyne:** příčina je **jazyk, ne množství textu**. Model má islandštinu slabší; dostane-li
  hotovou, správně postavenou islandskou větu, sáhne po ní místo aby psal vlastní. Anglicky si troufne.
- **Další test (neproveden):** nedávat do IS **hotovou větu**, ale obraz jako pár rozpojených slov,
  ze kterých se věta složit musí. Mění to zdroj, ne délku.
- **Poctivá hranice nálezu:** `n = 25`. Vyloučeno, že 17% řez s tím měřitelně hne. NEtvrdí se,
  že délka je bez vlivu úplně.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** n/a (měření, žádná změna kódu).

---

## 2026-08-14 — Invarianty vytaženy z vyměnitelného bloku hlasu (příprava nálad, krok 1/2)

- **Typ:** architecture (prompt) + implementation
- **Scope:** reading / system prompt (EN + IS)
- **Rozhodnutí:** cokoli, co má o Rúnarovi platit **vždy**, nesmí bydlet v profilu hlasu.
  Profil je od nynějška **čistý tón** a nic víc.
- **Proč teď:** owner schválil víc nálad (`CLAUDE.md` §26 — návrat k opuštěnému jen očištěný).
  Nálada = **výměna celého bloku** `HOW YOU SPEAK`. Cokoli v tom bloku tedy s výměnou zmizí.
- ⭐ **Nález, který změnil plán (a bez kterého by vznikla tichá regrese v hlavním jazyce):**
  `DEF_CHAR_EN.grammar` a `DEF_CHAR_IS.grammar` **nejsou tentýž blok**. EN je „LANGUAGE & STYLE"
  a jeho bod 4 nesl „jeden obraz"; IS je „ÍSLENSK MÁLFRÆÐI", čistá mluvnice, a o obrazu
  **nemluví vůbec**. V islandštině tedy pravidlo „ein mynd" žilo **výhradně v profilu**.
  Cowork navrhl ten odstavec z profilu smazat (v EN správně, je to duplikát) — v IS by to
  pravidlo odstranilo z promptu úplně. Změřeno před zásahem: EN 2×, IS 1×.
- **Co se přestěhovalo do základu:** obraz (jeden, nesený, smyslový, vázaný na „kde ten člověk
  stojí teď", nikdy nereálné počasí) → nový blok `THE IMAGE` / `MYNDIN` v `grammar` obou jazyků ·
  tempo („nikdy uspěchaný, nikdy přehnaně dramatický") → `personality` · zákaz **rady** a
  **anti-ozvěna** → `never`.
- **`personality` musela ustoupit, jinak nálady nemohou fungovat:** držela konkrétní rejstřík
  („poetic, quietly playful, ancient fireside guide"). Tím a) duplikovala `lyrical`
  a b) přímo **odporovala** připravované `direct` („žádná ozdoba"). Rejstříkové kusy se
  **nemažou, stěhují** — patří do `lyrical`, kde jsou pravda. V základu zůstal klid, trpělivost,
  soucit bez sentimentu a „nepředvádí mystiku, prostě v ní bydlí".
- **Opraveno mimochodem (§22, tytéž věty):** `hugsaður` („myšlený") **není heslo** v Íslensk
  nútímamálsorðabók → `íhugull` · `egósdrifinn` (kalk) → `sjálfhverfur` ·
  „tilfinningalegur til yfirgangs" → `væminn`.
- **Ověřeno:** golden 32 klíčů → změněny **jen** `system_is` a `system_en` (čtecí buildery
  byte-identické) · „jeden obraz" po zásahu **1× v obou jazycích** · `lint_prompts --lang`
  i `--dup` přes 2100 kombinací čisté · IS věty přes `is-grammar-qa` (9 vět, 0 flagů,
  **žádné E001**) a `is-vazba` (`eiga rétt á sér` doložená kolokace, `skynrænn`/`væminn`/
  `íhugull` hesla). Délka systémového promptu EN 681 → 653, IS 781 → 770 slov.
- **NEuděláno vědomě:** `DEF_CHAR_IS.never` má 7 zákazů, EN 8 — islandštině chybí řádek
  o `embrace`/`empower`. `valdefla` **není heslo** v Íslensk nútímamálsorðabók a `faðma` je
  doslovné obejmutí, ne wellness klišé → které islandské klišé Rúnar neříká, je **obsahové
  rozhodnutí, ne překlad** (§23). Zapsáno do `RUNAR_BACKLOG.md`, nevymýšlím.
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy — `git revert` jednoho commitu, čtecí buildery se nedotkly.

---

## 2026-08-14 — Kánon „zrcadlo, ne orákulum" dostal PROČ (projekce/Barnum) + kotvení vzorců

- **Typ:** intent (owner směr, Cowork obsah) — 📜 vytvořený kánon
- **Scope:** design / tree / prompt
- **Rozhodnutí:** doplněn epistemický základ za „reflektuje, nepředpovídá". Přesnost čtení vzniká
  **projekcí posluchače** (Barnum/Forer, subjektivní validace, konfirmační zkreslení). To není
  slabina, ale základ poctivého pozicování; **zrcadlo vs orákulum** je jediná nesmlouvavá čára —
  a je nesmlouvavá *právě proto*, že je efekt reálný.
- **Gathering:** vzorce kotví na **VSTUPU** uživatele (area/intention v okně), ne na náhodných
  runách. Runy jsou šum; vstupy nejsou. OKNO, ne řetěz.
- **Co z toho CODE odvodil navíc (dopad na prompt, ne jen na doky):**
  1. Každá páka nese buď **materiál tazatele** (kotví projekci), nebo **materiál kostky**
     (rozbíjí zvyk). Obojí legitimní; zakázané je podat materiál kostky **jako vědění o tazateli**.
  2. Tím se mění status doslovného opisování vloženého obrazu: **není to stylistická vada, je to
     překlopení zrcadla v orákulum** — tazatel promítá do věty ze sáčku, kde nic není jeho.
     Podporuje to už zapsaný další test (rozbít hotovost vkládané věty, ne její délku).
  3. Úhly, které míří na život tazatele (`READING_ANGLES` [0], [1], [5], přepsané 2026-08-13),
     jsou pod kánonem správný směr **pro všechny** úhly; úhel mířící na abstraktní význam runy
     vyrábí Barnum bez kotvy.
  4. Nálady jsou materiál kostky **o doručení**, ne o obsahu → kánonu neodporují.
  5. ⚠️ **„Působí to čtení přesně?" není použitelná metrika** — Barnum zaručí vysoké skóre bez
     ohledu na kvalitu. Čtení se nesmí A/B-testovat na pocitu přesnosti.
- **Prompt se NEMĚNÍ (§21, doporučení proti Coworkovu volitelnému zostření):** direktiva tam už je
  **třikrát** — `never`: „never predicts fate or claims absolute truths" + „never makes fear-based
  predictions", `philosophy`: „The runes do not decide your path… they help you remember it."
  Čtvrtá věta o témže je přesně to ředění, které jsme dnes měřili a odstraňovali („jeden obraz"
  se říkal 4×). Kdyby se ukázalo, že model přesto předpovídá, opravuje se to **měřením a jednou
  větou navíc**, ne preventivně.
- **Affected doc(s):** `RUNAR_DESIGN.md`, `RUNAR_TREE.md`
- **Reversibility:** easy (jen doky, prompt nedotčen).

---

## 2026-08-14 — Nálady: specifikaci mění důkazy, ne dojem (rešerše + audit)

- **Typ:** measurement (rešerše) → mění zadání nálad z 2026-08-14 (Coworkův handoff)
- **Scope:** reading / voice
- **Výchozí otázka ownera:** *„o co se snažíme je aby to čtení uživatel pochopil… víc lidí
  bude chtít jednoduchost než metafory… ale chce to zjistit přesně."*
- **Rozhodnutí:**
  1. **Cíl = porozumění, ne pocit přesnosti.** Forer 4,3/5 — na pocit přesnosti se neptáme nikdy.
  2. **Páka NENÍ „snížit úroveň textu"** (RCT n = 2 235, p = 0,06, nula). Páka je **stavba věty**
     (vnořené vsuvky) a **známost obrazu**, ne délka slov.
  3. **Nikdy neoptimalizovat na Flesch/SMOG** — formule korelují jen s *vnímanou* obtížností.
  4. **Rozdělení nálad:** prostřední **default ~60 %** · prostá a přímá **~20 %, a povinný
     default pro anglickou verzi a krátká čtení** (nerodilý čtenář: 50,6 % / 4,2 %) ·
     poetická **~20 %, jako volba, ne default**.
  5. **Šest pravidel napříč všemi náladami:** žádné vnořené vsuvky · obrazy **známé**, ne
     originální · v EN „X je **jako** Y" místo „X **je** Y" · **jedna** nosná metafora **brzy**
     ve čtení (jen za těchhle podmínek r = 0,42 místo 0,07) · nálada se **nesmí** vázat na věk ·
     žádná optimalizace na readability formule.
  6. **Měření porozumění = distraktorový recall**, kde distraktory pocházejí z **jiného tahu run
     téže délky a téhož registru**. Klíč: distraktory musí být stejně barnumovsky přijatelné,
     takže projekce mezi nimi nedokáže vybrat — rozhodne jedině to, co si člověk pamatuje.
     Doplňkově volné vybavení skórované na propozice. **Do měření nesmí:** hvězdičky, „líbilo
     se ti to", dokončení čtení, čas na stránce.
- **Co to znamená pro naše čísla:** změřili jsme, že IS čtení má 13,6 slova na větu — tedy
  **věty už krátké jsou** a `direct` nemá být hlavně „kratší věty". Má být **méně úkolů na
  jedno čtení** (tři věty dnes nesou runu, úhel, obraz, čočku a zakončení).
- ⚠️ **Nález, který je proti kánonu nepříjemný:** ovladač Barnumu je **zdánlivá personalizace**
  (Snyder 1974: identický horoskop 3,24 → 4,38 jen podle deklarovaného odvození z data
  narození). Rúnarova životní runa, jméno a area/intention jsou personalizace **skutečná**
  (uživatel je sám zadal), ne předstíraná — čára tedy drží, ale je tenčí, než vypadala:
  **kotvit v tom, co člověk opravdu dal, ano; naznačovat, že z toho něco vyplývá, ne.**
- **Proces — sebekritika:** jeden ze sběračů postavil tři nálezy na fóru `forum.thetarot.guru`
  a označil je za „ověřeno přímým načtením". Audit je **vyřadil celé**: fórum patří webu, který
  výklady prodává, jeho nejaktivnějším účtem je vlastní promo bot (321 příspěvků, reklama
  1,1 s po založení vlákna), všechny citované účty vznikly týž den, a jeden uváděný poměr
  („5 kritiků proti 1 obhájci") byl při načtení vlákna **věcně nepravdivý** (21 příspěvků,
  0 obhájců). Ponaučení → `memory/loading-a-page-proves-existence-not-authenticity.md`.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`, `RUNAR_BACKLOG.md`
- **Reversibility:** n/a (rešerše + zadání; kód nedotčen).

---

## 2026-08-15 — Rúnarova identita a účel přeladěny z ezoterického rejstříku na věcný (EN i IS)

- **Typ:** intent (owner potvrdil 2026-08-15) · obsah Cowork · ověření a zapojení CODE
- **Scope:** prompt / design — 📜 vytvořený kánon
- **Co se změnilo:** `DEF_CHAR` identity + purpose v **obou** jazycích a jeden obraz navíc
  v `personality`. Esence je jedna, slova se skládají nativně (§2), takže EN není překlad IS.
  IS identity byla přeladěna už v `1c67c0a`; tenhle záznam dorovnává zbytek, aby si prompt
  neodporoval sám se sebou (identity věcná × purpose `dulspekiheim` = rozpor uvnitř jednoho promptu).
- **Proč:** islandská rešerše 2026-08-15 — slovník Árnastofnun zná u `rún` jen dva významy
  (rúnastafur, galdrastafur) a jedinou vazbu `rista rúnir`; runoložka Þórgunnur Snædal:
  runy byly `frá upphafi fyrst og fremst notaðar sem venjulegt letur`. Rejstřík `dulspekingur`
  nepoužívá ani mainstream, ani Ásatrúarfélagið, ani muzeum; islandské „esoterické" weby jsou
  **překlady z angličtiny** (dulheimar.is hostuje PDF © Theosophical University Press 1985).
  **Hranice nálezu:** říká, jak Islanďané mluví — netvrdí, že Rúnar musí. To rozhodl owner.
- ⭐ **Kotva rejstříku zůstává v obou jazycích a je to DEFINICE, ne ozdoba:**
  `He does not perform mysticism. He simply inhabits it.` / `Hann sýnir ekki dulspeki.
  Hann býr einfaldlega í henni.` Rúnar v tajemství **bydlí**, ale nepředvádí ho.
- **Měřeno (Risamálheild 2000–2021), ne odhadnuto:**
  - `rúnalestur` → `ráða í rúnir`: hotový řetězec je vzácnější (27 vs 9), **ale** vazba
    `ráða í` má **7 407** výskytů (`ráða drauma` 343, `ráða gátuna` 106). Frekvence hotového
    řetězce je u slovesné vazby špatné měřidlo (§27) — CODE tím vyvrátil vlastní výhradu.
  - `arinn` škrtnut: `arins` **47** výskytů a slovník nezná jediné ustálené spojení, proti
    `þolinmæði` **28 065**. Navíc to porušovalo vlastní pravidlo `THE IMAGE` v páteři
    (jeden obraz, nikdy dva vedle sebe) a podmínku, za které metafora vůbec funguje
    (r = 0,42 jen když je jedna, nerozvedená, se známým cílem, brzy v textu).
  - Ověřeno: GreynirCorrect 0 flagů, žádné E001; `kynnast` váže þágufall → `heimi` sedí.
- **§20:** princip „zrcadlo, ne orákulum" má **jeden domov** — `RUNAR_DESIGN.md`. Sekce
  z 2026-08-14 byla **sloučena**, ne zdvojena: *proč* (projekce → zrcadlo) a *jak zní*
  (*inhabits, not performs*) jsou dvě strany téhož principu v jedné sekci.
- **Affected doc(s):** `RUNAR_DESIGN.md`
- **Reversibility:** easy (`git revert` tohoto commitu; IS identity zvlášť v `1c67c0a`).

---

## 2026-08-15 — Norns: z „osy osudu“ na „osu stávání“ (řeší rozpor s vlastním zákazem)

- **Typ:** intent (owner potvrdil 2026-08-15) · obsah Cowork · ověření a zapojení CODE
- **Scope:** reading / norns — 📜 vytvořený kánon
- **Problém, který to řeší** (nalezeno §20 sweepem 2026-08-15): `RP_NORNS` mluvil o
  *„what must come, the debt of fate“* a *„skuldin við örlögin“*, zatímco `DEF_CHAR.never`
  říká *„never predicts fate“*. Rozpor byl ve **12 z 12** norns promptů.
- **Rozhodnutí:** Norny = tři časy **tvého vlákna** (co tě utvořilo → kde stojíš → kam se
  kloníš), ne dekret osudu. Přeladěna **jen Skuld** a rámec osy. `Urðr` a `Verðandi` beze
  změny — „minulost je pevná“ a „přítomnost je živá“ jsou poctivé věty, nic nepředpovídají.
- **Nové znění Skuld:** `hvert þráðurinn stefnir núna, ekki spá` / `where the thread is
  heading now, not foretold`. Beat dostal navíc explicitní *„Þú getur breytt stefnunni“* /
  *„you can walk differently“* — trajektorie, kterou lze změnit.
- **Ověřeno:** GreynirCorrect 0 flagů, žádné E001; `stefnir` 67 477, `þráðurinn` 8 878,
  `spámaður` 2 283 (Risamálheild 2000–2021). Golden: změnily se **jen** 4 klíče
  (`norns_is`, `norns_lens_is`, `norns_en`, `norns_lens_en`), staré znění nikde nezbylo.
- **Reality note:** `_intentionContext` skuld větev byla reframnutá už dřív („gæti orðið,
  ekki sem spádóm“); tohle dohání `RP_NORNS` na tentýž směr (§20 — dvě kopie téhož faktu
  se rozešly a opravila se jen jedna).
- ⚠️ **Zůstává nedořešené a hlásím to (§22):** Yggdrasil nese tutéž starou formulaci —
  v `v2/runar-character.js` tiers `SKULD (króna — það sem verður að vera)` a
  `SKULD (Crown — what must come)`. Nebylo to v handoffu a je to obsah, takže jsem nesáhl.
  Po téhle změně se Norns a Yggdrasil o Skuld **rozcházejí**.
- **Affected doc(s):** `RUNAR_DESIGN.md`
- **Reversibility:** easy (`git revert` tohoto commitu).

---

## 2026-08-15 — Sběr dat před vizualizací; Slack a shrine až podle provozu

- **Typ:** intent (owner potvrdil 2026-08-15: *„souhlasím s tím, co navrhuješ"*)
- **Scope:** provoz / měření
- **Rozhodnutí — pořadí, ne seznam:**
  1. **Úplnost dat má přednost před vizualizací.** Graf se dá postavit kterýkoli den
     zpětně; chybějící data se nedoplní nikdy. Proto `usage` (tokeny, cache, skutečný
     model) a `prompt_draws` u každého čtení, hned.
  2. **Slack až s testery** — a jen na *sledování*, ne na prohlížení. Jeho síla je, že
     přijde sám. Při 2,8 čtení/den by hlásil šum.
  3. **Záložka ve shrine až tehdy, když se začneme ptát „proč"** — u tří uživatelů není
     jasné, co chceme vidět, a postavené by se to za měsíc přestavělo. Grafy ve
     `stats.js --html` jsou proto inline SVG: dají se vzít do shrine 1:1.
- **Rozlišení, na kterém to stojí:** *sledovat* (roste to, kdy je špička) a *analyzovat*
  (proč je tohle čtení špatné, která páka za to může) jsou dvě různé úlohy. Grafy
  odpovídají jen na první; na „proč" odpovídají dotazy a `prompt_draws`.
- **Postaveno:** `scripts/utils/stats.js` (terminál · `--json` · `--html`) ·
  `sql/2026-08-15_readings_usage.sql` · zápis `usage` v `claude-proxy`.
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy.

---

## 2026-08-15 — Kontrola na ZDROJI nestačí: model otočil zápor v tvrzení

- **Typ:** measurement (nález z reálného čtení)
- **Scope:** reading / měření
- **Co se stalo:** hlídač `test_no_planted_bans.js` schválně **nehlásí zápory** — obraz
  „…you **do not** know what waits beyond it" tvrdí *nevědomost*, ne vědomost, a pravidlo
  `_noColdRead` zakazuje říkat, co člověk v sobě **zná**. To rozlišení je správné.
- **Jenže model ten zápor OTOČIL.** Čtení Blank (2026-08-15 22:14, EN) dostalo přesně ten
  obraz a napsalo: *„**You know** this stillness, the waiting before the shape appears."*
  Z popření vědomosti vzniklo tvrzení o vědomosti.
- **Co z toho plyne:** kontrola vkládaných obrazů je **nutná, ale nestačí**. Studené čtení
  umí vzniknout ve výstupu bez ohledu na vstup — a tam se dnes nikdo nedívá.
  Je to přesně `CLAUDE.md` §19.3: *kontrola běží na té ploše, kde bug žije.*
  Zdrojová kontrola hlídá pool; vada žije v textu čtení.
- **Zbývá:** přidat detekci studeného čtení do `scripts/utils/measure_readings.js`, tedy
  na **výstup**. Detektor už existuje a je odladěný (`test_no_planted_bans.js`: „you“ +
  až 3 slova + sloveso vnitřního stavu, se zápornou výjimkou) — stačí ho pustit na
  `reading_text` místo na pool. Zapsáno v `RUNAR_BACKLOG.md`.
- **Vedlejší, potvrzené:** proxy se zápisem `usage` **nebyla v době toho čtení nasazená**
  (`usage` je `null`), takže cena a cache u něj chybí. `prompt_draws` funguje.
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** n/a (nález).

---

## 2026-08-15 — „already": vada je NÁROK, ne slovo; jeden zesilovač odstraněn

- **Typ:** measurement (owner si vyžádal příčinu) · 226 reálných anglických čtení
- **Scope:** reading / hlas
- **Rozhodnutí:**
  1. **Slovo „already" se nezakazuje.** Ze 80 výskytů je 12 vada a 68 běžná angličtina.
     Owner 2026-08-15: *„already by nemělo být zakázané, jen by se nemělo nadužívat."*
  2. **Odstraněn jediný doložený zesilovač:** text volby `seeking=Confirmation` nesl slovo
     doslova (`has already decided` / `hefur **þegar** ákveðið sig`) a zvedal výskyt na
     **54 % proti 26 %**, Fisher **p = 0,0078**. Kontrola `Clarity` p = 0,11 → nic.
  3. **Zbylé výskyty zůstávají** — `_intentionContext`, Urður, kořeny Yggdrasilu mluví
     o minulosti, kde je to správná angličtina.
- ⭐ **Hlubší příčina se odstranit nedá, protože je to postava.** `philosophy`
  („they help you **remember** it") a `_noColdRead` („let the seeker **recognise**
  themselves") stojí v každém promptu a obě předpokládají předchozí znalost.
  Základ ~26 % z toho plyne a zmizel by jen s Rúnarem.
- **Co z toho plyne pro měření:** hlídat se má **nárok na vnitřní stav**, ne token —
  a na **výstupu**, ne ve zdroji (§19.3). Detektor `isColdRead` existuje a je odladěný.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy.

---

## 2026-08-15 — `docs/findings/` se nekontroluje na správnost (je to doslovný záznam)

- **Typ:** architektonické (jedna vrstva pravdy navíc) · vyvoláno tím, že push byl zablokovaný
- **Co se stalo:** `findings_to_backlog.js` vyrábí `docs/findings/<datum>-<runId>.md` — doslovný
  záznam toho, co nález našel. Nález o mrtvém pojmu ten pojem **musí pojmenovat**, jinak se nedá
  napsat. Kontroly ⑭ (`check-docs.py`), ⑯ (`verify_doc_links.js`) a ⑰ (`verify_doc_values.js`)
  ho ale četly jako živý doc a padaly na „Rune Keeper", „applyISCorrections", zkrácených cestách.
  **Generátor tak vyráběl soubory, které samy blokovaly push** — 13 commitů viselo lokálně.
- **Rozhodnutí:** `docs/findings/` se přidává mezi vyloučené složky ve všech třech kontrolách,
  vedle `docs/archive/` a `docs/inbox/`. Táž zásada: **záznam cituje, neopravuje.**
- ⭐ **Není to umlčení.** Ověřeno nasazenou sondou: mrtvý pojem v živém docu (`RUNAR_DESIGN.md`)
  se pořád chytá, tentýž pojem v `docs/findings/` se ignoruje. Kontrola nezeslábla, jen ví,
  na co se dívá (§19.3 — kontrola běží tam, kde bug žije).
- **Co se NEuvolnilo:** čtyři zkrácené cesty v `RUNAR_BACKLOG.md` (`character.js` místo
  `v2/runar-character.js`) se **opravily**, protože tam měla kontrola pravdu. Tři záměrné zmínky
  mrtvých pojmů dostaly značku s důvodem a datem (`verify_escape_marks.js` holé značky odmítá).
- **Affected doc(s):** `RUNAR_BACKLOG.md`
- **Reversibility:** easy.

---

## 2026-08-16 — Co se dnes změnilo v CHOVÁNÍ (a dva deploye, které git nevidí)

- **Typ:** architektonické + reading · **Scope:** prompt, proxy, reader UI
- ⚠️ **Proč jeden souhrnný záznam a ne sedm:** §16 output B se dnes neplnil vůbec — sedm commitů
  změnilo chování a tenhle doc nedostal ani řádek. Smoke na to **upozorňovalo** (nebloková
  připomínka `smoke.py:453`) a já ji přešel pokaždé. Dopisuje se zpětně; příště hned.

**① Prompt — co Rúnar dostává**
- `_domainContext`: z jedné věty se substitucí na **osm vlastních vět**, jednu na oblast.
  Důvod: jedna věta oblast do čtení neprosadila. Tvar kopíruje `_registerContext` (§18).
  Ponechána **záchytná síť** pro oblast mimo `AREAS` — bez ní by neznámá oblast tiše přišla
  o instrukci. Hlídá `scripts/utils/test_lever_maps.js` (mapa je indexovaná pořadím).
- **Sedm úhlů přepsáno**: úhel už nenese doménu, nese **vstup do obrazu**. Staré úhly
  pojmenovávaly oblast a model si z nich bral slovník celého čtení. Čísla → `RUNAR_EVAL_LOG.md`.
- Rúnarova věta („they help you remember it") **z promptu pryč do `RUNAR_DESIGN.md`**;
  prompt nese chování (`YOUR STANCE`). `_noColdRead` v1.3 — pryč s „recognise".
- `hs_ravenmoor` IS opraveno (kalk z EN, 0 výskytů v korpuse) + zapsáno do `check-is.py` (§9).

**② Proxy — DVA DEPLOYE, tohle git nevidí**
- **`usage` se vrací klientovi.** Bez toho dávka nevěděla, co stála, a nešlo říct, jestli sedá
  cache. Nasazeno.
- **Strop délky promptu 8 000 znaků** na `prompt` i `system`, **odmítne (400), neořízne** —
  oříznutí by useklo instrukci o JSON kontraktu a uživatel by zaplatil kredit za nesmysl.
  Kontrola je **před** odečtem. Nasazeno a ověřeno proti živé proxy.

**③ Reader UI**
- Statické **upozornění** („not professional advice" / „ekki faglega ráðgjöf") — mluví appka,
  ne Rúnar. Do dneška v aplikaci nebylo žádné.
- Otázka: **`maxlength=160`** (do teď žádný limit) + **navedení** nad polem
  („kde stojíš, ne co přijde").

**④ Nové kontroly ve smoke:** ㉕ pre-launch položky · ㉖ nahlášená fráze pořád ve zdroji.
Obě **nebloková** — a dnešek ukázal, že to má cenu: nebloková připomínka §16 se ignorovala
celý den. **Viditelnost sama nestačí; je to slabší nástroj, než jsem tvrdil.**

- **Affected doc(s):** `RUNAR_EVAL_LOG.md` (čísla), `RUNAR_BACKLOG.md` (otevřené), `RUNAR_DESIGN.md` (kánon)
- **Reversibility:** prompt easy (git) · deploye easy (redeploy) · UI easy.

---

## 2026-08-16 — Výzkum „Rúnar jako AI postava": kánon potvrzen, páka přesunuta

- **Typ:** measurement + kánon · **Scope:** hlas, poctivost · **Zdroj:** Cowork (výzkum), CODE (ověření)
- **Co se změnilo:** Kánon zrcadla se **nemění, potvrzuje se** a dostává mechanismus (Hymanovo
  „čtení tvoří klient"; statické vs dynamické čtení) → `RUNAR_DESIGN.md`. **Jedno rozšíření:**
  zákaz se posouvá z *„netvrdím"* na *„ani nenaznačuju, že vím víc"* (portentózní tón).
- ⭐ **Přesun páky:** nejvyšší páka na poctivost **není víc zákazů**, ale aby vstup tazatele
  reálně tvaroval výstup. Měření téhož dne ukazuje, že kotva prakticky nedrží → čtení je spíš
  statické, a statické = Barnum.
- ⚠️ **CAVEAT, který se nesmí ztratit:** Forerova data (4,26/5 za **generický** popis) říkají,
  že lidem se generická rezonance **líbí**. Co-Star svou ostrost po odporu **změkčil**.
  **Poctivé austerní zrcadlo může být horší PRODUKT, i když je to lepší princip.** U testerů
  se proto musí měřit i **spokojenost a návratnost**, ne jen poctivost. Nerozhodovat od stolu.
- **Affected doc(s):** `RUNAR_DESIGN.md` (evidence base), `RUNAR_EVAL_LOG.md` (kde se to láme),
  `RUNAR_BACKLOG.md` (sondy P1–P5 + copy fix)
- **Reversibility:** n/a (výzkum a zápis), copy fix easy.

---

## 2026-08-16 — Registr `direct` přidán; produkční profil modeloval to, co prompt zakazuje

- **Typ:** hlas + kontrola · **Scope:** `VOICE_PROFILES`, hlídače · **Zdroj:** KUKY („dodělej direct")
- **Co se změnilo:**
  1. **`focused` (produkční) měl ve svém čtvrtém vzoru studené čtení** v obou jazycích
     (`"You know this shore…"` / `"Þú þekkir þessa fjöru…"`). `_noColdRead` to o pár řádků
     dál zakazuje. Opraveno; tvar vzoru (druhá osoba, holá staahaefing) zachován, věta nově
     tvrdí čtenářovo **místo v obraze**, ne jeho nitro.
  2. **Nový registr `direct`** (EN+IS). ⚠️ **Přímost je v jazyce, ne v postoji** — zákaz podat
     závěr, říct krok a tvrdit nitro drží dál `philosophy` / `_spine` / `_noColdRead`.
  3. `gen_batch --voice <klíč>` — bez toho se registry nedaly porovnat. Neznámý klíč **spadne**:
     `_getVoiceProfile` na něj vrací `''` a celá sekce HOW YOU SPEAK by z promptu zmizela
     (ověřeno: prompt o 938 znaků kratší) — překlep by byl k nerozeznání od „ten registr nic nedělá".
  4. `test_no_planted_bans.js` skenuje **VOICE_PROFILES** a má **islandskou větev**.
- ⭐ **Poučení, které platí šířeji: vzor v promptu přebije zákaz v promptu.** Zákaz je abstraktní,
  vzor konkrétní a model napodobuje. Zakázané chování proto nesmí být v příkladech — a musí to
  hlídat stroj, protože pozornost to nechytila (profil to modeloval, aniž si toho kdokoli všiml).
- ⚠️ **Netvrdí se, že `direct` je lepší.** `ACTIVE_VOICE_PROFILE` zůstává `focused`. Který registr
  sedne, má ukázat srovnání s testery.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md` (měření + opravená čísla), `RUNAR_BACKLOG.md`
  (parkovaný úkol registrů uzavřen)
- **Reversibility:** easy (git; profil se přepíná jedním klíčem).

---

## 2026-08-16 — Tři měřidla lhala stejnou chybou; islandská čísla z dneška přeměřena

- **Typ:** oprava nástrojů · **Scope:** `measure_readings.js`, `test_no_planted_bans.js`, `is-vazba.py`
- **Co se změnilo:** JS `\b` je definovaná na `[A-Za-z0-9_]`, takže mezi mezerou a `þ` **hranice
  slova není**. Na třech místech to dělalo tichou chybu: mrtvá větev v detektoru, falešný zápor
  (`\bekki\b` sedne uvnitř `þekki`) a EN-only hlídač, který islandský sloupec nekontroloval vůbec.
  Čtvrtá, opačná chyba: `finnur` = i **najít**, nadhodnocovalo.
  **Platná islandská čísla: produkce 18 %, čerstvá dávka 2 %** (dřívější hodnoty z dneška neplatí).
- ⭐ **`is-vazba.py --freq` vracelo 0 místo skutečné četnosti** — ngram API bere nejvýš 10 termů
  a zbytek tiše zahodí. To není chybějící doklad, ale **falešný důkaz proti**: `svignar undan`
  hlásilo 0, ve skutečnosti 94 — a je v produkčním promptu. Nástroj teď dávkuje, páruje jménem
  (odpověď chodí v jiném pořadí!) a nezodpovězenou frázi hlásí, nikdy netiskne 0.
- ⭐ **Pravidlo, které z toho plyne:** sonda musí cvičit **každou větev pozitivně**. Selftest
  procházel, protože žádná z šesti sond neprošla rozbitou větví kladně — testoval jen ty větve,
  kterým jsem věřil. Souvisí: [[guard-test-the-lifecycle]], [[sanity-check-measurements]].
- ⚠️ **Hranice `is-grammar-qa`:** na instrukčním textu dělá E001 rozkazovací způsob a bezslovesný
  výčet (nedotčený `lyrical` má 3×). Nástroj je stavěný na generovaná čtení; na promptu se jeho
  E001 nedá číst jako vada (§19.3).
- **Affected doc(s):** `RUNAR_EVAL_LOG.md`
- **Reversibility:** easy (git).

---

## 2026-08-16 — Archiv generovaných čtení: repo teď stačí, před spuštěním se to musí vyřešit

- **Typ:** data / timing · **Scope:** eval data · **Zdroj:** KUKY přímo v chatu
- **Rozhodnutí (KUKY):** *„teď je repo v pohodě, jelikož není produkce. Až bude appka
  v produkci, tak se to musí vyřešit."* Generovaná čtení (syntetická, jméno „Anna",
  `source: generated`) tedy zatím **nepotřebují jiný domov**; otázka umístění se otevře
  **před spuštěním**, ne dřív.
- ⚠️ **Nemění rozhodnutí 2026-08-08.** To se týká **živých** čtení a je to **privacy, ne
  časování**: `readings` jsou osobní údaj, repo je veřejné, a proto zůstávají v
  `~/runar-eval/` **bez ohledu na to, jestli je produkce**. `export_readings.js` odmítá
  zapsat kamkoli do repa a to se nemění.
- **Stav dnes:** `archive_batches.js` drží **629 generovaných** čtení ve 22 dávkách a
  odděleně **301 živých**. Původ je značený trojmo (pole `source` · prefix `gen-`/`prod-`
  · manifest). Archiv je **gitignorovaný** (`eval_out/archive`) — žije na jednom disku.
- ⚠️ **OPRAVA VLASTNÍ VÝHRADY (v tomtéž záznamu, ať ji nikdo nepřebere):** napsal jsem, že
  archiv nese celý sestavený prompt a je proto svázaný s položkou „prompt je veřejný".
  **Není to pravda a bylo to zapsané dřív než já:** `archive_batches.js` `prompt`
  **zahazuje** — je rekonstruovatelný z gitu podle `prompt_sha` a `draws` (§20, backlog
  „Kam trvale s generovanými dávkami"). Ta dvě rozhodnutí spolu tedy **nesouvisejí**;
  archiv obsahuje jen výstupy a jejich losy.
- **Affected doc(s):** `RUNAR_BACKLOG.md` (položka před spuštěním)
- **Reversibility:** easy (dokud se nic necommitne, není co vracet).

---

## 2026-08-17 — Prompt: `journey` byl zakázaný dvakrát a pokaždé jinak · kotva rejstříku do páteře

- **Typ:** chování čtení (prompt) · **Scope:** `DEF_CHAR`, `_spine` · **Zdroj:** audit promptu blok po bloku
- **Jak to vzniklo:** owner chtěl projít systémový prompt **od první instrukce**, ne lovit
  jednotlivosti uvnitř. Systémový prompt = **13 bloků, 669 slov**. Tyhle dva nálezy jsou z bloků
  [8]/[11] a [4].

**1. `journey` — rozpor uvnitř jednoho promptu, ne duplikát.**
```
[8]  never    does not use the word "journey" AS A METAPHOR FOR PERSONAL GROWTH   (kvalifikovaný)
[11] grammar  NO clichés… Banned: "journey", "embrace", …                          (plošný)
```
Model dostával obojí naráz. Owner na to narazil už dřív (*„ale journey není zakázané slovo!"*) —
měl pravdu podle [8] a neměl podle [11]. `test_no_planted_bans.js` má vyřešenou výjimku
(Raidho `is_n: Ferðalag`), která se opírá **výhradně** o kvalifikované znění a o plošném zákazu neví.
⭐ **A jazyky si už neodpovídaly:** IS gramatika `ferðalag` v seznamu **nikdy neměla**. Odstraněním
z EN se srovnaly — IS je primární, EN se rovná jemu (§2). `embrace` ponechán: oba bloky ho zakazují
plošně, takže si neodporují.

**2. Kotva rejstříku `He does not perform mysticism. He simply inhabits it.` / `Hann sýnir ekki
dulspeki. Hann býr einfaldlega í henni.` přesunuta z `DEF_CHAR.personality` do `_spine`.**
`RUNAR_DESIGN.md` ji označuje za **definici, ne ozdobu** — je to jediné místo v celém promptu, které
definuje hlas **kladně**; zbylých 668 slov jsou zákazy. Seděla ale v poli, které jeden řádek
v tabulce `runar_character` přepíše celé. **Změřeno** podstrčením vlastní postavy jen s `personality`:
```
před:  kotva ZMIZELA  ·  páteř přežila  ·  never přežily
po:    kotva PŘEŽILA (1×, obě řeči)
```
Byla to **jediná věc označená za invariant, na kterou se dalo dosáhnout zvenčí**. Kritérium není
naše nové — rozhodnutí 2026-08-14 zřídilo `_spine` právě jako slot pro to, „co má platit vždy".
Umístěna PŘED obraz: rejstřík řídí, jak se čte všechno pod ním.
⚠️ **Owner o umístění ještě nerozhodl** — text se nezměnil, vrácení je `git revert 254fa8a`.

- **Affected doc(s):** `RUNAR_EVAL_LOG.md` (měření bloku [7])
- **Reversibility:** easy (obojí jeden revert; `DEF_CHAR_V2_EN` má vlastní kopii kotvy, nedotčená —
  backlog ho eviduje k odstranění jako celý mrtvý řetěz).

---

## 2026-08-17 — Pravidla a doky: dva rozcestníky, dvě délková pravidla, a pořadí, které chybělo

- **Typ:** architecture (doky) · **Scope:** `CLAUDE.md`, `memory/working-style.md`, `check-docs.py`
- **Zdroj:** KUKY — *„drift a duplikáty jsou nejhorší"* + *„je potřeba zjistit vazby, ne slepě číst"*

**Co se našlo a opravilo v `CLAUDE.md`:**
1. **`mood`** — pole odstraněné 2026-06-14. Záznam **existoval a byl úplný**, včetně
   `Affected doc(s): CLAUDE.md`. Selhala až ta oprava a slovo tam stálo **devět týdnů**.
   Není to díra v pravidlech: `CLAUDE.md:204` ten mechanismus popisuje doslova. `check-docs.py`
   dostal pravidlo, aby se to nemohlo vrátit — `_moodContext` v seznamu **už byl**, přežily
   přesně ty dva tvary, které v něm nebyly.
2. **Obraznost** — doc popisoval jen sezónní pool. Ověření vazby ukázalo víc než původní nález:
   `SEASON_POOLS` **není jen záloha**, `_seasonalImagery` na něm stojí — `if (!pool) return ''`
   znamená, že v sezóně bez poolu nedostane čtení obraz **ani když runa svého kandidáta má**.
3. **Čtyři produkční soubory** nebyly v seznamu ani v load orderu; load order navíc chyběl oba
   tree-lab composery a `runar-tree-prod.js`. Ověřeno proti skutečnému pořadí `<script>`.
4. **`CLAUDE.md` porušoval vlastní §20** — opisoval hex hodnoty z CSS a project ref z configu.

**Dva duplikáty nalezené při hledání, co má bydlet jinde:**
- ⭐ **DVA ROZCESTNÍKY.** `memory/MEMORY.md:35` se jmenuje „kde co bydlí **(jediné místo)**"
  a `CLAUDE.md` měl vlastní „Kde hledat co". Už se rozešly: MEMORY.md mezitím dostal sloupec
  „druh pravdy" (🔒 📜 🔄 🏛), který v CLAUDE.md nikdy nebyl. Sloučeno na odkaz.
- **Pravidlo o délce doku bylo dvakrát** a s různými čísly: `CLAUDE.md` „~200, 250 OK",
  `working-style.md` „cíl pod 200". Vlastníkem je `CLAUDE.md`.

⭐ **`CLAUDE.md` VYŇAT z limitu 200 řádků (KUKY 2026-08-17, po změření):** samotná pravidla
§1–§28 jsou **248 řádků** a jsou důvod, proč ten soubor existuje — pod 200 se nedostane, aniž by
přišel o to, co vlastní. Platí pro něj jen přísnější test, který stál vedle: *způsobí jeho chybění
chybu? Pokud ne → smazat.*

⭐ **Pořadí, ve kterém se sahá na cizí věc** → `memory/working-style.md`. **Ne nové pravidlo** —
§21/§24/§26/§27 už existují; chybělo, v jakém sledu je pustit. Vzniklo z toho, jak se řešil `mood`,
a owner to označil za způsob, jakým to má vypadat vždy. Krok 2 má mechanický tvar (**grepni cílový
soubor na pojem, který do něj neseš**), protože „zeptej se, kde už to bydlí" je verze na pozornost
a týž den selhala.

⭐ **Compact: snapshot drží Claude průběžně, owner nedělá nic.** Ověřeno v dokumentaci, že
**automatický compact nejde instruovat** — žádné nastavení summarizeru instrukci nepředá,
`autoCompactEnabled` je na defaultu. Ruční `/compact Zachovej: …` účinek má, ale owner na něj
nemusí mít čas. Proto: snapshot se aktualizuje průběžně a `SessionStart` hook ho po compactu vypíše
sám; `/zabal` je jen ruční vyžádání.

- **Affected doc(s):** `CLAUDE.md`, `memory/working-style.md`
  (⚠️ původně tu stál i `memory/MEMORY.md` — chybně. Jeho rozcestník se NEMĚNIL, jen se stal
  jediným; opravu potřeboval CLAUDE.md, ne on. Chytil to smoke ⑮ a zablokoval push.)
- **Reversibility:** easy (git).

## 2026-08-17 — `/compact` řádka k zkopírování zrušena: neměla konzumenta

**KUKY:** *„tohle mi dáváš k čemu?"* (o `/compact Zachovej: …` řádce, kterou vypsal `/zabal`).

**Vada nebyla v tom, že jsem porušil pravidlo — pravidlo si tu výjimku samo drželo.**
`working-style.md` říkalo „NEVYPISOVAT ownerovi `/compact` řádku" a hned dodávalo „vypisuje se
jen na `/zabal`". Jenže **důvod toho zákazu platí na `/zabal` stejně**: owner by ji musel držet
v hlavě do okamžiku, který nikdo netrefí (automatický compact přijde bez ohlášení a instruovat
ho nejde). Výjimka nestála na ničem.

**Druhý důvod, §20:** všechno, co ta řádka nesla (na čem děláme · co jsme zjistili · další krok ·
co znovu nenavrhovat), je **už v commitnutém snapshotu**, a `SessionStart` hook ho po compactu
vypíše sám. Byla to druhá kopie téhož faktu doručovaná kanálem, který nefunguje.

**Změněno:** `.claude/commands/zabal.md` — krok 4 (vypiš řádku) → „řekni, že je zabaleno, stačí
holé `/compact`"; přepsán i důvod existence příkazu a `description` ve frontmatteru.
`memory/working-style.md` sekce „Compact" — výjimka pryč, zákaz platí bez výjimky.

**Co se tím NEruší:** `/zabal` sám. Jeho jediná práce — dostat rozdělanou práci do snapshotu
dřív, než compact přijde — zůstává a je to ta polovina drátu, která funguje.

Affected doc(s): memory/working-style.md · .claude/commands/zabal.md (obojí v témže commitu)

## 2026-08-17 — Po compactu nechyběl text, ale správný text: slot na rozdělanou práci byl jeden pro tři session

**KUKY:** *„problém byl v tom, že jsi po posledním compactu byl retardovaný… celý den jsem trávil
tím, že jsem tě to zase učil. To mě nebaví. Už to máme všechno dávno zapsané!"*

**Měl pravdu i v tom „dávno zapsané" — a právě proto nešlo o chybějící text.** Do kontextu se po
compactu vlévalo 8,5 kB pravidel a všechno, co jsem ten den porušil, v nich stálo. Přidat další
text je tedy varianta s DOLOŽENÝM neúspěchem. Změnu chování ten den způsobily dvě věci a obě
odmítly pustit dál: Stop-hook (zablokoval konec tahu) a smoke (spadl). Připomínka ani jednou.

### Nález 1 — jeden slot pro tři session (tichá ztráta, ne nepozornost)
`runar-context.py` bral „nejnovější snapshot" jako `sorted(...)[-1]`, tedy **abecedně**. Jakmile
mají dvě session snapshot z téhož dne, rozhoduje první písmeno ZA datem:
`2026-08-17-audit-promptu-bloky.md` (CODE-tune) vs `2026-08-17-first-static-readings…` (druhá).
`f` > `a`, takže tune session by po compactu dostávala CIZÍ kontext a svoji práci už NIKDY —
ať ji zapisuje jakkoli často. Slot nešlo „vyhrát" pilností.
**Opraveno:** vypisují se VŠECHNY dnešní snapshoty (max 3), každý se svým souborem, plus věta,
že mezi nimi má session najít svůj. Není-li dnešní žádný, řekne se, že jde o historii.
Rozbito v pěti stavech (3 dnešní · 1 dnešní · žádný dnešní · prázdná složka · strop 3).

### Nález 2 — datum si beru z vlitého kontextu, ne z `date`
Ten kontext nese VČEREJŠÍ snapshot; jeho hlavičku jsem vzal za dnešek → 19 záznamů s datem
o den zpět. Rozhodčí pravidlo „vyhrává novější datovaný záznam" se tím tiše obrací.
**Opraveno dvakrát:** hook říká `DNES JE …` jako první větu (příčina) a smoke ㉗
(`verify_fresh_dates.js`) BLOKUJE nový záznam s cizím datem i záznam vložený mimo append-only
pořadí (následek). Rozbito v 8 stavech — stav D odhalil, že bez `-uall` git zamlčí soubory
v neverzované složce.

### Nález 3 — na duplikáty nebyla kontrola žádná
Přitom je to podle ownera nejhorší třída vad a §20 ji zakazuje od 2026-07-18. Nová ㉘
(`verify_new_duplicates.js`) blokuje NOVÉ opakování tvrzení; starší vypisuje jako ℹ (§19.2),
aby se nezametla, ale smoke neshazuje — jinak by se první den vypnula.
⚠️ **Jednotka je TUČNÝ ÚSEK a je změřená, ne odhadnutá.** První verze porovnávala řádky a na
skutečné vadě NESEDLA (doky jsou ručně zalamované, tytéž dvě tvrzení stály na řádkách lišících
se po pomlčce). Změřeno na stavu, kde vada prokazatelně byla (`dd0a245`): tučný úsek ji chytí,
věta ne (0 nálezů), 8-gram ano, ale mezi 93 dalšími.
⚠️ A regex `\*\*([^*]{20,})\*\*` páruje hvězdičky napřeskáčku — před dlouhým úsekem stačí
krátký a spáruje se závěr prvního se začátkem druhého. Kontrola na tom mlčela, měření lhalo
(„1905 úseků, 2 opakování"); správným párováním je opakování **5**. Odhalily to až stavy D+E
rozbíjecího testu.

**Co se tím NEtvrdí:** že jsem po compactu použitelný. Kontroly hlídají tři konkrétní třídy vad,
ne „dodržuj pravidla". Read-gate (nutit se přečíst doky) jsem NEstavěl schválně — obsah těch
doků se po compactu vlévá tak jako tak, takže by to byl proces pro uspokojení (§ function-not-ceremony).

⚠️ **Hooky žijí mimo git** (`~/.claude/*.py`, `*.sh`) — celý mechanismus načtení tedy není
verzovaný. Zapsáno do `RUNAR_BACKLOG.md`.

Affected doc(s): RUNAR_BACKLOG.md (5 změřených duplikátů k existující položce B) — v témže commitu.

## 2026-08-17 — Oprava slotu byla jen na půl dne (doplněk k záznamu výš)

Ta oprava brala **dnešní** snapshoty a když žádný nebyl, spadla zpátky na `f[-1]` = abecedně
poslední soubor. Tím se kolize tří session vracela, jen o den později — každé ráno, než někdo
něco zapíše. Zjistil jsem to až na ownerovu otázku „tohle je vyřešené?", ne sám.

**Teď:** vybere se NEJNOVĚJŠÍ DEN, který ve složce je, a vypíšou se všechny snapshoty z něj.
Není-li ten den dnešek, řekne se to u každého i v hlavičce („v poslední pracovní den", ne „DNES").
Ověřeno v šesti stavech, včetně toho dřív neověřeného: dvě session, ani jedna z dneška.

## 2026-08-17 — Životní runa byla jediná islandská cesta bez ÁVARP; model si rod čtenáře volil sám

Audit bloku **ÍSLENSK MÁLFRÆÐI** (system prompt) po vazbách, ne po znění. Bod 5 říká
*„Kynið er tilgreint í ÁVARP; fylgdu því"* — tak kde je to ÁVARP a dostane ho každá cesta?

**Nedostala.** Změřeno na SLOŽENÉM promptu (produkční plocha, ne tvar kódu), všech sedm IS cest:
single · norns · kříž · horseshoe · yggdrasil · ask → ÁVARP ano; **životní runa → NE**.
Přitom `runar-tree.js:613` tentýž system prompt pro životní runu posílá, takže bod 5 tam ukazoval
do prázdna — a bod 1 téhož bloku zároveň přikazuje 2. osobu (`þú`), u které islandština rozlišuje
rod u každého přídavného jména. Model tedy rod zvolit MUSEL a neměl podle čeho.

**Opraveno:** `_addressContext(lang)` do `buildLifeRunePrompt`. Výchozí je `hk` (hán) —
projektem zvolený neutrální tvar. Ověřeno: tři různé varianty ÁVARP (kk/kvk/hk) skutečně
projdou, EN životní runa **1803 → 1803 znaků, beze změny** (`_addressContext('en')` vrací `''`
a `filter(Boolean)` to zahodí).

⚠️ **Co se NEtvrdí:** že se to v produkci projevovalo. V `eval_out/archive` není ANI JEDNO
čtení životní runy (923 single, 23 norns, 3 spread), takže reálný výstup jsem nezměřil — nález
stojí na složeném promptu. Kdo bude mít přístup k produkčním čtením životní runy, ať se podívá
na rod přídavných jmen u oslovení před 2026-08-17.

⚠️ **A past v měření:** první tři pokusy hlásily „ÁVARP chybí VŠUDE" — měl jsem špatné signatury
(`buildAskPrompt` má `lang` až pátý argument, `buildReadingPromptSingle` bere JEDNU runu, ne pole)
a `const RUNES` z `runar-runes.js` v vm kontextu nevystoupí na globální objekt. Falešný nález
třikrát po sobě, dokud jsem si nevypsal signatury ze zdroje. Golden test EN pak hlásil změnu
i u `single` — ta cesta je ale **záměrně náhodná** (losuje klíčová slova), což jsem si ověřil
dvěma běhy z téhož zdroje. Nález na náhodné ploše se nesmí připsat vlastní změně.

## 2026-08-17 — Shrine skládal pro islandštinu ANGLICKÝ prompt, včetně „Respond only in English"

Audit bloku **THE VOICE / RÖDDIN**. Kotva se dnes přestěhovala do `_spine()` právě proto, aby na
ni nedosáhla vlastní postava. Otázka, která z toho plyne: **kdo tou vlastní postavou vlastně je?**

`runar-shrine.html` → `loadChar()` → když v `runar_character` není aktivní řádek:
`activeChar = { ...DEF_CHAR }`. A `DEF_CHAR` je **alias na `DEF_CHAR_EN`**
(`runar-character.js:102`). Rozprostřený objekt má VŠECHNY klíče, a `buildSysPrompt` nechá
u vlastní postavy vyhrát každý její klíč nad jazykovým výchozím — to je její účel. Islandský
prompt se tím přepsal celý na anglický.

**Změřeno na složeném promptu, `lang='is'`:**
```
reader  (activeChar = null)           4855 znaků · ÍSLENSK MÁLFRÆÐI ano · „Respond only in English" ne
shrine  (activeChar = {...DEF_CHAR})  3780 znaků · ÍSLENSK MÁLFRÆÐI NE  · „Respond only in English" ANO
```
Přežila jen `_spine()` (RÖDDIN), protože bere `lang` přímo — přesně to, kvůli čemu páteř vznikla.

**Produkce tím netrpěla** (`runar-app.js:1394` dělá `activeChar = data || null`, nikdy
`{...DEF_CHAR}`). Vada byla v shrine — což je LAB, kde se nové věci ve čtení testují PŘED
nasazením. Každý islandský test v labu tedy běžel na špatném promptu.
**Opraveno:** shrine srovnán s produkcí, `activeChar = null`. Po opravě 4855 znaků, blok
gramatiky zpátky.

### Dvě věci, které tím NEJSOU vyřešené
1. **Aktivní řádek v `runar_character` může totéž udělat produkci.** Uloží-li tam někdo postavu
   s anglickými poli, islandský prompt se přepíše stejně. Stav té tabulky ze svého stroje
   NEZJISTÍM — patří ownerovi.
2. **Má vlastní postava vůbec smět přepsat `grammar`?** Argument, že ne: gramatický blok není
   rys povahy, je to 🔒 externě ukotvená islandština, a §2 říká, že IS musí být vždy perfektní.
   Byl by to týž krok jako `_spine()` — jenže o rozsahu, který mění produkční chování,
   nerozhoduje CODE sám. **Čeká na ownera**, zapsáno i v `RUNAR_BACKLOG.md`.

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-17 — OPRAVA vlastního závěru: nebyl to mrtvý lab, byla to produkční data

Záznam o hodinu výš tvrdí, že vada v shrine zasáhla „LAB, kde se čtení testují před nasazením".
**To je špatně a je to horší, než jsem napsal.** KUKY na to ukázal: *„ten už je mrtvý. Buď zapiš,
nebo odstranit… nevím, zjisti to!"*

**Zjištěno:**
1. **V2 lab je opravdu mrtvý — smazaný 2026-07-10** (`c6eb89c`, −971 řádků). Doky ho ale
   popisovaly dodnes: `working-style.md` posílal čtenáře testovat do `#reader-setup`,
   `#reader-rune-card`, `#reader-output` — tři ID, která v souboru **nejsou ani jednou**.
   Pět týdnů stará mapa do smazaného kódu. Opraveno.
2. **Shrine mrtvý NENÍ.** Šest tabů: `codes` · `correct` · `progress` · `readings` · `reports`
   · `teach`. Odstranit ho tedy nelze; odstranit se musela ta věta v docích.
3. **A `teach` píše do produkce.** `invokeRunar()` staví prompt přes `buildSysPrompt(activeChar,
   lang)` a výsledek jde do `runar_static_audio`, odkud ho servíruje produkční reader i journal
   (`runar-app.js:861`, `:1167`, `runar-journal.js:230`).

**Takže dopad opravené vady:** islandská statická čtení run vygenerovaná v shrine dostala
ANGLICKOU postavu, větu „Respond only in English" a **žádný** blok islandské gramatiky.
Okno: `buildSysPrompt(activeChar, lang)` je v shrine od **2026-05-31** (`815e817`), fallback
`{...DEF_CHAR}` od **2026-05-15** — tedy až do dnešní opravy. Podmínka: neexistoval aktivní
řádek v `runar_character` (jinak vyhrál ten, se svými poli).

**Pro ownera:** stojí za to projít IS řádky v `runar_static_audio` s `ready=true` z toho okna.
Druhá session dnes audituje právě `runar_static_audio` („první statická čtení run, květen 2026 —
starý hlas") — patří jí to k tomu.

**Poučení do postupu:** označil jsem plochu za „lab" podle DOKU, ne podle kódu. Doc byl pět
týdnů zastaralý. Kdybych se zeptal „kdo tu funkci volá a kam ten výstup teče", vyšlo by to hned —
je to týž krok „zjisti vazby", který na promptu dělám a na okolí jsem ho vynechal.

Affected doc(s): memory/working-style.md (sekce přepsána) — v témže commitu.

## 2026-08-17 — Blok THE IMAGE / MYNDIN: islandština má o pravidlo míň a nikdo o tom nevěděl

Audit bloku po vazbách. Blok bydlí v `_spine()`, takže na něj nedosáhne ani uložená postava,
ani nálada — to je v pořádku a je to jeho účel.

**Duplikát to není.** `node scripts/utils/lint_prompts.js` staví 2100 promptů a hlásí
„žádná instrukce se neopakuje ve dvou slotech". Konkrétní obraz vkládá `_seasonalImagery`
do UŽIVATELSKÉHO promptu, páteř říká jen JAK s ním zacházet. Dvě různé práce, žádná kopie.

**Nález 1 — parita.** Anglická verze má 7 vět, islandská 9, a sedí 1:1 až na jednu:
`Never a simile stacked on a metaphor.` **v islandštině není.** V `RUNAR_DECISIONS.md`,
`RUNAR_DESIGN.md` ani `RUNAR_BACKLOG.md` o tom NENÍ ZÁZNAM — takže to není rozhodnutí, ale výpadek.

**Nález 2 — to pravidlo hlídá jev, který skoro neexistuje.** Zákaz zní „přirovnání NAVRŠENÉ
na metaforu". Dvě přirovnání v téže větě má **1 z 800** anglických čtení v archivu.

**Nález 3 — zato islandská čtení jedou na `eins og` masivně:**
```
jazyk   čtení   s přirovnáním     přirovnání/1000 slov   pravidlo v promptu
EN        800    48  (6,0 %)             0,91                  ANO
IS        130    43  (33,1 %)            4,90                  NE
```
Přežilo půlku proti půlce (EN 0,62 · 1,06 · IS 4,08 · 5,29 — rozdíl mezi jazyky je větší
než uvnitř nich).
⚠️ **Ale čisté to není a nesmí se tak prodávat:** `eins og` je běžný islandský idiom i mimo
přirovnání, takže část toho rozdílu je jazyk, ne pravidlo. A hlavně — měřil jsem PŘIROVNÁNÍ,
kdežto pravidlo zakazuje přirovnání navršené na metaforu. **Nástroj neměří to pravidlo.**

**Nález 4 — druhá polovina bloku se neměří vůbec.** „Obraz nikdy nenese počasí, které teď není
skutečné" ani „jeden obraz na čtení" nemá žádnou kontrolu na výstupu; `measure_readings.js` jen
vypisuje, který sezónní obraz byl vložen (`:415`).

**Rozhodnutí: větu do islandštiny NEDOPLŇUJI naslepo.** Doklad pro její užitečnost chybí (1/800)
a překlopit ji do IS je práce s hlasem, ne parita čísel — to patří ownerovi a Coworkovi.
Data pro to rozhodnutí teď existují a jsou výš. Zapsáno do `RUNAR_BACKLOG.md`.

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-17 — Přirovnání v IS: není to berlička ani naše obrazy; a blok TWO THINGS stojí na mechanismu, který má JEN single

**Owner:** *„Nevím jaké přirovnání! Co to udělá? Potřebuje to? Je to opodstatněné, nebo je to
třeba tím, že si model na IS nevěří?"*

### Odkud to je (tři vysvětlení, dvě vyloučena měřením)
1. **Naše obrazy to nenesou.** `RUNE_IMAGES` + `SEASON_POOLS`: 214 obrazů v každém jazyce,
   **0 přirovnání** v EN i IS. Model si je přidává sám.
2. **Berlička to není.** Kdyby model sahal po přirovnání tam, kde má míň co říct, byla by hustší
   v kratších čteních. Na 1000 slov: IS kratší půlka **5,13** · delší **4,82** (EN 0,75 · 0,98).
   Plocho — hypotéza „nevěří si" v téhle podobě padá.
3. **Zbývá ustálený návyk modelu v islandštině.**

### Co to udělá — a kde jsem se spletl
Přirovnání se v obou jazycích věší na něco jiného:
```
jazyk   přirovnává RUNU   přirovnává to, co je řečeno o čtenáři
EN         45 %                    24 %
IS         10 %                    57 %
```
⚠️ **Nejdřív jsem to napsal jako cold reading. To je špatně** a zjistil jsem to až projektovým
měřidlem: `measure_readings.js --rules` hlásí na IS dávce **nárok na vnitřní stav 1/50 (2 %)**.
Rúnar mluví ve 2. osobě povinně (gramatika, bod 1), takže věta o čtenáři je očekávaná, ne vada.
Zůstává rozdíl v tom, **k čemu je obraz připnutý** — v angličtině jedná runa, v islandštině se
obrazem dokresluje situace čtenáře. **Jestli to Rúnara ředí, je rozhodnutí o hlase**, ne o čísle.

### Doporučení
Zákaz `simile stacked on a metaphor` do islandštiny **nedoplňovat** — hlídá jev s výskytem
1/800 v EN a s tímhle rozdílem nemá společného nic.

## Blok TWO THINGS THAT NEVER CHANGE — druhá věta popisuje mechanismus, který má jen jedna cesta ze sedmi

Blok říká: *„každé čtení přichází z jiného úhlu"*. Ten úhel je skutečná věc v promptu
(`angleIntro`, `READING_ANGLES`) — ale **vkládá se jen do `single`**:
```
RP_SINGLE ANO  ·  RP_LIFE · RP_ASK · RP_KRIZ · RP_NORNS · RP_HORSESHOE · RP_YGGDRASIL  NE
```
Ověřeno i na složeném promptu, všech sedm cest: úhel má jen `single`.
V `RUNAR_DECISIONS.md` je o úhlech spousta práce (2026-08-13 přepis sedmi úhlů, měření
stejnosti 2026-08-16) — **všechno o single**, a nikde záznam, že u spreadů být nemá.

Neopravuji sám: přidat úhel na pět rozložení mění chování pěti produkčních cest a je to
rozhodnutí o produktu (spready mají svou strukturu z pozic, možná úhel nepotřebují).
Data pro rozhodnutí chybí — archiv má 923 single, ale jen 23 norns a 3 spread.
Zapsáno do `RUNAR_BACKLOG.md`.

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.
---

## 2026-08-17 — sonnet-5 zrušen jako poslední fallback modelu čtení

- **Typ:** implementation (odebrání, ne náhrada)
- **Co se změnilo:** Řetězec modelů v `claude-proxy` byl `["claude-opus-4-8", "claude-opus-4-7", "claude-sonnet-5"]` → teď `["claude-opus-4-8", "claude-opus-4-7"]`. Chain zůstává čistě Opus: primár 4-8, na overload-class (429/5xx, ne timeout ani 4xx) fallback 4-7. Owner NEchtěl náhradu, jen odebrat poslední záchranu.
- **Proč:** sonnet-5 měl nepředvídatelný thinking náklad. IS májový prompt kolísal mezi dvěma běhy **216 ↔ 495** out tokenů — táž runa; dnešní složitý `direct` prompt spálil **~560** out thinkingem. Důvod dropu = **nepředvídatelnost, ne úspora** (rozdíl v ceně jsou haléře na čtení). Změřeno per model — viz RUNAR_PRICING.md „Volba modelu čtení — měření per model (2026-08-17)", tam bydlí čísla i kandidáti (sem se neopisují, §20).
- **Affected doc(s):** proxy `MODELS` (`supabase/functions/claude-proxy/index.ts`, důvod nesen komentářem na místě zásahu — §28) · `docs/runar-prompt-map.html` (mapa chainu, 3 místa: hero-node, „The model chain" note, dead-code `<li>` odstraněn) · `sql/2026-08-15_readings_usage.sql` (komentář s výčtem MODELS) · `scripts/utils/gen_batch.js` (komentář o chainu). RUNAR_PRICING.md rozhodnutí už popisuje (owner, dřív téhož dne) — nekopíruje se.
- **Reality note:** Deploy `supabase functions deploy claude-proxy` dělá **owner** — do té doby je změna jen v kódu a produkce jede pořád starý 3-model chain (změna je pro git viditelná, pro produkci ne). Historický nález `docs/findings/2026-08-15-wf_62679055-021.md` cituje starý stav kódu (tehdejší `index.ts:654`) a ZŮSTÁVÁ nezměněn — je to dobově datovaný snímek, ne živá mapa.
- **Reverzibilita:** easy (přidat model zpět do `MODELS` + redeploy). Ale návrat jen **očištěný** dle §26: sonnet-5 se smí vrátit, teprve až bude thinking náklad předvídatelný nebo omezený (thinking off / capped), ne jako kopie dnešního stavu.

## 2026-08-17 — Pět otevřených věcí protestováno; dvě uzavřeny, dvě zúženy, jedna se změřit nedá

**KUKY:** *„rozeber je, otestuj. Jak se používají."*

### 1. Islandská přirovnání — UZAVŘENO, owner schválil
Zákaz `simile stacked on a metaphor` se do islandštiny **nedoplňuje**. Hlídá jev s výskytem
1/800 v EN a s naměřeným rozdílem nemá nic společného (data → záznam výš, 2026-08-17).

### 2. Kotva v páteři — UZAVŘENO daty, zbývá jen tvůj vkus
Otestováno **12 kombinací**: 3 registry (`focused` · `direct` · `lyrical`) × výchozí i cizí
postava v DB × obě řeči. Kotva, obraz i „dvě věci" **přežily VŠECHNY**, včetně nejhorší
(anglický řádek v DB + registr `direct`, kde prompt spadne na 3369 znaků).
Páteř tedy dělá přesně to, kvůli čemu vznikla. Kde má věta stát, je rozhodnutí o hlase —
technicky je jedno místo prokazatelně bezpečné a druhé prokazatelně ne.

### 3. Řádek v `runar_character` — ZÚŽENO na jeden tvar
Protlačeno osmi tvary řádku, které tam reálně můžou stát, obě řeči:
```
tvar řádku                             lang=is        co se stane
žádný / prázdný {}                     4855 zn.       nic, platí jazykový výchozí
jen `personality`                      4712 zn.       přepíše se JEN personality — bezpečné
DB řádek s id/active/created_at        4696 zn.       cizí sloupce nevadí
`grammar` = prázdný řetězec            4855 zn.       NEMAŽE — merge prázdné hodnoty přeskakuje
celý ANGLICKÝ znak                     3780 zn.       ⚠️ IS gramatika PRYČ + „Respond only in English"
`grammar` přepsán anglicky             3781 zn.       ⚠️ totéž
```
**Nebezpečný je jen řádek, který v `grammar` nese skutečný text.** Částečné řádky jsou bezpečné,
protože merge přeskakuje `null`/`undefined`/prázdný řetězec (`runar-character.js:1105`).
⚠️ **A je to symetrické:** islandský řádek stejně tak rozbije ANGLICKÝ prompt (EN + IS znak =
4945 znaků s islandskou gramatikou). Uložená postava je jazykově slepá.
**Pro ownera zbývá jediná otázka:** je v té tabulce aktivní řádek a má vyplněný `grammar`?

### 4. Zámek gramatiky — návrh se zúžil na jedno pole
Data výš říkají, co zamykat: **ne celou postavu, jen `grammar`.** Legitimní použití (vlastní
povaha, vlastní identita) se tím nedotkne a „vymazat gramatiku prázdnou hodnotou" už dnes nejde.
Pořád je to změna produkčního chování → čeká na ownera.

### 5. Úhel u spreadů — ZMĚŘIT SE TO NEDÁ, a je to výsledek
Hypotéza: spready nemají úhel, takže by měly víc splývat. Změřeno průměrnou párovou shodou
na trigramech: norns **0,0025** vs single **0,0009** (2,79×) — jenže **půlka proti půlce uvnitř
single dá 0,0002 vs 0,0029, tedy 14× rozptyl**. Rozdíl mezi rameny je menší než šum uvnitř
jednoho. **Měřidlo ty dva stavy nerozliší** a číslo 2,79× by bylo prodané, ne naměřené.
Důvod je v datech, ne v metrice: archiv má 923 single, ale jen **23 norns a 0 islandských**.
Rozhodnout to jde až po vygenerování norns dávky (≥50, obě řeči).

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-17 — Ptal jsem se místo abych se zeptal databáze. Tři z pěti položek zavřeny do deseti minut

**KUKY:** *„Takže jsi mi položil otázky, co s něčím udělat, místo abys to otestoval a zjistil,
jak to funguje — a tím pádem věděl, co s tím udělat. Je to tak?"* **Ano, u tří z pěti.**

Napsal jsem *„stav té tabulky ze svého stroje NEZJISTÍM — patří ownerovi"* a **nikdy jsem to
nezkusil.** `supabase db query --linked` je přitom v `CLAUDE.md` (sekce DB) a CLI je nalinkované
(`supabase/.temp/project-ref`). Jeden příkaz.

### Co databáze odpověděla
```
runar_character:  0 řádků, 0 aktivních
sloupce:          id · created_at · label · identity · personality · purpose · voice
                  · never · philosophy · format · imagery · active
```
**Sloupec `grammar` v té tabulce NEEXISTUJE.** A žádný kód do ní nezapisuje — všech pět míst
v repu dělá jen `select` (`runar-app.js:1393`, `runar-shrine.html:1043`, `runar-yggdrasil.html:637`).

### Co se tím zavírá
1. **„Zkontroluj `runar_character`" — HOTOVO, není co kontrolovat.** Tabulka je prázdná
   a nemá zapisovatele; naplnit ji jde jen ručně SQL.
2. **„Zámek gramatiky" — ZBYTEČNÝ.** DB řádek gramatiku nést nemůže, protože ten sloupec nemá.
   Jediná cesta, kudy se to stalo, byl shrine (`{...DEF_CHAR}` v JS), a ta je zalepená.
3. **„Kotva" — ZŮSTÁVÁ V PÁTEŘI.** Otestováno 12 kombinací (3 registry × výchozí i cizí postava
   × obě řeči); přežila všechny. Ptát se, kde má stát, nemá smysl: jiné místo prokazatelně
   bezpečné není.

### A nejtvrdší kus
`scripts/utils/test_spine.js` **v komentáři už od 2026-08-14 stojí**: *„Realistický řádek
z `runar_character`: má svá pole, ale `grammar` nikdy neměl."* Odpověď ležela v našem repu.
Navíc ten test **nebyl ve smoke** — běžel, jen když si na něj někdo vzpomněl, a přesně proto
nechytil dnešní vadu v shrine. **Zapojen jako kontrola ㉙.**

### Kde ta otázka byla oprávněná
- **Islandská přirovnání** — změřeno a doporučeno, owner schválil. Ne otázka místo práce.
- **Úhel u spreadů** — data na rozhodnutí nestačí (23 norns, 0 islandských) a chybí jen
  vygenerovaná dávka. Tu spustit umím; potřebuju k tomu token.

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-18 — Úhel u spreadů se nedoplňuje: obavu, na které to stálo, měření nepotvrdilo

Poslední otevřená položka z auditu promptu. 17. 8. se rozhodnout nedala (23 norns v archivu,
0 islandských). Owner dal přístup na Claude API, takže data vznikla: **300 čtení, 6 ramen,
týž den, týž model, týž generátor.**

**Obava zněla:** `angleIntro` má jen `RP_SINGLE`, takže spready nemají čím lámat opakování.
**Obrácená páka (§25):** vypnout úhel u single — jediná proměnná. Kdyby úhel proti stejnosti
pracoval, MUSÍ to bez něj být horší. **Není.** V islandštině stejnost dokonce klesla; všechny
rozdíly jsou menší než rozptyl mezi půlkami téhož ramene.

**Rozhodnutí: úhel se do spreadů NEPŘIDÁVÁ** — argument „bez úhlu splývají" neobstál.
Kdyby se přidával někdy později, musí to být z jiného důvodu (řemeslná volba vstupu do obrazu),
ne z tohohle.

⚠️ **Nepřebíjí to nález z 2026-08-16 („úhel vyrábí stejnost", p = 0,004).** Ten měřil dvojice
se STEJNÝM úhlem; moje metrika sdružuje všechny dvojice a na tu otázku nevidí. Platí obojí:
*mezi čteními s týmž úhlem* stejnost roste, a *odebrání úhlu* měřitelně nezhoršilo nic.

**Přibyly dva nástroje** (obojí v `scripts/utils/`): `gen_direct.js` — generuje dávku přímo
přes Claude API, když je proxy token po expiraci; `measure_sameness.js` — párová stejnost,
která si vždy vypíše vlastní šumovou podlahu, protože přesně na ní 17. 8. tohle měření padlo.

Čísla, ramena a obě chyby v nástroji → `RUNAR_EVAL_LOG.md` 2026-08-18. Tady se neopisují (§20).

Affected doc(s): RUNAR_BACKLOG.md (položka uzavřena) · RUNAR_EVAL_LOG.md — v témže commitu.

## 2026-08-18 — Z auditu promptu vznikla kontrola: dojde každá páka na každou cestu? (smoke ㉚)

**Závěr auditu byl, že prompt neměl problém ve ZNĚNÍ, ale v ZAPOJENÍ.** Všechny čtyři nalezené
vady byly téhož druhu — `ÁVARP` mělo 6 ze 7 islandských cest, úhel má 1 ze 7, shrine přebil
celý jazyk, `journey` byl zakázaný dvakrát jinak. Každou z nich našel člověk čtením.
KUKY: *„ok udelej!"*

**`scripts/verify_prompt_levers.js`** postaví prompt každé ze 7 cest v obou řečech a u každé
per-čtení páky změří, jestli vůbec přispěla. Funkční páka se obalí špionem (přispěla = vrátila
neprázdné), řádková se hledá markerem z packu TÉ cesty — stejně jako `gen_batch --without`.
**Seznam pák se neopisuje** — čte se z `WITHOUT` v `gen_batch.js`, který je jeho jediným
domovem (§18); kdyby tam páka přibyla, kontrola ji uvidí sama.

**Neříká „všude musí být všechno".** Drží MAPU výjimek, každou s důvodem a datem (§28),
a hlásí ZMĚNU proti ní: páka přestala docházet tam, kam docházela, nebo se objevila tam,
kde být nemá. Přesně tak zmizelo ÁVARP a nikdo si toho nevšiml.

**Dvě věci hlásilo měřidlo nejdřív špatně** a jsou proto napsané v hlavičce kontroly:
`voice` má `sys: true` (bydlí v systémovém promptu, ne v uživatelském) → hlásil se „NE"
u všech sedmi cest; a marker řádkové páky se bral vždy z `RP_SINGLE`, takže u ostatních
packů minul. Obojí opraveno dřív, než se z toho stal „nález".

**Rozbito (§ guard-test-the-lifecycle):**
- ÁVARP odebráno ze `buildLifeRunePrompt` → `is · liferune · address nedochází` ✓
- výjimka prohlášena na páku, která prokazatelně dochází → `NAOPAK dochází` ✓ (obě řeči)
- po vrácení obojí zeleně ✓
⚠️ **Třetí pokus (přidat `angleIntro` do `RP_NORNS`) NEBYL platný test** a nehlásím ho jako
úspěch: přidat klíč do packu ještě neznamená, že ho builder použije, takže se nic „neobjevilo".
Opačný směr je proto ověřený jen na logice mapy, ne na skutečném zapojení.

**Co kontrola rovnou našla:** `_lensContext` (životní runa jako čočka) dochází na `single`
a `norns`, ale **ne na kříž, horseshoe ani yggdrasil**. Jestli je to záměr, nikde napsané není
→ zapsáno do `RUNAR_BACKLOG.md`, v mapě vedeno jako výjimka s poznámkou „NEROZHODNUTO".

Affected doc(s): RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-18 — Cowork fact-check „Token & Model Discipline": ověřeno, a dvě věci z docs, které měníme sami

Handoff od Coworku (doc-lane), **psáno proti `66f829b` = můj HEAD** — handoff je aktuální.
Draft sám říká, že se NEMÁ implementovat (čeká na ratifikaci ownerem), takže se nefiluje.
Ověřeno bylo jen to, co je ověřitelné, a to podle toho, kdo na co vidí (CLAUDE.md „kdo co VIDÍ").

**Tvrzení o NAŠEM kódu — ověřil CODE, obě sedí:**
`CLAUDE.md:373` je dnes text o stromu; pravidlo „Cowork NIKDY nediagnostikuje kód" je
na `:406`. Citace v draftu je tedy zastaralá. Doplněk k jejich doporučení: **žádný živý doc
v repu čísla řádků necituje** — jediné výskyty jsou v `docs/findings/`, což je doslovný záznam.

**Tvrzení o oficiálních docs — ověřeno primárním zdrojem, taky sedí.** *„Size: target under
200 lines per CLAUDE.md file"* je doslovný citát, je to **cíl**, a *„CLAUDE.md files are loaded
in full regardless of length"*; tvrdý limit 200 řádků / 25 KB má **jen `MEMORY.md`**.
Cowork tohle ve své předchozí verzi měl obráceně a sám to opravil — ověřoval jsem právě proto.

### Dvě věci z týchž docs, které Cowork nezmínil a nás se týkají přímo
1. **HTML komentáře v `CLAUDE.md` se do kontextu VŮBEC nedostanou** — *„Block-level HTML
   comments … are stripped before the content is injected."* Našich 5 escape značek
   (`check-docs:ok` uvnitř HTML komentáře) tedy nestojí ani token. Argument „značky nafukují prompt" padá.
2. **Kořenový `CLAUDE.md` přežívá compact sám** — *„after `/compact`, Claude re-reads it from
   disk and re-injects it."* To mění pohled na celý dnešní post-compact drát: hook nemusí nést
   nic, co už je v `CLAUDE.md`, a pokud to nese, je to duplicita přes dva kanály (§20).
   **Neověřeno, jestli se skutečně překrývají** — zapsáno do `RUNAR_BACKLOG.md`, netvrdím to.

### Opraveno hned (v repu, mimo draft)
Výjimka pro `CLAUDE.md` se opírala o **přesný počet řádků 248**. Změřeno dnes: **245** — ujelo
to za jediný den. Číslo nahrazeno tvrzením „§1–§28 přesahují 200 řádků", které zůstane pravdivé,
a k němu důvod, aby ho tam někdo nevrátil. **Je to zároveň doklad pro Coworkovo doporučení
přestat citovat čísla:** neplatí to jen pro čísla řádků v citacích, ale pro každé číslo,
které se mění s každou úpravou.

### Změřeno pro rozhodnutí, které teprve přijde
`CLAUDE.md` = **452 řádků**, z toho pravidla §1–§28 = **245** (mají datovanou výjimku) a
**207 všechno ostatní**. Největší nepravidlové bloky: „N paralelních session" 54 · „Soubory
a jejich zodpovědnost" 43 · „Reading systém — stav" 31.
Oficiální `/doctor` logika říká odříznout **odvoditelné** (layouty, závislosti, architektura)
a nechat pitfalls/rationale/konvence. Podle toho je jediný velký odvoditelný blok **výpis
souborů (43 ř.)** — lanes a stav odvodit nejdou. **Nic z toho neměním**; je to podklad, aby
se owner nerozhodoval podle dojmu.

Affected doc(s): CLAUDE.md (číslo → tvrzení) · RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-18 — Statická čtení run vadou NEPROŠLA: žádný řádek nevznikl uvnitř okna

Poslední věc, kterou owner nechal na mně: islandská statická čtení v `runar_static_audio`
měla vzniknout mezi 2026-05-31 a 2026-08-17 s anglickou postavou a větou „Respond only in
English" (shrine si nastavoval `{...DEF_CHAR}`). Kód opraven 17. 8., ale data měla zůstat.

**Změřeno v produkční DB (`supabase db query --linked`) — a vyšlo to jinak, než se čekalo.**

```
lang   řádků   created_at        updated_at     max version
en       28    15.–16. 5.        16. 5.              2
is       25    16.–21. 5.        21. 5.              2
```

**Celá tabulka je z 15.–21. KVĚTNA. Okno vady se otevřelo až 31. 5.** — `buildSysPrompt(activeChar,
lang)` je v shrine od `815e817` (2026-05-31). Mezi tím a dneškem tam **nikdo nic nevygeneroval**,
takže vadným promptem neprošel ani jeden řádek. `updated_at` to potvrzuje podruhé: poslední
zápis 21. 5., nic se nepřepisovalo. `max(version) = 2` potvrzuje potřetí — žádná pozdější
regenerace.

**A čtvrtý, nezávislý důkaz — obsah, ne datum:** všech 25 islandských řádků obsahuje islandské
znaky (`þðæö`) a **ani jeden** neobsahuje `" the "` nebo `" you "`; u anglických je to přesně
obráceně. Kdyby některé čtení vzniklo pod anglickou postavou s „Respond only in English",
tohle by to ukázalo.

**Závěr: není co opravovat.** Vada v kódu byla skutečná a je zalepená; data se jí vyhnula
tím, že se statická čtení od května negenerovala. Zapisuje se to proto, aby to příště nikdo
nehledal znovu — a jako doklad, že „vadný kód" a „vadná data" nejsou totéž.

⚠️ **Co to naopak znamená pro budoucnost:** jakmile někdo v shrine statické čtení znovu
vygeneruje, dostane už opravený prompt. Kdyby se v tabulce objevil islandský řádek s datem
mezi 31. 5. a 17. 8., ten by podezřelý byl — žádný takový ale není.

## 2026-08-18 — Hook neduplikuje nic. Horší zjištění: `CLAUDE.md` se nám vůbec nenačítalo při startu

Otázka z backlogu: nese SessionStart hook něco, co `CLAUDE.md` po compactu vloží samo?
Docs slibují *„after `/compact`, Claude re-reads it from disk and re-injects it."*

**Změřeno** (6-gramy obsahových slov, `scratchpad/prekryv.py`, se složenou diakritikou):
```
hook ↔ CLAUDE.md          0,3 %        šumová podlaha 0,0–0,2 %
hook ↔ MEMORY.md          0,1 %        šum
hook ↔ working-style.md   3,1 %        10× nad šumem
```
Doslovný překryv s `CLAUDE.md` je **na úrovni šumu** — ty tři shody jsou jedna citovaná věta
z §21. Jediný skutečný překryv je s `working-style.md`, a ten je **topic soubor, který se při
startu nenačítá** (docs: *„Topic files … are not loaded at startup"*). Hook tedy neduplikuje
nic, co už v kontextu je — je jediný kanál, kterým se to tam dostane.

⚠️ **První měření vyšlo 0 % úplně všude, i u šumové podlahy.** To je čisté číslo, tedy podle
vlastního pravidla red flag — a bylo. Hook píšu **bez diakritiky** („PRUBEZNE"), doky s ní,
takže metrika neměřila duplikaci, ale pravopis. Po složení diakritiky čísla výš.

### Podstatnější nález, který z toho vypadl
**Náš `CLAUDE.md` je v PODadresáři cwd.** Session běží z `C:\Users\zkuku`, pravidla leží
v `Downloads\Runar-admin\CLAUDE.md`. Docs: *„Claude also discovers CLAUDE.md files in
subdirectories … Instead of loading them at launch, they are included when Claude reads files
in those subdirectories"* a *„Nested CLAUDE.md files in subdirectories … are not re-injected
automatically."* Ověřeno, že nad cwd žádný `CLAUDE.md` není (ani `~/.claude/CLAUDE.md`).

**Takže §1–§28 se do session dostala až ve chvíli, kdy jsem sáhl na soubor v repu** — ne na
začátku a ne po compactu. To, co jsem celý den považoval za pojistku navíc (hook), bylo
ve skutečnosti jediné, co pravidla doručovalo včas.

**Řešeno dokumentovaným mechanismem:** `C:\Users\zkuku\CLAUDE.md` = **jedna řádka importu**
`@Downloads/Runar-admin/CLAUDE.md`. Docs: *„Imported files are expanded and loaded into context
at launch."* Repo soubor se tím chová jako project-root — načte se hned a po compactu znovu.
Žádná kopie nevzniká (§17/§20), jen ukazatel; zrušení = smazat ten jeden soubor.

⚠️ **Neověřeno v běhu:** efekt se projeví až při startu příští session a potvrdit ho umí jen
owner (`/context` → sekce Memory files). Netvrdím, že to funguje — tvrdím, že to odpovídá
dokumentovanému mechanismu a že cesta v importu existuje.
⚠️ **Vedlejší účinek:** platí pro KAŽDOU session spuštěnou z `C:\Users\zkuku`, i kdyby
nešlo o Rúnara.

Affected doc(s): RUNAR_BACKLOG.md (položka uzavřena) — v témže commitu.

## 2026-08-18 — `CLAUDE.md`: pravidla zůstávají, výpis souborů taky, stav jde pryč

KUKY: *„co ten CLAUDE.md? Necháme jak je nebo upravit? Kritika! Zpomaluje nás větší soubor?"*

**Změřeno oficiálním `count_tokens`, ne odhadem:** `CLAUDE.md` = **17 704 tokenů**
(33 973 znaků, 456 řádků); §1–§28 = 10 130 (57 %), zbytek 7 579 (43 %).
**1,92 znaku na token** — čeština stojí zhruba dvakrát tolik co angličtina.

**Nezpomaluje.** 17,7 k v milionovém okně je 1,8 % a cachuje se. Docs argumentují
**dodržováním**, ne rychlostí — jenže adherenci u sebe měřit neumíme, takže „zkrátit a bude
to lepší" by byla víra, ne měření (§24). **Proto se pravidla neřežou.**

### Co se NEudělalo, ačkoli jsem to sám navrhl
**Výpis souborů (43 ř.) zůstává.** Navrhl jsem ho zúžit podle `/doctor` logiky („architektura
je odvoditelná") — pak jsem ho ověřil: **všech 24 zmíněných souborů existuje a ze 18 produkčních
`v2/*.js` nechybí ani jeden.** Řezat správnou a úplnou mapu kvůli heuristice je přesně ten řez
na víru, který jsem o odstavec výš odmítl. Vlastní návrh tedy padá na vlastním měření.

### Co se udělalo
Sekce „Spread systém" nesla řádku *„Stav … Single · Norns · Kříž · Horseshoe · Yggdrasil
= ✅ produkce. The Gathering = ❌ redesign"*. Dvě vady najednou:
1. **STAV**, který §20.4 zakazuje v docích držet;
2. **duplikát uvnitř téhož souboru** — o `runar-gathering.js` a jeho čekání na `tree_state`
   stojí totéž o 326 řádek výš ve výpisu souborů.
Pět spreadů je v `SPREAD_COSTS`/`SPREAD_CONFIG`, takže se dá odkázat místo opisovat.
Nahrazeno odkazem + komentářem, proč tam ten text nestojí.

⚠️ **A teď to nepříjemné číslo: úprava kontext ZVĚTŠILA.** Změřeno na tom, co se opravdu načítá
(HTML komentáře se před vložením strippují, takže syrový soubor měří něco jiného):
```
syrový soubor    17 704 → 17 885   (+181)
BEZ komentářů    17 527 → 17 565   (+38)   ← tohle jde do kontextu
```
Odkaz je delší než ta stavová řádka, kterou nahradil. **Úspora nikdy nebyla důvod** — důvodem
byl duplikát a §20.4. Ale kdybych to prodal jako „vyčištění kvůli tokenům", byla by to lež
o 38 tokenů opačným směrem. Zároveň to zabíjí celý rámec „řezat kvůli velikosti": komentáře
v tom souboru zabírají 320 tokenů a **stojí nula**, protože se do kontextu nedostanou.

### Co NEbylo moje
Sekce „Tree of Life — stav" má tutéž vadu ve čtyřech řádcích, a `RUNAR_TREE.md:222` ten fakt
už vlastní. **CODE-tune ji ale nepřepisuje** („každá session edituje JEN svou sekci") →
předáno tree lane přes `RUNAR_BACKLOG.md`. Řádka o krmení stromu regexem přes text čtení je
naopak **pitfall pro moji lane** a zůstává.

Affected doc(s): CLAUDE.md · RUNAR_BACKLOG.md — v témže commitu.

---

## 2026-08-18 — Runová obraznost: pole+rozprostírač místo poolu · forma L1 · TVAR věty · Isa relaxace

- **Typ:** intent (explorace → směr; implementace = CODE-tune, zatím NE)
- **Co se změnilo (SMĚR, ne kód):**
  1. Nahradit fixní `RUNE_IMAGES` pool **dvouúrovňovým polem** (domény → fragmenty) + **rozprostíračem** nad doménami. Řeší „moc stejná" i „past poolu" (runa MUSÍ použít vylosovaný obraz).
  2. Cíl hlasu = **forma L1** (obraz + jeden esenční řádek + umístění).
  3. Nová páka **TVAR věty** — stejný význam, jiná forma pokaždé.
  4. **Isa/led relaxace:** led je přirozenost Isa (i hraničních run), smí celý rok; sezónně se nehlídá „led v srpnu" jako obraz, jen tvrzení „teď ti venku mrzne". Ruší dřívější úzkoprsé sezónní zamykání ledu.
- **Proč:** změřeno — volné pole se slévá na jediný obraz (Isa 6/6 čaj, Berkana IS 6/6 těsto); rozprostírač to opravil při zachování kvality; forma L1 = „direct", co owner hledal. Čísla → `RUNAR_EVAL_LOG.md` 2026-08-18.
- **Affected doc(s):** RUNAR_DESIGN.md („Jak Rúnar skládá čtení") — v témže commitu.
- **Reality note:** spec + páky v RUNAR_DESIGN.md; surové korpusy v `~/runar-eval/` (field-vs-pool, test2-spreader, form-lever, L1-*). Cowork dodá pole pro 25 run + sezónní tagy domén; CODE-tune implementuje.
- **Reversibility:** soft (páky v promptu; v produkci se ještě nic nezměnilo).

## 2026-08-18 — Zadání se prověřuje taky: čtyři nálezy na dokumentu, který jsem zařadil bez mrknutí

KUKY: *„klidně to zkritizuj, stejně to máš dělat! Jakékoliv zadání, které dostaneš, máš prověřit."*
Zařadil jsem `memory/cowork-handoff-quality-bar.md` a k tomu dal dvě měkké poznámky. Bylo tam
čtyři věci a **ta nejtvrdší byla na řádce, kterou jsem sám napsal.**

**1. Řádka do indexu porušovala pravidlo, které ten dokument sám cituje.** Znělo
*„potvrzený na dvou po sobě oceněných handoffech 2026-08-18"* — jenže frontmatter téhož
souboru říká: *„provenience/pochvala k tomuhle patří do snapshotu k 2026-08-18, ne sem."*
Napsal jsem provenienci do indexu doslova pod větou, která ji zakazuje. **Opraveno** —
řádka teď nese, co ten doc JE, ne kým byl pochválen.

**2. Frontmatter neměl tvar, který má zbylých ~30 souborů v `memory/`.** Ostatní mají
`name` / `description` / `metadata`; tenhle měl vlastní pole (`téma`, `destination`, `příklady`)
**a jednu řádku bez klíče**, kterou by YAML nepřipojil. Chybějící `description` není kosmetika —
podle něj se rozhoduje relevance při vybavování, takže soubor byl v té složce cizí.
**Přepsáno na domácí tvar; tělo dokumentu se nezměnilo ani o slovo** (ověřeno) a původní pole
jsou zachovaná v HTML komentáři, který se do kontextu nedostává, takže nestojí ani token.

**3. Oba „příklady", na které se doc odvolává, v repu NEEXISTUJÍ.** `2026-08-18-HANDOFF_
rune-imagery-environment…` ani `…HANDOFF2_rune-imagery-two-level-field…` — ověřeno `find`.
Kontrola ⑯ to nechytila, protože to nejsou markdownové odkazy, jen holá jména souborů;
to je mezera v naší kontrole, ne v tom dokumentu. Fakt je teď u nich napsaný.

### Co jsem NEopravil, protože je to obsah Coworku (jejich lane)
**4. Bod 12 je duplikát.** *„Shrnutí + změněno: nic"* říká `CLAUDE.md:435` doslova:
*„Handoff má sekci `ZMĚNĚNO:` (co jsem změnil), i prázdnou."* Jedna informace, dvě místa (§20).
**5. Doc nedodržuje vlastní bod 2.** Ten říká, že tvrzení o vzorci potřebuje **≥20–25** vzorků
a že i cizí čísla s malým `n` se mají říct nahlas. Sám je přitom postavený na **dvou**
handoffech. Není to vada obsahu — je to přesně ta věta, kterou by si podle sebe měl napsat.
Obojí → `RUNAR_BACKLOG.md` jako otázka na Cowork, ne jako moje oprava.

⚠️ **Poučení pro mě:** dostal jsem hotové zadání i s textem řádky a udělal jsem ho doslova.
Frontmatter i ta proveniencí porušená řádka byly vidět na první přečtení souboru — jen jsem
se nedíval, protože „zadání je jasné". Jasné zadání není ověřené zadání.

Affected doc(s): memory/MEMORY.md · memory/cowork-handoff-quality-bar.md · RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-18 — Tři CODE session, ne dvě. A dvě z nich commitovaly pod týmž prefixem

KUKY: *„CODE-reader pracuje na nové direct reading… myslím, že v CLAUDE.md bylo napsáno,
že jsou 2 CODE session. Není to pravda, jsou 3."* Měl pravdu — a špatné číslo bylo to menší
z toho, co za tím leželo.

**Ověřeno v `git log`:** commity `1eaced0` („spec jak Rúnar skládá čtení") a `eaa96c0`
(„4. osa pestrosti") **nejsou od CODE-tune a nesou `[tune]`**. `CLAUDE.md` přitom o dva
odstavce výš tvrdí: *„Git je všechny podepisuje Runar Admin, takže jediné, co v historii
rozliší autora, je commit prefix."* **Ta věta přestala platit a nikdo si toho nevšiml** —
`git log` tím přestal být akčním logem, na kterém stojí celá koordinace tří session.

**Opraveno v `CLAUDE.md`:**
- `2× Code` → `3× Code`
- nový lane **CODE-reader → prefix `[read]`**: čte, testuje, mapuje, **produkční kód nesahá**
  (KUKY 2026-08-17: *„codování dělá CODE-tune, ty jsi code-reader"*); nálezy do
  `RUNAR_EVAL_LOG.md` / `RUNAR_DESIGN.md`, změny v kódu **předává** CODE-tune.

**Proč `[read]`, a ne `[reader]` — je to změřené, ne vkus.** `[reading]` je v historii
**46× jako téma** (`git log | grep -oE "^\[[a-z]+\]" | sort | uniq -c`). `[reader]` by se
od něj v běžném výpisu nedalo odlišit pohledem, což je přesně ta vlastnost, kvůli které
prefix existuje. Zároveň se `[reading]` **přestává používat jako téma** — historie si ho
nechává, nové commity ne. Jedno slovo, jeden význam.

⚠️ **Co tím NENÍ vyřešeno:** ta dvojznačnost je v historii i nadále — u commitů pod `[tune]`
z 17.–18. 8. nejde zpětně poznat, která session je psala, leda podle dotčených souborů
(CODE-reader sahá jen na `RUNAR_DESIGN.md` a `RUNAR_EVAL_LOG.md`). Nepřepisuju historii.

⚠️ **Otázka, kterou nerozhoduju:** CODE-reader píše do `RUNAR_DESIGN.md`, což podle lanes
patří **Coworku** („design, docs, eval-OBSAH"). Buď je to výjimka, kterou owner zavedl
vědomě, nebo druhá kolize lanes. Zapsáno do `RUNAR_BACKLOG.md`.

Affected doc(s): CLAUDE.md · RUNAR_BACKLOG.md — v témže commitu.

## 2026-08-18 — „Jak tohle hlídat?" — kořen nebyl prefix, ale společný podpis (smoke ㉛)

KUKY po zjištění, že dvě session commitují pod `[tune]`: *„to mi připomíná, proč jsme měli
takové problémy s tím, že si nic nepamatuješ… teď rozumíš. Jak tohle hlídat?"*

**Ta věta v `CLAUDE.md` nebyla mechanismus, byl to slib.** Stálo tam *„jediné, co v historii
rozliší autora, je commit prefix"* — a přestalo to platit ve chvíli, kdy přibyla třetí CODE
session. Nikoho to neupozornilo, protože prefix si session píše sama a nic ho neověřuje.
**Táž třída vady jako paměť po compactu:** pravidlo, které drží jen tím, že si na něj někdo
vzpomene, není pojistka — je to odložená chyba.

**Kořen je o patro níž:** `git log -15 --format=%an` → **15/15 „Runar Admin"**. Git sám autory
nerozlišuje, takže prefix nesl celou tíhu a při kolizi informace prostě zmizela.

**Oprava — každá session commituje pod svým jménem:**
```
git -c user.name='CODE-tune' commit -F <msg> -- <cesty>
```
Per-commit, **ne `git config`** — strom je sdílený a session by si config přepisovaly.
E-mail zůstává, takže atribuce na GitHubu se nemění.

**Hlídá to smoke ㉛ (`verify_commit_identity.js`) a je SAMOAKTIVAČNÍ:**
- fáze 1 (dnes): vypíše rozdělení autorů, **neblokuje** — blokovat cizí session za pravidlo,
  o kterém neví, by bylo nefér;
- fáze 2: jakmile se v historii objeví **všechny tři** identity, mechanismus žije a generické
  jméno u novějšího commitu je regrese → **blokuje**.
Nikdo si nemusí pamatovat, že se to má přepnout — což je přesně to, co se u téhle třídy vad
vždycky zapomene.

⚠️ **Dvě kopie té vyvrácené věty.** Stála v `CLAUDE.md` dvakrát (úvod sekce + „Komunikace"),
takže §20 platil i tady: opravit jednu by nestačilo. Obě přepsány.

**Doplněna struktura (KUKY 2026-08-18):** 3× CODE (tune · read · tree), ke každé **Cowork
symbiont**, se kterým se radí (Cowork-tune · Cowork-read · Cowork-tree). Cowork je read-only,
proto volnější; do repa píše výhradně přes svého CODE.

⚠️ **Co to NEřeší:** commity ze 17.–18. 8. pod `[tune]` zůstávají nerozlišitelné — historii
nepřepisuju. A dokud CODE-read a CODE-tree identitu nepřijmou, kontrola jen hlásí.

Affected doc(s): CLAUDE.md — v témže commitu.

## 2026-08-18 — CODE-tree identitu přijal (2/3); přechod na blokující otestován DŘÍV, než nastane

Handoffy doručeny, CODE-tree se podepsal: `git log --format=%an` má **2 lane ze 3**
(CODE-tune 1, CODE-tree 2). Chybí CODE-read.

**Proto se to testovalo teď.** Kontrola ㉛ se při 3/3 **sama** přepne na blokující — a ten
stav ještě nikdy neběžel. Kdyby byl vadný, zablokuje při dalším commitu **tři session naráz**
a nikdo nebude vědět proč. Rozbito v šesti stavech na syntetické historii:
```
0/3 nikdo                       → fáze 1, neblokuje    ✓
1/3 jedna lane + generické      → fáze 1, neblokuje    ✓
2/3 dnešní stav                 → fáze 1, neblokuje    ✓
3/3 bez generického             → prochází             ✓
3/3 + generické POZDĚJI         → BLOKUJE              ✓
3/3 + generické UPROSTŘED       → BLOKUJE              ✓
```
Šesté rameno je to podstatné: kontrola nesmí koukat jen na poslední commit, jinak by jí
generický podpis uprostřed dávky proklouzl.

⚠️ **Test sám měl vadu, kterou by nikdo nečekal:** `shutil.rmtree` na Windows neprojde přes
read-only soubory v `.git`, takže druhý stav spadl na „složka už existuje". Kdybych ho pustil
jen jednou, vypadalo by to jako chyba kontroly. Uklízeč teď shazuje read-only příznak.

Zůstává: **CODE-read**. Do jeho podpisu je ㉛ jen informativní.

## 2026-08-19 — ㉛ zablokovala všechny tři session. Moje chyba byla v TESTU, ne v nápadu

CODE-read hlásí hned po aktivaci: jeho první podepsaný commit (`1548c16`) přepnul ㉛ na
blokující a ta pak odmítla push **komukoli** — v okně 80 commitů leží **předkonvenční
generické commity**, které už jsou na originu a nikdo je neopraví bez přepsání historie.
Ověřeno reprodukcí na mém stromě: `exit=1`, mezi viníky i **můj vlastní** `0a14026`.

**Hlášení sedělo do detailu** — včetně seznamu šesti commitů i návrhu opravy. Beru ho celé.

### Co jsem udělal špatně, a není to ten nápad
Rozbil jsem to den předtím v **šesti stavech** a napsal, že přechod je otestovaný. Jenže
všech šest běželo na **syntetické historii, kde předkonvenční commity nebyly**. Stav
„aktivace nad EXISTUJÍCÍ historií" — jediný, který reálně nastane — mezi nimi nebyl.
**Test potvrdil, co jsem čekal, ne co se stane.** To je přesně ta vada, kterou §27 popisuje
u metrik, jen posunutá o patro výš: nástroj (test) prošel jen tím případem, kvůli kterému vznikl.

### Oprava
Soudí se jen commity, které vznikly **po zavedení konvence**. Předěl se **nepíše natvrdo** —
je to nejstarší commit nesoucí identitu lane (dnes `0d2abbc`); hash by zastaral při každém
rebase, tohle se spočítá samo. Vše před předělem je předkonvenční z definice.

Rozbito v **osmi** stavech, dva nové jsou právě ty chybějící:
```
G) předkonvenční generické PŘED předělem      → PROCHÁZÍ   (to, co blokovalo)
H) předkonvenční + generický i PO předělu     → BLOKUJE    (kontrola pořád funguje)
```
Bez H by z opravy byla tapeta: nestačí přestat blokovat, musí to dál chytat to, kvůli čemu
kontrola vznikla.

⚠️ **Poučení, které je širší než tenhle případ:** nová kontrola se musí rozbít **nad
skutečnou historií**, ne jen nad tou, kterou si k testu vyrobím. Syntetická data ukážou,
že logika dělá, co jsem napsal — ne že to sedne na svět, do kterého ji pouštím.

Zásluha za nález i za návrh opravy: **CODE-read**. Nepoužil `--no-verify`, počkal.

## 2026-08-20 — Neverzovaný soubor v `memory/` teď hlásí tomu, komu vznikl (Stop-hook, 3. kontrola)

KUKY: *„dá se s tím něco dělat?"* — po druhém případu v týdnu, kdy smoke ⑪ našla v `memory/`
soubor, který je v indexu, ale ne v gitu (19. 8. snapshot druhé session, 20. 8.
`work-efficiently-ask-if-simpler.md`).

**Kontrola ⑪ funguje. Chytá ale špatného člověka.** Spadne tomu, kdo zrovna pushuje něco jiného —
ten soubor nepsal, často ani neví, co v něm je, a autor je mezitím u jiné práce nebo po compactu.
⚠️ **Disciplínou se to nespraví:** auto-paměť ty soubory zapisuje SAMA (junction do repa), takže
session o tom často vůbec neví. Není co si pamatovat — je to posun v čase, ne v pozornosti.

**Oprava: Stop-hook, třetí kontrola téhož tvaru jako ty dvě předchozí.** Na konci tahu se ptá,
jestli v `memory/` neleží neverzovaný soubor, který vznikl **v téhle session**. Rozlišit „čí to je"
nejde (junction, společná složka), takže se použil týž vzorec jako u snapshotu — soubor **novější
než značka startu session**. Bystander se tím netrefí.

Rozbito v pěti stavech:
```
A) nic neverzovaného                      → prošel
B) neverzovaný, ale STARŠÍ než session     → prošel   ← cizí soubor NESMÍ blokovat
C) neverzovaný a NOVĚJŠÍ (můj)             → BLOK
D) týž stav podruhé                        → prošel   (blokne jednou za session)
E) po úklidu                               → prošel
```
Stav B je ten, kvůli kterému to má smysl: bez něj by nová kontrola dělala přesně to, co ⑪ —
jen dřív a stejně cizímu člověku.

**Co se tím NEruší:** smoke ⑪ zůstává. Hook chytá autora včas, ⑪ je poslední síto před pushem
(a chytne i to, co vzniklo mimo session — třeba ručně).

Affected doc(s): memory/working-style.md (sekce „Compact") — v témže commitu.

## 2026-08-20 — Obraz má dvě síta · návrhová vrstva dostala vlastní mapu

**Rozhodnuto (KUKY):**
1. **Ratifikována dvě síta na obraz** do `RUNAR_DESIGN.md` (sekce „Obraz — dvě síta").
   **A** = vada je v UMÍSTĚNÍ, ne v symbolu: obraz nesmí postavit tazatele dovnitř ochrany jako
   fakt, ani se obrátit v ponaučení. **B** = autentické ≠ současné: subsistenční severské obrazy
   vyjdou středověké nebo gore.
2. **Návrhová vrstva se odděluje od produkční mapy promptu** — dostala vlastní mapu
   (`docs/runar-engine-map.html`). Produkční mapa popisuje, jak Rúnar mluví DNES; engine mapa
   to, co ještě neběží. Každý blok engine mapy nese značku `NEPOSTAVENO`; při nasazení páky se
   ten blok maže, popisovat ji pak bude produkční mapa. Obě URL vlastní
   `memory/prompt-map-artifact.md`, druhý memory soubor nevzniká (§20).

**Proč síto A takhle a ne jako seznam rizikových symbolů:** dřívější znění (snapshot 2026-08-19)
tvrdilo, že symbol, jehož povaha míří na kánonovou čáru, potřebuje vlastní zákaz. Přegeneralizováno
ze dvou případů — a ani jeden ho neunese: **hvalreki** padá už na sítu B (mrtvá velryba = gore),
**landvættir** jde přeformulovat. Doklad, že přeformulování stačí: Algizova faseta „shelter that
doesn't ask to be thanked" držela i na nejtěžším obrazu. Černá listina by zbytečně zabíjela
použitelné symboly. Měření → `RUNAR_EVAL_LOG.md` 2026-08-19.

**Proč vlastní mapa a ne sekce v produkční** (KUKY: *„nechci aby se zamotali s těma co jsou jen
v návrhu"*): produkční mapa je jediný artefakt, jehož jediná odpověď zní „takhle to běží". Doc,
který odpovídá na dvě otázky, nevlastní čistě ani jednu.

**Vedlejší opravy v témž tahu:** `RUNAR_DESIGN.md` — 4 páky dostaly na řádek značku `NEPOSTAVENO`
a podmiňovací způsob (grep na „rozprostír" vracel 7 z 8 řádků, které se četly jako hotová věc) ·
opraven překlep „Runa má PODLE" → „POLE", jediná věta definující první páku · vyhozeno sporné číslo
„6–10 faset" (spec 6–10 vs měření 6–8 vs banka ≈ 6,4 — nedá se tvrdit, rozhodne owner).
`memory/prompt-map-artifact.md` — opravena nepravda „HTML zdroj mapy není v repu" (je,
`docs/runar-prompt-map.html`, git-tracked) a zaznamenán rozchod razítek v2.0 (repo) vs v2.1 (kód
i publikovaná mapa).

⚠️ **Rámec:** tohle NENÍ příprava produkce. Engine pestrosti je zkouška — generují se čtení a owner
posuzuje. Do produkce půjde, až owner řekne (KUKY 2026-08-20).

Affected doc(s): RUNAR_DESIGN.md · memory/prompt-map-artifact.md · memory/MEMORY.md — v témže commitu.

---

## 2026-08-21 — Runa se pojmenuje, oblast dava obraz, delka se losuje (migrace 1–5/5)

- **Typ:** hlas + prompt · **Scope:** `VOICE_PROFILES.focused`, `RP_SINGLE`, `_domainContext`,
  `ENDING_*`, `READING_ANGLES`, novy pool `LENGTH_BUDGETS` · **Zdroj:** KUKY („je to co jsem hledal")
- **Co se zmenilo (kazda zmena ma svuj duvod u sebe v kodu):**
  1. `focused` dostal pravidlo **„pojmenuj runu a uvaz k ni obraz"**. Duvod: obraz je pro toho,
     kdo runu nezna, necitelny — 119 z 240 produkcnich EN cteni runu jmenem zminilo a nikde
     nereklo, co je zac. Kvetnova staticka cteni to umela (14 z 28 EN).
  2. Z `noqBranch` pryc veta **„obrazem, ne vysvetlenim"** — zadavala opak toho, co zada
     pravidlo z bodu 1. EN model ji prebijel, IS poslouchal.
  3. Dve zakonceni a jeden anglicky uhel prepsany pod **caru podmetu** (podmetem vety smi byt
     runa, svet nebo obraz, nikdy vedomi ctenare).
  4. **Oblast zivota urcuje ZDROJ OBRAZU, ne cil tvrzeni.** Prepis znen srazil studene cteni jen
     islandsky; teprve zmena toho, CO se po modelu chce, srazila obe reci.
  5. **Delka je losovana paka** (3 nebo 4 vety), jen u single.
- **Namereno na produkci po migraci** (n=16 na jazyk, dva behy soudce):
  studene cteni EN **9–10/16 → 3–4/16**, IS **11/16 → 1–4/16** · „rekne smysl runy" EN **0/8 → 9/16** ·
  oblast jde ze cteni poznat stejne dobre jako pred zasahem (EN 7/16, IS 11/16; nahoda 2/16) ·
  delka kolisa 3 vety ×6 / 4 vety ×10 v obou recich.
- ⚠️ **Co se NEZLEPSILO:** islandske „rekne smysl runy" zustava na **2/16**. Pravidlo tam dochazi
  (overeno ⑧), ale model ho plni radove min nez anglicky. Neni to zpusobene migraci — bylo to tak
  uz u kandidata. Otevrene.
- ⚠️ **Co se netvrdi:** islandsky uhel [3] vysel v pruchodu jako vykyv, ale v anglictine je naopak
  nejcistsi a mechanismus k tomu neumim rict — pri n=8 se nesahalo.
- **Cestou opraveny dve vady v nastrojich:** ⑧ mela zneni pravidla `describe` opsane natvrdo
  (§20) a cervenala na zmenu, ktera byla v poradku; ve `VYJIMKY` v ㉚ byly dva klice `length`,
  pozdejsi prebijel drivejsi. Generator `gen_direct.js` prisel o ramena kandidatu — ty texty
  se PRESUNULY do produkce, takze v nem uz byly druhou kopii.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md` (zaznam mereni + baseline k pristimu srovnani)
  — v temze commitu.
- **Reversibility:** easy (git; kazda z peti zmen ma vlastni commit).

---

## 2026-08-22 — Islandské klíče single čtení se vážou na stránku vylosovaného obrazu (v3.2-mynd)

- **Typ:** hlas + prompt · **Scope:** `RUNE_IMAGES` (5. sloupec), `_seasonalImagery` (stash),
  `buildReadingPromptSingle` (IS větev klíčů) · **Zdroj:** KUKY („obrazy asi úplně nesedí runám — prověř")
- **Vada:** obraz a klíče se losovaly nezávisle; když se minuly, model pojmenoval runu stránkou
  z jiného světa (Jera: obraz nese „patience", klíče nabídly „harvest" → harvest vedle těsta,
  našel owner živě 21. 8.). Strukturální příčina: obrazy 12 z 25 run nesou jen 1–2 stránky z pěti.
- **Oprava:** každý řádek `RUNE_IMAGES` nese islandskou stránku, kterou obraz vyjadřuje (soudce
  3 hlasy nad čistým IS textem proti `k_is`; 79/80 s většinou, 1 bez ní → fallback na náhodné
  klíče). Islandský single dostane místo tří náhodných klíčů TU stránku. **EN se neváže** —
  změřený efekt tam žádný (šum) a náhodné klíče drží pestrost; řeči se ladí zvlášť (KUKY 21. 8.).
- **Měřeno** (dva nezávislé vzorky, stejný vynucený obraz v obou ramenech, liší se jen zdroj klíčů):
  IS soulad obraz–pojmenování **24/32 → 30/32 (p = 0,041)** · jeden svět 24/32 → 28/32 (směr).
  Ověřeno e2e: 30 staveb IS single → klíč == stránka obrazu 30×, EN dál 3 náhodné klíče.
  Golden: 4 z 32 builderů (jen IS single), každý přesně jednou řádkou.
- **Co zůstává otevřené:** blind test 22. 8. našel 9 obrazů, které vyjadřují jinou runu než svou
  (Algiz oba!) — náhrady jsou obsahová práce (track A). Pokrytí stránek (B) čeká za A.
- **Affected doc(s):** `RUNAR_EVAL_LOG.md` (rejstřík pák: keywords + image) — v témže commitu.
- **Reversibility:** easy (git; 5. sloupec je aditivní, EN nedotčeno).

---

## 2026-08-22 — Kostra čtení rozhodnuta ownerem; IS se řídí EN verdikty; čočka/oblast/záměr k ledu

- **Typ:** hlas + směr · **Scope:** skladba single promptu · **Zdroj:** KUKY nad stránkou
  „Rekonstrukce MYND" (336 čtení, `docs/eval/2026-08-22-mynd-rekonstrukce/`)
- **Verdikty ownera:**
  1. **Kostra = základ + úhel + tvar zakončení + umístění jména.** Hodnotit po izolovaných
     blocích nejde — „čtení musí mít kostru, která ho tvoří". Úhel je potřeba („bez něj to
     vypadá všechno stejně").
  2. **Čočka životní runy, oblast života, co hledám i záměr jdou k ledu**, dokud není
     vyladěné čtení samo. Pak se budou vracet.
  3. **IS neposoudí — usuzuje se podle EN** a islandština přebírá EN verdikty.
  4. **Jeden svět; druhý jen když pasuje do obrazu** — potvrzeno, že to charakteristika
     (blok THE IMAGE) už říká; vada byla v tom, že prompt podával dva zdroje světů.
- **Nálezy vystopované k příčinám (owner se ptal „proč"):**
  · 3 světy u Fehu = klíče runy (cattle → stádo) vedle vynuceného obrazu (chléb). V EN vazba
    klíč↔obraz nasazena nebyla, protože průměry ukázaly „žádný efekt" — **ownerovo oko našlo
    případ, který průměr rozpustil.** Vazba pro EN se měří v kostře.
  · Algiz „shelter … no hand tends it" = klíč (shelter) + obraz mohyly, který slepý test
    usvědčil, že nese cestu (Raidho), ne ochranu — vada obrazu (track A), ne bloku.
  · „Fehu is wealth that moves" = pojmenování jako slovníková věta VEDLE obrazu; chválené kusy
    nesou jméno obrazem („Berkana is the birch"). Klauzule formy se měří v kostře.
- **Affected doc(s):** žádný další — měření kostry poběží pod `docs/eval/2026-08-22-kostra/`.
- **Reversibility:** n/a (rozhodnutí o směru).

---

## 2026-08-22 — Jméno runy NIKDY učebnicovým symbolem; nese ho obraz (verdikt ownera nad kostrou)

- **Typ:** hlas · **Scope:** pravidlo pojmenování (`describe`) · **Zdroj:** KUKY nad stránkou
  „Kostra Rúnarova čtení" (80 čtení, `docs/eval/2026-08-22-kostra/`)
- **Pravidlo (slovy ownera):** „Gebo is that exchange" i „Berkana is the birch" je STEJNÁ vada
  jako „Fehu is wealth that moves" — přesný, velmi známý symbol runy se jako štítek nesmí.
  „Berkana is the birch je prostě nuda — za tím slovem se skrývá podstata, kterou nechce ukázat."
  Jméno runy nese obraz nebo metafora: **„Fehu is that warmth held in the stone"** ano.
  Známé slovo smí sloužit UVNITŘ obrazu („exchange between the sea and the shore"), ne jako štítek.
- **Poznámka pod čarou (preference, ne příkaz):** většinou napřed obraz, pak co v obraze je runa.
- **Jméno čtenáře:** nedělat pro něj zvláštní ramena — není podmínka, střídá místa, tak je to
  nastavené a stačí to.
- **Verdikty nad kostrou (EN, 7 run):** A (náhodné klíče) většinou špatně — nesourodá slova,
  dva světy · B smíšené · **C nejlepší** (Fehu/Thurisaz/Gebo/Eihwaz dobré), ale Hagalaz C
  nesourodý. → C2 = C s pravidlem výše, měří se.
- **Nálezy z verdiktů:** Eihwaz „berries" = model ROZMĚLNIL zadaný obraz (jeřáb → utržené
  bobule) — drift od obrazu, ne vada banky; „let it become your own seeing" zve k driftu,
  zatím bez pravidla, jen pozorováno. Algiz A potvrdil vadný obraz mohyly okem (track A).
  Soudce soulad je slepý na metaforické jméno (Fehu C „warmth held in the stone" označil
  nesoulad) — pro C2 platí jen zábradlí svět+chlad, soulad se bere s rezervou.
- **Affected doc(s):** žádný — pravidlo jde do produkce až s vítěznou kostrou (v4.0).
- **Reversibility:** n/a (rozhodnutí o hlasu).

---

## 2026-08-22 — C3 (esenční řádek) vítězí; „The cattle" zákaz se ruší; náhrady obrazů navrženy

- **Typ:** hlas · **Zdroj:** KUKY nad stránkou „C2, nebo C3?"
- **Verdikty ownera:**
  1. **C3 jednoznačně** — esenční řádek dle DESIGN „tři beaty" jde do v4.0 jako pravidlo
     pojmenování (nahradí describe z v3.1). Vzor metafora+glosa potvrzen.
  2. **Zákaz „nikdy runa jako její význam (The cattle)" se ruší** — vynucení převzal esenční
     řádek (symbol smí žít uvnitř obrazu, nikdy jako štítek). Zůstává: jména run jsou vlastní
     jména (Isa je Isa).
  3. **Hagalaz C3 (sky/roof/sill/root) = vada obrazu**, ne pravidla — obraz poryvu je mezi
     9 usvědčenými; řeší track A.
- **Track A:** 12 náhradních obrazů navrženo, každý protažen slepým testem (obraz + pětice
  sad významů): 11 prošlo 3/3, 1 padl (Mannaz kosy 0/3, zahozen). Čekají na výběr ownera;
  IS znění se napíší až pro schválené (is-vazba). Seznam v konverzaci 2026-08-22.
- **Ztráta dat přiznána:** původní C2 dávka (32 čtení) přepsána sdíleným jménem souboru —
  3. výskyt téže třídy chyby (sdílený slot). Oprava: per-běh soubory; C2 přegenerováno.
- **Reversibility:** easy.

## 2026-08-22 — v4.0-mynd NASAZENO: kostra je produkční single (CODE-tune)
**Rozhodnutí (KUKY):** kostra = základ + úhel + tvar zakončení + umístění jména + zákaz
studeného čtení („14. vrátit"). Esenční řádek C3 nahrazuje describe ve VOICE_PROFILES
(vlastní znění config). Oblast / co hledám / záměr / čočka+priorita **dočasně VEN ze single**
(„napřed budeme ladit samotné čtení") — vracejí se po jednom, změřené; spready nedotčené.
UI vstupy zůstávají (DB je ukládá), v single textu dočasně nepůsobí.
**S tím nasazeno:** EN vazba klíč←obraz (RUNE_IMAGES 6. sloupec `aspekt_en` z mapy aspektů;
IS ji má od v3.2) · DEF_CHAR: „Does NOT explain — reveals" sjednoceno s esenčním řádkem
(4. a poslední známý rozpor pravidel; znění navrženo 22. 8., owner se k němu výslovně
nevyjádřil — jde změnit jednou větou) · zákaz „The cattle" zrušen (verdikt KUKY: „teď už
může být, kontrola je vynucena jinak" — vynucení převzal esenční řádek; vlastní jména run zůstávají).
**Kontroly:** ⑧ single = kostra (coldread POVINNÝ, ledové brány FORBIDDEN — návrat jinou
cestou je červená) · ㉚ single přidán do výjimek ledových pák s důvodem+datem · ㉜ registry
přepsán pod v4.0-mynd. Golden před/po: jen zamýšlené řádky. Smoke 34/34.
**Čeká:** výměna 9 vadných obrazů banky za 11 schválených návrhů (IS znění + aspekty) — track A.
Affected doc(s): žádný — délky/pravidla vlastní config+buildery (§20).

## 2026-08-22 — Track A NASAZEN: 9 vadných obrazů banky vyměněno za 11 schválených (CODE-tune)
**Rozhodnutí (KUKY):** „návrhy jsou dobré" — všech 11 náhrad (Wunjo 2 · Hagalaz · Algiz 2 ·
Sowilo · Berkana · Mannaz 1 · Kenaz 2 · Thurisaz). Mannaz „handwriting" smazán BEZ náhrady
(návrh „scythes" padl ve slepém testu 0/3) → Mannaz dočasně 2 obrazy, doplní track B.
**Ověření:** EN slepý test 3/3 (22. 8.) · IS znění myšlena islandsky, vazby `is-vazba.py`
(taka undir sönginn, staulast á fætur, lemja, birta til, minna+acc, móta, logar á lampa…),
IS slepý test ≥2/3 — Algiz A („vindurinn lemur torfvegginn") padl 0/3, protože podmětem byl
NÁPOR, ne ochrana; po přestavbě („torfveggurinn stendur á milli þín og vindsins") 3/3.
Aspekty všech 11 změřeny soudcem (3 hlasy) — žádný ručně; doměřen i prázdný Isa
lognkafald → kyrrstaða 3/3 (poslední díra mapy). Data → docs/eval/2026-08-22-obrazy-blind/.
**Vědomé překryvy (flag, nerozhodnuto):** Sowilo má teď 2× půlnoční slunce a Berkana 2× jehně
(nový vedle staršího „lambs take their first steps in May"); Mannaz 2× odraz v klidné vodě.
Sáček proti opakování drží v rámci uživatele, ale banka dubluje motiv — owner rozhodne,
zda starší z dvojice přeznít v tracku B.
**Post-migrační měření v4.0 (produkce, n=16/jazyk):** EN svět 1,06 · soulad 12/16 · chlad 3/16 ·
IS 1,06 · 11/16 · 4/16 — v šumu proti C3 kostře (data docs/eval/2026-08-22-v40-prod/).
Affected doc(s): žádný — banka žije v runar-character.js (§20).

## 2026-08-22 — PRÓFSTEINN: pojmenovaný test čtení pro éru živých testerů (CODE-tune)
**Rozhodnutí (KUKY):** postup „stížnost → měření → oprava", kterým se ladil MYND, se zapisuje
a dostává jméno: **Prófsteinn** (is. prubířský kámen — 🔒 ověřeno v nútímamálsorðabók:
„málið er prófsteinn á íslenskt réttarfar"). Vlastník mechaniky = `scripts/profsteinn.js`
(hlavička nese celý postup vč. větví: vadný obraz → slepý test · IS vazba → is-vazba/korekce
· páka → rejstřík+golden+㉜ · rozhodnutí → sem). Soudci svět/soulad/chlad žijí JEN tam (§18).
**Kalibrace (§27):** na známé dávce v4.0-IS reprodukuje 1,06 · 11/16 · 3/16 (originál 4/16 —
rozdíl jeden hlas soudce). Čísla = mantinel; rozhoduje oko ownera nad celým čtením.
Affected doc(s): memory/MEMORY.md (řádek rozcestníku).

## 2026-08-22 — v4.1-mynd: OBLAST se vrací do single (krok 1/3 návratu pák) (CODE-tune)
**Rozhodnutí (KUKY):** „pojďme na UI: pole oblast/co hledám/záměr — ať se propíšou do čtení."
Návrat po jednom, změřeně (metoda z kostry). Oblast první — přepsané znění `_domainContext`
(cíl obrazu; původní bylo na žebříku 21. 8. nejhorší krok, světy 1,50).
**Měření (n=16/jazyk, matrix přes 8 oblastí, data docs/eval/2026-08-22-navrat-pak/):**
funkce: slepá identifikace oblasti ze čtení **9/16 EN · 7/16 IS** (šance 2/16; kontrola
obrácenou pákou na v4.0 dávce = 3/16 obě řeči — metrika poctivá, §25/§27). Mantinely:
svět 1,06 EN · 1,13 IS (žebříkový skok se nekonal) · soulad 14/16 obě (lepší než v4.0).
⚠️ **Chlad stoupl: EN 3→5, IS 4→6 z 16.** Mechanismus nalezen: v oblastech Vztahy/Domov/
Léčení model vtahuje do scény VYMYŠLENÉHO druhého člověka („someone waits for the sound of
your step"). Jednotlivě v šumu, směr shodný v obou řečích. Verdikt = oko ownera; případná
oprava = A/B test přepisu znění oblasti (ne přisypání klauzule — prompt se lepší ubíráním).
Kontroly: ⑧ domain u single z FORBIDDEN zpět do REQUIRED · ㉚ výjimka zrušena · ㉜ v4.1-mynd.
Affected doc(s): žádný (znění vlastní kód).

## 2026-08-22 — v4.2-mynd: „CO HLEDÁM" (registr) zpět v single (krok 2/3) — propsání NEPROKÁZÁNO (CODE-tune)
**Nasazeno** (owner: pole se mají propsat), ale poctivý nález: slepá identifikace hodnoty
ze čtení **EN 5/16 (kontrola 2/16) · IS 3/16 (kontrola 4/16 — čistá šance)**, n=16/jazyk.
Mantinely drží (svět 1,13 obě · soulad 11 a 10/16 · chlad 4 a 3/16 — pásmo šumu).
**Hranice nálezu (§25):** lineup měří OBSAHOVÉ propsání; půl páky je tónová („leaning, not
an order" — konstantní, identifikace ji nevidí). Netvrdí se, že páka nedělá nic — tvrdí se,
že volba hodnoty „co hledám" text měřitelně nemění (zvlášť IS). Pět hodnot je možná moc
podobných (Guidance/Clarity/Confirmation/Challenge/Reflection). Návazný krok, až přijde na
řadu: přepis registru (3 návrhy čekají v RUNAR_BACKLOG — blind-side handoff) + přeměřit.
Data docs/eval/2026-08-22-navrat-pak/seek-*.jsonl · kontroly ⑧/㉚/㉜ posunuty · v4.2-mynd.
Affected doc(s): žádný.

## 2026-08-22 — v4.3-mynd: ZÁMĚR zpět v single (krok 3/3) — návrat pák DOKONČEN (CODE-tune)
**Nasazeno.** Funkce: slepá identifikace osy záměru ze čtení **EN 6/16 · IS 6/16** (šance
5,3/16; kontroly na v4.0: 3/16 EN · 2/16 IS; dohromady 12/32 vs 5/32, p≈0,08) — slabý, ale
souhlasný signál v obou řečích; **okem je čas vyprávění zřetelný** (Berkana + „porozumět
minulosti": „Was there a green you noticed then, or one you only see now looking back?").
Mantinely: EN svět 1,13 · soulad 14/16 · chlad 5/16 — IS svět **1,25** · 12/16 · 2/16.
⚠️ **Watch-item:** IS svět stoupá s každou vrácenou pákou (1,06 → 1,13 → 1,13 → 1,25;
jednotlivě šum, směr konzistentní — každá páka je další tah na obraz). Hlídat na příští
dávce; kdyby držel, kandidát na příčinu je kumulace cílů, ne jednotlivé znění.
**Stav po návratu:** single = kostra + oblast + „co hledám" + záměr. VEN zůstávají: priorita
(vrátí se, až měření ukáže konflikt oblast×obraz — zatím soulad drží) a čočka (rozhodnuto
u kostry: až nakonec). Data docs/eval/2026-08-22-navrat-pak/zamer-*.jsonl · ㉜ v4.3-mynd.
Affected doc(s): žádný.

## 2026-08-22 — Testování se jmenuje prostě „testování"; milované obrazy ZŮSTÁVAJÍ, překryv řeší motiv-guard (CODE-tune)
**Rozhodnutí (KUKY):** jméno Prófsteinn pro proces testování NE — „interně si to nech, ale
bude to Testovat": navenek/v řeči je to prostě testování; `scripts/profsteinn.js` zůstává jen
interní jméno skriptu. Dále: „lambs take their first steps in May" i „midnight sun never
quite sets" se NEMAŽOU („moc pěkné… ženám se to bude líbit") — překryv motivů se řeší
VE VÝBĚRU, ne mazáním z banky.
**Nasazeno:** 7. sloupec řádku banky = MOTIV (jehně 3×, půlnoční slunce 2×, odraz 2×);
guard v `_seasonalImagery` nepustí týž pojmenovaný motiv dvakrát po sobě (per sada run,
localStorage vedle sáčku). Hlídá **smoke ㉟** (`verify_image_motifs.js`) — falzifikováno:
proti kódu bez guardu červená. Rabarbora přidána (IS slepý test 3/3, „teygja sig" ověřeno,
aspekt nýtt upphaf/new beginnings 3/3) — přidává se, nic nenahrazuje.
**Otevřené:** Mannaz réttir + iniciály v zábradlí (ověřené 3/3) čekají na verdikt ownera;
laguna zatím zůstává (motiv-guard drží odrazy od sebe). IS svět watch-item → živí testeři
(owner: „islandsky neumím, musí to udělat testeři").
Affected doc(s): žádný.

## 2026-08-22 — v4.4-mynd: ČOČKA (životní runa) zpět v single (krok 4) (CODE-tune)
**Rozhodnutí (KUKY):** „v single je life rune jako čočka — není hotovo, dokud není čočka."
Vrací supersedovaný bod kostry „čočka až na konec" — ten konec je teď. Priorita zůstává VEN.
**Měření (n=16/jazyk, náhodná životní runa — gen_direct dostal aditivní `--liferune`):**
funkce = slepá identifikace životní runy ze závěru: **IS 9/16 proti kontrole 3/16 — funguje
jasně**; EN 8/16, ale pseudo-kontrola (falešná runa na dávce bez čočky) vyšla 6/16 → EN
neprůkazné proti přísné kontrole (metrika tam možná vidí tematickou blízkost, §27 poznámka).
Mantinely: **EN svět 1,38** (pásmo bylo 1,06–1,13) — mechanismus: závěr občas maluje pro
životní runu NOVÝ obraz místo náklonu; IS svět 1,00, ale soulad 9/16 (nejnižší). Okem:
většina závěrů naklání správně (Berkana+Uruz: „the ground holds firm under your feet").
Verdikt = oko ownera; případná oprava = přepis znění čočky (náklon, ne nový obraz), měřeně.
Kontroly ⑧ (lens REQUIRED u single) · ㉚ · ㉜ v4.4-mynd. Data navrat-pak/cocka-*.jsonl.
Affected doc(s): žádný.

## 2026-08-22 — v4.5-mynd: „co hledám" DODĚLÁNO — Confirmation bez „blind side" (CODE-tune)
**Rozhodnutí (KUKY):** „co hledám dodeláme!" → proveden test z BACKLOG:115 (handoff Cowork
#26): tři náhrady blind-side věty, atribuce se zamčeným zbytkem, n=8/rameno/jazyk, oba jazyky.
**Výsledek:** orig „and its blind side" = unaware (tvrzení o nevědomosti leitanda) **6/16**,
chlad 7/16 · **B „what the image leaves standing just out of frame" = unaware 0/16**, chlad
5/16 · A „path not yet in view" 1/16 · C „still in shadow" 3/16. Nasazen B — vedle čísel i
tvarem: drží Confirmation u OBRAZU (týž vzor jako opravená doména 21. 8.), tedy MYND.
IS: „og því sem myndin lætur standa rétt utan rammans" (rammi/láta+inf ověřeno is-vazba).
Diagnóza handoffu potvrzena: vada byla v idiomu („blind" ≈ vždy o povědomí osoby), ne ve
větné stavbě — gramaticko-podmětový test ji nechytil. Data docs/eval/2026-08-22-registr-ab/.
Pozn.: neprokázané PROPSÁNÍ hodnoty „co hledám" (v4.2) tímhle vyřešené není — tohle řešilo
bezpečnost Confirmation větve; podobnost pěti hodnot zůstává otevřená (BACKLOG).
Affected doc(s): RUNAR_BACKLOG.md (položka blind-side [x]).

## 2026-08-22 — „Čtyři páky pestrosti" KONČÍ · POLE + rozprostírač ZAMÍTNUTO (KUKY)

**Ruší směr z `RUNAR_DECISIONS.md` 2026-08-18** („pole+rozprostírač místo poolu · forma L1 ·
TVAR věty"). KUKY: *„s pole končíme, máme novou produkční verzi… už to skončilo, nikdo na tom
nedělá."* Tenhle záznam existuje jen proto, aby to nikdo neoživil naslepo (§26) — CO se místo
toho nasadilo, popisuje osm záznamů CODE-tune z téhož dne a hlavička `RUNE_IMAGES`; sem se to
NEOPISUJE (§20).

**Co se stalo s každou pákou:**
- **POLE + rozprostírač → ZAMÍTNUTO.** Ne proto, že by neuměl, co slíbil (slévání opravdu
  odstranil, → `RUNAR_EVAL_LOG.md` 2026-08-18 ①②③), ale protože **řešil špatný problém**: owner
  chtěl milované obrazy ZACHOVAT, ne je rozsypat na fragmenty a domény. Překryv se ukázal jako
  užší potíž a řeší ho motiv-guard (7. sloupec MOTIV, týž motiv ne dvakrát po sobě, smoke ㉟).
  ⚠️ Kdo by to chtěl vrátit, musí napřed vyřešit tohle, ne slévání.
- **FORMA (esenční řádek) → NASAZENA** v řadě v4.0-mynd. Tři beaty zůstávají v `RUNAR_DESIGN.md`
  jako popis produkce, ne jako explorace.
- **NÁZVOSLOVÍ (banka faset) → OBEJITO.** Aspekt nese sám obraz (obraz se vybírá první, klíče se
  vážou na jeho stránku — 5./6. sloupec). Banka faset se nestaví.
- **TVAR věty → NEPOSTAVENO** a nikdo si ho nevyžádal. Důkaz, že by fungoval, existuje
  (šablona 5–6/6 → 0/6), leží v EVAL_LOG a nikam se neztrácí.

**Co z té explorace zůstává použitelné** (a proto se nearchivuje): dva vzorce kánonového rizika,
oba ověřené generováním — „výsledek, co přijde/se vrátí" a „X, ekki unnin/áunnin" (soud o zásluze);
plus dvě síta na obraz v `RUNAR_DESIGN.md`. → `RUNAR_EVAL_LOG.md` 2026-08-19 a 2026-08-20.

**Uklizeno v témž commitu:** sekce čtyř pák v `RUNAR_DESIGN.md` nahrazena osmiřádkovým ukazatelem ·
návrhová mapa přesunuta do `docs/archive/runar-engine-map.html` (artifact zůstává jako historický
snímek k 20. 8., nepřekresluje se) · ukazatel v `memory/prompt-map-artifact.md` označen jako
archivovaný, aby živá zůstala jediná mapa — produkční.

**Nedokončená obsahová práce, která tímhle padá:** IS větev banky názvosloví (Freyr 51 + Hagal 49
faset, ověřeno nástroji) a Coworkova rozdělaná dávka Týr + Blank. Ověřovací METODA (rekce přes
`is-vazba`, kolokace přes korpus, gramatika přes `is-grammar-qa`, kánon-eval přes produkční prompt)
je popsaná v `RUNAR_EVAL_LOG.md` 2026-08-20 a použitelná na jakýkoli islandský obsah — to je
z téhle větve nejtrvanlivější zisk.

Affected doc(s): RUNAR_DESIGN.md · memory/prompt-map-artifact.md · docs/archive/ — v témže commitu.

## 2026-08-22 — Banka: kajka za druhé „první kroky" jehně; Blank z 2 na 3 obrazy, abstrakce ven (CODE-tune)
**Rozhodnutí (KUKY):** „souhlas s návrhem" (po jeho dotazu „první jarní a květnová zní
stejně?" — potvrzeno: táž chvíle, jen jiná kulisa). Květnová jehňata zůstávají; „first lamb
finds its legs" → **kajka s káčátky** (EN 3/3, IS 2/3, umhyggja/nurturing 3/3 — Berkana tím
má druhý pečující obraz). **Blank:** jediný abstraktní řádek banky („everything is still
possible" — bez scény; model si do prázdna 2× domyslel vodu, shrine ř. 317+323; voda v
runes.js není) → „nýfallinn snjór" (cold, óskrifaður möguleiki) + přidán třetí obraz
„handfærið v tmavé vodě" (any, hið óþekkta) — vodní tah modelu dostává konkrétní domov.
Vše slepě ověřeno před nasazením (EN 3/3 ×3, IS ≥2/3 ×3, aspekty soudcem). Motiv „lamb"
klesá na 2 řádky (≥2, smoke ㉟ drží). Data v docs/eval/2026-08-22-obrazy-blind/ + chat.
Affected doc(s): RUNAR_BACKLOG.md (Blank položka [x]).

## 2026-08-22 — CRITICAL metering opraven + credit_ledger navržen (CODE-tune)
**Rozhodnutí (KUKY):** „tvoje doporučení" → pořadí ① peníze ② spready ③ tester tier.
**Metering:** `spread_cost` od klienta šel do stropů i odečtu bez sanitizace — NaN prošel
(`Math.max(1,NaN)=NaN`, `used+NaN>limit`=false, smyčka `i<NaN` neběží) → crafted request
obešel měsíční strop i odečet kreditu (audit 2026-08-03 CRITICAL). Oprava: celé číslo,
podlaha 1, strop 9, JEDNO místo. Kontrola ⑨ nově sanitizaci adversariálně SPOUŠTÍ
(9 vstupů vč. NaN/'abc'/Infinity → vždy 1..9) — falzifikováno proti staré proxy (červená).
Plná server-side cena (cena z typu čtení, ne od klienta) čeká na typ spreadu v requestu
— §13 změna klienta, zapsáno v BACKLOGu.
**Ledger:** `sql/2026-08-22_credit_ledger.sql` (tabulka + RLS: klient jen čte své řádky,
píše jen service_role) + zápis v proxy po úspěšném čtení (fail-open — bez tabulky se jen
loguje, čtení neshodí). ČEKÁ: owner spustí SQL, pak deploy proxy. Deploy až PO commitu
(neviditelná změna je horší než žádná) — commit frontuje za cizím zámkem (viz níže).
**Malé verdikty (KUKY):** Sigil NENÍ součást Rúnara (v `v2/` žádný kód není — jen zmínky
v docích, položka zavřena) · shrine audit JE důležitý, zůstává (potřebuje rozsah) ·
aol/intention na prod DB změřeno linked CLI: **324 čtení · 63 aol (19 %) · 35 intention
(11 %)** — pro tree lane (staré větve budou řídké).
Affected doc(s): RUNAR_BACKLOG.md (sigil [x] won't-do · aol/intention [x] čísla · ledger/full-path položky).

## 2026-08-22 — Ledger UŽ EXISTOVAL (od 19. 7.); mytologické obrazy NE; oprava vlastního omylu (CODE-tune)
**Nález:** ownerův běh mého SQL narazil na existující `credit_ledger` — tabulka žije od
2026-07-19 (`sql/2026-07-19_credit_ledger.sql`): trigger na `user_profiles` zapisuje KAŽDÝ
pohyb zůstatku (i ruční v dashboardu), append-only, INSERT nemá nikdo. Moje včerejší
BACKLOG položka „ledger neexistuje" byla zastaralá a můj nový SQL + přímý insert z proxy
byly duplikát (nezagrepoval jsem `sql/` — §20 přestupek, chytila ho produkce).
**Oprava:** duplikátní SQL smazán; insert z proxy VEN (nahrazen komentářem proč se nesmí
vrátit); dopsána skutečně chybějící **fáze 2 = atribuce** dle hlavičky původní migrace:
`sql/2026-08-22_ledger_faze2_attribution.sql` (use_credit/bump_month_units s p_reason+p_ref,
DROP+CREATE kvůli PostgREST overloadu; free_balance nově RPC `use_free_balance` s týmž CAS)
+ proxy posílá reason ('reading'/'ask') a ref (klientské id čtení). ⚠️ Pořadí: SQL → deploy.
**Rozhodnutí (KUKY):** mytologické obrazy (Óðinn/Nornir) **NE** — položka zavřena; admin
gate stromu neřešit (zůstává, jak je).
Affected doc(s): RUNAR_BACKLOG.md (ledger narovnán, mytologické obrazy [x]).

## 2026-08-23 — Prompt drobnosti: elementy islandsky; tři položky už neplatily; „already" = vzorec, ne slovo (CODE-tune)
**Ověřeno §24 před zásahem:** rworld IS popisky, duplicitní svět i zdvojený pokyn o rodu
byly UŽ opravené (backlog nesl zastaralé nálezy z 13. 8.) — odškrtnuty s důkazem.
**Opraveno (v4.6-mynd):** `relements()` — islandský prompt nesl anglické názvy elementů
(„Frumefni: Air" → „loft"; eldur/jörð/loft/vatn/skuggi). Data v runes.js zůstávají EN
(sdílená vrstva s TREE) — překládá se jen popisek, stejný vzor jako rworld. Golden: mění
se jen ta jedna hodnota ve 4 IS builderech.
**„already/þegar" (backlog 2026-08-10) uzavřeno přepsáním zadání:** změřeno na 128 čteních
v4.x — IS „þegar" je spojka (nevinné), EN „already" ve scéně v pořádku; vada je vzorec
„already known/deciding (beneath you)" = skryté vědění, který už jmenují podtypy soudce
chladu. Samostatná páka se nestaví; hlídá testování.
Affected doc(s): RUNAR_BACKLOG.md (4 položky).

## 2026-08-23 — SPREADY: baseline změřena, kříž sjednocen, jádrová otázka pojmenovaná (CODE-tune)
**Krok 1 (v4.7-mynd):** kříž sjednocen na společný tvar pozic (`LABEL:
Runa — klíče`) —
byl jediný s inline tvarem; dedup `_spreadBlock` na to čekal („sjednocení = zvlášť,
s měřením"). Golden: jen 4 kříž buildery. Cestou: gen_direct mapa kriz→cross (5runový
kříž padal na 3 runách — builder vs config klíč).
**Baseline (n=8/spread/jazyk, po v4.7, data docs/eval/2026-08-23-spready-baseline/):**
norns svět prům. 1,63 EN · 1,75 IS — kříž 1,25 EN (7/8 jeden svět!) · 1,50 IS.
Spready splývají do jednoho světa PŘEKVAPIVĚ dobře (kříž: 5 run = 5 rysů jedné suťové
stráně). ALE: **runy se ve spreadech NEJMENUJÍ vůbec** (esenční řádek je v promptu sdílený,
výstup ho ignoruje — u 3–9 run neví, jak ho uplatnit) a **chlad je výrazně nad single:
3–5/8 (≈40–60 %)** — otázky s předpokladem, single-tuning zakončení na spready nedosáhl.
**Jádrová otázka pro ownera (MYND pro spready):** mají spready jmenovat runy s esencí jako
single (pozice = runa řečená skrz svůj rys světa), nebo zůstat bezejmenným jedním proudem?
Dnešní stav je nerozhodnutý hybrid. Otevřené vedle toho: čočka nedochází na velké spready
(㉚ nález, NEROZHODNUTO) · yggdrasil.html rituál má vlastní prompty (návrhové rozhodnutí).
Affected doc(s): RUNAR_BACKLOG.md (kříž [x] — už v commitu 81cdfc0).

## 2026-08-23 — v4.8-mynd: Ask Rúnar přijímá poděkování a rozloučení (CODE-tune)
**Rozhodnutí (KUKY + Cowork verdikt shody s charakterem):** poděkování bez otázky dnes
padalo do „small talk" větve → model po díkách přednášel dál (změřeno: 2/4). Jedna
podmínková řádka v `RP_ASK.rules` (EN+IS), žádná detekce záměru v kódu — s Cowork
podmínkou: rozloučení zůstává v obraze a přítomnosti, ŽÁDNÉ slovo o budoucnosti
(farewell nesmí být predikce v přestrojení).
**Měření:** EN vlídné rozloučení 3/4 (dřív ~0 řízeně) · predikce 0/4 · normální otázky
dál odpovídá 3/3 (obrácená páka — nová větev je neuzurpuje). IS: výstupy okem správné
(„Vertu blessað, Kuky. Daggardropinn hvílir enn á stráinu…" — jméno, obraz v klidu);
anglický soudce nad IS textem podhodnocuje (1/4), rozhodly vzorky. Rod v testu kolísal
jen bez ÁVARP — produkce ho dodává.
**Otevřené (owner):** zdvořilost stále stojí jedinou volnou follow-up otázku čtení —
jestli nemá, je to produktová změna meteringu (server pozná díky až po zavolání).
Affected doc(s): žádný.

## 2026-08-23 — v4.9-mynd: spready „nejmenuj" dotaženo — esenční řádek ven, vztahová vazba pozic (CODE-tune)
**Rozhodnutí (KUKY):** „zatím dáme nejmenuj, uvidíme… případně změním na jmenuj."
**Nasazeno:** esenční řádek VEN ze 4 spread builderů (říkal „pojmenuj runu" proti záměrnému
„nejmenuj" téhož promptu — dvě protichůdné instrukce; měřeně vítězilo nejmenuj, řádek jel
mrtvý; jména nese UI pozic) · místo něj `_spreadThread` — vztahová vazba sousedních pozic
(mechanismus z handoffu Cowork #31, žádný GPT styl): „Each rune takes up what the one before
it left off — one continuous weave, never a list." · horseshoe IS opravy: „einn samfelldann
stef"→„eitt samfellt stef" (stef = střední rod) a „aðskildar lagnir" (= potrubí!)→„aðskildir
lestrar". Kontroly: ⑧ návrat esence do spreadů = červená · ㉚ describe/thread výjimky ·
rejstřík pák +thread · ㉜ v4.9-mynd.
**Měření (n=8/dávka, proti baseline z rána):** norns svět 1,63→**1,13** EN · 1,75→**1,13** IS
(zřetelné zlepšení, vazba drží jeden proud) · kříž 1,25→1,38 EN (šum) · 1,50→**1,88 IS —
watch-item** (n=8, může být šum; přeměřit při práci na chladu). Chlad beze změny (3–4/8) —
na ten vazba nemířila, je to příští krok. Ukázka vazby: Gebo→Ingwaz→Othila jako dar v domě
→ semínko odnesené s sebou → klíče k zámku, který už patří jinému.
Data docs/eval/2026-08-23-spready-v49/. Další: chlad spreadů (zakončení) · čočka na velké
spready (čeká na verdikt ownera).
Affected doc(s): RUNAR_EVAL_LOG.md (rejstřík: +thread — v témže commitu).

## 2026-08-23 — v4.10-mynd: chlad spreadů krok 1 — minulost mluví v materiálu obrazu (CODE-tune)
**Rozhodnutí (KUKY):** „chlad udělej" + potvrzená hranice: obrazová minulost ANO (práh, trn
na rukávu) · vymyšlené události/osoby/touhy NE („byl hlas, který pojmenoval tvou bolest").
**Diagnóza (§27 napřed na nástroj):** single-kalibrovaný soudce chladu flagoval FORMU Noren
(časová osa skrz obraz = jejich podstata); po překalibraci na spready zbylo 2–4/8 skutečných
vad. Tahoun: deklarativní Urður hlas nad ČTENÁŘOVOU minulostí zval k vymýšlení událostí a
osob do jeho života.
**A/B (Norny, n=8/rameno/jazyk, spread-kalibrovaný soudce; data spready-v49/urdur-ab.jsonl —
orig texty téhle dávky padly na síťové chybě, čísla zachována, referencí je i v49 baseline):**
orig chlad EN 4/8 · IS 4/8 → **kotva EN 3/8 · IS 1/8**; svět 1,25/1,38 → 1,13/1,25 (drží+).
Směr shodný v obou řečích, p samostatně neprůkazné (n=8) — nasazeno na sílu mechanismu.
**Nasazeno (bez příkladů ve znění — pojmenovaný příklad model opisuje):** Urður beat EN+IS ·
kříž „Að baki/Behind" EN+IS · horseshoe „Past" gloss EN+IS. Yggdrasil časovou pozici nemá.
Zbývá z hranice: vnitřní touhy + předpoklad v otázce (druhá páka, měřit zvlášť).
Affected doc(s): žádný.

## 2026-08-23 — Vegvísir: účel a čas RATIFIKOVÁNY (KUKY)

**Rozhodnuto:** Vegvísir **předkládá obraz, ne odpověď** — význam si uživatel najde v sobě
(kotva Hávamál 138: Ódin získal runy „sám sobě, dovnitř"). Interval mezi rameny = **počkej devět
nocí**: podlaha, ne rozvrh · noci, ne dny · ne-7, aby to nevycházelo pořád na týž den. Tematicky
patří do světa Yggdrasilu; **tvrdá vazba na `tree_state` se zatím NEstaví**.

**Přerozhodnuto proti 2026-08-22:** životní runa **není** startovní kotva (dřív „sever = životní
runa, tím to začíná"). Nanejvýš nit nebo callback, nikdy verdikt „tohle jsi".

⚠️ **Hranice kotvy, ať se to nepřepíše na mýtus:** doložených je **devět nocí Ódinova visení**.
Že se po devíti nocích „získá rameno", je **naše konstrukce**, ne dobový zvyk.

**Osa skryté ↔ odhalené parkována**; dverg pod runou zůstává test-gated. Měření, které k obojímu
proběhlo, platí → `RUNAR_EVAL_LOG.md` 2026-08-23.

Affected doc(s): RUNAR_DESIGN.md (sekce „Vegvísir (8 ramen, seriálový)") — v témže commitu.

## 2026-08-23 — Hypotéza „kontrastní páry run → chlad" PADLA, směr je opačný (CODE-tune)
**Hypotéza (Cowork #37 §2, z GPT taxonomie vztahů):** thread říká „navaž" — u přirozeně
kontrastních párů (Isa×Ansuz) by model sahal po vágním jazyce a vágnost = chlad.
**Měření (48 čtení: v4.9 norns+kříž EN/IS + urdur-ab; pár = soudce CONTINUATION/CONTRAST
nad k/k_is, 3 hlasy; chlad = spread-kalibrovaný soudce):** s ≥1 kontrastním párem chlad
**5/20 (25 %)** · bez kontrastu **12/28 (43 %)** — směr OPAČNÝ (p≈0,23, neprůkazné, ale
hypotézu nepodporuje nic). **Nález: „není to kontrast"** — taxonomie 6 vztahů jako lék na
chlad se nestaví; kdo by ji zvažoval, začíná tady, ne u nasazení. Hranice: n=48, jen
sousedské páry, binární soudce vztahu.
**Yggdrasil (návaznost na #37 §1):** otázka „appka vs. doc" stažena — Cowork nabízí napsat
devět významů OD NULY (síto: vrstva Skuld/Verðandi/Urður + historická poctivost + Rúnarův
tón); až owner potvrdí a dodá, CODE-tune je promítne do RP_YGGDRASIL (EN+IS) jedním měřeným
krokem. Vegvísir vlákno NENÍ pro CODE-tune (owner 23. 8.).
Affected doc(s): RUNAR_BACKLOG.md (Yggdrasil položka přerámována).

## 2026-08-23 — Sirotčí zámky: vynucený úklid s auditem (KUKY) + slepé řazení světů Yggdrasilu (CODE-tune)
**Rozhodnutí (KUKY):** „jak to, že se nevynucuje odemčení zámku… musí dodělat práci nebo
říct, kdo to udělal." Fakta: `.git/index.lock` autora NENESE (git to nezapisuje) — zpětně
zjistit „kdo" nejde. Vynuceno, co jde: `scripts/git_zamek.py` — ŽIVÝ zámek (proces běží /
<10 min) nechá být; SIROTKA smaže a zapíše audit do `.git/runar-zamky.log` (kdy · stáří ·
kdo uklidil · poslední reflog = vodítko, kdo byl aktivní). Audit čte smoke ㉞. Pravidlo
v CLAUDE.md (sekce N paralelních session) přepsáno; session, které git spadl, se pozná
sama — příští commit jí selže a MUSÍ se ohlásit. Ověřeno na všech třech stavech
(bez zámku / čerstvý / sirotek). Kontext: 2 sirotci za jediný den (60+80 min) blokovali všechny.
**Slepé řazení světů (test GPT §11 v Cowork #39 zpřesnění; model-rameno, opus-4-8, Cowork
neutralní popisy doslova, 16+8 běhů, míchané pořadí):** vznikající→utkané:
Niflheimr 1,3 · Jötunheimr 1,7 · Niðavellir 3,3 · Svartálfaheimr 4,1 · Miðgarðr 5,2 ·
Vanaheimr 5,7 · Ásgarðr 7,0 · Álfheimr 8,3 · Hel 8,5. Kontrola obráceným směrem (8 běhů):
zrcadlí se Hel/Jötunheimr/božské říše/Svartálfaheimr/Miðgarðr; **Niflheimr a Niðavellir NE**
(„prvotní" čte model oběma směry — koncept vznikající↔utkané na ně nesedí jednoznačně).
**Nález:** dnešní vrstvy 1-3/4-5/6-9 slepý test NEPOTVRDIL — stabilní část signálu je
INVERZNÍ (Skuld trojice = utkaná strana, Jötunheimr = vznikající; jen Hel a Miðgarðr sedí).
Hranice: model-rameno (co model „ví"), jedna formulace otázky na směr, lidská ramena
(laici/znalci) neběžela — ta jsou na ownerovi. Další krok dle Cowork #39: „přerozdělit, ne
přeformulovat" = rozhodnutí ownera, obsah pak Cowork, nasazení CODE-tune.
Affected doc(s): CLAUDE.md (pravidlo zámku, v tomto commitu).

## 2026-08-23 — Testy v session, API jen na generování (KUKY)
**Rozhodnutí (KUKY):** „používáš moc API, stojí mě to dost peněz — testy dělej tady, to už
mám zaplacené." Souzení (mantinely, lineupy, korelace) od teď V SESSION; slepé protokoly přes
čerstvé subagenty (nemají kontext → skutečná slepost, session vlastní texty slepě soudit
nemůže); API klíč jen na generování produkčních čtení s malým n. Detail + srovnatelnost
čísel → memory/working-style.md (vlastník pravidla).
Affected doc(s): memory/working-style.md.

## 2026-08-23 — v4.11-mynd: chlad krok 2 — tvar otevřené otázky bez pašování po půlkách (CODE-tune)
**Druhá páka z hranice ownera** (vnitřní touhy / předpoklad v otázce). Diagnóza v session
(zdarma, 48 čtení): z 12 otázkových závěrů 3 jasné vady + 2 hraniční, vzorec = tvrzení
vnitřního stavu ve DRUHÉ PŮLCE volby („…or because you are not yet ready to feel…"). Původní
tvar („could honestly answer neither… must not assume") model obcházel: přilepil „or neither
yet" a tvrzení nechal („what stirs in you…").
**Přepis (jmenuje pozitivní tvary, zakazuje po půlkách):** „End with one open question asked
of the image, or offering a plain choice — no half of the question may claim what is true,
missing, or not yet ready in the seeker." + IS ekvivalent.
**A/B (Norny, tvar otázky vynucen, n=16/rameno, EN+IS):** jasné vady 1→1 · hraniční **7→3** ·
rozložení překlopeno k otázkám obrazu („does the scree hold because it is fixed, or because
each stone knows the ones beside it?") a prostým volbám. ⚠️ **Soudce = session (CODE-tune),
první měření v režimu „testy v session" (f30662f) — čísla NEsrovnatelná s opus-4-8 soudci.**
Tvar je sdílený se single (`_endingShape`) — táž hranice platí všude; single chlad = watch.
Golden 0 změn (loterie fixtures otázku netrefila) — nové znění ověřeno seed-and-assert
produkční cestou (EN single ✓ IS norns ✓). Data docs/eval/2026-08-23-spready-v49/otazka-ab.jsonl.
Affected doc(s): žádný.

## 2026-08-23 — Tři verdikty ownera + čočka na velkých spreadech byla artefakt kontroly (CODE-tune)
**Rozhodnutí (KUKY):** ① čočka na velké spready: „dáme ji tam a budu to testovat na reálných
čteních, tady to řešit nebudeme" · ② zdvořilost v Ask: „kdo poděkuje, dostane odpověď; kdo dá
otázku, Rúnar odpoví — jednoduché" (žádná změna meteringu, stav v4.8 platí) · ③ lidská ramena
slepého testu se nedělají (jede jen model-rameno).
**Nález k ①:** čočka na velké spready UŽ CHODÍ — `_lensContext` je ve všech 4 spread
builderech bez brány. Zápis „nedochází" (18. 8., smoke ㉚) byl artefakt fixture: lifeRune=R[3]
ležela MEZI taženými (slice 0–9) u 5+ runových spreadů → čočka správně ustoupila → špión
hlásil „nedochází" — kontrola měřila vlastní fixture (§19.3), a na tom stála výjimka i BACKLOG
položka. Fixture opravena (runa mimo devítku), výjimky lens zúženy na ask/liferune, ㉚ zelená
= živý důkaz průchodu. Nic se nenasazovalo — jen se srovnala kontrola se skutečností.
**Yggdrasil test v2 (zadání Cowork):** běží přes subagenty v session (pravidlo f30662f) —
čistší karty + Test B s derivovanými štítky; výsledek rozhodne nechat/přerozdělit vrstvy.
Affected doc(s): RUNAR_BACKLOG.md (čočka položka [x] — artefakt).

## 2026-08-23 — Yggdrasil test v2: dnešní vrstvy NEPOTVRZENY ani čistšími kartami (CODE-tune)
**Protokol (zadání Cowork, subagenti v session — 15 agentů, žádné API):** karty v2 bez
dokonavých/hodnotících slov · 8 řazení + 4 obrácené kontroly · Test B (volná otázka bez času)
+ slepý štítkovač. Data docs/eval/2026-08-23-yggdrasil-test-v2/vysledek.json.
**Stabilní signál (oba směry i Test B):** Hel = utkané (9,0/8,75) · Ásgarðr a Álfheimr =
utkaná strana (7,5/6,75 · 6,9/5,5) · **Vanaheimr = vznikající** (2,1/1,75 — čistší karta
otočila kolo 1) · Jötunheimr = vznikající · Niðavellir = střed-utkané (Test B: utkané 2× —
slavné předměty jsou HOTOVÉ). **Nestabilní:** Niflheimr ambivalentní v obou kolech i s
rozdělenou kartou (1,9 × 8,25) → na časovou osu nesedí; má-li zůstat, chce NEčasové
(stromové) zdůvodnění, napsané. Miðgarðr v2 kolísá (4,9 × 2,25).
**Verdikt dle branky ze zadání: PŘEROZDĚLENÍ** — Ásgarðr+Álfheimr (Skuld) sedí obráceně,
Svartálfaheimr (Urður) obráceně, Niflheimr mimo osu; sedí Hel, Niðavellir, Vanaheimr (nově),
Miðgarðr(-ish). Datově vyplývající kandidát (VSTUP pro rozhodnutí, lore = owner/Cowork):
Skuld {Vanaheimr, Jötunheimr, Svartálfaheimr} · Verðandi {Miðgarðr, Álfheimr} · Urður
{Ásgarðr, Niðavellir, Hel + Niflheimr se stromovým zdůvodněním}. Kudy dál = owner (#40).
Hranice: model-rameno = session model (JINÝ soudce než kolo 1 na opus-4-8), n=8+4+2.
Pozn.: commit 33a546f nesl omylem prázdný vysledek.json (skript padl na parsování) — plný
soubor + tento záznam v následném commitu.
Affected doc(s): žádný.

## 2026-08-23 — Vegvísir: jádro upřesněno („jedno čtení, které vzniká vztahem k prošlému")

**Posun proti ratifikaci z téhož dne** (podnět GPT, posoudil CODE-read, rozhodl owner):
Vegvísir není „dlouhé čtení skládané v čase" — je to **jedno čtení, které se neodhalí najednou**;
vzniká tím, že nové obrazy vstupují do vztahu s prošlými. Tím se odpovídá na otázku, kterou dřívější
definice neuměla: **proč to není 8× Single.**

**Přijato:** historie = materiál pro nový obraz, ne seznam run (Rúnar není kronikář) · historie
dostupná, ne povinná · tři pohyby (naváže/změní/otevře) jako NAŠE kontrola, ne instrukce do promptu ·
první rameno je prostě první obraz · osmé neuzavírá, je to místo k ohlédnutí.

**Odmítnuto (a je to oprava CODE-read):** „význam ramen podle pořadí" (1 = bez kontextu, 4 = pokušení
uzavřít…). Jako obsah ramen by to udělalo klasický narativní spread. Zůstává jen jako **designová
pozornost**, kde je guardrail nejvíc v ohrožení.

**Otevřené, pojmenované:** „nepovinná historie" potřebuje protiváhu — model sáhne po ozvěně tam, kde
je snadná, a vynechá ji tam, kde by byla zajímavá (doloženo ohnutím vrstvy v testu osy). ·
**Časová mezera je jediná část, kterou nejde ověřit ničím, co umíme** — zůstává hypotézou do živých
testerů.

Affected doc(s): RUNAR_DESIGN.md („Vegvísir (8 ramen, seriálový)") — v témže commitu.

## 2026-08-23 — Yggdrasil: rozhodnuto V5 — vrstvy zůstávají, předefinují se NEČASOVĚ (KUKY)
**Rozhodnutí (KUKY):** „takže V5" (z katalogu variant, handoff CODE-tune; Cowork nezávisle
náklon k V5). Vrstvy koruna/kmen/kořeny zůstávají, ale přestávají tvrdit čas: **koruna = co
se UKAZUJE · kmen = co NESE · kořeny = co ŽIVÍ.** Časová osa se ukázala jako nespolehlivá
napříč oběma koly testu (Niflheimr nezrcadlí ani s čistšími kartami; Test A/B napětí u Hel —
výhrady Cowork #44 vzaty: soudce se mezi koly měnil, „B: přítomné" může měřit gramatiku
popisu) — V5 ji přestává tvrdit, místo aby na ní stavěla.
**Co následuje (role beze změny):** Cowork píše devět významů světů k novým osám (čtyřbodové
síto + tvrdá data testu jako constraints; jména Skuld/Verðandi/Urður buď ustoupí, nebo je
ohne a OBHÁJÍ sítem — nové lore tvrzení) → owner schválí → CODE-tune promítne do
RP_YGGDRASIL (EN+IS: `tiers` hlavičky + `beats` časový jazyk + `positions`) jedním měřeným
krokem s golden. Zadání předáno handoffem (chat 23. 8.).
Affected doc(s): RUNAR_BACKLOG.md (Yggdrasil položka → V5, čeká na Cowork návrh).

## 2026-08-23 — v4.12-mynd: Yggdrasil V5 NASAZEN — devět nových významů, vrstvy nečasově, Norny ustoupily (CODE-tune)
**Rozhodnutí (KUKY):** „jo — koruna/kmen/kořeny" (jména Skuld/Verðandi/Urður z hlaviček vrstev
USTUPUJÍ — návrh Cowork #45, ohnutí by neprošlo sítem; Norny zůstávají u tří kořenů, rituálu
a Vegvísiru). Ownerův dodatek: Yggdrasil patří ke stromu života a jeho enginu — osy
ukazuje/nese/živí s ním ladí.
**Nasazeno (RP_YGGDRASIL EN+IS):** tiers → KORUNA (sýnir sig) · STOFN (ber) · RÆTUR (nærir) ·
positions → devět obrazů Cowork #45 s ověřením: IS slovníkem (mj. „úr brám jötuns" — Snorriho
doložené slovo místo brún; Niflheimr „…og engin elur hana" místo elipsy; „í leyni" doloženo) ·
beats → časový jazyk („threads being cut", „already woven") přepsán na osy · zákaz jmenování
Noren os → zákaz jmenování vrstev. Svartálfaheimr doostřen o SKRYTOST („hands working unseen"
/ „hendur sem vinna í leyni") — jediná systémová záměna slepého testu (s Niðavellirem, oba
trpasličí světy).
**Ověření před nasazením:** slepá rozlišitelnost subagenty EN 8/9 · IS 7/9 (šance 1/9);
mytologická opora per svět zapsána Coworkem (4 přímé citáty · 3 střední · 2 interpretační).
Golden: jen 4 yggdrasil buildery. Smoke 35/35. Ukázkové čtení pro oko ownera následuje.
Affected doc(s): RUNAR_BACKLOG.md (V5 položka → nasazeno, zbývá oko ownera).

## 2026-08-23 — Dodatek k v4.12: záměna trpasličích světů je inherentní, ne vada obrazu (CODE-tune)
Doostřený Svartálfaheimr („hands working unseen…") padá slepému soudci na Niðavellir i po
opravě (ověřeno subagentem) — kdo zná mytologii, čte „ruce, které tvoří" jako kovárnu
slavných předmětů. Rozlišení řemeslo × nalezený zdroj je konvence appky (#38), slepě
neoddělitelná; v produkci nevadí (pozice nese jméno světa vedle významu). Doostření zůstává
(vrací doloženou skrytost), slepý bod se dál nehoní — křivil by obraz kvůli testu. Rezidualní
stav slepé rozlišitelnosti devítky: 8/9 EN · 7/9 IS s JEDNOU pojmenovanou inherentní záměnou.
Ukázkové čtení V5 (9 run, jeden svět statku, čočka jen v závěru) → oko ownera (chat).
Affected doc(s): žádný.

## 2026-08-23 — Testy „recept: obrazy se potkávají" — generace hotová, zaslepeno pro Cowork (CODE-tune)
**Zadání (KUKY):** tři testy receptu (T1 Vegvísir řetěz 1→2→3 · T2 Norns současnost vs
per-runa obrazy→scéna · T3 aspekt-kongruentní výběr). Role: generace CODE, slepé hodnocení
Cowork. Zapsáno v RUNAR_BACKLOG (vč. T3 = až po T1–T2 + design krok).
**Vygenerováno (EN — testuje se mechanismus; IS až když recept vyhraje):** T2 = 20 trojic ×
{A dnešní builder · B per-runa obrazy + „emergentní scéna z potkání"} · T1 = 20 trojic ×
{A řetěz (2 se vztáhne k obrazu 1 bez rekapitulace, 3 mění vztah; a1≡b1 sdíleno) · B tři
nezávislá single}. Zaslepení: docs/eval/2026-08-23-recept/{t1,t2}-blind.jsonl — opakní id,
ramena zamíchaná, **klíč mimo repo** (scratchpad CODE-tune; commitne se až PO skórování,
jinak by slepota Coworku padla). Skórovací kritéria = doslova zadání KUKY (v BACKLOGu).
Affected doc(s): RUNAR_BACKLOG.md (už v 21d26e1).

## 2026-08-23 — Image pool: register D/E/P jako 7. sloupec + Kenaz hver; Wunjo fjord padl slepě (CODE-tune)
**Postaveno (handoff Cowork):** register = POVINNÝ 7. sloupec RUNE_IMAGES (motiv → 8.);
kritéria D/E/P uložena do RUNAR_DESIGN (vlastní Cowork); smoke **㊱** `verify_image_register`
červená na prázdné/neplatné — pravidlo „kdo sáhne na pool, přeindexuje" vynucuje stroj.
Štítky celého poolu zatím PROVIZORNÍ (CODE-tune mechanicky dle kritérií vč. hraničních
pravidel; D 20 · E 30 · P 33) — Cowork přeštítkuje svým souborem (§4 handoffu) a provizor
přepíše. Motiv-guard + ㉟ přesunuty na index 7/8.
**Nové obrazy:** Kenaz hver PŘIDÁN (živelná alternativa k 3/3 domácímu Kenazi; vazby
rjúka upp úr / halda+dat+heitri ověřeny; slepě subagenty EN ✓ IS ✓; aspekty MĚŘENÉ:
fire / innra ljós). **Wunjo fjord NEPŘIDÁN — padl slepě v obou řečích** (bezvětří + hladký
fjord čte slepý soudce jako Isa-kyrrð, ne radost) → vrací se Coworkovi s diagnózou:
Wunjo-E obraz potřebuje radost/setkání, ne klid po větru.
**Zapsáno (EVAL_LOG):** registrová riziková mapa (proxy predikce, T2-038). Výběr-kongruence
= SMĚR, nestaví se do rozhodnutí o Vegvísiru.
Affected doc(s): RUNAR_DESIGN.md (kritéria) · RUNAR_EVAL_LOG.md (mapa) — v tomto commitu.

## 2026-08-23 — Oblouk = designová KONTROLA, ne prompt-instrukce (KUKY)
5fázová scénická struktura (handoff CODE-read, návrh GPT) se **NESTAVÍ**: baseline na
reálných čteních ownera dala 3/5 plného oblouku SPONTÁNNĚ (v4.12, bez jediné instrukce) —
instrukce by z větší části přikazovala, co se už děje, a nesla riziko druhého POŘADÍ přes
prostorové vrstvy Yggdrasilu. Oblouk se od teď MĚŘÍ: `scripts/oblouk.py`, protokol +
baseline → RUNAR_EVAL_LOG.md 2026-08-23. Jednořádková spona zůstává v záloze — nasadí se,
jen když větší baseline ukáže častý návrat-bez-proměny (zatím 1/5).
**OTEVŘENO (owner, tentýž den): závěrová VĚTA dlouhých čtení.** KUKY: výsledkem Yggdrasilu
má být „9 run → jeden živý obraz → jeho proměna → pochopení toho, co obraz znamená pro
otázku" — a poslední věta je dnes taky jen obraz runy (č. 18:18: otázka-obraz bez dosednutí).
Návrh CODE-tune předložen (dosednutí řečí obrazu, ne výklad), čeká na rozhodnutí ownera.
Affected doc(s): RUNAR_EVAL_LOG.md (protokol, tento commit) · RUNAR_BACKLOG.md („prázdné
řádky" uzavřeny jako ne-bug — chyba měření deep_text vs short_text; stop v UI na server
nedosáhne, charged ⇔ journaled platí; commit předtím).

## 2026-08-23 — v4.13: DOSEDNUTÍ Yggdrasilu (landing místo otázkového losu) (KUKY „udelej")
Owner (po vlastních čteních + GPT PDF „API pro čtení run"): výsledkem Yggdrasilu má být
„9 run → jeden živý obraz → proměna → pochopení, co obraz znamená pro otázku" — a závěr byl
dosud jen další obraz/otázka. **Nasazeno:** RP_YGGDRASIL dostal `landing` (EN+IS) — poslední
věta říká, **co se stalo viditelným, když se celý obraz vidí naráz** (kompas převzat z GPT
PDF doslova), položené k tomu, co tazatel přinesl; zákazy: žádná otázka, morálka, „this
means", huggun. V builderu `S.landing` **NAHRAZUJE** `_endingShape` (dvě protichůdné
instrukce konce = jedna jede mrtvá, vzor v4.9); single/Norns/kříž/horseshoe otázkový los
drží (seed-and-assert 11/11). **Life rune se NepřidávALA** — `_lensContext` už je closing
lens („tvaruje jen poslední větu, nejmenuje se") a na dosednutí sedí sama; ownerův nápad
byl potvrzením postaveného. **Tabulka čtyř konců (Realization/Integration/Direction/
Revelation) = designový záměr, ne slovník promptu** — pocity mají nést STRUKTURY spreadů;
diferencovat instrukce až kdyby oblouk ukázal, že se pocity nedělí (→ RUNAR_DESIGN.md).
Měření: oblouk (scripts/oblouk.py) na příští dávce owner čtení; hlídat kázání a stejnost
závěrů (táž čočka každé čtení).
Affected doc(s): RUNAR_DESIGN.md (záměry konců) · RUNAR_EVAL_LOG.md (watch) ·
RUNAR_BACKLOG.md (komentář builderů opraven; ㉜ díra zapsána) — tento commit.

## 2026-08-23 — v4.14: dosednutí pro VŠECHNY spready (Norns + Kříž + Horseshoe) (KUKY „udelej")
Doklad: Norns 20:36 losl `ending: heavy1` → konec „What would you owe the road…" — otázka
+ koncept mimo obraz („owe"); táž třída vady jako u Yggdrasilu (a ranní Norns 10:38 bez
návratu). GPT analýza potvrdila diagnózu; jeho čtyřvrstvý model (runy=obraz, otázka=účel,
area/seeking/for=filtry, closing=setkání obrazu s otázkou) je popis běžícího enginu —
jediný nový návrh (celoplošná čočka) OWNER ZAMÍTL: „cocku nechame jak je" (závěrečná čočka
zůstává; celoplošná verze byla lab-mrtvá cesta — system prompt model ignoruje).
**Nasazeno:** `landing` jako DATA do RP_NORNS/RP_KRIZ/RP_HORSESHOE (EN+IS, §18: přidat
spread = přidat pack) — sdílená formule z v4.13, liší se strukturální část: Norns = pohyb
ofié→čistí se→míří + „konec se dotkne začátku" (GPT kompas) · Kříž = síly viděné pohromadě
kolem středu · Horseshoe = kam se kloní CELÝ oblouk, ne poslední runa (guard proti opisu
pozice 7). S.landing nahrazuje otázkový los ve třech builderech; **single los DRŽÍ**
(v4.11 změřená, krátký oblouk otázku unese). Žádné vzorové věty do promptu (změřené
kopírování 12→56 %). Seed-and-assert 19/19 · smoke 36/36.
Affected doc(s): RUNAR_DESIGN.md (štítek Norns recognition + dosednutí všude) ·
RUNAR_EVAL_LOG.md (watch rozšířen) — tento commit.

## 2026-08-23 — T2 rozhodnuto: JEDEN obraz zůstává; recept per-runa obrazů se NEPŘIJÍMÁ (KUKY)
„nechame jeden obraz." Owner rozhodl s plnými čísly na stole (tally: recept nekolabuje do
výčtu 0/20 a dá každé runě obraz; současný builder ~14/20 spolkne 1–2 runy do dominantního
obrazu) — spolknutí run je přijatá cena za soudržnost jednoho silného obrazu. Full-path
důsledky: **T3 (aspekt-kongruentní výběr) PARKOVÁN** — ztratil konzumenta (stavěl na
per-runa obrazech); odparkovat jen s novým konzumentem (např. vegvísir ramena). Beats
„každá runa musí nechat stopu" ve spreadech zůstávají beze změny.
Affected doc(s): RUNAR_BACKLOG.md (T1/T2 zavřeny, T3 parkován) — tento commit.

## 2026-08-23 — Vegvísir pilíř přepsán: historie POVINNÁ a MALÁ; dva kanály ratifikovány (KUKY „ok")
Pilíř „Historie je dostupná, ne povinná" NAHRAZEN (§26: vada pojmenovaná — nepovinná =
nepoužitá, v1 0/6, vrah úniková klauzule dle tally; očištěný návrat = povinná jedna
extrahovaná fráze, vztah svobodný). Protiváha-flag ZAVŘEN (protiváha = povinnost). Dva
kanály (kotálivá fráze + semínko ramene 1 při ohlédnutí) ratifikovány po TEST 31 (slepě
6/6 detekce+účinek). Otevřené: šev vlepení (2/3) — směr = návrat skrz materiál vlastní
scény, kandidát volba obrazu posledního ramene dle semínka (T3 má konzumenta, zatím parkuje).
Affected doc(s): RUNAR_DESIGN.md (pilíř, tento commit) · RUNAR_BACKLOG.md (T3 poznámka,
tento commit).

## 2026-08-24 — Vegvísir: tvrdé rámce (KUKY) + spojka „střed-jako-místo" jde do testu
**Rozhodnuto (owner, přes Cowork handoff, potvrzeno v chatu):**
- Vegvísir **NENÍ spread** a nikdy nebude v `SPREAD_CONFIG` — vlastní režim/feature;
  nestaví se ani neměří jako spread.
- Struktura: **životní runa = pomyslný STŘED (netahne se)**; uživatel postupně táhne
  **8 run (ramen)**; další runu nejdřív po uplynutí **9 nocí od předchozí** — devět nocí
  je PODLAHA, ne rozvrh (ratifikace 2026-08-23); celková délka otevřená. ⚠️ Nepsat
  „~72 nocí" — vzbuzuje dojem pevné délky (KUKY 2026-08-24).
- **Čočka ve Vegvísiru VIDITELNÁ v každém rameni a NEUSTUPUJE** — per-feature výjimka
  z `_lensContext` „ustoupí" (platí dál pro single; role životní runy se napříč features
  NEsjednocuje). Viditelná ≠ jmenovaná: střed je v obraze jako MÍSTO („kde stojíš"),
  nikdy jako význam/verdikt (self-ref sonda 24/25, EVAL_LOG v1.2/v1.3).
- Střed = místo, ramena = kudy se cesta otevírá.
**K TESTU (ne rozhodnuto):** spojka = střed-jako-místo — runy se nespojují navzájem, obě
s místem; „nekresli runu — kresli místo reagující na runu". Osy: any-to-any nit (laťka =
nejdisparátnější páry z T1) · proměna místa vs monotónnost · JEDEN srostlý obraz · obrácená
páka §25 (bez místa se nit musí rozpadnout = kontrola). **Edge k pozdějšímu rozhodnutí:**
rameno vytáhne vlastní životní runu (runa navštíví své místo) — jizva v1.3, nerozhodnuto.
Affected doc(s): RUNAR_DESIGN.md (Vegvísir — rámce, tento commit).

## 2026-08-24 — Vztahy mezi runami: charakter, ne známka; slovník souzení, ne prompt (KUKY „souhlas!")
Syntéza owner + GPT + měření, ratifikováno: **(1)** vztah run = charakter setkání v obraze,
nikdy morální hodnocení cesty (zrcadlo, ne orákulum); **(2)** kategorie vztahů (8 čoček vč.
mlčení) = slovník SOUZENÍ — do promptu nikdy (doklad: úniková klauzule 0/6 vs. „najde vždy");
rozšiřují trojici naváže·změní·otevře; **(3)** žádná statická mapa vztahů 25×25 — vztah žije
v tažených obrazech (T2-038); **(4)** Vegvísir významová vrstva: funkce z Huldu + moderní
významy ↔ postavená mechanika, §23 hranice artefaktu; **(5)** páka „tření" pro spread thread
→ backlog, až po v4.14 oblouk-watchi.
Affected doc(s): RUNAR_DESIGN.md (sekce Vztahy · Vegvísir významová vrstva · design-kontrola
odkaz) · RUNAR_BACKLOG.md (páka tření) — tento commit.

## 2026-08-24 — Vegvísir: owner REORDER — první otázka středu je FUNKCE, viditelnost PARKOVÁNA
Mění (ne ruší) tvrdé rámce z téhož dne: preference „čočka viditelná, neustupuje" se PARKUJE
jako DRUHÁ otázka — není zahozena. PRVNÍ otázka (gate před stavbou): **dokáže životní runa
fungovat jako střed, aniž převezme výklad?** Dvě půlky, měřit zvlášť: (a) pozitivní (měkká,
human judgment) — dá střed výrazně lepší osobní soudržnost?; (b) negativní (TVRDÁ) =
**hijack-check**: leje se slovník životní runy do VŠECH ramen? Střed funguje jen když (a) ANO
a (b) NE. Ukotveno: self-ref 24/25 (životní runa s interpretační silou obarví čtení).
Zpřísněn i emergence scoring (Cowork rev. 3): přebarvení prvního obrazu se počítá jen, když
by NEŠLO napsat stejně přesvědčivě bez znalosti předchozích — nová kontrolní buňka
„sham-return" (model návrat vyrobí BEZ znalosti začátku; poetická retrospektiva ≠ vztah).
MILNÍK: 1→2→3 emergence → hijack-gate středu → 1↔5 → 8→1 → teprve pak 8 ramen/architektura.
Affected doc(s): RUNAR_DESIGN.md (rámce — parking poznámka) · RUNAR_BACKLOG.md (testy) — tento commit.

## 2026-08-25 — Vegvísir: BRÁNA PRŮCHOZÍ + architektura ramene v1 ratifikována (KUKY „hezká čtení… můžeš dál")
**Pozitivní půlka brány splněna:** owner četl obě měřeně nejsilnější trojice (Kenaz dílna
Perth→Tiwaz→Wunjo · Uruz suť Isa→Ansuz→Raidho) — „jinak hezká čtení!"; GPT nezávisle
„soudržnost ano". Negativní půlka (hijack) prošla materiálovou identitou (TEST 37).
**Architektura ramene v1 — šest prvků, každý s vlastní rolí, žádný není „význam":**
1. **místo** (identita světa; materiálová, data `docs/vegvisir/vegvisir-mista-v1.md` v3) — TESTy 34/37
2. **losovaný stav** (proti monotónnosti) — TEST 35
3. **nesená fráze** (co si cesta pamatuje; povinná, proměněná) — v2 4/4, T1, TEST 38
4. **nová runa** (co s nesenou věcí udělá; relační jádro: „mění vztah člověka k tomu, co
   dřívější rameno otevřelo") — TEST 38 + slepý soudce našel řetěz sám
5. **čas** (9 nocí podlaha) — ⚠️ JEDINÝ NEZMĚŘENÝ prvek: designová hypotéza, ověří až živí
   testeři (GPT tvrzení „každý prvek má měření" je tu nepřesné — nezačít citovat jako fakt)
6. **semínko návratu** (8→1, ohlédnutí proměněné) — TESTy 31/33/36
**+ prvek 7 z owner poznámky (2026-08-25): LOSOVANÝ VSTUPNÍ MATERIÁL** — každé rameno
vstoupí do místa JINOU věcí z jeho efni; ramena se nesmí otevírat stejným textem/obrazem
(vada nalezena ownerem: identita vstupovala do všech ramen stejně → stejná otevření).
**Styl potvrzen (KUKY):** definiční věta runy („Tiwaz is the choosing…") = „Rúnarova
knížečka" — runy ji nemají, Rúnar JE ta knížečka; zůstává v každém rameni.
Stav-cesty (GPT) jako architektura ZABIT po TEST 38 (zámek scény) — sám GPT souhlasí.
Další krok: návrh promptu skutečného ramene (draft, NE produkce — Vegvísir není spread).
Affected doc(s): RUNAR_BACKLOG.md (brána uzavřena, další krok) — tento commit.

## 2026-08-25 — Vegvísir: PREMIUM-only + pouť se POHYBUJE (hypotéza k testu) + runa je nevratná
**Rozhodnuto (KUKY):** Vegvísir = **feature pro Premium** (řeší dřívější flag: ASK Rúnar je
Premium-only, takže třetí vrstva „dovysvětlení" bude dostupná — příběh runy → obraz → ASK).
**Rozhodnuto (KUKY):** **runa je NEVRATNÁ** — tažená runa vypadává z losování, tatáž runa se
v pouti neopakuje. Návrat k dřívějšímu se děje PAMĚTÍ cesty (materiál/vztah), nikdy druhým
tažením. ⚠️ Soulad se změřeným: semínko návratu i nesená fráze pracují s materiálem, ne se
jménem runy — konflikt žádný. **Otevřený edge:** je životní runa v losovacím sáčku? (Když
ano, runa může navštívit vlastní domov — jizva v1.3/self-ref 24/25.) K rozhodnutí před stavbou.
**HYPOTÉZA K TESTU (ne architektura):** dosavadní mechanika je změřená UVNITŘ jednoho světa,
ale **prostředí ≠ cesta** (KUKY: „komu se bude líbit, že pro jedno čtení o 8 ramenech bude
mít v každém rameni stejný obraz jinak popsaný?"). Nová práce: **životní runa = nevyslovený
DOMOV** (odkud se vychází, kam se lze vrátit), ramena = kroky cesty, krajina se posouvá
(dílna → dvůr → stezka → soutěska…), nit drží NESENÝ MATERIÁL, který se smí proměňovat
(dřevo → hobliny → prach → větev). Pozice NEMAJÍ pevné významy; vývoj určují runy.
Doklad, že to jde: nesená fráze držela 4/4 i BEZ sdíleného místa (v2 test 2026-08-23).
Affected doc(s): RUNAR_BACKLOG.md (test pohybu) — tento commit.

## 2026-08-25 — Vegvísir: životní runa MIMO sáček (v1) · krajinný GRAF jako hypotéza
**Rozhodnuto (v1):** **životní runa NENÍ v losovacím sáčku.** Důvod není symbolický, ale
experimentální: kdyby se vytáhla jako rameno, dostaneme self-reference problém (jizva v1.3,
24/25) a rozmaže se hranice **domov ≠ cesta**. Sáček = zbývajících 24 (ověřeno v kódu:
`RUNES` má 25 vč. Blank; **Blank je legitimní návštěvník** — má 3 obrazy — a domov mít
nemusí, domovy jsou jen životní runy). Tažená runa se dál neopakuje (nevratnost, 2026-08-25).
**Uchováno jako alternativa (NE současné rozhodnutí):** životní runa v sáčku jako
experimentální varianta „návrat domova skrze tutéž runu".
**HYPOTÉZA — krajinný GRAF:** krajina se ani nefixuje (= poziční sémantika zadními vrátky),
ani nelosuje náhodně (= turistický itinerář). Nové místo vzniká **ze sousedství toho
současného** (dílna → dveře/dvůr/práh · dvůr → cesta/brána · cesta → les/brod/rozcestí ·
brod → řeka/údolí/druhý břeh). Data = graf ~20–25 uzlů s 2–4 východy, NE osm pozic.
⚠️ **Výhrady CODE-tune k podhypotéze „runa ovlivní, kudy se cesta otevře":** směrování runou
smí jít přes **materiálovou sousednost**, NIKDY přes tematickou shodu — runa, která si
otevře místo shodné se sebou, dostane scénu, kde nemá co dělat (TEST 37: shoda místa a runy
= 0/4 pro runu). ⚠️ **Rameno 8:** rozhodnout, zda návrat domů je DOSLOVNÝ (graf musí umět
dojít zpět) nebo MATERIÁLOVÝ (semínko — a to je jediná varianta, kterou máme změřenou,
TESTy 31/33/36). Doslovný návrat = tvrdá podmínka na tvar grafu.
Affected doc(s): RUNAR_BACKLOG.md (graf jako úkol pro Cowork + otevřené otázky) — tento commit.

