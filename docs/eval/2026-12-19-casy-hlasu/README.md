# Časy hlasu pro výklad (varianta D): zkušební hlas (2026-12-19, CODE-tune)

**Stav labu:** uzavřený — výsledek v `RUNAR_BACKLOG.md` (položka „Výklad: časy hlasu místo odhadu“, 7a9be37d).

**Otázka:** owner 2026-12-19 *„ano, udělej zkušební hlas a změř to“* — kolik stojí hlas s časy proti dnešnímu a o kolik se liší odhad
z délky textu (varianta D v appce, `_vtZacatky` v `v2/runar-reading.js`) od skutečných časů.

**Jak:** ukázkový výklad Kompasu, 5 částí, EN, 769 znaků vstupu (`[calm, warm and thoughtful voice] ` + pauzy „…“ za větami jako
`hlasovyText` bez režie modelem). Hlas, model a nastavení jako produkce (`_shared/el_voice.ts`: `eleven_v4_turbo`, rychlost 0,9).
Volání `POST /v1/text-to-speech/{voice}/with-timestamps`. Nahrávka i text: `~/runar-eval/hlasy/2026-12-19-casy-hlasu/` (archiv hlasů).
Cena: hlavička `character-cost` u stejné věty (32 znaků) přes `/stream` a přes `/with-timestamps` (počítadlo účtu lokální klíč číst nesmí).

| část | skutečný začátek (s) | odhad varianty D (s) | rozdíl |
|---|---|---|---|
| 1 | 0,08 | 0,00 | −0,08 |
| 2 | 10,86 | 9,86 | −1,00 |
| 3 | 21,28 | 20,31 | −0,97 |
| 4 | 32,98 | 32,34 | −0,64 |
| 5 | 44,16 | 43,77 | −0,40 |

**Výsledek:**
1. **Cena stejná:** `character-cost` 6 a 6 kreditů za tutéž větu (`/stream` × `/with-timestamps`). Celý zkušební hlas ≈ 154 kreditů (0,2 na znak).
2. **Časy jsou ke každému znaku vstupu** (769 = 769), včetně úvodní značky a pauz — začátek části se najde přímo.
3. **Odhad předbíhá o 0,4–1,0 s** (délka 52,8 s, části po ~11 s): zlato a svítící kámen přeskočí na další runu až o sekundu dřív, než ji
   hlas začne číst. Odhad nevidí úvodní značku ani delší pauzy mezi částmi.
4. **Odpověď je o 37 % větší** (JSON 1 128 kB proti mp3 826 kB) — jen mezi ElevenLabs a serverem; appka dál stáhne mp3 a k němu pár čísel.
5. **Trvání:** 4,9 s na 52,8 s zvuku. Produkce dnes čeká na celý `/stream` taky (`arrayBuffer`), takže se nic neztratí.

**Hranice:** jeden hlas, EN, bez režie modelem (značky `[softly]` a další by přidaly pauzy, odhad by se pak mohl lišit víc), n = 1.
Cena z hlavičky u krátké věty, ne z počítadla účtu.
