---
name: parallel-code-sessions-collision
description: Jak se nepřepisovat s druhou Code session ve sdíleném stromě — pathspec commit, sdílený soubor přes commit_vlastni.py, status před sáhnutím
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 19d97179-39e7-4098-bebb-c437e7df8e6e
  modified: 2026-10-10T18:07:03.671Z
nosic: scripts/utils/commit_vlastni.py + hooks/pre-commit.py (sdílené soubory jen přes commit_vlastni)
---

Ve sdíleném stromě a indexu pracuje víc session naráz (i uvnitř jedné lane); kolize vznikají před commitem, kam git nevidí.
- Sdílený soubor (DECISIONS, BACKLOG, DESIGN, memory, `_SDILENE`) jen přes `commit_vlastni.py` (`cv.cti` + `cv.zapis`, pak `commit`) — vynucuje pre-commit.
- Ostatní úzce: `git commit -F msg -- <cesty>`; pathspec nikdy prázdný (přiřaď ho před kontrolou, ne za `;`), holý commit ani `git add -A` nikdy.
- Kontroly, kterých se změna týká, pusť PŘED commitem — commit může na server vynést cizí push dřív, než proběhne tvůj pre-push.
- Sdílený doc commituj hned po zápisu; necommitnutý záznam v DECISIONS shodí pre-push všem.
- Před sáhnutím na tracked soubor `git status -- <cesta>`; před citací z produkčního souboru ho přečti znovu (zastarává během session).
- Rozdělání sdíleného commitu: napřed kopie souboru do scratchpadu, pak ověř `git diff`, že cizí část je zpět.
- Úpravu kontroly nebo smoke dolaď v kopii, do stromu až hotovou; cizí rozdělaná práce tě shodí → napiš té session, `--no-verify` ne.
Doklady a historie: docs/archive/pamet-doklady/parallel-code-sessions-collision.md
