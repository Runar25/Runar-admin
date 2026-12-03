---
name: write-for-owner-not-process
description: Ownerovi piš co je důležité (rozhodnutí/výsledek), ne proces „co jsi řekl / co budu hledat"
metadata:
  type: feedback
nosic: hooks/claude/runar-zprava-check.py — číslování, schovaná otázka, příkazy ownerovi
---

Zpráva ownerovi nese výsledek a rozhodnutí, ne proces („co jsem četl, co budu hledat“) ani výčet souborů a hashů.
- Co se změnilo v produktu, co teď funguje jinak a co potřebuješ od něj; hash jen do předávek mezi session.
- Čísla: owner jmenuje složky → každá vlastní sloupec, ne jen součet.
- Neohlašuj, co uděláš — udělej to v témže tahu.
- Žádné interní značky (číslo sekce, index úhlu, jméno funkce) bez věty, co to je a co se změní.
- Body i otázky číslované, otázku polož celou; nevyřízené otázky neopakuj ve stavových zprávách. Soubor celou cestou od C:. Zprávy jiných session mu nepřeposílej.
Hlídá hooks/claude/runar-zprava-check.py (číslování, schovaná otázka, příkazy ownerovi, celá cesta). Doklady: docs/archive/pamet-doklady/write-for-owner-not-process.md
