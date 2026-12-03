---
name: cela-cesta-k-souboru
description: Ve zprávě ownerovi každý soubor celou cestou od disku (C:\Users\zkuku\Downloads\Runar-admin\…), nikdy zkráceně „t0\vyber.md“ nebo „ve stejné složce“
metadata:
  type: feedback
nosic: hooks/claude/runar-zprava-check.py — pravidlo 8 (celá cesta)
---

Každý soubor, který ownerovi zmíním, píšu **celou cestou od disku**, ne zkratkou ani „ve stejné složce“.

**Why:** owner 2026-11-28 nad zprávou, kde stálo „`t0\vyber.md`“ a „pořadí obrazů ve `vyber.md` ve stejné složce“: *„tohle na mě nezkoušej.
Napiš mi tu ten soubor, ať ho můžu jednoduše najít a kopírovat.“* Zkrácenou cestu musí skládat sám.

**How to apply:** `C:\Users\zkuku\Downloads\Runar-admin\docs\eval\…\soubor.md` celá, u každého souboru zvlášť, i když jich je víc ve stejné
složce. Když owner má něco z obsahu vybrat (např. obrazy), dej mu obsah rovnou do zprávy a cestu k souboru navíc.
Souvisí: [[bez-okna-s-otazkou]].
