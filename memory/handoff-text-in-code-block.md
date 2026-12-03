---
name: handoff-text-in-code-block
description: "Anything Kuky has to relay to another session goes in a fenced code block so he can copy it in one click"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
nosic: nevynutitelné — od 2026-12 si session píšou přímo (SendMessage), owner text nepřenáší; zbytek je úsudek
---

Any text Kuky is meant to pass on to another session — instructions for Cowork, for CODE-tree, a handoff, a SQL block, anything he relays rather than reads — goes in a fenced code block, so it renders with a copy button. Never as prose he has to select by hand.

**Why:** he is the message bus between Code, CODE-tree and several Cowork sessions, so he relays text constantly. Manually selecting multi-paragraph prose on every handoff is friction he should not be paying. His words: „davej ty instrukce pro COWORK a CODE-tree do ramecku s moznosti copy text. at to nemusim manualne selectovat."

**Numbering questions** → [[write-for-owner-not-process]] (the one place that rule lives).

**How to apply:** wrap the relayed block in ``` fences. Keep my own analysis and reasoning OUTSIDE the block as normal prose — the block holds only what the other session should receive, so he can copy it whole without editing. Same for SQL he has to run (already the habit) and for anything I ask him to paste into another tool. Related: [[paste-sql-explicitly]], [[cheapest-deciding-measurement-first]].

⚠️ **Rozhodující je KOMU to je, ne jestli je to analýza (KUKY 2026-09-11).** Věta výš („moje
analýza zůstává venku jako próza") mě svedla: napsal jsem handoff do bloku a POD něj pořadí
práce pro CODE-tune — tedy obsah pro příjemce, položený mimo to, co se příjemci předává.
Owner: *„proč bych mu něco takového měl říkat? Já mu dávám handoff, a pokud mu chceš něco
sdělit, tak to dej do něj, jinak to nepiš. Mně to je úplně jedno!"*

**Test před každou větou pod blokem: potřebuje to vědět PŘÍJEMCE?**
- ano → **patří to dovnitř bloku.** Priority, pořadí práce, varování, „nedělej tohle první" —
  to všechno je obsah handoffu, ne komentář k němu.
- ne → smí zůstat venku, ale jen když je to **skutečně pro Kukyho**: rozhodnutí, které má
  udělat on, nebo přiznaná mez mého vlastního tvrzení.
- ani jedno → **nepsat vůbec.** Kuky není kurýr mých poznámek o cizí práci.

⚠️ **Handoff jen pro ZMĚNY, ne pro obecné informace (KUKY 2026-10-03).** Dal jsem mu handoff pro CODE-tune
s odpovědí na jejich otázku, kde stálo hlavně „nic neměň, je to správně". Owner: *„proč mi dávat handoff
s tím, že se nic nemění? to mu mám předávat nic neříkající informace? to mu to někam zapiš, ale mě tím
neotravuj. já si to tam musím číst, abych zjistil, že tam není nic důležitého. handoff děláme pro změny."*
**How to apply:** příjemce má něco ZMĚNIT nebo udělat → handoff (v bloku). Jen informace / potvrzení /
„beze změny" → zapsat tam, kde to druhá session najde (BACKLOG u souvisejícího úkolu, doc, který čte) a
ownerovi o tom nanejvýš jednu větu, žádný blok k přeposlání.

⚠️ **Mezi CODE session žádný blok pro ownera — zapsat do BACKLOGu a hotovo (KUKY 2026-11-14).** Zapsal jsem úkol pro CODE-tune do
`RUNAR_BACKLOG.md` a k tomu ownerovi vložil blok „Text pro CODE-tune“. Owner: *„co píšeš code tune, neposílej mně. to už jsme si snad
řekli, jak to bude vypadat.“* CODE-tune si položku z BACKLOGu vzal sám do půl hodiny, bez ownera.
**How to apply:** úkol pro jinou CODE session = položka v `RUNAR_BACKLOG.md` (s ownerovými slovy, souborem a řádkem) + commit; ownerovi
jedna věta, že je zapsáno. Blok k přeposlání jen pro příjemce, který do repa nevidí.
