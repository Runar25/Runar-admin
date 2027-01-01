# Gemini — dvě odpovědi z 2026-11-28 (na pokracovani-obrazu.md a na rozhodnutí o záměně), doslova

**Vlastní jen:** doslovný text, který owner přinesl 2026-11-28 (*„od gemini“*). Neupravováno. Rozbor: [odpoved-5-rozbor.md](odpoved-5-rozbor.md).
Část A odpovídá na [../pokracovani-obrazu.md](../podklady/pokracovani-obrazu.md), část B na rozhodnutí `RUNAR_DECISIONS.md` 2026-11-28 (1).

---

## A

Tímhle se vyřešil i ten předchozí rozpor kolem délky obrazu — 1 věta z knihovny + losované pokračování (věty 2–4) je výrazně čistší řešení než hotový 4větný blok, protože drží autorskou kvalitu obrazu a zároveň neomrzí.

Tady je můj stručný pohled na Claudeovy návrhy předtím, než pošleš zbytek:

1. Pokračování obrazu (věta 3) a riziko „povídky o cizím“

* Dvě rozuzlení (dva lidé ve stejné scéně, každý to dotáhne jinak) vypadají ze všech nových nápadů nejsilněji. Přirozeně řeší riziko 3. osoby („to nejsem já“), protože čtenář se podvědomě okamžitě zařadí k jednomu z těch dvou, aniž by na něj text ukázal prstem.
* Měřítko (tentýž zákon v jednom dni vs. v celém životě) je čisté a drží Rúnara jako zrcadlo bez Barnumova efektu.
* Jiný účastník scény bych v testu hlídal nejvíc — u 3. osoby hrozí, že přidání další postavy už z čtení udělá literární povídku, od které se čtenář odpojí.

2. Definiční věta (D1–D7)

* Data ze září 2026 (pokles rozpoznání runy z 93 % na 17 % při zákazu definice) jsou zásadní brzda proti tomu, aby V4 sklouzlo k přílišné šifře.
* Pro V4 dávají největší smysl D2 (definice sféry místo runy — přirozeně vysvětlí, proč si člověk tu sféru vybral) a D7 (plnější pro začátečníka, naznačená pro zkušeného). Navíc pro D7 už máš v databázi paměť (`prompt_draws`), takže systém reálně ví, kolikrát člověk danou runu četl.

3. Pořadí testů
Navržené pořadí (nejdřív 1 obraz × 5 pokračování bez „you“ na 3 runách, až pak D1–D4) dává smysl — hned v prvním kroku totiž uvidíš, jestli 3. osoba s konkrétní životní situací drží napětí, nebo působí odtažitě.

Co jsem převzal z tvého vstupu:

* Rozhodnutí zkusit 1větný obraz z knihovny s losovanými pokračováními (věty 2–4), bez „you“ a bez úhlu otevření.
* Přehled druhů pokračování, psychologické poznámky (Orvell 2020, Phillips 2000), historická data k definici (93 % vs. 17 %) a varianty D1–D7.

Co přidávám jako podnět:

* U testu 3. osoby se zaměřit hlavně na dvě rozuzlení (největší šance překonat pocit „povídky o cizím“) a naopak si pohlídat, jestli jiný účastník scény neodvádí pozornost od čtenáře.
* U definice zvážit kombinaci D2 + D7 (v prvním setkání s runou/sférou jasnější opora jako u toho Tiwazu, při dalších návštěvách jen lehký náznak).

Pošli další část, jakmile ji budeš mít.

## B

Tohle rozsouzení u bodu 14 je velká úleva pro celý systém – a je fér přiznat, že ten přísný „test záměny mezi runami“ byl náš (můj a GPT) přestřel.

Proč je zrušení slepého testu mezi runami správný krok

* Přirozený překryv run je realita, ne chyba: Runy se významově dotýkají (Kenaz a Sowilo, Isa a Nauthiz, Jera a Berkana). Slepý soudce nutil texty do umělých karikatur, jen aby nebyly zaměnitelné.
* Nový úkol soudce míří na skutečný problém: Tedy „nese tenhle text skutečně podstatu téhle runy podle tvého popisu, nebo je to prázdná vata?“ To přímo řeší tu zářijovou chybu (17 % neslo význam runy), aniž by to ničilo jemné nuance.
* Odlišnost sfér uvnitř jedné runy: Tady pravidlo dává plný smysl – nejde o strach ze záměny, ale o to, aby uživatel při dalším návratu ke stejné runě dostal skutečně jiný zážitek.

Co to znamená pro další krok
Tím, že padla brzda „nesmí se podobat jiné runě“, se výrazně zjednoduší práce na sférách i na třídění obrazů v2 u prvních 5 run. Teď už jen stačí hlídat:

1. Sedí sféra/obraz na tvůj popis té konkrétní runy?
2. Nabízí každá sféra uvnitř téže runy jiný úhel pohledu?

Co jsem převzal z tvého vstupu:

* Rozhodnutí k bodu 14: Záměna s jinou runou není vada; soudce nově runu zná a hodnotí podle tvého popisu, jestli text nese její význam a není prázdný. Odlišnost se hlídá jen mezi sférami téže runy kvůli pestrosti.
* Zápisy do kostry V4: Strom života se bude celý měnit, třídění obrazů v2 začne 5 runami, V4 se nejdřív testuje v labu, návrhy pro věty 1–4 a emoce jako tón čekají na test.
* Technické vynucení ověřování (pravidlo 7 v hooku).

Co navrhuji nového:

* (Nic nového teď nepřidávám – držím tenhle nový rámec pro další práci na prvních 5 runách a testování vět 1–4.)
