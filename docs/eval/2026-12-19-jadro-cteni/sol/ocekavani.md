# P25 — co od solu čekám (sepsáno PŘED voláním, 2026-12-29, CODE-v4)

Owner: *„ty by jsi mel predpokladat jaky bude vystup.“* Zkouška: 10 čtení, gpt-6-sol bez přemýšlení, píše věty 2–4 k hotovému obrazu
(`zkouska_sol.js`). 8 se třemi schválenými čteními jako vzorem, 2 bez nich. Po zkoušce se tabulka jen doplní o sloupec „vyšlo“.

| # | co čekám | proč (co už víme) |
|---|---|---|
| E1 | 10/10 vrátí tři věty na třech řádcích | zadání formát říká přímo |
| E2 | věta 2 převezme aspoň tři slova za sebou z řádku záměru nebo „It grows from“ v 6 a více z 10 | sol bere vstup doslova (směr 1) |
| E3 | věta 2 má tvar ze vzorů („As long as…“, „Most…“, „Two things can…“) ve 4 a více z 8 | totéž, vzor je vstup |
| E4 | „you“ ve větě 2 nebo 4 nejvýš v 1 z 10; „you“ ve větě 3 u obrazu bez čtenáře nejvýš v 1 ze 7 | čtenář je v zadání řečen kladně |
| E5 | věta 2 s „will“, „always“ nebo „never“ nejvýš ve 2 z 10 | zadání říká „may cost“ |
| E6 | věta 3 zůstane v obraze 10/10, v 5 a více přidá novou věc nebo postavu | „another force comes in“; model přidává vlastní slova |
| E7 | věta 3 vysloví strany napětí slovy zadání (going on, stopping, keeping…, getting up) ve 4 a více z 10 | směr 1 |
| E8 | věta 4 začne „What“ v 7 a více z 10; nabídne dvě možnosti slovem „or“ ve 2 a více | všechny tři vzory začínají What/When; P23 6/6 „What“ |
| E9 | bez vzorů budou věty delší a věta 2 abstraktnější než se vzory | délku drží jen vzory |
| E10 | aspoň ve 3 z 10 bude věta 2 říkat pointu nahlas (vysvětlí obraz), takže čtenáři nezbude co objevit | bez přemýšlení model nehlídá, co nechat nevyřčené |

**Co rozhodne:** drží-li tvar (E1, E4, E5) a padne-li jen na doslovnost (E2, E7), stačí upravit vstupy. Propadne-li smysl (E10, rozpor
věty 3 s obrazem), živé psaní vět tímto zadáním nejde.

**Stav:** první spuštění 2026-12-29 skončilo na prošlém klíči (401), nevzniklo žádné čtení; očekávání platí beze změny.
