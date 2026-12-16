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
| a new owner statement | the register (verbatim + how we understand it), then the row of the card it changes |
| a change of what is valid | rewrite the card row (definition, weight, source); a short entry in `RUNAR_DECISIONS.md` only if it is a technical or architectural decision |
| a good idea that is not for now | the card of its topic, section "Waiting ideas" (number N, idea, origin, how to test it); a rune idea into the rune entry ("in store") |
| a new topic without a card | one row in "On the table" below |
| content (anything a text is drawn from) | EN file + IS file at once (`<name>.md`, `<name>.is.md`); never Czech — commit stops it |
| a draft, a test, a comparison | a lab, linked from the card |

## Topics
| topic | valid lives in | state | keeps it |
|---|---|---|---|
| Rúnar: who he is, voice, what a reading must do | `kostra/runar.md` | STABLE (EN) | CODE-tune |
| rules for every text (time, invented lives, technology…) | `kostra/pravidla-textu.json` | STABLE (EN) | CODE-tune |
| rune entries (encyclopedia: meaning, life rune texts, Collection text) | `docs/runy/<rune>.md` + `.is.md` | MOVING | Rúnar V4 |
| single reading | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` · app today: `kostra/cteni-v2.md` (structure, image, form; origin `RUNAR_DESIGN.md`) | MOVING | CODE-read (V4) |
| words we give the model, Icelandic generation, reading model | `kostra/slova-pro-model.md` (origin `RUNAR_DESIGN.md`) | STABLE | CODE-tune |
| rune of the day | `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md` | POSTPONED | CODE-read (V4) |
| thought ✦ · Mirror · Lantern (Ask) · return (journal, week) · emotions | cards `myslenka.md` · `zrcadlo.md` · `lucerna.md` · `navrat.md` · `emoce.md` in `docs/eval/2026-11-26-v4-sfery/kostra-v4/` | see each card | CODE-read (V4) |
| spreads | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` · app today: `RUNAR_SPREADY.md` | MOVING | Runar-read |
| spheres and images | `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` · how to write an image: `docs/postup-obraz.md` | STABLE | CODE-read (V4) |
| life rune | V4: `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` · procedure: `docs/postup-zivotni-runa.md` · app today: `buildLifeRunePrompt` in `v2/runar-character.js`, one generated text, kept forever (`RUNAR_DESIGN.md` `Life Rune`) | MOVING | Rúnar V4 |
| measuring, tests, blind readers (note: `docs/kostra/KOSTRA.md` is the generated overview of experiments, not this map) | `docs/eval/2026-11-26-v4-sfery/kostra-v4/mereni.md` · experiments: `docs/kostra/` · `docs/postup-agenti.md` · `docs/slepy-ctenar.md` | STABLE | all |
| tree of life | `RUNAR_TREE.md` | STABLE | CODE-tree |
| tiers, credits, prices | numbers only in `v2/runar-config.js` · business: `RUNAR_PRICING.md` | STABLE | CODE-tune |
| products (Rúnakort card, bundles) | `RUNAR_PRODUKTY.md` | STABLE | CODE-tune, CODE-web |
| web therunekeeper.com | `web/` · numbers over time: `docs/monitor/site-a-web.md` | STABLE | CODE-web |
| mythology, Icelandic calendar | `RUNAR_MYTOLOGIE.md` | STABLE (EN since 2026-12-16; IS after the owner approves EN) | owner |
| rune descriptions in Czech | `RUNAR_POPISY_RUN.md` = origin only; the text under a rune in the Collection becomes the entry section "Collection text" | ORIGIN | Rúnar V4 |
| privacy, GDPR | `RUNAR_PRIVACY.md` | STABLE | CODE-tune |
| Vegvísir | `RUNAR_VEGVISIR.md` | POSTPONED | owner |
| how sessions work: rules, hooks, checks | `CLAUDE.md` · carriers: `node scripts/verify_nosice.js --vypis` · monthly upkeep: `RUNAR_UDRZBA.md` | STABLE | CODE-tune |
| open tasks | `RUNAR_BACKLOG.md` | — | all |
| why something is the way it is | `RUNAR_DECISIONS.md` (7 days) + `docs/archive/RUNAR_DECISIONS-*.md` | log | all |

## On the table
| what | where | who |
|---|---|---|
| sources by kind of work: whoever drafts a text takes only approved rows named for that work and says v2, V4 or mixed (H172) | `docs/eval/2026-12-16-zdroje-podle-prace/README.md` | CODE-tune |
| open fan (a word that opens 2–3 places in life where the same meaning holds) | `docs/zasobnik.md` | Rúnar V4 |

## When two records disagree
Production wins (the code), then the card here, then the newest dated record. If the card is silent, it is a question for the owner — never a guess.
Search: `node scripts/utils/uz_vime.js <words>`; the owner's earlier messages: `node scripts/utils/najdi_v_konverzacich.js "<text>" --kdo owner`.
