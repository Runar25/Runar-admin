# Pohyb do stran — podklad k návrhu (čeká na W-11)

Model `docs/nahledy/2026-12-26-pohyb-do-stran.html` (skládá ho `posun_stranka.py` ze snímků appky, základ 594d8b6 + `navrh.css` + `posun_zaklad.css`).

## Jak to má fungovat
- Kruh: Rúnar → Rune Reading → Journal → Runes Collection → Life Rune → Rune of the Day → Rúnar. Rúnar je vlastní obrazovka, ne vršek čtení.
- Šipka v řádku 26 px pod horní lištou, na každé obrazovce, i po sjetí dolů. Mimo Rúnara je u ní název obrazovky (bez záložek by nebylo vidět, kde člověk je).
- Nabídka se zavře výběrem, ťuknutím vedle a posunem kterýmkoli směrem. Při prvním spuštění se jednou rozbalí sama, až po okně „Where to start“.
- „Aa“ vpravo v témže řádku, jen kde je text ke čtení. Po dobu pozdravu zmizí nápis RÚNAR; místo se musí měřit až s ním pryč (`showTopbarGreeting`).
- Tlačítko runy dne na Rúnarovi jen do vytažení. Fotka na telefonu nejvýš `100svh - 160px`, ať se obrazovka vejde bez rolování.
- Počítač: ‹ › vedle šipky a klávesy se šipkami; myší se netáhne (vybíral by se text).

## Co se při stavbě nesmí rozbít
- `showAppTab('reading')` volá `_resetReadingTab` a **hotové čtení smaže**. Při posunu tam a zpět musí zůstat, i když se čtení právě píše.
- Posun do stran nesmí spustit posuvník hlasu (`runar-svicka.js`), posuvníky „Aa“ ani psaní v poli; dotyk do 20 px od okraje patří telefonu (krok zpět).
- Nepřihlášený nemá Rune of the Day: kruh má pět míst.
- `scripts/verify_zaklad_produkce.js` hlídá viditelné záložky; upravit s odkazem na DECISIONS.
- Strom pryč: `treeVisibleFor`, zmínky v `runar-privacy.html` (co se ukládá, ověřit proti kódu), řádek stromu v `kostra/KOSTRA.md`.

## Neověřeno
- Skutečný telefon (setrvačnost prstu, krok zpět v iPhonu), islandská nabídka, strom.
