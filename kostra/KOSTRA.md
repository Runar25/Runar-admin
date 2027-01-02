# Kostra — the map of all of Rúnar

**Loaded at the start of every session** (CLAUDE.md imports it, together with the card `kostra/runar.md`). One row per topic: where what is
valid lives, its state and which session keeps it. If you work on a topic, open its card; if a topic has no card, it is on the table.
Icelandic version: `kostra/KOSTRA.is.md`. Why it is built like this: `docs/eval/2026-12-15-kostra-runara/README.md`.

## Three kinds of text — each has one form
| kind | what it is | rule |
|---|---|---|
| **card** | what is valid now, for one topic | only valid rows; no history, no strikethrough, no "it used to say"; each row = our definition + weight + source; rewritten in place; max ~150 lines; EN (+ IS file) |
| **register** | the owner's words | his sentence verbatim (Czech, as evidence) + **how we understand it** (EN) + type + weight; today `docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md` and `kostra-v4-zdroje.json` |
| **lab** | work: drafts, tests, comparisons | `docs/eval/<date-name>/README.md` with `**Stav labu:**` open (linked from a card) or closed (result moved to the card) |

## Where to write what
| you have | it goes to |
|---|---|
| a new owner statement | the register (verbatim + how we understand it); the card row only after his "yes" to its exact sentence, until then an idea |
| a change of what is valid | rewrite the card row (definition, weight, source); a short entry in `RUNAR_DECISIONS.md` only if it is a technical or architectural decision |
| a good idea that is not for now | the card of its topic, section "Waiting ideas" (number N, idea, origin, how to test it); a rune idea into the rune entry ("in store") |
| a new topic without a card | one row in "On the table" below |
| content (anything a text is drawn from) | EN file + IS file at once (`<name>.md`, `<name>.is.md`); never Czech — commit stops it |
| a draft, a test, a comparison | a lab, linked from the card |

## Topics
| topic | valid lives in | state | keeps it |
|---|---|---|---|
| Rúnar: who he is, voice, what a reading must do | `kostra/runar.md` | STABLE (EN) | CODE-tune |
| rules for every text (time, invented lives, technology…) | `kostra/pravidla-textu.json` | STABLE (EN) | CODE-tune (file, T01–T13) · CODE-v4 (rows for image and the V4 reading) |
| rune entries (encyclopedia: meaning, life rune texts, Collection text) | `docs/runy/<rune>.md` + `.is.md` | MOVING | CODE-v4 (Rúnar V4) |
| **V4: what we make and from what, in order** (three sheets per rune) | `docs/postup-v4.md` | STABLE | CODE-v4 (Rúnar V4) |
| **all layers of V4 on one page** (read whole before proposing anything about a layer) | `kostra/vrstvy-v4.md`, generated from the cards | — | CODE-v4 (Rúnar V4) |
| single reading | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` · app today: `kostra/cteni-v2.md` (structure, image, form; origin `RUNAR_DESIGN.md`) | MOVING | CODE-v4 (Rúnar V4) |
| words we give the model, Icelandic generation, reading model | `kostra/slova-pro-model.md` (origin `RUNAR_DESIGN.md`) | STABLE | CODE-tune |
| rune of the day | `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md` | MOVING | CODE-v4 (Rúnar V4) |
| thought ✦ · Mirror · Lantern (Ask) · return (journal, week) · emotions | cards `myslenka.md` · `zrcadlo.md` · `lucerna.md` · `navrat.md` · `emoce.md` in `docs/eval/2026-11-26-v4-sfery/kostra-v4/` | see each card | CODE-v4 (Rúnar V4) |
| spreads | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` · app today: `RUNAR_SPREADY.md` | MOVING | CODE-v4 (Rúnar V4) |
| **V4 interface:** screens, their order, what is picked, in reserve and missing | `kostra/rozhrani-v4.md` (live preview linked there) | MOVING | CODE-tune |
| interface of today's app | `kostra/rozhrani-v2.md` | DRAFT | CODE-tune |
| spheres and images | `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` · how to write an image: `docs/postup-obraz.md` | STABLE | CODE-v4 (Rúnar V4) |
| life rune | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` · procedure: `docs/postup-zivotni-runa.md` · app today: `buildLifeRunePrompt` in `v2/runar-character.js`, one generated text, kept forever (`RUNAR_DESIGN.md` `Life Rune`) | MOVING | CODE-v4 (Rúnar V4) |
| measuring, tests, blind readers (note: `docs/kostra/KOSTRA.md` is the generated overview of experiments, not this map) | `docs/eval/2026-11-26-v4-sfery/kostra-v4/mereni.md` · experiments: `docs/kostra/` · `docs/postup-agenti.md` · `docs/slepy-ctenar.md` | STABLE | all |
| tree of life | `RUNAR_TREE.md` · not in the app since 2026-12-26 (`RUNAR_DECISIONS.md` 2026-12-26 (1)); the code stays | POSTPONED | CODE-tree |
| tiers, credits, prices | numbers only in `v2/runar-config.js` · business: `RUNAR_PRICING.md` | STABLE | CODE-tune |
| products (Rúnakort card, bundles) | `RUNAR_PRODUKTY.md` | STABLE | CODE-tune, CODE-web |
| web therunekeeper.com | `web/` · numbers over time: `docs/monitor/site-a-web.md` | STABLE | CODE-web |
| mythology, Icelandic calendar | `RUNAR_MYTOLOGIE.md` | STABLE (EN since 2026-12-16; IS after the owner approves EN) | owner |
| rune descriptions in Czech | `RUNAR_POPISY_RUN.md` = origin only; the text under a rune in the Collection becomes the entry section "Collection text" | ORIGIN | CODE-v4 (Rúnar V4) |
| privacy, GDPR | `RUNAR_PRIVACY.md` | STABLE | CODE-tune |
| Vegvísir | `RUNAR_VEGVISIR.md` | POSTPONED | owner |
| how sessions work: rules, hooks, checks | `CLAUDE.md` (one sentence per rule; full text `docs/pravidla.md`) · carriers: `node scripts/verify_nosice.js --vypis` · monthly upkeep: `RUNAR_UDRZBA.md` | STABLE | CODE-tune |
| open tasks | `RUNAR_BACKLOG.md` | — | all |
| why something is the way it is | `RUNAR_DECISIONS.md` (7 days) + `docs/archive/RUNAR_DECISIONS-*.md` | log | all |

## Sources by kind of work
**The only place that says where a writer may look** (H172, H175, H179). Whoever drafts a text (session, agent, Gemini, GPT) takes it from the
package `node scripts/utils/zdroje.js "<kind>" <version> --rune <Rune,…> --part <part> --purpose "<what is tested>"`, never from labs, origins, talks with Gemini or memory. The package holds
approved rows; a waiting definition comes marked working. If something is missing, the package says MISSING APPROVED SOURCE and the writer
stops. Every draft starts with the package header (purpose, v2 or V4, rune, fingerprint).
| kind | version | sources | rune meaning |
|---|---|---|---|
| single | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` | entry + spheres |
| single | v2 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `kostra/cteni-v2.md` · `kostra/slova-pro-model.md` · `v2/runar-character.js` (production prompt) | collection |
| mirror | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md` | entry + spheres |
| lantern | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/lucerna.md` | entry + spheres |
| thought | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md` | entry + spheres |
| spread | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` | entry |
| spread | v2 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `RUNAR_SPREADY.md` · `kostra/cteni-v2.md` · `v2/runar-character.js` (production prompt) | collection |
| life rune | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` · `docs/postup-zivotni-runa.md` | entry |
| image | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/postup-obraz.md` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` | entry + spheres |
| rune entry | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` · `docs/postup-zivotni-runa.md` (the English Collection text comes with the package; the Czech descriptions are not a source, H393) | entry |
| rune of the day | V4 | `kostra/runar.md` · `kostra/pravidla-textu.json` · `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md` | entry |

**Label of a draft** (H175, H180) — built by the package script (`--part`, `--relation`, `--n`), never invented:
`Label: <kind> · <rune> · <part> · v<N> (<new | tunes vN | replaces vN>) · <V4 | v2> · <proposal | approved Hnnn | rejected Hnnn> · package <fingerprint>`.
*Part* is the word the card or the entry uses (portrait, whole reading, sphere S1, centre); *N* counts earlier tries of the same kind and part
in the rune's record of tries. The label stands at the top of the draft and above every sample in a message to the owner. When
the owner decides, it becomes a row of the record: `| # | label | first tried | what became of it (✅ Hnnn · ❌ Hnnn · 🔶 open) | where the detail is |`.

**Rune meaning:** *entry* = `docs/runy/<rune>.md`; its approved sections are the source. Everything tried with the rune is kept in its record
of tries `docs/runy/<rune>.zkouseno.md` (H178; section 13 of the entry only points there). The writer does not
get the record; the finished draft is checked against it (`zdroje.js --check`), and the session reads the tries of the same part before the owner sees it (H182). A rune without an entry yet: its Collection text in today's app stands in, marked **interim** in the draft
(H179). *spheres* = the entry also needs an approved section with the rune's spheres; without it the package reports MISSING (one Mirror, image and reading per sphere). *collection* = the Collection text is the source (today's app). Nothing else stands in for a missing entry.

## On the table
| what | where | who |
|---|---|---|
| sources by kind of work: whoever drafts a text takes only approved rows named for that work and says v2, V4 or mixed (H172) | `docs/eval/2026-12-16-zdroje-podle-prace/README.md` | CODE-tune |
| open fan (a word that opens 2–3 places in life where the same meaning holds) | `docs/zasobnik.md` | CODE-v4 (Rúnar V4) |
| system check: what slows sessions down (one session for months, always-loaded text, blocking checks, shared working tree), what the core of a reading must hold, what to change; waits for the owner | `docs/eval/2026-12-19-kontrola-systemu/README.md` | CODE-v4 → CODE-tune |

## When two records disagree
How it should be: the owner's last confirmed word (the card row, then the newest dated record). How it works now: the app. If they differ, say so
(`CLAUDE.md`, sentence 5). If the card is silent, it is a question for the owner — never a guess.
Search: `node scripts/utils/uz_vime.js <words>`; the owner's earlier messages: `node scripts/utils/najdi_v_konverzacich.js "<text>" --kdo owner`.
