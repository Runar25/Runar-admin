---
name: rekni-kterou-variantu-testujes
description: "Než pustíš test, napiš jednou větou, kterou variantu testuje a kterou ne — a ta varianta musí stát v docu"
metadata:
  node_type: memory
  type: feedback
spoust_soubor: docs/eval/**, docs/kostra/**
spoust_obsah: vypis_v2|\.postav\(|buildReadingPrompt|buildSysPrompt|RUNAR_POKUS=|DRAWN RUNE|End on one |/v1/responses|chat/completions|messages\.create
---

Před každým testem jedna věta: „testuju variantu X (definice …), netestuju Y“ — owner tak omyl chytí v první zprávě.
- Varianta i její definice stojí v docu (rámec toho, co se testuje) a čte se odtamtud, ne z paměti konverzace.
- Varianty ≠ nálezy: když owner volí, zapiš volbu i to, mezi čím volil.
- Test se staví z rámce té věci, ne automaticky z produkce (Vegvísir není spread ani Ask); předpověď nepodávej jako fakt.
Doklady a historie: docs/archive/pamet-doklady/rekni-kterou-variantu-testujes.md
