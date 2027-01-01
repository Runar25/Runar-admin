# Card V4: thought ✦

**State:** STABLE — the direction holds; the principles of the spheres are written only for Kenaz (entry section 2, M1–M7, H182) and there is no test of ✦ from a principle.
**What it is:** one sentence under the reading that the person takes away (H66). The deeper meaning of the reading without the image.
**Before it:** single reading ([single.md](single.md)) · **after it:** in the app today Ask and the journal; in V4 the stone falls into the water, and for Rune Seeker an invitation stands under the golden line (H337) · **counterpart:** rune of the day ([runa-dne.md](runa-dne.md)). 🔶
**Needed to write — thought:** definition — a row here that is not approved reaches the writer as a working definition, and the owner judges the text, not the row (H382). The valid rows alone let through every ✦ the owner rejected (H370). 🔶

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
| content | must not sum up the image or repeat sentence 4 — it is **the deeper meaning without the image**, no things from the scene; it adds a direction that is not in the image (H78, H104) | ✅ |
| pattern | 💡 *Getting used to a thing does not make it smaller.* · *A thing can be small and still have hurt the whole way.* (owner: excellent, H233). Why they work: no thing from the image, no area of life, and anyone can put their own trouble into them | ✅ |
| what it is | **what the person takes away from the reading** (H66, H210); the Mirror is the same thought in depth (H210) | ✅ |
| mood | ✦ does not change with the mood (H119) | ✅ |

## Proposals — not valid
| what | proposed rule | state |
|---|---|---|
| the step up | for Rune Seeker ✦ also makes a person want to go on to Standard or Premium (H324): the sentence stays whole; under it the same button as the others have (SEE THE REFLECTION, H344), the stone falls into the water the same way and an invitation stands under the golden line where the others get the Mirror (H337). Screen and order: `kostra/rozhrani-v4.md`, step 3 — end of it | 🔶 wording of the invitation open |
| source | each sphere gets a written **principle** — how to look at the matter one step further than the action of the image shows (with the grain in the shoe: look one step ahead, not only at the pain under the heel). The rune of the day is written in advance from the principle. **✦ is written in advance for each tension, as the short form of its Mirror; the model does not compose it** (H214; the model-composed ✦ is defect VD33). The source is the principle of the sphere, not the Collection (H66) | 🔶 proposal |
| stock | one reading may keep several approved ✦ and show one at a time, in turn; each takes the reading into another situation of life. They are drawn from the breakdown under the image ([card of images](sfery-a-obrazy.md)). (H338) | 🔶 owner decided, wording not shown |
| how it is written | **three questions, in this order (H228):** what do the things of the image stand for in a life (the knife: a plan; the knot: something no one expected) · what else may hide under that word (what threw us off) · what does a person take from it. ✦ is the answer to the third. Wrong: the first answer with the things renamed (*Where does a plan end and the thing itself begin?*). Test: a blind reader names two different situations from ordinary life, and ✦ goes a step further than sentence 2. The trial of a question half of the time (H226) is over (H238, H368) | 🔶 proposal · way of writing |
| who has it, with the visitor | Under every single reading stands its thought, for everyone with an account. Rune Seeker reads it as the sentence ✦; for Standard and Premium it turns into the Mirror, which stands in place of ✦, and nobody gets both. A visitor without an account gets the reading without it. (H183, H188, H311) | 🔶 V-199; replaces "who has it" and the same words in the map |
| definition | One statement in one short sentence of up to 12 words, never a question. It is what the person takes away: something true in general that this reading leads to. No object from the image stands in it; a word that also fits the image is fine if the sentence reads on its own. It may share a word with sentence 2, but it does not say the same thing again, and it does not answer sentence 4. It names no area of life and never says "you"; anyone can put something of their own into it. (H66, H93, H104, H167, H210, H228) | 🔶 proposal · V-196; replaces "content" and "what it is" |
| spreads | V4 for spreads only after single; the same layers hold there (H183, card [vyklady.md](vyklady.md)) | 🔶 proposal · postponed |

## Gaps and open
| # | open | from |
|---|---|---|
| — | **the principles of the spheres are written only for Kenaz** (`docs/runy/kenaz.md` section 2, H182); other runes have none; ✦ written from its definition and the reading was tried on Kenaz, Isa and Gebo ([lab](../../2027-01-01-zkousky-definic/README.md)) | this card |
| — | defect VD33 open: ✦ does not come from the rune or the reading (7 reports) | `docs/kostra/kostra.json`, `node scripts/verify_kostra.js --vady` |
| 88 | **✦ per tension, or per reading like the Mirror?** ✦ is the short form of its Mirror, written in advance for each tension (H214); since 2026-12-26 every reading has its own Mirror (H257) | H257 |

### Waiting ideas
| no. | idea | from | how to try it |
|---|---|---|---|
| N14 | **✦ as a stance for the day**, not only a view | Gemini ([summary lab](../../2026-12-17-gemini-v4-souhrn/README.md) §1) | on Kenaz S3 next to today's ✦, the owner chooses |
| N15 | **calibration counter-examples for ✦** (summary · advice · cliché · coaching) | Gemini ([summary lab](../../2026-12-17-gemini-v4-souhrn/README.md) §1) | four rejected examples in the blind reader's trial set |

## Sources
[`../kruh-rozbor.md`](../podklady/kruh-rozbor.md) sections 10 and 15 (source of ✦, one step further) · [spreads lab](../../2026-12-06-vyklady-myslenka/README.md) (✦ in v2 spreads)
