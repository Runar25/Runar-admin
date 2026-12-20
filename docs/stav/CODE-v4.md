# CODE-v4 — stav
**Aktualizováno:** 2026-12-20 · **Téma:** kostra V4, jádro čtení, hesla run a obrazy; Kenaz jako vzorová runa až po jedno čtení, které owner schválí
**Poslední číslo otázky:** V-3

## Cíl
- Kenaz dokončený jako vzor: u každé ze tří sfér schválené napětí, obraz, věty čtení, ✦, Zrcadlo a Lucerna; jedno celé čtení schválené ownerem (H197, H198, H203).
- Hotovo poznám ze `docs/kostra/stav-run.md` (skládá stroj): u Kenazu žádná sféra nemá „další krok“ a seznam „čeká na ownera“ je prázdný.

## Další krok
- Push 602e8cf, 876483f, 30a7977 (Kenaz na tři sféry, v5.53) čeká, až CODE-tune opraví nosič v DECISIONS 2026-12-20 (7); pak nasadit claude-proxy a ověřit `nasazene_vs_repo.py`.
- Potom sféra, které chybí nejméně (dnes udržování ohně: Zrcadlo).

## Pozor na
- Balík zdrojů hlásí MISSING i u Isy a Tiwazu (nemají schválené sféry): obrazy ani čtení se pro ně nepíšou, napřed sféry.
- Než postavím vrstvu runy, projdu čekající nápady její karty (stav run je u dalšího kroku vypíše sám) a každý použiji, nebo zamítnu s důvodem (řádek dostane ✅ / ❌).
- Stav runy nikdy ručně: zapisuje se do záznamu pokusů, `stav_runy.js` ho přeskládá (pre-commit to dělá sám).

## Otázky ownerovi
- **V-3** (2026-12-20, slepé čtení vět 3, `docs/eval/2026-11-26-v4-sfery/knihovna/vety-zkouska.json`) Písek I, vrchol a oheň III čtenář vrátil k přepsání (opakuje větu 1 / věta 1 už rozhodla / scéna hned vyřešená): nechat, jak jsi schválil, nebo přepsat?

## Zodpovězeno
- (2026-12-20) Postavit stav run skládaný strojem a ukázat dávku Kenazu: „ano postav to a ukaz mi tu davku kenaz“ (H203).
- (2026-12-20) V-1 napětí A1–A7, V-2 pokračování B1–B9 podle sloupce výsledek, přechod appky na tři sféry: „1. ano 2. ano 3.ano“ (H206).
