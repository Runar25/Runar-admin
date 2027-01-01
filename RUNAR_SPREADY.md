# RUNAR_SPREADY.md
Converted from Czech to English on 2026-12-16 (owner, H169); meaning unchanged.
# Spreads — positions, place in the tree, what each one should evoke, who can reach what. Design intent, not the how.
# Numbers (prices, capacities) are owned by `v2/runar-config.js`, position meanings by the `RP_*` packs in `v2/runar-character.js` — the doc does not copy them (§20).
# Voice and reading structure → RUNAR_DESIGN.md · Norns and worlds as beings → RUNAR_MYTOLOGIE.md · tree → RUNAR_TREE.md.
---

## Spreads — positions and logic

### Architecture of spreads in the tree

```
SPREAD              TREE                         RITUAL
1 rune              node on a branch             daily
3 runes (Norns)     branch → trunk               founding + deeper
5 runes (Cross)     branch (centre + 4 shoots)   weekly
7 runes (Horseshoe) branched branch (7 points)   seasonal trunk
9 runes (Yggdrasil) root node — the strongest    anytime (solstice = more strength)
```

### What the user should feel at the end (design intent, 2026-08-23)
| Spread | End | Feeling |
|---|---|---|
| Norns | recognition | "I see the development." |
| Cross | integration | "I understand the situation." |
| Horseshoe | direction | "I see where it is moving." |
| Yggdrasil | revelation | "Now I see the whole picture." |

The whole for all readings → `Co má čtení v člověku vyvolat` (`RUNAR_DESIGN.md`, `Kdo je Rúnar`). It is an **intent, not a prompt vocabulary** — the labels are NOT written into instructions (the model would perform them
didactically). Since v4.14 **all four spreads** have a landing (`landing` in the pack) — a shared
formula "what became visible…", only the structural part differs (movement in time · forces around the
centre · the whole arc · the whole picture at once); single keeps the question draw (v4.11). Whether the four
feelings really differ is not measured yet (nobody ran the arc measuring script, deleted 2026-12-05; spreads wait for V4). → RUNAR_DECISIONS.md 2026-08-23.

<!-- definice:myslenka-ve-vykladech -->
**Thought ✦ in spreads (production state):** ✦ stands under **every** reading, single and all four spreads, for every tier
with `TIERS.*.reading_thought` (`v2/runar-config.js`). In spreads it carries the point of the whole reading, without an image and without the rune's name
(`THOUGHT_LINE_VYKLAD`); the Cross in EN carries a question one step further (`THOUGHT_LINE_KRIZ_EN`); which rune it comes from is set by `_THOUGHT_SOURCE`
(`v2/runar-character.js`). Valid since DECISIONS 2026-12-06 (6); the record 2026-12-03 (2) (briefly gone) is changed by it.
In V4 the thought under the reading is for everyone (H183): Rune Seeker reads it as ✦, for Standard and Premium the Mirror stands in its place (H188); spreads move to V4 only after single
(V4 skeleton cards `docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md` and `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md`).
<!-- /definice -->

### Relations between drawn runes (KUKY 2026-08-24, synthesis of owner + GPT + measurement)
- **Relation = the character of the meeting in the image** — harmony · friction · silence are FINDINGS of the reading,
  **never a moral grade of the path**. "Harmonious runes = the right path, thorny ones = the wrong one" turns
  the mirror into an oracle — forbidden. Friction is a value ("a gift handed across a frozen surface"),
  not a defect to smooth out.
- **Relation categories = a vocabulary for JUDGING, never a prompt offer.** Observation lenses: follows on ·
  stands against · transforms · amplifies · echo · friction · a third thing arises (emergence) · **silence**
  (non-relation — an honest finding). ⚠️ NEVER into the prompt: the offer "you may leave it be" = measured
  0/6 (the model always takes it); a mandatory "find the relation" = the model always manufactures a relation (smooth and
  empty). The prompt carries a mandatory small LINK (phrase/place/thread); the character of the relation is
  emergent and is judged with these lenses. Extends the triad "follows on·changes·opens" (Vegvísir).
- **No static 25×25 relation map** — a relation lives in the concrete drawn images, not
  in a pair of runes (not measured per pair, n=1 per pair; T2-038 = an error of selection, not of content).
  ⚠️ **Changed for V4 (V4 skeleton H155, 2026-12-15):** rune-to-rune links are named and added to the entry of each rune
  (`docs/runy/<runa>.md`, section for spreads), so that a spread can be composed. This point describes the app today (v2).

### Single (1 rune)
One rune, no positions. A direct reading of the energy of the given moment.
Tree: a small node on a branch.

### Norns (3 runes) ✅ FOUNDING RITUAL
```
[Urður] — [Verðandi] — [Skuld]
```
Urður = what shaped you. It cannot be undone. The root everything grows from.
Verðandi = what is being woven right now. The present moment as a living thread.
Skuld = where you lean now. The direction of your thread, not a decree of fate. Not a prediction — a trajectory you can change.

Three Norns = three roots of Yggdrasil. The founding ritual of the tree — one reading plants all three roots at once. The axis of your becoming (what shaped you → where you stand → where you lean), not fate. Each Norn speaks with a different voice and a different weight.

Tree: branch → trunk. Founding ritual.

*Reserve: a 9-rune version (3+3+3 for each Norn) — devised, deeper. Do not implement yet.*

### Cross (5 runes)
```
         [2]
   [4] — [1] — [5]
         [3]

1  centre        — the core of the situation, what is now
2  above         — what helps (support)
3  below         — what stands in the way (obstacle)
4  behind you    — what comes from the past
5  ahead of you  — where the situation is heading
```
**How it is read — the app today (v2, v5.48); not valid for V4** (V4 spreads build on the centre and on the rune's entry, V4 skeleton H144, H160; card
`docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md`). **How it is read** (owner 2026-12-07, swap of the places above and below, and the direction of the reading): the centre is the core of the matter · behind → centre → ahead = what has changed and where it goes if nothing
changes · support against obstacle · finally one message that no rune says alone. In the place of the obstacle even a good rune shows its other side. The reading says what the runes
mean in their places, not a story in images; why and where from → `docs/eval/2026-12-06-vyklady-myslenka/README.md` section 7. In Icelandic still the old way for now.
IS positions: source of truth `RP_KRIZ.is.positions` (`v2/runar-character.js`), the doc does NOT copy them (§20).
Tree: a branch with a central node and four shoots.

### Horseshoe (7 runes)
```
[1]       [7]
[2]       [6]
[3]       [5]
    [4]
```
**Position meanings (EN and IS) are owned by `RP_HORSESHOE` in `v2/runar-character.js`, their short names by `SPREAD_CONFIG.horseshoe.positions` in `v2/runar-config.js`
— the doc does NOT copy them** (§20; the list that stood here until 2027-01-01 had drifted from the app in places 3, 5, 6 and 7).
Shape of the horseshoe: an oval U — left arm 1-2-3, right arm 5-6-7, 2 and 6 half a step further out to the sides (the widest row), the four at the bottom in the middle between
3 and 5, half a circle lower. Owner 2026-10-27: 2 and 6 further to the outer sides, a rounded U but more oval, like an O (`RUNAR_DECISIONS.md`
2026-10-27 (2)); the bottom and the four from 2026-10-11 (31), (37).
Tree: a branched branch with seven points → seasonal ritual of the trunk.

### Yggdrasil (9 runes) — everyone signed in, ANYTIME
```
          [1]            crown (1 = Ásgarður)
      [2]     [3]        crown
      [4]     [5]        trunk
  [6]     [7]     [8]    roots
          [9]            roots (9 = Hel)
```
Tree in the app since 2026-10-11 (KUKY: it should follow how the Yggdrasil spread is laid out… ok, make the tree; `RUNAR_DECISIONS.md`
2026-10-11 (40)): no traditional layout exists, rune websites put Ásgarður at the top and Hel at the bottom; the levels are levels of the reading.
**Position meanings are owned by `RP_YGGDRASIL` in `v2/runar-character.js` — the doc does NOT copy them** (§20;
the same note as for Horseshoe above).
It does not go into a branch — it goes into the roots of the tree. **Anytime, no date gate.**
Tree: a nine-point node in the roots — the strongest point of the whole tree.

⚠️ **The solstice does not belong here.** The winter solstice is information about the **tree**, not about access to the
spread: a reading done at the solstice has **more weight** in the tree (KUKY 2026-08-16). Whoever brings the
date back here as a condition repeats the mistake the owner corrected five times → `CLAUDE.md`.

### The Gathering (3–5 runes)
**New role (2026-06-07): tree pattern detection — no longer visible in the journal.**

The old function (weekly ritual, whispers-section, journal card) removed:
- whispers-section HTML block deleted from runar-reader.html
- Gathering cards and filter removed from runar-journal.js
- updateWhispersUI() removed from renderJournal()
- Old DB data (area='gathering') stays in the DB — silently skipped when rendering

The old Gathering module **removed 2026-09-28** (DECISIONS 2026-07-04: manual Gathering = dead, to be deleted; 2026-09-28 (1) = carried out). The new form = automatic Gathering over the journal, `RUNAR_TREE.md` §7. <!-- doc-links:ok 2026-09-28 file deliberately deleted -->
Waits for `detectPatterns` → `RUNAR_BACKLOG.md` (table `tree_state` deleted 2026-10-14).

### UI
The spread switch under "DRAW YOUR RUNE" — its labels are owned by `UI_TEXT` (`spread_mode_*`), not copied here.

---

## Tier system — access to spreads and the tree

### Spreads per tier — see RUNAR_PRICING.md (full table)

Who can reach what is owned by `CLAUDE.md` (`Spread systém → Gating`) and the numbers by `v2/runar-config.js` (`SPREAD_COSTS`,
`TIERS.*.monthly_readings`) — not copied here (§20). In short: only the signed-out visitor is blocked; everyone signed in reaches
all spreads — Rune Seeker for credits (the free reading is only for single), subscribers from monthly units (reading units are counted,
not runes). Yggdrasil anytime; winter solstice = more strength in the tree, NOT a condition of access (KUKY 2026-07-18).

### Tree of Life per tier

State is owned by `RUNAR_TREE.md` and the code (who sees the Tree tab: `treeVisibleFor()` in `runar-tree.js`);
the life rune (calculation) is seen by everyone, even without an account; its reading only after signing in, and the same for all (the builder gets no tier —
the unused parameter `isPremium` and the idle mode `life_rune_premium` were removed 2026-10-11, DECISIONS 2026-10-11 (22)); the founding Norns and the name analysis are rituals — free for everyone signed in, once (`claude-proxy`
`isRitual`).
