---
name: break-your-own-work-before-reporting
description: "Po každém hotovém kusu práce na něj zaútoč SÁM a teprve pak ho ohlas — nečekej, až si to owner vyžádá"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
  modified: 2026-10-10T18:58:56.772Z
nosic: CLAUDE.md §25 (napřed se sám vyvrať) — tahle paměť nese jen doklady
---

Hotovou práci ohlas až po vlastním pokusu ji rozbít: „hotovo, tohle jsem na to zkusil a tohle přežilo“, ne jen „ověřeno golden“.
- Útoky: jinou cestou (jiný builder, jazyk, vlastní postava, chybějící pole) · proti vlastnímu měřidlu (chytí i parafrázi?) · všechny stavy, ne šťastnou cestu.
- Před hlášením vypiš ownerovy věty ze zadání a u každé, čím je ve výsledku splněná (číslo, obrázek, test); co nejde, je nález.
- Měř v prostředí, kde se owner dívá (výchozí hodnoty, ne tvoje uložené); po změně modelu projdi všechno, co o něm mluví (UI, texty, reset, docs).
- U stromu a UI: vykresli celek vedle naposledy přijaté verze; u UI srovnej `getComputedStyle` prvku se sousedem a projdi jazyky a stavy.
- Text čtení rozeber sám, než ho ukážeš: co nabízí, obě strany napětí, co se mezi větami zvedá, není-li otázka hádanka; verdikt slepého čtenáře to nenahradí (owner 2026-12-30, H314).
- Útok, který něco najde, převeď na test, který to hlídá dál. Platí CLAUDE.md §25.
Doklady a historie: docs/archive/pamet-doklady/break-your-own-work-before-reporting.md
