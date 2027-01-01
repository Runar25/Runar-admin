# Rúnar V4 skeleton — the map (rebuilt 2026-12-13 into a map and concept cards)

**Owns only:** what is valid in the V4 system **now**, and where. This file carries the goal, the circle and the rules for every text (valid for everything); each concept has its own **card**
in the folder [kostra-v4/](kostra-v4/). The owner's words verbatim live only in [`kostra-v4-historie.md`](kostra-v4-historie.md). Why it is built like this:
[`kostra-stavba-navrh.md`](podklady/kostra-stavba-navrh.md) (until 2026-12-13 the skeleton was one file of 37 thousand characters, and the spreads lived only in the lab for two days).
The map and the cards are written in English, each with an Icelandic twin file, like everything texts are drawn from (H169); whatever is proposed to the owner for approval is shown in that English wording (H248); Czech stays only in the register of the owner's words ([`kostra-v4-historie.md`](kostra-v4-historie.md)). What is true is pointed to from one place, `kostra/KOSTRA.md`; whoever drafts a text draws only from the sources it names and says whether the draft follows V4, today's app (v2) or both (H172). Every draft or test is labelled with what it tests, what it follows and where each part came from; a writer who cannot tell where to take something from has found a hole in the skeleton, not a licence (H175).

**How to read:** (0) before proposing anything about a layer, the page [all layers of V4](../../../kostra/vrstvy-v4.md), whole: what each one does, whether it asks or says, "you", image, length, and what is valid and what only proposed (H364, H365); (1) this map; (2) the card of the concept you work on — it is complete: what it is, what is in the app today, what is valid in V4, the gaps;
in a card the valid rows stand under "Valid in V4" and everything else under "Proposals — not valid";
(3) labs and source material (folder `podklady/`) are **working and not valid** until their result is in the card; (4) the register and the index of sources are only origin.

**Where to write what:**
| I have | I write it to |
|---|---|
| I am working on a concept that has a card | set the card to **State: MOVING → link to the lab**; when done, back to STABLE or POSTPONED |
| a new idea or a concept without a card | one row in the **On the table** section below (what and in which lab); found the card once the concept survives |
| the owner's words about V4 | verbatim into the register (`citace_ownera.py --ukaz`, then `--zapis`), in our own words into the card; **a card may be STABLE only when its valid rows stand on an owner's decision or direction in the register** |
| a question for the owner | the card, section „Gaps and open“, next free number (last used: **89**; 75–77 belong to the spreads lab); what belongs to no card goes to „Open across cards“ |
| analysis, variants, samples, measurements | a lab or source material (a row in the Map section below); quote the owner with the H number if it is in the register |
| conversations with Gemini and GPT | `konzultace/` and a row in [`konzultace/README.md`](konzultace/README.md) |
| **an idea worth trying** (H166) | into the card where it would belong, section „Waiting ideas“: next number **N** (last used: **35**; N10–N31 from the Gemini summary lab, 2026-12-20, H204). A lab result the owner has not yet judged goes here at once, not only into the lab: what waits in a lab nobody sees (H204), where it comes from and how to try it. **A thought about a rune goes only into section 13 of its entry** („Already thought and tried“), which is also read before proposing (H177). If it fits several places, it lives in one and the others are named in its row. After the trial the row disappears: valid → a rule of the card, not valid → the lab with the reason |
| a good thing that has no topic | `docs/zasobnik.md` (one row; whoever uses it writes where) |
| a decision that changes production | `RUNAR_DECISIONS.md` and a link from the card |

**How to write a card row:** what is valid and why, in our own words; ✅ the owner's yes to this exact row (H245); older ✅ rows resting on his own clear words stay until their topic is gone through · 🔶 proposal · ❓ open. Source **at the end** in brackets: **H<n>** = point
of the register (type and verification in [`kostra-v4-zdroje.json`](kostra-v4-zdroje.json)) · **D** = `RUNAR_DECISIONS.md`. Understand first, then write (H58, H60);
only decisions and directions go into a card, questions and thinking aloud stay in the register. The owner's conversations with Gemini are read whole, and what is valid is **where
the thought arrived** (H115, H117). What is unclear, ask first (H110).

**What the machine guards** (`node scripts/verify_kostra_v4.js`, on every commit): every valid point of the register is in the map or a card; a valid row
does not stand on a question, a doubt or an overridden point; every card has a state, and MOVING points at an existing file; the block „In the app today“ matches the code
(otherwise it stops a code commit; valid rows and proposals stand in separate tables; every quotation on the page of layers stands in the row that owns it — restore with `node scripts/verify_kostra_v4.js --kod`); every lab document is in the Map section. **WARNING** (does not stop): a V4 lab
with commits in the last 14 days that is neither on a card nor on the table · a MOVING card whose lab has stood still for 14 days.

## Goal and circle
- V4 is **a new way of reading**, not another version of the v2 prompt. Rúnar stays; whether he changes, we will see (H1, H11). From v2 we take only what holds up.
- **Circle** (H66–H68, H101, H102, H106; continuity check [`kruh-rozbor.md`](podklady/kruh-rozbor.md) section 18): the **rune of the day** catches attention → click → a **single reading**; the sphere the question touches carries a quiet mark, nothing is chosen for the person (H355, H361) → under the reading stands the thought of the reading: Rune Seeker reads it as the sentence **✦**, for Standard and Premium it turns into
  the **Mirror**, which translates the story into a general human situation (H183, H188) → **Lantern 1** shines into the part of life the person chooses, **Lantern 2** offers distance (H122, H123) → **journal and week** bring the person back to the next rune of the day. Everything is joined by the **sphere**.
<!-- definice:who-gets-what — the only place of this definition; elsewhere only a link here. Checked by scripts/verify_definice.js; uz_vime.js shows it first. -->
- **Who gets what** (H126, H183, H188): under every reading stands the thought of the reading, so nobody is left without it. **Rune Seeker** reads it as the
  sentence ✦. For **Standard and Premium** the thought turns into the **Mirror**: the Mirror stands in place of ✦, they never get both. Lantern 1 from Standard up ·
  Lantern 2 in Premium. So the Mirror must carry the thought of the reading itself; it is not a second layer added after ✦.
<!-- /definice -->
- **Where Rúnar asks**: On the way through one reading Rúnar asks in three places, each time about something else. The rune of the day asks about a life; most of a rune's lines are questions, some are plain statements. Sentence 4 asks about a thing in the image or right beside it. Lantern 2 first notices something plainly, then asks what is here now. After the first two questions Rúnar says something (not for a visitor after sentence 4); Lantern 2 stays open at the end. Everything else only says: the Runes Collection, sentences 1 to 3, ✦, the Mirror and Lantern 1. The life rune and the spreads are not decided by this. (H363, H368) 🔶 owner yes to the rule, English waits for V-191
- **What weighs most** (H295): first nothing made up and good Icelandic, then that the person finds themselves in it, then variety, then price.
- **Each part adds something new and goes deeper**, none repeats the previous one (H101), not even in other words. People carry heavy things inside and they cannot be seen on them: each must find them and take them off alone; we only shine a light and show a direction, without anxiety (H128). The goal is that people come back because they take something away from the app (H11).
- **What we want to pass on** (H91): runes in today's clothes, which gently lead a person to look at ordinary life experience differently too. When the person asks how they should see it, that is the moment **to show them directions**. The first theme is an open cycle, that is
  a thing put off for later; more will follow. Whether it works, we are only finding out (H99). The image is only a form for making the reading more interesting and bringing Icelandic nature into it (H108).
- **Tested on Kenaz** (H80). Kenaz is the pattern for how and from what every other rune is made, so each Kenaz piece must show its source, how it was made and its state (H176). Order: first the source package (where to look, where to write), then Kenaz as the first complete rune entry; until a rune has its entry, its meaning may come from its Collection text in the app, marked interim (H179). Each entry keeps one record of everything ever tried with the rune, from birth through tests to approved or rejected (H178). Proposals and first tests are done by the lab without API calls (H35, H41); the owner tries Kenaz directly in the app (H113); all of V4 goes out only after his approval (H33).

## Cards
| card | about | state |
|---|---|---|
| [rune of the day](kostra-v4/runa-dne.md) | the morning text by the rune that invites into a reading | MOVING |
| [single reading](kostra-v4/single.md) | flow, choice of sphere, four sentences in the image, person | MOVING |
| [thought ✦](kostra-v4/myslenka.md) | the sentence below the reading for Rune Seeker; for Standard and Premium the Mirror stands in its place (Who gets what); in the app today from code | STABLE |
| [Mirror](kostra-v4/zrcadlo.md) | one general human situation, its own for every reading (from Standard) | STABLE |
| [Lantern](kostra-v4/lucerna.md) | today's Ask: Lantern 1 the stage, Lantern 2 distance | MOVING |
| [return](kostra-v4/navrat.md) | journal, note on the rune of the day, week | POSTPONED |
| [spreads](kostra-v4/vyklady.md) | spreads in V4 | MOVING |
| [forces, spheres and images](kostra-v4/sfery-a-obrazy.md) | content of a rune, spheres, image, runes at work | STABLE |
| [emotions](kostra-v4/emoce.md) | mood before the reading | POSTPONED |
| [measuring and tests](kostra-v4/mereni.md) | tests, yardsticks, blind reading | STABLE |
| [life rune](kostra-v4/zivotni-runa.md) | the rune of the half-month of birth, a path that gradually tells the person as much as possible about it | MOVING |
The state in the table copies the card; the one in the card is valid (the machine checks that they match).

## All of Rúnar
Every part of the app and where V4 decides about it. Until 2026-12-14 the skeleton grew from lab concepts, not from the app, and the life rune was missing from it.
The machine checks that every app tab is here (`atab_*` in `v2/runar-translations.js`) and that every row points at a card or carries ❓ with a question number.
| part of the app | where in V4 |
|---|---|
| RUNE OF THE DAY — rune text, note, rune-of-the-day journal, notifications | [rune of the day](kostra-v4/runa-dne.md) · [return](kostra-v4/navrat.md) |
| RUNE READING — single, spreads, Ask, ✦ | [single](kostra-v4/single.md) · [spreads](kostra-v4/vyklady.md) · [✦](kostra-v4/myslenka.md) · [Mirror](kostra-v4/zrcadlo.md) · [Lantern](kostra-v4/lucerna.md) · [emotions](kostra-v4/emoce.md) |
| RUNE READING — Blank, reading for another person (FOR SOMEONE) | [single](kostra-v4/single.md) ❓ 70 |
| RUNE READING — voice of the reading (candle) | ❓ 72 |
| LIFE RUNE — life rune, name analysis | [life rune](kostra-v4/zivotni-runa.md) (name analysis ❓ 69) |
| RUNES COLLECTION — rune descriptions, rune page | [spheres and images](kostra-v4/sfery-a-obrazy.md), the row on the Runes Collection; the rune encyclopedia is On the table |
| TREE OF LIFE — tree, founding Norns | tree skeleton (CODE-tree, Map section below); what stays of the tree in V4 the owner has not decided ❓ 74 · Norns in [spreads](kostra-v4/vyklady.md) |
| JOURNAL — saved readings | [return](kostra-v4/navrat.md) |
| visitor without an account | ❓ 73 |

## Rules for every text (valid for all of V4, ids 4J)
| id | principle |
|---|---|
| 4J1 | mirror, not oracle: predicts nothing |
| 4J2 | no claim about the person (what they feel, know, live through); a statement about what the rune does (*„the runes remind…“*) is not a claim about the person and is allowed (D 2026-12-05 (10) T2) |
| 4J3 | no instruction on what the person should do in life; a conditional observation (when X, then Y happens) and an invitation to look are allowed (T5) |
| 4J4 | a reading stands on a material image of the rune. **Rune of the day, ✦, Mirror and Lantern have no image** (H77, H104, H101, H119). A spread has no image either: a rune may only be what it is itself, light or flame for Kenaz (H160, H168, H236) |
| 4J5 | a heavy rune (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) without comfort — no softening, promise or false hope; what remains, and that it is not an end where the owner's rune description says so, is allowed (T3). Test: does the sentence give the loss a meaning or promise a better end? Yes → comfort |
| 4J6 | Rúnar's voice: factual, calm, without clichés |
| 4J7 | Icelandic written in Icelandic and verified with tools (Greynir, corpus) |
| 4J8 | a rune definition is not a defect — where and how to use it is decided for each place of the reading separately (T4, direction). Today: sentence 2 names the rune inside the story; there is no definition in the reading (H116, H127) |
| 4J9 | no therapy vocabulary |
| 4J10 | never everything at once: what the person did not open stays visible as a possibility |
| 4J11 | **a point yes, a verdict about life no** (T9, D 2026-12-05 (12)): a point ties together what became visible in the image; a verdict decides what is, will be or must be done in the reader's life. Test: can the sentence be said without knowing anything about the reader's life? Yes → point |
| 4J12 | **no statement of when something happened or how long it lasts** (years, months, last year, yesterday), in no text, not only in the image. An open *„for a while“* is allowed, and a word of time that carries the rune itself (Jera). Why: the model turns it into a claim about the reader's past, and a reader for whom it is different falls out of the text (H76, H161) |
| 4J13 | **no invented history of people**, especially family history (sisters who do not speak to each other; who died). A small act in the present is allowed (a boy gives his sister a biscuit, H109), otherwise vaguely: someone, two people (H161) |
| 4J14 | **no modern technology for now**, in any text; the situations are nevertheless of today (H79, H130, D 2026-12-02 (5)) |
From v2 stays the ban on claiming anything about the reader (NO COLD READING). The other bans and suspicious words (S01–S15 in `docs/kostra/KOSTRA.md`) are valid until we check them (42); a defect is solved first by the input, not by a ban (H18, H74).
Welcome lines and the "Where to start" window in today's app stay in first person for now; readings and all content texts never speak in first person (H156, H170). Such a text may speak as Rúnar, but it tells the same story as the cards: Rúnar helps the person see themselves as in a mirror (the Mirror) and carries the light (Lantern 1 and 2); when V4 reaches the app, the guide "How it works" is rewritten to tell the circle (H171). The figure „X does not Y; it only Z“ is allowed: only the same structure repeated in all texts is a problem, and a denial that comforts a heavy rune (H74, 4J5).
- **Which row wins**: A rule for every text (the core 4J, the rules T marked "all", and the card of Rúnar where it speaks of every text) holds in every layer. A row about one layer may forbid more, and then it holds. It may allow more only as an exception the owner has approved. A proposal changes nothing until he approves it. Where two rules for every text say the same, an exception written in one holds for both. When two rows of the same rank disagree, neither wins: the owner is asked. (H371) 🔶 proposal · V-201

## How we work
- **One conclusion in one place** (H347): for each thing one short, clear output that says where we ended, with a way back to the talk it came from; it does not depend on what a session remembers. First try: [the writer’s sheet for Kenaz](../2026-12-19-kontrola-systemu/list-kenaz-single.md), proposal.
- **The image is checked before a reading** (H348): against the sphere and both sides of the tension, and new images are made, not only old ones reused. How the check works is a proposal in [the system-check lab §13](../2026-12-19-kontrola-systemu/README.md).
- **Images point to what happens in the reader** (H349), not in somebody else. Who may appear and how is open; measurements in [the system-check lab §14](../2026-12-19-kontrola-systemu/README.md).
- **A definition comes with its output** (H341, H369, H370): a writer who knows nothing else writes from it, a blind reader reads, and the wording sorts texts the owner already judged; the result goes into `kostra/zkousky-v4.json` and is seen in the column *tried* of the page of layers. One changed word and it is tried again. The owner sees under the same number what comes out and what it rejects; `ano.py` records no yes without that. **Nothing from a cut output** (H366): a card, a rule or a rune entry is read whole before anything is claimed or proposed from it; whoever has only a part says so. The full rows of one layer: `node scripts/utils/vrstvy_v4.js "Lantern 2"`.
- **Order first, no rebuild** (H250): put what is already written into one core per rune, Kenaz first, from the upper layers down, so that anyone who opens it knows how each piece is made (life rune, rune of the day, reading, spreads, Mirror, Lantern) and what each rule came from. A change to one part starts from what is recorded, not from zero.
- **Every sentence traceable** (H251, H252): for every written sentence it must be easy to find how it read, when, who came up with it and how each change shows in the text, with the best one and the definition on top (H251). A sentence by anyone is done only once it passes a test against the definition of its part; definitions must not drift apart unnoticed (H252).
- **Definitions** (H253): a definition states how it should be and changes very rarely; a draft that misses it is told what stands in the way and worked on further; the steps form a hierarchy so none is skipped, and the model gets no sample sentence or counter-example (H253).
- **One primary definition per part** (H254): everything else about it is history. When the owner or Gemini says something different, say how it is written now before anything changes; it changes only for a better idea, recorded with when, who and why. The same for every part.
- **His sentence is a view, not a definition** (H255): check it like an idea from Gemini (how it is written now, what it changes in a finished text, strong and weak points); only his yes to a definition changes it. No other extreme either: the cards are the definitions, nothing is redone from scratch (H256).
- **Every part keeps its path** (H258): each step with date, who brought it and why, newest on top; a Gemini talk is answered and compared with the last step. A remark about one spot changes that spot only.
- **Above each path, its definition** with its own path; what moved a step matters more than who (H259). V4 takes from v2 what worked and stays open.
- **What it says, apart from how it sounds** (H260): a definition path holds only what the part says; shapes and the rune name are kept apart. Full paths are built mainly for the basic runes that make the model.
- **Waiting ideas** (H271): a good one that fits a rune is worked in; one outside what we want in Rúnar is removed; one that fits another rune goes to that rune’s record and waits. Ideas lying outside the cards are sorted the same way, one source at a time.
- No API; judges = subagents without context, following `docs/postup-agenti.md` (memory `naklady-testovani`). Before a proposal `node scripts/utils/uz_vime.js`;
  the owner's words are read whole in the transcript (`node scripts/utils/najdi_v_konverzacich.js`), not in another session's summary.
- Image: [`system-obrazu.md`](system-obrazu.md) (procedure) + [`docs/postup-obraz.md`](../../postup-obraz.md) (sentence rules); machine `scripts/verify_obrazy_navrh.js`.
- v2 defects found in the lab are not fixed in v2 (memory `v4-vady-v2-predat-tune`).
- **The v2 skeleton** (`docs/kostra/`) is connected to production code; V4 is not in the code, so they stay separate. When V4 goes to production, it becomes the new version of the skeleton.
  The tree skeleton (`docs/strom/kostra-strom.md`, CODE-tree) is a third, separate one; it connects to V4 only by a link in the Map section.

## On the table
What is being worked on now and has no card yet (at most 10 rows; if the concept survives, it gets a card; if not, the row disappears).
| what | where | who |
|---|---|---|
| **core of how a reading is built** — every rule for every part of a reading (image, sentences 1–4, ✦, Mirror, Lanterns, question, rune of the day) as one row in `kostra/pravidla-textu.json` with all its names and sources; cards show the structure, procedures the order, labs the history (H191, H195); first Kenaz as the finished pattern rune down to one reading the owner approves, then the rows and the other runes, starting from what already runs in the app (H197, H198, H200, H201); the state of every rune is built by the machine, `docs/kostra/stav-run.md` (H203) | [lab](../2026-12-19-jadro-cteni/README.md) | Rúnar V4 (CODE-v4) |
| **rune encyclopedia** — the entry of each rune as the source of truth for the life rune, the reading, the Lantern, spreads and the 1:1 reading, only EN and IS; the first entry is Tiwaz, the second Isa (the first in the new structure: meaning without images, anchored words, life situations, images separately, tempo, safeguards). Rune by rune; Isa "Meaning without images" approved (H174); Kenaz founded 2026-12-17 as the complete pattern with the one image store and full history (H176, H179), `docs/runy/kenaz.md` | entries `docs/runy/kenaz.md` (the complete pattern), `docs/runy/tiwaz.md` (life-rune texts), `docs/runy/isa.md` · procedure `docs/postup-zivotni-runa.md` | Rúnar V4 (CODE-v4) |
| **whole-Rúnar skeleton** — rebuild done 2026-12-16; what it left open is in section 3 of [the report](../2026-12-15-kostra-runara/ZPRAVA.md) | [report](../2026-12-15-kostra-runara/ZPRAVA.md) · [plan](../2026-12-15-kostra-runara/README.md) | CODE-tune |
| **open fan** (formerly hidden concepts) — a word in the text that, when tapped, shows 2–3 places in life where the same meaning holds; written in advance, without a model call. The owner's idea (H164). Direction (H184): it hangs on the meaning of the reading, not on a word, ribs drawn from a larger supply; for now only content (life situations in an entry linked to their M, Kenaz first); the tap in the app after the V4 single reading works | [working sheet](../2026-12-14-encyklopedie-run/zivotni-runa.md) section 20 · `docs/zasobnik.md` no. 2 | Rúnar V4 (CODE-v4) |
| **Gemini × V4 summary** — every Gemini conversation on V4 read and merged into one proposal: what the circle gains, his strong and weak points, one store of his texts without duplicates; waits for the owner | [lab](../2026-12-17-gemini-v4-souhrn/README.md) | Rúnar V4 (CODE-v4) |

## Open across cards
Open questions live in the cards (section „Gaps and open“) under their numbers; here only those that belong to no card. Closed numbers
and why: git history of the skeleton until 2026-12-13 (section 8).
| # | open | from |
|---|---|---|
| 4, 5 | sorting V4 source material into `docs/v4/` and a template for outside inputs (partly solved by the split into cards 2026-12-13) | `konzultace/sfery-2026-11-27-rozbor.md` |
| 42 | **audit of bans** (Runar-read): the owner decided T2, T3, T5, T9 (core 4J2, 4J3, 4J5, 4J11) and T4 as a direction (4J8); remaining: 4J4, 4J9 and 4M stand on Gemini, not measured; T11 — go through all word bans and check whether the input solves the defect | [audit of bans](../2026-12-05-zakazy-audit/README.md), D 2026-12-05 (10) |
| 72 | **voice:** in v2 Rúnar reads the reading aloud (ElevenLabs, candle); ✦ does not go into voice, the life rune has no voice. In V4 he reads aloud the reading, the Mirror and Lantern 1; Lantern 2 is silence (H372). Open: the rune of the day, and the price: fixed texts yes, generated ones are counted first (`kostra/rozhrani-v4.md`, open 3) | `RUNAR_PRICING.md`, `v2/runar-svicka.js` |
| 73 | **visitor without an account:** in v2 they see the Collection and the life rune calculation, and a reading after the draw is stopped by a call to register; what of the V4 circle they will see (rune of the day?), nobody has said | CLAUDE.md `Gating`, card [✦](kostra-v4/myslenka.md) |
| 74 | **tree of life:** today it grows from area, time and seeking, which V4 does not have; the owner expects it to change completely (only an estimate, H31). The tree skeleton (CODE-tree) has candidates for what to feed it with | `docs/strom/kostra-strom.md` |

## Map — where things are (the only place)
What the map and the cards say is valid. The Map says **where details and source material lie**, so they can be found and used when needed (H83). A new lab document without a row
here does not pass a commit. State: ✅ in use · 📦 **older, unchecked source material** · ❓ unsorted.
**How to handle 📦** (H86): take nothing from it blindly. Check each piece first against the card and the rune description; what passes, rewrite into the card; then move the old document straight to
`docs/archive/v4/`, so it does not get in the way. Neither the map nor the cards link to the archive (the machine checks).

| part | where | what is in it | state |
|---|---|---|---|
| why the project slows down and what to do (owner 2026-12-24) | [remedy](../2026-12-19-kontrola-systemu/naprava.md) · [measurement](../2026-12-24-proc-to-brzdi/README.md) | approved (H245): six sentences, one week with less added text (measured 2027-01-01), then the rows one single reading needs and a test reading · step by step with a receipt after every write (H246) · the check of the owner's yes built (H247) | ✅ approved (H245) |
| inventory: what of everything marked valid is really the owner's | [lab](../2026-12-24-inventura-v4/README.md) | 230 rows of the cards, the text rules and the card of Rúnar, each checked against the owner's recorded words; closed 2027-01-01, every contradiction with its result in the lab | 📦 |
| where a rule ends (comfort and other contested lines) | [lab](../2026-12-17-hranice-pravidel/README.md) | what comfort is, judged by what a sentence does to the weight of the rune, not by its form; the Isa sentence "is not failure" analysed; where rules were overstretched; a template for every contested rule in kostra/pravidla-textu.json (H186); a rune is defined by what it is, never by what it is not, and the Isa entry gets one clean block: is, is not, one strong image, other examples (H190); no thing is boxed to a rune, how it is described decides (under the ice a lake, not a river); the entry form holds for every rune, and where a rune names no thing its one strong image has to be found; the owner's verdicts tried as a test set (H194); the Blank rune's strong image is searched for, not left open: an empty page where something would be written; a definition sentence such as 'its time has not come' belongs to static texts about the rune, not to the image or the sentences of a reading (H196) | ❓ waits for the owner |
| trials of the definitions | [lab](../2027-01-01-zkousky-definic/README.md) | what a writer makes from the wording alone, and how the wording sorts texts the owner already judged (H370); the numbers in `kostra/zkousky-v4.json` | open: Lantern 1 |
| core of how a reading is built | [lab](../2026-12-19-jadro-cteni/README.md) | where every rule for a reading was written, ten contradictions, why it keeps going round, every step of Kenaz since 2026-12-19 | 📦 what is valid is in the cards |
| everything Gemini said about V4 | [summary](../2026-12-17-gemini-v4-souhrn/README.md) · podklad in the same folder | every Gemini conversation on V4 merged: what the circle gains, strong and weak points, one store of his texts without duplicates, 6 questions for the owner | 📦 nothing in it is approved |
| sources by kind of work | [lab](../2026-12-16-zdroje-podle-prace/README.md) | where writers really draw from (measured on three fresh agents) and the source package built from it (H172) | ✅ |
| rebuild into the whole-Rúnar skeleton | [plan](../2026-12-15-kostra-runara/README.md) | why (measurement), target structure, steps K0–K11 of the night run 2026-12-15 | ✅ |
| circle | [`kruh-rozbor.md`](podklady/kruh-rozbor.md) | the owner's messages O1–O9 against the skeleton, clash of forces, one step further, **check of the whole circle (section 18)** | ✅ |
| **the whole chain from the rune of the day to Lantern 2** | [`retezec-gemini.md`](podklady/retezec-gemini.md) | the chain from 2026-12-10 and 11 (what is valid is in the cards), errors and fixes, samples Gebo and Kenaz, anchor point, patterns, shift, map of 68 spheres (replaced: a rune starts with three, H120) | 📦 |
| Mirror and Lantern | [`zrcadlo-lucerna.md`](podklady/zrcadlo-lucerna.md) | task, pattern, what the owner said and what only Gemini said, sample on S2 | 📦 an older step, only what is in the chain is valid |
| what we want from a reading | [`zrcadleni-psychologie.md`](podklady/zrcadleni-psychologie.md) | psychology of mirroring (Gemini 2026-12-09): planes of reflection, three layers of depth, limits against manipulation; an opinion on each proposal | 📦 the research in sections 7 and 9 is valid, the rest was replaced by the chain |
| journal and week | [week summary](../2026-11-19-souhrn-tydne/README.md) · BACKLOG `Deník runy dne`, `Souhrn týdne` | first samples of the summary, what of the journal already runs | 📦 |
| Kenaz analysed | [`kenaz-rozbor.md`](../2026-12-01-kenaz-sfery/kenaz-rozbor.md) · [`kenaz-skladacka.md`](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) · [`kenaz-vety-navrh.md`](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) · [`kenaz-obrazy-ze-skladacky.md`](../2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md) · [`napeti-slepe-2026-12-17.md`](../2026-12-01-kenaz-sfery/napeti-slepe-2026-12-17.md) | cores, layers, shadows and method · spheres and questions · **sources of sentences, the tension of each sphere, a pattern of what we want from each sentence** · images · tensions assigned to a rune blind | 📦 replaced by the entry `docs/runy/kenaz.md` |
| Kenaz in production | [`README.md`](../2026-12-01-kenaz-sfery/README.md) · [`obrazy-navrh.json`](../2026-12-01-kenaz-sfery/obrazy-navrh.json) · [`sfery-data.json`](../2026-12-01-kenaz-sfery/sfery-data.json) | test P22, images and steering of spheres S1–S3 | 📦 the app has other texts since |
| rune of the day | [`runa-dne.md`](podklady/runa-dne.md) (section 0 = rules for selection, with a source) | source material for the card [rune of the day](kostra-v4/runa-dne.md); sentences from the tension of a sphere for Kenaz; older proposals | ✅ source material |
| rune of the day, older lab | [lab 2026-11-14](../2026-11-14-runa-dne/README.md) | the library that runs in the app today | 📦 |
| human situations | [`knihovna/lidske-situace.md`](knihovna/lidske-situace.md) | **archetypes of situations** backed by the rune descriptions; Kenaz has one for each sphere | ✅ sorted 2026-12-06 |
| why a person recognises themselves | [`proc-se-clovek-pozna.md`](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md) · [`zasady-pusobeni.md`](podklady/zasady-pusobeni.md) | five marks of an image, research · how Rúnar should come across | 📦 |
| tension of 25 runes | [`napeti/README.md`](../2026-11-09-v2-vyklad-z-v3/napeti/README.md) · [`obrazy-77-pro-gpt.md`](../2026-11-09-v2-vyklad-z-v3/napeti/obrazy-77-pro-gpt.md) | mechanism and **the tension of each rune in one sentence**, 77 images | 📦 for the spheres of other runes |
| rune meanings | [`moderni-vyznamy-25-zdroj.md`](../2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md) · [`zdroj-gpt-2026-11-02-az-04.md`](../2026-10-23-v3-charakter/zdroj-gpt-2026-11-02-az-04.md) · [`cesty-25-run-v2.md`](../2026-11-23-kostra-cteni/cesty-25-run-v2.md) · [`inventura-aspekty-sfery.md`](podklady/inventura-aspekty-sfery.md) | today's meanings and shadows · readings with a question · paths · rune pages in the v2 bank | 📦 |
| sphere check | [`2026-12-08-sfery-kontrola`](../2026-12-08-sfery-kontrola/README.md) | spheres against the original conversations: count, names, who chooses; why eight and how to get to three · [`kenaz-tri-sfery.md`](../2026-12-08-sfery-kontrola/kenaz-tri-sfery.md): tension, rune of the day, findings for the Mirror | ✅ spheres, 🔶 wording |
| spheres and layers | [`knihovna/sfery-vrstvy.json`](knihovna/sfery-vrstvy.json) | Hagalaz, Isa, Raidho, Gebo, **Kenaz** (6 forces, 7 spheres), Jera and Othila (one sphere) | 🔶 |
| image | [`system-obrazu.md`](system-obrazu.md) · `docs/postup-obraz.md` · [`pruchod-chata.md`](podklady/pruchod-chata.md) | how it is made · sentence rules · one image all the way | ✅ |
| images and grades | [`knihovna/README.md`](knihovna/README.md) · [`obrazy-navrh.json`](knihovna/obrazy-navrh.json) · [`obrazy.json`](knihovna/obrazy.json) · [`pochvalene-obrazy.json`](knihovna/pochvalene-obrazy.json) · [`prehled.md`](knihovna/prehled.md) · [`navrh-prepracovani.md`](knihovna/navrh-prepracovani.md) · [`vety-zkouska.json`](knihovna/vety-zkouska.json) (blind reading of the story sentences in the app) | proposals, a bank with grades, what the owner praised; the rejected ones in `stare/` | ✅ grades and praised images · 📦 the rest; for Kenaz the store of images is its entry |
| what the owner praises in images | [`krok43-obrazy-dnesni-doba.md`](../2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md) · [`rozbor-pochvalenych-cteni.md`](../2026-11-09-v2-vyklad-z-v3/napeti/rozbor-pochvalenych-cteni.md) · [`cil-a-vzory.md`](../2026-10-23-v3-charakter/cil-a-vzory.md) · [truthfulness of images](../2026-12-02-pravdivost-obrazu/README.md) | the present day, praised readings, model sentences, what in the bank is not true | 📦 |
| sentences 2–4 | [`pokracovani-obrazu.md`](podklady/pokracovani-obrazu.md) | one image, several continuations | 📦 for testing |
| emotions | [`emoce.md`](podklady/emoce.md) · [`emoce-ve-cteni-resers.md`](podklady/emoce-ve-cteni-resers.md) | a set of emotions, where they land in a reading | 📦 only after the reading without emotions |
| how the model behaves | [`pro-gpt-gemini.md`](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) ([README](../2026-11-27-jak-model-pracuje/README.md)) · [`co-pridava-model.md`](podklady/co-pridava-model.md) · [reading breakdown](../2026-12-04-rozklad-ca12831e/README.md) · [analysis of reports](../2026-12-01-rozbor-hlaseni/README.md) | what it does with the input, what it adds by itself, kinds of defects | ✅ |
| bans | [audit of bans](../2026-12-05-zakazy-audit/README.md) | what keeps Rúnar from speaking better | ✅ open 42 |
| tests | [`plan-testu.md`](podklady/plan-testu.md) · section 7 · [`test-zameny/`](podklady/testy/test-zameny/README.md) | order, and what each one decides; done, the next step of a test is in the card of measuring | 📦 |
| v2 × V4 | [`v4-v2-mapa.md`](podklady/v4-v2-mapa.md) · [`v2-v4-rozbor.md`](podklady/v2-v4-rozbor.md) | what we already have in v2 under another name | 📦 for the move into code |
| spreads | [spreads lab](../2026-12-06-vyklady-myslenka/README.md) | section 0: order of the trials; sections 1–16 history (conclusions and ✦ in v2, kinds of spread, proposal G — ⛔ against H103) | 📦 |
| blind reader and judge agents | `docs/slepy-ctenar.md` · `docs/postup-agenti.md` | a fixed instruction and patterns for blind reading of V4 sentences · how to build and test a judge agent (CODE-read) | ✅ |
| tree of life in V4 | `docs/strom/kostra-strom.md` | tree skeleton (CODE-tree): what of the tree survives the move to V4, what to feed the axes with | 🔶 CODE-tree proposal |
| skeleton structure | [`kostra-stavba-navrh.md`](podklady/kostra-stavba-navrh.md) | why the skeleton is a map and cards, research, Gemini's critique, variants | ✅ done 2026-12-13 |
| rune encyclopedia | entries `docs/runy/kenaz.md` (the complete pattern), `docs/runy/tiwaz.md` (life-rune texts) and `docs/runy/isa.md` · procedure `docs/postup-zivotni-runa.md` · [life rune working sheet](../2026-12-14-encyklopedie-run/zivotni-runa.md) (history of the work, rejected attempts) · [encyclopedia lab](../2026-12-14-encyklopedie-run/README.md) · [older proposal](../2026-12-14-encyklopedie-run/navrh-encyklopedie.md) · [handover](../2026-12-14-encyklopedie-run/PREDANI.md) · [IS rune poems](../2026-12-14-encyklopedie-run/runove-basne-is.md) | entry: what is valid about the rune · procedure: how the entry and the texts are made · sheet: how we got there · lab, older proposal, handover and poems: material from 2026-12-14 that the entry and the procedure replaced (entry proposal A–N, the Descent into the rune, three variants of the path) | ✅ procedure and the approved sections of the entries (Kenaz is the pattern) · 📦 the rest |
| conversations with Gemini and GPT | [`konzultace/README.md`](konzultace/README.md) | index: topic and where it is worked out | ✅ |
| cancelled and superseded | `docs/archive/v4/` | silent assumption · rune of the day sections 2–9 · 25 rune-of-the-day sentences · text for GPT and Gemini from 2026-11-27 | ❌ do not take |
| origin of rules | [`kostra-v4-historie.md`](kostra-v4-historie.md) · [`kostra-v4-zdroje.json`](kostra-v4-zdroje.json) · [`kostra-v4-ano.json`](kostra-v4-ano.json) (which valid card lines have the owner's yes; a new or changed line needs it) · [`owner-slova-gemini.json`](konzultace/owner-slova-gemini.json) · [`README.md`](README.md) · [`podklady/README.md`](podklady/README.md) | the owner's words verbatim, type and verification · entry into the folder · entry into the working files | ✅ |

**❓ Unsorted — go through when that part is worked on** (nothing is deleted):
| what | why it hangs | when to go through |
|---|---|---|
| steps 1–47 of the V3 lab ([`v3-k-ledu.md`](../2026-10-23-v3-charakter/v3-k-ledu.md)) | for V4 only what is in the Map above was extracted; the other side of the rune (steps 39–41) and the reader's position (step 44) belong to sentences 2–4 | before the test of sentences 2–4 |
| the v2-from-V3 lab ([README](../2026-11-09-v2-vyklad-z-v3/README.md)), swapping the setting in the image ([`obrazy-jadro-a-prostredi.md`](../2026-11-09-v2-vyklad-z-v3/obrazy-jadro-a-prostredi.md)) | the core of the image stays, the place changes; on 2026-12-07 the owner added swapping one element (`system-obrazu.md` section 9) | when Kenaz's images are approved |
