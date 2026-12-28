---
name: podagent-vidi-zpravu-ownera
description: Podagent dostane ownerovu poslední zprávu; slepý čtenář pak není slepý, když zpráva obsahuje hodnocený text
metadata:
  type: reference
spoust_soubor: docs/slepy-ctenar.md
---

Podagent spuštěný v tahu, kde owner poslal zprávu, ji dostane s sebou (v přepisu podagenta jako `queued_command`), i s vloženým rozborem.

**How to apply:** slepého čtenáře a čistého pisatele pusť, když zpráva neobsahuje hodnocený text; jinak to ownerovi řekni. Ověř v `subagents/agent-<id>.jsonl`. Souvisí [[soudce-vidi-jen-co-uzivatel]].
