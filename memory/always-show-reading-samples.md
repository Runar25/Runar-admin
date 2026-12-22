---
name: always-show-reading-samples
description: "Ownerovi vždy ukázat konkrétní texty čtení, ne jen výsledky měření a verdikty"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-08-26T20:31:04.443Z
spoust_soubor: docs/eval/**/README.md
---

Když se generují nebo měří čtení, ukaž ownerovi v chatu i samotné texty (celá čtení), ne jen tabulky, počty a verdikty soudců — hned, ne na vyžádání. Text čtení **jen anglicky**, česky se nepřekládá (owner 2026-12-22).
- K textu vždy i instrukce, které do čtení vstoupily: user message, nebo aspoň losy (obraz, focus, úhel, délka, konec); u srovnání přesně ty řádky, které se liší.
- Ve vzorku nic o uživateli — ani jméno, ani jeho otázku (`najdi_cteni.js` jméno maskuje; ručně zadané jméno přepiš sám).
- Delší dávky navíc ulož do repa jako čitelný doc.
Doklady a historie: docs/archive/pamet-doklady/always-show-reading-samples.md
