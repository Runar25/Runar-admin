---
name: ostatni-session-hledej-list-sessions
description: Session Rúnara (Runar-tune, Rúnar V4, TREE, web) najdeš přes list_sessions, ne ListAgents; zprávu doručí send_message i nečinné session
metadata:
  type: feedback
spoust_zprava: <cross-session-message
---

Session Rúnara běží v desktopové appce. `ListAgents` je NEVIDÍ — ukazuje jen subagenty a živé peery. Seznam dá
`mcp__ccd_session_mgmt__list_sessions` (Runar-tune, Rúnar V4, Runar-TREE OF LIFE, Runar-web…) a zprávu doručí
`mcp__ccd_session_mgmt__send_message`, i když je session nečinná (`live: false` — tah se rozběhne sám).

**Why:** owner 2026-12-02: „každá session běží. proč si vymýšlíš, že neběží!?“ — CODE-read podle prázdného ListAgents
napsal, že Tune a V4 neběží, a předání dal ownerovi do code blocku místo doručení.

**How to apply:** předání jiné session = list_sessions → send_message (text podle [[handoff-text-in-code-block]] jen tehdy,
když send_message selže). Nikdy netvrdit „neběží“ bez list_sessions. Souvisí [[neposilat-praci-coworku]].
