# T2 — jeden obraz, víc pokračování (2026-12-01)

**Otázka:** když větě 3 dáme vlastní vstup (druh pokračování), přestane být u téhož obrazu pořád stejná (T1: formule u každého obrazu)?
A které druhy fungují? Plán: [../plan-testu.md](../../plan-testu.md) T2. Owner 2026-12-01: *„pusť to. Všechno děláme jen tady, žádné volání API.“*

**Testuju:** zadání = T1 rameno B (třetí osoba, bez úhlu, obraz doslova) + řádek **THE THIRD LINE** s druhem B1–B6 (2 znění) + nové konce
bez „this may be“. Jeden obraz na runu: Raidho stezka kolem lávy · Gebo sousedé odhrabávají dveře · Hagalaz řeka přes noc. 3 runy × 6 druhů ×
2 znění = 36 čtení, každé čerstvý pisatel (subagent, ne sol). Znění pokynů: `zneni.md`; zadání: `zadani/`; skrytá čísla: `mapa.txt`.
**Netestuju:** sol (bez API — ověření proti datům solu, plan-testu V), definiční větu (T3), emoci (T4), islandštinu.

**Proti T1 opraveno podle toho, co víme o solu** (owner: *„právě proto máš využít toho, co víme z v2, co sol opakuje“*): z bloku obrazu pryč
„takes it one step on“ (dělalo „By morning“) · konec bez doslovného „this may be“ · konec o „a life“, ne „the seeker's life“ · pokyny jako
zdroj bez vzorové věty, 2 znění na druh (S10, S11, S15). Hlídač S01–S15 našel v prvním znění „holds“ (S01) → přepsáno.

## Výsledek — `mereni.md` (všechna čtení k přečtení podle runy a druhu), `soudci.json`
1. **Věta 3 už se neopakuje.** Podobnost vět 3 u téhož obrazu: T1 **0,14–0,44** → T2 **0,03**; různých začátků 10–11 z 12 na runu.
2. **Opravy ze znalosti solu zabraly:** konec „This may be“ T1 11/18 → **0/36**; „By morning“ T1 6/18 → **3/36** (jen u fáze a napětí
   Hagalazu, kde je to obsah, ne formule); „you“ **0/36**; obraz doslova **36/36**.
3. **Nová formule — z mého znění konce:** „in a life“ v konci **20/36**. Každé znění konce si udělalo svou: K0 (*„what the scene could be in
   a life“*) → „In a life, this could be…“ 9/12 · K2 (*„one question about a life“*) → „…in a life…?“ 11/12 · K1 (*„two possibilities for a life
   side by side“*) → „Some lives … others / One life … another“ 8/12. **Přesně pravidlo ze v2: slovo z pokynu se vysloví** (S08). Poučení: konec
   potřebuje víc znění **bez společného podstatného jména**, nebo slovo, které nevadí ani doslova.
4. **Soudci (vada = shoda obou):** nese význam 36/36 · věta o významu sedí 36/36 · tvrzení o člověku 0 · rada 0 · **vady 3/36:**
   - **fakta** — Raidho, dvě rozuzlení: *„another crosses the lava and arrives sore but early“* (přes lávu se jde pomaleji, stezka se jí
     vyhýbá právě proto) — owner 2.42 (fakta musí být pravdivá);
   - **útěcha u Hagalazu (J5)** 2× — zákonitost: *„strips the loose tiles … and leaves the nailed ones“*; situace ze života: *„A loss like this
     can show what was standing on firmer ground“*. Tentýž vzor, kvůli kterému jsem z dat P09 vyřadil „co zůstane stát, mělo kořeny“
     a ty jsi vyřadil obraz se stromem — u Hagalazu se vrací přes **jiné druhy pokračování**, ne jen přes data.

## Co z toho plyne (návrh labu 🔶)
1. **Druhy pokračování dělají přesně to, co chceme** — jeden obraz dá různá čtení. Které druhy do losu, rozhodneš ty nad texty (`mereni.md`).
2. **Těžká runa potřebuje pojistku i ve větě 3**, nejen v konci („said plainly, without comfort“). Kandidát: u těžké runy nelosovat druhy, které
   vedou k „co přežije, je to pevné“ (zákonitost, situace?), nebo jim dát těžké znění — k testu.
3. **Fakta:** u dvou rozuzlení (B6) si model vymýšlí srovnání („přes lávu dřív“) — tenhle druh nejvíc tlačí k vymyšlenému ději; soudce
   pravdivosti zůstává ve všech dalších testech.
4. **Konec:** víc znění na tvar a bez společného slova („a life“) — oprava před T3.

**Hranice:** pisatel není sol; n = 2 na buňku (runa × druh); jen EN; jeden obraz na runu.
