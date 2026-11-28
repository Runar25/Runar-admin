---
name: znamky-u-zdroje
description: Lab V4 — každý vstup má známku přímo v datech (knihovna/, A–D, X, ?, historie kdo/kdy/proč); ownerovu známku nebo poznámku z chatu zapsat hned v témže tahu
metadata:
  type: project
---

Známky vstupů V4 (obrazy, později sféry, druhy pokračování, cesty definiční věty, tvary konce, věty runy dne) žijí **u zdroje** —
`docs/eval/2026-11-26-v4-sfery/knihovna/` (README.md = systém, znamky.js dej … = zápis, docs/eval/2026-11-26-v4-sfery/knihovna/prehled.md = přehled). Ne v chatu.

**Why:** owner 2026-11-28: *„potřebujeme si je známkovat, ale ne mít známky jen zapsané v chatu. Mít to přímo u zdroje. Platí i pro ostatní
vstupy … hlavně aby ses v tom vyznal a urychlilo to naši práci.“* (Jiné než zamítnuté známkování čtení testery, DECISIONS 2026-10-31 (6).)

**How to apply:**
1. Ownerova známka nebo poznámka k vstupu z chatu → `node docs/eval/2026-11-26-v4-sfery/knihovna/znamky.js dej <id> <známka> --kdo owner
   --proc "<jeho slova>"` v témže tahu. Poznámka bez známky = záznam se `znamka: null` (nemění platnou známku).
2. A dává jen owner; „líbí se mi“ není A — zapiš jeho slova, známku vykládej opatrně a označ „výklad labu“.
3. Nový druh vstupu = vlastní soubor v knihovně se stejným tvarem (`historie`, `stitky`), ne nový systém.
Souvisí: [[v4-otevrene-otazky-8a]], [[cela-cesta-k-souboru]].
