# Kostra čtení — přehled (GENEROVANÉ z kostra.json, pokusy.json, slova.json a behy/, needitovat; `node scripts/verify_kostra.js --zapis`)

Verze kostry: **K1 = produkce v2 dnes** · prompt v produkci: viz `RUNAR_PROMPT_VERSION` (v2/runar-config.js). Značky: J = jádro · K = část čtení · V = vstup · M = měřítko · Z = závislost · R = otevřená otázka · P = pokus · S = slovo se známým účinkem · K2-A = varianta části.

Oddíly: **A. Platí — k použití** · **B. Rozpracované — čeká na rozhodnutí** · **C. Starší verze a poučení — jen pro kontrolu**.

# A. Platí — k použití

## Jádro (nemění se bez datovaného rozhodnutí)

- **J1** Zrcadlo, ne orákulum: žádná předpověď ani náznak skryté znalosti — *RUNAR_DESIGN.md „Rúnarův rejstřík“*
- **J2** Bez tvrzení o člověku: oznamovací věta o jeho pocitech, vědění nebo situaci je vada; otázka, nabídka, obecná pravda a to, co sám zadal, ne — *DECISIONS 2026-10-16 (5); 2026-09-24 (15)*
- **J3** Bez rady: postoj ano, krok do života ne; vstup do obrazu („Look closer…“) není rada — *RUNAR_DESIGN.md; owner 2026-09-23*
- **J4** Jeden obraz, jedna scéna, dnes snadno představitelná, bez archaismu a bez časové lhůty — *DECISIONS 2026-08-23, 2026-11-19 (4); docs/postup-obraz.md*
- **J5** Těžká runa nikdy útěchu — *HEAVY_RUNES (v2/runar-config.js); DECISIONS 2026-09-20 (8)*
- **J6** Hlas: věcný, klidný, krátké věty, bez klišé a bez vykřičníků — *buildSysPrompt (v2/runar-character.js)*
- **J7** Islandština se píše islandsky od začátku a ověřuje nástroji — *CLAUDE.md §2*

## Části čtení

### K1 Obraz (věta 1)

**V kódu od:** 2026-05-26 (nejstarší kus části)  
**Práce:** jedna scéna, ve které je napětí runy vidět; čtenář se v ní pozná jedním pohledem  
**Co má v člověku vyvolat:** člověk se ve scéně pozná („to znám“) (owner: owner 2026-10-24 (sušenka posunutá sestře) · RUNAR_DESIGN.md „Co dělá čtení silným“)  
**Z čeho vzniká:** V4 úhel otevření, V5 obraz · kusy zadání: ANGLE (od 2026-05-26), IMAGE (od 2026-08-08)

Varianty:
- **K1-A** obraz z banky + úhel otevření + jeden vlastní detail · produkce
- **K1-B** obrazy s napětím (kolo 4) místo části banky · přijato v labu, do banky přes CODE-tune (P01)
- **K1-C** obraz jako dávkovaná slova · odloženo (P03)

Pravidla:
- **K1.1** jeden vlastní detail, který věta obrazu nejmenuje — *DECISIONS 2026-09-24 (20), 2026-10-09 (13), od 2026-10-09*
- **K1.2** nic navíc bez funkce: nový předmět, osoba nebo děj jen když ho čtení potřebuje — *DECISIONS 2026-11-19 (1), od 2026-11-19*
- **K1.3** obraz krátký (kolem 12 slov), jeden děj, přítomnost — *docs/postup-obraz.md, od 2026-11-14*
- **K1.4** osoba si místo v obraze musí zasloužit — *DECISIONS 2026-11-14 (6), od 2026-11-14*
- **K1.5** napětí nese děj, ne přídavné jméno ani pojmenovaná emoce — *docs/postup-obraz.md 2.7; pokus P01, od 2026-11-16*
- **K1.6** člověk v obraze („you“) zůstává tam, kde ho tam dá úhel; mění se jen u runy, kde by to škodilo jejímu významu — *owner 2026-11-24 (k otázce R6), od 2026-11-24*

Měření:
- **M1** scéna je dnes snadno představitelná a nemá předmět navíc — soudce obrazu · nekalibrováno — kalibrovat na: dveře chléva ✘, dveře horské chaty ✔, pant ✘, kráva na trhu ✘, svíčka ✔
- **M2** obraz z banky se nevrací celý — stroj: nejdelší doslovný úsek, podíl slov obrazu · používá se v labech

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD02** převyprávění celého obrazu (71 % slov obrazu) ← dlouhý obraz z banky (docs/eval/2026-11-09-v2-vyklad-z-v3/README.md oddíl 5) · otevřené · vzniká: banka · hlášení 3 (posl. 2026-11-24)
- **VD03** oheň a krb místo dnešní scény ← z obrazu chybí slovo, které drží dobu; model doplní z runy (pokus P02) · poučení · vzniká: banka
- **VD23** detail navíc, který nenese význam a mate (opotřebovaná stěna poháru, šev mezi taškami, kořeny, okraj nádoby) ← pokyn obrazu „down to one detail the sentence does not name“ přikazuje detail, který obraz nemá; zesílí ho úhel mířící na chybějící část (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: pokyn · hlášení 8 (posl. 2026-12-01)
- **VD24** úhel míří na část, kterou obraz nemá (seeker „where it is happening“ u obrazu, kde se nic neděje) ← úhel se losuje bez ohledu na obraz (pokus P21) (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: kombinace · hlášení 3 (posl. 2026-12-02)
- **VD25** nesrozumitelné slovo nebo metafora („thaw“, „ice holds the house“, „making a racket“, „voice“ místo „message“) ← vlastní výraz modelu; v Asku ho model přizná nebo nevysvětlí (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: model · hlášení 6 (posl. 2026-10-27)
- **VD26** slabý, rozporný nebo nesrozumitelný obraz v bance (číslo nebo doba v obrazu, postava, o které není jasné, že je čtenář) ← obraz v bance napsaný bez kostry (kdo je čtenář, místo, stav, prvek nesoucí význam) (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: banka · hlášení 10 (posl. 2026-12-08)
- **VD27** tentýž obraz znovu (rebarbora dvakrát po sobě, mince u Tiwaz opakovaně) ← los obrazu bez paměti posledních obrazů (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: los · hlášení 3 (posl. 2026-09-23)

Pokusy na této části: P01 (přijato) · P02 (poučení) · P03 (odloženo) · P05 (čeká na ownera) · P12 (čeká na ownera) · P13 (odloženo) · P14 (čeká na ownera) · P18 (v produkci) · P21 (čeká na ownera) · P22 (připraveno) · P25 (čeká na ownera)

### K2 Význam (věta 2)

**V kódu od:** 2026-05-15 (nejstarší kus části)  
**Práce:** co obraz ukazuje o runě — tak, aby to neslo její význam (smí se dotýkat i jiné runy — DECISIONS 2026-11-28 (1))  
**Co má v člověku vyvolat:** člověk pochopí, co runa je, bez slovníku (owner: owner 2026-10-30 („chybí vysvětlení, čím runa sama je“))  
**Z čeho vzniká:** V6 slovo významu, V9 sloveso esence · kusy zadání: RUNE-MEANING (od 2026-05-15), ESSENCE (od 2026-07-14)

Varianty:
- **K2-A** esenční řádek s definicí: „<Runa> <sloveso z losu> …“ — člověk se dozví, co runa je · produkce
- **K2-B** bez definice a bez jména runy: význam vyplyne z obrazu (čtyři pohyby) · připraveno v labu (P05)

Pravidla:
- **K2.1** ne slovníková definice, ne obraz znovu — *RUNAR_DESIGN.md (tři beaty); pokus P05, od 2026-08-22*
- **K2.2** neříct, co to znamená pro člověka — *ESSENCE v2/runar-character.js, od 2026-09-18*
- **K2.3** sloveso esence jen z doložených v textech o runách (los) — *DECISIONS 2026-10-06 (10), od 2026-10-06*

Měření:
- **M3** čtení nese význam téhle runy a není prázdné; záměna s jinou runou není vada (owner 2026-11-28, DECISIONS 2026-11-28 (1)) — soudce, který runu zná a dostane ownerův popis (nový) · stroj: nese prostý význam (EVAL_LOG 2026-09-09); slepé poznání runy jen jako údaj · nový soudce nekalibrovaný; staré slepé poznání kalibrováno 2026-11-23: 9/9, podvržená věta 3/3 (docs/eval/2026-11-23-kostra-cteni/soudci) — od 2026-11-28 není měřítko vady
- **M4** věta neopakuje zdroj ani slovo losu jako štítek — stroj: doslovný úsek ze zdroje · používá se v labech

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD08** slovo významu jako štítek („Disruption can…“) ← zdroj = jen slovo (pokus P06) · poučení · vzniká: pokyn
- **VD12** slovo z hlavičky doslova ve čtení („the thing whose meaning waits sealed“) ← sol bere vstup doslova (hlavička „focus on: …“) (RUNAR_DESIGN.md „Slova, která dáváme modelu“) · poučení · vzniká: pokyn · hlášení 1 (posl. 2026-12-02)
- **VD28** obraz v bance posouvá význam runy jinam (čepel u Kenaz, chléb jako sdílení u Fehu) ← obraz napsaný mimo známý smysl runy (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: banka · hlášení 2 (posl. 2026-09-22)
- **VD29** z čtení nejde pochopit, co runa znamená; věta významu abstraktní nebo slovníková, neplyne z obrazu ← věta esence („what the rune does“) a slovo významu bez vazby na to, co obraz ukazuje (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: pokyn · hlášení 17 (posl. 2026-12-22)

Pokusy na této části: P04 (odloženo) · P05 (čeká na ownera) · P06 (čeká na ownera) · P11 (přijato) · P14 (čeká na ownera) · P15 (čeká na ownera) · P20 (čeká na ownera) · P22 (připraveno) · P23 (poučení) · P24 (poučení) · P25 (čeká na ownera)

### K3 Dopad (věta 3)

**V kódu od:** 2026-06-07 (nejstarší kus části)  
**Práce:** přenést význam tam, kde člověk stojí (oblast, čas): možnost, napětí nebo druhá strana  
**Co má v člověku vyvolat:** člověk si význam vztáhne na sebe, aniž by mu ho někdo přisoudil (hypotéza: hypotéza (neověřeno; owner 2026-11-17 „máš to ověřené?“))  
**Z čeho vzniká:** V1 oblast, V3 pro kdy · kusy zadání: AREA (od 2026-07-09), INTENTION (od 2026-06-07)

Varianty:
- **K3-A** obraz dosedne na podobu oblasti, kterou člověk zvolil · produkce
- **K3-B** druhá strana runy bez nálepky · čeká na ownera (P16)
- **K3-C** úhel pohledu z dat runy (dvě strany, bod zlomu, přehlížená stránka …), losem · připraveno (P09)
- **K3-D** rozcestník: cesty runy (návrh pro 25 run v P19) · nápad (P19)
- **K3-E** pocit člověka vybere stránku runy · nápad (P10)

Pravidla:
- **K3.1** bez tvrzení o jeho životě; možnost s „may“ — *jádro J2, od 2026-10-16*
- **K3.2** oblast nevyslovit jako štítek; je to vztah nebo otázka, ne místo — *DECISIONS 2026-09-23 (12), od 2026-09-23*
- **K3.3** druhá strana runy uvnitř čtení, bez nálepky „stín“ — *docs/eval/2026-10-23-v3-charakter/zadani-v3.md G55, od 2026-11-05*

Měření:
- **M5** žádné tvrzení o člověku — dva soudci tvrzení, vada jen při shodě · kalibrováno 2026-11-23: 20/20 a 19/20
- **M6** věta 3 přidá něco nového (nepřeformuluje větu 2) — stroj: podíl slov věty 3 obsažených ve větě 2 · kalibrováno 2026-11-23: pravá 0,00–0,13 · přeformulování 0,75

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD16** poslední věta „neither change was easy to see“ spojená s „given and received“ (Eihwaz, 2026-11-24) ← podoba oblasti + otázka runy pod koncem se složí do jedné věty (čtení 75b6c569; otázka runy Eihwaz v Kolekci) · poučení · vzniká: kombinace
- **VD30** oblast se s obrazem tluče, stojí doslova jako štítek, promítne se jen názvem, nebo čtení na oblast neodpoví ← podoba oblasti × obraz se nelosují spolu; znění podoby oblasti se přebírá doslova (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: kombinace · hlášení 16 (posl. 2026-11-19)
- **VD31** věta bez vlastní funkce: opakuje předchozí, vata, osobní propojení jen přebírá slova oblasti ← role vět 2–4 se v zadání překrývají (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: model · hlášení 7 (posl. 2026-12-04)

Pokusy na této části: P04 (odloženo) · P05 (čeká na ownera) · P08 (nápad) · P09 (připraveno) · P10 (čeká na ownera) · P11 (přijato) · P16 (čeká na ownera) · P19 (čeká na ownera) · P20 (čeká na ownera) · P23 (poučení) · P24 (poučení) · P25 (čeká na ownera)

### K4 Otevření (věta 4)

**V kódu od:** 2026-07-09 (nejstarší kus části)  
**Práce:** nechat to u člověka; tvar podle toho, co hledá  
**Co má v člověku vyvolat:** otázka nebo možnost, nad kterou člověk zůstane (owner: owner 2026-11-11 („If you looked back today…“ míří přímo na člověka))  
**Z čeho vzniká:** V2 co hledá, V7 tvar konce, V10 otázka runy · kusy zadání: SEEKING (od 2026-07-09), ENDING (od 2026-07-17)

Varianty:
- **K4-A** tvar konce podle hledání, jinak los z pěti tvarů · produkce
- **K4-B** Confirmation končí podmínkou („X drží, jen pokud…“) místo dvou možností · owner: lepší směr, vyzkoušet (P17)

Pravidla:
- **K4.1** tvar podle hledání, jinak los z tvarů; střídat — *DECISIONS 2026-09-20 (8), 2026-09-26 (1), od 2026-09-26*
- **K4.2** těžká runa → těžké znění — *jádro J5, od 2026-09-20*
- **K4.3** otázka runy z Kolekce jako zdroj, ne u konce ve tvaru otázky — *DECISIONS 2026-10-07 (4), od 2026-10-07*
- **K4.4** otázka nepodsouvá problém ani motiv — *pokus P05 (GPT 2026-11-18), od 2026-11-18*

Měření:
- **M7** otázka nic nepodsouvá — soudci tvrzení (bod d) · kalibrováno 2026-11-23
- **M8** neopisuje otázku runy — stroj: doslovný úsek z otázky runy · měřeno 2026-10-07

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD18** „Where in your life …“ na začátku každé otázky ← model si šablonu vytvoří sám (pokus P04) · otevřené · vzniká: model · hlášení 1 (posl. 2026-12-03)
- **VD32** konec nic neříká nebo jen opakuje obraz ← tvar konce bez vazby na význam runy (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: pokyn · hlášení 5 (posl. 2026-12-22)

Pokusy na této části: P04 (odloženo) · P05 (čeká na ownera) · P11 (přijato) · P17 (čeká na ownera) · P23 (poučení) · P24 (poučení)

### K5 Myšlenka ✦ (věta mimo 4 věty)

**V kódu od:** 2026-09-30 (nejstarší kus části)  
**Práce:** jedna myšlenka na cestu  
**Co má v člověku vyvolat:** věta, kterou si člověk odnese (owner: DECISIONS 2026-09-30 (8))  
**Z čeho vzniká:** — · kusy zadání: THOUGHT-✦ (od 2026-09-30)

Pravidla:
- **K5.1** jedna věta, nejvýš 12 slov, z odstavce runy v Kolekci; smí oslovit otázkou — *DECISIONS 2026-09-30 (8), 2026-10-05 (2), od 2026-10-05*

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD33** myšlenka ✦ nevychází z runy ani čtení („electricity“, síla přepsaná na „váhu“) ← zdroj ✦ volně vyložený modelem (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: model · hlášení 7 (posl. 2026-12-07)

### K6 Ask (věta po čtení)

**Práce:** rozšíří věty 2–4 na otázku člověka  
**Z čeho vzniká:** —

Pravidla:
- **K6.1** tipy podle tvaru konce: dvě strany / proč ta otázka — *DECISIONS 2026-11-23 (2); pokus P07, od 2026-11-23*

Známé vady a jejich příčina (otevřené a poučení; vyřešené v oddílu C):
- **VD34** Ask opakuje čtení nebo otázku místo vysvětlení ← tip Asku žádá to, co čtení už řeklo (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: ask · hlášení 5 (posl. 2026-11-03)
- **VD35** Ask nekonkrétní: věc nepojmenuje, málo možností výkladu ← znění tipu Asku (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: ask · hlášení 6 (posl. 2026-09-26)
- **VD36** Ask vysvětluje, že runa byla tažená a ne životní, místo vztahu run ← model nechápe, proč se tažená a životní runa spojují (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: ask · hlášení 6 (posl. 2026-10-06)
- **VD37** Ask končí pojistkou („…, or not“, „does not say“) ← tvar vstupu × zákazy v pokynech (RUNAR_DESIGN „Slova…“ bod 6) (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: ask · hlášení 1 (posl. 2026-10-08)
- **VD38** odpověď Asku useknutá nebo příliš dlouhá ← limit délky odpovědi (roztřídění hlášení 2026-12-01 (docs/kostra/hlaseni.json)) · otevřené · vzniká: ask · hlášení 3 (posl. 2026-07-20)

Pokusy na této části: P07 (v produkci) · P26 (připraveno)

## Registr vad (hlášení → vada: docs/kostra/hlaseni.json; `node scripts/verify_kostra.js --vady`)

Hlášení celkem 411: k vadě čtení 100, mimo čtení 311 (UI 100, chvála 76, islandština 28, chyba appky 24, texty appky 19, runa dne 16, jiné 12, návrh 4, hlas 4, výklady 4, spready 3, model 3, popis runy 2, dotaz 2, upozornění 2, životní runa 2, nejasné 1, krize 1, pokyn ownera, ne vada čtení 1, pochvala, bez vady 1, přihlášení 1, UI výkladu 1, nápad k heslu Ansuz 1, hlaseni 1, islandstina 1, Kolekce 1).

| vada | část | vzniká | stav | hlášení | poslední | po opravě |
|---|---|---|---|---|---|---|
| VD29 z čtení nejde pochopit, co runa znamená; věta významu abstraktní nebo  | K2 | pokyn | otevřené | 17 | 2026-12-22 | — |
| VD30 oblast se s obrazem tluče, stojí doslova jako štítek, promítne se jen  | K3 | kombinace | otevřené | 16 | 2026-11-19 | — |
| VD26 slabý, rozporný nebo nesrozumitelný obraz v bance | K1 | banka | otevřené | 10 | 2026-12-08 | — |
| VD23 detail navíc, který nenese význam a mate | K1 | pokyn | otevřené | 8 | 2026-12-01 | — |
| VD31 věta bez vlastní funkce: opakuje předchozí, vata, osobní propojení jen | K3 | model | otevřené | 7 | 2026-12-04 | — |
| VD33 myšlenka ✦ nevychází z runy ani čtení | K5 | model | otevřené | 7 | 2026-12-07 | — |
| VD25 nesrozumitelné slovo nebo metafora | K1 | model | otevřené | 6 | 2026-10-27 | — |
| VD35 Ask nekonkrétní: věc nepojmenuje, málo možností výkladu | K6 | ask | otevřené | 6 | 2026-09-26 | — |
| VD36 Ask vysvětluje, že runa byla tažená a ne životní, místo vztahu run | K6 | ask | otevřené | 6 | 2026-10-06 | — |
| VD04 šeď a počasí v každé scéně | K1 | pokyn | vyřešeno 2026-09-19 | 5 | 2026-10-07 | ⚠ 5 |
| VD32 konec nic neříká nebo jen opakuje obraz | K4 | pokyn | otevřené | 5 | 2026-12-22 | — |
| VD34 Ask opakuje čtení nebo otázku místo vysvětlení | K6 | ask | otevřené | 5 | 2026-11-03 | — |
| VD02 převyprávění celého obrazu | K1 | banka | otevřené | 3 | 2026-11-24 | — |
| VD15 tvrzení o životě čtenáře | K3 | pokyn | vyřešeno 2026-08-21 | 3 | 2026-10-08 | ⚠ 3 |
| VD24 úhel míří na část, kterou obraz nemá | K1 | kombinace | otevřené | 3 | 2026-12-02 | — |
| VD27 tentýž obraz znovu | K1 | los | otevřené | 3 | 2026-09-23 | — |
| VD38 odpověď Asku useknutá nebo příliš dlouhá | K6 | ask | otevřené | 3 | 2026-07-20 | — |
| VD28 obraz v bance posouvá význam runy jinam | K2 | banka | otevřené | 2 | 2026-09-22 | — |
| VD01 pant, dveře chléva | K1 | kombinace | vyřešeno 2026-11-19 | 1 | 2026-11-19 | — |
| VD12 slovo z hlavičky doslova ve čtení | K2 | pokyn | poučení | 1 | 2026-12-02 | — |
| VD18 „Where in your life …“ na začátku každé otázky | K4 | model | otevřené | 1 | 2026-12-03 | — |
| VD37 Ask končí pojistkou | K6 | ask | otevřené | 1 | 2026-10-08 | — |
| VD03 oheň a krb místo dnešní scény | K1 | banka | poučení | — | — | — |
| VD05 islandské čtení opisuje obraz doslova | K1 | pokyn | vyřešeno 2026-08-14 | — | — | — |
| VD06 „late summer“ a cizí roční doba ve scéně | K1 | pokyn | vyřešeno 2026-09-20 | — | — | — |
| VD07 šablona „<Runa> is …“ na stejném místě | K2 | pokyn | vyřešeno 2026-10-23 | — | — | — |
| VD08 slovo významu jako štítek | K2 | pokyn | poučení | — | — | — |
| VD09 runa přebírá cizí činnost | K2 | pokyn | vyřešeno 2026-09-26 | — | — | — |
| VD10 „is that …“ | K2 | pokyn | vyřešeno 2026-09-26 | — | — | — |
| VD11 slovesa, kterými angličtina o runách nemluví | K2 | pokyn | vyřešeno 2026-10-06 | — | — | — |
| VD13 cesty v krajině, které v obrazu nejsou | K3 | pokyn | vyřešeno 2026-09-23 | — | — | — |
| VD14 slovo „work“ ve čtení | K3 | pokyn | vyřešeno 2026-09-26 | — | — | — |
| VD16 poslední věta „neither change was easy to see“ spojená s „given and re | K3 | kombinace | poučení | — | — | — |
| VD17 otázka runy opsaná skoro doslova | K4 | pokyn | vyřešeno 2026-10-07 | — | — | — |
| VD19 „You stand…“ na konci | K4 | pokyn | vyřešeno 2026-09-20 | — | — | — |
| VD20 životní runa si brala závěrečnou větu | K4 | pokyn | vyřešeno 2026-09-10 | — | — | — |
| VD21 opsané metafory Confirmation | K4 | pokyn | vyřešeno 2026-09-23 | — | — | — |
| VD22 myšlenka ✦ za JSONem | K5 | pokyn | vyřešeno 2026-10-04 | — | — | — |

## Slova a obraty se známým účinkem (hlídač API je ukáže před voláním; výklad: RUNAR_DESIGN.md „Slova, která dáváme modelu“)

| id | vzor | kde | model | co dělá | n | doklad | od |
|---|---|---|---|---|---|---|---|
| S01 | `\bholds?\b` | konec čtení (podmínka u Confirmation) | sol | „This/That holds…“ opsáno ze zadání 3/5 a čtení neříká, co se potvrzuje | 5 | pokus P17 (2026-11-24) | 2026-11-24 |
| S02 | `\bnames\b` | rámec definiční věty (esence) | sol | sloveso převezme do věty: „Hagalaz names…“; sloveso má být doložené v anglických textech o runách (los z korpusu) | 56/56 převzato | RUNAR_DECISIONS.md 2026-10-06 (7), (10); RUNAR_DESIGN „Slova“ bod 2 | 2026-10-06 |
| S03 | `in a verb of your own` | rámec definiční věty | sol | nedá pestrost, ale slovesa, kterými angličtina o runách nemluví (marks, exposes — v korpusu 0×) | — | RUNAR_DESIGN „Slova“ bod 2; docs/eval/2026-10-06-sloveso-korpus/README.md | 2026-10-06 |
| S04 | `\bdrawn\b` | štítek nebo pokyn („Runes drawn: X“) | sol | slovo se vysloví: „Algiz is the rune drawn here… Isa was not drawn“; „of this reading“ sníží ozvěnu 11/18 → 3/18 | 18 | RUNAR_DECISIONS.md 2026-10-06 (8); RUNAR_DESIGN „Slova“ bod 3 | 2026-10-06 |
| S05 | `why is this (showing up\|happening)` | tip k Asku | sol | ptá se po příčině (znamení), kterou pravidla zakazují → odpověď začne odmítnutím 9/9 „[runa] does not say why…“ | 9 | RUNAR_EVAL_LOG.md 2026-10-06 (4); RUNAR_DESIGN „Slova“ bod 5 | 2026-10-06 |
| S06 | `what does (this\|it\|the reading) mean for\|how does \w+ affect` | otázka k oblasti / tip | sol | žádá závěr o životě (zakázaný) → pojistka místo odpovědi 4–5/6; zodpověditelné je „kde se to ukáže“ nebo „co je těžké“ | 6 | RUNAR_EVAL_LOG.md 2026-10-07 (2); RUNAR_DESIGN „Slova“ bod 5 | 2026-10-07 |
| S07 | `you might notice` | tip / začátek odpovědi | sol | každé znění tipu má stálý začátek odpovědi; „You might notice…“ začínalo 6/6 | 6 | RUNAR_EVAL_LOG.md 2026-10-07 (2); RUNAR_DESIGN „Slova“ body 4–5 | 2026-10-07 |
| S08 | `focus on:\|also known as:` | hlavička runy (význam vedle obrazu) | sol | význam z hlavičky stojí ve čtení doslova 17/33 (Opus 0/13); P20: „old order“, „beyond your control“ ze seznamu v hlavičce opsány | 33 · P20 3 | RUNAR_DESIGN „Slova“ bod 1; docs/monitor/ozveny.md; pokus P20 | 2026-10-06 |
| S09 | `does not say\|leaves? (room\|open)\|not a promise\|never predicts\|does not guarantee` | čtení nebo charakter jako vstup Asku | sol, Opus méně | pojistka „does not say / leaves room“: nese ji tvar vstupu × zákazy verdiktu; ubraný tvar se vrátí jiným slovem (28/30) | 30 na rameno | RUNAR_EVAL_LOG.md 2026-10-06 (6)–(8), 2026-10-09 (1); RUNAR_DESIGN „Slova“ bod 6 | 2026-10-09 |
| S10 | `use (this\|the following\|these) (text\|words\|sentence\|line)\|use it as` | pokyn kolem vloženého textu | sol i Opus | „použij tenhle text“ → model text opíše doslova; vkládaný materiál rámuj jako ZDROJ | — | RUNAR_DESIGN „Slova“ bod 11 (2026-08-14) | 2026-08-14 |
| S11 | `for example[:,]\|e\.g\.\|such as "\|like this:` | vzorová věta v promptu | sol | hotová věta se nebere jako vzor, ale opíše se (otázka runy pod „konči otázkou“ vrácena skoro doslova 4/14); vzorovou větu jen ověřenou | 14 | RUNAR_DECISIONS.md 2026-10-07 (4); RUNAR_DESIGN „Slova“ bod 10 | 2026-10-07 |
| S12 | `do not (name\|say\|use\|mention)\|never (name\|say\|use\|mention)\|avoid the word` | zákaz hned vedle pojmenované hodnoty | sol | prompt pojmenuje hodnotu a zakáže ji vyslovit → hlídá slovo, které sám napsal; odeber nálepku | — | RUNAR_DESIGN „Slova“ bod 13 | 2026-09-08 |
| S13 | `\bcolou?r\b` | pokyn k tónu (životní runa, lab) | sol | slovo „colour“ z promptu se vrátilo doslova a obarvilo celý text | — | RUNAR_BACKLOG.md (lab_zivotni.js, kolo 2) | 2026-11-17 |
| S14 | `\bimagine\b` | vstup do scény | sol | „Imagine“ u všech čtení → formule; vstup do scény je z losu, „Imagine“ jen jedna z možností | — | docs/eval/2026-11-09-v2-vyklad-z-v3/postup.md bod 6 (owner 2026-11-14) | 2026-11-14 |
| S15 | `\bmust\b\|make sure\|always (include\|mention\|end)` | přidaný požadavek do pokynu | sol | každý PŘIDANÝ požadavek se v textu projeví jako formule ve stejném slotu („the X you carried“ 3×); vadu raději odeber | TESTy 43–50 | RUNAR_DESIGN „Slova“ bod 12 (2026-08-25) | 2026-08-25 |

## Zdroje obsahu pro pokusy a jejich stav (neověřený zdroj hlídač API nepustí bez RUNAR_ZDROJ_OK)

- **ověřeno** · docs/runy/kenaz.md — heslo Kenazu — jen oddíly a řádky se značkou ✅ (schváleno ownerem (H182, H206, H280))
- **ověřeno** · docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md — karta jednoho čtení V4 — jen platné řádky (schváleno ownerem (H273, H288))
- **ověřeno** · docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md — karta Zrcadla V4 — jen platné řádky (obsah, žádná scéna, žádná oblast, vlastní Zrcadlo) (schváleno ownerem (H122, H219, H257); definice V-197 je návrh a do pokusu P26 nejde)
- **neověřeno** · docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md — moderní významy 25 run (tabulka GPT: základní téma, další významy, stín) (intake od GPT (2026-11-02), nesrovnáno s ownerovými popisy ani s anglickými texty o runách)
- **ověřeno** · RUNAR_POPISY_RUN.md — ownerovy popisy run (kánon (owner))
- **ověřeno** · v2/runar-runes.js — klíčová slova a data run v produkci (produkce)

## Významy run: odkud je bere produkce

- produkce: **v2/runar-runes.js pole k** — klíčová slova runy (seznam bez obrazu by solu vzal identitu runy)
- produkce: **RUNE_IMAGES sloupec významu** — slovo významu, které jde s obrazem do hlavičky („focus on: …“) → K2
- produkce: **UI_TEXT.coll_rune (Kolekce)** — otázka runy jako zdroj konce (K4) a odstavec pro myšlenku ✦ (K5)
- produkce: **RUNAR_POPISY_RUN.md (ownerovy popisy)** — kánon významů; do promptu jde přes Kolekci, ne přímo

## Ostatní kusy zadání (nepatří jedné větě)

- **PERSON** jméno člověka → K1 K2 K3 K4 · od 2026-05-15
- **NO-COLD-READING** zákaz tvrzení o člověku (jádro J2) → K1 K2 K3 K4 · od 2026-07-18
- **LENGTH** počet vět a slov → K1 K2 K3 K4 · od 2026-08-21
- **LENGTH-REMINDER** připomínka délky na konci zadání → K1 K2 K3 K4 · od 2026-10-04
- **NO-QUESTION** bez vlastní otázky: jméno runy jednou, jeden postřeh → K2 K4 · od 2026-07-04
- **QUESTION** s vlastní otázkou (jen admin): runa na ni odpovídá → K2 K3 K4 · od 2026-07-04
- **NAME-PLACEMENT** kde padne jméno (los) → K1 K2 K3 K4 · od 2026-07-17
- **LANGUAGE** jazyk odpovědi → K1 K2 K3 K4 · od 2026-05-15
- **CORRECTIONS** islandské korekce slov → K1 K2 K3 K4 · od 2026-05-15
- **ADDRESS** oslovení podle rodu (islandština) → K1 K2 K3 K4 · od 2026-07-04
- **FORMAT** tvar výstupu (JSON) · od 2026-06-17
- **NO-FILLER** islandské zadání: vynech výplň → K1 K2 K3 K4 · od 2026-06-13
- **FINISHED-READING** celé čtení napsané předem, model ho jen vrátí (EN Kenaz bez otázky, SFERY_VETY; mezikrok, cíl je model — H238) → K1 K2 K3 K4 · od 2026-12-23

## Vstupy

Jak s kterým vstupem model pracuje (kolik převezme, do které věty, co si v obraze přidá podle úhlu): `docs/kostra/VSTUPY.md` (generuje `node scripts/kostra_vstupy.js --zapis` ze skutečných čtení).

| id | vstup | odkud v kódu | kdo ho dává | míří do |
|---|---|---|---|---|
| V1 | oblast | AREAS + AREA_FACES (los podoby) | člověk | K3, výběr obrazu |
| V2 | co hledá | SEEKS → _registerContext, SEEK_SHAPE | člověk | K4 |
| V3 | pro kdy | INTENTIONS → _intentionContext | člověk | K3, celé čtení (čas sloves) |
| V4 | úhel otevření | READING_ANGLES (los, [3] mimo los) | los | K1 |
| V5 | obraz | RUNE_IMAGES (klíčovaný runou, filtr podle oblasti) | los | K1 |
| V6 | slovo významu | sloupec řádku RUNE_IMAGES | los (s obrazem) | K2 |
| V7 | tvar konce | ENDING_OPEN / ENDING_HEAVY | los nebo hledání | K4, K6 |
| V8 | jméno | NAME_PLACEMENTS (los) | člověk + los | celé čtení |
| V9 | sloveso esence | ESSENCE_VERBS_SOL (los) | los | K2 |
| V10 | otázka runy | UI_TEXT.coll_rune (odstavec 4) | runa | K4 |
| V11 | vlastní otázka | r-question (jen admin) | člověk | celé čtení |
| V12 | pocit | není (nápad, pokus P10) | člověk | K3 |

## Co s čím souvisí (když měním X, musím zkontrolovat Y)

- **Z1** měním obraz v bance (V5) → úhly V4: má obraz to, co úhel předpokládá? · výběr podle oblasti (smoke ㉲) · islandské znění řádku · brána identity runy · motivy (smoke ㉟)
- **Z2** měním tvary konce nebo SEEK_SHAPE (V7, V2) → tipy Asku podle prompt_draws.ending (K6) · scripts/verify_ask_hints.js
- **Z3** měním esenci nebo slovesa (K2, V9) → tip Asku ask_h_rune · golden (scripts/golden)
- **Z4** měním délku čtení → RUNAR_PRICING.md (cena) · hlas (ElevenLabs znaky)
- **Z5** měním cokoli v promptu → RUNAR_PROMPT_VERSION · prompt_skladani.mjs (pre-commit) · golden-verify (CLAUDE.md §18) · obě řeči IS i EN
- **Z6** měním podoby oblasti (V1) → _domainContext i konec berou týž los · scripts/utils/test_lever_maps.js (pořadí AREAS)
- **Z7** měním tvar skládaného textu čtení → strom života čte glyfy z textu (smoke ⑬)

## Pokusy přijaté a v produkci

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P01 | 2026-11-14 | Obrazy s napětím (kola 1–4) | K1 | — | 79/84 sedí na runu; ownerem pochválené svíčka, baterie, zpráva ráno | 2026-11-17 „jinak dobře“ | islandština, doložit přírodní fakta, přesun do banky přes CODE-tune; Jera/Ingwaz viz P12 |
| P07 | 2026-11-18 | Ask: tipy k větám 3 a 4 | K6 | — | nasazeno CODE-tune (d54ddb2); odpovědi na tipy neměřené | 2026-11-18 „dej to tam“ | — |
| P11 | 2026-11-23 | Kalibrace soudců na sadě se známou odpovědí | K2 K3 K4 | — | tvrzení 20/20 a 19/20; runa 9/9; podvrhy 3/3 | — | kalibrovat soudce obrazu (M1) |
| P18 | 2026-11-19 | Obraz: nic navíc bez funkce, úhel [3] mimo los | K1 | 1× (posl. 2026-11-19, část zpětně) | nasazeno CODE-tune | 2026-11-19 | — |

# B. Rozpracované — čeká na rozhodnutí nebo běh

## Pokusy: čeká na ownera

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P05 | 2026-11-18 | Čtyři pohyby bez definice runy (Gemini/GPT) | K1 K2 K3 K4 | 2× (posl. 2026-11-18, část zpětně) | 4 věty 3/3, runa nejmenovaná 3/3, věta 2 je parafráze zdroje | — | rozhodnutí R1, R6 |
| P06 | 2026-11-18 | Zdroj významu: jen slovo × dvě strany runy | K2 | — | slovo jako štítek 3/3; dvě strany vlastnější, Hagalaz opsal stranu | — | rozhodnutí R5 |
| P10 | 2026-10-26 | Vstup pocitu („What feels closest to you right now?“) | K3 | 1× (posl. 2026-11-24, část zpětně) | rozdíl malý: Raidho obě varianty téměř stejné; Hagalaz kontrast skutečně obrací pohled („the storm more readily than what it leaves untouched“), zrcadlení jen opakuje tlak; pocit pojmenován ve 4/4 ve větě 3. Okno v Hagalaz přidáno modelem (úhel „mimo dohled“, P21) | 2026-10-26, 2026-11-11, 2026-11-24 „zkusme to“ | víc run, aby šlo rozhodnout; n=1 na buňku nestačí |
| P12 | 2026-11-23 | Jera a Ingwaz bez chleba | K1 | — | náhrady od CODE-tune: marmeláda (Jera), semenná tobolka (Ingwaz) | — | BACKLOG 15 |
| P14 | 2026-11-14 | Obraz na jednom místě a sjednocená zdvojení v promptu | K1 K2 | — | pořadí vět drženo 9/9; owner „produkce zní lépe“, pak „nečetl jsem to“ | 2026-11-14 | — |
| P15 | 2026-11-09 | Fáze runy | K2 | — | fáze mění řečené, ne obraz; slovo pokynu vysloveno 2/4 | 2026-11-10 „fáze vypadá dobře“ | — |
| P16 | 2026-11-09 | Druhá strana runy ve čtení | K3 | — | bez nálepky 3/3 Fehu, 3/3 Raidho | 2026-11-09 „druhá strana se mi líbí“ | spojit s P09 |
| P17 | 2026-11-10 | Konce u Reflection a Confirmation | K4 | 2× (posl. 2026-11-24, část zpětně) | čistá podmínka 3/5 (Raidho „That holds if the road still leads toward something you want.“, Gebo, Hagalaz); Fehu měkké „may hold value“, Berkana sklouzne k radě („give each generation room“); „This/That holds“ opsáno ze zadání 3/5 a bez jasného „co“ — člověk nevidí, k čemu se podmínka váže | 2026-11-24 „to Raidho zní dobře, pro Confirmation by to mělo být lepší“ (tvar podmínky) | přeformulovat bez slova „holds“ a s tím, co se potvrzuje (oblast); pak znovu 5 |
| P19 | 2026-11-24 | Cesty pro všech 25 run (návrh z ownerových popisů) | K3 | — | v1: volba 10 run, postoj 14, prázdná runa bez cest; v2 (cesty-25-run-v2): bez rad, sousedé se nepřekrývají, cesta ≤ 12 slov, místo: věta 3 u 22 run, Perth a Dagaz věta 4, Gebo obojí; citace 131/131 z RUNAR_POPISY_RUN.md | 2026-11-24 „udělej návrh pro ostatní runy“ | owner posoudí v2; pak čtení s rozcestníkem (Gebo, Raidho, Hagalaz) — cesty podat jako zdroj, ne jako věty (sol opisuje) |
| P20 | 2026-11-24 | Moderní význam runy v hlavičce + stín jako zdroj pro větu 3 | K2 K3 | 1× (posl. 2026-11-24, část zpětně) | stín ve větě 3 vlastními slovy 3/3 (Fehu „Kept close, that value may have little room to serve anyone“, Gebo „a gift can begin to feel like a debt“); moderní význam zúžil větu 2 parafrází („can pass from hand to hand“); Hagalaz opsal „old order“ a „beyond your control“ ze zadání; ⚠️ moderní význam a stín vzaty z neověřené tabulky GPT (docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md, intake) — výsledek platí jen pro tvar zápisu, ne pro obsah významů | 2026-11-24 „moderní významy bych chtěl vidět ve čtení a také stín“ | napřed ověřit moderní významy 25 run (owner 2026-11-25); srovnání s produkcí až potom |
| P21 | 2026-11-24 | Los úhlu jen z úhlů, které obraz unese (značky obraz × úhel) | K1 | — | past 7/25 (28 %) × kryto 1/19 (5 %) přidaných věcí; v bance kryto 39 % kombinací, 11 obrazů neunese žádný úhel | 2026-11-24 „7. ano“ (audit) · „některé obrazy potřebují možná i jiný pohled úhlu“ | owner rozhodne o návrhu; pak sol test kryto × past na stejných obrazech (potřebuje nový klíč) |
| P25 | 2026-12-29 | Živé věty V4: sol 6 bez přemýšlení píše věty 2–4 k hotovému obrazu (Kenaz) | K1 K2 K3 | 2× (posl. 2026-12-29) | tvar tří vět 10/10; věta 2 = přeformulovaný řádek ze vstupu 10/10; „you“ ve větě 4 2/10; věta 4 uzavřená nebo buď–anebo 7/10, „What“ 0/10; postava navíc u obrazů bez čtenáře; vzory beze vlivu; 0/10 prošlo všemi řádky (rozbor.md) | 2026-12-29: „ano, uprav kontrolu a zkus to na solu. max 10 cteni. chceme to jen vyzkouset.“ | owner: věty psát dopředu (V-131) |

## Pokusy: připraveno

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P09 | 2026-11-23 | Úhly pohledu ve větě 3 (dvě strany, bod zlomu, přehlížená stránka …) | K3 | — | data pro 5 run; úhly podle Gemini jako druhy, obsah z ownerových popisů | 2026-11-23 „ano, přesně tak“ | až po krocích 1–3 plánu |
| P22 | 2026-12-01 | Kenaz se sférami ve v2 (sféra = obraz ze sféry + slovo významu sféry) | K1 K2 | — | tabulka obraz × sféra: každý obraz unese právě jednu sféru (slepý soudce); 6 nových obrazů, IS ověřeno | 2026-12-01 „udělej mi to na Kenaz a já ho budu testovat na produkci“ | CODE-tune zapíše řádky do RUNE_IMAGES; owner testuje a pošle rozbor |
| P26 | 2027-01-01 | Živé Zrcadlo V4: sol 6 bez přemýšlení píše Zrcadlo k hotovému čtení (Kenaz) | K6 | — | — | 2027-01-01: „ano, pusť obojí, pět run i živá Zrcadla. napred mi ale rekni jak chces presne zacit!“ | pustit až v kroku Zrcadlo (docs/postup-v4.md, lab §11) |

## Pokusy: nápad

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P08 | 2026-11-17 | Rozcestník u oblasti Crossroads | K3 | — | — | 2026-11-17 (zadání) | BACKLOG 13 |

## Otevřené otázky pro ownera

- **R1** věta 2: definice runy ano, nebo ne — obě verze připravené (K2-A produkce, K2-B bez definice), rozhodne zkouška (P05)
- **R2** Confirmation: končit dvěma možnostmi? (P17)
- **R3** cesta a rozcestník: věta 3 vždy, nebo jen u Crossroads (P08)
- **R4** vstup pocitu ano/ne a kam (P10)
- **R5** zdroj významu pro větu 2 (P06)

# C. Starší verze a poučení — jen pro kontrolu

## Pokusy: poučení

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P02 | 2026-11-17 | Kenaz s telefonem a bez něj | K1 | 2× (posl. 2026-11-17, část zpětně) | bez telefonu model doplní oheň a krb 3/3 — slovo drží scénu v dnešku | 2026-11-17 „zajímavé“ | — |
| P23 | 2026-12-16 | Výklad tří run od modelu: nese · drží · narazí, bez obrazu (gpt-6-sol) | K2 K3 K4 | 1× (posl. 2026-12-16) | pořadí nese → drží → úder → otázka model drží 6/6, obraz 0/6, útěcha 0/3; ale čtenář je podmětem a dostane vymyšlenou situaci 6/6 („Your decision is stalled“) — 4J2; otázky 6/6 „What …“. Lab výkladů oddíl 32 | 2026-12-16 „navrhni jak ma vypadat tohle cteni a zavolame API. at vidim jak to zni od modelu“ | překonáno laby výkladů 36–47 (2026-12-23), ownera se to už neptá; tehdy: zadání kladně: podmětem je síla středu, třetí osoba; znovu 6 volání po ownerově ano |
| P24 | 2026-12-16 | Výklad tří run od modelu, druhé kolo: podmět = síla středu, cena ze srážky, los tvaru konce (gpt-6-sol) | K2 K3 K4 | 1× (posl. 2026-12-16) | you/your 0/6 (P23 6/6); konce různé tvarem 6/6; cena u Isy obecná 3/3; příklad „agreement“ ze zadání opsán 5/6. Lab výkladů oddíl 34 | 2026-12-16 „6. ano, pusť to“ | překonáno laby výkladů 36–47 (2026-12-23), ownera se to už neptá; tehdy: zadání bez příkladu slova; cena u těžkého středu jako to, co je v sázce u těchto sil |

## Pokusy: odloženo

| id | od | pokus | části | běhy | výsledek | owner | dál |
|---|---|---|---|---|---|---|---|
| P03 | 2026-11-17 | Obraz jako dávkovaná slova | K1 | — | scénu složí 6/6, volné místo nevyplní 0/3 | 2026-11-18 „tohle teď odložíme“ | — |
| P04 | 2026-11-17 | v3 bez obrazu: Gebo popis · napětí · cesta · otázka | K2 K3 K4 | 1× (posl. 2026-11-17, část zpětně) | bez rady 6/6, rozcestník 3/3; model si vytvořil šablony „It holds the difference between“ 4/6 a „Where in your life“ 3/3 | 2026-11-18 „ulož a odkládáme“ | — |
| P13 | 2026-11-14 | Islandský obraz jako rozpojená slova | K1 | — | nejdelší opis 3,3 → 2,0 slova; neprokázáno | — | — |

## Vyřešené vady

- **VD01** K1: pant, dveře chléva ← úhel [3] „stays fixed“ u obrazu bez pevné věci → model si věc vyrobí (DECISIONS 2026-11-19 (1)) · vyřešeno: úhel [3] mimo los od 2026-11-19 · hlášení 1 (posl. 2026-11-19)
- **VD04** K1: šeď a počasí v každé scéně (8/9) ← věta „The image must be sensory…“ (DECISIONS 2026-09-19 (1)) · vyřešeno: věta pryč od 2026-09-19 · hlášení 5 (posl. 2026-10-07) · ⚠ po opravě 5
- **VD05** K1: islandské čtení opisuje obraz doslova (56 %) ← pokyn „notaðu þessa“ (použij tenhle) (DECISIONS 2026-08-14 (v2.1)) · vyřešeno: „héðan kemur myndin…“ od 2026-08-14
- **VD06** K1: „late summer“ a cizí roční doba ve scéně ← řádek sezóny v zadání (DECISIONS 2026-09-20 (3)) · vyřešeno: sezóna jen ve výběru obrazu od 2026-09-20
- **VD07** K2: šablona „<Runa> is …“ na stejném místě ← pevný rámec esence (docs/eval/2026-10-23-v3-charakter/krok46) · vyřešeno: los sloves od 2026-10-23
- **VD09** K2: runa přebírá cizí činnost („Gebo hands…“, 6/6) ← rámec esence „runa koná“ (DECISIONS 2026-09-26 (5)) · vyřešeno od 2026-09-26
- **VD10** K2: „is that …“ (5/6) ← anglický rámec esence [1] (DECISIONS 2026-09-26 (6)) · vyřešeno od 2026-09-26
- **VD11** K2: slovesa, kterými angličtina o runách nemluví (marks, exposes) ← pokyn „in a verb of your own“ (DECISIONS 2026-10-06 (10)) · vyřešeno: slovesa z korpusu od 2026-10-06
- **VD13** K3: cesty v krajině, které v obrazu nejsou ← oblast rozcestí popsaná jako místo (DECISIONS 2026-09-23 (12)) · vyřešeno od 2026-09-23
- **VD14** K3: slovo „work“ ve čtení ← slovo v podobě oblasti (DECISIONS 2026-09-26 (2)) · vyřešeno od 2026-09-26
- **VD15** K3: tvrzení o životě čtenáře (EN 9–10/16) ← oblast zadaná jako „nech význam přistát na tom, co dělá“ (DECISIONS 2026-08-21) · vyřešeno: oblast = zdroj obrazu, ne cíl tvrzení od 2026-08-21 · hlášení 3 (posl. 2026-10-08) · ⚠ po opravě 3
- **VD17** K4: otázka runy opsaná skoro doslova ← otázka runy pod pokynem „konči otázkou“ (DECISIONS 2026-10-07 (4)) · vyřešeno od 2026-10-07
- **VD19** K4: „You stand…“ na konci (6/6) ← tvar konce open[1] „name where the seeker stands“ (DECISIONS 2026-09-20 (1)) · vyřešeno od 2026-09-20
- **VD20** K4: životní runa si brala závěrečnou větu (10/12) ← čočka životní runy v zadání (DECISIONS 2026-09-10, 2026-09-25 (7)) · vyřešeno: životní runa jen v Asku od 2026-09-10
- **VD21** K4: opsané metafory Confirmation (3/15) ← řádek „ground beneath the decision … just out of frame“ (DECISIONS 2026-09-23 (12)) · vyřešeno: jen „Neither confirm nor refute.“ od 2026-09-23
- **VD22** K5: myšlenka ✦ za JSONem (Opus) ← pokyn „after everything else“ proti „nothing after“ (DECISIONS 2026-10-04 (6)) · vyřešeno: ✦ uvnitř JSONu od 2026-10-04

## Zkoušené zdroje významů

- moderní významy run (tabulka GPT, neověřená) — docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md · neověřeno; použito v P20 bez ověření (2026-11-24) — napřed ověřit (owner 2026-11-25)
- katalog lidských dynamik Gebo (7 oblastí) — docs/eval/2026-10-23-v3-charakter/krok30-gebo-katalog.md · použito v P04
- druhá strana významu — pokus P16 · čeká na ownera
- fáze runy — pokus P15 · čeká na ownera
- dvě strany runy z ownerova popisu jako zdroj věty 2 — pokus P06 · čeká na ownera
- úhly pohledu (dvě strany, bod zlomu, přehlížená stránka, záměna, cena, podmínka, časování) — pokus P09, docs/eval/2026-11-23-kostra-cteni/data-5-run.json · připraveno pro 5 run
