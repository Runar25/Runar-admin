# Procedure: rune entry and life-rune texts (portrait and pages)
Converted from Czech to English on 2026-12-16 (owner, H169); meaning unchanged.

**This file alone owns:** how an encyclopedia entry and the life-rune texts are made for a rune, so that any session does the same
work. What holds about the life rune is owned by the card `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md`; the complete pattern of an entry is
`docs/runy/kenaz.md` (H176, H179), the model of the life-rune texts is `docs/runy/tiwaz.md` sections 7 and 8; rejected attempts and analyses are in the work sheet `docs/eval/2026-12-14-encyklopedie-run/zivotni-runa.md`.
*Changelog: 2026-12-14 founded (Rúnar V4) after the owner said that whatever we approve, you know how you made it, and every session should be able
to do the same work as you; this holds everywhere and for everyone. Rewritten clean the same day: gone is the search for breadth in further sources
(owner: these further poems and so on only make it harder for us), breadth comes from the rune's meaning (owner on the new set of pages: the right way).
2026-12-15: first person and the "landscape" frame gone, meaning without images before images, fixed point and turn, entry only in EN and IS (owner, H156–H158); the EN and IS files are founded
together (owner, DECISIONS 2026-12-15 (3)); the whole core mandatory and the blind reader before the owner (H161).
2026-12-31 (Rúnar V4, batch check of the documents, H343): stale pointers corrected (model entry, section numbers, rules file, record of tries, the
binding sentence, the length of the portrait, the Isa example).*

**Step state:** ✅ stands on the owner's word · 🔶 proposal (tried only on Tiwaz, the owner has not seen the result or has not decided).

## 1. What it is for ✅
Owner: it is the life rune; whether one wants it or not, a person is meant to find themselves in it or not, and that is how it should be. The texts therefore describe the rune
so that a person can hold it up to themselves — and at the same time they do not tell them what they are like (core 4J2; ban from 2026-09-27, the text is about the rune, not about the person's
nature).
The owner specified: that a person recognises themselves in the text is not wrong; equally, they need not recognise themselves — some things will fit and some will not. From this, for writing:
1. The text does not try for a match; it writes the rune sharply, not so that it fits everyone.
2. 🔶 **Unflattering sides stay** (where the rune goes too far, where it gets stuck). People mainly accept favourable traits; a set made only of pleasant
   sides would fit everyone, and that is the mechanics of a horoscope (verification: the life-rune work sheet, section 16).
3. 🔶 **No two-headed sentences** ("sometimes like this, sometimes the opposite").
4. "Does it fit?" is not a measure of quality (`RUNAR_DESIGN.md`, `Rúnarův rejstřík`).

## 2. Before I start
1. Read the English Collection text of the rune (`UI_TEXT.en.coll_rune`; the package "rune entry" holds it) and write its main axis in one sentence. The Czech descriptions are not a source (H393).
2. Read the analyses of the rune that the owner brought (index `docs/eval/2026-11-26-v4-sfery/konzultace/README.md`). The thought is taken from them,
   not the language: therapy vocabulary, exercises and advice are not taken over (4J9, 4J3).
3. Read the life-rune card and the rules for every text (`kostra/pravidla-textu.json`). Everything there applies to the life rune, including what holds
   for images too: no time reference (T09), no invented history of people (T10), no technology (T11).
4. Look into `docs/zasobnik.md` to see whether something that fits is waiting there.
5. Found the entry `docs/runy/<runa>.md` in the structure of the Isa entry (section 9), **in English**, and in the same commit an empty
   `docs/runy/<runa>.is.md` with the same headings (model `docs/runy/isa.is.md`); the Icelandic text is written into it once the owner approves the English.

## 2a. Meaning without images first ✅ direction
Owner 2026-12-15: ripening is only what is part of the image, if we want to use it, but not the definition · the rest must come from life
situations, otherwise we offer nothing new.
1. **Meaning** says what happens in life, without the arrow, the ice or the sowing. Test: can that sentence be said about a quarrel, work or a house without the rune's image being heard?
2. **The image** comes only when the text is written. A rune has several and none of them is its definition.
3. **A word never stands alone** (owner: they always need to be clearly anchored): what it means here · where it is used · what it must not be confused with.
4. **A shared word** (waiting, growth, silence) is set apart, in one sentence, from the runes that have it too (Isa × Jera, the owner: in Isa everything stops,
   in Jera everything changes, only it cannot be seen).

## 3. Breadth: eight questions to the rune's meaning ✅ direction · 🔶 questions
Breadth does not come from further sources but from the rune's meaning. Eight questions are put to the meaning; the answers are written into the entry, each into the section it belongs to (section 9).
| # | question | for Tiwaz |
|---|---|---|
| 1 | what the rune is | arrow: a direction that costs something |
| 2 | what it can be mistaken for and how it differs from that | firmness is not hardness |
| 3 | what it looks like when it does not act (🔶 for a rune that never acts: what it does when nothing is happening) | a quiet boundary |
| 4 | what it gives up | the last word, the win, the applause |
| 5 | where it goes when there is too much of it | rigidity, a ledger, a case against someone, a locked door |
| 6 | what happens when it is missing or gets stuck | an arrow that does not fly |
| 7 | what it is among its neighbours | between the sun and the birch |
| 8 | the rune's question | from the owner's description |
1. **Only a question to which the rune has its own answer gets a page.** Neither the number nor the order of pages is fixed.
2. **Two pages must not say the same thing** (owner: yes, axes): each stands on a different answer.
3. An answer that goes beyond the owner's description is marked with its origin in the entry.

## 4. Portrait (the first text) ✅ according to Tiwaz
**In the first wave the life rune is this portrait and nothing more** (owner 2027-01-02, H399): five short paragraphs, 100 to 130 words, from the whole first sheet of the rune. Model: `docs/runy/hagalaz.md` section 14.5. Sections 4a to 4c wait for a later wave.
1. **The subject is the rune.** It is described like a character: what it is, what it needs, what it gives up, where it goes too far, what remains in it.
2. **The whole in brief:** each thought of the owner's description gets one or two sentences, none is exhausted.
3. **Content from the owner's description.** Myth is allowed even if it is not in the description (for Isa the owner wanted it, H162; then section 4b applies) — it is heard in the portrait and in at most one other part that stands wholly on it (for Tiwaz "the price", owner 2026-12-15), nowhere else (the owner: they
   must be rewritten so that it is no longer a hand at all).
4. Length according to Tiwaz: five short paragraphs, around 125 words (`docs/runy/tiwaz.md` section 7.1). The working language is English.
5. ✅ **Fixed point** (owner: as soon as a reading has a fixed point it can move around, a good reading arises): one thing everyone can picture.
6. 🔶 **Turn:** one sentence about that thing that the reader would not say about it themselves (arrow: choosing one direction means letting the others be). Without it, it is a textbook —
   Isa had a fixed point and the owner still rejected it as typical. Analysis: work sheet section 18.2.

## 4a. Two forms of the same: definition and reading ✅ direction · 🔶 how
Owner 2026-12-14: each sentence on its own is an excellent definition, but in the life rune it must flow better when it is read or listened to ·
to Gemini: he likes the sentences as definitions we draw from for other texts, but as a life-rune reading it is not very fluent … it is rather
about choosing how it should speak.
1. **Definition** (entry, approved definitions): precise sentences about the rune; all layers draw from them. They may be dense.
2. **Reading** (entry, life-rune texts): the same content written so that it reads and listens well. The content does not change, the speech does.
3. 🔶 What makes a text pleasant to listen to (tried only on the portrait of Isa, the owner has not seen it): sentence follows on from sentence · at most one sentence
   built "it is not X, it is Y" per paragraph · action in time or in a place, not only assertion · a paragraph in one breath · read aloud
   before the owner sees it.
4. ✅ **Who speaks:** Rúnar describes in the third person, never speaks for himself (owner 2026-12-15: Rúnar will never speak in the first person to the
   reader; he describes, H156, H157). The flowing narration tried on Isa does not go into the life rune; it waits in `docs/zasobnik.md`.
5. 🔶 **Three ways of speaking about the rune,** alternating by part: portrait (the rune itself) · story · moment (an ordinary day).
   ❌ No story with the history of specific people (owner 2026-12-15: the story is bad — two sisters? why?, H161). A story from myth, yes: section 4b.

## 4b. Second part: a story following Tiwaz's "price" ✅ model · 🔶 recipe
Owner 2026-12-15: the Tiwaz version with the wolf and Týr sounded good; try to do something similar for ISA (H162). The recipe is read off one
approved text and **is not enough on its own**: the owner rejected two Isa stories made by it (neither of them, H163; work sheet section 18.7).
1. **A story in which something is at stake,** from myth, not invented about people (4J13). It is chosen by meaning: the story **is** one of the principles of the entry
   (section 2), it does not illustrate the rune's name. For Isa not "somewhere there is ice", but "pushing harder changes nothing, or damages the thing it meant to free" (Isa M2).
2. **Verify in the original text** and write into the backstage of the entry where it stands and that the link to the rune is ours. In the text the source is not named.
3. **Scene** in two or three sentences · **impact** in two short ones (*The binding held. The hand was gone.*).
4. **What is overlooked in the story** (the price was known in advance · the wolf did not lack strength, the strength itself tightened the ribbon). Without this sentence it is a retelling.
5. **The end returns to a thing from the scene** (hand, pulling, spring) and stays open; for a heavy rune without comfort. Around 90 words.
6. ⚠ The ending "it does not ask about X, it asks about Y" is good once. Across runes it must vary, otherwise a template arises (blind reader's note).

## 4c. Structure of the whole reading after the six-part Tiwaz ✅ model · 🔶 marks
Owner 2026-12-15: the reading fits together; above all it is still the best (H164). The whole analysis, marks and weaknesses: work sheet section 19.
0. **Who is the main character?** Asked before anything else: the rune, or a thing or person from the scene? In the six-part Isa a boat took over and the
   owner rejected it (H173). A thing passes through one part only; a story is used only when it is the rune's own (Týr for Tiwaz). Without one, the rune itself is the
   subject and small things from life pass by in half a sentence. The text also says why this is a rune of **birth**.
0a. **The record of tries** (`docs/runy/<rune>.zkouseno.md`; section 13 of the entry only points there) holds every thought, image and text ever tried. The session reads the
   rows of the part it works on before the owner sees anything; a writing agent does not get it, its draft is checked against it (`zdroje.js --check`, H182). What
   stands there is not new; every new thought, image or rejected text is written there and nowhere else.
0aa. **Tune the accepted text, do not write a new one.** When the owner takes a text as a start, the next version changes named places in it and says which. A new text
   only after he drops the accepted one (H180). The first sentence is about this rune and nothing else: no other runes, no sentence about what it lacks.
   A blind reader finds errors; "no errors" is not "good".
0b. **Each sentence follows from the one before.** Test: shuffle the sentences; if nothing breaks, it is a list, not a thought. A word may repeat; the same sentence shape may not (H177).
0c. **A criticism is not a ban.** "Too much boat" does not mean no image; it means an image that belongs to the rune. Word counts do not judge a text.
1. **POINT:** a thing with at least three properties; each property is a piece of the meaning. Without three properties it will not carry the whole reading.
2. **The BREAK** is looked for before the text: an action that cannot be taken back, from the rune's description. If the description does not have one, the owner is told; nothing is invented quietly.
3. **The portrait has one DOOR for each further part** and does not give away the end of the break.
4. **Parts around the break:** before · break (scene, IMPACT, OVERLOOKED, RETURN) · between · DOUBLE · after. The break is told only once.
5. **The SUM** at the start of the last part names what each part brought.
6. **Check:** negation in at most a quarter of the sentences 🔶 (Tiwaz 20 of 46 is too much) · no part repeats the portrait verbatim · every part has something that can be seen.

## 5. Page (every further text)
0. 🔶 **A textbook page is not enough** (owner on Isa: the typical ISA everyone does): if anyone who knows the dictionary meaning could write it, it goes.
1. ✅ **It speaks about the rune itself and it is still the same rune** (owner: it should still be the same rune): the new view is tied to the portrait, it does not stand
   beside it as a curiosity.
2. ✅ **The source is not heard in the text** (owner: as soon as we start saying something about various poems, it is just Wikipedia). No "an old poem", "the Edda
   says", "scholars think", dates.
3. ✅ **Forbidden constructions:** "type", "people with this rune", "imprint", "where others…", "you are"; an instruction what a person should do; therapy vocabulary.
4. ✅ **Sentence test:** can it be said about the rune even if nobody had it as a life rune? No → a label, it goes.
5. ✅ **Heavy rune** (list in core 4J5): without comfort and without a virtue the rune would give the person.
6. ✅ **New sentences are allowed** (owner: we create, and we create new things too); in the proposal for the owner, what is not from his description is marked.
7. ✅ **Length** according to the approved texts: three to four short paragraphs, around 60–90 words.
8. 🔶 **Turns, does not lengthen:** a page adds a view after which the portrait reads differently; no sentence of the portrait is repeated verbatim.
9. 🔶 **Pages have different structures** (list, image, contrast); two similar ones do not stand next to each other.

## 6. Tension and ending
1. ✅ Owner: each further part should build up and bring something new, a different view; a person should want to see what comes next, until the end.
2. 🔶 The order goes from what can be seen on the rune, to what is hardest about it, and ends with where the rune leads. How this comes out for Tiwaz is
   in the entry (section 7); it is not verified.
3. ✅ **The rune's question stands only at the end** (owner: only at the end), from the owner's description, without time (the life-rune reading is permanent,
   `RUNAR_DECISIONS.md` 2026-09-27 (8)). 🔶 It closes the last page, it does not have its own.
   This holds only if the life rune carries a question at all (point 6, open).

4. ✅ **Pages have no ending of their own** (owner 2026-12-14: without it — no observation in the style of Lantern 2 after every page).
5. ❌ The shared frame "the landscape a person lives in" does not hold (owner 2026-12-15: this definition does not fit at all). Proposed definition of the life rune:
   work sheet section 18.3.
6. ❓ Whether the rune's question should be in the life rune at all, the owner does not know (hard to say, card q. 82).

## 7. Before the owner sees the text
0. Go through the rules for every text (`kostra/pravidla-textu.json`) point by point and run the blind reader, part B (`docs/slepy-ctenar.md`); `docs/postup-obraz.md` 3.8 requires this for every sample.
   Praise from Gemini is not evidence, it does not know our bans (it praised the story about the sisters).
1. Read each sentence on its own: does it make sense alone? Does it claim something about the reader? Is it an instruction? Does it comfort?
2. Lay the pages side by side and beside the portrait: is a thought or a motif repeated (for Tiwaz the hand)? It goes.
3. Show the owner **finished texts**, not a table of steps, and say what is verified and what is not (English by corpus, Icelandic, blind reader).

## 8. Icelandic 🔶
Only after the approved English form. It is written in Icelandic anew from the content, not by translating sentence by sentence, and checked with the tools in the order
from `CLAUDE.md` §2. **The Icelandic keeps the strength of the English** (owner 2026-12-17, H182): neither stronger nor softer. "Presses" must not become
"hurts", "burns low" must not become "is going out"; when Icelandic has no word of the same strength, the English is rewritten, not the Icelandic pushed.

## 9. The rune entry: what belongs in it and what does not ✅
Owner: everything is written into the encyclopedia and that is our source of truth · we do not want in it what is not valid; the first proposal must be clean.
0. ✅ **The entry is only in English and Icelandic** (owner 2026-12-15: the encyclopedia is strictly in EN and IS; `RUNAR_DECISIONS.md` 2026-12-15 (1) and (3)):
   two files founded together, `<runa>.md` and `<runa>.is.md`; no Czech content is made. Tiwaz and Isa are both in
   this form (H169).
1. Only what is valid is in the entry. 🔶 Structure after Isa: identity · meaning without images · spheres (as in Kenaz, section 3) · what the words mean and how the rune differs from similar ones · too much and missing ·
   life situations · images · texts by layer · approved definitions · beside other runes · tempo and voice · guardrails · backstage (H177). The record of tries and the
   contradictions found while building it live beside the entry in `<runa>.zkouseno.md` (H182, Kenaz first).
1a. ✅ **What the rune is comes first, always** (H190; for images the rule is T23 in `kostra/pravidla-textu.json`): in the entry too every
   definition starts with what happens; a "not" stands only after it, as a boundary of one line, and says an event, never a thing and never another rune's name (*"something keeps moving on unseen"*, not
   *"river"* or *"Jera"*). Things are not boxed to runes; how a thing is described decides (H194: under the ice of Isa a lake, not a river).
1b. ✅ **One strong image** (H190, H194): the rules are T15 and T22 in `kostra/pravidla-textu.json` (the rune's own thing once, showing what
   happens; Isa: a waterfall held as a wall of ice); the other meanings get other examples. Where the rune's keywords name no thing (11 of 25: Uruz, Ansuz, Gebo, Wunjo, Nauthiz,
   Perth, Algiz, Tiwaz, Mannaz, Othila, the Blank rune) the strong image is found, not given by the name. The Blank rune, which has no sign: its own thing is an empty place where something would be written (the owner's description, in English: "the page is open, and this time nothing is written on it"); proposal, `docs/eval/2026-12-17-hranice-pravidel/README.md` section 11.
   Why and how this was checked: `docs/eval/2026-12-17-hranice-pravidel/README.md` section 10.
2. **A rejected text does not belong in the entry** — it goes to the rune's record of tries (`docs/runy/<rune>.zkouseno.md`, section 4c point 0a).
   When a text falls, it is deleted from the entry in the same commit.
3. Every item has an origin (owner · source · our interpretation · unverified) and a state (approved · proposal · store).
4. **Backstage (sources)** is for 1:1 interpretation and for honesty: we do not pass off a new meaning as attested. Claims from memory or from Gemini are
   verified in the source text before they are written down (for Tiwaz two of three turned out differently). Life-rune pages are not written from the backstage.
5. Whatever contradictions in our docs the entry uncovers are written into its record of tries and not resolved quietly.

## 10. What the procedure has been tried on
1. **Tiwaz** (a rune with a myth): portrait and nine pages, the owner approved the wording as definitions. Model: `docs/runy/tiwaz.md`.
2. **Isa** (a heavy rune without a myth): eight questions gave seven texts, each on a different answer. Owner: the sentences are good as definitions, the portrait
   does not flow as a reading → section 4a. The textbook image (ice) the owner rejected as the whole text → section 2a and 4 point 6; since H190 and H194 ice is the one strong image, used once and shown doing what Isa does (a frozen waterfall, a lake frozen over, bubbles held in ice), and the other meanings get other examples; the new entry structure and portrait wait for the owner, the story he rejected.
3. **Three extra questions** (what it does with its own mistake · what happens when others lean on it · what its precision lies in) arose
   for Tiwaz; one carried over to Isa and the owner rejected the page made from it. They do not belong among the shared eight.
4. Blind reader: part B applies (sentences about people). It has no patterns of its own from the life rune yet (`docs/postup-agenti.md`: built from the owner's verdicts).

## 11. Links between runes for spreads 🔶 (recipe read off how Gemini builds them)
Owner 2026-12-14: interactions between runes will be useful for spreads; it is good to know how Gemini created them, so that we have the same or
a similar style. In the rune entry they belong to the store; they are our interpretations, not tradition.
1. **The rune before:** in one word what it gives, and in one sentence why that alone is not enough (*clarity alone changes nothing*).
2. **What our rune does with it:** one verb and an image of both runes at once (*the sun lights the path, Tiwaz steps out on it*).
3. **Name the shift "from … to …"** (*from insight to responsibility · from a firm axis to a safe space*).
4. **Dependence in both directions:** what the rune becomes without its neighbour (*Tiwaz without Berkana stiffens into cold severity; care without Tiwaz
   gives itself away without limits*). So the neighbour keeps the rune from falling into its own shadow.
5. **Other kinds of link** (for Kenaz and Hagalaz): friction (opposite force), scale (the same principle at a different size), balancing (a rune that
   prevents overheating). Always one sentence.
6. A wider row of four runes as a development (*Algiz → Sowilo → Tiwaz → Berkana*) is already a very loose interpretation; take it with care.
