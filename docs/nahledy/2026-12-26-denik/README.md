# Journal: nový vzhled, zadání pro appku (schváleno)

**Změněno 2026-12-28:** výběr runy slovy místo prázdného kamene, pero u měsíce pryč, pole poznámek od jednoho řádku (DECISIONS 2026-12-28 (6)).

Model `docs/nahledy/2026-12-26-denik.html` (skládá `denik_stranka.py`; texty čtení jsou ukázkové). Schváleno: DECISIONS 2026-12-26 (4); nasazuje se naráz se zbytkem appky.

| část | jak | proč |
|---|---|---|
| seznam | kámen, jméno, datum a věta ✦; bez rámečků, tenká linka, nadpis měsíce | deník poznáš podle věty, ne podle uťatého začátku; rámečky měl jen deník |
| věta v seznamu | ✦; starší čtení bez ✦ = první věta čtení; runa dne = poznámka člověka v uvozovkách, jinak první věta | |
| výklad | místo jednoho kamene malé kameny v rozložení výkladu | pozná se bez čtení |
| jeden seznam | čtení i runa dne spolu podle data, sluníčko u runy dne; přepínač ALL · READINGS · RUNE OF THE DAY | dnes dva oddělené deníky; ruší ownerovo „jiný deník než runový“ z 2026-11-17 |
| výběr | kámen vpravo rozbalí 25 run jako v Kolekci, svítí ty, které přišly; pod nimi výklady a oblasti | místo tří rozbalovacích polí |
| pryč | výběr jazyka, „· EN“ u jména, nadpis YOUR RUNE READINGS, počet | jazyk ukázat jen u čtení v jiném jazyce, než má appka |
| otevřené čtení | na telefonu celá obrazovka jako čtení samo, ‹ BACK zpět na totéž místo, dole předchozí a další; na počítači vpravo | |
| pero | místo knihy (kniha s nadpisem mizí) napíše linku u měsíce | owner chtěl pero 2026-10-20 |

## Ke stavbě
- Zachovat: hlas (`playReadingVoice`), výměny Asku, `deep_text`, otázku, životní runu, admin řádek Model a cena, závoj a limit Rune Seekera, bránu návštěvníka, frontu neuložených čtení.
- `rune_day` a `readings` jsou dvě tabulky: spojit v appce podle data; poznámky dál jen do `rune_day.note` / `note_later`, neuložený text nesmí zmizet při ‹ BACK ani při překreslení.
- Ohlédnutí (LOOKING BACK) jen u dnů před dneškem. Runa dne má vlastní otevření účtu (`jtab`): kdo ji nemá, vidí jen čtení, bez přepínače.
- Zamčený výběr u Rune Seekera vede do závoje jako dnes (`_denikZavoj`).
- Nové texty (ALL, ‹ BACK, YOU ASKED RÚNAR, Nothing here yet.) do UI_TEXT, islandsky psát a ověřit nástroji.
- „Aa“ jen u otevřeného záznamu.
