---
name: selhany-verifier-neni-vyvraceny-nalez
description: "Ve workflow splácne .filter(Boolean) „vyvráceno\" a „agent spadl\" do jednoho — selhané ověření se musí počítat a ohlásit zvlášť"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-09-22T09:17:36.046Z
spoust_obsah: filter\(Boolean\)|parallel\(|pipeline\(
---

Ve workflow vrací `agent()` null i když agent spadl (limit, chyba API) — `.filter(Boolean)` pak smíchá „vyvráceno“ s „nikdo neposoudil“.
- V posledním kroku spočítej a vrať tři čísla: nalezeno · s verdiktem · bez verdiktu.
- Selhané agenty čti z `journal.jsonl` (`agentId` → `label` z řádků `type:"started"`, hodnota v `type:"result"`).
- Neposouzené vypiš jmenovitě do BACKLOGu a ownerovi je nazvi „neposouzení kandidáti“, ne „čisté“ — zahozený signál se tváří jako dobrá zpráva.
Doklady a historie: docs/archive/pamet-doklady/selhany-verifier-neni-vyvraceny-nalez.md
