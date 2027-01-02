# Pravidla Rúnara — plné znění (§N)
**Tenhle soubor vlastní:** plné znění pravidel §N, pasti systémů a DB `user_profiles`. `CLAUDE.md` (načtený každé session) nese u každého § jednu
větu; tady stojí celé, s příklady a výjimkami. Hook `scripts/utils/pravidla_pri_dotyku.py` (`pravidlo()`) ukazuje odsud při dotyku souboru.
Mění-li se pravidlo: tady celé znění, v `CLAUDE.md` jeho jedna věta — obojí v jednom commitu.
*Changelog: 2026-12-20 přesunuto doslova z CLAUDE.md (CODE-tune, owner „pust se do toho“ k T-2: vždy načtený text menší).*

## Pravidla §N

**Podle témat** (čísla se nemění kvůli odkazům; sloučené číslo nemá vlastní nadpis, žije jen tady): kód §1 §4 §7 §11 §12 §13 §14 · texty a hodnoty
z configu §10 · UI §5 §32 · islandština §2 §6 · jeden zdroj a dokumenty §16 §17 §18 §20 §28 · ověřování §19 §24 §25 · rozhodování
§21 §23 · provoz §29 §30 §31. Sloučené: §3→§18 · §8, §15→§10 · §9→§2 · §22→§20 · §26→§21 · §27→§25.

### §1 — JS změny = Python skripty
Edit tool kazí apostrofy `'` → curly quotes → SyntaxError. JS soubory: VŽDY přes Python patch skript. Edit tool OK jen pro NESDÍLENÉ CSS a HTML bez inline JS (shrine, nápověda, soukromí, runakort.css).
**Sdílené soubory** (`_SDILENE` v `hooks/pre-commit.py`): patch skript zapisuje přes `cv.zapis`, CSS/HTML/překlady přes `commit_vlastni.py uprav`, commit `commit_vlastni.py commit` — Edit a pathspec commit zastaví hooky.
**Patch skript = VLASTNÍ gitignored slot session, NIKDY sdílený:** `scripts/_patch.py` = CODE-tree · `scripts/_patch_tune.py` = CODE-tune · `_patch_<session>.py` = další.
### §2 — IS je primární jazyk
IS musí být vždy perfektní; EN je vedlejší; NIKDY IS jako „překlad“ EN. **Mysli islandsky od začátku** — kalk z EN (vazba, slovosled, obraz)
je vada. IS se **vymýšlí, dělá hotová a ověřená** (Code i Cowork), nikdy odhadem ani odkladem na rodilého mluvčího; nesrozumitelný výstup
se přepíše, dokud mu nástroj nerozumí (§19.2). Flaguje se **jen chybějící 🔒 fakt / 📜 lore** (§23).
**Kontrola IS — nástroje a pořadí (JEDINÉ místo, kde to stojí; paměť a docs sem odkazují, §20):**
1. `python -X utf8 check-is.py` — ZDROJ (kód): známé chyby z `BAD_PATTERNS`, běží i v pre-commitu. Výstup modelu nevidí. Nová známá chyba → do `BAD_PATTERNS`.
2. `python -X utf8 is-greynir.py --text "…"` (nebo soubor, text na řádek) — GreynirCorrect lokálně, zdarma, text neodchází ven. Překlepy a neznámá
   slova přesně; `E001` = věta nerozebraná → přepsat, ať jí nástroj rozumí. Falešné poplachy u vzácných slov (seznam v hlavičce nástroje).
3. Slepý korektor = subagent, bez API (owner 2026-12-27): dostane jen věty, bez původu a záměru, a mezi nimi 3–4 známé chyby (`SAMOTEST`
   v `is-gpt-check.py`, „settu það niður“). Hledá kalky, nepřirozené obraty a obrácený smysl. Nenajde-li nastražené chyby, výsledek neplatí;
   jeho nález je podnět, rozhoduje 4. `is-gpt-check.py` (API) není potřeba: idiomy nevidí.
4. `python -X utf8 is-vazba.py --freq "<obrat>"` — korpus Risamálheild: idiomy, vazby, kolokace (0× = podezřelé); `is-vazba.py <slovo>` = slovník.
Korekce v DB: `is-corr-qa.py` (BÍN); živá data `python show_corrections.py`, nová korekce přes shrine; známá chyba ve zdroji → `BAD_PATTERNS`.
**Vazba ≠ tvar — rekci/pád/kolokaci/idiom NEHÁDEJ (vrstva NAD BÍN).** Vazbu ověř nástrojem 4, nikdy odhadem ani „pohledem“. → [[is-vazba-check]].
Každé generování v IS má **3 vrstvy**, všechny v promptu: `buildSysPrompt` (IS system) · `buildReadingPrompt` (RP_* pack v IS) · `getCorrPrompt`
(korekce DO promptu). ⚠️ **Žádná 4. vrstva:** post-processor na IS text (substring náhrady) už nikdy nezaváděj — neumí pád ani rod; korekce patří do promptu.
### §4 — SW verze
Auto-bump: git pre-commit hook (hooks/pre-commit.py). Po fresh clone: `python -X utf8 hooks/install-hooks.py`. Ruční bump, je-li sw.js už staged.
Verzi zvedá i změna HTML, ikon, písem a `hosting/_headers`: stránky appky jdou od 2026-12-29 z cache své verze, ne ze sítě (DECISIONS 2026-12-29 (9)).
### §5 — UI invarianty
`--dim` NIKDY pro text (jen ikony, šipky, oddělovače, placeholdery) · reader-content se NIKDY neskrývá (tokeny bydlí v `runar-reader.css`).
Runa ᚱ: vždy zlatá, NIKDY s ozdobami (◌ ᚱ ◌ zakázáno); ᚱ brand = kresba `znackaSvg()` / `data-znacka` (`runar-znacka.js`), nikdy písmo ani `runeSvg`.
**Runové glyfy = JEDEN zdroj kresby (RUNE_SVGS) přes `runeSvg(rune,{frame})`:** `frame:true` = KÁMEN pro runy, které člověk táhne / drží / vidí jako runu
(mřížka tahu, Kolekce, čtení single i spread, sloty, deník, životní runa všude, runa v hlavičce oken); `frame:false` = HOLÁ linka (#D6A85C) jen v textových
popiscích. NIKDY font glyf jako primární. Blank = orámované prázdno, NIKDY `○`. Holá runa = jen hlavní tah (`RUNE_BARE_KEEP`). Tap popup kopíruje `g.innerHTML` (SVG).
### §6 — Záměrně anglické pojmy (NEPŘEKLÁDAT do IS)
THE GATHERING · RÚNAR. Jména tierů sem nepiš — bydlí v `TIERS.*.label` / `.label_is`.
### §7 — Commit pravidla
Jeden commit = jedna věc. Push ihned. Smoke: `python -X utf8 smoke.py`.
### §10 — Texty, hodnoty a jména z UI_TEXT / VOCAB / TIERS / configu, NIKDY natvrdo
`t('key')` statický z UI_TEXT · `tp('key', {vars})` šablona (`'You have {casts} remaining'`) · `vn('cast', n, l)` plural z VOCAB (`'3 casts'` / `'3 spár'`) ·
`vl('card', l)` label z VOCAB (`'Rune Card'` / `'Rúnakort'`). ✅ `TIER_LIMITS.rune_seeker.onboarding_label_en` · ❌ NIKDY `'five readings each month'`.
Přidání jazyka = jen nový blok v UI_TEXT + VOCAB. Hodnoty tierů (limity, kapacity, štítky) jen z configu. Název karty / jednotky a jména tierů
přes `vl()`/`vlp()`/`vn()`/`tp({card})` / `TIERS[x].label`; štítky a tlačítka templatuj s `{card}`/`{unit}`. Platí i pro hodnoty v translations.js.
### §11 — IS text v Python skriptech = VŽDY literální znaky
Escape sekvence NIKDY — jen literal UTF-8 s `python -X utf8` (příklady → working-style.md).
### §12 — Jméno uživatele: fallback = "you" / "þú"
NIKDY `email.split('@')[0]`. `displayName()` = jediný zdroj pravdy.
### §13 — Nová věc musí projít VŠEMI cestami (Full-path rule)
Nový field → všechny buildery promptu v `runar-character.js` (`parts[]`) · startReading() · resetReader() · zápis na serveru (`claude-proxy`).
Nový spread → readRune() · resetReader() · _resetReadingTab() · _setSpreadMode() · generateVoice() · deník (`runar-journal.js`: seznam, záznam, `playReadingVoice()`).
Migrace → grep starý text, aktualizovat VŠECHNY výskyty. Před commitem: „Existuje jiná cesta kódem, kde tohle chybí?“
### §14 — updateUIText() = POUZE statické překlady
Volá se při každém přepnutí jazyka — NIKDY sem state-dependent obsah. Dynamický obsah: `_updateReadingForm()` (heading `reader-card1-lbl`
+ `reader-note`), `_updateDobLabel()` (DOB), `renderJournal()` (deník). Porušení přepíše personalizovaný text.
### §16 — Two-output rule + Reconciliation (doc sync)
Task měnící chování/rozhodnutí = práce + 1 záznam do `RUNAR_DECISIONS.md` (append-only) + oprava dotčeného docu **v tomtéž commitu**
(řádek `Affected doc(s)` hlídá smoke ⑮). Reconciliation („Reconciliation: <doc|modul>“): každý rozpor doc × kód ověř a **sám oprav**;
co potřebuje ownera, zapiš do seznamu a **pokračuj** (rozsah schvalování → `memory/working-style.md` „Explore → Plan → Implement“).
### §17 — Doc sync: jediný zdroj = git repo, sdílená paměť přes junction
Paměť žije v `repo\memory\`; obě platformní složky (Cowork `AppData\Roaming\Claude\memory`, Code `.claude\projects\C--Users-zkuku\memory`)
jsou **junction** na ni. Rozbitý junction → `memory\relink-memory.ps1`. Kanonický doc žije JEN v repu; Cowork píše do repa VÝHRADNĚ přes CODE.
Zrcadlo `…\Projects\RÚNAR the rune keeper\` není kopie — nanejvýš dočasný draft „→ CODE“; před smazáním zrcadlové kopie diff, co je v ní navíc.
Každá změna docs = malý commit + push IHNED, prefix `[docsync]`.
### §18 — Jeden zdroj pravdy, žádné paralelní kopie (ANTI-DRIFT)
1. Každý řetězec/hodnota/chování žije na JEDNOM místě; jazykové / tier / spread varianty = **DATA** (packy `RP_*`, config, `VOCAB`/`TIERS`), jedna cesta kódu.
2. Než napíšeš druhou „skoro stejnou“ věc → STOP: dá se to jako data + jedna funkce?
3. Refaktor měnící generovaný výstup = golden-verify (`scripts/golden/`, diff = jen zamýšlené).
4. Změny kvality čtení = MĚŘIT, ne hádat (objektivní tvrdě; subjektivní styl = human judgment).
5. Nová věc → §13 full-path + zapsat do jednoho packu/configu.
6. **Sdílené moduly:** `runar-character.js` a `runar-utils.js` načítají reader i shrine — NIKDY je neduplikovat do shrine. Server je
   dostává jako balík `supabase/functions/_shared/prompt_skladani.mjs` (generuje pre-commit) — do produkce až nasazením `claude-proxy`.
### §19 — Ověřuj VÝSLEDEK, ne tvar kódu (anti-tichá-chyba)
1. **Seed-and-assert na hranici:** kde data přechází hranici (DB→kód, zdroj→prompt, stav→reset), protlač známý vstup produkčními funkcemi a ověř
   výsledek (vzor `golden_contracts.js`, smoke ⑥). Fixture cvičí pravou hranici, ne test-double.
2. **Žádné tiché zelené:** co nástroj prokazatelně neposoudí, NESMÍ projít zeleně; filtrovaný signál = viditelný žlutý (`E001` ≠ „v pořádku“).
   Nesrozumitelný výstup se přepíše, dokud mu nástroj nerozumí.
3. **Kontrola běží na TÉ PLOŠE, kde bug žije** (model-output ≠ zdrojový string; DOM ≠ builder).
### §20 — Jedna informace = jedno místo. Nikdy dvě.
**Než napíšeš fakt do docu, zeptej se: kde tohle už bydlí?**
1. **Bydlí v kódu → doc to NIKDY neopisuje**, jen odkáže (čísla `SPREAD_COSTS`, `TIERS`, labely, délky čtení, model).
2. **Bydlí v jiném docu → odkaz, ne převyprávění.**
3. **Nebydlí nikde → urči vlastníka a napiš to TAM.**
4. **Stav („hotovo/TODO/nasazeno“, SW verze, hash) vlastní kód a `git log`**; `RUNAR_DECISIONS.md` vlastní rozhodnutí, ne stav.
Nový doc musí umět říct, **co vlastní on a žádný jiný** — „shrnutí všeho“ nevzniká. **Při sporu platí věta 5**
(postup níž, „Šest vět“); na rozhodnutou věc se ownera neptej — dohledej ji.
**Najdeš duplikát nebo chybu, i mimo zadání → hned oprav, nebo zapiš do `RUNAR_BACKLOG.md`** (s kontextem); nikdy tiše přejít.
### §21 — Ownerův nápad = směr k dopracování, ne hotové zadání (platí pro VŠECHNY session)
Nejdřív **kritický pohled + proveditelnost** (kde to drhne, riziko, „střecha před základy“), návrh korekce, teprve pak konat. Rozhodnutí = směr,
ne zámek: mění se novým datovaným záznamem; při rozporu VAROVÁNÍ, ne tichý drift.
**Návrat k opuštěné věci jen očištěný:** najdi záznam odchodu, pojmenuj vadu, vrať verzi bez ní, zapiš nové rozhodnutí s odkazem na staré.
Mrtvý kód „pro historii“ nese komentář s důvodem odchodu — čti ho, než ho oživíš.
### §23 — Nevymýšlej fakta ani lore → zastav a flagni (platí pro VŠECHNY session, Code i Cowork)
Chybí-li v kánonu 🔒 fakt (etymologie, IS gramatika, čísla, DB, postup v cizí aplikaci) nebo 📜 lore → „nevím / chybí“, nikdy domněnka za pravdu.
Čím lepší model, tím sebejistěji zní výmysl.
### §24 — Ověř, než tvrdíš (měř, nehádej) (platí pro VŠECHNY session, Code i Cowork)
Nález/pravdu nejdřív **změř / protlač produkční cestou / porovnej**; dojem se nepočítá. Nejde-li změřit, řekni „nevím“.
### §25 — Napřed se sám vyvrať: obrácená páka a útok na nástroj (platí pro VŠECHNY session, Code i Cowork)
**A) Obrácená páka:** hypotézu „X je málo, přidej X“ testuj tak, že X **ubereš**; musí to zhoršit. Nevyjde-li ani obráceně, nález je „není to X“
a zapisuje se stejně pečlivě (§16). Vždy uveď hranici nálezu (co vyloučeno, `n`, co se netvrdí).
**B) Nástroj se obhájí dřív než výsledek:** (1) půlka proti půlce — liší-li se půlky víc než srovnávané dávky, je to šum; (2) co JEŠTĚ odlišuje
referenční dvojici; (3) nulová transformace — nepohne-li se číslo, slepota je dokázaná. Párové metriky: jackknife, nikdy bootstrap
s opakováním.
### §28 — Každá změna nese svůj DŮVOD tam, kde bydlí (platí pro VŠECHNY session)
Důvod se píše k té změně, ne do zvláštního seznamu: **kód** → komentář na místě (u obrany i doklad) · **doc** → changelog daného docu ·
**rozhodnutí** → datovaný záznam (§16) + věta v commitu · **výjimka z kontroly** → důvod + datum ve značce. Důvod NENÍ převyprávěný diff.
⚠️ **CLAUDE.md nenese historii ani doklady** — „do X tu stálo …“, citace a příběhy patří do DECISIONS / `docs/pravidla-duvody.md`.
### §29 — Hlášení z appky: načíst → označit přečtené → udělat → hotové uzavřít, nehotové do BACKLOGu (platí pro VŠECHNY session)
Stav v `bug_reports.status` je jediný zdroj (`new` / `triaged` / `fixed`). Načíst = `node scripts/nacti_cteni.js` (ukáže `new` a označí `triaged`).
Každé načtené hlášení v tomtéž tahu dostane `--hotovo <id8> "<co, commit>"` nebo `--backlog <id8> "<položka>"` (i „čeká na ownera: …“)
a povinně `--vada <VDxx|mimo:…>` — zařadí se JEDNOU do registru vad (`docs/kostra/hlaseni.json`; přehled `verify_kostra.js --vady`);
Stop-hook tah neukončí, dokud něco zbývá. Neřeš hlášení, které už `new` není. ✦ Keep = uložený text, jen se označí přečtený.
### §30 — Nic nesmí viset na paměti session: pravidlo, které se opakovaně porušuje, dělá stroj (platí pro VŠECHNY session)
Co se má dít pokaždé, udělá skript, nebo zastaví práci, když se vynechá. Úplný seznam nosičů (co hlídá které pravidlo):
`node scripts/verify_nosice.js --vypis`. Co tě zastaví a jak dál:
- **Pokus přes API** → hook ho nepustí bez `RUNAR_API_ANO=<počet>` + `RUNAR_API_ZAMER="<co rozhodne>"` + `RUNAR_POKUS=<Pxx>` z `docs/kostra/pokusy.json` (mimo čtení `"mimo: <proč>"`) (nad 50 i `RUNAR_API_OWNER`). Napřed
  `node scripts/utils/najdi_cteni.js` (odpověď v datech?), pak ownerovo ano, malý vzorek napřed.
  Běh zapíše hlídač sám do `docs/kostra/behy/`; jeden pokus = jeden příkaz; slova z `docs/kostra/slova.json` a zdroj „neověřeno“
  (`kostra.json` `zdroje_stav`) zastaví, dokud nenapíšeš důvod (`RUNAR_SLOVA_OK` / `RUNAR_ZDROJ_OK`).
- **Týden s méně textem** (2026-12-25 až 2027-01-01, DECISIONS 2026-12-25 (1)): při `zapnuto: true` v `hooks/claude/mene-textu.json` hooky níž místo znění
  pravidel dají jen odkaz, kartu po compactu zkrátí a vadu zprávy připomenou až v dalším tahu; zastavující hlídače platí beze změny.
- **Karta session, oznámení a kniha selhání** (hooky): po startu a compactu karta „kde jsem“ (lane, ownerovy zprávy, otevřené
  otázky); při každé zprávě ownera oznámení změn systému (pravidla, hooky, paměť, DECISIONS) od jiné session — přečti, co se tě
  týká; ownerova stížnost „máš to zapsané“ se zapíše do `docs/audit/selhani/` — zařaď ji, jinak tě Stop hook nepustí.
- **HLÍDAČ SELHAL** (od 2026-12-28, `hooks/claude/_bez_kontroly.py`): hook, který nestihne limit nebo spadne, krok pustí bez kontroly. Dozvíš se to
  u další ownerovy zprávy i s výpisem kroků → projdi je sám. Spadlý hlídač API skripty zastaví, dokud ho neopravíš.
- **Zpráva ownerovi** (Stop-hook): body a otázky číslované; návrh nebo otázka na rozhodnutí jen po `node scripts/utils/uz_vime.js <pojmy>`
  v témže tahu; co čeká na ownera, polož jako otázku s otazníkem; „nejspíš/zřejmě“ ani „neověřeno“ o kódu a datech bez důvodu, proč ověřit nejde — jde-li to, ověř.
- **Sdílené docy** (`RUNAR_*.md`, `CLAUDE.md`, `memory/`, `_SDILENE`) commituje jen `commit_vlastni.py`; Edit na ně zastaví hook →
  `commit_vlastni.py uprav <lane> <soubor> <stary.txt> <novy.txt>` nebo `cv.zapis`. Mazání cizích řádků z posledních 24 h jen s `RUNAR_CIZI_OK`.
- **Pravidla při dotyku** (hook): první sáhnutí na soubor z `scripts/utils/pravidla_mapa.json` připomene živá pravidla (nezastaví);
  před zápisem do docs a paměti pusť `uz_vime.js`. Nové pravidlo k souborům → řádek do mapy.
- **Pasti v příkazech** (hook): heredoc se zpětným lomítkem a značkou bez uvozovek (`<<'E'` na zkoušku projde, T-61), `grep … OK|FAIL … &&` jako podmínka, neviditelný znak v Edit/Write, `cut -c` nad kartou, pravidly textů, rejstříkem nebo heslem runy (H366).
- **Kontroly:** pre-commit pustí rychlé kontroly na staged soubory; pre-push celý smoke v čisté kopii. Nová kontrola = útok v
  `scripts/protipriklady.py` (`PRIPADY`) nebo důvod v `BEZ_UTOKU` (smoke ㊵). Smoke útoky nepouští: po pushi je zkusí
  GitHub (`zkousky-kontrol.yml`, DECISIONS 2027-01-02 (1)). Nahrává se `scripts/utils/nahraj.py` (memory `push-jednou-na-ukol`).
- **Automatické mazání** → registr `MAZANI` (`supabase/functions/_shared/ops_souhrn.ts`) + `ops_events` purge; neviditelné běhy → `BEHY`, selhání e-mailem.
- **Konverzace se neztrácí:** `node scripts/utils/najdi_v_konverzacich.js "<text>"`. Hooky Claude Code: zdroj `hooks/claude/` v repu
  (hook při dotyku: `scripts/utils/pravidla_pri_dotyku.py`).
Pravidlo porušené podruhé → nepiš ho jen do paměti, přidej mechanismus (hook, kontrola ve smoke, krok skriptu).
### §31 — Jazyk komunikace: veřejně i pro adminy jen IS a EN, česky jen owner ↔ Claude (platí pro VŠECHNY session)
- **IS + EN:** co uvidí uživatel, tester nebo model — appka, nápověda, soukromí, e-maily, odpovědi testerům.
- **EN:** co je pro adminy — shrine, štítky schránky runar@, logy edge funkcí, štítek verze promptu (`RUNAR_PROMPT_VERSION`).
- **Česky jen owner ↔ Claude:** chat, laby, postup práce, komentáře v kódu, commity, paměť, výstup `scripts/`. Text čtení i ownerovi jen anglicky, bez překladu (owner 2026-12-22). **Vše, z čeho se čerpá text, jen EN a IS, nikdy česky** (hesla run, karty kostry a jejich definice, pravidla pro texty, popisy, mytologie, sféry, obrazy): soubor EN a IS naráz, IS po schválení EN.
- Hlídá smoke ㉹ (`scripts/verify_jazyk_ui.js`); minutou češtinu oprav a slovo přidej do `CZ_SLOVA`. Gmail → memory `schranka-runar-gmail`.
### §32 — Základ produkce se nesmí odebrat (platí pro VŠECHNY session)
**Základ** = Rúnarova fotka, čtyři obrazovky v nabídce u šipky, všech pět výkladů, 25 run v tahu i v Safn rúna; seznam vlastní `scripts/verify_zaklad_produkce.js` (smoke ㉼,
skutečný prohlížeč, návštěvník i přihlášený, všechny stavy). Změna toho, co uživatel vidí: porovnej celou obrazovku PŘED a PO; co ze základu zmizí, je chyba — napřed se zeptej ownera.
## Šest vět z CLAUDE.md — postup k nim
Znění vět vlastní `CLAUDE.md`. Tady je jen to, co k nim patří z pamětí, které 2027-01-02 nahradily (T-60; doklady v `docs/archive/pamet-doklady/`).
### Věta 1 — přečíst, co je zapsané
- `node scripts/utils/uz_vime.js <pojmy>` (rozhodnuto, hotovo, zamítnuto) · `git log --since=2.days` všech lane · grep v PRICING, DECISIONS, BACKLOG, `scripts/`.
- Před měřením, tříděním nebo otázkou pro soudce najdi hotový postup (`docs/postup-*.md`; obrazy `docs/postup-obraz.md` oddíl 3) a jeho kroky vyjmenuj v zadání;
  přidej jen to, co postup nemá, a výsledek porovnej se vzory vad, které uvádí. Vlastní otázka „napětí = akce“ 2026-11-28 pustila vadné obrazy.
- Pokus přes API až když odpověď nemají data, která už leží: `node scripts/utils/najdi_cteni.js`; co v nich bylo, napiš do zprávy.
- „To už máme“ nikdy bez důkazu: porovnej nalezené bod po bodu a ukaž, co chybí (H362).
- Doklad ownerovi jen z čtení pod současným promptem (`najdi_cteni.js` ukazuje verzi a datum); starší jen s poznámkou proč.
### Věta 4 — co se smí zapsat jako platné
- U převzaté věty (owner, jiná session, Gemini) urči typ: rozhodnutí · pokyn · směr · otázka · pochybnost · přemýšlení · příklad · hodnocení.
- Hodnotící slovo („delší“) převeď na číslo nebo pozorovatelný jev, nebo se jednou zeptej; příklad ukazuje směr, ne úplný seznam.
- **Ownerova věta je doklad, ne pravidlo:** za doslovnou větou stojí, jak jí rozumíme (co znamená, co ne, kde platí, váha). Bez definice se nezapisuje
  (owner 2026-12-15). Ověřená citace není ověřený obsah; verdikt zapiš vlastní větou: věc, ✔/✘, proč.
- Před zápisem do kostry V4 přečti celou původní zprávu i to, na co odpovídala: `python -X utf8 scripts/utils/citace_ownera.py --ukaz "<text>"`, po zápisu `--zapis`.
- Rozhovor s Gemini čti celý: každý návrh, i ten, který owner nekomentoval, posuď pro Rúnara (teď · později · ne, s důvodem) → memory `protokol-externi-dokumenty`.
- Cokoli, co by ubralo islandštinu (§2), se jako rozhodnutí zapíše až po otázce.
Hlídá `scripts/verify_decisions_followthrough.js` (typ věty v DECISIONS) a `scripts/verify_kostra_v4.js`.
### Věta 5 — kde je poslední potvrzené slovo
Řádek karty s ownerovým „ano“; mlčí-li karta, nejnovější datovaný záznam (`RUNAR_DECISIONS.md` a archiv, rejstřík výroků). Jak appka funguje, říká kód, ne doc.
Appka proti potvrzenému slovu: řekni to ownerovi a oprav, co schválil; doc proti appce bez rozhodnutí o změně: oprav doc.
### Věta 6 — zpráva ownerovi
- Co se změnilo v produktu, co funguje jinak a co od něj potřebuju. Neohlašuj, co uděláš; udělej to v témže tahu.
- Body i otázky číslované; otázka stojí sama a celá, věci, o kterých se ptá, cituje a v závorce řekne číslo bodu, např. „(k bodu 5)“. Nevyřízené otázky neopakuj.
- Žádné interní značky (číslo sekce, jméno funkce, hash) bez věty, co to je. Jmenuje-li složky, každá má své číslo, ne jen součet.
- Ukázka čtení celá a jen anglicky, česky jen vysvětlení kolem (memory `always-show-reading-samples`). Soubor jako klikací odkaz s celou cestou.
- Tvrzení o appce (délka, paměť, co kdo vidí) napřed ověř v datech nebo v kódu. Zprávy jiných session mu nepřeposílej.
Hlídá `hooks/claude/runar-zprava-check.py`.
## Pasti systémů (popis stavu → `docs/projekt-mapa.md`)
**Tiery:** zdroj pravdy `v2/runar-config.js` (`TIERS`, `TIER_LIMITS`), neopisuje se. DB hodnoty `free_trial` · `rune_seeker` · `standard` · `premium`; ADMIN → `isAdmin()`.
**VŽDY testovat i jako visitor/rune_seeker.** Testeři = lidé z `allowed_emails` (role `tester`; počet z DB, nepiš ho); další 4 účty jsou týmu (owner, Sigrún) —
kapacitu a brzdy testerů počítej jen pro testery; u každého ownerova pokynu dohledej, **o kom** mluví (testeři / produkce / tým).
**Čtení:** jeden plynoucí blok (žádné `|||`). `_readingMode` `'someone'` neukládá (jen testerům jako data pro shrine); journal u `'mine'` píše server
v `claude-proxy`, ne klient. Měníš délku čtení (buildery v `runar-character.js`) → přepočítej pricing. `SEASON_POOLS` se do čtení nedostane (obraz bere `_seasonalImagery` z `RUNE_IMAGES`).
**Spready:** kredity per typ čtení (`SPREAD_COSTS` / `SPREAD_CONFIG`). **Gating:** blokuje se jen **Visitor** (proxy 401, po tahu výzva k registraci);
každý přihlášený dosáhne na všechno. ⭐ **Yggdrasil = KDYKOLIV, KDOKOLIV přihlášený** — slunovrat = větší síla ve stromě, ne podmínka přístupu.
**Strom** (stav → `RUNAR_TREE.md`; od 2026-12-26 v appce není, kód zůstává): ⚠️ **past pro `[tune]`:** strom bere runy ze známých glyfů — jednoduché čtení jen z `rune_glyph`, výklady
z `rune_glyph + short_text` — změna formátu `short_text` výkladů = CODE-tree tiše přijde o větve (smoke ⑬).

## DB — user_profiles
Schéma vlastní DB + `sql/` migrace — neopisuje se. ⚠️ **`email` a `updated_at` v `user_profiles` NEEXISTUJÍ** (e-mail je v `auth.users`).
Zapisovatelnou plochu vlastní `sql/2026-07-16_user_profiles_column_grants.sql` (smoke ⑩); peníze a oprávnění (seznam `PRIVILEGED`
v `scripts/verify_write_surface.js`) píše VÝHRADNĚ server přes service_role.
