# Pojistka „the rune does not say…" v Asku — nese ji sloveso SAY v pravidlech? (CODE-read, 2026-10-06)
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-10-06). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

Handoff CODE-tune proti `5c28c3a`. Výsledek vlastní `RUNAR_EVAL_LOG.md` 2026-10-06 (záznam „Ask pojistka × say").
Navazuje na `docs/eval/2026-10-06-ask-otazky/` (CODE-tune, pokus A) — týž harness, táž čtení, tytéž tipy, jejich `rozbor_slova.js`.

| soubor | co |
|---|---|
| `ask_say.js` | P0 produkce · V obě věty „say what the runes … hold" jiným slovesem · R obráceně „say plainly what the runes … say"; gpt-6-sol jako callSol, n = 18 na rameno |
| `ask_say.json` | kolo 1 — 54 odpovědí, ⚠️ vstup S řádkem ✦ (produkce ho Asku neposílá) |
| `ask_zdroj.js` (+ `ask_zdroj.json`) | rámec „runa nese obsah“: P0 · X bez rámce · Y runa „says“, n = 30, vstup bez ✦ |
| `rozbor_podmet.js` | kdo „neříká“ — podmět pojistky (runa × čtení/obraz), Fisher, půlky |
| `ask_say_kolo2.json` | kolo 2 — 54 odpovědí, vstup jako v produkci (✦ odříznutý); `KOLO1=1` vrátí starý vstup |

Vstupní čtení (ownerova, nesou jméno) jen lokálně: `C:\Users\zkuku\runar-eval\oblast\ask3.json`.
Rozbor: `node ../2026-10-06-ask-otazky/rozbor_slova.js ask_say.json`.
