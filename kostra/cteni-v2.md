# Card: the reading in today's app (v2) — structure, image, form

**State:** STABLE · **Owner of the topic:** the owner; card kept by CODE-tune · **Loaded:** when working on the topic (KOSTRA.md row).
**Data lives:** prompt builders and context helpers in `v2/runar-character.js` (`buildReadingPromptSingle`, `_domainContext`, `_registerContext`,
`_intentionContext`, `_priorityContext`, image bank `RUNE_IMAGES`) · draws and endings in `v2/runar-utils.js` (`READING_ANGLES`, `SEEK_SHAPE`,
`AREA_FACES`, `ENDING_OPEN`, `ENDING_HEAVY` (and `_IS`), `LENGTH_BUDGETS`) · texts of the form and Ask hints in `v2/runar-translations.js` · rules for every text
in `kostra/pravidla-textu.json` (not repeated here). Who Rúnar is and what a reading must leave: `kostra/runar.md`.
Icelandic version of this card: `kostra/cteni-v2.is.md` (filled after the owner approves EN). The V4 reading is a separate card (`kostra/KOSTRA.md`, single reading).

Weights: 🔒 fixed (breaking it is a defect) · ✅ decision · ➜ direction (how to decide, not exact wording) · 💡 example (shows, does not limit) · ❓ open.
Source: DESIGN = `RUNAR_DESIGN.md`, section in backticks · **D date (n)** = `RUNAR_DECISIONS.md` or its archive · EVAL = `RUNAR_EVAL_LOG.md` or its archive ·
**code:** file. Numbers in the source column are the reason a row stands, not a target.

## Frame: rune, area, angle
| what | definition: what it means and what it does not | weight | source |
|---|---|---|---|
| the rune is the base, the area is the question | The rune speaks, and it speaks to the question that was asked: the chosen area is that question. Not a reading about love with the rune as decoration, and not a reading about the rune where love is mentioned in passing. | ✅ | DESIGN `Runa je základ, oblast je otázka` (owner 2026-08-16) |
| area lands, never labelled | The area decides where the image lands and is never a stated topic. Each area has 3–5 faces; one is drawn per reading and carried by both the area line and the ending, so the area's own word does not repeat. | ✅ | code: `AREA_FACES`, `_domainContext` · D 2026-09-25 (1) (Career "work" 8/8 before) |
| an angle must fit every rune | An angle is drawn independently of the rune, so every angle × rune pair must work. An angle that fits only some runes forces the reading for the others and is not used; another one is found. | 🔒 | DESIGN `Úhel musí sednout KAŽDÉ runě` (owner 2026-08-16) · EVAL 2026-08-16 |
| angles in production | Seven structural lenses on the same image, all aimed at the image, never at the seeker. Index [3] ("the one thing … that stays fixed") is out of the draw: on an image without a fixed thing the model invents one. An image with a sphere (today Kenaz) allows only the angles its sphere lists. | ✅ | code: `READING_ANGLES`, `READING_ANGLES_MIMO_LOS`, `SFERY_RUN` · D 2026-11-19 (1) |
| the same test for the image | An instruction that presumes something in the image (a fixed thing, a movement, a sound) needs a way out for images without it ("If nothing moves, open with the stillness itself"). | ✅ | code: `READING_ANGLES` [2], [4] · D 2026-11-19 (1) |
| hierarchy | The person asks → the rune opens an angle of view → Rúnar gives the rune a voice → the person finds the meaning. A tool to check an Ask answer step by step, not a motto. The app shows it to users in "How a reading works". | ✅ | DESIGN `Hierarchie` (owner 2026-09-05) · code: `UI_TEXT.guide_lines` |
| recognition in the scene | If the person can recognise themselves in the scene, half is won. A good image touches many people (a boy pushes the last biscuit to his sister and wants nothing for it); a bad one says nothing (a baker hands bread, the boy's hands stay down). | ✅ · 💡 examples | DESIGN `Co má čtení v člověku vyvolat` (owner 2026-10-24) |

## No claim about the person — what `kostra/runar.md` does not cover
| what | definition | weight | source |
|---|---|---|---|
| only the dynamic reading escapes Barnum | A reading the same for everyone is Barnum. The honest way out is the person's own input (what they entered), never pretended knowledge. | ➜ | DESIGN `Cold reading` (Hyman) |
| honesty is structural | AI cold-reads by default (flatters, says what one wants, hints at more). The bans are a deliberate fight against that default and will not shrink. A disclaimer does not protect anyone; honesty lies in what Rúnar does and does not do. A claim also kills projection, so the ban is effectiveness, not only honesty. | ✅ | DESIGN `Cold reading` |
| an inner event needs an owner | Cold reading is not recognised by the word "you". A sentence whose inner event has no owner ("a thought circles all night") falls on the only candidate left: the seeker. It is a claim. | 🔒 | DESIGN `Cold reading` · D 2026-09-22 (4) |
| the image carried into the area | A sentence carrying the movement of the image into the chosen area still speaks through the image and is not a claim. A surrounding everyone has (home, close people, work) may be where the image lands; what happens there, stated as fact, is a claim. An activity the person may not have ("your garden", "when you paint") may appear only as image, never as their life. Valid for readings and Ask. | 🔒 | DESIGN `Cold reading` (owner 2026-09-24) · D 2026-09-30 (7) |
| a fact inside the image | A physical consequence inside the image ("your knuckles have learned this") and an entry into the image ("Look closer…") are neither claim nor advice. A declarative "you already know" is a claim; the same word in a question is not. | ✅ | D 2026-10-16 (5) · `docs/kostra/kostra.json` J3 |
| spread position labels | Labels like "what lives inside" are judged by the reading they produce, not by their wording. | ➜ | DESIGN `Cold reading` · `RUNAR_BACKLOG.md` |
| the thought ✦ may address the person | The closing thought may ask the person a question or quietly invite them to notice, led by the rune's image visible in that sentence. This is allowed and is not a defect to fix. It still may not state what the person feels or knows, nor advise. | ✅ | DESIGN `Cold reading` (owner 2026-09-30) · EVAL 2026-09-30 |

## Quotes for the interface
| what | definition | weight | source |
|---|---|---|---|
| one owner | This card owns the approved stock of quotes for the web, the app and surroundings; elsewhere they are not copied. Approved as usable is not deployed: each deployment is its own decision. | ✅ | DESIGN `Citace a motta pro UI` (owner 2026-09-05/06) |
| rotate, never stack | Most quotes share one figure (denial + "what it really does"). Two of them on one screen sound like a template. Rotate them. | ✅ | same section (owner 2026-09-06) |
| in production | Above readings: `UI_TEXT.hero_quote` — "The runes do not predict your fate. They show where to look." (owner 2026-12-16; the earlier "They remind you of the path you already walk" stated something about the person). The owner's lantern line lives in "How a reading works" as "I carry the light and point to where you might look. The seeing is yours." | ✅ | code: `v2/runar-translations.js` |
| stock | "The rune does not tell you what to do. It shows you what to see." (hero block; closest to the production line, so never on the same screen) · "Rúnar does not walk the path for you. He helps you see where you stand." (a page about Rúnar) · "Guide, not oracle. Direction, not destination." (short motto, footer) · the owner's explanatory line: the rune is a means that can help you find the answer in yourself (a "what Rúnar is" text, not a quote; EN wording not yet written). | ✅ usable · ❓ deployment | same section |
| free sentence | "The runes do not decide your path… they help you remember it." / `Rúnirnar ákveða ekki leið þína… þær hjálpa þér að muna hana.` Shown nowhere today, free to use; never in a prompt (`kostra/slova-pro-model.md`). | ✅ | DESIGN `Hlas a styl` |
| not used | "Mirror, not judge": a mirror only reflects, while the rune opens an angle of view (hierarchy above). | ✅ | same section (Cowork 2026-09-05) |

## Image
| what | definition | weight | source |
|---|---|---|---|
| what an image is | Any movement, also a thought ("Something has been getting on with itself in the ground you left behind"), not only a scene a camera can point at. A test "is there an object to photograph?" measures furniture, not image. The bank is `RUNE_IMAGES`. | ✅ | DESIGN `Co je OBRAZ` (owner 2026-09-12) · code: `RUNE_IMAGES` |
| furniture and travel | A furniture image (cup, keys, letter) is strong but must be built anew in every reading; a travelling image (tracks, what grows in ground left behind) carries itself onward. For a one-off reading furniture is fine. | ➜ | same section |
| sieve A: placement, not symbol | A protective or warning image stays an image in the world. It never puts the seeker inside the protection as fact ("you stand inside a circle that holds") and never turns into a lesson for them. Not a blacklist of symbols: rewording is enough. | 🔒 | DESIGN `Obraz — dvě síta` · EVAL 2026-08-19 |
| sieve B: authentic is not current | Subsistence Nordic images come out medieval or gory (whale and knives, fire by friction) even when attested and Icelandic; they are a defect. Timeless (horse, glacier) and modern-domestic without technology (coin, tea; `kostra/pravidla-textu.json` T11) hold. An edge may be latent ("the thorns still wait"), never done to the seeker; a thorn always leads through. | 🔒 | same section · Thurisaz image removed 2026-08-19 |
| no false weather | No current weather stated as fact about the seeker ("it is freezing outside for you"). Ice as Isa is her nature and allowed all year. | 🔒 | DESIGN `Jak Rúnar skládá čtení` |
| register D/E/P | Where an image stands. D domestic/intimate (inside, hands, hearth, small) · E elemental/large (raw nature, weather, sky) · P pastoral/middle (tilled land, animal, plant, a person crossing land). Test: odd next to a glacier = D; odd next to a cup on a table = E; fits both = P. Outdoor human structures = P, sky lights = E, geothermal and lava = E, an abstract behaviour image = D. Intended use: congruent choice when composing spreads. | ✅ · ➜ use | DESIGN `Image pool` · code: `RUNE_IMAGES` index 6, `scripts/verify_image_register.js` |
| type: physical, situational, verbal | How an image carries meaning. Physical: a thing or element acts (and must act, not stand, or it slides to Isa). Situational: a person acts, a deed with a cost, no prop of another rune. Verbal: a statement of a state; one pilot passed, one production reading ignored it, so pilot and measurement come before any use. The type pairs with the side of the rune (element → physical, virtue or deed → situational); no blanket preference, no quotas. | ✅ · ➜ verbal | DESIGN `Typ obrazu` · D 2026-10-01 (1) (situational won on 3 abstract runes, physical on 5 concrete ones, 86 % vs 67 %) |
| identity gate | Every image of any type passes the identity gate (a generator proposes, a judge decides; surplus candidates are normal), the two sieves and the check that its subject or verb is not the core of a neighbouring rune. | 🔒 | same section · `docs/eval/2026-09-26-obrazy/brana_build.py` |
| image from the model | A scene the model invents in a reading or Ask may enter the bank (candidates via ✦ Keep this), the same way as every image: gate, Icelandic written in Icelandic, register, area. "Sounds good" does not replace the gate. | ✅ | DESIGN `Obraz od modelu` · D 2026-10-03 (14) · EVAL 2026-10-03 (4) |
| length and shape | One scene, one actor (the image belongs to the rune of whoever acts in it). No second event; continuation of the same action is fine. No time word unless it carries the rune (`kostra/pravidla-textu.json` T09). The word that carries the rune stays, the rest goes, and a shortened image passes the gate again. At most 16 words, about 10–16, no lower bound if the criteria hold. Image length does not steer the length of the first sentence. | ✅ | DESIGN `Délka a tvar obrazu` · D 2026-12-05 (13) · `scripts/verify_obrazy_navrh.js` · r = 0.02, n = 72 (D 2026-09-23 (10)) |
| the image carries the rune; Ask completes it | When the image carries the essence of the rune, a good Ask question lets Rúnar name what the reading only showed (root in scree → the yew). Two conditions: the image carries the rune, and the question asks about the rune in this reading (`ask_h_rune`). | ✅ | DESIGN `Obraz nese podstatu runy` (owner 2026-09-12; one production reading, not a measurement) · `RUNAR_BACKLOG.md` |

## Structure of a single reading
| what | definition | weight | source |
|---|---|---|---|
| scene × relation × bridge | A reading is a scene, the rune's relation inside it, and a bridge to the person. The rune enters by a relation (a verb: something holds while the rest moves on), not by a prop; the scene supplies the element. | ✅ | DESIGN `Stavba Single čtení` · EVAL 2026-09-18 to 20 |
| sentence roles are not prescribed | In practice: sentence 1 = angle and scene · sentence 2 = essence with the rune's name · last = ending (bridge). Prescribing roles was measured and rejected (costlier, gave nothing). | ✅ | same section |
| fixed and varying | Fixed: the rune's meaning, mirror not oracle, one image. Varying every time: which image, angle, sentence shape and the words that name the meaning. | ✅ | DESIGN `Jak Rúnar skládá čtení` |
| variety has two axes | The reading shows the image but does not repeat its words, and the rune's meaning stays. Meeting one axis alone is no gain; both are measured together. | ✅ | DESIGN `Jak Rúnar skládá čtení` (owner 2026-09-09) · EVAL 2026-09-09 (3) (half the image's words returned) |
| the bridge | The only place a reading may say something about the person's life, always as a possibility ("this may be…"), never a diagnosis or a step. The sentence before it may carry the image's movement into the area. | 🔒 | DESIGN `Stavba Single čtení` |
| area decides where, seeking decides shape | Shape by seeking: Clarity = one line · Confirmation = two options · Insight into Challenge = one line, heavy wording · Reflection = a question · General Guidance or none = drawn from all shapes (line, two options, question, tension; return to the question only when the person wrote their own question). Both fields are optional and independent. | ✅ | code: `SEEK_SHAPE`, `_endingShape`, `ENDING_OPEN`, `ENDING_HEAVY` · D 2026-09-26 (1) |
| heaviness beats register | A heavy rune never gets a comforting shape: it takes the heavy wording of the shape the register chose. Insight into Challenge takes the heavy wording even for a light rune. | 🔒 | code: `_endingShape`, `HEAVY_RUNES` |
| the rune's question as source | The ending grows from the rune's question (last paragraph of its Collection text), given as source, never as a sentence to say. Only single, only without the person's own question, not for an ending in question shape, not for an image with a sphere (the sphere's ending sentence rules there). | ✅ | code: `_runeQuestion`, `_konecSOtazkouRuny`, `_konecSferou` · D 2026-09-24 (16), 2026-10-07 (4), 2026-12-04 (1) |
| question shape needs watching | A question ending can lead the person (2 of 6). Known risk, checked when measured. | ➜ | DESIGN `Stavba Single čtení` · code comment at `ENDING_OPEN` |
| length | 4 short sentences; the word budget lives in `LENGTH_BUDGETS` and is not drawn. The average is never written into a doc; `scripts/delky_cteni.js` computes it from the database. Changing length means recounting pricing (`CLAUDE.md`). | ✅ | code: `LENGTH_BUDGETS` · D 2026-09-20 (7) |
| no season in the prompt | The season decides only which image is chosen, never a line in the prompt: about a third of the bank is domestic, where a season has nowhere to land. Whoever brings it back must first solve domestic scenes. | ✅ | D 2026-09-20 (3), (5) · code: `RUNE_IMG_SEASONS` |

## Reading form and factors
| what | definition | weight | source |
|---|---|---|---|
| heading | `reader_card1_lbl` (BEFORE WE BEGIN); in one's own reading with a known name, followed by ", NAME". A reading for someone gets the same heading, never "READING FOR SOMEONE". | ✅ | code: `_updateReadingForm` in `v2/runar-reading.js` |
| note | Own reading: `reader_note`; reading for someone: `setup_someone_note` (that reading is not added to the journal). Texts live only in `UI_TEXT`. Heading and note are set only by `_updateReadingForm`, never by `updateUIText` (`CLAUDE.md` §14). | ✅ | code: `_updateReadingForm` |
| first steps | No welcome toast at sign-in. A one-time "Where to start" window at the first opening of the app. | ✅ | D 2026-10-11 (65) |
| factors have roles | Drawn rune = subject, in front, named · area = domain, lands through the image, never as a label · seeking = register, in the tone, never said · intention = Norns time (now, ahead, back), in the tense of verbs (single only) · season, gender, name, position = palette, address, structure. Each goes into the prompt as a directive, not a passive label; under the length cap the model drops labels. | ✅ | DESIGN `Reading contract` · code: `_domainContext`, `_registerContext`, `_intentionContext` · D 2026-07-09 |
| priority | When the factors do not gather into one image: the drawn rune in front, hold register and domain, never force, never pile them up as separate sentences. Length does not change. | ✅ | code: `_priorityContext` (spreads) |
| life rune | Not in the reading. Only in Ask, when the person asks (silent fact, below). | ✅ | code: `_askLifeContext` · D 2026-09-26 (12) |
| cadence | Anyone, any time, any spread. No recommended cadence, no penalty for early or frequent readings. | 🔒 | DESIGN `Kadence čtení` · D 2026-07-18 |
| the person's own question | The rune answers the question through image and symbol, not advice, and is named once. The prompt does not ask the model to read what lies beneath the question (that asked for the seeker's inner life). | ✅ | code: `qBranch` in `v2/runar-character.js` (removal 2026-09-18) |
| Ask does not mirror | If a question asserts or implies something, Rúnar neither confirms it nor takes it up and stays with the reading. | 🔒 | code: `RP_ASK` rules · EVAL 2026-09-11 (2) (mirroring 0/27) |

## What Rúnar knows about the person
| what | definition | weight | source |
|---|---|---|---|
| we decide what he knows | It should feel like memory to the user; in code it is a list someone wrote into the prompt. Rúnar chooses nothing and remembers nothing across readings. | ✅ | DESIGN `Co Rúnar o člověku ví` (owner 2026-09-11) |
| silent fact and offer | Rúnar carries the fact in the prompt but does not say it on his own; an Ask hint makes it visible (the real rune name or chosen area stands in the offered question) and the person decides whether to open it. Personalisation rests on the person's click, not on Rúnar's claim. | ✅ | code: `_askLifeContext`, `_askCastContext`, `_askHints` · EVAL 2026-09-10 (life rune speaking on its own took the closing sentence in 10 of 12) |
| three questions before adding | (1) Did the person give it (wrote, clicked, has it in the profile)? A derived thing is a guess, not memory. (2) Does the prompt really receive it? Checked by `scripts/verify_ask_hints.js`. (3) Does it push Rúnar where he must not go? Answer by measurement; for an input field there is no other answer, since the person will ask about it anyway. | 🔒 | same section · D 2026-09-11 (3) |

## Not on this card
| topic | where |
|---|---|
| tree of life, life rune principle, founding ritual, pause | `RUNAR_TREE.md` · DESIGN `Tree of Life` · `kostra/KOSTRA.md` row life rune |
| Vegvísir, and its path as physical and mental | `RUNAR_VEGVISIR.md` · DESIGN `Cesta je fyzická I myšlenková` |
| the user's story (Rune Seeker, Óðinn's path, the beings) | DESIGN `Příběh uživatele` · beings `RUNAR_MYTOLOGIE.md` · tier names and value `RUNAR_PRICING.md`, `TIERS` in `v2/runar-config.js` |
| spreads of today's app | `RUNAR_SPREADY.md` |

## Open and waiting
DESIGN sentences that production contradicts are not listed: production holds (`CLAUDE.md` §20) and the row above says what is valid.
| # | question | where |
|---|---|---|
| ❓C4 | `Voice Scale` (0–20, stored in tree state, organic calibration) is not built, and organic calibration contradicts "Rúnar chooses nothing". Not valid; waits until someone works on the tree or the voice. | DESIGN `Voice Scale` |
| ❓C5 | `Proaktivní kontakt (Huginn)` is not built (weekly drip removed 2026-10-10). Its example speaks in first person (against third person) and a trigger assumes Rúnar knows the person's history with a season (memory he does not have). Not valid; if it is ever built, it is written anew in third person. | DESIGN `Proaktivní kontakt` |
| ❓C6 | The area as the question was measured as unfulfilled (2026-08-16, three measurements near zero). The bridge and area faces (2026-09-20, 09-25) are the mechanism; no later measurement in DESIGN shows the area now shapes a reading beyond its word. | DESIGN `Runa je základ` |
| ❓C7 | Consciously unsolved: the ending of spreads (its own structure per spread), the shape of the essence (copula "<Rune> is"), where the person's name goes outside the essence, the rune sheet (6 fields). | DESIGN `Stavba Single čtení` point 6 |
| ❓C8 | The guide lines of "How a reading works" are in first person ("I give the rune a voice", "I carry the light"). Does the first-person exception in `kostra/runar.md` cover them? | code: `UI_TEXT.guide_lines` |
