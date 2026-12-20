# CODE-v4 — stav
**Aktualizováno:** 2026-12-20 · **Téma:** kostra V4, jádro čtení, hesla run a obrazy; Kenaz jako vzorová runa až po jedno čtení, které owner schválí
**Poslední číslo otázky:** V-2

## Cíl
- Kenaz dokončený jako vzor: u každé ze tří sfér schválené napětí, obraz, věty čtení, ✦, Zrcadlo a Lucerna; jedno celé čtení schválené ownerem (H197, H198, H203).
- Hotovo poznám ze `docs/kostra/stav-run.md` (skládá stroj): u Kenazu žádná sféra nemá „další krok“ a seznam „čeká na ownera“ je prázdný.

## Další krok
- Ownerovy verdikty k dávce Kenazu (V-1, V-2) zapsat do `docs/runy/kenaz.zkouseno.md` a heslo; pak sféra, které chybí nejméně (dnes udržování ohně: Zrcadlo).

## Pozor na
- Appka Kenazu jede na sedmi starých sférách (S1–S7 v `SFERY_JMENA`), heslo má tři (H120); přechod = změna produkce, jen s ownerovým ano (H33).
- Balík zdrojů hlásí MISSING i u Isy a Tiwazu (nemají schválené sféry): obrazy ani čtení se pro ně nepíšou, napřed sféry.
- Než postavím vrstvu runy, projdu čekající nápady její karty (stav run je u dalšího kroku vypíše sám) a každý použiji, nebo zamítnu s důvodem (řádek dostane ✅ / ❌).
- Stav runy nikdy ručně: zapisuje se do záznamu pokusů, `stav_runy.js` ho přeskládá (pre-commit to dělá sám).

## Otázky ownerovi
- **V-1** (2026-12-20, dávka Kenazu A, `docs/runy/kenaz.zkouseno.md` #151) Napětí A1 až A7: u každého „ano“, „návrh“, nebo „ne“?
- **V-2** (2026-12-20, dávka Kenazu B, `docs/runy/kenaz.zkouseno.md` #107) Pokračování věty 3 B1 až B9: u každého „ano“ (nové znění do appky), nebo „ne“?

## Zodpovězeno
- (2026-12-20) Postavit stav run skládaný strojem a ukázat dávku Kenazu: „ano postav to a ukaz mi tu davku kenaz“ (H203).
