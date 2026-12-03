---
name: sanity-check-measurements
description: Extrémně čistý výsledek měření (0/N, 100 %) je RED FLAG — ověř samotné měření protipříkladem, ne fragile bash-inline, než ho ohlásíš jako nález
metadata:
  type: feedback
nosic: hooks/claude/runar-zprava-check.py — pravidlo 10 (extrémní výsledek)
---

Extrémní výsledek (0/N, N/N, 100 %) je napřed podezření na měřák, ne nález.
- Ověř ho protipříkladem (vzorek, který by mu odporoval) nebo obrácenou pákou, teprve pak ohlas — a napiš, čím jsi ověřil.
- Regex a měření piš do `.js` / `.py` souboru, ne do `node -e` přes shell (escapování se tiše rozbije).
- Metrika na podlaze (baseline 0 %) nic neukáže — měř tam, kde má prostor.
- Páka musí hýbat vazbou, která výsledek drží: vytiskni sestavený prompt a najdi ji (číslo, „words“), měň JI.
- Opraví-li tě někdo číslem, přeměř načisto; slovo z jednoho vzorku není vada — opakuje-li se, změř ho.
Hlídá hooks/claude/runar-zprava-check.py (pravidlo 10). Doklady: docs/archive/pamet-doklady/sanity-check-measurements.md
