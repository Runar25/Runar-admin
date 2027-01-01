**Otázka:** Dá se pro všech 25 run napsat runa dne podle pravidel V4 (destilát jedné sféry, obraz i význam v jedné větě, EN i IS)?
**Výsledek:** Ano jako návrh: 25 vět EN (14–16 slov) a IS, IS prošla Greynirem bez nálezu a každá vazba má v korpusu výskyt; sféry 20 run navrhl lab, ani zbylých 5 owner neschválil (jen směr).

> ⚠️ **2026-12-06: psáno podle pravidla „obraz i význam v jedné větě“, které už neplatí** — runa dne není obraz, ale věta jako myšlenka ✦ z napětí sféry
> (RUNAR_DECISIONS.md 2026-12-06 (8)). Návrh je jen podklad; nové věty: `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md` oddíl 11.

Návrh věty runy dne pro všech 25 run, pro ownera k posouzení (nic z toho není v produkci ani v knihovně). Pravidla: kostra-v4.md oddíl 2
(řádek runa dne, H7, H67), runa-dne.md, docs/postup-obraz.md oddíly 2 a 5, jádro 4J1–4J11. Zdroj významu = ownerův popis v RUNAR_POPISY_RUN.md
(citace doslova); sféry Hagalaz, Isa, Raidho, Gebo z knihovna/sfery-vrstvy.json, Kenaz ze SFERY_RUN v produkci, u ostatních 20 run sféru
pojmenoval lab z jedné ownerovy věty — **to je návrh sféry, ne schválená sféra**. Bez volání API; slepý soudce neběžel.

Kontrola variety: světlo nese jen Sowilo (slunce) a Dagaz (šero); Kenaz má mlhu, ne světlo ani oheň. Oheň, lampa, svíčka nejsou nikde. Kulisy: vlna,
jökulá, dílna, skála, mech, mlha a plot, seno, výšlap, stan, hálendí, branka, záhon, písek, moře (3×: Perth, Tiwaz, Laguz), vřesoviště, sedlo,
zakrslá bříza, suť s koněm, stříhání vlasů, pletení, kamenná zeď, hora za šera, sníh na dvoře.
IS kontrola: `python -X utf8 is-greynir.py <soubor>` na všech 25 větách najednou → 25 × OK, 0 nálezů; korpus `is-vazba.py --freq` (Risamálheild),
čísla u každé runy. Počet slov EN = slova oddělená mezerou.

---

### 1. Fehu
- **Sféra (návrh):** hodnota žije, jen když se hýbe — *„Je to síla, která má hodnotu tehdy, když se může pohybovat.“* · *„To, co necháš stát, může ztratit svou sílu.“*
- **EN (16):** Wool warms once spun and worn; left in the sack, its worth goes to the moths.
- **IS:** Ullin gerir gagn þegar hún er spunnin og borin; geymd í poka verður hún mölétin.
- **IS kontrola:** Greynir OK · «gerir gagn» 243 · «spunnin og» 40 · «geymd í poka» 61 · «mölétin» 6
- **Záměna:** Kenaz S3 (oheň potřebuje potravu) — ne, tady nic nehasne pro nepozornost, hodnota ztrácí cenu nehybností; to je Fehu.

### 2. Uruz
- **Sféra (návrh):** síla, která se ukáže, až je potřeba — *„Uruz proto není síla, kterou člověk předvádí. Je to síla, kterou poznáš ve chvíli, kdy ji potřebuješ.“*
- **EN (16):** Wading the cold glacier river, his legs find a strength no one saw on dry land.
- **IS:** Úti í jökulánni finnur hann kraft í fótunum sem enginn sá á þurru landi.
- **IS kontrola:** Greynir OK · «í jökulánni» 25 · «kraft í fótunum» 14 · «á þurru landi» 1117 · «finnur kraft» 5
- **Záměna:** Laguz (voda) — ne, řeka je jen tlak, děj nese síla těla; Thurisaz — ne, nic se nezastavuje.

### 3. Thurisaz (těžká runa)
- **Sféra (návrh):** okamžik mezi impulsem a činem — *„Je v ní okamžik mezi impulsem a činem.“* · *„Je to okamžik, kdy se něco zastaví — a právě tím vznikne prostor, aby bylo možné vidět, co se děje.“*
- **EN (16):** The hammer halts over the crooked nail; between impulse and blow there is room to look.
- **IS:** Hamarinn staldrar við í loftinu yfir bognum nagla; í því hiki gefst ráðrúm til að sjá.
- **IS kontrola:** Greynir OK · «staldrar við» 655 · «bognum nagla» 3 · «því hiki» 6 · «gefst ráðrúm» 57
- **Záměna:** Isa (zastavení) — ne, Isa zastaví svět kolem, tady se zastaví ruka před úderem; bez útěchy.

### 4. Ansuz
- **Sféra (návrh):** slovo pojmenuje tak přesně, že to už nejde nevidět — *„Může něco pojmenovat tak přesně, že už to nejde nevidět.“*
- **EN (15):** Once the troll in the cliff is named, passers-by can no longer see plain rock.
- **IS:** Þegar tröllið í hamrinum hefur fengið nafn sér enginn vegfarandi lengur bara grjót.
- **IS kontrola:** Greynir OK · «tröllið í» 57 · «fengið nafn» 871 · «enginn vegfarandi» 16 · «bara grjót» 76
- **Záměna:** Kenaz (*„už ji nemůžeš vidět tak jako předtím“*) — riziko; odlišuje ho to, že pohled změní **jméno**, ne světlo ani poznání.

### 5. Raidho
- **Sféra:** S1 „Rytmus se najde chůzí“ (sfery-vrstvy.json) — *„Některé věci můžeš naplánovat, ale rytmus cesty objevíš až tím, že po ní jdeš.“*
- **EN (16):** The first steps over the moss stumble; a path's rhythm is found only by walking it.
- **IS:** Í mosanum eru fyrstu skrefin stirð; takturinn finnst aðeins með því að ganga.
- **IS kontrola:** Greynir OK · «fyrstu skrefin eru» 79 · «eru stirð» 53 · «takturinn finnst» 4 · «því að ganga» 12120
- **Záměna:** Jera (vytrvalost se vyplatí) — ne, věta nemá ohlédnutí ani odměnu (pozor u S1), jen rytmus, který přijde chůzí.

### 6. Kenaz
- **Sféra:** S2 v produkci (SFERY_RUN, `mysl`: *„Once a thing has taken shape, it can be built on, mended or changed.“*) — owner: *„Něco, co bylo nejasné, dostane obrys. A s tím přichází možnost něco vytvořit, opravit nebo změnit.“*
- **EN (15):** The fog lifts off the broken fence post; what has an outline can be mended.
- **IS:** Þegar þokunni léttir tekur brotni girðingarstaurinn á sig mynd, og það sem hefur tekið á sig mynd er hægt að laga.
- **IS kontrola:** Greynir OK · «þokunni léttir» 54 · «girðingarstaurinn» 10 · «á sig mynd» 2122 · «hægt að laga» 5146
- **Záměna:** Dagaz / Sowilo (zvedá se mlha, přichází jas) — riziko; Kenaz drží druhá půlka: obrys dává možnost opravit. Záměrně bez světla a ohně.

### 7. Gebo
- **Sféra:** S2 „Přijmout“ (sfery-vrstvy.json) — *„A stejně tak můžeš něco přijmout, aniž bys hned věděl, co s tím uděláš.“* · *„Gebo proto není obchod.“*
- **EN (15):** Neighbours bring in his hay before the rain, and he lets them, keeping no account.
- **IS:** Nágrannarnir hirða heyið hans fyrir rigninguna, og hann þiggur það án þess að halda bókhald.
- **IS kontrola:** Greynir OK · «hirða heyið» 18 · «heyið hans» 6 · «fyrir rigninguna» 138 · «þiggur það» 126 · «halda bókhald» 273
- **Záměna:** Mannaz (společenství) — ne, nese ji přijetí bez splácení; pozor S2 dodržen: nic se nevrací ani nepočítá.

### 8. Wunjo
- **Sféra (návrh):** radost uprostřed cesty — *„Wunjo připomíná, že radost nemusí být odměnou za to, že je všechno hotové. Může existovat uprostřed cesty.“*
- **EN (15):** Halfway up, they share the coffee and laugh; joy does not wait for the summit.
- **IS:** Á miðri leið upp fjallið drekka þau kaffi og hlæja; gleðin bíður ekki eftir tindinum.
- **IS kontrola:** Greynir OK (první znění s „er kaffið drukkið og hlegið“ dalo E001, přepsáno) · «á miðri leið» 2386 · «drekka kaffi» 4207 · «bíður ekki eftir» 189
- **Záměna:** Raidho (výšlap) — ne, cesta je jen kulisa, děj je radost před cílem. Figura „X does not Y“ povolená (H74), Wunjo není těžká runa.

### 9. Hagalaz (těžká runa)
- **Sféra:** S1 „Narušení, které nepřišlo na zavolání“ (sfery-vrstvy.json) — *„Je to narušení, které nepřišlo na zavolání.“* · *„Je to síla, kterou člověk nemůže řídit.“*
- **EN (15):** A squall rips the tent from its pegs: a force nobody called and nobody steers.
- **IS:** Vindhviða rífur tjaldið upp af hælunum, afl sem enginn kallaði á og enginn ræður við.
- **IS kontrola:** Greynir OK · «tjaldið upp» 43 · «af hælunum» 40 · «rífur upp» 373 · «kallaði á» 6341 · «enginn ræður við» 156
- **Záměna:** Thurisaz (náraz) — ne, tady není hranice ani pauza, jen síla zvenčí. Bez krup (symbol) a bez viny, bez útěchy.

### 10. Nauthiz (těžká runa)
- **Sféra (návrh):** tlak, který odděluje potřebu od touhy — *„Omezení může ukázat, co opravdu potřebuješ a co bylo jen přáním.“* · *„Je to tlak, který odděluje potřebu od touhy.“*
- **EN (14):** On a long highland crossing, the weight of the pack sorts need from wish.
- **IS:** Á langri göngu yfir hálendið skilur þunginn á bakinu þörf frá ósk.
- **IS kontrola:** Greynir OK · «yfir hálendið» 852 · «þunginn á» 99 · «á bakinu» 20230 · «þörf frá» 48 · «frá ósk» 68
- **Záměna:** Raidho (cesta) — ne, cesta je kulisa, děj dělá tíha. Hranice 4J5: věta nedostatku dává smysl, ale ten smysl je doslova ownerův popis — viz konec.

### 11. Isa (těžká runa)
- **Sféra:** S2 „Nedá se urychlit“ (sfery-vrstvy.json) — *„Rozbít led. Zatlačit. Přinutit věci, aby se znovu rozběhly.“* · *„Některé věci se nedají urychlit.“*
- **EN (16):** Kicking the frozen gate only bends its hinge; the ice lets go in its own time.
- **IS:** Að sparka í hliðið sem er frosið fast beyglar aðeins lömina; ísinn gefur sig þegar þar að kemur.
- **IS kontrola:** Greynir OK · «sparka í» 9797 · «frosið fast» 41 · «beyglar» 126 · «gefur sig» 3463 · «þar að kemur» 6951
- **Záměna:** Nauthiz (*„tlak se začne obracet dovnitř“*) — riziko; Isu drží led a jeho čas, ne nedostatek. Bez rady „počkej“ (pozor u S2).

### 12. Jera
- **Sféra (návrh):** úroda ukáže, co se zasilo a o co se kdo staral — *„To, o co ses staral, může přinést ovoce. To, co jsi zanedbal, se může také ukázat.“*
- **EN (14):** At harvest the turnip bed shows plainly which rows were weeded back in June.
- **IS:** Við uppskeruna sést vel í rófugarðinum hvaða raðir voru reyttar í júní.
- **IS kontrola:** Greynir OK (první znění „arfinn var reyttur“: Greynir četl *reyttur* jako překlep za *þreyttur*, přepsáno) · «við uppskeruna» 126 · «rófugarðinum» 9 · «raðir voru» 63 · «voru reyttar» 5
- **Záměna:** Perth (něco se ukáže) — ne, ukáže se důsledek vlastní péče, ne skryté. Bramborová řada (Ingwaz, pochválená) záměrně ne.

### 13. Eihwaz
- **Sféra (návrh):** síla zůstat stát během proměny — *„Nejde tedy o sílu prorazit. Spíš o sílu zůstat stát během proměny.“*
- **EN (16):** Dune grass holds its ground in drifting sand; its strength is to stand, not break through.
- **IS:** Melgresið heldur velli í sandfokinu; styrkur þess er að standa, ekki að brjótast í gegn.
- **IS kontrola:** Greynir OK · «heldur velli» 732 · «í sandfokinu» 3 · «styrkur þess» 374 · «brjótast í gegn» 295
- **Záměna:** Uruz (síla) a Algiz (postoj) — riziko; Eihwaz nese „nepřerazit, ale vydržet, když se okolí hýbe“. Bříza záměrně ne (Berkana), kořen v suti taky ne (pochválený).

### 14. Perth (těžká runa)
- **Sféra (návrh):** ještě nevím — *„Ne tu, která říká nic nevím. Spíš: ještě nevím.“* · *„Perth je nádoba, která něco ukrývá.“*
- **EN (14):** The net lies deep in the sea; what it holds is not yet known.
- **IS:** Netið liggur djúpt í sjó; hvað í því er veit enginn enn.
- **IS kontrola:** Greynir OK · «djúpt í sjó» 6 · «hvað í því» 806 · «veit enginn enn» 32
- **Záměna:** Laguz (skryté pod hladinou) — riziko; Perth drží uzavřený obsah, ne proud, který řídí směr. Bez slibu úlovku (4J5).

### 15. Algiz
- **Sféra (návrh):** bdělost dřív, než to pojmenuje rozum — *„Jako když člověk jde lesem a najednou zvedne hlavu, protože něco zaslechl. Neví ještě co. Ale ví, že má dávat pozor.“*
- **EN (15):** Picking berries, she straightens at a rustle in the heath, alert before she knows why.
- **IS:** Við berjatínslu réttir hún úr sér við skrjáf í lynginu, á varðbergi áður en hún veit af hverju.
- **IS kontrola:** Greynir OK · «við berjatínslu» 76 · «réttir úr sér» 61 · «við skrjáf» 5 · «í lynginu» 42 · «á varðbergi» 6807
- **Záměna:** Laguz (*„něco v tobě, co ví dříve“*) — riziko; Algiz drží tělo, které se vzpřímí a hlídá, ne vnitřní proud. Paroží (symbol) záměrně ne.

### 16. Sowilo
- **Sféra (návrh):** světlo neukazuje směr, jen kde člověk stojí — *„Neříká ti, kam máš jít. Prostě osvítí cestu, takže najednou vidíš, kde stojíš.“*
- **EN (16):** The sun breaks through on the pass: it shows no direction, only where the walker stands.
- **IS:** Sólin brýst fram í skarðinu; hún vísar ekki veginn, sýnir aðeins hvar göngumaðurinn stendur.
- **IS kontrola:** Greynir OK · «brýst fram í» 173 · «í skarðinu» 193 · «vísar veginn» 237 · «göngumaðurinn» 132
- **Záměna:** Kenaz (světlo odhalí) a Raidho (chodec) — Sowilo drží slunce nad celou krajinou a „kde stojí“; půlnoční slunce (pochválené) záměrně ne.

### 17. Tiwaz (těžká runa)
- **Sféra (návrh):** směr, který něco stojí — *„Tiwaz je runa směru, který něco stojí.“* · *„Když si vybereš jeden směr, automaticky něco jiného necháváš za sebou.“*
- **EN (14):** A sail holds one course at a time; every other harbour is the price.
- **IS:** Undir segli fer báturinn aðeins í eina átt; allar hinar hafnirnar eru gjaldið.
- **IS kontrola:** Greynir OK (první znění „heldur aðeins einni stefnu“: Greynir navrhl *einni → einnig*, přepsáno, i když „einni stefnu“ má v korpusu 64) · «undir segli» 15 · «fer báturinn» 31 · «í eina átt» 1212 · «eru gjaldið» 18
- **Záměna:** Raidho S3 (kam ta cesta vede) — riziko; Tiwaz drží slovo „price“/„gjaldið“: volba jednoho směru stojí ostatní. Bez útěchy.

### 18. Berkana
- **Sféra (návrh):** malé, a přesto skutečné — *„Něco malého, křehkého, co ještě nepotřebuje být velké, aby bylo skutečné.“* · *„To, co je malé, nemusí být slabé.“*
- **EN (14):** The dwarf birch's first leaves are fingernail-small, yet spring is already real in them.
- **IS:** Fyrstu laufin á fjalldrapanum eru ekki stærri en nögl, en í þeim er vorið komið.
- **IS kontrola:** Greynir OK · «fyrstu laufin» 7 · «fjalldrapanum» 3 · «stærri en nögl» 5 · «vorið er komið» 156
- **Záměna:** Ingwaz / Jera (růst) — ne, nic tu nedozrává ani nesklízí, je to začátek, který už je skutečný. Jehňata a rebarbora (pochválené) záměrně ne.

### 19. Ehwaz
- **Sféra (návrh):** pohyb, který vzniká ve dvou — *„Musíš trochu povolit otěže, aby se mohl objevit skutečný pohyb.“* · *„nejde o to, kdo vede. Jde o to, jestli se dokážete pohybovat společně.“*
- **EN (16):** On the scree the rider gives the horse its head, and they find the footing together.
- **IS:** Í skriðunni gefur knapinn hestinum lausan tauminn og saman finna þeir fótfestu.
- **IS kontrola:** Greynir OK · «í skriðunni» 292 · «lausan tauminn» 1368 · «finna fótfestu» 46 · «knapinn» 906
- **Záměna:** Raidho (cesta) a Gebo (dvě strany) — ne, děj je souhra jezdce a koně. „Gefa lausan tauminn“ je v IS ustálený obrat i doslovný úkon.

### 20. Mannaz
- **Sféra (návrh):** druhý vidí, co člověk sám zevnitř nevidí — *„Někdy proto potřebuje druhého člověka, aby uviděl něco, co sám zevnitř vidět nemůže.“*
- **EN (16):** Cutting his hair, his sister sees the grey at the back his own eyes never reach.
- **IS:** Systir hans klippir hann og sér gráu hárin í hnakkanum sem hann sér aldrei sjálfur.
- **IS kontrola:** Greynir OK · «klippir hann» 98 · «gráu hárin í» 15 · «í hnakkanum» 814 · «sér aldrei sjálfur» 5
- **Záměna:** Gebo (péče mezi dvěma) — ne, nic se nedává; děj je pohled druhého. Zrcadlo (symbol) jen jako chybějící — nikdo si do týla nevidí.

### 21. Laguz
- **Sféra (návrh):** co je pod hladinou, řídí směr — *„Něco může být dlouho skryté pod hladinou a přesto ovlivňovat směr, kterým jdeš.“*
- **EN (16):** The sea lies calm, yet the boat drifts aside: a current under the surface steers it.
- **IS:** Sjórinn er sléttur, en bátinn rekur af leið; straumur undir yfirborðinu ræður ferðinni.
- **IS kontrola:** Greynir OK · «bátinn rekur» 15 · «af leið» 3546 · «undir yfirborðinu» 1606 · «ræður ferðinni» 820
- **Záměna:** Perth (skryté) — riziko; Laguz drží pohyb a směr, který skryté určuje, ne uzavřený obsah.

### 22. Ingwaz
- **Sféra (návrh):** uzavření kruhu — *„Některé změny nezačínají pohybem. Začínají uzavřením něčeho starého. Ne jako ztráta, ale jako dokončení kruhu.“*
- **EN (16):** The sweater's last round is knitted and the yarn cut: a circle closed, not a loss.
- **IS:** Síðasta umferðin á peysunni er prjónuð og bandið klippt; hringnum er lokað, og það er enginn missir.
- **IS kontrola:** Greynir OK · «síðasta umferðin» 450 · «á peysunni» 950 · «loka hringnum» 477 · «hringnum er lokað» 28 · «enginn missir» 94
- **Záměna:** Dagaz / Jera (konec, výsledek) — ne, nese ji uzavření kruhu (umferð = kruhová řada při pletení). Ingwaz není mezi těžkými runami, „not a loss“ je ownerovo.

### 23. Othila
- **Sféra (návrh):** co z dědictví nést dál — *„Některé věci stojí za to chránit. Jiné můžeš položit zpátky na zem a nechat je skončit u tebe.“*
- **EN (14):** He rebuilds his grandfather's wall from sound stones, laying the cracked ones back down.
- **IS:** Hann hleður vegg afa síns upp á nýtt með steinunum sem halda og leggur þá sprungnu aftur á jörðina.
- **IS kontrola:** Greynir OK · «hlaða vegg» 31 · «afa síns» 2556 · «steinunum sem» 62 · «aftur á jörðina» 92 · «upp á nýtt» 25320
- **Záměna:** Hagalaz S2 (co zůstalo) — ne, nic nepřišlo zvenčí; člověk sám vybírá, co ze zděděného nese.

### 24. Dagaz
- **Sféra (návrh):** změna bez jednoho velkého pohybu — *„Nic se nestalo jedním velkým pohybem — a přesto už víš, že den přichází.“*
- **EN (16):** Over the mountain the dark turns grey; nothing moved in one stroke, yet day is certain.
- **IS:** Myrkrið yfir fjallinu verður grátt; ekkert gerðist í einu vetfangi, en dagurinn er á leiðinni.
- **IS kontrola:** Greynir OK · «yfir fjallinu» 53 · «myrkrið verður» 24 · «verður grátt» 47 · «í einu vetfangi» 1919
- **Záměna:** Sowilo (světlo) — ne, žádné slunce ani jas, jen šero, které se už nevrátí. Jediná věta, kde je světlo jádrem runy.

### 25. Prázdná runa
- **Sféra (návrh):** stránka otevřená, nic na ní není napsáno — *„Spíš jako pauzu v příběhu. Stránka je otevřená. A tentokrát na ní není nic napsáno.“*
- **EN (16):** Fresh snow lies on the yard; no track yet says which way the day will go.
- **IS:** Nýfallinn snjór liggur á hlaðinu; enn segir ekkert spor til um hvert dagurinn fer.
- **IS kontrola:** Greynir OK · «nýfallinn snjór» 202 · «á hlaðinu» 1672 · «ekkert spor» 5 · «segir til um» 7046 · «dagurinn fer» 205
- **Záměna:** Perth (ještě nevím) a Isa (sníh) — riziko; Prázdnou drží, že pod sněhem nic schovaného není a nic se nehýbe — jen ještě nic nebylo napsáno.

---

## Co jsem neověřil (poctivě)
1. **Žádná sféra není schválená.** Jen Raidho, Gebo, Hagalaz, Isa (V4, owner jen směr) a Kenaz S2 (produkce) mají sféru zapsanou; u ostatních 20 je sféra
   pojmenovaná z jedné ownerovy věty labem. Owner má rozhodnout, jestli to je ta stránka runy, ze které má runa dne vycházet.
2. **Slepý soudce neběžel** (záměna s jinou runou a „nese sféru“ jen podle mého čtení). Nejvíc riziková dvojice: Ansuz × Kenaz, Algiz × Laguz,
   Perth × Laguz, Tiwaz × Raidho, Isa × Nauthiz, Kenaz × Dagaz.
3. **Vazby, jejichž přesné znění ve větě má v korpusu 0, ale tvar lemmatu je doložený** (nechal jsem je): *finnur hann kraft* (slovosled V2;
   «finnur kraft» 5, «kraft í fótunum» 14) · *hleður vegg* («hlaða vegg» 31) · *verður hún mölétin* («mölétin» 6) · *bognum nagla* jen 3,
   *í sandfokinu* 3, *fjalldrapanum* 3, *takturinn finnst* 4, *voru reyttar* 5, *ekkert spor* 5, *sér aldrei sjálfur* 5 — nízké, ale nenulové.
   GPT korektor (`is-gpt-check.py`) neběžel — zadání zakazuje placené API; shodu pádů a rodů tedy kontroloval jen Greynir.
4. **Fakta podle zkušenosti, ne zdrojem:** mol žere uskladněnou vlnu; melgresi drží písek na islandských černých píscích; lístky fjalldrapi
   jsou na jaře menší než nehet; jezdec na suti nechá koni volnou otěž; kopnutí do zamrzlé branky ohne pant. Nic z toho jsem nedohledával.
5. **Hranice 4J5 u těžkých run — rozhodne owner:** Isa *„the ice lets go in its own time“* (ownerovo „ještě nenastal jeho čas“, ale může znít
   jako slib) · Nauthiz *„sorts need from wish“* (dává nedostatku smysl; je to ownerova věta, ne útěcha z mé hlavy).
6. Moře je ve třech větách (Perth, Tiwaz, Laguz) a vlna ve dvou (Fehu, Ingwaz); ovce, které zadání nabízí, nejsou nikde.
