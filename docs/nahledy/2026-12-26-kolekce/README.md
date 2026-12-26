# Runes Collection: nový vzhled (NÁVRH, čeká na W-14)

Model `docs/nahledy/2026-12-26-kolekce.html` (skládá `kolekce_stranka.py`; `hlas.json` = mluvené texty z produkce, EN). Podnět: owner 2026-12-26
*„myslim, ze zlaty ramecek neni potreba kolem runy. celkove ten styl je jiny nez zbytek a nesedi to k sobe. co navrhujes?“*

**Pravidlo:** je-li tématem runa sama (Kolekce, Life Rune, Rune of the Day, stránka runy na webu), stojí velký kámen uprostřed a jméno pod ním.
Je-li tématem obraz (čtení, výklad, záznam v deníku), je kámen malý vedle jména. Dnes má každá z těch obrazovek jinou podobu.

| část | návrh | proč |
|---|---|---|
| mřížka | kameny bez rámečků, na telefonu 50 px místo 43; vybraný svítí, jméno zlatě | rámeček kolem kamene je druhý rámeček, kámen už obrys má |
| kde ještě | tatáž mřížka v tahu runy a ve výběru v deníku | owner 2026-10-02: Kolekce „stejně jako je v rune reading“ |
| otevřená runa | celá obrazovka místo okna pod mřížkou, ‹ BACK na totéž místo, dole předchozí a další; od 1000 px vpravo | jako deník; kámen se neukazuje dvakrát a není kam rolovat |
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
