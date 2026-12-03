# Inventura 52 pravidel v paměti — dosah a návrh (CODE-tune, 2026-12-03)

Patří k [PLAN.md](PLAN.md), krok 1. Dosah = kolikrát se pravidlo od 2026-11-01 dostalo do některé session: **read** (session soubor
sama otevřela) + **hook** (vypsal ho hook při dotyku); měří `scripts/utils/pamet_ctenost.py`. Index MEMORY.md (jen názvy) se nepočítá.
Navazuje na `docs/audit/2026-11-25-pamet-a-pravidla/nositele.json` (186 nositelů, kdy se MAJÍ dostat do kontextu); tady je změřeno,
kdy se tam OPRAVDU dostaly. Návrh třídy je můj — **schvaluje owner**, nic se zatím nepřesouvá.

**Stav (2026-12-03 večer):** owner *„14. proveď podle návrhu“*. Hotovo: stroj převzal `bash-no-cd-prefix`, `cela-cesta-k-souboru`,
`paste-sql-explicitly`, `sanity-check-measurements`, `nasazuj-claude-proxy-sam`; pryč `api-guard-py-false-positive`, `ceske-nazvy-spreadu-v-kodu`,
`read-the-check-before-push` (DECISIONS 2026-12-03 (7)). **Oprava návrhu:** `cowork-handoff-quality-bar` a `propose-content-not-code` zůstávají —
Cowork čte tutéž paměť a jeho skill Code neupravuje.

**Souhrn:** 52 pravidel, 1696 řádků; do žádné session se od 1. 11. nedostalo **34**. Návrh: S 15 (udělá stroj (hook / kontrola), text zkrátit nebo pryč) · P 31 (spoušť v situaci + krátký text) · V 1 (platí vždy → jedna věta do CLAUDE.md / karty) · A 5 (pryč nebo sloučit jinam)

| pravidlo | ř. | read | hook | návrh | spoušť / mechanismus |
|---|---|---|---|---|---|
| `api-guard-py-false-positive` | 18 | 0 | 3 | **S** | věta do hlášky hlídače API (už tam patří) — paměť pryč |
| `ask-owner-for-checks-you-cannot-run` | 48 | 0 | 0 | **S** | Stop hook už hlídá „neověřeno“ bez důvodu — paměť zkrátit na odkaz |
| `bash-no-cd-prefix` | 18 | 0 | 3 | **S** | hook: příkaz začíná `cd <repo>` → zastavit (dnes porušeno v desítkách příkazů, nic nezastavilo) |
| `cela-cesta-k-souboru` | 15 | 0 | 0 | **S** | Stop hook: relativní cesta k souboru ve zprávě ownerovi → zastavit |
| `ceske-nazvy-spreadu-v-kodu` | 19 | 0 | 4 | **S** | už drží check-is (BAD_PATTERNS) — paměť pryč |
| `edit-tool-escapes-new-text` | 33 | 0 | 9 | **S** | hook: Edit na runar-translations.js → zastavit (§1 už říká patch skript) |
| `handoff-text-in-code-block` | 43 | 0 | 0 | **S** | Stop hook: zpráva pro jinou session bez bloku kódu |
| `napred-dohledej-co-uz-je` | 36 | 0 | 0 | **S** | drží brána uz_vime před zápisem — paměť zkrátit na odkaz |
| `nasazuj-claude-proxy-sam` | 22 | 0 | 0 | **S** | post-commit: změnil se balík promptu → připomenout nasazení |
| `ownerovo-slovo-neni-spec` | 44 | 0 | 0 | **S** | zarážka na ownerovy citace v kánonu (krok 4, „všude“) |
| `parallel-code-sessions-collision` | 94 | 0 | 0 | **S** | drží commit_vlastni + pre-commit — paměť zkrátit (94 ř.) |
| `paste-sql-explicitly` | 20 | 0 | 0 | **S** | Stop hook: „SQL“ / „jako minule“ ve zprávě bez bloku kódu |
| `sanity-check-measurements` | 38 | 0 | 0 | **S** | Stop hook: 0/N, N/N, 100 % ve zprávě bez protipříkladu |
| `ukladej-cteni-a-hlasy` | 21 | 0 | 5 | **S** | drží Stop hook zaloha_cteni + hlas_archiv — paměť zkrátit |
| `write-for-owner-not-process` | 49 | 0 | 0 | **S** | Stop hook už hlídá číslování a tvar — doplnit, paměť zkrátit |
| `admin-ucty-nejsou-nalez` | 20 | 0 | 0 | **P** | text zprávy o soukromí / „rok narození“ v nálezu |
| `always-show-reading-samples` | 37 | 0 | 0 | **P** | zpráva ownerovi s výsledkem měření čtení → chybí ukázka textu |
| `cheapest-deciding-measurement-first` | 84 | 0 | 0 | **P** | událost: Agent / Workflow / API pokus (sloučit s naklady-testovani) |
| `copy-always-in-runar-voice` | 26 | 0 | 2 | **P** | soubor: překlady, web, e-maily (v mapě je) |
| `emaily-kratke` | 19 | 0 | 4 | **P** | soubor / nástroj e-mailů (šablony, koncept v Gmailu) |
| `fix-substance-not-shape` | 29 | 0 | 0 | **P** | soubor: claude-proxy, RLS/SQL, limity |
| `glyph-text-vs-our-svg` | 21 | 0 | 1 | **P** | text: popis tvaru runy |
| `guard-test-the-lifecycle` | 20 | 0 | 18 | **P** | soubor: scripts/verify_* (v mapě je) |
| `is-grammar-adjective-gender` | 31 | 0 | 4 | **P** | islandský text v zápisu (v mapě je) |
| `loading-a-page-proves-existence-not-authenticity` | 31 | 0 | 0 | **P** | událost: WebFetch / prohlížeč jako zdroj |
| `match-existing-visual-first` | 21 | 0 | 9 | **P** | soubor: CSS / HTML (v mapě je) |
| `modelove-stromy-neposilat` | 19 | 0 | 0 | **P** | událost: obrázek stromu ownerovi (CODE-tree) |
| `naklady-testovani` | 31 | 0 | 5 | **P** | událost: API pokus, Agent jako soudce (sloučit s cheapest) |
| `napred-existujici-postup` | 19 | 0 | 0 | **P** | soubor: lab / měřicí skript, soudce obrazů |
| `neposilat-praci-coworku` | 16 | 0 | 0 | **P** | text „Cowork“ / handoff v zprávě ownerovi |
| `ostatni-session-hledej-list-sessions` | 16 | 0 | 0 | **P** | událost: ListAgents / SendMessage selže |
| `protokol-externi-dokumenty` | 28 | 0 | 0 | **P** | soubor: docs/inbox, docs/zdroje |
| `push-jednou-na-ukol` | 20 | 0 | 0 | **P** | událost: git push |
| `read-token-from-clipboard` | 36 | 0 | 0 | **P** | událost: eval dávka potřebuje token |
| `rekni-kterou-variantu-testujes` | 31 | 0 | 5 | **P** | událost: pokus s RUNAR_POKUS / test labu |
| `review-everything-first-pass` | 17 | 0 | 0 | **P** | úkol revize textů (web, překlady, obchod) |
| `runar-api-key-file` | 24 | 0 | 0 | **P** | událost: skript chce API klíč (je to spíš reference) |
| `runar-trunk-incremental-rule` | 30 | 0 | 5 | **P** | soubor: strom (v mapě je) |
| `selhany-verifier-neni-vyvraceny-nalez` | 29 | 0 | 0 | **P** | soubor: workflow skript |
| `soudce-vidi-jen-co-uzivatel` | 33 | 0 | 0 | **P** | událost: Agent / skript se soudcem dostává prompt |
| `strop-serveru-neni-narok` | 23 | 0 | 0 | **P** | soubor: limity v claude-proxy, text „limit / nárok“ |
| `testovani-jedne-runy-je-zamer` | 22 | 0 | 0 | **P** | načtené hlášení / rozbor ownerových čtení |
| `tree-roots-rebuild` | 24 | 0 | 5 | **P** | soubor: strom (v mapě je) |
| `v4-vady-v2-predat-tune` | 23 | 0 | 0 | **P** | soubor: lab V4 |
| `verify-agent-claims-about-code` | 59 | 0 | 0 | **P** | událost: zpráva od jiné session (cross-session) |
| `vyznamy-run-historie-jen-zdroj` | 20 | 0 | 1 | **P** | text „historicky doložené“ jako argument |
| `bez-okna-s-otazkou` | 17 | 0 | 0 | **V** | jedna věta do karty session / CLAUDE.md |
| `break-your-own-work-before-reporting` | 77 | 0 | 0 | **A** | je to §25 — sloučit do CLAUDE.md §25, paměť pryč |
| `co-dela-cteni-silnym` | 74 | 4 | 3 | **A** | kánon, ne pravidlo — patří do RUNAR_DESIGN (už odkazuje), paměť pryč |
| `cowork-handoff-quality-bar` | 95 | 0 | 0 | **A** | jen pro Cowork — do Cowork skillu, paměť pryč |
| `propose-content-not-code` | 33 | 0 | 0 | **A** | jen pro Cowork — do Cowork skillu, paměť pryč |
| `read-the-check-before-push` | 23 | 0 | 18 | **A** | drží past v příkazech (grep … && commit) — paměť pryč |

**Délka:** pravidlo, které se ukazuje ve chvíli činu, má mít jen pravidlo a jak ho použít (cíl do 10 řádků); doklady a historie
patří do `docs/pravidla-duvody.md`. Dnes průměr 32 řádků, 10 pamětí přes 40 — hook je vypisuje celé.
