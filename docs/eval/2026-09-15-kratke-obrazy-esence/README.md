# Krátké obrazy a esenční řádek — PLNÉ PROMPTY testů 2026-09-12 až 15
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-09-16). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

**Proč:** owner chce ke každému testovacímu čtení vidět instrukce, které do něj vstoupily (2026-09-14), a
HANDOFF58 žádá plný materiál u každého testu. Texty čtení jsou v `RUNAR_EVAL_LOG.md` (tabulky u dat níž);
tady jsou celé prompty (systém + user message), ze kterých vznikly, a skripty, které je postavily produkčními
buildery (cesty v nich míří do scratchpadu session — slouží k dohledání, ne ke spuštění beze změny).

| složka | test v `RUNAR_EVAL_LOG.md` |
|---|---|
| `prompty-kratke/` | 2026-09-12 „Krátký obraz (3–4 slova) v Single" |
| `prompty-ptak10/` | 2026-09-12 „flying bird over pro 10 náhodných run" |
| `prompty-isa5/` | 2026-09-13 „Nové krátké obrazy Isy" |
| `prompty-ab/` | 2026-09-14 „A/B Isa: produkční dlouhý obraz × krátký obraz" |
| `prompty-ab2/` | 2026-09-14 „Ask nad Isou B · Mannaz A/B" |
| `prompty-abl/` | 2026-09-14 „Esenční řádek bez DOES / bez vzoru / bez obou" |
| `prompty-gpt/` | 2026-09-15 „Esenční řádek: vzor od GPT proti produkci" |
| `prompty-t15/` (texty čtení v `prompty-t15/texty.json`) | 2026-09-15 „Raidho: dlouhý × krátký obraz · čtyři věty hlasu" |
| `prompty-t16/` (texty čtení v `prompty-t16/texty.json`) | 2026-09-16 „Raidho bez vzoru hand to hand" |
| `raidho-cairns-prompt.txt` | produkční čtení Raidho 2026-09-15 (readings `e2e82087…`), prompt zrekonstruovaný z `prompt_draws` — 5/5 losů ověřeno, délka odvozena |
