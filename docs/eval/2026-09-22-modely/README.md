# 2026-09-22-modely
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-11-28). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

Stav: lab z doby před pravidlem README (vzniklo 2026-09-22). Tenhle README VYGENEROVAL 2026-11-28 CODE-tune
z gitu a z odkazů v kánonu — otázku a výsledek lab nezapsal; čti odkazy níž (výsledek bydlí tam, ne tady).

## Commity (co se tu dělalo)
- 2026-09-22 CODE-read: [read] eval: sedm modelu, jedno cteni — cena, rychlost, uniky, IS gramatika, slepe poradi
- 2026-09-22 CODE-read: [read] eval: Opus 5 x gpt-6-sol — iterace na jednom cteni, pak 5 run + 2x Norns
- 2026-09-22 CODE-read: [read] eval: Norns zaver u gpt-6-sol — pomohlo odebrat seznamy klicovych slov, presun fraze nic neprokazal
- 2026-09-23 CODE-read: [read] eval: Norns zaver u gpt-6-sol v EN — bez seznamu klicovych slov taky cisty; opraveny detektor
- 2026-09-23 CODE-read: [read] eval: pilot identity run bez seznamu klicovych slov (Norns, gpt-6-sol) — zadny propad, jedna vada
- 2026-09-23 CODE-read: [read] eval: vetsi identitni beh — seznamy klicovych slov u solu neodebirat, jedno slovo je nejhorsi
- 2026-09-23 CODE-read: [read] IS gramatika: test opravneho pruchodu + ownerova rozhodnuti (vzdy do korekci, pravidla smi test upravit, smycka)
- 2026-09-23 CODE-read: [read] vetsi test korektoru na 30 ownerovych IS ctenich: 10 oprav, 3 skody — sam o sobe neni bezpecny
- 2026-09-23 CODE-read: [read] eval: opisovani obrazu u gpt-6-sol (EN) — paka je videni, ne slova
- 2026-09-23 CODE-read: [read] varka k vete za obrazem: prevideni ano, celkove lepsi ne, u Opus 4.8 unik rozkazu -> toto zneni NE
- 2026-09-23 CODE-read: [read] oprava rozkazu (owner), runa jedna uz v produkci, zneni "one detail", uhel [4] + zvuk
- 2026-09-24 CODE-read: [read] varka zneni "one detail": prevypraveni obrazu klesa u obou modelu, celkove lepsi cteni nezjisteno

## Kde se na lab odkazuje (výsledky a rozhodnutí)
- RUNAR_DECISIONS.md:6885 — **Oprava čísla:** dřívější „0,2 centu" byl chybný odhad; podle ceníku v měřicích skriptech (`docs/eval/2026-09-22-modely/skripty/run.js`: sol 2 $/10 $, luna 0,1
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4313 — Podklady → `docs/eval/2026-09-22-modely/` (prompty, všech 42 odpovědí s usage, metriky, klíč, slepé soubory, soudy, skripty).
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4360 — Podklady → `docs/eval/2026-09-22-modely/varka/` (prompty, všechna čtení, iterace, dvojice, soudy, skripty).
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4383 — a place, or that its gift remains"*) — neladěno. Podklady → `docs/eval/2026-09-22-modely/varka/norns-iterace.jsonl`.
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4440 — Podklady → `docs/eval/2026-09-22-modely/identita/`.
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4478 — Podklady → `docs/eval/2026-09-22-modely/identita2/`.
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4517 — **Hranice:** 7 známých chyb, 12 čistých textů, jeden korektor, jedna úroveň. Podklady → `docs/eval/2026-09-22-modely/oprava/`.
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4550 — Podklady → `docs/eval/2026-09-22-modely/oprava/vetsi-test-zmeny.json`.
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4596 — Podklady → `docs/eval/2026-09-22-modely/opis/opis-vysledky.json` (všech 47 textů + měření).
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4643 — Podklady → `docs/eval/2026-09-22-modely/opis/varka/` (prompty, 112 textů, měření, slepé i odslepené soudy, klíč, souhrn
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4729 — Podklady → `docs/eval/2026-09-22-modely/opis/varka/` (rameno `detail` ve `vysledky.jsonl`, `soudy2-*`, `mereni3.json`,
- docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md:4771 — Podklady → `docs/eval/2026-09-22-modely/opis/is/`, `…/opus5-vs-opus48/`, `…/opis/varka/` (rameno `detail_u1`, Opus 5),

## Soubory
- `identita`
- `identita2`
- `klic.json`
- `metriky.json`
- `opis`
- `oprava`
- `opus5-single-norns`
- `opus5-vs-opus48`
- `prompt-en.json`
- `prompt-is.json`
- `skripty`
- `slepe-en.txt`
- `slepe-is.txt`
- `soudy.json`
- `varka`
- …
