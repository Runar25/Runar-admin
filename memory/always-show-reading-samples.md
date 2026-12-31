---
name: always-show-reading-samples
description: "Ownerovi ukázat konkrétní texty, ne jen verdikty; texty a návrhy pro Rúnara jen anglicky, česky se nepřekládají"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-08-26T20:31:04.443Z
spoust_soubor: docs/eval/**/README.md
---

**Každý návrh textu pro Rúnara (řádek karty, heslo runy, obraz, věta čtení, pravidlo pro model) se ukazuje jen anglicky, tak jak bude v souboru; česky se jen povídá okolo.** (owner 2026-12-25: „navrhy se delaji jen anglicky! mi komunikujeme cesky, ale texty pro runara anglictky. tim nerikam nic noveho.“ — řekl to už 2026-12-22 u čtení.)

**Navrhuju-li znění z jeho myšlenek, ukážu vedle něj jeho původní slova doslova a u každé části řeknu, co je jeho, co Gemini a co jsem přidal já.** (owner 2026-12-26: „tvoje prepisy jsou pro me nove! … potrebuju videt i tu myslenku“) Bez toho neví, co schvaluje.

**Stavbu nebo pravidlo mu ukazuj na skutečných čteních, která hodnotil, větu po větě. Jeho starší slova vždy spolu s tím, na co je říkal** (owner 2026-12-26: „bez toho na co jsem to rekl … vubec nevim co ta moje poznamka znamena“, „nemam nic hmatatelneho“). Řádky karty pod vlastními názvy bez příkladu jsou pro něj abstraktní.

**Větu čtení k rozhodnutí ukazuj vždy s větami nad ní, doslova a pod sebou** — u druhé věty i obraz (věta 1), také u ukázek „projde / neprojde“ (owner 2026-12-31, H350: „asi by jsi me musel ukazat presne ten obraz. 1 vetu at to muzu videt pod sebou“). Samotná věta ho nutí obraz si domýšlet a návaznost nepozná.

Když se generují nebo měří čtení, ukaž ownerovi v chatu i samotné texty (celá čtení), ne jen tabulky, počty a verdikty soudců — hned, ne na vyžádání. Text čtení **jen anglicky**, česky se nepřekládá (owner 2026-12-22).
- K textu vždy i instrukce, které do čtení vstoupily: user message, nebo aspoň losy (obraz, focus, úhel, délka, konec); u srovnání přesně ty řádky, které se liší.
- Ve vzorku nic o uživateli — ani jméno, ani jeho otázku (`najdi_cteni.js` jméno maskuje; ručně zadané jméno přepiš sám).
- Delší dávky navíc ulož do repa jako čitelný doc.
Doklady a historie: docs/archive/pamet-doklady/always-show-reading-samples.md
