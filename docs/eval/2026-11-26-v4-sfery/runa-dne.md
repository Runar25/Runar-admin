# Runa dne ve V4 — pracovní záznam (od 2026-11-26)

**Platná pravidla runy dne jsou v [kostra-v4.md](kostra-v4.md) oddíl 2.** Kruh runa dne → čtení → ✦ (owner + Gemini 2026-12-05):
[kruh-rozbor.md](kruh-rozbor.md). Tenhle soubor je pracovní záznam: rozhodnutí v pořadí, jak přišla,
návrhy vět od Gemini a jejich kontrola.

**Vlastní jen:** obsah runy dne podle V4 (sféry, režimy obrazu, návrhy od Gemini a jejich kontrolu). Knihovnu v produkci vlastní CODE-tune
(`supabase/functions/_shared/runa_dne_knihovna.mjs`, DECISIONS 2026-11-17 (1)); dřívější lab runy dne `docs/eval/2026-11-14-runa-dne/`.
Rozhovor ownera s Gemini o runě dne přeposílá CODE-tune (owner 2026-11-26: *„zatím ti sem budu vkládat, co řešíme kolem denní runy s Gemini.
Budeš to předávat Code V4“*).

## 1. Rozhodnutí ownera
- **2026-11-26:** *„vidím to tak, že Land a Craft by pro nás měly být směry, kudy se vydat“* → režimy obrazu **Land** (islandská příroda) a
  **Craft** (práce rukou); **Current** (město, technologie) zatím ne. Varianty runy dne = sféra × režim (otázka CODE-tune 16, owner potvrdil
  vlastním slovem Land + Craft).
- ⚠️ **2026-12-06 přebilo řádek níž: runa dne není obraz** — je to věta jako myšlenka ✦, z napětí sféry (kostra H77, D 2026-12-06 (8)). Oddíly 3–10 tuhle
  změnu neznají.
- **2026-11-26 (přes CODE-tune, otázka 13):** *„obraz i význam v jedné větě“* → věta runy dne není čistý obraz; nese obraz i význam a je kratší.
  Důvod otázky: věta stojí sama a nic pod ní význam nevysvětlí (hlášení af3970a4, Sowilo: *„obraz je v pohodě, ale … hůř chápe, co má
  znázorňovat“*); vzor d1dce7ef. Věty Gemini v oddílu 3 a 4b (čistý obraz, 19–20 slov) proto v té podobě neprojdou.
- **2026-11-26 (9):** *„sorry. změna. bude to řešit V4. všechno.“* → věty runy dne (návrhy, překryv s jinými runami, IS od základu, fakta)
  navrhuje a kontroluje lab V4; CODE-tune přeposílá rozhovor s Gemini a hotové věty nasadí do knihovny. (8) neplatí.
- **2026-11-26 (10):** *„začneme 3. osobou“* → věty runy dne ve třetí osobě (varianty s „you/today“ zatím ne). Kenaz **bez** sféry
  vředu / horečky (*„obojí mi zní divně“*).
- ~~Otevřené — sféry jako jediný zdroj významů runy dne~~ (otázka CODE-tune 15). **Rozhodnuto 2026-12-05** vlastním slovem ownera: věta runy
  dne je destilát jedné sféry, 10–16 slov, proklik otevře hned čtení té sféry (kostra H67, H68; [kruh-rozbor.md](kruh-rozbor.md)).
- **Dřívější, platí dál:** knihovna bez API, varianty se člověku neopakují (DECISIONS 2026-11-17 (1)); jedna kratší věta (BACKLOG 18,
  owner 2026-11-21). Další body, jak je předal CODE-tune (neověřeno v DECISIONS): „you/today“ není nutné, zkusí se s ním i bez něj; víc
  moderních významů, u některé runy víc, u jiné míň; variant víc, než se použije, ale musí sedět.

## 2. Craft předefinovaný (Gemini, po PDF)
V PDF byl Craft „ocel, beton, ložisko, akustika“. Teď: **kovářská výheň, dřevo, vlna, nůž, loď, provaz** — tradiční materiál a práce rukou.
Moderní význam nese situace nebo princip ve větě, ne moderní rekvizita.

## 3. Návrh Gemini: Kenaz, režim Land (EN, třetí osoba), doslova
| sféra | věta |
|---|---|
| Insight & Clarity | A fresh crack in the black lava crust reveals the bright orange glow that has been moving underneath all along. |
| Craft & Shaping | Where glacial meltwater meets a hot lava flow, steam rises and raw stone is quenched into jagged obsidian. |
| Drive & Friction | Deep beneath a quiet moss field, water heated by the earth builds pressure until the geyser breaks the surface. |
| Fever & Exposure | Sulfur steam rising from a bare hillside warms the cold air, yet burns the hand that reaches too close to the vent. |

IS podle Gemini psát od základu (slova *hraun, sprunga, hver, hrafntinna*), ne překládat — souhlasí s §2.

## 4. Kontrola (neměřeno nástrojem, jen čtení; a–d od CODE-tune, e–f V4)
- a) Šablona „X does not Y; it simply Z“ v PDF (všechny tři ukázky Kenaz Insight) — ve stovkách variant tik; hlídat strojem.
  ⚠️ Od 2026-12-05 figura povolená (kostra H74) — vadí opakování téže stavby a útěcha u těžké runy, ne figura sama.
- b) Kenaz Insight je zase světlo (žhnoucí láva). Owner světlo a oheň všude odmítl (*„skoro všude je světlo, fire, lamp, nelíbí se mi to“*).
- c) Sféry Gemini nikdo neověřil proti jiným runám: Drive & Friction × Uruz / Nauthiz, Fever × Hagalaz / Nauthiz. Owner chce překryv
  *„pořádně zkontrolovat“*.
- d) Craft & Shaping (obsidián) = střet ohně a ledu → může sedět i na Hagalaz nebo Isa.
- e) Drive & Friction (gejzír, tlak pod povrchem) se blíží Perth („skryté vychází na světlo“) — totéž ověřit.
- f) Přírodní fakta (obsidián z lávy zchlazené vodou, gejzír pod mechovým polem) doložit, než půjdou do knihovny (poučení P01).
- g) Měřítko: slepí soudci CODE-tune s podstatou run z `RUNAR_POPISY_RUN.md` zamítnou každý význam, který v ownerově popisu runy nestojí.
  Sféra, která popis rozšiřuje, potřebuje ownerovo slovo dřív, než ji soudci budou posuzovat — jinak propadne vždy.

## 4b. Gemini, odpověď 2 na kontrolu e–f (přeposlal CODE-tune 2026-11-26, owner bez komentáře)
**Gemini k e):** gejzír má v sobě čekání na skrytý okamžik výstřelu — to je podle něj čistě Perth; Kenaz je kontinuální žár a tření, které si
razí cestu nebo taví odpor. → Gemini výhradu e) přijal, gejzír u Kenaz nahradil.

**Gemini k f) — tvrzení, ne zdroj:** obsidián (*hrafntinna*) vzniká rychlým ochlazením ryolitové lávy při styku s vodou nebo ledem, u čedičové
lávy spíš sklovitá kůra nebo hyaloklastit; žár proti ledu pod ledovci (Katla, Grímsvötn); fumaroly (Námafjall / Hverir) mají u ústí kolem
100 °C i víc. **Stav: neověřeno** — jiný model není zdroj.

**Opravené věty Kenaz Land (doslova):**
| sféra | věta | změna |
|---|---|---|
| Insight & Clarity | A fresh crack in the black lava crust reveals the bright orange glow that has been moving underneath all along. | beze změny (Gemini: Krafla, Fagradalsfjall) |
| Craft & Shaping | Where glacial meltwater meets advancing lava, clouds of steam rise as molten rock cools into sharp, glassy stone. | obsidián → „glassy stone“ |
| Drive & Friction | Magma forcing its way upward through solid basalt melts the rock along its edges until a new fissure opens at the surface. | gejzír → trhlinová erupce |
| Fever & Exposure | Steam rising from a sulfur vent warms the freezing air around it, yet scalds any bare skin that comes too close. | „burns the hand“ → „scalds bare skin“ |

Gemini nabízí stejně Isa, Uruz, Ansuz a ptá se na přesné názvy sfér V4 pro ně — názvy sfér owner zatím neurčil.

**Kontrola odpovědi 2 (neměřeno, jen čtení):**
- h) *(CODE-tune)* Drive & Friction: magmatická žíla se podle CODE-tune šíří hlavně lámáním horniny tlakem, tavení stěn je vedlejší →
  „melts the rock along its edges“ doložit. Průnik na povrch se může krýt s Hagalaz (rozbíjející síla) nebo Thurisaz (síla, která prorazí).
- i) *(CODE-tune)* výhrada b) nevyřešená: Insight zůstal žár a světlo.
- j) *(CODE-tune)* Craft & Shaping je dál příroda, ne lidská ruka; řemeslo patří do režimu Craft — název sféry a režim se pletou.
- k) *(CODE-tune)* tři ze čtyř vět jsou láva nebo magma → kulisa se opakuje. *(V4)* Proti ownerovu „rozmanitost je nutná“ a proti
  měřítku 4M3 (sféry téže runy se mají rozlišit): čtyři sféry v jedné kulise se slejí.
- l) *(CODE-tune)* všechny čtyři věty jsou čistý obraz bez významu, 19–20 slov. Ownerův vzor runy dne (hlášení d1dce7ef, 2026-11-21) je kratší
  věta s významem: *„Something unexpected may reveal what was never as firmly in place as it seemed.“* → rozhodnuto (7): obraz i význam
  v jedné kratší větě.
- m) *(V4)* Kenaz Fever & Exposure stojí dál na tvrzení „Kenaz = horečka / vřed“ bez zdroje (zasady-pusobeni oddíl 4, pro-gemini-1 otázka 6).
  ⚠️ Oprava 2026-11-26: zdroj není měřítko (paměť `vyznamy-run-historie-jen-zdroj`); sféru *kaun* schvaluje owner — [odpoved-1-rozbor.md](konzultace/odpoved-1-rozbor.md) 1.1.

## 6. Návrh Gemini „Architektura a pravidla tvorby: Denní runa“ (vložil owner 2026-11-26) — rozbor
Doslova: [zdroj-gemini-runa-dne-architektura.md](konzultace/zdroj-gemini-runa-dne-architektura.md). Neměřeno, jen proti zapsaným rozhodnutím.

**Sedí:** oddělení denní karty (jedna věta) od hlubší vrstvy · Land priorita 1, Craft 2, Current odložen (DECISIONS (6)) · nezaměnitelnost
runy · zákaz „does not … it simply“ (od 2026-12-05 neplatí, H74) · islandština psaná islandsky a ověřená (§2) · výrobní postup Land → Craft → kontrola záměny → IS.

**Nesedí:**
1. **„Ověřený pilotní vzorek KENAZ“ ověřený není.** Jsou to beze změny věty z odpovědi 2 (oddíl 4b): fakta jen od Gemini (h), Craft & Shaping
   je střet lávy a ledu, který Gemini sám v odpovědi 1 (3.6) přiřadil Hagalazu, tři ze čtyř vět jsou láva (k), islandská verze chybí.
2. **Proti rozhodnutí (7)** (obraz i význam v jedné kratší větě): všechny čtyři věty jsou čistý obraz o 19–20 slovech. Pravidla v oddílu 3
   význam ve větě vůbec nežádají.
3. **Proti ownerovým vzorům** (BACKLOG čtení 18, 2026-11-21): *„Something unexpected may reveal what was never as firmly in place as it seemed.“*
   · Berkana *„Today, pay attention to something small that is quietly beginning to take shape.“* · Ansuz *„A few words, spoken or heard, may
   stay with you longer than you expect.“* Dva ze tří mají „you“ nebo „Today“. Pravidla 2 a 3 („třetí osoba“, ne „Today notice…“) by vzory
   ownera vyřadila. Podle CODE-tune owner chtěl zkusit varianty **s „you/today“ i bez** — to je otevřené, ne zakázané.
4. **Sféry jako jediný zdroj významů (2A)** — to owner nepotvrdil (oddíl 1). A sféry Kenaz (vč. Fever & Exposure) owner neschválil.
5. **Kolekce run jako studijní vrstva se sférami (oddíl 1.2)** je změna Kolekce: dnes nese ownerův text runy (`coll_rune`) a popis tvaru.
   To je samostatné rozhodnutí, ne součást runy dne.
6. Drobné: oddíl 3 slibuje „pět pravidel“ a vypisuje šest; jméno runy Perth je v návrhu psané jinak než v kódu.

## 7. Kolo 3 (2026-11-27)
Gemini poslal věty Kenaz Land pro Clear Sight, Shaping a Kindling: 15 slov, třetí osoba, tři kulisy — ale zase čistý obraz bez významu
(proti (7)). Rozbor a ukázka věty podle (7): [odpoved-3-rozbor.md](konzultace/odpoved-3-rozbor.md) oddíl 4.

## 5. Další krok
Sféry Kenaz projít na překryv s ostatními 24 runami (slepý soudce: věta + seznam run, kolikrát trefí Kenaz) — měřítko 4M1 v
[kostra-v4.md](kostra-v4.md). Bez API, v session.

## 8. Návrh runy dne pro 25 run (CODE-tune 2026-12-05, c44669a) — kontrola labu V4 (2026-12-06)
Návrh: [../2026-12-05-runa-dne-25/navrh.md](../2026-12-05-runa-dne-25/navrh.md) (owner v session Tune: *„zatím návrh 25 run pro denní runu, tak
jak to má být podle V4“*). Podklad, ne schválené. Kontrola proti kostře oddíl 2 (runa dne = destilát sféry, 10–16 slov, 3. osoba, obraz i
význam) a jádru 4J (stroj `kontrola_tvaru.py` + čtení labu, bez soudce):
1. **Délka a osoba:** 25 × 14–16 slov, všechny ve 3. osobě, žádné „you“. Oblíbená slova modelu (*beneath, still, thin, while*) nikde.
2. **Červená stroje:** Jera *„… weeded back in June“* — přesný čas (výjimka platí jen pro slovo, které runu nese — u Jery nese čas mezi péčí a sklizní, rozhodne owner, oddíl 9); tutéž vadu měl obraz Hagalazu „in June“ (t0/README.md).
3. **Figura popření:** 3 z 25 — Eihwaz *„its strength is to stand, not break through“*, Sowilo *„no direction, only where…“*,
   Ingwaz *„a circle closed, not a loss“* (do 2026-12-06 tu lab psal „utěšuje“ — omyl: je to ownerův popis Ingwazu *„ne jako ztráta, ale jako dokončení kruhu“*, oddíl 9). Do 2026-12-06 tu stálo „5 z 25“ — lab počítal i samotné popření (Wunjo, Ansuz),
   které figurou není (popření + oprava). Zarážka v `scripts/verify_obrazy_navrh.js` (nejvýš 1 z 10) by sadu zastavila: 3 > 2.
4. **Útěcha u těžkých run (4J5):** Isa *„the ice lets go in its own time“* — „není to konec“ z ownerova popisu Isy, podle T3 smí; Hagalaz,
   Nauthiz, Thurisaz, Perth, Tiwaz bez útěchy.
5. **Kruh nedrží u 21 run:** runa dne má vést do čtení **téže sféry** (H68), ale vrstvy a sféry v knihovně mají jen Hagalaz, Isa, Raidho,
   Gebo (+ Kenaz v produkci). U ostatních 20 run je sféra návrh z jedné ownerovy věty, bez vrstev a obrazu — proklik by neměl kam vést.
   Napřed sféry 25 run (otevřené 15b, 37), pak destiláty.
6. **Postavy bez uvedení:** Sowilo *„the walker“* — kdo? (soudce čtení u chaty hlásil totéž).

## 9. Hodnocení Gemini (owner vložil 2026-12-06) — ověřeno proti ownerovým popisům run a kostře
Doslova: [konzultace/zdroj-gemini-runa-dne-25-2026-12-06.md](konzultace/zdroj-gemini-runa-dne-25-2026-12-06.md). Gemini neviděl ownerovy popisy run
ani kostru, takže tři z jeho čtyř oprav míří proti ownerovým vlastním slovům.
| Gemini | ověření | závěr |
|---|---|---|
| 1. „Dovysvětlování“ v druhé půlce: Thurisaz *„between impulse and blow…“*, Wunjo *„joy does not wait for the summit“*, Ingwaz *„not a loss“* — nechat jen obraz | runa dne má podle ownerova rozhodnutí nést **obraz i význam v jedné větě** (kostra H7); všechny tři druhé půlky jsou ownerovy popisy run: Thurisaz *„okamžik mezi impulsem a činem“*, Wunjo *„radost nemusí být odměnou … může existovat uprostřed cesty“*, Ingwaz *„ne jako ztráta, ale jako dokončení kruhu“* | neplatí jako vada; u Wunja zůstává otázka vkusu (zní jako citát z pohlednice?) — rozhodne owner |
| 2. Isa *„the ice lets go in its own time“* = slib, porušuje 4J5 | ownerův popis Isy: *„nemusí znamenat konec … protože ještě nenastal jeho čas“*; owner 2026-12-05 (T3): útěcha ne, „není to konec“ z popisu ano (jádro 4J5) | neplatí |
| 3. Sjednotit rod (he/she), případně „the walker“ | kostra: třetí osoba (H7) — he i she jsou třetí osoba, islandština rod potřebuje vždy; neuvedený „the walker“ je naopak známá vada (chata, soudce čtení) | neplatí; Sowilo *„the walker“* je jediné místo k opravě |
| 4. Slepý soudce na záměnu (Ansuz × Kenaz, Algiz × Laguz, Perth × Laguz) | owner 2026-11-28: záměna s jinou runou není vada, člověk ví, jakou runu táhl (D 2026-11-28 (1), kostra H32) | soudce na záměnu se nepouští; měří se, jestli věta nese význam své runy |
| Jera A | kontrola tvaru hlásí přesný čas „in June“; výjimka platí pro slovo, které runu nese — u Jery je čas mezi pletím a sklizní právě to, co runa znamená | rozhodne owner |
**Co Gemini nezmínil:** kruh (runa dne → čtení téže sféry) u 20 run nedrží, protože jejich sféry nemají vrstvy ani obraz (oddíl 8 bod 5).
**Owner 2026-12-06 k oddílu 9:** Wunjo zůstává celé (*„mně se to líbí … vyvolá to v něm otázku, na kterou si může krásně sám najít odpověď …
má tahle věta ve skutečnosti více variant, jak ji chápat. takže dokonalé“* — zapsáno v knihovna/pochvalene-obrazy.json; owner citoval „summer“,
věta má „summit“ — ověřit). Jera *„back in June“* smí — čas mezi pletím a sklizní runu nese (výjimka RUNAR_DESIGN „Délka a tvar obrazu“ 3).

## 10. Proč Wunjo funguje — rozbor labu (2026-12-06), aby se to neztratilo
Věta: *„Halfway up, they share the coffee and laugh; joy does not wait for the summit.“* Owner: *„vyvolá to v něm otázku, na kterou si může
krásně sám najít odpověď, jelikož si ji bude hledat v sobě na základě vlastních zkušeností … má tahle věta ve skutečnosti více variant, jak
ji chápat“*; owner o tom: *„je to core našeho Rúnara. jeho sdělení“*.
**Co v ní je (lab):**
1. **Obraz, který zná skoro každý** — přestávka na výšlapu, káva, smích (vzor prostředí výšlap + malá sdílená chvíle). Nese čtyři kusy
   ownerova popisu Wunja naráz: *„radost, která se může sdílet“* (share), *„smích u stolu“* (laugh), *„uprostřed cesty“* (halfway up),
   *„nemusí být odměnou za to, že je všechno hotové“* (does not wait for the summit).
2. **Pravda o světě, ne o čtenáři.** Druhá půlka říká něco o radosti, ne o člověku (4J2), a nic mu neradí (4J3). Přesto se ho dotkne,
   protože **popírá přesvědčení, které možná nosí** — že radost přijde až po cíli. Ten střet si člověk musí vyřešit v sobě: *„a já?“*.
   Tím se čtení děje v něm, ne na obrazovce — zrcadlo, ne orákulum.
3. **Víc pravdivých čtení najednou:** radost je k mání už teď · radost není odměna za výkon · radost nepočká — kdo ji odkládá na vrchol,
   mine ji. Každé sedí na Wunjo a každý člověk si vezme to, které se ho týká.
4. **Abstraktní půlka stojí na slově z obrazu** (*summit* ← *halfway up*), takže myšlenka nevisí ve vzduchu (stopa hmoty).
5. **Figura popření tu pracuje správně** (H74): „does not wait“ nepopírá obraz, popírá běžný předpoklad čtenáře.
6. **„Does not wait“ dává radosti vlastní vůli** — ona nečeká na nás; to je to svěží místo věty.
**Zkouška, kterou z toho lab čte (návrh, owner nepotvrdil):** (a) dá se věta vztáhnout na sebe, aniž by o čtenáři něco tvrdila? · (b) posune
nebo popře přesvědčení, které člověk běžně má? · (c) jde číst aspoň dvěma způsoby, které oba sedí na runu? · (d) myšlenka stojí na slově
z obrazu?
**Kritický pohled labu:**
- **Blízko klišé „cesta je cíl“** — sdělení je stejné; větu zachraňuje konkrétní káva se smíchem a „joy does not wait“. Bez obrazu by to byl
  plakát.
- **Chybí napětí před radostí.** Ownerův Wunjo: *„okamžik, který si všimneš právě proto, že přijde po napětí“*. „Halfway up“ námahu jen
  naznačí. Varianta (16 slov): *„Breathless halfway up, they share the coffee and laugh; joy does not wait for the summit.“* — „breathless“
  dá tělesnou námahu, po které smích přijde. Neověřeno, IS zatím ne.
- **„Summer“ místo „summit“:** owner četl „léto“ a našel v tom čekání na lepší časy — na Islandu silné. Roční období jsou ale teď stranou
  (kostra H38) a obraz je výšlap, proto „summit“; „summer“ jako možná další věta Wunja, až se období vrátí.
**Owner 2026-12-06:** *„moje chyba, já to špatně přečetl. na summit to taky sedí. a co si tedy myslíš o té verzi se summer?“* — lab:
„summer“ do obrazu výšlapu nesedí (myšlenka by nestála na slově z obrazu, zkouška d). Sedí do **zimního** obrazu jako druhá věta Wunja
(kruh počítá se 2–3 destiláty na sféru): *„In the long dark they share the coffee and laugh; joy does not wait for summer.“* (16 slov) ·
IS *„Í skammdeginu drekka þau kaffi og hlæja; gleðin bíður ekki eftir sumrinu.“* — Greynir OK, korpus «í skammdeginu» 2542, «eftir sumrinu»
467, «bíður ekki eftir» 189. Silnější než summit v tom, že čekání na lepší časy zná každý (ne každý má „vrchol“), a islandská tma je
přesně ta chvíle. Riziko: věta patří do zimy — zobrazit ji v červenci by drhlo; roční období jsou teď stranou (H38), rozhodne owner.
**Owner 2026-12-06 k zimní větě (směr):** *„klidně. zní to jako dobrý směr“* — „summit“ celý rok, „summer“ jako zimní věta téže sféry. Nasadit
ji půjde, až se rozhodne, jak appka pozná období (H38). Víc než ta věta ownera zajímá její princip pro další runy →
[tichy-predpoklad.md](tichy-predpoklad.md).

## 11. Runa dne z napětí sféry — Kenaz (lab, 2026-12-06; EN, návrh)
**Owner k větám (2026-12-06):** B *„zní dobře“* · H *„výborné“* · G *„nevím, možná“* (čtení téhož ohně právě kritizoval — zdroje si odporovaly, kenaz-vety-navrh oddíl 5). Celý kruh
na zrnku: *„zatím asi to nejlepší, co jsi dnes ukázal. myslím, že to vystihuje podstatu. ale je to jen jedna runa“*.

Owner: runa dne je *„podobná jako myšlenka, ale navázaná na sféry, třeba jejich napětí“* (H77). Napětí sfér Kenazu jsou zapsaná a běží v testu
([../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) oddíl 3), takže se nic nevymýšlí:
| sféra | napětí (zapsané) | runa dne | co v ní jde najít |
|---|---|---|---|
| B pravá velikost věcí | velikost věci × velikost, kterou jí dá to, že se nikdo nepodívá | *In the dark, a thing is free to be any size.* (11) | strach, který roste · nápad, kterému nikdo nestanovil meze · věc, která je ve skutečnosti malá |
| G oheň svolá lidi | sejít se u tepla × udržet ho | *The fire everyone gathers at is the easiest one to leave unfed.* (12) | společné teplo · každý spoléhá na druhé · kdo vlastně přikládá |
| H světlo předané dál | dát světlo × bát se, že ubude | *What does a light lose when another is lit from it?* (11) | štědrost beze ztráty · strach, že se člověk rozdá |
U H je to ownerem pochválená otázka (*„je to hluboká otázka … tohle je potřeba v člověku vyvolat“*, kenaz-skladacka.md 3b).

**Kruh na sféře B** (obraz věty 1 má novější návrh s otevřeným začátkem, kenaz-vety-navrh oddíl 5)**:** runa dne *In the dark, a thing is free to be any size.* → proklik → věta 1 je obraz z banky *At the top you shake out a grain of sand that
felt like a stone.* → věta 3 dostane lidskou situaci jako zdroj: *Telling oneself it can be borne is easier than stopping to look.* → ✦ *Looking is lighter than
carrying.* Ráno tedy postřeh o tmě, ve čtení situace, za kterou se skrýval, na konci jeho hlubší verze. Žádná z vět neopakuje jinou.
- **Věta 3:** dnešní zdroj B nese úlevu místo stínu (kruh-rozbor oddíl 9 bod 4, známá vada). „To ještě vydržím“ je ownerovo (O5). Produkce se nemění, dokud
  to owner neschválí.
- **Řádek Kenazu v tabulce Gemini** (uhýbání před trhlinou · nasvícení · přímý pohled) popisuje to, co už nesou sféry A, B a S1, a na konci S2. Nové v něm není
  nic; sféry E, G a H v něm chybí. Jeden řádek na celou runu je málo — napětí patří sféře.
- **Hranice:** bez islandštiny, bez korpusu, soudce neběžel; posoudí owner.
