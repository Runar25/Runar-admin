# Zadání pro appku: písmo, „Aa“, pohyb do stran, strom pryč (schváleno)

DECISIONS 2026-12-26 (1) a 2026-12-26 (2). Nasazuje se **naráz**, hned po appce web. Základ kódu: 594d8b6 (Literata), brát z gitu.

| část | podle čeho |
|---|---|
| velikosti, barvy, rozložení | `docs/nahledy/2026-12-26-cela-appka/navrh.css` a jeho README (meze); náhled `docs/nahledy/2026-12-26-cela-appka.html` |
| „Aa“ | ukládání a texty z `docs/nahledy/2026-12-25-literata/aa.patch`, umístění níž |
| pohyb, šipka, nabídka: telefon | `docs/nahledy/2026-12-26-pohyb-do-stran.html` |
| totéž: počítač | `docs/nahledy/2026-12-26-pocitac.html` |
| CSS snímků (Rúnarova obrazovka, pozdrav) | `posun_zaklad.css` tady |

## Pohyb a nabídka
- Kruh bez konce: Rúnar → Rune Reading → Journal → Runes Collection → Life Rune → Rune of the Day → Rúnar. Rúnar je vlastní obrazovka, ne vršek čtení.
- Šipka v řádku 26 px pod horní lištou, na každé obrazovce, i po sjetí dolů. Mimo Rúnara je u ní název obrazovky.
- Nabídka: pět položek **bez RÚNAR** (owner: zabírá místo); k Rúnarovi vede posun a nápis RÚNAR v liště (`_domuAppky`).
- Zavře se výběrem, ťuknutím vedle a posunem kterýmkoli směrem. Při prvním spuštění se jednou rozbalí sama, až po okně „Where to start“.
- „Aa“ vpravo v témže řádku, jen kde je text ke čtení. Při otevřeném panelu „Aa“ a u textů se „?“ schová.
- Po dobu pozdravu zmizí nápis RÚNAR; místo se musí měřit až s ním pryč (`showTopbarGreeting`), jinak se islandský pozdrav na 360 a 390 px neukáže.
- Tlačítko runy dne na Rúnarovi jen do vytažení. Fotka na telefonu nejvýš `100svh - 160px`, ať se obrazovka vejde bez rolování.
- Počítač: ‹ › vedle šipky a klávesy se šipkami (ne při psaní v poli), myší se netáhne. Nabídka v jednom řádku 46 px, vpravo připnutí; stav si appka pamatuje.
  Připnutá nabídka nahradí řádek se šipkou, obsah se posune pod ni a Rúnar je vidět celý (nejvýš `100vh - 96px`).

## Co se při stavbě nesmí rozbít
- `showAppTab('reading')` volá `_resetReadingTab` a **hotové čtení smaže**. Po odchodu a návratu musí zůstat, i když se čtení právě píše.
- Posun do stran nesmí spustit posuvník hlasu (`runar-svicka.js`), posuvníky „Aa“ ani psaní v poli; dotyk do 20 px od okraje patří telefonu (krok zpět).
- Nepřihlášený nemá Rune of the Day: kruh má pět míst, nabídka čtyři.
- `scripts/verify_zaklad_produkce.js` hlídá viditelné záložky; upravit s odkazem na DECISIONS. `.hero-sub` a `scripts/protipriklady.py` viz README celé appky.
- Strom pryč: `treeVisibleFor` vrací ne, kód zůstává; zmínky v `runar-privacy.html` (co se ukládá, ověřit proti kódu), řádek stromu v `kostra/KOSTRA.md`.

## Vyzkoušet před nasazením
- Skutečný telefon (setrvačnost prstu, krok zpět na iPhonu), IS nabídka na 360 px, návštěvník, rune_seeker i admin.

## Dva sloupce na počítači (DECISIONS 2026-12-26 (3))
- Runes Collection od 1000 px: mřížka vlevo, vysvětlení vybrané runy vpravo, podle `docs/nahledy/2026-12-26-pocitac.html`.
- Journal: celý nový vzhled včetně dvou sloupců podle `docs/nahledy/2026-12-26-denik/README.md` (schváleno, DECISIONS 2026-12-26 (4)). Nasadit s ostatním naráz.
