# Procedure: how an image for the bank is made (the one place where the order of steps stands)
Converted from Czech to English on 2026-12-16 (owner, H169); meaning unchanged.

Owns: **the order of steps and tests** when writing or rewriting an image for `RUNE_IMAGES`. The rules themselves are the rows T14 and on of `kostra/pravidla-textu.json`
(H191). The steps below still name sections of `RUNAR_DESIGN.md` (`Obraz — dvě síta`, `Typ obrazu`, `Délka a tvar obrazu`, `Hlas a styl`): they are
the origin, not a source. Where a row says the same, the row wins, and a writer working from the source package does not open them. Not every rule of
those sections has been compared with the rows.
*Changelog: 2026-11-14 founded (CODE-read). The owner asked why we were making them badly and how we should make them better, whether it could
be done even better, and approved (point 15) one file with the procedure and a machine check. Reason: the rules lay in five places and nobody
had them in front of them when writing an image; analysis of causes → `docs/eval/2026-11-09-v2-vyklad-z-v3/audit-deje/pruchod-code-read.md` sections 4 and 7.*
*2026-12-19 (Rúnar V4): added the echo question (3.4 c) and the check of the whole bank by groups of neighbouring runes (3.9). Why: the owner's talk with
Gemini on how the meaning of a rune reaches a person showed that no step here measured what the listener is left with, and that images of close runes were
never read side by side. Source: `docs/eval/2026-11-26-v4-sfery/konzultace/zdroj-gemini-art-of-communication-2026-12-18.md`.*
*2026-12-19, later (Rúnar V4, H191): **what holds for an image now lives as rows T14 and on in `kostra/pravidla-textu.json`** — one wording per rule, with every
name it has gone by and every place it came from; the writer gets them from the source package (`scripts/utils/zdroje.js "image"`). This file owns the order
of steps and the tests. Where a sentence below says the same as a row, the row wins; the sentences below are cut down to pointers once the owner has read the rows.*

*2026-12-30 (Rúnar V4): the opening lines said the rules are owned by `RUNAR_DESIGN.md`, against the note of 2026-12-19; corrected.*

## 1. Before I write the image
1. **What the owner has already said about images of that rune** — `node scripts/utils/uz_vime.js <runa> obraz` and
   `docs/eval/2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md` section 1 (what he praised, what he rejected and why); **all praised images in one
   place:** `docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json` (since 2026-12-03, with kind and verified quotation). A praised image is
   not rewritten, a rejected one does not come back.
2. **The rune's mechanism in one sentence with a verb:** what happens in that side of the rune and between whom. The source is the rune
   entry `docs/runy/<rune>.md` (H393: no Czech description); but the image is not a transcription of one of its sentences into a landscape.
2b. **The neighbouring rune:** read the entry's table of what is too much and missing (section 5, *beside*) before choosing the light, the actor or the stage; an image that carries the neighbour's mechanism is the neighbour's image (2026-12-20: a summit lit by sun breaking through clouds was Sowilo, not Kenaz, though Kenaz's entry says so in section 5; the blind reader cannot see it, the writer must).
3. **Form according to the rune's meaning** (owner 2026-11-14: it depends on the meaning of the rune; surely it does not always have to be a thing): the actor is
   a person, an animal, a thing or an element — the one on whom the mechanism from point 2 is visible. `RUNAR_DESIGN.md` `Typ obrazu` says which form fits which side.
   Two forms the owner praises: a situation almost everyone has lived through · a physical law that IS the meaning ("a bridge stands only while both
   banks carry it" — the owner: very good, if it fits the rune).

## 2. While I write the image
1. One scene, one action, present tense; length per `RUNAR_DESIGN.md` `Délka a tvar obrazu` (for V4 point 5.2 below).
2. **Whoever acts in the image does what the rune means.** For Isa the action is the stopping; for runes with two sides (Gebo, Ehwaz) both act.
3. The second half of the sentence may show what is not in the frame ("…and nobody asked him to").
4. Present day and plausibility: nothing a person today cannot picture (the owner on a cow sold in autumn: almost nobody can
   picture such a thing … and above all it is not an interesting image at all).
   **The essence (owner 2026-11-15): the ACTIVITY is the problem, not the thing.** The cow is fine, he said, but why put into the image someone
   selling it at the market? — ask whether the reader knows that situation from their ordinary life, not whether the word is modern. An image can carry
   the rune and still tell the reader nothing; that is a defect, even if it passes the blind rune check.
   **Repeatedly rejected pattern: "I lend to a neighbour and after a while something comes back"** (owner 2026-11-15: he criticises these images all the
   time, but because they fit the rune they keep appearing). Instead, a situation that really happens in ordinary life — his example: I bring
   a plate of something to a shared dinner and leave with something else; the surprise may stay.
5. **A person has to earn their place in the image** (`RUNAR_DECISIONS.md` 2026-11-14 (6)); no claim about the reader's past or family.
6. Two sieves (`RUNAR_DESIGN.md` `Obraz — dvě síta`).
7. **The image is spoken by Rúnar** (owner 2026-11-16: all sentences should sound as if they came from Rúnar). Calmly, without naming the emotion and without
   claiming what the reader is like — on the sentence "You have typed the angry reply…" the owner asked how necessary it is to be so direct and compare it to a
   person being angry, and whether it could not be said differently while keeping the drama and the meaning. The tension is carried by the action (a reply written in one breath, a thumb
   over send), not by an adjective. Voice: `RUNAR_DESIGN.md` `Hlas a styl`.
8. **When shortening, cut the explaining, not the cause or the consequence** (GPT analysis 2026-11-16, round 2: Jera without "after months of practice"
   went to Laguz; the lift without "the building keeps running" lost Isa). Around 12 words is not a goal in itself; the images the owner praised have 11–16.

## 3. Tests before the owner sees the image
1. **Machine:** `python -X utf8 docs/eval/2026-09-26-obrazy/kontrola_tvaru.py <soubor>` — red is rewritten; the yellow points the machine cannot judge
   and the one who wrote the image answers them, in writing.
2. **Cutting test:** strike out attributes and circumstances. What remains (who + verb) must be the mechanism from 1.2.
   Defect pattern: "The windless snowfall … covers everything" → "snow covers everything" is not stillness.
3. **Opposite test:** if the rune word can be swapped for its opposite and the action does not change, the rune is carried by that word, not by the action.
4. **Blind check in two steps** (judges here, without API calls; ⚠️ step (b) since 2026-12-03 only as a data point, not a gate — point 5.11): (a) the judge sees only the image, no runes, and writes who acts and what
   happens; that sentence is compared with 1.2. (b) Another judge picks the rune from 25 one-sentence mechanisms — not from the descriptions the image came from
   (tool `docs/eval/2026-09-26-obrazy/brana_build.py` + `brana_vyhodnot.py`). Since 2026-12-03 (a) and the assessment under point 5.11 decide;
   (b) is recorded only as a data point — confusion with another rune is not a defect (DECISIONS 2026-11-28 (1)) and as a gate it pulled images toward the rune's symbol.
   **(c) Echo** (owner 2026-12-19: ok, do it; taken from his talk with Gemini 2026-12-18): the same judge as in (a) also answers *what stays before your eyes* and
   *which situation from ordinary life it reminds you of*. It is the only step that measures the listener, not the writer: an image that is pictured but reminds
   of nothing tells the reader nothing (point 2.4). The answer is compared with the meaning the image was written from; it is a data point for the owner, not a gate.
5. **In Icelandic:** only once the image and the sentences pass in English (point 8); written in Icelandic from the start and verified with the tools (`CLAUDE.md` §2).
6. **Reading test:** one reading by the production model with that image (API call only with the owner's yes, §30) — owner 2026-11-04:
   if that is not good, the images are not good either.
7. **The side of the rune** (goes into the prompt as "focus on") is written down only according to what the image does.
8. **Blind reading of every sentence, not only of the image** (2026-12-11, the owner: whistling in the hands is of course total nonsense — how come you do not check it yourself?). Applies to all four sentences of a reading, rune of the day, ✦, Mirror and
   Lantern, to lab texts and to texts taken over from Gemini or GPT, and to every sample that goes to the owner. **Fixed instruction, the owner's patterns, and when it is an error and when only a note: [slepy-ctenar.md](slepy-ctenar.md)** —
   copied whole, not changed within one round (until 2026-12-13 it was written anew every time and questions kept sticking to it; the owner said it keeps going round in circles).
   **Written and read in English** (owner 2026-12-13: why do it in Czech when it is meant to be EN, and IS only once it works in EN?); The owner too reads it in English, without a translation (owner 2026-12-22). Icelandic only after the English test (point 5).
   The writer asks themselves the same questions before sending the sentence (owner: learn to write the way blind readers are meant to read). Again after every change of a word.
   Action sentences in the app are guarded by the machine (`scripts/verify_obrazy_navrh.js`: a record with a fingerprint of the wording in `docs/eval/2026-11-26-v4-sfery/knihovna/vety-zkouska.json`; since 2026-12-14 also with a fingerprint of the instruction).
9. **Check of the whole bank, never of one sentence: neighbouring runes must not melt into one** (owner 2026-12-19: ok, do it). Once several runes have images,
   the images of runes that stand close are read side by side and each must show what sets its rune apart from the others. Working groups for this reading
   (proposed by Gemini 2026-12-18, not checked against the rune entries; a group is a reading aid, not a meaning of a rune and not a rule for writing):
   sources and capacity (Fehu, Uruz, Jera, Othila) · pressure, limit and resistance (Thurisaz, Hagalaz, Nauthiz, Isa, Algiz) · movement, axis and change of phase
   (Raidho, Eihwaz, Ehwaz, Laguz, Dagaz) · awareness, signal and decision (Ansuz, Kenaz, Perth, Tiwaz, Sowilo) · exchange, bonds and ripening (Gebo, Wunjo,
   Berkana, Mannaz, Ingwaz). A rune's entry wins over the group whenever they disagree.
10. **Scoring a new V4 image** (H383; moved here 2027-01-02 from the record of Hagalaz): the blind reader gets it mixed among images the owner approved and refused, and scores 1 to 5:
   does it stand for quite different things in a life · does it stop before anything is decided · has nearly everyone been in it · is it lived from inside. Also: is there a person the
   picture could do without (T21) · does it carry the core of this rune, or of another one. What the scores were: `docs/runy/hagalaz.zkouseno.md`.

## 4. Who decides
That the rune can be recognised in the image does not mean the image is good — that is the owner's decision. Whatever from section 3 is not evidenced is shown to the owner
as unevidenced, not as done.

## 5. Image from functional layers (V4, since 2026-12-02)
How an image is made (forces of the rune → sphere → words → stage → image), the concepts and the step-by-step guide live only in
[`docs/eval/2026-11-26-v4-sfery/system-obrazu.md`](eval/2026-11-26-v4-sfery/system-obrazu.md). Here are the rules for the image sentence itself —
each with what it means and why it holds. A new rule from the making is added here and to the machine (point 6). The owner's words verbatim: V4 kostra, register.
1. **Every word carries meaning.** An element of the scene is a force of the rune (layer) with a meaning in human life; a word that carries no force and no place of action
   is filler and goes. Why: the model gets an image in which nothing is extra, and has nothing to spread out in width (owner 2026-12-02). The point of view
   (close up, from afar) does not belong in the image — the angle in the reading supplies it.
2. **Length: at most 16 words, around 10 as a guide** (owner 2026-12-05, DECISIONS 2026-12-05 (12) and correction (13): there is no lower limit … it can
   well be fewer, but it must meet the criteria for making an image). Why: above 16 it is a story the model retells and the reader
   cannot take in at once; a short image passes when it carries the sphere's action and the other criteria of this section (`RUNAR_DESIGN.md` `Délka a tvar obrazu`).
3. **A person pictures the scene at once, without explanation.** It is a condition for every image, not decoration — what the reader cannot picture does not touch them
   (owner 2026-12-02).
4. **One image carries one sphere.** If the rune has more sides, more images are made; one overstuffed image reads like a list (owner 2026-12-02).
5. **Seeker (who stands in the image for the reader):** in the action, an observer, or only the reader — always a human. Why: the angle once turned the reader into a dog —
   so for each image it is decided whether the reader can be in it or only watches (owner 2026-12-02).
6. **Enforced by the machine:** an image proposal lives in `docs/eval/**/obrazy-navrh.json` and `scripts/verify_obrazy_navrh.js` does not let it into a commit
   without the rules met (list in `system-obrazu.md` section 4).
7. **Human meaning:** forces and spheres of the rune are taken from the owner's rune description (quotation); the paths of the rune (`docs/eval/2026-11-23-kostra-cteni/cesty-25-run.md`),
   modern meanings (`docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md`) and the catalogue of situations from Gemini
   (`docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-katalog-situaci.md`) are ideas that are checked against the description. There are many more
   human situations than in the sources — the sources are a starting point, not a list (owner 2026-12-02). The description is the default source, not the only one (V4 kostra H61).
   (Until 2026-12-03 an older procedure via "roles" stood here — it was replaced by the system with the rune's forces.)
8. **Five domains, no modern technology for now:** the matter of the image from Land · Craft · Hearth · Wayfaring · Body (the character's body, not the reader's). Phone,
   car, office, plastic, power cut not for now — the owner excluded them and will bring them back later (DECISIONS 2026-12-02 (5)). Present day (point 2.4)
   means a situation a person knows, not a modern backdrop; things known since always (mirror, candle, mug) are not modern technology. A thermos, a sleeping bag, a warm jacket are fine (owner, DECISIONS 2026-12-11 (1)).
9. **Atmosphere is what a person lives through in the scene** (two people by a fire on the beach), not a mood adjective. It must come from the image itself, not
   from an instruction to the model, and an atmospheric word carries a force like any other (point 1). It need not be in every image; it is tested (Kenaz P22: ordinary ×
   atmospheric image side by side). Origin: `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-atmosfera.md`.
10. **Forces and sphere first, then the image** (owner 2026-12-03). The image is built on a sphere that is already written down; if an image comes first, forces and
   sphere are assigned to it afterwards and whatever carries none goes. Why: on 2026-12-02, 16 images were made by repairing the bank and the "sphere" was written onto them from the finished sentence
   — each one different, no system. Until the evening of 2026-12-03 there was also a mix-up of terms here (layer = sphere), analysis P1 in `system-obrazu.md`. An old image
   in the bank is not rewritten — either it carries forces and sphere as it is, or a new one is made.
11. **The judge knows the rune, does not guess it** (DECISIONS 2026-11-28 (1)). Guessing the rune from 25 one-liners pulled images toward the symbol (Hagalaz 3/3 hail). The gate
   is the assessment: it carries the sphere, carries the meaning according to the rune description, is plausible by human experience (not by rules — V4 kostra H63), how it holds up against the owner's praised and rejected
   images (`docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json`, `knihovna/stare/`).
