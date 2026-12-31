# Card: the interface of today's app (v2) — screens, movement, look

**State:** DRAFT (owner 2026-12-30: a proposal for now) · **Kept by:** CODE-tune (builds the app) · **This card alone owns:** how the screens of the app that is live today look and follow each other.
What V4 will change: `kostra/rozhrani-v4.md`. Exact sizes and colours live only in `v2/runar-reader.css`; a number stands here only where the owner chose it.
How each part came about: the previews in `docs/nahledy/` named in the last column. Icelandic version: `kostra/rozhrani-v2.is.md` (filled after the owner approves EN).

Weights: ✅ picked by the owner · 🔧 our technical choice, he has not objected · **D** = `RUNAR_DECISIONS.md` or its archive.

## Screens and movement
| what | rule | weight | source |
|---|---|---|---|
| six screens | Rúnar, Rune Reading, Rune of the Day, Life Rune, Runes Collection, Journal; in a circle without an end, moved sideways by a finger, on a computer by ‹ › | ✅ | D 2026-12-26 (2) · `2026-12-26-pohyb-do-stran` |
| arrow and menu | the row under the top bar holds the name of the screen with a small arrow; it opens the menu of five screens. To Rúnar leads the sideways move and the word RÚNAR in the bar. On a computer the menu can be pinned | ✅ | D 2026-12-26 (2) |
| Rune of the Day | has its own screen. The button on Rúnar's screen leads there only until the day's rune is drawn; then it is gone and returns the next day. The menu, the sideways move and a notification lead there always | ✅ | D 2026-12-30 (12) |
| text in the middle | text under a rune or a heading that stands in the middle is in the middle too; what starts on the left (rows of the journal, the note, the guide, an answer under a question) stays on the left. While a reading is being written, its words are only uncovered, so no line moves | ✅ | D 2026-12-30 (13) |
| golden line | at the months of the journal and in the Collection the same: 1 px, 264 px, in the middle, brightest in its middle | ✅ | D 2026-12-30 (13) |
| start on Android | the icon on the home screen is Rúnar; while the app opens, the golden ᚱ on the dark background | ✅ | D 2026-12-30 (12) |
| ‹ BACK | in the same row on the left, on every deeper screen, visible while scrolling; the phone's own back does the same and never closes the app; over an open window, the menu or a report it closes that first, on every screen | ✅ | D 2026-12-26 (7), 2026-12-27 (1), (2) |
| a reading stays | leaving the screen erases neither a started nor a finished reading; a new one begins with START OVER | ✅ | D 2026-12-26 (2), (5) |
| computer | from 1000 px the list is on the left and the text on the right (Journal, Runes Collection) | ✅ | D 2026-12-26 (3) |

## Type, gold and buttons
| what | rule | weight | source |
|---|---|---|---|
| type | Literata for everything that is read, upright; the thought ✦ in italics; Cinzel for names, buttons and navigation | ✅ | D 2026-12-25 (7) · `2026-12-25-literata` |
| gold | `#FFBF00`, today's gold, on the web too | ✅ | D 2026-12-25 (7) |
| size of the text | *Aa* in the row with the arrow changes the size and line height of Rúnar's text | ✅ | D 2026-12-25 (7), 2026-12-26 (1), (2) |
| background | one background everywhere; a reading has no darker panel of its own | ✅ | D 2026-12-27 (11) |
| same things look the same | stones, grids, buttons, crosses in windows: one size and one look each | ✅ | D 2026-12-27 (1) · `2026-12-26-cela-appka` |

## Runes on the screen
| what | rule | weight | source |
|---|---|---|---|
| the rune is the topic | large stone in the middle, name under it, no golden frame: Collection, Life Rune, Rune of the Day; with a smaller stone in a reading of one rune and its journal entry | ✅ | D 2026-12-26 (7), 2026-12-30 (6) · `2026-12-26-kolekce` |
| grid of 25 | stones without frames; the grid shrinks so that it always fits with the button under it | ✅ no frames · 🔧 fitting | D 2026-12-26 (7), 2026-12-27 (4) |
| chosen rune | it grows, the others darken; HEAR RÚNAR SPEAK stays at the edge of the screen | ✅ | D 2026-12-27 (11) · `2026-12-27-hlaseni` |
| tap on a rune for its meaning | one scene everywhere the rune is the topic (reading, spread, Life Rune, Rune of the Day, open journal entry): the stone steps out and grows, its words stand beside it, never taller than the stone; in a spread the others fade and name and place stand under it. A second tap, ‹ BACK or the phone's back closes it. While the voice of a spread plays, a tap moves the voice instead | ✅ | D 2026-12-30 (5), (6) |
| sign that a rune can be tapped | light passes over the stone and one line stands under the name, both only until the first tap anywhere; no "?" | ✅ | D 2026-12-30 (5), (6) |
| shape of the spread above the text | stays at the top of the screen, smaller, only while the voice plays; without the voice and in a pause it scrolls away with the text | ✅ | owner 2026-12-30 (T-46) · D 2026-12-30 (9) |
| Collection, opening | the stone lights up, flies to its place and returns to the grid on ‹ BACK | ✅ | D 2026-12-28 (7) |
| Collection, open rune | neighbours stand beside the chosen stone and turn under the finger; the meanings are always visible | ✅ | D 2026-12-27 (5), (7) · `2026-12-27-stojan` |

## Help and guide
| what | rule | weight | source |
|---|---|---|---|
| "?" | stands behind a label that has an explanation; after a tap a few words appear in its place, one at a time | ✅ | D 2026-12-27 (4) · `2026-12-27-napoveda` |
| arrow | more content opens here; the same arrow as at the name of the screen | ✅ | D 2026-12-27 (4) |
| guide | one panel from the side, in pages; closes by the cross, a tap beside it, the phone's back or a finger | ✅ | D 2026-12-29 (1) |

## Single screens
| screen | rule | weight | source |
|---|---|---|---|
| Rune of the Day | drawn on its own screen, not in a window; its button at Rúnar is always there | ✅ | D 2026-12-27 (1), (4) |
| Life Rune | where the rune comes from is under a row with an arrow below the text; the name is a separate part under a line | ✅ | D 2026-12-27 (11), 2026-12-30 (6) |
| Journal | readings and runes of the day in one list by date: stone, name, date, one sentence; a switch and the row ALL RUNES choose what is shown | ✅ | D 2026-12-26 (4), 2026-12-28 (6) · `2026-12-26-denik` |
| notes | *What stayed with you* at a reading and at a rune of the day, looking back from the next day on | ✅ | D 2026-12-28 (7) |
| voice | one player everywhere: a golden line with a note in the middle; while Rúnar speaks the note moves to the left end and a light travels along the line. Never in a frame. Above the text in the Collection, at the Rune of the Day and in the guide; in a reading and in the Journal still below it | ✅ light, no frame · ✅ decided, not built yet: its own place under the rune; while Rúnar speaks it stays pinned under the top bar, opaque, without words; while the voice is being made the light at the note breathes; the time left stands right after the line, digits centred on it · ➜ note and HEAR RÚNAR SPEAK right under the rune (T-55) · ❓ the player as a strip that slides out of the top bar, with × at the right end (his idea, T-56, preview `docs/nahledy/2026-12-31-hlas-pruh-z-listy.html`) | owner 2026-12-31 · D 2026-12-31 (1), (2) |
| tree of life | not in the app since 2026-12-26 | ✅ | D 2026-12-26 (1) |
