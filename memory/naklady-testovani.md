---
name: naklady-testovani
description: "Náklady testování: testovací čtení píšeš sám, slepé souzení subagentem; API jen pro produkční model a srovnání modelů, malý vzorek (KUKY 2026-08-23, 2026-09-10)"
metadata:
  type: feedback
spoust_soubor: docs/eval/**, docs/kostra/**
spoust_obsah: vypis_v2|\.postav\(|buildReadingPrompt|buildSysPrompt|RUNAR_POKUS=|DRAWN RUNE|End on one |/v1/responses|chat/completions|messages\.create
---

Testovací čtení a soudce dělá session v předplaceném Claude Code; API jen tam, kde to jinak nejde.
- Prompt se staví produkční cestou (buildery přes `vm`, seedovaný `Math.random`); krok „prompt → text“ píšu sám v konverzaci.
- Slepé souzení dělá čerstvý subagent, který dostane jen maskovaný text a seznam run; do zadání pisatele „You do not know today's date or the season.“
- API: hon na produkční vadu (subagent ji nenapodobí) a srovnání modelů / chování modelu na změnu promptu — vždy malý pilot, velikost schvaluje owner.
- Změna soudce = čísla nejsou přímo srovnatelná se staršími; poznamenat u měření.
Doklady a historie: docs/archive/pamet-doklady/naklady-testovani.md
