---
name: cheapest-deciding-measurement-first
description: "Nez pustis drahe mereni (agenti, davky, workflow), udelej to NEJLEVNEJSI, ktere rozhodne, jestli ma smysl merit dal — a rekni dopredu, co ktery vysledek zpusobi."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-09-30T23:12:06.710Z
spoust_obsah: RUNAR_API_ANO|RUNAR_POKUS|\[\[nastroj:Agent\]\]
---

Před drahým měřením (agenti, workflow, dávky, API) napřed to nejlevnější, které rozhodne, jestli má smysl měřit dál.
- Nejdřív data, která už leží: DB, git, export, `najdi_cteni.js`, jeden grep — nula agentů.
- Před každým měřením tři věty: záměr (co rozhodne) · předpoklad (co udělám, když vyjde tak / onak) · proč právě tolik (nejmenší vzorek).
- Agenti a workflow jen na úzký nutný úkol, max 3–5; víc jen s ownerovým výslovným ano po odhadu tokenů (slepý soudce ≈ 0,2 M tokenů).
- API: do ~50 volání se počtem a cenou předem; nad ~50 jen s ownerovým ano k té velikosti; začni malým vzorkem a ukaž.
- Padne-li hypotéza cestou, zbytek dávky zastav; spadne-li běh na limitu, znovu ho nepouštěj bez ptaní.
- Nestav proces pro uklidnění: který případ by tohle zachytilo? Žádný → nedělej to. Pořadí: odeber možnost chyby › kontrola › pravidlo.
Doklady a historie: docs/archive/pamet-doklady/cheapest-deciding-measurement-first.md
