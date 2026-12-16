# 2026-10-02-oblast-od-prvni-vety
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-11-28). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

Stav: lab z doby před pravidlem README (vzniklo 2026-10-02). Tenhle README VYGENEROVAL 2026-11-28 CODE-tune
z gitu a z odkazů v kánonu — otázku a výsledek lab nezapsal; čti odkazy níž (výsledek bydlí tam, ne tady).

## Commity (co se tu dělalo)
- 2026-10-02 CODE-tune: [tune] admin čte přes gpt-6.1-sol (reasoning low) + test oblasti od první věty (A/B/B2)
- 2026-10-03 CODE-tune: [tune] obraz podle oblasti: oblast vyřadí obrazy, které patří jen do jiných oblastí (v4.87)
- 2026-10-03 CODE-tune: [tune] obraz × oblast: zůstává A (owner) — B, B2, karta, D1, D2 nic lepšího; problém otevřený v BACKLOGu

## Kde se na lab odkazuje (výsledky a rozhodnutí)
- RUNAR_DECISIONS.md:7960 — - **„Pár čtení na 6.1":** 9 testovacích čtení z 2026-10-02 je v `docs/eval/2026-10-02-oblast-od-prvni-vety/` (EVAL_LOG 2026-10-02 (1)).
- RUNAR_DECISIONS.md:8006 — 2026-10-02 (1), 2026-10-03 (1) a (2); čtení vedle sebe `docs/eval/2026-10-02-oblast-od-prvni-vety/cteni_A_B_B2.md`.
- RUNAR_EVAL_LOG.md:481 — Ownerův nápad (Raidho): obraz jen jako prostředí, zbytek ze vstupu uživatele. Harness + texty: `docs/eval/2026-10-02-oblast-od-prvni-vety/`.
- RUNAR_EVAL_LOG.md:509 — 2026-10-02 (1), prompt s `READ_ENGINE` daného modelu; Kenaz už s „burns over the workbench" (v4.85). `docs/eval/2026-10-02-oblast-od-prvni-vety/`

## Soubory
- `cteni_A_B_B2.md`
- `test_b.js`
- `test_b.json`
- `test_b2.json`
- `test_b_modely.js`
- `test_b_opus5.json`
- `test_b_sol6.json`
