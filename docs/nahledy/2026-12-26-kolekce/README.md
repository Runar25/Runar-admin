# Runes Collection: nový vzhled a jednotný vzhled celé appky, zadání (schváleno)

Model `docs/nahledy/2026-12-26-kolekce.html` (skládá `kolekce_stranka.py`; `hlas.json` = mluvené texty z produkce, EN). Podnět: owner 2026-12-26
*„myslim, ze zlaty ramecek neni potreba kolem runy. celkove ten styl je jiny nez zbytek a nesedi to k sobe. co navrhujes?“*

Schváleno: DECISIONS 2026-12-26 (7). Prohlídka celé appky: DECISIONS 2026-12-27 (1). Staví a nasazuje se všechno naráz.

**Pravidlo:** je-li tématem runa sama (Kolekce, Life Rune, Rune of the Day, stránka runy na webu), stojí velký kámen uprostřed a jméno pod ním.
Je-li tématem obraz (čtení, výklad, záznam v deníku), je kámen malý vedle jména. Dnes má každá z těch obrazovek jinou podobu.

| část | jak | proč |
|---|---|---|
| mřížka | kameny bez rámečků, na telefonu 50 px místo 43; vybraný svítí, jméno zlatě | rámeček kolem kamene je druhý rámeček, kámen už obrys má |
| kde ještě | tatáž mřížka v tahu runy a ve výběru v deníku | owner 2026-10-02: Kolekce „stejně jako je v rune reading“ |
| otevřená runa | celá obrazovka místo okna pod mřížkou, ‹ BACK (v řádku se šipkou) na totéž místo, dole předchozí a další; od 1000 px vpravo | jako deník; kámen se neukazuje dvakrát a není kam rolovat |
| hlavička | kámen 104 px, jméno, pod ním významy modře | zlatá zůstane jménu a otázce |
| text | tvar runy, linka, tři odstavce, poslední (otázka) zlatou kurzívou uprostřed | jako ✦ u čtení a stránka runy na webu |
| hlas | tlačítko HEAR RÚNAR SPEAK, po ťuknutí přehrávač a mluvený text | jako u čtení; dnešní nadpis RUNE READING se jmenuje jako jiná záložka |
| pryč | zlatý rámeček okna, křížek, nadpisy ♪ RUNE READING a ✦ HOW RÚNAR SEES THE RUNE | |
| Life Rune, Rune of the Day | stejná hlavička runy; u Life Rune vysvětlení o roce až pod čtení | |

Mění dřívější podobu: významy vedle jména a popis vedle kamene (owner 2026-10-02 a 2026-10-03).

## Ke stavbě
- Zachovat: zamčené runy návštěvníka a rozsvícení pozvánky, `coll_no_audio` / `coll_audio_missing`, náhodný výběr nahrávky, posuvník hlasu, „Aa“ jen u otevřené runy,
  přepnutí jazyka při otevřené runě, islandský výklad jména pod jménem, odkaz do Kolekce z jiných míst, posun do stran.
- Texty hotové v UI_TEXT (`j_back`, `voice_btn`, `runar_speaks`), nic nového se nepíše.
- Tah runy: jen vzhled dlaždic, chování, zamčení a rozsvěcování při náhodném tahu beze změny. Bez rámečku musí být vidět zaměření klávesnicí.
- Mezi 620 a 999 px (úzké okno na počítači) platí podoba z telefonu.

## ‹ BACK (schváleno)
- Místo: řádek se šipkou, vlevo vedle názvu; řádek drží nahoře, takže je vidět i dole na stránce. Na počítači stojí hned u názvu místo ‹ ›, které v hloubce zmizí.
- Kam vede: tah → formulář · hotové čtení → formulář · otevřený záznam → seznam na totéž místo · otevřená runa → mřížka na totéž místo · tah runy dne → Rune of the Day ·
  nápověda a zásady → odkud člověk přišel. Kde jsou na počítači dva sloupce (Journal, Kolekce), ‹ BACK není. S připnutou nabídkou patří na její levý kraj.
- Pryč: `#btn-zpet` pod runami, `.j-back` v záznamu, křížek v Kolekci, `.back-btn` v rámečku. Text jeden: `j_back` (dnes ještě `back_btn` s „←“).
- Pozor: dokud se čtení píše, ‹ BACK nesmí přijít o zaplacené čtení. Návštěvníkovi se čtení neukládá, návrat ho smaže stejně jako dnes START OVER.
- Změřeno na 360 px islandsky: „TIL BAKA“, nejdelší název a Aa se vejdou vedle sebe, nic nepřetéká.

## Prohlídka celé appky (schváleno)
Stránka `docs/nahledy/2026-12-26-jednotny-vzhled.html` (skládá `jednota_stranka.py`; „po úpravě“ = skutečná appka s `po.css`). Měřeno na c1a54d6: 33 stavů, EN 390 a 1280 px, IS 360 px.

**Sedí už dnes:** text ke čtení (jedna velikost a řádkování), písma, zlatá kreseb run, jméno runy v hlavičkách 20 px.

| co nesedí dnes | jak to bude |
|---|---|
| kámen vedle jména 26, 27, 36 px; ve výkladu 40, v deníku 34; Life Rune a Kolekce ztlumené na 0,85 a 0,8 | vedle jména 34, ve výkladu i deníku 40, vždy plná barva |
| jméno runy KENAZ i Kenaz | hlavička vždy velkými, v mřížce a pod malými kameny jako dnes; pod kameny v deníku modře jako v mřížkách, ne zlatě |
| runa v tlačítkách a u DRAW YOUR RUNE 4 až 6 px široká | pryč, nejde poznat |
| mřížka 5 v řadě, islandsky a u runy dne 4 a Blank sám dole | všude 5; islandský význam bez závorek, „hermanns-andinn“ s měkkým rozdělovníkem |
| runa dne se táhne v okně | na obrazovce jako jiný tah: mřížka a LET THE RUNES DECIDE pod ní |
| Life Rune: dvě plná tlačítka písmem 9,9 a 10,5 px | READ WHAT IT CARRIES a REVEAL jako hlavní (14 px), jméno jako obrys (12,5 px) |
| THE LIFE RUNE jiným písmem a barvou než YOUR LIFE RUNE | obojí Cinzel 11,5 px modře |
| „?“ leží přes runy a volby | do řádku vpravo, na místo Aa (nikdy nejsou naráz); rozsvícení zůstává |
| křížek ve Walk with Rúnar odjede s textem | drží v rohu okna |
| nápověda a zásady: vlastní velikosti, modrý text | text jako čtení, nadpisy a ‹ BACK jako appka |
| tlačítko zpět v telefonu appku zavře i z otevřené runy | udělá totéž co ‹ BACK |
