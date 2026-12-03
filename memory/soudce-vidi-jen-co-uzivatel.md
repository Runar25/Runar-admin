---
name: soudce-vidi-jen-co-uzivatel
description: "Slepý soudce smí dostat jen to, co vidí uživatel (text čtení + UI), nikdy obsah promptu (obraz, aspekt); a výstupy před nasazením přečti SÁM očima uživatele"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-09-29T18:22:06.881Z
spoust_obsah: (?i)soudc|judge
---

Slepý soudce čtení dostane jen to, co vidí uživatel (text čtení, jméno runy, oblast) — nikdy obsah promptu (obraz, aspekt, pokyny).
- U každého pole zadání soudce: vidí tohle uživatel v appce? Ne → ven. Kritérium, které obraz potřebuje, dej zvlášť; srozumitelnost vždy bez obrazu.
- Před nasazením přečti pár výstupů z každého ramene sám jako uživatel bez promptu v hlavě (dává každé „she/he/it“ smysl jen z textu?).
- Nález soudce (i GPT, Gemini) je podnět k ověření, ne vada; „you“ ve čtení samo o sobě prohřešek není — posuď celý text.
Doklady a historie: docs/archive/pamet-doklady/soudce-vidi-jen-co-uzivatel.md
