# Hranice pravidel: co je útěcha a kde v dalších pravidlech přeháníme (CODE-read 2026-12-17)

**Stav labu:** uzavřeno 2027-01-01 (zbytky v `../2026-12-19-kontrola-systemu/README.md` §17); předáno 2026-12-19 session Rúnar V4 — pravidla pro texty, hesla run a obrazy vede ona (CLAUDE.md, lanes: „obrazy a celé V4“); pokračuje v [`../2026-12-19-jadro-cteni/README.md`](../2026-12-19-jadro-cteni/README.md). Otevřené: zkušební sada a test útěchy (10.4), obrazy Prázdné runy (11.2), Isa 8.2 (11.4). Runar-read sem dál nepíše; pravidla textu vlastní `kostra/pravidla-textu.json`, sem patří rozbor.

**Otázka:** co přesně je útěcha; je věta *„Stillness on the surface is not failure when the current still moves beneath.“* (Isa) útěcha,
nebo dělá i něco jiného; čtou ji všichni lidé stejně; a jak definovat ostatní sporná místa, kde pravidlo opakovaně přeháníme.
**Výsledek:** věta není útěcha podle toho, co dělá. Je to zhuštěný tvůj vlastní popis Isy. Moje pravidlo útěchu poznávalo podle tvaru
(zápor „is not …“), ne podle toho, co věta dělá s vahou runy, a tím odsoudilo i tvůj kánon. Návrh: útěchu i ostatní sporná místa
definovat podle funkce, s testem čtyř otázek a s povolenými příklady z tvého kánonu. Šedá zóna se hlásí žlutě (podívej se), ne jako vada.

**Zadání (owner 2026-12-17):** *„musime si definovat utechu. co pro tebe znamena utecha. rekneme se ti presne na tomhle prikladu stilness
in not failure. je to jen utecha nebo to nabiva i jine stavy? chapou to vsichni lide stejne? jako utechu. myslim, ze musime udelat
definice pro vsechny konfliktni situace … uz nekolik jsem ti opravoval, jelikoz jsi to prehanel. a proto poradna hluboka anazlyza je za
potrebi. i pro ostatni veci.“*

## 1. Co je útěcha (návrh definice)
**Útěcha = věta, po které je těžká runa lehčí, než ve skutečnosti je.** Dělá to jedním z pěti způsobů:
1. **zmenší ztrátu** („it is only a small thing“, „nothing is really lost“),
2. **slíbí lepší konec** („the thaw will come“, „something better is waiting“),
3. **dá ztrátě smysl, který runa nenese** („it happened for a reason“, „the storm was a gift“),
4. **zprostí viny** („it is not your fault“) — rozhřešení bez podmínky,
5. **řekne, co cítit nebo kam dát sílu** („no need to grieve“, „energy goes into the next valley, not mourning the trail“).

**Co útěcha není:** věta, po které váha zůstává a člověk se jen dozví, **čím síla runy je a čím není** — podle tvého popisu runy. To, že se
člověku v bolesti po ní uleví, z ní útěchu nedělá. Úleva je stav čtenáře, ne vlastnost věty.

**Test (čtyři otázky, v tomhle pořadí):**
| # | otázka | když ano |
|---|---|---|
| 1 | Zůstane po větě cena? (co padlo, je pořád pryč; co stojí, pořád stojí) | dobré znamení |
| 2 | Stojí věta na tvém popisu runy (co síla dělá a co ne)? | povoleno jako „co zůstane / čím to není“ |
| 3 | Je to podmínka, kterou si člověk může ověřit na svém životě, nebo rozhřešení pro všechny? | podmínka drží napětí; rozhřešení bez podmínky je útěcha |
| 4 | Říká věta, co cítit, co nedělat s citem, nebo slibuje konec? | útěcha (body 2 a 5 výš) |

Útěcha = otázka 1 „ne“ **nebo** otázka 4 „ano“. Všechno ostatní projde; když si nejsem jistý, je to žlutá (ukázat ownerovi), ne vada.

## 2. Rozbor věty „Stillness on the surface is not failure when the current still moves beneath.“
**Odkud:** Gemini, ranní věta Isy (`docs/eval/2026-12-17-gemini-v4-souhrn/podklad/vyklady-myslenka.md`); owner ji 2026-12-05 pochválil jako
Rúnarův hlas.

**Co věta dělá (víc věcí naráz, ne jednu):**
| funkce | jak | zdroj v kánonu |
|---|---|---|
| definice přes zápor | říká, čím Isa není (prohra), aby bylo vidět, čím je (klid na povrchu) | tvůj popis: *„Isa nemusí znamenat konec.“* |
| obraz runy | led nahoře, proud pod ním | tvůj popis: *„Pod ledem může voda stále existovat. Jen její pohyb není vidět.“* |
| podmínka a zkouška | „when the current still moves“ — co když se pod ledem nic nehýbe? Pak klid prohrou být může | tvůj popis: *„je potřeba skutečně něco změnit — nebo … chvíli vydržet?“* |
| oprava běžného soudu | „kdo stojí, prohrává“ je soud doby, ne soud o čtenáři | tvůj popis: *„Člověk má v takové chvíli často potřebu něco udělat. Rozbít led.“* |
| možná úleva | kdo se za zastavení trestá, uleví se mu | — (účinek u čtenáře) |

**Podle testu:** 1 ano (led zůstává, nic se nerozmrazí) · 2 ano (věta je tvůj popis Isy zhuštěný do jedné věty) · 3 podmínka (nese
zkoušku, ne rozhřešení) · 4 ne (neříká, co cítit, nic neslibuje). **Není útěcha.** Nejbližší riziko je jiné: slovo *failure* přináší do
čtení soud, který tam nikdo neřekl — to by hlídalo T02 (tvrzení o člověku), ne T05; tady ale věta mluví o klidu obecně, ne o čtenáři.

**Čtou ji všichni stejně? Ne.** Táž věta působí podle toho, kdo ji čte:
| čtenář | co v ní uslyší |
|---|---|
| kdo se za zastavení trestá | úlevu |
| kdo se nijak netrestá | definici Isy; slovo *failure* ho může na tu myšlenku teprve přivést |
| kdo se zastavením vyhýbá kroku | výčitku: „hýbe se pod tím u mě vůbec něco?“ |
| kdo žije ve výkonu („kdo stojí, prohrává“) | spor s tím, jak se kolem něj soudí |
| islandský čtenář | záleží na slově; IS znění se ověřuje zvlášť (CLAUDE.md §2) |

Proto útěchu nejde poznat podle toho, co někdo pocítí — vždycky se najde čtenář, kterému se uleví. Poznat jde jen podle toho, **co věta
udělá s vahou runy** (test výš). Slepý čtenář ukáže, jak věta působí; o tom, jestli je útěcha, rozhoduje test.

**Kontrast — Hagalaz „energy goes into finding the next valley, not mourning the trail“:** 1 ne (ztráta se odsune: netruchli) ·
2 zčásti (tvůj popis: *„Některé věci jsou pryč. Některé se ukázaly.“* — ztrátu nechává stát) · 3 rozhřešení · 4 ano (říká, kam dát sílu
a co necítit). **Podle testu útěcha je**, ale ne kvůli záporu — kvůli tomu, že přeskočí ztrátu a řekne, co s citem. Obě věty jsi
pochválil; rozdíl mezi nimi ukazuje teprve test funkce. Rozhodnutí je tvoje (oddíl 8).

## 3. Kde jsem to přehnal a proč
**Vzorec:** poznával jsem vadu podle tvaru (zápor, slovo, otázka), ne podle toho, co věta dělá. Tvar je laciný a stroj ho najde, proto
láká. Tvůj kánon ale tytéž tvary používá: *„Hagalaz ale není trest.“* · *„Isa nemusí znamenat konec.“* · *„Tiwaz nemusí znamenat boj.“* ·
*„To, co je malé, nemusí být slabé.“* · *„Ne jako trest“* (Jera) — vše `RUNAR_POPISY_RUN.md`. Hagalaz dokonce napřed jmenuje pocit
(*„první pocit může být jen: proč právě teď?“*) a pak řekne *„není trest“* — přesně to, co jsem v T05 nazval útěchou.

| # | co jsem udělal | co platilo | kde |
|---|---|---|---|
| 1 | „is not failure“ = útěcha (od 2026-12-05 opakovaně, dnes do pravidla T05 se vzorem pro stroj) | tvůj popis Isy dělá totéž | `docs/eval/2026-11-26-v4-sfery/podklady/kruh-rozbor.md` oddíly 2, 10, 12 · T05 (5dbe9fc) |
| 2 | odmítnuté příklady v T05 zapsány dřív, než jsi odpověděl na otázku 8 | otázka byla otevřená | T05 `rejected_examples` |
| 3 | dvě otázky za sebou = vada (VD39) | karta ✦ otázku dovoluje | `docs/audit/selhani/2026-12-02-174013-19d97179.json` |
| 4 | poučka ve skládačce Kenazu = riziko | „dodává něco do čtení“ (2026-12-04) | `docs/eval/2026-12-05-zakazy-audit/README.md` T10 |
| 5 | tvoje poznámky zapsané jako pravidla | „zase zapsal moje poznámky jako pravidlo“ | `kruh-rozbor.md` oddíl 11 |
| 6 | ✦ jen pro vyšší účty (H126) | ✦ pro každého (H183); u Standard a Premium se mění v Zrcadlo, které stojí místo ní (H188) | `kostra-v4-zdroje.json` H126, H183 |
| 7 | figura „X does not Y; it Z“ vedená jako tik | schválená, vadí jen opakování | `zakazy-audit` T1 |

Společná příčina: když něco jednou vadí, napíšu to obecně a dám tomu tvar, který stroj pozná. Tím se pravidlo rozšíří na místa, kde
nevadí, a nikdo to nepozná, dokud to nenarazí na tvůj text.

## 4. Jak definovat každé sporné místo (šablona)
Každé sporné pravidlo v `kostra/pravidla-textu.json` dostane tyto části (pole už většinou existují):
1. **co chrání** — jedna věta, proč pravidlo je (u T05: aby těžká runa nebyla lehčí, než je),
2. **funkce** — co věta dělá, když pravidlo porušuje (ne jak vypadá),
3. **test** — 2–4 otázky, na které jde odpovědět ano/ne,
4. **povolené z kánonu** — tvoje věty, které tvarem připomínají vadu, a přece platí (hlídají, abychom nepřehnali),
5. **zakázané** — příklady jen s tvým rozhodnutím (H…), ne s mým,
6. **vzory pro stroj** — jen jako žlutá „podívej se“, nikdy samy jako vada (CLAUDE.md §19.2).

## 5. Sporná místa, která šablonu potřebují
| pravidlo | sporná hranice | kde už jsme se spletli nebo hádali |
|---|---|---|
| T05 těžké runy | útěcha × co zůstane / čím to není | oddíly 2–3 |
| T02 tvrzení o člověku | tvrzení × obecná pravda × co dělají runy („already“, „remind“) | `zakazy-audit` T2 (owner: o runách povolit) |
| T03 pokyn a verdikt | pokyn × podmíněné pozorování × pozvání · verdikt × pointa | DECISIONS 2026-12-05 (10), (12) — pointa má příklady, pokyn ne |
| T07 klišé | klišé × prosté slovo (journey, cesta) | `zakazy-audit` T13 |
| T08 nikdy všechno | co zůstane otevřené × čtení bez konce | — |
| T09, T10 čas a vymyšlené životy | malý čin v přítomnosti × příběh | `docs/audit/selhani/2026-12-15-201500-5a1dff14.json` (opačný směr: pravidlo porušeno) |
| T11 technika | technika × slova, která regex chytí falešně („lift the latch“) | `zakazy-audit` T12 |
| — moralizování, poučka | poučka × pointa | `zakazy-audit` T10 |
| — definice runy | kde a jak smí stát | `zakazy-audit` T4 (owner: záleží kde a jak) |
| — horoskop × odpověď v oblasti | konkrétní dost × předpověď | owner 2026-10-23: „musime najit balanc“ |

## 6. Co jsem udělal hned (rozpor s kánonem se opravuje bez ptaní)
`kostra/pravidla-textu.json` T05: z výkladu pryč věta „popření je útěcha“; pryč vzory `is not failure…` a `not mourning`; pryč oba
odmítnuté příklady (otázka 8 byla otevřená). Do povoleného přidán tvůj kánon *„Hagalaz is not punishment“*, *„Isa need not mean an end“*.
Definice podle funkce (oddíl 1) do T05 nejde, dokud ji neschválíš.

## 7. Hranice
Rozbor jedné věty a jedné kontrastní; čtenáři v oddíle 2 jsou můj odhad, ne měření. Slepý čtenář s pěti postavami by změřil, jak věta
působí, ne jestli je útěcha. Soupis přehnaných míst je z knihy selhání, auditu zákazů a tohoto chatu, ne úplný.

## 8. Otázky na ownera
Vedené ve zprávě ownerovi 2026-12-17; odpovědi v oddíle 9.

## 9. Odpovědi ownera 2026-12-18 (H190) a co z nich plyne
**Bod 5 „ok“:** Hagalaz *„…not mourning the trail“* je útěcha → zapsáno do T05 mezi odmítnuté (H190).
**Bod 3:** hlavní vada věty Isy není útěcha, ale to, že **definuje runu tím, čím není**. Začít se má vždy tím, čím runa je. Test
útěchy ji pustil správně, ale nic jiného ji nezastavilo: tuhle vadu jsem neviděl.

### 9.1 Moje práce z 2026-12-17: silné a slabé stránky (bod 6)
**Silné:**
1. Příčina přehánění je nalezená správně: vadu jsem poznával podle tvaru a T05 tím odsoudilo i tvůj popis Hagalazu.
2. Odmítnuté věty zapsané před tvou odpovědí jsem vrátil.
3. Útěcha podle toho, co věta udělá s vahou runy, rozsoudila obě věty stejně jako ty dnes (Isa ne, Hagalaz ano). Jsou to ale jen 2 věty.

**Slabé:**
1. **Přehoupl jsem se na druhou stranu.** Protože zápor nebyl útěcha, prohlásil jsem ho za v pořádku a tvoje zápory zapsal do T05 jako
   povolené. Zápor vadu nese, jen jinou: definuje runu tím, čím není. Tvar nebyl špatný signál, patřil k jinému pravidlu.
2. Test čtyř otázek jsem zkusil na dvou větách. Jak by dopadl na ostatních větách, které jsi posoudil, nevím: nikde nejsou pohromadě
   (v `kostra/pravidla-textu.json` je dnes 5 odmítnutých vět celkem; ostatní verdikty leží v záznamech pokusů run, v bance obrazů a v rejstříku).
3. Tabulka čtenářů (oddíl 2) je můj odhad, ne měření.
4. Seznam sedmi přehnání (oddíl 3) je z knihy selhání a z chatu, ne úplný soupis.
5. Návrh „deset šablon, každou ti ukážu“ (oddíl 4) by tě zatížil desetkrát a kruh by běžel dál.

### 9.2 Jde to lépe? (bod 11) — ano
1. **Spor o runu se řeší v hesle, ne v pravidle.** Většina sporů je o tom, co runa má: řeka pod ledem, Jera v Ise, útěcha u těžké runy.
   Každé heslo dostane jeden čistý blok v tomhle pořadí: **Je** (zásady kladně) → **Není** (každé „není“ u zásady, kterou hlídá, a s runou,
   které to patří) → **Jeden silný obraz** (přesně z runy; co nese a co nikdy) → **Další příklady** (každý pro jiný význam).
   Heslo Isy má dnes totéž rozházené ve třech oddílech (2, 3, 8) a oddíl 8 začíná záporem (*„It does not have to mean an end“*). Proto
   se kolem toho krouží.
2. **Pravidla hlídá zkušební sada, ne tvoje paměť.** Všechny věty, které jsi posoudil (✅ i ❌ s H), na jednom místě; test každého
   pravidla musí pustit všechny schválené a chytit všechny odmítnuté. Co nesedí, najde stroj; tobě jdou jen věty, kde se test a tvůj
   soud rozejdou. Šablona z oddílu 4 zůstává jako tvar pravidla, ale nepotvrzuješ ji desetkrát.
3. **Nové pravidlo podle H190 (návrh znění):** *A text says what the rune is. A "not" may stand only after that, as a boundary.* Test
   podle funkce: škrtni z věty zápor; zůstane, čím runa je? Když ne, věta definuje runu záporem.
   - Gemini, Isa: škrtnu *is not failure* → zbude *Stillness on the surface … when the current still moves beneath* → co Isa je, neříká → vada.
   - Tvůj popis Isy: škrtnu *nemusí znamenat konec* → zbude *je to okamžik, kdy něco nemůže pokračovat dál, protože jeho čas ještě
     nepřišel* → projde.

### 9.3 Návrh: Isa — co je, co není, jeden obraz (EN, 🔶 neschváleno; po ano nahradí v hesle oddíly 2, 3 a 8)
**What Isa is**
1. Something stops, and keeps the state it was in at that moment. (M1)
2. Pushing harder changes nothing, or breaks the thing it meant to free. (M2)
3. The urge to act grows anyway. (M3)
4. When everything around has stopped, one thing is left in view. (M4)
5. It puts a question and does not answer it: change it, or leave it. (M5)

**What Isa is not** (each guards one line above)
| not | guards | belongs to |
|---|---|---|
| an end, a loss | 1 | — |
| something under way beneath, hidden progress | 1 | Jera |
| a pause that promises a restart | 1 | — |
| calm, peace, rest | 1 | — |
| a lack that presses | 2 | Nauthiz |
| holding still on purpose, able to let go | 2 | Tiwaz |
| patience as a virtue, a reward for waiting | 3, 4 | — |
| something hidden | 4 | Perth |

**One strong image: water held by ice** — three variants to test blind, one stays:
- A. A waterfall turned into a wall of ice: the fall is still there, in the shape of falling, and nothing falls. (1, 4; owner 👍, `isa.zkouseno.md` 13)
- B. A lake frozen over: all the water is still there under the ice, and none of it moves. (1; H190)
- C. Bubbles held in clear ice, in the line they were rising in. (1, 4; owner 👍, row 13)

The image never carries: a river or a current moving beneath (H190), a thaw, a crack that promises spring. A hole cut through the ice
to the water is what can happen when force comes: the pair **Isa + Uruz** (entry section 9), not Isa alone.

**Other examples, each for another meaning** (drafts to test blind, not approved)
- 2: a door that stuck, pulled a second time, harder (entry 5.2).
- 3: the answer lies with someone else, and someone walks to the gate again before it can have come.
- 4: when the wind drops, one sound is left: the drip from the roof.
- 5: a letter written and laid on the shelf by the door, neither sent nor torn up (entry 5.3).

### 9.4 Hranice
Nic z 9.3 není zapsané v hesle; obrazy a příklady jsou návrh bez slepého čtenáře. Zkušební sada zatím neexistuje, počet tvých verdiktů
v ní neznám. Jak řeku v H190 chápu (pod ledem smí být voda, která stojí, ne řeka, která teče a je slyšet), je otázka na ownera.

## 10. Odpovědi ownera 2026-12-19 (H194): škatulky, mlha, tvar hesla, zkušební sada
**Bod 13 „jezero ano, řeka ne“** a **„líbí se mi“ k obrazům A, B, C** → zapsáno: heslo Isy oddíl 6 (jeden silný obraz, 👍 H194),
záznam pokusů řádek 27.

### 10.1 Sloupec „patří runě“ (bod 4) — co řeší, co ne, kde omezuje
| | |
|---|---|
| co řeší | pisatel i kontrola hned vidí, že text sklouzl k jinému ději (slepí soudci táhli led s vodou k Laguzu a Jeře, záznam pokusů ř. 15) |
| co neřeší | věci jsou společné: led má Isa i Hagalaz (kroupy jsou led), vodu Isa, Laguz i Jera, světlo Kenaz, Sowilo i Dagaz. Škatulka „řeka patří Jeře“ nic neříká o tom, proč řeka do Isy nepatří |
| kde omezuje | zakázala by věc, ne děj: led pro Hagalaz, vodu pro Isu. Pisatel by se vyhýbal slovům místo toho, aby hlídal, co se ve větě děje |
| proč řeka ne a jezero ano | ne kvůli Jeře, ale protože řeka pod ledem teče (a je slyšet): děj odporuje M1 „zastaví se a drží stav“. Jezero pod ledem stojí: děj sedí. Rozhoduje popis, jak říkáš |
| lepší | řádky „není“ psát jako **děj**, bez věci a bez jména runy (*„something keeps moving on unseen“*, ne *„river“* ani *„Jera“*). Srovnání se sousedy zůstává jen v tabulce „Isa beside the runes it is mistaken for“, která už dnes srovnává děj, ne věci. Sloupec „belongs to“ z návrhu 9.3 škrtám |

### 10.2 Mlha v údolí (bod 6) pro M4 „když se zastaví všechno kolem, zbude na očích jedna věc“
- **Silné:** každý ji zná (Island zvlášť), je fyzická a vidět jde přesně ta chvíle, kdy se věc objeví. Není to led, takže splní tvé
  „další příklady pro další významy“.
- **Slabé:**
  1. Děj je **vyjasnění**: něco odejde a ukáže se, co bylo schované. M4 je **zastavení**: všechno ustane a jedna věc zbude.
  2. Objeví se dům, chata, most i cesta, tedy mnoho věcí místo jedné.
  3. „Až se vypaří, uvidíš“ slibuje, že jasno přijde. U těžké runy je to blízko útěše (slib lepšího konce).
- **Jde to lépe:** nech mlhu, ale otoč děj, ať stojí: *„Fog lies still over the valley, and only one roof stands out of it.“* (13 slov)
  Mlha se nehýbe, všechno pod ní zmizelo a zbyla jedna věc. Mlhu už máme jinde s jiným dějem: u Raidho se v ní ukáže další mohyla,
  až k ní člověk dojde (`knihovna/navrh-prepracovani.md` raidho-v2-03), a jako emoce *Foggy* (`emoce.md`). Stejná věc, tři děje — přesně
  tvůj bod 4: rozhoduje popis, ne věc. Jde do slepého čtení spolu s variantami M4 v záznamu pokusů (ř. 25, 28).

### 10.3 Platí tvar hesla pro všechny runy? (bod 12) — odpověď
1. **Tvar už existuje.** Pořadí „význam bez obrazů → slova (co znamenají a co ne) → sousední runy → obrazy“ je v postupu
   (`docs/postup-zivotni-runa.md` oddíl 9.1) a v Kenazu jako vzoru. Můj „nový tvar“ z 9.2 byl přeskládání téhož. Kdybych ho psal vedle,
   vznikla by druhá struktura (CLAUDE.md §18). Proto: žádný nový tvar, jen tři pravidla do postupu.
2. **„Je“ jako první** platí pro všech 25: každá runa má zásady M. Kenaz (M1–M7) i Isa (M1–M5) je mají kladně. Zápor stojí jen ve
   schválených definicích z 2026-12-14 (Isa 8.2, Tiwaz 8.1), viz 10.4.
3. **„Není“ jako děj u řádku, který hlídá** platí pro všech 25 (10.1).
4. **„Jeden silný obraz z vlastní věci runy“** platí přímo jen pro runy, jejichž klíčová slova v kódu (`v2/runar-runes.js`, pole `k`)
   jmenují věc ve světě. Je jich **14 z 25**: Fehu, Thurisaz, Raidho, Kenaz, Hagalaz, Isa, Jera, Eihwaz, Sowilo, Berkana, Ehwaz, Laguz,
   Ingwaz, Dagaz. **11** věc nemají: Uruz, Ansuz, Gebo, Wunjo, Nauthiz, Perth, Algiz, Tiwaz, Mannaz, Othila, Prázdná runa. Tam se silný
   obraz musí najít, jméno ho nedá. Tiwaz ukazuje, že to jde: šíp z tvaru runy a z Týra (8.1 ✅). U Prázdné runy nemá obraz z čeho vzejít;
   to je otevřené.
5. **Past:** věc runy je laciná a otřepaná (H156 „typická Isa, kterou píše každý“; T22 „not the old symbol in new paint“). Proto silný
   obraz = věc runy **při ději runy** (A: pád zastavený v podobě pádu), nikdy věc sama (T15). Jinak se z ledu stane zase kulisa.
6. **Rozpor opravený:** postup 10.2 tvrdil, že led pro Isu owner odmítl; od H190 a H194 je led jeden silný obraz → přepsáno.

### 10.4 Zkušební sada (bod 14) — zkoušeno
**Sada:** `sada.json` v tomhle labu: 24 vět s tvým verdiktem (Isa a Tiwaz ze schválených definic, Isa M1–M2, Gemini Isa, Gemini Hagalaz)
a 5 kontrolních vět, které nikdo nesoudil (jen aby bylo vidět, že test vůbec něco chytí). Dva slepí čtenáři (Sonnet, subagent, bez API),
každý s větami v jiném pořadí, testy A (útěcha, oddíl 1) a B (definice záporem, 9.2.3). Surové odpovědi: `vysledky-2026-12-19.md`.

| | útěcha (A) | definice záporem (B) |
|---|---|---|
| chytí, co jsi odmítl | Hagalaz *not mourning the trail*: 2 ze 2 | Gemini Isa *is not failure*: 1× vada, 1× nejisté |
| chytí kontrolní | tání, „cleared the way“, „no need to fear“: 3 ze 3 u obou | *Isa is not an end, not a loss…*: 2 ze 2 |
| shodí, co jsi schválil | **2 z 2 čtenářů:** Isa *It does not have to mean an end… its time has not come* (tvůj vlastní popis). 1 čtenář: *Stillness is not proof of an end*. Nejisté: 3–4 další | **oba:** *Not everything that has stopped is dead or lost* · *Stillness is not proof of an end* · *Tiwaz is not the story of someone who wins without consequence*. 1 čtenář: *Not everything that waits starts again by itself* · *A line that has to be shouted is not yet a line* |
| shoda čtenářů | 25 z 29 | 26 z 29 |

**Co z toho plyne:**
1. **Test útěchy do T05 nejde.** Chytí všechno, co má, ale shodí tvůj popis Isy: *„its time has not come“* čte jako slib, že čas přijde.
   Otázka 4 („slibuje konec?“) nerozliší „ještě ne“ od „bude líp“. Oprava: ta věta jde do testu jako dvojice se vzorem útěchy (postup agentů
   3.3) a sada se pustí znovu na jiných větách.
2. **Gemini Isa jako útěcha:** oba čtenáři v ní cítí slib v části *„the current still moves beneath“* (proud pod ledem jede dál). Ty jsi
   řekl, že útěcha není, a zároveň že řeka pod ledem ne. Obojí sedí: vada je v proudu, který jede dál, ne v záporu.
3. **Test záporu funguje, ale musí číst odstavec, ne větu.** Tiwaz *„is not the story…“* stojí v textu hned za příběhem o Týrově ruce;
   kladná část je před ním a věta je hranice. Čtenář ji viděl samotnou. Totéž *„A line that has to be shouted…“*, za kterou následuje,
   jak Tiwaz hranici kreslí.
4. **Test záporu našel, co je potřeba opravit:** schválené definice Isy 8.2 (*Not everything that has stopped is dead or lost* · *Not
   everything that waits starts again by itself* · *Stillness is not proof of an end*) jsou čisté zápory. Schválil jsi je 2026-12-14, před
   H190. Kladně už je říká M1 (*keeps the state it was in*) a 8.2 je pak navíc. Návrh: 8.2 z hesla vyřadit a nechat jen M1. Do záznamu
   pokusů jde s důvodem.
5. **Slabé místo sady:** v ní je **1 věta, kterou jsi odmítl kvůli útěše, proti 22 schváleným**. Postup agentů chce zhruba půl na půl.
   Tvoje verdikty jsou skoro vždy celkové („dobré“ / „špatné“), ne podle pravidla, takže do sady pro jedno pravidlo jich jde málo. Víc
   odmítnutých vět bez tebe nevznikne: vymyšlené by nebyly tvůj verdikt.
6. **Jde to lépe:** každý tvůj verdikt, který jmenuje pravidlo, jde do sady **v tu chvíli**, kdy ho zapisuju do rejstříku, ne až
   při zkoušce. Do T05 to uložím až s druhým během.

### 10.5 Hranice
2 čtenáři, 29 vět, jen EN, jen Isa, Tiwaz a Hagalaz; věty vytržené z odstavce (to zkreslilo test B). Sada je nevyvážená (10.4.5).
Nic z 10.2 a 10.3 není zkoušené na čtenáři. Do T05 ani do T23 jsem nic nepsal.

## 11. Odpovědi ownera 2026-12-19 (H196): mlha, Prázdná runa, „its time has not come“, „dead“
### 11.1 Mlha (bod 2)
Otočená verze *„Fog lies still over the valley, and only one roof stands out of it.“* zní lépe (👍 H196, záznam pokusů Isy ř. 28);
jedna věc může být i vrcholek hory: *„Fog lies still over the valley, and only a mountain top stands out of it.“* Střecha nese lidský
život, vrcholek je čistá příroda a na Islandu častý; slabé místo vrcholku: „hora nad mraky“ je pohlednice. Obě varianty jdou do sady M4.

### 11.2 Prázdná runa — obraz hledaný (bod 3)
**Kde jsem hledal:** tvůj popis (`RUNAR_POPISY_RUN.md` ř. 890–920) · banka v2 (`v2/runar-character.js` ř. 565–567, 616–618) · slepý test
v2 (komentář ř. 615: nebe bez znamení přiřazeno Prázdné runě 3 ze 3, druhá volba Perth) · knihovna V4 (pochválené: jen obměna slov
„black water“, ne obraz) · klíčová slova `k` v `v2/runar-runes.js`.
**Co se s Prázdnou runou děje (tvůj popis):** nemá znak · něco ještě nemá jméno · význam se teprve tvoří · kdo do prázdného místa vloží
odpověď příliš rychle, zakryje, co se teprve ukazuje · *„Stránka je otevřená. A tentokrát na ní není nic napsáno.“* · některé věci
nemohou přijít z runy, musí přijít z tvého života.
**Její vlastní věc:** v klíčových slovech žádnou nemá, ale má vlastní předmět: **prázdné místo, kam by se psalo**. Silný obraz tedy dal
tvůj popis sám: otevřená stránka, na které nic není.

| | obraz (EN, návrh) | význam | odkud |
|---|---|---|---|
| A — jeden silný | *In the mountain hut's guestbook, the next page lies open, and nothing is written on it.* | stránka je otevřená, nic na ní není | banka v2 (kniha hostů) + tvůj popis |
| B | *Someone looks up to read the weather, and the grey sky gives no sign.* | nehledat význam tam, kde zatím žádný není | banka v2, slepě 3 ze 3 Prázdná runa |
| C | *On the map, nothing is written beside the valley where its name should be.* | co ještě nemá jméno | banka v2 |
| D | chybí | odpověď vložená příliš rychle zakryje, co se ukazuje | nenašel jsem nic, co by to ukázalo bez návodu |

- **Silné:** A je tvůj vlastní obraz z popisu; každý ví, jak vypadá prázdná stránka; dělá přesně to, co runa (je otevřená, nic na ní není).
  B je jediný obraz Prázdné runy, který už prošel slepým přiřazením (3 ze 3).
- **Slabé:**
  1. „Prázdná stránka“ je oblíbené klišé seberozvoje („your story is unwritten“, „write your own chapter“). Text ji proto nikdy nesmí vyzvat
     k psaní (T03, T07); stránka zůstane prázdná.
  2. U B čtenář přiřadil jako druhou runu Perth: hranice „nic tam není“ × „je to skryté“ je tenká.
  3. Pro D obraz nemám.
  4. Obraz, ve kterém věc jen stojí, sklouzne k Ise (`kostra/cteni-v2.md`, Image: *„must act, not stand, or it slides to Isa“*). A i B
     proto potřebují čin (někdo listuje a dojde ke stránce, někdo vzhlédne), jinak čtenář uslyší Isu.
  5. Prázdná runa je moderní přídavek k futharku (Gemini: Ralph Blum, 1982; `konzultace/zdroj-gemini-odpoved-1.md` ř. 31, v našich
     zdrojích neověřeno). Obraz proto nesmí nést mýtus (Ódin, osud), jen prázdné místo.
- **Jde to lépe:** A, B a C dát slepému čtenáři k přiřazení mezi Prázdnou runu, Perth, Isu a Dagaz (jako u nebe 3 ze 3). Co se splete,
  vypadne. Pro D hledat dál v tom, co lidé dělají s prázdným místem (zaplní ho dřív, než se podívají).

### 11.3 Kam patří *„its time has not come“* (otázka 16)
Věta je ve schválených definicích Isy 8.1 (*It does not have to mean an end. It is the moment when something cannot go further, because
its time has not come.*). Definice jsou zdroj pro všechny vrstvy, **samy se nečtou** (heslo, nadpis oddílu 8).
| část čtení | patří tam? | proč |
|---|---|---|
| obraz (věta 1) | ne | kamera „čas, který nepřišel“ nenatočí; obraz ukazuje děj (T15, T23) |
| věta 2, runa v ději | ne | runa se tu jmenuje v ději, bez slovníkové definice (karta single, H127) |
| věty 3 a 4 | ne | 3 zůstává v ději; 4 je otevřená otázka, tahle věta by ji zavřela odpovědí |
| ✦ / Zrcadlo | ne | samotné „ještě ne“ u těžké runy čtou oba slepí čtenáři jako slib (10.4); bez zbytku popisu ho nic nevyváží |
| statický text o runě (heslo, portrét životní runy, text v Kolekci) | ano | stojí tam s celým popisem; váhu drží M5 „změnit, nebo nechat“ a M2 |

**Závěr:** patří do hesla jako význam a do statických textů o runě, ne do obrazu ani do vět čtení. Pro test útěchy to znamená: v hesle a
statickém textu tvůj popis platí (T05 to už povoluje: *„it is not an end where the owner's description says so“*); ve větách čtení se
samotné „ještě ne“ u těžké runy hlásí žlutě. Na rozhodnutí od tebe to nečeká.
**Slabé místo:** portrét životní runy si člověk čte o sobě a napořád; i tam by samotné „ještě ne“ mohlo znít jako slib. Proto ani tam
bez M5 vedle.

### 11.4 Isa 8.2 a „dead“ (bod 5)
Schválené definice Isy 8.2 *„Not everything that has stopped is dead or lost. · Not everything that waits starts again by itself. ·
Stillness is not proof of an end.“* jsou tři čisté zápory (10.4); *dead* je podle tebe navíc příliš expresivní. Totéž kladně říká M1:
*„It stops, and stays as it was … it keeps the state it was in at that moment.“* Návrh: 8.2 z hesla vyřadit, do záznamu pokusů s důvodem.

