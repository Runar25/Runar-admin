---
name: protokol-externi-dokumenty
description: "Protokol pro externí dokumenty (patche, design docy): jak je přijímat a kam zapsat"
metadata:
  type: feedback
spoust_soubor: docs/inbox/**, docs/zdroje/**
spoust_zprava: <pasted_content
---

Dokument zvenku (patch, design doc, vložený text, rozbor GPT / Gemini):
1. Přečíst celý. 2. Audit: co už je v kódu, co je jen návrh, co je nové rozhodnutí (tvrzení ověřit — [[verify-agent-claims-about-code]]).
3. Text, ze kterého se rozhoduje, uložit doslova do `docs/eval/<lab>/konzultace/` nebo `docs/zdroje/` (hlavička Zdroj / Datum / Využito; soukromý do `soukrome/`).
4. Zapsat ke správnému vlastníkovi: rozhodnutí → DECISIONS · pravidlo → CLAUDE.md · strom → RUNAR_TREE · úkoly → BACKLOG.
5. Implementovat, co jde bez stromu a DB; co čeká, do BACKLOGu. 6. Říct, co bylo zapsáno kam.
Doklady a historie: docs/archive/pamet-doklady/protokol-externi-dokumenty.md
