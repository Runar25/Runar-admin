---
name: handoff-text-in-code-block
description: "Anything Kuky has to relay to another session goes in a fenced code block so he can copy it in one click"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
nosic: nevynutitelné — od 2026-12 si session píšou přímo (SendMessage), owner text nepřenáší; zbytek je úsudek
---

Text, který má owner předat jiné session nebo vložit do jiného nástroje, patří do bloku kódu (kopírování jedním klikem); obsah pro příjemce dovnitř, ne pod blok.
- Od 2026-12 si session píšou samy (SendMessage) — owner text nepřenáší; blok je jen pro to, co opravdu vkládá on (SQL, příkaz, text do Cowork).
- Test u každé věty: potřebuje ji příjemce? → do bloku. Je pro ownera (rozhodnutí, mez tvrzení)? → smí ven. Ani jedno → nepsat.
- Předávka jen pro ZMĚNY; „beze změny / jen informace“ se zapíše tam, kde ji druhá session najde (BACKLOG, doc), ownerovi nanejvýš věta.
- Mezi CODE session žádný blok přes ownera — přímo zprávou nebo do BACKLOGu.
Doklady a historie: docs/archive/pamet-doklady/handoff-text-in-code-block.md
