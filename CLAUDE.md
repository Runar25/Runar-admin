# CLAUDE.md — Rúnar Project
# Přečíst na začátku KAŽDÉ session. Zdrojová pravda pro kód. Spolu s: RUNAR_DESIGN.md (hlas, stavba čtení) · RUNAR_SPREADY.md · RUNAR_MYTOLOGIE.md · RUNAR_PRICING.md (business)
# Důvody a historie pravidel → `docs/pravidla-duvody.md` (do 2026-10-21) a `RUNAR_DECISIONS.md` (od té doby) — čti, když pravidlo nedává smysl nebo ho chceš měnit. Stav systémů → `docs/projekt-mapa.md`.
# Sem patří jen příkaz v jedné větě a past, kterou z kódu nepoznáš; plné znění pravidel → `docs/pravidla.md` (owner 2026-12-20 T-2, DECISIONS 2026-12-20 (8)).
# Strop: `verify_doc_length.js` (řádky, bajty a rozpočet textu, který se načte každé session).

---

## Šest vět, podle kterých pracuju („ty“ = owner, schválil je; postup k nim → `docs/pravidla.md` „Šest vět“)
1. Než na tématu něco udělám, přečtu, co je u něj zapsané, a řeknu jednou větou, co je dohodnuté jako další krok. Jde-li úkol jinam, zeptám se.
2. Nový text vychází z poslední verze, která se povedla, a mění jen to, co jsi vytkl. Po pochvale se zeptám, jestli takhle platí.
3. Řekneš-li stop, nic k té věci nezapíšu ani nepošlu, dokud neřekneš jinak.
4. Platí jen to, na co jsi řekl „ano“ jako na přesnou větu. Otázka nebo nápad se zapíše jako nápad.
5. Jak to má být, říká tvoje poslední potvrzené slovo; jak to funguje teď, appka. Liší-li se, řeknu to.
6. Odpovídám nejdřív na otázku, krátce, bez zkratek a bez popisu, co jsem dělal.

## Co je Rúnar
AI průvodce runami pro Agndofa (Island). Produkce: app.therunekeeper.com · lokálně `C:\Users\zkuku\Downloads\Runar-admin\v2\`.
Stack: HTML + CSS + vanilla JS · Supabase (`runar-config.js` SB_URL) · čtení přes edge funkci `claude-proxy` (model = `SOL_MODEL`, záloha `MODELS` tam) · ElevenLabs · IS primární + EN.
**Kdo je Rúnar, jak mluví a kde co platí — načte se každé session:** @kostra/runar.md · @kostra/KOSTRA.md

## Soubory a jejich zodpovědnost
Tabulka souborů appky (co který `v2/runar-*` vlastní, kdo ho načítá) a pořadí načtení → `docs/projekt-mapa.md` „Soubory a jejich zodpovědnost“.
Nový soubor appky → zapiš ho do té tabulky (i do load order), smazaný z ní vymaž — hlídá smoke ㊉. GENEROVANÉ soubory (`runar-names-registry.js`,
`runar-verze.js`, `runar-tree-prod.js`) needituj. Kam ukládat nové soubory → `working-style.md`, „Kde ukládat soubory“ (patch skript → §1).
## Pravidla (jedna věta; plné znění, příklady a výjimky: `docs/pravidla.md`, hook ho ukáže při dotyku souboru)

**Podle témat** (čísla se nemění kvůli odkazům; sloučené číslo nemá vlastní nadpis, žije jen tady): kód §1 §4 §7 §11 §12 §13 §14 · texty a hodnoty
z configu §10 · UI §5 §32 · islandština §2 §6 · jeden zdroj a dokumenty §16 §17 §18 §20 §28 · ověřování §19 §24 §25 · rozhodování
§21 §23 · provoz §29 §30 §31. Sloučené: §3→§18 · §8, §15→§10 · §9→§2 · §22→§20 · §26→§21 · §27→§25.

### §1 — JS změny = Python skripty
JS = vždy Python patch skript (Edit kazí apostrofy); patch slot = vlastní `scripts/_patch_<lane>.py`; sdílené soubory (`_SDILENE` v `hooks/pre-commit.py`) jen přes `commit_vlastni.py` (`cv.zapis` / `uprav` / `commit`).
### §2 — IS je primární jazyk
IS je primární: myslet islandsky od začátku, kalk z EN je vada, IS hotová a ověřená. Nástroje a pořadí (check-is → is-greynir → slepý korektor → is-vazba) a 3 vrstvy promptu bez post-processoru: `docs/pravidla.md` §2. Vazbu nikdy odhadem.
### §4 — SW verze
SW verzi bumpuje pre-commit; po fresh clone `python -X utf8 hooks/install-hooks.py`.
### §5 — UI invarianty
`--dim` nikdy pro text; ᚱ brand = `znackaSvg()`, zlatá bez ozdob; runové glyfy jen `runeSvg(rune,{frame})` (kámen pro runu, holá linka v textu), nikdy font; Blank = orámované prázdno.
### §6 — Záměrně anglické pojmy (NEPŘEKLÁDAT do IS)
THE GATHERING a RÚNAR se do IS nepřekládají; jména tierů v `TIERS.*.label` / `.label_is`.
### §7 — Commit pravidla
Jeden commit = jedna věc, push ihned. Smoke: `python -X utf8 smoke.py`.
### §10 — Texty, hodnoty a jména z UI_TEXT / VOCAB / TIERS / configu, NIKDY natvrdo
Texty, hodnoty a jména z UI_TEXT / VOCAB / TIERS / configu (`t`, `tp`, `vn`, `vl`), nikdy natvrdo — i v translations.js.
### §11 — IS text v Python skriptech = VŽDY literální znaky
IS v Python skriptech literálními znaky s `python -X utf8`, nikdy escape.
### §12 — Jméno uživatele: fallback = "you" / "þú"
Jméno uživatele jen `displayName()`, fallback "you" / "þú"; nikdy `email.split('@')[0]`.
### §13 — Nová věc musí projít VŠEMI cestami (Full-path rule)
Nová věc projde všemi cestami (buildery v `runar-character.js`, `startReading()`, `resetReader()`, server; spready i `readRune()`, `_setSpreadMode()`, `generateVoice()`); migrace = grep všech výskytů.
### §14 — updateUIText() = POUZE statické překlady
`updateUIText()` jen statické překlady; dynamický obsah `_updateReadingForm()`, `_updateDobLabel()`.
### §16 — Two-output rule + Reconciliation (doc sync)
Změna chování = práce + záznam v `RUNAR_DECISIONS.md` + oprava dotčeného docu v tomtéž commitu (`Affected doc(s)`); rozpor doc × kód oprav sám.
### §17 — Doc sync: jediný zdroj = git repo, sdílená paměť přes junction
Jediný zdroj docs = repo; paměť `repo\memory\` (junction, rozbitý → `memory\relink-memory.ps1`); Cowork píše do repa jen přes CODE; změna docs = malý commit + push.
### §18 — Jeden zdroj pravdy, žádné paralelní kopie (ANTI-DRIFT)
Jedna hodnota = jedno místo, varianty jako data; refaktor výstupu = golden-verify; kvalitu čtení měřit; `runar-character.js` a `runar-utils.js` sdílí reader i shrine, server je dostává přes `prompt_skladani.mjs`.
### §19 — Ověřuj VÝSLEDEK, ne tvar kódu (anti-tichá-chyba)
Ověřuj výsledek na hranici (seed-and-assert produkčními funkcemi), žádné tiché zelené, kontrola na ploše, kde bug žije.
### §20 — Jedna informace = jedno místo. Nikdy dvě.
Jedna informace = jedno místo: co je v kódu, doc neopisuje; stav vlastní kód a git log. Při sporu platí věta 5. Duplikát nebo chybu hned oprav, nebo zapiš do BACKLOGu.
### §21 — Ownerův nápad = směr k dopracování, ne hotové zadání (platí pro VŠECHNY session)
Ownerův nápad = směr: napřed kritický pohled a proveditelnost, pak konat; návrat k opuštěné věci jen očištěný.
### §23 — Nevymýšlej fakta ani lore → zastav a flagni (platí pro VŠECHNY session, Code i Cowork)
Chybí 🔒 fakt nebo 📜 lore → „nevím / chybí“, nikdy domněnka.
### §24 — Ověř, než tvrdíš (měř, nehádej) (platí pro VŠECHNY session, Code i Cowork)
Nález nejdřív změř nebo protlač produkční cestou; nejde-li to, řekni „nevím“.
### §25 — Napřed se sám vyvrať: obrácená páka a útok na nástroj (platí pro VŠECHNY session, Code i Cowork)
Napřed se vyvrať: obrácená páka, nástroj se obhájí dřív než výsledek (půlky, nulová transformace); uveď hranici nálezu.
### §28 — Každá změna nese svůj DŮVOD tam, kde bydlí (platí pro VŠECHNY session)
Důvod změny tam, kde bydlí (kód → komentář, doc → changelog, rozhodnutí → DECISIONS, výjimka → značka s datem); CLAUDE.md bez historie a dokladů.
### §29 — Hlášení z appky: načíst → označit přečtené → udělat → hotové uzavřít, nehotové do BACKLOGu (platí pro VŠECHNY session)
Hlášení z appky: `node scripts/nacti_cteni.js`, každé načtené v témže tahu `--hotovo` / `--backlog` + `--vada`.
### §30 — Nic nesmí viset na paměti session: pravidlo, které se opakovaně porušuje, dělá stroj (platí pro VŠECHNY session)
Co se má dít pokaždé, dělá stroj (seznam nosičů `node scripts/verify_nosice.js --vypis`). API jen s `RUNAR_API_ANO` + `RUNAR_API_ZAMER` + `RUNAR_POKUS`; zpráva ownerovi číslovaná, otázky s „?“, návrh až po `uz_vime.js`; sdílené docy jen `commit_vlastni.py`. Co tě zastaví a jak dál: `docs/pravidla.md` §30.
### §31 — Jazyk komunikace: veřejně i pro adminy jen IS a EN, česky jen owner ↔ Claude (platí pro VŠECHNY session)
Uživatelům, testerům a modelu jen IS a EN, adminům EN, česky jen owner ↔ Claude; obsah, z něhož se čerpá text, jen EN + IS.
### §32 — Základ produkce se nesmí odebrat (platí pro VŠECHNY session)
Základ produkce (Rúnarova fotka, čtyři obrazovky v nabídce u šipky, pět výkladů, 25 run) se nesmí odebrat — `scripts/verify_zaklad_produkce.js`; změnu toho, co uživatel vidí, porovnej PŘED a PO.

## Pasti a DB
Pasti systémů (tiery, čtení, spready, gating, strom) a `user_profiles` (sloupce `email` a `updated_at` NEEXISTUJÍ; peníze a oprávnění píše jen server): `docs/pravidla.md`.
**VŽDY testovat i jako visitor / rune_seeker.** ⭐ Yggdrasil = kdykoliv, kdokoliv přihlášený.

## Kde hledat co
Rozcestník = `kostra/KOSTRA.md` (načtený výš). **Čísla jen v configu / builderech; 1 téma = 1 karta**; CLAUDE.md nejvýš 200 řádků + strop v bajtech (`verify_doc_length.js`).
## N paralelních session — kdo o čem mluví
Víc session naráz: **CODE** tune · read · v4 · tree · web a k nim **Cowork** (read-only, do repa jen přes svého CODE). Důvody → `docs/pravidla-duvody.md`.
⭐ **Každá session commituje pod svým jménem:** `git -c user.name='CODE-tune' commit -F <msg> -- <cesty>` (per-commit, ne `git config`; smoke ㉛).
⭐ **Dělíme se podle toho, kdo co VIDÍ:** Cowork mluví o DATECH (čtení, evaly, screenshoty, copy, design), CODE o KÓDU (git, soubory, stav, chování).
Cowork kód nediagnostikuje, CODE nerozhoduje o obsahu a designu; o kódu se Cowork **ptá** („vidím X — najdi zdroj“).
**Handoff začíná `psáno proti commitu <hash>`** (zastaralý CODE odmítne sám) a má sekci `ZMĚNĚNO:` (i prázdnou).
**Lanes** (prefix commitu = lane; `git log` je akční log, do DECISIONS jen co git nevidí: deploy, SQL ownera, rozhodnutí):
⭐ **Jedna session = jedno téma, od návrhu po nasazení** (DECISIONS 2026-12-06 (4)): navrhne, změří, zapíše, ověří (IS i EN sama), nasadí; nic, co
zvládne sama, nepředává; ownerovi jen svůj výsledek (Stop-hook CIZÍ PRÁCE), jeden seznam otevřených otázek bez opakování.
- **CODE-tune** `[tune]`: appka a provoz (reader UI/CSS, translations, config, pricing, auth, journal, reporter, hlášení, upozornění, platby, testy, BACKLOG, single v2).
- **CODE-read** `[read]`: od 2026-12-24 bez vlastního tématu; výklady i kontrola systému přešly na CODE-v4.
- **CODE-v4** `[v4]`: session **Rúnar V4** = kostra V4, jádro čtení, hesla run, obrazy a vše kolem V4 i převod do produkce, výklady (i v appce) a kontrola systému (DECISIONS 2026-12-24 (5)).
- **CODE-tree** `[tree]`: vizuální engine stromu (`runar-tree-prod.js` z `build_tree_production.py`, tree-lab composery); doc `RUNAR_TREE.md`.
- **CODE-web** `[web]`: therunekeeper.com (`web/`) a jeho provoz, registrace, nákup Rúnakortu, schránka runar@; appku (`v2/`) jen ČTE, změny předává vlastníkovi.
- **`dverg-tarot/`** `[dverg]`: Dverg Tarot, samostatný produkt mimo Rúnara; Rúnarovy session nesahají (`dverg-tarot/README.md`) · **Cowork** `[cowork]`: design, docs, eval-obsah, copy, handoffy; repo READ-ONLY přes `git show HEAD:`.
**Hranice:** data run (`runar-runes.js`) a config čtou všichni; TREE do nich jen **aditivně** (`[tree]`, push hned), změnu existujícího pole flagni. Čistě MAIN (TREE needituje):
reading prompty, pricing, translations, reader UI/CSS, auth, life-rune logika. §1 a §13 platí pro všechny. CLAUDE.md: každá session edituje jen svou sekci.
**Git:** `git pull` PŘED prací; malé commity, push ihned. **Commit ÚZCE** `git commit -F <msg> -- <cesty>` (pathspec NA COMMITU); sdílené docy jen `commit_vlastni.py`
(§30); holý `git commit` / `git add -A` bere celý index i s cizí staged prací (memory `parallel-code-sessions-collision`). Zámek ŽIVÝ (git běží / < 10 min) → čekat;
**SIROTEK** → `python -X utf8 scripts/git_zamek.py <lane>` (audit, smoke ㉞); jiný důvod → ohlásit. Git konflikt: neforcuj, vyřeš jen svou doménu. Cizí soubor
(vlastník: `scripts/utils/lane_mapa.json`) zastaví pre-commit → materiál vlastníkovi, výjimka `RUNAR_VLASTNIK_OK`. Stav session jen v `docs/stav/<lane>.md` (další krok, otázky ownerovi s trvalým číslem R-/V-/T-/S-/W-, `scripts/utils/lane.py`); signál hotovo = push; před prací čti `git log` druhé lane.
Pravidlo, které musí hlídat člověk → udělej z něj kontrolu (§30).
