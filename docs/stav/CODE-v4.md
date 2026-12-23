# CODE-v4 — stav
**Aktualizováno:** 2026-12-23 · **Téma:** kostra V4, jádro čtení, hesla run a obrazy; Kenaz jako vzorová runa až po jedno čtení, které owner schválí
**Poslední číslo otázky:** V-32

## Cíl
- Kenaz dokončený jako vzor: u každé ze tří sfér schválené napětí, obraz, věty čtení, ✦, Zrcadlo a Lucerna; jedno celé čtení schválené ownerem (H197, H198, H203).
- Hotovo poznám ze `docs/kostra/stav-run.md` (skládá stroj): u Kenazu žádná sféra nemá „další krok“ a seznam „čeká na ownera“ je prázdný.

## Další krok
- Po ano na V-32: Zrcadla schválená v záznamu (#205–#209), pak celá islandština Kenazu.
- Po ano na V-27: plán vět v `SFERY_VETY` (věta 2 = sáček `_seasonBagPick`, čtyři místa, jméno na jednom; ne u písku, lžíce a hrnku), vyměnit pokyn, který chce runu ve scéně (H228), srovnat pokračování věty 3 a `docs/slepy-ctenar.md`; prompt, nasazení. Napřed V-20 a V-28.
- Kenaz do hotové runy: v každé sféře čtení, ✦, Zrcadlo a Lucerna; Lucerna k Taking Shape je česky z kovadliny (#141).
- Po R-33 (CODE-read): do hesel oddíl „ve výkladu“ = jádro runy + jedno sloveso, co udělá s tím, co už tu je (H237, lab výkladů 44); začít Kenazem.
- Pak Hagalaz (skupina B), Gebo (C), Jera (D) na základní úrovni (H212).

## Pozor na
- Balík zdrojů hlásí MISSING i u Isy a Tiwazu (nemají schválené sféry): obrazy ani čtení se pro ně nepíšou, napřed sféry.
- Než postavím vrstvu runy, projdu čekající nápady její karty (stav run je u dalšího kroku vypíše sám) a každý použiji, nebo zamítnu s důvodem (řádek dostane ✅ / ❌).
- Stav runy nikdy ručně: zapisuje se do záznamu pokusů, `stav_runy.js` ho přeskládá (pre-commit to dělá sám).
- Stav run u sféry 2 hlásí „čtení“ jako chybějící: tužka je schválená (#190), jen štítek řádku nenese sféru.

## Otázky ownerovi
- **V-32** (2026-12-23, #205–#209, lab §32) Která z pěti nových Zrcadel Kenazu platí a která přepsat?
- **V-27** (2026-12-22, #190, #196–#200, lab §31) Dát do appky na zkoušku všech jedenáct čtení Kenazu i s losem druhé věty (jméno jednou ze čtyř)?
- **V-31** (2026-12-22, #63) Vypnout v appce obraz čáry u lampy K47?
- **V-28** (2026-12-22) Větu 4 u Kenazu napsat předem, nebo ji dál nechat modelu?
- **V-20** (2026-12-21, upřesněno 2026-12-22) Věta 1: místo „in your own words“ dát pokyn nechat obraz doslova (lab T2: 36/36)?

## Zodpovězeno
- (2026-12-22) V-30: tvary věty 2 se střídají, jméno runy občas losem (H235). V-29: jedna myšlenka, otázka nebo věta (H234). V-26: věta 2 překládá do života (H231).
- (2026-12-22) V-19, V-21 až V-25: registr H224–H228. Pole „co si člověk může představit“ hotové u všech čtení Kenazu (H234, lab §30 a §31).
- (do 2026-12-21) V-1 až V-18 a R-2 až R-16: registr H206–H220 (docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md).
