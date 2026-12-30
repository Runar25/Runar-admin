---
name: verify-agent-claims-about-code
description: "A handoff from another agent is a request, not a fact — verify every claim about code before acting on it"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
spoust_zprava: (?i)<cross-session-message|psáno proti commitu|handoff
---

Tvrzení jiné session (handoff, kritika, rozbor GPT / Gemini, i ownerův materiál) o kódu, souborech, faktech nebo vlastním přístupu je žádost o ověření, ne fakt.
- Než cokoli uděláš: nejlevnější kontrola, která by tvrzení vyvrátila (grep volajícího, přečti funkci, ls / diff cesty, dotaz do DB).
- Ověř i SOUSEDNÍ fakta, která handoff neřekl (tracked/untracked, kdo dál na věc sahá) — pravdivý handoff láká do pasti tím, co vynechá.
- Napřed „jak to je teď“ (změřit současný stav), teprve pak „šlo by to jinak“; doporučení nese měření ve stejné zprávě.
- „Nemám přístup / nejde to“ je tvrzení stejné váhy — vyzkoušej ho teď, ne podle vzpomínky.
- Původ piš přesně: „owner řekl“ jen z ownerova chatu, jinak „Cowork / CODE-read tvrdí“; shoda dvou session na 🔒/📜 není důkaz — jeden pas proti vnějšímu zdroji.
- Owner 2026-12-30: než zapíšeš nebo nahraješ, zkontroluj, že to jiná session udělala správně; co je vedle, oprav sám a řekni jí to (cizí soubor: `RUNAR_VLASTNIK_OK` s důvodem). Význam textů a jeho rozhodnutí neměň, to je otázka.
- Handoff nese „psáno proti commitu <hash>“; bez něj srovnej jeho předpoklady s HEAD sám.
Doklady a historie: docs/archive/pamet-doklady/verify-agent-claims-about-code.md
