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

## 5. Obraz na části: otevřený začátek a pokračování (2026-12-06, návrh; v appce nic)
**Podnět.** Owner nahlas (H85): *„když bude náš obraz delší, ale každou část bude model muset použít jinak, v jiné větě, jako ty síly proti sobě. pomůže nám to
nějak?“* Gemini ([zdroj](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-obraz-za-chuze-2026-12-06.md)): obraz zrnka má začít za chůze, dokud bota tlačí.

**Doklad, že to potřebujeme — G v appce (hlášení 9a4cdde0).** Věta 2: *„their presence helps the fire stay lit“*, věta 3: *„no one reaches for the next piece of
wood“*. Owner: *„to nedává smysl“*. **Chyba je v našich zdrojích, ne v modelu:** zdroj 2 tvrdí *„they keep the fire“* a zdroj 3 opak; větu 3 model opsal doslova.
Dvě síly zapsané jako dvě hotová tvrzení si odporují. Musí to být jeden děj, který ještě není rozhodnutý, a pak co se stalo.
✦ navíc mluvila o kroku před sebou, ne o ohni (zdroj = Kolekce, ne sféra).

**Gemini ověřeno:** má pravdu, že dnešní obraz B střet zavře dřív, než čtení začne. Nesedí: (1) „schválil jsi v H70“ — H70 je přemýšlení nahlas, směr je až H71 a platí
po sférách; (2) jeho věta má 17 slov; (3) prozradí hned, že jde o zrnko, takže pravá velikost nemá co odhalit a ze sféry B se stane A (*„the sand in your boot starts
deciding every step“* už za chůze je). Není to „začít za chůze“, ale **začít v nerozhodnuté chvíli**. Přímo v obraze to jde jen u části sfér (3 ze 13, kruh-rozbor oddíl 14).

**Návrh:** obraz se neprodlužuje (nad 16 slov ho model převypráví, do věty 1 ho dá celý). Rozdělí se: **začátek** jde jen do věty 1, **pokračování** jen do věty 3. Pokračování
jsou dvě a losují se: jednou vyhraje jedna síla, podruhé druhá (owner O5). Opora: vlastní vstup věty 3 už jednou opakování u téhož obrazu odstranil (T2).
| sféra | začátek (věta 1) | pokračování I | pokračování II | zdroj ✦ |
|---|---|---|---|---|
| B | *Something in the boot presses like a stone, and the walk goes on.* (13) | *It can be borne a little further, and then a little further, and by now it sets the pace.* | *The boot comes off, and on the palm lies one grain of sand.* | *Looking at a thing can be lighter than carrying it unseen.* |
| G | *The fire on the beach burns low, and everyone moves a little closer.* (13) | *The driftwood lies just beyond the light, and no one wants to lose their place.* | *Someone gets up, walks into the dark, and comes back with an armful of driftwood.* | *What warms everyone is easily left for someone else to feed.* |

Zdroj 2 — B: *What no one looks at keeps the size it feels; a closer look gives a thing its own size.* · G: *Warmth draws people together, and what draws them also needs
feeding.* Napětí B beze změny, G: *staying close to the warmth, and leaving it to fetch wood*.

**Ukázka (produkční prompt v5.44 s těmito vstupy, 4 čtení, píše podagent, ne sol):**
- **B I:** Something in your boot presses like a stone, and you keep walking. Left unseen, a thing stays as big as it feels, and Kenaz is the close look that shows its real
  size. One more stretch is bearable, then another, and now it decides how fast you walk. How much of its size has the walking added? ✦ What do you carry that might weigh
  less once seen?
- **B II:** Something in your boot presses like a stone, and you keep walking. Whatever goes unseen stays as big as it feels, and Kenaz is the close look that shows its real
  size. You pull the boot off, and one grain of sand lies on your palm. How much does a thing grow while no one is looking? ✦ What might weigh less once you have looked at it?
- **G I:** The fire on the beach is low now, and everyone shifts a little nearer. Kenaz is the warmth that brings people together, and that same warmth has to be fed. Driftwood
  lies just past the edge of the light, but nobody wants to give up their place. How long do you stay close before going for wood? ✦ Notice who quietly tends the warmth that
  you and others share.
- **G II:** The beach fire is burning low, and everyone shifts a little closer. Kenaz is the warmth that brings people together, and that warmth has to be fed. One of them
  stands, walks out into the dark, and returns with driftwood in both arms. Where are you in this, between the warm circle and the walk for wood? ✦ Who keeps the warmth going
  in the places you share with others?

**Co je vidět:** pokračování zůstalo ve větě 3, rozpor u ohně zmizel, věta 4 a ✦ mluví o téže věci. **Slabiny:** první dvě věty jsou v obou pokračováních skoro stejné (týž zdroj 2);
věty 4 u G oslovují čtenáře přímo. **Hranice:** n = 4, jen EN, pisatel není sol — sol vstupy opisuje víc a mohl by pokračování prozradit už ve větě 1. To ukáže až appka.

## 6. Vzor: co od které části chceme a proč (2026-12-06)
Owner k oddílu 5: *„mnohem lepší. všechno.“* · *„je důležité, že víme, jak by to mělo vypadat, a hlavně proč, co od toho chceme!“* Pořád je co ladit (H87, H88).
| část | co od ní chceme | proč | zrnko | oheň | poznáš, že je špatně |
|---|---|---|---|---|---|
| runa dne | hádanka z napětí sféry, víc možností | člověk s ní chodí celý den a chce vědět, co je za ní | ve tmě může být věc jakkoli velká | k ohni, kde sedí všichni, se nejsnáz zapomene přiložit | vypráví scénu, nebo má jen jeden výklad |
| věta 1 | obraz ve chvíli, kdy ještě není rozhodnuto | kdyby bylo po všem, čtení nemá kam jít | v botě něco tlačí a jde se dál | oheň slábne a všichni se přisunou blíž | věc je vyřešená nebo prozrazená |
| věta 2 | co to znamená pro člověka, se jménem runy | člověk pochopí, na co se dívá | co nikdo neviděl, zůstane tak velké, jak to cítí | teplo lidi svolá a samo potřebuje přiložit | říká něco, co věta 3 popře |
| věta 3 | co se stane dál — jedna ze dvou sil vyhraje — a **co to někoho stojí** | bez ceny je to jen hezký příběh; tohle ohni chybělo: kdo jde pro dřevo, přijde o své místo | bota dolů a na dlani zrnko · nebo: ještě kousek, a už to určuje krok | dřevo leží kousek za světlem a nikdo nechce přijít o místo · nebo: někdo vstane | nikdo nic neztrácí ani nezíská, nebo opakuje větu 1 |
| věta 4 | otázka, kterou si člověk nese z napětí | odpověď si najde sám | jak moc věc roste, když se nikdo nedívá? | jak dlouho zůstaneš u tepla, než půjdeš pro dřevo? | dá se odbýt ano/ne, nebo je to poučka |
| ✦ | hlubší verze obrazu, už bez něj | tohle si odnese do svého dne | co by vážilo míň, kdyby ses na to podíval? | kdo se stará o teplo tam, kde ho sdílíš? | převypráví obraz, nebo s ním nemá nic společného |

**Runa dne a tma v botě:** ranní věta o tmě sedí k zrnku proto, že bota je ta tma — člověk neví, co v ní je. Owner: *„tohle se mi moc líbí.“* Tak mají být ranní věta a obraz
spojené: ne stejnou scénou, ale tím, že obraz je případ té věty.
