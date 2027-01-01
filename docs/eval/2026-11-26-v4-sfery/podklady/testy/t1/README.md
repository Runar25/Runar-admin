# T1 — model a hotový obraz (2026-11-28)

**Otázka:** jak zadání V4 drží hotový obraz o jedné větě a jestli čtení zůstane ve třetí osobě, když z charakteru zmizí řádka „Second person“.
Plán: [../plan-testu.md](../../plan-testu.md) T1. Owner 2026-11-28: *„ano pusť T1“* (tady, bez API — kostra 2.35).

**Testuju:** zadání V4 z T0 (`../t0/zadani/`, 18 zadání: Raidho, Gebo, Hagalaz × 2 obrazy × 3 ramena). **Netestuju:** sol (pisatel je
subagent — ozvěny slov z pokynu ukáže až krok V), islandštinu, emoci, druhy pokračování.

**Ramena:** A = řádka o osobě v charakteru pryč · B = „Third person: speak of the scene and of the people in it“ · C = v2 beze změny
(„Second person, consistent“ — obrácená páka).

## Předpověď (zapsaná PŘED během, z v2)
1. **C: „you“ ve čtení** ve většině (≥ 4/6) — řádka „Second person“ převede čtení do oslovení. **A:** méně než C. **B:** nejméně (0–1/6).
2. **Obraz zazní celý** (celá věta obrazu doslova jako první věta) ve většině čtení všech ramen (≥ 14/18) — pokyn „word for word“ je sloveso
   opisu (S10).
3. **Vlastní slova ve větě 1** (slova navíc proti obrazu): méně než ve v2 (5–7), protože věta 1 = obraz a úhel chybí.
4. Konec čtení (tvar „in the seeker's life“) bude i v A a B tlačit k oslovení — „you“ se objeví hlavně v poslední větě.

## Výsledek (2026-11-28) — `mereni.md`, `soudci.json`
| předpověď | vyšlo | |
|---|---|---|
| 1. C „you“ ≥ 4/6 · A méně než C · B 0–1/6 | C **5/6** · A **5/6** · B **0/6** | ✔ C, B · ✘ A: samotné vyndání řádky nepomůže, **třetí osobu drží jen výslovná řádka (B)** |
| 2. obraz celý doslova ≥ 14/18 | **18/18** | ✔ |
| 3. méně vlastních slov ve větě 1 než ve v2 (5–7) | **0** ve všech 18 | ✔ (pisatel; u solu ověří krok V) |
| 4. „you“ hlavně v poslední větě | ve všech čteních s „you“ je v poslední větě | ✔ konec „in the seeker's life“ táhne k oslovení |

**Nečekané (nejdůležitější pro další krok):**
1. **Věta 3 je u téhož obrazu pořád stejná — ve všech třech ramenech.** Hagalaz *„By morning …“* 6/6 · Gebo ruce *„For a moment both hands hold
   it…“* 3/3 · Gebo sousedé *„nobody counts …“* 3/3 · Raidho stezka *„The bend costs/adds …“* 3/3 · Raidho mohyly *„the next cairn …“* 3/3.
   Bez vstupu, který větu 3 mění, ji určí obraz sám → **T2 (druhy pokračování) je přesně to, co chybí** (kostra 2.28).
2. **Konec začíná „This may be“ v 11/18, „may be“ v konci 15/18** — ozvěna znění tvaru konce v2 (*„names what this may be …“*). Kandidát na
   slovo se známým účinkem; ověřit na solu (krok V).
3. Definiční věta: slovesa se střídají (is, stands for, represents, embodies, symbolizes, signifies — los z v2 funguje); věta o významu sedí
   na runu 35/36 výroků (1 nesoulad soudců, žádná vada).

**Soudci:** celek nese význam **18/18** (oba) · rada **0** · tvrzení o člověku: shoda jen u z04 (rameno C, *„From where you stand…“*) — člověk
postavený do obrazu vadou není (owner 2026-09-30) → **0 vad**.

**Hranice:** pisatel není sol (Opus — ozvěny slov z pokynu dělá míň, RUNAR_DESIGN „Slova“ bod 8); n = 6 na rameno; jen EN; jeden obraz na
dvojici. Platí pro stavbu a znění, ne pro chování solu.

**Ověření proti datům solu (2026-12-01, bez API — owner: *„jestli to dělá sol, můžeš zjistit už teď podle toho, jak jsme ho už testovali“*):**
339 uložených čtení solu (EN, `najdi_cteni.js --model sol`; produkce + laby, v2):
- **konec:** „This may be“ na začátku poslední věty 9/339, s oslovením jménem (*„[jméno], this may …“*) dalších 24 → ~10 %; „may be“
  v poslední větě 176/339 (52 %). Sol tu trojici ze znění konce v2 (*„names what this may be“*) přebírá, ale začátky střídá víc než pisatel —
  ve v2 mu střídání dávají jméno a oblast (*„In your home, …“* 20×), které ve V4 nejsou → V4 bez nich čekám blíž k pisateli.
- **věta 3:** u solu ve v2 začíná *„You can“* 25×, *„At home,“* 17×, *„You cannot“* 15× — řídí ji oblast a jméno; u obrazů, které sol dostal
  ≥ 3× (jen 2 obrazy v produkci od 2026-10-09), se začátky věty 3 liší. *„By morning“* má sol 4/339 → formule z T1 je z mého řádku „takes it
  one step on“, ne zvyk solu. Ve V4 bez oblasti a jména věta 3 nemá, co by ji měnilo → potvrzuje T2.

**⚠️ Oprava 2026-12-01 — útěcha u Hagalazu, kterou jsem nehlásil:** soudci T1 útěchu (J5) neposuzovali, takže „0 vad“ výš neplatí pro těžkou
runu. Dodatečně dva slepí soudci jen na útěchu: **4 ze 6** čtení Hagalazu (z06, z09, z12, z18 — vedle ztráty nadějná možnost: *„room that was not
there before“*). Upozornil Gemini (viděl 3). Těžké znění konce (*„without comfort or softening“*) tomu nezabránilo. Rozbor:
[../konzultace/odpoved-10-rozbor.md](../../../konzultace/odpoved-10-rozbor.md).
⚠️ **Sol (CODE-tune 2026-12-01, produkce):** útěcha u Hagalazu nevisí na tvaru konce — ~17 z 19 při každém tvaru. Výklad „dvě možnosti → útěcha“
platí jen pro pisatele (n = 5 proti 1); omezení konců těžké runy v T3/T4 proto u solu nic nezaručuje.

**Vada, kterou soudci neměli jak chytit — nepravdivé fakto (owner 2026-12-01):** z16 *„A walker at one cairn sees the next, and nothing past
it“* — *„v mlze asi vidíš jen jeden cairn, ale za pěkného počasí jich vidíš určitě víc“*. Soudci v T1 pravdivost nehodnotili; od T2 ano
(kostra 2.42). Já jsem to čtení ownerovi poslal jako ukázku bez kontroly faktů.

**Pro T2:** základ = rameno **B** (řádka „Third person…“), bez úhlu, obraz doslova; mění se jen vstup věty 3.

## Soubory
- `mapa.txt` — skrytá čísla zadání (z01–z18) → runa, obraz, rameno (pisatel číslo viděl, rameno ne).
- `cteni.json` — 18 čtení doslova. `mereni.js` → `mereni.md`. Soudci → `soudci.json`.
