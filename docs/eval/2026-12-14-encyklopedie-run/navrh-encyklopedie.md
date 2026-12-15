# Encyklopedie run — celý návrh: co v ní je, jak se tvoří, kdo z ní čerpá (CODE-read, 2026-12-14)

**Co to je:** jeden ucelený návrh. Rozbor, ze kterého vyrostl (návrh Gemini, slepá místa, zkoušky), je v [README.md](README.md); tady je jen to,
co z něj platí jako návrh. **Stav:** 📦 překonáno 2026-12-14. Owner k „Sestupu do runy“ (oddíl 6): *„vsak to nic nerika. neni to ani navrh.“* Tvar hesla dnes určuje první hotové heslo `docs/runy/tiwaz.md` a postup `docs/postup-zivotni-runa.md`; odsud se nic nepřebírá bez nového ověření.

**Zadání ownera (2026-12-14):** každá runa popsaná od A do Z; z encyklopedie se čerpá pro čtení, statické čtení, životní runu a výklad 1:1;
EN a IS (islandština primární); u každé věty víme proč, k čemu a kam — co to neví, je jen věta; nic se nikam nedává násilím; texty mají tok;
obrazy ze tří návrhů, slova runy se odškrtávají; každá nová věta se kontroluje proti tomu, co runa už má.

---

## 1. Tři pravidla, na kterých to stojí
1. **Jedna runa = jedno heslo.** Všechno, co o runě víme, je na jednom místě. Co dnes leží rozházené (popis, síly a sféry, obrazy, básně,
   mytologie, situace, napětí), se do hesla **přestěhuje**, nepíše se znovu. Starý soubor pak jen odkáže na heslo.
2. **Dva druhy obsahu.** **Definovaná položka** má značku: proč tam je, k čemu slouží, kam smí (a kam ne), odkud je. **Volná věta** patří
   k runě, ale ještě nemá místo — je to zásoba. Kdo ji použije, tím ji definuje nebo změní. Ven (appka, web, hlas, 1:1) jde jen definovaná položka.
3. **Ven jde jen schválené.** Texty, které uvidí člověk, mají vlastní seznam (jeviště). Appka čte jen ten. Každý text v něm ukazuje na položku
   hesla, ze které vzešel — na otázku „proč tahle věta v appce je?“ se vždy najde odpověď.

## 2. Heslo runy — co v něm je (od A do Z)
Celé heslo je v **islandštině a angličtině**. Obsah vzniká rovnou anglicky, česká verze nevzniká (ani u ownerova popisu;
`RUNAR_DECISIONS.md` 2026-12-15 (3)). Islandština se
píše islandsky a ověřuje nástroji (`CLAUDE.md` „Kontrola IS“), ne překladem.

| část | co obsahuje | odkud se vezme | kdo z ní čerpá |
|---|---|---|---|
| **A Identita** | jméno (pragermánsky, staroseversky, islandsky dnes), znak, pořadí, rod, půlměsíc v roce, těžká × lehká runa | `v2/runar-runes.js` | všechno |
| **B Páteř** | ownerův statický popis v EN a IS | `RUNAR_POPISY_RUN.md` | všechno; z něj se cituje |
| **C Kořeny** | slovo a jeho cesta (*īsaz* → *íss* → *ís*), runové básně (originál, vysvětlivky, náš překlad), mýtus, co se o runě ví | edice básní, `RUNAR_MYTOLOGIE.md` | 1:1, životní runa, web; do čtení ne |
| **D Síly** | síly runy, každá s citací z popisu, lidským významem a fyzickými podobami | `sfery-vrstvy.json` → `vrstvy` | sféry, obrazy, Lucerna |
| **E Sféry** | děj mezi silami, lidská situace, stín, souboj, jméno; **osnova oblouku** (6 kroků, oddíl 4) | `sfery-vrstvy.json` → `sfery` | kruh V4 |
| **F Dar a druhá strana** | co runa dává a kde se dar láme — za celou runu, ne za sféru | popis + sféry | životní runa, 1:1, statické čtení |
| **G Slova runy** | stěžejní (ze jména, básně, popisu) · nosná (nesou mechaniku bez doslovnosti) · kulisy v pěti doménách · klišé, která ne | nově | obrazy |
| **H Obrazy** | každý obraz s doménou, předmětem, dějem, sférou, stavem; odškrtnuté kombinace a druhy děje | `knihovna/obrazy*.json` | čtení |
| **I Vazby** | runa před a po, rod, protějšek v roce, dvojice pro výklady; u každé značka „tradice“ × „náš výklad“ | nově, ze sil | výklady, životní runa |
| **J Čas** | půlměsíc, co se v ty dny děje v islandské přírodě, starý islandský měsíc, svátky | `RUNAR_MYTOLOGIE.md` | životní runa, runa dne |
| **K Tón** | co u runy nesmí zaznít (u těžké runy útěcha, 4J5), zakázaný slovník | jádro V4 | všechno |
| **L Otázky pro 1:1** | otázky do živého rozhovoru po sférách, IS a EN | nově (Gemini dal základ) | 1:1 |
| **M Volné věty** | zásoba: věta, ke které síle nebo sféře patří, odkud je, kdy a jak se změnila | cokoli | autoři |
| **N Poznámky vykladače** | jak to příště říct jinak (návrh k položce, nic o klientovi) | owner u stolu | zlepšování hesla |

Ukázka části C (básně) je hotová: [runove-basne-is.md](runove-basne-is.md).

## 3. Jak se tvoří heslo jedné runy — krok za krokem
| krok | co se dělá | kdo | kdy je hotovo |
|---|---|---|---|
| 1 **Sběr** | všechno, co o runě máme, se přestěhuje do hesla beze změny obsahu, se značkou původu; stroj vypíše, které části jsou prázdné | autor (CODE-read) | každá stará věta má místo v hesle |
| 2 **Páteř a síly** | síly z popisu, každá s citací; co popis neříká, je volná věta | autor → **owner** | owner potvrdí síly |
| 3 **Kořeny** | slovo, básně z edice (ne z paměti), mýtus; IS vysvětlivky přes Greynir a korpus, pak rodilý mluvčí | autor | prameny ověřené |
| 4 **Sféry a osnovy** | 2–3 sféry jako děj mezi silami; ke každé osnova oblouku v šesti krocích | autor → **owner** | owner schválí sféry a osnovy |
| 5 **Slova a obrazy** | slova runy (G); šest semínek obrazu z různých domén → tři nejvzdálenější dopsat → soudce sady vybere → owner ano/ne s důvodem | autor, soudce, **owner** | aspoň 1–3 schválené obrazy na sféru |
| 6 **Texty jeviště** | proti osnově, vždy 3 varianty; EN napřed, pak IS psaná islandsky | autor | — |
| 7 **Kontroly** | stroj (motiv, překryv, původ, pokrytí) → slepý čtenář A nebo B → čtenář toku na náhodných celých cestách → **owner** | stroj, soudci, owner | text má stav „schváleno“ |
| 8 **Sestup do runy** | osm kroků životní runy a „Projít runu“ (oddíl 6) z hotového hesla | autor → owner | — |
| 9 **Příručka 1:1** | stroj ji z hesla vygeneruje (IS a EN); owner ji zkusí u stolu, poznámky vykladače jdou zpět do hesla | stroj, owner | — |

**Pořadí run:** Kenaz (vzor, už se zkouší) → Hagalaz (těžká runa, sféry už jsou) → Isa, Raidho, Gebo (sféry jsou) → ostatní podle toho, jak je
owner chce v appce. Nikdy víc run naráz. **Stav hesla:** rozpracované → hotové pro kruh V4 → hotové celé.

## 4. Tok — jak jedno vede k druhému
1. **Osnova oblouku sféry** (owner schvaluje jednou za sféru): otázka (runa dne) → děj (čtení) → co se ukázalo (✦) → lidé obecně (Zrcadlo) →
   oblast, kterou si člověk vybral (Lucerna 1) → odstup (Lucerna 2). Texty se píšou proti osnově, ne proti sobě navzájem.
2. **Kruh je strom, ne jedna cesta:** po čtení navazuje Zrcadlo na **větev, která padla**, Lucerna 2 na **jeviště, které si člověk vybral**.
3. **Každý text má dvě pole:** čím navazuje na předchozí krok a co nového přidává.
4. **Každá vrstva bere z jiné části hesla** (runa dne ze souboje sféry, čtení z obrazu a sil, Zrcadlo z lidské situace, Lucerna 1 z jiné síly
   pro každé jeviště…), takže se myšlenky neopakují už ze stavby.

## 5. Kontrola, že se nic neopakuje
1. **Značka motivu** u každého textu (jednou větou, co říká) a u obrazu doména, předmět a děj.
2. **Stroj:** motiv se v kruhu sféry neopakuje; druh děje obrazu, kterého má runa dost, je zablokovaný; k nové větě ukáže tři nejpodobnější
   existující texty runy (překryv slov je jen první síto — zkouška chytila 4 opakování z mnoha).
3. **Soudce na pozadí celé sady:** nový obraz nebo věta se posuzuje spolu se vším, co runa už má. Že sadu posoudit umí, ukázala zkouška
   (Hagalaz: „v 9 z 12 udeří počasí“ → jednotvárné; Kenaz V4 → pestré).
4. **Owner** ano/ne; ne s důvodem se zapíše a stane se vzorem pro soudce.

## 6. Sestup do runy — životní runa (a „Projít runu“ pro každou runu)
**Co chce owner:** člověk má poznat, co je jeho životní runa — co nejvíc, po dávkách, i s historií; má to gradovat jako kruh od runy dne po
Lucernu, ale nesmí to být postavené stejně. Gemini se tomu přiblížil nejvíc, protože **runu popisuje zevnitř**. Tenhle návrh drží jeho sestup
a opravuje, co v něm nesmí zůstat: terapeutický slovník, tělesná cvičení jako pokyny, věty „lidé s tímto otiskem…“, háčky na příště, opakování
a obsah psaný bez ownerova popisu.

**Jak to vypadá:** osm kroků. Každý krok odkryje jednu vrstvu runy a **každý má jinou formu**, takže se nic nepodobá kruhu čtení ani předchozímu
kroku. Krok se otevře, když se člověk vrátí, nejvýš jeden denně (asi 1–2 týdny). Na konci kroku je jedna otázka k všímání (jako Lucerna 2,
žádný úkol) a jméno dalšího kroku — ne háček. Runa je vždy podmět („Isa zastaví…“), o člověku se nic netvrdí.

Ukázka obsahu na **Ise** (vše z hesla: popis, síly, sféry, báseň; konečné texty se napíšou v EN a IS a projdou slepým čtením):

| krok | co odkryje | forma | materiál Isy (z hesla) | gradace jako kruh |
|---|---|---|---|---|
| 1 **Brána** | která runa to je a co je čeká | znak, období 28. 11.–12. 12., jedna věta jádra, mapa osmi kroků | *„Isa je ticho.“* | jako runa dne: zaujme |
| 2 **Pohyb** | co runa dělá ve světě | jeden přírodní děj, bez člověka | voda ztuhne; pohyb, který pokračoval, se zastaví; pod ledem voda dál teče, jen není vidět (síly V1–V3) | jako čtení: děj |
| 3 **Tři tváře** | kde runu člověk potká | tři krátké lidské situace ve třetí osobě; ťuknutí „znám“ | Zastavení, ne konec · Nedá se urychlit · Jedna věc v tichu (sféry S1–S3) | jako Zrcadlo: lidé |
| 4 **Dar** | co runa dává | odstavec + jeden obraz islandské zimy | soustředění: když se svět zastaví, zůstane jedna věc, jedna linie (V6); mrazem čistý vzduch | jako Lucerna 1: posvítí |
| 5 **Druhá strana** | kde se dar láme | dar a jeho druhá strana vedle sebe, bez diagnózy | zastavení brát jako konec · tlačit dřív, než je čas · nechat být i to, co změnu potřebuje · ticho hned zaplnit; ownerova otázka z popisu „změnit, nebo vydržet?“; u těžké runy bez útěchy, „není to konec“ smí (4J5) | hlouběji |
| 6 **Kořeny** | jak runu viděli předci | slovo a báseň, opis po opisu | *īsaz* → *íss* → *ís* → **Ísland**; *„Íss er árbörkr / ok unnar þak / ok feigra manna fár“* — kůra řek, střecha vlny, nebezpečí | jako Lucerna 2: odstup |
| 7 **Mezi runami** | runa není klec, ale přechod | tři runy vedle sebe | před Isou Nauthiz (nouze), po ní Jera (rok se obrací, v jejím období je slunovrat); slunce v islandské básni *ísa aldrtregi*, „zhouba ledu“ | odstup do celku |
| 8 **Celá runa** | runa jako celek | krátké shrnutí + co člověk cestou ťukl + otázka z ownerova popisu | *„Co se ve tvém životě právě nehýbe — a co bys mohl uvidět, kdybys to tentokrát nechal být?“* | jako deník: návrat |

**Proč je to lepší než Gemini:** (1) stojí na ownerově popisu a silách, takže runa je popsaná tak, jak ji owner myslí; (2) každý krok má jinou
formu a bere z jiné části hesla, takže se neopakuje; (3) historie má vlastní krok, který Gemini neměl; (4) žádná cvičení, terapie ani nálepky;
(5) texty jsou předem napsané a ověřené v EN i IS, model je nepíše.
**Proč je to lepší než moje předchozí varianty:** Kámen popisoval hlavně věci kolem runy (tvar, jméno, rok), ne co runa je. Rok s runou je
podle ownera něco navíc, ne životní runa — zůstává jako možný doplněk. Stopy neměly jasný mechanismus a stahuji je.

**Projít runu (každá runa v Kolekci):**
1. **Co nabízí:** týž sestup v osmi krocích pro kteroukoli runu. Bez osobních míst — krok 1 bez „tvého období“, krok 8 bez ťuknutí z cesty
   vlastní životní runy.
2. **K čemu se vztahuje:** k runám, které člověk potkává ve čteních a v runě dne. Po čtení, ve kterém padl Kenaz, nabídne Rúnar „poznat
   Kenaz“; kdo sestup prošel, vidí u runy v Kolekci, kolik kroků zná.
3. **Co otevírá:** stránka runy v Kolekci se plní tím, co člověk prošel — z Kolekce je jeho vlastní knihovna run. Prošlý krok se dá
   poslechnout (statické čtení s hlasem už v Kolekci je). Po dokončení nabídne Rúnar runu, kterou si člověk táhne nejčastěji.
4. **Proč patří do Rúnara:** Rúnar je strážce run a tohle je jeho učení runa po runě. Navazuje na „runy v dnešním kabátě“ (H91) a na
   návrat, protože si člověk něco odnese (H11).
5. **Časování a cena:** krok za návrat, nejvýš jeden denně, najednou jeden sestup. Texty jsou předem napsané a nevolají model, takže uživatel
   nestojí nic navíc. Návrh: vlastní životní runa celá zdarma (dnes je zdarma a je vstupem do stromu); u ostatních run kroky 1–2 zdarma, celý
   sestup od Standardu. Rozhoduje owner.

## 7. Kdo z hesla čerpá
| kdo | co bere | jazyk |
|---|---|---|
| kruh V4 (runa dne, čtení, ✦, Zrcadlo, Lucerna) | jen schválené texty z jeviště + obrazy | EN, IS |
| statické čtení s hlasem (Kolekce) | páteř a dar runy, definované a schválené | EN, IS |
| životní runa a Projít runu | osm kroků sestupu | EN, IS |
| výklady (spready) | vazby runa–runa | EN, IS |
| výklad 1:1 (admin) | příručka vygenerovaná z celého hesla, i s volnými větami a básněmi | **IS**, EN |
| web (stránky run) | identita, kořeny, páteř — schválené | EN, IS |

## 8. Kde to bydlí a co hlídá stroj
1. `docs/runy/<runa>/` — heslo (data), z něj vygenerovaná čitelná podoba v IS a EN, a jeviště (texty ven).
2. Stroj (nový `verify` pro hesla, při každém commitu): appka čte jen jeviště · každý text jeviště ukazuje na definovanou položku · motiv
   se v kruhu neopakuje · fakta mají značku původu · ukáže, kterým částem hesla chybí obsah. Volných vět může být kolik chce.
3. Starý soubor, ze kterého se obsah přestěhoval, dostane na začátek odkaz na heslo a dál se do něj nepíše.

## 9. Co je potřeba od ownera
1. Schválit tento návrh jako celek (nebo říct, co v něm nesedí).
2. Potom: síly a sféry Kenazu v hesle (krok 2 a 4) — většina je už schválená, jen se potvrdí v nové podobě.
