# Otáčení run v otevřené runě (Runes Collection) — návrh W-16

**Stav labu:** otevřený, čeká na ownera (2026-12-27). Živý model: `docs/nahledy/2026-12-27-stojan.html`, staví ho `stojan_stranka.py` z textů a kreseb appky.

**Zadání ownera:** runy před a po přesunout zdola nahoru vedle vybrané; možná kruh 25 run jako stojan; možná gesto po runě; hledat nejlepší řešení.

## Návrh: stojan
- Nahoře vybraná runa (dnešní velikost 104 px), vedle ní sousedé 52 px se jménem, za nimi okraje dalších. Pořadí jde dokola.
- Tah po kamenech otáčí, rychlý švih přeskočí i několik run, ťuknutí na souseda ho vybere, na počítači i šipky a myš.
- Jméno a významy se mění během otáčení, text až po ustálení (do 0,7 s).
- Řádek JERA / PERTH dole zmizí.

## Gesta
- Tah po kamenech = další runa. Tah kdekoli jinde = vedlejší záložka jako dnes a při návratu zůstane vybraná runa.
- Ke stavbě: pás kamenů přidat do `NAV_NE` (`v2/runar-pohyb.js`), `touch-action: pan-y`; sousedy bere `_collVedle` (zamčené runy vynechá).
  ‹ BACK vede do mřížky, otáčení nepřidává kroky do historie prohlížeče.

## Proč ne celý kruh
Kámen má 25 px (na prst se doporučuje aspoň 44), kruh zabere asi 370 px a na telefonu odsune text pod půlku obrazovky. Všech 25 run ukazuje mřížka, kam vede ‹ BACK.

## Na později (owner: „tohle bude pozdeji dulezite pri ctenich“)
Ze čtení otevřít význam runy a vrátit se na totéž místo ve čtení.

## Ověřeno na modelu
25 run dokola, text sedí ke každé; tah, ťuknutí a šipky; šířka 360 px. Neověřeno: prst na skutečném telefonu.
