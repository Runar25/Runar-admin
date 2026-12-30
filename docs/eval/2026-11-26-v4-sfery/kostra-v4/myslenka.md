# Card V4: thought ✦

**State:** STABLE — the direction holds; the principles of the spheres are written only for Kenaz (entry section 2, M1–M7, H182) and there is no test of ✦ from a principle.
**What it is:** one sentence under the reading that the person takes away (H66). The deeper meaning of the reading without the image.
**Before it:** single reading ([single.md](single.md)) · **after it:** in the app today Ask and the journal; in V4 the stone falls into the water, and for Rune Seeker an invitation stands under the golden line (H337) · **counterpart:** rune of the day ([runa-dne.md](runa-dne.md)). 🔶
**Needed to write — thought:** what it is · content · pattern — while any of them is not approved, the writer's package says MISSING and no ✦ is written. 🔶

## In the app today (from the code — written by a machine, do not edit by hand)
<!-- kod:myslenka -->
| tier | ✦ under the reading (`TIERS.*.reading_thought`) | Asks after a reading (`asks_per_reading`) |
|---|---|---|
| Visitor (`free_trial`) | no | 0 |
| Rune Seeker (`rune_seeker`) | yes | 0 |
| Rune Walker (`standard`) | yes | 1 |
| Rune Wanderer (`premium`) | yes | 2 |

Source rune of ✦ in spreads (`_THOUGHT_SOURCE`, position of the rune in the spread from 0): SINGLE 0 · KRIZ 0 · NORNS 2 · HORSESHOE 6 · YGGDRASIL 3. Prompt for ✦ in spreads: `THOUGHT_LINE_VYKLAD` · Cross in English: `THOUGHT_LINE_KRIZ_EN`.
<!-- /kod -->
In words (checked in the code 2026-12-13): for a single reading the model takes the source of ✦ from the thought of the sphere, otherwise from the rune's paragraph in the Collection, never from the image (`_thoughtLine`);
for spreads ✦ is the point of the whole, without the image and without the rune's name. The user sees it as a gold line under the reading and in the journal; it does not go into the voice (smoke ㉱).
What ✦ in spreads is today is defined by `RUNAR_SPREADY.md` (block `myslenka-ve-vykladech`).

## Valid in V4
| what | rule and why | state |
|---|---|---|
| who has it | **Rune Seeker** reads the thought of the reading as the sentence ✦; for Standard and Premium the thought turns into the Mirror, which stands in its place — nobody gets both ([Who gets what](../kostra-v4.md), H183, H188) | ✅ |
| the step up | for Rune Seeker ✦ also makes a person want to go on to Standard or Premium (H324): the sentence stays whole; under it the same button as the others have (LOOK INTO THE MIRROR, H330), the stone falls into the water the same way and an invitation stands under the golden line where the others get the Mirror (H337). Screen and order: `kostra/rozhrani-v4.md`, step 3 — end of it | 🔶 wording of the invitation open |
| source | each sphere gets a written **principle** — how to look at the matter one step further than the action of the image shows (with the grain in the shoe: look one step ahead, not only at the pain under the heel). The rune of the day is written in advance from the principle. **✦ is written in advance for each tension, as the short form of its Mirror; the model does not compose it** (H214; the model-composed ✦ is defect VD33). The source is the principle of the sphere, not the Collection (H66) | 🔶 proposal |
| content | must not sum up the image or repeat sentence 4 — it is **the deeper meaning without the image**, no things from the scene; it adds a direction that is not in the image (H78, H104) | ✅ |
| pattern | 💡 *Getting used to a thing does not make it smaller.* · *A thing can be small and still have hurt the whole way.* (owner: excellent, H233). Why they work: no thing from the image, no area of life, and anyone can put their own trouble into them | ✅ |
| stock | one reading may keep several approved ✦ and show one at a time, in turn; each takes the reading into another situation of life. They are drawn from the breakdown under the image ([card of images](sfery-a-obrazy.md)). (H338) | 🔶 owner decided, wording not shown |
| how it is written | **three questions, in this order (H228):** what do the things of the image stand for in a life (the knife: a plan; the knot: something no one expected) · what else may hide under that word (what threw us off) · what does a person take from it. ✦ is the answer to the third. Wrong: the first answer with the things renamed (*Where does a plan end and the thing itself begin?*). Test: a blind reader names two different situations from ordinary life, and ✦ goes a step further than sentence 2 | 🔶 proposal · way of writing |
| what it is | **what the person takes away from the reading** (H66, H210); the Mirror is the same thought in depth (H210) | ✅ |
| shape | **one line of up to 12 words, about half the time a statement and half the time a question** (H226, a trial; H210 allowed only a statement), never a command (4J3). Without a tag stuck on for the reader ("…including you"), the reader draws the conclusion alone (H93); one short sentence (H167) | 🔶 proposal · trial |
| statement or question | **rule on trial:** the continuation in sentence 3 leaves the action open → ✦ is a **statement**, something to hold; it closes the action → ✦ is a **question**, which opens it again, into a life. Sentence 4 asks inside the image, so a question in ✦ never has the image and never repeats it. It ran for Kenaz in v5.59; since v5.60 every Kenaz ✦ is a fixed line that belongs to its reading (H238) | 🔶 lab's rule, H226 |
| mood | ✦ does not change with the mood (H119) | ✅ |
| spreads | V4 for spreads only after single; the same layers hold there (H183, card [vyklady.md](vyklady.md)) | 🔶 proposal · postponed |

## Gaps and open
| # | open | from |
|---|---|---|
| — | **the principles of the spheres are written only for Kenaz** (`docs/runy/kenaz.md` section 2, H182); other runes have none, and there is no test of ✦ from a principle | this card |
| — | defect VD33 open: ✦ does not come from the rune or the reading (7 reports) | `docs/kostra/kostra.json`, `node scripts/verify_kostra.js --vady` |
| 88 | **✦ per tension, or per reading like the Mirror?** ✦ is the short form of its Mirror, written in advance for each tension (H214); since 2026-12-26 every reading has its own Mirror (H257) | H257 |
| 58 | what is saved to the journal (✦ yes, the Mirror and the Lantern nowhere) | card [navrat.md](navrat.md) |

### Waiting ideas
| no. | idea | from | how to try it |
|---|---|---|---|
| N14 | **✦ as a stance for the day**, not only a view | Gemini ([summary lab](../../2026-12-17-gemini-v4-souhrn/README.md) §1) | on Kenaz S3 next to today's ✦, the owner chooses |
| N15 | **calibration counter-examples for ✦** (summary · advice · cliché · coaching) | Gemini ([summary lab](../../2026-12-17-gemini-v4-souhrn/README.md) §1) | four rejected examples in the blind reader's trial set |

## Sources
[`../kruh-rozbor.md`](../kruh-rozbor.md) sections 10 and 15 (source of ✦, one step further) · [spreads lab](../../2026-12-06-vyklady-myslenka/README.md) (✦ in v2 spreads)
