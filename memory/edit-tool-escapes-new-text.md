---
name: edit-tool-escapes-new-text
description: "Edit tool na řádku s \\uXXXX (runar-translations.js) přepíše i NOVÝ text na escape sekvence; řádek se smíšenými escape a hotovými písmeny nenajde vůbec — tam patch skriptem"
metadata:
  type: feedback
spoust_soubor: v2/runar-translations.js
---

V souborech s `\uXXXX` (runar-translations.js, smíšené escape a hotová písmena) nástroj Edit zapíše i nový text jako escape, nebo řádek nenajde.
- Měň je patch skriptem: kotvu najdi podle jedinečného řetězce a nahraď celý řádek (`c.find` → `rfind(chr(10))` → `find(chr(10))`), nový text literálním UTF-8 (§11).
- Po každé změně `git diff -U0` a hledej nové `\u0` v přidaných řádcích.
- Opačný směr: `\u2028` v parametru Edit/Write se změní na skutečný znak; text `\uXXXX` do souboru jen skriptem (`chr(92) + 'u2028'`).
Hlídá scripts/utils/pravidla_pri_dotyku.py (sdílený soubor nástrojem Edit, neviditelný znak). Doklady: docs/archive/pamet-doklady/edit-tool-escapes-new-text.md
