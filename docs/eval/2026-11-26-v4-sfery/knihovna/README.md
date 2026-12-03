# Knihovna V4 — vstupy se známkou u zdroje (od 2026-11-28)

**Vlastní jen:** data vstupů V4 (zatím obrazy) a **známku každého vstupu přímo u něj** — kdo ji dal, kdy a proč. Owner 2026-11-28:
*„u všech bys měl dělat určitou poznámku jako silné, méně silné, slabé, klidně víc rozlišení. Potřebujeme si je známkovat, ale ne mít známky
jen zapsané v chatu. Mít to přímo u zdroje. Platí i pro ostatní vstupy … hlavně aby ses v tom vyznal a urychlilo to naši práci.“*
(Jiné než zamítnuté „známkování čtení testery“ v appce — DECISIONS 2026-10-31 (6); tohle jsou známky labu u vstupů.)

## Známky
| známka | význam | kdo ji smí dát |
|---|---|---|
| **A** | výborné | **jen owner** |
| **B** | silné | owner, soudci + stroj |
| **C** | použitelné | owner, soudci + stroj |
| **D** | slabé — přepsat, nebo nebrat | owner, soudci + stroj |
| **X** | vyřazeno — **nevracet** (docs/postup-obraz.md 1.1), důvod povinný | owner, soudci + stroj |
| **?** | nevíme — rozhodne až čtení | owner, lab |

**Platná známka** = poslední ownerova; když owner nehodnotil, poslední ostatní. Starší známky zůstávají v historii (nic se nepřepisuje).
**Štítky** (krátká hesla) nesou, *co* s položkou je: `chybi-pohyb`, `you-prepsat`, `personifikace`, `mozna-utecha`, `dnesni-slovo`, …

## Soubory a nástroj
- `obrazy.json` — obrazy (zatím z banky v2 pro 5 run, T0). Pole: `id`, `runa`, `en`, `is`, `vyznam`, `rezim`, `mechanismus`, `sila`,
  `stitky`, `historie` (`[{datum, kdo, znamka, proc}]`).
- `node docs/eval/2026-11-26-v4-sfery/knihovna/znamky.js` — kontrola (A jen od ownera, X s důvodem, každá položka známku má) a přehled
  `prehled.md` (seřazený podle platné známky).
- `node docs/eval/2026-11-26-v4-sfery/knihovna/znamky.js dej <id> <A|B|C|D|X|?> --kdo owner --proc "<ownerova slova>"` — připíše známku
  do historie. **Ownerovu známku z chatu zapisuje lab hned v témže tahu** (paměť znamky-u-zdroje).
- `pochvalene-obrazy.json` — **jediný rejstřík obrazů, které owner chválil** (druh: cit · prostředí · fyzický zákon · všední věc …; citace ownera
  ověřená v přepisu; co přebilo novější slovo; co je nejasné).
- `sfery-vrstvy.json` — vrstvy a sféry run, seznam jevišť; `obrazy-navrh.json` — obrazy podle systému ([../system-obrazu.md](../system-obrazu.md)),
  kontrola `node scripts/verify_obrazy_navrh.js`. `stare/` — odmítnuté a neplatné návrhy jen jako záznam (s ownerovými slovy).
- Další druhy vstupů (sféry, druhy pokračování, cesty definiční věty, tvary konce, věty runy dne) dostanou vlastní soubor se **stejným tvarem**
  `historie` + `stitky`, až budou mít data.
