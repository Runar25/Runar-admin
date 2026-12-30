# Význam runy: bez otazníku a všude stejně — vybráno 1 a jedna scéna všude (owner 2026-12-30, W-26: *„světlo po kameni, a všude stejně“*)

Stránka `docs/nahledy/2026-12-30-vyznam-runy.html`, skládá ji `stranka.py` (telefon, styly a scéna z `docs/nahledy/2026-12-28-prostredi-v4/stranky.py`).
Zadání: owner 2026-12-30 *„ten otaznik za jmenem runy nevypada dobre. musime to vymyslet jinak“* a *„prikliknuti na runy kde se zobrazi vyznamy runy by melo byt na zivotni rune
a urcite jeste nekde jinde. projdi to. at to mame vsude stejne.“* Co platí, drží karta `kostra/rozhrani-v4.md`.

**Změřeno v appce (2026-12-30, 390 px, ťuknutí na runu na každé obrazovce):**
| místo | co se ukáže | nápověda |
|---|---|---|
| jedna runa, čtení | okno, zakryje první řádky textu | *Tap a rune for its meaning.* do prvního ťuknutí |
| záznam v deníku | okno nad jménem | žádná |
| výklad | řádek pod tvarem | žádná |
| životní runa (před čtením i s ním) | řádek nebo rámečky pod jménem | žádná |
| runa dne | řádek pod jménem | žádná |
| Runes Collection | významy vidět pořád | není potřeba |

Znak „?“ přímo za jménem runy je jen v náhledech V4, v appce ne. V appce stojí u tří popisků formuláře, u HOW A READING WORKS a u YOUR LIFE RUNE.
Na klávesnici se na kámen dnes nedá dostat (není to tlačítko); ve scéně V4 už tlačítko je.

**Návrh:** 1 světlo přejede po kameni a pod jménem stojí jeden řádek, obojí jen do prvního ťuknutí. Proč: kámen řekne sám, že jde ťuknout, a jméno zůstane čisté;
„jen do prvního ťuknutí“ už appka umí (`knows-rune`). 2 první slovo a šipka: prozradí význam, který si má člověk otevřít sám. 3 linka pod jménem: vypadá jako odkaz na webu.
Zavírá se ťuknutím nebo ‹ BACK, který se objeví i tam, kde jinak není (stejné pravidlo jako jinde: hlouběji = ‹ BACK).

**Původ životní runy:** místo „?“ u nadpisu řádek se šipkou pod textem; znění *Where this rune comes from* je nové, islandsky zatím ne.

**Výklad** je táž scéna, kterou owner vybral už 2026-12-29 (T-42) v `docs/nahledy/2026-12-28-prostredi-v4/README.md`; tady je jen přenesená.

**Slova se vejdou vždy** (owner 2026-12-30: *„nemelo by to pretekat. automaticky zmenit velikost pisma?“*). Napřed povyroste kámen, nejvýš o 15 %; když to
nestačí, zmenší se písmo i s řádkováním ve stejném poměru (`vejdi` ve `stranka.py`). Proč ne jen písmo: sedm slov by kleslo pod 13 px a četla by se hůř než ostatní.
Změřeno 25 run, EN i IS, čtyři obrazovky, běžné písmo a o 30 % větší (400 měření): sloupec slov nikde není vyšší než kámen, odchylka od středu do 0,5 px,
okraj obrazovky nejmíň 14 px. Z běžných 16,5 px se zmenší čtyři runy: Laguz a Othila na 14,7, Sowilo na 15,7, Thurisaz na 16,4.

**Zkoušeno:** ťuknutí, zavření kamenem i ‹ BACK na všech osmi telefonech v prohlížeči na počítači. Ne na skutečném telefonu; islandsky jen významy run, ne nové řádky.
