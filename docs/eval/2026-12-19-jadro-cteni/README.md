# Jádro: jak se staví čtení — rozbor, z čeho se dnes čerpá, a návrh jednoho místa

**Stav labu:** otevřeno — čeká na ownera (otázky ve zprávě 2026-12-19). Platné bude jen to, co owner schválí, a to se přesune jako řádky do `kostra/pravidla-textu.json`.
**Vlastní jen:** rozbor 2026-12-19 (kde je co zapsané, co si odporuje, proč se to děje) a návrh jádra. Pravidla sama tu nejsou: platí řádky T01–T25.

## 0. Zadání (owner 2026-12-19, doslova)
- *„takhle budeme pokracovat se vsim co je potreba pro stavbu vykladu. chapes co chci? chci kompletni analyzu co ma pod tyhle pravidla byt. bude to hodne hledani. najdi silne a slabe straky. navvrhni reseni. pujde to jsete lepe?“*
- *„je to porad ladeni z ceho vlastne brat data. porad dokola. ja tohle chci mit uzavrene … klicove veci z ktereych mame cerpat jsou rozhazene, maji jine zneni, byjou se starsi verze s novymi … aby jsme uz konecne meli jadro ktere bude rikat jak to ame delat.“*
- (H191) *„mam byt jedno misto ktere vezme ty definice a udela z jich jenu a porad dokaze ukazat na to z ceho to vniklo.“*

**Owner chce, abych** pro všechno, z čeho se staví čtení (obraz, čtyři věty, ✦, Zrcadlo, Lucerna, otázka, runa dne), udělal totéž, co 2026-12-19 vzniklo pro obraz: jedno místo, kde každé pravidlo stojí jednou, s tím, z čeho vzniklo; a vyřešil, proč se pořád dokola ladí, odkud brát data.

## 1. Jak se hledalo (hranice)
Tři čtecí pomocníci, každý jednu oblast (čtyři věty čtení · vrstvy pod čtením · odkud se čerpá a verze), bez placených volání; nálezy, na kterých
návrh stojí, jsem ověřil sám (balík zdrojů pro single Kenaz hlásí „nothing missing“ a věty 3 a 4 dává jen jako „Not a source“; balík pro obraz Isy hlásí
MISSING APPROVED SOURCE; postup obrazu se v řádku 1 nazývá jediným místem postupu a v oddílu 5 posílá postup jinam). Ostatní čísla řádků jsou z jejich výpisů.
Laby a rozhovory s Gemini jsou prohledané přes `docs/` a `memory/`; produkční prompt ve `v2/` jen tam, kde na něj docy ukazují.

## 2. Co se našlo (počty)
| oblast | pravidel | zapsaných na víc místech | kde si znění odporují | jen v labu nebo u Gemini, do karty nedošlo |
|---|---|---|---|---|
| obraz (dnes řádky T14–T25) | 12 | všech 12 (2–6 míst) | 4 vlastníci téhož (postup-obraz, system-obrazu, RUNAR_DESIGN, pravidla-textu) | tři návrhy a výběr (encyklopedie 13.4) |
| čtyři věty čtení | 12 | 9 | 5 (viz 3.1–3.5) | 9 (stín runy ve větě 3, žádné dvě věty o téže myšlence, těžiště podle povahy runy…) |
| ✦, Zrcadlo, Lucerna 1 a 2 | 20 | 14 | 8 | 13 |
| otázka (věta 4 a vrstvy) | 7 | 6 | 3 | 3 (reflexivní × sugestivní, zpětné ohýbání, řetěz otázek) |
| runa dne · návrat | 10 | 7 | 2 | 3 |

**Kolik čte pisatel dnes:** balík pro jedno čtení = 337 řádků z 6 souborů, které dál ukazují na ~40 dokumentů; pro jeden obraz 293 řádků a ~33 dokumentů.
Postup obrazu, který je v obou balících, posílá k ~15 dalším souborům, mezi nimi do labů a k českým popisům run, které rozcestník jako zdroj zakazuje.

## 3. Rozpory, kde obě znění dnes platí (k rozhodnutí nebo k označení ⛔)
1. **Cena ve větě 3:** karta Rúnar a vzor zrnka „každý střet něco stojí“ ✅ × karta single *„A cost may be visible, it is not a condition“*.
2. **Definiční věta runy:** karta Rúnar „a clean defining sentence“ a paměť „Definiční věta runy“ × karta single „ve čtení nebude definice runy“ (H116).
3. **Věta 2:** karta single „runa uvnitř děje, neosobně“ (H127) × vzor zrnka a `system-obrazu.md` „co to znamená pro člověka / vnitřní kompas“ (H57, přebito H127, neoznačeno).
4. **Otázka:** karta Rúnar a paměť „otázka se dvěma skutečnými možnostmi“ (z v2) × karta single „otevřená otázka uvnitř obrazu“; vzor varuje před formulí „between X and Y“.
5. **„Ty“ ve čtení:** karta single „nerozhodnuto“ × H193 a T21 („ty“ v obraze smí).
6. **Kdo co dostane:** souhrn Gemini a lab hranic pravidel dál píšou „✦ pro každého, Zrcadlo po ní“ proti H188.
7. **Zrcadlo:** „nese myšlenku čtení“ (H188) × „jedno na sféru, psané předem“ (karta Zrcadla); ✦ přitom skládá model ke každému čtení. Jak spolu sedí, nikde.
8. **Runa dne:** karta „3–5 vět, kolem 20 slov“ × lab „smí být delší“; vzorová věta má „you“ proti „bez you“.
9. **Obraz Kenaz A** („…the sand in your boot starts deciding every step“) je v pokynu slepého čtenáře vzor CHYBY a v appce zůstává, protože ho owner chce nechat.
10. **Kenaz:** heslo 3 sféry (H120) × knihovna `sfery-vrstvy.json` 7 sfér, neoznačeno.

## 4. Proč se to děje (příčiny, ne příznaky)
1. **Pravidla se píšou do dokumentů, ne k věci.** Každý dokument (karta, postup, pokyn čtenáři, lab) si zapisuje své znění téhož; když se jedno změní, ostatní zůstanou.
   Doklad: obraz měl 4 vlastníky, postup obrazu 2, sklad obrazů 3, mapy 2.
2. **Jediný vstup (balík zdrojů) existuje, ale dokumenty v něm posílají dál.** Postup obrazu je v balíku a ukazuje do labů, takže balík „jen schválené“ v praxi neplatí.
3. **Balík schová, co se teprve zkouší, a nahlásí zelenou.** Věty 3 a 4 jsou na kartě 🔶, balík je vyřadí jako „Not a source“ a přesto řekne „nothing missing“.
   Proto pisatel obrazů Isy nedostal vzor „co od které části chceme a proč“ (zrnko, oheň) — přesně to, co owner 2026-12-19 postrádal (kniha selhání 2026-12-19 22:07).
4. **Staré znění se neoznačí, když přijde nové.** Přebité H57, 7 sfér Kenazu, „definiční věta“ — nic z toho nenese ⛔ ani odkaz na nové.
5. **Výsledek labu nedojde do karty.** 13 pravidel vrstev a 9 pravidel vět žije jen v labu nebo v rozhovoru s Gemini; laby přitom karty dál citují jako zdroj.
6. **Totéž má víc jmen** (zkouška skutečnosti = věrohodnost = „něco je tam, kde být nemůže“): hledání podle slov je nespojí. Pro obraz vyřešeno polem `also_called` (H191).

## 5. Návrh: jádro = řádky, karty = stavba, postupy = pořadí, laby = historie
1. **Každé pravidlo pro jakýkoli text čtení je jeden řádek v `kostra/pravidla-textu.json`** (dnes T01–T25). Pole: znění · náš výklad · váha · `applies_to`
   (image · sentence 1 · sentence 2 · sentence 3 · sentence 4 · ✦ · Mirror · Lantern 1 · Lantern 2 · question · rune of the day) · `phase` (psaní / kontrola)
   · `also_called` (všechna jména) · `source` (všechna místa a ownerova H) · **nově `state`** (✅ platí · 🔶 zkouší se, s odkazem na zkoušku) · **nově `replaces`**
   (stará znění, která řádek nahradil, i s místem).
2. **Karty přestanou pravidla opisovat.** Karta single řekne jen stavbu (které části čtení má, v jakém pořadí, kdo co dostane) a pod každou částí vypíše řádky pro
   ni. Ten výpis se **generuje z řádků** (jako dnes bloky `definice`), takže karta a řádek se nemůžou rozejít.
3. **Postupy (obraz, heslo, životní runa) drží jen pořadí kroků** a u každého kroku odkaz na řádky. Žádný odkaz do labu jako na zdroj.
4. **Balík zdrojů dá pisateli:** kartu Rúnar · řádky pro ten druh textu (✅ jako pravidlo, 🔶 jako „zkouší se, piš podle toho a řekni to“) · heslo runy · jeden ownerem
   schválený vzor. **Chybí-li část** (věta 3 nemá žádný řádek ✅ ani 🔶), balík to nahlásí jako MISSING, ne zeleně.
5. **Každé místo v `source` dostane zpět odkaz „teď řádek Txx“** a stroj to hlídá (místo, ze kterého řádek vznikl, bez odkazu = chyba). Tím jde ukázat oběma
   směry, z čeho pravidlo vzniklo a kam se staré znění přesunulo (H191).
6. **Rozpory z oddílu 3 rozhodne owner jednou otázkou na každý;** do té doby řádek nese obě znění jako 🔶 a nic se nehádá.
7. **Pořadí práce:** napřed čtyři věty čtení (je jich nejméně a owner je řeší teď), pak ✦ a Zrcadlo, pak Lucerna a otázka, nakonec runa dne. Na každé skupině:
   sesbírat · sloučit do řádků · owner přečte · označit stará místa · karta se generuje.

## 6. Silné a slabé stránky
**Silné:** nic nového se nevymýšlí, rozšiřuje se, co už stojí a co stroj hlídá (pravidla pro texty, `definice`, balík zdrojů) · nové slovo pro starou věc má kam
jít a hledání ho přivede k řádku · owner čte jeden seznam krátkých řádků místo deseti souborů · rozpor se ukáže jednou, jako otázka, ne pokaždé jako nová verze.
**Slabé:** jednorázově velká práce (asi 60 řádků, ~15 dokumentů k označení) · řádky jsou náš výklad ownerových vět, takže je owner musí přečíst, jinak se z nich
stane nová omáčka · JSON se špatně čte → owner by četl generovanou stránku · stroj pozná chybějící odkaz, ne jinými slovy napsané druhé znění (na to dál
hledání a slepý čtenář).

## 7. Jde to ještě lépe
1. **Řádek nese i ownerův vzor:** u pravidla jedna schválená a jedna odmítnutá věta s jeho verdiktem (jako dnes `rejected_examples`). Pravidlo bez vzoru je
   jen věta; vzor je to, podle čeho se píše (zrnko a oheň u T25).
2. **Slepý čtenář dostane tytéž řádky** (kontrolní fáze) místo vlastního seznamu chyb E1–E8 a V1–V5: jeden zdroj pro pisatele i pro kontrolu.
3. **Jedno celé čtení schválené ownerem jako vzor** zatím neexistuje (jen části); bez něj se gradace čtyř vět učí z labu.

## 8. Kritika Gemini 2026-12-19 a co z ní platí (zdroj `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-kritika-jadra-2026-12-19.md`)
Owner k ní 2026-12-19 (H197): *„v prvnim bode jasne reknes co je vzor. a v dalsich bodech pokracujes jako by nic!“* — vzor jsem jmenoval a dál psal mimo něj.
| bod Gemini | platí? | čím doloženo / proč ne | mění návrh |
|---|---|---|---|
| napřed jedno schválené celé čtení jako vzor, pak řádky | ✅ | vzorová runa je Kenaz (H80, H176); celé schválené čtení Kenazu neexistuje (oddíl 9) | **pořadí se obrací:** 5.7 začne Kenazem, ne řádky |
| krok 0: proškrtat a sloučit, strop pravidel na druh textu | ✅ | totéž chtěl owner 2026-12-18 („zeštíhlit, nechat jen důležité“) a Gemini 2026-12-18 („psaní oddělit od kontroly“) | 5.1 dostane strop a krok sloučení před zápisem |
| slepý čtenář nesmí dostat tytéž řádky | ✅ | můj 7.2 by udělal uzavřenou smyčku; pokyn slepého čtenáře má vlastní chyby E1–E8 proto, aby kontroloval dopad, ne pravidla | **7.2 škrtám** |
| odmítnuté věty ne do vstupu pisatele | ✅ | slova.json S12 a RUNAR_DESIGN „Slova, která dáváme modelu“: pojmenované zakázané se vrací | 7.1: odmítnutá věta jen pro kontrolu a ownera |
| nerozhodnutý rozpor ≠ „zkouší se“; stav „konflikt“ blokuje | ✅ | můj 5.4 a 5.6 si odporují (pisatel by dostal obě znění) | 5.1 stavy: ✅ · 🔶 · ⚠ konflikt (nejde pisateli) · ⛔ zrušeno |
| zpětné odkazy jen v živých dokumentech | ✅ | laby jsou historie (KOSTRA „lab“) | 5.5 jen karty, postupy, hesla |
| `applies_to` bez výkladů a životní runy | ✅ částečně | „průřezová“ pravidla už existují (`all`, T01–T13); výklady a životní runa opravdu chybí | doplnit `spread`, `life rune` |
| produkce `v2/` mimo rozbor | ✅ | rozbor četl `v2/` jen přes odkazy; Kenaz v appce bere `SFERY_VETY` se starými štítky sfér | 3.10 patří k Kenazu (oddíl 9) |
| dveře: věta 1 už vypráví pokus i výsledek (T25) | ✅ | „it stays where it was“ je výsledek, který podle vzoru patří do pokračování ve větě 3 | dveře se přepíšou podle vzoru, až bude sféra |
| „Frost holds“ je personifikace a špatná fyzika | ❌ | mráz ve spáře dveře opravdu drží; „holds“ je obyčejné sloveso, slepý čtenář ho četl bez potíží | — |
| M4: kulhání, hlas, tanec sám — fyzika nesedí | ✅ | kulhání je vidět v chůzi, ne v klidu; slepý čtenář (stejná rodina modelů) to minul — přesně slabina, kterou Gemini jmenoval 2026-12-18 | řádek 29 v záznamu Isy: ❌ fyzika |
| schvalovat po dávkách 10–15 řádků s citací | ✅ | — | 5.7 |

## 9. Kenaz jako vzorová runa: co je hotové (2026-12-19, z hesla `docs/runy/kenaz.md` a appky)
Kenaz je vzor, podle kterého vznikají ostatní runy (H80, H176). **Hotový není.** Hotová je stavba hesla, ne runa se všemi vrstvami.
| část | stav | kde |
|---|---|---|
| význam bez obrazů (M1–M7) | ✅ H182 | heslo oddíl 2 |
| tři sféry (jména) | ✅ H120, „ještě se zkouší“ | heslo oddíl 3 |
| děj, situace, stín každé sféry | 🔶 | heslo oddíl 3 |
| napětí (7) | ✅ jen 3.3c; 6 čeká, Gemini u 3.2b a 3.3d hlásí přesah do Tiwazu a Fehu/Gebo | heslo oddíl 3 |
| obrazy podle sfér | nevyvážené: S3 (udržování ohně) má většinu ownerem chválených, S1 a S2 skoro žádný; většina řádků nese staré štítky v2 | heslo oddíl 7 |
| začátek a dvě pokračování (věta 1 a 3) | jen pro staré sféry B a G (zrnko, oheň), v appce | `v2/runar-character.js` `SFERY_VETY`, kenaz-vety-navrh oddíl 5–7 |
| zdroj věty 2 a ✦ | jen pro B a G, staré štítky | tamtéž |
| runa dne · Zrcadlo · Lucerna 1 a 2 | nic | — |
| texty životní runy · schválené definice | nic | heslo oddíl 8 |
| celé čtení schválené ownerem | nic (konvice V29 jen částečně, věta 3 zamítnutá) | `docs/runy/kenaz.zkouseno.md` |
| islandsky | jen nadpisy | `docs/runy/kenaz.is.md` |
**Pořadí, ve kterém vzor vznikal, je sám vzor:** heslo → význam bez obrazů → sféry → napětí → obraz začátek + dvě pokračování → zdroj věty 2 a ✦ → čtení v appce
→ ownerův verdikt. U Isy jsem 2026-12-19 skočil z významu rovnou na obrazy a sféry přeskočil (balík zdrojů to hlásil: MISSING APPROVED SOURCE).

## 10. Plán: Kenaz jako hotová vzorová runa (owner 2026-12-19, H198: „samozřejmě“; která sféra první, „je to úplně jedno, navrhni plán“)
**Krok 0 — brána (hotovo 2026-12-19).** Proč se hláška přešla: balík vypsal MISSING až na konci, za ~290 řádky; četl jsem ho přes `head` a `grep`, které
konec uřízly a zakryly i chybový kód 2. Oprava: MISSING stojí na prvním řádku balíku, štítek nese BLOCKED místo proposal, a `verify_zdroje.js` při commitu
přepočítá balík ke každému štítku návrhu v záznamu pokusů a v labech; hlásí-li MISSING, commit neprojde (výjimka jen se značkou „package MISSING“
a důvodem). Návrhy Isy 19–26 a 29 tu značku nesou (H198).
**Krok 1 — základ, který potřebují všechny tři sféry (jedna dávka pro ownera):** děj, situace a stín každé sféry (3 × 3 krátké řádky, dnes 🔶) ·
šest čekajících napětí, u 3.2b a 3.3d s poznámkou o přesahu do Tiwazu a Fehu/Gebo (Gemini 2026-12-19, ověřit proti heslům).
**Krok 2 — jedna sféra až do konce: Udržování ohně (S3).** Proč ona: jediná má schválené napětí (3.3c) a většinu ownerem chválených obrazů, takže je
nejkratší cesta k prvnímu celému čtení. Riziko: klec slovníku ohně (H89) → obraz čtení se vybere mimo oheň (konvice, která už v appce je, nebo jiný
schválený), oheň nanejvýš v jedné větě (heslo oddíl 11). Části podle vzoru (kenaz-vety-navrh oddíl 6, T25), u každé co chceme · proč · jak poznám chybu:
runa dne → věta 1 (začátek v nerozhodnuté chvíli) → zdroj věty 2 → dvě pokračování věty 3 s cenou → napětí pro větu 4 → ✦ → Zrcadlo → Lucerna 1 a 2.
Anglicky; kontrola: zkouška skutečnosti (já), nezávislý slepý čtenář s vlastním filtrem, ownerovi po dávkách do 10 řádků.
**Krok 3 — dvě celá čtení** (pokračování I a II) složená z částí → owner → schválené = **zlatý vzor**; zapíše se do hesla a do záznamu pokusů.
**Krok 4 — owner ho zkusí v appce** (H113); do produkce jen po jeho ano (H33).
**Krok 5 — teprve teď řádky jádra:** jen ta pravidla, která se při S3 ukázala potřebná, sloučená, se stropem na druh textu, po dávkách 10–15 s citací (oddíl 8).
**Krok 6 — S1 a S2** stejně, už podle hotového vzoru · **Krok 7 — islandsky** po schválení EN · **Krok 8 — další runa** (Isa: napřed sféry).
**Hranice:** plán neodhaduje čas; každý krok končí ownerovým verdiktem, bez něj se nepokračuje.
