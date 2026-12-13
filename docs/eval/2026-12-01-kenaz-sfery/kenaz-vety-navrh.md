# Kenaz — co říkáme modelu u každé věty (návrh k testu, CODE-read 2026-12-04)

**Vlastní jen:** návrh zadání vět 1–4 pro obrazy Kenazu ze skládačky (sféry A, B, D, E, G, H) a zdroje pro věty 2–4 u každé sféry.
Dnešní zadání vět vlastní `v2/runar-character.js`; dramaturgii čtyř vět V4 karta single `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md`.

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

## 7. Klec slovníku a verze v appce (v5.45, 2026-12-06)
Owner: *„vím, že je tu u Kenaz držet něco při životě, tedy ten oheň, ale pak nás to uzavírá v kleci. moc nám to omezuje slovník“* · *„jen vytáhnu jednu věc, a to je klec, která nás
drží a nepustí ven“* (konverzace s Gemini: [doslova](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-klec-slovniku-2026-12-06.md)).

**Kde klec je:** v našich podkladech. U ohně měly zdroj věty 2, napětí i zdroj ✦ slova *warmth, feeding, wood* — model je jen vyslovil. (Ownerova výtka
„no kdokoliv z těch lidí“ mířila na otázku, kterou napsal Gemini, ne na naše čtení; opraveno 2026-12-08.)
**Jak ven:** hmota obrazu je jen ve větě 1 a v pokračování (věta 3). Věta 2, napětí a ✦ dostanou lidskou situaci (u ohně ownerovo *„blízko u ohně je tak příjemně, že nikdo nejde
přiložit“*).
**Proč ne zákaz slov, jak navrhuje Gemini:** pojmenované zakázané slovo je samo vstup, který se vrací (RUNAR_DESIGN „Slova, která dáváme modelu“ body 12 a 13, slova.json S12). Slovo, které
model nedostane, se zakazovat nemusí. Hlídá `scripts/verify_image_pin.js` (oddíl 7, `REKV`).

**Co běží v appce** (data `SFERY_VETY` ve `v2/runar-character.js`; začátky a pokračování z oddílu 5 beze změny):
| sféra | zdroj věty 2 | napětí, pokračování I | napětí, pokračování II | zdroj ✦ |
|---|---|---|---|---|
| B | What no one looks at keeps the size it feels; a closer look gives a thing its own size. | the pace someone chose, and the pace set by what was never looked at | how little a thing is, and how much it weighed | Looking at a thing can be lighter than carrying it unseen. |
| G | The better a place feels, the easier it is to stop giving it attention. | a comfort so good that no one gets up, and what that comfort costs | keeping a good place, and being the one who leaves it for the others | What everyone enjoys is easily left to someone else. |

**Věta 4** se ptá na místo zlomu mezi silami, ne znovu na totéž, co řekla věta 2 (Gemini; owner k jeho otázkám u zrnka: *„zrna se ti povedla … dobrý odrazový můstek“*). Napětí je proto
u každého pokračování jiné. Hotovou otázku model nedostává, opsal by ji.

**Ukázky s těmito podklady (podagent, ne sol):**
- **G I:** The beach fire burns low, and everyone shifts a little closer. Kenaz is the warmth people share, and the better it feels, the less anyone thinks to tend it. There is driftwood
  just past the light, but fetching it means giving up a warm place. What does a comfort this good cost, when nobody gets up? ✦ Who looks after the good things you share with others?
- **B I:** Something inside your boot presses like a stone, and you keep walking. Kenaz is the close look that shows a thing's true size, while anything unseen stays as big as it feels. The
  next stretch is bearable, then the one after, and by now the pressing sets your stride. How much of this pace did you choose? ✦ What might weigh less once you have looked at it?

**Gemini, zbytek:** „Notice…“ jako rozkaz — naše jádro pozvání podívat se dovoluje (4J3), otázka je ale lepší. · „You“ proti třetí osobě (H27) — platí, obraz sám „you“ nemá, doplňuje ho
model podle produkčního zadání; pro tenhle test se nemění (otevřené 24). · Pokračování prozrazené ve větě 1 — zadání ho váže k větě 3 (*„It belongs to this sentence only“*), ověří appka.
**Co v appce sledovat:** prozradí se pokračování ve větě 1? · opíše model větu 3 doslova? · střídají se konce? · mluví věta 4 a ✦ o člověku?
**Hranice:** plán vět jen anglicky; islandsky má nový obraz běžné čtení v2. Sféry A, D, E, H zůstávají ve staré podobě.

## 8. Šest čtení v5.45 a co z nich plyne (2026-12-07)
Owner udělal po jednom čtení A, B, D, E, G, H (sol, EN). Otázky z oddílu 7:
| co sledovat | výsledek |
|---|---|
| prozradí se pokračování ve větě 1? | ne, ani u B, ani u G (po jednom čtení) |
| opisuje model větu 3? | skoro doslova u obou — zdroj pokračování proto musí být napsaný tak, jak má zaznít |
| střídají se konce? | neověřeno, každá sféra padla jednou |
| mluví věta 4 a ✦ o člověku? | věta 4 ano; ✦ viz níž |

**Owner:** B *„zní lépe, když není od začátku rozhodnuto, co je v botě“*; A to prozradí hned a *„kazí to celé čtení“* (85c118c3).
**Tři vady, všechny z našeho zadání:**
1. ✦ zaseklá (*„one step ahead“*, *„door“*, *„light“*) u A, D, E, H — braly zdroj z Kolekce. B a G se zdrojem sféry ne. → zdroj sféry mají všechny (v5.46).
2. *„…, including you“* u G (fa8567cd: *„to je celkem rozkaz“*). Pokyn ✦ říkal *„turn it toward the seeker“* a zdroj byl výrok, tak ho model na čtenáře přilepil. První půlku owner pochválil,
   protože *„není úplně ukončená“* a závěr si udělá sám. → pokyn pryč, ✦ smí být postřeh a tím skončí (v5.46).
3. *„Kenaz holds this plain fact…“* ve větě 2 ve čtyřech čteních — slova pokynu *„say in plain words what the picture holds“*. → přepsáno (v5.46).
V ukázkách vracela ✦ světlo a pochodeň ještě věta *„grown from what Kenaz is“* → pryč taky.

**Oheň bez ztráty místa (owner, fa8567cd):** kdyby nikdo o místo nepřišel, vyšlo by z toho *„udělat něco, co mě nic nestojí a udělá to ostatním radost“*. Nepopírá to cenu z oddílu 6 — je to **třetí
pokračování** téhož začátku s jiným sdělením. Návrh: *Whoever sits nearest the wood reaches back without getting up, and the fire catches again.*

**Obrazy pro A, E a H** — od v5.47 v appce vedle starších (oddíl 9). U každého pokračování něco získá a něco ztratí, žádné není „správné“:
| sféra | začátek | pokračování I | pokračování II | odkud |
|---|---|---|---|---|
| A — co volá o pozornost | *The kettle whistles on the stove, but the work in hand is almost done.* (14) | *The last stitch goes in, and by then the kettle has boiled dry.* | *The work is set down, the kettle comes off the heat, and the thread is hard to find again.* | owner (konvice, *„tohle je tady dobré“*); vrstva L2 Znamení |
| E — kolik je akorát | *The pencil line is almost too faint to see, and the paper is soft.* (14) | *The hand presses harder; the line stands out, and the paper tears beside it.* | *The hand goes over it lightly, again and again, and the shape comes slowly.* | owner (tužka moc × málo); lžíce *„ne dostatečně dobrá“* |
| H — předat světlo | *In church on Christmas Eve, a draught takes her candle but not yours.* (13) | *You tip your flame to hers, and for a moment both of them shake.* | *You cup your hand around yours, and hers goes on smoking in the dark.* | lab; jen kolem Vánoc |
Zdroje k A: věta 2 *What calls the loudest is not always what matters most, and it goes on calling.* · napětí *finishing one thing, and what went unanswered meanwhile* / *answering at once, and losing
the thread* · ✦ *Later is also a decision.* K E: věta 2 *With too little, nothing shows; with too much, something gives.* · napětí *making something show, and what that takes out of it* / *how much patience a
thing asks for, and how much there is*.
Tužka patří Kenazu (Gemini ji dal Berkaně a Uruzu): čára, která není vidět, nemá obrys, a obrys je Kenaz (L4); owner navíc k jádru J6 sám přidal nápad z hlavy, který se člověk snaží ztvárnit.

**Ukázky (podagent, ne sol):**
- **A II:** The kettle whistles on the stove, and your work is nearly done. Kenaz speaks of how people answer the loudest call before the one that matters. Once the kettle is off the heat, the work is still
  there, but the thread is hard to find. What does the whistle cost when it is answered at once? ✦ Leaving something for later is a choice too.
- **E I:** The pencil line barely shows, and the paper under it is soft. Kenaz is in whatever people make, where too little effort leaves nothing to see and too much breaks something. The hand bears down,
  and the line comes up dark beside a tear in the paper. How much torn paper is a clear line worth to you? ✦ The finished thing seldom matches the one somebody had in mind.
- **G II (v5.46):** The beach fire has burned low, and everyone shifts a little closer. Kenaz speaks of how people settle into a good place, and the better it feels, the less they tend it. Someone stands, goes off
  into the dark, and returns with their arms full of driftwood. Among your people, who leaves the warmth so it can last? ✦ What everyone loves, each assumes someone else is looking after.

**Další sféry a runy:** žhavé pod popelem (S3, bez počtu: *žhavé*, ne *jeden uhlík*) · dřevo pod zatahující se oblohou → Ingwaz (owner *„to je mnohem lepší“*), zkráceno z 20 na 15 slov: *Some of the split wood is
under the roof; the sky darkens over the rest.* · výhonek v těžké hlíně → Berkana (*„dobrý“*). Isa, Uruz a Ehwaz od Gemini owner označil za slabé.

## 9. v5.47: obrazy přibyly, nic se neodebralo (2026-12-07)
Owner: *„žádný místo. písek v botě chci. prostě ho přidej“*, *„není důvod odstraňovat lžíci. prostě přidej tužku“*. Značení sfér je od teď jedno, S1–S8 (převod v [kenaz-skladacka.md](kenaz-skladacka.md) oddíl 3).
- **Přidáno:** konvice (S4), tužka (S2), svíčka s otevřeným začátkem (S7), třetí pokračování ohně bez ztráty místa (S6). Zdroje vět: `SFERY_VETY` v `v2/runar-character.js`.
- **Plán vět drží obraz, ne sféra** — písek a konvice jsou táž sféra, ale každý má své pokračování. ✦ *Later is also a decision.* přešla ke konvici, kde je odkládání opravdu vidět; písek má *What is only put up with ends
  up in charge.*
- **Obě svíčky jen kolem Vánoc** a nejvýš jednou za rok (system-obrazu.md oddíl 10).
- **Islandsky:** obrazy S1 a S2 ze skládačky teď dostávají úhel, konec a ✦ své sféry jako ostatní obrazy S1 a S2; dřív jely bez řízení. Plán vět je dál jen anglicky.
- **Co sledovat v appce:** jestli konvice a tužka neprozradí pokračování ve větě 1; jestli se u ohně střídají tři konce; jestli věta 2 u tužky neskončí jako poučka o správné míře.

## 10. Sféra S4 „co volá o pozornost“ celá (2026-12-08, owner „15. ano“; runa dne a ukázka neschválené)
**Přepracováno týž den podle návodu.** První verze návod minula: konvice šla rovnou do kódu a runa dne vznikla z pískání, ne ze sféry (owner: *„je to ze sféry, nebo jsi to udělal jen na obraz?“*). Síly a sféra: [sfery-vrstvy.json](../2026-11-26-v4-sfery/knihovna/sfery-vrstvy.json)
Kenaz S4 — pozornost je u jedné věci a druhá volá zpoza okraje; z ownerova popisu *„Neosvítí celý svět. Jen malý prostor před tebou“*.
**O čem je:** něco volá a člověk má ruce plné něčeho jiného. Obě možnosti jsou v pořádku, každá něco dá a něco vezme; čtení neříká, která je lepší.
| část | text | stav |
|---|---|---|
| runa dne | *What still asks for attention, and what has already stopped asking?* — Co si o pozornost ještě říká a co už přestalo? | návrh, 11 slov, ze sféry: sedí na konvici i na písek v botě; není v appce |
| obraz S4.1 | *On the way up the slope, the sand in your boot starts deciding every step.* | v appce, owner chce nechat |
| obraz S4.2 | *The kettle whistles, but the unfinished work will not let go.* | v appce od v5.50 |
| věta 3, zůstane u práce | *The hands keep working, and the whistle gets into every movement.* — dělá dál, ale pískání mu leze do rukou | v appce |
| věta 3, vstane | *The kettle comes off the heat, and the thread is hard to find again.* — je ticho a nit ztracená | v appce |
| myšlenka ✦ | *Later is also a decision.* — I „později“ je rozhodnutí | v appce |
**Vyvařená voda** je pryč: pískání samo říká, že něco volá. Voda jen trestala toho, kdo zůstal u práce, a dělala z druhé cesty tu správnou.
**Ukázka celého čtení (napsal lab, ne model appky):** *The kettle is whistling, and the unfinished work will not let go. Kenaz lights one small space at a time, and whatever is left outside it goes on calling. The hands keep working, and the
whistle gets into every movement. What is it like to stay with one thing and never be quite alone with it?* ✦ *Later is a decision too.*
**Poznámka u čtení:** owner 2026-12-08: do BACKLOGu.
