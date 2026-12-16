---
name: naplanovana-uloha-povoleni
description: "Naplánovaná úloha založená ze session se nespustí v režimu Auto — zastaví se u prvního povolení a nikdo ho v noci nedá; dlouhou práci pusť v běžící session, nebo úlohu napřed vyzkoušej s ownerem"
metadata:
  type: feedback
spoust_zprava: (?i)napl[aá]nuj|naplánova|v noci|ve \d+:\d+|scheduled|údržb|udrzb
spoust_obsah: create_scheduled_task|run_scheduled_task
---

Úloha z `create_scheduled_task` běží v režimu, který je výchozí v nastavení Claude Code, ne v režimu session, která ji založila — nástroj to
při založení sám hlásí. Noční přestavba 2026-12-15 23:55 proto hned u `git pull` (23:55:35) čekala na povolení, nikdo ho nedal a v 00:44
se běh zastavil bez jediného commitu; owner předtím odpověděl, že režim Auto nastavil, a nikdo to neověřil.

**Why:** owner 2026-12-16: *„jak to že údržba neproběhla?“* — chtěl práci bez svého potvrzení; slib „spustí se ve 23:55“ stál na nastavení,
které nikdo nezkusil.

**How to apply:**
- Dlouhou práci, kterou owner chce „bez potvrzení“, pusť raději hned v běžící session (ta má svůj režim), ne jako naplánovanou úlohu.
- Musí-li to být úloha: hned po založení ji s ownerem pusť přes „Run now“ a ověř, že první příkaz (`git pull`) projde bez dotazu; teprve pak
  slib čas. Po běhu zkontroluj `list_task_runs` (stav `stopped` / `needs_input` = nedoběhla) dřív, než ownerovi řekneš, že je hotovo.
Souvisí [[ask-owner-for-checks-you-cannot-run]], [[break-your-own-work-before-reporting]].
