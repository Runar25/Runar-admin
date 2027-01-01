# Kruh od runy dne po myšlenku ✦ — konverzace ownera s Gemini proti kostře V4 (2026-12-05)

**Vlastní jen:** porovnání konverzace [konzultace/zdroj-gemini-kruh-2026-12-05.md](../konzultace/zdroj-gemini-kruh-2026-12-05.md) (owner
2026-12-05: *„hodně to ukazuje směr, kterým bych chtěl jít … od denní runy až po závěrečnou myšlenku, což nakonec tvoří kruh“*) s
[kostra-v4.md](../kostra-v4.md), část po části. Kostru to **zatím nemění**: návrhy řádků níž čekají na ownera (owner: *„může jít postupně …
abychom měli v kostře všechno správně a organizované. nechci žádné chyby“*). Ownerovy zprávy jsou **O1–O9**, odpovědi Gemini **G1–G9**.

**Typ ownerových vět** (kostra: do kostry jen rozhodnutí a směr): O1, O2 = oprava Gemini · O3 = hodnocení testovacího čtení · O4 = směr
(„myslím, že to je směr pro 4. větu“, test ukáže) · O5 = **přemýšlení nahlas** („neříkám, že to tak je“) · O6, O7 = rozhodnutí
(„popsal jsem úplně nový koncept … myšlenka by měla mít největší váhu“) · O8 = směr („přišli jsme asi na to, jak by měla vypadat rune of
the day“) · O9 = rozhodnutí (destilát ze sfér, proklik do čtení té sféry). Rady Gemini, **jak** to udělat, jsou návrh, ne zadání (owner).

## 0. Odkud přišlo čtení, o kterém se mluví (ověřeno v kódu a labu)
Je to náš test Kenaz sféry **B „zrnko jako kámen“** z [../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md](../../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md)
(D 2026-12-04 (3), v produkci). Věta 3 dostala zdroj *„The relief can come with knowing it could have been seen much earlier.“* — druhou
stranu jako **úlevu**, ne stín (cenu odkládání). Ownerovo „nevidím stín runy“ (O3) je tedy nález proti našemu zdroji věty 3, ne proti modelu.
**Myšlenka ✦, kterou owner chválí** (*„What comes into view when you look just one step ahead?“*), nevznikla z obrazu ani ze sféry: v tom
testu ✦ zůstala z Kolekce (kenaz-vety-navrh oddíl 2) a model ji vzal z 1. odstavce ownerova textu Kenazu (`v2/runar-translations.js:491`:
*„Kenaz is a light that reaches only a step ahead of you…“*). Proto ji owner „v tom čtení nedokáže úplně vidět“ (O6).

## 1. Kruh jako celek (kostra oddíl 1)
**Kostra:** začne runou dne → chce runu rozebrat v single → osobní rovina v Asku; člověk se vrací, protože si něco odnese (H11). **Sedí.**
**Nové (O7, O9):** to, co si člověk odnese, je **myšlenka ✦**; runa dne a čtení jsou spojené **sférou** (ranní věta → čtení téže sféry).
Freemium (slovo Gemini): runa dne zdarma a bez modelu, čtení a Ask až po prokliku. Sedí s produkcí: runa dne z knihovny bez API
(D 2026-11-17 (1)); ✦ dnes dostává Rune Seeker, Standard i Premium, návštěvník ne (`v2/runar-config.js` `reading_thought`).
**Návrh řádku (oddíl 1):** *Kruh: runa dne (věta ze sféry, zdarma, bez modelu) → single téže sféry → myšlenka ✦ jako to, co si člověk odnese
→ Ask. Spojuje je sféra.*

## 2. Runa dne (kostra oddíl 2, H7, H11; runa-dne.md)
**Kostra:** jedna kratší věta, obraz i význam v ní, třetí osoba, z knihovny bez modelu, neopakuje se, vede do single (✅ směr).
**Owner:** runa dne je stejný druh věty jako ✦ — destilát, psaný dopředu jako text, bez API; potřebujeme vědět, čeho se držet a kam míří
(O8). Destilát **vychází ze sfér**, aby si člověk mohl dělat runu dne zdarma (O9).
**Co to mění:** otevřená otázka 15 v kostře (*„sféry runy dne = jediný zdroj jejích významů?“*) a „neodsouhlaseno“ v runa-dne.md oddíl 1
a D 2026-11-26: owner teď vlastním slovem říká, že destilát vychází ze sfér. Nic z H7 tím nepadá.
**Rady Gemini — ověřeno proti kostře:**
- „10–16 slov“ (G8) × ✦ „do 12 slov“ (G7, produkce) — Gemini si odporuje; H7 říká jen „kratší věta“. → otázka.
- „Stopa hmoty“ (G8 pravidlo 2) sedí s H7 (obraz i význam), ale jeho vlastní věta *„Clear sight begins the moment guessing stops.“* hmotu nemá.
- Těžké runy: Gemini jmenuje 4, jádro 4J5 šest (i Perth, Tiwaz) — platí jádro.
- *„A blocked pass does not end the climb; it only moves the start…“* je figura „X does not Y; it only Z“, kterou runa-dne.md 4a vede jako tik.
- *„Stillness on the surface is not failure…“* (Isa) zní jako útěcha u těžké runy (4J5) a nese slova *still, beneath*, která model rád
  přidává sám (system-obrazu oddíl 8 bod 4) — u statické věty to nevadí, u zdroje pro model ano.
**Návrh řádku (oddíl 2, runa dne):** *jedna kratší věta — destilát jedné sféry: obraz i význam, třetí osoba, z knihovny bez modelu, neopakuje
se (H7); proklik otevře single téže sféry, aby člověk viděl situaci, ze které věta vzešla (O9).*

## 3. Single: vstup z runy dne (kostra oddíl 2, single a volba sféry)
**Kostra:** sféru volí člověk, nebo nechá Rúnara (H13); jedna sféra na čtení, příště jiná (H10, H12).
**Owner (O9):** když se myšlenka líbila, má jít přečíst čtení té sféry; ✦ na konci vyzní trochu jinak, protože je generovaná.
**Návrh:** třetí cesta do volby sféry — *sféra z runy dne*. **Otevřené:** co když člověk tu sféru už četl (H10 „příště jiná“)?

## 4. Obraz a věta 1 (kostra oddíly 4 a 5)
**Kostra:** obraz ukazuje děj mezi silami, ne jen stav (H55); vzor citu (sušenka).
**Owner:** obraz je typická lidská situace (O3) — sedí. **O5 je přemýšlení nahlas:** síly jako souboj, jednou vyhraje jedna, podruhé
druhá; když je všechno řečeno ve větě 1, je čtení uzavřené jedním pohybem. Do kostry nejde, dokud owner neřekne, že to je směr. Souvisí:
věta 1 testu „You shake out a grain…“ podle Gemini (G3) končí příběh hned — owner to nevyvrátil.
**Otevřené:** má věta 1 nechat souboj sil otevřený (zrnko tlačí × chůze pokračuje), nebo smí ukázat celý děj?

## 5. Věty 2 a 3 (kostra oddíl 5)
**Owner (O3, hodnocení jednoho čtení):** čtení negraduje — věta 2 už říká velikost, věta 4 ji opakuje, věty 3 a 4 zní skoro stejně, chybí
stín runy. **Sedí s kostrou:** věta 3 = třecí bod (🔶); oddíl 0 ukazuje, že zdroj věty 3 u sféry B nesl úlevu místo stínu.
**Návrh pro test (měřítko, ne pravidlo):** žádné dvě věty nenesou tutéž myšlenku ani klíčové slovo (u zrnka *size → small → large*).

## 6. Věta 4 (kostra oddíl 5)
**Kostra:** otevřená, neosobní otázka z napětí mezi silami; emoce smí působit jen tady (🔶).
**Owner (O4, směr):** věta 4 má umožnit různé závěry, aby se napříč čteními ukázaly všechny způsoby, jak runu číst — **v jednom čtení jeden**,
další schovaný losem pro příští čtení téhož obrazu. Sedí s 4J10 (nikdy všechno naráz). Test ukáže, jak moc se závěry liší.
O3 („myšlenka by mohla být otázkou ve 4. větě“) přebily O6–O7: ✦ je samostatná a nese nejvíc.
**Rady Gemini:** sada 3–4 úhlů závěru na sféru (A–D u zrnka) a emoce jako filtr losu (G4) — návrh k testu; kostra oddíl 6 emoci ve větě 4
dovoluje.
**Návrh řádku:** *otevřená, neosobní otázka z napětí mezi silami; **závěr losovaný** ze závěrů sféry, takže stejný obraz příště skončí jinak
(O4, 4J10); emoce smí působit jen tady.* (🔶 do testu)

## 7. Myšlenka ✦ (kostra oddíl 8 bod 10 — přebité novějším ownerovým slovem)
**Kostra:** v oddílu 8 stojí *„Uzavřeno 2026-12-03: … 10 (myšlenka ✦ se ve V4 neřeší)“* — z ownerova 2026-12-02 *„myšlenka ✦ má svoje
pravidla. zatím byla dobrá. tu vůbec neřešíme“*; v historii má bod 10 stav „bez odpovědi“ (nesrovnalost). V produkci je ✦ od 2026-12-03 jen
u single, ze spreadů pryč (D 2026-12-03 (2)) — s kruhem sedí.
**Owner (O6, O7, rozhodnutí):** ✦ je to, co si člověk z celého obrazu odnese — ne příběh. Jednou krátkou větou ho posune dál (u zrnka:
dívat se o krok dopředu), nenásilně ukáže, jak to dělat líp. Má na konci největší váhu; silná ✦ přebije i slabší čtení. Vychází ze čtení,
takže se mění s obrazem; smí být hluboká — člověk musí hledat a v Asku se zeptá, jak souvisí s obrazem (O6).
**Proti jádru:** 4J3 (žádná rada ani rozkaz). Ownerův vzor je **otázka**, ne pokyn, a RUNAR_DESIGN „Myšlenka ✦ smí oslovit člověka“ dovoluje
otázku nebo tiché pozvání, ne radu, co má v životě udělat → „posune dál“ = otázka nebo postřeh o způsobu pohledu. Gemini dělí stejně (G7).
**Rozpor ke zvážení:** owner chce ✦ „ze čtení / z obrazu“, ale chválená ✦ přišla z Kolekce (oddíl 0). Zdroj ✦ tedy může být runa
(Kolekce), sféra, nebo obraz — test to rozhodne.
**Návrh řádku (nový v oddílu 5):** *myšlenka ✦ — to hlavní, co si člověk odnese: jedna krátká otázka nebo postřeh, který ho posune o krok
dál ve způsobu pohledu; bez rady a rozkazu (4J3); vychází z principu sféry a mění se s obrazem; smí být hluboká, souvislost s obrazem hledá
člověk sám nebo v Asku (O6, O7).* Bod 10 v oddílu 8 opravit: ✦ se ve V4 řeší.

## 8. Ask (kostra oddíl 2)
**Kostra:** Standard 1, Premium 2 (H10); Ask zůstává produkční, „vede do Asku“ je verze Gemini k testu (H65).
**Owner (O5 přemýšlení, O6):** chvíle souboje sil jsou nápověda, na co se v Asku zeptat (*„už to nesu dlouho“*, *„co kdybych to udělal
dřív“*); Ask je místo, kde se člověk zeptá, jak ✦ souvisí s obrazem. **Sedí s H65:** produkční Ask volnou otázku zvládne; „polohy“ A–C
jako čipy (G5) jsou verze Gemini → otevřená otázka 14 (čipy v Asku).

## 9. Chyby v našich dokumentech, které porovnání našlo
1. **kostra-v4.md oddíl 8:** bod 10 „myšlenka ✦ se ve V4 neřeší“ (owner 2026-12-02) přebil owner 2026-12-05 (O7: *„předtím pro nás myšlenka
   byla na zkoušku … teď v ní vidím, že to je, co si má z celého obrazu člověk odnést“*); historie má u bodu 10 navíc „bez odpovědi“.
2. **kostra-v4.md oddíl 8, bod 15** a **runa-dne.md oddíl 1** „sféry jako jediný zdroj — neodsouhlaseno“ — owner teď říká, že destilát
   vychází ze sfér (O9).
3. **runa-dne.md, řádek 3:** odkazuje na pravidla runy dne v „kostra-v4.md oddíl 5“; jsou v oddílu 2. (Opraveno 2026-12-05.)
4. **Zdroj věty 3 u Kenaz sféry B** nese úlevu, ne stín (oddíl 0) — u ostatních sfér A–H ověřit totéž, než se test vyhodnotí.

## 10. Ownerovy odpovědi (2026-12-05) a co se zapsalo
- **Zapsáno do kostry** (H66–H70): kruh (oddíl 1), runa dne = destilát sféry 10–16 slov (oddíl 2), proklik otevře hned čtení té sféry,
  i když ji člověk už četl (oddíl 2), věta 4 s losovaným závěrem (oddíl 5, 🔶), myšlenka ✦ jako to hlavní, co si člověk odnese, z principu
  sféry (oddíl 5), souboj dvou sil ve větě 1 jen u Kenazu (oddíl 4). Otevřené otázky 10 a 15 uzavřené.
- **Zdroj ✦ v produkci (ověřeno v `v2/runar-character.js` `_thoughtLine`):** myšlenka nikdy nebrala zdroj z obrazu ani ze čtení — bere
  vlastní myšlenku sféry (`SFERY_RUN.mysl`, jen sféry Kenazu S1–S3 aj.), jinak odstavec runy z Kolekce. Model ✦ píše až za čtením, takže
  z něj může slova převzít, ale vstupem je runa nebo sféra.
- **Gemini (konzultace/zdroj-gemini-mysl-zdroj-2026-12-05.md):** ✦ z principu sféry, z obrazu stopa hmoty; runa dne = statické destiláty
  téže sféry. Sedí s ownerem. Neplatí jeho „každá runa má 3 sféry“ (kostra H3).
- **Figura „X does not Y; it only Z“ (otázka ownera):** pravidlo „nikdy“ v historii (oddíl 5 runa dne, měřítko 4M7) vzniklo z toho, že tatáž
  figura stála ve všech třech ukázkách jednoho PDF — tedy z **opakování**, ne z toho, že by figura sama byla vada; změřené to není. Kánon
  (`RUNAR_DESIGN.md` „Citace a motta“) říká totéž o citacích: střídat, ne dávat pod sebe. Jedno použití může čtení rozšířit — řekne, čím věc
  není, a posune k tomu, čím je. Isa ji použil špatně: popření tam slouží jako útěcha u těžké runy (4J5). Návrh: 4M7 počítat jako četnost
  (kolikrát v knihovně a nikdy dvakrát na jedné obrazovce), ne jako zákaz — rozhodne owner.

## 11. Oprava 2026-12-05 večer: poznámky zapsané jako pravidlo
Owner: *„ty jsi tam zase zapsal moje poznámky jako pravidlo bez toho, aby to bylo jasně řečeno, co to znamená!!!“* Owner „13. ano“ pustil
do kostry jen oddíly 1–3 tohoto rozboru (kruh, runa dne, vstup do single). Lab přidal sám: souboj sil u Kenazu (H70 — owner to nazval
přemýšlením nahlas a ptal se, jestli lab rozumí principu), větu 4 a řádek ✦ — oba jako přepis ownerových vět, bez toho, co znamenají
v systému. **Opraveno:** H70 z kostry pryč (typ přemýšlení); věta 4 přepsaná jako hypotéza k testu s významem (sada napětí na sféru, los);
řádek ✦ přepsaný na to, co znamená (princip sféry jako zdroj runy dne i ✦, ✦ přidá směr, který v obraze není).
**Proč to nic nechytilo:** `verify_kostra_v4.js` kontroluje tvar — že bod má typ, že platný řádek stojí na rozhodnutí nebo směru, že tam
není dlouhá citace. Typ ownerovy věty ale zapisuje lab sám a nic nezávislého ho nekontroluje; H70 jsem označil „směr“ a stroj mi věřil.

## 12. Figura „X does not Y; it only Z“ — je pro nás možnost? (owner: „zjisti to!“)
- **Odkud zákaz:** CODE-tune 2026-11-26 v PDF Gemini viděl tutéž figuru ve všech třech ukázkách (runa-dne.md 4a); Gemini z toho udělal
  „v celé bance se nesmí vyskytnout“ (odpověď 3) a měřítko 4M7 „žádný tik“. Owner sám k figuře žádné hodnocení neřekl (přepisy: jen vložené
  texty Gemini).
- **Data** (`najdi_cteni.js`, anglická čtení, regex popření + „only/simply/just/is“): produkce 5 z 277, ve verzích se solem (v5.x) 0 —
  tik to v produkci není. V raných pokusech (Opus, srpen) až 16 z 69 — odtud dojem „tiku“.
- **Kde ji owner bere za dobrou:** produkční citát nad čtením *„The runes do not predict your fate. They remind you of the path you already
  walk.“* (RUNAR_DESIGN „Citace a motta“ — owner: použitelné, jen **střídat, nedávat pod sebe**) · ownerův vlastní text Kenazu v Kolekci
  *„a light that reaches only a step ahead of you“* · Gemini Hagalaz *„… not mourning the trail“*, kterou owner pochválil jako Rúnarův hlas.
- **Závěr:** figura je pro nás možnost. Vadou je **opakování** (tatáž stavba všude) a popření, které **utěšuje** nebo **popírá obraz** (Isa
  *„is not failure“* = útěcha u těžké runy, 4J5). Jedno použití může čtení rozšířit: řekne, čím věc není, a posune k tomu, čím je.
  Návrh: 4M7 měřit jako četnost (podíl v knihovně, nikdy dvakrát na jedné obrazovce), ne jako zákaz — rozhodne owner.

## 13. Kontrola kostry od Gemini (konzultace/zdroj-gemini-kontrola-kostry-2026-12-05.md) — ověřeno
1. **Zobecnit souboj sil na všechny runy:** neplatí — owner řekl „možná jen pro tento obraz a runu“ a nazval to přemýšlením; navíc stavěl
   na řádku, který lab omylem zapsal (oddíl 11). Souboj ≠ H55: „děj mezi silami“ neříká, že děj musí zůstat nerozhodnutý.
2. **Emoce by měla tvarovat ✦:** není rozpor, je to nový návrh. Owner řekl, že ✦ vyzní jinak, protože je **generovaná k obrazu** (O9), ne kvůli
   emoci. Kostra oddíl 6 pouští emoci jen do věty 4 nebo věty mimo čtení — změna je na ownerovi.
3. **4J5 a věta o mokrém dřevě:** není rozpor — jádro platí pro všechno ve V4 (oddíl 3), takže i věta mimo čtení u těžké runy útěchu nesmí.
   Vzor mokrého dřeva je u Kenazu. Dopsat to do oddílu 6 zvlášť by zopakovalo jádro.
4. **Uzavřít otázku 29 (Hagalaz):** Gemini píše „už jsme si vyjasnili“ — v ownerových přepisech rozhodnutí k bodu 29 není. Zůstává otevřený.

## 14. Souboj sil — ověření na 13 sférách (2026-12-05 večer)
Owner: souboj sil je směr dohodnutý s Gemini; lab ho má **ověřit u každé runy** a co nejde ověřit hned, zapsat tak, aby se na to
nezapomnělo (H71). Kritérium: dá se v jedné větě obrazu ukázat, jak dvě síly táhnou proti sobě a ještě není rozhodnuto?
A = ano, přímo ve scéně · B = jedna síla vyhraje vždy, to je podstata runy; otevřená je jen reakce člověka · C = stav po něčem, odhalení,
srovnání; tah proti je jen mezi sférou a jejím stínem. Moje třídění zapsané předem, pak jeden slepý soudce (subagent, jen popisy sfér).
| sféra | lab | soudce | proč (soudce) |
|---|---|---|---|
| Hagalaz S1 narušení | B | B | síla zvenčí vyhraje vždy; nerozhodnutá je jen reakce (a ta je stín) |
| Hagalaz S2 po bouři | C | C | stav po bouři, ztráta, odkryté a zbylé vedle sebe |
| Hagalaz S3 postaru to nejde | A slabě | C | „postavit totéž znovu“ je jen stín, ve scéně netáhne |
| Isa S1 zastavení, ne konec | B | B (hraničně C) | zastavení vyhraje, co je pod ledem, nebojuje, čeká |
| Isa S2 nedá se urychlit | A | A | tlak a led ve scéně, výsledek ani správnost tlačení dané nejsou |
| Isa S3 jedna věc v tichu | C | C | odhalení, nic proti ničemu netáhne |
| Raidho S1 rytmus chůzí | A | A | tíha začátku proti rodícímu se tempu |
| Raidho S2 stačí další krok | A | C | stav vidění, ne dvě síly |
| Raidho S3 kam ta cesta vede | C | C | srovnání ušlé cesty s cílem |
| Gebo S1 dát | A | B | ruka pustí, to je dar; váhání je stín |
| Gebo S2 přijmout | A | B | přijetí proběhne; nutkání splatit je stín |
| Gebo S3 prostor oběma | C | C (hraničně A) | stav sdíleného prostoru |
| Kenaz B zrnko | A | A | drobnost tlačí, „ještě vydržím“ vzdoruje, člověk se nezastavil |
**Shoda 9 ze 13.** Spor je u 4 sfér, kde lab viděl souboj sféry s jejím stínem ve scéně (váhání dárce, nutkání splatit). Soudce: stín je
reakce, ne druhá síla. Chata 8.6 je doklad pro lab: *„A soaked stranger hesitates, then sits…“* — váhání ukázalo stín ve scéně a posuzovatel
ho hodnotil nejvýš. **Co by se ztratilo, kdyby se souboj vynutil všude** (soudce): u B by nevyhnutelné vypadalo jako vyjednatelné
(Hagalaz by krmil stín „zastavit nezastavitelné“), u C by klid a odhalení přebila umělá dramatika a všech 13 obrazů by mělo jednu šablonu.
**Závěr:** souboj sil platí jako tah mezi sférou a stínem u všech 13; jako nerozhodnutý souboj **v obraze** jen u části. Kde sedí, má
čtení kam gradovat (zrnko). Kde nesedí, tah nese věta 3 (třecí bod). **Ověřit dál:** (1) u sporných 4: obraz se stínem jako váháním ×
bez něj; (2) u A: obraz nerozhodnutý × rozhodnutý, gradace čtení. **Aby se nezapomnělo:** pole `souboj` (A/B/C + proč) u každé sféry
v `knihovna/sfery-vrstvy.json`; `scripts/verify_obrazy_navrh.js` nepustí sféru bez něj (útoky „sféra bez ověřeného souboje“, „bez důvodu“).
Hranice: jeden soudce, n = 13, třídění popisů, ne čtení.

## 15. „O krok dál“ — lab × Gemini, Hagalaz bez útěchy, prahy, rejstřík neověřeného (2026-12-05 noc)
**Krok dál** (Gemini doslova: konzultace/zdroj-gemini-krok-dal-2026-12-05.md). **Shoda s labem:** věty 1–4 zůstávají uvnitř střetu ve
scéně, ✦ jde za něj; ✦ není shrnutí obrazu ani rada (4J3); u zrnka stejný příklad. **Gemini přidává, co lab neřekl:** ✦ nese **postoj do
běžného dne**, ne jen „jak se dívat příště“ (lab to zúžil na pohled); a smí to být i postřeh, ne jen otázka (Gebo *„True generosity leaves
no ledger behind.“*). **Výhrada labu:** jeho Hagalaz *„… not mourning the trail“* hodnotí smutek jako chybu — u těžké runy blízko útěchy
a rady; neměřeno.

**Hagalaz bez útěchy — jak má vypadat (owner: bez testování, ukázat správně).** Sféra S2 Po bouři, vrstvy V3 co je pryč · V4 co se
ukázalo · V5 co zůstalo (kořeny, ne odměna):
1. *After the storm the bank is cut away, an old hull shows in the sand, and the rock stands where it stood.*
2. *Hagalaz leaves a plain count: what is gone, what was hidden, what held.*
3. *The rock held because its roots went deep, not because the storm spared it.*
4. *What is falling now, and what will stand when the wind has passed?*
✦ *After a storm, what held shows where the ground was solid.*
**Hranice:** co zůstalo, se říká jako **fakt v obraze** (skála stojí, protože měla kořeny) a ownerova otázka „co po tom zůstane“ se ptá
otevřeně — to je kánon. **Útěcha** je, když text dá ztrátě smysl nebo slíbí lepší konec: *„room that was not there before“*, *„it may have
cleared the way“*, *„something new will grow“*. ✦ jde o krok dál (kde je pevná zem — postoj do dne), neslibuje, že bude líp.
Pozor: v produkci od v5.26 jde modelu jen první půlka otázky Hagalazu (D 2026-12-01 (4)); ukázka výš ji používá celou, protože útěchu
nedělá otázka, ale to, co na ni model odpoví.

**Prahy pro měřítka, která umí stroj** (owner: „já to ale nekontroluju. co mám na výběr?“) — práh zastaví commit knihovny sám, owner ho
dá jednou:
- **4M6 islandština:** bez volby — každá chyba Greyniru zastaví (CLAUDE.md §2).
- **4M5 opakování mezi variantami téže sféry:** zastavit při (a) 4, (b) 5, (c) 6 stejných slovech za sebou. Návrh: 5 (krátké spojení
  „on the beach“ projde, opsaná věta ne).
- **4M7 figura popření:** (a) nejvýš 1× na jedné obrazovce (čtení + ✦), (b) nejvýš v 1 z 5 variant téže runy, (c) obojí. Návrh: (c).
- **Možnosti pro ownera celkově:** 1. dát čísla sám · 2. lab dá počáteční čísla, po prvním běhu nad knihovnou je upraví podle toho, co práh
  zastavil zbytečně · 3. bez prahů, jen do denního souhrnu. Návrh: 2. Model ve čtení se commitem zastavit nedá — jeho výstupy jdou do
  denního souhrnu (Runar-tune, bod 3 jeho návrhu).

**Rejstřík neověřeného — návrh, jak to nezapomenout** (owner: co je od Gemini, GPT i od nás a není změřené, musí se změřit; oblíbená
slova označit jako podezřelá a dohledatelně):
1. **Slova → jeden rejstřík `docs/kostra/slova.json`.** Dnes v něm je 15 slov **ze zadání** se známým účinkem (stav „platí“); čte ho hlídač
   API. Přidat druh „zvyk modelu“ (slova, která model píše sám: *beneath, still, thin, while, cannot see* — 53 čtení, pro-gpt-gemini.md
   oddíl 5) a stav **podezřelé** (často, účinek neměřen) · **vadí** (změřeno) · **nevadí** (změřeno, propuštěno), u každého test, kde se
   to zjistilo. Číst by ho měl i stroj obrazů V4, ne jen hlídač API — pak se podezřelé slovo ukáže, kdykoli ho někdo píše.
2. **Pravidla a zákazy → u každého původ a „měřeno/neměřeno“.** V4: jádro 4J1–4J10 a měřítka 4M1–4M7 doplnit do `kostra-v4-zdroje.json`
   (dnes tam jsou jen ownerovy body H); v2: `docs/kostra/kostra.json` má pole `zdroje_stav` — totéž. Neměřené pravidlo zůstává, ale je
   vidět jako hypotéza s odkazem na test, který ho ověří.
3. **Audity a rozbory → jen zdroj.** `docs/eval/2026-12-05-zakazy-audit/README.md` je jednorázový; každý jeho nález jde řádkem do 1 nebo 2
   a audit se pak jen odkazuje. Co v rejstříku není, neexistuje.
4. **Stroj:** kontrola kostry spadne, když pravidlo nemá původ ani stav měření; souhrnný počet „neměřeno“ jde do denního souhrnu.

## 16. Hagalaz podle postupu obrazu — chyba labu, opravená ukázka, kontrola Gemini (2026-12-05 noc)
Owner: Gemini psal Hagalaz *„podle kostry, ne podle toho, jak se má tvořit obraz. což si nejsem jistý, jestli ty sám jsi udělal“*
(Gemini doslova: konzultace/zdroj-gemini-hagalaz-2026-12-05.md).
**Lab postup neudělal.** Ukázka v oddílu 15 má větu 1 *„After the storm the bank is cut away, an old hull shows in the sand, and the rock
stands where it stood.“* — 22 slov (strop 16, postup-obraz 5.2) a vymyšlená, ač knihovna má pro S2 hotový obraz H-S2-pobrezi; věta 1 =
hotový obraz z knihovny (kostra oddíl 5). Věta 3 navíc jen vysvětlila kořeny (V5), místo aby ukázala tření se stínem sféry.
**Opravená ukázka podle postupu** (sféra S2, stín: *„útěcha, že všechno bylo k dobru; nebo vidět jen to, co je pryč“*):
1. *A walk after the storm shows the shore cut back, a wreck uncovered, the rock unmoved.* — obraz z knihovny, 16 slov
2. *After a blow, what is gone, what was hidden and what held all lie in plain view.* — kompas: síly obrazu jako lidský princip
3. *The eye goes first to the cut bank, and the wreck, buried for years, is easy to walk past.* — třecí bod: stín „vidět jen ztrátu“, z jiné věci ve scéně (vrak)
4. *What is falling now, and what will be left standing when the wind drops?* — ownerova otázka, otevřená
✦ *After a storm, what held shows where the ground was solid.* — krok dál: postoj do dne, žádný slib
Útěcha by začala slovy jako *„room that was not there before“*, *„it cleared the way“* — dávají ztrátě smysl. Neměřeno, ukázka.

**Kontrola návrhu Gemini:**
| Gemini | ověření | závěr |
|---|---|---|
| Příčina 17/19: model odpovídá na otázku z popisu runy | totéž zjistil CODE-tune (D 2026-12-01 (4): 15 z 19 mělo otázku v zadání) | platí |
| 1. Čtení nemá dostávat popis runy z Kolekce | v produkci už je: čtení se sférou bez otázky runy (v5.36, D 2026-12-04 (1)), Hagalaz jen půlka otázky (v5.26), ✦ už ne z útěšného odstavce (v5.28, D 2026-12-02 (3)); kostra V4 staví čtení ze sféry, vrstev a obrazu | už platí, nic nového |
| Věty 1–3 jako jedna souvětí popisu | kostra: 1 obraz z knihovny, 2 kompas, 3 třecí bod — Gemini je slévá, obraz knihovny doslova nepoužil | podle postupu ne |
| S1 věta 4 „plán cesty“ | ve scéně vlny na pláži žádná cesta není — model by kulisu vymyslel (system-obrazu oddíl 8) | neplatí |
| ✦ S1 „does not ask permission before it leaves“ | věc, která „se neptá na dovolení“ — zosobnění, z obrazu nevyplývá | slabé |
| ✦ S3 „… not mourning the trail“ | hodnotí smutek jako chybu — u těžké runy blízko rady (4J3) | sporné (owner ji chválil) |
| 2. Sféry jen dopad, žádné „co zůstalo“ | proti ownerovu popisu: S2 cituje *„některé možná přežily … kořeny“*, vrstva V5 „co zůstalo — kořeny, ne odměna“; S3 V6 „jinak než předtím — ne slib, že bude líp“ | neplatí — vyřadilo by ownerův kánon |
| Uzavřít otázku 29 | hranici útěcha × popis owner nerozhodl; test v produkci od v5.26 nevyhodnocen | zůstává otevřená |

## 17. Učit dívat se jinak — co z kritiky labu zůstalo po ownerově odpovědi (2026-12-08, H91, H99)
Lab 2026-12-07 sepsal sedm výhrad. Owner je prošel; zůstalo tohle:
1. **Napřed zjistit, jestli to funguje.** Všechno se teď staví kvůli tomu.
2. **Rúnar si pamatuje, co člověku řekl** (opraveno 2026-12-08, lab tvrdil opak bez ověření). U každého čtení je v deníku celý text i to, z čeho vzniklo: obraz, pokračování, zdroj myšlenky (`readings.prompt_draws`). Server podle toho nedá tentýž obraz ani pokračování, dokud se nevystřídají ostatní (`prompt_state`), a Ask zná předchozí otázku i odpověď. Model sám starší čtení při psaní nedostává.
3. **Poznámka u čtení.** Runa dne má v deníku pole, kam si člověk napíše, co v něm zůstalo; čtení ne. Owner: do BACKLOGu.
4. **Obě cesty bez známky.** Obraz ukáže dvě možnosti, každá něco dá a něco vezme. Slova jako „škodí“ do popisu nepatří: tvrdila by, která cesta je špatná.
Ostatní výhrady pryč: byly to zkratky labu, kterým nebylo rozumět, nebo opakovaly, co už v kostře je (definice runy pod čtením H58, těžké runy 4J5).

## 18. Kontrola celého kruhu (2026-12-08, na ownerovu žádost, H110)
**Co se kontrolovalo:** všech 99 bodů historie proti původním zprávám (čtyři čerstvé posudky, citace ověřené strojem) a každý řádek kostry, jestli navazuje na sousední.
**Výsledek zápisů:** originál má každý bod a žádný není celý vymyšlený. Asi dvacet řádků kostry ale říkalo víc, než owner řekl, něco jiného, nebo starší verzi; opraveno týž den. Nejčastější chyba: z „zkusíme“, „asi“ nebo z výtky k jedné větě se stalo pravidlo.

**Jak na sebe části navazují:**
| část | úkol | z čeho vzniká | čím mluví | co předá dál | v appce |
|---|---|---|---|---|---|
| runa dne | zaujmout a vydržet v hlavě | napětí sféry | jedna věta, bez scény | sféru | starší texty; V4 ne, proklik ne |
| volba sféry | vybrat si, odkud se dívat | sféry runy | jméno sféry | sféru | jen výběr pro admina, jinak los |
| čtení | ukázat situaci a vtáhnout | vrstvy → děj sféry → obraz | obraz (věta 1 a 3), lidský princip (2), otázka (4) | napětí, které zůstalo otevřené | Kenaz, jen anglicky |
| myšlenka ✦ | to, co si odnese | princip sféry | jedna věta bez obrazu | jiný pohled | Kenaz ano |
| Zrcadlo | ukázat, kde se to děje v životě | archetyp situace té sféry | lidská situace, dvě cesty | důvod se zeptat | ne |
| Lucerna (Ask) | odpovědět na otázku, kterou nabízíme my, nebo na jeho vlastní | pod čtením čtení, pod Zrcadlem jeviště a text Zrcadla bez obrazu | Rúnarova odpověď | co předtím nezaznělo | jako Ask pod čtením; jméno, otázky a Zrcadlo ne |
| deník a týden | přivést ho zpátky | uložené věty a poznámky | jeho vlastní slova | chuť na další runu dne | deník runy dne ano, týden ne |

**Kde se kruh dnes trhá** (od nejdůležitějšího):
1. **Z runy dne nevede cesta do čtení.** Bez ní je kruh jen na papíře. Owner chce runu dne V4 u Kenazu nasadit (H114).
2. **Návrat v kostře chyběl úplně**, i když ho owner ke Gemini popsal. Doplněno (H106).
3. ~~Rúnar si nepamatuje, co už řekl~~ — nebyla to pravda, viz oddíl 17 bod 2.
4. **Věta 4 a ✦ se nesmí krýt** (H104). Jak toho dosáhnout, ukáže čtení v appce; dřívější návrh labu nechat větu 4 u obrazu vycházel z chyb Gemini a neplatí.
5. **Ask hodně opakuje čtení** (otevřené 40). Zrcadlo mu dá nový začátek, ale nabídnuté otázky se musí zkusit.
**Co drží:** sféra opravdu spojuje všechno; runa dne a ✦ jsou stejný druh věty; archetypy situací mají konečně místo.
