---
name: read-token-from-clipboard
description: Admin token pro eval dávky si načti ze schránky přes read_clipboard a zapiš sám; owner ho nevkládá do souboru
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-08-16T19:12:16.561Z
spoust_obsah: (?i)eval.?token|RUNAR_EVAL_TOKEN
---

Vypršený eval token (`C:\Users\zkuku\.runar-eval-token`, platí 60 min) owner zkopíruje do schránky a napíše „mám“; zbytek je na mně.
- Do konzole (shrine i appka) posílej vždy přesně: `copy((await sb.auth.getSession()).data.session.access_token)` — token jde do schránky, v konzoli se nevypíše.
- Pak `Get-Clipboard` → `Set-Content -Path 'C:\Users\zkuku\.runar-eval-token' -Encoding ascii -NoNewline`; token nikdy nevypisovat do chatu.
- Ownera nežádat o ruční vložení do souboru; v konzoli nikdy nepřiřazovat do `t` (překladová funkce — shodí stránku).
Doklady a historie: docs/archive/pamet-doklady/read-token-from-clipboard.md
