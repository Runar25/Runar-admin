# Otáčení run v otevřené runě (Runes Collection) — zadání (schváleno)

**Stav labu:** uzavřený, naživo v appce v1003 (DECISIONS 2026-12-27 (5) a (7)). Živý model: `docs/nahledy/2026-12-27-stojan.html`, staví ho `stojan_stranka.py` z textů a kreseb appky.

**Zadání ownera:** runy před a po přesunout zdola nahoru vedle vybrané; možná kruh 25 run jako stojan; možná gesto po runě; hledat nejlepší řešení.

## Stojan
- Nahoře vybraná runa (dnešní velikost 104 px), vedle ní sousedé 52 px se jménem, za nimi okraje dalších. Pořadí jde dokola.
- Tah po kamenech otáčí, rychlý švih přeskočí i několik run, ťuknutí na souseda ho vybere, na počítači i šipky a myš.
- Jméno a významy se mění během otáčení, text až po ustálení (do 0,7 s).
- Řádek JERA / PERTH dole zmizí.

## Gesta
- Tah po kamenech = další runa. Tah kdekoli jinde = vedlejší záložka jako dnes a při návratu zůstane vybraná runa.

## Ke stavbě
- Pás kamenů s `role="slider"`: gesta i šipky záložek ho pak samy vynechají (`NAV_NE` a obsluha kláves ve `v2/runar-pohyb.js`). Svislý posun stránky přes něj funguje (`touch-action: pan-y`).
- Pořadí = odemčené runy jako dnes v `_collVedle`. Návštěvník jich má 5, stojan tedy jde dokola i jemu (dva sousedé na každé straně).
- ‹ BACK a zpět telefonu vedou z jakékoli runy rovnou do mřížky; otáčení nepřidává kroky do historie. Po návratu ze záložky zůstane runa, na které se skončilo.
- Během tahu se mění jen kameny, jméno a významy; text a hlas až po ustálení. Hlas předchozí runy se zastaví a fokus zůstane na stojanu.
- Od 1000 px stojí stojan v pravém sloupci a označená runa v mřížce vlevo se mění s ním.
- Při `prefers-reduced-motion` runa přeskočí bez animace.
- Life Rune a Rune of the Day stojan nemají: tam je runa daná.

## Proč ne celý kruh
Kámen má 25 px (na prst se doporučuje aspoň 44), kruh zabere asi 370 px a na telefonu odsune text pod půlku obrazovky. Všech 25 run ukazuje mřížka, kam vede ‹ BACK.

## Na později (owner: „tohle bude pozdeji dulezite pri ctenich“)
Ze čtení otevřít význam runy a vrátit se na totéž místo ve čtení.

## Ověřeno v živé appce (v1003, 2026-12-27)
Živá stránka v Chromu, EN 390 a 1280 px, IS 360 px, simulovaný prst a myš: polohy a velikosti kamenů jako model, 25 run dokola a návštěvníkovi 5, jméno, významy a text sedí ke každé, text se ustálí za 0,65 s a neskáče; tah, švih, ťuknutí, šipky; svislý posun přes kameny; záložka a návrat na tutéž runu; ‹ BACK i zpět telefonu do mřížky; hlas předchozí runy ztichne; rámeček kolem stojanu jen při ovládání klávesnicí. Odchylka od modelu: pás 172 px místo 190. Neověřeno: skutečný telefon.

## Ověřeno na modelu
25 run dokola, text sedí ke každé; tah, ťuknutí a šipky; šířka 360 px. Neověřeno: prst na skutečném telefonu.
