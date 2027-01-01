# v2 proti V4 — co v nich je, kde se liší a jak se dostat z jednoho do druhého (2026-11-28)

**Vlastní jen:** hlubší srovnání v2 a V4 po vrstvách zadání a po větách čtení, s návrhem, co z v2 vzít, upravit nebo udělat znovu, a jak
postupovat od labu ke kódu. Je to druhý krok po [v4-v2-mapa.md](v4-v2-mapa.md) (mapa říká *co je příbuzné*, tenhle soubor *jak to
v sobě funguje a co s tím*). Owner 2026-11-28: *„chci postavit v2 proti V4 s hlubším rozborem, co v nich je … nejde mi jen slepě postavit
jeden proti druhému, ale taky abys navrhl, kde to jde, jak by se to dalo udělat, upravit, změnit“*; *„je to celý komplex … každé slovo, které
vstupuje do promptu, jak ovlivňuje čtení“*.

**Značky:** ✅ owner rozhodl · 🔶 návrh labu, neověřeno · 📏 změřeno ve v2 (model sol, EN, není-li řečeno jinak) · ❓ otevřené.
**Hranice:** všechna čísla jsou z v2. Pro V4 neexistuje ani jedno čtení — co tu stojí o V4, je předpověď z chování modelu ve v2.

---

## 0. Krátce: tvoříme od nuly, nebo upravujeme?
1. **Mechanika se upravuje, obsah a cíl jsou nové.** V4 používá skoro všechny páky v2 (los ze sáčku, vstup na každou větu, skrytý text za
   volbou člověka, tvary konce, zábrany, soudci). Nové jsou **texty, které do pák vstupují** (sféry, obrazy V4, rejstříky emocí) a **kam
   míří čtení** (oddíl 1). Ownerův postřeh to sedí přesně: mění se hlavně **znění vstupů a kam dolehnou**.
2. **Ale nejde to jako záplata jedné části.** Každá část zadání v2 je naladěná na ostatní (např. blok obrazu je psaný pro obraz o 12 slovech;
   charakter žádá druhou osobu). Když se vymění jen obraz, zbytek zadání ho přepíše zpátky do v2 (oddíl 2, střety ⚠️).
3. **Postup (návrh 🔶):** V4 vznikne v labu jako **samostatné zadání postavené z kusů v2** tam, kde sedí, a jako **druhá cesta vedle v2**
   v kódu, ne přepis v2 (oddíl 7).

## 1. Cíl čtení: v2 a V4 nechtějí totéž
| | v2 dnes | V4 |
|---|---|---|
| čemu čtení slouží | **čtení pro člověka**: runa mluví k otázce, kterou položil (oblast, čas, co hledá) — *„runa je základ, oblast je otázka“* (RUNAR_DESIGN) | **čtení runy**: člověk vstupuje do světa run přes sféru; osobní rovina přichází **v Asku**, když se zeptá ✅ (2.14) |
| co má vyvolat | čtyři zážitky (*„to znám“* · *„takhle jsem se nedíval“* · *„něco se otevřelo“* · *„chci zůstat s obrazem“*), postupně všechny | zvědavost a emoci: runa dne táhne do single ✅, sféra táhne jménem a chce se zkusit další ✅ (2.11, 2.12) |
| kdo dává směr | los (obraz, slovo významu, úhel) + vstupy člověka před čtením | **člověk** (vybere sféru, nebo nechá Rúnara) + los pod sférou |
| kde je člověk | věta 3 (dopad na oblast) a věta 4 (otevření) | čtení spíš o runě a jejím napětí; člověk v emoci (jak se mluví) a v Asku |
| návrat | nový los, nové čtení | **objevování**: další sféra, nečtený obraz; paměť, co už viděl |

**Důsledek 🔶:** věty 3 a 4 v2 jsou postavené na „přenést na člověka“. Ve V4 tahle práce z čtení z větší části odchází do Asku. Proto se
z v2 dají vzít **mechanismy** vět 3 a 4, ale ne jejich **zadání** — to by vrátilo čtení pro člověka (v2).

## 2. Celý komplex: každá vrstva zadání v2 a co s ní ve V4
Zadání čtení v2 = systémové zadání (charakter) + zadání čtení poskládané z kusů. Celé zadání jedné runy: [pro-gpt-gemini.md oddíl 3](../../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md).

| vrstva v2 (kus) | co dělá dnes | ve V4 | návrh 🔶 |
|---|---|---|---|
| **charakter** (buildSysPrompt) | kdo je Rúnar, jak mluví, co nikdy nedělá, seznam zakázaných klišé | Rúnar zůstává ✅ | vzít celý — **kromě jedné řádky** níž |
| ⚠️ charakter: *„Second person, consistent ("you", "your")“* | každá věta k člověku | obraz V4 ve **třetí osobě** (runa dne ✅, single ❓ 4R1) | **střet:** model dostane hotový obraz ve 3. osobě a pravidlo „vždy you“ → předpověď: přepíše ho do „you“. Řádku pro V4 změnit podle 4R1, jinak test obrazu měří charakter, ne obraz |
| **NO COLD READING**, jádro J1–J7 | zákaz tvrzení o člověku, předpovědi, rady | zůstává ✅ (2.18) | beze změny |
| **hlavička** `DRAWN RUNE: Kenaz — focus on: fire` | runa + slovo významu z losu | sféra (člověk ji vybral a vidí) | slovo z hlavičky se vysloví (📏 S08: 17/33). Ve v2 to vadilo, protože slovo bylo **materiál kostky** podaný jako vědění; sféru si člověk **zvolil**, takže jejím opakováním se nic neskrytého netvrdí. Přesto ne jako štítek: sféru dát jako **zdroj** (věta mechaniky sféry), ne jméno |
| **blok THE IMAGE** + řádek IMAGE | obraz ~12 slov; *„Let it become your own seeing … down to one detail the sentence does not name“*; *„Add a new object … only when the reading needs it“* | obraz **hotový**, model ho jen upraví ✅ (2.14, 2.23); **délka ❓** (opraveno 2026-11-28: „2–4 věty“ byl návrh Gemini z doby, kdy obraz byl celé čtení — [odpoved-4-rozbor.md](../konzultace/odpoved-4-rozbor.md)) | **napsat znovu.** Ve v2 sloveso „zdroje“ záměrně **brání** opisu (📏 „použij tenhle text“ zvedl doslovný opis 12 % → 56 %, IS). Ve V4 chceme opak: obraz má zůstat. Tentýž známý účinek (S10) se tu stává nástrojem: obraz rámovat jako text, který zazní, a říct, **co** smí model změnit |
| **úhel otevření** (6 v losu) | aby věta 1 byla pokaždé jiná; model podle úhlu přidá 5–7 vlastních slov (📏) | rozmanitost dávají **varianty obrazu v knihovně** | úhel ve V4 ztrácí svou práci a nese riziko (📏 úhel [3] vyráběl pant; P21: 11 obrazů neunese žádný úhel). Napřed **zkusit bez úhlu** (obrácená páka) |
| **esence** `Kenaz stands for …` + sloveso z korpusu | definiční věta 2 | 🔶 4J8 „runa se nevysvětluje slovníkem“ | **střet s v2 K2-A.** Nejbližší zkoušená věc je K2-B (P05: runa nejmenovaná 3/3, věta 2 parafráze zdroje). Zdroj = věta mechaniky sféry (oddíl 3, věta 2) |
| **oblast** (AREA, podoby oblasti) | obraz dosedne na oblast; filtruje obrazy | z čtení pryč; čipy v Asku 🔶 (4R2) | podoby oblasti jsou hotové znění pro čipy Asku; filtr obrazů podle oblasti odpadá |
| **co hledá** (SEEKING: řádek rejstříku + SEEK_SHAPE) | skrytý řádek *„Name the friction honestly…“* + tvar konce | hledání → Ask ✅ (2.19) | **mechanismus** se nepřesouvá, **přepíše se pro emoci** (oddíl 4) |
| **pro kdy** (INTENTION) | čas sloves, řádek účelu | ve V4 není | ❓ vypustit; čtení runy čas nepotřebuje |
| **tvar konce** (ENDING_OPEN / HEAVY, 5 tvarů) | věta 4; 📏 tvar se projeví ve větě 4 v 77 % | ✅ střídání losem jako ve v2 | vzít tvary (jsou změřené, vady známé), sadu vybírá emoce |
| **otázka runy** z Kolekce | zdroj konce; 📏 pod „konči otázkou“ opsána skoro doslova 4/14 | otázka ke sféře (❓ jedna ze tří cest, 2.16) | psát jako zdroj, ne vzorovou větu (S11) |
| **myšlenka ✦** | věta na cestu z odstavce runy | ve V4 nezmíněno | ❓ owner: zůstává? |
| **délka** (4 věty, 50–58 slov) | cena a hlas (Z4) | obraz (délka ❓) + věty modelu | délka se změní → přepočítat cenu a hlas, až bude tvar |
| **jméno a místo jména** | oslovení jménem z losu | ❓ | podle 4R1 (třetí osoba jméno vylučuje) |
| **islandština** | model píše islandsky živě, korekce slov | obraz předem ověřený ✅; **model ho ale upravuje** | ⚠️ úprava vrací riziko: každá změna islandského obrazu musí projít kontrolou (Greynir, is-vazba), nebo model v IS mění méně |
| **strom života** (mimo zadání) | roste z oblasti, času a hledání | tyhle vstupy ve V4 nejsou | ⚠️ závislost: stromu ubudou vstupy → ❓ nahradit sférou a emocí (CODE-tree) |

## 3. Věta po větě (owner 2026-11-28 bod 16: *„nebudeme tvořit všechny 4 věty, ale jen obraz“*)
Píšeme jen obraz; ostatní věty píše model ze vstupů, **každá věta má svůj vstup, který ji mírně pozmění** ✅ (2.20). Tím se V4 tvarem
blíží v2 víc než Gemini (pevné čtyři věty): mění se, **z čeho** věty vznikají.

| věta | v2: z čeho vzniká a co model dělá 📏 | V4: co má dělat | co vzít z v2 | vstup, který ji mírně pozmění 🔶 | co otestovat napřed |
|---|---|---|---|---|---|
| **1 obraz** | obraz ~12 slov + úhel; obraz v 1. větě vždy, ve 2/3 čtení aspoň 3 slova za sebou; přidá 5–7 vlastních slov (*beneath, still, thin* — zvyky modelu) | náš hotový obraz sféry, model doladí, co chybí pro výklad ✅ | pravidla obrazu J4, K1.2–K1.5; brána islandštiny; past obraz × úhel (P21) | **varianta z knihovny** (los ze sáčku) — ta sama mění větu nejvíc; jemně: emoce? (❓ owner 2.13: model obraz popisuje doslova) | **kolik model z hotového obrazu změní a čím** (měřák doslovnosti z v2 obráceně: chceme vysoký podíl) |
| **2 mechanika runy** | slovo významu + rámec *„stands for“* + sloveso z losu; slovo převzato 74 %, sloveso 56/56 | jak tahle stránka runy funguje — bez slovníku (4J8) | K2.1–K2.2; zkušenost P05 (bez definice) a P06 (slovo samo = štítek 3/3, dvě strany vlastnější) | **věta mechaniky sféry** jako zdroj; na los **která ze dvou stránek mechaniky** (jako dnes los slova významu) | jestli věta 2 bez definice nese význam téhle runy (soudce runu zná; záměna není vada — DECISIONS 2026-11-28 (1)) |
| **3 třecí bod** | oblast + čas; 📏 oblast hlavně ozvěnou slova; P16 druhá strana bez nálepky 6/6; P20 stín vlastními slovy 3/3 | kde síla sféry tlačí nebo co stojí (napětí) | **P09 úhly pohledu** (dvě strany · bod zlomu · přehlížená stránka · cena · podmínka · časování) — data pro 5 run hotová; P16, P20 | **los úhlu pohledu** na napětí sféry (P09 je přesně tenhle vstup) | P09 na sféře místo na runě — nejbližší hotový pokus, čeká jen na data sfér |
| **4 dozvuk / otevření** | tvar konce + otázka runy; tvar ve 4. větě 77 %; známé vady: *„Where in your life…“* šablona, opsaná otázka, S01 *holds* | nechat to otevřené; tady se mluví podle emoce (2.21) | tvary ENDING_OPEN/HEAVY, K4.2–K4.4 | **sada tvarů podle emoce** (jako SEEK_SHAPE) + otázka ke sféře jako zdroj | oddíl 4 |

**Pozor na jeden rozdíl 🔶:** ve v2 je věta 3 jediné místo, kde čtení dosedá na člověka. Když ve V4 věta 3 míří na napětí runy, čtení
k člověku nedosedne nikde kromě tónu (emoce) — to je záměr V4 (Ask), ale je potřeba to ověřit čtením, ne odhadem: jestli člověk
v čtení bez mostu vůbec něco pro sebe najde (to je otázka pro ownera nad texty, ne pro stroj — 📏 Barnum: pocit přesnosti se měřit nedá).

## 4. Emoce postavená proti v2
Owner 2026-11-28 bod 11: *„postav všechno proti sobě a pokusíme se to sladit, najít průniky … cílem V4 je něco trochu jiného“*.

**Co ve v2 už mění, jak Rúnar mluví** (všechno skryté za volbou člověka nebo za losem):
| páka v2 | co model dostane | co to dělá 📏 |
|---|---|---|
| **co hledá → řádek rejstříku** | jedna věta, např. *„Name the friction honestly, without softening it into comfort.“* / *„Open a mirror, not an answer; turn them inward.“* | po odebrání nálepky ozvěna 0/20 (EN+IS, 4 runy × 5 voleb); tvar výstupu se nezměnil |
| **co hledá → tvar konce** (SEEK_SHAPE) | jeden z tvarů konce | tvar ve 4. větě 77 % |
| **těžká runa / Insight into Challenge → těžké znění** (ENDING_HEAVY) | tytéž tvary *„said plainly, without comfort“* | drží J5 (bez útěchy) |
| **pro kdy → čas** | řádek účelu | mění čas sloves |
| **humor** (jen lab v3) | *„a touch of dry humour, never at the reader's expense“* ve 2–3 z 12 čtení | owner *„to by šlo“*; humor z obrazu (*walnuts worth exactly one sore thumbnail*); v produkci nikdy |
| **pocit jako slovo** (P10, lab) | pocit napsaný v zadání | pojmenován ve 4/4 čteních — cesta, kterou nejít |

**Návrh: emoce = rejstřík, ne obsah** 🔶 (průnik ownerova směru 2.21 a toho, co ve v2 funguje):
1. Každá řada emocí (tíží · napíná · otvírá) dostane **skrytý řádek rejstříku** psaný stejně jako řádky hledání ve v2 — a **víc znění na
   los** (📏 S15: jedno pevné znění dělá formuli na stejném místě).
2. Řada vybere **sadu tvarů konce** (jako SEEK_SHAPE) — konec je místo, kde se tón projeví nejvíc (77 %).
3. **Těžká runa** bere těžké znění bez ohledu na emoci (J5, 📏 funguje).
4. **Humor** jen jako občasná možnost v losu, jen řada *otvírá*, nikdy u těžké runy ani u *Hollow/Heavy* (hranice z labu v3).
5. **Slovo emoce v zadání nikdy** (P10: 4/4 pojmenováno).
6. Až potom, jestli vůbec: emoce vybírá **shodu nebo kontrast** v úhlu pohledu věty 3 (Gemini, 4.4) — to je zásah do obsahu, ne do tónu,
   a nejvíc riskuje Barnum (praxe: emoce nemá měnit význam, [emoce-ve-cteni-resers.md](emoce-ve-cteni-resers.md)).

**Kde dosedne** ✅ obě místa se zkusí (2.22): **před tahem** → rejstřík čtení (body 1–4); **po čtení** → reflexe a dveře do Asku. Druhé
místo ve v2 nemá obdobu — nová věc bez dat.

**Co změřit napřed 🔶:** stejná runa a sféra × tři řady emocí × bez emoce; čte owner. Stroj: slovo emoce ve výstupu (má být 0), opakovaný
začátek (formule), jak moc se liší konec mezi řadami. Hranice: rozdíl tónu na pár čteních nemusí být vidět (📏 P10: *„rozdíl malý“*).

## 5. Obrazy v2 ve V4 a jak oddělit výborné, dobré a nedostačující
Owner 2026-11-28 bod 3: *„některé obrazy v2 zůstat můžou, jelikož jsou dobré. Ale potřebujeme vymyslet mechanismus, jak oddělit, co je výborné,
dobré, nedostačující. Napřed budeme chtít pár prvních silných obrazů. IS kontrola určitě zůstává.“*

**Co o 190 obrazech v2 už víme** (nic z toho není hodnocení kvality, jen signály):
- 📏 které obrazy neunesou žádný úhel (P21: 11 obrazů) a u kterých model přidá nejvíc vlastního (VSTUPY.md oddíl 3) — obraz, který je
  spíš myšlenka než scéna;
- 📏 363 skutečných čtení z produkce má u sebe obraz, ze kterého vzniklo (`readings.prompt_draws.image`) — dá se spočítat, co z každého
  obrazu model udělal (převyprávění, vlastní slova, jestli soudci poznali runu);
- ownerem pochválené: svíčka, baterie, zpráva ráno (P01); vzory síly a slabosti: sušenka posunutá sestře ✔ × pekařka s chlebem ✘ (RUNAR_DESIGN);
- hodnocení od uživatelů v databázi není (ověřeno: žádný sloupec ani tabulka hodnocení).

**Mechanismus — tři síta 🔶:**
1. **Stroj (bez API):** délka a jeden děj (K1.3), přítomnost, dnešní scéna (slovo, které drží dobu — P02), past obraz × úhel (P21),
   islandština (Greynir, is-vazba), opakující se motiv v téže runě. Co neprojde → **nedostačující** s důvodem.
2. **Soudci (subagent, předplacené):** (a) obraz **nese význam téhle runy** — soudce runu zná a dostane ownerův popis; záměna s jinou
   runou není vada (DECISIONS 2026-11-28 (1); dřív tu stálo „runa poznatelná naslepo“); (b) scéna představitelná a bez
   předmětu navíc (M1 — **napřed kalibrovat**, kalibrační dvojice v kostře v2 už jsou); (c) napětí nese děj, ne přídavné jméno (K1.5);
   (d) **nové pro V4:** kterou stránku runy obraz nese — **sedí na sféru?** Co projde → **dobrý**.
3. **Owner:** z dobrých dostane krátký výběr (nejvýš 2–3 na runu, seřazené podle soudců a podle toho, co z obrazu model ve skutečných
   čteních udělal). **Výborný je jen ten, který vybere owner** — pocit síly obrazu stroj ani soudce nezměří.

**Pro V4 navíc:** obraz v2 má ~12 slov; délka obrazu V4 je otevřená (❓ jedna věta, nebo víc). Je-li obraz V4 jedna věta, výborný obraz
v2 může zůstat skoro tak, jak je (třecí bod pak nese věta 3 ze vstupu); je-li delší, je výborný obraz v2 **jádro scény**, které se rozepíše.
V obou případech znovu islandská kontrola. **Začátek:** prvních pět run, z každé jeden výborný obraz → první
obrazy V4.

## 6. Co ve V4 nemá data a má se testovat první 🔶
1. **Model a hotový obraz:** co z něj změní, když dostane pokyn „upravit, co chybí“ (oddíl 3, věta 1). Ve v2 nikdy nedostal hotový text,
   který má zůstat.
2. **Charakter × třetí osoba** (oddíl 2 ⚠️) — dřív než cokoli jiného, jinak každé další měření měří tuhle srážku.
3. **Věta 2 bez definice ze sféry** (navazuje na P05).
4. **Rejstřík emoce** (oddíl 4).
5. **Jestli čtení bez mostu na člověka něco dává** — čte owner (oddíl 3, pozor).

## 7. Postup: lab → kód (návrh 🔶 k ownerově otázce *„budeme tvořit nové V4 a pak ho implementujeme do kódu, nebo jinak?“*)
1. **V labu se staví zadání V4 produkční cestou** — stejné funkce v2 tam, kde je V4 bere (charakter, jádro, tvary konce, los ze sáčku),
   nové kusy (obraz V4, sféra, rejstřík emoce) vedle nich. Přesně tak se dělala v2 a měření z ní platí, protože běží stejný kód.
2. **Testovací čtení** píše session (předplacené), produkční model jen na malém n se svolením (CLAUDE.md §30), slepí soudci jako subagenti.
3. **Do kódu jako druhá cesta vedle v2** (jen pro testery), ne přepis: v2 běží dál, V4 dostane vlastní builder a vlastní data (knihovna
   obrazů, sféry). Infrastrukturu v2 využije celou — ukládání čtení s losy (`prompt_draws`), stav losu ze sáčku na serveru (`prompt_state`),
   Ask, deník, islandskou kontrolu, hlídače. Kód píše CODE-tune; lab V4 dává zadání a data.
4. **Přepnutí** až podle skutečných čtení obou cest vedle sebe.

Proč ne „celé V4 v labu a pak naráz do kódu“: zadání V4 v labu by muselo nést vlastní kopii všeho, co v2 už umí, a lab by měřil něco jiného,
než pak poběží (to se v projektu stalo víckrát; RUNAR_DESIGN „Jak se to ověřuje“).

## 8. Ověřeno (owner 2026-11-28 bod 18: *„tak to ověř“*)
**Paměť objevování má z čeho vzniknout — data se ukládají** (ověřeno v kódu a v produkční databázi 2026-11-28):
1. Každé uložené single čtení nese v `readings.prompt_draws` **slovo významu z losu** (`kws`) i **obraz** (`image`): v databázi 304 čtení se
   slovem významu a 363 s obrazem, od 2026-08-10, 8 lidí. Neukládají se čtení bez přihlášení.
2. Server už dnes **čte poslední obraz téže runy** pro daného člověka z databáze, aby se hned nevrátil (`posledniObrazZDb`, claude-proxy).
3. **Los ze sáčku je uložený na serveru pro každého člověka** zvlášť (`prompt_state`: sáček obrazů po runách a obdobích, poslední obraz,
   poslední motiv; u runy dne sáčky významu, slovesa, vstupu…).

→ Ve V4 je „které sféry a obrazy člověk už viděl“ **rozšíření toho, co existuje**, ne nová věc. Paměť objevování se proto v mapě přesouvá
z „nového“ mezi „máme“.

## 9. Zapsáno na později
- **Spready** (owner 2026-11-28 bod 19): *„začneme tím, jak to máme teď“*; řeší se, až na ně přijde čas. Nápad s pozicí, která vybere
  sféru (Norny), zůstává zapsaný v kostře oddílu 6.
