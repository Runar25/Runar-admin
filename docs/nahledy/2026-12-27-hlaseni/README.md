# Návrhy k hlášením z 2026-12-27 (W-17, W-18)

**Stav labu:** otevřený, čeká na ownera. Náhled `docs/nahledy/2026-12-27-hlaseni.html`; fotky jsou živá appka v1003 (EN, 390 px) s vloženým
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
  „Gefðu Rúnari norræna nafnið þitt, þitt eigið eða nafn sem þú velur þér, og hann les hvað það ber.“ (před nasazením ověřit nástroji §2).

## Bez rozhodování
- a1c0f651: `#reader-badge` nad čtením pryč (owner to napsal přímo).
