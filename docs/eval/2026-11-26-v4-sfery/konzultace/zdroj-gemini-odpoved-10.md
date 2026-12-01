# Gemini — tři poznámky (2026-12-01): „you“ jako pozorovatel · kritika T1 · návrh k T2, doslova

**Vlastní jen:** doslovné texty, které owner přinesl 2026-12-01 (*„dám ti nějaké poznámky od gemini“*). Neupravováno. Rozbor:
[odpoved-10-rozbor.md](odpoved-10-rozbor.md).

---

## A — „you“ jako čistý pozorovatel

„You“ v roli čistého pozorovatele (kamera z vlastních očí: stojíš u dveří, vidíš prasklinu, slyšíš potok) není samo o sobě nežádoucí. Neporušuje hlavní jádro Rúnara — netvrdí, co člověk cítí, jaký je ani co má udělat. Navíc přímo řeší největší slabinu 3. osoby, tedy riziko, že čtení bude znít jako odtažitá povídka o někom cizím.

Nežádoucí začne být až ve chvíli, kdy se z pozorovatele stane hodnocení nebo předpoklad. Reálná rizika jsou tři:

1. Sklouznutí modelu do cold readingu: Jakmile model smí používat „you“, snadno přejde z nevinného „vidíš zavřené dveře“ na „víš, že už nemáš sílu“ nebo „dlouho čekáš“ (což porušuje NO COLD READING).
2. Gramatický rod v islandštině (bez zdroje – obecná gramatika IS): U sloves vnímání (vidíš, slyšíš, držíš) rod nevadí. Jakmile ale model k þú přidá přídavné jméno nebo příčestí (stojíš sám/sama, jsi unavený/á), v islandštině musí zvolit mužský, ženský nebo střední rod — a u části uživatelů se netrefí.
3. Střet s knihovnou obrazů: Pokud bude 1. věta v knihovně napsaná ve 3. osobě a prompt bude chtít 2. osobu, model začne hotový obraz přepisovat, aby ho sladil.

Jinými slovy: „you“ jako smyslový pozorovatel je silný nástroj, ne zakázané zlo. Má ale vyšší nároky na hlídání modelu (v EN proti cold readingu, v IS proti rodu). Proto dává velký smysl nechat o tom rozhodnout rovnou v T1, kde už máš naplánované srovnání ramen bez „you“ a s „you“ vedle sebe.
Co jsem převzal z dokumentů (`vychozi-bod-gpt-gemini.md`, `v2-v4-rozbor.md`, `plan-testu.md`)

* Pravidlo jádra V4 (zákaz tvrzení o člověku / NO COLD READING) a fakt, že 3. osoba v single čtení je zatím otevřená (❓ 4R1).
* Existenci srovnávacího ramene s „you“ vs. bez „you“ v plánu testu T1 a riziko střetu charakteru v2 s hotovým obrazem ve 3. osobě.

Co navrhuji nového (podnět k posouzení)

* Nerozlišovat binárně jen „s you / bez you“, ale sledovat rozdíl mezi „you jako čistý pozorovatel“ (smyslový vstup bez tvrzení o nitru) a „you jako hodnocený čtenář“ (pocity, minulost).
* Pokud rameno s „you“ v T1 vyjde čtenářsky silněji, v T5 (islandština) u něj zvlášť ohlídat, jestli model u þú nezavádí rodová přídavná jména.

## B — k T1

Máš přesný cit — tahle čtení jsou plochá, učebnicová a bez náboje. Nejenže se nepodobají tomu, kam míříme s V4, ale přesně ukazují, co se stane, když se z v2 vyhodí osobní rovina a nedá se místo ní silné pokračování.

1. Podobá se to tomu, co jsme navrhovali pro V4? Poznám v nich sféry?

* Ne. Sféry v nich nejsou vidět vůbec — všech 6 čtení u každé runy opakuje tutéž obecnou definici (Raidho = cesta/směr, Gebo = dar oběma směry, Hagalaz = náhlá síla). (Je to dané i tím, že T1 podle plánu testovalo jen 1. větu a „you“, ještě bez reálných sfér a bez pokračování z T2.)

2. Proč celková stavba nefunguje a nevtáhne (4 konkrétní vady)

1. Věta 2 okamžitě zabije obraz slovníkovou definicí: Hned po silné 1. větě přijde suchá učebnice („Raidho is the rune of…“, „Gebo represents…“, „Hagalaz embodies…“, „Raidho signifies…“). To úplně zničí atmosféru a shodí čtení do výkladu ze slovníku.
2. Věta 3 je jen prázdné přežvykování obrazu (přesně to, co ti nesedí u Raidho): Model nepřidá žádný nový děj ani třecí bod, jen opíše 1. větu jinými slovy („The bend costs a little distance…“ v z01, „The bend adds distance…“ v z07, „The bend costs time…“ v z13). Tím čtení ztratí tah.
3. Věta 4 spadla do jedné šablony a „the seeker“ nefunguje: 11 z 18 čtení končí úplně stejně („This may be…“). A když měl model zakázané „you“, utekl k umělému „in the seeker's life“ (z03, z05, z07), což zní odtažitě a jako klišé z fantasy.
4. Skrytá útěcha u Hagalaz: V z06, z12 a z18 končí Hagalaz větou o „prostoru, který tu dřív nebyl“ nebo „hranici, kterou už nepotřebuješ“ — to je u těžké runy nepřípustné změkčení.

3. Jediná místa, kde to mělo jiskru
I v téhle slabé sadě problesklo, co funguje, když se v textu objeví skutečné tření:

* z08 (Gebo): „a gift worth taking, and also a debt you never asked to carry“
* z11 (Gebo): „or one where a door stays buried“
* z16 (Raidho): „the ease of needing only the next cairn, and the unease of never seeing the end“

Tady se najednou čtenář má čeho chytit — ne popisem kamene, ale vnitřním napětím, které z něj vzniká.
Co jsem převzal z dokumentů (`cteni.json`, `plan-testu.md`)

* Všech 18 vygenerovaných čtení z T1 (z01–z18 pro Raidho, Gebo, Hagalaz).
* Fakt, že T1 testovalo držení 1. věty a osobu (you vs. bez you), zatímco druhy pokračování věty 3 (T2) a definiční věta (T3) teprve přijdou.

Co navrhuji nového (podněty pro další krok)

* Zakázat únikové slovo „the seeker“: Pokud se bude dál zkoušet 3. osoba, dát „seeker“ rovnou na seznam zakázaných slov — je horší než „you“.
* Zrušit pasivní dopisování obrazu ve 3. větě: Přesně tohle by měl vyřešit test T2 (přesun věty 3 do životní situace, dvou rozuzlení nebo třecího bodu), protože samotné „rozvádění 1. věty“ prokazatelně nefunguje.
* V T3 (věta 2) se vyhnout slovníkovým frázím (is the rune of / represents / embodies / signifies) — i u varianty D1/D2 by věta 2 měla mluvit o tom, jak věc funguje, ne co runa „symbolizuje“.

## C — k T2

Oproti T1 je to obrovský skok — věta 3 konečně funguje a texty mají tah i bez „you“. Tady je můj podnět k oběma Claudeovým otázkám na základě všech 36 čtení z `mereni.md`:
1. Které druhy pokračování pustit do losu

* Určitě do losu (nejsilnější tah):
   * B6 (dvě rozuzlení): Celkově nejsilnější. Čtenáře okamžitě vtáhne, protože se podvědomě zařadí k jedné ze dvou postav (Gebo: remembers vs. forgotten, Hagalaz: rebuilds on the same spot vs. moves up the slope).
   * B1 (situace ze života) a B2 (zákonitost jinde): Velmi silné a konkrétní (sestra mění směnu, pohovka na schodech, prasklá trubka v mrazu).
   * B3 (napětí runy): Skvěle funguje u Raidho (chůze bez rozhodnutí) i Gebo (počítání lopat = dluh), u Hagalaz se ale obě čtení téměř zopakovala (By morning the path along the bank is gone).
* Upravit nebo vynechat:
   * B4 (stín): Nechal bych jen polovinu „přes míru“ (funguje výborně u všech tří run: held too tightly, pushed too far, keeps rising). Polovinu „bez síly“ bych vyřadil — vyrábí banální tautologie (without it, the river keeps to its bed).
   * B5 (fáze): Nejslabší ze šestice. Kromě silného Hagalazu před povodní (w14) má sklon vracet se k pasivnímu popisu krajiny (Raidho w26, w33). Zatím bych ho do losu nedával.

2. Těžké runy ve větě 3: vynechat druhy, nebo dát těžké znění?

* Návrh: dát těžké znění, druhy nevynechávat.
* V `mereni.md` je dobře vidět, že problém není v samotných druzích B1 a B2 — u Hagalaz B2 prasklá trubka v mrazu (w15) a u B1 zrušené čtvrteční večeře (w01) fungují čistě a bez útěchy. Útěcha vznikla jen tam, kde model bez pojistky sklouzl k vzorci „ukáže se, co stálo na pevném základě“ (w30, w08). Těžké znění (explicitní pojistka proti „odhalení pevnějšího základu“) udrží u těžkých run plnou pestrost losu.

Co jsem převzal z dokumentu (`mereni.md`) a Claudeova hlášení

* Všech 36 vygenerovaných čtení T2 pro Raidho, Gebo a Hagalaz napříč druhy B1–B6 a naměřený pokles podobnosti vět 3 na 0,03.
* Nález nové formule na konci („in a life“ v 20/36 čtení) a 3 vady od soudců (nepravda u Raidho B6, dvě útěchy u Hagalaz B1 a B2).

Co navrhuji nového (podnět k rozhodnutí)

* Pustit do losu B1, B2, B3, B6 a z B4 nechat pouze větev „přes míru“ (vyřadit „bez síly“ a zatím vynechat B5).
* U těžkých run druhy B1/B2 nerušit, ale přidat jim těžké znění ve větě 3, aby model neuhýbal k motivu „co vydrželo, bylo pevnější“.
