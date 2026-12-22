# CODE-v4 — stav
**Aktualizováno:** 2026-12-22 · **Téma:** kostra V4, jádro čtení, hesla run a obrazy; Kenaz jako vzorová runa až po jedno čtení, které owner schválí
**Poslední číslo otázky:** V-31

## Cíl
- Kenaz dokončený jako vzor: u každé ze tří sfér schválené napětí, obraz, věty čtení, ✦, Zrcadlo a Lucerna; jedno celé čtení schválené ownerem (H197, H198, H203).
- Hotovo poznám ze `docs/kostra/stav-run.md` (skládá stroj): u Kenazu žádná sféra nemá „další krok“ a seznam „čeká na ownera“ je prázdný.

## Další krok
- Po ano na V-27: plán vět v `SFERY_VETY` (věta 2 jako sáček), prompt, nasazení; konvice je schválený vzor (H218), její řádky jádra do `pravidla-textu.json`.
- Pole „co si člověk může představit pod …“ (předpoklad H218, karta sfér a obrazů): po V-15 vyplnit u tří obrazů Kenazu a změřit slepým čtenářem (lab jádra §22).
- Kenaz do hotové runy: v každé sféře jedno čtení, ✦, Zrcadlo a Lucerna (stav run ukazuje, co chybí).
- Pak Hagalaz (skupina B), Gebo (C), Jera (D) na základní úrovni (H212).

## Pozor na
- Balík zdrojů hlásí MISSING i u Isy a Tiwazu (nemají schválené sféry): obrazy ani čtení se pro ně nepíšou, napřed sféry.
- Než postavím vrstvu runy, projdu čekající nápady její karty (stav run je u dalšího kroku vypíše sám) a každý použiji, nebo zamítnu s důvodem (řádek dostane ✅ / ❌).
- Stav runy nikdy ručně: zapisuje se do záznamu pokusů, `stav_runy.js` ho přeskládá (pre-commit to dělá sám).

## Otázky ownerovi
- **V-27** (2026-12-22, #190, #196–#200, lab §31) Dát do appky na zkoušku všech jedenáct čtení Kenazu i s losem druhé věty (jméno jednou ze čtyř)?
- **V-31** (2026-12-22, #63) Vypnout v appce obraz čáry u lampy K47?
- **V-28** (2026-12-22) Větu 4 u Kenazu napsat předem, nebo ji dál nechat modelu?
- **V-20** (2026-12-21, upřesněno 2026-12-22) Věta 1: místo „in your own words“ dát pokyn nechat obraz doslova (lab T2: 36/36)?

## Zodpovězeno
- (2026-12-22) V-30: tvary věty 2 se střídají, jméno runy občas losem (H235). Pokyn slepého čtenáře (*S2 names the rune*) srovnat, až půjdou věty do appky (mění otisk).
- (2026-12-22) V-29: jedna myšlenka, otázka nebo věta, žádná dvojice (H234). V-26: ano, věta 2 překládá do života (H231).
- (2026-12-22) V-25: věty 2 a ✦ lžíce ne (H228). V-24 stažena, odhalená verze zůstává u pisatele.
- (2026-12-22) V-23: ✦ zhruba napůl výrok a otázka (H226, lab §26), v5.59.
- (2026-12-22) V-19 pokračování do 3.1b, V-21 pokyny appky srovnané (kromě tvaru ✦), V-22 napětí 3.3e (H224, lab jádra §25), v5.58.
- (2026-12-21) V-15 ano, V-17 = jeho odpověď Gemini (Lucerna 2 „What hurries and what matters…“, #179), V-18 pokračování jen uvnitř napětí sféry (H220).
- (2026-12-21) V-16 stažena: owner chtěl nálezy napřed prověřit; prověřené, nic nového do karet (rejstřík Gemini, lab jádra §22).
- (2026-12-21) V-6: „6. ano“ (H218) — čtení na konvici s obecnou Lucernou 1 a Lucernou 2 #178 je vzor první vlny. Bod 10 = předpoklad k definici (karta sfér a obrazů).
- (2026-12-20) V-1 až V-14 a R-2 až R-16: registr H206–H217 (docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md).
