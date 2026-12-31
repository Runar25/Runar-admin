---
name: v4-jak-pracujeme
description: V4 — owner staví texty po cestách návrhu; nad cestou definice (co věta říká, ne jak zní); stejný postup pro všechny části
metadata:
  type: feedback
spoust_soubor: docs/eval/2026-11-26-v4-sfery/**, docs/runy/**
---

Jak s ownerem stavíme V4 (H254, H258–H260, 2026-12-26/27); celé znění v rozcestníku
`docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, „How we work“:

1. Každá část (věta, Zrcadlo, Lucerna…) má cestu: návrh a posuny, u každého datum, co ho posunulo, text. Ukazuj celou cestu
   a celé čtení, ne vytrženou větu.
2. Nad cestou stojí definice se svou cestou: **co** část říká. Jak zní (tvary, jméno runy) je zvlášť.
3. Stejný postup platí pro všechny části; řekl to už 2026-12-26, znovu se neptat.
4. Plné cesty hlavně pro základní runy, které dělají vzor; u ostatních jen pár návrhů tam, kde vzor nefunguje.

**Why:** vytržené věty a míchání obsahu s formou ho vracely na začátek a rozhodoval o překonaném.
**How to apply:** před každým návrhem textu V4 otevři cestu té části; připomínka k jednomu místu mění jen to místo.

**Řádek karty k potvrzení:** anglický text dej hned pod číslo otázky, odsazený (aspoň 3 mezery), jinak ho `ano.py` k číslu nepřiřadí a owner musí potvrdit znovu (stalo se u otázky 150, 2026-12-30).

**Pravidlo k potvrzení jen s ukázkou** (owner 2026-12-30: *„se me ptas jestli ten radek plati aniz by jsi mi ukazal jedine cteni“*): vedle řádku
věta nebo celé čtení, na kterém je vidět, že drží, a protipříklad, který ho porušuje. Co se na textu ukázat nedá (vstupy pisatele, soubory), není otázka pro ownera.

**Kontrola dokumentů po dávkách** (owner 2026-12-30: *„potrebuje mit system cisty … budes davat davky souboru ktere spolu souvisi“*): Gemini kontroluje,
já chystám dávky (nejvýš 10 souborů + zadání pro Gemini se známými dírami), každý nález ověřím v souborech. Postup: lab kontroly systému §11.

**Závěr na jednom místě** (owner 2026-12-31, H347: *„nemelo by to byt takhle na vice mistech … zaver by mel byt urcity souhrn“* · *„na tvoji pamet se neda spolehnout“*):
k věci, o které se mluví, otevři napřed její list (Kenaz, jedno čtení: `docs/eval/2026-12-19-kontrola-systemu/list-kenaz-single.md`); po rozhodnutí ownera
se v témže tahu změní list; každý řádek listu nese kód H, takže rozhovor se dohledá `citace_ownera.py --ukaz`.
