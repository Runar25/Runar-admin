# CODE-v4 — stav
**Aktualizováno:** 2026-12-23 · **Téma:** kostra V4, jádro čtení, hesla run a obrazy; Kenaz jako vzorová runa až po jedno čtení, které owner schválí
**Poslední číslo otázky:** V-36

## Cíl
- Kenaz dokončený jako vzor: u každé ze tří sfér schválené napětí, obraz, věty čtení, ✦, Zrcadlo a Lucerna; jedno celé čtení schválené ownerem (H197, H198, H203).
- Hotovo poznám ze `docs/kostra/stav-run.md` (skládá stroj): u Kenazu žádná sféra nemá „další krok“ a seznam „čeká na ownera“ je prázdný.

## Další krok
- Kenaz jede v appce z hotových textů (v5.60, H238), jen EN bez vlastní otázky. Po ano na V-34 a V-36 Zrcadla schválit v záznamu (#220, #225, #226), pak celá islandština Kenazu. Zrcadlo z textu čtení (H241), se skutečnou postavou z promptu a s obratem místo překladu (H243, lab jádra §35); po ano na V-35 model z appky, dvě ramena: bez stínu a se stínem.
- Potom cesta zpět k modelu: co model potřebuje, aby věty 2–4 psal stejně dobře (karta single, řádek „from fixed texts back to the model“).
- Kenaz do hotové runy: v každé sféře čtení, ✦, Zrcadlo a Lucerna; Lucerna k Taking Shape je česky z kovadliny (#141).
- Až bude schválený text výkladu (R-37, CODE-read; R-33 staženo): do hesel oddíl „ve výkladu“ = jádro runy + jedno sloveso, co udělá s tím, co už tu je (H237, H240, H242, lab výkladů 44–47); začít Kenazem. Gebo: dar, nezamykat do dvou lidí.
- Pak Hagalaz (skupina B), Gebo (C), Jera (D) na základní úrovni (H212).

## Pozor na
- Balík zdrojů hlásí MISSING i u Isy a Tiwazu (nemají schválené sféry): obrazy ani čtení se pro ně nepíšou, napřed sféry.
- Než postavím vrstvu runy, projdu čekající nápady její karty (stav run je u dalšího kroku vypíše sám) a každý použiji, nebo zamítnu s důvodem (řádek dostane ✅ / ❌).
- Stav runy nikdy ručně: zapisuje se do záznamu pokusů, `stav_runy.js` ho přeskládá (pre-commit to dělá sám).

## Otázky ownerovi
- **V-34** (2026-12-23, #220, lab §34, §35) Platí Zrcadlo k tužce *What is said and not heard is often said again, louder…*? (Gemini ho chválí, owner sám se k němu nevyjádřil.)
- **V-35** (2026-12-23, lab §34, §35) Smím pustit model z appky, 22 krátkých volání: Zrcadlo z jedenácti čtení Kenazu, jednou bez stínu a jednou se stínem?
- **V-36** (2026-12-23, #225, #226, lab §35) Má Zrcadlo znít takhle, jedna všední situace, na jejímž konci se dobrá věc obrátí? (Nahrazuje V-33: #212 je přepsané.)

## Zodpovězeno
- (2026-12-23) V-32: #206 a #209 platí, tři přepsat. V-31: čára vypnutá. V-27, V-28 (a tím V-20): zatím hotové texty, cíl model (H238).
- (2026-12-22) V-30: tvary věty 2 se střídají, jméno runy občas losem (H235). V-29: jedna myšlenka, otázka nebo věta (H234). V-26: věta 2 překládá do života (H231).
- (2026-12-22) V-19, V-21 až V-25: registr H224–H228. Pole „co si člověk může představit“ hotové u všech čtení Kenazu (H234, lab §30 a §31).
- (do 2026-12-21) V-1 až V-18 a R-2 až R-16: registr H206–H220 (docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md).
