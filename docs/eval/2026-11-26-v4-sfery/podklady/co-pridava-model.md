# Co model přidává sám a z jakého vstupu (V4, od 2026-12-06)

**Vlastní jen:** rozklad čtení na slova ze vstupu a slova, která model přidal sám, a seznam podezřelých slov z něj. Nástroj
`scripts/utils/co_pridal_model.js` (vstup z `scripts/utils/najdi_cteni.js … --json-ven`). Navazuje na ruční měření 53 čtení
([../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md](../../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) oddíl 5).

**Proč (owner 2026-12-06):** *„kontrolovat, co si model vymyslí a na základě čeho“* · *„když člověk čte hodně textu, tak si těch nuancí
moc nevšimne … proto hledáme způsob, jak to ohlídat a při výkladu v appce odhalovat problémové. to stejné platí pro generování přes API“* ·
*„pokud o tom sbíráme data, tak při např. 5 problémových musí automaticky vyskočit podívej se na tohle. tak může dál určit, jestli je to
relevantní nebo ne“* · *„souhlasím s návrhem to udělat zpětně, protože to můžou být stále validní data“*.

## 1. Jak to měří
- Slovo ve čtení je **ze vstupu**, když jeho kmen stojí v zadání; jinak ho **model přidal sám**. Funkční slova, jména run a vlastní jména
  se nepočítají. U slov ze vstupu nástroj řekne, ze kterého řádku zadání přišla.
- **Podezřelé** = model ho přidal sám v ≥ 5 čteních **a** u ≥ 3 různých run — zvyk, ne rozvedení jednoho obrazu (slovo jen u jedné runy
  bývá dokreslení té scény).
- Útoky na měřák (`--test`, 5/5): slovo ze vstupu nesmí vyjít jako vlastní · vlastní slovo se musí chytit · **obrácená páka** — slovo ze
  zadání ubrat → musí přejít na „model sám“ · vlastní jméno a jméno runy se nepočítá · „beneath“ se chytí.
- **Hranice:** kmen, ne lemmatizace — synonymum ze vstupu počítá jako vlastní. Data jsou laby (stejná zadání opakovaná ve větvích), ne
  produkce: produkce zadání k čtení neukládá (posílá ho jen adminovi do appky), takže zpětně jde jen o čtení z pokusů.

## 2. Výsledek zpětně (2026-12-06): 56 anglických čtení solu se zadáním
Průměrně **17 vlastních slov na čtení** (celé čtení i ✦; ruční měření 53 čtení dalo 5–7 jen v první větě — jiný rozsah).
**Podezřelé (≥ 5 čtení, ≥ 3 runy):**
| slovo | čtení | run | poznámka |
|---|---|---|---|
| still | 19 | 4 | oblíbené slovo z ručního měření — potvrzeno |
| while | 16 | 12 | oblíbené — potvrzeno |
| view | 12 | 6 | |
| beneath | 9 | 3 | oblíbené — potvrzeno |
| makes | 9 | 3 | |
| reaches | 8 | 4 | |
| remains | 8 | 7 | „co zůstane“ — blízko útěchy u těžkých run (4J5) |
| though | 8 | 22 | spojka obratu „…, though …“ — stavba, ne obsah |
| change | 7 | 8 | |
| room | 7 | 7 | *„room that was not there before“* = útěcha u Hagalazu (t1/README.md) |
*thin* jen 4 čtení — pod prahem. Řádky zadání, ze kterých model bere nejvíc slov: obraz (36 čtení), essence line (27), úhel (22).

## 3. Aby „podívej se“ vyskočilo samo (návrh, čeká na ownera)
1. **Data:** ke každému čtení ukládat jeho zadání (dnes jen do appky adminovi, do databáze ne). Bez toho se produkce rozložit nedá.
2. **Rejstřík:** slova se stavem **podezřelé / vadí / nevadí** a odkazem na čtení, kde se ukázala — jedno místo, které čte i hlídač.
3. **Spoušť:** při načítání nových čtení se rozklad pustí sám; slovo, které přejde práh (5 čtení, 3 runy) a v rejstříku ještě není, zastaví
   práci session („podívej se na tohle“) a ta ukáže ownerovi těch 5 vět pod sebou. Owner rozhodne vadí / nevadí; „nevadí“ už znovu nevyskočí.
