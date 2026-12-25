# Start appky: postupné odkrývání
**Stav labu:** uzavřený 2026-12-25, owner vybral A Rúnar mluví se svým pořadím (T-22, T-23; DECISIONS 2026-12-25 (4)) · **Založeno:** 2026-12-25, CODE-tune

**Otázka:** Jak dlouho trvá automatické přihlášení, co po odkrytí ještě přeblikne a jak má Rúnar přicházet?
**Výsledek:** přihlášení 1,5–2,4 s, na pomalé síti 8,1 s; tam se appka odkryje dřív, než je hotová. Ze tří návrhů vybral owner A; postavené a změřené níž.

## Zadání ownera (2026-12-25)
Texty a runa dne se mají ukazovat postupně, jako by to říkal Rúnar; první jeho fotka; dramatické a zajímavé, ne dlouhé. Napřed zjistit, jak dlouho trvá
automatické přihlášení: „apka se nacte a pak to vypada jako refresh a neco dalsiho se nacte a jeste jednou“.

## Měření (živá v985, druhé otevření, vymyšlený účet, zpomalený procesor 3×; skutečná odpověď Supabase z Islandu 0,2–0,8 s)
| situace | přihlášení a účet hotové | appka se odkryje | co se změní po odkrytí |
|---|---|---|---|
| otevřeno do hodiny | 1,5 s | 1,5 s | nic |
| po víc než hodině | 2,4 s | 2,4 s | nic |
| po hodině, pomalá síť (obnova 2,5 s, dotaz 0,7 s) | 8,1 s | 3,3 s (strop 3 s) | „you“ → jméno a počet run; pak pozdrav a tlačítko runy dne, text pod ním se posune o 35 px |

Příčiny: strop 3 s odkryje nehotovou appku; účet se čte dvakrát (po getSession a znovu po INITIAL_SESSION) a příznaky testera až po něm, ne spolu s ním.
Měření ukazuje počítač s podvrženým serverem, ne ownerův telefon.

## Návrh
1. **Přihlášení nesmí být vidět:** telefon si pamatuje poslední jméno, počet run a zda má runu dne; ukáže je hned a server je jen potvrdí. Účet jedním dotazem místo dvou kol. (V nahrávkách ještě není.)
2. **Tři podoby** (`navrhy-startu.gif`, `navrhy-startu.jpg`), appka celá od otevření při obnově 0,8 s: A Rúnar mluví 3,5 s · B světlo lucerny 3,2 s · C klid 2,1 s.
3. Celé jen při prvním otevření dne, jindy C; ťuknutí odkryje všechno hned; kdo má v telefonu vypnuté animace, dostane C.

Nahrávky: kopie `v2/` s jiným skriptem úvodu, prohlížeč 390 × 844.

## Postaveno (podvržený server, procesor 3× pomalejší, obnova 2,5 s, dotaz 0,7 s)
| situace | úvod skončí | co se změní po odkrytí lišty |
|---|---|---|
| druhé otevření po zavření | 5,0 s | nic, text se neposune |
| obnovení stránky | 2,3 s | nic |
| úplně první přihlášení na telefonu | 6,8 s (před zkrácením pauz) | nic; na účet se čeká, Rúnar mezitím mluví |

Nahrávky: `runar-mluvi.jpg` (průběh a tři podoby tlačítka), `runar-mluvi.gif` (tři podoby tlačítka vedle sebe: roste málo, roste z ničeho, jen se rozsvítí). V appce je první.
