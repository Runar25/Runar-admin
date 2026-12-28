---
name: soubory-do-schranky
description: ke každému souboru, který ownerovi ukazuju, dát jedním klikem kopírování do schránky
metadata:
  type: feedback
spoust_zprava: (?i)gemini|schr[aá]nk|zkop[ií]r
---

Owner 2026-12-28: soubory, které mu ukazuju, chce zkopírovat do schránky jedním klikem.

**Why:** nosí je do Gemini.

**How to apply:** ke každému takovému souboru jeden řádek v bloku `powershell` (má tlačítko Run): `Set-Clipboard -LiteralPath "C:\...\soubor.md"` (zkopíruje soubor, v Gemini Ctrl+V); víc souborů i jedním příkazem s čárkou. Odkaz s celou cestou zůstává ([[cela-cesta-k-souboru]]).

**2026-12-28 změna:** kopírování do schránky ownerovi přestalo fungovat, chce soubory rovnou otevřené v Průzkumníku (`mcp__ccd_host__reveal_path`). Soubory k sobě (kopie do `C:/Users/zkuku/Downloads/pro-gemini`), ať je vybere naráz; kopie po každé změně obnovit. Text výš o schránce neplatí.
