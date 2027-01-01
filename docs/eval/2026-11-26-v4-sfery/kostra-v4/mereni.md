# V4 card: measuring and tests

**State:** STABLE — tests T0–T4b done; the next ones by [`../plan-testu.md`](../podklady/plan-testu.md).
**What it is:** how V4 is checked: tests, measures of the reading and of the image, blind reading. The lab makes proposals and first tests without calling the API (H35, H41).
**Procedure for agents who judge a text:** `docs/postup-agenti.md`; blind reader of sentences: `docs/slepy-ctenar.md`.

## Tests
| test | question | result |
|---|---|---|
| [T0](../podklady/testy/t0/README.md) | V4 prompt, sorting of the v2 images, calibration of the judge | done 2026-11-28 |
| [T1](../podklady/testy/t1/README.md) | does the prompt hold a finished image, does it stay in third person? | 2026-11-28 |
| [T2](../podklady/testy/t2/README.md) | several continuations of one image (sentence 3) | 2026-12-01 |
| [T3](../podklady/testy/t3/README.md) | how sentence 2 should sound (then a definition; today the rune in the event — H57, H58) | 2026-12-01 |
| [T4](../podklady/testy/t4/README.md), [T4b](../podklady/testy/t4b/README.md) | emotion as tone → tone has 0 effect; endings with a formula | 2026-12-01/02 |
| T5 | in Icelandic | waits for the endings to be fixed (H48) |

## Measures
Reading measures 4M1–4M7: [`../kostra-v4-historie.md`](../kostra-v4-historie.md) section 7 (4M1: the judge knows the rune, confusion is not a defect). Image measures:
[`../system-obrazu.md`](../system-obrazu.md) section 3 point 5 — guessing the rune from 25 one-liners is no longer a gate, because it pulled the images towards the rune's symbol.

## Gaps and open
| # | open | from |
|---|---|---|
| 28 | blind ranking of T4 by the owner (sheet available) | [`../t4/slepe-razeni.md`](../podklady/testy/t4/slepe-razeni.md) |
| 41 | **no machine runs the measures 4M1–4M6 today** — only a table in the history (4M7 has a gate in `verify_obrazy_navrh.js`). Either a gate or gone: 4M5 and 4M6 as a gate at a library commit, judges for 4M1–4M4 when a variant changes | CODE-tune 2026-12-05, D 2026-12-05 (9) |
| 60 | there are no trials for the Mirror and the Lantern | card [zrcadlo.md](zrcadlo.md) |

### Waiting ideas
| no. | idea | from | how to try it |
|---|---|---|---|
| N10 | **every link of the circle has its own job and language** — check: do two links say the same thought in other words? | Gemini; owner *if you use everything up in the Mirror, the Lantern says nothing new* ([summary lab](../../2026-12-17-gemini-v4-souhrn/README.md) §2.1) | read the whole circle of one sphere side by side and mark a thought said twice |

## Sources
[`../plan-testu.md`](../podklady/plan-testu.md) (the order of tests and what each one decides) · [`../test-zameny/README.md`](../podklady/testy/test-zameny/README.md)
