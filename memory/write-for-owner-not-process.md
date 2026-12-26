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
- Začni odpovědí na to, na co se ptal. Ukázku čtení dej celou a **jen anglicky, bez českého překladu** (owner 2026-12-22, pro všechny session: *„preklad do cestiny zni hrozne pos mi to jebn anglicky … cestina to zbytecne komplikuje“*); česky je jen vysvětlení kolem, ne seznam útržků; otázka stojí sama: věci, o kterých se ptá, **cituje** (ne „ty tři definice“) a v závorce řekne, ke kterému bodu zprávy patří, např. „(k bodu 5)“ — jen odkaz bez citace nestačí (owner 2026-12-08: *„popsal jsi to v takových zkratkách, že tomu sotva rozumím“*; 2026-12-19: *„pokud mi klades otazku odkazuj na ktere bod se to vztahuje!! ja nevim o kterych ted mluvis a je to pro me hadani!!“*).
- Každé tvrzení o appce (délka, paměť, co kdo vidí) napřed ověř v datech nebo v kódu; číslo ze zadání není číslo z provozu (owner 2026-12-08: *„naposledy, kdy mi něco tvrdíš a nezjistíš si to“*).
- Body i otázky číslované, otázku polož celou; nevyřízené otázky neopakuj ve stavových zprávách. Soubor jako klikací odkaz ([[cela-cesta-k-souboru]]). Zprávy jiných session mu nepřeposílej.
Hlídá hooks/claude/runar-zprava-check.py (číslování, schovaná otázka, příkazy ownerovi, celá cesta). Doklady: docs/archive/pamet-doklady/write-for-owner-not-process.md
