# Návrhy k hlášením z 2026-12-27 (W-17, W-18) — zadání (schváleno)

**Stav labu:** otevřený, schváleno ownerem (DECISIONS 2026-12-27 (11)), čeká na stavbu v appce. Náhled `docs/nahledy/2026-12-27-hlaseni.html`; fotky jsou živá appka v1003 (EN, 390 px) s vloženým
stylem návrhu, ne kresba. Text životní runy na fotkách je text Isy z Kolekce, ne ničí skutečné čtení.

## W-17 Vybraná runa (hlášení 43d7e3f7)
Dnes ji odlišuje jen slabá záře, kámen má stejných 50 px jako ostatní.
- `.rb.on`: kámen `scale(1.32)`, jméno `translateY(7px) scale(1.25)`, islandský výklad pod jménem `translateY(10px)`.
- Ostatní kameny krytí .45, jména beze změny (`--dim` ani ztlumení nikdy pro text); už tažené (`.used`) zůstávají na .28.
- Po výběru drží u spodního okraje `#btn-speak`, `#btn-random` se vrátí na své místo. Dnes drží u okraje jen `#btn-random` a hlavní tlačítko je pod mřížkou.
- Platí i pro výklady. Zkoušeno i IS 360 × 640 (jméno a výklad se nepřekrývají se sousedy); ve výkladech a u runy dne neověřeno.

## W-18 Věty pod životní runou (hlášení a4dd832b)
- `tree_lr_origin` u hotového čtení: pod „?“ u nadpisu YOUR LIFE RUNE (vzor `.hint-tgl`, DECISIONS 2026-12-27 (4)), text beze změny. Přiznání, že
  rozdělení roku je moderní, tedy zůstává. Před čtením stojí věta dál nad tlačítkem.
- Sekce jména: nad ní čára; z `name_lore_intro_add` a `name_lore_intro` pryč věta, že runa je ze dne narození (říká to čtení samo).
  EN: „Give Rúnar your Norse name, your own or one you choose, and he will read what it carries.“ IS z dnešní věty:
  „Segðu Rúnari norræna nafnið þitt, þitt eigið eða nafn sem þú velur þér, og hann les hvað það ber með sér.“ (Greynir bez nálezu).
  U jména, které už v profilu je: „Rúnar can look at your name, and will say plainly if it holds nothing of the north.“ / „Rúnar getur litið á nafnið þitt og segir hreint út ef það ber ekkert norrænt með sér.“
  Tlačítko `name_lore_add_btn`: „Segðu Rúnari norræna nafnið þitt“. Opraveno 2026-12-27 po slepé kontrole: „gefa einhverjum nafn“ znamená někoho
  pojmenovat a „bera“ bez „með sér“ zůstává nedokončené (korpus „ber með sér“ 5604). Greynir bez nálezu.

## Pozadí čtení (owner k náhledu)
- `.layer1`, `.layer2`: pryč `background:#0a0e18` i vnitřní okraj, text začíná na stejném levém okraji jako jinde (16 px na telefonu). Týž `.layer1` má
  i otevřený záznam deníku (`_jZaznamHtml`, `.j-open .layer1`): stejně.
- Výklady: podklad má jen přilepený nadpis `.vt-lepi` (`--bg`, plný pruh přes modrý přechod). Podklad smí mít, jen dokud je přilepený; v klidu žádný.
- Změřeno na v1003 (390 a 1280 px): po úpravě nemá pod textem vlastní podklad čtení, Kolekce, Life Rune, runa dne ani Rúnar. Otevřený záznam deníku a výklady ověřit při stavbě.

## Bez rozhodování
- a1c0f651: `#reader-badge` nad čtením pryč (DECISIONS 2026-12-27 (10)).
