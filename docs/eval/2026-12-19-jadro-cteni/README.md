# Jádro: jak se staví čtení — rozbor, z čeho se dnes čerpá, a návrh jednoho místa

**Stav labu:** uzavřeno 2027-01-01 (H364) — co platí, je v kartách V4 a v `kostra/pravidla-textu.json`; co čeká na ownera, má číslo V- v `docs/stav/CODE-v4.md`. Tady zůstává cesta. Další práce dostane vlastní krátký lab, sem se nepřipisuje.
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
2. **Definiční věta runy:** ~~rozpor~~ rozhodnuto 2026-12-19 (H198): do čtení nepatří; karta Rúnar i paměť opravené.
3. **Věta 2:** karta single „runa uvnitř děje, neosobně“ (H127) × vzor zrnka a `system-obrazu.md` „co to znamená pro člověka / vnitřní kompas“ (H57, přebito H127, neoznačeno).
4. **Otázka:** karta Rúnar a paměť „otázka se dvěma skutečnými možnostmi“ (z v2) × karta single „otevřená otázka uvnitř obrazu“; vzor varuje před formulí „between X and Y“.
5. **„Ty“ ve čtení:** karta single „nerozhodnuto“ × H193 a T21 („ty“ v obraze smí).
6. **Kdo co dostane:** souhrn Gemini a lab hranic pravidel dál píšou „✦ pro každého, Zrcadlo po ní“ proti H188.
7. **Zrcadlo:** „nese myšlenku čtení“ (H188) × „jedno na sféru, psané předem“ (karta Zrcadla); ✦ přitom skládá model ke každému čtení. Jak spolu sedí, nikde.
8. **Runa dne:** karta „jedna věta, nejvýš kolem 20 slov; 3–5 = počet různých vět v knihovně“ (H121, H125, H183) × podklad `runa-dne.md` „smí být delší, 3–5 vět“; vzorová věta karty má „you“ proti „bez you“. (Do 2026-12-20 tu chybně stálo, že karta chce 3–5 vět.)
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

## 9. Kenaz jako vzorová runa: co opravdu je (2026-12-19, opraveno týž večer)
**Oprava první verze tohoto oddílu:** psal jsem „runa dne, Zrcadlo, Lucerna: nic“ a „owner ho zkusí v appce“ podle hesla, které schválené texty nenese.
Owner 2026-12-19: *„takhle už zkoušíme docela dlouho obrazy kenaz v apce! nejsem si jistý, že víš, co se děje“*. Ověřeno v záznamu pokusů, v appce a v datech:
1. **V appce běží Kenaz po sférách od 2026-12-04** (v5.39 věty ze zdrojů sféry; v5.45 otevřený začátek a pokračování; dnes v5.52): 9 plánů obrazů
   (`SFERY_VETY` ve `v2/runar-character.js`: písek, konvice, bota, vrchol, lžíce, tužka, oheň, svíčka, plamen), každý se zdrojem věty 2, pokračováními,
   napětím a ✦. Čtení Kenazu v produkci od 1. 12.: **23** v osmi verzích promptu (`najdi_cteni.js --runa Kenaz --od 2026-12-01 --jen-db`).
2. **Schválených kusů je hodně, jen rozsypaných** (záznam pokusů `docs/runy/kenaz.zkouseno.md`, číslo řádku):
| vrstva | schváleno ownerem | sféra |
|---|---|---|
| čtení | konvice: věta 1 dobrá, věta 2 „super“, ✦ ano (#109, V29); věta 3 ❌ (#105) | udržování |
| ✦ | *What waits until later still takes up room in the day.* (#117) · myšlenka z Kolekce u S1 (#114) | udržování · světlo |
| runa dne | pravá velikost ve tmě (#126) · světlo předané dál „excellent“ (#128) · oheň, kde sedí všichni (#127, podmíněně) | světlo · udržování |
| Zrcadlo | pět zrcadel na kovadlině (#136) · *While a thing is in motion…* „téměř dokonalá“ (#138) | tvarování |
| Lucerna | L1 *Outside pressure for a quick close…* „přesně, co hledám“ (#141) · L2 *Which postponed thing…* „přesné“ (#142, lab ji pak vyřadil jako radu) | tvarování · udržování |
| obrazy | ~15 ✅, většina u udržování ohně | — |
3. **Co opravdu chybí:** žádná sféra nemá všechny vrstvy pohromadě; schválené kusy stojí pod starými sedmi sférami v2 a do hesla (oddíl 8) se nedostaly,
   takže heslo vypadá prázdné. Celé čtení schválené od začátku do konce neexistuje (konvice: věta 3 ❌). Napětí 6 ze 7 čeká.
4. **Proč jsem to neviděl:** četl jsem heslo, které podle sebe nese „jen platné“, ale schválené texty vrstev zůstaly v záznamu pokusů. Táž třída jako
   hláška MISSING: pravda stála jinde, než kam jsem se díval.

## 10. Plán: Kenaz jako hotová vzorová runa — z toho, co už běží (opraveno 2026-12-19)
**Krok 0 — brána (hotovo):** chybějící zdroj hlásí balík na prvním řádku, štítek BLOCKED, commit návrh nepustí.
**Krok 1 — srovnat, co máme (bez psaní nového):** všechny ✅ kusy Kenazu ze záznamu pokusů a z appky přenést do hesla (oddíl 8, po vrstvách) a přiřadit
ke třem platným sférám; u každého odkud a kdy. Výsledek: jedna tabulka sféra × vrstva (runa dne · obraz · věty 1–4 · ✦ · Zrcadlo · Lucerna 1 a 2), kde je vidět,
co je hotové a co chybí. Ownerovi jen ta tabulka.
**Krok 2 — sféra, které chybí nejméně, až do konce:** podle tabulky z kroku 1 (dnes to vypadá na udržování ohně s konvicí: chybí věta 3 a Zrcadlo,
nebo tvarování: chybí čtení). Dopsat jen díry, podle vzoru zrnka a ohně; ownerovi po dávkách.
**Krok 3 — v appce:** plán té sféry v `SFERY_VETY` doplnit o schválené kusy (nasazení jen po ownerově ano, H33); owner čte v appce, jak to dělá od 4. 12.;
jeho hlášení se zapisují do záznamu pokusů. Schválené celé čtení = zlatý vzor.
**Krok 4 — řádky jádra** jen z toho, co zlatý vzor potřeboval · **krok 5** zbylé dvě sféry · **krok 6** islandsky · **krok 7** další runa (Isa napřed sféry).
**Hranice:** tabulka z kroku 1 je přepis toho, co owner už řekl; nové verdikty z ní nevznikají.

## 11. Uříznutý konec: platí to pro všechny dokumenty? (owner 2026-12-19, H200: „tohle musí být pro všechny dokumenty … zjistit, jak to je!!!!“)
**Měřeno** (`docs/eval/2026-12-19-jadro-cteni/mereni_rezu.py` přes přepisy šesti posledních session; příkaz, který pouští nástroj repa, a za ním `| head`, `tail`, `cut`, `grep`, `sed -n`):
| session | spuštění nástroje repa | z toho výstup uříznutý |
|---|---|---|
| tahle (Rúnar V4) | 477 | 355 (74 %) |
| všech šest | 16 562 | 10 146 (61 %) |
V téhle session: 106× jen konec (`tail`), 55× jen začátek (`head`), ~120× ořezané řádky (`cut`), 14× jen počet (`grep -c`).
**Co z toho plyne:** problém není délka dokumentu (200 řádků ani jiné číslo), ale to, že session čte z výstupu i z dokumentu jen kus a ze zbytku nic neví:
(1) výstup nástroje, kde rozhodující věta stojí na konci nebo uprostřed (MISSING na řádku ~292); (2) dokument, který o sobě tvrdí „nesu všechno platné“,
a přitom schválené texty leží v jiném souboru (heslo Kenazu × záznam pokusů, oddíl 9). Obojí je „pravda stojí jinde, než kam se dívám“.
**Hranice:** měří se tvar příkazu, ne to, jestli uříznutá část byla důležitá; to ukázaly jen dva doložené případy z tohoto dne.

## 12. Jádro je celé Rúnar V4 (owner 2026-12-20: *„jadro predej Runar V4, bude se o nej starat!“*) a co k němu přibylo
Předáno z kontroly systému (`docs/eval/2026-12-19-kontrola-systemu/README.md` oddíl 4). Ověřeno na HEAD 2026-12-20:
1. `applies_to` zná jen tři hodnoty: all ×12, image ×12, single reading ×1 → pro věty 1–4, ✦, Zrcadlo, Lucernu, otázku, runu dne, výklady, životní runu a heslo řádky nejsou.
2. **Tichá zelená:** balík `thought V4 Kenaz` skončí kódem 0 a „nothing missing“, přestože karta myšlenky říká, že principy sfér nejsou napsané.
   MISSING se dnes spouští jen při chybějícím souboru, hesle, sférách nebo záznamu pokusů — ne když pro tu část chybí pravidlo nebo vzor.
3. Heslo se do balíku filtruje po oddílech: 🔶 řádky uvnitř oddílu ✅ projdou (Kenaz oddíl 3: děj, stín a 6 ze 7 napětí jsou 🔶).
Další rozpory z předávky, k ověření a rozhodnutí: T05 „it is not an end“ × T23 jen pro obraz · T06 „Open: welcome lines“ × rozhodnuto H170, H171 ·
T04 „open (section 29)“ × výklady bez obrazu (H160) · T25 a postup obrazu ukazují do labu × KOSTRA „nikdy z labů“.
**Mění plán (oddíl 10):** krok 0 se rozšiřuje — balík hlásí MISSING i tehdy, když pro danou část chybí schválená stavba nebo vzor, a heslo filtruje po
řádcích, ne po oddílech; teprve pak řádky jádra po částech. Výklady vede Runar-read; jejich řádky přijdou do jádra po domluvě.

## 13. Proč řešení vydrží jen krátce, a co místo nich (owner 2026-12-20, H201)
**Zadání doslova:** *„kenaz je rozdelany, a ty nevim v jake je fazi pokud ti nereknu. pak mi nabidnes reseni ktere pravdepodbne zase selze. jelikoz vzdy nakonec selzou. tvoje lepsi reseni je jen kratkodobe … kazdy bod projdi znova a velmi velmi duladne analyzuj. prescti si co mame udelane … najdi alespon 3 varianty, jejich kombinace a nejlepsi reseni.“*
**Jak se hledalo:** celý záznam pokusů Kenazu (160 řádků) a jeho heslo; appka (`SFERY_VETY`, `RUNE_IMAGES`, verze promptu) a data (23 čtení Kenazu od 1. 12.);
kontrola systému `docs/eval/2026-12-19-kontrola-systemu/README.md`; pomocník prošel všech 21 záznamů knihy selhání, DECISIONS od 1. 11. a výpis nosičů (23 opatření, u každého jestli se táž třída vrátila).

### 13.1 Kde Kenaz opravdu je
| vrstva | stav (záznam pokusů `docs/runy/kenaz.zkouseno.md`, číslo řádku) |
|---|---|
| význam bez obrazů | ✅ H182 |
| tři sféry | ✅ H120 (jména „ještě se zkouší“); **appka dál jede na starých sedmi** (`SFERY_JMENA` S1–S7) |
| napětí | ✅ 1 ze 7; **6 čeká na ownera od 17. 12.** (#151) |
| obrazy | ✅ u všech tří sfér (S1 vrchol, bota, písek; S2 lžíce; S3 poleno, oheň, konvice, svíčka); 9 plánů v appce |
| věty čtení | konvice: věta 1 a 2 ✅, ✦ ✅, věta 3 ❌; **10 nových znění pokračování čeká na ownera od 11. 12.** (#107) |
| runa dne | ✅ u S1 a S3, u S2 nejasné (#134) |
| Zrcadlo · Lucerna | ✅ u S2 (Zrcadlo #138, L1 #141); u S3 L2 ✅ (#142, lab ji pak vyřadil); u S1 nic |
**Fáze:** Kenaz se zkouší v appce po sférách a **stojí na dvou odpovědích ownera, na které se ptal a které se ztratily** (#107, #151), a na tom,
že appka nemá tři schválené sféry. Na Kenazu pracovaly tři session (H182 a H184 v jiné lane, dnes další dopisuje řádky 154–160).

### 13.2 Proč řešení selhávají (z 23 opatření od 1. 11.)
Nevydrželo, co **ukazuje text a čeká, že ho session přečte** (karta, oznámení, spouště paměti, hook při dotyku, hledání ke každé zprávě; 57 % zastavení
je „přečti a zopakuj“), co **vybírá podle cesty nebo slova**, co **hlídá tvar, ne obsah**, co **přidává místa místo slučování**, co **vzniká úzce
po jedné stížnosti** a co **samo tiše selže** (Stop hook 11 dní neběžel). Třída „zapsáno, neukázáno“ se vrátila 9×, „ukázáno, přejito“ 7×.
Vydrželo jen, co **deterministicky zastaví konkrétní krok na konkrétním souboru** a hlídá **strojově poznatelnou** vadu (hlídač API, pasti v příkazech,
povinné `--vada`, čeština v obsahu, kontroly kódu). **Moje návrhy z 19. 12. byly ze špatné třídy:** zákaz řezání výstupu = další zastavení,
výsledek na prvním řádku = další ukazování, `also_called` + hledání = ukazování podle slova. Ze správné třídy byla jen brána MISSING (návrh s chybějícím zdrojem neprojde commitem).

### 13.3 Body, varianty, nejlepší
**Pravidlo pro všechna řešení níž:** stav se nepíše ručně, **generuje se z jednoho místa**; to, na čem záleží, hlídá **brána na souboru**, ne čtení;
každá brána má **útok** (aby nemohla tiše umřít); každé nové opatření **jedno staré nahradí**; po 14 dnech se změří knihou selhání — vrátí-li se třída, opatření pryč.

| bod | varianty | nejlepší (kombinace) | jde to lépe |
|---|---|---|---|
| **1 Session neví, v jaké fázi runa je** | a) ručně psaný stav runy / lane · b) **stav generovaný** z dat (záznam pokusů ✅, heslo, `SFERY_VETY`, počet čtení, otevřená hlášení) · c) **brána podle fáze:** návrh pro runu, sféru a vrstvu neprojde commitem, dokud vrstvy před ní ve vzoru nejsou ✅ · d) generovaná stránka stavu pro ownera | **b + c + d.** a) selhává (nikdo ho neudržuje) | tabulka sama říká „další krok“ (první chybějící vrstva podle vzoru) a „čeká na ownera od …“ |
| **2 Pravda stojí jinde, než se dívám** (uříznutý výpis, jiný soubor) | a) hook zakáže řezání výstupu · b) výsledek na prvním řádku · c) **důsledek přesunout na bránu** (jako MISSING) · d) nástroje vypisují krátce samy | **c (+ d).** a) a b) jsou ukazování a zastavování — třída, která selhává | žádné rozhodnutí nesmí záviset na tom, že session něco přečte |
| **3 Schválené kusy na dvou místech** (záznam × heslo × appka) | a) ručně kopírovat · b) brána: ✅ v záznamu bez textu v hesle = chyba · c) **oddíl „Texty po vrstvách“ v hesle se generuje** z ✅ řádků záznamu · d) brána: text v appce, který je ✅, se musí shodovat s heslem | **c + d.** Jedno místo (záznam), heslo i appka z něj | appka se tím sama dostane na tři sféry, protože se staví z hesla |
| **4 Jádro čtení** | a) napsat ~60 pravidel teď · b) napřed zlaté čtení Kenazu, pravidla jen z něj · c) **balík hlásí MISSING**, když část nemá schválený vzor nebo stavbu (tichá zelená) · d) **pisatel píše podle schválených vzorů**, pravidla jen pro kontrolu (strojově poznatelná) | **c + b + d**, strop pravidel na část. a) = další text, který se nečte | zlaté čtení se složí ze ✅ kusů, které už existují (13.1), ne nově |
| **5 Ownerovy odpovědi se ztrácejí** (Kenaz stojí na #107 a #151) | a) ruční seznam otázek · b) **seznam „čeká na vás“ generovaný** z 🔶 řádků se záznamem „ukázáno ownerovi“ a datem · c) Stop hook ukládá otázky s trvalým číslem · d) nová otázka k runě až po uzavření nejstarší | **b + c.** d) je příliš tvrdé | stránka stavu (bod 1d) je i seznam otázek seřazený podle stáří |
| **6 Víc session píše do jedné runy** | a) domlouvání zprávami (selhává, viz 13.1) · b) **jeden vlastník souborů runy**, brána na commit podle lane · c) vlastní kopie repa pro každou session | **b + c** (navrženo už v kontrole systému 7.4, owner dal prioritu) | heslo a záznam runy vede jen Rúnar V4; ostatní posílají materiál |

### 13.4 Nejlepší celkem
**Jedno místo pravdy o runě** = její záznam pokusů (vše, co se zkusilo, s verdiktem). Z něj se **generuje**: oddíl textů v hesle, plány v appce,
tabulka fáze s dalším krokem a seznam „čeká na ownera“. **Brány** na commitu: návrh mimo fázi, návrh s chybějícím zdrojem, ✅ text, který se v appce
liší od záznamu, cizí lane v souborech runy. Nic z toho nestojí na tom, že session něco přečte nebo si zapamatuje.
**Co se tím ruší (každé nové opatření jedno nahradí):** hook „runa ve zprávě ukáže záznam“ (nahradí stránka fáze), `also_called` jako hledání
(nahradí brána), ruční „stav“ v labech. **Hranice:** obsah (jestli věta sedí) stroj nepozná — to zůstává ownerovi a slepému čtenáři; brány hlídají
jen pořadí, místo a shodu.
**Jak to může selhat:** generátor se rozbije a tiše ukazuje starý stav → útok „prázdný záznam musí dát prázdnou tabulku“ a datum generování na stránce.

## 14. Dávka Kenazu A a B: kritika, Gemini, co z toho plyne (2026-12-20, H205)
Gemini: `https://share.gemini.google/VTzqB4bApUUf` (poslední výměna, ownerova otázka *„jak se ti líbí nebo nelíbí obrazy? slabiny a silné!“*).
Owner k B (H205): pocit, že věc roste, je skutečnost obrazu (tříska); obrazy s botou jsou podskupina, střídají se, v nabídce jen jeden.

| # | moje kritika | Gemini | ověřeno proti záznamu | návrh |
|---|---|---|---|---|
| A1, A2 | drží | ano | — | beze změny |
| A3 | „touch“ ztrácí nevratnost | nechat „cut“ | souhlas | beze změny |
| A4 | Tiwaz M1 doslova „zvolit jednu, ztratit ostatní“ | návrh ano | souhlas | *keeping it vague, where it can still be anything × giving it an outline, where it can be worked* |
| A5 | „evening“ a „warmth“ zbytečné | návrh ano | souhlas | *the time it costs to go back to it × what cools while it waits* |
| A6 | můj návrh banální | *staying in one's place × stepping up* | „stepping up“ je rčení | *keeping one's place × getting up so it keeps going* |
| A7 | předávání patří Kenazu (#7 J4, #128) | druhá strana jako vlastnictví = Fehu/Gebo | Gemini má pravdu v tom, co chybí: riziko vyhasnutí (M6) | *keeping what one knows to oneself, where it can fade × passing it on, so it lives on in someone else* |
| B1 písek | věta 1 prozradí (vzor chyby V1), owner ho chtěl nechat (H97) | NE, duplicita s B3 | duplicita vyřešena H205 (podskupina, střídání); „roste“ platí (H205) | dnešní věta 3 může zůstat; nebo *With every step the small thing feels bigger, and the foot starts to spare itself.* |
| B2 konvice | čtenář neví, jaká práce (#88) | věta 1 obecná, věta 3 židle a papír | souhlas; #89 *…the page on the table is only half written* prošel slepým čtením | věta 1 → #89, věta 3 → *The chair is pushed back, the whistle dies, and half a sentence stays on the page.* |
| B3 bota | drží | ANO, sjednotit osobu | souhlas | *The steps get slower, and that foot comes down only on its outer edge.* |
| B4 vrchol | věta 1 už rozhodla (T25) | prst = mapa, ne vrchol | souhlas s mapou | *Your eyes follow the short path down to where the two ways part.*; věta 1 je otázka obrazu, ne pokračování |
| B5 lžíce | věta 1 už řekla, že se násada ohne | opakuje větu 1, dřevo se u suku kroutí | souhlas | věta 1 končí *…you hit a knot.*; pokračování I *The knife turns at the knot, and the handle takes a bend no one planned.* II *The knife is pushed straight on, and the wood splits along the grain.* |
| B6 tužka | drží; cena je ve druhé větvi | ANO | souhlas | beze změny |
| B7 oheň I | nejsilnější | ANO | souhlas | beze změny |
| B8 oheň III | dvakrát „and“ | zmizela cena | **Gemini se plete:** pokračování bez ceny je ownerův nápad (#103 *něco, co mě nic nestojí a ostatní potěší*) | *Someone reaches back for a piece of driftwood and lays it on; slowly the flames rise.* |
| B9 svíčka | věta 1 už zapálila | žádný posun, církevní tón | kostel vybral owner (#84); posun chybí doopravdy | pokračování nepsat znovu: vánoční obraz s otevřeným začátkem už je (#85 plamen, obě pokračování prošla) |
**Co z toho plyne:** (1) společná vada je **věta 1, která už rozhodla** (B1, B4, B5, B9) — oprava patří obrazu, ne jen pokračování; obraz a jeho dvě
pokračování se mají opravovat spolu (vzor T25). (2) Gemini dvakrát mluví proti tomu, co owner už schválil (B8, B9), protože záznam pokusů nezná:
jeho kritika se napřed porovná se záznamem. (3) Slepý čtenář soudí fyziku doslova; pocit je taky skutečnost (H205, T14).

## 15. Vrchol a oheň III znovu (H207, 2026-12-20)
Owner k V-3: *„4. vrchol predelat, ohen III taky! jako ze je stejna jako jina veta v bance vet?“* Písek I zůstává (H206).
Oheň III v1 (*Someone reaches back for a piece of driftwood and lays it on; slowly the flames rise.*) se kryje s pokračováním II (někdo přinese dřevo)
a se začátkem obrazu *When the fire on the beach catches, the others come one by one to sit.* — a je hned vyřešený.
Slepý čtenář: pevný pokyn `docs/slepy-ctenar.md` část A, věta 3 za větou 1, sonnet, 2026-12-20.

| # | věta 3 | čtenář | kamera |
|---|---|---|---|
| V1 | *At the fork on the way down, your feet stop between the short path and the one you know.* | PASS | rozcestí, nohy stojí, jedna cesta krátká, druhá známá |
| V2 | *On the way down, the short path drops steep and loose, while the long one is firm under your feet.* | REWRITE (obhajuje jednu cestu, nic se nestane) | sypký svah vedle pevné cesty |
| V3 | *You start down, and at the first bend your feet turn onto the long way out of habit.* | REWRITE (volba hotová, „out of habit“ tvrzení) | v zatáčce se boty stočí na delší cestu |
| O1 | *Someone nudges the burnt ends together with a stick, and for a moment the embers glow red.* | PASS | klacek shrne ohořelé konce, uhlíky na chvíli zčervenají |
| O2 | *The last piece of driftwood lies within everyone's reach, right beside the fire.* | REWRITE (nic se nestane) | jedno poleno u ohně |
| O3 | *Someone pushes a half-burnt branch deeper into the embers with a foot, and a small flame comes up.* | PASS (o kus uzavřenější než O1) | noha zasune větev, vyskočí malý plamen |

Napětí věty 4 beze změny: vrchol *what is now seen, and what will be done with it*; oheň III *how little it took, and how long everyone waited for it*.
**Hranice:** jeden čtenář, šest vět; do appky až po ownerově volbě.

## 16. Odpovědi R-2 až R-10 (H208, 2026-12-20): celé čtení na konvici, obrazy podle T25, napětí
Owner (předal CODE-read): *„otazky. vse ano“* · *„20. predelat aby to neodporovalo pravidlu“* · *„3 sceny 1,2 napeti zatim staci. udelat vsechny runy a nabalovat postupne“*.
Slepí čtenáři: pevný pokyn `docs/slepy-ctenar.md`, část A a B zvlášť, sonnet, 2026-12-20; každé přepsané znění čteno znovu.

### Celé čtení (R-9) — Label: single · Kenaz · whole reading · v1 (new) · V4 · proposal · package 5f4e2bf5c9
| vrstva | znění | čtenář |
|---|---|---|
| 1 | *The kettle whistles, but the page on the table is only half written.* (H206) | PASS |
| 2 | *Kenaz lights only the page now; the kettle stands outside that light.* | PASS (1. kolo *…and the kettle is somewhere behind it*: E2, „it“ = stránka i Kenaz) |
| 3 | *The chair is pushed back, the whistle dies, and half a sentence stays on the page.* (H206) | PASS |
| 4 | *When the pen returns to the page, what is left of the line that stopped halfway?* | PASS (už 2026-12-13) |
| ✦ | *What waits until later still takes up room in the day.* (ownerovo znění, H125; v hesle 8.4 stálo *takes a place in your day*) | PASS (*takes a place*: E4 a E2) |
| Zrcadlo | *Staying with one thing is how a thought gets all the way to its end. Meanwhile other things press in, and some of them cannot wait. A thought set down halfway does not always come back the same.* | PASS |
| Lucerna 1, práce | *At work it can look like this: from outside, someone needs an answer now; from inside, a thought wants to be finished first.* | PASS (dvě starší znění E2/E4) |
| Lucerna 2 | *Not everything that calls is asking for the same thing. What is the quietest thing asking for attention today?* | PASS |
Co je v sázce (čtenář A po přečtení): *whether the half-written thought can be taken up again after the interruption, and what the interruption cost it* — cena je vidět (R-4).
**Slabé:** ✦ a Zrcadlo se tématem částečně kryjí (čtenář B: odložené věci); ✦ je ownerovo schválené znění, proto zůstává a rozhodne owner.

### Obrazy podle T25 (bod 20)
| obraz | nové znění | čtenář |
|---|---|---|
| K27 písek | *On the way up the slope, something small starts rubbing inside your boot.* | PASS |
| K26 vrchol | *On the summit the clouds part, and sunlight begins to move across the slope below.* · pokračování *It lights a short, straight path to the top, the one you went around.* | PASS · pokračování PASS s poznámkou (*the one you went around* může znít jako výčitka) |
| K61 mokré poleno | *The log you add is still wet, and the fire starts to hiss.* | PASS |
Nový vrchol mění i pokračování: návrhy #163 (V1–V3) patřily starému obrazu. Islandsky až po ownerově schválení anglického znění (§31).

### Napětí (R-8, strop 1–2)
3.2b *everything it might still be × the one thing it could become* · 3.3d *keeping what one knows one's own × keeping it alive in someone else*. První vlna: 3.1 a, b · 3.2 a, b · 3.3 c, b; 3.3a a 3.3d čekají.
**Hranice:** jeden čtenář na kolo; ✦, Zrcadlo a Lucerny jen anglicky; do appky nic, dokud owner neschválí.

## 17. ✦, Zrcadlo a otázka sjednocené (H210, 2026-12-20)
Owner: *„myslenka ma byt to co si uzivatel ma ze cteni odnest! zrdcadlo je hlubsi myslenka! … otazka ma byt 4 veta ne? … nemuze nam to litat mozna takhle mozna tak.“*
Odkud zmatek: tvar ✦ *„a question or observation“* je z v2 (D 2026-09-30 (8), `THOUGHT_LINE`), do karty V4 opsán 22b68f3 bez rozhodnutí pro V4. Teď jedna verze: ✦ = jeden výrok do 12 slov, Zrcadlo = výroky, otázka jen věta 4 (karty `myslenka.md`, `zrcadlo.md`). Kdo má Zrcadlo, ✦ nevidí (H188), takže se tématem nesrazí.
Lucerna 2 má dnes otázku na cestu (H123); jestli zůstane, rozhodne owner (otázka položená zvlášť). Runa dne stojí mimo čtení.
| vrstva | znění | čtenář |
|---|---|---|
| Zrcadlo, 2 věty | *Staying with one thing is how a thought gets all the way to its end. Meanwhile other things press in, and a thought set down halfway does not always come back the same.* | PASS; nahlas čistší obrat |
| Zrcadlo, 3 věty | *Staying with one thing is how a thought gets all the way to its end. Meanwhile other things press in, and some of them cannot wait. A thought set down halfway does not always come back the same.* | PASS; víc unese pro toho, kdo je natažený |
| ✦ S1 (místo otázky #114) | *Seeing one step ahead is often enough to take it.* | PASS (blízko rčení, prázdné není) |
**Hranice:** jeden čtenář; jen anglicky.

## 18. Proč v appce stojí tři hrnky a tři polena; kritika Gemini a vlastní (H211, 2026-12-20)
Owner: *„2. poleno k59 .. projdi obrazy. nevim proc se pri ladeni obrazu vytvatreli nove. najdi co a jak se testovalo a kdy.“*

### Tři vlny srovnání, žádná se neuzavřela
| kdy | co | proč | výsledek |
|---|---|---|---|
| 2026-12-01 (P22) | obrazy sfér: hrnek pod lampou K21, kovadlina K41, poleno K58 | owner *„udělej mi to na Kenaz a já ho budu testovat na produkci“* | pokus P22 v `docs/kostra/pokusy.json` dodnes „připraveno“ |
| 2026-12-02 (D 2026-12-02 (7)) | **vedle nich** atmosférické varianty: hrnek u svíčky K22, jiskry K42, chladný večer K59 | owner *„1. vedle nich“* — srovnat obyčejný × atmosférický obraz v appce volbou obrazu | srovnání nikdo nevyhodnotil; obě varianty zůstaly zapnuté |
| 2026-12-03 (D 2026-12-03 (3), (4)) | **vedle nich** místo s událostí: nejlepší hrnek pro hosta K23, čára K47, mokré poleno K61 | owner *„1. ano“* ke srovnání „jen místo × místo s událostí“ | owner týž den *„full of dull padding“*, ale k vypnutí *„1. no. 2. no.“* — zůstaly |
**Proč to tak dopadlo:** varianta šla do produkce **vedle** původního obrazu jako srovnání, bez data a bez pravidla, která zůstane. Srovnání se nikdy nezavřelo, tak v appce dnes stojí tři hrnky (K21, K22, K23) a tři polena (K58, K59, K61); kovadliny byly dvojice (K41, K42, vypnuté H209). K59 je K58 s *On a cold evening* navíc.
**Co to opraví natrvalo:** varianta „vedle“ smí do appky jen s řádkem v záznamu pokusů, který říká, co se srovnává a kdy se rozhodne; podskupina se střídá a v nabídce je jen jeden (H205). Návrh: z každého motivu jeden — hrnek K21, poleno K61 v novém znění (#168); K22, K23, K58, K59 vypnout. K58 i K59 ukazují výsledek (plameny ožijí), proti T25.

### Kritika Gemini (https://share.gemini.google/5ziSdv2tMtb5) a moje
| bod | Gemini | můj soud | co z toho |
|---|---|---|---|
| věty 1–3, ✦ konvice | schválit | souhlas | beze změny |
| věta 4 *When the pen returns…* | drobná výhrada (pero se samo nevrací) | moje přepsání *When someone sits back down…* čtenář shodil (E2: slova, nebo myšlenka); původní dva čtenáři pustili a obě čtení k obrazu sedí | věta 4 zůstává |
| Zrcadlo | 3 věty | souhlas; owner vybral totéž (H211) | ✅ #171 |
| Lucerna 1 | opakuje *thought* ze Zrcadla | souhlas | *…a message that needs an answer now, and a draft that is only beginning to make sense.* PASS |
| Lucerna 2 | *the quietest thing* straní tiché straně | souhlas (čtenář: mírně) | *Of the things asking for you today, what would each one cost to put off?* PASS, nestraní |
| K27 písek, K61 poleno | schválit | souhlas | čeká na ownera (V-7) |
| K26 vrchol | Sowilo, ne Kenaz; výčitka ve větě 3 | **plně souhlas, moje chyba**: heslo oddíl 5 hranici Kenaz × Sowilo má a já ho nečetl | nový: *At dusk on the summit, your lantern reaches only the first steps down.* · *At the edge of its light a narrow path drops away, one the dusk had hidden.* PASS; postup obrazu dostal bod 1.2b (sousední runa) |
| ✦ S1 *Seeing one step ahead…* | útěcha, míjí tvrdost S1 | napůl: „jeden krok dopředu“ je ownerův princip sféry (karta myšlenky), útěchu tam přidalo *often enough to take it*; owner ji ale schválil (H211) | zůstává schválená; zkoušená náhrada bez útěchy *The light shows only what was already there.* je skoro samozřejmost (E7 blízko) — nenavrhuji |
| 3.3d | schválit | souhlas | čeká (V-8) |
| 3.2b | sklouzává k Tiwazu (vybrat jednu, ztratit ostatní) | souhlas | *the shape as it was imagined × the shape the material allows* — tutéž otázku už klade lžíce v appce |
| architektura | nejdřív zlatý vzor, pak brány | souhlas | brány nestavím, dokud vzor není schválený |
| V-4 (vrchol V1, oheň O1) | ano | V1 patřilo starému obrazu vrcholu, s novým odpadá; O1 drží | O1 v otázce V-7 |
**Hranice:** čtenář jeden na kolo; vše jen anglicky; nic z toho v appce.

## 19. Lucerna obecně, obrazy v appce (H213, 2026-12-20)
Owner: *„lucernaa1 se mi nelibi. je moc konkretni. jde evidentne o email … budeme delat jako prvni vsechny obecne! bez jeviste … az bude vsech 25 run, to stejne plati pro emoci. lucerna 2 spis dobry. 7. ok“*
Gemini (https://share.gemini.google/NGQD8joFmUjd) radí Lucernu 1 odložit celou a v první vlně nechat jen Lucernu 2. Můj soud: owner chce Lucernu obecnou, ne žádnou; karta Lucerny má Lucernu 1 i bez oblasti (H123), takže píšu obecnou. Gemini má pravdu v tom, že *message* byla technika (T11) a *asking for you* zní cize.
| vrstva | znění | čtenář |
|---|---|---|
| Lucerna 1 obecná (z tří) | *One sign is which of the two keeps coming back to mind after it has been set aside.* | PASS, nejlepší ze tří (jiné dvě: visí „It“) |
| Lucerna 2 | *Of the things pulling at you today, what would each one cost to put off?* | PASS |
| písek, pokračování I s novou větou 1 | *Carried along, the small thing grows until it sets the pace of the whole climb.* | REWRITE i podruhé (rozhodne celý výstup) — owner ho nechal (H206), rozhodne on |
Do appky (H213): písek, vrchol, mokré poleno, oheň O1 — v5.55, nasazeno.

## 20. Vrchol, mokré poleno, písek I a Lucerna 2 znovu (H215, 2026-12-20)
Owner: *„lantern se da pouzit napriklad nekde blizko chaty, ale ne ze sni nekdo jde na vrchol hor … mokre drevo … neco jak when you add wet log in the fire … kritika! 8.9.ano 4. prepis. ale napred. nemame uz podobny obraz? 6. je lucerna 2 dost mindfulness?“*

**Vrchol.** Podobný obraz už máme a schválil jsi ho: pochodeň K09 *The torch lights only a few steps of the way ahead.* (malý dosah = Kenaz M1). Návrh: plán vrcholu postavit na K09 místo nového obrazu; pokračování *At the edge of its light a narrow path turns off, one the dark had hidden.* Čtenář: PASS, věrohodné, nerozhodnuté. Do schválení zůstává v appce dnešní znění.

**Mokré poleno — kritika formy.** *The log you add is still wet* je okamžik: ty, teď, poleno je mokré a ještě se neví, jestli chytne (T25). *When you add a wet log to the fire…* je obecné pravidlo („co se stane, když“): věta pak musí doříct následek (zasyčí, kouří, chytne pozdě), tím se uzavře a z obrazu je poučka — patří spíš do runy dne nebo ✦, ne do věty 1. Tvar „fyzikální zákon, který je významem“ (postup obrazu 1.3) funguje u obrazu, kde následek sám je otázkou; u polena je následek známý. **Doporučení:** nechat okamžik; nanejvýš drobně *The log you put on is still wet, and the fire starts to hiss.*

**Písek, pokračování I.** Podobné máme: *the foot starts to spare itself* (písek II) a *that foot comes down only on its outer edge* (bota I) — obě o šetření nohy; *the boot comes off, and on the palm lies one grain of sand* (bota II) odhalí obsah. Nové pokračování proto stojí na druhé straně napětí (zastavit se), ale nic neodhalí: *You stop on the slope and sit down on a stone, the boot half unlaced.* Čtenář: PASS.

**Lucerna 2 — je dost mindfulness?** Ne: *…what would each one cost to put off?* je vážení a plánování (čtenář: úkol navíc pro toho, kdo je pod tlakem). Nová: *Most days have short pauses between one pull and the next. What is right in front of you in one of them?* — čtenář: nejvíc přítomnost ze tří; varianta *Not everything that calls has to be answered at once…* neprošla (E5, svolení odkládat). Stavba je ze schváleného vzoru karty Lucerny (*Most days have short pauses…*).

**Do appky (H215):** napětí 3.2b, 3.3d ✅; vypnuté K22, K23, K58, K59 (v5.56).

## 21. Mindfulness, pohyby místo počtu vět, mokré poleno před volbou (H217, 2026-12-20)
Definice (owner chtěl spojit moji a Gemini, https://share.gemini.google/k4d1er2bjdGW): krátké zastavení, kdy si člověk všimne, co se právě děje — v sobě, kolem sebe, v tom, co ho táhne — dřív, než hodnotí, opravuje nebo reaguje. Schovaná ve větě, nikdy pokyn. Od Gemini: dvě části (odstup = jak napětí působí na pozornost; otázka na cestu = všimnout si) a tři vady (pokyn, kalkulace, nadržování straně). Od labu: smysly smí (ownerův dech jako obraz N1, schválená ukázka *What can you hear right now?*). Zapsáno jednou: `kostra/pravidla-textu.json` T27; karta Lucerny jen odkazuje.
Gemini v druhé odezvě (https://share.gemini.google/QRULwDKnl5ho) měl pravdu, že pravidla pisatele nemají jít slepému čtenáři (uzavřená smyčka): čtenář dál hlídá jen dopad (E5 rada, E7 prázdné). Moje „dát to i slepému čtenáři“ beru zpět.
Počet vět: T28 — Zrcadlo asi tři pohyby, Lucerna dva; pohyb = věta nebo část za čárkou podle intonace.
Mokré poleno: *The fire is getting low, and the only log within reach is still wet.* — zastaví před volbou (přiložit mokré a riskovat kouř × čekat a riskovat vyhasnutí), napětí 3.3a; čtenář PASS (*running low with only an imperfect resource*). Owner: obraz se „rozvinul skoro sám“, když se ptáme, co reprezentuje — to je echo test postupu obrazu 3.4c; odpověď na „co to reprezentuje“ je obsah Zrcadla.
Lucerna 2 konvice v4: *Urgency and importance often arrive in the same voice. What is pulling at you right now, before anything is done about it?* PASS (nestraní; *before anything is done about it* slabé postrčení).
Do appky (H217): vrchol na pochodni K09 s *…one the dark had hidden*, písek I *You stop on the slope…*, mokré poleno — v5.57.

## 22. Co si člověk může představit pod obrazem; znovu objevené staré (H218, 2026-12-21)
**Výtka (owner, bod 3):** „slepý čtenář nedostane pravidla pisatele“ jsem v §21 podal jako nový poznatek Gemini, ale přijal jsem ho už v §8 (2026-12-19, kritika Gemini, 7.2 škrtnuto). Ani „mokré poleno nemá napětí“ nebylo nové: H208 bod 20 a záznam #77. Příčina: `uz_vime.js` jsem 12-20 pouštěl jen naoko (výstup uříznutý na první řádek, nebo hledání jen úzkých slov a filtrování grepem), takže rozhodnutí z §8 nevyšlo. Oprava: výstup se čte celý; všechny ownerovy konverzace s Gemini mají rejstřík s nálezy a stavem ([`../2026-11-26-v4-sfery/konzultace/gemini-rejstrik.md`](../2026-11-26-v4-sfery/konzultace/gemini-rejstrik.md)), který `uz_vime.js` prohledává; kontrolu, že žádný ownerův odkaz nechybí, dělá `scripts/utils/gemini_rejstrik.py`.

**Co už bylo řečeno a zapadlo (proto definice stojí na tom, ne na novém nápadu):**
- owner 2026-12-04 ke skládačce Kenazu: *„každé slovo, které používáme, musíme umět vysvětlit … my si položíme takovou otázku a musíme si na ni odpovědět a předvídat, co model řekne“* → tabulka **pevné místo + proměnná → co znamená**, u ohně *„mokré dřevo = snaha, která napřed kouří, protože materiál není připravený“* (`docs/eval/2026-12-01-kenaz-sfery/kenaz-skladacka.md` §2, Z2) a sloupce *má být · může být · co asi řekne model* (§3);
- Gemini 2026-12-03 (https://share.gemini.google/tu525HtOppu4): mokré dřevo je zásah člověka do obrazu zevnitř; role **místo (obraz) · čin člověka · runa (co střet odhalí)**; mokré dřevo = *nedostatečně vyzrálá myšlenka, unáhlený krok, dobrý úmysl, který proces dočasně zbrzdí a zadýmí*; owner: kdo se cítí uvnitř obrazu, čtení si lépe osvojí;
- Gemini 2026-12-16 (U8dWtM0lzr3U): Kenaz *zadušení přebytkem* (víc hmoty, než unese vzduch, oheň zastaví) a *nedosušené dřevo* = práce, která se neudělá na začátku, se přesune dopředu a nabere váhu;
- owner 2026-12-15 k otevřenému vějíři: *„odpovez mi na stejnou otazku co si pod nim predstavujes“* (bScWBduTJ2V3) — stejná otázka jako dnes;
- Gemini 2026-12-20 (QRULwDKnl5ho): tři situace pod mokrým polenem (níž).
- postup obrazu 3.4 (c) echo (owner 2026-12-19): soudce odpoví, *which situation from ordinary life it reminds you of* — tatáž otázka zvenku, jen bez pevného znění a bez zapsané odpovědi u obrazu.

**Definice (bod 10, předpoklad, zapsaný jako řádek karty sfér a obrazů):** obraz má pevné místo a jednu **pohyblivou část**, obvykle čin člověka. Pod obrazem stojí odpověď na jednu pevnou otázku: *co si člověk může představit pod* tou částí ve svém životě. Ne *co představuje* (to chce jeden význam a zavře projekci). Odpověď: 2–3 všední situace z různých částí života, kde se děje totéž fyzikálně, co je v sázce, a dvě férové strany volby. Znění otázky je jedno pro všechny obrazy, protože každé slovo mění odpověď modelu (jako u Ask, kde čtení s vlastní otázkou drželo 0,79 proti 1,69 Asku s pravidly, lab výkladů oddíl 13). Pracovní EN znění k potvrzení (V-15): *What can a person picture under „the wet log“ in their own life?* Do textu čtení se nevypisuje.

**Vyplněno pro K61** *The fire is getting low, and the only log within reach is still wet.*
| pole | obsah |
|---|---|
| pevné místo | oheň, který slábne |
| pohyblivá část | jediné poleno po ruce je mokré (přiložit ho, nebo ne) |
| v sázce | teplo, které ještě zbývá |
| co si člověk může představit | (a) polovičatý nebo předčasný krok — nedotažený nápad, vynucená omluva, práce jen aby se něco dělalo — který napřed ubere tomu, co funguje (QRUL; tu525 „unáhlený krok“; Z2 „materiál není připravený“) · (b) krok, který dlouhodobě dává smysl, ale teď bere z posledních rezerv (QRUL) · (c) krok správným směrem, jehož první odezva je odpor, syčení, ochladnutí (QRUL; tu525 „dobrý úmysl, který zbrzdí a zadýmí“) |
| dvě strany (3.3a) | přiložit jediné, co je po ruce, i když ubere žár × nechat oheň bez paliva, než se najde suché |
| co asi řekne model (riziko) | útěcha „it will dry and burn“ (rada, slib) nebo tvrzení o čtenáři „you are adding wet wood“ (owner odmítl, EM:14) |

**Zkouška (až po V-15, bez API):** je to echo z postupu obrazu 3.4 (c) (*which situation from ordinary life it reminds you of*, owner 2026-12-19 „ok, do it“), jen zaostřené na pohyblivou část a v pevném znění; nová je jen předem zapsaná odpověď u obrazu. Totéž u K09 pochodně a K72 konvice; slepý čtenář (subagent) dostane jen obraz a otázku, bez našich řádků; shoda jeho situací s našimi = obraz nese napětí, nesoulad = pohlednice nebo jiná runa. Produkční model v další fázi (owner).

**Doplněk H219 (2026-12-21, ownerova slova Gemini, afe6im7CImq0):** owner sám řekl, že Zrcadlo má mluvit obecně a konkrétní situace pod obrazem patří Lucerně (otevřený vějíř, štítek oblasti); z tří situací K61 Zrcadlu odpovídá (b) *zátěž na poslední rezervy*, (a) a (c) jsou pro Lucernu. Řádek karty upraven. Single zůstává každodenní rituál, otázka na konkrétní situaci patří výkladům.
**Šev věty 3 × Zrcadlo (ověřeno v kódu, `v2/runar-character.js` SFERY_VETY):** pokračování věty 3 nese vlastní napětí `n` (bota: *the pace someone chose, and the pace set by what was never looked at* × *how little a thing is, and how much it weighed*), Zrcadlo se píše k napětí sféry (H208). Zrcadlo tak na jedno z pokračování sedět nemusí. Dvě cesty (rozhodne owner): pokračování jen uvnitř napětí sféry, nebo Zrcadlo k pokračování.
**Lucerna 2 konvice, znění (H219):** owner Gemini k větě *What hurries and what matters often arrive in the same voice.* napsal *„Tohle urcite zni lepe“* — proti schválené #178 *Urgency and importance often arrive in the same voice.* Otázka ownerovi V-17.

**Oprava 2026-12-21 (owner: nic nezapisovat bez prověření, žádné duplikáty):** všech 15 „nezapsaných“ nálezů z rejstříku Gemini prověřeno proti kartám, heslům, záznamu pokusů a labům — skoro všechno už zapsané jinými slovy, *zadušení přebytkem* owner zamítl (H182, #148). Tabulka s místy: rejstřík, oddíl „Nálezy prověřené proti repu“. Do karet nic nového.
Totéž platí pro definici výš: pole pod obrazem není nový pojem. Je to **otevřený vějíř** (čep a žebra, 2–3 místa v životě se stejným významem; `../2026-12-14-encyklopedie-run/zivotni-runa.md` §20, zásobník č. 2) a **katalog lidských situací** (`../2026-11-26-v4-sfery/knihovna/lidske-situace.md`, u Kenazu S3 „zapálí deset ohňů a žádný neuživí“, „každý čeká, že pro dřevo vstane někdo jiný“) použité na jeden obraz, ověřované echem 3.4c a odhadem modelu (`model_odhad`, `system-obrazu.md` §8). Nové je jen pevné znění otázky (H218). Řádek karty přepsán tak, aby na ty kusy odkazoval.

## 23. Pokračování jen uvnitř napětí sféry, Lucerna 2 konvice, jak dát modelu větu 1 (H220, H221, 2026-12-21)
**Lucerna 2 konvice (H220):** *What hurries and what matters often arrive in the same voice. What is pulling at you right now, before anything is done about it?* (#179). Owner to vybral v rozhovoru s Gemini; *Urgency and importance…* zůstává v kartě Lucerny jako „jak spíš ne“. Slepý čtenář B: obě PASS, *what hurries* méně obvyklá angličtina, ale mluvenější.
**Audit pokračování Kenazu v appce proti napětí sféry (H220, data `v2/runar-character.js` SFERY_VETY):**
| obraz | napětí sféry | pokračování (z3) uvnitř? | napětí pro větu 4 (`n`) |
|---|---|---|---|
| písek (S1) | 3.1a | obě ano | obě totéž, parafráze 3.1a |
| bota (S1) | 3.1a | obě ano (jít dál, nebo zastavit a vidět velikost) | dvě vlastní: *the pace someone chose…* a *how little a thing is…* — každé jedna strana 3.1a |
| vrchol (S1) | 3.1a ani 3.1b nesedí | ? (pochodeň ukáže cestu, kterou skryla tma) | *what is now seen, and what will be done with it* — děj sféry (co jednou vidíš, zůstane), ne schválené napětí |
| lžíce (S2) | 3.2b | obě ano | 1 = 3.2b; 2 *forcing the plan through, and what it breaks* = strana 3.2b |
| tužka (S2) | 3.2a | obě ano | dvě vlastní, strany 3.2a |
| konvice (S3) | 3.3c | ano | parafráze 3.3c |
| oheň na pláži (S3) | 3.3b | všechny tři ano | tři vlastní, strany 3.3b |
| plamen od plamene (S3) | 3.3d (čeká, první vlna; otevřené #54: předané světlo do Keeping the Flame nepatří) | obě ano | dvě vlastní, strany 3.3d |
Závěr: pokračování (z3) drží napětí své sféry všude kromě vrcholu. Šev zůstává jen v `n`: věta 4 dostává vlastní znění, ne napětí z hesla, na které se píše Zrcadlo. Proto otázka V-19 (vrchol) a návrh níž.
**Kritika k H221 bod 3 (model píše všechny věty, „zachovej větu 1“ asi nic neudělá):** změřeno ve v2 (`../2026-11-26-v4-sfery/system-obrazu.md` §8, n = 53, EN, sol): model obraz dá vždy do věty 1, ve dvou třetinách opíše aspoň tři slova za sebou a přidá 5–7 vlastních. Pokyn tedy drží jen napůl, tvoje tušení sedí. Lépe: (a) **větu 1 postaví appka** z hotového obrazu (EN i ověřená IS) a model píše věty 2–4 s obrazem jen jako souvislostí; (b) **věta 4 dostane napětí z hesla** odkazem (Kenaz 3.1a), pokračování nese jen značku, kterou stranu ukáže, a stroj hlídá, že každé pokračování ukazuje na schválené napětí. Věta 4, Zrcadlo i Lucerna pak stojí na jednom napětí z jednoho místa. Proti sobě: napětí v hesle je psané pro pisatele, `n` bylo laděné pro čtení (H206) a sol vstup opakuje doslova (`kostra/slova-pro-model.md` bod 1); věta 1 vložená appkou může drhnout v návaznosti na větu 2. Rozhodne jen malé měření produkčním modelem (V-20). Návrh (b) přišel i z labu výkladů 38.3.
**Doplněk (týž den):** lepší cesta než (b): znění `n` zůstává (laděné pro čtení), každý obraz jen nese odkaz `napeti` na schválené napětí v hesle (písek, bota 3.1a · lžíce 3.2b · tužka 3.2a · konvice 3.3c · oheň 3.3b · plamen 3.3d; vrchol čeká na V-19). Výstup modelu se nemění (golden 0/40), Zrcadlo, ✦ a Lucerna se vybírají podle odkazu. Stejné přiřazení nezávisle došlo z labu výkladů 38.3. V-20 tím zůstává jen pro větu 1 z appky.

## 24. Gemini dw3MqZaCaJrH: tvoje čtení z appky, odhalená verze, celý Kenaz (H223, 2026-12-22)
**Pozor na podklad:** Gemini měl soubory z 2026-12-20 (lab do §20), ne dnešní stav. Neplatí proto: appka na sedmi sférách (od DECISIONS 2026-12-20 (6) tři), vrchol K26 ze Sowila (od H217 pochodeň K09), (oprava 2026-12-22: tvrdil jsem, že Gemini chce znovu měnit i ✦ S1, 3.2b a 3.3d; to platilo jen pro starší výměny téhož rozhovoru, v poslední je vede jako schválené).
**Ověřeno v kódu a v datech (platí):** appka v5.57 dává u obrazů Kenazu se sférou tři pokyny proti kartám V4:
1. věta 2: *Then one sentence about people rather than the picture…* (SFERY_VETY_POKYN.v2) × karta single řádek 2 *names the rune inside the action of sentence 1* (H127); ve dvou produkčních čteních z 2026-12-22 věta 2 vyskočila z obrazu (*Kenaz names how you can attend…*, *Kenaz points to how a small, repeated irritation…*);
2. ✦: *…as a question or as something noticed…* (`v2/runar-character.js` ř. 2190) × karta myšlenky *never a question* (H210);
3. zdroj ✦ konvice *Later is also a decision.* × schválená ✦ sféry 3 *What waits until later still takes up room in the day.* (#117); appka dala *Putting something off is a choice too.*
a věta 4 písku dala anketu *do you keep walking with it, or stop to look?* (karta single řádek 4: nikdy „A, nebo B?“ jako anketa, H208).
**K61 a napětí 3.3a nesedí:** heslo 3.3a je *the time it costs to go back to it × what cools while it waits*; mokré poleno je *přiložit jediné, co je po ruce, i když zakouří × čekat na suché a riskovat, že oheň vyhasne* (QRUL, Gemini 3.3e, lab §22). Záznam #177 a §22 ho vedou pod 3.3a.
**Odhalená verze (H223):** varianta bez předmětů zní jako článek o soustředění a splývá se Zrcadlem; titulky uvnitř vět lámou rytmus. Klíč a vějíř patří pod obraz (pro pisatele, případně na klik), čtení zůstává obraz. To potvrzuje H218 (pole pod obrazem, do čtení se nevypisuje) a dvě dřívější měření: napětí bez slov řemesla dvakrát neprošlo (lab výkladů 36.4), lidská situace napřed a mapovací klíč jsou zapsané od 2026-12-02 (`../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-lidsky-vyznam-napred.md`). Nové a užitečné: **test dvou scén** (z jednoho napětí musí jít dva různé obrazy, jinak je napětí převlečený popis jednoho obrazu) — v repu nebyl.
**Produkční data k H218:** 2026-12-22 se owner v Asku zeptal *What is the image pointing to?* (Kenaz, písek); model odpověděl k věci (*the difference between feeling a small irritation and knowing what causes it*). Jeden vzorek, ne měření.

## 25. Kenaz v5.58: věta 2 v obraze, otázka bez ankety, vrchol v 3.1b, napětí 3.3e (H224, 2026-12-22)
Owner poslal odpověď Gemini na otázky 19, 21 a 22: *„dava ti gemini odpoved smysl. pokud ano tak udelej.“* Provedeno, s jednou výjimkou: tvar ✦ (výrok × otázka) si owner sám v téže zprávě znovu otevřel, proto pokyn ✦ zůstává.
**Věta 2** (tři varianty na obraz, slepý čtenář A vybral): písek *With each step Kenaz points at the same small spot, and no one has looked there yet.* (jediná opravená po čtení, konec podle jeho poznámky) · bota *Kenaz keeps pointing at the boot, and no one has looked inside yet.* · pochodeň *Kenaz is that small circle on the ground, moving on with whoever carries it.* · lžíce *Kenaz is where the blade meets the knot, and the wood now has its say about the spoon.* · tužka *Kenaz waits in the faint line, where the shape is only just beginning to show.* · oheň *Kenaz is the low flame they all lean toward, and it lives on what someone brings.* · svíčka *Kenaz is down to one flame, and the dark wick is within its reach.* · konvice schválená (#165).
**Věta 4:** *…inside this scene, one that asks what, how or where…*; písek dostal napětí bez „or“ (3.1a), konvice *a call that would not wait, and what is left of the thought it cut short* (3.3c).
**Vrchol v 3.1b** (dvě pokračování z losu): *At the edge of its light a narrow path turns off, and behind the torch no one has slowed down.* · *At the edge of its light stands a signpost pointing back, and behind the torch the talking goes on.* Obě PASS; třetí (*fresh footprints, their own*) neprošla.
**Napětí 3.3e a test dvou scén:** *what the only help at hand takes before it gives × what runs out while better help is awaited*. Test vydal dvě různé scény (suchá pumpa zalitá posledním hrnkem vody · tříska a neobratný kamarád), žádná strana nezní správně. Čtenáři nejjasnější znění (*using what is at hand, though it is not ready × waiting for what is ready…*) nevzato: scény k němu byly nedozrálé brambory a nezralé ovoce, tedy Jera. Slabina: samo znění 3.3e říká málo o ohni a blíží se Nauthizu (nedostatek), u Kenazu ho drží až obraz.
**Zkušební čtení** (7, podagent sonnet z hotových promptů, NE produkční model): věta 2 v obraze 7/7, anketa 0/7 (jedna otázka má v sobě „nebo“, ale ptá se, co se změní). Dřív tím prošla vada: v pokynu zůstalo nevyplněné `{R}`; opraveno a `verify_image_pin.js` to teď chytá (ověřeno na té chybě). U tří obrazů bez člověka přidal do věty 1 „your“ (*Your torch*, *Your pencil*, *Your chair*) proti T21: pokyn věty 1 pořád zní „in your own words“ → V-20.
**Oprava mého zavření v BACKLOGu (2026-12-21):** položku „Konvice: druhá věta o jedné věci naráz“ jsem zavřel jako překonanou, ale zdroj té věty v appce dál byl a 2026-12-22 z něj vyšlo *you can attend to only one thing at a time*. Zavřená je až teď.
**✦ výrok × otázka (V-23):** otázka v ✦ nevznikla omylem, owner ji povolil 2026-09-30 (DECISIONS 2026-09-30 (8), v2) a H210 ji pro V4 zrušil. Návrh labu: ✦ výrok (to, co si člověk odnese), protože otázka stojí hned nad ním ve větě 4; dobrá otázka se neztratí, patří do runy dne (#128), věty 4 nebo Lucerny 2 (#114 → #173).

## 26. ✦ napůl výrok a otázka, a kdy která (H226, 2026-12-22)
Owner k V-23: *„od ted to delame cca 50 na 50 uvidime co bude sedel lepe. bylo by dobre vymyslet kdy je lespi pouzit otazku a kdy zase verdikt“*. Do té doby tvar vybíral model (*as a question or as something noticed*) a v obou produkčních čteních z 22. 12. i v 7 zkušebních z §25 dal výrok; napůl by to samo nevyšlo.
**Pravidlo ke zkoušce:** pokračování (věta 3) nechá děj otevřený → ✦ výrok: scéna visí, člověk dostane něco, co se dá držet. Pokračování děj uzavře (zrnko na dlani, dřevo puklo, někdo přinesl dříví) → ✦ otázka: scéna skončila, otázka ji otevře do života. Jde to měřit, protože uzavření je vidět ve větě 3 a je zapsané v datech.
**Rozdělení:** 7 z 16 pokračování uzavírá děj; v zadáních vychází otázka 19 ze 48 (los přes obrazy). Otázky: bota *What is lighter once it has been looked at?* · lžíce *Where does a plan end and the thing itself begin?* · tužka *Where does enough stop and too much begin?* · oheň *Who notices the thing that everyone leaves to someone else?* · svíčka *What is there less of after it has been shared?*
**Slabiny:** po otázce ve větě 4 přijde hned druhá; drží je od sebe jen to, že první je v obraze a druhá ne. Lžíce má obě pokračování uzavřená, takže dostane vždy otázku. U těžkých run může otázka znít jako výslech; pravidlo se tam nepřenáší, dokud ho owner neposoudí na Kenazu.

## 27. Věta 2 má říct, co se skrývá v obrazu; ✦ ze tří otázek (H228, 2026-12-22)
Owner k větám v5.59: *„jmenovat runu timto zpusobem nefunguje“*, u lžíce *„myslenka prebira co je v obraze a jen to naziva veci. spatne.“* a postup: co představuje nůž a suk, co se může skrývat pod sukem, a z toho teprve ✦.
**Příčina.** Věta 2 má v podkladech tři definice: owner 2026-12-03 *„vysvetli co se skryva v obrazu misto toho aby prodluzovalo obraz do nekonecna“* (H53), Gemini vnitřní kompas (H57), runa uvnitř děje (H127, ownerovo „ano“ na mou otázku). Větu, kterou owner nazval „super“ (V29), napsal prompt podle H53: *Kenaz names how your attention can rest on only one thing, while what waits beyond it keeps calling.* Vzor konvice *Kenaz lights only the page* drží jen proto, že Kenaz je světlo a rozsvítit stránku umí; přenesený na botu, suk a tužku dal runu, která ukazuje, stojí a čeká. V §24 jsem rozpor appky s H127 hlásil jako vadu appky a H53 nedohledal.
**Sloveso.** *names* a *speaks of* mají v korpusu anglických textů o runách 0 výskytů (`../2026-10-06-sloveso-korpus/README.md`); doložené je *is about*. *Shows how* doložené není, ale Kenaz je světlo a model ho tak psal sám.
**Zkouška** (podagent sonnet, tři kola, celá čtení). Kolo 1, tři podoby věty 2 u tří obrazů: význam se jménem × runa v ději (v5.59) × význam beze jména. U písku a lžíce vyhrál význam, runa v ději poslední (lžíce: „nic“ ze života; písek: *kdo je „no one“?*); u ohně vyhrála runa v ději, protože Kenaz tam je oheň. Beze jména to čtenář bral jako přirozené, ale „Kenaz ze čtení zmizí“. Kolo 2: věta 2 vybavila věc ze života 8/8, ✦ šla dál než věta 2 8/8 (kolo 1: 3/8). Kolo 3: opravené řádky. Čtenář je pokaždé jeden a není to člověk; rozhodne owner.
**Gemini (lWhB1OmA6EMi):** platí: Kenaz má v osmi obrazech pět podob, lidé u pochodně se zjeví až ve větě 3, 4× *the page* v konvici. Nebereme: ✦ jen výrok podle H210 (přebito H226), vypustit jméno runy (owner V29 pochválil větu, která runu jmenuje; H127 *„kdyz uz je to o runach“*), 3.3e přes „nepřipravené palivo“ (test dvou scén vedl k Jeře, §25). K úvaze: větu 4 psát předem, ne modelem.
**Slabá místa návrhu:** osm vět začíná *Kenaz is about / shows how*, při opakovaném tahu téže runy to bude znít stejně; vrchol a svíčka jsou nejslabší (neuvedení lidé, *takes her candle*); ✦ lžíce dává plánu rozum, druhému čtenáři to přišlo strojené.

## 28. Vzor je způsob překladu: jak to v životě funguje (H231, 2026-12-22)
**Co owner pochválil** (rozhovor UpxOcZct1yZ9): bota 1 *„Dokud se s tím dá fungovat, jde energie do obcházení potíže místo do zjištění, co ji skutečně působí.“* · bota 3 *„Navenek všechno běží dál jako dřív, ale uvnitř se už každý další krok přizpůsobuje jednomu místu, které bolí.“* · lžíce *„vnitřní překážka, která tam byla od začátku, jen nešla zvenku vidět“* · konvice *„odchod sice vyřeší naléhavost, ale nit se při návratu nemusí vrátit ve stejné podobě“*. Dřív (2026-12-08) pět zrcadel kovadliny *„Hodne univerzalni“* (#136) a věta *While a thing is in motion… once it sets, every change costs far more* (#138, *„téměř dokonalá“*).
**Co mají společné:** nic z toho nejmenuje, o čem obraz je. Říká, jak to chodí: co člověk dělá místo toho · co je vidět zvenku a co se děje uvnitř · co to může stát (*nemusí, ne vždy*), bez slibu a bez rozsudku. Mých osm vět z §27 (*Kenaz is about the small thing…*) byly štítky.
**Zkouška** (podagent, 7 čtení, u tří obě podoby): mechanismus řekl čtenáři víc o životě u boty a ohně; u lžíce vyhrál štítek, protože *from the start* četl jako povahu člověka (opraveno na plán, který narazí na něco, co tam bylo). Vybavil si vážnější věci než v §27: mlčení v manželství, zapomínajícího otce, bouli, o které se nemluví. Hranice: jeden čtenář, model.
**Gemini k #185** (výměny 43, 44): platí šablona *is about*, svíčka mířila ke Gebo (H230 podobně: runa přes svou sféru; svíčka teď stojí na M6), pochodeň měla mluvit do prázdna. Přibírá se *otázka 0*: nepatří věta spíš sousední runě? (heslo oddíl 4 a 9). Nebereme jeho slovesa *marks, catches, holds, tests* (korpus: pro runy nedoložená, D 2026-10-06 (7)).
**Riziko:** věta 2 a Zrcadlo teď berou z téhož místa. Věta 2 smí udělat jen jeden pohyb, Zrcadlo tři (T28). A sedm vět začíná *Kenaz shows how*: při častém tahu to bude slyšet.

## 29. Čtení nesmí prozradit, co přijde; runa dne z myšlenky (H233, 2026-12-22)
**Co se stalo:** sedm čtení #187 šlo ownerovi, aniž na nich někdo hledal prozrazení. Pravidlo (T25), pevný pokyn slepého čtenáře i upravené obrazy z rozhovorů s Gemini 6. a 7. 12. existovaly; lab použil vlastní zadání. Kniha selhání 2026-12-22 23:00.
**Kde to prozrazovalo:** písek *something small* → čtenář uhodl zrnko · tužka *the paper is thin* a věta 2 *the very push… can also damage it* → věta 3 celá (jistota 4 z 5) · svíčka *but not yours* → zapálí ji od tvé (4) · bota *not into finding out what it is* → říká, co se mělo udělat.
**Metoda:** čtenář dostane jen věty 1 a 2 a hádá větu 3 s jistotou 1–5 (od teď v pokynu, část A). Starou a novou podobu četl vždy jiný čtenář. U kola s pevným pokynem dostal čtenář obě poloviny naráz, takže odhad nebyl čistý; poslední kolo mělo jen první polovinu.
**Výsledek:** tužka 4 → 3, pochodeň 4 → 2, svíčka 4 → 3, písek už k zrnku nevede. Otázky písku, lžíce a pochodně přepsané a přečtené; svíčka je nejslabší, její poslední znění nikdo naslepo nečetl. Lžíce 2–4 a oheň 4 jdou uhodnout dál; u ohně čtenář jmenoval obě pokračování (někdo přiloží, nebo nikdo), což je otevřený začátek, ne prozrazení. Hranice: sedm běhů, model, n = 1 na větu; rozdíl o jeden stupeň nic nedokazuje, nesou ho slova, která čtenář označil.
**Runa dne z ✦:** ráno otázka, večer výrok ze stejného napětí (nápad ownera). Vady návrhů: řekne ✦ předem, nebo je zamotaná. Opačný směr (ráno výrok, ✦ otázka) se jedním návrhem nepovedl.
**Vývoj obrazů:** nový oddíl v `docs/runy/kenaz.zkouseno.md` „How each image grew“: motiv, cesta po řádcích, kde se odbočilo špatně, co platí teď.
**Dál visí:** všech sedm vět 2 začíná *Kenaz shows how*, čtenáři to čtou jako vzorec.

## 30. Jedna myšlenka; písek, lžíce, svíčka a mokré poleno; kde se člověk pozná (H234, 2026-12-22)
**Vada labu:** dvojici *ráno otázka × večer myšlenka* si lab vymyslel; v kartách ani u ownera nikde není. Karta runy dne opravená. Druhá vada: §29 tvrdil, že mokré poleno nemá čtení. Má: čtení z appky 2026-12-04 (rozklad ca12831e) a tři významy od Gemini (§22).
**Zdroj tří oprav:** skrýt ve větě 1, ukázat ve větě 3 (T25). U svíčky nestačilo měnit slova: zhaslá svíčka vedle hořící sama řekne, že ji někdo zapálí (4–5), proto začíná ve chvíli, kdy se knoty dotknou.
**Where a person may recognise themselves (for us, H234; the blind readers named the ones marked *):**
| reading | in a life |
|---|---|
| sand | A thing that annoys but can be put up with: a sore tooth*, a small friction with a colleague*. Months go by, and only afterwards does it show how much attention it took. |
| boot | One remark that is still felt a week later*, or an unpaid bill that keeps someone from opening any post*. Once it is looked at, it is smaller than it felt, and it did hurt. |
| spoon | A plan that ran well until something turned up that nobody had reckoned with: an illness, a lost job*, a damp wall in the middle of a renovation*. What comes of it is not what was planned, and yet it is something. |
| pencil | Saying a thing so carefully that nobody hears it, and then so hard that it hurts*. |
| beach fire | A family or a group of friends where everybody likes to come and one person always arranges it*. Everyone can see it is fading, and each waits for another. |
| torch | Knowing before the others: that a parent is forgetting things, that the company will let people go*. The person carries it alone and weighs whether to say it. |
| candle | Teaching someone a craft or a family recipe, handing over work one has built*. It lives on only if it is let go, and it will not be quite the same. |
| wet log | A new colleague in the busiest week*, a relative who comes to help and has to be shown everything*. Help that takes strength before it gives any. |
**Věta 2 bez *Kenaz shows*:** šest tvarů v záznamu #195; ve čteních #193 a #194 stojí bez jména runy. Proti: jméno runy ve větě 2 chtěly dřívější záznamy (Gemini S:1418, pokyn slepého čtenáře). Rozhodne owner (V-30), pokyn čtenáře se do té doby nemění.
**Hranice:** šest běhů, model, n = 1 na větu; svíčka a poleno mají větu 2 čtenou jen s větou 1, ne v celku.

## 31. Los druhé věty a všech jedenáct čtení Kenazu znovu (H235, 2026-12-22)
**Co se bere z v2:** střídání řešil los rámů (`ESSENCE_FRAMES`) a sáček `_seasonBagPick`, který každou možnost rozdá jednou, než se něco zopakuje. Co se nebere: pokyn se slovesem, model ho opisuje (`kostra/slova-pro-model.md`). Proto hotové věty ke každému obrazu, ne pokyn „napiš tvar d“.
**Návrh losu:** sáček na runu se čtyřmi místy, jméno na jednom. Ve čtyřech čteních Kenazu po sobě tedy zazní nejvýš jednou; u obrazu, kde věta se jménem neprošla, nezazní vůbec. Není v kódu.
**V appce:** 12 zapnutých obrazů Kenazu, z toho svíčka jen kolem Vánoc; plán vět má 8. Bez plánu: hrnek (#197), dřevo na pláži (#198), mokré poleno (#196) a čára u lampy K47 (❌ owner 2026-12-03, ve v2 nechaná na jeho slovo).
**Co našli slepí čtenáři:** jméno runy nevyhrálo u žádného z jedenácti obrazů. Dvojníci: písek a bota (v appce podskupina, nabízí se jeden), oheň a poslední dřevo (táž pláž), tužka a konvice (list papíru). Silné: věty 3, kde se něco stane; slabé: věty 2, ve kterých je dvakrát *something*.
**Rozpor čtenářů, neřešeno:** ✦ pochodně *Silence does not put a thing back in the dark.* — první čtenář dobrá, druhý výčitka tomu, kdo tají těžkou zprávu. Owner čtení schválil (H234).
**Where a person may recognise themselves (for us, H234):**
| reading | in a life |
|---|---|
| crack in the cup | One day a person sees how old a parent has become*, or that something they took for sure has a weak place. Nothing has happened yet, and still they behave differently. |
| last driftwood | The last evening of a holiday*, the last day with people who will go their own ways, the last months with someone*. What had no room before gets said. |
| kettle | Work interrupted by a child, a phone or a visitor*. The interruption was right, and the thought is still not the same afterwards. |
**Hranice:** tři čtenáři (model), každý celek četl jeden nebo dva; oprava věty 3 lžíce a poleno čtené jednou.

## 32. Zrcadla Kenazu ke zbylým napětím první vlny (2026-12-23)
**Co chybělo:** Zrcadlo se píše ke každému napětí (H208). Hotové bylo jen 3.3c (konvice, #171); u Taking Shape stálo #138, česky a psané z kovadliny, která z appky odešla.
**Texty:** záznam Kenazu #205–#209 (3.1a, 3.1b, 3.2a, 3.2b, 3.3b), balík `ee5313fd37`. Jen EN.
**Slepé čtení** (část B pevného pokynu, čtyři čtenáři, v každé dávce schválené #171 jako kontrola: 4× PASS): 3.1a a 3.2a prošly hned, 3.1b na druhé znění, 3.2b po *often*, 3.3b po třech přepsáních; jeho poslední znění naslepo nečetl nikdo.
**Čekající nápady karty:**
| nápad | výsledek |
|---|---|
| N9 pokrytí sady | odpor 3.1a · vlastní reakce 3.1b · načasování 3.2a a 3.3c · směr 3.2b · slepé místo 3.1a a 3.3b · zdroj = první věta každého. Slabé místo: člověk, kterému je dobře. Pět ze šesti končí ztrátou nebo cenou, jen 3.2b ne |
| N22 definice opory | první věta každého jmenuje sílu, která opravdu funguje, dřív, než se ukáže tření (co člověk snese, ohled, péče, jasná představa, někdo se stará). Drží, píše se podle ní |
| N23 sedm podob | chybí *potvrzení toho, co už běží* a *špatně položená otázka*. Patří k druhému Zrcadlu téhož napětí, ne do první vlny |
| N7 plynulé vyprávění | nezkoušeno |
**Where a person may recognise themselves (for us, H234; the lab's own guess, the readers were not asked):**
| Mirror | in a life |
|---|---|
| 3.1a | A pain or a debt one has learned to live with. It works, so nobody asks how much it takes. |
| 3.1b | Someone sees that a friend is drinking more, or that a parent is forgetting, and says nothing so as not to hurt them. |
| 3.2a | A letter, a meal or an apology that was good, until one more sentence was added. |
| 3.2b | A wedding, a house or a child brought up: it came out differently from the plan, and it is real. |
| 3.3b | The person who always arranges the family dinner, and spends it in the kitchen. |
**Hranice:** čtenáři jsou model, n = 1–3 na text.
## 33. Tři Zrcadla znovu; Kenaz zatím z hotových textů (H238, 2026-12-23)
**Zrcadla:** owner u 3.1a, 3.2a a 3.2b vytkl stejný začátek (*… a thing*). Nová znění: záznam Kenazu #212–#214, balík `00e57b504b`. Ke každému dvě verze, obě přečtené naslepo dvěma čtenáři (#171 jako kontrola PASS); vybraná verze prošla vždy u obou. Poslední úpravy slov četl znovu jeden čtenář.
**Slabé místo sady:** všech šest má stejnou stavbu (obecná věta → komplikace → tichý závěr). Začátky se teď liší, stavba ne.
| Mirror | in a life (for us, the lab's own guess) |
|---|---|
| 3.1a | A sore back or a bill put aside: one lives with it, and never finds an afternoon to see how much it takes. |
| 3.2a | One more brushstroke, one more sentence in a letter, one more word in an apology. |
| 3.2b | A house, a wedding, a garden: it is not what was drawn, and it is there. |

**Hotové texty v appce (v5.60):** `SFERY_VETY.Kenaz` = jedenáct celých čtení i s ✦. Model dostane text a vrátí ho slovo od slova. Platí pro angličtinu bez vlastní otázky; s otázkou a islandsky jede dosavadní cesta. Oblast, hledání, záměr ani jméno text nemění. Věta 2 má sáček čtyř míst, jméno runy je na jednom z nich a jen tam, kde prošlo čtením (bota, vrchol, tužka, oheň, poleno).
**Slepé čtení osmi celých čtení** (jeden čtenář, pevný pokyn, část A): věty 1 a 3 bez chyby 8/8. Výhrady k větám 2, 4 a ✦, které předchozí čtenáři neměli: ✦ tužky bere *pressing* z obrazu · ✦ dřeva *warmth* se drží ohně · otázka hrnku a lžíce E4 · věta 2 pochodně napovídá větu 3 · ✦ polena převypráví děj · *live on* u svíčky může truchlícímu znít jako smrt. Nic z toho se neměnilo, rozhoduje owner nad celým čtením. Jediná změna textu: otázka hrnku měla *tomorrow* proti pevnému pravidlu T09, teď *next time*; pravidla pro texty nově hlídá i `scripts/verify_image_pin.js` na textech v kódu.
**Hranice:** doslovnost na produkčním modelu nezměřená (API bez ownerova ano). Doklad je jen z labu T2 (věta 1 doslova 36/36) a ze zkoušky podagentem (sonnet, celé zadání i s pokyny postavy, 4/4 na znak stejné). Pokyn postavy „second person“ jde proti textům bez *you*; podagent dal přednost zadání čtení. Texty se budou opakovat, to je cena mezikroku.

## 34. Zrcadlo z textu čtení (H241, 2026-12-23) — čeká na ownera
**Zadání:** *by someone* a *many things* v #214 a #213 pryč nebo jinak; ověřit, jestli Zrcadlo může vzniknout z textu čtení dobrou otázkou jako Ask. Vlastní odpovědi zapsané před otevřením rozhovoru s Gemini
(EqQyeP2WkqFj); ten o těchhle dvou větách nemluví, řeší výklady, stín runy a Lucernu 1.

**Co už umí produkce** (`najdi_cteni.js`, 35 odpovědí Asku na otázky „without the image“ a „plain words“, od 2026-09-24):
| co | kolik z 35 |
|---|---|
| zjevná scéna nebo věc z obrazu | skoro nikde (čtené jen odpovědi, s jejich čteními neporovnané) |
| začíná jménem runy (*X is the rune of…*) | 34 |
| oslovuje *you / your* | 33 |
| tvrdí něco o člověku (*you have, you are…*; počítáno vzorem, jen odhad) | 17 |
| pojistka (*does not say, leaves open…*) | 24 |

Odložit obraz tedy model nejspíš umí. Ve zkoušce níž se nevrátila žádná věc z obrazu, slepý čtenář našel jen slabé ozvěny (*gone cold*, *good seat*, *the point*). Dnešní otázka ale chce výklad runy, ne lidskou situaci; Zrcadlo potřebuje jinou otázku.

**Zkouška:** pět hotových čtení (konvice, oheň, vrchol, tužka, lžíce), sonnet, jeden nástřel. A = jen čtení a otázka *Leave the picture behind. Where does the same thing happen between people, or inside an ordinary day?* · B = totéž a obě strany napětí.
Vedle nich psaná Zrcadla (#171, #209, #206 a nové verze). Dva slepí čtenáři: porovnání bez původu, chyby pevným pokynem.
| | A jen čtení | B čtení + napětí | psaná z napětí |
|---|---|---|---|
| patří právě k tomu čtení | 4 z 5 | 0 z 5 | 0 z 5; „could stand behind any text“ u 4 z 5 a u 3.1b „any secret“ |
| první v pořadí | 2 | 1 | 1 (3.1b *neither can hand it back*); páté vyhrála #220 v prvním znění |
| bez chyby u pevného pokynu | 2 z 5 | 2 z 5 | schválená v tomhle kole nečtena |
| zvuk | *People often… may… rarely nothing* | *X keeps… But…* | krátké věty s koncem, nejlíp zapamatovatelné |

Nejlepší nástřel A (tužka): *People sometimes feel that what they mean is not getting through, so they say it again with more force.* To je lidská situace přímo z obrazu; naše *One more try* z napětí ji minulo.

**Závěr:** owner má pravdu v tom hlavním, zdrojem má být čtení. Napětí v zadání nepomohlo. ⚠️ Opraveno v §35: hlas nechyběl modelu, zkouška neměla Rúnarovu postavu z promptu. Tehdy: Chybí Rúnarův hlas: samotný model píše opatrnou psychologii a u pěti čtení začíná stejně, což je přesně vada z H238.
Nová #220 a #221 jsou proto psaná ze čtení, krátkými větami.
**Další krok (V-35):** model z appky, jedenáct hotových čtení po jednom. Rozhodne: obraz pryč, bez tvrzení o člověku, začátky pokaždé jiné.

**Stín runy u single:** jen v hesle (`docs/runy/kenaz.md` oddíl 3, řádek Shadow u každé sféry, znění 🔶; oddíl 6 too much / missing). Do žádné vrstvy čtení ho nic neposílá. Nejblíž je Zrcadlo: napřed opora, pak kde to dře (H128).
**Gemini, výměny 56 a 57:** platí: domov stínu je Zrcadlo; hlavní text drží jedno téma; Lucerna 1 od Standardu (H126), Lucerna 2 mindfulness. Neplatí: Zrcadlo jako 2–3 různé polohy a „jasně pojmenuje, kde se to překlápí do stínu“;
Zrcadlo je jedna obecná situace (H122) a pojmenovaný stín zní jako verdikt.

**Meze:** sonnet není model z appky · n = 1 na buňku · otázka A nevyladěná · poslední slova #220 a #221 po čtenáři nikdo nečetl · psaná Zrcadla měla u schválených textů jen porovnání.

## 35. Stín runy, hlas a rozdíl mezi Zrcadlem a Lucernou 1 (H243, 2026-12-23) — čeká na ownera
**Zadání:** (8) je v Asku Rúnar? · (10) kde ve V4 byl stín a kam patří, vyřeší spor Zrcadlo × Lucerna 1? · (11) vyzkoušet · ke Gemini: kde má stín nejlepší místo, když Zrcadlo zní jako překlad; přehlédli jsme ještě něco?
Vlastní odpovědi zapsané před otevřením SrAtUd0VzHbm; odpovědi na výměny 58 a 59 zapsané po ownerových otázkách a před odpověďmi Gemini.

**Kde stín byl.** (a) Sféra: owner ke Gemini *„je to co runa znamena a pak jeji stinova strana ne?“* (Sféry runového výkladu, výměna 12). (b) Věta 3: P16 (2026-11-09), P20 a owner 2026-11-24 *„take stin“*,
rozbor Kenazu 2026-12-04 oddíl 8 C, `kruh-rozbor.md` oddíl 5. (c) Napětí dostalo pěti posuny **dvě oprávněné strany** (H184, H206) a věta 3 se stala posunem s losem. Stín zbyl jen v hesle a jako cena každé strany (H208).
V jedenácti hotových čteních se přesto děje v pěti (můj rozbor, nikdo jiný ho nečetl): věta 3 u tužky, vrcholu a ohně, věta 2 u písku a boty.
**Schválená Zrcadla** (#171, #206, #209) a pochválené #138 končí obratem nebo cenou; #221 a #212 ne. Vzorová věta runy dne H125 (*Generosity stops being a gift the moment…*) je taky bod obratu.

**Hlas v Asku** (produkce, EN; počítáno vzorem, půlky dat se shodují):
| | n | pojistka (*does not say, leaves open, may be…*) | abstraktních slov na 100 | slov na větu |
|---|---|---|---|---|
| Opus | 141 | 29 % (25 / 32) | 1,2 (0,9 / 1,5) | 15,8 |
| sol, dnešní model | 152 | 67 % (69 / 64) | 2,6 (2,8 / 2,4) | 14,3 |

Prompt přitom jednoduchost žádá: *He speaks directly and warmly… Avoid abstract, mystical-sounding lines that say nothing plain*. Meze: otázky a verze promptu se mezi obdobími měnily, rozdíl tedy není čistě modelem.

**Oprava §34:** zkouška tehdy dostala z Rúnara jednu větu. Teď skutečný `buildSysPrompt` a otázka *spoken simply, the way he would say it across a table*; zákaz jmenovat oblast tu chyběl. Šest čtení, sonnet, jeden nástřel.
| slepý čtenář, porovnání | A bez stínu | B se stínem sféry | psaná rukou |
|---|---|---|---|
| říká něco, co čtení neřeklo | 6 z 6 | 6 z 6 | 3 z 6 (prázdné: písek #212, lžíce #221, schválená konvice #171) |
| mluví prostě, ne jako článek | 5 z 6 | 6 z 6 | 1 z 6 |
| zní jako verdikt nad lidmi | 0 | 3 z 6 | 0 |
| lepší z dvojice A × B | 4 | 2 | — |

⚠️ Závěr níž padl v §36: scéna do Zrcadla nepatří (H219, H244) a soudce tu měl špatná měřítka. **Co z toho tehdy plynulo:** překlad léčí hlavně **jedna konkrétní lidská situace**, stín až potom. Stín vložený do zadání jako řádek vede k soudu nad lidmi (*Some people hold to every part of the plan until the whole house is sour*).
Funguje, když se stane jako **následek** (*nobody enjoys it*). Rada Gemini poslat modelu řádek stínu tedy neplatí bez výhrady; model z appky se musí zkusit v obou ramenech.

**Návrh rozdělení:** čtení: stín se smí stát, nikdo ho nejmenuje · Zrcadlo: kde se dobrá věc obrátí · Lucerna 1: podle čeho se pozná, na které straně obratu to je · Lucerna 2: mindfulness beze stínu. Dvojice Zrcadlo + Lucerna 1 (tužka, lžíce): čtenář slyšel v Lucerně něco nového v obou.
Rizika: 25 run podle šablony „dobré, dokud se to nezvrhne“; u těžkých run je druhou stranou světlo, ne stín (`v2-vyklad-z-v3` A4); obrat nesmí děsit.

**Nová znění** (balíček 75d0f7f159):
> Zrcadlo lžíce (#225): The day is planned to the last hour, and halfway through somebody gets tired. The plan can still be kept, and it is. In the end everything happens just as it was meant to, and nobody enjoys it.
>
> Zrcadlo písek (#226): Two people leave one subject alone, because it always ends badly, and their evenings are calm. They both learn the way around it. Only somebody new at the table notices how much is left out.
>
> Lucerna 1 tužka (#227): Some words need saying twice, because the first time nobody was listening. Others were heard the first time, and it is the answer that is missing.
>
> Lucerna 1 lžíce (#228): A plan helps while it tells people what to do next. When they mostly talk about keeping to it, the plan has become the work.

Slepý čtenář s pevným pokynem: v prvním znění tři chyby (lžíce čas slovesa, písek nejasné *it*, Lucerna tužky prázdná). Po opravě prošla všechna čtyři. Rozdíl Zrcadlo × Lucerna u tužky posuzoval čtenář ještě na jejím prvním znění.

**Gemini, výměny 58 a 59, co platí a co ne:**
| bod | verdikt |
|---|---|
| tužka má obrat, lžíce je překlad s útěchou na konci | platí, potvrdil to slepý čtenář |
| stín jako tichá cena v Zrcadle, bez nálepky | platí |
| jeho lžíce *Either the original shape gives way… or the work stops at the flaw* | neplatí: „buď, nebo“, pořád o plánu a díle, chybí následek |
| do single stín nepatří | neplatí: věta 3 ho už ukazuje, byla jeho prvním místem |
| míra (co drží sílu v míře) pro Lucernu 1 | platí, totéž co naše „podle čeho se to pozná“ (H123) |
| tělesná kvalita runy pro Lucernu 2 | nejlepší nová věc → nápad N32 v kartě Lucerny; jeho přiřazení k runám (Isa zadržený dech…) nikdo neověřil |
| krok × děj × prostor | z velké části máme jako skupiny A–D (H212); pro výklady ať posoudí CODE-read |
| čočka dne „všimni si“ | neplatí: pokyn, runa dne ho má zakázaný (H121); owner: *„gemini moc nevi co je a dela denni runa“* |
| rody (ætt) jako teplota výkladu | významy rodů u nás nejsou doložené → nebrat (§23) |
| pravidlo pro prázdnou runu | platí, známé, karta single č. 70 |

**Přehlédnuté podle mě:** první reakce člověka na sílu runy (heslo oddíl 5, *it can still be borne*) a fáze runy (P15, owner 2026-11-10 *„fáze vypadá dobře“*, čeká). Obojí je zdroj pro situaci v Zrcadle, ne nová vrstva.

**Meze:** sonnet není model z appky · n = 1 na buňku · zadání se proti §34 změnilo ve třech věcech naráz (postava, *across a table*, bez zákazu oblasti), takže se neví, která kolik nese · A i B často pojmenují oblast (*in a family, at work*), což karta Zrcadla nechce.

## 36. Proč #225 a #226 uhnuly od tužky #220 (H244, 2026-12-23) — čeká na ownera
**Zadání:** rozebrat do posledního šroubku, proč nová Zrcadla zahodila, co fungovalo. Vlastní rozbor zapsaný před otevřením 42Yalpim3hhY; jedna věc (písek ve čtení zastaví) je z Gemini.

| část | tužka #220 | lžíce #225, písek #226 |
|---|---|---|
| kdo tam je | nikdo, jen děj: řečeno, neslyšeno, hlasitěji | obsazení: unavený člověk, dva lidé, někdo nový u stolu |
| pohyb čtení | celý: nestačí → přitlačí → vyjde to → něco povolí | lžíce obrácená (nůž zastaví × plán se protlačí); písek vynechal zastavení a vysypání |
| opora | *Sometimes that is all it takes* | u lžíce žádná, u písku jen klidné večery |
| obrat | uvnitř toho, co se podařilo (*it works, and…*) | na konci celého příběhu |
| konec | otevřený, nikdo není vinen | uzavřený: *nobody enjoys it* |
| slova | jedna řada: said, heard, louder, quieter | slova scény |
| sféra | sílu nese materiál a tlak | lžíce: únava není odpor materiálu; písek vzal mlčení, které má schválené #206 v téže sféře |

**Proč se to stalo:**
1. **H219 v kartě Zrcadla chyběl.** Owner rozhodl, že konkrétní situace patří Lucerně; karta i balíček to neříkaly. Opraveno řádkem *no scene*.
2. Ownerovo „něco navíc“ jsem vyložil jako nový obsah. Tužka to navíc má v jedné půlce věty.
3. **Soudce v §35 měřil špatnou věc:** odměňoval novost a obecnou větu trestal jako „článek“; na obecnost, kterou karta žádá, se neptal.
4. Otázka *across a table* a celá postava Rúnara přišly naráz a z dvanácti textů udělaly dvanáct situací. Bral jsem to jako úspěch.
5. Vzor jsem měl a sám ho pojmenoval („tužka má obrat, lžíce ne“), ale lžíci jsem podle něj nenapsal.

**Zkouška podle karty** (slepý čtenář: místa v životě, stejný pohyb, obě strany, výčitka; tužka a obě zamítnutá Zrcadla jako kontrola nástroje): v prvním kole skončily #225 a #226 poslední a čtenář u obou sám našel vynechaný nebo obrácený krok.
První nové verze napodobily i zvuk (*Often… Sometimes it turns out well, and…*); čtenář: *one template filled four times*. Vzorem je tedy podstata, ne obraty.
Ve druhém kole vyhrála u lžíce **stará #221**, kterou jsem v §35 zahodil: jediná jde se čtením krok za krokem, chyběla jí jen cena na konci. Úplně nové texty pokaždé něco ztratily (krok čtení, nebo rada navíc).
Proto oprava jediné věci: lžíce = #221 s novou poslední větou, písek = #205 s novým začátkem (owner u něj vytkl jen začátek, H238).

**Nová znění** (balíček dcaed97d36):
> Lžíce (#230): Halfway through the work, something often turns up that was not in the plan, right where it matters most. What gets finished after that is not what was first imagined. It may turn out better, and the first idea is still missed.
>
> Písek (#231): Nobody stops for every little thing, or nothing would ever get done. Each of them takes a little room, too little to count. How big one really is shows only when someone stops for it, and stopping costs something too.

Obě prošly slepým čtením s pevným pokynem bez chyby.

**Gemini, výměna 61:** platí: obraz vyměněný za jiný obraz, ztracená druhá strana, rozchod se čtením, V-35 nepouštět. Neplatí beze zbytku: „přesně podle architektury tužky, dvě větve“ vede k šabloně (viz zkouška, H238).
Přehlédl: H219 jako příčinu, špatná měřítka soudce, a že #226 bere téma schválenému #206.

**Meze:** pět čtenářů celkem, sonnet; výsledné dvě verze četl jeden, a jen na chyby, ne ve srovnání · jediný vzor s ownerovým „mnohem lépe“ je tužka · znění jsem psal já, ne model z appky.

## 37. Inventura chyb (owner 2026-12-23) — čeká na ownera (V-38)
**Kolik starého textu přežilo přepis** (shodné úseky aspoň tří slov, záznam Kenazu, všechny dvojice „replaces / tunes“ s oběma texty):
| náhrada | zůstalo | verdikt ownera |
|---|---|---|
| Zrcadla #205→212, #207→213, #208→214, #213→220, #214→221, #221→225, #212→226 | 0 % u všech sedmi | jedna pochválená (#220), dvě zamítnuté, dvě vrácené kvůli slovům, dvě nahrazené mnou |
| Lucerna #178→179 | 86 % | ✅ |
| obraz #168→177, výklad #202→203 | 23 %, 17 % | ✅ |
| dnešní oprava #221→230, #205→231 | 88 %, 60 % | čeká |

Nízký překryv tedy sám o sobě není vada: dobrý text může vzniknout i znovu. Vadou je, že owner staré znění vedle nového neviděl.
**Slepý čtenář:** všech sedm Zrcadel, která owner vrátil (#205, #207, #208, #213, #214, #225, #226), předtím prošlo bez chyby. Hledá chyby jazyka a smyslu, nepozná, co je lepší.
**Kniha selhání:** z 23 dřívějších záznamů je 18 třídy „zapsáno, ale neukázáno“ (10) nebo „ukázáno, ale přejito“ (8). Skoro pokaždé přibylo další pravidlo nebo kontrola.
**Karty:** podle nadpisů registru chybí v kartě Zrcadla 7 rozhodnutí, která o něm mluví, po přečtení nadpisů žádné není pravidlo pro jeho psaní; ✦ 12, Lucerna 4, runa dne 5, výklady 20, čtení 34 nikdo neprošel.

## 38. Proč to dřív šlo a teď ne (owner 2026-12-23) — návrhy V-38 a V-39 staženy
**Owner:** *„problem je v tom, ze vubec nevis co mas delat. ale tyhle problemy jsme driv nemeli! takze proc ted?“*
**Měření** (přepisy všech session přes 200 kB, jen hlavní vlákno, bez duplicit; krok = jedno volání nástroje mezi dvěma zprávami ownera):
| měsíc | zpráv ownera | kroků po zprávě (medián) | zpráv, po kterých šlo přes 50 kroků | zhuštění na 100 zpráv |
|---|---|---|---|---|
| 2026-06 | 427 | 4 | 0 % | 4 |
| 2026-08 | 790 | 5 | 1 % | 2 |
| 2026-10 | 731 | 18 | 19 % | 8 |
| 2026-12 | 356 | 19 | 19 % | 15 |

**Co to říká:** mezi dvěma ownerovými zprávami dělá session asi čtyřikrát víc sama a mnohem častěji přitom ztratí detail zhuštěním. Dřív ji řídil po malých krocích.
**Co to neříká:** je to souběh, ne důkaz příčiny. Od podzimu se změnil i model (opus-5 → opus-5-5 koncem září; opus-5-6 od 2026-12-22, první zpráva session V4 na něm 2026-12-23) a práce
(z appky na texty). Kniha selhání se vede až od 2026-11-25, starší chyby tedy nejdou spočítat. Totéž Zrcadlo k Taking Shape se točilo už 2026-12-08 (#137, pět verzí, *leave it, write no more texts*).
**Závěr:** žádná nová session, kontrola ani zkouška. Malé kroky: jeden text, jedno místo, staré vedle nového, počkat.

## 39. Kdy se změnilo, kdo píše V4 (owner 2026-12-23) — čeká na ownera (V-40)
**Časová osa:** 2026-11-26 první konverzace V4 (1eb06694, commituje pod CODE-read) · 2026-12-14 19:22 druhá (5a1dff14) · 2026-12-20 vlastní jméno CODE-v4 a výhradní zápis hesel (DECISIONS 2026-12-20 (2), (4)) · 2026-12-23 00:10 třetí (009e0353). Druhou nahradil owner na doporučení karty session (po 6+ zhuštěních), stará předala stručný stav a skončila; leží v archivu jako „Runar-V4“.
**Rozdělení práce drží:** od 2026-12-20 do souborů V4 kromě CODE-v4 zapisoval jen CODE-read, a to jen do karty výkladů (jeho téma).
**Verdikty v záznamu Kenazu** (✅ z rozhodnutých ✅ + ❌, podle data prvního pokusu): první konverzace 43 : 32 (57 %), druhá 26 : 4 (87 %), třetí první den 6 : 5 (55 %). **Meze:** malý vzorek, dnes jiná vrstva (Zrcadlo), a s konverzací se změnil i model (opus-5-5 → opus-5-6). Příčina prokázaná není, časově to sedí.
**Co předání neneslo:** jak se s ownerem pracovalo (délka zpráv, po kolika textech, co dělat po výtce); neslo jen stav a otázky.

## 38. Definice Zrcadla: návrh řádků z jeho slov (H253, 2026-12-26) — po pěti, čeká na ownera
Zadání: *„najdi k ni vsechno tak to mame receno spravne.“* Pět řádků ukázáno 12-26 (V-47); do karty `zrcadlo.md` až po „platí“ (`ano.py`), pak v ní věta „Needed to write — mirror“.

| # | row (EN, as shown) | from |
|---|---|---|
| 1 | The Mirror is the deeper thought of the reading, turned into what happens to people: the reader turns the reading over and sees it in ordinary life. | H210, H101, H122 |
| 2 | It does not speak in the picture of the reading; it speaks about life. | H101 |
| 3 | It speaks generally: no concrete situation, no people acting a scene and no named area of life. Those belong to the Lantern. | H219, H122 |
| 4 | It does not retell or translate the reading; it adds something and goes one step deeper. | H101, H243 |
| 5 | A rune never has just one Mirror: there are several, so that a person does not get the same one again. | H101, H208, H253 |

Další dávka: délka (pohyby a intonace, ne počet vět; H167, H217) · bez otázky, základ pro Lucernu (H101, H210) · hlas Rúnara a různé začátky (H238) · píše se z textu čtení, napřed předem, pak model (H214, H238, H241) · model nedostane vzorovou ani odstrašující větu (H253).
Do definice **ne**: „napřed opora“ a „nekončit ztrátou“ — nejsou jeho slova (první řádek karty stojí na H128, které mluví o břemeni člověka obecně).

## 39. Prověrka pěti řádků o Zrcadle (H255, 2026-12-26): nejsou definice; V-47 nahrazuje V-48
Dva slepí čtenáři (podagenti bez kontextu, jeden na kolo) zkoušeli řádky na Zrcadlech #206, #225, #220, #138, #171, #226, #209 (pět schválených, dvě zamítnutá scénková #225, #226); čtení jen u tužky a konvice.

| znění | co ukázala zkouška |
|---|---|
| řádek 3 „no concrete situation“ | shazuje i schválenou tužku (*What is said and not heard is often said again, louder*) |
| řádek 4 „does not retell or translate“ | shazuje schválenou konvici #171 (*A thought set down halfway does not always come back the same* opakuje čtení) |
| řádky 1 a 4 | překrývají se: „turned into what happens to people“ je překlad, který 4 zakazuje |
| druhé kolo „what happens to people in general“ | shazuje schválené #138 (mluví o věci, ne o lidech) |
| druhé kolo, věc z obrazu pryč / „adds at least one thing“ | všechna posouditelná schválená prošla |

Navržené znění (po druhém kole změněno „to people“ na „in life / about life“, to už nikdo nezkoušel):
- 2. *It leaves the things of the picture behind; what happens to them may come along, as it happens in life.*
- 3. *It speaks generally, about life: not a staged scene with its own cast, and no named area of life.*
- 4. *It is more than the reading in plainer words: it adds at least one thing the reading did not say.*

Meze: zamítnuté jsou jen scénky, takže u řádků 2 a 4 není ukázáno, že něco špatného chytí; pět Zrcadel nemá čtení; jeden čtenář na kolo. Řádek 3 zužuje jeho „konkrétní životní situace“ (H219) na scénku s postavami — čtení je moje, potřebuje jeho ano.

**Po H256 (26. 12.):** V-48 stažena, nové znění řádků se nepotvrzuje; definicí Zrcadla je karta `zrcadlo.md`. Dvě drobnosti z karty (stejný pohyb a jedna tichá cena; každé čtení své Zrcadlo) má owner od CODE-read.

## 40. Jádro a sféry Kenazu: návrh od Gemini proti zapsanému (H261, 2026-12-27)

Zdroj: [`../2026-11-26-v4-sfery/konzultace/zdroj-gemini-jadro-sfery-kenaz-2026-12-27.md`](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-jadro-sfery-kenaz-2026-12-27.md).
Porovnáno s heslem [`../../runy/kenaz.md`](../../runy/kenaz.md) (oddíly 2, 3, 4, 5, 8.3).

**Tři úrovně.** Jádro runy (jedno) · sféra (tři) · část čtení (druhá věta, stejná pro všechny runy). B je ukázka na průsečíku S1 a druhé věty.

| řádek Gemini | zapsáno | nález |
|---|---|---|
| jádro: podstata | M1–M7 ✅ (H182); schválená jedna věta není (8.3 „None yet“) | **chybí nám**; jeho věta vypouští M1 (dosáhne jen kousek, hranice se Sowilo), M5 (dá se s tím pracovat) a M7 (co s tím teď) |
| sféra: o čem je | událost a situace 🔶 | chybí schválená věta; S1 od Gemini vypouští „nejde to vzít zpět“ a vychází z obrazu boty (skutečná velikost); S3 zužuje na jasnost a porozumění, zápis nese i růst a to, co člověk drží |
| napětí | ✅ 3.1a, b · 3.2a, b · 3.3a–d (H182, H206, H215), 3.3e 🔶 | **neberat**: S1 nahrazuje dvě schválená jedním, S3 není žádné z pěti (chybí běžící b oheň na pláži a c konvice), S2 = 3.2b, chybí 3.2a |
| pojistka S1 „ne říct × zamlčet (Ansuz)“ | 3.1b „říct, co bylo vidět × mlčet a vídat to“ ✅ (H206) | **rozpor**: zakázala by schválené napětí a pochodeň, kterou sám uvádí jako oporu |
| tichá cena | stíny 🔶 a oddíl 5 🔶 | S1 a S2 sedí; S3 přidává „udržování se změní v povinnost“, nové; chybí „hlídat jedno a neprovozovat nic jiného“ |
| pojistka po sférách | jen po runě (tabulka „beside the runes it is mistaken for“: Sowilo, Dagaz, Ansuz, Ingwaz) | **chybí nám**; Berkana v tabulce není („nic nového nevzniká“) |
| názvy sfér jen štítky | H240 ✅ | už zapsáno |
| obecný text bez *light, flame, warmth* | nejvýš v jedné větě skupiny (oddíl 4) | Gemini je přísnější, neberat |

Gemini sám píše, že S3 z repa neměl; schválená napětí v jeho tabulce nejsou u žádné sféry.

**Návrh jádra (V-53)**, složený jen z M1–M6: *Kenaz reaches only a little way: something that was there all along gets its outline. Once seen, it cannot be unseen; it can be worked, and it lasts only while it is fed.*
Po „ano“ stejně po jedné sféře (věta + čím není), napětí zůstávají.

## 41. Co je u nás jádro Kenazu (H262, 2026-12-27)

Zdroj: [`../2026-11-26-v4-sfery/konzultace/zdroj-gemini-na-cem-stoji-kenaz-2026-12-27.md`](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-na-cem-stoji-kenaz-2026-12-27.md).

| kde | co tam stojí | stav |
|---|---|---|
| heslo oddíl 2 „Meaning without images“ | M1–M7: co runa dělá v životě, bez obrazů | ✅ H182; karta sfér: text se píše z něj (H240 ✅) |
| heslo oddíl 5 „Too much, and missing“ | druhá strana (stín) runy | 🔶 |
| heslo oddíl 4, tabulka run | čím není: Sowilo, Dagaz, Ansuz, Ingwaz; chybí Berkana | 🔶 |
| kostra V4 „Core (valid for all of V4)“, 4J1–4J14; tento lab | „jádro“ = pravidla pro všechny texty, ne podstata runy | platí |
| appka, `v2/runar-runes.js` | model dostává jako význam „torch, inner light, creativity, knowledge, fire“ (s otázkou nebo islandsky; anglicky bez otázky jde napsaný text) | v2, neměním |
| Kolekce (8.1) | text pro člověka, starší než V4 | v produkci |

**Závěr.** Jádro Kenazu je zapsané a schválené (oddíl 2), jen se tak nejmenuje; slovo „jádro“ nese v systému jinou věc. Proti čtyřem částem od Gemini: co dělá = hotovo, dar = neseno M3 a M5 (samostatný řádek nenavrhuju), stín a čím není = návrhy. Otázka 53 stažena (byla by druhá definice vedle oddílu 2); tvrzení v §40 „chybí nám“ platí jen pro jednu větu, ne pro jádro.

**V-54:** *The core of a rune says what the rune does in a life, what its other side is, and what it is not. It has no images. A sphere chooses which part of it a reading goes through.*

**Dohledáno po zápisu:** 15. 12. (DECISIONS 2026-12-15 (4)) owner schválil, že pole jádro, stín a hranice nese heslo runy, ne nové místo. 22. 12. (H224) ale napsal *„jadro kde jsou sfery a napeti jako zdroj“*, tedy se sférami. K V-54 proto položeno upřesnění: celé heslo je ta databáze, jádro je jeho část společná všem třem sférám; sféry a napětí stojí pod ní. Čeká na ownera.

## 42. Jádro runy potvrzeno (H263); druhá strana Kenazu (2026-12-27)

Owner k V-54: *„ano, jadro je spolecne vsem sferam, pokracuj“*. Kontrola „ano“ bere jen verdikt s číslem, proto je řádek v kartě zatím 🔶 a věta se mu ukazuje znovu pod 54, doplněná o jeho „společné všem sférám“. Slovo „jádro“ v nadpisech kostry nahrazeno „pravidla pro všechny texty“ (čísla 4J zůstávají).

**Druhá strana (heslo oddíl 5), balíček b9afabc943, `--check` OK.** Kritika stávajícího textu: čtyři věci ve dvou odstavcích; „keeps the size of a feeling“ je nejasné; vynucený plán patří k tvoření, ne k dívání.

| č. | bylo (17. 12., lab) | navrženo (27. 12.) | proč |
|---|---|---|---|
| 55 | One thing is looked at so closely that nothing around it is seen; it is taken apart until it is no longer lived. | One thing is looked at so closely that nothing around it is seen. | M1 přehnané; druhá půlka nejasná, odložena |
| 56 | Or only the flaw is seen. | Only the flaw in it is seen. | M4; stín sféry 3.1 |
| 57 | Or the plan is forced through what the material says. | The plan is forced through, whatever the material says. | M5; stín sféry 3.2 |
| 58 | Nothing is looked at, so everything keeps the size of a feeling. | Nothing is looked at, so each thing stays as big as it feels. | M2; srozumitelnější, a neopisuje větu čtení #235 |
| 59 | Things are begun and none is fed. | Things are begun and none is fed. | M6; beze změny |

## 43. Gemini k druhé straně Kenazu (H264, 2026-12-27)

Zdroj: [`../2026-11-26-v4-sfery/konzultace/zdroj-gemini-druha-strana-kenazu-2026-12-27.md`](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-druha-strana-kenazu-2026-12-27.md).

| Gemini | ověřeno | závěr |
|---|---|---|
| polovina S2 („never begin“) chybí | v §42 chybí; v hesle oddíl 3.2 stojí | pravda o návrhu, ne o hesle |
| pokrytí po sférách: šest stran | stíny sfér už vlastní oddíl 3 | **chyba byla v návrhu 55–59**: pět vět byly stíny sfér podruhé, ne společné jádro (54, H263) |
| 54: „událost mezi silami“ × „část jádra“ | jedno říká, co sféra je, druhé co dělá | beze změny |
| zapsat, že názvy sfér nejdou do zadání | karta sfér, řádek „name of a sphere“ ✅ (H240) | už zapsáno |
| 59: „fed“ je obraz | totéž slovo nese schválené M6 | neměnit |
| řádek „first reaction“ | „it can still be borne“ žije v napětí 3.1a | navrženo z oddílu 5 vypustit |
| Kenaz → Gebo bez zamčení do dvou lidí | H237: zamykání do více lidí jen jako varianta | pravda; navržena kratší věta |

**Cesta.** v0 (17. 12., oddíl 5): dva odstavce, čtyři věci · v1 (27. 12., #238): pět vět · v2 (27. 12., #239): dvě společné věty.

**Navrženo:** V-60, V-61 (věty v2) · V-62 řádek „first reaction“ pryč · V-63 *what has become clear can be given: from seeing to giving.* (oddíl 9). Stíny sfér beze změny. V-54 čeká na číslované „platí“.

## 44. Díry v druhé straně Kenazu (H265, 2026-12-27)

Zdroj: [`../2026-11-26-v4-sfery/konzultace/zdroj-gemini-diry-druhe-strany-2026-12-27.md`](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-diry-druhe-strany-2026-12-27.md).

| Gemini | ověřeno | závěr |
|---|---|---|
| věta 60 nepokrývá „force the plan through“ | „what is around it stops counting“ neříká nic o materiálu (M5 „The material has a say too“) | **díra platí**; tvrzení v §43, že všech šest stínů spadá pod dvě věty, bylo u této buňky nepřesné |
| jeho oprava: „…or is forced past what it allows, until what else matters stops counting“ | dva případy slepené přes „or“, totéž skládání po sférách jako ve v1 | neberat znění |
| moc / málo nemusí sedět na další runy | postup (oddíl 9 bod 1, 🔶) má „too much and missing“ jako stavbu hesla; Isa ji už nese | 54 ji nepředepisuje; ověřit na Hagalazu dřív, než se vezme jako vzor |
| 61 opisuje dopady tří sfér | unclear, unmade, fades jsou zároveň M3, M5, M6 | ponechat |
| „first reaction“: ztratí se jen štítek | ano | beze změny |
| pravidlo o názvech sfér nevidí | karta sfér, řádek „name of a sphere“ ✅ (H240) | je zapsané |

**Oprava (V-64), mění se jen druhá půlka:** *Too much: one thing takes all the attention, and nothing else gets a say.* — kus věci vedle vady (S1), materiál (S2) i ostatní věci (S3) nedostanou slovo.

## 45. Schváleno 54, 61–64 (H266); třetí část jádra Kenazu (2026-12-27)

Owner: *„54, 61–64 platí“*. Zapsáno: karta sfér, řádek „core of a rune“ ✅ (záznam `ano.py`); heslo oddíl 5 ✅ (dvě věty, řádek „first reaction“ pryč, žije v napětí 3.1a); oddíl 9 Kenaz → Gebo bez dvou lidí. Islandsky se oddíl 5 napíše, až bude hotová i třetí část.

**Třetí část („čím není“).** Dohledáno: H190 (*„ji definuje tim cim neni je myslim to nejhorsi“*) a postup hesla 1a ✅: nejdřív čím runa je, „ne“ až po tom, jedna řádka, událost, nikdy jméno jiné runy. Tabulka oddílu 4 (Sowilo, Dagaz, Ansuz, Ingwaz) proto zůstává pomůckou pro pisatele, do jádra jdou věty bez jmen. Hranici proti Sowilo nesou M1 a M6 a proti Berkaně M2 („Nothing new arrives“), znovu se nepíšou.

| č. | věta | proti čemu |
|---|---|---|
| 65 | One thing comes clear; everything else is looked at as before. | Dagaz |
| 66 | It has to be seen; being told is not enough. | Ansuz |
| 67 | What it shows is ready to be looked at, not still ripening out of sight. | Ingwaz |
| 68 | Seeing a thing is the start; it does not yet mend it. | falešná útěcha (oddíl 11) |

## 46. Gemini k 65–68 a audit hesla Kenaz (2026-12-27)

Owner: *„prvni opravy od gemini. porovnej. jak to sedi?“* a k druhému textu *„projdi to napres sam a hledej chyby pak s tim co nasel gemini“*. Zdroj: `docs/eval/2026-11-26-v4-sfery/konzultace/zdroj-gemini-audit-hesla-kenaz-2026-12-27.md`. Prošel jsem heslo sám (skript proti tabulce a kódu) a nezávislým čtenářem; čtenář dostal s kontextem i většinu Geminiho textu, takže slepý nebyl.

**Nalezeno navíc proti Geminimu (ověřeno, opraveno):**
1. Blok „schválené texty“ (8.4) nesl odmítnuté a nahrazené věty: generátor bral každou kurzívu z řádku, který měl aspoň jedno ✅ (#190 písek, lžíce, svíčka; #164 dvě ze tří; #175 a #182 nahrazené znění). Opraveno v `scripts/utils/stav_runy.js`, zkoušky 9–14.
2. U pěti živých obrazů (K27, K49, K51, K62, K68) měla appka anglicky jiné znění než tabulka (od 2026-12-23, H238). Tabulka srovnána. **Islandsky v appce u K49, K51, K62, K68 pořád stojí starší věta**, takže IS a EN tam říkají různé věci (K27 jen drobně).
3. Čísla řádků kódu `RC:NNN` zastaralá; věta o štítcích S1–S7 ve v2 neplatila; úvod oddílu 7 si protiřečil; postup 9.1 neměl v stavbě hesla sféry.

**Geminiho nálezy:** potvrzené a opravené: počty ❌ a ✅, K41/K42 v hesle, útržek a zdvojené věty v 8.4, ✦ #117 vedle #182, K69 → K71, changelog. Potvrzené, čekají na obsah: hranice Dagaz (nahradí ji věta 65) a Ansuz v oddílu 4; štítky M6 u situací 11–13 (žádná z M1–M7 cenu kroku nepojmenovává); chybí situace k 3.1b a 3.2a; 8.3 „None yet“; jádro rozložené v oddílech 2, 5 a 4; pár s Jerou (klišé „burning out“); „světlo“ ve dvou větách živého textu 8.1; K52 kovadlina. Nepotvrzené: míchání „you“ a třetí osoby (karta „Rúnar“ dovoluje „you“ v obraze, H193); pravidlo o čase (je to zkratka 4J12–4J14, výjimky jsou tam).

**Ostatní, neopraveno:** `zdroje.js` bere celý oddíl s ✅ jako schválený, takže pisateli podá i 🔶 řádek 3.3e (ověřeno) → BACKLOG. Napětí 3.3d a 3.3e „čekají“, a přesto k nim appka má napsaná čtení (H238).

**Věty 65–68:** 65 a 67 beze změny (67 napůl opakuje M2). 66 pryč: Geminiho oprava *not only from hearing* sama říká, že i ze slyšení, a schválené Zrcadlo #206 říká, že vyřčené dva vědí. 68 → 69 *Seeing a thing is not yet shaping it or keeping it going.* (bez předpokladu rozbité věci, nese i sféry 2 a 3).

## 47. Gemini k revizi a k 65–69; náhrada za 66 (2026-12-27)

Owner: *„porovnej to s gemini. co z toho vychazi?“*. Zdroj: `docs/eval/2026-11-26-v4-sfery/konzultace/zdroj-gemini-k-vetam-65-69-kenaz-2026-12-27.md`.

- Shoda: 65, 67, 69. Ownerovo „platí“ k nim zatím není.
- Pátý obraz s rozdílem EN/IS je písek (K27): angličtina přišla o „small“, islandština ho má.
- 66: Gemini má pravdu, že bez ní v jádru nic neodděluje Kenaz od Ansuzu (M1–M7 o slově mlčí, M3 „question at last in its right form“ je Ansuzu blízko). Jeho oprava mé námitky platí jen napůl: #206 hranici „začíná viděním“ neruší, ale s „being told is not enough“ se tluče, protože druhý se to dozví vyslovením.
- Návrh 70 (#243): *It begins with something seen, not with something said.* Ostatní tři zaměňované runy hranici mají (Sowilo M1 a M6, Dagaz 65, Ingwaz 67).

## 48. Schváleno 65, 67, 69, 70 (H267): jádro Kenazu je celé (2026-12-27)

Owner: *„65, 67, 69, 70 platí“*. Heslo: oddíl 2 (co runa dělá, H182), oddíl 5 (druhá strana, H266), oddíl 5.1 (čím není, H267). Řádky Dagaz a Ansuz v oddílu 4 srovnány s 5.1. IS oddíl 5 a 5.1 napsán (GreynirCorrect a korpus; GPT ne). Další: sféry po jedné (věta a čím není), definice druhé věty (#235).

## 49. První sféra Kenazu (2026-12-27)

Owner: *„Ano, první sféru“*. Dnes v hesle 3.1 (neschváleno): *Event: the small reach falls on what was there all along, and what is seen stays seen* · *Situation: someone sees what was in front of them the whole time, and it cannot be taken back.* Gemini (H261): pohled zblízka odhalí skutečnou velikost a podobu toho, co už tu bylo.

- **V-71** *What was there all along is seen at its real size, wanted or not, and it cannot be unseen.* Nahradila by Event i Situation (H254: jedna definice). Sféra bere z jádra M2 a M4.
- **V-72** stín beze změny: *Rather not look; or see nothing but the flaw.*
- Vlastní „čím není“ první sféra nemá: hranice proti druhé a třetí sféře už říká věta jádra N3. Geminiho pojistka S1 (ne „říct × zamlčet“) by zakázala schválené napětí b.
- Zkouška na čtení o botě z appky: *one grain of sand* = skutečná velikost, *the walk goes on* = raději se nedívat.

## 50. Které čtení o botě je vzorové (2026-12-27)

Owner k §49: *„uz v prvni vete reknes ze neco o velikosti! tlaci to jako kamen. ted nechapu … jak presne bylo vzorove cteni?“*. V §49 jsem ukázal čtení z appky se starou druhou větou, ne to, které se dnes ladilo. Vzorové celé čtení teď stojí na jednom místě: záznam pokusů #245. Heslo 8.4 drží jen jednotlivé věty, celé čtení nikde nestálo, proto se sáhlo po appce. „Jako kámen“ v první větě říká, jak velké to je na noze, ne co to je; co to je, přijde ve třetí větě. Čeká, jestli mu to tak sedí.

## 51. Sedí věty 71 a 72 na sféru a její obrazy? (2026-12-27)

Owner: *„odpovidaji vety sfere a jejim obrazum?“* a text od Gemini (`../2026-11-26-v4-sfery/konzultace/zdroj-gemini-sfera-s1-kenaz-2026-12-27.md`). Zkoušeno na čtyřech obrazech S1 zapnutých v appce (pochodeň K09, hrnek K21, písek K27, bota K29) a na schváleném K13 (prázdná židle).

| obraz | 71 *seen at its real size* | Gemini *comes into view* | 73 *seen as it is* |
|---|---|---|---|
| bota K29 | sedí | slabě (zmizí velikost) | sedí |
| písek K27 | sedí | slabě | sedí |
| hrnek K21 | napůl (velikost říká až ✦) | sedí | sedí |
| pochodeň K09 | nesedí | sedí | sedí |
| židle K13 | nesedí | sedí | sedí |

- Gemini má pravdu: *real size* patří jen k napětí a, a vypadlo *one thing* (V1, M1). U hrnku přehání: ✦ *A weak spot is not yet a break* o velikosti je.
- 72 ověřeno proti stínu 3.1 a oddílu 5: sedí. Pochodeň nenese 72, nese ji napětí b.
- Nový návrh **V-73** místo V-71: *One thing that was there all along is seen as it is, wanted or not, and it cannot be unseen.* Slabina: *as it is* je obecnější než *real size*.

## 52. Sféra bez vlastní věty (2026-12-27)

Owner: *„nejde to jeste jinak a lepe? je to takove opravovani, ale me se zda ze to ma byt vymyslene lepe … navrhni. porovnej s gemini.“* Gemini: `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-sfera-bez-vety-kenaz-2026-12-27.md`.

**Chyba v mém postupu:** psal jsem pro sféru vlastní větu a tu jsem ohýbal podle obrazů. Schválené řádky to nechtějí: jméno sféry je jen jméno a text se píše z podstaty celé runy, sféra jen vybírá napětí (H240); jádro runy je společné všem sférám (H261–H266). Řádek karty „sphere“ (*one event between the forces*) je 🔶.

**Návrh V-74** (místo V-71 a V-73): *A sphere is a named group of tensions of one rune. It has no sentence of its own: a text is written from the core of the rune, and each image carries one of the sphere's tensions.* Kenaz: What the Light Shows 3.1a, b · Taking Shape 3.2a, b · Keeping the Flame 3.3a–e. Řetěz: jádro → sféra → napětí → obraz → čtení.

**Zkouška na 11 zapnutých obrazech v2:** 9 nese napětí (pochodeň 3.1b, písek a bota 3.1a, lžíce 3.2b, tužka 3.2a, mokré poleno 3.3e, konvice 3.3c, oheň 3.3b, plamen 3.3d). Bez napětí: hrnek (S1) a poslední naplavené dřevo (S3).

**Proti Gemini:** shoda v příčině. Cesta 1 (obecnější věta) je další věta k ladění. Cesta 2 (vyřadit pochodeň a židli) ohýbá obrazy podle věty; pochodeň nese schválené 3.1b. U židle má pravdu, že ve v2 není a porotci ji četli jako Othilu. Cesta 3 (dva směry) zdvojuje napětí a.

**Slabiny:** sféru nepopisuje žádná věta; neříká, jak najít sféry u nové runy (zkusit na Hagalazu). **Dál po ano:** napětí pro hrnek a dřevo, kontrola, která obraz bez napětí ohlásí.

## 53. Gemini k návrhu 74 (2026-12-27)

Owner: *„porovnej s gemini kritikou. co z toho vypliva?“* Gemini: `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-kritika-navrhu-74-kenaz-2026-12-27.md`.

| výtka | ověřeno | co z toho |
|---|---|---|
| stín (72) proti *no sentence of its own* | platí; heslo oddíl 3 má stín u každé sféry a karta single (🔶) ho nechává stát se ve 3. větě (H249, H253) | stín zůstává u sféry, definice nesmí říkat „žádnou vlastní větu“ |
| pochodeň nemá napětí v obraze | platí; mlčení přidává až čtení, v appce je napětí u plánu čtení, ne u obrazu | napětí patří čtení; obraz staví událost (řádek karty „image“ ✅ to už říká) |
| co k sobě patří; bod 54; 3.3d a 3.3e „čekají“ | platí; bod 54 otevřený | bod 54 zůstává otázkou; poznámka v hesle opravena (appka obě čtení má) |
| stará definice a výklady | napůl: výklad vybírá napětí (karta výkladů, *sphere → its tension*), řádek „image“ přepsat netřeba | přepsat jen řádek „sphere“ |

**Co Gemini i já jsme minuli:** karta výkladů už má ✅ řádek: *Sphere = which event and tension of that essence the reading goes through.* (H240). Návrh 74 nebyl potřeba. A sféra je i to, kam vede zvolená oblast života (karta výkladů, *sphere of the centre rune*), to 74 vypustil.

**Návrh V-75:** *Sphere = which event and tension of the rune's essence the reading goes through.* — jediná definice, v kartě sfér místo *one event between the forces*; *event* = část jádra (H261–H266).

## 54. Gemini k definici 75 (2026-12-27)

Owner: *„gemini doplnuje. co ty na to?“* Gemini: `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-k-definici-75-kenaz-2026-12-27.md`.

- *event* = principy jádra: **přijímám**. Sedí na síly v hesle 3.1–3.3 (V1→M1, V2→M2, V3→M3, V4→M4, V5→M5, V6→M6): S1 M1, M2, M4 · S2 M3, M5 · S3 M1, M6. M7 je společný. Nic nového se nepíše.
- stín v definici: **přijímám**, druhou větou.
- srovnat všechna místa: **přijímám** pro hlavičku karty a řádky „sphere“ a „name of a sphere“. Řádek „image“ (*sets the event of the sphere*) s novou definicí sedí, neměnit.
- navíc ode mne: řádky *Situation* v hesle 3.1–3.3 (🔶) by byly druhý popis sféry, po ano odejdou.

**V-76** *Sphere = which event and tension of the rune's essence the reading goes through. Each sphere also has its own shadow.* **V-72** beze změny.

## 55. Schváleno 72 a 76 (H269, 2026-12-27)

Owner: *„72, 76 platí“*. Zapsáno: řádek karty sfér „sphere“ a její hlavička; heslo oddíl 3 (událost = principy, stín 3.1 ✅). Z hesla odešly neschválené popisy (druhé popisy téže sféry):

- 3.1 Event: *the small reach (V1) falls on what was there all along (V2), and what is seen stays seen (V4). 👤 light that shows something we would rather not see.* Situation: *someone sees what was in front of them the whole time, and it cannot be taken back.*
- 3.2 Event: *the outline (V3) forms in the material (V5), which has a say of its own. 👤 the chance to make, mend or change.* Situation: *someone makes something, and the thing in their hands says how much it will take.*
- 3.3 Event: *care (V6) keeps the reach (V1) alive; without care it weakens. 👤 needs food · without care it goes out again.* Situation: *what is fed grows; what is forgotten weakens.*

Zbývá: řádek „name of a sphere“ (schválený) mluví jen o volbě napětí (V-77) · stíny 3.2 a 3.3 · napětí pro hrnek a dřevo · bod 54.

## 56. Dvě místa se starou definicí, k odsouhlasení (2026-12-27)

Obě jsou platné řádky karty, takže potřebují ownerovo ano k přesnému znění. Navíc by žádné z nich nemělo definici opakovat (§20); ta je v řádku „sphere“.

- **V-77** (řádek „name of a sphere“, vypouští poslední část o napětí): *name of a sphere: understandable even without knowing the runes; a sphere is a direction from which the rune can be looked at, and it should catch the person's interest. It is only a name, hinting at the tension: neither the words nor the theme of a text are taken from it.*
- **V-78** (hlavička karty): *What it is: what a reading stands on: the forces of a rune, its spheres and its images.*

## 57. Čekající nápady: pravidlo a první karta (2026-12-28)

H270 (77, 78 platí) zapsáno do karty sfér. H271: dobrý nápad, který pasuje k runě, zapracovat; mimo záběr smazat; jiné runě předat; stejně s nápady mimo dokumenty, opatrně. Gemini: `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-cekajici-napady-2026-12-28.md`.

**Kde nápady leží:** 34 v tabulkách *Waiting ideas* deseti karet (lucerna 8, sfery-a-obrazy 7, single 4, zrcadlo 4, runa-dne 3, vyklady 2, zivotni-runa 2, myslenka 2, mereni 1, navrat 1) · `docs/zasobnik.md` · laby, BACKLOG, rozhovory s Gemini (nesepsané). Čísla N8 a N30 jsou použita dvakrát.

**Sedm z karty sfér** (N5 přesunut do záznamu Raidho; ostatní čekají na ownera):

| V | nápad | návrh | proč |
|---|---|---|---|
| 79 | N19 proměnné jedné scény | zapracovat: zkouška na tužce (S2) | variabilita bez nových scén (H205) |
| 80 | N17 *shift*, dvě pokračování | zapracovat s N19, v téže zkoušce | pokračování už appka u dvou obrazů losovala; *shift* obrazu napětí nedává, to nese čtení (§53), proti Gemini |
| 81 | N16 neutrální póly | smazat jako splněné | pět posunů u napětí (řádek „tension“) |
| 82 | N18 stejné prostředí, jiná akce | ponechat pro stavbu Hagalazu | stejný začátek už platí (H96); zkouška potřebuje tři runy |
| 83 | N4 atmosféra, N3 moderní obrazy | ponechat, nemazat | ownerova vlastní slova; N3 jen do povolení techniky |

Geminiho chyba k ověření: K62 jako neutrální konec je správně (#198).

## 58. Gemini k 79–83: výsledek (2026-12-28)

Owner: *„tak to meni gemini pohled? jaky je z toho vysledek?“* Gemini: `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-k-zarazeni-79-83-2026-12-28.md`.

- Řádek „sphere“ bez pravidel pro výklady: nic se neztratilo, všechny (H230, H236, H237, H239, H242) stojí v `vyklady.md`.
- Zastaralá poznámka u Kenazu a umístění řádku v záznamu Raidho: platí, opraveno.
- Můj „nesouhlas“ s *shift* nebyl skutečný: říkali jsme totéž.
- 81: důvod opravuji. N16 není „splněné“; schválené pravidlo o napětí chce u každé strany, co by se ztratilo, a neutrální póly chtějí opak. Smazat proto, že je nahrazené.
- 79 a 80 jsou jedna věc (**V-84**): jedna zkouška na tužce, jeden obraz, dvě až tři pokračování, u každého zapsáno, co se mění (síla, načasování, vedlejší účinek). Druhy obrazu (akce, stav, odhalení) jen jako štítek, aby bylo vidět, co sféře chybí.

## 59. 81–84 platí (H272); zkouška na tužce čeká na stavbu čtení (2026-12-28)

`zdroje.js "single" V4` pro tužku hlásí **MISSING APPROVED SOURCE**: v `kostra-v4/single.md` nejsou schválené řádky *1 entry gate*, *2 what the image holds*, *3 shift*, *4 closing point*. Pokračování proto nepíšu; bez definice 3. věty by nebylo, proti čemu je zkoušet.

**K odsouhlasení** (každá jedna definice; podrobnosti dál v řádcích „how“, „cost“, „shadow“, které zůstávají 🔶):

- **V-85** *1 entry gate: a finished image from the library that holds the forces of the sphere; the model may only adjust it. Where it can, it starts at the moment when nothing is decided yet, and it does not say everything.*
- **V-86** *2 what the image holds: the second sentence shows what is hidden in the image, how such a thing goes in a life. It hints and does not say it outright.*
- **V-87** *3 shift: something shifts in the image and the reading stays in the action, without repeating the first sentence. It stays inside one tension of the sphere; what it costs may show and is never named.*
- **V-88** *4 closing point: an open, impersonal question inside the image, with two answers that can both honestly be given. It asks about weight or cost, not “A or B”, and does not repeat ✦.*

**Štítky druhů obrazu (84, můj úsudek):** S2 má tužku jako *stav* a lžíci jako *odhalení*; obraz s *akcí* S2 nemá.

## 60. Gemini k 85–88 a zkouška na jedenácti čteních v appce (2026-12-28)

V-85 až V-88 nahrazeny V-89 až V-92. Zkoušeno čtením jedenácti dvojic obraz + pevné věty Kenazu z `v2/runar-character.js` (můj úsudek, ne slepý čtenář).

- **85:** *forces of the sphere* je po H269 zastaralé a schválený řádek „image“ (H55, H92) říká *event*; *does not say everything* slabší než H233; *from the library · the model may only adjust* je postup, ne definice (H260: nemíchat).
- **86:** chybělo *impersonally* (H57, H231) a zákaz prozradit větu 3. Gemini chce pryč *hints*: **ne**, „napovídá, ale neříká“ je ownerovo (H260); upřesněno na *does not say what the image means*. Znění *what is hidden in the image* nemá zdroj a tvrzení, že 86 je skoro jeho věta, bylo chybné: 27. 12. chválil ukázku (#235), ne definici.
- **87:** vypadl stín (H253); *stays in the action* nesedí na hrnek a lžíci (detail, ne děj), *scene* ano. Stín *may*: z 11 čtení ho ukazují tužka a oheň na pláži; *must* by znamenalo přepsat ostatní (odpovídá na V-44, rozhodne owner).
- **88:** *weight or cost* (🔶) sedí jen asi na 4 z 11 otázek; chyběla vazba na větu 3.
- **Díra:** hrnek a poslední dřevo nemají napětí, větou 91 neprojdou (odloženo, ví se).
- **Akční obraz v S2** v zásobě je: K39 (hlína, `v2: off`, 🔶), K04, K07; „chybí“ platilo jen o zapnutých v appce.

- **V-89** *1 entry gate: an image that sets the event of the sphere in a place the person knows. Where the sphere can carry it, nothing is decided yet. It gives nothing away of sentence 3.*
- **V-90** *2 what the image holds: it says impersonally how such a thing goes in a life. It hints: it does not say what the image means, and gives nothing away of sentence 3.*
- **V-91** *3 shift: something shifts in the scene and another force comes in, without repeating sentence 1. It stays inside one tension of the sphere. The shadow of the sphere may happen here; nothing names it.*
- **V-92** *4 closing point: an open, impersonal question inside the image that grows out of sentence 3. It has at least two honest answers and does not repeat ✦.*

## 61. H273 (definice čtyř vět) a zkouška 84 na tužce (2026-12-28)

89–92 platí; řádky karty `single.md` nesou jen schválené věty, zbytek starých řádků je ve vlastních řádcích 🔶. Vypuštěno jako odporující definici: *with all the forces of the sphere* (věta 1), *stays in the action* (věta 3), *asks about weight or cost* (dvě odpovědi). V-44 zodpovězena: stín *může*.

**Zkouška 84** (jeden obraz, pokračování s jednou změněnou proměnnou; balíček `05d9912f36`). Věty 1 a 2 z #215 beze změny.

| | proměnná | věta 3 | věta 4 |
|---|---|---|---|
| #215 ✅ H238 | síla | *The hand presses harder; the line stands out, and the paper gives under the point.* | *What can still be drawn on this sheet?* |
| V-93 (#250) | načasování | *The hand goes over the line once more, and once more; then the point stops just above the paper.* | *What makes the hand stop there?* |
| V-94 (#251) | vedlejší účinek | *The hand draws it again, firmly; now the line is clear, and so is the place where it went wrong.* | *What becomes of the drawing, now that the wrong turn shows?* |

Před čtenářem jsem sám přepsal první podobu otázky V-93 (*What does the hand see…*: ruka nevidí).

**Slepý čtenář** (jeden podagent, jedno kolo; všechna tři čtení, schválené jako kontrola bez označení): odhad věty 3 z vět 1–2 *tilted to the light, the paper shows the groove* s jistotou 2/5, tedy neprozrazují; tři PASS. Pořadí: V-94 nejsilnější, V-93, **#215 nejslabší** (*S3 settles S2's problem, S4 has less to pull on*). Poznámka k větě 2: *Something can be there and still not come across* je blízko „říká, co obraz znamená“, což nová definice 2 zakazuje — rozhodne owner. Čtenář dostal část A srovnanou s H273, ne pokyn z repa.

**Rozpor k srovnání:** `docs/slepy-ctenar.md` část A dál říká *S2 names the rune* (odporuje H235 a H273). Změna pokynu znamená nové čtení všech vět v appce (`verify_obrazy_navrh.js`), proto jsem ji vrátil; zapsáno v BACKLOGu.

## 62. Zkouška nápravy (krok 3): čistý pisatel, první sféra Kenazu (2026-12-28)

Owner: *„udelje zkousku na kenaz.“* Pisatel = podagent bez historie, dostal balíček `2212393665` (v zadání zkrácený o sloupce se zdroji, plný soubor měl k dispozici a řídil se jím); v kontextu měl i pravidla projektu, žádné dřívější čtení. Výsledek beze změny:

> *You set a bowl under the drip and glance up at the loft hatch.* *Many a trouble is handled just where Kenaz shows it, while life carries on around it.* *Then, right above the bed, you notice an old brown stain.* *Does the bed get moved, or does the ladder come in?*

`zdroje.js --check`: žádná věta neopakuje odmítnuté. Slepý čtenář (jeden, pevný pokyn): odhad věty 3 z vět 1–2 jistota 2/5 (dostal všechno v jedné zprávě, takže odhad není úplně slepý); 1, 3, 4 PASS; 2 REWRITE (E2, *just where*).

Díry, které pisatel v podkladech našel:

- **T26 proti definici věty 2:** `kostra/pravidla-textu.json` T26 dál říká, že věta 2 jmenuje runu v ději obrazu; platí H228, H235 a H273 (neosobně, jméno jen jedna z možností). Zastaralé pravidlo v podkladech.
- **Sousední runy:** `docs/postup-obraz.md` 2b posílá do oddílu 5 hesla; tabulka sousedů je dnes v oddílu 9 (🔶) a do balíčku se nedostane.
- **„another force“** v definici věty 3 není nikde vysvětlené; pisatel to četl jako druhé znamení, ne nového činitele.

## 63. Dohledávka vrstev a Gemini k V-93/94 (2026-12-28)

Co už owner řekl o ✦, Zrcadle, Lucerně a runě dne: [vrstvy-dohledavka-2026-12-28.md](vrstvy-dohledavka-2026-12-28.md).

Gemini (owner vložil 2026-12-28): 93 ano; 94 přechází z 3.2 do 3.1 (odhalení chyby = M4), proti H220; #215 nevyřazovat; věta 2 u tužky definici neporušuje, jen je doslovná; pokyn slepého čtenáře (jméno runy) je zastaralý; IS u tužky říká navíc, že je papír tenký. Souhlasím; slepý čtenář u 94 sféru neznal, proto ji posunutí nemohl vidět. 93/94 čekají na ownera.

## 64. Proč do čtení lezl Kenaz a otázka „A, nebo B?“ (2026-12-28, H275, H276)

Ověřeno v balíčku `2212393665`, který pisatel dostal:

1. `kostra/pravidla-textu.json` T26 (platné): *sentence 2 names it inside the action*. Jediný pokyn o jménu runy, který měl.
2. `kostra/runar.md`, řádek *strong reading* (platné): *the reading only says what the rune does in its image* a *a question with two real options*.
3. Zákazy (runa jako činitel H228, *A or B?* R-5) byly od čištění 24.–25. 12. vedené jako 🔶, takže v balíčku nebyly. Před čištěním řádek o dvou odpovědích platil.
4. Schválené texty *Kenaz shows how…* (§8.4 hesla) v balíčku **nebyly** (domněnka Gemini nesedí); v appce jsou jako jedna z možností druhé věty.

Proč to Gemini našel a já ne: porovnal čtení se všemi pravidly. Já pustil strojovou kontrolu a čtenáře, jehož pokyn jméno runy sám žádal, a proti kartě jsem text nečetl.

Opraveno: pokyn slepého čtenáře (část A, věta 2); `zdroje.js --check` vypisuje i nepotvrzené řádky karty. T26 čeká na ownerovo „platí“ (bod 98), do té doby platí staré znění:

> No definition of the rune inside a reading. A reading shows the rune's force through its image and says how such a thing goes in a life. The rune is never a thing or an actor in it, and its name need not be there. What the rune means in general, its history or its poems live in the rune entry as a source for the writer, never as a sentence of the reading. *Allowed:* A sentence that says how such a thing goes in a life without naming the rune.

Slepý čtenář a podagenti: podagent dostává ownerovu poslední zprávu (v přepisu jako `queued_command`). Obsahuje-li hodnocený text nebo rozbor, čtenář není slepý; ověřit v přepisu podagenta.

## 65. Napřed co má čtení říct, potom věty (2026-12-28, H277)

Můj rozbor vznikl před otevřením rozhovoru s Gemini (https://share.gemini.google/RVxMCH8usqNN).

**Čtení říká** (sféra 1, napětí 3.1a): provizorní obchvat zdomácní; potíž se obchází, až vypadá jako normální stav. Člověk se pozná ve chvíli, kdy to na sobě uslyší. Podívat se i jít dál je jeho volba, bez výčitky a bez rady. Úkol vět: 1 chvíle, kterou znám · 2 tak to chodí · 3 co se z toho stalo · 4 co moje.

**Kde je chyba:** definice 89–92 říkají tvar věty, ne co z ní čtenář má. Řádky, které to říkají (3 — cost, where a person finds themselves H234), jsou 🔶, takže je pisatel nedostal; a schválené *dynamics, cost* (`kostra/runar.md`) jsem proti větě 3 se skvrnou nezkontroloval. Rozbor H234 jsem před psaním neudělal.

**Gemini** (nezávisle): stejné jádro (*provizorium, které se zabydlí*); věta 3 bez sázky, věta 4 zpět k rekvizitě, #253 neschvalovat; do 91 doplnit, že posun odkrývá dosah téhož problému, do 92, že otázka nemíří na předmět ani na chybu; záměr čtení jako povinný krok. Kde se lišíme: jeho *co teď člověk udělá* u věty 4 hrozí radou. Můj první pokus (*What would it take to open that hatch?*) se k rekvizitě vracel stejně; přepsáno před ukázáním.

**Audit všech definic od Gemini (týž rozhovor), neověřeno, k prověření po tomhle čtení:** stáří řádků core (chybí H267) · name of a sphere × 🔶 řádek single · *forces* v image a v definici 91 po H269 · *impersonal* × T21 · tvar *Kenaz shows how* jako hraniční · napětí 3.1a/b a 3.2 nepojmenovávají ztrátu obou stran · islandské obrazy K27, K49, K51 prozrazují větu 3 · light/fire v #196 a #198 · K21 a K62 bez napětí.

**Kontrola:** `zdroje.js --check` u jednoho čtení vyžaduje řádek `Says:` a vypisuje všechny nepotvrzené řádky karty.

**Slepí čtenáři:** #254: všechny věty PASS; výtka: mezi větou 1 a 3 neuplyne čas (*Then* zní jako za vteřinu), a odhad věty 3 byl neplatný (čtenář viděl celý soubor). #255 (věta 3 *One day a guest looks up…*), nový čtenář, odhad psaný před druhým souborem: *A few evenings later you step round the bowl…* (jistota 2 z 5), tedy neprozrazeno; všechny čtyři PASS, na hraně věta 4 (*what else* scéna sama nezodpoví; to je ale záměr čtení: míří k čtenářovu domovu).

**Jedenáct čtení appky přečtených znovu** (ranní změna pevného pokynu je udělala nepřečtenými; záznam `knihovna/vety-zkouska.json`): věta 3 9 × PASS, 2 × REWRITE (bota *on the palm* E4, poleno *Someone lays it on* E2/E4). Ostatní nálezy, neopraveno: věta 2 u vrcholu prozrazuje větu 3 (obě varianty) · *the hand* v otázce u hrnku E4 · ✦ opakuje obraz u boty, hrnku, vrcholu, tužky, dřeva a polena (V5). Varianty *Kenaz shows how…* čtenář neoznačil (k otázce 101).

## 66. Dům jako člověk; čtení bez hosta (2026-12-28, H278)

Vlastní rozbor před otevřením rozhovoru s Gemini (https://share.gemini.google/CBaqCqyt3gwH).

**Host:** do čtení nepatří; pravidlo už bylo (T21 ✅ *any other person has to earn their place*) a session ho porušila.

**Dům:** nástroj pisatele, ne text. Pisatel před psaním určí, co v obraze stojí za člověka a co se v něm děje; čtení to nevysloví a věta musí obstát doslova. Napříč runami: tentýž dům, jiný děj (runa je ten děj, T15). Ne povinnost (obrazy z pěti oblastí ✅) a ne pevný slovník (sklep = to a to). **Oprava (H279):** tady stálo spojení s ownerovým odmítnutím rámce „krajina“ (H156); bylo vytržené z kontextu. 14. 12. session převzala od Gemini větu, že životní runa není úkol, ale krajina, ve které člověk bydlí, a 15. 12. se zeptala, kde ten rámec v životní runě zazní; odmítnutí se týkalo definice životní runy, ne obrazů s krajinou a ne domu.

**Gemini:** shoda (bez hosta, pravidlo jen v zákulisí, ne jen dům kvůli pěti oblastem, u run mezi dvěma lidmi druhý zůstává); navíc: hlídat, aby domácí obraz neutekl k jiné runě. Zobecnění na *jakýkoli osobní prostor a věc* session nepřebírá: to už říká řádek subtext; nové je právě stálý dům. U věty 4 návrh: nezakazovat přesah do zbytku domu a života (přijato do návrhu 105).

**Čtení #256:** věta 3 bez hosta, ukazuje cenu a dosah (*na jak dlouho*). Jednodušší *obcházíš to potmě* uhodl slepý čtenář #255 už z vět 1 a 2 (jistota 2 z 5), proto nevybráno. Slepý čtenář #256: čtyři × PASS.

## 67. Zůstat u hrnce; proč se to cyklí; návrh úklidu (2026-12-28, H279)

Vlastní rozbor před otevřením rozhovoru s Gemini (https://share.gemini.google/TMcY8c2FR2cQ).

**Proč dveře:** session zavrhla jednodušší pokračování, protože ho slepý čtenář uhodl s jistotou 2 z 5, ačkoli pravidlo vadu vidí až od 4. Tím ji vlastní měřítko odvedlo od hrnce. Gemini totéž čte jako tlak pravidla T25; pravidlo říká jen, že věty 1 a 2 neprozrazují, ne že věta 3 musí překvapit.

**Shoda s Gemini:** zůstat u hrnců; zákazy nahradit popisem, co má věta přinést, a schválenými vzory, zákazy přesunout do kontroly po napsání; dům jen jeden z příkladů. **Nesouhlas / pozor:** vzory pisatel opisuje (tak do čtení lezlo *Kenaz shows how*), musí být různých tvarů. Pět oblastí v systému je (T19, balíček, `verify_obrazy_navrh.js`); Gemini ty soubory neviděl; jen tabulka obrazů v `kenaz.md` §7 má vlastní čtyři štítky.

**Navržený úklid:** během ladění nepřidávat pravidla z jednoho příkladu (session z nich udělala řádky 103, 105, 108); jedna stránka pro pisatele (co která věta přináší + 3–4 schválená čtení); otevřené otázky 98, 99, 101, 106 vyřešit v ní; potom nová konverzace. Čeká na ownera (110).

**Čtenář #257** (nebyl slepý: měl ownerovu zprávu): S1, S3 PASS; S2 REWRITE (ohlašuje větu 3); S4 REWRITE (scéna na ni neodpoví). U čtvrté věty stojí definice *inside the image* proti ownerovu přání, aby si člověk dosadil svoje; rozhodne se v úklidu.

## 68. Poznámka pod obrazem, kterou jsme měli a nepoužili (2026-12-28, H280, H281)

Můj rozbor vznikl před otevřením rozhovoru s Gemini (https://share.gemini.google/HQcA3TGw1rFH).

**Zjištění (ověřeno):** otázka *What can a person picture under …?* je zapsaná od 2026-12-21 (H218, §22), ale pod obrazem s miskou ji nikdo nezodpověděl: obraz vymyslel pisatel při zkoušce (§62) a postupem pro obraz neprošel. Balíček pisatele pro jedno čtení odpověď ani nežádá: řádek *subtext* je mezi „not a source“, oddíl 6 hesla (životní situace) také, řádky *3 — cost* a *where a person finds themselves* jsou 🔶.

**Zkouška ozvěny** (postup obrazu 3.4c, jeden čtenář jen s první větou a otázkou): střecha doslova · každý měsíc chybějící peníze doplněné z úspor · stejné rodinné napětí pokaždé uhlazené místo těžšího rozhovoru. Poklop: zdroj je nahoře a člověk se tam ještě nepodíval. Obraz tedy napětí 3.1a nese. Hranice: model, n = 1, čtenář mohl vidět kartu projektu a ownerovu zprávu o kapání a hrnci.

**Poznámka pod obrazem, návrh** (Label: image · Kenaz · what the image can stand for · v1 (new) · V4 · proposal · package 8beec9c7f6):
> *the bowl:* whatever you do so that it does not bother you today. *At stake:* the quiet of today × knowing how big it really is. *In a life:* money that runs short every month, topped up from savings · the same family quarrel smoothed over each time · a sore knee, a bandage, then the stairs taken sideways. *The hatch:* where you would have to go to look.

**Řádek k odsouhlasení (111):** *Under the image (trial on Kenaz): before the sentences are written, note what the moving part of the image can stand for, what is at stake, and two or three everyday places where the same happens. The writer gets it; it is never a sentence of the reading.*

**Gemini:** shoda (poznámka pod obrazem, zákazy do kontroly po napsání, schválené vzory). Neplatí: vzor „hrnek“ (nemá schválené napětí) · zkouška na mokrém poleni (vyplněné od 12-21, napětí 3.3e neschválené) · pět oblastí si prý pisatel musí pamatovat (balíček je nese řádkem *matter* a `verify_obrazy_navrh.js` je kontroluje; liší se jen štítky tabulky v `kenaz.md` §7). Vzory místo nich: miska #257, tužka #215, konvice #165.

**N20 dohledáno:** *no a co?* byla ownerova otázka k jednomu obrazu (sekera ve špalku) a 2026-12-08 to řekl sám (H99); test z ní udělal lab. Řádek z karty single vyřazen.

## 69. Pohledy pod obrazem: kde hledat (2026-12-29, H282)

Můj pohled vznikl před otevřením rozhovoru s Gemini (https://share.gemini.google/JK70mtwKIIqS).

**Stav zapracování (ověřeno balíčkem pisatele):** z Gemini návrhů k zadání (§67, §68) se k pisateli nedostalo nic: balíček pro jedno čtení nemá rozklad pod obrazem ani schválená čtení a pravidla má jako zákazy. Bylo to jen zapsané a odsunuté za otázku 111.

**Zkouška (tři čtenáři bez projektu, Claude, po jednom běhu):** holá otázka *A leaking roof, a pot under the drip*: peníze první, potom bolest, hádka, práce, únava (všechno záplata věci) · s pěti jevišti: navíc večerní pití a „dočasné“ řešení, a druhá strana (hrnec je rozumný, dokud prší) · otázka na čin, ne na škodu: dosáhla do hlavy (pochybnost utišená telefonem, rozhodnutí odložené po svátcích); sázku napsala jako hrozbu (trámy hnijí).

**Vlastní pohled:** ptát se, co se v obraze dělá, ne co je rozbité · hledat na pěti jevištích (H118; jeden seznam, H225), ne v pěti oblastech látky · i to, co je jen v hlavě · prázdné místo povoleno · sázka dvoustranně, jinak straší · co platí všude, je podklad Zrcadla.

**Gemini:** shoda (první asociace; víc pohledů včetně myšlení; živí Zrcadlo a Lucernu 1; prověrka slabého obrazu). Lepší než můj návrh: pisatel čtení nedostane jednotlivá místa, jen to, co je jim společné, jinak je vypíše do čtení. Nepřebírám: jeho pět nových čoček (byl by to třetí seznam oblastí; jeviště jsou H118) a tvrzení, že dvě jeho citace pravidel nesedí, bylo chybné: H20 a H21 citoval přes řádky karty single *cage — solution* a *input taken literally* (opraveno §70). Správně: příklad s bolavým kolenem v §68 porušuje zábrany Kenazu (`kenaz.md` §11, H8). #215 i #165 jsou schválené (H238, H218).

**Řádky k odsouhlasení (112 nahrazuje 111, 113):**
112. *Under the image: before any sentence is written, look at what is done in the picture, not at what is broken. For each of the five stages (relationships · work and creating · direction and decisions · me and my habits · body and energy) say what in a life is the same move, also what happens only in the head; a stage may stay empty. Then say what the move gives and what it costs.*
113. *The writer of a single reading gets the four sentence definitions, one or two lines of what the stages share, and three approved readings (#257, #215, #165); the stages themselves go to the Mirror and Lantern 1. Rules about the form of a sentence are checked after writing.*

## 70. Tabulka Gemini návrhů po jednom (2026-12-29, H283)

**Proč chyběla:** byla v rozhovoru, který jsem 12-28 četl (HQcA3TGw1rFH); vzal jsem z ní jen H218 a N30.

| návrh | stav (ověřeno) | co s ním |
|---|---|---|
| H218 + N30 (obě půlky) | rozklad jen pro misku, řádek 🔶 | řádek 114 |
| H234 kde se člověk pozná | kontrola `--check` chce řádek `Says:`; řádek karty 🔶 | řádek 115; slepému čtenáři `Says:` nedávat, navedlo by ho |
| §6, 13 životních situací | 🔶, pisatel je nedostává | zásoba pro rozklady (beru hned), ne vstup pisatele |
| H231 jak se to překládá do života | 🔶 | řádek 116 |
| H20, H21 vstupy místo zákazů | 🔶; *věta 4 bez věcí z obrazu* odporuje ✅ H273 | řádek 117 bez té části |
| H75–H101 lidská situace | 🔶 | řádek 118 |
| test dvou scén | neprováděl se | součást řádku 114 |
| N20 *so what?* | vyřazeno (H281, H99) | nepoužívat |
| N21 švy, R-4 cena | slepý čtenář se na ně neptá | kontroluju před ukázáním čtení |
| R-5 *A, or B?* | čtenář takovou otázku 12-28 pustil | přidáno do zkušební sady čtenáře |
| H64 odhad, co model udělá | platí až pro psaní modelem | později |
| §4 slova a sousedé | pisatel je nedostává | kontrola po napsání |
| N6, H105, H212, H61, §9, §10, #54 | — | souhlas: počkají |

**Zkouška na konvici (čtenář bez projektu, Claude, jeden běh, znění řádku 114):** všech pět jevišť vyplněno přirozeně, i to, co je jen v hlavě; druhá scéna ze stejného napětí vznikla (*the bus is pulling in, and the melody she is humming has no ending yet*); společná věta *Something still forming meets something that sets its own time* sedí na schválené Zrcadlo konvice (#165), které čtenář neviděl.

**Konvice jako vzor:** zapsané #165 má ve větě 2 runu jako činitele (*Kenaz lights only the page*), proti H228. Vzor je znění z appky (*Two things can matter at once and still not fit into the same moment.*).

**Řádky k odsouhlasení (114 nahrazuje 112):**
114. *Under every image, before any sentence is written: what is done or happens in the picture, the same move in each of the five stages (relationships · work and creating · direction and decisions · me and my habits · body and energy), also what happens only in the head, and what it gives and what it costs; a stage may stay empty. The tension should also give a second, different scene. None of this is part of the reading.*
115. *Before the four sentences, write one or two lines: what the reading says to the reader and where in a life they may recognise themselves. Each sentence is checked against it.*
116. *Sentence 2 says how such a thing goes in a life, not what it is called: what a person does instead, what shows outside and what happens inside, or what it may cost (may, never will); no area of life and no retelling of the scene.*
117. *Each sentence gets only its own input. Words are not forbidden, what should not be said is simply not given: no word for the emotion, and ✦ gets the tension without the things of the image.*
118. *A human situation is not an image and does not replace sentence 1. It belongs to the Mirror, then to the Lantern and the sphere card; sentences 2 and 3 only rest on it.*

## 71. Jeden zdroj pravdy: kde se rozešel (2026-12-29, H284)

**Moje chyba u citací:** šel jsem za číslem v závorce (H20, H21) do registru, ne do řádku karty, který Gemini citoval.

**Zkouška:** čistý čtenář bez projektu přečetl celý balíček pisatele (jedno čtení, Kenaz) a hledal rozpory. Nálezy, ověřené:
1. **T26** žádalo jméno runy v ději věty 2, zrušené H228, H235, H275. Šlo pisateli v každém balíčku. Při opravě pokynu slepého čtenáře (12-28) se T26 neopravilo; u H275 jsem navíc zapsal, že ho T26 drží. Nové znění T26 (bez kopie tvaru věty 2) čeká na „platí“ (119): platné pravidlo bez ownerova „ano“ kontrola změnit nepustí.
2. Řádek *person* (věty 2–4) × věta 2 neosobně: upravuje řádek 116 (*never says you*).
3. Balíček nemá **žádný obraz** Kenazu (oddíl 7 je „not a source“) a hlásí *nothing missing*; pisatel si obraz vymýšlí.
4. Menší: T02 nemá výjimku pro „you“ v obraze (H193); v balíčku čtení je postup výroby obrazu, který ho posílá mimo balíček.

**Gemini k 113–118:** všechny připomínky přebírám. Jedna vychází ze starého souboru (*for us* stálo v kartě do 12-28), věcně ale platí: konkrétní situace pisateli nedávat.

**Náprava:** pravidlo na jednom místě · posuzuje se proti řádku karty, ne proti číslu · Gemini dostává aktuální soubory · návrh 120: po změně pravidel kontrola rozporů v balíčku, bez ní `--check` návrh nepustí.

## 72. Kde vznikají chyby a co na ně (2026-12-29, H285)

**Druhy chyb, které se dnes ukázaly:**
1. **Jedno pravidlo na víc místech**, změna opraví jedno: jméno runy v ději (T26), dvě odpovědi (`kostra/runar.md`), „you“ (T21, řádek *person*, řádky 2 a 4, H136).
2. **Balíček hlásil „nic nechybí“ a neměl obraz.** Opraveno v `zdroje.js`: jedno čtení dostává obrazy se stavem ✅ (15 u Kenazu), bez nich MISSING.
3. **Balíček nesl poznámky o stavu karet** a neříkal jazyk návrhu. Opraveno.
4. **Já porovnával se záznamem ownerových slov místo s řádkem karty.**

**Zkouška kontroly (bod 120):** čistý čtenář nad balíčkem s navrženým zněním, 35 s, 8 nálezů. Našel i rozpor v mém návrhu T26 (*only what the rune does in its image* × věta 2 obecně o životě), který Gemini pustil.

**Zbývá z nálezů, neopraveno:** úkol neříká sféru a napětí · stíny 3.2 a 3.3 s 🔶 jsou uvnitř schváleného oddílu · K69 má 20 slov proti stropu 16 · příklady u T02 („you may be…“, „the runes remind…“) jdou proti řádku o oslovení (soubor CODE-tune).

**Rozdělení kontrol (návrh):** pevný tvar (chybí obraz, „you“ ve větě 2 nebo 4, runa jako činitel, *A, or B?*) → stroj, jen na návrhu · rozpory mezi pravidly → čistý čtenář po dávce schválených řádků · smysl věty → slepý čtenář, jako dnes · nic dalšího, nic nového neblokuje.

## 73. Řádky po verdiktech Gemini: přesná znění, která čekají na „platí“ (2026-12-29, H286)

Owner řekl, že platí i s Geminiho úpravou. Kontrola chce „platí“ k přesnému textu pod číslem (`ano.py`), a druhá věta se sloučila s definicí 90,
tak se znění ukazují jednou. Po „platí“: řádky do karet (121 místo *person*; 127 místo řádků 2 a *how it is carried over*; 117 místo *cage* a
*input taken literally*; 122 do T26 bez *allowed*; 114 místo dovětku u *subtext*; 115 a 118 místo svých 🔶 řádků), `ano.py`, čistý čtenář.

121. **who is addressed** — *"You" stands only in the scene of a reading (sentences 1 and 3), when the image gave the reader a part in it, and in a Lantern question. Sentence 2, the question of sentence 4, the thought, the Mirror and the rune of the day never say "you".*
127. **2 what the image holds** — *Sentence 2 says how such a thing goes in a life, not what it is called: what a person does instead, what shows outside and what happens inside, or what it may cost (may or not always, never will). It hints: it does not say what the image means, names no area of life, does not retell the scene and gives nothing away of sentence 3. The rune is never a thing or an actor in it.*
122. **No definition of the rune inside a reading.** — *A reading never defines the rune: what it means in general, its history and its poems stay in the rune entry as a source for the writer. Sentence 2 speaks of how such a thing goes in a life; it is not a definition of the rune.*
123. **writer inputs** — *The writer of a single reading gets, on top of the basic inputs (the core, the sphere and its tension, the image and the reader's place in it): the four sentence definitions, the line of intent, one or two lines on what the stages share, what the move gives and what it costs, and three approved readings (bowl, spoon, kettle). The shared principle goes to the Mirror, the concrete stage to Lantern 1. Rules about the form of a sentence are checked after writing.*
114. **breakdown under the image** — *Under every image, before any sentence is written: what is done, noticed or happens in the picture, the same move in each of the five stages (relationships · work and creating · direction and decisions · me and my habits · body and energy), also what happens only in the head, and what it gives and what it costs; a stage may stay empty, and all stay within the rune's guardrails. End with what the stages share, without naming a stage. Each tension should also give a second, different scene. None of this is part of the reading.*
115. **where a person finds themselves** — *Before the four sentences, one line says what the reading tells the reader, without naming any area of life; the writer gets it. Where in a life a person may recognise themselves stays with us, to check the sentences against.*
117. **input of each sentence** — *Each sentence gets only its own input. Words are not forbidden in the writing input, what should not be said is simply not given: no word for the emotion, and the thought gets the tension without the things of the image. Hard guardrails stay in the check after writing.*
118. **human situation** — *A human situation is not an image and does not replace sentence 1. Its general form belongs to the Mirror, its concrete stage to Lantern 1, then the sphere card; sentences 2 and 3 only rest on it.*

**Druhá kontrola rozporů** (čistý čtenář, balíček s těmito řádky): ve zněních žádný přímý rozpor. Dva nálezy v balíčku opraveny (obrazy zároveň
schválené i „není zdroj“, jazyk návrhu).

**Zůstává:** příklady s „you“ u T02 (soubor CODE-tune) · úkol pro pisatele neříká sféru a napětí · před kontrolou na runu jako činitele rozhodnout
otázku 101 (*Kenaz shows how…*) · K67 a další starší obrazy v seznamu.

## 74. Nálezy soudců nad 28 čteními z appky (2026-12-29, předala CODE-tune)

Podnět k ověření, ownerův verdikt k nim není.
- **Význam proti heslu (2× Kenaz), ověřeno:** čtení 02e2b0af má doslova schválenou myšlenku #200, tedy omyl soudce. Čtení b59df667 (předané světlo) řádky
  M1–M7 nekryjí, ale téma má schválená věta runy dne #128; k úklidu hesla: patří předané světlo mezi významy?
- **Detail navíc (3×: d94cfaec, 06b9f733, 599381e3):** čtení v2 z modelu; do v2 se nezasahuje. Pro V4 to hlídá slepý čtenář u každé věty.

## 75. Živé věty na solu (P25, H288): připraveno, čeká na klíč

Owner: *„zkus to na solu. max 10 cteni.“* Sol 6 bez přemýšlení píše věty 2–4 k hotovému obrazu Kenazu; 8 běhů se třemi schválenými
čteními jako vzorem, 2 bez nich. Zadání a skript: `sol/zkouska_sol.js`, očekávání sepsané před voláním: `sol/ocekavani.md` (E1–E10).
Vstupy pod obrazem (záměr, co fáze sdílejí, co pohyb dává a stojí) jsou návrhy labu. První spuštění skončilo na prošlém klíči.
Po novém klíči se pustí pod číslem P25 a ke každému řádku očekávání přibude, co vyšlo.

**Výsledek (10 čtení, `sol/rozbor.md`):** věta 2 je přeformulovaný řádek „co fáze sdílejí“ (10/10), věta 4 z 7/10 uzavřená nebo buď–anebo,
u obrazu bez čtenáře věta 3 dosadí postavu, vzorová čtení skoro nic nezměnila; žádné z 10 neprošlo všemi schválenými řádky. Doporučení:
věty psát a schvalovat dopředu, živé psaní nepoužívat (čeká na ownera, V-131).

## 76. Odkud se vzalo, co sol řekl (H290)

Zadání, parametry, rozdíl proti appce a zdroj každé formule: `sol/puvod.md`. Owner: zatím statické části doplněné živým. Navrženo pořadí
toho, co je důležité (V-132), a zkouška živé odpovědi nad hotovým čtením (V-133).

Z dat appky od 2026-10-10: pojistka („does not say“, „leaves room“, „not a promise“) stojí ve 25 z 56 anglických odpovědí sol na otázku nad
čtením (`najdi_cteni.js`, bez volání). Schválené čtení se lžící má samo *„leave room“*, pro zkoušku proto mísa.

## 77. Živá odpověď nad hotovým čtením: druhý pohled ověřený v souborech (2026-12-29)

Gemini radí psát odpovědi na naše otázky dopředu a živý model nechat jen vlastní otázce. Ověřeno: Lucerna 1 a 2 jsou
jako hotové texty rozhodnuté od 2026-12-20 (H216); §76 to přehlédl. Proti H290 (statické doplněné živým) zbývá jedna
otázka: je vlastní otázka už v první verzi (H123 ji dává na později)? Appka ji dnes má jako volné pole.
Napětí obrazů: kód (`SFERY_VETY`) ho u obrazu zná, tabulka obrazů v `kenaz.md` §7 sloupec nemá, takže ho balíček pisatele
nedostane; kovárna K04, hrnek K21 a poslední dřevo K62 napětí nemají, 3.3e u mokrého polena čeká na schválení.
Pojistka, tři různá měření: 40 ze 124 ownerových odpovědí od 25. 9.; 28/30 v labu na dvou tehdy nejhorších nápovědách;
25 z 56 anglických odpovědí od 10. 10. (jednodušší vzor než `pojistka.js`).

## 78. Napětí u obrazů Kenazu: moje přiřazení proti slepému čtenáři (2026-12-29)

**Záměr:** ověřit, které napětí z hesla (oddíl 3) obraz ukazuje **sám**. **Slepý čtenář:** subagent bez repa a bez mého přiřazení; dostal devět napětí
pod písmeny a dvanáct anglických vět obrazů; směl odpovědět „none“. Žádné placené volání. Jeden čtenář, jedno kolo.

| obraz | napětí v kódu (`SFERY_VETY`) | já před čtenářem | slepý čtenář (obraz sám) | zapsáno 🔶 |
|---|---|---|---|---|
| K27 bota dře | 3.1a | obě strany | 3.1a, obě strany | 3.1a · both |
| K29 kámen v botě | 3.1a | obě strany | 3.1a, jedna strana | 3.1a · one side |
| K21 prasklina | žádné | 3.1a | nic | 3.1a · none (přinese další věta) |
| K09 pochodeň | 3.1b | nic | nic | 3.1b · none |
| K04 výheň | — | nic | nic | none |
| K49 lžíce | 3.2b | napůl | 3.2a (druhá možnost 3.2b), jedna strana | 3.2b · one side (rozhodne suk ve 3. větě) |
| K51 tužka | 3.2a | napůl | nic | 3.2a · none |
| K72 konvice | 3.3c | obě strany | 3.3c, obě strany | 3.3c · both |
| K64 oheň na pláži | 3.3b | obě strany | 3.3b, jedna strana | 3.3b · one side |
| K62 poslední dřevo | žádné | 3.3b | nic | none |
| K61 mokré poleno | 3.3e | obě strany | 3.3e, obě strany | 3.3e · both |
| K68 dvě svíčky | 3.3d | napůl | 3.3d, jedna strana | 3.3d · one side |

**Nález:** sám obraz drží obě strany jen u 3.1a (K27), 3.3c (K72) a 3.3e (K61); K84 (miska) čtenář nedostal. U 3.1b, 3.2a a 3.2b druhou stranu vždy
nese až další věta. **Hranice:** to není vada sama o sobě (schválené čtení o lžíci to tak má); říká to pisateli, co musí 3. věta dodat.

## 79. Ownerovy otázky k napětí a opakování: odpovědi sepsané před Gemini (2026-12-30)

Owner: *„odpovez vzdy napred na moji otazku pak precti co gemini a co z toho vyjde?“* Níž je, co jsem odpověděl **dřív**, než jsem odkaz otevřel.

| otázka | odpověď před Gemini | o co se opírá |
|---|---|---|
| musí obraz ukazovat dvě strany | ne; obraz (1. věta) dá děj a nechá ho nerozhodnutý, druhá strana přijde ve 3. větě | T25, karta single „3 shift“ ✅ H273 |
| stejné čtení znovu, nebo nové | nové, dokud nějaké nepřečtené je | karta sfér „library“ 🔶 H62 |
| po jaké době zpět | ne po dnech, ale po pořadí: až po všech ostatních; a přiznat, že je to návrat (deník má poznámku) | H62; N28 |
| je jednostranné čtení silné | může znít dobře, silné podle definice není (chybí co rozhodnout) | runar.md „strong reading“ ✅ |
| napětí až ve druhé větě | v pořádku, je to schválená stavba; riziko: když 3. věta druhou stranu nepřinese, chybí celé | H273 |
| obraz bez napětí | obraz může, čtení ne (kromě tiché výjimky) | totéž |
| víc napětí, víc stran | víc napětí v jednom obrazu ano (lžíce 3.2a i 3.2b), v jednom čtení jedno; v jednom napětí dvě strany | H273, §78 |
| jak poznat | u obrazu se zeptat „co tu může jít dvojím směrem“; u každé strany říct, co by se ztratilo; slepý čtenář; poslední otázka má dvě poctivé odpovědi | H182, H184 |
| jak pojmenovat | dvě krátké činnosti („jít dál × podívat se“), ne abstraktní slova ani čísla 3.1a; čtenáři se jméno neukazuje | H270 (jméno sféry je jen jméno) |
| obě strany, nebo jedna | obě musí být možné; čtení jednu ukáže v ději a druhou otevře otázkou | čtení o misce (H280) |
| vývoj, když je strana jedna | pak to není napětí, ale nabalování (miska, hrnec, další); nese pohyb a cenu, volbu otevře až otázka | totéž |
| jeviště a co ještě ovlivňuje | jeviště napětí nemění, mění to, co se v něm ztrácí a získává; dál ovlivňuje pokračování losované do 3. věty, druh runy, místo čtenáře, ve výkladu sousední runy | H288, H87, H212, T21 |
| skoro stejné obrazy (bota) | jeden motiv, varianty, nabídne se jen jedna; **už rozhodnuto** | H205, karta sfér „subgroup of an image“ ✅ |
| dřevo na pláži | dobrý jako obraz, slabý jako obraz Kenazu: volba už padla; patří pod motiv ohně na pláži | §78 |

**Po Gemini** (https://share.gemini.google/N9523I8036sR): v hlavních odpovědích se shoduje. **Lepší než moje:** (1) jednostranné napětí se vyvíjí třemi způsoby,
ne jedním: stupňování téhož činu (miska) · reakce materiálu nebo času (papír povolí, oheň dohoří) · posun v pohledu (prasklina, M4); (2) slepý test obrazu
**bez seznamu napětí** („jaké dva tahy jsou vidět a co se může stát dál“), můj test seznam dal a tím napovídal; (3) místo mého „both / one side / none“ čtyři
role první věty: otevřená vidlice (K72, K61, miska) · jeden tah (K29, K49, K64, K68) · tichý začátek, napětí přinese 3. věta (K09, K51, K21) · uzavřený obraz
(K04, K62); moje „none“ slévalo poslední dvě. (4) Silné může být i čtení s jednou stranou, když druhá zůstává tiše přítomná (K62, K21); já jsem to viděl přísněji.
Ownerovy věty v té konverzaci (psal je Gemini, ne nám): u tužky může povolit i tuha nebo čára ujede (další větve 3. věty); u kovárny váhá, zda ji nepředělat na
něco lidem bližšího; víc napětí nechtěl v jednom čtení, ale jako variantu dalšího; tester dostal za asi 5 dní třikrát stejnou runu dne.

**Ověřeno v kódu a souborech:** dvě schválené větve tužky už jsou (#215 papír povolí, #250 ruka se zastaví nad papírem, H276) · runa dne „Let the runes decide“
je prostá náhoda z 25 bez paměti (`v2/runar-runa-dne.js` `rodNahoda`), text se ale neopakuje (server vybírá neviděnou variantu) · stejná runa aspoň 3× v 5
tazích má u prosté náhody pravděpodobnost asi 1,5 % · appka motivy obrazů umí hlídat (8. sloupec `RUNE_IMAGES`), u bot a ohně na pláži ho ale nemá vyplněný.

## 80. Dřevo pryč; Gemini k mým otázkám 137 a 141–143 (2026-12-30)

Owner H301, H302. Zeptal se, zda pak závěry platí stejně. **Mění se:** role „uzavřený“ (kovárna, dřevo) zmizela, zbývají tři; obraz, který děj zavírá, se nebere (T25).
Otázka o dřevu jako tiché variantě odpadá. U ohně na pláži zbyl v appce jeden obraz, dvojice k hlídání je jen u boty. Sféra Keeping the Flame má v appce tři
obrazy (poleno, konvice, oheň) a o Vánocích čtvrtý (plamen). Věta o naplaveném dříví ve čtení o ohni na pláži zůstává.

**Gemini (owner vložil):** (1) v mé tabulce rolí chyběl K27 (ověřeno, patří mezi otevřené volby: nic ještě nerozhodnuto, slepý čtenář viděl obě strany);
(2) prosté „platí“ by schválilo i neschválené znění napětí 3.3e (ověřeno, ptát se zvlášť); (3) K68 je na hraně dvou rolí — role jsou pomůcka k psaní 3. věty,
ne pravidlo ke schválení; (4) motivy zapnout obecně (v kódu už obecné je, chybí jen vyplnit sloupec; hlídá jen dva tahy po sobě); (5) runa dne: vynechat
posledních 5–7 dní, nebo balíček 25 bez vracení; mně vychází lépe posledních 7 dní (u balíčku je ke konci další runa předvídatelná).

## 81. Uzavřené obrazy, svátky; Gemini k bodům 1, 3, 4 (2026-12-30)

Owner H303, H304. Gemini (owner vložil): „uzavřený“ jako třídicí štítek vedle tří rolí, ne čtvrtá role; svátek hlídat „nejvýš jednou“; 137, 141, 143, 144 „platí“
(názor Gemini, ne ownerův souhlas); v §7 hesla zastaralé počty. **Ověřeno:** počty byly zastaralé (spočteno z kódu a tabulky, opraveno: zapnuto 9, o Vánocích 1,
vypnuto 23) · „jednou za rok“ se drží v `prompt_state` (klíč `seasonlast_svatek_…` spadá do `SEZONA`) · T25 nemá textový vzor, takže uzavřenost slovy stroj
nepozná. Můj návrh otázky pro čtenáře-stroj: *zbývá po té větě ještě něco, co se může stát nebo rozhodnout?* Nezkoušeno. Otázka „ukazuje obě strany“ by nestačila:
slepý čtenář dal „žádnou“ i tichým začátkům (K09, K51, K21), ne jen uzavřeným (§78). Server claude-proxy nasazen (v159 = HEAD).

## 82. Ladění pisatele, první dvě kola na mokrém polenu (2026-12-30, H293)

Nový pisatel (agent bez souborů a bez dřívějších pokusů) dostal to, co mu podle H288 patří: část jádra, sféru, napětí 3.3e, obraz K61, čtyři definice vět,
řádek o tom, co čtení říká, rozbor pod obrazem (co stojí a co dává; napsal jsem ho) a tři schválená čtení (mísa, lžíce, konvice). Balíček `zdroje.js` 207e6960c6.
Slepý čtenář dostal pevný pokyn (`docs/slepy-ctenar.md`, část A) a do sady přimíchané čtení, které je v appce (#196). Bez volání API modelu; dvě kola po dvou agentech.

**Změna mezi koly (jediná):** k definici věty 2 přibylo *„Say only one of these, as one short thought, about as long as sentence 2 in the approved readings below.“*

**Kolo 1** (sentence 1 is the image in all of them: *The fire is getting low, and the only log within reach is still wet.*)

| # | sentence 2 | sentence 3 | sentence 4 | blind reader |
|---|---|---|---|---|
| 1 | *Help that arrives unready may be weighed again and again, while what it was meant to save quietly grows smaller.* | *You hold the log near the embers, and water begins to bead and hiss at its cut end.* | *Is that the sound of something being lost, or of something getting ready?* | REWRITE E6 |
| 2 | *What comes half ready may ask for the very thing that is already short, and a person can hold back while calling it patience.* | *Across the yard the woodshed door stays shut, and the red in the hearth has drawn back to a patch no wider than your palm.* | *How much of that red can be spared for wood that has given nothing yet?* | REWRITE E6 |
| 3 | *Doing nothing may feel safer than making things worse for a while, with no promise that they will turn.* | *Someone lays the log on the embers, and the last small flame goes under it into thick smoke.* | *Is there still a fire down there, or only the log that was put on it?* | REWRITE E4 |
| 4 | *Holding out for something better may be plain good sense, and from outside it can look like calm while inside a person keeps counting what is left.* | *You listen for someone coming with dry wood, and at the edge of the hearth one more coal turns grey.* | *What would dry wood still find here?* | PASS |
| 5 | *Some help comes with work still in it, and a tired person may look at it and see only one more thing that needs care.* | *The loose bark comes away in your hand, and the wood beneath is dark with water on one side and pale on the other.* | *Which side goes to the embers first?* | PASS (first of six) |

**Kolo 2** (sentence 1 is the image in all of them: *The fire is getting low, and the only log within reach is still wet.*)

| # | sentence 2 | sentence 3 | sentence 4 | blind reader |
|---|---|---|---|---|
| 1 | *Help that arrives unready may ask for care before it has anything to give back.* | *You lay the log across the embers, and the brightest one goes dark under its weight.* | *How many more can go dark like that before there is nothing left to catch from?* | PASS (second of eight) |
| 2 | *While something better is expected, what is already here can start to look like nothing at all.* | *A coal breaks in two, and the glow that was there a moment ago is half the size.* | *When something dry does turn up, what might still be glowing to meet it?* | PASS |
| 3 | *Some help may take its price long before it shows any sign of working.* | *You set one end of the log on the coals, and smoke rolls out where the warmth had been.* | *Is that the wood beginning to give, or the embers giving up?* | REWRITE V2, E4 (gave S3 away) |
| 4 | *Needing something badly can make it harder to spend even a little of what is left on getting it.* | *Where the bark has split, a thin strip underneath looks nearly dry, though prying it loose is slow work.* | *What can the embers spare while cold fingers work it free?* | PASS |
| 5 | *Some help has to be carried part of the way by the very one who needs it.* | *You stand the log on end beside the embers, where it takes the warmth that had been reaching your hands.* | *Which gives out first, the damp in the wood or the glow that is drying it?* | PASS (first of eight) |

**Co z toho plyne:**
- Celé prošlo v prvním kole 2 z 5, ve druhém 4 z 5. Věta 2 se zkrátila z 20–27 slov na 14–19 (schválené mají 12–15).
- Čtení v appce (#196) dostalo od obou čtenářů nezávisle REWRITE u věty 3: v *Someone lays it on* jde *it* přiřadit k *Help* z věty 2 a *lay it on* znamená i přehánět. První čtenář k tomu měl E7 u věty 2.
- Pisatel bere slova ze zadání: ve druhém kole začínají tři věty 2 z pěti slovem *help* (slovo z napětí a z řádku o tom, co čtení říká; srov. H236),
  a nejlépe hodnocená věta 2 je skoro doslova můj řádek pod obrazem (*the help has to be carried first by the one who needs it*).
- Další kolo: do zadání nedávat hotové věty, které jdou opsat, a řádek o tom, co čtení říká, napsat bez slova z napětí.
- **Hranice:** jeden obraz, jeden čtenář na kolo; čtenář druhého kola ohlásil, že měl v kontextu projektové pokyny (není úplně slepý). Odhad věty 3 byl ve druhém kole oddělený dvěma soubory, v prvním ne.

## 83. Věty pod názvy sfér proti H313 (2026-12-30)

Návrh zkoušky (čeká na ownera, V-147), čtyři otázky na větu: (1) není v ní věc z žádného obrazu sféry; (2) jdou pojmenovat dvě férové strany;
(3) sedí na každé napětí sféry, ne jen na jedno; (4) slepý čtenář by ji otevřel a dva čtenáři si pod ní vybaví různé situace.

| věta (z náhledu, záznam 265) | 1 bez obrazu | 2 napětí | 3 všechna napětí sféry | 4 |
|---|---|---|---|---|
| *Once seen, a thing can be spoken of, or lived with in silence.* | ano | ano | ne: je to jen 3.1b | nezkoušeno |
| *One more change can make a thing, or spoil it.* | ano | ano | ne: je to jen 3.2a | nezkoušeno |
| *A thing lasts while it is tended, and tending it takes from the rest.* | ano | ano | zčásti: a, b ano; c, d, e slabě | nezkoušeno |

Posouzení sloupců 1–3 je moje, bez čtenáře. Nové věty zatím žádné.

## 84. Čtení č. 1 z kola 2: můj rozbor před Gemini (2026-12-30, po ownerově výtce)

Owner: čtení jsem nerozebral, vzal jsem verdikt čtenáře; napětí a gradaci v něm nevidí. Slepý čtenář hledá jen chyby (E1–E8, V1–V4); napětí ani gradaci v pokynu nemá, takže je ověřit nemohl.

**Co má čtení čtenáři nabídnout (H277):** má po ruce něco napůl hotového a málo sil. Dá do toho část z mála, co zbývá, nebo počká na lepší a mezitím mu to dochází?

| věta | co dělá | vada |
|---|---|---|
| 1 *The fire is getting low, and the only log within reach is still wet.* | postaví volbu | žádná: obě strany jsou tu |
| 2 *Some help has to be carried part of the way by the very one who needs it.* | rozhodne ji | je to můj řádek ze zadání, ne „jak to v životě chodí“; *carried* se bije s *within reach*; říká „to břemeno přijmi“, tedy jedna strana; cena čekání chybí |
| 3 *You stand the log on end beside the embers, where it takes the warmth that had been reaching your hands.* | cena se ukáže | postavit poleno k ohni sušit je třetí cesta, která volbu obejde; rozhoduje za čtenáře; čtenář musí luštit, proč poleno bere teplo rukám |
| 4 *Which gives out first, the damp in the wood or the glow that is drying it?* | uzavírá | hádanka o fyzice: člověk může jen tipovat, co se stane; není to otázka na jeho volbu |

**Gradace:** není. Věta 1 napětí postaví, věta 2 odskočí do obecné rady, věta 3 ho obejde sušením, věta 4 se ptá na předpověď.

**Co má říct věta 2 a kam mířit:** proč poleno ještě neleží v ohni, tedy tah jedné strany, bez prozrazení, co přijde. Věta 3 potom zatlačí z druhé strany, takže obě ceny stojí proti sobě. Věta 4 se ptá na práh: kdy je to nedokonalé dost dobré.

**Můj návrh (nezkoušený čtenářem):**
1. *The fire is getting low, and the only log within reach is still wet.*
2. *With little left, it is hard to spend any of it on a maybe.*
3. *While you turn the log over in your hands, another ember goes grey.*
4. *At what point does a wet log become good enough?*

**Po přečtení Gemini** (https://share.gemini.google/BBb5a14M1wmK):
- Shoda: verdikt čtenáře jsem přijal bez vlastní kontroly; věta 2 je mimo obraz (*carried* × *within reach*) a opisuje *help*; věta 3 negraduje; věta 4 je hádanka.
- Gemini našel navíc: *you* ve větě 3 u obrazu, který čtenáři roli nedal, porušuje schválený řádek `who is addressed` (H288). Chyba byla v mém zadání pisateli, které *you* dovolilo.
  U čtení č. 2: *under its weight* je fyzikálně špatně (mokré dřevo dusí vlhkem a chladem) a věta 2 prozrazuje větu 3.
- Kde se lišíme: „A, or B?“ je v kartě 🔶 návrh, ne pravidlo. Čtení v appce (#196) Gemini nazývá schváleným; schválené po větách není (H238), má slabou větu 2.
- Owner v téže konverzaci uvažoval nahlas: *you* mu tolik nevadí a zdá se mu zajímavé, když v první větě čtenář není a později ano (zatím jen u Gemini, v registru to není).
  Můj pohled: smysl to dává, dokud *you* nerozhodne za čtenáře (dívá se, váhá, obrací poleno v ruce); položit poleno je volba jedné strany (srov. H217).
- Gemini navrhuje opravu 146 jako platnou; to je jeho názor, owner k 146 neodpověděl.
- Druhá varianta mé věty 3 bez *you*: *While the log is turned over once more, another ember goes grey.*

**Slepý čtenář k návrhu** (pevný pokyn, dva soubory; balíček 38ef5767a7, `--check` OK): varianta s *you* PASS ve všech čtyřech větách; o celku: věta 2 dá důvod
váhat, věta 3 ukáže, že i váhání bere z ohně, věta 4 se ptá, kde je hranice. NOTE: někomu u umírajícího může *you* znít jako *you waited*. Varianta bez *you*
(*While the log is turned over once more*) REWRITE: trpný rod zní jako překlad a poleno jde číst jako už ležící v ohni.

## 85. Scéna se nemusí dohrát; písek v botě; semínko a plán (2026-12-30, moje odpovědi před Gemini)

**Jak byl písek rozebraný** (záznamy 46–49, 166, 175, 190–196, 235; lab §30):
1. Nejdřív obraz hned řekl, že je to písek: *it spoils the whole reading*. *Something small* ho pořád prozrazovalo. Potom se neřeklo nikdy a chyběl (H234). Pravidlo, které z toho vyšlo: ve větě 1 schovat, ve větě 3 ukázat.
2. Obraz se rozdělil na nerozhodnutý začátek a pokračování (H87): jde se dál × bota dolů a na dlani zrnko.
3. Schválené pokračování I se zastaví před koncem: *You stop on the slope and sit down on a stone, the boot half unlaced.* (#175, H217).
4. Pod obrazem: otrava, která se dá snášet (zub, tření s kolegou); teprve potom je vidět, kolik pozornosti vzala. Bota: jedna poznámka cítěná ještě za týden, neotevřená pošta.
5. Owner k fyzice: písek neroste, ale bolavé místo se zvětšuje, jako od třísky.

**Co to napovídá:** obraz potřebuje něco, co každý zná z těla nebo z domu, jednu pohyblivou část, kterou má čtenář v ruce (bota napůl rozvázaná · poleno v ruce), a zastavit se u ní. Dva druhy:
- skryté: první věta něco schová, třetí to ukáže nebo k tomu dovede (bota);
- viditelné: první věta ukáže celý rozpor (mokré poleno každý zná), třetí dovede k volbě a dál nejde.
V obou děj nekončí a přenos do života pokračuje v člověku. Hranice: konvice volbu udělá a ukáže cenu, a funguje taky; není to pravidlo pro všechny.

**Semínko a plán — pod které runy:**
| runa | která část | napětí |
|---|---|---|
| Ingwaz | semeno v květináči, nic není vidět a přesto se zalévá | nechat uzrát uvnitř × nedat tomu nikdy tvar (stejné jako záznam 1 u Ingwazu) |
| Berkana | první lístek, něco malého potřebuje péči; nápad je přímo v ownerově popisu | chránit × nechat sílit samo |
| Jera | doba mezi zasetím a úrodou | vyhrabat a zkontrolovat × nechat být (ownerův popis Jery) |
| Kenaz | jen chvíle, kdy se něco ukáže a chce pozornost (M6) | teď, když to vidím, budu to živit? |
Semeno ještě v zemi Kenaz není (N2: *ready to be looked at, not still ripening out of sight*).

**Po přečtení Gemini** (https://share.gemini.google/3Vww671QjIcq):
- Shoda: zastavit se u pantu volby (bota napůl rozvázaná = poleno v rukou) a za čtenáře nerozhodovat; směr v15 je správný; věta 2 slabá (*little left* opakuje *low*, *spend* zní jako peníze), věta 4 se má ptát z toho, co ukázala věta 3 (H277), ne na vlhkost.
- Gemini vynechalo: když se písek neřekl nikdy, owner ho postrádal (H234). Jeho „u boty zastavení odsouvá odhalení“ platí jen pro pokračování I (#175); pokračování II zrnko ukáže.
- Semínko: Gemini dává vyhrabání ze země Ingwazu. Ownerův popis to má u Jery (*nemusíš každý den vykopávat semeno*); u Ingwazu stojí *už není potřeba nic přidávat*, takže zalévání k němu sedí nejméně.
- Gemini k 149: řádek `who is addressed` musí změnit znění (✅ H288).
- Čtvrtá věta *What / When*: všechna tři vzorová čtení mají *What*; pisatel opisuje rytmus vzorů. Střídat tázací slovo samo nestačí, otázka má vycházet z věty 3.
- Bouřka (nápad z hor): tři Geminiho věty vzpomínku dělí a žádná nedrží to, že bouřka trvá a člověk už v ní není. Zapsáno jako koncept u Dagazu, Sowila a Hagalazu.
- Stahuji V-146: navržená věta poleno pořád přikládá; po H315 je lepší se zastavit před tím. Čtení v appce se změní, až bude nové schválené.

## 86. „150. ano“, písek jako úhel pohledu, Geminiho úpravy a věty 2 a 4 (2026-12-30)

**Geminiho úpravy proti souborům:** řádek `person` se *sentences 2–4* v žádné kartě V4 není (není co opravit) · T21 o číslech vět nemluví, rozpor nevzniká, pravidlo o *you* zůstává jen v `who is addressed` · T02 tvrzení o čtenáři už zakazuje · čtvrté věty vzorů: konvice začíná *When*, moje „všechny začínají What“ bylo špatně · citace z popisu Jery ověřena (`RUNAR_POPISY_RUN.md`, Jera).

**„150. ano“:** `ano.py` ho nepřijal, protože anglický text stál pod číslem až po prázdném řádku bez odsazení. Karta drží H288; text se ukazuje znovu (V-151).

**v16** (věty 2 a 4 psané z balíčku b80b87a1af, `--check` OK; 1 a 3 beze změny). Vlastní rozbor před čtenářem: věta 2 dává důvod nepřiložit (zvedá sázku přiložení), věta 3 sázku čekání, věta 4 se ptá na hranici. Slabiny: věta 2 je blízko větě 1 jinými slovy; *careful choice* je odtažité.
**Slepý čtenář:** PASS ve všech čtyřech. Poznámky: věta 2 čte jako obraz v abstraktních slovech a tlačí k „nepřikládej“; rychlý čtenář ji může vzít jako radu čekat; obrat mezi 2 a 3 je nejlepší místo; *another ember* předpokládá už jeden šedý; někdo, kdo váhal u blízkého, může v šedém uhlíku slyšet cenu svého váhání.

## 87. Věta 2 výborná, věta 4 nesedí: co má čtvrtá věta vyvolat (2026-12-30, moje odpovědi před Gemini)

**Co je zapsané:** 4 closing point (✅ H273): otevřená neosobní otázka uvnitř obrazu, vyrůstá z věty 3, aspoň dvě poctivé odpovědi, neopakuje ✦. K tomu: člověk se v čtení najde, zeptá se sám sebe, přemýšlí (karta runar); ne „A, nebo B?“ (H208); 🔶 ptá se na to, co ukázala věta 3, ne na chybu čtenáře (H277); není hádanka (H314).

**Proč nesedí moje věta:** *warmth* se v čtení předtím neobjeví, obraz mluví o ohni a žhavém uhlíku, takže čtenář nemá, co si pod teplem představit. *a careful choice* pojmenovává abstraktně, co dělá čtenář (to je práce věty 2), a ještě váhání chválí. Owner má pravdu: ptát se má na oheň.

**Co si pod obrazem představit:** oheň = to, co ve věci ještě žije a o co se dá přijít (dobrá vůle mezi dvěma, chuť do díla, trpělivost) · mokré poleno = napůl hotová věc po ruce (nedotažený nápad, omluva řečená moc brzy) · šednoucí uhlík = co mezitím ubírá čekání.

**Věta 4 jako věta 2 s něčím navíc:** ne. Věta 2 říká, jak to v životě chodí, a nechává to být. Věta 4 zůstává v obraze a vrací to čtenáři jako otázku. Obecná myšlenka s sebou je ✦, ta se s větou 4 nemá opakovat (H104). Moje věta 4 nesedí právě proto, že zní jako věta 2 s otazníkem.

**Kandidáti:** *How much can still be asked of this fire?* · *What is the fire still strong enough to take on?* · *What is still worth risking to keep the fire going?*

**Po přečtení Gemini** (https://share.gemini.google/nUb6NNvl5szl):
- Shoda: věta 2 sedí; *warmth*, *careful choice*, *worth* pryč; věta 4 zpátky k obrazu; „věta 2 s něčím navíc“ by byla ✦; čtenář si oheň nemá číst jako šifru, dosazuje vlastní dvojici; sféra sama podstatu čtení neurčuje, určuje ji napětí 3.3e.
- Rozdíl: Gemini kotví v uhlíku (*what is still red*), protože *fire* stojí už ve větě 1 a heslo Kenaz §4 (🔶, z ownerovy poznámky 2026-12-09) drží světlo, oheň a pochodeň v jedné větě skupiny. Jeho nástřel *When the hand moves at last…* rozhoduje, že se ruka pohne.
- Gemini: věta 2 (*can undo*) je tvrdší než 3.3e (*takes before it gives*); totéž slepý čtenář. Ownerovi se líbí, neměním.
- Gemini ownerovi radí poslat „151 platí“; to není ownerův souhlas, V-151 zůstává otevřená.

**Slepý čtenář tří čtvrtých vět** (balíček 37b69a0bbc, `--check` OK): všechny PASS. Nejjasněji se ptá *What are the embers still strong enough to take on?*, ale věta 2 na ni z poloviny odpovídá. *How much can still be asked of this fire?* se snáz přenese do života; trpný rod bez tazatele. *…of the embers?* nejslabší.

## 88. Čtvrtá věta (b), další vrstvy a pravidlo o slovech ohně (2026-12-30)

**Volba:** (b) *What are the embers still strong enough to take on?* (H319). Owner: s *ember* měl špatný úsudek, oheň dohořívá, uhlík sedí.

**Co rozvedou další vrstvy** (z karet): čtení musí stát samo (pro někoho tu končí) · ✦ = význam bez obrazu, Rune Seeker · Zrcadlo = obecná lidská situace, od Standard místo ✦ · Lucerna 1 = část života, kterou si člověk vybere (Standard) · Lucerna 2 = odstup, nerozluští nic (Premium).

**Pravidlo o slovech** (H320): §4 a §11 hesla Kenaz přepsány na „nejvýš jeden obraz na sféru“, stav 🔶, čeká na ownerovo „platí“ (V-154). Zapnuté obrazy s těmi slovy: S1 K09 (torch) · S2 žádný · S3 dva, K61 (mokré poleno) a K64 (oheň na pláži) → jeden ze dvou je potřeba rozhodnout (V-155). Gemini počítal stejně.

## 89. Audit pravidel, která dostává pisatel jednoho čtení V4 (2026-12-30, H325)

**Co se četlo:** celý balíček `zdroje.js single V4 Kenaz` (250 řádků, 36 kB). Ne pravidla pro chod sessions (CLAUDE.md, hooky).

**Počty:** 72 pravidel = karta Rúnar 25 · pravidla pro texty 14 · karta jednoho čtení 13 · karta sfér a obrazů 20.

**Dvakrát i víckrát (11 témat):** nevěštit (karta 2× + T01) · žádné tvrzení o člověku (T02) · žádný pokyn (T03) · těžké runy (T05) · první osoba (T06) · klišé (T07) · ne všechno naráz (T08) · čas, vymyšlené životy, technika (T09–T11 + dva řádky obrazů) · islandština (T12) · 112 (T13) · žádná definice runy (T26 + karta čtení).

**Na psaní čtyř vět není potřeba (zhruba 20):** pravidla pro psaní obrazu (obraz je hotový z knihovny), řádky o toku a počtu sfér, vzhled Rúnara, 112, těžké runy u Kenaza.

**Díry:** (1) H315, H317, H318 stojí v řádcích 🔶, balíček je nedává; pravidlo o slovech ohně (H322) stálo v oddílu 🔶 → opraveno, je v §4.1 hesla a v balíčku. (2) Zákazy runy (§11) pisatel nedostane. (3) Pro délku čtyř vět není pravidlo, jen pro obraz (16 slov). (4) Řádek `writer inputs` slibuje „co stupně sdílejí, co pohyb dává a stojí“, balíček to nemá a hlásí „nothing missing“. (5) T06 má uvítací věty jako otevřené, karta je má rozhodnuté. (6) Slova ohně: jen light, fire, torch; flame chybí.

**Návrh úklidu (čeká, V-156):** obsah pravidel se nemění. (a) Nová ponaučení k potvrzení a tím do balíčku. (b) Každé pravidlo v balíčku jednou. (c) Balíček podle práce: obrazová pravidla jen při psaní obrazu. (d) Co jde, hlídá stroj (slova ohně na sféru, chybějící vstup). Odhad cíle: asi polovina pravidel. `zdroje.js` a T01–T13 jsou mimo čistě moje soubory, domluvit předem.

## 90. Úklid balíčku pisatele (2026-12-30, H328, H329)

**Hotovo:** balíček jednoho čtení V4 pro Kenaz nese 40 pravidel místo 72; obsah žádného pravidla se nezměnil. Vynechané řádky a důvod jsou v `scripts/utils/zdroje.js` (`VYNECHAT`), jména hlídá `verify_zdroje.js`. T05 jde jen k těžké runě. Prázdné tabulky balíček netiskne. Co pisatel nedostane a měl by, stojí v oddílu „Not given yet“.

**Stroj nově hlídá:** slova s významem runy (heslo §4.1, u Kenazu light, fire, flame, torch) smí mít v každé sféře jen jeden používaný obraz; obraz, jehož napětí v první vlně čeká, se nepočítá. Dnes: S1 jeden (K09), S3 jeden (K64). Hranice: jen celé tvary slov, složeniny typu *firelight* nevidí.

**Neopraveno:** T06 má uvítací věty jako otevřené, karta Rúnara je má rozhodnuté (H170, H171); řádek je veden jako platný, změnit se smí jen s ownerovým „ano“ k novému textu. V balíčku jednoho čtení už není.

**Zbývá:** tři ponaučení (H315, H317, H318) k potvrzení (V-158 až V-160) · pravidlo o délce čtyř vět není · zákazy runy (§11) pisatel nedostane, dokud oddíl nemá ✅ · rozbor pod obrazem není. Ostatní druhy práce (✦, Zrcadlo, Lucerna) se uklidí, až na ně dojde.

## 91. Připomínky Gemini k řádkům 158–160 (2026-12-30, owner vložil jejich text)

**160:** Gemini má pravdu: moje *never about a new or abstract word* by vyřadilo všechna tři schválená čtení (*house*, *wood*, *pen* a *line* v první až třetí větě nejsou). Řádek jsem na schválených čteních předem nevyzkoušel. Jeho náhrada (*a concrete thing of the scene or one directly belonging to it*) ale vypouští, že si pod věc čtenář dosadí své (H318), a propustila by *warmth*, které k ohni patří. Nové znění: věc, kterou si lze představit ve scéně nebo hned vedle ní; ne myšlenka ani vlastnost. Vyzkoušeno: miska, lžíce, konvice, mokré poleno (b) i (a) projdou; v16 (*warmth*, *careful choice*) neprojde.

**159:** štítek *1 and 2* mate (věta 2 věci z obrazu nenese) → *1 and 3*; výčet *sand, grass, a bad seam* pryč, pisatel příklady opisuje.

**158:** beze změny; pojistka, kterou Gemini chce (i zastavení před volbou ukáže posun), už platí v řádku *3 shift* (H273).

**K61 `v2: on`:** pravda; stroj počítá první vlnu V4, dnešní appka losuje oba obrazy, pravidlo platí pro V4.

**Zákazy Kenaza (§11):** potvrdit se vyplatí, ale ne beze změny: T02, T09–T11 a slova ohně už pisatel dostává jinudy, potvrzením by se vrátila dvojí pravidla. Navržen zkrácený oddíl (V-161).

## 92. ✦ k mokrému polenu (2026-12-30)

Balíček pisatele 0c9bcb2464 (karta myšlenky dostala řádek *Needed to write*). Čtyři návrhy, dva slepí čtenáři (A: patří ke čtení; B: obsah, s kontrolní schválenou větou *A thing can be small and still have hurt the whole way*, ta prošla jako druhá).

| návrh | můj rozbor | čtenář A | čtenář B |
|---|---|---|---|
| (a) *Help can be one more thing to look after.* | nový směr (pomoc jako další práce), obraz neshrnuje, čtenář si dosadí své; riziko: kdo pomoc nabídl, může slyšet, že je na obtíž | PASS, 1. | PASS, 1. |
| (b) *Sometimes what could help needs help first.* | rozšifruje poleno, ale opírá se o větu 2 a zní jako hříčka | PASS, 2. | PASS, 3. (hádanka) |
| (c) *Waiting for better help costs something too.* | druhá strana napětí; *too* visí na čtení, samo je neúplné | PASS, 3. | PASS, 5. |
| (d) *It takes some strength to be helped.* | blízko otřepanému *it takes strength to ask for help* | REWRITE (opakuje větu 4) | PASS, 4. (známé) |

**Díra:** balíček pro ✦ nenese řádek karty single *who is addressed* (✦ neříká *you*); dnešní návrhy ho drží. Doplnit do `zdroje.js` po pushi CODE-tune.

## 93. Audit osmi souborů pro Gemini: můj a jeho (2026-12-30)

Ownerova otázka Gemini: projít všechny poslané soubory a hledat chyby, nedodělky, duplikáty, díry a nesrovnalosti; mně: napřed odpovědět sám,
pak porovnat (https://share.gemini.google/4FsWml9tBYYs). Vlastní audit jsem sepsal před otevřením jeho odpovědi.

**Shoda:** seznam schválených textů v hesle (oddíl 8.4) nesl zamítnuté věty; K61 je „v záloze“ a zároveň v appce zapnutý; zastaralé oddíly
rejstříku pokusů; T06.

**Našel Gemini, já ne (ověřeno v repu):**
- ✦ k mokrému polenu už existuje: *Some help takes before it gives.* (#194), od H238 jako pevný text v appce. Můj štítek „v1 (new)“ byl
  chybný. Proč jsem ji minul: ✦ zkoušená uvnitř celého čtení je v rejstříku pod „Single reading“, ne pod „Thought ✦“.
- čtení s dřívím na pláži (#198) zůstalo mezi schválenými, ač ho H302 zrušil.
- karta Zrcadla a Lucerny nemá řádek „Needed to write“ (balíček pro Zrcadlo proto hlásí MISSING).
- strojové vzory propouštějí *I'm*, *journey*, *for two days* a označí *fog begins to lift* (patří CODE-tune).

**Našel jsem já, on ne:** balíček pisatele nese čtyři vypnuté obrazy, které rozuzlují děj (K28, K58, K63, K67), a neschválené stíny 3.2 a 3.3;
T25 proti H315; řádek Lucerny 2 špatně přeložil ownerovu větu (H221); „where a person finds themselves“ slibuje pisateli řádek, který
neexistuje; rozbor pod obrazem se má psát před každou větou a neexistuje žádný; karta sfér opakuje pravidla obrazu z T14, T18 a T20.

**Kde se Gemini mýlí:** balíček T06, T07, T12, T13 neopakuje záměrně (nese je karta Rúnara); K27 a K29 zapnuté oba neporušují „jeden z
motivu“ (ten řídí, co se nabídne); otočení kamene (H327) už neplatí, H337.

**Opraveno hned:** #165, #167, #183, #198, #268, #269, #270. **Čeká na ownerovo „platí“** (platné řádky): T25 (proti H315), řádek Lucerny 2 (H221), později „writer inputs“ v kartě single (počet vzorových čtení).
**Zbývá:** filtr obrazů a stíny v balíčku (`scripts/utils/zdroje.js`) a dělení verdiktu (`stav_runy.js`) po pushi.

## 94. Druhé kolo Gemini: co ještě není ono (2026-12-30)

Owner: *„gemini rika ze to jeste neni ono … zkontroluj to!“* (https://share.gemini.google/6Ck3KW48UBDO). Ověřeno po bodech:

| výtka | ověření | co s tím |
|---|---|---|
| T25 v navrženém znění stále vyjmenovává, co smí věta 3 | pravda: pravidla věty 3 vlastní karta single (řádky „3 shift“, „3 — where the scene may stop“); kopie v pravidle obrazu se znovu rozejde | kratší znění bez kopie, čeká na „platí“ (V-166) |
| řádek Lucerny 2 má nejasné *it* a zní jako překlad | pravda | přepsáno, čeká (V-167) |
| zákaz „A, nebo B?“ pisatel nedostává | pravda: owner ho vzal s R-5 (H208), při čištění 24.–25. 12. spadl mezi 🔶 (§64) | doplnit do řádku „4 closing point“, čeká (V-168) |
| „writer inputs“ jmenuje tři čtení a vstupy, které neexistují | pravda | přepsáno, čeká (V-169) |
| pravidlo o slovech ohně má kopii v 🔶 řádku „1 — source and angle“ | pravda | smazána |
| Lucerna 2 cituje starší znění | pravda (🔶 řádek) | nahrazeno schváleným #179 |
| souhrnné tabulky rejstříku jsou zamrzlé | pravda | sloupec „valid now“ smazán, oddíl rozporů označen jako snímek |
| §8.4: emoce mimo čtení mezi čteními | pravda | #113 přeřazen |
| §8.4: stará věta 3 polena, Lucerny #142 a #173, neúplné #245/#257 | owner je schválil (nebo jsou pevný text appky), oddíl pisatel nedostává | ponecháno; obě Lucerny posoudit u kroku Lucerny |
| v balíčku chybí K21, K51, K68 | K51 owner schválil (H234), tabulka to neuváděla; K21 a K68 sám neposoudil | K51 doplněn |
| T05, T13 v balíčku chybí | T05 platí jen pro těžké runy, T13 pro rozhovor s člověkem | nic |
| „nebo jen stop“ musí být cena volitelná | cena je ✅ vlastnost silného čtení (`kostra/runar.md`), jen nemusí být ve větě 3 | do T25 nepatří |
| 4 „does not repeat ✦“ je kruhové | kontroluje se, až když se píše ✦ | nic |
| jeden řádek na schvalovanou větu, generovat souhrny | přepsat 270 řádků se nevyplatí; po pushi kontrola, že věta s ❌ není v §8.4 | stav |

**✦ k polenu, dva slepí čtenáři (pokyn A a B, v1 vedle dnešní věty 2; čtenáři měli v kontextu pravidla projektu, takže nebyli úplně slepí):**
obě bez chyby. A: v1 ke čtení patří, je blízko věty 2. B: kdyby měla zůstat jedna, v2, protože v1 slibuje, že pomoc něco dá, a to se komu
pečuje o umírajícího nemusí stát.

## 95. Po pushi: co dostává pisatel a co hlídá stroj (2026-12-30)

- **Balíček pisatele** (`scripts/utils/zdroje.js`): nedává už obraz vypnutý v appce (K28, K58, K63, K67 — nahrazené, druhý z motivu,
  rozuzlující) ani řádek textu schváleného oddílu končící 🔶 (stíny 3.2 a 3.3). Balíček Kenaze ověřen: 0 z těch čtyř vět, stín jen 3.1.
- **Zamítnutá věta mezi schválenými** (`scripts/utils/stav_runy.js`): řádek záznamu s ✅ i ownerovým ❌, který necituje, co platí, nedá
  do §8.4 nic a `--over` ho ohlásí. Dnes takový řádek není. Hranice: zrušené čtení, které nikdo v záznamu neoznačí (jako #198), stroj nevidí.
- **Karta rozhraní** (`scripts/verify_kostra_v4.js --cidlo`): změnila-li se od srovnání s kartami V4, hlásí to prvním řádkem; po srovnání
  `--srovnano`. Změny od 19363b7 (W-44, vodní hladina) prošly: karta Zrcadla hladinu má, jiná karta V4 starou podobu nenese.

## 96. Rozklad pod obrazem: platil od 29. 12. a nikdy nevznikl (2026-12-30, H338)

Owner: *„z nejakeho duvodu preskakujes … vytvaris pravidla bez kontroly, jdes silou za vysledkem myslenky, ale chybit samotna podstata“*.

- **Zjištění (ověřeno):** řádek „breakdown under the image“ ✅ H288 říká *before any sentence is written*; žádný obraz rozklad neměl a
  `zdroje.js` pisateli psal „write without it“. Stejně bez obsahu a bez kontroly stojí „where a person finds themselves“. Věty 4 (#266–#269)
  i ✦ (#194, #270) k polenu tak vznikly bez zdroje a ladily se pravidly.
- **Oprava:** čtení V4 jen k obrazu se schváleným rozkladem; ✦, Zrcadlo a Lucerna bez něj MISSING (testy 32, 33). Řádek „co má čtení říct“
  je v rozkladu jako **Says**.
- **Cesta od obrazu:** obraz → rozklad (slovo po slově, pět jevišť, co dává a bere, Says) → čtyři věty → ✦ (zásoba) → Zrcadlo → Lucerna.
  Zrcadlo a Lucerna zatím nemají řádek „Needed to write“, takže se jim balíček nesloží.
- **Gemini (text vložený ownerem):** shoda, že rozklad chybí a obě ✦ nechat. Jeho hotová odpověď čísluje 164–167, jde ale o 166–169; poslaná
  tak by potvrdila jiné řádky. Jeho doplnění vstupů pisatele: oddíly 11 a 4.1 hesla pisatel dostává; otázku 169 stahuju (ownerovi není co posoudit).
  Jeho obava „víc ✦ × Zrcadlo“: ✦ a Zrcadlo tentýž člověk nevidí (H183, H188), zásoba ✦ se střídá sama.

