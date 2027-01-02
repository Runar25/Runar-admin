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
| text in the middle | text under a rune or a heading that stands in the middle is in the middle too; what starts on the left (rows of the journal, the note, an answer under a question) stays on the left. While a reading is being written, its words are only uncovered, so no line moves | ✅ | D 2026-12-30 (13) |
| golden line | at the months of the journal and in the Collection the same: 1 px, 264 px, in the middle, brightest in its middle | ✅ | D 2026-12-30 (13) |
| heading over a separate part of a text | stands in the golden line like the month in the journal (`.j-month`), everywhere the same | ✅ | owner 2027-01-01 (W-52) · `2027-01-01-nota-a-nadpis-v-care` |
| start on Android | the icon on the home screen is Rúnar; while the app opens, the golden ᚱ on the dark background | ✅ | D 2026-12-30 (12) |
| Rúnar's screen on a phone turned sideways | Rúnar on the left; name, button, line and quote on the right; everything fits without scrolling | ✅ | D 2026-12-31 (4) |
| ‹ BACK | in the same row on the left, on every deeper screen, visible while scrolling; the phone's own back does the same and never closes the app; over an open window, the menu or a report it closes that first, on every screen | ✅ | D 2026-12-26 (7), 2026-12-27 (1), (2) |
| a reading stays | leaving the screen erases neither a started nor a finished reading; a new one begins with START OVER | ✅ | D 2026-12-26 (2), (5) |
| a reading that did not come | the draw returns with the chosen runes and the reason under the button; the next tap tries again. Whoever has too few readings left is told before the draw, under the chosen spread | 🔧 | D 2027-01-02 (9) |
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
| shape of the spread above the text | stays at the top of the screen, smaller, only while the voice plays; without the voice and in a pause it scrolls away with the text. On a phone turned sideways only the Norns stay (one row); the other shapes scroll away, so that the text has room | ✅ | owner 2026-12-30 (T-46) · D 2026-12-30 (9) · D 2026-12-31 (4) |
| Collection, opening | the stone lights up, flies to its place and returns to the grid on ‹ BACK | ✅ | D 2026-12-28 (7) |
| Collection, open rune | neighbours stand beside the chosen stone and turn under the finger; the meanings are always visible | ✅ | D 2026-12-27 (5), (7) · `2026-12-27-stojan` |

## Help and guide
| what | rule | weight | source |
|---|---|---|---|
| "?" | stands behind a label that has an explanation; after a tap a few words appear in its place, one at a time | ✅ | D 2026-12-27 (4) · `2026-12-27-napoveda` |
| arrow | more content opens here; the same arrow as at the name of the screen | ✅ | D 2026-12-27 (4) |
| HOW IT WORKS | one word at the right end of the row with the name of the screen, only on Rune Reading, smaller and quieter than the name; it takes no room on the page. Where the words do not fit beside the name (a very narrow phone, enlarged letters, a pinned menu on a small window), "?" stands there. Once a reading is on the screen, "Aa" stands in its place | ✅ · 🔧 "?" and "Aa" | owner 2027-01-01 (W-68) · `docs/nahledy/2027-01-01-navody-kolik-mista.html` · D 2027-01-01 (16) |
| guide | one panel that slides out from under the top bar, with HOW IT WORKS and BEFORE WE BEGIN as two tabs, in pages, text in the middle; closes by the cross, the same word, a tap beside it or on the bar, the phone's back or a finger upwards. The incense stands above BEFORE WE BEGIN and smokes when the tab opens | ✅ · 🔧 place of the incense | owner 2027-01-01 (W-68) · D 2026-12-29 (1), 2027-01-01 (16) |

## Single screens
| screen | rule | weight | source |
|---|---|---|---|
| Rune of the Day | drawn on its own screen, not in a window; its button at Rúnar is there until the rune is drawn and comes back the next day. LET THE RUNES DECIDE runs the light over the stones as in a reading, then it circles the stone it stopped on; runes of the last days do not fall again | ✅ | D 2026-12-27 (1), 2026-12-30 (12) · owner 2027-01-01 (W-58) |
| Life Rune | where the rune comes from is under a row with an arrow below the text; the name is a separate part under a line | ✅ | D 2026-12-27 (11), 2026-12-30 (6) |
| Journal | readings and runes of the day in one list by date: stone, name, date, one sentence; a switch and the row ALL RUNES choose what is shown | ✅ | D 2026-12-26 (4), 2026-12-28 (6) · `2026-12-26-denik` |
| notes | *What stayed with you* at a reading and at a rune of the day, looking back from the next day on | ✅ | D 2026-12-28 (7) |
| voice | one player everywhere, never in a frame. Under the rune (reading, spread, Rune of the Day, Collection, Journal) and above the text stands a golden line with a note and the words saying what it is; it stays there unchanged while Rúnar speaks. A tap slides the player out of the top bar: note (pause), line with the travelling light, time left with its digits centred on the line, × at the right end; opaque, stays on top while scrolling, slides back by itself at the end. While the voice is being made the words say RÚNAR GATHERS HIS VOICE…; then it starts by itself. The guide panel keeps the player inside the panel | ✅ · ➜ starts by itself, wording while waiting | owner 2026-12-31 (T-51 to T-56) · D 2026-12-31 (1) to (3) |
| the note at the voice | moves the same way everywhere it stands: on a tap it draws in, grows and lights up and a light runs once around its outline; while Rúnar speaks it breathes and the light keeps running around it; while the voice is being made the same, faster and dimmer. When the phone did not let the voice start, the note lights up twice. At rest, in a pause and with reduced motion it stands still. Nothing glows behind it | ✅ breath, light, still at rest · 🔧 speeds and sizes | owner 2027-01-01 (W-52) · `2027-01-01-nota-a-nadpis-v-care` |
| waiting for a text | the drawn stone stands from the start where it will stand above the text, with its name, and a light runs around its outline; when the text comes, the stone does not move. In a spread the stones stand in the shape of the spread and the light goes from one to the next. Where there is no stone (Ask, the meaning of a name, loading the profile), a larger ᚱ stands still and the light runs along its stroke. The words THE STONES SPEAK IN SILENCE… and the line under them stay. In the grid the light circles the chosen stone once. With reduced motion everything stands still | ✅ · 🔧 speeds, order of the light in a spread | owner 2027-01-01 (W-57) · `docs/nahledy/2027-01-01-cekani-na-text.html` · D 2027-01-01 (7) |
| the text arrives | the light on the stone fades out, the stone stays; then the words appear one by one, each gold with a faint glow, and turn to the colour of the text. The whole text has its place from the start, so no line moves. A long spread is written faster, within 15 s. Voice, ‹ BACK, START OVER and the language work while it is being written; the thought and Ask come after the last word. Reading, spreads, the answer of Ask and the rune of the day right after it is drawn; a saved rune of the day and the life rune show their text at once. With reduced motion the whole text is there at once | ✅ · 🔧 speeds | owner 2027-01-01 (W-59), 2027-01-02 (W-77) · `docs/nahledy/2027-01-01-kameny-a-navody-v-liste.html` · D 2027-01-01 (9), D 2027-01-02 (7) |
| screen reader | says that a text is being waited for and then reads the text that came: reading, spread, Ask, rune of the day, life rune, the meaning of a name | ✅ | D 2027-01-01 (13) |
| larger phone text, high contrast, print | with larger text set in the phone nothing is cut off: what does not fit goes to a second line. In the system's high contrast the menu button, the arrow at the name and the lines at the note stay visible. Print and PDF show only the stone, its name and the text, black on white | ✅ | D 2027-01-01 (11) |
| tree of life | not in the app since 2026-12-26 | ✅ | D 2026-12-26 (1) |
