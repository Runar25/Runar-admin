# 2026-09-26-obrazy

Stav: lab z doby před pravidlem README (vzniklo 2026-09-26). Tenhle README VYGENEROVAL 2026-11-28 CODE-tune
z gitu a z odkazů v kánonu — otázku a výsledek lab nezapsal; čti odkazy níž (výsledek bydlí tam, ne tady).

## Commity (co se tu dělalo)
- 2026-09-26 CODE-tune: [tune] obrazy z GPT inspirace, kolo 1: +13 pro Fehu, Algiz, Othila, Raidho, Eihwaz, Laguz (v4.66)
- 2026-09-26 CODE-tune: [tune] obrazy z GPT inspirace, kolo 2: +12 pro Kenaz, Gebo, Isa, Perth, Tiwaz, Mannaz (v4.67)
- 2026-09-27 CODE-tune: [tune] obrazy z GPT inspirace, kolo 3: +16 pro runy s 6–7 obrazy a Blank (brána 16/18) (v4.72)
- 2026-09-28 CODE-tune: [tune] obrazy kola 3 zkrácené podle klíče (medián 17 → 12 slov, brána 12/15); Wunjo zeď a Berkana plachta pryč (v4.75)
- 2026-10-03 CODE-tune: [tune] Obraz Kenaz „stůl pod lampou“: brána Othila 2/3, do banky nešel · brána už neprozradí jméno Othily
- 2026-10-05 CODE-tune: [tune] Trajekt u Hagalazu přepsán: bouře rozbije okno a zhasne svíčky na stole (v4.96)
- 2026-10-05 CODE-tune: [tune] Krok B: obrazy Hagalazu dostaly druhý význam podle soudců k4 (nejčastější význam 33 % → 25 %)
- 2026-11-14 CODE-tune: [tune] golden + brána k5: nové vzorky po výměně obrazů Fehu a Othily (b2652a6), podklady brány
- 2026-11-14 CODE-tune: [tune] golden + brána k6: obrazy Fehu (kvásek) a Othily bez lidí, 5/5 kandidátů 3/3
- 2026-11-14 CODE-tune: [tune] golden + brána k7: kvásek bez „dies“ 3/3
- 2026-11-14 CODE-tune: [tune] golden + brána k8: obrazy bez zbytečné osoby 3/3
- 2026-11-14 CODE-read: [read] Postup tvorby obrazu na jednom místě + strojová kontrola tvaru; hook ho vypíše při dotyku nástrojů brány

## Kde se na lab odkazuje (výsledky a rozhodnutí)
- RUNAR_DECISIONS.md:7540 — nadpis popisu „Prázdná runa — Unknown“). Materiál `docs/eval/2026-09-26-obrazy/k3_*`.
- RUNAR_DECISIONS.md:7633 — neznal: *fyrir næturfrostið* 0×, *í fyrstu hlýju* 0×, *stöðvar ferjuna* 0×). Brána znovu (`docs/eval/2026-09-26-obrazy/k3z_*`):
- RUNAR_DECISIONS.md:8396 — jste postavili spolu) prošla taky 3/3 — zůstává v `docs/eval/2026-09-26-obrazy/kandidati_k4.json` jako rezerva.
- RUNAR_DECISIONS.md:8406 — - **Měření (kolo k4, `docs/eval/2026-09-26-obrazy/vyz_*`):** 2 soudci (subagenti, ne API), obraz + seznam významů runy bez jména
- RUNAR_DECISIONS.md:13237 — - **Ověřeno:** brána s popisy run (`docs/eval/2026-09-26-obrazy/`, kolo k5, tři slepí soudci): všechny čtyři 3/3. IS: Greynir čisté, vazby
- RUNAR_DECISIONS.md:13252 — - **Ověřeno:** brána s popisy run, kolo k6 (`docs/eval/2026-09-26-obrazy/`): všech pět kandidátů 3/3, včetně druhého kvásku („lyftir sér
- RUNAR_DESIGN.md:393 — `docs/eval/2026-09-26-obrazy/brana_build.py` + `brana_vyhodnot.py`) ·
- RUNAR_EVAL_LOG.md:595 — **Únik jména v bráně (opraveno):** builder `docs/eval/2026-09-26-obrazy/brana_build.py` nahrazoval jen základní tvar jména a popis
- RUNAR_EVAL_LOG.md:765 — **Data:** `docs/eval/2026-09-26-obrazy/` — `kandidati_k4.json`, `k4_*` (brána, 3 soudci) a `vyz_*` (významy, 2 soudci, pravidlo
- docs/archive/RUNAR_BACKLOG_hotovo.md:570 — `docs/eval/2026-09-26-obrazy/`); **kolo 3 hotové 2026-09-27** (+16: runy s 6–7 obrazy + Blank přerušení příběhu a zrcadlo; DECISIONS 2026-09-27 (14)).

## Soubory
- `brana_build.py`
- `brana_vyhodnot.py`
- `k1_is.json`
- `k1_klic.json`
- `k1_odpovedi.json`
- `k1_soudce1.txt`
- `k1_soudce2.txt`
- `k1_soudce3.txt`
- `k1_vysledek.json`
- `k2_is.json`
- `k2_klic.json`
- `k2_odpovedi.json`
- `k2_soudce1.txt`
- `k2_soudce2.txt`
- `k2_soudce3.txt`
- …
