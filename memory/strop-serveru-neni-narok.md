---
name: strop-serveru-neni-narok
description: Limit v proxy (MONTHLY_LIMITS, VOICE_MONTHLY_LIMIT_TESTER…) je horní mez, ne nárok uživatele — co tier dostane, ověř průchodem appkou (co se mu nabídne), ne čtením stropu
metadata:
  type: feedback
spoust_obsah: MONTHLY_LIMITS|VOICE_MONTHLY_LIMIT
---

Strop na serveru (`VOICE_MONTHLY_LIMIT`, `MONTHLY_LIMITS`) říká jen, kde server zastaví — ne co uživatel dostane.
- Než napíšeš „tier X dostane N…“, projdi tok: kolik čtení X má (volné, měsíční, kredity) → co mu appka nabídne → teprve pak strop; nárok je to nejmenší.
- `uz_vime.js` na pojem (hlas, Ask, čtení) před tvrzením o nároku; předávka s tvrzením o nároku = napřed ověřit (druhá session ji převezme doslova).
- „Zásady uvádějí X“ ověř na veřejné stránce `v2/runar-privacy.html` (EN i IS), ne v interním `RUNAR_PRIVACY.md`.
Doklady a historie: docs/archive/pamet-doklady/strop-serveru-neni-narok.md
