# Claude Memory Index
# Zkukula (Kuky) — Agndofa / Rúnar project

⚠️ **INDEX, ne sklad faktů.** Vlastní jen Session Start Protocol a rozcestník. Žádná čísla, SW verze, hashe, stavy ani tier tabulky (§20).
Přidáváš sem fakt? Nepřidávej — patří k vlastníkovi; sem nanejvýš jednořádkový odkaz.

---

## Session Start Protocol
1. Tento soubor · 2. [working-style.md](working-style.md) (Explore→Plan→Implement) · 3. `CLAUDE.md` (pravidla §1+) ·
4. **co platí:** rozcestník `kostra/KOSTRA.md` a karta `kostra/runar.md` (načtou se samy z CLAUDE.md) → karta tématu ·
5. **proč:** `RUNAR_DECISIONS.md` (7 dní) a archiv — celé se nečtou, hledá se `node scripts/utils/uz_vime.js <pojmy>`. Pak: „Mám kontext — jsem připraven."
🔔 Změny systému od jiných session: Code je ukáže hook při každé zprávě ownera. **Cowork** (hooky nemá) při startu: `git log --since=3.days --format="%h %an %s" -- CLAUDE.md hooks memory RUNAR_DECISIONS.md`.
⚠️ Nová funkce nebo změna chování → napřed ownerem schválený plán; rozpory, duplikáty a vlastní kontroly oprav bez ptaní (working-style).
⭐ Rozejdou-li se zdroje nebo jde-li o rozhodnutou věc → CLAUDE.md §20 (vyhrává produkce; dohledat, neptat se).

---

## Pracovní rozcestník
Témata → `kostra/KOSTRA.md` · pravidla → `CLAUDE.md` (plné znění `docs/pravidla.md`) · stav mé práce → `docs/stav/<lane>.md` ·
co už víme → `node scripts/utils/uz_vime.js <pojmy>` · kam ukládat → `memory/working-style.md` „Kde ukládat soubory“.
Druh pravdy: 🔒 externě ukotveno · 📜 kánon · 🔄 interně rozhodnuto · 🏛 architektonické. Pravidla k souboru ukáže hook při dotyku.

## Index paměti
- [working-style.md](working-style.md) — workflow, Python skripty, verifikace
- [shrine-admin-not-lab.md](shrine-admin-not-lab.md) — runar-shrine.html je admin, ne lab; `teach` píše do produkce
- [vocab-natvrdo-a-migrace.md](vocab-natvrdo-a-migrace.md) — Jak najít natvrdo zapsané vocab/tier termíny a po přejmenování ručně grepnout staré (k CLAUDE.md §13, §10)
- [cowork-bash-mount.md](cowork-bash-mount.md) — Cowork: flaky bash mount uřezává repo soubory — čti z git objektu; Cowork do repa nepíše
- [protokol-externi-dokumenty.md](protokol-externi-dokumenty.md) — Protokol pro externí dokumenty (patche, design docy): jak je přijímat a kam zapsat
- [naklady-testovani.md](naklady-testovani.md) — testovací čtení píšeš sám, slepý soudce = subagent; API jen produkční model a srovnání modelů, malý vzorek
- [handoff-text-in-code-block.md](handoff-text-in-code-block.md) — text k předání jiné session do code blocku
- [ostatni-session-hledej-list-sessions.md](ostatni-session-hledej-list-sessions.md) — jiné session najdi přes list_sessions (ne ListAgents) a doruč send_message; „neběží“ nikdy bez kontroly (owner 2026-12-02)
- [nasazuj-claude-proxy-sam.md](nasazuj-claude-proxy-sam.md) — claude-proxy i ostatní edge funkce nasazuj sám po ověření a pushi, bez ptaní; pak verze promptu a SW ownerovi (owner 2026-12-03, 2026-12-05)
- [neposilat-praci-coworku.md](neposilat-praci-coworku.md) — co umí Code, udělá sám; žádný handoff Coworku přes ownera
- [paste-sql-explicitly.md](paste-sql-explicitly.md) — SQL pro ownera vlož celé, žádné „jako minule"
- [read-token-from-clipboard.md](read-token-from-clipboard.md) — eval token si načti ze schránky sám
- [runar-api-key-file.md](runar-api-key-file.md) — Anthropic klíč v `~/.claude/runar-api-key.txt`, ownera nežádat
- [ukladej-cteni-a-hlasy.md](ukladej-cteni-a-hlasy.md) — každé čtení i hlas z pokusu uložit s tím, z čeho vznikl (archiv hlasů)
- [ask-owner-for-checks-you-cannot-run.md](ask-owner-for-checks-you-cannot-run.md) — co Code neověří, napřed zkusit, pak vyžádat od ownera; co ověřit jde, ověř sám a nepiš „neověřeno“ (owner 2026-11-28)
- [vyznamy-run-historie-jen-zdroj.md](vyznamy-run-historie-jen-zdroj.md) — významy run hledáme nové; historie je zdroj, ne mez
- [match-existing-visual-first.md](match-existing-visual-first.md) — nové UI: napřed existující vizuál
- [verify-agent-claims-about-code.md](verify-agent-claims-about-code.md) — handoff, rozbor GPT i shoda Cowork↔Code = tvrzení k ověření na HEAD; „Cowork tvrdí“ ≠ „KUKY rozhodl“
- [propose-content-not-code.md](propose-content-not-code.md) — Cowork dodává obsah, kód ne
- [bash-no-cd-prefix.md](bash-no-cd-prefix.md) — NIKDY `cd … &&` ani `| tail` na Bash
- [edit-tool-escapes-new-text.md](edit-tool-escapes-new-text.md) — soubor s escapy u+XXXX (runar-translations.js): Edit přepíše i nový text, kotvu měň patch skriptem po celých řádcích
- [guard-test-the-lifecycle.md](guard-test-the-lifecycle.md) — nová kontrola do smoke: projdi všechny stavy hlídané věci; `count != 1` v patchi = duplikát, napřed zjisti proč
- [push-jednou-na-ukol.md](push-jednou-na-ukol.md) — commity úkolu pushni jednou na konci, na pozadí; po „Push NEOPAKUJ“ neopakuj
- [napred-dohledej-co-uz-je.md](napred-dohledej-co-uz-je.md) — před měřením/položkou prohledej docs a git log ostatních lane
- [parallel-code-sessions-collision.md](parallel-code-sessions-collision.md) — víc session ve sdíleném stromě: commit_vlastni, pathspec nikdy prázdný, status před sáhnutím
- [loading-a-page-proves-existence-not-authenticity.md](loading-a-page-proves-existence-not-authenticity.md) — načtená URL ≠ pravá stránka
- [break-your-own-work-before-reporting.md](break-your-own-work-before-reporting.md) — na hotový kus zaútoč sám, pak hlas
- [soudce-vidi-jen-co-uzivatel.md](soudce-vidi-jen-co-uzivatel.md) — slepý soudce dostane jen to, co vidí uživatel; nález soudce (GPT, „you“) je podnět k ověření, ne vada
- [selhany-verifier-neni-vyvraceny-nalez.md](selhany-verifier-neni-vyvraceny-nalez.md) — agent nebo verifier, který spadl, hlas zvlášť — ne jako „vyvráceno“ (pozor na .filter(Boolean) ve workflow)
- [rekni-kterou-variantu-testujes.md](rekni-kterou-variantu-testujes.md) — před testem řekni, kterou variantu testuješ
- [ownerovo-slovo-neni-spec.md](ownerovo-slovo-neni-spec.md) — ownerovo hodnotící slovo („delší“) převeď na číslo, nebo se zeptej; verdikt zapiš vlastní větou, jeho příklad = směr
- [glyph-text-vs-our-svg.md](glyph-text-vs-our-svg.md) — tvar runy ověř proti NAŠÍ kresbě
- [sanity-check-measurements.md](sanity-check-measurements.md) — výsledek 0/N nebo N/N ověř protipříkladem; páka musí hýbat vazbou, která výsledek drží; slovo z jednoho vzorku není vada
- [co-dela-cteni-silnym.md](co-dela-cteni-silnym.md) — co dělá čtení silným (ownerem potvrzeno)
- [strop-serveru-neni-narok.md](strop-serveru-neni-narok.md) — limit v proxy ≠ nárok tieru
- [admin-ucty-nejsou-nalez.md](admin-ucty-nejsou-nalez.md) — data admin účtů nejsou nález o soukromí
- [schranka-runar-gmail.md](schranka-runar-gmail.md) — schránka runar@: štítky, jen koncepty, nic neodeslat bez ano
- [emaily-kratke.md](emaily-kratke.md) — každý e-mail na jednu obrazovku telefonu
- [always-show-reading-samples.md](always-show-reading-samples.md) — ownerovi ukaž text čtení i instrukce; **každý návrh textu pro Rúnara jen anglicky, nepřekládat** (owner 2026-12-25)
- [modelove-stromy-neposilat.md](modelove-stromy-neposilat.md) — ownerovi jen jeho strom před/po
- [testovani-jedne-runy-je-zamer.md](testovani-jedne-runy-je-zamer.md) — owner testuje jednu runu schválně
- [write-for-owner-not-process.md](write-for-owner-not-process.md) — zpráva ownerovi: výsledek, ne proces; cesty od C:, každý bod a otázka s číslem, otázky neopakovat v průběžných zprávách
- [cheapest-deciding-measurement-first.md](cheapest-deciding-measurement-first.md) — před agenty, dávkou nebo API: nejlevnější rozhodující měření, záměr + předpoklad, agenti max 3–5, API nad ~50 jen s ano; žádný proces pro uklidnění
- [fix-substance-not-shape.md](fix-substance-not-shape.md) — security: oprav podstatu, ne tvar
- [copy-always-in-runar-voice.md](copy-always-in-runar-voice.md) — copy vždy hlasem Rúnara
- [cowork-handoff-quality-bar.md](cowork-handoff-quality-bar.md) — standard Cowork handoffů
- [review-everything-first-pass.md](review-everything-first-pass.md) — revize textů: vše v obou jazycích napoprvé
- [runar-not-public-yet.md](runar-not-public-yet.md) — Rúnar není veřejně spuštěný
- [is-grammar-adjective-gender.md](is-grammar-adjective-gender.md) — nejdřív rod podstatného, pak přídavné
- [is-vazba-check.md](is-vazba-check.md) — islandskou vazbu ověř `is-vazba.py`, nehádej
- [windows-ui-v-en.md](windows-ui-v-en.md) — owner má Windows v EN: popisky UI anglicky; náhledy a screenshoty webu a appky v EN verzi
- Strom (CODE-tree): [runar-trunk-incremental-rule.md](runar-trunk-incremental-rule.md) · [tree-roots-rebuild.md](tree-roots-rebuild.md)

## Index snapshots — historický záznam ke svému datu, ne popis dneška
- Složka `snapshots/` (2026-05-30 → 2026-10-07: Vegvísir, lab přestavby promptu, strom, audit §30); čti jen při potřebě historie.

- [Bez okna s otázkou](bez-okna-s-otazkou.md) — na konci tahu wrap_up jen s recapem; otázky číslovaně do zprávy (owner 2026-11-27)
- [Celá cesta k souboru](cela-cesta-k-souboru.md) — soubor ve zprávě ownerovi vždy jako klikací odkaz s celou cestou od disku, náhled rovnou otevřít v panelu (owner 2026-11-28, 2026-12-26)
- [Napřed existující postup](napred-existujici-postup.md) — před měřením najdi postup (obrazy: docs/postup-obraz.md 3) a jdi podle něj; vlastní otázka pro soudce četla kánon špatně (2026-11-28)
- [V4: otevřené otázky v kartách](v4-otevrene-otazky-8a.md) — vše, na co owner neodpověděl, žije v kartě pojmu kostry V4 (kostra-v4/, „Hluchá místa a otevřené“); výroky doslova do kostra-v4-historie.md
- [V4: vady v2 nepředávat](v4-vady-v2-predat-tune.md) — co lab najde a dělá i v2, do v2 nejde (v2 se neopravuje, každá session své téma sama)
- [Naplánovaná úloha a povolení](naplanovana-uloha-povoleni.md) — úloha ze session neběží v Auto; dlouhou práci pusť hned, nebo úlohu napřed vyzkoušej (2026-12-16)
- [Jedna primární definice](definice-jedna-primarni.md) — řekne-li owner nebo Gemini něco jiného, napřed ukaž, jak je to zapsané (2026-12-26)
- [V4: známky u zdroje](znamky-u-zdroje.md) — každý vstup V4 má známku v knihovna/ (A–D, X, ?, historie); ownerovu známku z chatu zapsat hned
- [V4: jak pracujeme](v4-jak-pracujeme.md) — cesta návrhu s datem a důvodem, nad ní definice (co část říká, ne jak zní), celé čtení; platí pro všechny části (owner 2026-12-27)
- [Soubory k předání](soubory-do-schranky.md) — ukázané soubory rovnou otevřít v Průzkumníku, pohromadě (owner 2026-12-28; schránka přestala fungovat)
- [Dohledané ověřit v celé zprávě](dohledane-overit-v-kontextu.md) — jedna vytržená věta nemusí platit; říct, čím se liší od definovaného (owner 2026-12-28)
- [Rekapitulace postupu](rekapitulace-postupu.md) — jednou za čas sám: dělám to správně, jde to lépe, změnit postup? (owner 2026-12-28)
- [Podagent vidí zprávu ownera](podagent-vidi-zpravu-ownera.md) — slepý čtenář pak není slepý
