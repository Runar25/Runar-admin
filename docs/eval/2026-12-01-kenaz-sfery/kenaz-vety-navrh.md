# Kenaz — co říkáme modelu u každé věty (návrh k testu, CODE-read 2026-12-04)

**Vlastní jen:** návrh zadání vět 1–4 pro obrazy Kenazu ze skládačky (sféry A, B, D, E, G, H) a zdroje pro věty 2–4 u každé sféry.
Dnešní zadání vět vlastní `v2/runar-character.js`; dramaturgii čtyř vět V4 `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` oddíl 5.

**Proč (owner 2026-12-04):** *„obraz je 1 věta. další věty zůstávají stejné. půjde to nějak předělat pro Kenaz? tak to můžu vyzkoušet. ale
potřebuju vědět, co má říkat každá věta zvlášť. teda ne tak moc věta jako co říkáme modelu, že má dělat.“*

## 1. Co model dostává dnes (v5.38, obraz „zrnko jako kámen“, vytištěno produkční cestou)
| věta | dnešní pokyn (zkráceně) | co z toho vzniká |
|---|---|---|
| 1 | úhel otevření z losu („Open with the motion already underway…“) + obraz „let it become your own seeing … down to one detail the sentence does not name“ | obraz přepsaný + jeden přidaný detail (vada VD23) |
| 2 | „THE ESSENCE LINE … begins ‚Kenaz embodies‘ and gives the meaning the picture already holds“ + `focus on: the true size of things` | definice runy jednou větou; o sféře ví jen přes slovo významu |
| 3 | nic vlastního — jen pravidlo „a second picture … one step on“ a délka 4 vět | model si vymyslí, čím větu zaplnit (rozklad Tune ca12831e) |
| 4 | „End on one question that holds out what this may be in the seeker's life …“ | obecné „in your life, this may be…“ (VD18, VD31) |
Platí dál: NO COLD READING, jméno pozdě, jméno runy jednou, 4 věty a 50–58 slov.

## 2. Návrh (jen obrazy sfér A, B, D, E, G, H; jen angličtina na test — islandské čtení zůstane dnešní)
| věta | nový pokyn (co model dostane) | proč |
|---|---|---|
| 1 | **bez úhlu z losu**; obraz: *„Open with this picture in your own words, adding nothing that is not in it.“* | úhel u sfér obracel význam (dull patch, grey ash); přidaný detail = VD23 |
| 2 | *„Then say in plain words what the picture holds for a person. Your source: ‚<ZDROJ 2>‘. Let it come from there in your own words; name Kenaz in this sentence.“* | owner: věta 2 má vysvětlit, co se skrývá v obraze (2026-12-03); zdroj, ne příkaz (RUNAR_DESIGN „Slova…“ bod 11) |
| 3 | *„Then one sentence that stays in the same scene and shows its other side. Your source: ‚<ZDROJ 3>‘. No advice.“* | V4 „třecí bod“; dnes věta 3 nemá úkol |
| 4 | *„End on one open question that grows out of this tension: ‚<NAPĚTÍ>‘. Not about what the seeker feels or knows, and not a lesson.“* | V4 „závěrečný hrot“; otázka z napětí sféry (owner: otázka o světle „hluboká“) |
✦ myšlenka zůstává z Kolekce (zdroje podle sfér až po testu).

## 3. Zdroje pro každou sféru (EN = co dostane model; česky = co tím myslíme)
| sféra · obraz | ZDROJ 2 (co obraz drží) | ZDROJ 3 (druhá strana) | NAPĚTÍ (pro otázku) |
|---|---|---|---|
| A · písek do svahu | *Something small that rubs with every step shows where attention is needed; it decides the way until someone looks at it.* — drobnost ukáže, kde je potřeba pozornost | *Carried along, the small thing grows until it sets the pace of the whole climb.* — když se nese dál, začne řídit celou cestu | *going on with it, or stopping to look* — jít dál, nebo se zastavit a podívat |
| B · zrnko jako kámen | *Once looked at, a thing shows its true size; much of the weight came from not stopping.* — po pohledu má věc pravou velikost; tíhu dělalo nezastavení | *The relief can come with knowing it could have been seen much earlier.* — úleva může přijít s vědomím, že to šlo vidět dřív | *the size a thing has, and the size it gains while no one looks* — velikost věci a velikost, kterou jí dá nepohled |
| D · z vrcholu | *Seen from above, what was avoided shows plainly, and what is seen cannot be unseen.* — shora je vidět, čemu se uhýbalo, a už to nejde nevidět | *Knowing it changes how the way already walked looks, not the steps that were taken.* — poznání změní pohled na cestu, ne kroky | *what is now seen, and what will be done with it* — co je teď vidět a co s tím |
| E · lžíce se sukem | *Making something meets what is already inside the material; the shape comes from the hand and the wood together.* — tvoření narazí na to, co v materiálu je; tvar dělá ruka i dřevo | *Forcing the plan straight through the knot would split the wood.* — protlačit plán přes suk = rozštípnout dřevo | *the shape that was planned, and the shape the material allows* — plánovaný tvar a tvar, který materiál dovolí |
| G · ostatní přijdou k ohni | *Where a fire is lit, people gather; the fire keeps them, and they keep the fire.* — kde hoří, sejdou se lidé; oheň drží je a oni oheň | *When everyone sits close and waits, no one reaches for the next piece of wood.* — když všichni sedí a čekají, nikdo nepřiloží | *gathering at the warmth, and keeping it alive* — sejít se u tepla a udržet ho |
| H · svíčka v kostele | *Light passed from one flame to another does not grow less in the first.* — světlo předané dál prvnímu neubere | *Holding on to one's light for fear of losing it leaves the other in the dark.* — kdo světlo drží ze strachu, nechá druhého ve tmě | *giving light, and fearing to have less of it* — dát světlo a bát se, že ubude |
F (dva u ohně) jede pod S3 s dnešním řízením — mimo tenhle návrh.

## 4. Rizika (z toho, co víme o modelu — V4 `system-obrazu.md` oddíl 8, RUNAR_DESIGN „Slova, která dáváme modelu“)
1. Co stojí v zadání, model vysloví → zdroje jsou psané tak, aby doslova nevadily; měřit opsání (≥ 4 slova).
2. Přidaný požadavek se projeví jako formule (bod 12) → u napětí hrozí stavba „between X and Y“ v každé otázce; měřit.
3. Bez úhlu může 1. věta znít u všech čtení stejně (pestrost) → u testu jedné runy to owner uvidí.
4. Islandská čtení tenhle test nedostanou — po testu se zdroje napíšou islandsky (CLAUDE.md §2).

## Hranice
Návrh, neměřený. Zdroje 2–4 jsou z [kenaz-skladacka.md](kenaz-skladacka.md) (vrstvy, stíny, napětí); EN znění zatím neověřené proti korpusu.
