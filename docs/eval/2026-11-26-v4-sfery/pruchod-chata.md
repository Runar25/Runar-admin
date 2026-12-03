# Průchod jedním obrazem celou cestou: Gebo, chata v horách (2026-12-03)

**Vlastní jen:** odpověď na ownerovu otázku, jestli sféra musí mít přesně stejný obraz, a průchod jedním obrazem od scény po čtení — co
s obrazem jde dělat a co musí splnit, aby se z něj dalo udělat čtení. Systém a pojmy: [system-obrazu.md](system-obrazu.md); data obrazu:
[knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json) (G-S1/S2/S3-chata). **Stav:** 🔶 návrh labu k ownerovu posouzení; ukázková čtení
napsal lab ručně jako cíl, nejsou to výstupy modelu a slepý soudce je zatím neviděl.

**Proč (owner 2026-12-03, vlastními slovy):** obraz chaty je celkem dobrý; owner chce na jednom obrazu projít celou cestu, aby bylo jasné,
co dělat, a nemuselo se pořád hádat. Bouře může být sněhová i déšť — na tom chce ukázat, jak se hledá, co obraz dokáže. Klíčová slova pro
navádění modelu teď řešit nechce.

## 1. Musí mít sféra přesně stejný obraz? — Ne. Pevné je jádro, měnit se smí povrch
**Odpověď:** sféra nepotřebuje jednu stále stejnou větu. Potřebuje **jádro** — síly runy, které její děj potřebuje, a ten děj samotný.
Všechno ostatní je **povrch** a smí se měnit: počasí, denní doba, chvíle (příchod, odchod, noc), kdo se dívá, jaká je podoba daru.
Jedna scéna tak dá **rodinu obrazů**: z téže chaty vznikne víc vět a každá sféra si z ní bere tu, kde je v popředí její děj.

**Z čeho to plyne (ověřeno v kostře a datech):**
- Owner nechce celý pevný obraz, protože by byl pořád stejný; má se měnit (kostra H28) a čtení téže runy nesmí být stejná (H2).
- Pod sférou je knihovna obrazů a Rúnar vybírá ten, který člověk ještě nečetl (H13, H17) — sféra tedy už teď počítá s víc obrazy.
- Ne každý obraz musí nést všechny sféry (owner 2026-12-01 ke Kenazu) — chata nese tři, krb u Geba jen dvě.
- Model obraz smí upravit (H14) — povrch se tak mění i bez nové věty v knihovně; jádro upravit nesmí, jinak se ztratí sféra.
**Hranice:** že se čtení se stejným jádrem a jiným povrchem opravdu liší dost, je zatím úsudek, ne měření — ověří to test (oddíl 5).

## 2. Jádro a povrch chaty
**Jádro (nemění se):** chata · dřevo u kamen = dar · ten, kdo ho nechal = dárce · ten, kdo přijde = příjemce · nikdo nepočítá, komu co
dluží = bez účtu. Každá sféra z toho bere svůj děj:
| sféra | děj v jádru | chvíle |
|---|---|---|
| S2 Přijmout | příjemce najde dar od neznámého a nemá komu splácet | příchod |
| S1 Dát | dárce nechá dar někomu, koho nikdy neuvidí, a platí za to vlastním časem a teplem | odchod |
| S3 Prostor pro všechny | chata patří všem, kdo tudy jdou, a drží ji jen to, že každý přidá | noc mezi |

**Povrch (smí se měnit) — příklady pro S2:**
| co se mění | podoby | co to udělá s obrazem |
|---|---|---|
| počasí | sněhová bouře · liják · vichr · mlha | mění, jak velká je úleva; jádro stejné |
| podoba daru | suchá polena · třísky na podpal nachystané v kamnech · sirky na okně | jemnější nebo silnější dar |
| denní doba | noc · šero · svítání | atmosféra (postup obrazu 5.9) |
| kdo se dívá | ten, kdo přijde (v ději) · někdo, kdo už v chatě sedí (pozorovatel) | jiný úhel téhož |
Ukázka téhož jádra s jiným povrchem (S2): *„Out of the snowstorm, the walker finds kindling laid in the stove by someone gone.“* ·
*„Soaked from the rain, the walker finds dry wood by the hut stove, left by someone.“* (lab, neověřeno soudcem ani islandsky).

## 3. Co musí obraz splnit, aby se z něj dalo udělat čtení
Čtení má čtyři věty (kostra oddíl 5); obraz je věta 1 a musí v sobě nést, z čeho budou ostatní:
1. **Všechny síly děje sféry** (věta 1) — jinak se sféra nedá přečíst.
2. **Aspoň jednu sílu navíc pro větu 3 (třecí bod).** U S1 je to bouře (cena), u S2 to, že není komu splácet. Když síla navíc v obraze
   chybí, model si ji domyslí — přesně tak vzniká vada „detail navíc“ (VD23 v kostře v2).
3. **Síly se dají přeložit na lidský princip bez slovníku** (věta 2, vnitřní kompas) — dar od neznámého = pomoc, za kterou není komu děkovat.
4. **Napětí mezi silami, ze kterého jde otázka** (věta 4) — dát bez jistoty, že se vrátí; brát, aniž by se splácelo.
5. **Obraz se nevysvětluje sám** — žádné „protože“; proto padla věta S3 o chatě (zněla jako cedulka na zdi).
6. **Jasný seeker** — kdo je ve scéně za čtenáře (u chaty poutník, v ději).
7. **Povrch je vyměnitelný, jádro ne** — aby šlo čtení obměňovat bez ztráty sféry.
8. **Věrohodnost podle zkušenosti** a ověřená islandština (system-obrazu.md).

## 4. Ukázková čtení (cíl, napsaný ručně labem — ne výstup modelu)
**S2 Přijmout** · obraz: *Out of the storm, the walker finds dry wood by the hut stove, left by someone.*
1. Out of the storm, the walker finds dry wood by the hut stove, left by someone.
2. Some help arrives from a hand that is already gone, and asks for nothing, because there is no one left to thank.
3. The harder part comes after the cold: letting the warmth be enough, without first looking for someone to owe.
4. Can warmth be taken from a hand that will never be met?
— pod čtením: *Gebo — the gift that arises between two sides.*

**S1 Dát** · obraz: *Before going back out into the storm, the walker stacks wood for whoever comes next.*
1. Before going back out into the storm, the walker stacks wood for whoever comes next.
2. A gift weighs most when it leaves the hand for someone whose face will never be seen.
3. The wood is stacked by cold hands, and the minutes it takes are minutes the storm will not give back.
4. What would be left in the hut if each one who passed had only taken?
— pod čtením: *Gebo — the gift that arises between two sides.*

**S3 Prostor pro všechny** — nová věta obrazu místo poučky (lab, neověřeno): *The stove holds the ash of strangers' fires, and the next walker
kneels to light another.* Jádro: chata patří všem, kdo tudy jdou (popel cizích ohňů), a drží ji jen to, že každý přidá (rozdělá další).

**Emoce (jen věta 4 nebo věta mimo čtení, kostra oddíl 6):** u S2 třeba pro řadu „tíží“ věta mimo čtení podle vzoru, který owner schválil:
*„Sometimes the wood that waits is still damp — it will burn, given time.“* (návrh, neověřeno).

## 5. Co dál s tímhle obrazem (kroky, ne otázky)
1. Slepý soudce (runu zná): ukázková čtení S1, S2 — nese čtení sféru, drží jádro, je věta 3 z obrazu, nebo domyšlená?
2. Rodina S2: tři povrchy (sněhová bouře, liják, mlha) × stejné jádro → liší se čtení dost, aby se člověku neopakovalo? (odpověď na oddíl 1 měřením)
3. Teprve potom: jak to říct modelu (vstupy, klíčová slova) — owner to teď odložil.
