# RUNAR_DECISIONS — archiv 2026-10
# Záznamy přesunuté z RUNAR_DECISIONS.md (scripts/utils/rozhodnuti.py). Neměnit — oprava = nový záznam v RUNAR_DECISIONS.md.
# Co platí dnes, říká kostra (kostra/KOSTRA.md); tady je jen doklad, proč.

## 2026-10-01 (1) — Banka obrazů: 7 obrazů z kontroly dvojic run nahrazeno (v4.84)

- **Rozhodl:** KUKY 2026-10-01 *„všech 7, nasaď. ať na čtení narazím, tak ho zkritizuju sám nebo testeři"* (k návrhu z 2026-09-30:
  *„1–6 a Mannaz oprav… musíš to zkontrolovat s reálným čtením"*). **Provedl:** CODE-tune.
- **Co:** `RUNE_IMAGES` (`v2/runar-character.js`), 7 řádků, pořadí v bance beze změny; důvod u každého v komentáři nad ním (§28):
  1. Jera, těsto → *„In the dark of winter you open a jar of the blueberry jam you made in August."* / *„Í skammdeginu opnar þú krukku af
     bláberjasultunni sem þú bjóst til í ágúst."* — cold · D · cycle/hringur (žádné setí ani pěstování — owner u chleba 2026-09-23 (14)).
  2. Sowilo, první paprsek po zimní tmě → *„The sunshine on the snow is so bright that you narrow your eyes."* / *„Sólskinið á snjónum er svo
     bjart að þú pírir augun."* — cold · E · sun.
  3. Prázdná runa, mlha → *„You look up at the sky to read the weather, but it is leaden grey and tells you nothing."* / *„Þú lítur til himins
     til að lesa í veðrið, en hann er blýgrár og gefur ekkert til kynna."* — any · E · the unknown.
  4. Ingwaz, tráva nad sadbou → *„The puffin chick huddles deep in its burrow all summer where no one sees it, and does not leave until it is
     ready for the sea."* / *„Lundapysjan hírist allt sumarið inni í holunni þar sem enginn sér hana og fer ekki fyrr en hún er tilbúin að halda
     út á hafið."* — bright · P · inner development · `postava` (pokyn pojmenovat zvíře, DECISIONS 2026-09-30 (2)).
  5. Gebo, káva pro dva → *„On a cold evening two share one blanket, each pulling it a little less their own way so it covers both."* /
     *„Tvö deila einu teppi á köldu kvöldi og hvort togar það ögn minna til sín svo það nái yfir bæði."* — any · D · balance/jafnvægi (Gebo dosud 0).
  6. Raidho, závěj → *„On the long walk across the snowy heath you find your rhythm and stop counting the steps."* / *„Á langri göngu yfir snævi
     þakta heiðina finnur þú taktinn og hættir að telja skrefin."* — cold · **P** (člověk jdoucí krajinou) · natural rhythm/taktur.
  7. Mannaz, přísloví → *„When it gets dark, the room is mirrored in the window, and you see yourself there among the others."* / *„Þegar dimmir
     speglast stofan í glugganum og þú sérð þig þar meðal hinna."* — any · D · self-awareness/sjálfsþekking · motiv `reflection`.
- **Proč:** obrazy nesly sousední runu dvojice. Doloženo skutečnými čteními (káva u Gebo 4/4 prázdná židle = čekání Isy · mlha 4/5 „co je za ní“
  = Perth · tráva protimluv · přísloví pominuto) a branou s popisy (staré 0–1/3, jen těsto 2/3; nové 6× 3/3 + Jera 2/3). Měření EVAL_LOG 2026-10-01 (1).
  Těsto má důkaz nejslabší — owner přesto „všech 7".
- **Ověřeno:** IS psáno islandsky, is-grammar-qa 0 vad (Raidho: varování Y001 „snævi“ — korpus *snævi þakta* 113 × *snjóþakta* 4 → ponecháno),
  korpus is-vazba u každé vazby · aspekt↔klíč 182/182 · registr D/E/P 182 · postava 12 (single i Norny B2) · motivy OK · protlačení
  `_seasonalImagery`: každý nový obraz padá ve své sezóně EN i IS (27–50/200), mimo sezónu 0, stará znění nikde · golden: změna jen v obrazech,
  které losovač vytáhl (single EN Raidho, Horseshoe s čočkou Gebo) · registr ㉜ přepsán pro v4.84 · check-is čistý.
- **Nevyzkoušeno na modelu:** čtení s novými obrazy zatím žádné — kritiku udělá owner nebo testeři, až na ně narazí.
- Affected doc(s): `RUNAR_EVAL_LOG.md` (2026-10-01 (1)) · `RUNAR_BACKLOG.md` (kontrola dvojic — hotovo) · `RUNAR_DESIGN.md` (Typ obrazu:
  slovní obraz v produkci) — v tomto commitu.

## 2026-10-02 (1) — Admin čte přes gpt-6.1-sol (v repu; účinné až po deployi claude-proxy, ten pustí owner)

- **Rozhodl:** KUKY — report 2026-10-01 *„Vyšel model sol6.1, zkusíme ho"* + 2026-10-02 *„všechny v tomhle pořadí"* (bod 1:
  přepnout admina na 6.1, cenu ověřit předem). **Provedl:** CODE-tune.
- **Co:** `claude-proxy` — `SOL_MODEL = "gpt-6.1-sol"`, `SOL_EFFORTS = ["low"]` (dřív pevně none → minimal). Ceník
  `MODEL_PRICES` (`v2/runar-config.js`) + řádek `gpt-6.1-sol` [2 · 0,10 · 10 USD / 1 M], ověřeno na stránce ceníku OpenAI.
- **Proč low:** 6.1 nepřijme *none* ani *minimal* (400, ověřeno voláním API). Pouhá výměna jména by každé čtení tiše poslala na
  Claude (callSol vrátí null → fallback). Důsledek: model před čtením přemýšlí a čtení stojí ~0,0063 místo ~0,0042 USD
  (EVAL_LOG 2026-10-02 (1)). Návrat na 6-sol = dva řádky (model + `["none", "minimal"]`).
- **Ověřeno:** běžící proxy (staženo `supabase functions download`) = repo HEAD před změnou → deploy nic cizího nepřepíše;
  funkce běží s `verify_jwt: false` (adminství ověřuje sama z JWT) — deploy musí to nastavení zachovat.
- ⚠️ **Účinné až po** `supabase functions deploy claude-proxy` se zachovaným `--no-verify-jwt` — deploy pouští owner.
- Affected doc(s): `RUNAR_EVAL_LOG.md` (2026-10-02 (1)) — v tomto commitu.

## 2026-10-02 (2) — Kolekce: mřížka 5 × 5 jako ve čtení · jméno nad kamenem, významy vedle jména, popis tvaru vedle kamene i na telefonu

- **Rozhodl:** KUKY — reporty 2026-10-01 07:37 (*„udělejme to stejně jako je v rune reading, dlaždice rune 5x5"*), 2026-10-02 09:54
  (*„popis tvaru runy by měl i na mobilu být vedle glyfu… jméno runy přímo nad runou zlatým písmem, font stejný jako agndofa"*) a 09:56
  + upřesnění 2026-10-02: *„řádek s významy… úvod už být nemusí, pokud to bude jasně spojené se jménem runy. Vedle jména runy."*
  **Provedl:** CODE-tune.
- **Co:** `v2/runar-reader.css` + `v2/runar-reader.html` (bez změny JS — ID prvků zůstala): dlaždice Kolekce sdílejí pravidla s dlaždicemi
  čtení (`.rb-svg,.coll-svg` · `.rb-n,.coll-name` · `.rb-t,.coll-tr`), na telefonu pevně 5 sloupců. Detail: nahoře jméno (Cinzel, zlatá,
  proklad 4 px = `.brand`) a hned za ním významy; pod tím kámen a popis tvaru vedle sebe, kámen svisle na střed popisu.
- **Návrat očištěný (§26):** 2026-09-30 šel popis tvaru na telefonu pod kámen — vedle kamene měl sloupec ~160 px a 11 úzkých řádků.
  Teď: jméno nad kamenem (nebere sloupec), kámen na telefonu 56 px, užší okraje detailu → změřeno v prohlížeči na 375 px:
  sloupec popisu 242 px, Ansuz 4 řádky, kámen na středu popisu.
- **Ověřeno:** prohlížeč 375 px i 1280 px (mřížka 5 × 64 px / 5 × 123 px; jméno zlaté s prokladem 4 px; na desktopu významy na řádku
  se jménem, na telefonu hned pod ním) · smoke.
- Affected doc(s): žádné (vzhled žije v CSS).

## 2026-10-03 (1) — gpt-6.1-sol zatím NE: proxy v repu zpět na gpt-6-sol (mění 2026-10-02 (1))

- **Rozhodl:** KUKY 2026-10-03 *„sol 6.1 je dražší, tak ho zatím necháme. sol 6 ještě není vyladěný. Zkusíme napřed pár čtení na 6.1
  a pak se uvidí."* **Provedl:** CODE-tune.
- **Co:** `claude-proxy` v repu zpět `SOL_MODEL = "gpt-6-sol"`, `SOL_EFFORTS = ["none", "minimal"]` — chováním totéž, co běží (deploy 6.1
  se nekonal). Struktura `SOL_EFFORTS` zůstává, přepnutí na 6.1 = dva řádky (`"gpt-6.1-sol"` + `["low"]`). Ceník 6.1 v `MODEL_PRICES`
  zůstává (testy a stats.js ho potřebují).
- **Proč hned:** repo nesmí nést nenasazený model — kdo by proxy nasadil kvůli čemukoli jinému, přepnul by ownerovi model bez rozhodnutí.
- **„Pár čtení na 6.1":** 9 testovacích čtení z 2026-10-02 je v `docs/eval/2026-10-02-oblast-od-prvni-vety/` (EVAL_LOG 2026-10-02 (1)).
- Affected doc(s): žádné.

## 2026-10-03 (2) — Myšlenka ✦: u 16 run roste z 3. odstavce textu Kolekce místo z 1. (v4.86)

- **Rozhodl:** KUKY 2026-10-03 *„myšlenka je myslím správná. To, jak to bude vypadat, řekne až čtení. 3 ano."* (k seznamu kandidátů
  z 2026-10-02). **Provedl:** CODE-tune.
- **Co:** `THOUGHT_ODSTAVEC` (`v2/runar-character.js`) — Fehu, Uruz, Thurisaz, Hagalaz, Isa, Jera, Eihwaz, Perth, Sowilo, Tiwaz,
  Berkana, Ehwaz, Laguz, Ingwaz, Othila, Dagaz berou 3. odstavec (druhá strana runy); ostatních 9 (Ansuz, Raidho, Kenaz, Gebo, Wunjo,
  Nauthiz, Algiz, Mannaz, Blank) dál 1. odstavec. Obě řeči z téhož indexu (IS odstavce jsou paralelní a ověřené z Kolekce).
- **Proč:** 1. odstavec je u těch run metafora (tur, ostří, kroupy, tis, nádoba, slunce…) a model ji nesl do otázky — reporty 2026-10-01:
  Uruz *„What in you has the weight to pass without asking leave?"*, Thurisaz *„Where does a sharp edge ask for your care?"*. Ansuz
  s 1. odstavcem o člověku owner označil „keep". Othila: 1. odstavec (*„things passed from older hands into yours"*) navíc předpokládá předky.
- **Kontrola:** ㉱ `verify_thought.js` bere index z TÉŽE mapy (§20) a nově hlídá, že Uruz 1. odstavec v promptu nemá a Ansuz ho má;
  mutace (mapa vypnutá) = 6 vad. Golden beze změny (řádek myšlenky skládá runar-reading.js, ne buildery). Registr ㉜ v4.86.
- **Nevyzkoušeno na modelu:** owner: *„řekne až čtení"*.
- Affected doc(s): žádné.

## 2026-10-03 (3) — Výběr obrazu podle oblasti: oblast vyřadí obrazy, které patří jen do jiných oblastí (v4.87)

- **Rozhodl:** KUKY 2026-10-03 *„obraz vybírat podle oblasti, jeď"* (k návrhu z 2026-10-02: obrazy zůstanou, jen se vybírají podle
  zvolené oblasti). **Provedl:** CODE-tune.
- **Co:** 11. sloupec `RUNE_IMAGES` = kódy oblastí, do kterých scéna SAMA patří (`IMG_OBLAST_KODY` = pořadí `AREAS.en`:
  l Love · p Path · c Career · h Healing · u Unseen · f Family · g Inner Growth · x Crossroads). Označeno 34 obrazů — prodej a obchod
  (kráva, vlna, úlovek → c/f), dílna (výheň, ponk, hobliny → c/g), domov a rodina (f), dva lidé a vztah (l), tělo a odpočinek (h).
  Přírodní a obecné obrazy značku nemají a sedí kamkoli. `_imgPodleOblasti` (v `_seasonalImagery`) pro zvolenou oblast vyřadí obrazy
  označené JEN jinými oblastmi; nezbude-li nic, platí všichni kandidáti. Oblast předává single i všechny čtyři spready (§13).
  **Bez oblasti beze změny** (owner: *„někdo žádnou oblast nedodá… v tom případě by neměl mít obraz problém"*).
- **Proč výběr, ne pokyn:** test 2026-10-02/03 na třech modelech (EVAL_LOG 2026-10-02 (1), 2026-10-03 (1)) — pokyn „scénu postav v oblasti"
  GPT ignoruje a jádro obrazu dává obecné scény; obraz v čtení vždy převládne. Ve stylu KUKY 2026-08-08: *„zákazy nejsou to, kterým
  směrem bychom měli jít"* — řeší se, CO se do promptu dostane.
- **Příklad:** Fehu × Love dřív losoval i prodej krávy / vlny / úlovku; teď stádo z hor nebo mléko přes okraj. Kenaz × Family už nedostane
  výheň, ponk ani hobliny (zůstanou uhlíky, pochodeň, prasklina v hrnku, sirka při výpadku proudu).
- **Kontrola:** smoke ㉲ `verify_image_area.js` — kódy, filtr nad 25 runami × 8 oblastmi × 6 obdobími (EN i IS štítek), bez oblasti
  beze změny, produkčně single (Fehu × Love, Kenaz × Family EN i IS) i Norny; mutace (filtr vypnutý) = 587 vad. ㉟ zná tvar řádku
  s 11 sloupci. Mezery (oblast s jediným obrazem tam, kde jich runa má víc): 0. Golden beze změny.
- **Mez:** značky jsou úsudek CODE-tune — owner je může přeznačit (seznam v kódu u každého řádku). Kde runa pro oblast nemá žádný
  vhodný obraz, filtr nepomůže — to je práce na bance, ne na výběru.
- Affected doc(s): žádné (banka a výběr žijí v kódu).

## 2026-10-03 (4) — Obraz × oblast: zůstává dnešní prompt (A); karta ani „oblast jen jednou" nic lepšího nedaly

- **Rozhodl:** KUKY 2026-10-03 *„upřímně. A je nejlepší. C je divné. D1 a D2 taky nic. Hledám, jak to změnit k lepšímu, ale pokud nové verze
  nic lepšího nedávají, tak zůstáváme u té, která funguje, i když není dokonalá. Ale problém tím vyřešený není."*
- **Co:** beze změny promptu. Zkoušeno a NEnasazeno: B (věta o oblasti „scénu postav v oblasti od první věty"), B2 (obraz zkrácený na
  jádro), C (karta — obraz viditelný, čtení ho jen vykládá), D1 (podoba oblasti jen v přistání), D2 (jen v konci). Měření EVAL_LOG
  2026-10-02 (1), 2026-10-03 (1) a (2); čtení vedle sebe `docs/eval/2026-10-02-oblast-od-prvni-vety/cteni_A_B_B2.md`.
- **Zůstává nasazené:** výběr obrazu podle oblasti (2026-10-03 (3)) — ten řeší jen střet obrazu s oblastí (prodej krávy u Love), ne stavbu.
- **Problém trvá** (owner): čtení obraz převypráví a oblast připojí zvláštní větou, slovy podoby oblasti (*„Among your people"*).
  Otevřené v `RUNAR_BACKLOG.md`. Nález z kódu pro další krok: čtení má ~7 pevných kroků ve 4 větách, Ask jednu otázku a prostor
  (EVAL_LOG 2026-10-03 (1)) — páka je spíš v počtu povinných kroků než v další větě navíc.
- Affected doc(s): `RUNAR_BACKLOG.md` (obraz × oblast — otevřené) — v tomto commitu.

## 2026-10-03 (5) — Strom (lab): prameny = místa element × zóna (14) + povýšení (11), čtení na rameni svého elementu, úhel z tíhy čtení

- **Rozhodl:** KUKY 2026-10-03 *„postav zóny jako další krok · 14 ramen ok · tím nám zůstává 11 ramen, která by měla být zařazená jako
  graduanti, tam kde je to potřeba · povýšení je potřeba, máme 25 run · kmen, co jde až do špičky, je taky element · každý strom roste
  jako proutek… formují se pod svou tíhou, ta runová čtení jsou ta tíha · i u založení Noren"* (a dřív týž den: *„usadí se na větvi své
  runy — to je přesně to, co nechci; má se usadit na stejném elementu"*, *„úhel dává element? proto vidím hodně vodorovných větví"*).
  **Provedl:** CODE-tree, jen LAB (`build_crown_composer.py`).
- **Co:** pramen už není element (5–7 ramen + povýšení v koruně), ale místo *element × pásmo zóny* (urð · verðandi · skuld; stín dvě
  pásma na hranách) → nejvýš 14 ramen z kmene + 11 povýšených run. Čtení = větvička své runy na rameni svého elementu ve své zóně;
  rameno založí první čtení, které tam patří; povýšení zůstává, jen v rámci ramene; úhel ramene = neutrální start + ohyb tíhou čtení
  (minulost dolů · teď do strany · budoucnost nahoru). Pravidla a měření bydlí v `RUNAR_TREE.md` §5 KROK 5.
- **Mění:** `RUNAR_TREE.md` §5 NOVÝ MODEL body 2–4 (1 pramen na element), KROK 1 (další tažení na větvi runy), KROK 4 bod (1) a (3)
  (čtení podél větve runy, úhel podle elementu) — označeno v docu. Strop `maxMains` 10 → 25.
- **Moje interpretace k ověření okem:** směr ohybu jsem navázal na zónu čtení (svislá osa stromu = čas); KUKY řekl *„něco je směru
  nahoru, něco jiného do strany, další dolů"*, ne čím. Nesedí-li to, je to jedna páka (`bendTarget`).
- **Produkce beze změny** (port až po KUKYho oku; před portem vrátit ownerovi založení).
- Affected doc(s): `RUNAR_TREE.md` §3 (mapa výšky) + §5 · `RUNAR_TREE_MAP.md` vrstvy C/D/H — v tomto commitu.

## 2026-10-03 (6) — Deník: myšlenka ✦ zlatým řádkem pod textem, jako ve čtení

- **Rozhodl:** KUKY 2026-10-03 *„11 udělej zlatý řádek ✦ i v deníku"*. **Provedl:** CODE-tune.
- **Co:** `renderJournal` (`v2/runar-journal.js`) odtrhne myšlenku z uloženého textu TOUŽ funkcí jako čtení (`_splitThought`,
  runar-character.js — §18): single ze `short_text`, spread z `deep_text`. Text karty je bez ✦, myšlenka je vlastní řádek
  `.jcard-thought` (zlatá kurzíva na střed, jako `.reading-thought`) — jen u rozbaleného záznamu; zabalený ukazuje začátek čtení.
  Stará čtení bez ✦ beze změny. Uložený text v DB se NEMĚNÍ (server ukládá celý výstup, DECISIONS 2026-09-30 (12)).
- **Kontrola:** ㉱ `verify_thought.js` nově protlačí produkční `renderJournal` se stubem DOM (single, spread, staré čtení); mutace
  (myšlenka neoddělená) = 2 vady. Prohlížeč: karta Fehu i Norny — text bez ✦, zlatý řádek po rozbalení, zabalená bez něj.
- Affected doc(s): `RUNAR_BACKLOG.md` (myšlenka ✦ — deník hotov) — v tomto commitu.

## 2026-10-03 (7) — Myšlenka ✦ i pro Podkovu a Yggdrasil (v4.88)

- **Rozhodl:** KUKY 2026-10-03 *„10 myšlenku ✦ i pro Podkovu a Yggdrasil"*. **Provedl:** CODE-tune.
- **Co:** `_THOUGHT_SOURCE` (`v2/runar-reading.js`) + `HORSESHOE: 6`, `YGGDRASIL: 3`. Zdrojová runa: **Podkova = runa 7 Výsledek**
  (závěr patří jí — týž důvod jako Skuld u Norny); **Yggdrasil = runa 4 Midgard** (svět člověka, střed kmene — jako střed u Kříže).
  Tarif, oddělení od textu a hlasu i deník jedou touž spreadovou cestou jako Kříž a Norny. Změnit zdroj = jedno číslo v mapě.
- **Ověřeno:** 2 čtení produkční cestou (`docs/eval/2026-10-03-myslenka-podkova-ygg/`, limity tokenů jako appka): Podkova na sol 6
  (zdroj Dagaz) *„✦ Does a question you have carried sound different to you now?"* · Yggdrasil na Opus 5 (zdroj Gebo v Midgardu)
  *„✦ A gift only becomes a gift when a hand reaches out to take it — which of the two hands do you find easier to be?"*; obě bez
  useknutí, `_parseSegments` + `_splitThought` myšlenku oddělí. Kontrola ㉱: zdroj Podkovy = runa 7, Yggdrasilu = runa 4, jiné pozice ne.
- Affected doc(s): `RUNAR_BACKLOG.md` (myšlenka ✦ — Podkova a Yggdrasil hotovo) — v tomto commitu.

## 2026-10-03 (8) — Strom (lab): povýšená větev nemá vlastní pramen — v kmeni nejvýš 14 pramenů (oprava (5))

- **Rozhodl:** KUKY 2026-10-03 *„nemělo být maximálně 14 pramenů s tím, že ostatní jsou graduenti a jsou součástí právě těch 14 pramenů?
  · 11 povýšených mají mít stejný pramen s těmi 14 · má být povýšená větev součástí své matky, nebo má být oddělená? — mají být jedno
  do té doby, než se oddělí · na stromě nemá být nic, co uživatel sám nevytvořil"*. **Provedl:** CODE-tree, jen LAB.
- **Co:** (5) dala povýšeným větvím vlastní pramen a kořen (krok 2, verze B z 2026-09-29) → 25 trubek v kmeni. Teď: kmen má jen místa
  element × zóna (nejvýš 14); povýšená větev je až do místa odštěpení součástí pramene matky (matka je od kořene po to místo tlustší)
  a od něj roste jako samostatná větev. Mění KROK 2 bod (a) „pramen jde kmenem vedle rodiče“.
- **Proč to (5) udělala špatně:** ve zprávě o zónách stálo „prameny budou místa element × zóna“ a KUKY odpověděl „graduant sdílí kmen
  a je jen větší, protože obsahuje 2 stejné elementy“ — přesto jsem nechal pramen z kroku 2 a ohlásil 25 pramenů.
- **Kontrola:** `tree_diag.js klik` — každý nakreslený tah musí patřit klikatelné části; po opravě 0 (opraveny i vidlice zrcadlených
  větviček u kořenů, neklikatelné už před zónami). Přeskakování beze změny (`jump2` 0 otočení > 8°, `limbjump` 0 > 5°).
- Affected doc(s): `RUNAR_TREE.md` §5 (KROK 2 + KROK 5) · `RUNAR_TREE_MAP.md` (hlavička, vrstva H) — v tomto commitu.

## 2026-10-03 (9) — Strom (lab): každá větev z jiného místa je zaručená a hlídá ji smoke ㉳; výchozí podlaha výstupu 0,50 → 0,22

- **Rozhodl:** KUKY 2026-10-03 *„proč dvě větve vyrůstají přesně z jednoho místa? … nechci, aby vyrůstaly dvě nebo více větví ze
  stejného místa!!!! — tohle řeším od samého začátku"* (pravidlo je jeho od začátku; nové je, že ho hlídá kód). **Provedl:** CODE-tree, jen LAB.
- **Co:** výšky ramen na kmeni drží rozestup i za růstu (zrod do volné mezery, pořadí se nemění, podlaha ustoupí rozestupu), výstup
  je přesně ve výšce, větvičky a povýšené větve dostávají místo na rodiči v pořadí příchodu s minimálním odstupem. Výchozí `exitFloor`
  0,50 → 0,22: s třemi patry zón se 13 ramen při 0,50 tlačilo do horní půlky kmene. Mechanika a čísla `RUNAR_TREE.md` §5
  („KAŽDÁ VĚTEV Z JINÉHO MÍSTA").
- **Proč smoke:** pravidlo měsíce hlídal jen owner okem a já ho v kroku 5 neměřil — měřil jsem s jeho uloženými posuvníky (podlaha
  0,13), ne s výchozími, které má v prohlížeči. ㉳ `verify_tree_mista.js` běží s výchozími posuvníky.
- Affected doc(s): `RUNAR_TREE.md` §5 (pravidlo 5, PROTI PALMĚ, nový záznam) · `RUNAR_TREE_MAP.md` vrstva D — v tomto commitu.

## 2026-10-03 (10) — Lab stromu: RESET vrací i strom (semínko); posuvníky sladěné s modelem

- **Rozhodl:** KUKY 2026-10-03 *„nefunguje reset strom… spousta posuvníků nefunguje, jelikož jsi je nechal být · není to vůbec
  sladěné · pokračuj v labu, ne produkce"*. **Provedl:** CODE-tree, jen LAB (aplikace beze změny).
- **Co:** (1) Globální RESET maže i čtení → strom začne od semínka (dřív vracel jen posuvníky, datum a ladění run, strom zůstal).
  Jen čtení maže dál VYMAZAT / znovu, jen posuvníky reset panelu. (2) Čtení bez založení: lab psal „semínko · 0 čtení", i když
  v logu čtení byla; teď „N čtení čeká na založení — strom roste až po Nornách". (3) Z panelu pryč 12 posuvníků, které po krocích
  1–5 nic nedělají (seznam v `RUNAR_BACKLOG.md`, položka „Lab: zredukovat posuvníky"); povýšení přesunuto do TVARU.
- **Otevřené:** proč KUKY viděl „začíná na 185 čteních" — v labu jsem to nenasimuloval (VYMAZAT funguje); pravděpodobně RESET bez
  smazání čtení nebo zakládací Norny až po mnoha čteních. Ověřit s ním.
- Affected doc(s): `RUNAR_BACKLOG.md` (posuvníky) — v tomto commitu.

## 2026-10-03 (11) — Lab stromu: inspekce a přehled větví mluví podle dnešního modelu; smoke ㉳ hlídá, že inspekce = log

- **Rozhodl:** KUKY 2026-10-03 *„proč se informace nemění? proč pořád něco nefunguje? kdo dělá chybu a proč?"*. **Provedl:** CODE-tree, jen LAB.
- **Co bylo špatně (chyba CODE-tree):** inspekce popisovala model z kroku 1 — u větvičky „tuhle runu jsi táhl 1x" (byl to počet čtení
  NA větvičce, u listu vždy 1), „délka roste s opakováním této runy" (od kroku 5 neplatí), u ramene vždy „pořadí v elementu: 1."
  (od zón vždy 0); v přehledu sloupec „grad" vždy prázdný (povýšené už nejsou větvičky). Krok 5 změnil mechaniku a rozhraní,
  které o ní mluví, jsem neprošel.
- **Teď:** větvička — ze kterého čtení vznikla (oblast, záměr, seeking, zóna, strana), na čem roste a kde, kolik čtení nese,
  kolikrát runa padla na celém stromě; rameno — kolikrát runa padla, kolik čtení na něm roste, při kterém čtení vzniklo, kolik
  povýšených z něj; přehled: sloupce „čtení" a „povýš.". Smoke ㉳ porovná inspekci s logem (mutace: předchozí verze 3 576 rozporů).
- Affected doc(s): žádné (inspekce žije v kódu labu).

## 2026-10-03 (12) — Ask „clearer image“ zůstává u obrazu ze čtení

- **Rozhodl:** KUKY 2026-10-03 *„13 pro Ask: ať u clearer image zůstane u stejného obrazu"* (report 2026-10-01 10:36 u Thurisaz:
  *„Dal mi jiný obraz… Jak to, že nezůstal u stejného obrazu?"*). **Provedl:** CODE-tune.
- **Co:** nápověda `ask_h_image_area` (`v2/runar-translations.js`): *„{area} — can you give me a clearer image?"* → *„{area} — can you
  make this image clearer?"*; IS *„getur þú gefið mér skýrari mynd?"* → *„getur þú gert þessa mynd skýrari?"* (is-grammar-qa čisté,
  korpus „gert þessa mynd" 64 · „myndina skýrari" 11). Původní záměr 2026-09-25 (7) „obraz s oblastí" zůstává — mění se jen to, že
  „give me a … image" si model četl jako NOVÝ obraz.
- **Změřeno** (`docs/eval/2026-10-03-ask-clearer-image/`, produkční `buildAskPrompt`, sol 6, strop 320): stará nápověda dala ve všech
  třech ownerových Ascích nový obraz (Thurisaz *„a draft on your desk"*, Kenaz *„a table with a lamp on, and one chair is empty"*,
  Fehu *„two people at a table"*); nová 3/3 tentýž obraz převedený do oblasti (Thurisaz *„The ram is the pressure at the gate. In your
  work, that may look like a sharp response to something you have made…"*).
- **Daň:** Kenazův nový domácí obraz se ownerovi líbil (report 2026-10-02 10:09) — s novou nápovědou zůstane u lavice. Vrácení = 2 řádky.
- Affected doc(s): žádné.

## 2026-10-03 (13) — Ask nepřevypráví, jak čtení obraz otevřelo (v4.89)

- **Rozhodl:** KUKY 2026-10-03 *„12 Ask opakuje úhel, oprav to"* (report 2026-10-01 09:59 u Uruz: *„Model vyloženě opakuje angle,
  což by neměl"*). **Provedl:** CODE-tune.
- **Co:** `RP_ASK` (`v2/runar-character.js`) má na začátku pravidel novou větu. EN *„They have just read this reading. Do not retell
  how it opened, where it looked first and what it narrowed to; speak from what the picture holds."* · IS *„Leitandinn er nýbúinn að
  lesa lesturinn. Þú endursegir ekki hvernig hann hófst, hvert hann leit fyrst eða að hverju hann beindist, heldur talar út frá því
  sem myndin geymir."* (is-grammar-qa čisté, korpus u kódu). Obraz čtení Ask dál smí — drží to 2026-10-03 (12).
- **Proč tahle věta:** měření → `RUNAR_EVAL_LOG.md` 2026-10-03 (3). U „clearer image" úhel 2/4 → 0/4 a obraz čtení dál 4/4.
  Přísnější „neopakuj čtení" úhel zabil i s obrazem; škrt *„Describe the image"* byl horší.
- **Úhel [0] čtení zůstává**, přestože je zdrojem: z něj je Uruz, které owner v témže reportu nazval *„Velmi dobré čtení"*. Ponese-li
  Ask úhel dál, další páka je úhel [0] sám, ne další věta v Asku.
- Golden: změna jen ve 4 promptech Ask (`ask_*`), registr pravidel v4.89.
- Affected doc(s): žádné.

## 2026-10-03 (14) — Obraz, který si vymyslí model, smí do banky — stejnou branou jako každý jiný

- **Rozhodl:** KUKY 2026-10-03 *„pokud model sám něco vymyslí a zní to dobře, tak to můžeme použít"* (ke scéně, kterou model
  vymyslel v jeho Asku ke Kenazu: stůl s lampou a prázdná židle). **Provedl:** CODE-tune.
- **Co:** na zdroji obrazu nezáleží. Kandidáty sbírá reportér (**✦ Keep this**); do banky jde scéna přes identitní bránu a ostatní
  síta jako každý obraz (`RUNAR_DESIGN.md` „Obraz od modelu"). Zastaralý komentář nad `RUNE_IMAGES` („zatím JEN islandsky… CODE si
  obraznost nevymýšlí") přepsán — EN sloupec tam je od 2026-08-10 a tvrzení o zdroji odporovalo tomuhle směru.
- **Proč brána zůstává:** první kandidát zněl dobře a brána ho dala k Othile 2/3 (`RUNAR_EVAL_LOG.md` 2026-10-03 (4)). Do banky
  zatím nešel; které znění a kterou runu, rozhodne owner.
- Affected doc(s): `RUNAR_DESIGN.md` (nová sekce „Obraz od modelu").

## 2026-10-03 (15) — Strom (lab): 30 px mezi rameny na stejné straně, levé a pravé 15 px; když ramena potřebují místo, povyroste kmen (oprava „koště")

- **Rozhodl:** KUKY 2026-10-03: nejdřív *„30px min."* (mezi výstupy ramen, po ukázce 15 px), pak k výsledku *„a je to koště.
  předělal jsi víc věcí, než jsi měl, a už to není strom. spodní větev skoro u země. velká mezera pod 3 větvemi u špice"*; ze čtyř
  obrázků vybral č. 4; k limitu počtu ramen *„když bude strom růst do nebe, tak nemá limit"*. **Provedl:** CODE-tree, jen LAB.
- **Co udělalo koště (chyba CODE-tree, tři změny navíc):** (1) 30 px mezi VŠEMI rameny a podlaha směla ustoupit až k 10 % kmene →
  na jeho kmen (64 čtení, ~260 px) 8 ramen jako příčky žebříku od 17 %, zbylých 5 run povýšených, dvě z nich (Thurisaz, Tiwaz)
  vidlicí na vůdčí větvi; (2) „vějíř" proti překryvům: na každé straně nižší rameno aspoň o 0,25 rad vodorovněji → vodorovné klacky;
  (3) tvar ramen proti překryvům (napojení 0,15, zdvih špičky 0,5) → tuhá rovná ramena. Rovnější kmen (náklon 0,3, vlnění 0,2) je
  jeho zadání a zůstává.
- **Teď:** tvar ramen ranní (`limbBendU` 0,45, `limbTip` 1), vějíř zrušen, `exitMinPx` = rozestup na STEJNÉ straně (30), levé–pravé
  polovina; strana pro rozestup = kam rameno opravdu míří (v překlápění obě). Kapacita kmene počítá s polovinou od podlahy
  `exitFloor`. Když se ramena nevejdou (dvě na stejné straně nad sebou, jednostranný čtenář), **povyroste kmen** (nejvýš po výšku
  obrazovky) a podlaha drží 22 %. Výška kmene v každém čtení = ta, kterou strom tehdy měl (dřív historie počítala s dnešní → ramena
  si mezi čteními měnila pořadí: Laguz 15 % → 51 % → 16 % mezi čteními 58–60, úhly skákaly o 15–30°).
- **Změřeno (výchozí posuvníky):** KUKYho strom 12 ramen a 1 povýšená (ráno 14 a 1), v každém okamžiku růstu nic pod 22 %, na
  stejné straně ≥ 30 px, levo-pravo ≥ 15 px; otočení větvičky > 8° 0, ramene > 5° 0, sklouznutí uchycení > 8 px 20 (ráno 23,
  nejvíc 25 px proti 17 px — rozestup 30 px znamená větší odsun sousedů při zrodu ramene). 352 modelových stromů: nic pod 22 %,
  stejná strana ≥ 30 px; kmen vyšší u 17 z 56 (medián 0, nejvíc +23 %). Dva zbývající „souběhy" na jeho stromě (Gebo + Uruz,
  Hagalaz + Eihwaz, 21–24°) jsou podle výřezu mělká křížení, obě větve vidět.
- **Otevřené:** na modelových stromech se s ranním tvarem ramen vrátily překryvy (285; ráno 250, koště 49) — nejčastěji povýšená
  podél matky (146) → `RUNAR_BACKLOG.md`.
- **Hlídá smoke ㉳:** stejná strana ≥ 29 px, levo-pravo ≥ 14 px, žádné rameno pod podlahou (mutace: bez růstu kmene 5 porušení,
  se stejnou stranou po 15 px 48).
- Affected doc(s): `RUNAR_TREE.md` §5 („KAŽDÁ VĚTEV Z JINÉHO MÍSTA") · `RUNAR_TREE_MAP.md` §2, §3, §5, §7, §9, §12, §13 ·
  `RUNAR_BACKLOG.md` — v tomto commitu.

## 2026-10-03 (16) — Strom (lab): povýšená větev se od matky stočí rychle (přes 15 % své délky)

- **Rozhodl:** CODE-tree, ohlášené ownerovi jako další krok po obrázku 4 („opravím bez změny tvaru ramen"). **Provedl:** CODE-tree, jen LAB.
- **Proč:** s ranním tvarem ramen (2026-10-03 (15)) běžela povýšená větev podél své matky — 146 souběhů z 285 na 24 modelových
  stromech. Příčina změřená oběma směry páky: povýšená vyrůstá ve směru matky a ke svému úhlu se stáčela přes 45 % své délky
  (napojení jako rameno z kmene), takže první kus běžel s matkou souběžně. Stočení přes 15 %: 146 → 18 (všech souběhů 285 → 158);
  přes 70 %: 162. Nepomohlo (změřeno a zahozeno): odštěpení dřív na matce (137), úhel od směru špičky matky (117), poloviční
  zdvih špičky povýšené (148).
- **Co se nemění:** ramena z kmene si drží ranní napojení (`limbBendU`, výchozí 0,45). Na KUKYho stromě (1 povýšená) žádná viditelná
  změna (`tree_render.js`), otočení i skoky beze změny.
- Affected doc(s): `RUNAR_TREE_MAP.md` §7, §9 · `RUNAR_BACKLOG.md` (souběhy větví) — v tomto commitu.

## 2026-10-04 (1) — Nový obraz Kenaz: rozsvícená lampa odhalí prázdnou židli — bez brány, na ownerovo slovo (v4.90)

- **Rozhodl:** KUKY 2026-10-04 *„A, nasaď to bez brány"*. **Provedl:** CODE-tune.
- **Co:** `RUNE_IMAGES` + Kenaz: EN *„You switch on the lamp over the table, and only then do you see the empty chair."* · IS *„Þú kveikir
  á lampanum yfir borðinu og sérð þá fyrst auða stólinn."* (is-grammar-qa čisté, korpus u řádku) · aspekt þekking / knowledge ·
  register D · oblast `f` (jen Family & Home a čtení bez oblasti).
- **Výjimka z brány:** `RUNAR_DESIGN.md` chce identitní bránu pro každý obraz; tenhle řádek ji nemá na ownerovo slovo. Statické
  znění téže scény brána dala k Othile 2/3 (`RUNAR_EVAL_LOG.md` 2026-10-03 (4)); přepsané nese okamžik odhalení, jak Kenaz popisuje
  `RUNAR_POPISY_RUN.md` (*„světlo, které ukáže něco, co bychom raději neviděli"*), a nemá „kitchen" ani „every chair". Rozhodnutí se
  týká jen tohoto řádku.
- **Riziko na oko:** pilot statického znění skončil 1× ze 3 tvrzením o rodině (*„someone whose absence is plain"*).
- Affected doc(s): `RUNAR_DESIGN.md` („Obraz od modelu").

## 2026-10-04 (2) — Krok 2 Asku: druhý Ask dostane poslední předchozí výměnu (v4.91)

- **Rozhodl:** KUKY 2026-10-04 *„3. ano"* (na otázku, zda se pustit do kroku 2); doklad z jeho reportu 2026-10-03 u Ehwaz: *„1. Ask
  výborně vysvětlí, ale druhý spíš jen opakuje. Poslední věta úplně."* **Provedl:** CODE-tune. Mění krok 1 z 2026-09-24 (6)
  (*„Rúnar předchozí výměnu nedostává"*).
- **Co:** `buildAskPrompt` má desátý parametr `earlier`; `_askBuild` (`v2/runar-reading.js`) mu předá `_askLog` jen ve stejném
  jazyce. Do promptu jde **jen poslední** výměna, mezi čtení a novou otázku: EN *„EARLIER IN THIS CONVERSATION — they asked: … and you
  answered: … They already have that answer — do not give it again. Answer what the new question adds; if it asks about something in
  your answer, pick up the thread there."* · IS *„FYRR Í ÞESSU SAMTALI — … Hann hefur þegar fengið það svar — gefðu honum það ekki
  aftur. Svaraðu því sem nýja spurningin bætir við; ef hún spyr um eitthvað í svari þínu, taktu upp þráðinn þar."* (is-grammar-qa
  čisté — první znění *„byrjaðu þar"* dalo W001, přepsáno; korpus u kódu). Otázka i odpověď jdou přes `_questionSafe` (odpověď se
  ořezává až na 1200 zn.).
- **Proč:** pilot `RUNAR_EVAL_LOG.md` 2026-10-04 (2) — doslovné opakování první odpovědi na polovinu (sol 2,9 → 1,3 trojic, Opus 4,3 →
  2,0), délka beze změny. Koncovou formuli to neřeší (BACKLOG). Druhý Ask teď také umí odpovědět na otázku o slově z první odpovědi.
- **Strop:** blok ≤ ~1 550 zn.; nejdelší Ask prompt v produkci 8 302 zn. → pod `MAX_PROMPT_CHARS` 12 000 (claude-proxy); proxy beze změny.
- **Kontroly:** ㉥ `verify_question_injection.js` +2 cesty (útok v dřívější otázce i odpovědi) · `verify_ask_hints.js` sekce 13 (přes
  `_askBuild`: první Ask bez bloku, jen poslední výměna, jen týž jazyk, blok před novou otázkou) · golden `ask_earlier_*` (stávajících
  40 klíčů beze změny) · registr pravidel teď skládá i Ask s výměnou (dřív ji neviděl). Mutace 5/5 chyceny.
- Affected doc(s): `RUNAR_BACKLOG.md` (Druhý Ask — krok 2 hotový).

## 2026-10-04 (3) — Sol čte s přemýšlením `low` (claude-proxy; účinné po deployi ownerem)

- **Rozhodl:** KUKY 2026-10-04 *„nepotřebuju bez něj, ty já znám, a vidím, že čtení potřebuju s low"* (na návrh testu none × low).
  **Provedl:** CODE-tune. Mění 2026-10-03 (1) jen v úsilí; model zůstává `gpt-6-sol`.
- **Co (`supabase/functions/claude-proxy/index.ts`, `callSol`):** `SOL_EFFORTS = ["low"]` (dřív `["none", "minimal"]`) ·
  `max_completion_tokens` + `SOL_REASONING_HEADROOM` 1000, protože přemýšlení se do stropu počítá (Ask má strop 320) ·
  `prompt_cache_options: {mode: "explicit"}` — implicitní cache zapisovala celý vstup za 1,25× a nikdy se nečetla. Cestou opraven
  zastaralý komentář u řetězu modelů Claude (*„Primary Opus 4.8 … fall back to Opus 4.7"*, neplatí od 2026-09-24).
- **Měřeno** (`RUNAR_EVAL_LOG.md` 2026-10-04 (3)): sol 6 `low` 58 slov, ~6 s, $0,0057 za čtení (dnes `none` ~$0,0042), useknuté 0/6.
- **Otevřené pro ownera:** sol 6.1 má od `low` stejný ceník a v pilotu byl levnější na čtení ($0,0046 — méně přemýšlí), s méně
  koncovkami v Asku (5/14 × 8/14, na hraně šumu), ale pomalejší (8,7 × 6,3 s). Přepnutí = jen `SOL_MODEL`.
- **Ověřeno před deployem:** běžící proxy (`supabase functions download`) = repo před touto změnou, liší se jen nenasazeným refaktorem
  konstant z 2026-10-02 (chování shodné) → deploy nic cizího nepřepíše.
- ⚠️ **Účinné až po** `supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt` — pouští owner.
- Affected doc(s): `RUNAR_BACKLOG.md` (cache solu, komentář proxy, koncovka Asku, Opus 5 `low`).

## 2026-10-04 (4) — claude-proxy nasazena (v74): sol `low` + bez zbytečného zápisu do cache · Opus 5 `low` NE

- **Rozhodl:** KUKY 2026-10-04 *„nasaď supabase, máš přístup"* (deploy) · *„nevypadá to lépe, takže ne"* (Opus 5 `low`).
  **Provedl:** CODE-tune.
- **Deploy:** `supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt` → verze 74. Stažený nasazený
  kód = repo HEAD `4e07626` (shodný), `verify_jwt: false` zachováno. Účinné: sol čte na `low`, zápis do cache vypnutý (2026-10-04 (3)).
- **Opus 5 zůstává s vypnutým přemýšlením:** pilot `RUNAR_EVAL_LOG.md` 2026-10-04 (3) — cena +41 %, +2 s, 1/6 čtení useknuté na
  stropu 700, owner čtení nehodnotí jako lepší. Vracet se jen s rezervou `max_tokens` a novým důvodem (§26).
- Affected doc(s): `RUNAR_BACKLOG.md` (Opus 5 `low` zavřeno; cache solu a komentář proxy nasazeny).

## 2026-10-04 (5) — Sol pro admina = gpt-6.1-sol na `low` (proxy v75)

- **Rozhodl:** KUKY 2026-10-04 *„nasadíme sol 6.1 low"* (po třech čteních z 6.1). **Provedl:** CODE-tune. Mění 2026-10-03 (1)
  (*„6.1 zatím NE — dražší"*): důvod padl, protože od 2026-10-04 (3) přemýšlí na `low` i sol 6 a ceník je stejný.
- **Co:** `SOL_MODEL = "gpt-6.1-sol"` v `supabase/functions/claude-proxy/index.ts`; úsilí `low`, rezerva tokenů a explicitní cache beze
  změny. Návrat na 6 = jen tenhle řádek.
- **Měřeno** (`RUNAR_EVAL_LOG.md` 2026-10-04 (3)): 6.1 `low` 57 slov, $0,0046 za čtení (6 `low` $0,0057), koncovka Asku 5/14 (6: 8/14,
  na hraně šumu), ale pomalejší — 8,7 s proti 6,3 s.
- **Deploy:** CODE-tune na ownerův pokyn, stejně jako v74 (stažený kód porovnán s HEAD, `verify_jwt: false` zachováno).
- Affected doc(s): žádné.

## 2026-10-04 (6) — Myšlenka ✦ uvnitř JSONu a připomínka délky na konci promptu single (v4.92)

- **Rozhodl:** KUKY 2026-10-04 *„1 a 2, jeď"* (body auditu promptu × návody výrobců). **Provedl:** CODE-tune.
- **Co:** (1) `THOUGHT_MARK` (`v2/runar-character.js`): *„after everything else"* → *„inside the JSON, at the end of the last "text"
  value"* (IS *„Í lok síðasta textans inni í JSON-fylkinu…"*, is-grammar-qa čisté) — dřív prompt říkal „jen JSON, nic za ním" a hned
  pod tím „za tím ✦". (2) `_lengthReminder` (`v2/runar-utils.js`) — úplně poslední řádek promptu single, přidává ho
  `runar-reading.js` za ✦: EN *„Length, once more: the reading itself is 4 short sentences, 50 to 58 words."* · IS *„Lengdin enn og
  aftur: Lesturinn sjálfur er 4 stuttar setningar, 50 til 58 orð."* Čísla bere z TÉHOŽ losu `_lengthBudget` (žádná druhá kopie);
  když regex nesedí, registr pravidel spadne (ověřeno mutací).
- **Proč:** Anthropic k Opusu 5 — *„prompt for it explicitly… a short reminder near the end of the prompt"*; oba výrobci — pokyny si
  nesmí odporovat. **Měřeno** (`RUNAR_EVAL_LOG.md` 2026-10-04 (5)): Opus ✦ uvnitř 2/6 → 6/6, čtení 72,5 → 64,3 slov (pořád nad 50–58);
  sol beze změny (53 slov). Golden builderů beze změny (✦ i připomínku přidává runar-reading.js), registr 337 pravidel.
- Affected doc(s): `RUNAR_BACKLOG.md` („Prompt × návody výrobců" body 1–2).

## 2026-10-05 (1) — Prompt single: každé pravidlo jednou (v4.93)

- **Rozhodl:** KUKY 2026-10-05 *„bod 3 jeď"* (audit promptu × návody výrobců; OpenAI *„State each instruction once"*).
  **Provedl:** CODE-tune.
- **Co (`RP_SINGLE` v `v2/runar-character.js`):** závěr EN už jen umístění jména — pryč *„One paragraph. No breaks. No labels."*,
  *„Stay within the word count — short sentences, no filler."* a *„Respond in English."* (kryjí je řádek rozpočtu, připomínka délky
  na konci a systémový prompt). IS: pryč *„Einn texti. Engar hlutaskiptingar. Engar fyrirsagnir."* a *„Haltu þig innan orðafjöldans —
  stuttar setningar"*; *„ekkert uppfyllingarefni"* zůstává jako *„Sleppu öllu uppfyllingarefni."* — islandský systémový prompt pravidlo
  o vatě nemá (is-grammar-qa čisté, korpus „sleppa öllu" 1135).
- **Co zůstalo a proč:** *„Mention <runa> by name once"* — v auditu omylem jako duplikát; esenční rámec [0] runu jmenovat neříká, jen
  [1], takže u poloviny čtení je to jediný pokyn. Systémový prompt (kánon hlasu, DEF_CHAR) beze změny.
- **Měřeno** (`RUNAR_EVAL_LOG.md` 2026-10-05 (1)): 48 čtení, runa 1× · jeden odstavec · ✦ uvnitř vždy; délky v šumu. Golden: změna jen
  závěrečného řádku všech variant single (EN i IS), spready beze změny. Registr 336 pravidel.
- Affected doc(s): `RUNAR_BACKLOG.md` („Prompt × návody výrobců" bod 3).

## 2026-10-05 (2) — Myšlenka ✦: jedna věta, nejvýš 12 slov (v4.94)

- **Rozhodl:** KUKY 2026-10-05 *„pak zkrať myšlenku u Opusu"*. **Provedl:** CODE-tune.
- **Co (`v2/runar-character.js`):** `THOUGHT_MAX_SLOV = 12` (jedno číslo pro oba jazyky) · EN *„one more line set apart — a single
  sentence of at most 12 words"* místo *„one more short line set apart"* · IS přidaná věta *„Línan er ein setning, í mesta lagi 12 orð."*
  (is-grammar-qa čisté). Platí pro oba enginy — sol byl už krátký a zkrátil se jen o 1–2 slova.
- **Měřeno** (`RUNAR_EVAL_LOG.md` 2026-10-05 (2)): Opus EN 18,3 → 11,0 slov, IS 15,8 → 11,0, jedna věta 12/12; čtení beze změny.
  Daň: zmizí dvoudílný tvar „výrok + otázka" (owner si 2026-10-03 jeden takový uložil přes ✦ Keep this, 21 slov).
- Affected doc(s): žádné.

## 2026-10-05 (3) — Zpět na sol 6 bez přemýšlení (proxy v76) · nová taktika: do produkce jen malé opravy, velké změny v labu

- **Rozhodl:** KUKY 2026-10-05 *„Vracíme se ke stabilní sol 6 bez effort… To, co je v auditu, a velkou změnu promptu uděláme
  na nečisto. Bude si s tím hrát CODE-read… Může to úplně rozbít prompt a já chci dělat jen menší opravy, jelikož to fungovalo
  dobře… Byla velká chyba, že jsem chtěl nasadit sol 6.1 a Opus s přemýšlením. Chovají se úplně jinak."* **Provedl:** CODE-tune.
  Mění 2026-10-04 (3) a (5).
- **Proč zpět** (reporty 2026-10-05, sol 6.1 `low`): obraz si vymýšlí a protiřečí si (*„hail strikes your bare forearms… leaving your
  sleeves wet"*; *„melts along the dark seam between two tiles"* — owner: *„úplný nesmysl… Sol6.1.low je zatím nejhorší. Vrátíme se na
  sol 6. Ten fungoval dobře."*), čtení trvá 8,5–17,4 s proti 2,8–4,1 s u solu 6 bez přemýšlení.
- **Co:** `SOL_MODEL = "gpt-6-sol"`, `SOL_EFFORTS = ["none", "minimal"]` (`supabase/functions/claude-proxy/index.ts`), deploy v76
  (stažený kód = repo, `verify_jwt: false`). Explicitní cache zůstává (jen cena). **Opus se NEMĚNIL:** v produkci od 2026-09-24 pořád
  `claude-opus-5` s vypnutým přemýšlením — Opus `low` byl jen pilot, 2026-10-04 (4) „ne". U Opusu se mezitím změnil jen prompt
  (v4.91 krok 2 Asku, v4.92 ✦ v JSONu + připomínka délky, v4.93 bez duplicit, v4.94 myšlenka ≤ 12 slov) — o návratu rozhoduje owner.
- **Taktika:** do produkce jen malé, změřené opravy (CODE-tune, po jedné). Velké zásahy do promptu (body 4, 5, 6, 8 auditu
  „Prompt × návody výrobců"), přestavba promptu a zkoušky přemýšlejících modelů → **lab CODE-read**: varianty v paměti nebo vlastních
  souborech, nikdy `v2/`; owner rozhodne, co z labu a kdy půjde ven.
- **Kontrola ㉴** (`scripts/verify_model_labels.js`): štítek přepínače solu a tlačítka rozboru (EN i IS) musí nést jméno modelu
  z edge funkce. Owner (report 07:40): *„Pokud jsi změnil model na sol6.1, proč jsi to taky neupravil… nevíš, kde co je."* Ověřeno
  mutací (proxy na 6.1 → 2× FAIL).
- Affected doc(s): `RUNAR_BACKLOG.md` (audit: co do labu, co malé) · `CLAUDE.md` (lane CODE-tune).

## 2026-10-05 (4) — Strom (lab): kmen roste spolu s rozpětím ramen; ramena na stejné straně se už nesbíhají

- **Rozhodl:** KUKY 2026-10-05 *„pokračuj, oprav i ty dvě ramena na stejné straně. strom musí zároveň růst do výšky s tím, jak roste
  do šířky. nevím, jak to je teď, já to spíš nevidím. jak to?"*. **Provedl:** CODE-tree, jen LAB.
- **Jak to bylo (změřeno):** modelový strom od 20 do 300 čtení — koruna 3× širší, kmen jen o 60 % vyšší (výška/šířka 1,5 → 0,9);
  KUKYho strom od 20 do 64 čtení kmen +20 %, koruna +42 %. Šířku dělá délka ramen (čtení na nich), výška kmene rostla jen s věkem a brzy
  se zpomalila.
- **Teď — výška:** kmen je aspoň `hwRatio` × rozpětí ramen (ramena + povýšené, bez větviček; výchozí 0,75 = poměr KUKYho stromu kolem
  20. čtení); když ne, doroste. Posuvník „výška kmene : rozpětí ramen". První verze téhož dne (výška stromu ≥ 1,25 × šířka celé koruny)
  držela poměr přesně, ale kmen mezi čteními skákal až o 20 px a občas se zkrátil (šířku mění skokem větvičky, které vyčuhují) — zahozena.
  KUKYho strom po 64 čteních: kmen 259 → 296 px; modelový po 300 čteních 390 → 562 px.
- **Teď — ramena na stejné straně:** příčina změřená oběma směry páky: rameno vyrůstá podél kmene a od něj se odklání přes 45 % své délky,
  takže strmé spodní rameno vyjelo po kmeni až k výstupu ramene nad ním na téže straně (vypadalo to jako dvě větve z jednoho místa);
  pomalejší odklon všem: souběhů 47 → 86. Oprava ve dvou částech: (a) rameno s blízkým sousedem nad sebou na téže straně se odkloní dřív,
  nejvýš o 30 % (plný rychlý odklon srazil souběhy na 17, ale ramena odcházela od kmene v ostrém úhlu jako klacky — „koště"); (b) na každé
  straně spodní rameno nesmí být strmější než rameno nad ním (nejmenší změna, která obrácení odstraní; bez svorek zrušeného vějíře).
  Nepomohlo (změřeno a zahozeno): kolmý rozestup podle sklonu (47 → 48), rozestup podle délky odlepení (48), slabší zdvih špiček (42).
- **Změřeno (výchozí posuvníky, proti commitu a89e32c):** 24 modelových stromů souběhů 158 → 62, z toho dvě ramena na stejné straně
  74 → 21; 352 stromů: stejná strana ≥ 30 px, levo-pravo ≥ 15 px, nic pod 22 %; KUKYho strom v každém okamžiku růstu totéž, jediné
  mělké křížení (Gebo + Uruz, obě větve vidět); otočení větvičky > 8° 0, ramene > 5° 0, sklouznutí > 8 px 25 (dřív 20, nejvíc 20 px proti 25).
- Affected doc(s): `RUNAR_TREE.md` §5 (nový záznam) · `RUNAR_TREE_MAP.md` §2, §5, §7, §13 · `RUNAR_BACKLOG.md` (souběhy) — v tomto commitu.

## 2026-10-05 (5) — Databáze čtení v shrine: runa → obrazy → všechna čtení obrazu, s ownerovými poznámkami a ✦ Keep

- **Rozhodl:** KUKY 2026-10-05 *„chci začít dělat databázi čtení… Musíme čtení nějak organizovat, abychom je dokázali lépe najít.
  Kde bylo co dobře použito."* a *„bude super, pokud můžu vybrat jednu runu, třeba Hagalaz, a určitý obraz, a tím uvidím všechna
  různá čtení toho obrazu pro tu runu. Pravděpodobně najdeme i další využití."* **Provedl:** CODE-tune.
- **Co:** žádná druhá kopie dat (§20) — rozšířen dosavadní prohlížeč čtení v shrine. `supabase/functions/list-readings` vrací i
  `prompt_draws` (obraz, význam, úhel, podoba oblasti) a `usage` (model) a ke každému čtení jeho reporty a ✦ Keep (bug_reports podle
  „reading <uuid>" ve `screen_context`; když ten dotaz selže, čtení přijdou bez nich). `v2/runar-readings-admin.js` + `runar-shrine.html`:
  výběr runy (až 500 jejích čtení) → přehled obrazů (kolikrát padl, význam, naposled, počet poznámek a ✦), klik na obraz = jen jeho
  čtení; filtry význam · model · „s poznámkou" · „✦ uloženo"; hledání v textu, Ascích a poznámkách. Obraz se páruje s řádkem
  `RUNE_IMAGES` podle EN i IS znění — obě řeči téhož obrazu v jednom řádku.
- **Ověřeno:** skutečná data Hagalazu (41 čtení, mimo repo): přehled 8 obrazů + 14 starých bez záznamu obrazu, řeka 6 čtení / 3 s
  poznámkami, hledání „výborn" 2, ✦ 7. Smoke ㉵ (`scripts/verify_readings_db.js`, smyšlená čtení) 10/10; mutace párování IS → FAIL.
  `list-readings` v10 nasazena (bez přihlášení 401). **Přihlášenou cestu v shrine ověří owner.**
- Affected doc(s): `RUNAR_BACKLOG.md` (směr „jeden obraz, víc významů").

## 2026-10-05 (6) — Obraz smí nést víc významů; řeka a poryv u Hagalazu: nature force | disruption (krok A, v4.95)

- **Rozhodl:** KUKY 2026-10-05 *„ok. pojedeme postupně, dej mi A"* — první ze tří kroků (A řeka a poryv · B brána „které významy
  obraz unese" pro všech 8 obrazů Hagalazu · C obrazy ostatních run, kde islandští a angličtí soudci vybrali jiný význam). Předtím:
  *„nature force ho hodí i pro řeku… bylo by fajn, kdyby nějaký obraz mohl být popsán různými meanings."* **Provedl:** CODE-tune.
- **Proč:** u Hagalazu neslo „disruption" 4 z 8 obrazů; v říjnu dostalo obraz s tímto významem 12 z 22 ownerových čtení a slovo
  padlo doslova v 7 ze 13 čtení s tímto významem (definiční věta *„Hagalaz names (the) disruption…"* v 6 z 9 vět se slovem).
  Islandsky nesou řeka a poryv „náttúruöfl": soudci 2026-08-22 se rozešli (řeka EN 2× disruption + 1× nature force, IS 2×
  náttúruöfl + 1× umbreyting; poryv EN 3/3 disruption, IS 3/3 náttúruöfl) — oba významy na scénu sedí.
- **Co:** aspekt v `RUNE_IMAGES` smí být „a|b" (stejné pořadí v IS i EN). `_seasonalImagery` losuje JEDEN index pro oba jazyky,
  sáček per obraz (na jednom zařízení se významy střídají). Do promptu jde vždy jen jeden význam, takže `prompt_draws.kws`, databáze
  čtení i Ask ho vidí beze změny. Řeka a poryv: `náttúruöfl|truflun` / `nature force|disruption`. `RUNAR_PROMPT_VERSION`
  v4.95-dva-vyznamy — čtení po změně se v databázi čtení odliší. Prompt (pokyny) se nemění.
- **§26:** jediný dřívější obraz s EN „nature force" (poryv přes suchopýr) šel ven 2026-08-22 jako vadný OBRAZ (C3 „sky/roof/
  sill/root", track A), ne kvůli významu — tahle změna žádnou dřívější vadu nevrací.
- **Ověřeno:** smoke ㉤ (`scripts/verify_image_aspect_key.js`) rozšířen: každá alternativa je klíč runy, IS a EN mají stejně
  alternativ, produkční cestou jde do promptu jeden význam, `kws` = týž, v jednom tahu IS = EN, v kole sáčku padne každý jednou.
  Mutace 5/5 chyceny (IS jen jeden význam · význam mimo `k` · surový sloupec do promptu · IS a EN jiný index · náhoda místo
  sáčku). Golden 42/42 beze změny (fixtury tyto obrazy nelosují). Jak se s „nature force" vypořádá model, ukáže ownerovo testování;
  v databázi čtení bude řeka s oběma významy vedle sebe.
- **Očekávání:** „disruption" v říjnové rotaci Hagalazu ze 3 ze 6 obrazů na 2 ze 6 (výpadek proudu celý, řeka a poryv napůl).
- Affected doc(s): `RUNAR_BACKLOG.md` (směr „jeden obraz, víc významů": A hotovo, B a C čekají · trajekt · podoba oblasti [2]).

## 2026-10-05 (7) — Databáze čtení: filtr oblasti a hledání

- **Rozhodl:** KUKY 2026-10-05 *„přidej filtr oblasti a hledání"* — jeho test: *„chci víckrát vidět stejný obraz… a jestli ho při
  stejné area a seeking řekne stejně, nebo udělá něco jinak."* **Provedl:** CODE-tune.
- **Co:** dva výběry v shrine (oblast, hledání) vedle obrazu, významu a modelu; počty u voleb se počítají nad ostatními filtry; při
  změně runy zůstávají (srovnání napříč runami). Aplikace ukládá oblast i hledání štítkem SVÉHO jazyka (v datech i anglické čtení
  s „Almenn leiðsögn"), proto se sjednocují na anglický štítek přes `AREAS`/`SEEKS` — islandské čtení téhož výběru padne do téže volby.
- **Ověřeno:** smoke ㉵ +4 kontroly (islandský štítek oblasti i hledání, počet u volby, jiné hledání nic nepustí); mutace „bez
  sjednocení" → 3 FAIL. Skutečná data: Hagalaz × Family & Home × Confirmation = 7 čtení, každé s jiným obrazem (sáček).
- Affected doc(s): žádný (přehled databáze čtení vlastní záznam 2026-10-05 (5) a kód).

## 2026-10-05 (8) — Trajekt u Hagalazu přepsán: bouře rozbije okno a zhasne svíčky na stole (v4.96)

- **Rozhodl:** KUKY 2026-10-05 *„přepsat trajekt"* (dřív: *„jednou jsem dostal trajekt a přišlo mi to jako špatný obraz"*).
  **Provedl:** CODE-tune.
- **Proč:** *„On the wedding day, the storm keeps the ferry in harbour."* nesl vlastní příběh (svatba, hosté) — přesně protipříklad
  pravidla 2 v `RUNAR_DESIGN.md` „Délka a tvar obrazu"; bouře jen zdržela, nic nevzala ani neodkryla, takže krupobití si model
  dodal sám, a podoba oblasti *generace* se na svatbu přilepila (čtení 948649a5, owner: *„špatně chápe"*).
- **Co:** týž slot (Hagalaz, `lf` = Love a Family, registr D): *„Óveðrið brýtur rúðuna og slekkur á kertunum á borðinu."* /
  *„The storm breaks the window and puts out the candles on the table."* Jeden aktér (bouře), něco pevného se rozbije a plán
  (prostřený stůl) padne — popis Hagalazu *„plán se rozpadne"*. Významy disruption | nature force. Druhá varianta (skleník, který
  jste postavili spolu) prošla taky 3/3 — zůstává v `docs/eval/2026-09-26-obrazy/kandidati_k4.json` jako rezerva.
- **Ověřeno:** brána se statickými popisy k4 3/3 (proti Kenazu a Thurisazu); významy k4 4/4 (disruption, nature force); IS
  is-grammar-qa 0 nálezů, korpus *„brýtur rúðuna"* 8 · *„slökkva á kertunum"* 37 (tvar *„kertin slokkna"* korpus nezná → přepsáno
  na *„slekkur á kertunum"*, kde koná bouře). Smoke obrazů (㉤ ㉲ ㉟ ㊱) zelené. `RUNAR_PROMPT_VERSION` v4.96-obrazy-k4.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Trajekt" uzavřena).

## 2026-10-05 (9) — Krok B: obrazy Hagalazu dostaly druhý význam podle soudců k4 (vyrovnání podílů)

- **Rozhodl:** KUKY 2026-10-05 *„pojedeme dál podle předešlého listu. B, C, D, E. Napřed všechno pořádně analyzuj a pusť se do
  toho."* **Provedl:** CODE-tune.
- **Měření (kolo k4, `docs/eval/2026-09-26-obrazy/vyz_*`):** 2 soudci (subagenti, ne API), obraz + seznam významů runy bez jména
  runy, smí označit víc. Pravidlo zapsané PŘED čtením odpovědí: význam obraz unese při 4/4 (oba soudci v EN i oba v IS).
- **Co nástroj ukázal o sobě (§27):** *nature force* dostalo 4/4 u VŠECH 9 obrazů Hagalazu — je to identita runy, ne stránka
  obrazu; přidat všechno 4/4 by vyrobilo novou jednotvárnost. Proto ke každému obrazu nejvýš JEDEN přidaný význam, a jen takový,
  který vyrovnává podíly významů runy. Druhá slabina: soudci k4 (výběr víc významů) odmítli 0/4 některé významy, které srpnoví
  soudci (výběr jednoho) dali 3/3 — formát otázky výsledek mění, takže 0/4 NENÍ důkaz, že starý význam je špatně (viz C).
- **Co:** střecha s krupobitím transformation → transformation | hail · strom s kořeny transformation → transformation | clearing ·
  výpadek proudu disruption → disruption | nature force · krupobití na senech hail → hail | nature force. Plot (clearing) beze
  změny. Podíly v říjnové rotaci (6 obrazů): nejčastější význam ze 33 % na 25 % (disruption, nature force, clearing po 25 %,
  transformation 17 %, hail 8 %).
- **K rozhodnutí ownera (neměněno):** *transformation* u stromu 0/4 a u střechy 1+1 — soudci ho v těch scénách nevidí.
- Affected doc(s): `RUNAR_BACKLOG.md` (směr „jeden obraz, víc významů").

## 2026-10-05 (10) — Krok C: šest obrazů, kde se islandští a angličtí soudci rozešli a k4 potvrdilo obojí, nese oba významy

- **Rozhodl:** KUKY 2026-10-05 (*„B, C, D, E… pusť se do toho"*). **Provedl:** CODE-tune.
- **Co:** dvojice z dosavadního IS a EN významu, obě potvrzené v k4 4/4: Laguz voda si najde cestu flow | intuition · Thurisaz
  trnitý keř ve vánici thorn | caution · Ehwaz unavený kůň trust | partnership · Ehwaz úzká stezka trust | partnership · Blank vlasec
  v temné vodě the unknown | unwritten potential · Thurisaz trnový plot thorn | protection.
- **Neměněno — rozpor zdrojů, rozhodne owner (9 obrazů):** k4 odmítlo 0/4 význam, který srpnoví soudci vybrali: Isa hodiny
  *waiting* (k4: stillness, pause) · Laguz ledovcová řeka *the unconscious* (k4: water, flow) · Nauthiz pletení *growth through
  challenge* (k4: need) · Ingwaz semínko *innri þróun* (k4: potential, seed) · Dagaz probuzení *turning point* (k4: dawn, light,
  transformation) · Raidho cesta za zatáčkou *movement* (k4: the road) · Ansuz havran a dopis *rödd/voice* (k4: messages; havran i
  divine guidance) · Othila zřícenina *heritage* (EN 2/2, IS *hefðir* 0/2, ale *arfur* 2/2 — v `k`/`k_is` heritage↔hefðir,
  podle smyslu heritage≈arfur).
- **Nález v datech (§22, zapsán do BACKLOGu):** `k` a `k_is` nejdou ve stejném pořadí u Fehu a Dagazu (Dagaz: breakthrough↔ljós,
  light↔umbreyting) a u Othily neodpovídá smysl (heritage↔hefðir). Smoke ㉤ to u víc významů ukazuje žlutě.
- Affected doc(s): `RUNAR_BACKLOG.md`.

## 2026-10-05 (11) — Krok D: 7 nových obrazů tam, kde jich bylo nejmíň (Fehu, Algiz, Wunjo, Berkana)

- **Rozhodl:** KUKY 2026-10-05 (*„B, C, D, E… pusť se do toho"*). **Provedl:** CODE-tune (obsah psán islandsky napřed).
- **Proč tyhle runy:** změřeno nad bankou × oblastmi × obdobími — Fehu mělo v některé oblasti jen 2 obrazy po celý rok (3 z 5 jsou
  obchod, značené jen pro Career/Family), Wunjo a Berkana 2 obrazy v zimě; Algiz nesl *protection* u 4 z 5 obrazů.
- **Co:** Fehu loď tak plná ryb, že sedí hluboko (wealth | material prosperity) · Fehu horká voda teče do každého domu v údolí
  (material prosperity) · Algiz horská chata otevřená ve vánici pro každého (shelter) · Wunjo horký bazének v mrazu, všichni se
  smějí téže historce (joy | happiness) · Wunjo pes u branky nepřestane vrtět ocasem (joy | happiness) ·
  Berkana sazeničky na okně se natahují ke světlu (growth) · Berkana zaliješ řízek a necháš ho být (nurturing). Bez značky oblasti.
- **Ověřeno:** brána se statickými popisy každý 3/3; *„nikdo nesahá na kámen skrytého lidu"* (Algiz) neprošel — 3/3 Perth, vyřazen.
  Významy z k4 4/4; dominantní význam runy (> 40 % jejích obrazů) nový obraz nedostal. IS is-grammar-qa 0 nálezů, vazby v korpusu.
- **Kdo co nevidí:** jak s novými obrazy naloží model, ukáže ownerovo testování (databáze čtení: runa → obraz → čtení).
- Affected doc(s): `RUNAR_BACKLOG.md` (směr „jeden obraz, víc významů" — kolo k4).

## 2026-10-05 (12) — Strom (lab): každé čtení na svém místě — místo = element × pásmo zóny × strana; žádné střídání stran

- **Rozhodl:** KUKY 2026-10-05 *„jaké střídání? strom je zrcadlem čtení člověka. vytváříme zóny, máme area, seeking, intention a další
  tak, že mají svoje místa na stromě a tam se mají objevit … runa nemá svoje pevné místo. to má element skrze zóny. to znamená, že
  povýšená může být jakákoliv runa toho správného elementu, která je potřeba umístit … každé čtení, každé!!! mám ji přesně tam, kam
  patří."* Doptáno: Love/Crossroads/bez oblasti se přidají k větvi elementu; 14 pramenů, povýšených kolik je třeba. **Provedl:** CODE-tree, jen LAB.
- **Nalezeno čtením jeho stromu z dat** (`scripts/utils/tree_read.js`, 280 čtení): strany 9 : 4 ramen (kostra vyvažovala počty a
  počítala i povýšené, které na přidělené straně nerostly); Raidho s 24 čteními o minulosti nahoře (narodilo se do jediné volné
  mezery, pořadí se nemění); 5 čtení na „sousední zóně“; zhruba 80 čtení se stranou viselo na rameni druhé strany.
- **Teď:** (1) místo = element × pásmo × strana; čtení jde vždy na své místo, založí ho jakákoli runa elementu; (2) první místo
  elementu×pásma = rameno s pramenem (≤ 14), další místa = povýšené větve z ramene téhož elementu na straně místa; nemá-li element
  na té straně rameno, vlastní výstup z kmene (sdílí pramen); povýšení podle četnosti runy zrušeno; (3) strana ramene z dat, ne
  střídání (§26: dřív zamítnuté „strana podle zakládajícího čtení“ vadilo, protože rameno neslo směs obou stran — teď ji nenese);
  (4) nové rameno se rodí do mezery své zóny, sousedé se rozestoupí; (5) čtení povýšené patří jí; místo odštěpení ze zakládajícího
  čtení (stálé); dolní strop směru i pro povýšené.
- **Změřeno (KUKYho strom, 280 čtení):** všech 342 tažení na svém místě (dřív ~80 na opačné straně + 5 vedle); zóny odspodu
  minulost → přítomnost → budoucnost; strany 15 : 16 větví; otočení větvičky > 8° 0, větve > 5° 1 (7°), sklouznutí > 8 px 76
  (dřív 99), ale nejvíc 47 px (dřív 29 — rozestoupení při zrodu podle zóny). **Horší:** souběhy na jeho stromě 13 (dřív 2), na
  24 modelových ~93 (dřív 62) — shluk strmých větví budoucnosti/světa nahoře vpravo → `RUNAR_BACKLOG.md`.
- **Zkoušeno a zahozeno:** místa pro druhou stranu jako vlastní výstupy z kmene (30 výstupů: ramena u země, úhly vějířem = koště);
  povýšená z ramene druhé strany přes kmen (6 z 11 pravých se vracelo, svazek souběžných, 12 souběhů); místo odštěpení ze všech
  čtení (klouzalo o 46 px).
- **Hlídá smoke ㉳ (g):** každé tažení na větvi svého elementu, pásma a strany (strana i nezávisle z oblasti v logu); větev se
  stranou nakreslená na té straně. Mutace (prohozené strany) 69 porušení. `tree_diag.js limbjump` teď počítá podle klíče větve.
- Affected doc(s): `RUNAR_TREE_MAP.md` §3, §4, §5, §9, §12, §13 · `RUNAR_TREE.md` §3 · `RUNAR_BACKLOG.md` — v tomto commitu.

## 2026-10-06 (1) — Rozpory z kola k4: Othila opravena, osm dalších obrazů beze změny (owner)

- **Rozhodl:** KUKY 2026-10-06 *„Othilu oprav, 1–8 nech"* — k návrhu v DECISIONS 2026-10-05 (10). **Provedl:** CODE-tune.
- **Othila (zřícenina statku, která drží teplo vzpomínek):** EN nesl *heritage*, IS *heimili* (domov) — dvě různé věci v obou
  jazycích. Teď *home | heritage* = *heimili | arfur*: home 4/4, heritage EN 2/2 a jeho smyslový protějšek *arfur* IS 2/2 (v
  `k`/`k_is` stojí heritage proti *hefðir* = tradice, a ten islandští soudci nevzali). Párování podle smyslu, smoke ㉤ ho ukazuje
  žlutě (jiné pořadí klíčů). `RUNAR_PROMPT_VERSION` v4.97-othila.
- **Beze změny (owner):** Isa hodiny *waiting* · Laguz ledovcová řeka *the unconscious* · Nauthiz pletení *growth through challenge* ·
  Dagaz probuzení *turning point* · Raidho cesta *movement* · Ingwaz semínko *innri þróun* · Ansuz havran a dopis *rödd*. Důvod:
  formát k4 odmítá abstraktní významy a bere konkrétní (EVAL_LOG 2026-10-05 (3)); abstraktní význam je to, co čtení nese.
  Totéž platí pro *transformation* u stromu a střechy Hagalazu (po kroku B padá v polovině čtení).
- Affected doc(s): `RUNAR_BACKLOG.md` (9 rozporů uzavřeno).

## 2026-10-06 (2) — Výběr obrazu pro admina: týž obraz runy víckrát pro testování

- **Rozhodl:** KUKY 2026-10-06 *„přidej výběr obrazu pro admina"*. Jeho test: *„chci víckrát vidět stejný obraz… a jestli ho při
  stejné area a seeking řekne stejně, nebo udělá něco jinak."* Sáček mu dával pokaždé jiný obraz (7 čtení Hagalaz × Family & Home ×
  Confirmation = 7 obrazů). **Provedl:** CODE-tune.
- **Co:** pod mřížkou run (reader) jen pro admina: výběr obrazu vybrané runy a u obrazu s víc významy i výběr významu
  („střídat" = sáček jako dosud). Volba je per runa v localStorage toho prohlížeče a platí, dokud ji admin nevrátí na „náhodně" — i
  ve spreadu, kde ta runa padne. Zvolený obraz přeskočí sezónu, oblast i sáček; sáček se nečerpá, takže po vypnutí los pokračuje, kde
  byl. Čtení na zvoleném obraze nese `prompt_draws.pin = 1` a databáze čtení ho označí 📌 (nebyl to los — do statistik obrazů nepatří).
  Popisky EN i IS (`img_pin_*`), IS is-grammar-qa 0 nálezů.
- **Ověřeno:** smoke ㉶ (`scripts/verify_image_pin.js`) produkční cestou: UI → `IMG_PIN` → `_seasonalImagery` → prompt → `_drawsSPinem`;
  mutace 6/6 chyceny (2 další jsou v dosažitelných stavech bez rozdílu — důvod v hlavičce kontroly). ㉵ +1 (📌). Prohlížeč (lokálně):
  ne-admin volbu nevidí; admin u Hagalazu 8 obrazů, u řeky výběr významu; prompt nese zvolený obraz i význam; mobil 375 px bez
  přetečení. **Neověřeno:** přihlášený admin v produkci (owner).
- Affected doc(s): žádný (mechaniku vlastní komentář u `IMG_PIN` v `runar-character.js`).

## 2026-10-06 (3) — Obrazy z reportů: Berkana se zaléváním řízku pryč; mohyly Raidha na staré cestě přes horské vřesoviště

- **Rozhodl:** KUKY 2026-10-06 *„jeď 2, 3"* (k reportům 15:47 *„úplně špatný obraz!!!"* a 14:40 *„ten home field se mi nelíbí… říct, že
  je to trail nebo in the mountains"*). **Provedl:** CODE-tune.
- **Berkana** *„You water the cutting and then leave it alone."* (přidán včera v kroku D) vyřazen: zní jako pokyn, co dělat, a čtení
  z něj udělalo lekci o péči. Berkaně v zimě zůstávají 3 obrazy.
- **Raidho** — jádro *„cairns, each in sight of the next"* bralo místo z pastevecké sady (okraj domácí louky, svah nad farmou…),
  mohyly ale stojí jen na horských cestách. Teď celý obraz: *„Á gömlu leiðinni yfir heiðina sést hver varða frá þeirri síðustu."* /
  *„On the old route over the mountain heath, each cairn can be seen from the last."* (IS korpus + is-grammar-qa čisté). Raidhu
  zůstávají 2 jádra s losovaným místem.
- **Ověřeno:** smoke obrazů zelené; golden proti HEAD = 1 změna (islandský obraz mohyl), nic jiného. Golden základna obnovena — od
  kroku D (2026-10-05 (11)) byla zastaralá (nové obrazy posunuly losy v 18 fixturách), nikdo ji neobnovil.
- Affected doc(s): žádný.

## 2026-10-06 (4) — Ask k životní runě: pryč „return to the runes that were drawn“; tip se ptá na taženou runu jménem (v4.98)

- **Rozhodl:** KUKY 2026-10-06 *„jeď… 4, 5"* + *„jak víš, že to bude fungovat, pokud mu dáš celý seznam významů? Pro tohle API
  použij"* + *„how my life rune Isa affect this rune (místo run jméno té runy) in this reading"*. **Provedl:** CODE-tune.
- **Proč:** reporty 10:13 a 14:36 — sol končil Ask k životní runě větou *„Algiz is the rune drawn here: it speaks of protection,
  not of a bond fixed in ice"* / *„Sowilo is the rune drawn here, so … not on whether the ice breaks"*. Zdroj: věta bloku LIFE RUNE
  *„then return to the runes that were drawn"* (IS *„Snúðu svo aftur að rúnunum sem dregnar voru"*) — sol pokyn vyslovuje.
- **Měřeno na solu přes API** (`docs/eval/2026-10-06-ask-zivotni-runa/`, 126 volání, $0,43): bez té věty ozvěna 6/12 → 0/12;
  seznam významů Isy (jako pozadí i jako věta) nic měřitelného nepřidal a sol ho neodříkal → NEpřidán. Isu sol bere jako význam
  (stillness / pause 6/6 ve všech variantách), led doslova výjimečně. Otázka *„…affect Raidho in this reading?"*: ozvěna 0/6, led
  0/6, vazba na obraz 5/6. *„Where is my life rune Isa in this picture?"* nutila model psát *„Isa is not among the runes drawn"*
  (5/6) — nepoužita; *„How does my life rune Isa show itself in this picture?"* ji do obrazu přenese bez toho (ozvěna 1/6, obraz 6/6).
- **Co:** blok LIFE RUNE končí *„…answer from it in a sentence or two."* (IS *„…svaraðu út frá henni í einni eða tveimur
  setningum."*). První tip Asku u single = `ask_h_life_rune` *„How does my life rune {life} affect {rune} in this reading?"* (IS
  *„Hvernig hefur lífsrúnin {life} áhrif á {rune} í þessum lestri?"*, is-grammar-qa čisté); spready dál `ask_h_life_all`.
  `RUNAR_PROMPT_VERSION` v4.98-zivotni-ask.
- **Hranice:** jedna životní runa (Isa), 3 tažené runy, jen EN a jen sol. Jak to dělá Opus, nezměřeno.
- Affected doc(s): žádný (měření vlastní README eval složky; EVAL_LOG odkazuje).

## 2026-10-06 (5) — Hlášky nad čtením: losované věty bez osudu, citát pryč ze Stromu, texty v překladech, islandština opravená

- **Rozhodl:** KUKY 2026-10-06 *„ok necháme jak je, ale opravíme ty losované. Ze stromu ji smažeme. Zkontroluj IS, věty jsou natvrdo
  v kódu místo v překladech; taky vyřeš."* **Provedl:** CODE-tune.
- **Losované věty** (`hero_phrases` v `UI_TEXT`, EN a IS na stejných indexech): přepsáno pět, které tvrdily osud nebo že runy znají
  člověka — proti citátu o řádek níž i proti `RUNAR_DESIGN.md` „zrcadlo, ne orákulum": *„It was not accident"*, *„The right rune
  never misses its mark"*, *„They know you better than you think"*, *„They simply tell the truth"*, *„The stones have been keeping
  something for you"* (a *„You have returned"* i pro nového návštěvníka). Osmá (*„The rune will find what is asking"*) přepsána na
  zrcadlo. IS: *„tilbúinn"* (jen mužský rod) → *„þegar þér hentar"*; *„andartak"* nerozparsováno → *„í smástund"*; vše
  is-grammar-qa čisté, vazby v korpusu. Značka *„TO BE REVIEWED BY NATIVE SPEAKER"* pryč (§19.2).
- **Citát** *„The runes do not predict your fate…"* zůstává nad čtením (`hero_quote`), ze záložky Strom smazán (`tree_closing_quote`
  pryč z HTML, CSS, `runar-tree.js` i překladů). **IS chyba:** *„Rúnirnar spá ekki um örlög þín"* — vazba je *spá fyrir um* (korpus
  8477, *„spá um örlög"* 0) → *„spá ekki fyrir um"*; přidáno do `check-is.py` BAD_PATTERNS. *„…sem þú gengur þegar"* → *„nú þegar"*.
- **Pozdravy** (*„Good to see you, {name}."*, *„…again"*) v `UI_TEXT` (`greet_hello`, `greet_again`); jméno nepřihlášeného z
  `TIERS.free_trial` přes `tierLabel`. IS *„Gaman að sjá þig"* (bez slovesa, nerozparsováno) → *„Það er gaman að sjá þig"*.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Hlášky nad čtením" uzavřena).

## 2026-10-06 (6) — Ask: „How does my life rune {life} show itself in this reading?“ místo „What does X mean in this reading?“

- **Rozhodl:** KUKY 2026-10-06 *„přidej show itself… místo what does X mean. Zase tak doslova používá in this picture… How does my
  life rune Isa show itself in this reading? co takhle."* **Provedl:** CODE-tune.
- **Co:** u single se životní runou (netaženou) je třetí tip `ask_h_life_show` (IS *„Hvernig birtist lífsrúnin {life} í þessum
  lestri?"*, is-grammar-qa čisté, korpus *„birtist í þessum"* 220). Bez životní runy a u spreadu zůstává význam runy.
- **Měřeno** (sol, API, README eval složky, kolo 3): *„…in this reading?"* opakuje frázi z otázky 1/9, *„…in this picture?"* 2/9;
  vazba na obraz 7/9 a 9/9. Kontrola `verify_ask_hints` hlídá třetí místo (stará nabídka → FAIL).
- Affected doc(s): žádný.

## 2026-10-06 (7) — Sol: definiční věta s vlastním slovesem místo „<Runa> names…“ (v4.99, jen EN, Opus beze změny)

- **Rozhodl:** KUKY 2026-10-06 *„udělej malou změnu slovesa pro sol a otestuj"* (na předávku CODE-read k úkolu E). **Provedl:** CODE-tune.
- **Proč:** sol bere sloveso definiční věty ze slov esenčního rámce — [1] *„names the rune once"* → *„Hagalaz names…"*, [0] *„say what the
  rune means"* → names / speaks of (CODE-read, EVAL_LOG 2026-10-06 (1)–(2): DB sol names 14/33, Opus 0/147).
- **Měřeno** (sol přes API, produkční cesta, `docs/eval/2026-10-06-sloveso-sol/`, 4 runy × 3): dnes [0] names 6 · speaks of 4, [1] names 10;
  [1] *„brings the rune in once and, in a verb of your own, gives…"* → interrupts 3, counts 2, marks 2, brings 2, gathers 1, rests 1,
  names 1; [0] s tímtéž a *„keep the line on the rune's own sense"* místo *„say what the rune means"* → holds 6, exposes 3, marks 3.
  Samo *„in a verb of your own"* v dnešním [0] nepomohlo (names 10/12). Nejčastější sloveso 6/24 místo names 16/24; holé slovo aspektu
  v textu méně (4/12 u [1]). Věty dál říkají smysl runy (*„Fehu marks wealth that stays useful when it moves between hands."*).
- **Co:** `ESSENCE_FRAMES_SOL` (EN) vedle `ESSENCE_FRAMES`; `_essenceFrame` je losuje jen při `READ_ENGINE = 'sol'` (vzor `IMAGE_SEEING`),
  `_promptDraws` je pozná (týž index). Kontrola mostu/losu: sol a Opus si rámce nepletou (mutace → FAIL) a padají varianty TÉHOŽ poolu.
- **Hranice:** jen EN, 4 runy × 1 obraz. IS rámce beze změny (sloveso v IS neměřeno).
- Affected doc(s): žádný (měření v README eval složky).

## 2026-10-06 (8) — Ask bez slova „drawn“ (v5.00, EN) + OPRAVA měření v 2026-10-06 (4)

- **Rozhodl:** KUKY 2026-10-06 *„projdi ostatní otázky v ASK… hledat cesty, zkoušet různá slova"* + report 10:13 *„mluví o tom, že
  Algiz je ta runa, co byla tažena… nevím, proč je spojovat"*. **Provedl:** CODE-tune.
- ⚠️ **OPRAVA (2026-10-06 (4)):** tvrzení *„ozvěna drawn 6/12 → 0/12 po odebrání ‚then return to the runes that were drawn‘"* bylo
  naměřené s rozbitým vstupem — test posílal do `buildAskPrompt` objekt runy místo jména, v promptu stálo *„Runes drawn: [object
  Object]"*. Se vstupem jako v produkci ta změna sama skoro nic nedělá (ozvěna 15/18 → 14/18). Nasazená zůstává (neškodí), ale
  příčina byla jinde: slovo *„drawn"* stojí v Asku na pěti místech (*„Runes drawn: X"*, *„the runes drawn actually hold"*, *„what
  was drawn"*, *„the drawn runes hold"*, *„from the runes that were drawn"*) a sol ho s blokem životní runy převádí na *„Algiz is
  the rune drawn here… Isa was not drawn"*.
- **Co:** EN Ask: *„The rune of this reading: X"* (spread *„The runes of this reading: …"*), *„the runes of this reading"* ve třech
  pravidlech a v bloku oblasti. IS (*„Rúnir sem dregnar voru"*, *„dregnu rúnirnar"*) zatím beze změny — neměřeno.
- **Měřeno** (sol přes API, vstup jako v produkci, README eval složky kolo 5, 3 otázky na životní runu × 3 čtení × 2): ozvěna *„drawn"*
  11/18 → 3/18, věty *„X is yours, but Y is the rune…"* 8/18 → 2/18; *„ice"* 2/18 → 4/18 (jako povaha Isy, *„the stillness of
  ice"*); vazba na obraz 18/18 → 15/18. Zbytek drží otázka *„…show itself in this reading?"* (2/6 *„only Raidho was cast here"*).
- Affected doc(s): žádný (README eval složky opraven v témže commitu).

## 2026-10-06 (9) — Monitor ozvěn: co z promptu se vrací doslova ve výstupu, s tabulkou a varováním

- **Rozhodl:** KUKY 2026-10-06 *„víme, jaká tam jsou slova, a jestli… se objeví přesně ta slova. Pokud použije přesně to sloveso nebo
  podnět skoro pořád, tak to prostě je viditelný problém… potřebuju, aby se to vyhodnocovalo. Klidně automaticky a zapisovat někde do
  tabulky, kterou vidíš."* **Provedl:** CODE-tune.
- **Co:** `scripts/monitor_ozveny.js` rozloží každé čtení podle `prompt_draws` zpět na texty, které do něj vstoupily (obraz, význam,
  podoba oblasti, úhel, konec), a změří, co se z nich vrátilo doslova; u Asku slova otázky a ozvěny pokynů. Sloupce zvlášť sol a Opus
  (chovají se jinak — smíchaný podíl by vzorec jednoho modelu schoval). Tabulka se připisuje do `docs/monitor/ozveny.md` (`--zapis`).
- **Práh varování:** vstup se vrací ve **≥ 50 %** případů při **n ≥ 3** → řádek s ⚠ a věta „Upozornit ownera“. Jen čísla a fráze
  z malých písmen — žádná jména ani otázky uživatelů, tabulka smí do veřejného repa.
- **Jak se pouští:** `node scripts/monitor_ozveny.js --nove --zapis` — jen čtení od posledního zápisu (značka `do:` na konci sekce
  tabulky; stav žije v tabulce, ne v dalším souboru). CODE ho pouští při každém načtení nových čtení a ⚠ hlásí ownerovi.
  **Plně automatický běh zatím ne:** SessionStart hook má 10 s a sdílejí ho všechny CODE session; dotaz do databáze trvá sekundy a při
  překročení by session přišla o celý kontext po compactu. Až budou chodit čtení od lidí, rozhodne se jinak (plánovač / shrine).
- **Hlídá:** smoke ㉷ (samotest na smyšlených čteních se známými ozvěnami; databázi nečte).
- **Netvrdí se:** že každá ozvěna je vada. Význam z hlavičky ve čtení je i definiční věta, kterou owner chce (memory
  `co-dela-cteni-silnym`); varování říká „tohle se opakuje“, ne „tohle je špatně“.
- Affected doc(s): žádný (nový nástroj; proč a co měří vlastní hlavička skriptu).

## 2026-10-06 (10) — Sol: definiční věta se slovesem doloženým v anglických textech o runách (v5.01) + OPRAVA v4.99

- **Rozhodl:** KUKY 2026-10-06 *„fehu exposes wealth? … je to správná kombinace slov pro pojmenování runy? … něco si myslet nebo
  vymyslet je hodně slabý! Pokud to nevíš, tak si to zjisti!“* **Provedl:** CODE-tune.
- ⚠️ **OPRAVA 2026-10-06 (7):** v4.99 (*„in a verb of your own“*) jsem ohlásil jako zlepšení, protože se slovesa rozptýlila (nejčastější
  6/24 místo *names* 16/24) — **bez ověření, jestli tak angličtina o runách mluví. Nemluví:** v korpusu 49 anglických textů o runách
  (Wikipedie + 23 webů s výklady) je *marks, exposes, interrupts, counts, gathers, rests, speaks of* **0×**, *holds* 3× (jen *„holds
  potential“*), *names* jako sloveso 0×. Rozptyl není správnost.
- **Doloženo** (za jménem runy): *is the … / is a …* 60 · *represents* 21 · *embodies* 12 · *means* 11 · *symbolizes* 8 · *signifies* 6 ·
  *stands for* 4. Čísla, zdroje a hranice → `docs/eval/2026-10-06-sloveso-korpus/README.md`.
- **Co:** rámec pro sol začíná *„<Runa> <sloveso>“* a sloveso je los z `ESSENCE_VERBS_SOL` (*represents, embodies, symbolizes,
  signifies, stands for, is the rune of*); `_promptDraws` zapisuje `verb`. *means* vyřazeno — 2/8 sklouzlo do *„Hagalaz means
  disruption can stop…“* (= „znamená, že“).
- **Měřeno** (sol přes API, produkční cesta, 4 runy × 7 sloves × 2 rámce): vylosované sloveso za jménem runy **56/56**; délka 61 slov
  (v4.99: 59); holé slovo významu v textu 55/56 (definiční věta ho jmenuje).
- **Hranice:** EN, sol. Opus a islandština beze změny — islandská slovesa se ověří zvlášť korpusem Risamálheild.
- Affected doc(s): `RUNAR_DESIGN.md` „Slova, která dáváme modelu“ — bod 2 opraven, bod 9 nový (v témže commitu).

## 2026-10-06 (11) — Monitor ozvěn: ve které větě vstup dosedne a odkud se bere opakovaná fráze; rutina „načti čtení a reporty“

- **Rozhodl:** KUKY 2026-10-06 *„informace jako vstup jde do promptu většinou na nějaké místo, 1. věta, 2. věta… ta, která opakuje obecně,
  ukazuje na něco, co nevkládáme a co je někde napevno — to bys měl taky být schopný identifikovat, podle mapy nebo čehokoliv, co je lepší
  nápad“* · *„stačí, že to uděláš automaticky, když řeknu načti si čtení a reporty. To, co je v reportech, je taky důležité.“*
  **Provedl:** CODE-tune.
- **Co:** monitor u každého vstupu, který se vrátil, ukáže větu čtení (1, 2, …, posl.); kontroluje, že sol převzal sloveso z losu (v5.01;
  tady se varuje obráceně — pod 80 %); u opakované fráze a ozvěny pokynu hledá zdroj: vstup toho čtení · u Asku text čtení · pevný text
  promptu (přesně, nebo řádek se všemi jejími plnovýznamovými slovy).
- **Lepší než mapa:** pevný text se skládá **živě produkčními buildery** (systémový prompt, prompt čtení opus i sol, prompt Asku). Mapa promptu
  (artifact) je snímek a zastará; builder je vždy ten, co běží.
- **Rutina:** `node scripts/nacti_cteni.js` — nová čtení od posledního zápisu monitoru do souboru mimo repo, monitor `--nove --zapis`,
  nová hlášení do terminálu. CODE ji pouští, když owner řekne „načti (si) čtení a reporty“ (memory `nacti-cteni-a-reporty`).
- **Hlídá:** smoke ㉷ — samotest: obraz v 1. větě, „does not say“ → řádek promptu Asku se slovem *say*, sloveso z losu 2/3 → ⚠.
- **Netvrdí se:** že „odkud“ najde příčinu. Najde řádek, který nese tatáž slova — kandidáta na obrácenou páku (§25), ne důkaz.
- Affected doc(s): žádný (co a proč měří vlastní hlavička skriptu).

## 2026-10-06 (12) — Ask: tip „Why is this showing up now?“ odstraněn; „Where does this get hard?“ místo „…about the hard part?“ (EN + IS)

- **Rozhodl:** KUKY 2026-10-06 *„odstranit“* · *„opravit“* · *„ok“* (k pokusu B). **Provedl:** CODE-tune.
- **Proč** (sol, API, `docs/eval/2026-10-06-ask-otazky`, EVAL_LOG 2026-10-06 (4)): *„Why is this showing up now?“* se ptá po příčině
  (znamení), kterou NO COLD READING zakazuje — odpověď začala odmítnutím 9/9 (*„Algiz does not say why this appears now“*); náhrady
  *„Why does this matter now?“* 8/9, *„What in this belongs to now?“* ozvěna 8/9. *„What does this say about the hard part?“* vracel
  *„the hard part“* 9/9; *„Where does this get hard?“* 0/9 a bez stálého začátku.
- **Co:** bez záměru už žádný časový tip (se záměrem dál `ask_h_when_*`); `ask_h_now` pryč z `UI_TEXT` (EN i IS).
  `ask_h_seek_challenge`: EN *„Where does this get hard?“*, IS *„Hvar verður þetta erfitt?“* — is-grammar-qa čisté, korpus *„hvar verður
  þetta“* 48 · *„verður þetta erfitt“* 354 (*„hvar reynir á“* 0 → nepoužito). IS tip na solu neměřen.
- **Vedlejší účinek** (pravidlo 2026-09-25 beze změny): *„Does this confirm what I already feel?“* se ukazuje, jen když je tipů méně než 6.
  Se životní runou a bez záměru je jich teď 5 → u hledání Confirmation se potvrzovací tip nově ukáže (dřív ho vytlačil „Why now“).
  Otázka na ownera, jestli ho tam chce — Rúnar ho podle pravidel taky odmítá.
- Affected doc(s): žádný (test tipů `verify_ask_hints.js` upraven v témže commitu).

## 2026-10-06 (13) — Ask: tip „Does this confirm what I already feel?“ odstraněn

- **Rozhodl:** KUKY 2026-10-06 *„pryč“* — na otázku, co s ním, když se po odebrání „Why now“ začal ukazovat u hledání Confirmation bez
  záměru. **Provedl:** CODE-tune.
- **Proč:** Rúnar ho z podstaty odmítá (zrcadlo nepotvrzuje, DECISIONS 2026-09-25); dosud se ukazoval jen při méně než 6 tipech.
- **Co:** u hledání Confirmation žádný tip z hledání — řádek se vynechá a nic ho nenahradí; `ask_h_seek_confirm` pryč z `UI_TEXT` (EN i IS).
- Affected doc(s): žádný (test tipů `verify_ask_hints.js` upraven v témže commitu).

## 2026-10-06 (14) — Shrine, databáze čtení: výběr čtení podle úhlu a esenčního řádku

- **Rozhodl:** KUKY 2026-10-06 *„do shrine v reading chci ještě přidat angle, essence line, abych si mohl vybrat čtení na základě téhle
  selekce“* — owner prověřoval, jestli „nit“ v obraze Thurisazu dělá úhel *„Open on the smallest detail“* (nedělá: nit je i při jiném
  úhlu, nese ji obraz *„A thorn snags your sleeve…“*). **Provedl:** CODE-tune.
- **Co:** dva nové výběry vedle oblasti a hledání — **Úhel** (index `READING_ANGLES`, v nabídce i text úhlu; islandský pool má tytéž úhly
  ve stejném pořadí) a **Esenční řádek** (index rámce; u solu od v5.01 i vylosované sloveso, `prompt_draws.verb`). Počty jako u ostatních
  výběrů. Karta čtení ukazuje začátek textu úhlu (celý v bublině) a esenční řádek. Popisky bere z kódu, znění se neopisuje (§20).
- **Hlídá:** smoke ㉵ — filtr úhlu, esence se slovesem i bez, popisky z kódu (4/4 mutace chyceny).
- Affected doc(s): žádný.

## 2026-10-06 (15) — Hlášení z appky: načíst → označit přečtené → udělat → hotové uzavřít, nehotové do BACKLOGu (CLAUDE.md §29)

- **Rozhodl:** KUKY 2026-10-06 *„konečně začni označovat tak, abych je kurva každá session i po compactu rozpoznala, že jsou hotová… načteš
  je, označ jako přečtené, uděláme je, co se neudělá, je backlog! … keep znamená nechat!“* **Provedl:** CODE-tune.
- **Proč:** stav hlášení v DB se neměnil — 194 „new“ i po vyřešení; já jsem je pak ownerovi ukázal jako „208 otevřených“.
- **Co:** stav `bug_reports.status` je jediný zdroj (`new` nikdo nečetl · `triaged` přečteno · `fixed` hotovo). `scripts/nacti_cteni.js`
  ukáže jen `new` a hned je označí `triaged`; `--hotovo <id8> "<co, commit>"` uzavře; `--backlog <id8> "<položka>"` odkáže na BACKLOG.
  ✦ Keep = „nechat“ (uložený text, ne úkol). Pravidlo pro všechny session → `CLAUDE.md` §29, memory `nacti-cteni-a-reporty`.
- **Zápis do produkční DB** automatický režim CODE zastavil → owner povolí příkaz `node scripts/nacti_cteni.js`, nebo pustí SQL sám
  (hromadné uzavření starých hlášení před 6. 10. a označení dnešních — SQL v hlášení ownerovi).
- Affected doc(s): `CLAUDE.md` §29, `memory/nacti-cteni-a-reporty.md` (v témže commitu).

## 2026-10-06 (16) — Thurisaz: trn „tears“ místo „snags“ (v5.02)

- **Rozhodl:** KUKY 2026-10-06 *„chci změnit snag na roztrhnout. Kde jde o to, jakou sílu má v runě ten trn mít. Podle toho mají být zvolená
  slova. Model je opakuje, a my teda potřebujeme říkat směr, tedy odkud má brát.“* **Provedl:** CODE-tune.
- **Proč:** „snag“ znamená i vytaženou nit (Wiktionary *„a pulled thread or yarn, as in cloth“*) — sol z obrazu dělal nit (čtení 00bd8b0e,
  43a1fce2); owner prověřoval, jestli ji nedělá úhel *„Open on the smallest detail“* — nedělá, nese ji slovo obrazu. Trn Thurisazu má mít sílu.
- **Co:** EN *„A thorn tears your sleeve one step short of the gully's edge.“* (Ngram: *thorns tore*, *thorn tore*, *tore his sleeve*);
  IS *„Þyrnir rífur ermina einu skrefi frá gilbrúninni.“* (rífa + 4. p., ISLEX *„hann datt og reif buxurnar“*, korpus *reif buxurnar* 48;
  is-grammar-qa čisté). Význam *caution / aðgát* beze změny. Bez identitní brány, na ownerovo slovo (vzor Kenaz 2026-10-04 (1)).
- ⚠️ Id obrazu se mění (IS znění) → ownerův výběr obrazu (📌) u Thurisazu je potřeba zvolit znovu.
- Affected doc(s): žádný.

## 2026-10-06 (17) — Ask: jen jeden tip na životní runu („…show itself in this reading?“ pryč)

- **Rozhodl:** KUKY 2026-10-06 nad nabídkou tipů: *„proč je tak otázka na life rune 2×? jedna tam nemá co dělat.“* **Provedl:** CODE-tune.
- **Proč:** odpoledne jsem *„How does my life rune {life} show itself in this reading?“* dal místo *„What does X mean in this reading?“*
  (2026-10-06 (6)) a první tip *„How does my life rune {life} affect {rune} in this reading?“* nechal — u single se životní runou tak byly
  dva tipy na životní runu.
- **Co:** zůstává první (*„…affect {rune} in this reading?“*, životní runa vždy první). Třetí řádek se u single se (netaženou) životní runou
  vynechá — *„What does X mean in this reading?“* se nevrací, zdvojil by druhý tip *„Explain X without the image“*. Bez životní runy a u
  spreadu beze změny. `ask_h_life_show` pryč z `UI_TEXT` (EN i IS).
- Affected doc(s): žádný (test tipů `verify_ask_hints.js` upraven v témže commitu).

## 2026-10-07 (1) — Ask: runa už není „nositel obsahu“ ve třech pravidlech (v5.03, EN)

- **Rozhodl:** KUKY 2026-10-07 *„ok udělej“* na návrh *„přeformulovat ta tři pravidla (měřeno 26 → 14 z 30). Znění před nasazením ověřím
  zdrojem.“* **Provedl:** CODE-tune.
- **Proč:** pojistka *„the rune does not say / show…“* odpovídá na rámec, ve kterém runa NESE obsah jako nápis, který víc neuvádí
  (Wiktionary *say*, význam 4). V pravidlech Asku ho nesly tři věty. Měřeno (sol, vstup jako v produkci bez ✦, 3 ownerova čtení × 2 tipy × 5,
  n = 30): pojistka 26/30 → 14/30, podmět runa 9 → 4, půlky 7/15 · 7/15 (`RUNAR_EVAL_LOG.md` 2026-10-06 (7), (8)). Převyprávění čtení se
  nezvedlo — změřeno z týchž uložených odpovědí, bez nového volání: podíl slov ze čtení 0,136 → 0,129 · úsek ≥ 4 slov ze čtení 2/30 → 3/30 ·
  délka 56,8 → 57,8 slova.
- **Co (jen EN):**
  1. *„— say what the runes of this reading actually hold,“* → *„— stay with this reading,“*
  2. *„Say what the runes of this reading hold, in the terms of their own question.“* → *„Explain this reading in terms of their own question.“*
  3. konec bloku o zadání čtení (`_askCastContext`) *„answer plainly in its terms, from the runes of this reading.“* → *„answer plainly in its terms.“*
- **Znění ověřeno zdrojem** (Google Books Ngram, en-2019, průměr 2000–2019): *stay with this* 0,044 / mil. (doložené i *stay with the story /
  image / question*) · *in terms of their own* 0,099 — měřené *„in the terms of their own“* má **0**, proto bez členu (jediný rozdíl proti
  měřenému rameni; s nosičem pojistky nesouvisí, nepřeměřováno) · *answer plainly* 0,003 · *in its terms* 0,065.
- **Hranice:** sol, EN, tři čtení, dva tipy; Opus netestován. Pojistka nezmizí — zbytek nese most čtení × zákazy verdiktu (EVAL_LOG (8)).
  **IS beze změny:** neměřeno; v produkci od 24. 9. jen 5 islandských Asků.
- Golden: změnily se jen `ask_en`, `ask_life_en`, `ask_earlier_en` (dvě řádky pravidel). Registr pravidel zapsán.
- Affected doc(s): žádný. (Zásady „Slova, která dáváme modelu“, bod 6, popisují měření, ne znění pravidel — beze změny.)

## 2026-10-07 (2) — Záloha všech čtení z pokusů běží sama; hledání v čteních, která už máme, je jeden příkaz

- **Rozhodl:** KUKY 2026-10-07 *„všechna čtení, která uděláme, musíme zálohovat, protože se nám budou hodit… ty za nějakou dobu stejně
  budeš hledat pokus někde jinde na API, i když ho máš přímo pod nosem.“* **Provedl:** CODE-tune.
- **Proč:** pravidlo platí od 2026-08-16 (`archive_batches.js`, BACKLOG „Kam trvale s generovanými dávkami“), ale viselo na paměti
  session — výstupy pokusů od září ležely jen ve scratchpadech (%TEMP%): 30 souborů, mezi nimi 300 odpovědí Asku z 2026-10-06. Týž den
  se z nich bez jediného volání ověřilo, že v5.03 nezvedla převyprávění, a z 264 uložených čtení vyšla odpověď na otázku, na kterou
  jsem navrhl pokus za 18 volání (opis otázky runy visí na tvaru konce). Podruhé stejná výtka — poprvé 2026-08-16.
- **Co:**
  1. `scripts/utils/zaloha_cteni.js` — výstupy pokusů ze scratchpadů všech session a z `eval_out/` zkopíruje do `~/runar-eval/zaloha`
     (mimo repo: nesou jméno a stojí na ownerových čteních, DECISIONS 2026-08-08), bez duplicit (sha1 v manifestu), ~0,3 s.
     Spouští ho **Stop-hook** (`~/.claude/tree-guard.sh`) při konci každého tahu v každé session — tiše a nikdy neblokuje.
  2. `scripts/utils/najdi_cteni.js` — jedna cesta ke všem čtením: produkce (čtení + Asky), záloha, `~/runar-eval`, `eval_out/`,
     `docs/eval/`; filtry model / runa / jazyk / text / prompt / losy, seskupení a ukázky. Výstup jen do konzole.
  3. SessionStart kontext (`~/.claude/runar-context.py`) ho ukazuje jako první krok před pokusem přes API.
- **Hranice:** záloha leží na stejném disku — chrání před úklidem %TEMP%, ne před ztrátou disku. Kam ji zrcadlit mimo počítač, je
  otevřené rozhodnutí ownera (BACKLOG „Kam trvale s generovanými dávkami“).
- Affected doc(s): `RUNAR_BACKLOG.md` („Kam trvale s generovanými dávkami“ — stav) · `memory/napred-dohledej-co-uz-je.md` (v témže commitu).

## 2026-10-07 (3) — Nic nesmí viset na paměti session: pokus přes API a zprávu ownerovi hlídá stroj (CLAUDE.md §30)

- **Rozhodl:** KUKY 2026-10-07 *„nikdy nic nechci, aby záviselo na tvé paměti!! … jak do budoucna zaručíš, aby všechno nezáviselo na tvé
  paměti? … cokoliv se týče hledání něčeho ve čteních, tak jako první max koukat do čtení, která jsi udělal a která jsem já udělal. Pokud
  tam není nebo vzorek je příliš malý, tak mi řekneš a vymyslíme to.“* **Provedl:** CODE-tune.
- **Proč:** tři pravidla padala opakovaně, přestože stála v paměti: číslování bodů (owner: *„pořád dokola“*), pokus přes API místo dat
  (480 volání 2026-10-06; návrh 18 volání 2026-10-07 na otázku, kterou už zodpověděla uložená čtení) a hlášení starých věcí (první průchod
  auditu 2026-10-07: většina typů vad opravená 25. 9.–6. 10. nebo ownerem rozhodnutá, znovu navržená „podoba oblasti jen jednou“
  zamítnutá 2026-10-03 (4)).
- **Co:**
  1. PreToolUse hook `runar-api-guard.py` (uživatelský, `~/.claude`): příkaz, který volá API modelu, neprojde bez `RUNAR_API_ANO=<počet>`;
     odmítnutí říká postup — napřed `scripts/utils/najdi_cteni.js`, pak ownerovo ano. Ověřeno živě v session (přímé volání zablokováno).
  2. Stop hook `runar-zprava-check.py` (přes `tree-guard.sh`): závěrečná zpráva s odrážkami na nejvyšší úrovni nebo otázkou bez čísla,
     nebo s návrhem bez `scripts/utils/uz_vime.js` v témže tahu, se jednou vrátí k přepsání. 10 testů (odrážky, číslované, návrh s dohledáním
     i bez, krátká odpověď, opakovaný stop, otázka bez čísla, dohledání jen před ownerovou zprávou, citace s otazníkem, kód).
  3. `scripts/utils/uz_vime.js`: co už víme — DECISIONS, BACKLOG, EVAL_LOG, DESIGN, CLAUDE.md, memory a poznámky hlášení v DB, se značkou stavu.
  4. CLAUDE.md §30: pravidlo a seznam toho, co hlídá stroj.
- **Hranice:** hook nepozná, jestli owner ano opravdu řekl — `RUNAR_API_ANO` píše session; brzda je v tom, že pravidlo stojí přímo
  u volání. Kontrola zprávy pozná odrážky, otázky a slova návrhu; úsudek „je to staré?“ nenahradí, jen vynutí dohledání.
- Affected doc(s): `CLAUDE.md` (§30) · `memory/full-path-and-numbered-lists.md` · `memory/napred-dohledej-co-uz-je.md` — v témže commitu.

## 2026-10-07 — Guard API pokusů: zavřený obchvat přes proměnnou a vynucený záměr + strop 50
- **Rozhodl:** KUKY 2026-10-07 *„nikdy, ale nikdy v životě už nechci vidět, že žádáš 480 čtení… vždycky se udělá malý vzorek… ZÁMĚR,
  co má z toho měření vyjít… PŘEDPOKLAD!“* a *„ty to zapomeneš. Někdo tě musí hlídat!“* **Provedl:** CODE-read (hook vytvořil CODE-tune, výše).
- **Proč:** pipe-test guardu na tvarech, kterými CODE-read 2026-10-06 skutečně pouštěl API běhy: `D=<adresář>; node "$D/ask_zdroj.js"`
  guard **PUSTIL** (cestu ke skriptu hledal jen doslova v textu příkazu), stejně tak `node -e "require('…')"` a `bash wrapper.sh`.
  A s `RUNAR_API_ANO=<cokoli>` pustil jakoukoli velikost bez jediné věty proč — přesně cesta k běhu 480.
- **Co:** `~/.claude/runar-api-guard.py`:
  1. dosadí přiřazení v příkazu (`D=…`, `export D=…`, `$D = '…'`, `${D}`), zachytí `node -e require(…)` a projde `.sh` wrapper;
  2. `RUNAR_API_ANO` musí být číslo a příkaz musí nést `RUNAR_API_ZAMER="…"` (≥ 40 znaků, s větvením když/jinak/→);
  3. nad 50 volání navíc `RUNAR_API_OWNER="<ownerova slova>"`;
  4. každý puštěný pokus zapíše do `~/.claude/runar-api-pokusy.log` (čas · počet · skript · záměr) — owner vidí, co se pouštělo, bez paměti session.
  Pipe-test 16/16 (11 blokovat: absolutní, `$D` ×3, PowerShell `$D`, relativní s cwd, ANO bez záměru, záměr bez větví, 90 bez ownera,
  `node -e`, bash wrapper · 5 pustit: 18+záměr, 90+záměr+owner, `--dry-run`, `git status`, přiřazení bez API). Živě: guard zablokoval i můj
  vlastní testovací příkaz, který cestu ke skriptu jen obsahoval.
- **Hranice:** `RUNAR_API_ZAMER` i `RUNAR_API_OWNER` píše session — hook neověří, že owner ano řekl ani že záměr je dobrý; vynutí, že věta
  existuje a zůstane v logu. Neobchází se jen tvary výše; skript generovaný za běhu nebo API přes jiný jazyk (curl v .ps1) nezachytí.
- Affected doc(s): `CLAUDE.md` §30 — v témže commitu.

## 2026-10-07 (4) — Konec ve tvaru otázky už nedostává otázku runy z Kolekce (v5.04, EN i IS)

- **Rozhodl:** KUKY 2026-10-07 k otázce *„Mám u čtení, která končí otázkou, otázku runy z Kolekce modelu nedávat? U ostatních konců by
  zůstala.“*: *„jinak ano. Nemá tam co dělat, jelikož ji model opisuje a nebere jako vzorovou větu. Pokud chceš někde použít vzorovou
  větu, musíš zjistit, jak se píše, jinak to vypadá, že nevíš, co děláš.“* **Provedl:** CODE-tune.
- **Proč:** konec čtení se losuje; u tvaru „End on one question…“ sol otázku runy znovu položil skoro doslova. Produkce 25. 9.–6. 10.
  (sol, single bez vlastní otázky): ≥ 4 slova z otázky runy u konce-otázky 4/14, u konce-výroku 1/38 (Fisher jednostranně p = 0,015).
  Thurisaz 6. 10.: Kolekce *„what will appear if, this time, you do not strike back?“* → čtení *„If you do not strike back this time,
  what might come into view?“*; Raidho a Berkana totéž. Z výroku ji sol převádí do vlastních vět (Hagalaz *„what falls… what remains“*).
- **Co:** `_konecSOtazkouRuny` (`runar-utils.js`) — otázka runy se k pokynu konce přidá jen bez vlastní otázky tazatele a ne u tvaru
  `ENDING_OTAZKA` (index 2 ve všech čtyřech poolech). Los konce zůstává na stejném místě v pořadí losů. Monitor ozvěn ji u čtení od v5.04
  s koncem-otázkou nebere jako vstup; registr pravidel tu kombinaci neregistruje.
- **Ověřeno:** produkční builder s pevným losem 8/8 (EN i IS × výrok/otázka × s vlastní otázkou i bez) · golden: změnily se jen
  `single_noq_en/is` a `single_sol_en/is` (pevný los padá na konec-otázku), o větu s otázkou runy · test monitoru (nový případ v5.04).
- **Hranice:** rozhoduje data z produkce (sol, EN); Opus a IS přímo neměřené — změna jen ubírá vstup, nic nepřidává. U konců-výroků
  otázka runy zůstává (1/38 opis); sledovat v monitoru.
- Odvolává se na: 2026-09-24 (16) (otázka runy jako zdroj poslední věty) — platí dál pro konce-výroky.
- Affected doc(s): `RUNAR_DESIGN.md` („Stavba Single" — z čeho most vyrůstá; „Slova, která dáváme modelu" bod 10) — v témže commitu.

## 2026-10-07 (5) — Načtená hlášení musí mít zápis v tomtéž tahu; hlídá Stop-hook

- **Rozhodl:** KUKY 2026-10-07 *„prostě si piš po načtení reportů, co jsme udělali, protože já se pak nechci zabývat tím, že vytáhneš něco
  14 dní starého a myslíš, že to máme snad řešit!“* **Provedl:** CODE-tune.
- **Proč:** §29 říká „hotové --hotovo, nehotové --backlog“, ale hlídal to jen úsudek session. První průchod auditu 2026-10-07 pak bral
  hlášení od 25. 9. jako nové nálezy.
- **Co:** `scripts/nacti_cteni.js` vede seznam načtených hlášení bez zápisu (`~/.claude/runar-hlaseni-k-zapisu.json`, mimo repo; keep se
  nezapisuje); `--hotovo` / `--backlog` z něj hlášení odebere. Stop hook `runar-zprava-check.py` session, která hlášení načetla, tah
  neukončí, dokud v seznamu něco zbývá — jen tu session a jen načtení, ze kterého seznam vznikl (časové okno), cizí session neblokuje.
  Testy: 5/5 stavů (načetla + zbývá · cizí session · prázdný seznam · jen --hotovo · seznam neexistuje) + starší načtení z téže session
  neblokuje; dosavadních 10/10 testů zprávy beze změny.
- Affected doc(s): `CLAUDE.md` (§29, §30) · `memory/nacti-cteni-a-reporty.md` — v témže commitu.

## 2026-10-09 (1) — Dvě podoby oblastí, které tvrdily délku o životě tazatele, pryč (v5.05, EN i IS)

- **Rozhodl:** KUKY 2026-10-08, hlášení 0aeb00a5 u čtení Mannaz (Purpose & Path): *„Area face ‚an aim pursued for a long time‘ — není
  dobře zvolené. Model z toho bere časový horizont a ve čtení použije ‚you have pursued for years‘. No chance we know something like
  that.“* **Provedl:** CODE-tune (rozšířeno na sourozence se stejnou vadou, podle dat níž).
- **Proč:** podoba oblasti (`AREA_FACES`) jde do řádku oblasti i do cíle mostu; slovo z ní model vysloví (`RUNAR_DESIGN.md` „Slova,
  která dáváme modelu“). Dvě podoby nesly DÉLKU nebo PRAXI, kterou o člověku nevíme, a model z ní udělal tvrzení o jeho minulosti.
  Produkce, všechna čtení s těmito podobami: Purpose & Path [3] 2/2 (*„The aim you have carried this long…“*, *„…an aim you have pursued
  for years“*) · Career & Creativity [4] *„skill and the long practice behind it“* 3/3 (*„a skill shaped by years of practice“*, *„your
  long practice may be your own“*, *„Your practiced skill…“*).
- **Co:** `AREA_FACES` (`runar-utils.js`) bez Purpose [3] a Career [4], EN i IS (IS nesly totéž: *„lengi“*, *„langri æfingu“*). Obě byly
  poslední v seznamu oblasti, takže indexy ostatních podob v `prompt_draws.area_face` u starých čtení platí dál. Purpose má teď 3 podoby,
  Career 4 (pravidlo 3–5 drží). `RUNAR_PROMPT_VERSION` → `v5.05-podoby-bez-delky`, registr pravidel přepsán (4 řádky ubyly, žádná nepřibyla).
- **Ověřeno:** `verify_ending_angle.js` — všechny zbylé podoby padají (4/3/4/4/3/3/3/3), řádek oblasti a most nesou tutéž · golden 42/42
  beze změny (golden oblasti Purpose/Career nelosuje) · `check-is.py` čisté. Nic se nepřidává, změna jen ubírá vstup.
- **Hranice:** ostatní podoby nic o délce netvrdí; některé předpokládají činnost (*„what the seeker is making“*) — to owner nehlásil a data
  k tomu nemám, netknuto. Sledovat v monitoru „podoba oblasti opsaná“.
- Odvolává se na: 2026-09-25 (1) (podoby oblastí nasazené, owner *„po pár dnech vyhodnotíme“*).
- Affected doc(s): žádný — znění podob vlastní kód a doky ho neopisují.

## 2026-10-09 (2) — v5.03 zůstává; jeho změřený účinek na pojistku v Asku je opravený (tvar, ne četnost)

- **Co:** žádná změna kódu. Podklad rozhodnutí 2026-10-07 (1) — *„pojistka 26/30 → 14/30“* — změřil regex, který nevidí *„leave(s) room
  for…“*. S detektorem, který ho vidí: lab 28 → 20 ze 30; v produkci podíl pojistky stejný (72 % → 71 %, n = 17) a *„leaves room for…,
  or not“* je teď její hlavní tvar (11 % → 47 %). Čísla a hranice → `RUNAR_EVAL_LOG.md` 2026-10-09 (1).
- **Proč zápis sem:** kdo čte 2026-10-07 (1), vezme 26 → 14 jako fakt a postaví na něm další páku.
- **Co platí dál:** v5.03 splnilo, kvůli čemu vzniklo — podmět *„the rune does not say“* ubyl (8 → 1 ze 30). Owner na nový tvar ukázal
  hlášením 744028f4 (*„nevím, jestli je úplně třeba říkat ‚or not‘“*); další krok rozhoduje owner → `RUNAR_BACKLOG.md`, audit 2026-10-07, bod 6.
- Odvolává se na: 2026-10-07 (1).
- Affected doc(s): `RUNAR_BACKLOG.md` (audit promptu 2026-10-07, bod 6) — v témže commitu.

## 2026-10-09 (3) — Strom (lab): nejvýš 25 hlavních větví; čtení se stranou převezme větev založenou středem; povýšená z vůdčí větve na své straně

- **Rozhodl:** KUKY 2026-10-07 *„více jak 25 run není dobré. mám jich teď 34 a je to špatně, vracíme to k 25.“* a po obrázku před/po
  2026-10-09 *„13. ano. 25 · 14. ano“* (strop 25 · oprava strany Fehu a Dagaz). Končí tím „povýšených, kolik je třeba“ z 2026-10-05 (12);
  platí zase zákon z 2026-08-05 („max 25 = 25 run“). Mezitím (7. → 9. 10.) bylo vše stažené z labu, protože owner chce každou vizuální
  změnu napřed vidět. **Provedl:** CODE-tree, jen LAB.
- **Proč měl 32 větví** (jeho strom, 280 čtení): aby každé čtení viselo na svém místě, stačí 24. Osm navíc byly větve založené čtením
  ze středu (Love, Crossroads, bez oblasti, i zakládací Norny), vedle kterých pak čtení se stranou zakládalo další.
- **Teď:** (1) **převzetí** — čtení se stranou na element×pásmu, kde visí jen větev založená středem a nakreslená na jeho straně, patří
  jí (značka místa `adopt`; strana z dat zůstává 0, kresba se nemění; vůdčí větev se nepřevezme); (2) **strop** `MAX_BR` = 25 (počet run):
  nové místo nad strop vlastní větev nedostane, čtení jde k nejbližší větvi svého elementu (napřed na své straně, nejbližší pásmo);
  (3) **oprava strany** — povýšená z vůdčí větve (svislá, strana 0) dostávala stranu ze střídání odbočky: Fehu a Dagaz (oheň, místo
  vpravo) rostly doleva a nesly 19 čtení o světě. Odbočka od strmé matky na své straně navíc nesmí přes svislici.
- **Změřeno:** jeho strom 25 větví (15 ramen, 10 povýšených), 340 z 342 tažení na svém místě; dvě o pásmo vedle (vzduch dole vpravo →
  vzduch uprostřed vpravo, přišla po zaplnění stropu). Nakresleno vlevo 11 větví / 184 tažení, vpravo 13 / 149 (dřív 17 / 211 a 14 / 122).
  Stabilita stejná: otočení větvičky > 8° 0 (max 4°), sklouznutí > 8 px 75 (max 48 px), dřív 76 a 47. Souběhy na 24 modelových stromech
  (výchozí posuvníky) 128 → 57, na jeho stromě 3 → 3. Modelové stromy se stropem: do 60 čtení žádné tažení mimo místo, při 150–300
  čteních nejvýš 3 % o místo vedle.
- **Zkoušeno a zahozeno:** (a) strop bez převzetí („kdo dřív přišel, má větev“) — na jeho stromě 36 z 342 tažení mimo místo, 6 ze 7 míst
  bez větve vpravo; (b) „každá runa založí nejvýš jednu větev“ (pravidlo z 2026-10-03) — 58 z 342 mimo; (c) převzetí, které mění stranu
  z dat — větev přepla ze „středu“ (strmě u kmene) na boční, větve se stočily až o 66° (Eihwaz, čtení #36) a uchycení sklouzlo až o 127 px.
- **Hlídá smoke ㉳ (h):** nejvýš 25 hlavních větví; na stropu nejvýš 5 % tažení o místo vedle (verze bez převzetí má 6,4 % → chytí).
  Nový log „svět“ chytí povýšenou na druhé straně (mutační test: bez pojistky Hagalaz po 20 čteních); dva původní logy chybu nechytily.
- Odvolává se na: 2026-10-05 (12) (místo = element × pásmo × strana) · 2026-08-05 (zákon 25 = 25).
- Affected doc(s): `RUNAR_TREE_MAP.md` (§3 převzetí a strop, §9 strana povýšené, §12 smoke) · `RUNAR_BACKLOG.md` (položka „čeká na
  ownera“: body 2 a 3 hotové) — v témže commitu.

## 2026-10-09 (4) — Hero: na mobilu citát u Rúnarovy hlavy, pod hero proužek, který sjede ke čtení

- **Rozhodl:** KUKY 2026-10-09 se screenshotem: citát *„přesunout do míst s rámečkem u Rúnarovy hlavy, tak aby tam pasoval a nepřekrýval
  Rúnarovu hlavu“* · *„chci, aby byl nějaký proužek, na který při kliknutí se celá obrazovka posune na runy pod ní… tak aby nebyla potřeba
  prstem posouvat, abych se dostal dolů na čtení“* · rámeček s větou nad pozdravem *„zatím nic“*. **Provedl:** CODE-tune.
- **Co:** do 768 px stojí citát (`UI_TEXT.hero_quote`) v tmavém poli vpravo nahoře v portrétu (nad hlavou), pod portrétem zmizí; desktop
  beze změny (sloupec textu). Pod hero proužek se zlatou linkou a šipkou (`#hero-down`, `scrollToReading` v `runar-app.js`): klepnutí sjede
  k záložkám čtení, lepící horní lišta se odečte; bez animace, když si ji člověk vypnul. Citát má jediný zdroj — poslední natvrdo zapsaná
  kopie v `runar-reader.html` pryč (duplikát z 2026-09-06 uzavřen).
- **Ověřeno v náhledu:** 412×915 a 360×740 (EN i IS): citát ve třech řádcích nad hlavou, proužek na první obrazovce (dole 734 z 740 px),
  klepnutí → záložky přesně pod lištou (0 px rozdíl); 1280×800 beze změny. Čtečka obrazovky: *„Scroll down to the reading“* /
  *„Niður að lestrinum“* (korpus „niður að“ 26 390, „að lestrinum“ 127; is-grammar-qa týž den nedostupné — chyba API).
- **Hranice:** citát se teď objeví až po startu skriptů (dřív anglický výchozí text v HTML, který islandským uživatelům na chvíli ukázal
  angličtinu). Na telefonu ověří owner.
- Affected doc(s): `RUNAR_DESIGN.md` (citát — kde bydlí a jediný zdroj) — v témže commitu.

## 2026-10-09 (5) — Hlášení pro testery: Grammar a Wrong word místo Replace a Repeated phrase; tester posílá jen čtení a Ask

- **Rozhodl:** KUKY 2026-10-09 (hlášení 83f2d16c): *„Replace text? Není asi potřeba. Řešení, co uděláme, bude až na straně code! Ne tím,
  že tu někdo napíše svůj názor. Spíš ikona pro gramatiku či reword. Repeated phrase asi taky není potřeba… Tester bude mít v reportu jen
  text čtení a Ask. Neuvidí technické věci jako model, z čeho se skládá prompt.“* K návrhu: *„15. keep jen admin, ano podle bodu 8“*.
  **Provedl:** CODE-tune.
- **Co:** `runar-reporter.js` skládá typy při každém otevření podle toho, kdo hlásí: tester (každý ne-admin) Grammar · Wrong word
  (= `rephrase`) · Visual · Error · Other; admin navíc Replace text, Repeated phrase a ✦ Keep. Nový typ `grammar` v DB
  (`sql/2026-10-09_bug_reports_grammar.sql`, puštěno PŘED nasazením reportéru). Ne-admin na záložce čtení posílá jen text čtení (+ ✦)
  a Ask, ne celou obrazovku; bez čtení na obrazovce (hlášení vzhledu) dál celou. Složení čtení vidí dál jen admin.
  Ikona 🔤 pro `grammar` v obou přehledech hlášení ve shrine. Rozbor GPT dostává i řádek ✦ (EVAL_LOG 2026-10-09 (2)).
- **Hranice:** hlášení pro běžné uživatele bude jiné (*„čistě z uživatelského pohledu… to probereme před spuštěním“*) → `RUNAR_BACKLOG.md`.
- Affected doc(s): `RUNAR_BACKLOG.md` (Musí být hotové PŘED prvním cizím přihlášením — hlášení pro testery) — v témže commitu.

## 2026-10-09 (6) — Uzavřený test: seznam povolených e-mailů (hook), testeři automaticky premium, přihlášení e-mailem kódem

- **Rozhodl:** KUKY 2026-10-09 nad podkladem z Claude chatu (přihlášení testerů bez Gmailu): *„11. ok udělej“* · *„16. ano“* (Brevo +
  seznam + šestimístný kód) · *„14. premium… stávající jsou 2 admini a dva účty… na testování slabších účtů Rune Seeker“* · k tierům:
  *„budou mít možnosti jako premium, jen omezené hlasy, čtení necháme na 75, když tak dobijeme kreditem“*. **Provedl:** CODE-tune.
- **Proč takhle:** poskytovatel SMTP rozhodnut 2026-09-12 (Brevo, EU; Resend zamítnut jako třetí americký zpracovatel) — návrh chatu
  s Resend proto ne. Hook „Before User Created“ je na plánu Free i Pro (dokumentace Supabase, 2026-10-09) a jako jediný zavře vznik
  účtu i přes Google. Kód místo odkazu: aplikace na ploše iPhonu nesdílí úložiště se Safari (WebKit bug 181849), odkaz z e-mailu by
  přihlásil Safari, ne aplikaci. Tester → premium dělá databáze při vzniku profilu, ne ruční SQL po prvním přihlášení (§30).
- **Co:** `sql/2026-10-09_uzavreny_test.sql` — `allowed_emails` (role `tester` / `member`), `hook_before_user_created` (e-mail mimo seznam
  → odmítnutí „closed_test“), trigger na `user_profiles` (tester → `premium` + `is_tester`). `runar-auth.js` — e-mail → kód (`signInWithOtp`
  + `verifyOtp`), hláška pro odmítnutý účet i při návratu z Google; texty modalu z `UI_TEXT` (EN i IS, dřív natvrdo). `AUTH_EMAIL_ENABLED`
  zůstává `false`, dokud owner nenastaví Brevo. Stávající čtyři účty beze změny (dva admini, dva na testování Rune Seeker).
- **Čeká na ownera:** účet Brevo + DNS u ISNIC + SMTP v Supabase · šablona e-mailu s `{{ .Token }}` · seznam testerů do `allowed_emails`
  · zapnout hook v dashboardu. Pak CODE přepne `AUTH_EMAIL_ENABLED`.
- **Hranice:** tok kódu ověřen jen v náhledu (vzhled, kroky); skutečný e-mail s kódem ověří owner, až poběží Brevo. Jak Supabase předá
  zprávu hooku při návratu z Google, neověřeno — appka hledá „closed_test“, jinak ukáže obecnou hlášku s popisem chyby.
- Affected doc(s): `RUNAR_BACKLOG.md` (Musí být hotové PŘED prvním cizím přihlášením) — v témže commitu.

## 2026-10-09 (7) — Hero, druhé kolo: pozdrav pod Rúnarem pryč, proužek se otáčí (dolů ke čtení ↔ nahoru k Rúnarovi)

- **Rozhodl:** KUKY 2026-10-09 se screenshoty: *„good to see you again je nahoře v liště. Takže to pod Rúnarem ‚good to see you‘ odstranit
  a tím se nám proužek se šipkou posune do hlavní obrazovky, kde ho chci vždy mít. To je právě to ulehčení pro uživatele… a když ho použiji
  a skočí dolů, tak na druhé straně by měla být šipka nahoru a při kliknutí najet zase zpět k Rúnarovi.“* **Provedl:** CODE-tune.
- **Co:** `#hero-greeting` a `showHeroGreeting` pryč (pozdrav zůstává v horní liště, `showTopbarGreeting`). Proužek `#hero-down` je jeden
  a otáčí se podle polohy: dokud je na obrazovce níž, šipka dolů → sjede tak, že proužek stojí hned pod horní lištou nad záložkami čtení;
  u lišty (nebo nad ní) šipka nahoru → zpět na začátek k Rúnarovi. Čtečka obrazovky: *„Back up to Rúnar“* / *„Aftur upp til Rúnars“*
  (korpus „aftur upp“ 20 637, „til Rúnars“ 155).
- **Ověřeno v náhledu 412×915:** proužek 750–790 px (dřív se pozdravem níž) · dolů → proužek přesně pod lištou (47 = 47 px), šipka
  nahoru · nahoru → začátek stránky (0 px), šipka zpět dolů.
- **Hranice:** když člověk sám odroluje dál, proužek odjede s obsahem (není přilepený); šipka nahoru je na „druhé straně“, ne všude.
- Odvolává se na: 2026-10-09 (4).
- Affected doc(s): žádný — rozložení hero vlastní kód.

## 2026-10-09 (8) — Rozbor čtení modelem GPT zrušen (tlačítko „GPT-6 luna“ i edge fn gpt-review)

- **Rozhodl:** KUKY 2026-10-09: *„10. zrušit, Lunu už nepoužívám“* a k otázce, jestli tlačítko přepnout na Haiku 5.5 (EVAL_LOG
  2026-10-09 (2)): *„14. zrušit úplně“*. **Provedl:** CODE-tune.
- **Co:** z appky pryč tlačítko a rubrika rozboru (`runar-reading.js`, HTML, CSS, `GPT_REVIEW`/`GPT_REVIEW_LANG` v configu, klíče
  `gpt_review_*` EN i IS); edge fn `gpt-review` odebrána z repa a z projektu. Smoke ㉴ hlídá dál jen štítek přepínače čtení přes GPT-6 sol.
  Přepínač „Read with GPT-6 sol (test)“ zůstává — je to jiná věc (čtení, ne rozbor).
- **Zůstává:** tabulka `gpt_reviews` s uloženými rozbory (data se nemažou). Princip „rozbor modelu je podnět, ne nález“ platí dál pro
  každého soudce (`memory/gpt-rozbor-neni-zavazny.md`).
- Odvolává se na: 2026-09-23 (vznik tlačítka), 2026-09-24 (8) (sol → luna), 2026-09-25 (4) (ukládání rozborů).
- Affected doc(s): `RUNAR_PRIVACY.md` (rozbory GPT) · `RUNAR_BACKLOG.md` (Haiku 5.5) — v témže commitu.

## 2026-10-09 (9) — Podoby Purpose [3] a Career [4] zpět, bez „long“ (v5.06, EN i IS)

- **Rozhodl:** KUKY 2026-10-09: *„7. your practical skill je úplně v pohodě. Každý člověk je má, není to nic konkrétního… purpose vrátit
  a career taky, ale upravené“* · *„13. ano“* (ověřit na solu). **Provedl:** CODE-tune.
- **Proč:** v5.05 (2026-10-09 (1)) obě podoby vyndal, protože tvrdily délku o životě tazatele. Vadou bylo slovo *„long“*, ne podoba —
  návrat očištěný (§26): bez něj 0 z 20 čtení solu tvrdí čas (EVAL_LOG 2026-10-09 (3)).
- **Co:** Purpose [3] *„an aim being pursued“* / *„in an aim the seeker is pursuing“* (IS *„markmiði sem stefnt er að“* / *„í markmiði
  sem leitandinn stefnir að“*) · Career [4] *„skill and the practice behind it“* / *„in the seeker's skill and the practice behind it“*
  (IS *„kunnáttu og æfingu sem liggur að baki henni“* / beze změny). Indexy [3] a [4] jako dřív. `RUNAR_PROMPT_VERSION` →
  `v5.06-podoby-zpet-bez-long`, registr pravidel přepsán.
- **Zkoušeno a nepoužito:** *„an aim in view“* (opisovalo se 3/6, neohrabaně) · *„a skill put to use“* (zateklo do věty o runě).
- **Ověřeno:** `verify_ending_angle.js` — všechny podoby padají (4/4/5/4/3/3/3/3) · golden 42/42 beze změny · IS korpusem (Risamálheild:
  „stefnt er að“ 10 652, „æfingu sem“ 705, „að baki henni“ 1 027).
- **Navrženo, nenasazeno:** podoby psané jako vedlejší věta se opisují doslova častěji (Purpose [2] 2/4, Healing [1] 2/5) — přepis
  na jméno čeká na ownera (`RUNAR_BACKLOG.md`).
- Odvolává se na: 2026-10-09 (1).
- Affected doc(s): `RUNAR_BACKLOG.md` (podoby psané jako vedlejší věta — návrh) — v témže commitu.

## 2026-10-09 (10) — Strom: každý vstup má jednu práci, co chybí, doplní strom sám (směr schválen, zatím jen nanečisto)

- **Rozhodl:** KUKY 2026-10-09. Otázka: *„vyrovnaný člověk má vyrovnaný strom, člověk inklinující nějakým směrem by se strom měl tím
  směrem naklánět … někdo táhne jen oblast, někdo žádnou … kdo se víc ptá, dostane víc odpovědí … každá možnost musí být možná.“* Na
  tabulku níž: *„8. ano · 9. ano, udělej to nanečisto. všechno zatím nanečisto, nebudeme to pořád měnit, když mi to můžeš napřed ukázat ·
  10. zatím necháme, jak je · 11. až po obrázcích.“* **Provedl:** CODE-tree — jen nanečisto (scratch kopie labu), lab v repu beze změny.
- **Proč:** oblast dnes rozhoduje dvakrát, o straně i o výšce (nitro dolů, svět nahoru) → vyrovnaný člověk dostane šikmý strom: na jeho
  stromě (všech 8 oblastí 22–37×) je vlevo v koruně 0 z 98 tažení; jednotlivé čtení z nitra se do koruny nedostane nikdy. Kdo oblast
  nevyplní, tomu stranu dá svět runy a čtení se lepí na větve, které už rostou → modelový člověk „nic“: vpravo 156–192 tažení, vlevo
  65–71, jen 14 větví (3 náhody po 200 čteních).
- **Směr (tabulka):** strana = oblast; bez oblasti, Love, Crossroads = **lehčí strana** (kde zatím visí méně tažení; místo vůdčí větve
  zůstává střed; na stropu 25 se přidá k existující větvi svého živlu a zóny). Výška = záměr (+ seeking); bez záměru = svět runy (Hel dole,
  Midgard střed, Asgard nahoře) — druhá možnost (nejslabší zóna) jen popsaná v `RUNAR_BACKLOG.md`. Rozklady: hlavně pozice v rozkladu.
  Pořád platí 2026-10-05 (12) „Love/Crossroads/bez oblasti se přidají k větvi elementu“ — mění se jen, ke které.
- **Změřeno nanečisto** (tažení po nakreslených stranách, pásma dole/střed/koruna): jeho strom vlevo 168 (41/33/26 %), vpravo 161
  (39/29/32 %), dnes 184 (51/37/13) a 149 (17/44/39). Modeloví lidé (200 čtení): jen oblast vlevo 28/42/30, vpravo 35/36/29 (dnes vlevo
  78 % dole, vpravo 70 % v koruně); nic 132 : 131 tažení a 25 větví (dnes 71 : 192 a 14); jen záměr 122 : 122 (dnes 168 : 76).
  Seeking strom skoro nemění: jeho strom 39/30/32 % se seekingem, 38/30/32 bez něj.
- **Cena:** kdo vyplňuje oblast, zaplní až 28 míst (4 živly × 3 zóny × 2 strany + stín 2 × 2); strop 25 pak pošle část čtení o zónu vedle
  — jeho strom 17 z 342 (dnes 2), modeloví lidé 3–9 %. Smoke ㉳ na nanečisto prošel (na stropu nejvýš 4,7 %, dnes 3,0 %).
- **Kde to je:** patch `docs/archive/tree/2026-10-09_nanecisto_strany.patch` (`git apply` na `build_crown_composer.py`).
- Mění kánon „diagonála příběhu“ (`RUNAR_TREE.md` §3) — přepíše se až se zapnutím. Odvolává se na: 2026-10-05 (12) · 2026-07-09
  („ke kmeni / od něj“ = vyváženost).
- Affected doc(s): `RUNAR_BACKLOG.md` (Strom (lab): čeká na ownera, bod 1 a 4) — v témže commitu.

## 2026-10-09 (11) — Strom (lab): ZAPNUTO — oblast jen strana, čtení bez strany na lehčí stranu; posílení větviček zamítnuto

- **Rozhodl:** KUKY 2026-10-09 po obrázcích nanečisto: *„8. ano zapni to v labu, strom vypadá mnohem lépe než teď. je viditelně vyšší,
  takže se do něj všechno lépe vejde a vizuálně taky vypadá jako strom.“* K větvičkám: *„10. ne. necháme jak je. strom je sice méně
  přehledný, ale bez malých větviček to zase nevypadá jako strom.“* **Provedl:** CODE-tree, jen LAB.
- **Co:** patch z 2026-10-09 (10) použit beze změny (`docs/archive/tree/2026-10-09_nanecisto_strany.patch`): `readZone` bez oblasti,
  `lightSide` pro čtení bez strany (místo vůdčí větve zůstává střed; na stropu 25 se přidá k existující větvi živlu a zóny). Čísla a cena
  (na stropu víc čtení o zónu vedle: jeho strom 17 z 342) → 2026-10-09 (10).
- **Hlídá smoke ㉳:** (i) dvě čtení lišící se jen oblastí (nitro × svět, týž záměr) padnou do téhož pásma; (j) strom z logu bez oblastí
  má na obou nakreslených stranách aspoň 0,75 : 1 tažení (dnes 125 : 124). Mutační test: oblast zpět ve výšce → (i) „nitro → pásmo 0,
  svět → pásmo 1“; bez lehčí strany → (j) 171 : 78.
- **Kánon:** „diagonála příběhu“ v `RUNAR_TREE.md` §3 nahrazena „oblast = strana“ (s důvodem, proč odešla).
- **Seeking:** zatím beze změny (ve výšce 0,2, jen dolů); owner chce jeho projev na větvičkách → nanečisto, `RUNAR_BACKLOG.md`.
- Odvolává se na: 2026-10-09 (10) · 2026-10-05 (12).
- Affected doc(s): `RUNAR_TREE.md` (§3 osa B, tabulka výšky) · `RUNAR_TREE_MAP.md` (§1, §3) · `RUNAR_BACKLOG.md` (položka uzavřena, nová
  „seeking na větvičkách“) — v témže commitu.

## 2026-10-09 (12) — Strom (lab): seeking už nehýbe výškou, ukazuje se na konci každé větvičky

- **Rozhodl:** KUKY 2026-10-09: *„seeking by se mohl projevit na každé runě, u které bude. clarity větev více nahoru, reflection více dolů
  ke kořenům, general náhodně podle toho, co se vylosuje za typ konce větve … confirmation a insight into challenge navrhni.“* Po obrázku
  nanečisto: *„7. ano je to dobrý · 8. ano · 9. zapni to v labu.“* **Provedl:** CODE-tree, jen LAB.
- **Proč:** ve výšce měl seeking váhu 0,2 a táhl jen dolů (Insight, Reflection) — strom skoro neměnil (jeho strom 39/30/32 % se seekingem,
  38/30/32 bez něj) a vidět nebyl.
- **Teď:** výšku dává jen záměr (bez něj svět runy, rozklad pozice). Konec větvičky (lab předá `seekTip`, ramenům ne): **Clarity** se stočí
  nahoru, **Reflection** dolů ke kořenům (nejvýš 0,6 rad, od poloviny délky), **Confirmation** rovně ve směru větve (návrh CODE-tree:
  potvrzení = pokračuje, kam už roste), **Insight into Challenge** zalomený konec (návrh CODE-tree: obrůstá překážku), **General** jeden
  z těch čtyř podle semínka větvičky (stálý). Tvar konce (vidlička / tupý / zúžený / nahoru) dál dává runa. Engine `runar-branch.js` je
  sdílený s aplikací — bez `seekTip` beze změny a aplikace ho nepředává.
- **Zkoušeno a zahozeno:** stočení konce přímo ke svislici (bez stropu) — konce mířící doleva se stočily do smyček.
- **Změřeno (jeho strom):** zónu změnila 4 z 342 tažení (2 Reflection, 2 Insight, všechna nahoru); výšky 102 tažení s Insight/Reflection se
  trochu zvedly, takže se výstupy větví rozestoupily jinak (největší: Algiz vpravo 80 → 65 % kmene, Othila vlevo 76 → 85 %) — owner si
  všiml „přeskupily se nějaké větve“; chyba to není. Větví dál 25, každé čtení na svém místě.
- **Hlídá smoke ㉳:** (k) dvě čtení bez záměru lišící se jen seekingem (Insight × Clarity) padnou do téhož pásma; (l) engine: konec
  s Clarity výš a s Reflection níž než bez seekingu; lab: týž log se samými Clarity má konce větviček v průměru výš než se samými
  Reflection (0,77 : −0,12). Mutační test: seeking zpět ve výšce → (k) „Insight → pásmo −1, Clarity → 0“; lab nepředá `seekTip` → (l) 0,39 : 0,39.
- Odvolává se na: 2026-10-09 (10), (11).
- Affected doc(s): `RUNAR_TREE.md` (§3 tabulka výšky, §4 signály) · `RUNAR_TREE_MAP.md` (§1, §8, §12) · `RUNAR_BACKLOG.md` (seeking
  uzavřeno, záloha výšky zvlášť) — v témže commitu.

## 2026-10-09 (13) — Čtení pro všechny přes GPT-6 sol, Opus 5 = přepínač admina (krok 5 přechodu na sol, v5.07)

- **Rozhodl:** KUKY 2026-10-09: *„začínáme používat výhradně GPT sol 6 pro čtení. Opus 5 bude přepínač pro adminy. Produkce se mění
  na SOL 6.“* **Provedl:** CODE-tune.
- **Proč:** krok 5 postupu z 2026-09-24 (17) (všude / jen EN / vůbec). Owner čte přes sol od 2026-09-24 a srovnání s Opus 5 (krok 4)
  dělal sám průběžně (KUKY 2026-09-30). Výměna změřená 2026-09-22 (EVAL_LOG 2026-09-22 (2)): soudci dali lepší čtení Opusu 5 (11 : 3),
  sol psal čistší islandštinu (tvrdé chyby na 10 IS textů: sol 0, Opus 5 5); od té doby se prompt ladil na sol. Cena za token 2,5× nižší.
- **Co:**
  - `claude-proxy`: KAŽDÉ volání modelu jde napřed na gpt-6-sol — čtení, spready, založení, Ask, životní runa i rozbor jména. Claude
    (řetěz `MODELS`) jen při výpadku solu, nebo když admin pošle `engine: 'opus'` (rozhoduje isAdmin z JWT; ne-adminovi se ignoruje —
    jinak by si za stejný kredit vybral dražší model). Do 2026-10-08 naopak: sol jen admin, jen čtení, založení a Ask.
  - Klient: výchozí `READ_ENGINE = 'sol'` → každý dostane variantu promptu pro sol (věta za obrazem „one detail“, v EN esenční rámec
    pro sol), kterou dosud měl jen admin. Přepínač „Read with Opus 5 (test)“ (`opus_toggle`, jen admin) vrací Opus u všech volání.
  - Životní runa a rozbor jména na solu dosud neběžely. Jdou na sol taky: owner řekl „výhradně“ a souhlas testerů jmenuje Anthropic
    jen jako zálohu — kdyby šly na Claude i bez výpadku, text souhlasu by přestal platit. Admin je srovná přepínačem.
  - Souhlas testerů `tcm_body` EN+IS = znění C z `docs/zdroje/2026-09-30-navrh-textu-soukromi.md` (OpenAI čtení píše, Anthropic záloha,
    ElevenLabs hlas, vše USA; netrénují na tom, drží nejvýš 30 dní). `tester_consent_at` vynulován u 3 účtů, které souhlasily se
    starým zněním (owner 2026-09-30 „3. ano — v témže nasazení“; týž krok jako 2026-09-11 (8)).
  - `RUNAR_PROMPT_VERSION` → `v5.07-sol-pro-vsechny` (čtení před a po přepnutí se podle verze rozliší).
  - Smoke: ㉴ hlídá štítek přepínače Opus proti prvnímu modelu `MODELS` (a že starý klíč `sol_toggle` nežije); ㉨ si engine nastaví
    výslovně a ㉜ normalizuje runu a sloveso v rámci solu na šablonu — obě po přepnutí výchozího enginu padaly.
  - Hlavička `claude-proxy` už řetěz modelů nevypisuje, jen odkazuje na `MODELS` — tvrdila „Opus 4.8 → 4.7 → Sonnet 5“ (CODE-read, §20).
- **Ověřeno:** golden — 24 ze 42 promptů změněno a všechny jen větou za obrazem (+ EN esenční rámec); nová varianta `single_opus_*`
  je bajtově dosavadní produkce; systémový prompt, Ask, životní runa a rozbor jména beze změny. Smoke 59/59. Prohlížeč: návštěvník
  sol bez přepínače · admin vypnuto = sol (pole engine se neposílá) · zapnuto = `opus` u všech 5 režimů · ne-admin s `opus`
  v localStorage = sol. Útok na ㉴: štítek s jiným modelem i vrácený `sol_toggle` → exit 1.
- **Nehotové, čeká na ownera:** (a) DPA OpenAI — owner 2026-09-30 slíbil podepsat před přepnutím; (b) stránka soukromí v appce
  (`v2/runar-privacy.html`) OpenAI nejmenuje — texty A z 2026-09-30 jsou psané jen na Anthropic a čekají na „publikovat“ (právní
  text jen s ownerovým ano); (c) zásady na agndofa.is (znění B) — totéž.
- Odvolává se na: 2026-09-24 (17), 2026-09-11 (8).
- Affected doc(s): `RUNAR_PRIVACY.md` (Co jde k modelu) · `RUNAR_BACKLOG.md` (GPT-6 sol jako model čtení) — v témže commitu.

## 2026-10-09 (14) — Strom (lab): inspekce větve „Větev jako celek“; zóna povýšené větve = její místo

- **Rozhodl:** KUKY 2026-10-09 k návrhu popisovat větev významem jejích run: *„13. ano“* (datová část v inspekci, bez modelu) a *„10. to se mi
  líbí. tohle je směr. Rúnarovým hlasem to bude znít jinak, ale zkus to“*. **Provedl:** CODE-tree, jen LAB.
- **Co:** inspekce hlavní větve (rameno i povýšená) má blok **VĚTEV JAKO CELEK**: na co se čtení na ní ptala (oblasti, záměr, seeking
  s počty), prvních 5 run v pořadí, jak rostly, a 3 nejčastější runy s jejich slovy z `runar-runes.js`. Seznam čtení větve (`_RDL`) se staví
  jednou v drawu z `branchEls.drawOwn`; smoke ㉳ (e) hlídá, že sedí s počtem čtení na větvi (mutačně ověřeno).
- **Oprava:** inspekce povýšené větve ukazovala zónu MATKY (Nauthiz z Othily: „skuld (budoucnost)“, ač její místo je verdandi a 12 z 15
  čtení je „teď“) — owner ji pak četl jako budoucnost. Teď zóna místa. Kresba ji dál věší z matky v koruně → `RUNAR_BACKLOG.md`.
- **Text Rúnarovým hlasem** (koncept, ne do aplikace): kotví na tom, na co se člověk ptal (2026-08-14 „vzorce kotví na vstupu, runy jsou
  šum“); zvíře jen podle kánonu (`RUNAR_DESIGN.md` „Bytosti“, `RUNAR_TREE.md`: orel = koruna / „k čemu se pořád vztahuješ“, Níðhöggr =
  kořeny); pro střed (teď) kánon zvíře nemá — nevymýšlí se.
- Odvolává se na: 2026-08-14 (zrcadlo, ne orákulum) · 2026-10-09 (11).
- Affected doc(s): `RUNAR_BACKLOG.md` (povýšená ze střední zóny visí v koruně; větvičky nanečisto) — v témže commitu.

## 2026-10-09 (15) — Kontrola architektury po částech: Code rozpory sám ověří a opraví, ownerovi jen seznam toho, co potřebuje jeho
- **Rozhodl:** KUKY 2026-10-09 *„ověříš si, že to máš všechno správně, a opravíš; pokud potřebuje můj zásah, zapíšeme a pokračuješ. Budeš
  na tom dělat přes noc a ráno vyřešíme problémy, pokud nějaké budou.“* **Provede:** CODE-read, první část `claude-proxy`.
- **Proč:** CODE-read v popisu architektury dvakrát opsal hlavičku `claude-proxy` místo kódu (záložní řetěz modelů, vypnutý kontext stromu);
  hlavička byla zastaralá podruhé (oprava 2026-10-04 a znovu 68f53c3). Owner chce projít všechny části, a starý §16 („vypiš a STOP“)
  by ho nutil rozsuzovat každou banalitu.
- **Co:** §16 Reconciliation: Code rozpor ověří a opraví sám; rozhodnutí, nasazení a produkční DB jdou do seznamu pro ownera a práce běží dál.
  Pro tuto kontrolu CODE-read smí opravovat i soubory lane CODE-tune (výslovně owner) — po jedné, s důvodem u změny (§28), CODE-tune ví předem.
  Pořadí částí a postup → návrh v konverzaci 2026-10-09; nálezy a seznam pro ownera → `RUNAR_BACKLOG.md` „Kontrola architektury“.
- **Hranice:** edge funkce Code nenasazuje — změna kódu `claude-proxy` je v repu, nasazení jde do seznamu pro ownera.
- Affected doc(s): `CLAUDE.md` (§16) — v témže commitu.

## 2026-10-09 (16) — Strom (lab): větvičky se střídají kolem větve; povýšená neroste svisle

- **Rozhodl:** KUKY 2026-10-09: *„větvičky by se střídaly kolem větve na obě strany, protože stranu větve už určila oblast. přesně takhle to
  je“* (nanečisto) a po obrázku *„9. zapnout“*. **Provedl:** CODE-tree, jen LAB.
- **Proč:** strana větvičky se brala z oblasti (nitro doleva, svět doprava) a od 2026-10-09 (11) nese levá větev skoro jen nitro → všechny
  její větvičky na jednu stranu (jeho strom: Algiz 5:0, Nauthiz 0:5, Dagaz 5:0, Perth 0:5). Oblast rozhodovala dvakrát. Povýšenou Nauthiz
  zastavila pojistka strany u svislice (−1°) → hřeben.
- **Teď:** strana větvičky střídavě kolem větve (slot + runa rodiče); odbočka povýšené (`gTurnQ`, jednou při povýšení) se rovnou otočí, kdyby
  větev poslala přes svislici na druhou stranu místa — zastavení u svislice už jen pojistka. Jeho strom: jednostranných větví 4 → 0,
  svislých povýšených 1 → 0.
- **Hlídá smoke ㉳ (m):** žádná hlavní větev s aspoň 3 přímými větvičkami jen na jedné straně (strana od směru rodiče v místě uchycení).
  Mutační test: stará verze 12 porušení. Vlastní chyba kontroly opravena hned: dvě větvičky z téhož čtení (rozklad) měly tentýž klíč
  a slily se do jedné (Raidho 3:0 místo 5 střídavě).
- Odvolává se na: 2026-10-09 (11) · 2026-10-07 (pojistka strany povýšené).
- Affected doc(s): `RUNAR_TREE.md` (§4 strana větvičky) · `RUNAR_TREE_MAP.md` (§8, §9, §12) · `RUNAR_BACKLOG.md` (položka uzavřena) — v témže commitu.

## 2026-10-09 (17) — Stránka soukromí v appce jmenuje OpenAI a USA; DPA s OpenAI se nepodepisuje

- **Rozhodl:** KUKY 2026-10-09: *„8. doplň“* · k DPA: *„7. mám skutečně něco podepisovat? zjisti to. Já si myslím, že jsem udělal, co
  jsem měl, ale podpis nikdo po mě nechtěl.“* **Provedl:** CODE-tune.
- **Proč:** od 2026-10-09 (13) čtení píše OpenAI, ale stránka „Who else sees it“ uváděla jen Anthropic bez země a u Supabase tvrdila
  *„Your data never leaves the European Economic Area“*, přestože čtení jde do USA. Běžný uživatel souhlas nedává, takže stránka je
  pro něj jediné místo, kde se to dozví.
- **Co:** `v2/runar-privacy.html`, sekce 4 EN+IS (statická záloha v HTML i texty v JS — nesou TÝŽ text): Supabase *„What we store stays
  in the EEA“* · **OpenAI** (USA; co se posílá, u životní runy den a měsíc narození; netrénuje; drží nejvýš 30 dní, výjimky zákon
  a nahlášené zneužití) · Anthropic (USA; jen při výpadku OpenAI; maže do 30 dní) · věta o standardních smluvních doložkách EU ·
  ElevenLabs (USA; jen když se pustí hlas). Znění = A z `docs/zdroje/2026-09-30-navrh-textu-soukromi.md` + OpenAI. Při tom opraveny
  dvě islandské chyby na téže stránce: *„Engin gögn eru deilt“* → *„Engum gögnum er deilt“* (deila chce 3. pád), *„Lögmætur hagsmunir“*
  → *„Lögmætir hagsmunir“* (korpus 0 × 66). Datum stránky → říjen 2026.
- **DPA:** nepodepisuje se. Text DPA (účinné 1. 1. 2026, ověřeno na openai.com 2026-10-09): *„supplements, and is incorporated into, the
  OpenAI Services Agreement… By clicking 'I agree,' accepting the Order Form, or using the Services, Customer agrees to this
  Agreement.“* Pro zákazníka z EHP je smluvní stranou OpenAI Ireland Ltd. Tlačítko „Execute Data Processing Agreement“ je jen pro toho,
  kdo chce podepsanou kopii. 2026-10-09 (13) a BACKLOG vedly podpis jako úkol ownera — to byla chyba, opravena tady.
- **Ověřeno:** IS korpusem Risamálheild (yfirlestur týž den nedostupný): *„miðlun persónuupplýsinga til“* 77 × *„flutningur
  persónuupplýsinga“* 16 (miðlun = ustálený výraz) · *„í báðum tilvikum“* 3651 · *„miðlun upplýsinganna“* 109 · *„sömu upplýsingar“* 945 ·
  *„fær sömu“* 402 · *„geymir þær“* 120 · *„stöðluðum samningsskilmálum“* 31; zbytek ověřen 2026-09-30. Prohlížeč: obě řeči se
  vykreslí, datum se přepne s jazykem.
- **Hranice:** právní kontrola před veřejným spuštěním platí dál; islandský termín pro SCC (*samningsskilmálar* × *samningsákvæði*) je na
  seznamu pro ni; podmínky ElevenLabs nezkoumány — text o nich říká jen, co se posílá a kam. Zásady na agndofa.is (znění B) zatím bez OpenAI.
- Odvolává se na: 2026-10-09 (13), 2026-09-11 (8).
- Affected doc(s): `RUNAR_BACKLOG.md` (Podklad k přechodu — stav) — v témže commitu.

## 2026-10-09 (18) — Volné čtení jen na single (spread vždy z kreditů); dárkový kód smazaného účtu už nejde uplatnit znovu

- **Rozhodl:** KUKY 2026-10-09: *„opravit obě chyby, co našel code-read“* (RUNAR_BACKLOG.md „Kontrola architektury — claude-proxy“,
  body 1 a 4). **Provedl:** CODE-tune; oprava redeem-code je od CODE-read (923b248), CODE-tune ji nasadil.
- **Proč:** (1) Nový Rune Seeker si za své jedno volné čtení vzal poctivým UI i spread (třeba Yggdrasil za 5 jednotek): klient posílal
  `use_credit:false`, kdykoli měl `free_balance > 0`, a free větev proxy cenu nečetla. Design říká „Single zdarma, spready za kredity“.
  (2) `delete-account` nuluje `gift_codes.used_by`, `redeem-code` hlídalo jen `used_by` → kód smazaného účtu byl zase „nepoužitý“
  (v produkci 2 takové z 80).
- **Co:**
  - `claude-proxy`: Rune Seeker se `spread_cost > 1` jde placenou větví i s `use_credit:false` (každý spread v `SPREAD_COSTS` stojí
    2–5 jednotek, single 1). Kdo kredity má, zaplatí jimi a volné čtení mu zůstane na single; kdo nemá, dostane 402 `no_credits`.
  - Klient: `shouldUseCredit(cena)` a `canUseVoice(cena)` znají cenu čtení; nové `lacksCredits(cena)` zastaví Rune Seekera, který na
    zvolené čtení nemá, už ve `startReading` — před tahem run, ne 402 po něm (týká se i placeného spreadu s nedostatkem kreditů, který
    dřív došel až k 402).
  - `redeem-code` (CODE-read): použitý = `used_by` NEBO `used_at`, v kontrole i v atomickém zápisu. Shrine počítá dávky stejně.
- **Ověřeno:** 9 stavů klienta v prohlížeči (Rune Seeker volné/kredity × single/Norny/Yggdrasil, premium) — volné čtení jen na single,
  spread bez kreditů zastaven před tahem, premium nikdy. Smoke. Nasazené funkce stažené zpět = repo.
- **Hranice:** podvrh klientem (#4, „Proxy Fáze 2“) tím vyřešený NENÍ — server dál věří typu čtení z klienta (`spread_cost`); poctivé
  UI už ale volné čtení na spread nepustí a server ho nepustí ani s podvrženým `use_credit:false`, pokud je `spread_cost` pravdivý.
- Odvolává se na: 2026-10-09 (15) (kontrola architektury).
- Affected doc(s): `RUNAR_BACKLOG.md` (Kontrola architektury, body 1 a 4) — v témže commitu.

## 2026-10-09 (19) — Strom: popis větve významem jejích run je SMĚR (ne úkol); počty se neříkají, četnost určuje pořadí výkladu

- **Rozhodl:** KUKY 2026-10-09: *„není až tak důležité, kolikrát člověk dostal nějakou runu … může to spíš určovat pořadí, v jakém bude
  výklad těch run jako jednoho spojení, jednoho velkého výkladu několika run. jakoby takový spread. ale jde o ten význam run“* a *„bude to
  chtít nějakou práci, aby to znělo dobře, ale je to zajímavé dostatečně, že nad tím můžu uvažovat. zapíšeme to jako směr. teď používáme
  pro výklad GPT sol 6, takže to bude znít jinak než Opus.“* Zvířata stromu: *„spíš nad plán, budeme je zkoušet“*.
- **Směr:** popis větve = jeden výklad run, které na ní rostou (jako spread); kotví na tom, na co se člověk ptal (2026-08-14); počty run se
  člověku neříkají, četnost jen určuje pořadí; zvíře jen podle kánonu a až později. Koncept textu psal Claude — skutečný popis by psal
  model výkladu (dnes GPT-6 sol), ladit se musí na něm. Do aplikace přes CODE-tune/Cowork v EN i IS.
- **Teď v labu:** jen data v inspekci (2026-10-09 (14)). Nic dalšího se nestaví, dokud owner nerozhodne.
- Odvolává se na: 2026-10-09 (14) · 2026-08-14 (zrcadlo, ne orákulum).
- Affected doc(s): `RUNAR_BACKLOG.md` (Strom: popis větve Rúnarovým hlasem) — v témže commitu.

## 2026-10-10 (1) — Kontrola architektury: návštěvník po tahu dostane výzvu k registraci; drobnosti z bodu 7 „opravit všechno“
- **Rozhodl:** KUKY 2026-10-09 *„návštěvník po tahu uvidí výzvu k registraci“* · *„7. opravit vsechno. nasazená funkce tree-update,
  kterou appka nevolá; nevim co je“* · *„udělej postupně všechno a oprav co je jednoduché… nebo to dej code-tune“*. **Provedl:** CODE-read
  (shrine, docy), CODE-tune (appka), owner (databáze a nasazení — CODE-read je oprávnění nepustí).
- **Proč:** kontrola architektury (`RUNAR_BACKLOG.md` „Kontrola architektury po částech“, body 3, 7–11): proxy nepřihlášeného
  odmítá od 2026-08-02, appka mu ale tah dovolí a ukáže „Rúnar odpočívá“; politiky v DB měly duplikát a otevřený zápis hlášení.
- **Co:**
  1. Návštěvník po tahu runy → výzva k registraci místo volání proxy; s ní texty, které mu slibují čtení (nápověda, `_updateTrialTexts`). Dělá CODE-tune.
  2. Tlačítko hlášení jen pro přihlášené (CODE-tune) + DB `bug_reports_insert` jen pro `authenticated` (owner spustí SQL).
  3. Zdvojená politika `user_profiles` „own profile“ pryč (owner spustí SQL).
  4. `tree-update` stáhnout z nasazení (owner spustí příkaz) — kód zůstává v repu pro CODE-tree, nic jiného na ní nevisí.
  5. 57 textů natvrdo podle jazyka → `UI_TEXT` (CODE-tune, nebo CODE-read v souborech, které uvolní); ráčna ㉸ drží stav.
  6. Shrine: náhled hlasu (teach) neposílal přihlášení → od 2026-08-02 nefungoval; opraveno (CODE-read).
  7. `RUNAR_PRIVACY.md` popisuje `bug_reports` (do té doby nic); doba uchování nerozhodnuta.
- **Hranice:** CODE-read nesmí měnit produkční DB ani nasazené funkce (automatická kontrola oprávnění to 2026-10-09 zastavila) —
  body 2–4 v DB a nasazení čekají na ownera.
- Affected doc(s): `RUNAR_BACKLOG.md` (Kontrola architektury) · `RUNAR_PRIVACY.md` — v témže commitu.

## 2026-10-09 (20) — Rok narození se nezadává; islandský měsíc se počítá bez roku (hraniční den dostane všechny možné měsíce)

- **Rozhodl:** KUKY 2026-10-09, report 58a0c728: *„Už není potřeba zadávat rok narození u uživatele. Nikde. Teď to bylo u life rune
  a to by mělo být jediné místo, ale už to tam být nemá!“* **Provedl:** CODE-tune.
- **Proč a korekce (§21):** životní runa rok nepotřebuje (změřeno: 0 dnů roku). Rok ale ještě četl islandský měsíc — hranice
  starých měsíců se každý rok posouvají (léto začíná prvním čtvrtkem po 18. dubnu). Bez roku jde u části dnů měsíc určit jen jako
  „jeden z“: změřeno 1900–2100 — **281 dnů má vždy týž měsíc, 84 dva, 23. 7. tři** (Sólmánuður / Aukanætur / Heyannir). Tipnout
  jeden by u ~23 % lidí dalo špatný měsíc; proto hraniční den dostane do promptu všechny možné měsíce v pořadí roku a poznámku,
  že narozeniny leží na jejich hranici (EN *„the birthday lies where one gives way to the next“*, IS *„fæðingardagurinn er á mörkum
  þeirra“* — korpus „á mörkum þeirra“ 20).
- **Co:** formulář životní runy jen den a měsíc (pole roku pryč; platné datum = existuje v přestupném roce, 29. 2. projde, 31. 4. ne) ·
  `dob_year` se nezapisuje · profil stačí den a měsíc · `getBirthMonth` rok nečte (`icelandicMonthKeysNoYear`) · anglický řádek
  „Date of birth“ na stránce soukromí → „Day and month of birth“ (islandské „Fæðingardagur“ už znamená den a měsíc, rok je
  „fæðingarár“) · smazán mrtvý blok starého data ve formuláři čtení (`dob-lbl`, `r-day/r-month/r-year` — prvky v HTML nebyly;
  ráčna ㉸ runar-app.js 26 → 24) · klíč `year_ph` pryč.
- **Strom (doména CODE-tree):** tvar stromu má v semínku `d-m-y` (`dobSeed`, runar-tree-prod.js). Uložený rok starých účtů se proto
  dál čte — jen pro semínko, jejich stromy se nemění. Nový účet má `y = null` → stabilní semínko „d-m-null“. Kód stromu beze změny.
- **Ověřeno:** sady měsíců bez roku (1980–2040) = 1900–2100 pro všech 366 dnů, pořadí i přes přelom Einmánuður → Harpa — natrvalo
  ve smoke ㉦ (útok: zkrácený rozsah let i rozbité pořadí → exit 1). Prompt životní runy pro 21. 1. EN i IS bez undefined/null,
  golden 0 změn (fixture 15. 6. má jeden měsíc). Prohlížeč: pole roku není, 31. 4. odmítnuto, 29. 2. a 21. 1. přijaty, `y` null.
  Smoke 60/60.
- **Hranice:** roky, které už v databázi jsou, zůstávají (mazat je = zásah do dat uživatelů, rozhodne owner); databázová pojistka
  `life_rune_immutable` je stejně nedovolí změnit.
- Odvolává se na: 2026-09-30 (11), 2026-09-27 (5).
- Affected doc(s): `RUNAR_PRIVACY.md` (Co jde k modelu) — v témže commitu.

## 2026-10-10 (2) — Element runy do čtení nejde (single i životní runa, v5.08)

- **Rozhodl:** KUKY 2026-10-10: *„tohle je ovšem chyba. Element runy vůbec do čtení jít nemá. To jsem to špatně pochopil.“*
  (k reportu 048c14c1 „Shadow má být oddělené…“). **Provedl:** CODE-tune.
- **Proč:** ownerova životní runa Isa (sol) udělala z řádku `ELEMENT: Shadow` v promptu další význam runy: *„Shadow belongs here as
  the part that remains out of sight while the light is scarce.“* Element je třídění pro STROM (5 barev-elementů, `RUNAR_DESIGN.md`),
  ne význam runy. Islandský prompt životní runy ho navíc nesl anglicky (`FRUMEFNI: Fire / Earth`).
- **Co:** pryč řádek `ELEMENT` / `FRUMEFNI` z promptu životní runy a `· Elements: …` / `· Frumefni: …` z hlavičky tažené runy v single
  (zbyl tam 2026-09-25, kdy z ní odešel svět runy). Spready element nikdy neměly. `relements()` a štítky `ELEM` smazány (nikdo je
  nečetl). `RUNAR_PROMPT_VERSION` → `v5.08-bez-elementu`. Labová V2 (`buildLifeRuneContext`) element nese dál — do appky nejde.
- **Oprava při tom:** `_promptDraws` četl klíčová slova tažené runy (`kws`) až po první „ · “ — po odebrání elementu přeskočil na další
  řádek a do `prompt_draws.kws` (databáze čtení, Ask) by šel kus pokynu úhlu. Teď končí koncem řádku. Chytil to smoke ㉤ před commitem.
- **Ověřeno:** golden — 14 ze 42 promptů změněno, ve všech jen odebraný element; element už není v žádném promptu. Smoke ㉤ chybu
  `_promptDraws` chytil, po opravě prošel (aspekt↔klíč 189/189); ostatní kontroly zelené.
- **K vlastníkově otázce „zkusit, jak by to znělo, kdyby u každé runy čtení řeklo její element a co znamená — má to vůbec význam?“:**
  nedoporučuju. Elementy jsou v našem kánonu zavedené pro strom (`RUNAR_DESIGN.md` „5 elementů“) a k významu run pro ně v kánonu
  žádný zdroj nemáme — čtení by vydávalo naše třídění za význam runy (§23). Pokud by to owner chtěl slyšet, levně: pár čtení napsat v konverzaci
  (bez API) a přečíst nahlas — rozhodnutí je jeho.
- Odvolává se na: 2026-09-25 (svět runy z hlavičky pryč, živly tehdy zůstaly).
- Affected doc(s): `RUNAR_BACKLOG.md` (Životní runa: element „Shadow“ splývá s významy) — v témže commitu.

## 2026-10-10 (3) — UI z hlášení: počet čtení jedním číslem bez rámečku, menu pod jménem vždy plné, hlášení bez formuláře

- **Rozhodl:** KUKY 2026-10-10, hlášení 26cac032, 588187cc, bc1ab90e, e9b05776, eae3bf84, 6998c9be. **Provedl:** CODE-tune.
- **Co a proč:**
  - **Počet čtení** (bc1ab90e: *„Rámeček pro tenhle text být nemusí. Nechal bych jen počet rune reading a text vložíme do plus“*;
    e9b05776: *„Pokud je free reading pryč, tak je pryč a není potřeba ho uvádět… 9 rune readings remain“*): nad formulářem i v menu pod
    jménem jedno číslo — kolik čtení zbývá CELKEM (volné + kredity), z `rs_credits_counter` + VOCAB. Bez rámečku, vysvětlení za „+“
    (týž znak jako `.tree-toggle-arrow`). Menu do té doby natvrdo *„0 free readings remaining · 9 credits“*.
  - **Menu pod jménem** (eae3bf84: *„Rune Seeker neměl pod svým jménem e-mail. Menu nejsou napříč uživateli stejná“*): plní se při každé
    změně přihlášení (`updateAuthUI` → `updateDropdown`). Do té doby jen při uložení jména a překreslení bočního panelu — po pouhém
    přihlášení zůstal e-mail prázdný.
  - **Pozdrav v liště** (26cac032): bez jména — jméno stojí hned vedle.
  - **Citát na mobilu** (588187cc: *„příliš blízko okraje… Jak se to měří?“*): 6 % šířky obrazovky od kraje místo 4 % (22 px místo 15 px
    na telefonu širokém 375 px — stejně jako text pod Rúnarem).
  - **Hlášení** (6998c9be: *„Ani jako admin nepotřebuji vidět každou položku, co je v menu… Jen čtení, Asky, text k vyšetřování“*):
    záložka čtení posílá i adminovi jen čtení (+ ✦) a Ask (složení čtení dál jen admin); formulář a menu se nezachytávají vůbec —
    bez čtení zůstane text prázdný, místo nese `ctx`. Ostatní záložky beze změny. Mění rozhodnutí 2026-10-09 (hlášení 83f2d16c), kde
    obrazovka bez čtení zůstávala celá.
- **Ověřeno v prohlížeči (mobil 375 px):** tři stavy Rune Seekera (1 volné · 9 kreditů · 0) — počítadlo, „+“ se rozbalí, sbalí a stav
  přežije překreslení; e-mail v menu po přihlášení; pozdrav EN i IS; citát 23 px od kraje; hlášení admina bez čtení = prázdný text,
  se čtením = jen čtení.
- Affected doc(s): žádný jiný doc tohle nevlastní (chování popisuje kód a tenhle záznam).

## 2026-10-10 (4) — Strom (lab): místo živlu × zóny se drží — první čtení založí vlastní větev z kmene i na krátkém kmeni

- **Rozhodl:** KUKY 2026-10-09 *„musíme najít řešení. může se ten problém nějak odstranit na začátku při vzniku stromu? třeba tím, že se drží
  místo pro ten element, dokud se neobjeví?“*, po obrázku 2026-10-10 *„7. ano zapni to v labu“*. **Provedl:** CODE-tree, jen LAB.
- **Proč:** kapacita krátkého kmene (`capSecAt`) pustila jen tolik pramenů, kolik se v tu chvíli vešlo; zbytek visel jako povýšená z ramene
  v jiné zóně. KUKYho Nauthiz: první zemní čtení „teď“ (#25) přišlo na krátký kmen → povýšená z Othily v koruně (85 % kmene), ač je „teď“.
- **Teď:** pramen pro místo živel × zóna vznikne vždy (strop 25 a nejvýš 14 pramenů zůstávají); místo udělá časová smyčka (zrod do mezery
  zóny, rozestoupení, růst kmene). Jeho strom: Nauthiz vlevo 60 % kmene (teď); výstupů z kmene 17 (dřív 14); větví mimo svou zónu 9/22
  (dřív 12); mladý strom (20 čtení) skoro beze změny. Zbývá druhá strana zóny (povýšená z matky v jiné zóně, např. Nauthiz vpravo z Uruzu).
- **Zkoušeno:** vlastní výstup pro každou povýšenou v jiné zóně než matka (24 výstupů z kmene, mimo zónu 3/22) — patch
  `docs/archive/tree/2026-10-09_nanecisto_vyska.patch`, owner nevybral; vlastní výstup jen „o dvě zóny vedle“ Nauthiz nepohne.
- **Hlídá smoke ㉳ (n):** každé použité místo živel × zóna má vlastní pramen, dokud není strop 25 a pramenů je méně než 14 (stará verze
  padá na mladých stromech po 20 čteních: 12 míst, 11 pramenů).
- Odvolává se na: 2026-10-03 (kapacita kmene) · 2026-10-09 (3), (11).
- Affected doc(s): `RUNAR_TREE_MAP.md` (§3, §12) · `RUNAR_BACKLOG.md` (povýšená ze střední zóny) — v témže commitu.

## 2026-10-10 (5) — Upřesnění 2026-10-09 (19): víc tahů jedné runy = spíš větší váha ve výkladu větve (hypotéza)

- **Rozhodl:** KUKY 2026-10-10 *„větší počet spíš dává větší váhu ve čtení. jelikož je dominantní, je to čistě hypotéza! je potřeba to zkusit na
  čteních. dokud nejsou čtení pořádně otestovaná, nic není takhle to bude.“*
- **Co se mění:** 2026-10-09 (19) říkalo „četnost jen určuje pořadí“. Platí: počty se člověku neříkají; runa tažená na větvi častěji je ve
  výkladu dominantní (větší váha), ne jen první v pořadí. Obojí je hypotéza — rozhodne se až na otestovaných čteních (výklad dnes GPT-6 sol).
- Odvolává se na: 2026-10-09 (19).
- Affected doc(s): `RUNAR_BACKLOG.md` (Strom: popis větve Rúnarovým hlasem) — v témže commitu.

## 2026-10-10 (6) — Přihlášení e-mailem (šestimístným kódem) zapnuto; doména pro e-mail therunekeeper.com

- **Rozhodl:** KUKY 2026-10-10: *„mám pro Rúnara doménu, budeme to řešit přes ni“* · po nastavení SMTP a šablon *„hotovo“*.
  **Provedl:** owner (Brevo, GoDaddy, Supabase), CODE-tune (ověření DNS, šablona, přepínač).
- **Co:** `AUTH_EMAIL_ENABLED = true` — v přihlášení vedle Google pole pro e-mail a kód. Odesílá Supabase přes Brevo SMTP
  (`smtp-relay.brevo.com`), odesílatel `noreply@therunekeeper.com`; doména therunekeeper.com ověřená v Brevu (DKIM brevo1/brevo2,
  značková subdoména `runar`, DNS u GoDaddy zkontrolováno). Šablony „Magic Link“ i „Confirm signup“ nesou `{{ .Token }}` — zdroj textu
  `supabase/templates/prihlaseni-kod.html` (IS + EN, IS ověřeno korpusem). Kdo smí založit účet, dál hlídá
  `hook_before_user_created` (uzavřený test, 2026-10-09 (6)). agndofa.is pro e-mail opuštěna (u ISNIC se nic nepřidávalo).
- **Ověřeno:** DNS (brevo-code, DKIM, jeden DMARC `p=quarantine` od GoDaddy, SPF přes GoDaddy na Google); přihlašovací okno
  v prohlížeči ukazuje e-mail a „SEND CODE“. **Neověřeno:** skutečné doručení kódu — první přihlášení zkouší owner.
- **Pracovní schránka:** `runar@therunekeeper.com` (Google Workspace, MX u Googlu) pro testery a kontakt. Podpis DKIM pro Google zatím
  chybí (SPF stačí, DMARC projde) — doporučeno doplnit.
- Odvolává se na: 2026-10-09 (6).
- Affected doc(s): `RUNAR_BACKLOG.md` (Přihlášení bez Gmailu a uzavřený test) — v témže commitu.

## 2026-10-10 (7) — Kontakt pro dotazy k Rúnarovi = runar@therunekeeper.com; schránku třídí Claude, odesílá jen s ownerovým ano

- **Rozhodl:** KUKY 2026-10-10: *„vytvořili jsme pracovní e-mail u Google runar@therunekeeper.com pro komunikaci s testery… jsi schopný
  si tu korespondenci přebírat, až jí bude hodně, a sortovat?“* · *„5. ano, udělej všechno“* · *„je potřeba, aby i u noreply bylo jasně
  viditelné, kam může uživatel poslat dotaz!“* **Provedl:** CODE-tune.
- **Co:** nápověda (karta „Questions & feedback“ a FAQ u nefunkčního kódu, EN i IS) → `runar@therunekeeper.com` (do té doby
  info@agndofa.is). E-mail s přihlašovacím kódem nese výrazný řádek *„Spurningar? Skrifaðu á runar@therunekeeper.com — ekki svara
  þessum pósti.“* / *„Questions? Write to runar@therunekeeper.com — please do not reply to this email.“* — odesílatel zůstává
  `noreply@`. Stránka soukromí dál `info@agndofa.is` (správce údajů je Agndofa ehf.).
- **Schránka:** Gmail konektor připojený k runar@therunekeeper.com; štítky Testeři · Přihlášení · Chyby · Nápady · Ostatní. Claude třídí,
  shrnuje a píše koncepty odpovědí; **neodešle nic bez ownerova výslovného ano** a filtr založí jen s ním. Postup → memory
  `schranka-runar-gmail` (aby nevisel na paměti session, §30).
- **Ověřeno:** nápověda EN i IS v prohlížeči; IS řádku v e-mailu korpusem („ekki svara þessum“ 95, „svara þessum pósti“ 213).
  Šablonu v Supabase musí owner vložit znovu (zdroj `supabase/templates/prihlaseni-kod.html`).
- Odvolává se na: 2026-10-10 (6).

## 2026-10-10 (8) — Jazyk komunikace: veřejně i pro adminy jen IS a EN, česky jen owner ↔ Claude; hlídá smoke ㉹

- **Rozhodl:** KUKY 2026-10-10: *„komunikace všude veřejně a pro adminy bude IS a EN. Jen já a ty komunikujeme česky. Štítky musí
  být EN, jelikož to je náš společný jazyk se Sigrún. Zapiš, vytvoř kontrolu, cokoliv, ale tohle už nechci řešit.“* **Provedl:** CODE-tune.
- **Co:** pravidlo `CLAUDE.md` §31 + kontrola smoke ㉹ (`scripts/verify_jazyk_ui.js`: UI_TEXT, stránky v2/, jejich JS, edge funkce,
  šablony e-mailů). Při zavedení našla: admin záložky shrine (prohlížeč čtení, VOICE) celé česky · popisek inspekce větve stromu
  natvrdo česky („pořadí run“ → UI_TEXT `tree_insp_rank`) · dvě hlášky v konzoli a logu (claude-proxy, strom — ta druhá česky bez
  diakritiky) · dva kořeny jmen v `runar-names.js`, které šly modelu do promptu rozboru jména (Óðinn „zuřivost, básnické vytržení“ →
  „æði, andagift“; Zdeněk „slov. (ze Zdislav)“ → „slav. (af Zdislav)“). Vše přeloženo; claude-proxy nasazen (v79, stažená verze = repo).
- **Rozhodnuto podle pravidla, bez ptaní:** štítek verze promptu (`RUNAR_PROMPT_VERSION`) vidí admin u čtení →
  od příští verze anglicky. Dnešní `v5.08-bez-elementu` má v kontrole výjimku (s ním se od rána ukládají čtení; přejmenovat = rozdělit
  čtení téže verze do dvou skupin); s příští verzí výjimka zmizí, mrtvou kontrola shodí. Interní klíče (spread `KRIZ` v DB, sáček
  `'vyznam'`) zůstávají — admin u spreadu vidí jeho jméno přes `spreadLabel`.
- **Co kontrola neumí:** českou větu bez háčků, bez slova ze seznamu a s jediným krátkým slovem (při zavedení minula „HLAS“,
  „S poznámkou“, „2 z 4“ a „ulozit se nepodarilo“ — našly je lidský průchod a smoke ㉵; slova a 4. síto jsou teď v ní). Data v DB
  ani Gmail nevidí.
- **Opravuje 2026-10-10 (7):** štítky schránky runar@therunekeeper.com nejsou české, ale **Testers · Login · Bugs · Ideas · Other**
  (přejmenováno v Gmailu); koncepty odpovědí v IS a EN.
- Affected doc(s): `CLAUDE.md` §31 · memory `schranka-runar-gmail`.
- Odvolává se na: 2026-10-10 (7).

## 2026-10-10 (9) — Automatická denní záloha databáze na Google Drive Rúnara; zatím Supabase Free, před produkcí Pro
- **Rozhodl:** KUKY 2026-10-10 *„začneme dělat automaticky… zatím free. Před produkcí supabase pro… google drive… runar@therunekeeper.com“*.
  **Provedl:** CODE-read.
- **Proč:** `supabase backups list` vrátil prázdný seznam (Free nezálohuje, PITR vypnuté) — deníky, kredity a profily neměly žádnou kopii
  (`RUNAR_BACKLOG.md` „Zálohy / DR“, kontrola architektury bod 16). PITR za 100 $ měsíčně owner nechce; denní zálohy Supabase Pro (v ceně,
  7 dní) přijdou s přechodem na Pro před produkcí.
- **Co:** `scripts/utils/zaloha_db.js` — všechny tabulky public + `auth.users` (id, e-mail, časy) + schéma jako JSON přes `supabase db query`
  (bez Dockeru), 7z AES-256 se šifrovanými názvy, heslo v `~/.claude/runar-zaloha-heslo.txt` (mimo repo i Drive), ověření archivu, statické
  audio jen při změně. Lokálně `~/runar-eval/zaloha-db/archiv` + kopie na `H:/My Drive/Runar-zalohy` (Drive pro počítač, účet
  runar@therunekeeper.com). Naplánovaná úloha Windows „Runar - zaloha databaze“ denně 3:30 (po zapnutí doběhne zmeškaná).
- **Ověřeno:** obnova ze zálohy (564 čtení, 4 profily, 15 politik, 13 funkcí, 176 sloupců), špatné heslo odmítnuto; běh z plánovače
  výsledek 0, soubory na Drive. Past nalezená cestou: Supabase CLI vrací JSON jen s proměnnou `AI_AGENT` (Claude Code ji nastavuje,
  plánovač ne) — skript si ji nastaví sám.
- **Hranice:** běží jen když je počítač ownera zapnutý a Drive pro počítač přihlášený; obnova do živé DB nanečisto nevyzkoušena (jen
  rozbalení a kontrola dat). Heslo si owner musí uložit i jinam — bez něj jsou zálohy k ničemu.
- Affected doc(s): `RUNAR_BACKLOG.md` (C „Zálohy / DR“) — v témže commitu.

## 2026-10-10 (10) — Přihlašovací kód má tolik číslic, kolik pošle Supabase (dnes 8); appka bere 6–10

- **Proč:** owner 2026-10-10 po opravě SMTP (host měl překlep `smtp-replay`, ověřeno DNS) dostal kód `5339…` s **osmi** číslicemi.
  Appka přitom měla pole `maxlength="6"` a kontrolu `code.length !== 6` → osmimístný kód by uřízla a odmítla. Doklad v DB:
  `auth.users.recovery_sent_at` 13:31:11, `last_sign_in_at` beze změny (11:11). **Provedl:** CODE-tune.
- **Co:** pole a kontrola berou 6–10 číslic (rozsah nastavení „Email OTP Length“ v Supabase); texty počet číslic neuvádějí
  (EN „you will get a code by email“, IS „þú færð kóða í tölvupósti“ — „kóða í tölvupósti“ v korpusu 10×).
- **Opravuje:** 2026-10-10 (6) a 2026-10-09 (6) psaly „šestimístný kód“ — délku určuje Supabase, ne appka.
- Affected doc(s): `supabase/templates/prihlaseni-kod.html` (hlavička).
- Odvolává se na: 2026-10-10 (6).

## 2026-10-10 (11) — Appka startuje islandsky; e-mail s přihlašovacím kódem přijde v jazyce appky

- **Rozhodl:** KUKY 2026-10-10: *„nastavit mutaci apky primárně na IS, jako první!“* · *„e-mail přijde uživateli podle jeho mutace
  v apce! půjde to udělat?“* · ke dvěma řádkům „Questions?“ pod sebou v e-mailu: *„tohle je matoucí!“* **Provedl:** CODE-tune.
- **Co:** (1) `APP.default_lang` = `'is'` (do té doby `'en'`); anglicky mluvící si jazyk přepne v menu (☰ → LANGUAGE → EN).
  (2) Účet mladší 10 minut přebírá jazyk, ve kterém se člověk přihlásil — sloupec `user_profiles.lang` má v DB výchozí `'en'`
  a bez toho by nového islandského testera po prvním přihlášení přepnul do angličtiny. (3) Jazyk účtu se zrcadlí do
  `user_metadata.lang` z jediného místa (`_ulozJazykUctu`, runar-app.js) — šablona Supabase vidí jen user_metadata, naše
  tabulky ne; nový účet ho má už od `signInWithOtp` (`data.lang`). (4) Šablona e-mailu: `en` → jen anglicky, jiný jazyk →
  jen islandsky, jazyk neznámý (starší účet, Google) → oba, každý se svým řádkem „kam s dotazem“.
- **Hranice:** existující účet, který přepne jazyk až odhlášený, dostane kód v jazyce svého posledního přihlášení (Supabase
  u existujícího účtu data z požadavku nepřevezme). Předmět e-mailu zůstává dvojjazyčný. Šablonu musí owner vložit do Supabase
  (Magic Link i Confirm signup) — do té doby chodí dvojjazyčná.
- **Ověřeno:** náhled bez uložené volby → IS, přepínač IS svítí; kontrola kódu: 6, 8 i 10 číslic jde na server, 5 a 11 appka
  odmítne; smoke 61/61. Šablonu (Go) lokálně ověřit nejde — ověří ji první e-maily po vložení (EN, IS, účet bez jazyka).
- Affected doc(s): `supabase/templates/prihlaseni-kod.html` (zdroj šablony, hlavička).
- Odvolává se na: 2026-10-10 (10).

## 2026-10-10 (12) — Jeden přehrávač v celé appce; jezdec je svislá čárka uprostřed stopy

- **Rozhodl:** KUKY 2026-10-10: *„kolečko posuvníku není vycentrované, ale říkám si, že uděláme svislou čáru velikosti kuličky přesně
  uprostřed té čáry zvukové stopy. Přehrávač je na více místech. Měl by se používat jen jeden typ.“* **Provedl:** CODE-tune.
- **Co:** hlas čtení, kolekce run i deník staví přehrávač jednou funkcí (`_makeCapPlayer` + `_capWire/_capReset/_capStop`,
  runar-app.js); hlas čtení má prefix `cap`. Do té doby měl hlas čtení vlastní kód (statický HTML + `capToggle/capSeek/capMute`) —
  jiná ikona pauzy, zlatý průběh ve stopě a tlačítko ztlumení jen u čtení. **Ztlumení odpadlo** (jeden typ = stejné ovládání všude;
  v telefonu se hlasitost ovládá tlačítky). Jezdec = čárka 3×16 px; stopu kreslí `::-webkit-slider-runnable-track` /
  `::-moz-range-track`, input je 20 px vysoký kvůli prstu.
- **Proč kulička nebyla na středu:** WebKit neměl stopu výslovně danou, odsazení −5,5 px se počítalo od jiného boxu → kulička 2,7 px
  nad středem (změřeno při 10× zvětšení). Po opravě rozdíl pod desetinu pixelu.
- **Ověřeno v náhledu se skutečnou nahrávkou:** přehrání, pauza tlačítkem, posun na 50 % (9,94 s z 19,88 s), konec → návrat na začátek,
  zastavení → přehrávač prázdný. Posuvník růstu stromu (`#tree-seek`) nese tutéž třídu, takže má taky čárku.
- Odvolává se na: —

## 2026-10-10 (13) — Druhý kód do minuty: appka řekne „kód je na cestě, nový za minutu“, ne „moc pokusů“

- **Proč:** owner žádal o kód podruhé do minuty a appka ukázala „Of margar tilraunir“ — vypadalo to, že islandský e-mail nefunguje
  (KUKY: *„IS nefunguje“* → *„asi jsem byl moc rychlý“*). Supabase v tu chvíli vrací 429 `over_email_send_rate_limit` se zprávou
  „For security purposes, you can only request this after N seconds“ (ověřeno požadavkem 17:40:28). Pravidlo „jeden kód za minutu“
  je v Supabase → SMTP → Minimum interval per user (60 s); hodinový limit e-mailů projektu je 30 a nebyl to on. **Provedl:** CODE-tune.
- **Co:** `_authMsg` (runar-auth.js) tenhle případ pozná podle zprávy a ukáže `auth_code_wait`: EN „Your code is on its way. You can ask
  for a new one after a minute.“ · IS „Kóðinn er á leiðinni. Nýjan kóða má biðja um eftir mínútu.“ (korpus: „er á leiðinni“ 14448,
  „nýjan kóða“ 15, „má biðja um“ 76, „eftir mínútu“ 189). Ostatní 429 dál „moc pokusů“.
- **Ověřeno:** v náhledu čtyři tvary chyby × dva jazyky — minuta, hodinový limit, chyba odeslání, adresa mimo seznam — každá dostane svou hlášku.
- Odvolává se na: 2026-10-10 (11).

## 2026-10-10 (14) — Po přechodu na kód: shrine jen přes Google, nápověda a texty bez „magic link“

- **Proč:** nález CODE-read (kontrola architektury): šablona e-mailu posílá jen kód, shrine ale čekal na odkaz a pole na kód neměl →
  přihlášení e-mailem do shrine nefungovalo; nápověda a výchozí text v appce slibovaly odkaz. **Provedl:** CODE-tune.
- **Co:** (1) shrine: e-mail pryč, zůstává Google — oba admini ho mají (auth.identities: kuk… email+google, inf… google); druhý
  přihlašovací dialog (`#auth-modal`, `sendMagicLink`) nic neotevíralo, smazán. (2) nápověda EN/IS: kód místo odkazu; pryč i nepravdivé
  „e-mail je jediné, co uchováváme / čtení vidíte jen vy“ (uchováváme i čtení a údaje z formuláře — zásady soukromí, okno souhlasu).
  (3) reader: výchozí podtitulek přihlášení = UI_TEXT; tlačítko při návratu z Google přes UI_TEXT (IS „AUGNABLIK…“, do té doby natvrdo
  „SIGNING IN…“). (4) IS „Ekkert lykilorð þarf“ (korpus 0×) → „Það þarf ekkert lykilorð“ („það þarf ekkert“ 4383×). (5) `weekly_drip`
  z TIER_LIMITS pryč — mrtvé od modelu B (2026-06-12), nic ho nečetlo.
- **Hranice:** admin bez účtu Google se do shrine nedostane — dnes žádný není; kdyby přibyl, pole na kód jako v readeru.
- **Zbývá (BACKLOG, kontrola architektury část 1 bod 3):** boční panel návštěvníka slibuje čtení zdarma bez účtu — nové znění čeká na ownera.
- Odvolává se na: 2026-10-10 (11).

## 2026-10-10 (15) — Strom: „dóm“ zamítnut; místo něj jen spodní větve o 1/3 delší, rovnoměrně nahoru, zrcadlově kořeny (nanečisto)

- **Rozhodl:** KUKY 2026-10-10 k nanečisto „dómu“ (konce hlavních větví dotažené na kruh + vějíř podle výšky na kmeni): *„chybí tomu úplně všechno.
  je to zrůda! mně stačí jen prodloužit o trochu spodní větve … takže ne. není to dobré a žádná oprava tvého návrhu to nezlepší. jen třeba o 1/3
  prodluž spodní větve, ale to zvětšení musí jít postupně nahoru. rovnoměrně … zrcadlově to platí i pro kořeny.“* Předlohy stromu života ukázal
  owner předtím (koruna v půloblouku, nízké větve nejdelší). **Provedl:** CODE-tree, jen nanečisto.
- **Zamítnuto (nevracet):** konce větví na kruh se středem u paty kmene; vějíř úhlů podle pořadí výšky; obojí mění strom celý a kořeny nechalo
  drobné. Patch `docs/archive/tree/2026-10-10_nanecisto_dom.patch` zůstává jen jako historie.
- **Nanečisto teď:** délka hlavní větve × (1 + 1/3 × (1 − t)) podle výšky výstupu na kmeni (nejnižší +1/3, nejvyšší +0, povýšená podle výšky
  odbočky); kořen × (1 + 1/3 × s) podle toho, jak moc míří do strany pod povrchem. Jeho strom: Kenaz 22 % ×1,33 … Dagaz 98 % ×1,00. Patch
  `docs/archive/tree/2026-10-10_nanecisto_spodni.patch`; čeká na ownerův pohled.
- Affected doc(s): `RUNAR_BACKLOG.md` (dóm zamítnut, nová položka „spodní větve o 1/3“) — v témže commitu.

## 2026-10-10 (16) — Návštěvník: jedna výzva v jednom stylu; po tahu napřímo „čtení je pro Rune Seekery“ a cesta do Safn rúna

- **Proč:** KUKY 2026-10-10 (prošel appku jako návštěvník): *„runa thurisaz bez jakékoliv zprávy o tom, že nemůžu udělat jako visitor
  žádné čtení. mělo by tam být přesměrování na rune collection … obě dvě sekce musí být sladěny … deeper reflexion nevím, co tam dělá.
  chce to udělat hlubší kontrolu“*, *„divná runa v okně. ten rámeček je úplně jiný, než co používáme“* a *„dva rámečky become a rune
  seeker asi zbytečné. ale … chci, aby to vizuálně odpovídalo s tím, co už máme“*. **Provedl:** CODE-tune.
- **Co:** (1) Čtyři vzhledy téže výzvy (Spá nahoře · karta po tahu se zlatou září, ᚱ a tučným tlačítkem · Safn rúna s nažloutlým pozadím
  a ᚠ z cizího písma · Lestrar kapitálkami s ᚱ) → jeden: `.tier-notice` horního pruhu ve Spá. (2) Po tahu: karta hned pod runou MÍSTO
  horního pruhu (třída `.host-drawn`, nikdy obě); text napřímo *„As a Visitor, you see which rune came to you. The reading itself is for
  Rune Seekers …“* + tlačítko ◈ RUNES COLLECTION; prázdné „~ DEEPER REFLECTION“ pryč. (3) Tlačítka čtení neslibují: návštěvník má
  DRAW A RUNE / DRAW THIS RUNE (IS DRAGA RÚN / DRAGA ÞESSA RÚN) místo BEGIN THE READING / HEAR RÚNAR SPEAK. (4) Lífsrúnin: pod „Sign in
  to read what this rune carries“ tlačítko k registraci (do té doby slepá ulička). (5) Boční panel, znění schválil owner: *„The Runes
  Collection and your life rune are free. · Readings are for Rune Seekers. · Joining costs nothing.“* — do té doby sliboval první čtení
  zdarma bez účtu. (6) IS „frjáls“ (= svobodný) ve smyslu „zdarma“ → „ókeypis“ na 4 místech; vzor do BAD_PATTERNS (`check-is.py`).
  (7) Safn rúna: „draw one / dragðu eina“ → „choose one / veldu eina“; nápověda už nemíchá pět run kolekce s tahem z pětadvaceti.
- **Nalezeno cestou a opraveno:** přepnutí jazyka po tahu otevřelo návštěvníkovi okno *„SPEAK AGAIN IN ICELANDIC? … uses one credit“*;
  záložka Lífsrúnin se po přepnutí jazyka ani po načtení profilu nepřekreslovala (podmínky znaly jen `'tree'`, životní runa má od
  2026-09-11 vlastní záložku); mrtvý klíč `drawn_lbl` (IS „DREGIN RÚNA“, „rúna“ ve slovníku není).
- **Ověřeno v náhledu** (návštěvník, IS i EN, šířka 1024 i 375 px): po tahu jediný rámeček, horní pruh skrytý; DRAW ANOTHER, START OVER
  i odchod do Safn rúna a zpět ho vrátí; rámeček v Safn rúna = pruh ve Spá (změřeno pozadí, okraj, písmo, barva, tlačítko); IS v korpusu
  (čísla u klíčů v `runar-translations.js` a `runar-config.js`); smoke 62/62.
- **Otázka ownera — výklad životní runy:** návštěvník si ho neudělá; `claude-proxy` bez přihlášení vrací 401 dřív, než zavolá model
  (2026-10-10 curl s `mode: life_rune` → `{"error":"unauthorized"}`). Appka mu proto ukáže jen glyf a výzvu k registraci.
- **Zbývá (BACKLOG, „2026-10-10 — Kontrola návštěvníka: co zbylo“):** runové glyfy písmem v popiscích, brána deníku při chybě načtení,
  §10/§14 drobnosti, otázka na formulář návštěvníka.
- Affected doc(s): `RUNAR_BACKLOG.md` (kontrola architektury část 1 bod 3 hotovo; nová sekce se zbytkem) — v témže commitu.
- Odvolává se na: 2026-10-10 (1).

## 2026-10-10 (17) — Strom: kořeny mají být zrcadlem koruny i ve stavbě (kořen rovně dolů, mělčí); délka větví nesouvisí se stářím; pokus „patra 4 / 3 / 2“ nanečisto

- **Rozhodl:** KUKY 2026-10-10 k nanečisto „spodní o 1/3“ (15): *„u kořenů. měly by být zrcadlo stromu. nevidím třeba vůbec kořen, který jde přímo [dolů] …
  kořeny budou vypadat jinak i tím, co budou formovat, nepůjdou tak do hloubky, ale alespoň tohle by tam už mohlo být“*; ke stáří větví: *„máš pravdu.
  neodpovídá to stáří.“* (spodní větve na jeho stromě nevznikly první: Spearman výška × pořadí vzniku −0,28; první tři větve ze zakládajících Noren
  jsou ve 48, 63 a 98 % kmene, Uruz 25 % přišla až s 24. čtením). Pak: *„nejsem si jistý, že tak jak to máme teď udělané je správně. zkusíme
  experiment … spodní větev bude mít až 4 vedlejší větve, nad ní až 3, nad ní až 2 … až budeme mít všech 25 použitých. spodní nejširší … nebude to
  sedět elementama … jde mi teď o vizuální, jen to poskládej tak, aby to sedělo.“* **Provedl:** CODE-tree, jen nanečisto.
- **Směr:** kořeny = zrcadlo koruny i ve stavbě — hlavní kořen ramene míří pod týmž úhlem od svislice dolů, vedlejší kořeny tam, kde vedlejší větve,
  vůdčí větev má kořen rovně dolů; kořeny mělčí než koruna a „budou vypadat jinak“. Délka větve se stářím neřídí (stáří nese tloušťka, F5 2026-08-07).
- **Pokus nanečisto** (patch `docs/archive/tree/2026-10-10_nanecisto_patra.patch`): 25 větví (ramena + povýšené) přeskládáno na 3 patra po dvou +
  vůdčí: rameno + 4 / + 3 / + 2 vedlejší (2 × (5 + 4 + 3) + 1 = 25); strana z dat (oblast), patro podle průměrné zóny čtení, rameno patra = větev
  s nejvíc čteními; délky ramen ×1,33 / ×1,17 / ×1,0; vedlejší střídavě nahoru / dolů; kořeny stlačené do hloubky na 55 %. Cestou: prameny
  ležely v kmeni podle pořadí a ramena se křížila (dráha teď podle strany a patra, spodní patro hned u středu); pramen spodního ramene se 4
  vedlejšími byl 1,9× tlustší a kmen vypadal jako lyra, ověřeno i v labu v prohlížeči (zesílení matky vedlejšími jen čtvrtinou). Kmen užší než
  dnes (7 pramenů místo 14; do opravy 2026-10-10 tu stálo 17 = počet ramen i s výstupy bez pramene); živel a zóna o místě větve nerozhodují. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny: zrcadlo i ve stavbě), `RUNAR_BACKLOG.md` (nová položka) — v témže commitu.

## 2026-10-10 (18) — Runy v popiscích a oknech jako naše glyfy; návštěvník rovnou k tahu runy (bez formuláře)

- **Proč:** KUKY 2026-10-10 k otázkám 11 a 12: *„11. nahradit našimi glyfy. 12. rovnou tah runy bez hlasu…“*. Runy v popiscích
  („ᚠ DRAW YOUR RUNE“, „ᚲ LET THE RUNES DECIDE“, „ᚢ HEAR RÚNAR SPEAK“, redeem) a v oknech (ᛏ souhlas testera, ᚾ smazání účtu) byly znak
  písma — Cormorant runy nemá, prohlížeč půjčoval cizí písmo, týž „divný“ tvar jako v okně Safn rúna (§5). Formulář (jméno, oslovení,
  zamčené volby) návštěvníkovi nic nedal. **Provedl:** CODE-tune.
- **Co:** (1) `setRuneText` (runar-utils.js): popisek, jehož text v UI_TEXT začíná runou (kromě značky ᚱ), kreslí runu jako naši holou
  linku; viewBox oříznutý na inkoust runy (`_runeInkBox`), takže je každá runa stejně vysoká; barva = barva textu (v šedém tlačítku
  hlasu šedá). Okna přes `data-rune-glyph`. Stránka soukromí: ᛜ písmem → značka ᚱ jako v nápovědě (stránka runy nenačítá). Smoke ㉻
  (`verify_rune_glyphs.js`) hlídá obě plochy; shrine zatím mimo (BACKLOG). (2) Návštěvník: formulář pryč, rovnou mřížka tahu
  (`_syncVisitorDraw`); START OVER i návrat do záložky = mřížka; po přihlášení se formulář vrátí (byl-li už tah, začne se znovu). Norny
  skryté i při čerstvém načtení (do té doby je návštěvník viděl, dokud nepřepnul záložku). `begin_btn_visitor` z (16) zrušen.
- **Ověřeno v náhledu** (IS i EN): velká písmena 8 px, runa 8,2–9,1 px, střed ±0,3 px, barva = text ve všech čtyřech popiscích; okna
  se SVG; stavy návštěvníka (start, tah, START OVER, další tah, záložka zpět, EN, simulované přihlášení u mřížky i po tahu); smoke 63/63.
  Kontrola ㉻ na verzi před opravou našla 18 míst, na opravené 0.
- **Nerozhodnuto — čeká na ownera:** zbytek bodu 12, čtení pro návštěvníka bez registrace (jen text; hlas a Ask jako teaser). Vrací
  rozhodnutí 2026-08-02 „Fáze 1“ (anonym dostával přes proxy libovolný prompt bez omezení — „nechci to mít děravé, zavřeme to“), proto
  podle §26 jen očištěně: návrh variant ve zprávě a v BACKLOGu.
- Affected doc(s): `RUNAR_BACKLOG.md` (sekce „Kontrola návštěvníka: co zbylo“: body 1 a 5 hotové, shrine, toast odhlášení, čtení
  návštěvníka) — v témže commitu.
- Odvolává se na: 2026-10-10 (16), 2026-08-02 „Fáze 1 security“.

## 2026-10-10 (19) — Vráceno, co rozbil commit 2a3f03b: Norny návštěvník zase vidí, Rúnarova fotka se po návratu do Spá vrací

- **Proč:** KUKY 2026-10-10 po nasazení 2a3f03b: *„proč jsi smazal NORN? … kde je Rúnarova fotka? … vracíš, co jsi zkurvil“*.
  **Provedl:** CODE-tune.
- **Co:** (1) Norny vidí každý, i návštěvník — jako ostatní spready; klepnutí na čtení mu řekne, ať se přihlásí (`readRune`).
  `_syncNornsGate` je do té doby nepřihlášenému skrýval po přepnutí záložky a 2a3f03b je skryl i při čerstvém načtení. **Bod (18)
  „Norny skryté i při čerstvém načtení“ tím neplatí.** (2) Rúnarova fotka (hero) se po návratu do záložky Spá vrací i návštěvníkovi:
  jeho mřížka je úvodní obrazovka, ne rozdělané čtení (`showAppTab`, `data-host`).
- **Chyba postupu:** Norny jsem skryl podle komentáře v kódu, bez otázky na ownera a bez porovnání s tím, co návštěvník do té doby
  viděl. Stavy po přepnutí záložky jsem kontroloval jen u prvků, které jsem měnil — fotku nad nimi ne.
- **Ověřeno v náhledu:** fotka i Norny při načtení, po návratu z Lífsrúnin, Lestrar a Safn rúna, po tahu, Start over a dalším tahu.
- Affected doc(s): — (oprava kódu; neplatný bod v (18) opravuje tento záznam)
- Odvolává se na: 2026-10-10 (18).

## 2026-10-10 (20) — Základ produkce se nesmí odebrat: pravidlo CLAUDE.md §32 a kontrola ve skutečném prohlížeči (smoke ㉼)

- **Rozhodl:** KUKY 2026-10-10 po commitu 2a3f03b (návštěvníkovi zmizely Norny a po návratu do Spá Rúnarova fotka): *„nikdy do produkce
  nebudeš sahat tak, že z ní odstraníš to, co je její základ!!! nikdy! tohle si budeš kontrolovat!“* **Provedl:** CODE-tune.
- **Co:** (1) CLAUDE.md §32 — základ = Rúnarova fotka, záložky, všech pět výkladů, 25 run v tahu i v Safn rúna; změna toho, co uživatel
  vidí, se porovnává celou obrazovkou před a po; co ze základu zmizí, je chyba. (2) `scripts/verify_zaklad_produkce.js` (smoke ㉼):
  Chrome/Edge bez okna přes DevTools protokol (vestavěný WebSocket, bez balíčků), appka z pracovního stromu jako návštěvník
  i simulovaný přihlášený, 9 stavů (načtení, návrat z každé záložky, Start over, další tah, jazyk, přihlášený). Seznam základu
  vlastní ten skript.
- **Ověřeno:** na opraveném stromu OK (15 s), smoke 64/64; na commitu 2a3f03b FAIL s 10 vadami — Norny ve všech stavech, fotka po
  návratu z Lífsrúnin, Lestrar i Safn rúna (přesně co owner našel). Samotest v každém běhu: kontrola sama skryje Norny a fotku a musí
  to poznat.
- **Hranice:** neumí skutečné přihlášení, mobilní rozložení, hlas ani čtení přes proxy; nová část základu = owner ji označí, přibude do
  seznamu ve skriptu.
- Affected doc(s): `CLAUDE.md` (§32) — v témže commitu.
- Odvolává se na: 2026-10-10 (19).

## 2026-10-10 (21) — Strom: kořeny = skoro kopie koruny (stejná šířka, mělčí, bez mezery uprostřed); pokus „2 × (4+4+3) + 3 vrchol“ nanečisto

- **Rozhodl:** KUKY 2026-10-10 k pokusu 4 / 3 / 2 z (17): *„změň na 4+4+3+3“*, na dotaz (strom má jen 25 větví) vybral „4 ramena střídavě + zbytek
  nahoru“ a upřesnil *„2x(4+4+3)+3 vrchol“*. Ke kořenům: *„kořeny jsi udělal ještě hůř, než byly. co ta čára uprostřed a nic kolem ní? … normálně je
  rozprostři, žádná mezera kolem prostřední!! má to být skoro kopie koruny, jen nepůjde tak hluboko! šířka bude stejná jako koruna.“* **Provedl:** CODE-tree,
  jen nanečisto.
- **Směr (nahrazuje kořenovou část (17)):** kořeny = skoro kopie koruny pod zemí — tatáž ramena, vedlejší větve i větvičky, stejně široké jako koruna,
  jen mělčí. ✖ **Nevracet:** kořeny po jednom na rameno pod týmž úhlem + osamělý kůlový kořen uprostřed (pokus z (17)) — *„čára uprostřed a nic kolem“*.
  Do 2026-10-10 v `RUNAR_TREE.md` §2 stálo „zrcadlo ve VELIKOSTI/mohutnosti, ne aby dole vypadalo stejně jako nahoře“ — přepsáno.
- **Pokus nanečisto** (patch `docs/archive/tree/2026-10-10_nanecisto_ramena.patch`; pokus 4 / 3 / 2 zůstává jako historie v `…_patra.patch`): 25 větví →
  6 ramen střídavě vlevo a vpravo, každé ve své výšce (26–76 % kmene); na každé straně rameno + 3, rameno + 3, rameno + 2 vedlejší (2 × (4+4+3) = 22),
  vrchol = vůdčí větev + 2 vedlejší (větve s nejvyšší zónou čtení). Délky ramen ×1,33 → ×1,0 odspodu. Kořeny: každý tah koruny zrcadlený pod zem,
  x beze změny (šířka = koruna), hloubka = výška nad zemí × 0,5 (kmen pod nejnižším ramenem × 0,2), mírné vlnění, ať to není přesná kopie;
  ověřeno v labu v prohlížeči. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny), `RUNAR_BACKLOG.md` (položka pokusu) — v témže commitu.

## 2026-10-10 (22) — Balíčky kreditů: Starter 5 · Seeker 10 · Walker 20 · Wanderer 30 · Elder 50, ceny z 2026-06-03

- **Kdo / proč:** KUKY na otázku CODE-read (kontrola architektury, nápověda × `RUNAR_PRICING.md` se rozcházely v cenách i počtu
  balíčků): *„starter 5, seeker 10, walker 20, wanderer 30, Elder 50. Master se tím stává Elder. jinak platí ceny 3.6.“*
- **Rozhodnuto:** pět balíčků, jména výš; ceny = tabulka z 2026-06-03 (`RUNAR_PRICING.md` „Credit Packages“), jen přejmenované
  (dřívější Elder 30 = dnešní Wanderer, Master 50 = Elder). Starší tabulka v `v2/runar-help.html` (od 2026-05-20: Elder 50 = 11.900 kr,
  Wanderer 20 = 5.050 kr, ceny v €) neplatí.
- **⚠️ Kritický pohled (§21):** „Walker“ a „Wanderer“ jsou zároveň části jmen tarifů (`TIERS.*.label`) — balíček Wanderer (30 kreditů)
  a tarif s „Wanderer“ v názvu jsou různé věci; v UI je drž od sebe (u balíčku vždy počet kreditů). Ceny v € nápověda měla, rozhodnutí
  je nemá → € sloupec v nápovědě pryč, dokud owner € ceny neurčí (nedomýšlet, §23).
- **Affected doc(s):** `RUNAR_PRICING.md` (tabulka balíčků) — v témže commitu; `v2/runar-help.html` (tabulka) → CODE-tune
  (`RUNAR_BACKLOG.md` část 17).

## 2026-10-10 (23) — Strom: kořeny se nepředělávají — každý pramen má svůj kořen s vlastním designem, mění se jen směr; „kopie koruny“ ✖ (opravuje (21))

- **Rozhodl:** KUKY 2026-10-10 ke kořenům jako kopii koruny z (21): *„ty nemáš měnit, jak se dělají kořeny, podělal jsi to. vrať to zpět. kořeny mají
  svůj design … změnil jsi to bez ohledu na to, že máš jen měnit směr kořenů, ne to, jak jsou dělány. každý pramen má svůj kořen a s tím kořenem se dá
  pohnout, ale nepředělává se. kroutí se, ohýbá se.“* **Provedl:** CODE-tree, nanečisto.
- **Platí:** kořen = vlastní kořen pramene (`buildRootFor`: runa pramene, jeho větvičky, zrcadlené odbočky F10, tloušťka). Smí se natočit; kroutí
  se a ohýbá podle své stavby. Délka, ohyb, vlnění, tloušťka ani počet se v pokusech nemění. Rozložení kořenů má zrcadlit korunu (rozprostřené,
  bez mezery kolem prostředního, mělčí) — jen směrem.
- ✖ **Nevracet:** (21) „každý tah koruny zrcadlený pod zem“ — nahradil stavbu kořenů (patch `…_ramena.patch` jen jako historie); (17) pokus se
  stlačením do hloubky, přidanými vedlejšími kořeny, narovnaným kůlovým kořenem a menším ohybem — taky změna stavby.
- **Pokus teď** (patch `docs/archive/tree/2026-10-10_nanecisto_ramena_koreny.patch`): koruna jako v (21), 2 × (4+4+3) + 3; kořeny původní, jen směr —
  vůdčí dolů, na každé straně kořen nejnižšího ramene 52°, dalšího 34°, nejvyššího 17° od svislice. Změřeno na jeho stromě: kořeny 71 % šířky koruny
  (dnes 63 %), hloubka 39 % výšky koruny (dnes 39 %), kořínků nad zemí 3 z 64 (dnes 1 ze 125); kořenů je 7 (prameny), dnes 14 (do opravy 2026-10-10 tu stálo 17 = počet ramen, ne pramenů). Se směrem 60°
  stejná šířka a 5 kořínků nad zemí. Na plnou šířku koruny by musely být kořeny delší — to už je změna kořene, čeká na ownera.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny), `RUNAR_BACKLOG.md` (položka pokusu) — v témže commitu.

## 2026-10-10 (24) — Jména balíčků kreditů = jména účtů; islandsky taky (Leitandi, Vegfarandi, Ferðalangur)

- **Rozhodl:** KUKY 2026-10-10 na otázku CODE-tune k islandským jménům balíčků: *„walker máme i jména účtu, proto jsem to udělal tak, že
  to jsou i jména credity plus elder. takže IS walker máš! je to stejné jako IS účet Walker. dodělej to.“* **Provedl:** CODE-tune.
- **Co:** `CARD_PACKS` (runar-config.js) — balíček Seeker / Walker / Wanderer odkazuje na účet (`tier`) a jméno bere z `TIERS`: anglicky
  bez „Rune“ (Seeker, Walker, Wanderer), islandsky celé `label_is` (Leitandi, Vegfarandi, Ferðalangur). Jméno účtu je tak jediné místo
  i pro balíček. Starter a Elder účet nemají — jméno jen anglické, i v IS. Nápověda skládá tabulku přes `cardPackName`.
- **Ověřeno v náhledu:** tabulka EN „Starter · Seeker · Walker · Wanderer · Elder“, IS „Starter · Leitandi · Vegfarandi · Ferðalangur ·
  Elder“, ceny z (22).
- Affected doc(s): — (`RUNAR_PRICING.md` odkazuje na config, nic neopisuje)
- Odvolává se na: 2026-10-10 (22).

## 2026-10-10 (25) — Balíčky Starter a Elder islandsky: Byrjandi a Öldungur

- **Rozhodl:** KUKY 2026-10-10 k (24), kde Starter a Elder zůstaly v IS anglicky: *„nezůstanou v EN, ale budou IS!“* Jména vybral
  CODE-tune (owner je nedal): osoby jako jména účtů (Leitandi, Vegfarandi, Ferðalangur), řada = cesta Byrjandi → Leitandi → Vegfarandi
  → Ferðalangur → Öldungur. Slovník (nútímamálsorðabók): byrjandi [n m] „námskeið fyrir byrjendur“, öldungur [n m] „hvíthærðum
  öldungi“; korpus byrjandi 3625×, öldungur 554×. Stará „Eldri“ z nápovědy (do 2026-10-10) = přídavné jméno „starší“, ne jméno.
- **Co:** `CARD_PACKS` — Starter `name_is: 'Byrjandi'`, Elder `name_is: 'Öldungur'`; `cardPackName` je v IS vrací. Ověřeno v nápovědě.
- **Bod (24) „Starter a Elder jen anglicky“ tím neplatí.**
- Affected doc(s): — (jména jsou jen v configu)
- Odvolává se na: 2026-10-10 (24), (22).

## 2026-10-10 (26) — Strom: každá větev má svůj kořen, i vedlejší a vrchol (nanečisto); kořen vedlejší vyrůstá z kořene matky jako zrcadlo odbočky

- **Rozhodl:** KUKY 2026-10-10 k pokusu s původními kořeny jen natočenými (23): *„lepší, ale kořenů je málo.. každý pramen na větve a to by cca
  mělo být vidět v kořenech. zatím vidím pořád něco jiného.“* Kánon (memory `tree-roots-rebuild`, KUKY): *„1 pramen = 1 runa = větev nahoru + kořen
  dolů (kořen = zrcadlo větve). Max 25.“* **Provedl:** CODE-tree, jen nanečisto.
- **Směr:** kořen má každá větev, ne jen ramena s pramenem v kmeni — **mění rozhodnutí KROK 5 (2026-10-03) v části kořenů** („povýšená větev už
  vlastní pramen ani kořen nemá“; pramen v kmeni dál nemá). Kořen vedlejší větve má stejnou stavbu jako každý kořen (`buildRootFor`: její runa,
  praxe a náběh, větvičky, ohyb; velikost `gradStrandW` jako kořen graduanta ve verzi B 2026-09-29) a vyrůstá z kořene matky ve stejném místě, kde
  se větev v koruně odštěpuje, natočený zrcadlově k její odbočce (nejvýš 63° od svislice — vodorovnější se svým ohybem vylezl nad zem).
- **Změřeno na jeho stromě** (patch `docs/archive/tree/2026-10-10_nanecisto_ramena_koreny.patch`): 25 kořenů (7 hlavních + 18 vedlejších), šířka
  79 % koruny (jen hlavní 71 %, dnes 63 %), hloubka 40 % výšky koruny (dnes 39 %). Nad zem lezou 3 větvičky Berkanina kořene až 72 px — totéž
  dělá Berkana i dnes (42 px), tvar její runy → `RUNAR_BACKLOG.md`. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny), `RUNAR_BACKLOG.md` (položka pokusu + Berkanin kořen) — v témže commitu.

## 2026-10-10 (27) — Strom: kořen nejde nahoru do koruny — co by vylezlo nad zem nebo se vracelo k povrchu, se natočí hlouběji (jen směr, nanečisto)

- **Rozhodl:** KUKY 2026-10-10 k pokusu s kořenem pro každou větev (26): *„měly by jít trochu do hloubky. ty, co jdou nahoru do koruny.“*
  **Provedl:** CODE-tree, jen nanečisto.
- **Pravidlo:** když kořen nebo jeho větvička vyleze nad zem, nebo se koncem vrací k povrchu (do 15 px pod zemí a stoupá), natočí se celý kořen
  o 30 % blíž ke svislici dolů a postaví se znovu (nejvýš 8×). Mění se jen směr (DECISIONS (23)): runa, délka, ohyb i větvičky zůstávají.
- **Změřeno na jeho stromě** (patch `docs/archive/tree/2026-10-10_nanecisto_ramena_koreny.patch`): natočeny 2 kořeny ze 25 — Perthin o jeden krok,
  Berkanin o sedm (její větvičky rostou vzhůru); větviček nad zemí 3 → 0 (dnes v labu 1); šířka kořenů 79 → 69 procent koruny, hloubka beze
  změny (40 procent výšky koruny). Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny), `RUNAR_BACKLOG.md` (položka pokusu, Berkanin kořen) — v témže commitu.

## 2026-10-10 (28) — Strom: kořen se ohýbá a prodlužuje, nikdy neruší ani neotáčí celý; co leze nahoru do koruny, se u povrchu ohne dolů (nanečisto; opravuje (27))

- **Rozhodl:** KUKY 2026-10-10 k pokusu (27): *„ty jsi ty kořeny zrušil místo toho, abys je ohnul dolů!!! nechápeš, co ti říkám!!! že máš ohýbat,
  prodlužovat, ale neničit!!!“* **Provedl:** CODE-tree, jen nanečisto.
- **Platí (vedle (23)):** kořen se smí ohnout a prodloužit; nikdy se neruší, neodebírá ani neotáčí celý. Část kořene nebo větvičky, která by šla nad
  zem, se u povrchu plynule ohne dolů — stejně daleko, jen pod zem (tvar i délka zůstávají). Délka: × (1 + 0,4 × sinus úhlu od svislice dolů) —
  kořen mířící do strany je delší, svislý beze změny.
- ✖ **Nevracet:** (27) natočení celého kořene ke svislici, dokud nepřestane lézt nahoru — Berkanin kořen se otočil o sedm kroků skoro svisle,
  pravá strana přišla o šířku (79 → 69 procent koruny) a pro ownera kořeny „zmizely“.
- **Změřeno na jeho stromě** (patch `docs/archive/tree/2026-10-10_nanecisto_ramena_koreny.patch`): 25 kořenů, šířka 103 procent koruny (prodloužení
  0,4; při 0,7 už 120, při 1,0 138), hloubka 48 procent výšky koruny (předtím 40), nad zemí 0 větviček. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny), `RUNAR_BACKLOG.md` (položka pokusu, Berkanin kořen) — v témže commitu.

## 2026-10-10 (29) — Islandský počet podle číslovky (21 = jednotné číslo) a štítek deníku „síðustu {n}“

- **Rozhodl:** CODE-tune — islandská gramatika je 🔒 (externě ukotvená), §2: IS se opravuje ověřeně, neodkládá. Podnět: BACKLOG
  „Kontrola návštěvníka“, položka za bodem 3 (počet v deníku pro 1 čtení).
- **Co:** `vn()` dává islandsky jednotné číslo po každé číslovce končící na 1 kromě 11 („1 / 21 / 31 / 101 spá“, „21 lestur“); do té
  doby jen pro 1, takže „21 spár“. Deník: počet všech čtení (Standard) = `vn('reading')` („1 lestur“, „5 lestrar“ / „1 reading“,
  „5 readings“), posledních pár (ostatní) = „síðustu {n}“ / „last {n}“; jedno čtení vždy „1 lestur“ / „1 reading“. Dřív „1 lestrar“,
  „1 readings“ a islandský štítek posledních čtení jako kalk z „last N“ (teď v check-is.py BAD_PATTERNS).
- **Doklad (Risamálheild, `is-vazba.py --freq`):** „og einn dagur“ 278 × „og einn dagar“ 0; starý štítek 2 výskyty × „síðustu fimm“
  13 235; „einn lestur“ 15, „tveir lestrar“ 3. Číslice korpus nevede, proto rozepsané číslovky.
- **Ověřeno:** v prohlížeči deník pro 1, 2, 5, 11, 21 čtení × Standard / Rune Seeker × EN / IS a `vn('cast')` pro 1, 11, 21, 31, 111;
  smoke 65/65.
- Affected doc(s): — (texty bydlí v UI_TEXT a VOCAB)

## 2026-10-10 (30) — Strom: platí pokus s kořenem pro každou větev (26) — bez prodloužení a ohnutí z (28)

- **Rozhodl:** KUKY 2026-10-10 po porovnání (26) a (28) vedle sebe: *„radši tu předešlou verzi.“* **Provedl:** CODE-tree, nanečisto.
- **Platí:** pokus (26) — 25 kořenů původní stavby, hlavní natočené, vedlejší z kořene matky; patch `docs/archive/tree/2026-10-10_nanecisto_ramena_koreny.patch`
  vrácen na tuto verzi. Prodloužení kořenů podle úhlu (× 1 + 0,4 × sinus) a ohnutí u povrchu z (28) se nepoužívají. Pravidlo z (28) „kořen se smí
  ohnout a prodloužit, nikdy se neruší ani neotáčí celý“ platí dál; tři větvičky Berkanina kořene nad zemí zůstávají (`RUNAR_BACKLOG.md`).
- Affected doc(s): `RUNAR_BACKLOG.md` (položka pokusu) — v témže commitu.

## 2026-10-10 (31) — Návštěvník zase s formulářem: 2a3f03b vrácen celý (opravuje (18), bod „rovnou k tahu“)

- **Rozhodl:** KUKY. Po 2a3f03b napsal *„neopravuješ dvě věci, vracíš, co jsi zkurvil“* — CODE-tune ale v (19) opravil jen Norny a fotku
  a návštěvníka nechal bez formuláře. Ve 21:55 se snímkem návštěvníka bez formuláře vedle přihlášeného s formulářem: *„znova se vracíme
  k tomu, co jsi rozjebal a nenapravil“*.
- **Co:** návštěvník má zase formulář jako před 2a3f03b (jméno, oslovení, zamčené volby, tlačítko „DRAW A RUNE“ / „DRAGA RÚN“); pět
  výkladů a 25 run se mu ukážou po něm, jako přihlášenému po „BEGIN THE READING“. Zůstává z (19): Norny pro všechny; zůstává text
  tlačítka tahu podle stavu (`_speakBtnKey`).
- **Ověřeno:** snímek návštěvníka shodný se stavem před 2a3f03b; cesta formulář → tah → výzva k registraci → Safn rúna a zpět →
  Start over (fotka i formulář zpět); smoke ㉼ hlídá i tah návštěvníka (11 stavů).
- **Neplatí:** (18) „návštěvník rovnou k tahu runy (bez formuláře)“.
- Affected doc(s): `RUNAR_BACKLOG.md` („Kontrola návštěvníka“ bod 5) — v témže commitu.

## 2026-10-10 (32) — Písma hostujeme u nás; zálohy na Google Drive do zásad (teď), s Hetznerem jen v EHP

- **Kdo / proč:** KUKY na otázky CODE-read (kontrola architektury část 33 — slib „data zůstávají v EHP“): *„2. ano, hostuj u nás.
  3. teď a, s hetznerem b. tohle se bude měnit, až předplatíme buď supabase, nebo hetzner.“*
- **(a) Písma:** Cinzel + Cormorant Garamond (licence OFL 1.1, texty `v2/fonts/OFL-*.txt`) leží v `v2/fonts/` (sady latin + latin-ext —
  EN/IS, þ ð æ ö jsou v latin), `v2/fonts/fonts.css` je čte; reader, nápověda, soukromí i shrine odkazují na něj místo
  `fonts.googleapis.com`, `sw.js` je má v precache. Do té doby prohlížeč každého návštěvníka posílal Googlu svou IP a zásady Google
  nejmenovaly (LG München I, 2022-01-20). **Ověřeno v prohlížeči:** 0 požadavků na Google ve všech 4 stránkách, načtené 4 řezy, islandské
  znaky pokryté. **Provedl:** CODE-read.
- **(b) Zálohy:** šifrovaná denní záloha DB na Google Drive (DECISIONS 2026-10-10 (9)) jde **teď do zásad** jako zpracovatel a věta
  „What we store stays in the EEA“ se upraví (text EN + IS píše CODE-tune). **S přechodem na Hetzner** zálohy jen v EHP (Storage Box,
  Německo) a kopie na Drive se vypne. Mezera vznikla rozhodnutím (9), které zásady neřešilo.
- **Platí, dokud se nepředplatí Supabase Pro nebo Hetzner** — pak se zálohy i jejich místo přehodnotí (owner).
- Affected doc(s): `RUNAR_BACKLOG.md` část 33 (odškrtnuto v témže commitu); `RUNAR_PRIVACY.md` + `v2/runar-privacy.html` (b) → CODE-tune.

## 2026-10-10 (33) — supabase-js hostujeme u nás (v2/vendor), ne z cdn.jsdelivr.net

- **Kdo / proč:** KUKY na otázku CODE-read (kontrola architektury část 34): *„4. ano, hostuj u nás.“* Knihovna se v readeru i shrine
  načítala z jsDelivr — stejně jako dřív písma od Googlu (32) dostával cizí server IP každého návštěvníka a zásady ho nejmenují;
  navíc bez jsDelivr appka nenaběhla a SW knihovnu nepředukládal.
- **Co:** tentýž soubor 2.117.3 (otisk SRI beze změny, ověřeno bajtově) leží ve `v2/vendor/supabase.min.js`, obě stránky ho načítají
  se stejným `integrity`, `sw.js` ho má v precache. Povýšení verze: `node scripts/utils/supabase_js_pin.js <verze> --zapsat`
  (stáhne k nám, přepíše otisk i značku verze v obou stránkách; ověřeno, že se stejnou verzí nic nezmění).
- **Ověřeno v prohlížeči:** 0 požadavků na jsDelivr v readeru i shrine, `supabase.createClient` k dispozici, klient vznikl, appka
  volá Supabase API; jediné 404 = registrace SW na produkční cestě `/Runar-admin/` (lokálně neexistuje, i před změnou).
- **Provedl:** CODE-read. Affected doc(s): `RUNAR_BACKLOG.md` část 34 (odškrtnuto v témže commitu).

## 2026-10-10 (34) — Strom: návrh „rameno = strana × zóna, vedlejší = další živly“ — umístění nanečisto (krok 1)

- **Rozhodl:** KUKY 2026-10-10: *„změnili jsme, jak budou hlavní větve a povýšené větve do sebe zapadat. jak to vyřešíme technicky?“* → návrh →
  *„13. ano“*. K čtení bez zařazení: *„už jsme říkali, pokud nemá zařazení, tak bude kolovat jeho umístění. stejně jako kdyby člověk udělal jen čtení runy
  bez area, seeking atd.“* (= lehčí strana, 2026-10-09 (10)/(11)). K kapacitě: *„proč by na něco nemělo zbýt místo?“* **Provedl:** CODE-tree, nanečisto.
- **Návrh:** rameno = strana × zóna (vlevo / vpravo × Urð / Verðandi / Skuld) — založí ho první čtení, které tam patří; vrchol = zakládací Skuld
  a čtení bez strany v Skuld (místo vůdčí větve zůstává střed); ostatní bez strany kolují na lehčí stranu, bez záměru zónu dá svět runy. Vedlejší
  větev = další živel v tom místě, kdo přijde dřív, má ji dřív; kapacita Urð 3, Verðandi 3, Skuld 2, vrchol 2 (2 × (4+4+3) + 3 = 25). Další živel
  už vlastní větev nemá a jeho čtení rostou jako větvičky přímo na rameni — místo má každé čtení. Výška, úhel a délka ramene z jeho místa (levá
  a pravá se v zóně střídají, která níž, dá životní runa a datum), vedlejší na rameni na pevném místě podle pořadí, kořeny jako (26)/(30).
- **Mění (zatím jen nanečisto):** povýšená větev visí na rameni téže strany a zóny, ne na rameni téhož živlu (2026-10-03: „povýšené pořád
  vyrůstají ze svého živlu“); místo živel × zóna × strana a časová smyčka výšek ramen (2026-10-05, 2026-10-10 (4)) nahrazeny pevnými místy.
- **Změřeno na jeho stromě** (patch `docs/archive/tree/2026-10-10_nanecisto_rameno_strana_zona.patch`): 25 větví (6 ramen + vrchol, 18 vedlejších),
  7 pramenů; ze 484 tažení 274 na vedlejší větvi svého živlu, 119 na rameni svého živlu, 91 (19 procent) jako větvičky na rameni jiného živlu.
  Růst 30 → 388 čtení: výšky ramen se nemění (26–76 procent kmene), po 30 čteních už 22 větví. Vrchol zkrácen na délku horních ramen (s 47
  čteními „Skuld bez strany“ vyrostl do vysoké špice). Kontrola ㉳ hlídá stará pravidla — před zapnutím přepsat. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_BACKLOG.md` (nová položka) — v témže commitu; `RUNAR_TREE.md` §3/§4 až se zapnutím.

## 2026-10-10 (35) — Stránka soukromí vyjmenuje všechny ukládané údaje; data admin účtů nejsou nález (rok narození zůstává)

- **Kdo / proč:** KUKY na otázky CODE-read (kontrola architektury část 35 — veřejná tabulka údajů × sloupce DB): *„4. ano. 5. nechat,
  jsou to admin účty. už to někam zapiš, tohle upřesňuju asi po desáté.“*
- **(a) Tabulka údajů** na stránce soukromí (`v2/runar-privacy.html`, EN + IS) dostane řádky pro to, co appka ukládá a tabulka dosud
  neuváděla: oslovení (Hann/Hún/Hán), severské jméno a rozbor jména, uložené texty (čtení životní runy, rozbor), počet hlasových čtení
  za měsíc, volby soukromí a testera. Text píše CODE-tune.
- **(b) Rok narození 3 starých účtů zůstává** — jsou to admin účty (owner a jeho testovací). **Obecně: data admin účtů nejsou nález
  o soukromí uživatelů** a ownerovi se jako otázka nepředkládají; nález se týká kódu a slibů (co appka uloží novému uživateli).
  Pravidlo → memory `admin-ucty-nejsou-nalez`. (Do té doby to nebylo zapsané nikde, proto se otázka opakovala.)
- Affected doc(s): `RUNAR_PRIVACY.md` (poznámka u roku narození), `RUNAR_BACKLOG.md` část 35 — v témže commitu; `v2/runar-privacy.html` → CODE-tune.

## 2026-10-10 (36) — Zálohy databáze se drží 30 dní; zásady to říkají (EN i IS)

- **Rozhodl:** KUKY 2026-10-10 na otázku CODE-tune: *„7. ano, 30 dní“*. Podnět: při psaní zásad (32 b) se ukázalo, že
  `scripts/utils/zaloha_db.js` archivy nemazal — data smazaného účtu (e-mail, čtení) by v zálohách zůstala natrvalo, zatímco zásady
  slibují „Delete your account… Everything goes“.
- **Co:** skript po úspěšné nové záloze smaže archivy DB (`runar-db-RRRR-MM-DD.7z`, datum z názvu) starší než 30 dní — lokálně i na
  Google Drive; archiv ze dne D zmizí v den D+30. Audio archivy (bez osobních údajů, jen při změně) zůstávají. Zásady: u Google
  „Each copy is deleted after 30 days; Google may keep a deleted copy in its trash for up to 30 more days“ (IS „Hverju afriti er eytt
  eftir 30 daga…“), u výmazu „Everything goes — from our encrypted backups within 30 days“.
- **Ověřeno:** samotest `node scripts/utils/zaloha_db.js --test-lhuta` (skutečná funkce na dočasných složkách: 30denní pryč, 29denní
  a dnešní zůstávají, audio a cizí soubory nikdy); stránka zásad v EN i IS. Koš Google Drive maže po 30 dnech
  (support.google.com/drive/answer/2375102); že tam končí i smazání přes Drive pro počítač, dokumentace výslovně neříká — proto „may“.
- **Hranice:** maže se s denní zálohou; když je počítač vypnutý, smaže se při příštím běhu. Islandština čeká na Yfirlestur (nedostupný).
- Affected doc(s): `RUNAR_PRIVACY.md` (bod 5), `RUNAR_BACKLOG.md` část 33 — v témže commitu.

## 2026-10-10 (37) — Návštěvník po tahu vidí u runy popis jejího tvaru ze Safn rúna

- **Rozhodl:** KUKY 2026-10-10: *„můžeme pro visitora po tažení runy bez textu přidat vedle runy text popisu tvaru runy, co máme v rune
  collection“* (snímek kolekce jako vzor vzhledu).
- **Co:** v pruhu s taženou runou (po „DRAW THIS RUNE“) je u návštěvníka kámen vlevo a vpravo jméno runy a pod ním popis tvaru —
  text z `UI_TEXT.coll_shape` (týž jako v kolekci, jedno místo), vzhled `.coll-detail-shape`. Kreslí ho `_paintReadingHeader`, takže po
  přepnutí jazyka přijde v novém jazyce. Přihlášený popis nevidí (dostane čtení).
- **Ověřeno v prohlížeči:** počítač i mobil, EN i IS (Perth/Perþ); styl popisu změřený shodně s kolekcí (Cormorant kurzíva 14,72 px,
  řádkování 27,23 px, `--muted`); přepnutí jazyka po tahu; přihlášený bez popisu; ㉼ OK, smoke 66/66.
- Affected doc(s): —

## 2026-10-10 (38) — Strom (lab): ZAPNUTO — rameno = strana × zóna, vedlejší = další živly; smoke ㉳ přepsán

- **Rozhodl:** KUKY 2026-10-10 po obrázcích návrhu (34): *„8. ano, přepiš ㉳ a zapni to v labu.“* **Provedl:** CODE-tree, LAB (aplikace beze změny).
- **Co je v labu** (`build_crown_composer.py`, funkce `slotAssign` místo `stableAssign`; `stableAssign` jen pro semínko): rameno = strana × zóna,
  vrchol = zakládací Skuld + Skuld bez strany, bez strany jinak koluje na lehčí stranu; vedlejší = další živel v místě (kdo dřív přijde),
  kapacita Urð 3 · Verðandi 3 · Skuld 2 · vrchol 2, další živel jako větvičky na rameni; výška, úhel a délka ramene z jeho místa (levá
  a pravá se v zóně střídají), vedlejší na pevném místě podél ramene střídavě nahoru / dolů, kořen pro každou větev (DECISIONS (26), (30)).
- **Cestou opraveno (proti návrhu):** vedlejší na vrcholu rostly obě vpravo (data strana 0) → kreslená strana střídavě; vedlejší s mnoha
  čteními byla krátká a její větvičky rostly 3–4 px od sebe → délka aspoň 0,8 × své praxe (F5); větvičky zespodu skoro vodorovné vedlejší
  se hned stočily nahoru (všechny navrchu) → vedlejší otočená dolů zvedá špičku jen 0,35 × (ona i její větvičky).
- **Smoke ㉳ přepsán:** (d) nejvýš 7 pramenů · (g) každé tažení na rameni své strany a zóny, na vedlejší jen svého živlu, na rameni jiného
  živlu jen při plné kapacitě · (n) „držet místo živel × zóna“ pryč · nové (o) rameno téhož místa v čase ve stejné výšce, (p) kapacita,
  (q) kořen každé vedlejší. Mutační test: posun výšek, kapacita 4 i vedlejší cizího živlu — všechny tři chyceny. Celý smoke 66/66.
- **Mění:** 2026-10-03 („povýšené vyrůstají ze svého živlu“, KROK 5 pramen = místo živel × zóna), 2026-10-05 (12) (místo = živel × pásmo × strana),
  2026-10-10 (4) (držet místo), časovou smyčku výšek a úhlů ramen (výsledky pro ramena nahrazuje místo; smyčka dál běží pro zónu stromu).
- **Otevřené (KUKY týž den):** *„strom by neměl zůstávat úplně statický … měli jsme tam ty věci, kdy seeking … tvarovalo větve … mělo by to platit
  i pro hlavní větve … je to živý organismus, který se mění a tvaruje“* → návrh ownerovi, `RUNAR_BACKLOG.md`. Posuvníky, které teď ramena
  neovlivní (tíha, natočení za oblastí, čas čtení → výška, max ramen), čekají na to rozhodnutí.
- Affected doc(s): `RUNAR_TREE.md` §3 · `RUNAR_TREE_MAP.md` §0, §3, §5, §9, §10, §12, §13 · `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-10 (39) — Islandskou gramatiku kontroluje GPT (is-gpt-check.py); Yfirlestur API zaniklo

- **Rozhodl:** KUKY 2026-10-10: *„zjisti příčinu. najdi jiné lepší řešení. GPT dělá dobrou IS.“*
- **Příčina:** `https://yfirlestur.is/correct.api` trvale přesměrovává (HTTP 301) na `malstadur.mideind.is/malfridur` — Miðeind přesunul
  Yfirlestur do placeného produktu Málstaður. Veřejné API Málstaður nemá (jeho stránka: editor zdarma do 400 znaků, předplatné; o API
  nic). `is-grammar-qa.py` dostával HTML místo JSON → vše „NEZKONTROLOVÁNO“. Totéž dnes zapsala jiná CODE-tune session (BACKLOG).
- **Co:** `is-gpt-check.py` (kořen repa) — text(y) jde modelu `gpt-6-sol` (týž, který píše čtení) se zadáním rodilého korektora; vrací
  jen jisté chyby (pád, rod, číslo, shoda, vazba, pravopis, neexistující slovo, kalk) jako JSON. Selže-li API → „NEZKONTROLOVÁNO“, ne
  čisté (§19.2). `is-grammar-qa.py` hned odkáže na náhradu. Idiomy dál `is-vazba.py --freq` (korpus).
- **Obhájeno (§27):** samotest z 10 vět — všechny 4 gramatické chyby, které dnes ležely v produkci, nalezl přesně (rod „ákveðin hlutir“,
  „Fjöldi lestrar“, „nafnlægt“, „1 lestrar“); 5 správných vět z produkce bez falešného nálezu. **Slepé místo doložené:** gramaticky správný
  doslovný idiom („ríður vindinum“, nahlášený rodilou mluvčí) nepoznal → zůstává v samotestu jako vypsané slepé místo, kryje ho korpus.
- **Hned použito:** 18 dnešních nových IS textů → 3 opravy v zásadách (dvojznačné „helst“, „ópersónugreinanlegt“, kalk „mánaðarlegar
  heimildir“), 1 nález ponechán (hlas appky „það sem það ber“); opravy znovu čisté. Celkem 4 volání API.
- **Druhá možnost, neudělaná:** GreynirCorrect (otevřený motor Yfirlesturu) jde spustit lokálně — chtělo by instalaci balíčků (Python 3.13,
  ověřit podporu) a ownerovo ano. Pravidla bez GPT; vhodný jako druhá vrstva.
- Affected doc(s): `CLAUDE.md` §2, `RUNAR_POPISY_RUN.md`, memory `is-done-together-not-for-sigrun`, `read-design-before-voice-work`,
  `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-10 (40) — Pre-push smoke v dočasné čisté kopii pushovaného commitu, ne nad sdíleným stromem

- **Kdo / proč:** KUKY na návrh CODE-read (kontrola architektury část 37): *„3. ano, udělej to.“* Smoke před pushem běžel nad
  SDÍLENÝM pracovním stromem → rozdělaná práce kterékoli session blokovala push všem (2026-10-10 3×: ㉸, ㉣, ㉳ — pokaždé chyba
  v kódu, který se nepushoval) a naopak push mohl projít jen díky necommitnuté opravě, která v pushi nebyla.
- **Co:** `hooks/pre-push.py` vytvoří `git worktree add --detach <tmp> <pushovaný commit>`, pustí smoke tam (kořen přes `RUNAR_ROOT`),
  kopii smaže. Kontroly neverzovaných souborů (`verify_canonical_files.js`, `verify_memory_index.js`) běží navíc nad sdíleným stromem.
  Nejde-li kopie vytvořit, hook pustí smoke postaru a řekne to. **Sdílený strom zůstává jeden** — to NENÍ zamítnutý „worktree pro každou
  session“ (2026-07-19), kopie žije jen po dobu hooku (~40 s celkem).
- **Aby to nebylo jen na oko:** 46 skriptů kontrol mělo cestu k repu natvrdo (v kopii by četly sdílený strom) → `process.env.RUNAR_ROOT ||
  '<cesta>'` (Python `os.environ.get('RUNAR_ROOT', …)`); bez proměnné beze změny. Nový **smoke ㉿** (`verify_runar_root.js`) hlídá, ať se
  pevná cesta nevrátí (výjimka `.git/` a značka `sdileny-strom:ok`). ⑯ hledá negitované soubory i ve sdíleném stromě.
- **Vedlejší nález (opraveno):** `core.autocrlf=true` převáděl při checkoutu `v2/vendor/supabase.min.js` na CRLF → otisk SRI nesedí →
  prohlížeč knihovnu zablokuje → appka nenaběhne. Produkce (GitHub Pages, blob s LF) v pořádku, ale každý čerstvý checkout na Windows
  (i budoucí nasazení z Windows) by byl rozbitý. Nový `.gitattributes`: `v2/vendor/** -text`, `*.woff2 binary`.
- **Ověřeno:** smoke v čisté kopii 66/66; útok obrácenou pákou — chyba podstrčená do kopie (mrtvý klíč UI_TEXT) smoke shodí, sdílený strom
  netknutý; hook od začátku do konce na testovacím commitu (`commit-tree`, nikam nepushnut) — smoke v kopii, kontroly neverzovaných nad
  sdíleným, kopie uklizená. **Provedl:** CODE-read. Affected doc(s): `RUNAR_BACKLOG.md` část 37 (odškrtnuto v témže commitu).

## 2026-10-10 (41) — Strom: živý tvar větví nanečisto — délka podle čtení místa, seeking tvaruje celou větev; souběh hlídat, křížení ne

- **Rozhodl:** KUKY 2026-10-10 k návrhu (38): *„5. mně nejde o to, aby se zvedl konec, ale aby se celá větev tvarovala. 6. ramena se začnou křížit.
  chceš říct, že tohle se doteď nedělo? … řekl jsem, že je to problém? já snad mluvil o překrývání, a to není křížení. takže to vem v potaz.
  7. ano, udělej a) a b) nanečisto.“* **Provedl:** CODE-tree, nanečisto (lab beze změny).
- **Platí:** křížení větví není chyba; chyba je **souběh** (překrytí — jedna větev schová druhou), měří ho `scripts/utils/tree_overlap.js`.
- **a)** délka ramene = praxe jeho MÍSTA (rameno + jeho vedlejší) × patro (dole delší) × náběh mladého pramene; vrchol × 0,75. Dřív medián
  praxe všech ramen → všechna ramena rostla stejně.
- **b)** převažující seeking čtení větve tvaruje CELOU větev (rameno i vedlejší, každou podle jejích čtení): Clarity se po celé délce stáčí
  vzhůru, Reflection dolů, Confirmation se narovná (napůl), Insight se zalomí (loket nahoru, pak zpět). Síla = podíl převažujícího seekingu
  × kolik čtení (mladá větev skoro nic) — strom se s čteními mění. Ohne se páteř větve před větvičkami, takže větvičky i vedlejší jdou s ní;
  vedlejší se řídí skutečným směrem ohnutého ramene (od základního úhlu ramene: souběhy 3 → 8).
- **Změřeno** (patch `docs/archive/tree/2026-10-10_nanecisto_zivy_tvar.patch`): souběhů na jeho stromě 3 (dnes v labu 3); tentýž strom se samým
  Clarity 3, Reflection 5, Confirmation 5 (s plným narovnáním 15, nejdelší 117 px), Insight 3. Jeho seeking je smíšený (převažující podíl
  25–35 procent), proto je tvar na jeho stromě jemný; strom se samým jedním seekingem se liší zřetelně. Čeká na ownerův pohled.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „živý tvar ramen“) — v témže commitu; `RUNAR_TREE.md` §4 až se zapnutím.

## 2026-10-10 (42) — Hlas Rune Seekera: jedno volné čtení = jeden hlas, jednou; další jen s kreditem. `VOICE_MONTHLY_LIMIT` je strop serveru, ne nárok

- **Kdo / proč:** KUKY 2026-10-10 na moji (CODE-read) větu „každý nový účet dostane 5 hlasů měsíčně“: *„pozor na těch 5 hlasů měsíčně…
  je to nastavené na 1 hlas a jen jednou! jedno čtení a jeden hlas! pak je potřeba si koupit kredit. zkontroluj to pořádně, takhle chyba
  už tu byla několikrát, takže někde je stále stará informace!“*
- **Pravidlo (a jak ho kód drží):** nový účet = Rune Seeker s `free_balance = 1` (jedno volné čtení, bez měsíčního obnovení — „model B“,
  komentář `TIER_LIMITS.rune_seeker` v `runar-config.js`) a `credits_balance = 0`. Hlas se v appce nabízí k čtení, které člověk má →
  **jedno čtení, jeden hlas, jednou**. Každé další čtení (a jeho hlas) jen za kredit (Rune Reading Card). Předplatitelé: hlas nejvýš
  `VOICE_MONTHLY_LIMIT` za měsíc. **`VOICE_MONTHLY_LIMIT` (dnes 5) je strop v `elevenlabs-proxy` pro VŠECHNY, ne nárok, který se dá
  Rune Seekerovi slibovat**; víc hlasů bez čtení jde jen ručním požadavkem mimo appku (známé #2b „Proxy Fáze 2“).
- **Kde stála chybná informace (2026-10-10):** výpis tierů v appce (`TIER_FEATURES` klíč `voice`) sliboval Rune Seekerovi „až 5 čtení
  hlasem měsíčně“ — vzniklo dnes z mé předávky (BACKLOG část 17 (c): „strop … plošně všem“), CODE-tune ji převzal; nápověda „up to
  {voice_n} times a month“ bez rozlišení; komentář u návštěvníka v configu („slyší hlas při svém 1 čtení“ — návštěvník čtení od 2026-08-02
  nemá); moje BACKLOG část 38 („per-účet dárky … 5 hlasů/měsíc“). Opraveno: BACKLOG 17 (c) a 38 (CODE-read); appka + nápověda + komentář
  → CODE-tune. Návrh mechanismu (§30): `verify_tier_features.js` ať odmítne u tieru bez `monthly_readings` větu s měsíčním počtem hlasů.
- Affected doc(s): `RUNAR_BACKLOG.md` části 17, 38 — v témže commitu.

## 2026-10-10 (43) — GreynirCorrect u nás (is-greynir.py) s týdenní kontrolou aktualizací; nasazen delete-account v8

- **Rozhodl:** KUKY 2026-10-10: *„GreynirCorrect pomůže nám? co je zdarma je dobré, pokud to funguje“* → *„1. ano, nasaď 2. ano,
  nainstaluj. nastav jeho pravidelnou kontrolu aktualizací!“*; model Icegrams (213 MB, víc než ohlášených 60 MB) zvlášť: *„Ano, stáhni“*.
- **Co (GreynirCorrect):** prostředí `~/runar-eval/greynir-venv` (reynir-correct 4.2.0, reynir 3.9.0, islenska 1.5.0, tokenizer 3.6.4,
  icegrams 2.0.0, z PyPI) + model Icegrams z oficiálního vydání Miðeind na GitHubu (ověřený kontrolním součtem) v `%LOCALAPPDATA%\icegrams`.
  Nástroj `is-greynir.py` (kořen repa) se sám přepne do prostředí; text neodchází ven.
- **Změřeno:** samotest 12/12 — 4 překlepy přesně i s opravou (S004), 2 nerozebrané věty (E001: rod „ákveðin hlutir“, „nafnlægt“), 6
  správných vět z produkce bez nálezu. Nevidí shodu, kde je chybný tvar zároveň platným jiným tvarem („Fjöldi lestrar“, „1 lestrar“),
  a idiomy. **Na našich textech falešné poplachy** (lífsrúnar → lífbrúnar, prófari, lýst → líst, malé „evrópska“, „þar til hún“) —
  vypsané v hlavičce nástroje; nález je podezření, rozhoduje GPT (`is-gpt-check.py`) a korpus (`is-vazba.py --freq`).
- **Aktualizace:** úloha Windows „Runar - GreynirCorrect aktualizace“ každé pondělí 4:30 (spustí se i dodatečně) → `is-greynir.py
  --aktualizace`: nová verze na PyPI → aktualizovat → samotest → když neprojde, vrátit předchozí verze; zápis do
  `~/runar-eval/greynir-venv/aktualizace.log` a stavu. Kdo nástroj spustí, uvidí varování, když kontrola selhala nebo je starší 14 dní.
  **Ověřeno:** tokenizer schválně snížen na 3.6.3 → úloha ho zvedla na 3.6.4 a samotest prošel; běh z Plánovače úloh výsledek 0.
  Vrácení při neprošlém samotestu je přečtené, ne vyzkoušené (chybná verze balíčku k dispozici není).
- **Nasazeno (git nevidí):** `delete-account` verze 8 (mazání e-mailu z `allowed_emails`, 656a739). Před nasazením stažena běžící verze —
  shodná s repem před změnou; po nasazení stažena znovu — shodná s HEAD; `verify_jwt` zůstává vypnuté; bez přihlášení 401.
- Affected doc(s): `CLAUDE.md` §2 (nástroje) — v témže commitu; odvolává se na (39).

## 2026-10-10 (44) — Strom (lab): ZAPNUTO — živý tvar větví (délka podle čtení místa, seeking tvaruje celou větev), silnější než nanečisto

- **Rozhodl:** KUKY 2026-10-10 k nanečisto (41): *„6. ano, zapni a) a b) v labu. asi větší rozdíl tvarování. přijde mi to pořád stejné. ale strom
  sám o sobě vypadá lépe, ještě kořeny doděláme, ale jinak dobrý.“* **Provedl:** CODE-tree, LAB (aplikace beze změny).
- **Co je v labu:** a) délka ramene = praxe jeho místa (rameno + vedlejší) × patro × náběh pramene, vrchol × 0,75; b) převažující seeking čtení
  větve ohne páteř celé větve před větvičkami (Clarity vzhůru, Reflection dolů, Confirmation napůl rovně, Insight lokty), vedlejší od skutečného
  směru ohnutého ramene. **Silněji než nanečisto** (owner: větší rozdíl): síla od podílu 15 procent (plná od 45, dřív od 20 a plná od 70), ohyb
  až 1,0 rad (dřív 0,75), lokty 0,6 rad (dřív 0,45). Souběhů na jeho stromě 3 (jako bez živého tvaru), tentýž strom s jedním seekingem 3–5.
- **Smoke ㉳:** nové (r) — tentýž log se samým Clarity proti Reflection: druhé půlky větví míří výš (0,76 proti −0,10). (m) měří stranu větvičky
  od báze ke špičce, ne z prvních 5 bodů: mladé větvičky na zahnutém konci ramene se tam stočily přes větev, i když jako celek rostly střídavě
  (minulost po 20, Mannaz: v bodě 1 B A B A B, v bodě 4 vše A, v bodě 8 A B A B A — chybu vyvolala už samotná délka a), ne ohyb). Mutace
  „větvičky vždy na jednu stranu“ chycena 178×. Celý smoke 67/67.
- **Zbývá (owner):** kořeny dodělat. Odvolává se na (34), (38), (41).
- Affected doc(s): `RUNAR_TREE.md` §4 (seeking) · `RUNAR_TREE_MAP.md` §5, §7, §8, §12 · `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-10 (45) — Sliby appky srovnány s kódem a zásadami: hlas Rune Seekera podle (42), okno přihlášení a zásady říkají o rozboru čtení

- **Proč:** dvě předávky CODE-read (kontrola „sliby appky × tok kódu“, BACKLOG část 39): (1) výpis tierů a nápověda slibovaly Rune
  Seekerovi „až 5 hlasů měsíčně“ — owner: *„1 hlas a jen jednou! jedno čtení a jeden hlas! pak je potřeba si koupit kredit“* (42);
  (2) okno přihlášení tvrdilo, že ukládáme „jen to, co je potřeba k zapamatování čtení“, a deník sliboval „každé čtení“.
- **Hlas (podle (42), žádné nové rozhodnutí):** věta o hlasu se skládá z nastavení tieru — předplatitel „nejvýš N za měsíc“, Rune Seeker
  „hlas k volnému čtení, s kartou nejvýš N za měsíc“ (strop serveru platí i pro čtení z karty — tvrdit „každé čtení z karty“ by bylo
  nepravdivé od šestého v měsíci). Nápověda totéž: počet hlasů a „bez předplatného jen volné čtení a čtení z karty“. Návštěvník
  `voice_monthly` false (živý hlas nemá od 2026-08-02; nic nepoužíval). Řádek o kartě už nezávisí na hlasu.
- **Zásady (nález při práci):** CODE-read psal, že zásady rozbor kvality čtení uvádějí — platilo to jen pro plán v `RUNAR_PRIVACY.md`.
  Stránka zásad měla v „oprávněném zájmu“ jen ochranu volného čtení a provoz, ačkoli rozbor běží (prohlížeč čtení, evaly) a přepínač
  odhlášení v menu existuje. Doplněno EN + IS podle textu z `RUNAR_PRIVACY.md`: zlepšování kvality, co procházíme (text a zadané údaje),
  kde se odhlásit. Okno přihlášení: „ukládáme tvá čtení a to, co Rúnarovi řekneš, aby si je pamatoval a čtení byla lepší“.
  Deník a nápověda: jen vlastní čtení („pro někoho“ se neukládá).
- **Islandština po cestě (nápověda s5–s6):** tier v 1. pádě po „yfir í“, „upphafins“, „sína eigin myndir“, neexistující „munin“,
  pravopis krónika, kalk „taka lestur“ — opraveno, chybné tvary do `BAD_PATTERNS`. Ověřeno is-greynir + is-gpt-check (1 volání) + korpus.
- **Mechanismus (§30):** `verify_tier_features.js` (6) protlačí nastavení hlasu až do věty a obrací páky (bez hlasu z karty / k volnému
  čtení / bez volného čtení / hlas vypnutý); na původním configu padá 13×. Nápověda: odstavec s počtem hlasů musí nést omezení.
- Affected doc(s): `RUNAR_BACKLOG.md` část 17 (c) a 39 — v témže commitu; `RUNAR_PRIVACY.md` (zásady v appce už rozbor uvádějí) — v témže commitu.

## 2026-10-10 (46) — Náklady GPT korektury islandštiny se zapisují u každého volání; zbytek islandské nápovědy opraven (inneign)

- **Rozhodl:** KUKY 2026-10-10: *„chci aby jsi mapoval kolik přesně stojí oprava IS pomocí GPT.“* Do té doby is-gpt-check.py tokeny
  z odpovědi API zahazoval; hlídač API věděl jen, kdy běžel.
- **Co:** is-gpt-check.py zapíše hned po každé odpovědi API (ještě před čtením obsahu — i nečitelná odpověď byla zaplacená) tokeny do
  `~/runar-eval/is-gpt-check-naklady.jsonl` a na konci běhu vypíše jeho cenu. Cenu počítá výpočet appky (readingCostUsd nad
  MODEL_PRICES), ne vlastní kopie. Souhrn celkem / po dnech / na text: `node scripts/utils/is_gpt_naklady.js`.
- **Změřeno (první 3 zapsaná volání):** 30 textů nápovědy $0.0341 (vstup 1622 tok., výstup 3001, z toho přemýšlení 2230), 16 textů
  $0.0099, 3 texty $0.0029 — celkem $0.0469, asi $0.001 na text; ~70 % výstupu je přemýšlení modelu (reasoning medium).
  **Hranice:** 4 dřívější běhy (2026-10-10 22:59–23:40) usage nezapsaly — cena neznámá, souhrn je vypisuje zvlášť, nedopočítává je.
- **Nápověda po cestě (dokončení (45)):** GPT našel na 30 IS textech 6 vad (např. „HVAÐ FÆR ÞÚ“ místo „FÆRÐ“, „Báðar eru velkomnar“,
  kalky v úvodu a kontaktu, „Agndofa búð“) a GreynirCorrect neznámé „kreditarnir“ — BÍN zná „kredit“ jen ve středním rodě, korpus 0×;
  appka i zásady říkají „inneign“ (9567×) → nápověda sjednocena na inneign, štítek „lesturarkort“ → Rúnakort (VOCAB.card). V appce
  `rs_credits_desc` ještě nesl kalk „frjáls spá“. Chybné tvary do `BAD_PATTERNS`.
- Affected doc(s): `RUNAR_BACKLOG.md` část 39 (zbytek islandské nápovědy) — v témže commitu.

## 2026-10-11 (1) — Pre-push: kontroly „co přibylo“ měří proti tomu, co už má server (RUNAR_BASE)

- **Proč:** `verify_new_duplicates.js` a `verify_fresh_dates.js` srovnávaly pracovní strom s HEAD — u commitnuté práce (= při pushi) prázdný
  rozdíl, kontrola slepá (i před 2026-10-10 (40), ne jeho vinou). Doloženo 2026-10-10: moje commity částí 41/42 přibalily 3× týž odstavec
  do `RUNAR_BACKLOG.md` a nic to nechytilo.
- **Co:** `hooks/pre-push.py` předá `RUNAR_BASE` = sha, kterou má server (u nové větve `merge-base` s `origin/main`); obě kontroly srovnávají
  proti ní, bez proměnné beze změny. Datum záznamu smí při pushi nést i den vzniku pushovaných commitů (commit z 23:59 pushnutý po půlnoci).
- **Ověřeno:** dočasná kopie commitu se zdvojeným odstavcem + základ před ním → hook zablokoval („3×, v základu 1×“); záznam s datem
  2026-10-08 → FAIL, se dnem vzniku commitu → OK; bez proměnné obě kontroly beze změny. **Provedl:** CODE-read.
- Affected doc(s): žádný jiný (mechanika je v hlavičce hooku).

## 2026-10-11 (2) — Strom: kořeny nanečisto — seeking tvaruje kořen, kořeny se proplétají víc, návrat runy kořen prohloubí; Berkanin kořen nechat

- **Rozhodl:** KUKY 2026-10-10 k popisu kořenů (engine, tvar, umístění): *„8. seeking i pro kořeny. kořeny se obecně více proplétají než větve
  v koruně. 9. ok 10. ano. zkusíme 11. asi mi to nevadí. 12. postavit!“* **Provedl:** CODE-tree, nanečisto (lab beze změny).
- **Co nanečisto dělá** (patch `docs/archive/tree/2026-10-11_nanecisto_koreny.patch`), stavba kořene beze změny (2026-10-10 (23)):
  1. **seeking tvaruje celý kořen** jako větev, zrcadlově, touž silou (`seekShapeOf` z čtení větve): Clarity do hloubky (odklon od svislice
     se zmenší až o 65 procent), Reflection do stran u povrchu (přidá ven, k vodorovné se jen blíží), Confirmation se napůl narovná, Insight
     lokty; výběžky kořene jdou s páteří (posunou se a otočí s místem, kde vyrůstají).
  2. **proplétání:** vlnění kořene × 1,6 a spirála 0,25 — obojí engine větví už umí (`wobble`, `spec.twist`).
  3. **návrat runy** (kánon `RUNAR_TREE.md` §2): každé čtení, kde runa kořene padla po vzniku jeho větve, kořen prohloubí — délka až +50
     procent, tloušťka až +25, hlavní kořen až o 35 procent strměji; log(1 + návraty)/log(41), plný účinek po 40 návratech, nic se nevrací zpět.
- **Změřeno na jeho stromě (388 čtení):** šířka kořenů 77 → 95 procent koruny, hloubka 33 → 54 procent výšky koruny (po 30 / 100 / 200 čteních
  hloubka 29 → 32, 32 → 39, 34 → 49); návratů 10–25 na kořen, tj. 65–88 procent účinku. Kořínky nad zemí 3 → 1 (Perthin, 36 px; dnes až 85 px).
  **Souběhy kořenů** (měřeno nově — `tree_overlap.js` bere jen větve s číselným klíčem, kořeny nevidí): dnes 38 (855 px, 113 px na 1000 px
  kořene), nanečisto 39 (1 039 px, 98 px na 1000 px; kořeny jsou o 40 procent delší); protnutí 70 → 89. Samotné proplétání souběhy ubírá
  (106 px na 1000 px) a protnutí přidává (11,1 proti 9,3 na 1000 px).
- **Zahozeno:** první verze seekingu tahala úsek kořene k cílovému úhlu (Clarity svislice, Reflection vodorovná). Kořen, který cíle dosáhl,
  měl přesně tentýž úhel jako soused a běžel s ním souběžně (strom se samým Clarity: 110 px souběhu na 1000 px, verze bez slití 86).
  ✖ **Nevracet tah k cílovému úhlu** — odklon se násobí nebo přidává s měkkou brzdou, pořadí a rozestup kořenů zůstanou.
- **Bod 11 (Berkana):** položka v backlogu zavřena, owner: *„asi mi to nevadí“*. Po zapnutí ramen strana × zóna (2026-10-10 (38)) to dnes
  nejsou větvičky Berkanina kořene, ale Perthina (pramen 2: tři, až 85 px).
- **Čeká:** ownerův pohled; do labu až na jeho slovo. Se zapnutím: `RUNAR_TREE.md` §2 (kořeny jsou živé — postaveno), `RUNAR_TREE_MAP.md` §10
  a kontrola kořenů do smoke ㉳ (seeking, návrat). Odvolává se na (23), (26), (30), (44).
- Affected doc(s): `RUNAR_BACKLOG.md` (Berkanin kořen zavřen; „Kořeny = minulost/základ“ bod b nanečisto) — v témže commitu.

## 2026-10-11 (3) — Strom (lab): ZAPNUTO — kořeny: seeking tvaruje kořen, víc se proplétají, návrat runy kořen prohloubí; zesílení z (2) se neprojevilo

- **Rozhodl:** KUKY 2026-10-11 k nanečisto (2): *„9. ano, zapni v labu 10. ano.“* **Provedl:** CODE-tree, LAB (aplikace beze změny).
- **Co je v labu:** totéž co nanečisto (2) a obrázky — seeking tvaruje celý kořen zrcadlově k větvi (bez slití do jednoho úhlu), vlnění × 1,6
  a spirála 0,25, návrat runy kořen prodlouží (až +50 procent) a hlavní kořen natočí strměji (až o 35 procent); plný účinek po 40 návratech.
  Lab dává na jeho stromě táž čísla jako nanečisto: kořeny 95 procent šířky koruny, hloubka 54 procent výšky koruny, kořínek nad zemí 1.
- **Oprava (2):** „tloušťka až +25“ se neprojevila — engine šířku kořene přepočítá na šířku pramene u země (`rf` v `buildRootFor`); změřeno:
  průměrná tloušťka kořenových tahů 3,25 s návraty i bez nich. Řádek do zapnutého kódu nešel, obrázky schválené ownerem ho tedy neobsahovaly.
  Návrat kořen prodlužuje a stáčí hlouběji, nezesiluje.
- **Smoke ㉳:** (s) tentýž log se samým Clarity proti Reflection — kořeny s Clarity míří v druhé půlce víc dolů (0,53 proti 0,25 po 120 čteních);
  (t) 60 čtení + 30 čtení se zakládací runou Urð proti 30 týmž čtením s jinou runou téhož živlu (stavba stromu stejná) — kořen má v inspekci
  přesně o 30 návratů víc a výběžky 1,22× delší. Mutace: seeking kořenům nepředán → (s) 0,41 proti 0,39; návrat nic neprodlouží → (t) 116 → 116 px;
  návraty se nepočítají → (t) 0 → 0. Každou chytila jen kontrola, která na ni míří.
- **Bod 10** (čtení o minulosti a nitru prohlubují víc): staví se nanečisto, vlastní záznam.
- Affected doc(s): `RUNAR_TREE.md` §2 (kořeny jsou živé; zastaralé „zatím nanečisto“ u (23), (26) a ohnutí z (28), které (30) nechal stranou),
  §4 (seeking) · `RUNAR_TREE_MAP.md` §10, §12 · `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-11 (4) — Strom: kořeny nanečisto — čtení o minulosti a nitru prohlubují kořen víc (nad polovinu návratů); co jednou prohloubila, zůstane

- **Rozhodl:** KUKY 2026-10-11 *„10. ano“* k otázce, jestli k návratům přidat směr z backlogu (2026-07-30): čtení o minulosti (urð, léčení,
  rodina, nitro) živí hloubku kořenů. **Provedl:** CODE-tree, nanečisto (lab beze změny).
- **Co nanečisto dělá** (patch `docs/archive/tree/2026-10-11_nanecisto_koreny_minulost.patch`): návrat runy kořene ve čtení o minulosti (zóna čtení v dolní třetině
  osy urð–skuld: záměr Past nebo pozice urð v rozkladu) nebo o nitru (oblast Healing, Family, Inner Growth) se počítá zvlášť. Je-li takových
  návratů **víc než polovina**, kořen se navíc prodlouží a hlavní kořen stočí strměji: nadbytek nad polovinu × síla návratů × náběh (plný od
  12 návratů, jako u seekingu); délka až +80 procent, směr až o 60 procent blíž svislici, obojí jen v krajním případě (všechny návraty takové).
  Nadbytek je nejvyšší dosažený v čase — když podíl později klesne, kořen se nezkrátí (KUKY: *„ohýbat, prodlužovat, ale neničit“*).
- **Proč práh polovina:** taková čtení má každý zhruba polovinu (3 z 8 oblastí jsou nitro, 1 ze 3 záměrů minulost; jeho strom 55 procent).
  Prostý podíl bez prahu prohloubil kořeny všem: jeho strom šířka kořenů 95 → 106 procent koruny a kořeny s nejmenším a největším podílem
  se prodloužily skoro stejně (1,12× a 1,17×). ✖ Prostý podíl bez prahu.
- **Změřeno:** jeho strom šířka 95 → 100 procent koruny, hloubka 54 → 60; kořeny s podílem 62–69 procent 1,15× delší, s podílem 39–47 procent
  1,04×. Modelové stromy (`scratchpad` logy z 2026-10-09): samá minulost (podíl 83 procent) hloubka 58 → 76, nitro 43 → 60, vyrovnaný 43 → 52,
  svět (36 procent) 56 → 57. Souběh kořenů na jeho stromě 98 → 93 px na 1000 px kořene, na stromě minulosti 85 → 61; kořínek nad zemí dál 1.
- **Čeká:** ownerův pohled; do labu až na jeho slovo. Odvolává se na (2), (3).
- Affected doc(s): `RUNAR_BACKLOG.md` („Kořeny = minulost/základ“) — v témže commitu; `RUNAR_TREE.md` §2, `RUNAR_TREE_MAP.md` §10 a smoke
  až se zapnutím.

## 2026-10-11 (5) — claude-proxy: jedno účtované čtení naráz na účet (zámek); nasazeno a ověřeno živě · cache_control pryč

- **Rozhodl:** owner 2026-10-11 *„9. ok“* (návrh zámku místo rezervace) a *„mám, nasaď“*; SQL `sql/2026-10-11_reading_lock.sql` spustil sám.
- **Proč:** nárok se ověřoval na začátku a kredit strhával až po hotovém čtení, takže souběžné požadavky (rate limit pustí 10/min)
  prošly všechny — víc čtení za jeden kredit nebo jedno volné čtení, předplatitel přes měsíční strop (nález CODE-read (m), BACKLOG část 40).
  Rezervace kreditu na začátku zamítnuta: funkce ukončená platformou po rezervaci by kredit vzala bez čtení. Podle CODE-read je to
  okrajový případ (vypršení se neopakuje, nejhorší běžná cesta ~105 s), ale zámek je jednodušší a slib „chyba nestojí kredit“ drží úplně.
- **Co:** účtované čtení (Rune Seeker volné / z kreditu, předplatitel) vezme zámek na účet PŘED čtením zůstatku, uvolní ho `finally`
  na každé cestě; souběžný požadavek → 429 `reading_in_progress` (klient ho ukáže jako „počkej chvíli“). Zámek vyprší sám za 10 min.
  Rituály a Ask k vlastnímu čtení se neúčtují a zamčené nejsou; admin taky ne. Zůstatek kreditů se po zámku čte znovu. Bez SQL by proxy
  selhala otevřeně (jako dřív). Navíc bez `cache_control` u Claude (nález CODE-read (n): zápis do cache 1,25× bez návratu).
- **Nasazeno (git nevidí):** claude-proxy verze 80. Před nasazením stažená běžící verze = repo před změnou; po nasazení = 4b7fc9e.
- **Ověřeno živě** (testovací Rune Seeker zkukula@gmail.com, ne admin; bez deníku): dva souběžné požadavky → jedno čtení + jedno 429
  `reading_in_progress`, kredit 9 → 8; samostatné čtení hned potom prošlo, 8 → 7; zámků po obou testech 0; v `credit_ledger` přesně dva
  odečty −1 „reading“. **Hranice:** živě neotestováno uvolnění po chybě modelu (402/503) — drží ho `finally`; předplatitel a volné čtení
  jdou toutéž cestou zámku, živě ověřen jen kredit. Typy: přísný režim 0 chyb před i po.
- Affected doc(s): `RUNAR_BACKLOG.md` části 40 a 41 — v témže commitu.

## 2026-10-11 (6) — Hlas testerů 15 za měsíc; bezpečná hladina kvóty ElevenLabs 70 % ve znacích pro veškerý hlas

- **Rozhodl:** KUKY 2026-10-11 (přes CODE-read, BACKLOG část 43): *„máme 5 testerů, tak jim dejme 15 hlasů Rúnara… ale budeme hlídat,
  ať nepřekročíme bezpečnou hladinu, třeba 120 hlasů.“* Výklad CODE-read (ownerovi napsán): každý tester 15 měsíčně, celkový strop
  vynucený serverem. Hlídání ve znacích místo počtu napsal owner CODE-tune 2026-10-11 (bod 3) a odpověděl „mám, nasaď“ bez námitky.
- **Co:** `VOICE_MONTHLY_LIMIT_TESTER = 15` podle příznaku `is_tester` — všichni 4 testeři jsou v DB `rune_seeker`, ne premium, tier by je
  nezachytil; ostatní dál `VOICE_MONTHLY_LIMIT`. Bezpečná hladina `VOICE_SAFE_SHARE = 0.7` počítadla ElevenLabs (jejich
  character_count / character_limit, ne naše evidence — vidí i audio Kolekce a pokusy na webu EL): nad ní elevenlabs-proxy ani
  elevenlabs-static nový hlas nevygenerují. Uživatel uvidí `err_voice_quota` (EN + IS, ověřeno is-greynir + is-gpt-check), admin
  hladinu v záložce VOICE ve shrine. Selže-li dotaz na stav EL, hlas se pustí (osobní strop platí dál). Okno = cyklus ElevenLabs.
- **Proč znaky, ne počet:** 120 hlasů × ~600 zn. ≈ 72 000 ≈ 70 % kvóty (103 807 zn.), jenže hlas Yggdrasilu má ~1 660 zn. — 120 takových
  by kvótu přetáhlo. Změřeno 2026-10-11: v naší evidenci 2 hlasy ve čtení, průměr 487 zn.; poslední snímek EL 13 919 / 103 807.
- **Mechanismus (§30):** smoke ⑨ (`verify_monthly_limits.js`) hlídá shodu config × proxy × static a že se s hodnotami opravdu porovnává.
  Zaútočeno 6 mutacemi (jiný počet testera, jiná hladina ve static, mrtvý strop, vypnuté porovnání v proxy i ve static) — všechny padají;
  první verze kontroly vypnuté porovnání nepoznala (hledala jen výskyt, který stál i ve výpisu do logu), opraveno.
- **Nasazení:** elevenlabs-proxy a elevenlabs-static čekají na ownerovo „nasaď“; klient (hláška, počet ze serveru) jde s commitem.
- Affected doc(s): `RUNAR_BACKLOG.md` část 43 a „Co testerům napsat dopředu“ — v témže commitu.

## 2026-10-11 (7) — Strom (lab): ZAPNUTO — čtení o minulosti a nitru prohlubují kořen víc (nad polovinu návratů) + smoke ㉳ (u)

- **Rozhodl:** KUKY 2026-10-11 k nanečisto (4): *„10. ano, zapni v labu. první dvoje obrázky je dobrá. nevím, co má být ta 4 obrázky pod ní, ale
  to nechci.“* (První obrázek = jeho strom před a po, čtyři pod ním = modelové stromy svět/minulost.) **Provedl:** CODE-tree, LAB (aplikace
  beze změny).
- **Co je v labu:** totéž co nanečisto (4) — je-li víc než polovina návratů kořene ze čtení o minulosti (zóna v dolní třetině: záměr Past nebo
  pozice urð) nebo o nitru (Healing, Family, Inner Growth), kořen se navíc prodlouží a hlavní kořen stočí strměji; nejvyšší dosažené v čase,
  kořen se nezkrátí. Lab dává na jeho stromě táž čísla jako nanečisto: kořeny 100 procent šířky koruny, hloubka 60 procent výšky koruny.
- **Smoke ㉳ (u):** jako (t), ale dvakrát — 30 návratů zakládací runy ze čtení o minulosti a nitru (Past + Healing) a 30 ze čtení o světě
  (Decision + Career), každá dvojice proti týmž čtením s jinou runou téhož živlu. Kořen se u minulosti prodlouží 1,74×, u světa 1,21×; v inspekci
  přesně +30 návratů o minulosti/nitru. Mutace: přídavek z minulosti vypnutý → 1,22× proti 1,22×; návraty o minulosti se nepočítají → 0 → 0.
  Každou chytila jen (u).
- **Otevřené:** „to nechci“ u čtyř modelových stromů — zeptáno, jestli jde o obrázky, nebo o tak hluboké kořeny u člověka, který čte skoro jen
  o minulosti (strom minulosti: hloubka 58 → 76 procent). Odvolává se na (2), (3), (4).
- Affected doc(s): `RUNAR_TREE.md` §2 · `RUNAR_TREE_MAP.md` §10, §12 · `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-11 (8) — Nasazeno: elevenlabs-proxy v35 a elevenlabs-static v14 (hlas testerů 15, bezpečná hladina kvóty)

- **Rozhodl:** owner 2026-10-11 *„8. ano, nasaď“* — k záznamu 2026-10-11 (6).
- **Před nasazením:** stažené běžící verze se od repa před změnou lišily JEN komentáři z 2026-10-09 (hlavička elevenlabs-proxy „anonymous
  is rejected“ / „Auth required“, poznámka „NEPOUŽITO“ u EL_VOICE_ID_IS ve static), které se tehdy nenasadily — funkčně shodné, nic
  v produkci nebylo mimo git. `_shared/voice_usage.ts` shodný s repem.
- **Po nasazení:** obě stažené znovu = HEAD b37beca; `verify_jwt` dál vypnuté.
- **Zbývá ověřit živě:** jeden hlas od testera (owner pustí v appce) — hraje-li, prošel limit testera i dotaz na stav kvóty ElevenLabs.

## 2026-10-11 (9) — Strom: „to nechci“ u čtyř modelových stromů z (7) uzavřeno — nic se nemění

- **Rozhodl:** KUKY 2026-10-11 na upřesňující otázku: *„cože?? bože. neřeš to..“* **Provedl:** CODE-tree.
- **Platí:** bod 10 zůstává v labu, jak je (2026-10-11 (7)); „Otevřené“ v (7) je tímto uzavřené. Modelové stromy ownerovi neposílat
  (memory `modelove-stromy-neposilat`). Znovu se na to neptat.
- Affected doc(s): žádný.

## 2026-10-11 (10) — Strom (lab): kořen u země stejně tlustý jako kmen (oprava mé chyby z 5613d5c) · výchozí délka kořenů 65

- **Rozhodl:** KUKY 2026-10-11: *„délku kořenů upravujeme, snížil jsem ji v labu z 95 na 65. nevím, proč jsi měnil tloušťku napojení na
  kmen. kořeny jsou větší než kmen. nebylo to tak. mají být stejné.“* **Provedl:** CODE-tree, LAB.
- **Příčina:** posuvník „tloušťka napojení na kmen“ změněný nebyl (stojí na 1). Zapnutí ramen 5613d5c (2026-10-10 (38)) zesílilo kmen matky
  s vedlejšími jen o čtvrtinu (jinak kmen jako lyra), ale kořeni nechalo původní zesílení — pramen tak byl těsně pod zemí 1,21–1,40× tlustší
  než nad zemí (jeho strom, všech 7 pramenů, průměr 1,30).
- **Oprava:** kořen matky dostane totéž zesílení jako kmen: u země poměr 1,00 (o pár bodů níž 0,91–0,95, přirozené zúžení kořene),
  sousední body na hranici se liší o 0,4–0,5 procenta — žádný schod. Výchozí `rootsT.length` 95 → 65 podle ownera (kořeny na jeho stromě
  70 procent šířky koruny, hloubka 41 procent). Smoke ㉳ beze změny prošel (poměry v (s), (t), (u) na délce nezávisí).
- Affected doc(s): `RUNAR_TREE_MAP.md` §9 (tloušťka matky) — v témže commitu.

## 2026-10-11 (11) — Kontrola islandštiny: postup stojí jen v CLAUDE.md §2, jinde odkaz; hlídá smoke ㊱

- **Rozhodl:** KUKY 2026-10-11: *„zapsal jsi všude, jak teď funguje IS kontrola?“* → *„proč je těch míst několik? má být jedno. pro
  všechno, to má být jednodušší na opravu po nějaké změně.“*
- **Co bylo:** výčet nástrojů a jejich pořadí stál na víc než sedmi místech — CLAUDE.md, working-style, tři další paměti, hlavičky nástrojů,
  nápovědy skriptů, Prófsteinn. Po zániku Yfirlestur (2026-10-10) se opravila jen část: working-style dál radil mrtvý nástroj
  a „E001 → NATIVE EYE“ (zrušeno 2026-07-18); `audit-is-yfirlestur.py` dál volal mrtvé API; katalog nástrojů (`tools.js`) řadil nové
  nástroje do „ostatní“ a u souborů s CRLF nečetl popis.
- **Co je:** postup (nástroje, pořadí, co který vidí, náklady GPT) stojí JEN v `CLAUDE.md` §2 „Kontrola IS“; všude jinde odkaz bez jmen
  nástrojů, takže po další změně se opravuje jedno místo. Mrtvé nástroje odkazují tamtéž a skončí. Katalog řadí nástroje IS podle
  začátku jména a čte popis i z docstringu a ze souborů s CRLF (122 nástrojů, všechny s popisem).
- **Mechanismus (§30):** smoke ㊱ `verify_is_kontrola_jedno_misto.js` — řádka se dvěma a víc nástroji kontroly IS mimo CLAUDE.md je chyba
  (historie: DECISIONS, EVAL_LOG, BACKLOG, docs/, snapshoty se nehlídají). Při zavedení našla 7 kopií. **Hranice:** hlídá jména našich
  nástrojů na jedné řádce; popis vlastními slovy bez jmen nepozná.
- Affected doc(s): `CLAUDE.md` §2 a §19.2 · memory `working-style`, `is-done-together-not-for-sigrun`, `read-design-before-voice-work`,
  `cowork-handoff-quality-bar`, `verify-agent-claims-about-code` · `RUNAR_POPISY_RUN.md` · `IS_NATIVE_CHECKLIST.md` — v témže commitu.

## 2026-10-11 (12) — Strom: Norny → 3 hlavní kořeny nanečisto — kořeny zakládacích Noren delší a strmější

- **Rozhodl:** KUKY 2026-10-11 *„ok, jdeme na Norny → 3 kořeny“*. **Provedl:** CODE-tree, nanečisto (lab beze změny).
- **Kánon:** `RUNAR_DESIGN.md` „Tři Norny = tři kořeny Yggdrasilu… jedním čtením jsou zasazeny všechny tři“; DECISIONS 2026-07-30 (a) „3 zakládací
  Norny → 3 hlavní kořeny“. Od 2026-10-10 (26) má kořen každá větev (25 kořenů), takže úkol = udělat z kořenů tří zakládacích pramenů HLAVNÍ kořeny.
- **Dnes:** jeho zakládací Norny (Perth urð, Ingwaz verðandi, Dagaz skuld; čtení bez oblasti) mají kořeny do tří směrů (vpravo, vlevo, pod
  vrcholem), ale ničím se neliší — hloubka 215–255 px proti 450 px u kořenů horních ramen, páteř 306–378 px proti 390 u Othily.
- **Nanečisto** (patch `docs/archive/tree/2026-10-11_nanecisto_norny_hlavni_koreny.patch`): kořen pramene s Nornou se prodlouží a hlavní kořen stočí blíž
  svislici — jen prodloužení a ohnutí, stavba kořene beze změny (2026-10-10 (23), (28)), tloušťka u kmene dál = kmen (2026-10-11). Dvě síly:
  n2 = 1,6× delší, směr 0,6× (v patchi): tři kořeny Noren jsou tři nejvýraznější kořeny stromu (tloušťka × délka) a mají nejdelší páteře
  (479–594 px proti nejvýš 390), šířka kořenů 70 → 95 procent koruny; n4 = 1,4×, směr 0,35×: páteře 421–522 px, šířka 81 procent, Dagaz
  výrazností až čtvrtý. Hloubkou nejhlubší nejsou ani v jedné (kořeny horních ramen míří strměji) — hlavní = největší, ne nejhlubší.
- **Otevřené pro ownera:** síla (n2 / n4); zakládací čtení S oblastí dá urð i verðandi na tutéž stranu — tři kořeny pak nejdou do tří směrů
  (jeho strom se to netýká); barva a tvar podle Norny v kánonu nejsou; „všechny tři kořenové runy v jednom čtení → výjimečná událost“
  (`RUNAR_DESIGN.md`) zvlášť, později.
- Affected doc(s): `RUNAR_BACKLOG.md` („Kořeny = minulost/základ“ bod (a)) — v témže commitu.

## 2026-10-11 (13) — Strom (lab): ZAPNUTO — Norny = tři hlavní kořeny (síla n4); strana kořene dál podle ramene + smoke ㉳ (v)

- **Rozhodl:** KUKY 2026-10-11 k nanečisto (12): *„6. n4, zapni v labu 7. ne.“* **Provedl:** CODE-tree, LAB (aplikace beze změny).
- **Co je v labu:** kořen pramene zakládací Norny (urð, verðandi, skuld) se prodlouží 1,4× a hlavní kořen stočí 0,35× blíž svislici; stavba
  kořene beze změny, tloušťka u kmene = kmen. Jeho strom: páteře kořenů Noren 421–522 px proti nejvýš 390 u ostatních ramen, šířka kořenů
  81 procent koruny. Silnější n2 owner nechtěl.
- **Bod 7 „ne“:** tři kořeny se do tří směrů nenutí — kořen jde na stranu svého ramene (zakládací čtení s oblastí dá urð i verðandi na tutéž
  stranu).
- **Smoke ㉳ (v):** po 150 a 300 čteních je páteř kořenů Noren v průměru aspoň 1,12× delší než medián ostatních ramen (s Nornami 1,20–1,82,
  bez nich 0,87–1,24 podle logu). Mutace „Norny bez prodloužení“ chycena na dvou ze tří logů (4 porušení), nic jiného nespadlo.
- **Zbývá:** „všechny tři kořenové runy v jednom čtení → výjimečná událost“ (`RUNAR_DESIGN.md`), port do aplikace.
- Affected doc(s): `RUNAR_TREE.md` §2 · `RUNAR_TREE_MAP.md` §10, §12 · `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-11 (14) — Edge funkce na pevné supabase-js 2.117.3 (npm:) a redeem-code vrací kód, když se kredity nepřipíšou; nasazeno

- **Rozhodl:** owner 2026-10-11 *„7. a 8. připrav a pak nasaď“* (nálezy CODE-read, BACKLOG kolo 2 / 9).
- **redeem-code (2e5f217):** kód se označí jako použitý a kredity se připisují až potom. Když `add_credits` selhal, zaplacená karta
  propadla (kód spotřebovaný, kredity žádné, další pokus „already used“). Teď se při chybě označení vrátí (jen tomuhle uživateli, CAS
  na `used_by`) a jde to zkusit znovu. Jedna SQL funkce pro obojí by byla čistší, ale chtěla by migraci ownerem — kompenzace stačí.
- **Připnutí (584c9f2):** všech 10 funkcí bralo plovoucí `https://esm.sh/@supabase/supabase-js@2` — každé nasazení jiná knihovna, cizí CDN
  v cestě. Teď `npm:@supabase/supabase-js@2.117.3` (= klient `v2/vendor/`, DECISIONS 2026-10-10 (33); npm latest). Smoke ㊳
  (`verify_edge_imports.js`) odmítne import bez přesné verze (zkoušeno: vrácené `@2` padá).
- **Nasazeno (git nevidí):** claude-proxy v81, delete-account v9, elevenlabs-proxy v36, elevenlabs-static v15, list-readings v11,
  list-reports v4, redeem-code v11, reset-tree v5, voice-usage v3. `tree-update` nenasazena (v produkci není), `notify-report` knihovnu nemá.
  Před nasazením všech devět stažených = repo před změnou (žádný drift); po nasazení = HEAD 584c9f2.
- **Ověřeno živě:** každá funkce s neplatným přihlášením odpověděla 401 (elevenlabs-static 403) — naběhla, nová knihovna volá přihlášení;
  redeem-code navíc prošel dotazem na rate limit do databáze. **Hranice:** přihlášená cesta (čtení, hlas, admin) živě po tomhle nasazení
  nevyzkoušená; kompenzace v redeem-code živě nevyzkoušená (chybu add_credits nejde vyvolat bez zásahu do DB).
- Affected doc(s): `RUNAR_BACKLOG.md` kolo 2 / 9 — v témže commitu.

## 2026-10-11 (15) — Pravidla CLAUDE.md: přehled podle témat, pět sloučení, rozsah schvalování plánu

- **Rozhodl:** owner 2026-10-11 *„8. ok 9. ok 10. ok“* na návrhy CODE-read z kontroly duplicit v pravidlech (BACKLOG kolo 2 / 10).
- **Přehled podle témat** nahoře v „ABSOLUTNÍ PRAVIDLA“ (jen čísla). Přečíslovat nejde: odkazů na § jsou stovky ve 179 souborech kódu.
- **Sloučeno (obsah přestěhovaný, nic smazané; staré číslo nese jen odkaz):** §8 a §15 → §10 (vše „texty a hodnoty z configu, nikdy natvrdo“) ·
  §3 → §18 bod 6 (zvláštní případ jednoho zdroje) · §22 → §20 (praxe téhož pravidla) · §26 → §21 (obojí „rozhodnutí je směr, ne zámek“) ·
  §27 → §25 B (obojí „napřed se sám vyvrať“). Živých pravidel 32 → 25.
- **Rozsah schvalování plánu:** MEMORY.md a working-style říkaly „NIKDY nezačít bez schváleného plánu“, §16 a `find-a-gap-close-it-now`
  „oprav sám“. Platí: plán schvaluje owner u nových funkcí a změn chování; rozpory, duplikáty, chyby, vlastní kontroly a paměť se opravují
  bez ptaní. Vlastník znění = `memory/working-style.md`.
- Affected doc(s): `CLAUDE.md`, `memory/working-style.md`, `memory/MEMORY.md` — v témže commitu.

## 2026-10-11 (16) — Mapa promptu zrušena a archivována; rozpis ceny promptu zůstal jako výstup nástroje

- **Rozhodl:** KUKY 2026-10-11: *„3. zrušit a archivovat.“* (na návrh CODE-tune po nálezu CODE-read).
- **Proč:** mapa „jak a z čeho Rúnar mluví“ (`docs/runar-prompt-map.html` + publikovaný artifact) byla z větší části ruční kopie toho,
  co dělá kód. Pravidlo z 2026-08-08 („měníš prompt → překresli mapu ve stejném tahu“) se nedodržovalo: publikovaná stála na v4.36,
  repo na v4.15, produkce je na v5.08 a čte GPT-6 sol. Neudržovaná mapa je zdroj nepravdy (§20); ruční překreslení by zastaralo znovu.
- **Co:** novější (publikovaná) verze v4.36 s pruhem „ARCHIVOVÁNO“ → `docs/archive/runar-prompt-map.html`, stará repo kopie zmizela;
  artifact nese týž pruh (verze 22). Pravidlo o překreslování zrušeno. Rozpis ceny promptu po slotech zůstal:
  `node scripts/utils/lint_prompts.js --map` bez cesty ho vypíše jako text z aktuálního kódu.
- Affected doc(s): memory `prompt-map-artifact` + index `MEMORY.md` · `RUNAR_BACKLOG.md` (části 17 a 30) — v témže commitu.

## 2026-10-11 (17) — Pravidla při dotyku: hook ukáže živé znění pravidel, když session poprvé sáhne na soubor

- **Rozhodl:** owner 2026-10-11 *„stále dokola žádná session nekontroluje, jestli to pravidlo existuje, takže si ty pravidla ani na začátku
  nečtou! jak to ošetřit, aby je automaticky četli, jakmile se jich dotknou. já to pořád hlídat nemůžu“* → na plán CODE-read *„pokud to
  nejde udělat ještě lépe? tak ano, udělej to“*.
- **Proč ne jinak:** pravidla jen přiložit (bez zastavení) = úprava proběhne dřív, než je session přečte; malé `CLAUDE.md` v podsložkách
  Claude Code načte sám, ale nic nevynutí a po compactu se nevloží. Dosavadní mapa v SessionStart hooku se tiskla jen na začátku, nic
  nevynutila a obsahovala opsané kusy pravidel a čísla řádků, které zastaraly (mrtvý is-grammar-qa, „BACKLOG ~ř. 251–263“).
- **Jak:** mapa `scripts/utils/pravidla_mapa.json` (jen odkazy: §, nadpis docu, paměť, hlavička kontroly) · PreToolUse hook
  `scripts/utils/pravidla_pri_dotyku.py` (Edit/Write/Bash/PowerShell): první dotyk oblasti v session → jednou zastaví a vypíše živé znění;
  sekce nad 4000 znaků → začátek + rozsah řádků, pustí po Read; CLAUDE.md, `memory/`, `RUNAR_*.md` → zápis až po `uz_vime.js`; po compactu
  znovu. Chyba hooku = projde (nesmí zastavit práci), zapíše se do `~/.claude/pravidla-dotyk/chyby.log`.
- **Hlídá:** smoke ㊴ (`verify_pravidla_mapa.js`): každý odkaz v mapě živý, sloučené § odmítne, samotest hooku 16 stavů. Zkoušeno i rozbitou
  mapou (sloučené §8, §99, chybějící nadpis, mrtvá paměť, cesta bez souboru) → všech 5 vad chyceno.
- **Mez:** Bash vidí jen cíle zápisu v příkazu a obsah spouštěného skriptu ze scratchpadu / `scripts/_patch*.py`; zápis jiným nástrojem bez
  cesty v textu neuvidí.
- **Mimo repo (git nevidí):** zapojení hooku v uživatelském nastavení Claude Code; stará mapa v SessionStart hooku `runar-context.py`
  nahrazena odkazem (záloha `.pred-pravidla-2026-10-11`).
- Affected doc(s): `CLAUDE.md` §30, `memory/MEMORY.md` (rozcestník) — v témže commitu.

## 2026-10-11 (18) — Strom: výjimečné události se skládají z dat, nestaví se po jedné; lab drží „Kořen jako celek“ a inspekce kořene ho ukáže

- **Rozhodl:** KUKY 2026-10-11: *„5. ano … 3. výjimečná událost. výjimečných událostí bude víc, nemusíme je teď stavět, spíš jde o to, abychom
  měli data, z kterých to pak poskládáme. to je to stejné jako čtení pro větev, kterou jsme zkoušeli nedávno.“* **Provedl:** CODE-tree, LAB.
- **Platí:** výjimečné události (z kánonu např. „všechny tři kořenové runy v jednom čtení“, `RUNAR_DESIGN.md`) se nestaví jako samostatné kusy
  enginu. Strom drží data po částech a události se z nich později poskládají ve vrstvě Gathering (`RUNAR_TREE.md` §7, `detectPatterns`).
- **V labu (b7e719f):** kořen nese „Kořen jako celek“ — čtení, ve kterých se jeho runa vrátila po vzniku větve (druh výkladu, oblast, záměr,
  seeking, minulost/nitro), počet návratů, Nornu, seeking a směr; protějšek „Větve jako celku“ (2026-10-09 (14)). Inspekce to vypíše u hlavní
  větve i u kořene; dřív ukazovala zastaralý směr („podle polohy pramene“) a u vedlejší větve „sdílí pramen i kořen matky“ (od 2026-10-10 (26)
  neplatí). Ověřeno v prohlížeči na jeho stromě, konzole bez chyb.
- Affected doc(s): `RUNAR_TREE.md` §7, §8 · `RUNAR_BACKLOG.md` („Kořeny = minulost/základ“ bod (a), „Katalog speciálních motivů“) — v témže commitu.

## 2026-10-11 (19) — Start session vypíše otevřené úkoly „Pro CODE-…“ z backlogu (SessionStart hook)

- **Rozhodl:** KUKY 2026-10-11 *„6. ano“* — po otázce *„nedali ti ostatní session něco, co je potřeba opravit?“* (CODE-read mi nechala dva
  dokumenty stromu, owner se musel ptát). **Provedl:** CODE-tree (uživatelský soubor mimo repo, git změnu nevidí — proto tenhle záznam).
- **Co:** `~/.claude/runar-context.py` přidá oddíl „ÚKOLY OD OSTATNÍCH SESSION“: otevřené položky backlogu, které adresátem „Pro CODE-tune |
  tree | read“ začínají, po lanes, číslo řádku a začátek textu. Hotové = ✅, `[x]` nebo přeškrtnuté „~~Pro CODE-…~~“ — kdo úkol udělá, takhle
  ho označí. Text úkolů se neopisuje, bydlí v backlogu. První verze chytala i odkaz „Pro CODE-tree“ uprostřed textu → adresát jen na začátku
  položky. Záloha hooku: `runar-context.py.pred-ukoly-2026-10-11`.
- Affected doc(s): žádný.

## 2026-10-11 (20) — Nápověda: pět vět, které slibovaly něco jiného, než appka dělá, srovnáno s appkou a se zásadami

- **Rozhodl:** CODE-tune podle §20 („při sporu vyhrává produkce“), úkol BACKLOG (o) z kontroly CODE-read (část 42). Bod 5 byl v BACKLOGu
  označen jako ownerova volba („větu ubrat, nebo upozornění postavit“) — ubrán je jen nepravdivý slib; upozornění na nový měsíc
  appka nemá a postavit ho zůstává na ownerovi (pak se věta vrátí).
- **Proč:** nápověda tvrdila pět věcí, které appka nedělá: položka v menu „+ Gift Card“ / „+ Gjafakort“ (appka ukazuje
  `'+ ' + vl('card')`), filtr deníku „podle času“ (filtry jsou runa, oblast, jazyk), data „jen v Evropě“ a „všechno smazáno hned“
  (šifrované zálohy jsou na Google Drive a drží data dál — zásady to říkají), „appka dá vědět, až se čtení obnoví“ (nic takového
  v kódu není, jen `err_monthly_limit` při vyčerpání). Uživatel, který nápovědě věří, hledá tlačítko, které neexistuje, nebo
  spoléhá na smazání, které ještě neproběhlo.
- **Co:** `v2/runar-help.html` — jméno položky z VOCAB (`{card}` v `_v`), filtry „language“ / „tungumáli“, věta o zálohách
  u uložení i u smazání (jak dlouho → zásady, číslo se do nápovědy neopisuje), FAQ o obnově bez slibu upozornění. Islandský řetěz
  kroků se šipkami přepsán do vět: GreynirCorrect ho nerozebral (E001), stejně jako fragment „Fyrsta dag hvers mánaðar.“;
  „meðlimur í EES“ (korpus 0×, E006) → „aðili að EES-samningnum“.
- **Ověřeno:** is-greynir 6/6 · is-gpt-check 6/6 (1 volání, $0.0095) · korpus („eftir tungumáli“ 22× × „eftir tungumál“ 0×,
  „enn um sinn“ 3660×, „á fyrsta degi“ 6354×) · smoke ㊲ (HTML = slovník) · v prohlížeči EN i IS vykreslené, bez zbylých `{…}`.
- Affected doc(s): `RUNAR_BACKLOG.md` (část 42, položka (o)) — v témže commitu.

## 2026-10-11 (21) — Konverzace se nemažou, noční šifrovaná kopie a hledání v nich; povinný snapshot zrušen

- **Rozhodl:** owner 2026-10-11 *„pravidelná záloha z konverzace v jakékoliv session, ať se nic neztratí a popřípadě se dá najít, pokud
  nějaká session zapomene“* → na návrh CODE-read *„10. ano. 11. zrušit povinnost“*.
- **Změřeno předtím:** Claude Code mazal přepisy po 30 dnech (`cleanupPeriodDays` nenastaveno) — z CODE session zbylo 12, nejstarší
  2026-08-15; záloha při compactu jen při compactu, max 30 session, ležely 3; snapshoty od 2026-10-07 žádné (hlídač „jednou za session“).
- **Teď:** `cleanupPeriodDays` 36500 · `scripts/utils/zaloha_konverzaci.js` = krok noční zálohy DB (`zaloha_db.js`, selže-li jen on → exit 2):
  každý přepis CODE i Cowork jako archiv 7z AES (heslo jako DB), přebalí se jen změněný, nic se nemaže; hooky a nastavení z `~/.claude`
  když se změní (zavírá část položky BACKLOG 2026-08-17 „hooky mimo git“); jen lokálně — přepisy nesou výpisy z DB s e-maily testerů ·
  `scripts/utils/najdi_v_konverzacich.js` hledá bez diakritiky, `--kdo owner|claude`, `--od`, `--zalohy`.
- **Past, kterou hledání málem minulo:** zpráva ownera poslaná během práce session se ukládá jako `attachment`/`queued_command`
  (origin `human`), ne jako `user` — první verze ownerovu dnešní větu nenašla. Zprávy jiných session (`peer`, `<cross-session-message>`)
  se značí „session“, ne owner. Samotesty: záloha 6 stavů, hledání 8.
- **Snapshot:** povinnost zrušena (blok ve Stop-hooku `tree-guard.sh` vypnut, záloha `.pred-snapshot-2026-10-11`); smí vzniknout dobrovolně.
- Affected doc(s): `memory/working-style.md` (sekce compactu), `CLAUDE.md` §30, `memory/MEMORY.md` — v témže commitu.

## 2026-10-11 (22) — Životní runa: jeden režim pro všechny; mrtvý parametr `isPremium` a nečinný režim `life_rune_premium` pryč

- **Rozhodl:** CODE-tune, úklid podle už rozhodnutého — `RUNAR_DESIGN.md` „Tree of Life per tier“ (2026-10-10): čtení životní runy je
  pro všechny stejné · CLAUDE.md „Tier systém“: standard a premium nejsou hodnosti, jen víc čtení. Úkol BACKLOG část 17 (ř. 2095).
- **Proč:** kód četl, jako by premium dostával jiné čtení — `buildLifeRunePrompt(…, isPremium, …)` a v `runar-tree.js` volba režimu
  podle tarifu — a nedostával: builder parametr nepoužil a jediný rozdíl, strop 2000 místo 1200 tokenů, se nikdy nedotkl. Táž past jako
  vypnutý post-processor, který se dál volal (CLAUDE.md §2): příští session by „premium rozdíl“ hledala nebo na něm stavěla.
- **Změřeno:** golden PŘED — `liferune_prem_*` = `liferune_*` bajt po bajtu (EN 2150 zn, IS 2204 zn). DB: tři uložená čtení životní runy
  1750 / 1230 / 1061 zn, všechna dokončená; sol dává 3,64 zn/token v EN (n = 14) a 2,60 v IS (n = 5) → nejdelší ≈ 480 tokenů, 40 % stropu
  1200. Hranice: jen tři čtení; délku určuje builder, strop jen jistí.
- **Co:** builder bez parametru (`v2/runar-character.js`), `generateLifeRuneReading` jeden režim (`v2/runar-tree.js`), `life_rune_premium`
  z `RUNAR_MODES` pryč (`v2/runar-config.js`; jméno `life_rune_standard` zůstává, čtou ho dva datované evaly v `docs/eval/`, komentář říká,
  že „standard“ není tarif). Volání v `golden_dump.js`, `measure_reading_costs.js`, `verify_contract_wiring.js`, `verify_prompt_levers.js`,
  `verify_prompt_rules_registry.js`, `vzory.js`. Pilot `docs/eval/2026-09-27-zivotni-runa/cteni_pilot.js` jmenuje zrušený režim — záznam
  pokusu, nepřepisuje se. Komentář clampu v `claude-proxy` (ř. ~540) ho jmenuje taky; opraví se s příštím nasazením proxy (BACKLOG).
- **Ověřeno (§18.3):** golden PO — 40 klíčů, zmizely jen dva `liferune_prem_*`, změněných 0; baseline přegenerován. verify_contract_wiring,
  verify_prompt_levers, verify_prompt_rules_registry, vzory EXIT 0. V prohlížeči appka naběhne, `RUNAR_MODES` má jediný režim životní runy,
  prompt v IS bez `undefined`, fotka a záložky na místě (§32).
- Affected doc(s): `RUNAR_DESIGN.md` („Tree of Life per tier“) · `RUNAR_BACKLOG.md` (část 17) — v témže commitu.

## 2026-10-11 (23) — Sdílené docy smí commitnout jen commit_vlastni.py (vynucuje pre-commit)

- **Rozhodl:** owner 2026-10-11 *„5. ano. ostatní teď pracují tak, ať víš.“* na návrh CODE-read.
- **Proč:** pathspec commit (`git commit -- RUNAR_BACKLOG.md`) bere celý soubor i s necommitnutou prací jiné session. Stalo se třikrát
  (c81b4da, b4c3f4a, dfac200 — pokaždé jiná session) a `commit_vlastni.py` existoval, jen ho nic nevynucovalo (§30).
- **Jak:** `hooks/pre-commit.py` zastaví commit, ve kterém je `RUNAR_*.md`, `CLAUDE.md` nebo `memory/**.md`, pokud nejde přes
  `commit_vlastni.py` (ten nastaví `RUNAR_VLASTNI=1`). Napřed značka, pak zastavení — hook v `.git/hooks` čte soubor z pracovního
  stromu, takže platí hned pro všechny session. Výjimka (smazání souboru, vědomý případ): `RUNAR_SDILENE_OK="<důvod>"`, loguje se do
  `.git/runar-sdilene.log`. Mapa pravidel při dotyku ukazuje u sdílených docs hlavičku `commit_vlastni.py` (jak se používá).
- **Ověřeno v provozu:** pathspec commit sdíleného docu zastaven; tentýž obsah přes `commit_vlastni.py` prošel (tento záznam).
- Affected doc(s): `CLAUDE.md` §30, `memory/parallel-code-sessions-collision.md` — v témže commitu.

## 2026-10-11 (24) — Strom v aplikaci jen pro admina; port: seeking jako druh (hotovo), založení owner v appce, výkon změřen

- **Rozhodl:** KUKY 2026-10-11 k plánu portu: *„2. strom by testeři vidět neměli, ale aspoň zatím. dám jim ho, až se seznámí s Rúnarem.
  3. ok 4. to musí být dřív, než to pošleme do produkce. 5. je to jednoduchý proces. životní runa, založení NORNS v produkci. a strom bude
  obsahovat čtení, která v ní už jsou v deníku. 6. určitě změřit. jak je velký? jak velký bude při 400 čtení? 7. ok“* **Provedl:** CODE-tree.
- **(2) Živý strom v aplikaci jen admin** (`renderLivingTree` v `v2/runar-tree.js`; do teď admin i tester). Tlačítko testera beze změny.
  Ověřeno vytaženou funkcí: tester strom nevidí ani nečte DB, admin ano, běžný uživatel ne; původní verze tentýž test nesplní.
- **(3) Port = aplikační strom ze stejného kódu jako lab**, ne druhá ručně udržovaná kopie (§18).
- **(4) Most aplikace → strom posílá DRUH seekingu** (`TREE_SEEK_SLUG`: general / clarity / confirmation / insight / reflection). Do teď šla
  jen osa Noren (`SEEKS.norns`): Clarity i Confirmation jako „verdandi“, Insight i Reflection jako „urd“ — nový strom (živý tvar, kořeny)
  by je nerozlišil. Smoke ⑬ hlídá délku tabulky i dekódovaný druh z EN i IS popisku; stará verze mostu spadne na všech třech. Produkční
  engine (`runar-tree-prod.js`) seeking nečte → obraz aplikace dnes beze změny. ⚠️ V chatu jsem to nejdřív připsal CODE-tune — omyl, most
  vlastní CODE-tree (psal jsem ho 2026-10-03, ca180f5).
- **(5) Založení:** owner v produkci sám — životní runa → zakládací Norny; strom pak obsahuje i čtení, která už jsou v deníku (kánon
  `RUNAR_TREE.md` §2). Bod „vrátit ownerovi záznam o založení v DB“ odpadá.
- **(6) Výkon změřen v labu** (prohlížeč na počítači, každý bod 5×, medián a nejrychlejší běh — počítač vytížený souběžnými kontrolami,
  proto rozpětí): 100 čtení 80 ms · 388 (jeho strom) 0,21–0,31 s · 400 0,24–0,46 s · 800 0,47–0,58 s. Plátno: 400 čtení = 87 000 cest a
  272 000 úseků, 800 = 137 000 / 433 000 (roste pomaleji než počet čtení — větví je nejvýš 25, přibývají větvičky). Data stromu 49 kB
  (400) a 98 kB (800); 800 = jeho čtení zdvojená, ne skutečný strom. **Telefon nezměřen** — odhad ze starého měření ~4× pomaleji, tedy
  ≈ 1–1,5 s na překreslení při 400 → před portem změřit na telefonu.
- Affected doc(s): `RUNAR_TREE.md` §3 (seeking v aplikaci) · `RUNAR_BACKLOG.md` (port) — v témže commitu.

## 2026-10-11 (25) — Strom na telefonu změřen (emulace): pomalý a brzdí VÝPOČET, ne pixely — port potřebuje „spočti jednou, ulož“

- **Proč:** KUKY 2026-10-11 *„ale ono se to bude načítat na mobilu!“* — v (24) stálo jen „telefon nezměřen, odhad 4×“. **Měřil:** CODE-tree.
- **Jak:** Chrome bez okna přes DevTools protokol (vzor smoke ㉼), obrazovka telefonu 390×844 s hustotou 3×, procesor zpomalený 4× (střední
  telefon, standard Lighthouse) a 6× (slabší); lab se 400 čteními (jeho 388 doplněných jeho čteními). Emulace, ne skutečný telefon.
- **Výsledek (400 čtení):** bez zpomalení načtení stránky se stromem 0,7 s, překreslení 0,30 s · **střední telefon 3,4 s a 1,9 s** · slabší
  6,4 s a 3,6–4,4 s. **Obrácená páka:** hustota 1× místo 3× (9× méně pixelů) dala překreslení 1,8–2,0 s, tedy totéž → brzdí výpočet stromu
  a ~270 000 úseků cest, ne malování; snížení rozlišení nepomůže.
- **Co z toho plyne pro port:** výpočet zkrátit — směr už stojí v `RUNAR_TREE.md` §8 („Produkční princip“: polohu a charakter větve spočítat
  jednou při čtení, uložit, renderer jen kreslí). Jak, rozhodne owner před portem.
- Affected doc(s): `RUNAR_TREE.md` §8 (odkaz u ceny překreslení) · `RUNAR_BACKLOG.md` (port) — v témže commitu.

## 2026-10-11 (26) — Pokyn ownera se nezapíše jako nový, když už stojí v kánonu: hook ho dohledá sám

- **Rozhodl:** owner 2026-10-11 (přes CODE-tree, relay) *„pokud něco řeknu, že se má nějak udělat, tak napřed vždy každá session
  zkontroluje, jestli to tak už není a jak to vlastně je! já jen opakuju to, co vím, ale ty si to nepamatuješ… dej ať to code read vyřeší“*.
- **Případ:** CODE-tree zapsal ownerův postup ke stromu („založení NORNS v produkci, strom bude obsahovat čtení z deníku“) do DECISIONS
  2026-10-11 (24) a BACKLOGu jako nový; stál v `RUNAR_TREE.md` §2 ř. 34. `uz_vime` běžel, ale (a) s vlastními pojmy, ne se slovy
  ownera, (b) `RUNAR_TREE.md` vůbec neprohledával (ani PRICING, POPISY_RUN, PRIVACY), (c) „zalozeni“ nenašlo „založení“.
- **Teď:** (1) `uz_vime.js` prohledá všechny kanonické `RUNAR_*.md` (seznam se odvozuje) bez ohledu na diakritiku; (2) hook
  `pravidla_pri_dotyku.py` si v přepisu drží poslední zprávu ownera (i poslanou během práce; zprávy jiných session ne) a před prvním
  zápisem do docs/paměti po ní prohledá kánon jejími slovy (pětiznakové kmeny, bez obecných slov typu „pokračuj“, aspoň 3 slova) —
  najde-li řádky s ≥ 2 shodami, zápis jednou zastaví a ukáže je. Na ownerově větě z případu je první `RUNAR_TREE.md:34` (9 shod z 10).
- **Proč ne povinné „uz_vime s jeho slovy“:** session by volila pojmy zase sama (přesně to selhalo); hook bere slova ze zprávy bez
  její pomoci. Samotest 22 stavů (vč. „pokračuj“ = nic, zpráva během práce = ano, zpráva jiné session = ne).
- **Hranice:** hledá shodu slov, ne význam — pokyn vyslovený úplně jinými slovy, než jak stojí v kánonu, nenajde.
- Affected doc(s): `CLAUDE.md` §30 — v témže commitu.

## 2026-10-11 (27) — Upozornění na obnovu měsíčních čtení: jednou po otevření appky v novém měsíci, na každém zařízení

- **Rozhodl:** KUKY 2026-10-11: *„apka by mohla dát vědět jednou po otevření, že se čtení obnovila“* → po návrhu CODE-tune *„2. ok“*
  (varianta a: pamatuje si to prohlížeč, bez SQL; varianta b — jednou na účet přes DB — zamítnuta jako zbytečně těžká).
- **Co:** `_renewalNotice()` (`v2/runar-app.js`) na konci `fetchUserProfile` — tam už je načtený tarif i jazyk účtu. Jen předplatitel
  (`TIERS.*.monthly_readings` > 0; Rune Seeker měsíční čtení nemá). Měsíc = UTC jako server (`monthKey` v claude-proxy). Klíč
  `runar_renew_<id účtu>` v localStorage; první otevření na zařízení měsíc jen zapíše (nový předplatitel ani nové zařízení nic neobnovilo).
  Text `UI_TEXT.renew_toast` je dvojice s `err_monthly_limit` („vrátí se s novým měsícem“ → „vrátily se“), toast 5 s. FAQ nápovědy
  upozornění znovu slibuje — ráno ubráno, protože ho appka neuměla (DECISIONS 2026-10-11 (20)).
- **Hranice:** na druhém zařízení se ukáže znovu jednou; kdo appku v daném měsíci neotevře, nedozví se nic (e-mail ani push není).
- **Ověřeno:** v prohlížeči na skutečné funkci šest stavů — nový měsíc EN i IS → text; druhé otevření, první otevření na zařízení,
  Rune Seeker, nepřihlášený → nic; toast na šířce telefonu (375 px). IS: is-greynir 2/2, is-gpt-check 2/2 ($0.0042), korpus
  („lætur þig vita“ 225×, „næst þegar þú“ 2573×).
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Upozornění na obnovu měsíčních čtení“) — v témže commitu.

## 2026-10-11 (28) — Hlas ElevenLabs na jednom místě (`_shared/el_voice.ts`); nasazeno elevenlabs-proxy v37 a elevenlabs-static v16

- **Rozhodl:** KUKY 2026-10-11 *„3. ano“* (připravit a nasadit) na návrh CODE-tune po nálezu CODE-read (BACKLOG kolo 2 / 16). Ve stejném
  nasazení i BACKLOG část 21 (`voice_settings` dvakrát na serveru) — stejná oprava, stejné dvě funkce.
- **Proč:** ID hlasu stálo na čtyřech místech, modely na třech, nastavení hlasu na dvou a ve static navíc nepoužité ID pro IS s jinou
  hodnotou. Změna hlasu v configu by nezměnila nic (rozhoduje server), změna v proxy by minula static.
- **Co:** `supabase/functions/_shared/el_voice.ts` = jediné místo ID hlasu, modelů, nastavení hlasu a volby modelu podle jazyka (`elModel`);
  obě funkce importují. Z `v2/runar-config.js` pryč `EL_VOICE_ID_EN/IS`, `EL_MODEL_EN/IS`, `elVoiceId()`, `elModel()`; shrine už neposílá
  `voice_id`/`model_id` (server je ignoroval). Hodnoty beze změny. Commit 930c1a9.
- **Nasazeno (git nevidí):** elevenlabs-proxy v37, elevenlabs-static v16, `verify_jwt` false jako dřív. Před nasazením stažené v36/v15 = repo
  (žádný kód mimo git); po nasazení stažené = HEAD ve všech 4 souborech (obě index.ts, `el_voice.ts`, `voice_usage.ts`); živě s neplatným
  tokenem proxy 401, static 403 — obě naběhnou, sdílený import funguje.
- **Hranice:** skutečné vygenerování hlasu po nasazení neověřeno (stojí znaky z kvóty) — potvrdí ho první přehraný hlas ve čtení.
- **Pravidlo:** změna hlasu = `_shared/el_voice.ts` a nasadit OBĚ funkce (stojí v hlavičce modulu).
- Affected doc(s): `RUNAR_BACKLOG.md` (kolo 2 / 16, část 21) — v témže commitu.

## 2026-10-11 (29) — Oprava (25): strom na telefonu brzdí KRESLENÍ, ne výpočet; „spočti jednou, ulož“ telefon nezrychlí

- **Proč:** při přípravě návrhu, jak strom zrychlit pro telefon (KUKY *„4. ano“*), ukázal profil překreslení, že (25) se mýlilo v hlavním
  slově. (25) z toho, že 9× méně pixelů dalo stejný čas, usoudilo „brzdí výpočet stromu“ — stejný čas ale vylučuje jen pixely, výpočet
  od kreslicích příkazů neoddělil. **Měřil:** CODE-tree.
- **Měřeno** (400 čtení, obrazovka telefonu @3×, procesor 4× = střední telefon, Chrome bez okna, medián z 5):
  - profil překreslení: výpočet, kam a jak větve rostou (`slotAssign`, kmen, `growBranch`, kořeny), **2–4 %** (dva profily) · těla větví
    (`paintLimb`) **57 %** · objem, tedy stín přes obrys (`paintAura`), **28 %**.
  - obrácená páka na objem: `objem` 0 → překreslení 1,96 s → 1,37 s (−30 %), zpět 0,6 → 1,93 s; sedí s profilem.
  - příkazy plátna vypnuté → z 1,87 s zbude 0,97 s. Jedno překreslení = 71 828 výplní + 15 295 tahů (272 239 úseček), 70 111 z nich průhledných.
  - útok na nástroj: vynucené vyčtení pixelu přidá 2–12 % (rasterizace se do měření vejde); hustota 1× místo 3× ušetří 6–10 %.
  - cena roste s počtem čtení: 50 → 0,6 s · 100 → 0,85 s · 200 → 1,5 s · 400 → 2,0 s.
- **Co z toho plyne:** „Produkční princip“ (`RUNAR_TREE.md` §8, spočítat jednou a uložit) má svůj důvod — obraz se nesmí měnit bez nového
  čtení — ale telefon nezrychlí, ušetří 2–4 %. Zrychlit jde jen kreslení: kreslit méně často (hotový obraz si nechat), nebo levněji.
  Návrh dostal owner 2026-10-11; jak, rozhodne on.
- **Hranice:** emulace, ne skutečný telefon — ten kreslí plátno grafickým čipem a může vyjít jinak; log = jeho 388 čtení doplněných kopiemi.
- **Navíc nalezeno:** `RUNAR_TREE.md` §8 psal o ozdobných větvičkách (63 % větviček bez runy) jako o dnešku a opravu vedl jako
  „nepostaveno“; postavena 2026-09-28 (krok 6) a posuvník `odbocky (twigy)` je z panelu pryč od 2026-10-03 → odstavce označeny jako historie.
- Affected doc(s): `RUNAR_TREE.md` §8 (odkaz u ceny překreslení, Produkční princip, dva odstavce o větvičkách) · `RUNAR_BACKLOG.md` (port)
  — v témže commitu.

## 2026-10-11 (30) — Osobní údaje v přepisech konverzací: výmaz na žádost + session je nevypisují; 30 dní na výmaz zůstává

- **Rozhodl:** owner 2026-10-11 *„ok a) a c) jinak 30 dní na smazání je dobré“* (návrh CODE-read, BACKLOG kolo 2 / 20).
- **Proč:** DECISIONS 2026-10-11 (21) přepisy nemaže a noční záloha je drží napořád, ale nesou i osobní údaje uživatelů; zásady slibují
  výmaz včetně záloh do 30 dní. (a) přepisy zůstanou, při žádosti o výmaz se údaje začerní nástrojem `scripts/utils/vymaz_z_konverzaci.js`
  (přepisy CODE i Cowork, zálohy při compactu, šifrované archivy; nic osobního nevypíše; běžící session vynechá) · (c) session nevypisují
  e-maily uživatelů a data testerů jen podle potřeby úkolu (vzorky čtení ownerovi dál ano). Postup a pravidlo → `RUNAR_PRIVACY.md`.
- **Upřesnění (c):** úplný zákaz textů čtení by odporoval memory `always-show-reading-samples`; strojem (c) hlídat spolehlivě nejde,
  proto nese váhu krok (a). Samotest nástroje 7 stavů.
- **Otevřené:** obnova účtu po smazání (ruční ze zálohy teď, „měkké smazání“ před spuštěním) → BACKLOG, čeká na ownera.
- Affected doc(s): `RUNAR_PRIVACY.md` (Retence + práva), `CLAUDE.md` §30, `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-11 (31) — Formulář a přehrávač: Horseshoe do podkovy ⊔, pozice všech rozkladů se stejným rozestupem, cena rozkladu zlatě, posuvník od čárky do čárky

- **Rozhodl:** KUKY 2026-10-11 (se screenshoty formuláře a přehrávače): *„1. horseshoe by měla být do tvaru podkovy, kolik stojí jaký
  spread, by mělo být zlatým písmem, ať to jde vidět. platí pro všechny spready. 2. přehrávání nezačíná na začátku 0. a nekončí na konci,
  ale můžeme ho udělat i trochu širší. jednou tolik?“* K první mřížce: *„tohle je spíš V ne U jako podkova. 4 runa mezi 3-5. ať jsou runy
  v podkově od sebe stejně vzdálené všemi směry. platí i pro ostatní spready.“*
- **Co** (`v2/runar-reader.css`; zobrazení přepíná `_updateSpreadSlots` v `v2/runar-reading.js`):
  - Pozice rozkladů stojí v mřížce čtvercových buněk se stejnou mezerou vodorovně i svisle, takže sousední pozice jsou všude stejně daleko.
    Horseshoe ⊔: levé rameno 1-2-3, dno 3-4-5, pravé rameno 5-6-7 (do té doby řada; první mřížka 5×4 vyšla jako V). Cross 3×3 jako dřív,
    jen se stejnou mezerou (dřív svisle 4 px, vodorovně 20). Yggdrasil dál ve třech řadách 3/2/4 (koruna, kmen, kořeny), na polovičních
    sloupcích, aby řady stály na jednom středu; tečky mezi pozicemi pryč. Norny jsou jedna řada se stejnými mezerami už dřív.
  - Cena rozkladu (`.note.spread-cost`) zlatě, u všech rozkladů.
  - Posuvník přehrávače: pruh je o polovinu jezdce kratší z každé strany, takže čárka v 0 % stojí na začátku pruhu a ve 100 % na konci
    (dřív kus zlaté před ní a kus stopy za ní); stopa 5 → 10 px, čárka 16 → 22 px; WebKit i Firefox kreslí pruh jednou vrstvou.
    „Širší“ jsem vzal jako tloušťku stopy (2×); šířka přehrávače se nezměnila.
- **Ověřeno v prohlížeči:** sousední pozice v Horseshoe, Cross i Yggdrasilu všechny 56 px na desktopu a 48 px na 375 px (napoprvé 46/44 —
  starší mobilní mezera `.spread3-slots` přebíjela, opraveno selektorem přes id); řady Yggdrasilu na jednom středu; nic nepřetéká do šířky;
  prázdné pozice i kameny po tahu. Posuvník 0/50/100 % při zvětšení 2,3× i v opravdovém přehrávači. Commity 8511554, 51a6911.
- **Hranice:** telefon jen emulací (375 px), ne na skutečném zařízení.
- Affected doc(s): `RUNAR_DESIGN.md` (nákres Horseshoe) — v témže commitu.

## 2026-10-11 (32) — Admin se počítá jako premium (jednotky, zámek, měsíční strop, obnova); nástroje adminovým tokenem mimo počítadlo; nasazeno claude-proxy v82

- **Rozhodl:** KUKY 2026-10-11: *„předěláme admin. bude mít přesně to, co má premium, takže 75 čtení a pak automatickou obnovu, ať to
  vidím, jak to vypadá.“*
- **Proč:** proxy admina do té doby vyjímala ze zámku i z měsíčního stropu a čtení se mu neodečítala, takže owner neviděl, co zažije
  předplatitel.
- **Co** (`supabase/functions/claude-proxy/index.ts`, commit 2466b90): admin (e-mail z `ADMIN_EMAILS`, ověřený z JWT) dál dostane tarif
  premium a od teď na něj platí i zámek jednoho čtení naráz, měsíční strop a odečet jednotek (`bump_month_units`) jako na předplatitele;
  v novém měsíci se počítadlo začne znovu samo (klíč měsíce u počítadla). Mimo počítadlo jdou jen nástroje, které volají proxy adminovým
  tokenem a pošlou `eval: true`: `scripts/utils/gen_batch.js` (evaly a pokusy by jinak jedly jeho jednotky a souběžná volání by narážela
  na zámek) a výuka ve shrine (`callProxy` v `v2/runar-shrine.html`). Příznak platí jen pro admina; ne-adminovi se ignoruje, strop si
  nikdo jiný nevypne. Hlas měl admin pod měsíčním stropem už dřív; rozbor jména a přepínač modelu (`engine`) zůstávají adminovi jako
  nástroj. Klient admina bere jako premium (`fetchUserProfile`), takže se mu ukáže i upozornění na obnovu z (27).
- **Nasazeno (git nevidí):** claude-proxy v82, `verify_jwt` false jako dřív. Před nasazením stažená v81 = repo (žádný kód mimo git);
  po nasazení stažené = HEAD; živě s neplatným tokenem i bez tokenu 401. V DB (čteno) mají oba admin účty počítadlo na nule.
- **Hranice:** odečet na živém čtení po nasazení neověřen (stálo by čtení z ownerova účtu) — ukáže ho první ownerovo čtení (počítadlo
  v DB). Předplatitel, a tedy ani admin, v appce nevidí, kolik jednotek zbývá: o stropu se dozví až hláškou `err_monthly_limit` →
  BACKLOG, otázka pro ownera. Jiné skripty, které volají proxy (`measure_reading_costs.js`, `compare_*.js`), posílají veřejný klíč —
  proxy je odmítá (401) už od 2026-08-02, touhle změnou se pro ně nic nemění (→ BACKLOG „Mrtvý řetěz V2 charakteru“).
- Affected doc(s): `RUNAR_BACKLOG.md` (počítadlo pro předplatitele; mrtvé skripty) — v témže commitu.

## 2026-10-11 (33) — Yggdrasil: z úvodu promptu pryč „Once a year.“ / „Einu sinni á ári.“

- **Proč:** věta zbyla z první implementace (a57bbd7, 2026-06-07), kdy byl Yggdrasil jen o slunovratu. Od 2026-07-18 je kdykoliv
  (`CLAUDE.md` „Spread systém“; owner to opravoval pětkrát) a model větu dostával jako fakt o čtení, které uživatel právě dělá — co dáme
  solu, objeví se ve výstupu (`RUNAR_DESIGN.md` „Slova, která dáváme modelu“, bod 1). Nalezl CODE-tune při zápisu (31); v kódu, docs
  ani BACKLOGu to zapsané nebylo.
- **Co:** `RP_YGGDRASIL.is.intro` a `.en.intro` (`v2/runar-character.js`) bez té věty; jen ubráno, nic nepřibývá (memory
  `oprava-promptu-odebira-vadu`). Commit 7642186.
- **Ověřeno:** golden — změněné 4 ze 40 builderů (Yggdrasil IS/EN, s čočkou i bez), v každém jen tahle věta; baseline obnovena.
  check-is čistý. Na výstupu modelu neměřeno (věta se jen ubrala).
- Affected doc(s): žádný jiný — rozhodnutí „kdykoliv“ už stojí v `CLAUDE.md` („Spread systém“) a v záznamu 2026-07-18.

## 2026-10-11 (34) — Vzorky čtení ownerovi bez údajů o uživateli: jména maskovaná, otázka jen pro rozbor

- **Rozhodl:** owner 2026-10-11 *„já u vzorků čtení nepotřebuju vidět nic ohledně uživatele ani jeho jméno. jen čtení, jak je model udělá.“*
- **Jak (stroj, ne paměť):** `scripts/utils/maskuj_jmena.js` (jména z `user_profiles.name/norse_name` a `bug_reports.tester`, i islandské
  pády; Rúnar a runy ne) — `najdi_cteni.js` jím maskuje vypisované texty a otázku uživatele ukáže jen s `--otazka`; `nacti_cteni.js` maskuje
  text hlášení. Bez jmen z DB texty nevypíše. Ověřeno na 40 skutečných čteních: 18× `[jméno]`, 0 nemaskovaných, 0 otázek.
- **Mez:** jméno zadané jen do formuláře čtení, které nepatří žádnému profilu, DB u čtení neukládá → nezamaskuje se.
- Zpřesňuje 2026-10-11 (30) bod (c); memory `always-show-reading-samples` už „jméno“ mezi ukazované instrukce nepočítá.
- Affected doc(s): `memory/always-show-reading-samples.md`, `RUNAR_PRIVACY.md` — v témže commitu.

## 2026-10-11 (35) — Strom na telefonu: kreslí se na pozadí po čtení a obrázek se ukládá; posuvník historie kreslí po puštění

- **Proč:** (29) ukázalo, že na telefonu brzdí kreslení (~2 s při 400 čteních na středním telefonu). KUKY 2026-10-11: *„vykreslení může
  probíhat v pozadí, hned po čtení runy … samotné čtení zabere klidně i 1 minutu“*; platí i jeho pravidlo „změnu může člověk vidět klidně
  až druhý den“ (2026-09-26, `RUNAR_TREE.md` §8).
- **Rozhodl:** KUKY 2026-10-11 — *„10. ok“* (postavit s portem) · *„7. ano“*, *„11. ok“* (posuvník) · *„8. to je dobrý“* (přiblížení) ·
  *„9. ok“* (změřit).
- **Co:**
  1. Po čtení se strom nakreslí na pozadí po kouskách, aby se nezadrhl text ani hlas, a hotový obrázek se uloží v telefonu — otevření
     stromu je okamžité. Nestihne-li se (appka zavřená hned po čtení, čtení na jiném zařízení), ukáže se předchozí obrázek a nový se dokreslí potichu.
  2. Posuvník historie kreslí strom až po puštění prstu; při tažení se mění jen popisek.
  3. Přiblížení: obrázek se při gestu zvětší hned, ostrý se dokreslí po něm.
  4. Při stavbě změřit v emulaci slabého telefonu, že kreslení na pozadí nezadrhne text čtení.
  5. Kreslit levněji (objem, těla větví) ani „spočti jednou, ulož“ kvůli telefonu potřeba nejsou — záloha, kdyby skutečný telefon ukázal problém.
- **Otevřené — ovládání:** KUKY *„při 400 bude hodně přeskakovat … zoom může být taky pomocí + − … a jedno tlačítko zpět na default …
  udělat to jednoduché, přehledné, intuitivní, čisté. i moje řešení může být určitě uděláno lépe!“* Návrh dostal 2026-10-11; rozhodnutí
  přijde novým záznamem.
- **Staví:** CODE-tree s portem (`RUNAR_BACKLOG.md`, port).
- Affected doc(s): `RUNAR_TREE.md` §8 (odkaz u „Strom se nemusí překreslit hned po čtení“) · `RUNAR_BACKLOG.md` (port) — v témže commitu.

## 2026-10-11 (36) — Sebekritika se řeší strojem: pasti v příkazech, neověřené tvrzení, méně šumu v kontrole kánonu

- **Rozhodl:** owner 2026-10-11 *„kritika musí být vyřešena. proto se necháváš kontrolovat, aby se ti nestávalo.“*
- **Dnešní sebekritika CODE-read a co ji teď hlídá:** (1) sebrání cizích kusů commitem → pre-commit (23); (2) hook pravidel nevidí zápis
  přes cv.zapis / šum z komentářů → opraveno, testy; (3) heredoc se zpětným lomítkem 2× → **hook zastaví** (past); (4) `grep OK|FAIL &&`
  jako podmínka commitu → **hook zastaví** (past); (5) tvrzení bez ověření („nejspíš vektorová předloha“, „server skládá prompt“ za
  vypnutým přepínačem) → **Stop-hook zprávy pravidlo 4**: věta s nejspíš/pravděpodobně/zřejmě o kódu či souboru projde jen s „neověřeno“
  (i v krátké odpovědi; citace v „…“ ne). (6) šum v kontrole kánonu → obecná slova podle četnosti v kánonu (kmen > 1 % řádků, min. 3).
- **Co stroj nechytí:** sebejisté nepravdivé tvrzení bez zaváhání (případ přepínače) — tam zůstává ověření cesty kódu (volající, přepínač).
- **Testy:** hook pravidel 29 stavů; pravidlo 4 pět případů (zastaví · s „neověřeno“ projde · citace projde · bez kódu projde · server zastaví).
- Affected doc(s): `CLAUDE.md` §30, `memory/heredoc-mangles-backslash-escapes.md`, `memory/read-the-check-before-push.md` — v témže commitu.

## 2026-10-11 (37) — Horseshoe jako U: čtyřka o půl kroužku níž než 3 a 5 (oprava ⊔ z (31))

- **Rozhodl:** KUKY 2026-10-11 k ⊔ z (31): *„udělej to jako U, takže 4. mírně, asi na půl velikosti čísla v kroužku, pod 3-5.“* K tomu
  u Yggdrasilu: *„to stejné vlastně platí i pro horseshoe“* — rozložení podle toho, jak se výklad skutečně rozkládá. Runová podkova
  (jediný runový zdroj, který jsem našel, mysticryst.com) má 1 nahoře vlevo, 4 dole uprostřed, 7 nahoře vpravo — to U splňuje.
- **Co** (`v2/runar-reader.css`): mřížka a stejné rozestupy z (31) zůstávají, čtyřka je o čtvrtinu buňky níž (= asi půl kroužku:
  11,5 px při kroužku 22,4 px, na telefonu 10 px při 18,4 px), spodní okraj rámečku o týž kus vyšší. Commit f023b0b.
- **Ověřeno v prohlížeči:** 3 a 5 v jedné výšce, 4 uprostřed mezi nimi níž; ramena 56 / 48 px, dno 57,2 / 49 px; s kameny zůstane pod
  čtyřkou 12 / 10 px rámečku; na 375 px nic nepřetéká.
- Affected doc(s): `RUNAR_DESIGN.md` (nákres Horseshoe) — v témže commitu.

## 2026-10-11 (38) — Zbývající čtení v menu pod jménem i pro předplatitele (standard, premium, admin)

- **Rozhodl:** KUKY 2026-10-11 na otázku z (32): *„měl bych to vidět stejně jako rune seeker nahoře u svého jména. platí i pro ostatní
  účty.“* a *„7. ano“*.
- **Proč:** počítadlo měl jen Rune Seeker; předplatitel (a od (32) i admin) se o měsíčním stropu dozvěděl až hláškou `err_monthly_limit`.
- **Co** (`v2/runar-app.js`, commit 70b375c): `updateDropdown` ukáže předplatiteli `rs_credits_counter` se zbývajícími jednotkami
  měsíce — strop z `TIERS.*.monthly_readings`, spotřeba z `month_units` (píše jen server), jiný měsíc než `month_key` = plný strop
  (server v novém měsíci počítá znovu). Klient sloupce načte v `fetchUserProfile` a po každém čtení v `syncFreeBalance` (authenticated
  je smí číst, ne psát — ověřeno v DB). Zůstatek se ukáže až po načtení profilu: do té doby by předplatiteli svítilo „0 remaining“.
  Nad formulářem předplatitel dál nic nemá — owner chtěl jen menu. Komentář „unlimited“ v `v2/runar-auth.js` opraven.
- **Ověřeno** na skutečné `updateDropdown` v prohlížeči: premium se 4 použitými → „71 rune readings remaining“ / „71 spá eftir“; minulý
  měsíc i nikdy → 75; standard vyčerpaný i přečerpaný → 0; Rune Seeker beze změny; nenačtený profil → skryto. Živá data: ownerova
  podkova odečetla 4 jednotky (`credit_ledger` +4, důvod reading), dva Asky nic, hlas 1 z 5 v měsíci.
- **Hranice:** přihlášená appka neověřena (CODE se nepřihlásí) — první otevření menu po nasazení ukáže 71. Zbývající hlasy menu neukazuje.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Předplatitel nevidí, kolik čtení mu zbývá“) — v témže commitu.

## 2026-10-11 (39) — Ovládání stromu v aplikaci: plná šířka, přiblížení gesty i tlačítky, posuvník kreslí po puštění, šipky po jednom čtení

- **Proč:** s novým stromem trvá nakreslení na telefonu ~2 s (29), takže strom se nesmí kreslit při každém pohybu prstu; KUKY: *„při 400
  bude hodně přeskakovat … zoom může být taky pomocí + − … a jedno tlačítko zpět na default … udělat to jednoduché, přehledné, intuitivní,
  čisté“*. Návrh ovládání (CODE-tree) owner schválil.
- **Rozhodl:** KUKY 2026-10-11 — *„10. souhlas. plná šířka · 11. ano · 12. ano · 13. ano · 14. ano“* (ovládání podle návrhu, styl jako zbytek
  appky, postavit hned v aplikaci, kde strom vidí jen admin, strom na telefonu na plnou šířku). Tlačítka ±10 nejsou: posuvník udělá hrubý
  skok, podržená šipka zbytek (návrh, owner bez námitky).
- **Co je v aplikaci (kód 1388123, `runar-tree.js` „OVLÁDÁNÍ STROMU“):**
  1. Strom na plnou šířku (dřív nejvýš 300 px).
  2. Posuvník historie: při tažení jen popisek (kolikáté čtení, datum, runy toho čtení), strom se nakreslí po puštění.
  3. Šipky ‹ › u posuvníku: přesně o jedno čtení, podržením rychle; strom se kreslí až po puštění.
  4. Přiblížení: dva prsty, dvojité ťuknutí, tažení přiblíženého; tlačítka + − a „celý strom“ (jen když je přiblížený). Během gesta se
     jen zvětší obraz, ostrý strom se nakreslí po něm (renderer kreslí přímo ve zvětšení, `opts.view` v `build_tree_production.py`).
  5. Ťuknutí na strom ukáže zlatý kroužek a tam míří +; nepřiblížený strom nechytá prst, stránka se dá posouvat.
  6. Popisky tlačítek IS + EN; IS ověřeno: „þysja inn/út“ je ustálené sloveso (Íslensk nútímamálsorðabók, korpus 48 / 7).
- **Ověřeno:** Chrome bez okna, telefon 390×844 @3×, podvržený admin se 400 čteními — 20 kontrol (posuvník nekreslí při tažení, jedno
  nakreslení po puštění, šipky, podržení, klávesnice, tlačítka, kroužek, dvojité ťuknutí, sevření jen s náhledem, posun, inspekce i
  v přiblížení, IS popisky, žádná chyba JS) + smoke 71/71. Na skutečném telefonu ověří owner.
- **Co přijde s portem:** zlaté obtažení větvičky, kterou čtení na posuvníku přidalo — starý strom větvičky po čteních nemá (návrh bod 4);
  kreslení na pozadí a uložený obrázek (35).
- **Navíc:** runa v inspekci kresbou místo písma (§5) · islandské datum: Chrome na Windows islandská data nemá (`toLocaleDateString('is-IS')`
  → „May 21, 2026“), strom proto ukáže číselné „21.5.2026“; táž vada v deníku → `RUNAR_BACKLOG.md` (i18n).
- Affected doc(s): `RUNAR_TREE.md` §8 (řádek o zoomu) · `RUNAR_BACKLOG.md` (port, i18n) — v témže commitu.

## 2026-10-11 (40) — Yggdrasil jako strom 1-2-2-3-1: Ásgarðr sám nahoře, Hel sám dole; kosočtverec v DESIGN nahrazen

- **Rozhodl:** KUKY 2026-10-11 na otázku, jestli kosočtverec z `RUNAR_DESIGN.md`, nebo řady 3/2/4 z appky: *„to má být podle toho, jak
  je yggdrasil spread vykládán. podle toho má být rozmístěný, to stejné vlastně platí i pro horseshoe.“* Po návrhu stromu: *„ok udělej strom“*.
- **Zdroj:** tradiční rozložení neexistuje — Seveřané neměli jednu mapu devíti světů a dnešní obrázky jsou dohady (norse-mythology.org).
  Runové weby kladou Yggdrasil buď do tří pater 3×3, nebo jako strom s Ásgarðrem nahoře, Miðgarðrem uprostřed a Hel dole (mysticryst.com).
  Náš výklad čte tři patra shora dolů: `RP_YGGDRASIL` koruna 1–3, kmen 4–5, kořeny 6–9, „od Ásgarðru dolů k Hel“.
- **Co** (`v2/runar-reader.css` `.spread9-slots`, commit 62a6016): Ásgarðr (1) sám nahoře, pod ním 2-3, kmen 4-5, kořeny 6-7-8, Hel (9) sám
  dole; tahá se dál shora dolů, stejné rozestupy jako ostatní rozklady (31). Pořadí světů na pozicích se nemění (vlastní `RP_YGGDRASIL`).
- **Ověřeno v prohlížeči:** řady na jednom středu, v řadě i pod sebou 56 px (telefon 48), šikmo 62,6 (53,7); prázdné pozice i kameny
  uvnitř rámečku.
- **Kosočtverec** z `RUNAR_DESIGN.md` (od 1da0244, 2026-06-03) měl Niðavellir v řadě s Miðgarðrem, ačkoli ho výklad čte mezi kořeny,
  a původně Múspellsheimr místo Svartálfaheimru; appka ho nikdy nekreslila (měla 3/2/4). Nahrazen nákresem stromu.
- Affected doc(s): `RUNAR_DESIGN.md` (Yggdrasil) — v témže commitu.

## 2026-10-11 (41) — Oprava (38): ownerův hlas byl 1 z 15, ne z 5 — oba admin účty mají příznak tester

- **Co bylo špatně:** v (38) i ve zprávě ownerovi stálo „hlas 1 z 5“. Oba admin účty mají `is_tester`, takže jejich strop je
  `VOICE_MONTHLY_LIMIT_TESTER` (15), ne `VOICE_MONTHLY_LIMIT` (5). Ověřeno v DB 2026-10-11 (příznak a `voice_month_count`).
- **Proč se to stalo:** strop jsem odvodil z tarifu (premium → 5) místo z příznaku, podle kterého ho `elevenlabs-proxy` volí.
- Affected doc(s): žádný jiný.

## 2026-10-11 (42) — Sdílený doc nástrojem Edit hook zastaví hned; náhrada `commit_vlastni.py uprav`

- **Proč:** rozpor dvou mechanismů z téhož dne — pre-commit (23) pouští sdílené docy jen přes `commit_vlastni`, ten bere jen zápisy ze
  `zapis()`; úprava nástrojem Edit se tak dala udělat, ale ne commitnout (uvízla by ve stromě). Nalezeno kolem 3 kontroly (soulad mechanismů).
- **Co:** hook `pravidla_pri_dotyku.py` zastaví Edit/MultiEdit a Write přes EXISTUJÍCÍ `RUNAR_*.md`, `CLAUDE.md`, `memory/**.md` s návodem;
  `commit_vlastni.py uprav` = Edit přes `zapis()`. Rozhodnutí ownera není potřeba — vlastní kontrola a nástroj, chování appky beze změny
  (2026-10-11 (15): opravy rozporů a vlastních kontrol bez ptaní). Úprava `commit_vlastni.py` (CODE-tree) oznámena.
- Affected doc(s): `CLAUDE.md` §30, `RUNAR_BACKLOG.md` kolo 3 / 1 — v témže commitu.

## 2026-10-11 (43) — ElevenLabs: počítadlo účtu je v kreditech, ne ve znacích; tarif je ElevenAPI Starter; sazba v2/v3 $0.08 (oprava mých čísel)

- **Proč:** owner poslal přehled a ceník ze svého účtu ElevenLabs (*„nejde to z kreditu starter, jestli tomu rozumím dobře. voláme API, jde
  to z API účtu? kde se stala chyba?“*). Chyba byla moje: plány jsem vzal z ceníku aplikace (ElevenCreative), ne z API, a počítadlo účtu jsem
  četl jako znaky.
- **Ověřeno (naše `voice_usage` proti jejich přehledu):** 2026-10-11 v3 1 933 zn. = 773 kreditů, Multilingual v2 1 651 zn. = 661 kreditů;
  2026-10-05 v3 624 zn. = 250 kreditů; 7 dní 4 208 zn. = „Character Usage 4.21K“, 1 683 kreditů = „1.68K credits“. Tedy 0,4 kreditu na znak,
  kredit = $0.0002, sazba v2 i v3 $0.08 / 1000 znaků (2026-09-25 ještě 0,5 kreditu = $0.10). Snímky `voice_quota_snapshots`
  (`character_count` / `character_limit`) jsou v kreditech: limit 103 807 = strop převodu Starteru 90 000 (3× měsíční kvóta) + dobití $2.76.
  ElevenLabs čerpá napřed kredity tarifu, dobití až po nich (help center „How does credit rollover work?“).
- **Co platí:** ElevenAPI Starter $6/měsíc = 30 000 kreditů = 75 000 znaků v2/v3 ≈ 177 IS / 200 EN single měsíčně (ownerův odhad „~170“ sedí).
  Bezpečná hladina `VOICE_SAFE_SHARE` 0,7 je ze zůstatku kreditů (dnes ≈ 430 single), ne „120 hlasů“, jak stálo v komentáři configu.
- **Opraveno hned:** `EL_PRECERPANI` ve `scripts/utils/stats.js` $0.10 → $0.08 (+ v4 $0.08, v4 Turbo $0.04 — obě umějí islandsky; nižší
  cena v4 je jen sleva do 2026-10-12); komentář `VOICE_SAFE_SHARE` v `v2/runar-config.js`; v BACKLOGu stažené mé tvrzení „tabulka
  ElevenLabs v PRICING počítá znaky špatně“ — metoda je správně, jen sazba klesla.
- **Zbývá (BACKLOG, položka „Hlas: premium ke každému čtení?“):** přepočet `RUNAR_PRICING.md` se sazbou $0.08 spolu s rozhodnutím o hlasu;
  převod znaků na kredity v bezpečné hladině `elevenlabs-proxy` a `elevenlabs-static` s příštím nasazením hlasu.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-11 (44) — Kontroly pod útokem: podstrčená chyba v čisté kopii repa musí kontrolu shodit (smoke ㊵)

- **Proč:** ve smoke je 61 kontrol a samotest (`--test`) má jen 11 — zbytek prošel jen tím případem, kvůli kterému vznikl (§25 B). Kolo 3
  kontroly je zaútočilo naostro: 19 podstrčených chyb proti 15 kontrolám, 16 chyceno hned. `verify_db_write_checked` propustila zápis
  přes alias (`var _db = sb`), `verify_write_surface` `from("user_profiles")` a `update(p)` s objektem v proměnné — i se sloupcem
  `credits_balance`. Dnes v kódu žádná taková cesta není (ověřeno grepem); stačil by ale jeden alias a nepovolený sloupec projde zeleně.
- **Co:** obě kontroly opraveny (libovolný příjemce `.from('…')`, obojí uvozovky, zápis s neviditelnými sloupci = chyba, ne tiché zelené;
  `const { error } = await …` projde). `scripts/protipriklady.py` drží útoky jako data (chyti / obchazka / nesmi); smoke ㊵ pouští jen ty,
  u nichž se od posledního úspěchu změnila kontrola, cíl v HEAD, případ nebo nástroj — upravená kontrola se tak znovu zaútočí sama
  (zkoušeno: kontrola dočasně rozbitá na `exit 0` → ㊵ červená). Cache ve společném `.git`, takže sedí i v kopii pre-push; jinak ~1 s.
- **Nová kontrola → přidej do `PRIPADY` aspoň jeden útok `chyti`;** našla-li se obcházka, zůstává jako `obchazka`. Rozhodnutí ownera
  není potřeba — vlastní kontroly, appka beze změny (2026-10-11 (15)).
- **Hranice:** útoky kryjí 15 z 61 kontrol; zbytek se doplňuje postupně (BACKLOG kolo 3 / 4). Číslo 50/75 v docích `verify_doc_values`
  záměrně jen vypisuje (ℹ), nehlásí jako chybu — beze změny.
- Affected doc(s): `CLAUDE.md` §30, `RUNAR_BACKLOG.md` kolo 3 / 4 — v témže commitu.

## 2026-10-11 (45) — Oprava (44): „46 kontrol bez útoku“ bylo nadsazené — počítal jsem jen přepínač `--test`

- **Co platí:** 61 kontrol ve smoke, `--test` má 11, útok v `scripts/protipriklady.py` 15. Mimo to pět kontrol prošlo jednorázovou mutací
  při vzniku a mají ji zapsanou v hlavičce (`verify_ask_teaser`, `verify_ending_angle`, `verify_image_aspect_key`, `verify_image_pin`,
  `verify_tree_mista`; dál ㉴ a ㉦ v DECISIONS 2026-10-09 (13), (20)) a dvě si chybu podstrčí v každém běhu (`verify_zaklad_produkce`,
  `verify_liferune_states`). Chybí jim tedy útok, který se OPAKUJE, ne útok vůbec. Princip (44) beze změny.
- **Jak se to stalo:** před zápisem (44) jsem dohledával jen slovy „protipříklady samotest“; slova „mutace“ a „podstrčit“, kterými
  kontroly svoje útoky popisují, jsem nezkusil. Ověřeno až na ownerovu otázku „zkontroloval jsi, že to tam už není?“.
- Affected doc(s): `RUNAR_BACKLOG.md` kolo 3 / 4 — v témže commitu.

## 2026-10-11 (46) — Zápis do docs: hook sám hledá v kánonu slova NOVÉHO textu; uz_vime musí běžet po poslední zprávě ownera

- **Proč:** owner se zeptal, jestli jsem před zápisem (44) ověřil, že to tam už není. Gate pustil zápis po jediném běhu `uz_vime` kdykoli
  v session a s jakýmikoli slovy; já hledal „protipříklady samotest“, kontroly ale svoje útoky popisují slovy „mutace“ a „podstrčená“.
  Odtud oprava (45) a předchůdce, kterého jsem minul: (40) z 2026-10-10 (chyba podstrčená do čisté kopie musí smoke shodit).
- **Co:** `pravidla_pri_dotyku.py` (1) pustí zápis do CLAUDE.md, `memory/` a `RUNAR_*.md` jen po `uz_vime.js` puštěném PO poslední zprávě
  ownera; (2) u zápisu skriptem vezme dlouhé řetězce, které v kánonu ještě nestojí, a po větách hledá řádky, se kterými věta sdílí aspoň
  polovinu svých vzácných slov (nejméně 3). Nálezy ukáže jednou na obsah skriptu. Výběr slov tak nezávisí na session.
  Totéž, co (26) dělá se slovy ze zprávy ownera, tady se slovy toho, co session zapisuje.
- **Díra nalezená při tom:** hook neviděl skript spuštěný přes shellovou proměnnou (`S=<scratchpad>; python $S/x.py`) — takový zápis
  do docs prošel bez gate i bez kontroly kánonu; tak jsem zapsal i (44) a první verzi tohohle záznamu. Hook teď přiřazení z téhož
  příkazu rozvede (samotest 39, 40; bez rozvedení vidí 0 znaků skriptu, s ním celý).
- **Změřeno:** první verze (celý text najednou) dala na skutečném skriptu (44) osm nálezů, všechny šum. Verze po větách dala jako první
  nález přesně (40) a druhý původ §25 B; skripty bez předchůdce (kolo 3 / 3, oprava (45)) nevypíšou nic. Trvá ~3 s (limit hooku 15 s).
  Samotest 40 stavů (nové: starý uz_vime nestačí, podobný text ukáže, totéž podruhé projde, kotva z kánonu není nový text, cizí téma projde).
- **Mez:** vidí jen text ve skriptu ze scratchpadu nebo `scripts/_patch*.py`; zápis nástrojem `commit_vlastni.py uprav` se dvěma soubory
  zatím ne. Vlastní kontrola, appka beze změny — bez ptaní (2026-10-11 (15)).
- Affected doc(s): `CLAUDE.md` §30 — v témže commitu.

## 2026-10-11 (47) — Cesta k založení stromu v aplikaci zpět: nabídky v záložce stromu i Životní runa, semínko; jedna brána „kdo vidí strom“

- **Proč:** KUKY 2026-10-11 po resetu stromu: *„smazal se na prázdno … pokud uživatel přijde do life tree, má se mu nabídnout, pokud nemá
  životní runu, nech si vyložit životní runu pro založení stromu života … vyloží si life rune a má se mu nabídnout, jestli chce zasadit
  strom … tohle všechno už bylo hotové v produkci a nevím, kam to zmizelo“*.
- **Co se našlo:** rituál z 2026-07-19 (CODE-tune: založení = Norny zdarma, příběh místo formuláře, ostatní výklady zamčené, skok do
  stromu) v kódu je a funguje (ověřeno). Zmizela **cesta k němu**: při oddělení záložky Životní runa (2026-09-11) zůstalo tlačítko
  založení jen v záložce stromu a strom bez životní runy neukazoval nic.
- **Co:** (1) v záložce stromu bez životní runy text o semínku a tlačítko do záložky Životní runa; (2) po vyložení runy v záložce Životní
  runa nabídka zasadit strom → záložka stromu (jen dokud není založený); (3) text založení ve stromě začíná semínkem (KUKY *„teď máš svoji
  životní runu jako semínko, ze kterého roste strom života“*); (4) `treeVisibleFor()` v `runar-tree.js` = jedna brána pro záložku,
  kreslení i nabídky — nabídka nesmí vést do záložky, kterou člověk nevidí (dnes jen admin).
- **Texty:** IS napřed, ověřeno korpusem a GreynirCorrect (klíče `tree_need_rune`, `lr_plant_intro`, `tree_founding_intro`).
- **Blikání při ťuknutí na strom** (KUKY): telefon přebarví celé plátno (tap highlight) — vypnuto v CSS.
- **Nezměněno:** během založení zůstávají ostatní výklady vidět, jen zamčené (§32 základ produkce); produkce dál kreslí strom ze všech
  čtení i bez založení — brána přijde s portem (`RUNAR_TREE.md` §2).
- **Ověřeno:** 11 stavů v Chrome bez okna (admin bez runy, s runou, založeno · běžný uživatel · návštěvník · rituál · IS), smoke 72/72;
  kód 985a5b2.
- Affected doc(s): `RUNAR_TREE.md` §2 (odkaz u založení) — v témže commitu.

## 2026-10-11 (48) — Brzda hlasu: převod kreditů ElevenLabs se smí vyčerpat, dobití ne; bez převodu sama 30 000 tarifu — a owner ji musí vidět

- **Owner:** *„mame hodne kreditu tak je muze vycerpat, ale potrebuju to hlidat! jakmile vycerpame nebo vyprsi jejich platnost tak omezime
  na 30.000“* — po kontrole CODE-read, která ukázala, že dnešní hladina `VOICE_SAFE_SHARE` 0,7 × `character_limit` (~72,7 tis.) při malém
  převodu sáhne do dobití a že testerských účtů se stropem 15 bude po registraci 9 (BACKLOG, položka „Pro CODE-tune — ElevenLabs po
  kontrole CODE-read“).
- **Co platí:** hlas (čtení i Kolekce) se generuje, dokud spotřeba v cyklu EL (`character_count`, kredity) + nový hlas v kreditech nepřesáhne
  `character_limit − kredity dobití`. `character_limit` = tarif 30 000 + převod + dobití a EL čerpá dobití až nakonec (DECISIONS (43)), takže:
  s převodem se čerpá i převod; když se vyčerpá nebo propadne, limit klesne a brzda je SAMA na 30 000 tarifu — žádné ruční přepnutí (§30).
  Dobití (dnes 13 800 kreditů, $2.76) zůstává nedotčené.
- **Slabé místo (pojmenované):** velikost dobití EL v odpovědi neposílá → konstanta v configu (zrcadlo v edge funkcích, smoke ⑨). Koupí-li
  owner další dobití nebo zapne automatické, konstantu je třeba zvýšit, jinak by brzda nové dobití čerpala.
- **Hlídání:** owner musí stav vidět bez otevírání ElevenLabs — zůstatek převodu, spotřebu v cyklu, kdy se brzda přepne na 30 000 a kdy
  zastavila hlas. Zadání pro CODE-tune: BACKLOG, táž položka.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka ElevenLabs) — v témže commitu; komentář `VOICE_SAFE_SHARE` v configu s implementací (CODE-tune).

## 2026-10-11 (49) — Oprava: ownerova slova o stropu hlasu byla o testerech, CODE-tune je vztáhl na všechny účty (2026-09-11 i dnes)

- **Owner 2026-10-11:** *„5 hlasů každému účtu měsíčně? co to je? kde se tohle tam vzalo? tohle je úplný nesmysl“* a po vysvětlení
  *„to je pro testery!!! to jsem řekl pro testery! jak to, že to z toho nepoznáš? kam jsi to přidal?“*
- **Co se stalo:** 2026-09-11 owner napsal *„musí být limit na hlas max 5 na měsíc! je to spíš ochutnávka pro ně, než aby to pořád využívali.
  pojedou jako premium… ať nám to taky můžou otestovat“* (přepis konverzace) — o testerech. CODE-tune z toho udělal `VOICE_MONTHLY_LIMIT`
  5 pro KAŽDÝ účet (dd6bfa9). Na tom stojí 2026-10-10 (42) („předplatitelé nejvýš `VOICE_MONTHLY_LIMIT`“), věta o hlasu v tarifech appky
  (`TIER_FEATURES`, „up to 5 … aloud each month“), nápověda (`v2/runar-help.html`, „up to {voice_n} times a month“ EN i IS) a „hlas ×5“
  v `RUNAR_PRICING.md`. 2026-10-11 (6) dostali testeři 15 a pětka zbyla jen netesterům — tedy přesně opačně, než owner myslel. Dnes jsem
  znovu jeho *„u premium by každé čtení mělo mít možnost být s hlasem!“* (řečeno o testerech, kteří jsou premium) zapsal jako směr
  pro produkci.
- **Platí:** brzdy hlasu jsou pro testování (testeři premium, 15 hlasů; kredity podle (48)). Strop hlasu pro netestery v produkci
  ownerovo rozhodnutí nemá — rozhodne se před spuštěním s cenovými hladinami (BACKLOG, položka o hlasu). Dnes netesterský účet žádný není
  (všech 5 profilů má příznak tester), takže pětka teď nikoho neomezuje.
- **Účty (owner téhož dne:** *„5 nových tester účtů jsou lidé, co pro nás budou testovat. + 2 admin účty + naše další 2 účty. takže počítáš
  jen pro těch 5 testerů, jelikož ty další 4 účty jsou naše! moje a Sigrún… proč tohle musím stále dokola opakovat?“*): testeři = 5 lidí
  z `allowed_emails` (role tester); 4 účty týmu (2 admin + 2 na test slabšího Rune Seekera, příznak tester, mimo `allowed_emails`) se do
  kapacity testerů nepočítají. Zapsáno do `CLAUDE.md` „Tier systém“, který čte každá session na začátku. Do té doby stálo jen „čtyři
  stávající účty zůstávají“ (BACKLOG, 2026-10-09) a CODE-read i CODE-tune počítali brzdy pro 7 a 9 účtů.
- **Poučení:** u každého ownerova pokynu dohledat, o KOM mluví (testeři / produkce / tým) — v té zprávě to stálo o dvě věty dál.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka o hlasu), `CLAUDE.md` „Tier systém“ — v témže commitu.

## 2026-10-11 (50) — Brzda kreditů ElevenLabs a hlídání podle (48): v kódu, nenasazeno (čeká na SQL a ownerovo ano)

- **Podle:** (48) — owner *„máme hodně kreditů, tak je může vyčerpat, ale potřebuju to hlídat! jakmile vyčerpáme nebo vyprší jejich platnost,
  tak omezíme na 30.000“*; zadání CODE-read v BACKLOGu.
- **Brzda** (commit 08b1e26): hlas jen když spotřeba v cyklu + kredity nového hlasu ≤ `character_limit` − dobití. `brzdaHlasu` a
  `EL_DOBITI_KREDITY` (13 800) v `supabase/functions/_shared/voice_usage.ts`, kredity na znak podle modelu v `_shared/el_voice.ts` — jedno
  místo pro `elevenlabs-proxy` i `elevenlabs-static`. Odchylka od zadání: konstanta NENÍ v configu se zrcadly — klient ji nepotřebuje
  (stav ukazuje VOICE z edge funkce), takže by to byla kopie navíc (§20); skripty ji čtou z `_shared`. `VOICE_SAFE_SHARE` pryč z configu
  i obou funkcí. Smoke ⑨ brzdu spouští doslova na 7 stavech a hlídá kredity na znak proti sazbě ve `stats.js`; smoke ㊵ na ni útočí
  4 podstrčenými chybami, všechny ji shodí (8f0bf93).
- **Hlídání** (commit df93dd8): VOICE ve shrine v kreditech — spotřeba proti hladině brzdy, kolik zbývá, rozpad limitu na tarif / převod /
  dobití, skupiny admin · tým (owner a Sigrún) · testeři; snímek stavu EL při hlasu nejvýš 1× denně a při každém zastavení brzdou;
  řádek „hlas EL“ v `scripts/utils/plytvani.js` (pouští ho „načti čtení a reporty“) s ⚠ na starý snímek, zastavení brzdou, hladinu
  nevystačující do resetu a převod, který nevydrží další cyklus — běží hned (čte DB). `stats.js` kredity místo „znaků“.
- **Ověřeno:** smoke ⑨ a ㊵ zeleně; VOICE se vzorovými daty v prohlížeči; `plytvani.js --kratce` a `stats.js` nad ostrou DB (stav ze
  snímku 2026-10-05: 13 919 / 103 807, brzda na 90 007, převod ~60 000, varování na 5 dní starý snímek). Funkce zatím nenasazené.
- **Zbývá:** owner pustí `sql/2026-10-11_voice_quota_snapshots_zdroje.sql` (nové zdroje snímků `daily` a `brake`), pak nasadit
  `elevenlabs-proxy`, `elevenlabs-static` a `voice-usage` (ownerovo ano).
- Affected doc(s): `RUNAR_BACKLOG.md` (položka ElevenLabs po kontrole CODE-read), `RUNAR_PRICING.md` (ElevenLabs Plan) — v témže commitu.

## 2026-10-11 (51) — Pre-commit zastaví commit, který maže řádky, jež za posledních 24 h přidala jiná session

- **Proč:** c3dfd49 (CODE-read) smazal čtyři útoky CODE-tune z `scripts/protipriklady.py`. Commit „jen svého bloku“ přes dočasný index
  sestavil soubor z pracovního stromu bez cizího bloku, který mezitím už byl v HEAD (8f0bf93). Nepushnuto, vráceno 80240e9; všiml jsem si
  jen díky „5 deletions“ ve statistice. Táž třída jako tři pathspec commity z (23) — práce jedné session zmizí v commitu druhé — jenže
  u kódu a u COMMITNUTÝCH řádků, kam pravidlo (23) nesahá.
- **Co:** `hooks/pre-commit.py` porovná řádky, které commit maže nebo mění, s řádky, které do téhož souboru za 24 h přidaly commity jiného
  autora (`-c user.name`); řádek, který za 24 h přidal i autor commitu (třeba ho vracel), cizí není. Shoda = stop s výpisem (soubor, commit,
  autor, řádek). Vědomá úprava cizího čerstvého řádku: `RUNAR_CIZI_OK="<důvod>"` (log `.git/runar-cizi.log`, `commit_vlastni` ho předá) —
  a říct to té session. Jeden `git log -p` na soubor s mazáním, ne `git blame` (ten je na velkých docích pomalý, BACKLOG 2026-10-03).
- **Ověřeno:** dočasný index a klon na 8f0bf93 — přehraný omyl c3dfd49 zastaví; CODE-tune smí mazat své čerstvé řádky; commit, který jen
  přidává, projde; třetí session mazající řádky obou zastaví; výjimka projde a zaloguje. Nalezená vlastní vada: bez e-mailu v configu
  `git var` jméno nevrátí → náhradně `GIT_AUTHOR_NAME` / `user.name`.
- **Mez:** porovnává obsah řádků (≥ 20 znaků); kratší řádky a přesuny pod jiným textem nevidí. Platí hned pro všechny session (hook běží
  z pracovního stromu). Vlastní pojistka, appka beze změny — bez ptaní (2026-10-11 (15)).
- Affected doc(s): `CLAUDE.md` §30 — v témže commitu.

## 2026-10-11 (52) — Nasazeno: brzda kreditů ElevenLabs a hlídání — elevenlabs-proxy v38, elevenlabs-static v17, voice-usage v4

- **Rozhodl:** owner 2026-10-11 *„nasaď“* (po SQL, které pustil sám: *„sql je tam“*). Kód: (50), commity 08b1e26 a df93dd8.
- **SQL (owner):** `sql/2026-10-11_voice_quota_snapshots_zdroje.sql` — ověřeno čtením `pg_constraint`: zdroje snímků `weekly`, `admin`,
  `daily`, `brake`.
- **Nasazeno (git nevidí):** elevenlabs-proxy v37 → v38, elevenlabs-static v16 → v17, voice-usage v3 → v4, `verify_jwt` false jako dřív.
  Před nasazením stažené běžící verze = repo před změnou (39bbac0) ve všech 5 souborech (tři index.ts, `_shared/el_voice.ts`,
  `_shared/voice_usage.ts`) — žádný kód mimo git; po nasazení stažené = HEAD ve všech 9 kombinacích. Živě: neplatný token proxy 401,
  static 403, voice-usage 401; bez tokenu odmítnutí — všechny tři naběhnou a sdílené moduly se načtou.
- **Hranice:** brzda se na živém hlasu ještě neprojevila (stojí kredity) — první hlas uloží i denní snímek stavu (poslední je z 2026-10-05),
  otevření VOICE ve shrine uloží snímek `admin` a ukáže stav v kreditech.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka ElevenLabs po kontrole CODE-read) — v témže commitu.

## 2026-10-11 (53) — Obnova smazaného účtu: teď ruční ze zálohy na žádost, před spuštěním „měkké smazání“ na 30 dní

- **Owner:** *„1. souhlas“* k návrhu CODE-read (BACKLOG „obnova účtu po smazání“; jeho otázka *„30 dní na smazání je dobré, třeba bude
  chtít uživatel svůj účet obnovit? jak se postupuje v takových případech?“*).
- **Teď:** `delete-account` maže hned; obnova = ruční ze šifrované zálohy, jen na žádost uživatele a jen do 30 dní (pak záloha zaniká).
  Postup stojí v `RUNAR_PRIVACY.md` „Retence + práva“. Nástroj na obnovu zatím neexistuje — CODE ho napíše a vyzkouší na kopii
  při první žádosti; zápis do produkční DB pouští owner.
- **Před spuštěním:** měkké smazání (co obnáší → BACKLOG, položka „měkké smazání účtu“). Staví CODE-tune, nasazuje owner.
- Affected doc(s): `RUNAR_PRIVACY.md` (postup), `RUNAR_BACKLOG.md` (položka) — v témže commitu.

## 2026-10-11 (54) — Shrine: záložka TESTERS (každý účet pod e-mailem, od 11. 10., součet) a rychlý odkaz z menu appky; nasazeno voice-usage v5

- **Rozhodl:** owner 2026-10-11: *„kde můžu monitorovat, kolik testerů udělalo jaká čtení, spíš číselně… a hlas, kolik to stálo, jen jednoduchý
  monitoring“* → po návrhu *„každý účet bude pod svým emailem, ať vím o koho jde a kolik udělal čtení. a pod tím součet… začneme už dneškem.“*
  K přístupu: *„bylo by fajn, kdybych měl rychlejší přístup, než se proklikávat shrine. jak to udělat? na mobil i počítač.“* Nasazení: *„nasaď“*.
- **Co** (commit 74ad59c): záložka 👥 TESTERS ve shrine (`v2/runar-testers-admin.js`) — každý účet pod e-mailem: čtení dnes a od
  2026-10-11, typy, Asky, hlasy, cena; součet. Testeři = seznam `allowed_emails` (i nezaregistrovaní), pod nimi zvlášť účty týmu
  (owner a Sigrún, CLAUDE.md „Tier systém“). Data: `voice-usage` s `{accounts:true}` (jen admin); z čtení a Asků jde ven jen `usage`,
  texty ne. Cena modelu = `readingCostUsd` (týž výpočet jako cena u čtení v deníku), hlas = kredity × `EL_KREDIT_USD` (`_shared/voice_usage.ts`).
- **Rychlý přístup:** odkaz 👥 TESTERS v menu appky (jen admin) otevře `runar-shrine.html#testers` rovnou na záložce. Proč odkaz a ne
  samostatná stránka: v nainstalované appce na iPhonu má každá ikona na ploše vlastní úložiště, samostatná stránka by chtěla nové
  přihlášení; odkaz z appky běží v jejím kontextu. Na počítači stačí záložka prohlížeče na tutéž adresu.
- **Nasazeno (git nevidí):** voice-usage v4 → v5, `verify_jwt` false. Před nasazením stažená v4 = repo před změnou (index.ts i oba
  `_shared`), po nasazení = HEAD; živě bez přihlášení 401. elevenlabs-proxy v38 a elevenlabs-static v17 mají v balíku `_shared/voice_usage.ts`
  bez nové konstanty `EL_KREDIT_USD` — nepoužívají ji, chování stejné; srovná se při jejich příštím nasazení.
- **Ověřeno:** záložka se vzorovými daty v prohlížeči (desktop i 375 px — tabulka se na telefonu posouvá do strany, stránka nepřetéká);
  dotaz do DB týmž dělením (2026-10-11): testeři 1 člověk, 5 čtení, 5 hlasů, $0.20. Živá data záložky owner uvidí po otevření (CODE se jako
  admin nepřihlásí).
- Affected doc(s): žádný jiný — kdo jsou testeři a tým, stojí v `CLAUDE.md` „Tier systém“.

## 2026-10-11 (55) — Port nového stromu do aplikace: strom v aplikaci = kód labu; založení jako brána

- **Proč:** KUKY 2026-10-11 *„8. nasadíme, chci to vidět na mých čteních. úprav ještě bude určitě pár. ale to už můžeme ladit s produkcí
  dohromady.“* Plán (24) bod 3: aplikační strom ze stejného kódu jako lab (§18).
- **Co:**
  1. `build_tree_production.py` bere skript labu doslova (lab postaví do dočasné složky) a v aplikaci ho spouští v pískovišti: falešný DOM
     pro ovládací prvky labu, plátno aplikace přes proxy. API `RunarTreeProd.render` zůstalo, přibylo `toModel`/`toCanvas`/`scale`.
     Stará ruční kopie skladby stromu (září 2026) je pryč — s labem se rozešla.
  2. Most `runar-tree.js` mluví jazykem labu: záměr jako slug (`TREE_INT_SLUG`: past/present/decision; dřív osa Noren), runy jako klíče
     labu (+ glyf pro popisek), id čtení.
  3. Založení (kánon `RUNAR_TREE.md` §2): bez založení semínko; po něm všechna čtení a zakládací Norny (`founding_reading_id`) první.
     Kdo má založení smazané resetem (owner), vidí semínko, dokud strom nezaloží.
  4. Vybranou větev kreslí lab sám, ťuknutí jde přes auto-fit labu, inspekce bez prázdných polí.
  5. Smoke ⑬ hlídá slug záměru a tabulku `TREE_INT_SLUG`; ㉹ má výjimku pro generovaný soubor (důvod u výjimky); nová ㊶ hlídá, že
     strom v aplikaci = výstup generátoru z aktuálního labu (útok v ㊵).
- **Pro práci:** commitnutá změna labu musí jít s novým `v2/runar-tree-prod.js` (jinak ㊶ zčervená) — ladí se rovnou s produkcí, jak
  owner chtěl. Strom v aplikaci dál vidí jen admin.
- **Výkon:** jedno nakreslení ~2 s při 400 čteních na středním telefonu (29); kreslení na pozadí a uložený obrázek (35) je další krok.
- **Ověřeno:** 20 kontrol ovládání, 11 stavů založení, 5 útoků na port (semínko bez založení, zakládací Norny první i z poloviny
  deníku, klíče a slugy, žádná chyba JS), smoke 73/73; kód 80e7923 + b21db41.
- **Otevřené:** posuvník při pozdním založení (Norny jdou první, takže datum u kroku 2 skočí zpět před založení) · zlaté obtažení
  větvičky čtení na posuvníku (nový strom větvičky po čteních má) → `RUNAR_BACKLOG.md`.
- Affected doc(s): `RUNAR_TREE.md` §2, §3 (tabulka), §5, §8 · `RUNAR_BACKLOG.md` (port) — v témže commitu.

## 2026-10-11 (56) — Menu pod jménem ukazuje i kolik čtení Rúnar ještě přečte nahlas (tester 15)

- **Rozhodl:** owner 2026-10-11: *„říkáme testerům, že mají jenom 15 možností Rúnarova hlasu? měli bychom!“*
- **Proč:** tester se o stropu dozvěděl až hláškou po patnáctém hlase; přehled tarifů a nápověda mu slibují „až 5“ (`VOICE_MONTHLY_LIMIT`,
  strop pro netestery, který pro produkci nikdo nerozhodl — (49)).
- **Co** (commit 4eb6905): v menu pod jménem u předplatitele (testeři jsou premium) druhý řádek pod zbývajícími čteními —
  EN *„Rúnar can still read {casts} aloud this month.“*, IS *„Rúnar getur enn lesið {casts} upphátt í þessum mánuði.“*; při nule ověřená
  `err_voice_month`. Strop podle příznaku tester jako `elevenlabs-proxy`; klient čte `voice_month_count` / `voice_month_key` a po hlasu je
  obnoví. IS: is-greynir OK (12 i 1), is-gpt-check OK ($0.0011), korpus „lesið upphátt“ 90×, „getur enn“ 1 990×, „enn lesið“ 138×.
- **Hranice:** přehled tarifů a nápověda dál píšou „až 5“ — patří k rozhodnutí o stropu hlasu pro produkci (BACKLOG, položka o hlasu).
- Affected doc(s): `RUNAR_BACKLOG.md` („Co testerům napsat dopředu“, položka o hlase) — v témže commitu.

## 2026-10-11 (57) — Založení stromu znovu funkční: tah zakládacích Noren má runy, cena „zdarma“, datum narození zůstává; smoke ㊷

- **Proč:** KUKY 2026-10-11 v produkci (snímek obrazovky založení): *„neukážou se runy. je potřeba, abys to celé prošel, že to funguje.“*
- **Co bylo špatně:** (1) tlačítko založení přepnulo do čtení Noren, ale mřížku run a čtenáře staví `startReading()`, který se při
  založení přeskočí (formulář je schovaný) — tah byl bez run; (2) řádek ceny ukazoval „stojí 2 čtení“, ač zakládací Norny jsou zdarma
  (proxy mode `founding`); (3) `startReading()` nuluje datum narození, takže by skok do stromu po založení skončil u formuláře na datum.
  Rituál z 2026-07-19 se rozbil potichu a nic to nehlásilo.
- **Co:** `startTreeFounding` nastaví tah sám (čtenář = já se životní runou, mřížka, karta tahu) bez kontroly kreditů a bez smazání data;
  `_paintSpreadCost` při založení „zdarma“ (`founding_cost`, IS = ověřený konec `tree_founding_intro`).
- **Hlídá stroj — smoke ㊷** (`scripts/verify_zalozeni_stromu.js`): celá cesta skutečnou appkou z pracovního stromu, klik po kliku —
  tlačítko ve stromě → příběh, Norny, mřížka 25 run, „zdarma“, ostatní výklady zamčené → 3 runy → odeslání jako `founding` s cenou 0 →
  po 4 s strom se zakládacími Nornami první, bez nabídky a bez formuláře na datum. Proxy i databáze podvržené jen v prohlížeči testu.
  S původním tlačítkem padá na „mřížka 0 run“; útok v ㊵.
- **Mezi session:** řádek ceny a `founding_cost` odešly do produkce už s commitem CODE-tune 4eb6905 (pathspec vzal můj necommitnutý kus);
  útok na ㊷ omylem s 1c37d3e (CODE-read), opraven přes `RUNAR_CIZI_OK` a CODE-read to ví.
- **Netvrdí:** nic o serveru (claude-proxy mode `founding` z 2026-07-19) — ten ověří až skutečné založení ownera.
- Affected doc(s): žádný (oprava vady, rituál popisuje `RUNAR_DECISIONS.md` 2026-07-19 a `RUNAR_TREE.md` §2).

## 2026-10-11 (58) — `scripts/protipriklady.py` je sdílený soubor: commit jen přes `commit_vlastni`, nástroj Edit ho nepíše

- **Proč:** píšou do něj všechny tři session (útoky na své kontroly) a za jeden den dvě kolize na témže souboru: c3dfd49 smazal čerstvé
  útoky CODE-tune (odtud pojistka (51)) a 1c37d3e přibalil necommitnutý útok CODE-tree (nahlásil CODE-tree) — přibalení cizí rozdělané
  práce pojistka (51) nevidí, ta hlídá jen mazání commitnutých řádků. Táž třída jako pathspec commity sdílených docs z (23).
- **Co:** vzor `_SDILENE` v `hooks/pre-commit.py` (jediné místo) zahrnuje `scripts/protipriklady.py`; hook `pravidla_pri_dotyku.py` si vzor
  odtud čte a nástroj Edit/Write na soubor zastaví s návodem (`cv.zapis` / `commit_vlastni.py uprav`). Ověřeno: pathspec commit souboru
  v dočasném indexu → stop, s `RUNAR_VLASTNI=1` → projde; samotest hooku 44 stavů.
- **Obecně:** další soubor, do kterého píše víc session, přidej do `_SDILENE` — jinde se seznam nevede. Vlastní pojistka — bez ptaní.
- Affected doc(s): `CLAUDE.md` §30 — v témže commitu.

## 2026-10-11 (59) — Po založení: příběh zůstává nad čtením, do stromu tlačítkem; strom v aplikaci svisle v rámu; datum narození se po čtení nemaže

- **Proč:** KUKY 2026-10-11 po skutečném založení v produkci: *„objevila se zpráva this is rooting atd. a zmizela během 2 s a je tu čtení.
  začnu číst a pár s a je pryč. 1. this is rooting před čtením zůstane celou dobu, ať si ho může uživatel přečíst. jak se objeví čtení,
  tak normálně pod touhle zprávou. 2. až si to přečtu a jsem spokojený, tak kliknu na zobrazit strom nebo něco takového. a pak teprve
  se ukáže strom. pokud chce uživatel dohledat čtení stromu, tak je v deníku. 3. strom je nepřirozeně nízko na obrazovce.“*
- **Mění** 2026-07-19 „Vyústění rituálu patří do stromu, ne do čtečky“ (313562c: po založení appka za 4 s sama přepnula do stromu).
  Vrací důvod z téhož dne „Automatický skok do stromu ZRUŠEN — vytrhával by uživatele z výkladu“ (4b1a21f). Očištěno o důvod
  tehdejšího odchodu (§21): blok `founding-done` (text + tlačítko) odešel, protože se třetí potvrzovací blok do čtečky nevešel — teď
  žádný blok nepřibyl, zůstává příběh, který už na obrazovce je, a pod čtením jediné tlačítko.
- **Co:** (1) příběh „The Rooting“ zůstává nad čtením, čtení pod ním; (2) pod čtením tlačítko ◈ TREE OF LIFE / ◈ TRÉ LÍFSINS, žádný
  samovolný skok (`DELAY_FOUNDING_TO_TREE` pryč); pohled končí jiným výkladem, dalším tahem, START OVER nebo návratem do záložky;
  (3) strom v aplikaci svisle vystředěný podle skutečného obalu (lab `state.frame` vypnutý — drží zem kvůli porovnávání), kroky historie
  drží rám celého stromu, ať strom při přehrávání neposkakuje. Zamčené ostatní výklady během založení zůstávají — (47) „Nezměněno“,
  owner potvrdil (*„8. nechat jak je. to je dobrý.“*).
- **Datum narození:** (57) obešla nulování data jen v založení; kořen byl obecný — `startReading()` a `resetReader()` nulovaly datum při
  každém čtení, takže záložka Životní runa po čtení ukázala formulář na datum a strom zmizel (do obnovení stránky, všichni přihlášení;
  ověřeno v prohlížeči). Příprava čtení datum nečte → zůstává.
- **Hlídá:** smoke ㊷ — místo skoku „po 4 s“ z (57) ověřuje příběh a tlačítko, že appka ani po 4,5 s nikam neskočí, tlačítko → strom
  v rámu, a datum po START OVER a dalším čtení (14 kroků). Kód 76f8b0f (rám) + d264031 (dokončení, datum).
- Affected doc(s): `RUNAR_TREE.md` §8 (AUTO-FIT: v aplikaci svislý rám) — v témže commitu.

## 2026-10-11 (60) — Soubory appky, do kterých píše víc session, jsou sdílené: jen `commit_vlastni`, nástroj Edit je nepíše

- **Rozšíření (58)** (tam `scripts/protipriklady.py`) na soubory appky — tentýž mechanismus, další soubory.

- **Proč:** commit CODE-tune 4eb6905 vzal necommitnuté kusy CODE-tree v `v2/runar-reading.js` a `v2/runar-translations.js` (nahlásil
  CODE-tree, BACKLOG „Struktura / refaktor“); pathspec commit bere celý soubor. Owner k volbě rozsahu: *„to je vyloženě technická otázka,
  kterou bys měl vyřešit… vy to děláte nejlépe, jak to jde“*.
- **Co:** do `_SDILENE` (pre-commit, jediné místo) přibylo `v2/runar-reading.js`, `v2/runar-translations.js`, `v2/runar-tree.js`,
  `v2/runar-reader.html`, `v2/runar-reader.css` — soubory, do kterých dnes píše víc lane. Zbytek appky dál pathspec (kolize tam nejsou).
  Proč ne celá appka: změna pravidla pro všechny lane bez doložené potřeby; přidat další soubor = jeden řádek v `_SDILENE`.
  Zápis: JS patch skript místo `io.open(…,'w')` volá `cv.zapis`, CSS/HTML/překlady `commit_vlastni.py uprav` (Edit na nich hook zastaví).
- **Ověřeno:** `commit_vlastni` s JS ve v2/ dostane do commitu i zvýšenou `sw.js` a nechá čistý index (dočasný klon s hooky); pre-commit
  pathspec commit `runar-reader.css` zastaví, `RUNAR_VLASTNI=1` pustí, `runar-auth.js` pustí; hook čte vzor i na víc řádcích (samotest 48).
- Affected doc(s): `CLAUDE.md` §1 a seznam souborů — v témže commitu.

## 2026-10-11 (61) — Hlas ke každému čtení, jednou: hlídá ho server a v deníku se dá pustit znovu (měsíční strop 5 pryč)

- **Rozhodl:** owner 2026-10-11: *„žádný měsíční strop 5 hlasů není!!! … to bylo pro testery, když jsem tvořil jejich účty“*; k nabídce
  CODE-tune (hlas jednou ke každému čtení, hlídá server — nebo 1 hlas za den): *„jo varianta 7 [je] dobře“*; k slovu „jednou“: *„vytvoří
  se čtení, uloží do databáze a může přehrát znova v deníku ne? aha to tam nemáme. byl by to velký problém? … ok udělej, pokud to nejde
  udělat lépe a je to nejlepší řešení“*.
- **Proč:** čtení drží jednotky tarifu, takže hlas ke každému čtení má horní mez sám od sebe — nejhorší měsíc Premium IS (75 Single
  s hlasem a všemi Asky) $4.09, Standard IS $2.40 (`scripts/utils/pricing_tabulka.js`); 1 hlas za den by ušetřil jen ~$1.4 a vzal slib
  *„u premium by každé čtení mělo mít možnost být s hlasem“* (owner 2026-10-11). Ale elevenlabs-proxy do té doby přečetl JAKÝKOLI text do
  3 000 znaků 5× za minutu — „jedno čtení = jeden hlas“ hlídalo jen tlačítko v prohlížeči; bez měsíčního stropu by jeden účet se skriptem
  spálil 6 000 kreditů ElevenLabs za minutu. Proto server váže hlas na čtení.
- **Co:**
  1. Uložené čtení: appka posílá `reading_id`, server si text vezme z deníku (bez řádku ✦, jako appka) a čte jen vlastní čtení. Zazní
     jednou (`voice_tickets`, zámek PŘED voláním ElevenLabs, při jeho selhání se uvolní) a audio se uloží do soukromého úložiště
     `reading-voice`; další přehrání (ve čtení i v deníku) = uložený soubor přes podepsaný odkaz, ElevenLabs nic nestojí.
  2. Neuložené čtení (pro někoho jiného u netestera, nebo když zápis selhal): claude-proxy přidá podpis (`_shared/voice_ticket.ts`, HMAC
     z tajemství serveru); elevenlabs-proxy přečte jen přesně ten text, tomu uživateli, jednou. Text se neukládá.
  3. Zakládací Norny hlas nemají ani na serveru (do té doby jen skryté tlačítko). Admin smí text bez čtení (Teach ve shrine).
  4. `VOICE_MONTHLY_LIMIT` (5) zrušen všude (proxy, config, appka, nápověda, tarify, PRICING); testeři dál `VOICE_MONTHLY_LIMIT_TESTER`
     15 + brzda kreditů, dokud jedeme Starter. Menu ukazuje počet hlasů jen testerovi.
  5. Hlas patří ke čtení, které je NA OBRAZOVCE: id a podpis se drží u textu jazyka (přepnutí jazyka vytvoří nové čtení; bez toho by
     po návratu zazněl jiný text — nalezeno při mapování cest, ověřeno v prohlížeči).
  6. Deník: u single i výkladu tlačítko hlasu (kromě zakládacích Noren); tlačítko Kolekce u single zůstává.
  7. Texty: tarify (*„Rúnar les hverja spá upphátt.“* / *„Rúnar’s voice reads every rune reading aloud.“*), nápověda, zásady soukromí
     (řádek o uloženém hlasu; ElevenLabs dostane text jen při prvním přečtení) — IS ověřena (greynir, gpt-check, korpus; CLAUDE.md §2).
     `delete-account` maže i soubory hlasu.
- **Návrat k opuštěnému (CLAUDE.md §21):** táž brána (#2b) se 2026-08-03 nasadila a do hodiny vracela — stála jen na `_lastReadingId`,
  takže čtení bez něj (tehdy strom / životní runa a „pro někoho jiného“) dostala „Rúnar odpočívá“, a nikdo ji neproklikal. Očištěno:
  všechny cesty k hlasu zmapované (čtení a 4 výklady, deník, pro někoho jiného, přepnutí jazyka, zakládací Norny, Teach; životní runa
  a rozbor jména hlas dnes nemají), neuložené čtení nese podpis, appku proklikává v prohlížeči smoke ㊹, server hlídá smoke ㊸.
- **Hranice:** podpis dostane jen obyčejné čtení (claude-proxy mode ""), a to až po odečtení jednotky — víc hlasů než čtení nejde.
  Přehrání uloženého hlasu je zdarma, ale jde přes minutový limit. Selže-li uložení souboru, hlas zazněl a podruhé už ne (`voice_used`) —
  radši než platit znovu. Uložený hlas zůstává po dobu účtu, i u čtení, která Rune Seeker v deníku už nevidí. Naživo neověřeno (owner).
- **Od ownera:** SQL `sql/2026-10-11_hlas_ke_cteni.sql`, nasazení claude-proxy, elevenlabs-proxy a delete-account; pak čtení → hlas →
  totéž čtení v deníku znovu.
- Affected doc(s): `RUNAR_PRICING.md` (náklad, marže, projekce a tarify EL s hlasem ke každému čtení), `RUNAR_PRIVACY.md` (uložený hlas),
  `RUNAR_BACKLOG.md` (strop pro produkci, #2b, nové položky) — v témže commitu.
- Odvolává se na: 2026-08-03 (#2b a jeho vrácení), 2026-10-10 (42), 2026-10-11 (48), (49), (56).

## 2026-10-11 (62) — Záložka stromu: plátno oříznuté na strom (koruna hned pod lištou, posuvník hned pod kořeny), RESET dole, „celý strom“ nad +

- **Proč:** KUKY 2026-10-11 (snímek z produkce): *„pořád může jít výš. na mobilu to bude problém. má být hned pod lajnou rune reading
  deník collection. rozumně pod ní. tlačítko reset může být někde dole. posuvník mnohem blíže kořenům. a měl by se posouvat dynamicky
  s tím, jak roste strom. reset button zoom by se měl objevit nad + a ne pod mínus a posouvat obě tlačítka nahoru.“*
- **Mění (59) bod 3** (strom svisle vystředěný v plátně 560×900): vystředění nechávalo prázdno nad korunou i pod kořeny. Teď se plátno
  ořízne na obal stromu: výška plátna = výška stromu (koruna 10 px pod horním okrajem, kořeny 10 px nad dolním), měřítko beze změny;
  posuvník je hned pod scénou a s rostoucím stromem jde níž. Přehrávání historie drží rám celého stromu (posun i výšku), ať strom ani
  posuvník neposkakují; mladší strom, který by se do rámu nevešel, rám jen zvětší. Lab beze změny (rám vypnutý, drží zem kvůli porovnávání).
- **Dál:** scéna bez vlastního horního okraje (pod lištou jen běžná mezera záložek); tester bar (RESET TREE) na konec záložky;
  „celý strom“ se při přiblížení objeví NAD + a + s − zůstanou na místě (do té doby se objevil pod − a obě tlačítka posunul nahoru).
- **Ověřeno:** smoke ㊷ (18 kroků) měří nakreslené pixely — první a poslední řádek kresby 10 px od okrajů plátna, posuvník 12 px pod
  scénou, výška při přehrávání stejná, + se při zobrazení „celý strom“ nehne, tester bar pod stromem; snímky z prohlížeče na telefonu
  (390 px) i počítači s logem 388 čtení (tlačítka kořeny nezakrývají).
- Affected doc(s): `RUNAR_TREE.md` §8 (AUTO-FIT, poznámka o rámu aplikace) — v témže commitu.

## 2026-10-11 (63) — Nasazeno: hlas ke každému čtení (SQL + claude-proxy v83, elevenlabs-proxy v39, delete-account v10)

- **Owner:** spustil `sql/2026-10-11_hlas_ke_cteni.sql` a napsal *„sql je tam. nasaď“*.
- **Ověřeno:** v DB tabulka `voice_tickets` (RLS zapnuté, klient bez grantů) a soukromé úložiště `reading-voice` (limit 10 MB). Nasazené
  funkce stažené zpět = HEAD 51e120f včetně `_shared/voice_ticket.ts`; před nasazením běželo totéž co repo před změnou (žádný drift).
  Bez přihlášení odmítají: claude-proxy 401, elevenlabs-proxy `unauthorized`, delete-account `Not authenticated` / `Invalid session`.
- **Naživo neověřeno:** hlas přihlášeného (čtení → hlas → totéž čtení v deníku) — přihlásit se Code nesmí, zkouší owner; po jeho zkoušce se
  z DB ověří `voice_tickets` (cesta k souboru) a `voice_usage` (jeden hlas na čtení).
- S nasazením claude-proxy šla i oprava komentáře clampu `max_tokens` (BACKLOG, položka „s příštím nasazením claude-proxy“).
- Odvolává se na: 2026-10-11 (61).

## 2026-10-11 (64) — Deník: jen hlas čtení („Hear the reading“); Rúnarova slova o runě patří jen do Kolekce

- **Rozhodl:** owner 2026-10-11 k otázce o dvou tlačítkách hlasu v deníku: *„5. vyndat z deníku · něco ‚hear the reading‘ by znělo asi
  lépe · z kolekce? to je určitě špatně. ty mají být jen v kolekci.“*
- **Co:** z deníku pryč tlačítko „♪ RÚNAR'S VOICE“ (statické audio Kolekce, `playJournalAudio`) i jeho klíče `jcard_audio_btn`,
  `audio_loading/none/playing/error`. Tlačítko hlasu čtení má vlastní popisek `jcard_voice_btn`: EN *„ᚢ HEAR THE READING“*, IS
  *„ᚢ HLUSTA Á LESTURINN“* (greynir a gpt-check bez nálezu, korpus „hlusta á lesturinn“ 17×). Ve čtení zůstává „ᚢ HEAR RÚNAR SPEAK“.
- **Ověřeno:** owner naživo (čtení → hlas → totéž čtení v deníku → přehrání); v DB 1 zámek s uloženým souborem (432 kB, 27 s) a od
  nasazení 1 hlas z ElevenLabs (334 znaků) — zaplaceno jednou, přehrání z úložiště. Tím je ověřené i (63). Smoke ㊹ hlídá, že deník
  tlačítko Kolekce nemá a popisek zní „hear the reading“.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Deník: dvě tlačítka hlasu“) — v témže commitu.
- **Bod 6 záznamu (61) („tlačítko Kolekce u single zůstává“) tím neplatí.**
- Odvolává se na: 2026-10-11 (61), (63).

## 2026-10-11 (65) — Okno „Where to start“: jednou pro každého, i návštěvníka; ukáže Kolekci a zasune se do „How a reading works“

- **Rozhodl:** owner 2026-10-11: *„chci udělat pop up window pro všechny uživatele od visitora. where to start, to learn about runes and
  how to understand the reading… najdete v rune collection pod každou runou… pop up, které se objeví poprvé… tak by se to okno viditelně
  schovalo do How a reading works. viditelně se tam musí nějakým hezkým efektem zasunout, zajet, aby ukázalo, kde se má uživatel koukat.“*
  K plánu CODE-tune (text, runa Ansuz, paměť v prohlížeči): *„ano, udělej to“*.
- **Proč:** číst runy, a hlavně to, co Rúnar říká, není napoprvé samozřejmé; vysvětlení stojí v Kolekci pod každou runou („How Rúnar sees
  the rune“) a v „How a reading works“ — ale kdo tam nezabloudí, nenajde ho.
- **Co:**
  1. Okno se ukáže jednou (pamatuje si to prohlížeč, `runar_wts_seen`, ne účet), každému včetně návštěvníka, ~1,8 s po otevření appky,
     jen na obrazovce čtení a nikdy přes jiné okno (zkouší to znovu, dokud je jiné otevřené).
  2. Texty (`wts_*` v UI_TEXT, EN schválil owner; IS psáno islandsky a ověřeno — greynir, gpt-check, korpus): *„I speak in images, not
     in plain answers…“* / *„Ég svara ekki beint, ég tala í gegnum myndir…“*; tlačítka *„OPEN THE RUNES COLLECTION“* · *„LATER“*.
  3. Vzhled = okna appky (`.modal`, `.btn-full`), nahoře runa Ansuz naší kresbou (`data-rune-glyph`).
  4. Zavření (obě tlačítka, ✕, Esc): appka posune „How a reading works“ do horní třetiny obrazovky, karta k němu letí a zmenší se na šířku
     jeho textu, závoj zmizí a popisek se dvakrát rozzáří; „Open the Runes Collection“ pak otevře Kolekci. Bez animací
     (prefers-reduced-motion) jen skok k popisku a rozzáření.
- **Nalezeno při ověřování:** první verze let neměla — appka posunula popisek doprostřed obrazovky, kde stojí i okno, a popisek je tlačítko
  přes celou šířku karty; okno jen zprůhlednělo na místě. Proto se cílí na text popisku a smoke ㊺ let MĚŘÍ (střed karty doletí na text
  popisku: telefon 246 → 0 px, šířka 350 → 166 px; počítač 233 → 0 px, 420 → 166 px).
- **Hranice:** na novém zařízení (nebo po smazání dat prohlížeče) se okno ukáže znovu. Ostatní kontroly v prohlížeči (㉼ ㊷ ㊹) s oknem
  procházejí. Neověřeno naživo na skutečném telefonu (owner).
- **Vztah k dřívějšímu:** `RUNAR_DESIGN.md` „žádné uvítací okno při přihlášení“ (2026-06-07) platí dál — tohle není pozdrav při
  přihlášení, ale jednorázový ukazatel; doc dostal odkaz sem.
- Affected doc(s): `RUNAR_DESIGN.md` (odkaz u „žádné uvítací okno“), `RUNAR_BACKLOG.md` (zásady: seznam toho, co drží úložiště
  prohlížeče) — v témže commitu.

## 2026-10-11 (66) — Lab stromu: „rozevření kořenů“ zase působí (směr, ne stavba), čtení ownera z produkce do labu, 8 mrtvých posuvníků do ODLOŽENO

- **Proč:** KUKY 2026-10-11: *„ono nemusí měnit moje rozhodnutí o kořenech. potřebuju jim jen dodat jiný směr. měly by vypadat víc jako 5 … možná
  nejlepší bude, když převedeš moje čtení do labu a tak to můžeme ladit?“* a *„tak jsou v labu mrtvé funkce. dole u kořenů …“*.
- **Rozevření kořenů** (`rootsT.fan`) bylo od ramen (2026-10-10) mrtvé — směr kořene dává zrcadlo koruny (`_SL.rdev`) nebo kořen matky (`dirO`);
  změřeno na jeho stromě: −1,6 i 1,6 = tytéž body. Teď v režimu ramen otočí celý kořen kolem paty, odklon tětivy od svislice × (1 + fan), až po
  všech pravidlech (návraty, Norny, seeking), strop 63°. Mění jen směr, ne stavbu (2026-10-10 (23)); relativní stočení z (3) a (13) zůstává.
  Jeho strom: 0 → kořeny 0,44 šířky koruny · 0,6 → 0,55 · 1,0 → 0,61 (varianta 5 bez stočení = 0,65), žádný kořen nad zemí.
- **Čtení ownera do labu:** `node scripts/utils/lab_moje_cteni.js` (jeho účet z produkce, převod `readingsToTreeLog` jako aplikace, zakládací
  Norny první) → v labu tlačítko MOJE ČTENÍ Z PRODUKCE. Lab měl starší vlastní log (388 čtení, staré Norny) a se stejným nastavením vypadal jinak
  (koruna 879 × 1332). Soubor nese jen runy, oblast, záměr a seeking a je v `.gitignore` (repo je veřejné).
- **Mrtvé posuvníky:** audit všech posuvníků na jeho stromě z produkce (výchozí hodnoty, min → max): `maxMains`, `exitFloor`, `intZone`,
  `bendStr`, `bendK`, `bendN`, `exitMinPx`, `gradLen` 0,0 % — přebila je stavba ramen; jsou ve sbaleném ODLOŽENO, nic se nemaže. WebGL páky
  žijí jen v režimu WebGL (beze změny).
- **Produkce beze změny:** výchozí rozevření 0; otisk stromu ownera, stromu z labu i semínka stejný před a po (kód dfc44f7). Rozevření do
  produkce až s hodnotou, kterou owner v labu na svých čteních schválí.
- Affected doc(s): `RUNAR_TREE_MAP.md` §10 (rozevření) a §11 (posuvníky, čtení do labu) — v témže commitu.

## 2026-10-11 (67) — Datum v deníku islandsky i v prohlížeči bez islandských dat: jeden pomocník `datumUI` pro deník i strom

- **Proč:** chyba od CODE-read, owner *„ok, jeď ty tři chyby“*. Deník psal islandskému uživateli „May 21, 2026“: Chrome na Windows islandská
  data nemá (`Intl.DateTimeFormat.supportedLocalesOf(['is-IS'])` → `[]`) a `toLocaleDateString('is-IS')` pak vrátí angličtinu. Strom měl
  zálohu ve vlastní kopii (CODE-tree, číselné datum), deník žádnou; CODE-tree v BACKLOGu navrhl jeden pomocník pro oba (§18).
- **Co:** `datumUI(iso, lng)` v `v2/runar-utils.js` — s islandskými daty „21. maí 2026“, bez nich islandské číselné „21.5.2026“ (nikdy anglický
  měsíc), anglicky „21 May 2026“, žádné nebo neplatné datum = prázdno. Deník ho volá, `_treeDatum` ve stromě na něj jen deleguje (řádky
  CODE-tree z téhož dne, vědomě přes `RUNAR_CIZI_OK`, CODE-tree dostal zprávu).
- **Hlídá smoke ㊻** (`scripts/verify_datum_ui.js`): produkční deník i strom s islandskými daty i bez nich, zdroj (mimo `datumUI` žádné
  'is-IS' ani datum či číslo v jazyce uživatele) a skutečný Chrome bez okna — ten islandská data nemá a deník ukáže „21.5.2026“. Útoky
  v protipříkladech (stará cesta deníku, záloha pryč, strom vlastní cestou).
- **Hranice:** s daty a bez nich se formát liší („21. maí 2026“ / „21.5.2026“), obojí je islandsky správně; jeden formát všude by chtěl vlastní
  seznam zkratek měsíců, tedy kopii dat, která má prohlížeč. Android a iPhone neověřeny — (C) pouští jen Chrome na Windows.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Deník: islandské datum…“ odškrtnutá) — v témže commitu.

## 2026-10-11 (68) — Hlášení z appky nese verzi kódu, který v okně běží (a nasazenou, když se liší)

- **Proč:** chyba od CODE-read (BACKLOG 2026-10-09), owner *„ok, jeď ty tři chyby“*. Hlášení 24c6c548 (8. 10.) neslo `v564` a popisovalo
  chybu opravenou ve v564: reportér bral verzi z čerstvě staženého `sw.js`, tedy nasazenou, kdežto okno jelo na JS ze staré cache service
  workeru. Pod workerem nebyl nasazený ani ten `sw.js` — worker ho vracel z cache stejně jako JS.
- **Co:** `v2/runar-verze.js` (`RUNAR_VERZE`) je v precache spolu s ostatním JS a reader ho načítá před reportérem, takže okno zná verzi
  kódu, který opravdu běží. Píše ho jen `hooks/pre-commit.py` při bumpu `sw.js` (automatický bump, ručně staged `sw.js`, oprava downgradu).
  Worker `sw.js` nechytá, reportér z něj čte nasazenou verzi ze sítě. `app_version` = běžící; liší-li se nasazená, obě: „v657 (now v659)“
  (štítek pro adminy anglicky, §31; vejde se i do upozornění, `notify-report` stříhá na 16 znaků).
- **Proč ne návrh z BACKLOGu** (verzi zapisovat přímo do `runar-reporter.js`): hook by při každém commitu stagoval soubor, do kterého píšou
  session, a vzal by s ním cizí rozdělanou práci; soubor, který píše jen hook, to riziko nemá (jako číslo v `sw.js`). Dotaz na worker
  (`postMessage`) taky ne: worker zná jen jméno své cache, ale do ní se na pozadí ukládají i novější soubory (cache-first s aktualizací),
  takže okno může běžet na novém kódu pod starým jménem.
- **Hlídá smoke ㊼** (`scripts/verify_verze_hlaseni.js`): `runar-verze.js` = `sw.js`, precache, pořadí v readeru; skutečný prohlížeč se
  service workerem ve čtyřech stavech — první návštěva „v658“, pod workerem „v658“, nasazená v659 a okno na staré „v658 (now v659)“, po
  aktualizaci workeru „v659“; hlášení odeslané skutečným panelem, databáze zablokovaná. Hook ověřen v dočasném repu (5 cest). Útoky
  v protipříkladech.
- **Hranice:** telefon neověřen (iOS a Android aktualizují worker po svém); když CDN vrátí část souborů novou a část starou, verze patří
  k `runar-verze.js`, ne ke každému souboru. Hook běží z pracovního stromu, takže pro commity všech session platí od zápisu.
- Affected doc(s): `CLAUDE.md` (soubory a pořadí načítání), `RUNAR_BACKLOG.md` (položka odškrtnutá) — v témže commitu.

## 2026-10-11 (69) — Žádná rovná větev rovně dolů: oprava přetečení úhlu v seekingu + pravidlo 45° (v produkci)

- **Proč:** KUKY 2026-10-11 ke snímku z produkce: *„žádná větev by neměla jít jako rovný klacek rovně dolů. do strany klidně … když je
  zakřivená, tak je to v pohodě“*; po ukázce nanečisto: *„8. ano, pusť opravu větve do produkce“*.
- **Co:** (1) `bendSpine` a `bendRootPaths` počítají rozdíl úhlů přes ±180° — do té doby Confirmation stočila úsek větve mířící vlevo kolem
  vodorovné až o 60° (povýšená Hagalaz z Eihwazu na jeho stromě 23° od svislice místo 83°) a průměr úhlů mohl obrátit „nahoru“;
  (2) v `growBranch` se rovná větev (tětiva / délka ≥ 0,9) strmější než 45° od svislice dolů natočí kolem paty ven na 45° — ramena,
  vedlejší i větvičky, větvičky rostou až z natočené; zakřivené ne, kořeny ne. Patch nanečisto `docs/archive/tree/2026-10-11_nanecisto_uhel_dolu.patch`
  použit beze změny.
- **Změřeno (jeho strom z produkce, 471 čtení):** rovných větví do 30° od svislice 35 → 0, do 44° 56 → 0; kořeny beze změny (šířka 591 → 592),
  semínko bod po bodu stejné; snímek z aplikace bez rovné větve vlevo dole.
- Affected doc(s): `RUNAR_TREE_MAP.md` §7 (bod 7); `RUNAR_BACKLOG.md` (položka o rovné větvi a kořenech, část větve hotová) — v témže commitu.

## 2026-10-11 (70) — Čitelnost appky: tři nálezy z procházky CODE-read opravené a dva stroje, které je hlídají (smoke ㊽, ㊾)

- **Proč:** owner *„ano, udělej ty tři chyby“* (nálezy CODE-read z procházky appky jako návštěvník, `RUNAR_BACKLOG.md`). Všechny tři prošly
  kontrolami, protože pravidla (§5 „--dim nikdy pro text“, §2 a §10 „texty z UI_TEXT“) hlídal jen člověk očima.
- **Co:** (1) upozornění „not professional advice“ bez průhlednosti → 7,7 : 1 (bylo 2,41 : 1 ≈ --dim, vzor `.credit-note`), stejně „Last updated“
  v zásadách (2,14 : 1). (2) Islandská nápověda: jména v tabulce tierů z `TIERS`, karta z `VOCAB` jako v menu appky („+ RUNE READING CARD“ /
  „+ RÚNAKORT“ — „+ READING CARD“ bylo špatně i anglicky), „soon“ / „brátt“. (3) Okno přepnutí jazyka po čtení z UI_TEXT v jazyce, ve kterém
  člověk čte, cena z `SPREAD_COSTS` jednotkou `VOCAB` (dřív „uses one credit“ i předplatiteli a testerovi); hláška hlasu při výpadku z UI_TEXT
  (dřív „Voice error: …“ anglicky). Islandština okna psaná islandsky a ověřená nástroji §2 (greynir, korpus, is-gpt-check bez nálezu).
- **Stroje:** smoke ㊽ (`scripts/verify_citelnost.js`, skutečný prohlížeč, reader návštěvník + nápověda + zásady, EN i IS): (A) kontrast každého
  viditelného textu aspoň **3 : 1** — rozhodnutí: §5 se čte jako „viditelně nad --dim“ (--dim samo 2,2 : 1), ne jako doporučení WCAG 4,5 : 1;
  19 textů mezi 3 a 4,5 (hlavně popisky nápovědy a zásad) jen vypíše a čekají v BACKLOGu na ownera; neaktivní ovládání (zamčené pilulky a runy)
  je výjimka. (B) zaseklá angličtina v IS (logika ručního `scripts/i18n-diff.js`, jména Rúnar a Agndofa se napřed vyjmou). (C) okno přepnutí
  jazyka skutečnou cestou `setLang`. Smoke ㊾ (`scripts/verify_en_natvrdo.js`): ráčna na anglický text natvrdo v JS readeru, který jde do
  stránky; na stavu před opravou chytí všech 5 míst, falešný poplach nemá. Útoky v protipříkladech na každou část.
- **Hranice:** ㊽ prochází z přihlášené appky jen okno přepnutí jazyka. Deník po přepnutí jazyka (nález CODE-read 2026-10-11) zatím nehlídá
  nic. ㊾ nevidí text složený do proměnné a zapsaný jinde.
- Affected doc(s): `RUNAR_BACKLOG.md` (tři položky odškrtnuté, 19 slabších textů pro ownera) — v commitech oprav.

## 2026-10-11 (71) — Deník po přepnutí jazyka: překreslí ho setLang se stejným filtrem a otevřenými kartami, ne updateUIText

- **Proč:** nález CODE-read z procházky přihlášené appky — Deník po přepnutí jazyka zůstal v původní řeči. Ověřením se ukázalo, že v produkci
  ho překresloval `_updateGateTexts` v `updateUIText` z `_journalCache` (ukázková čtení v jejich testu `_journalCache` neplnila), jenže celý:
  zahodil aktivní filtr, zaklapl otevřené karty a stav v `updateUIText` porušoval §14.
- **Co:** `prekresliDenik` (`v2/runar-journal.js`) volá `setLang` na záložce Deník: překreslí načtená čtení s aktivním filtrem (`filterJournal`),
  otevřené karty znovu otevře a Rune Seekerovi obnoví pruh s počtem čtení; nic znovu nenačítá. Překreslení z `_updateGateTexts` je pryč.
- **Hlídá smoke ㊽ (D):** Deník se dvěma ukázkovými čteními, otevřená karta, přepnutí IS → EN přímo na záložce — žádný text rozhraní nezůstane
  stejný (oba směry naráz, i islandština v anglické appce), karta zůstane otevřená a filtr jazykem drží (1 čtení ze 2). Útoky v protipříkladech.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka CODE-read odškrtnutá s upřesněnou příčinou) — v témže commitu.

## 2026-10-11 (72) — Rozevření kořenů 0,8 jako výchozí (v produkci)

- **Proč:** KUKY 2026-10-11 po ladění v labu na svých čteních: *„rozevření kořenů 0.8, dej to do produkce“* (cíl „víc jako varianta 5“,
  rozhodnutí o kořenech beze změny — 2026-10-11 (66)).
- **Co:** výchozí `rootsT.fan` 0 → 0,8 v `build_crown_composer.py`; aplikace bere výchozí hodnoty z labu. Otočí celý kořen kolem paty:
  odklon × 1,8, strop 63°, stavba kořene a relativní stočení (3), (13) zůstávají.
- **Změřeno (jeho strom z produkce, 471 čtení):** kořeny 0,45 → 0,58 šířky koruny (šířka 592 → 772, hloubka 651 → 570), žádný kořen nad
  zemí; semínko (strom bez čtení) bod po bodu stejné — rozevření se ho netýká.
- Affected doc(s): `RUNAR_TREE_MAP.md` §10 (výchozí hodnota); `RUNAR_BACKLOG.md` (položka o rovné větvi a kořenech uzavřena) — v témže commitu.

## 2026-10-12 (1) — Statická čtení run v Kolekci zůstávají, jak jsou (i tam, kde mluví o nitru čtenáře)

- **Proč:** nález CODE-read z procházky appky 2026-10-11 — statická čtení v Kolekci (např. Fehu IS „Það sem þú hefur nært í kyrrðinni er
  farið að taka rætur…“) tvrdí, co se děje v nitru čtenáře, což kánon živému čtení zakazuje (memory `rozkaz-a-studene-cteni-hranice`).
  Owner 2026-10-12: *„statická čtení v Kolekci tvrdí, co se děje v nitru čtenáře; nechavame.“*
- **Co:** nic se nepřegenerovává ani nepřepisuje (`runar_static_audio`, hlas). Hranice: rozhodnutí se týká výhrady „nitro čtenáře“;
  zvláštní položka „Statické čtení Dagaz“ (rozpor s popisem runy, owner 2026-09-24 „necháme na později“) zůstává otevřená, jak byla.
  Navazuje na ownerovo „zatím nechat, bude jich víc k opravě“ u statických čtení (BACKLOG, rozbor 2026-09-24 bod 15, ⏸ beze změny) —
  tamto je o souladu s popisy run, tohle o nitru čtenáře; obojí zůstává na ownerovi.
  Nález se znovu nepředkládá, dokud owner sám nezmíní, že mu statické čtení vadí.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka z procházky zavřená ✖) — v témže commitu.

## 2026-10-12 (2) — Selhané načtení profilu se už nevydává za nový účet: druhý pokus, pak hláška a „zkusit znovu“

- **Proč:** owner *„udělej i tu položku s načtením profilu“* (nález CODE-read, BACKLOG). `fetchUserProfile` chybu nečetl — Supabase výpadek
  sítě nevyhodí, vrátí `{ error }` — a appka se pak tvářila, že je člověk nový: Životní runa se znovu ptala „When were you born?“ i toho, kdo
  datum i hotové čtení má, pruh nad formulářem hlásil vyčerpané volné čtení i předplatiteli a vyskočila výzva ke jménu. Placení nehrozilo
  (druhou životní runu server odmítne), ale vypadalo to, jako by appka zapomněla, co člověk má.
- **Co:** chyba z databáze → jeden druhý pokus po 1,5 s; když selže i ten, `profileLoadFailed`: Životní runa a strom ukážou hlášku
  (`profile_load_err`, vzor `journal_load_err`) a tlačítko „REYNDU AFTUR“ / „TRY AGAIN“ (`znovuNactiProfil`), appka ukáže hlášku i jako toast,
  nevyskočí výzva ke jménu ani upozornění na obnovu, a po návratu sítě se profil načte sám. Pruh nad formulářem se bez načteného profilu
  neukazuje vůbec — tím zmizelo i krátké probliknutí „vyčerpáno“ při každém přihlášení. Prázdný profil bez chyby (nový účet) se chová jako dřív.
- **Islandština:** psaná islandsky po vzoru `journal_load_err`; greynir („Reyna aftur.“ nerozebral → „Reyndu aftur.“), korpus („sækja
  upplýsingarnar“ 44, „reyndu aftur“ 370) a is-gpt-check bez nálezu.
- **Hlídá smoke ㊽ (F):** skutečná cesta `fetchUserProfile` proti zablokované databázi — hláška se „zkusit znovu“, žádný formulář na datum,
  žádný pruh, žádná výzva ke jménu. Útoky v protipříkladech (chyba zase přejitá, pruh zase bez profilu).
- Affected doc(s): `RUNAR_BACKLOG.md` (položka CODE-read odškrtnutá) — v témže commitu.

## 2026-10-12 (3) — BACKLOG proti aktuálnímu stavu: hotové do archivu, výzkum promptu odložen (prompt prakticky hotový)

- **Proč:** owner 2026-10-12 *„neni ten backlog moc velky?“* (3 925 řádků, pravidlo ~200) a *„je potřeba projít všechno pozorně proti aktuálnímu
  stavu. nedivil bych se, kdyby něco už bylo hotové, ale nebylo odškrtnuté. pozor na zdvojování věcí“* · *„prompt už je prakticky hotovo.
  takže pozor na to, co tam leží.“* Výzkumné nápady k promptu v BACKLOGu vypadaly jako úkoly a mohly svést další session k zásahům do
  hotového promptu; hotové položky (SMTP přes Brevo, druhý Ask, sol, úhel [4] …) tam stály dál jako otevřené.
- **Co:** všech 207 otevřených položek a sekce bez políček přečteny a ověřeny proti kódu, git logu a DECISIONS. Hotové a zdvojené →
  `docs/archive/RUNAR_BACKLOG_hotovo.md` (s důvodem a dokladem u každé); výzkum a nápady k promptu, obrazům, Asku, Vegvísir a staré sweepy →
  `docs/archive/RUNAR_BACKLOG_odlozene.md` jako ⏸ (nejsou to úkoly ani potvrzeně hotové; vrací se, až se vada objeví v nových čteních a owner
  na ni upozorní — CLAUDE.md §30); záznam kol 1–3 kontroly architektury → `RUNAR_BACKLOG_kontrola-architektury.md`. Přesun doslova, ověřeno
  porovnáním řádků (ztratila se jen prázdná sekce „Launch blockers“). `uz_vime.js` prohledává všechny tři archivy (hotové ✅, odložené ⏸);
  hotové položky starší 48 h odnáší opakovatelně `scripts/utils/backlog_uklid.py`. Výsledek: BACKLOG 3 925 → ~800 řádků, 86 otevřených.
- **Hranice:** ownerovy dřívější podněty k promptu (obraz × oblast, stav domova, Podkova, „unshown“, slova oblasti, víc konců s otázkou)
  jsou v odložených, ne zavřené. Stromové položky (lane CODE-tree) ani sekci „Kontrola návštěvníka“ (CODE-tune) jsem nesoudil.
- Affected doc(s): `RUNAR_BACKLOG.md` (nová sekce „Čtení a islandština — co zbývá“, hlavička); `RUNAR_PRIVACY.md` (zrušená fronta „→ Sigrún“,
  nález téhož průchodu) — v témže commitu.

## 2026-10-12 (4) — Úložiště prohlížeče: fronta neuložených čtení patří účtu, který ji vytvořil; pryč data, která appka nečte

- **Proč:** inventura úložiště prohlížeče pro zásady soukromí (BACKLOG „Zásady soukromí: výčet…“; kontrola GDPR CODE-read 2026-10-12,
  bod 7). Ukázala tři vady. (a) Když server čtení nebo Ask nepotvrdí, appka ho drží ve frontě (`pendingReadings` / `pendingAsks`)
  a `_flushPending` ho pošle znovu — do té doby pod PRÁVĚ přihlášeným účtem, a `resave` v claude-proxy ukládá podle JWT. Na sdíleném
  zařízení by se neuložené čtení jednoho člověka (jméno, otázka, text) zapsalo do deníku toho, kdo se přihlásí po něm. (b) `treeLog`:
  po každém vlastním čtení runy, oblast a záměr — strom čte čtení z databáze a tenhle klíč nečetlo nic, jen rostl (CODE-tree potvrdil).
  (c) Místní doplněk korekcí z `runar_corrections`: klíč nikdy nic nezapsalo a cokoli by v něm stálo, šlo by rovnou do promptu.
- **Co:** (a) položka fronty nese id účtu (`uid`, jedno místo `_pendAdd`); `_flushPending` pošle jen položky přihlášeného účtu, cizí
  zůstanou ve frontě pro svůj účet; položky bez `uid` (z doby před opravou) jdou jako dřív. (b) zápis `treeLog` zrušen; appka při startu
  smaže klíče, které už nečte (`STARE_KLICE` v `runar-app.js`: `treeLog`, `runar_trial_count`). (c) Korekce jen z databáze.
- **Hranice:** server (`resave`) vlastníka položky dál nekontroluje — zná jen JWT; ochrana stojí v klientu. Neuložené položky zůstávají
  v prohlížeči i po odhlášení (odejdou, až se jejich účet přihlásí) — zásady to mají říct.
- **Hlídá smoke ㊿** (`verify_fronta_ucet.js`): skutečné `_pendAdd` a `_flushPending` s podvrženým serverem a úložištěm; útoky
  v protipříkladech (filtr čtení / Asků pryč).
- Affected doc(s): `v2/runar-privacy.html`, oddíl o úložišti prohlížeče — navazující commit téhož dne spolu s texty z kontroly GDPR.

## 2026-10-12 (5) — Shrine: korekci slov jde smazat přímo v záložce WORD CORRECTIONS

- **Proč:** owner *„udělej i ty dvě zbývající položky od CODE-read“* (CODE-read mu je vypsala 2026-10-12 17:13; druhá — islandský vzor
  e-mailu v přihlášení — byla hotová už odpoledne). Záložka korekce jen přidávala a vypisovala; špatnou korekci, která jde do každého
  promptu, šlo smazat jen v Supabase (nález 2026-09-23).
- **Co:** u každé korekce z databáze tlačítko „✕ DELETE“ (vzhled i postup jako mazání verze hlasu runy ve shrine) → potvrzení → smazání;
  `.select()` ověří, že řádek opravdu zmizel (RLS by jinak tiše smazala nula řádků) a ohlásí to. Mazat smí jen admin — databázová
  politika `runar_corrections_admin_write` to pouštěla už dřív, SQL se neměnilo. Reader korekce načítá při startu, takže smazaná přestane
  platit od příštího načtení appky. Po cestě: text korekcí jde do seznamu přes `escapeHtml` (do té doby rovnou do innerHTML) a výpadek
  databáze už nehlásí „No corrections yet.“, ale ukáže korekce uložené v prohlížeči, jak ta větev zamýšlela (Supabase chybu nevyhodí).
- **Ověřeno:** v prohlížeči proti podvržené databázi — smazání, odmítnutí oprávněním (0 řádků), výpadek, text se značkami jako text.
  S přihlášeným adminem naživo ne (přihlásit se Code nesmí); politiku jsem přečetl v databázi.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka odškrtnutá) — v témže commitu.

## 2026-10-12 (6) — Čtvrtá CODE lane `CODE-web` pro veřejný web; adresy web / appka; před spuštěním sbíráme registrace

- **Rozhodl:** owner 2026-10-12 — lane: *„ano to zní dobře“* (na návrh přidat CODE-web); adresy: *„zní to dobře. vše musí být maximálně
  bezpečné… přechod bude až před spuštěním“*; registrace: *„ano sbíráme“*.
- **Proč lane:** web therunekeeper.com je nová oblast, kterou žádná ze tří lane nevlastní, a session, která ho dělá, neměla pod jakým
  jménem commitovat — smoke ㉛ zná jen vyjmenované lane (`LANES` ve `scripts/verify_commit_identity.js`).
- **Co:** `CODE-web`, prefix `[web]`, vlastní `web/`; appku jen čte. Přidáno do `LANES` (smoke ㉛) a do SessionStart hooku, který vypisuje
  úkoly „Pro CODE-…“ (`~/.claude/runar-context.py`, mimo repo). Adresy a kritéria hostingu = BACKLOG „Kam s databází, promptem a
  hostingem“ bod 7 (směr, ne nasazení). Registrace a nákup = BACKLOG „Web therunekeeper.com“.
- Affected doc(s): `CLAUDE.md` (lanes), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-12 (7) — Volná otázka: upozornění pod „+“ a jednorázový souhlas při psaní; minimální věk 13 let

- **Proč:** kontrola GDPR 2026-10-12 (`docs/archive/2026-10-12-gdpr-kontrola.md`, nálezy 1 a 6): volná otázka a otázky v Asku mohou nést
  zvláštní kategorii údajů (zdraví, vztahy, víra), jdou k OpenAI (USA) a ukládají se — čl. 9 chce výslovný souhlas, běžný uživatel ho
  nedával; minimální věk nebyl stanoven. Owner 2026-10-12: *„13. obojí. the situation + za tím plus jako je u seeking a Area se budou
  skrývat tyhle informace“* · na korekci CODE-read (souhlas nesmí být schovaný — musí být aktivní krok) *„12. ano“* · věk *„pro IS 13
  pokud je to správně… 18 je určitě moc“* → na návrh *„13. minimální věk podle návrhu“*.
- **Co (staví CODE-tune):** (a) za štítkem THE SITUATION „+“ jako u oblasti a hledání; pod ním upozornění: nepsat zdravotní a jiné citlivé
  údaje, a co se s otázkou děje (jde k AI, OpenAI v USA, a ukládá se v deníku); (b) když člověk začne do otázky (nebo do Asku) psát poprvé,
  ukáže se jedno zaškrtávací políčko výslovného souhlasu, které zároveň potvrdí věk 13+; bez zaškrtnutí se otázka nepošle, čtení bez otázky
  jde jako dosud; souhlas se uloží k účtu (jednou), odvolat jde v menu (Privacy) — pak se otázka zase neposílá. Testeři ho mají už
  v souhlasu testerů. (c) Zásady EN + IS: minimální věk **13 let**; kde země vyžaduje vyšší věk pro souhlas (GDPR čl. 8 dovoluje 13–16),
  potřeba souhlas rodiče; věk se neověřuje, platí prohlášení. Island 13 (island.is). IS texty ověřit (§2).
- **Hranice:** není to právní posudek; odkládá se (owner *„14. později“*): vývojové konverzace s Claudem v zásadách × lhůta, doba uchování
  hlášení a čtení po smazání účtu, DPIA — „před veřejným spuštěním“.
- Affected doc(s): `RUNAR_BACKLOG.md` (sekce „Soukromí — kontrola GDPR 2026-10-12“: rozhodnutí → úkol CODE-tune, zbytek před spuštěním) —
  v témže commitu.

## 2026-10-12 (9) — Text v appce, nápovědě a zásadách aspoň 4,5 : 1, velké písmo 3 : 1; hlídá smoke ㊽

- *Číslo:* (8) nesou commity db39e0c, 3fdbcb0 a 62eba59 pro záznam, který CODE-web smazala — proto (9), ať odkazy nesplývají.
- **Rozhodl:** owner 2026-10-12 *„ano“* na návrh z procházky appky (BACKLOG „Procházka appky“, předala CODE-read): slabé texty zvednout
  na 4,5 : 1, styl zůstává.
- **Proč:** 59 textů mělo 3,1–3,6 : 1, pod doporučením WCAG AA pro malé písmo: „(OPTIONAL)“ ve formuláři čtení, nadpisy sekcí a hlavičky
  tabulek v nápovědě a zásadách, podtitul stránek, štítek „soon“. Kontrola ㊽ je jen vypisovala — padala až pod 3 : 1 (§5, --dim).
- **Co (CODE-tune):** menší průhlednost těch stylů, přeměřeno — žádný text pod 4,5 : 1. ㊽ (A) od teď padá pod 4,5 : 1 (velké písmo
  pod 3 : 1), ať se slabý text nevrátí s první novou průhledností; útok v protipříkladech („(OPTIONAL)“ zpátky na 0,45) ji shodí.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „zvednout na 4,5 : 1“ odškrtnutá) — v témže commitu.

## 2026-10-12 (10) — SQL souhlasu s otázkou puštěno ownerem; sloupec a grant v databázi ověřeny

- **Co:** owner 2026-10-12 *„sql hotovo.“* — `sql/2026-10-12_question_consent.sql` (sloupec `user_profiles.question_consent_at`) a grant
  `update (question_consent_at)` pro `authenticated` z `sql/2026-07-16_user_profiles_column_grants.sql`. Krok 2 rozhodnutí (7).
- **Ověřeno (CODE-read):** dotaz do `information_schema` — sloupec existuje (`timestamp with time zone`), role `authenticated` na něm má
  UPDATE. Git tohle nevidí, proto řádek tady (CLAUDE.md, „Mechanika“).
- **Zbývá:** jednou naživo přihlášeným účtem zaškrtnout souhlas a odvolat ho v menu Privacy — přihlásit se Code nesmí.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka souhlasu v sekci GDPR) — v témže commitu.

## 2026-10-13 (1) — Upozornění pod „+“ u otázky jen krátké: nepsat o zdraví; kam otázka jde, říká souhlas u pole

- **Rozhodl:** owner 2026-10-13 v hlášení z appky u textu pod „+“ (564fac2a): *„Žádnou zmínku o AI tady, bude jen že nemá psát nic
  o svém zdravotním stavu. Obecné poučení. Krátké výstižné.“*
- **Mění:** 2026-10-12 (7) bod (a) — upozornění neslo i to, co se s otázkou děje (jde k AI, OpenAI v USA, ukládá se v deníku). To teď
  říká jen souhlas u pole (krok 2, `qconsent_lbl`): vidí ho každý, kdo otázku píše, dřív než odejde; testeři to mají v souhlasu testerů;
  zásady beze změny.
- **Co (CODE-tune):** `qpriv_hint` EN „Please do not write anything about your health here.“ · IS „Skrifaðu ekki neitt um heilsu þína
  hér.“ (greynir a is-gpt-check bez nálezu; „skrifaðu ekkert“ 0× v korpusu).
- **Otevřené:** owner dodal *„Posílání o datech bude v tom formuláři, co má každý podepsat po přihlášení“*. Formulář pro všechny po
  přihlášení rozhodnutý ani postavený není — souhlas stojí u pole otázky (7)(b). Ownerovi položena otázka 2026-10-13, zda myslel ten.
- **Odpověď ownera 2026-10-13:** *„ano, myslel jsem ten u otázky, nech to tak“* — souhlas zůstává u pole otázky, formulář po
  přihlášení nevzniká.
- Affected doc(s): žádný jiný (texty bydlí v `UI_TEXT`).

## 2026-10-13 (2) — Runa v hlavičce oken = kámen z Kolekce, ne holá linka

- **Rozhodl:** owner 2026-10-13 v hlášení z appky (0681916e): *„U pop up window jsi nepoužil náš glyf, ale font runy.“* Okno „Where to
  start“ kreslilo od 2026-10-10 (18) naši SVG, ale holou linku (`setRuneText`) — vedle textu okna vypadala jako znak písma.
- **Mění:** 2026-10-10 (18), část o oknech: `data-rune-glyph` kreslí `runeSvg(r, {frame:true})`, kámen jako v Kolekci, v plné sytosti
  (dřív průhlednost 0,5–0,7). Všechna tři okna: Where to start, souhlas testera, smazání účtu. Runa uvnitř textu popisků zůstává holou linkou.
- Affected doc(s): `CLAUDE.md` §5 (výčet, kde je kámen) — v témže commitu.

## 2026-10-13 (3) — Předpoklad 2026-06-09 „Island = EEA → platby v iOS appce na webu, App Store cut 0 %“ neplatí; rozhodnutí čeká na ownera

- **Zjistil:** CODE-web 2026-10-13 při rešerši obchodů pro ownera (*„nechci, aby sis to vymýšlel, ale přesně věděl“*).
- **Co neplatí:** Apple pouští platební volby EU v islandském obchodě jen hudebním streamovacím appkám (stránka Payment options
  on the App Store in the EU, poznámka u `is`); DMA zatím není převzaté do Dohody o EHP (EFTA). Pravidla 3.1.1 zakazují v appce
  odkaz na nákup mimo IAP (mimo obchod USA) i odemykání vlastním kódem/QR; 3.1.3(b) pouští obsah koupený na webu jen tehdy,
  když jde koupit i přes IAP. Riziko navíc: 4.2 (appka nesmí být jen přebalený web) — Capacitor obal je na to typický adept.
- **Platí dál:** web a PWA bez obchodu (QR z Rúnakortu → prohlížeč) — na ně se to nevztahuje.
- **K rozhodnutí (owner):** iOS appka s IAP (15 %), nebo bez nákupu; jak naložit s uplatněním kódu Rúnakortu v iOS appce.
- Affected doc(s): `RUNAR_PRICING.md` („PWA vs Native App“) — opraveno v témže commitu.

## 2026-10-13 (4) — Opus 4.8 pryč z řetězu záloh i z nástrojů: za sol zůstává jen Opus 5

- **Proč:** owner 2026-10-13: *„api pro opus 4.8 vyprší za pár dní. používáme ho někde ještě?“* Po vypnutí by každé volání skončilo
  chybou modelu.
- **Kde se volal:** produkce — záložní řetěz `claude-proxy` sol → Opus 5 → Opus 4.8 (k 4.8 čtení došlo jen při výpadku solu i Opusu 5);
  nástroje — soudce Prófsteinnu, výchozí model `gen_direct` a `attribute_prompt`, natvrdo zapsaný štítek v `gen_batch`.
- **Co (CODE-tune):** `MODELS = ["claude-opus-5"]` — další zálohu owner nechtěl (Sonnet 5 pryč 2026-08-17). Prófsteinn soudí Opusem 5
  bez přemýšlení; jeho znění se ladilo na 4.8 a uložené verdikty k porovnání nejsou — čísla z doby před 2026-10-13 jsou jiný přístroj
  (stojí v hlavičce nástroje). `gen_direct` bere model produkce (sol), `attribute_prompt` Opus 5, `gen_batch` zapisuje model z
  `usage.model`. Ceníky a popisky 4.8 zůstávají: v DB jsou čtení, která psal.
- **Nasazeno 2026-10-13** (owner *„nasad“*): `claude-proxy` z f8c5850. Ověřeno: volání bez přihlášení 401, CORS preflight 204.
- Affected doc(s): žádný jiný (řetěz bydlí jen v `MODELS`, §20).

## 2026-10-13 (5) — Zúžené volby (oblast, hledání) jen před volným čtením, ne po vyčerpání kreditů

- **Rozhodl:** owner 2026-10-13 se screenshotem po vyčerpání kreditů: *„proč vidím omezené možnosti volby AREA, seeking? … je asi
  zbytečné tímhle omezovat vizuálně čtení, když stejně nemůžu nic udělat, pokud nekoupím kredity, a hlavně už jsem koupené měl
  a dělal čtení, za které jsem zaplatil.“*
- **Co bylo:** zámek platil pro každého Rune Seekera bez kreditu — i bez volného čtení, kdy se číst nedá tak jako tak.
- **Co je (CODE-tune):** zamyká se, jen když další čtení bude to volné (volné čtení zbývá, kredit ne) — `_volneCteniDalsi` v
  `runar-app.js`, jedno místo pro popisky i pilulky. Bez volného čtení i kreditu jsou volby otevřené a pruh nad formulářem nabízí kartu.
  Počty odemčených voleb přešly do `TIER_LIMITS.rune_seeker` (do té doby natvrdo v `buildPills`, §10). Návštěvník beze změny.
- Affected doc(s): žádný jiný.

## 2026-10-13 (6) — Hlas: položka z historie ElevenLabs se maže hned po vygenerování

- **Rozhodl:** owner 2026-10-13 *„ano udělej“* na návrh z 2026-10-12 (BACKLOG, sekce GDPR: historie ElevenLabs drží text čtení i zvuk;
  smazání účtu v Rúnaru tam nedosáhne). Proč: ElevenLabs ukládá každé vygenerování do historie účtu (`enable_logging` je výchozí,
  vypnout smí jen Enterprise — ověřeno v jejich dokumentaci 2026-10-12).
- **Co (CODE-tune):** `elevenlabs-proxy` po vygenerování najde položku v posledních položkách našeho hlasu podle textu (odpověď streamu
  id nenese) a smaže ji (`DELETE /v1/history/{id}`) — na pozadí, čtenář nečeká; nenajde-li ji, jen zaloguje. `elevenlabs-static`
  (statická čtení Kolekce, Rúnarovy texty, žádná data uživatele) beze změny. Zásady EN + IS: „As soon as the audio is ready, we delete
  the text and the audio from our ElevenLabs account.“ / „Um leið og upplesturinn er tilbúinn eyðum við textanum og upplestrinum af
  reikningnum okkar hjá ElevenLabs.“ (greynir, is-gpt-check bez nálezu).
- **Nasazeno 2026-10-13** před pushem zásad (věta „mažeme“ nesměla do produkce dřív než mazání). Ověřeno: bez přihlášení 401,
  preflight 204. Mazání samo se ozve až u skutečného hlasu. (Do 2026-10-13 večer tu stálo, že to owner ověří v ElevenLabs → History
  a starou historii tam smaže — byl to můj odhad: owner tam žádné hlasy nenašel a jestli webové rozhraní hlasy z API ukazuje,
  dokumentace neříká. Ověří až výpis `GET /v1/history` naším klíčem, BACKLOG sekce GDPR.)
- **Nasazeno 2026-10-13 večer** (owner *„ano udělej a nasaď“*): `voice-usage` čte historii naším klíčem a shrine VOICE ukazuje počet
  položek, z toho Rúnarova hlasu, nejnovější a nejstarší. Ověřeno: bez přihlášení 401. Owner předtím historii v rozhraní ElevenLabs smazal.
- Affected doc(s): `RUNAR_PRIVACY.md` (hlas), `RUNAR_BACKLOG.md` (položka odškrtnutá) — v témže commitu.

## 2026-10-14 (1) — Pre-push zastaví push, když během kontroly přibyl commit (přes HTTPS by odešel neotestovaný)

- **Rozhodl:** owner 2026-10-14 *„pokračuj“* (kontrola) po dotazu CODE-read, zda 2026-10-13 večer něco pushoval sám — *„ne, nic jsem nepushoval“*.
- **Proč:** 2026-10-13 se na server dostal commit 8c12069 (CODE-tune) s červenou ㊸ a zablokoval push všem. Příčina: přes HTTPS předá git
  pomocníkovi `git-remote-https` větev jménem a ten ji přeloží na commit až PO pre-push hooku. Pre-push CODE-read testoval 9 minut 9681561,
  mezitím CODE-tune commitnul 8c12069 a ten odešel místo otestovaného. Doklad: reflog `origin/main` — 21:22:04 „9681561 update by push“,
  21:23:40 fetch už 8c12069, žádný další push z repa; pokus přes `git http-backend` průběh zopakoval (hook testoval A, server dostal B,
  lokální origin/main hlásil A). Lokálním přenosem se to nestane — proto první pokus (bez HTTP) domněnku mylně vyvrátil.
- **Co:** `hooks/pre-push.py` si ze vstupu pamatuje (větev, testovaný commit) a po smoke ověří, že větev pořád ukazuje na týž commit; když
  ne, push zastaví s pokynem pustit ho znovu. Ověřeno týmž HTTP pokusem s hlídáním: push zastaven, server beze změny. Zbývá okno mezi
  koncem hooku a odesláním (zlomek sekundy místo minut). Instalovaný hook soubor jen volá — platí hned pro všechny session.
- **Netvrdí:** že návrh CODE-tune (kontroly už při commitu, BACKLOG) je zbytečný — tenhle incident ale vysvětluje a zavírá jinak.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Commit bez kontrol…“: příčina nalezena) — v témže commitu.

## 2026-10-14 (2) — Hooky Claude Code se verzují v repu (`hooks/claude/`), v `~/.claude` zůstaly jen odkazy

- **Rozhodl:** owner 2026-10-14 *„2. ano, udělej to“* na návrh CODE-read (BACKLOG 2026-08-17 „mechanismus načtení po compactu mimo git“).
- **Proč:** pět hooků (hlídač API, kontrola zpráv ownerovi, kontext po startu a compactu, záloha přepisu, tree-guard) žilo jen v `~/.claude`.
  Změnu (2026-10-13 pravidlo 5 kontroly zpráv) nikdo neviděl a nešlo dohledat, kdo co a proč změnil; noční záloha (DECISIONS 2026-10-11 (21))
  kopii držela, ne historii. Ověřeno předem: žádné klíče ani hesla, jen cesty a naše pravidla (repo je veřejné, CLAUDE.md taky).
- **Co:** `hooks/claude/*` = zdroj (hlavička říká, že se mění tady); `~/.claude/<hook>` = odkaz (`runpy` / `exec bash`), nastavení Claude Code
  beze změny; originály jako `<hook>.bak-2026-10-14`. `tree-guard.sh` volá sourozence ze své složky (`TG_DIR`). Data hooků (logy, markery,
  seznam hlášení) dál v `~/.claude`. `.gitattributes`: `hooks/claude/*.sh` vždy LF (bash s CRLF nejede).
- **Ověřeno:** šest případů (hlídač API blokuje i pouští, kontrola zpráv, kontext po startu, záloha bez přepisu, tree-guard stop) — původní,
  kopie v repu i odkazy dávají stejný kód i výstup; tenhle commit už šel přes nové odkazy.
- Affected doc(s): `CLAUDE.md` §30 (cesty hooků + odrážka o verzování), `memory/working-style.md`, `RUNAR_BACKLOG.md`,
  `scripts/verify_nosice.js` (nosiče jako hook v repu) — v témže commitu.

## 2026-10-14 (3) — Islandská korekce „bertum → berum“ zapsána do produkční DB (`runar_corrections`)

- **Co:** CODE-tune vložil do `runar_corrections` (is) `bertum` → `berum` s vodítkem podle rodu: *„Í þágufalli er sagt „undir berum
  himni“ og „með berum höndum“, en „á berri jörðinni“ í kvenkyni og „beru höfði“ í hvorugkyni.“* Správný tvar závisí na rodu
  (`berum` mužský rod a množné číslo, `beru` střední, `berri` ženský), holá náhrada by u středního a ženského rodu chybu vyrobila.
  Totéž do `BAD_PATTERNS` v `check-is.py`. Islandských řádků v DB 28 → 29.
- **Odkud:** hlášení 6282e405 — owner chtěl zkontrolovat islandská čtení testerů. Greynir lokálně na 14 IS čteních od 1. 10. (109 vět,
  odhlášených 0) našel `bertum` u Ingwaz 2026-10-13; slovník ho nezná, korpus 0× × „berum“ 27 344×.
- **Na základě:** 2026-09-23 (6) bod 1 (potvrzená chyba vždy do korekcí); zápis přes `supabase db query --linked` jako 2026-09-23 (7).
- **Ověřeno (§19):** všechny řádky DB protlačeny produkčním `normalizeCorrections` → `getCorrPrompt('is')` — nový řádek v bloku celý,
  bez `undefined` a rozbitého kódování. Vodítko: Greynir bez E001 (jediný nález „berri → betri“ je planý, „berri“ v korpusu 135×),
  obraty doložené (*undir berum himni* 2824 · *með berum höndum* 834 · *á berri jörðinni* 8 · *beru höfði* 4).
- **Reverzibilita:** `delete from runar_corrections where id = '076b8f77-eea2-4aeb-8c42-d0d68172d0c5'`.
- Affected doc(s): `check-is.py` (vzor) · `RUNAR_BACKLOG.md` (smyčka ze skutečných čtení — owner ji hlášením otevřel znovu, první běh)
  — v témže commitu.

## 2026-10-14 (4) — Úklid historie ElevenLabs hledá položku podle request_id a čeká déle — nasazeno (elevenlabs-proxy v42)

- **Rozhodl:** owner 2026-10-14 *„nasad“* — oprava už schváleného mazání (2026-10-13 (6)).
- **Proč:** první skutečný hlas po nasazení mazání (14. 10. 08:25:56 UTC) v historii ElevenLabs zůstal; log funkce (snímek od ownera)
  *„EL history item not found — left in history“* — výpis historie prošel, položka se podle přesného textu za ~5 s nenašla.
- **Co (ae78b65):** `smazHistorii` hledá podle `request_id` z hlavičky `request-id`, záložně podle textu (normalizovaného na obou
  stranách), čeká až ~50 s na pozadí; log říká, čím se položka našla, nebo co bylo vidět (počty, ne text). Záloha „nejnovější položka
  našeho hlasu“ úmyslně ne — smazala by i ownerův pokus na webu ElevenLabs. Hlídá smoke ㊅ (`scripts/verify_el_historie.js`).
- **Nasazeno 2026-10-14 21:10 UTC** (v42). Ověřeno: bez přihlášení 401, preflight 204; `scripts/utils/nasazene_vs_repo.py`:
  nasazené = HEAD.
- **Neověřeno:** že ElevenLabs hlavičku `request-id` u streamu posílá a položku zapíše do ~50 s — ukáže log u prvního hlasu po nasazení
  (`EL history deleted (match: …)` / `… not found … (request-id present|missing, …)`). Do té doby věta v zásadách „mažeme“ čeká na potvrzení.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka v sekci GDPR: nasazeno, co zbývá ověřit) — v témže commitu.

## 2026-10-14 (5) — Stop-hook zprávy ownerovi: co na ownera čeká, musí být v tom bodu položené jako otázka (pravidlo 6)

- **Rozhodl:** KUKY 2026-10-14 *„pokud máš na mě dvě otázky, tak to napiš jako otázky. pokud je to nějak schované v textu, tak to můžu
  přehlédnout.“*
- **Proč:** ve zprávě CODE-tune stálo „tvé odpovědi čekají i dvě otázky k islandštině z dřívějška“ a žádná položená otázka. Pravidlo
  „otázky mají vlastní čísla“ stojí v paměti od 2026-10-07 (`full-path-and-numbered-lists`), hook ale chytal jen otazník bez čísla —
  zmínku o otázce bez otázky neviděl. Porušené znovu → mechanismus (CLAUDE.md §30).
- **Co:** `hooks/claude/runar-zprava-check.py`, pravidlo 6 (znění a důvod v hlavičce hooku): číslovaný bod, který říká, že na ownera něco
  čeká (tvé odpovědi / rozhodnutí / ano, „čeká na tebe“, otázky čekají), projde jen s otazníkem v tomtéž bodu; úvod a nadpisy nad body
  stačí s otázkou kdekoli v číslovaném bodu. Platí i pro krátkou zprávu.
- **Ověřeno:** ㊄ (`scripts/verify_hooky_claude.py`) 14 případů, z toho 4 nové (schovaná otázka · schovaná vedle jiné položené ·
  položená · „otázka runy“ z obsahu čtení); útok v protipříkladech. Na 150 skutečných zprávách CODE-tune zastaví 14 — všechny „čeká na
  tebe / tvoje rozhodnutí“ bez položené otázky. První verze měla 2 plané poplachy ze 40 („odpověď“ API, „čeká“ kód) a pustila zprávu,
  kterou owner přehlédl (otázka v jiném bodu) — obojí opraveno, než šla do commitu.
- Affected doc(s): `CLAUDE.md` §30 (odrážka Zpráva ownerovi), `memory/full-path-and-numbered-lists.md` — v témže commitu.

## 2026-10-14 (6) — Stará „paměť o člověku“ smazána: tabulka `tree_state`, funkce `tree-update`, vypnuté Vrstvy A/B/C v `claude-proxy`

- **Rozhodl:** owner 2026-10-14 *„aha.. tak to je hodně staré. smaž to.“* — po vysvětlení CODE-read, co to je (otázka „komu patří tree-update“).
- **Co to bylo:** návrh z 2026-05: `tree-update` po čtení vytáhla modelem Haiku opakující se témata, symboly, „emoční oblouk“ a fráze
  k neopakování do `tree_state`; `claude-proxy` je měl přidávat do promptu (+ stav sezení, škála hlasu). Vypnuto od 2026-07-04
  (`ENABLE_DYNAMIC_CONTEXT = false`: ~8 protichůdných tónových direktiv), funkce z nasazení stažena 2026-10-10, appka ji nikdy nevolala.
- **Mění starší rozhodnutí:** 2026-08-10 (Rúnaþula) nechalo přepínač „beze změny“ — vypnutá páka s podmínkami návratu nebyla zetlelá.
  Teď ji owner ruší; návrat paměti napříč čteními = nový návrh s vlastním schématem a soukromím (odvozené údaje o člověku; CLAUDE.md §21).
  Plán stromu („Muninn“, souhrn stromu v RUNAR_TREE.md / RUNAR_DESIGN.md) zůstává — počítal s JINÝM schématem, bude to nová tabulka.
- **Co:** smazáno `supabase/functions/tree-update/`, z `claude-proxy` blok A/B/C, pomocné funkce a `session_state` v odpovědi (nikdo ho
  nečetl; shrine ho jen předával), `TREE_UPDATE` z `v2/runar-config.js`. DB: `sql/2026-10-14_drop_tree_state.sql` (owner; 1 řádek).
- **Ověřeno:** v `claude-proxy` nezůstal odkaz na nic smazaného; `deno check` dává tytéž 2 chyby jako HEAD (staré, `_shared/voice_ticket.ts`);
  přepínač byl `false`, takže chování čtení se nemění. **Nasazení `claude-proxy` čeká na ownera** (do té doby produkce = HEAD před smazáním,
  `scripts/utils/nasazene_vs_repo.py` to ukáže).
- Affected doc(s): `RUNAR_TREE.md` (tvrzení „tree_state existuje a je zapojená“), `RUNAR_PRIVACY.md` (obnova účtu), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-14 (7) — Nasazení: oprava schváleného chování se zeleným smoke bez ptaní; ptát se jen u nového chování, peněz, soukromí, SQL

- **Rozhodl:** KUKY 2026-10-14 *„nasad. proč se mě ptáš na to, jestli můžeš nasadit? je to důležité se mě ptát?“* → na návrh CODE-tune
  *„ano zapiš“*.
- **Proč:** pravidlo „před nasazením se zeptat“ nikde nestálo. Každé nasazení šlo na ownerovo „nasaď“ ze zvyku a CLAUDE.md §16 řadilo
  nasazení bez výjimky mezi věci pro ownera; paměť `bash-no-cd-prefix` přitom říká, že nasazení i push jsou povolené předem a pojistkou
  je zelený smoke. Oprava úklidu historie ElevenLabs (2026-10-14 (4)) tak ownera stála kolo navíc.
- **Co:** znění vlastní `memory/working-style.md` „Explore → Plan → Implement“ (tam celé, tady se neopisuje — §20); CLAUDE.md §16 na něj
  odkazuje.
- Affected doc(s): `memory/working-style.md`, `CLAUDE.md` §16 — v témže commitu.

## 2026-10-14 (8) — `tree_state` smazána v DB (owner); smazání Vrstev A/B/C v `claude-proxy` se přibalí k dalšímu nasazení

- **Co:** owner 2026-10-14 *„3. hotovo“* — pustil `sql/2026-10-14_drop_tree_state.sql`; ověřeno CODE-read (`information_schema`: tabulka
  `public.tree_state` neexistuje). Git puštění SQL nevidí, proto řádek tady.
- **Nasazení `claude-proxy`:** owner *„4. přibal to k dalšímu nasazení“* — CODE-read nasazení zablokovala ochrana Claude Code; smazaný kód
  byl vypnutý, takže produkce s ním nic nedělá. Kdo `claude-proxy` nasadí příště (z HEAD), nese i smazání (DECISIONS 2026-10-14 (6));
  do té doby `scripts/utils/nasazene_vs_repo.py` hlásí u `claude-proxy` ROZDÍL — očekávaný. Hlídá položka v BACKLOGu.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka k nasazení) — v témže commitu.

## 2026-10-14 (9) — Pre-commit pouští rychlé textové kontroly; zastaví jen vadu na staged souboru

- **Rozhodli:** CODE-tune a CODE-read (owner 2026-10-14 ke koordinaci mezi session: *„na tom se domluv s ním. co já ti mám říct?“*).
- **Proč:** tři dny po sobě šel commit bez kontroly, která čte měněný soubor — 2026-10-12 zásady (㊽ a ㊱ shodily pre-push),
  2026-10-13 8c12069 (㊸), 2026-10-14 49db492 (㊱; zablokoval push i CODE-read). Pre-push v čisté kopii vadu chytí, ale až po minutách
  smoke a ve chvíli, kdy commit už leží ve sdílené větvi a blokuje všechny. §30: porušené potřetí → mechanismus.
- **Co:** `hooks/pre-commit.py` pustí `scripts/utils/rychle_kontroly.py` (8 rychlých textových kontrol ze smoke souběžně, ~1 s; seznam
  a pravidlo tam). Podmínka CODE-read: strom je sdílený a kontroly procházejí celé repo — commit zastaví JEN vada, jejíž umístění
  (cesta na začátku řádku FAIL nebo odsazeného řádku pod ním; UI_TEXT = překlady) je staged soubor; cizí vadu jen vypíše (chytí ji
  pre-push v čisté kopii, 2026-10-10 (40)). Staged se čte z indexu, se kterým commit běží (commit_vlastni má dočasný). Bez výjimky
  k vypnutí — rozbitou kontrolu je třeba opravit.
- **Ověřeno:** samotest rozhodování na ukázkách skutečných tvarů výstupu (smoke ㊆, `scripts/verify_rychle_kontroly.py`) a dva útoky
  v protipříkladech (nikdy nezastaví / zastaví vždy). Naostro v dočasném worktree s podstrčenou vadou ㊱: soubor ve staged → commit
  zastaven (EXIT 1, ~1 s), tentýž rozbitý soubor jen ve stromu → commit projde s „cizí, neblokuje“. Zkouška našla vadu i ve vlastní
  ukázce samotestu (dvě jména nástrojů IS na řádku) — opraveno před commitem.
- Affected doc(s): `CLAUDE.md` §30 (odrážka Kontroly při commitu), `RUNAR_BACKLOG.md` (položka uzavřena) — v témže commitu.

## 2026-10-14 (10) — Oprava faktu: Málstaður (Miðeind) API má — 2026-10-10 (39) psalo opak

- **Co platí:** oprava islandštiny přes API Málstaður (Málfríður, nástupce Yfirlesturu) je v tarifu „Frjáls áskrift“: 2 990 kr na uživatele
  a měsíc + 1 kr za 100 znaků (ověřeno 2026-10-14 na `malstadur.mideind.is/askrift`; „Föst áskrift“ 2 690 kr API nemá). 2026-10-10 (39)
  a hlavičky `is-gpt-check.py` a `is-grammar-qa.py` tvrdily „bez veřejného API“ — opraveno v témže commitu.
- **Proč zápis:** owner 2026-10-14 *„projdi všechny dostupné možnosti jak opravovat IS texty! … myslím dostupné veřejně!“* — zastaralá věta
  by tu možnost příští session tiše vyřadila. Rozhodnutí, jestli Málstaður použít, tady není (čeká na ownera).
- Affected doc(s): `RUNAR_BACKLOG.md` (uzavřená položka 2026-10-10), `is-gpt-check.py`, `is-grammar-qa.py` — v témže commitu.

## 2026-10-14 (11) — Islandštinu čtení kontroluje jiný model než ten, který je píše; Málstaður teď ne

- **Rozhodl:** KUKY 2026-10-14 k přehledu veřejných možností opravy islandštiny: *„5. super. instalujeme. pak kontrola těch 109 vět.
  6. moc drahé v tuto chvíli. 11. GPT je lepší než Claude. U čtení problém nečekám, ale chce to kontrolu. Ale i jinou než GPT. Čtení GPT,
  kontrola GPT — to moc nepomáhá.“*
- **Platí:** (a) kontrola islandštiny ČTENÍ (píše je GPT-6 sol) jde nástroji mimo GPT — GreynirCorrect (běží v „načti reporty“) a opravný
  model Miðeind `mideind/yfirlestur-icelandic-correction-byt5` (instaluje se, napřed zkouška na 109 větách). `is-gpt-check.py` na čtení
  ne — sdílí s autorem slepá místa; na naše vlastní texty (rozhraní, zásady) dál smí. (b) Málstaður / Málfríður (Miðeind, API 1 kr za
  100 znaků + 2 990 kr měsíčně, DECISIONS 2026-10-14 (10)) teď ne — drahé; vrátit se, až se změní cena nebo rozpočet.
- Affected doc(s): `RUNAR_BACKLOG.md` (smyčka ze skutečných čtení) — v témže commitu.

## 2026-10-14 (12) — Slack zrušen; místo něj hlídání provozu a denní souhrn e-mailem (úkol CODE-tune před spuštěním)

- **Rozhodl:** owner 2026-10-14 na otázku, jestli má Slack cenu (*„slack až tak užitečným nenašel. nedělá nic navíc“*) a návrh CODE-read:
  *„4. ano zruš to 5. ano zapiš. a udělat CODE-tune. dobře to v e-mailu uspořádá. kam to přijde a bude to přehledné. udělat nejlepší cestu.“*
- **Proč:** Slack dělal jedinou věc — ke každému hlášení z appky zprávu „přišlo hlášení“ (typ, jazyk, verze, bez textu). Hlášení samo je
  v DB, ve shrine (REPORTS) a session ho načítají přes `nacti_cteni.js`. Chybí naopak upozornění, když se něco kazí (dnes jen čtení logů).
- **Co (CODE-read):** smazána edge funkce `notify-report` (v Supabase i v repu), tajné hodnoty `SLACK_WEBHOOK_URL` a `WEBHOOK_SECRET`
  (nic jiného je nečetlo); spouštěč „notify-report“ na `public.bug_reports` = SQL ownera `sql/2026-10-14_drop_notify_report_trigger.sql`.
  Ověřeno předem, že webhook fungoval (4 poslední hlášení = zprávy v kanálu) — ruší se pro malý užitek, ne pro poruchu.
- **Dál:** hlídání provozu + denní souhrn do `runar@therunekeeper.com` — úkol CODE-tune v BACKLOGu (nahradil položku „Monitoring / alerting“).
- Affected doc(s): `RUNAR_PRIVACY.md` (Slack jako příjemce), `RUNAR_PRICING.md` (řádek nákladů), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-14 (13) — Hlídání provozu a ranní souhrn e-mailem: edge funkce ops-watch, pg_cron, Brevo, štítek Ops

- **Rozhodl:** owner 2026-10-14 na návrh CODE-tune (úkol z (12)): *„7. ano, pg_cron + Brevo. 8. ano založ štítek, žádná čeština v Gmail.
  Nikdy. Vše EN. ano udělej.“*
- **Co:** edge funkce `ops-watch` (volá ji pg_cron, přístup jen s tajnou hodnotou z vaultu v hlavičce `x-ops-secret`): každých 15 min
  kontrola, e-mail jen při ZMĚNĚ stavu (PROBLEM / RESOLVED); v 06:00 UTC ranní souhrn za 24 h (předmět `Rúnar Ops · OK|WATCH|PROBLEM · …`,
  nahoře „Needs you“, pod tím čísla). Hlídá: model čtení (`claude-proxy` zapisuje `model_error` / `model_fallback` do `ops_events`),
  brzdu hlasu (snímky `brake`), noční zálohu (`zaloha_db.js` zapisuje `backup_ok` / `backup_fail`; problém i když úspěch chybí > 26 h).
  Prahy a texty: `supabase/functions/_shared/ops_souhrn.ts` (čisté funkce, smoke ㊈); cena čtení ze serverového zrcadla ceníku
  `_shared/ceny_modelu.ts`, generovaného z `v2/` (`scripts/utils/gen_ceny_server.js`, smoke ㊇). Posílá Brevo z `noreply@therunekeeper.com`
  do `runar@therunekeeper.com`; v e-mailu jen počty a typy, žádné texty čtení ani jména. EN (§31). Gmail: štítek **Ops** (Label_6).
- **Proč v cloudu, ne na ownerově počítači:** upozornění musí přijít i při vypnutém počítači a hlídač musí poznat i zálohu, která vůbec
  neproběhla. pg_cron 2026-09-25 záměrně nezapnut (změna nastavení DB bez ownerova ano) — teď ano.
- **Prahy (2026-10-14, bez historie — přepočítat po 14 dnech):** ≥ 3 selhání modelu za hodinu, nebo ≥ 3 přepnutí na zálohu při ≥ 30 %
  pokusů; záloha > 26 h; brzda = jakýkoli zásah za hodinu. Při malém provozu podíl sám skáče, proto vždy i absolutní minimum.
- **Zbývá:** owner pustí `sql/2026-10-14_ops_watch.sql` (pg_cron, tabulky, plánované běhy); filtr Gmailu na štítek Ops — konektor filtry
  zakládat neumí. Nasazení `ops-watch` a `claude-proxy` (s ním odchází i smazání Vrstev A/B/C, (8)) — zápis o nasazení níž v témže dni.
- Affected doc(s): `RUNAR_BACKLOG.md` (úkol z (12)), `memory/schranka-runar-gmail.md` (štítek Ops) — v témže commitu.

## 2026-10-14 (14) — Nasazeno: ops-watch v1 a claude-proxy v88 (zápis provozních událostí + smazání Vrstev A/B/C)

- **Na základě:** (13) — owner „ano udělej“; claude-proxy s ním nese i smazání Vrstev A/B/C od CODE-read (owner „přibal to k dalšímu
  nasazení“, (8)). Kód 8d9b867.
- **Ověřeno:** ops-watch bez tajné hodnoty 401; claude-proxy bez přihlášení 401 (s textem; prázdné tělo dává 400 „Missing prompt“ — ta
  kontrola stojí před přihlášením od 2026-09-14, chování se nezměnilo), preflight 204; `scripts/utils/nasazene_vs_repo.py`: obě = HEAD.
- **Zbývá:** owner pustí `sql/2026-10-14_ops_watch.sql` — do té doby claude-proxy zápis události jen zaloguje jako chybu (čtení
  neovlivní) a plánovač neběží; pak zkušební souhrn do schránky.

## 2026-10-14 (15) — Kontrola IS čtení: ByT5 do rutiny nejde; velké písmeno po dvojtečce je chyba podle Ritreglur § 29.4

- **Na základě:** (11) — owner *„instalujeme. pak kontrola těch 109 vět“*.
- **ByT5 změřen** (`mideind/yfirlestur-icelandic-correction-byt5`, lokálně na GPU, 0,31 s na větu). Známé chyby: 11 z 16 (minul
  „nafnlægt“, „Fjöldi lestrar“, idiom a „bertum“; jednu správnou větu změnil). 109 vět ze 14 IS čtení: změnil 7 — 1 oprava správná
  (velké písmeno po dvojtečce, hlásí ji i Greynir), 2 by změnily smysl („dyr“ → „dýr“ ve čtení Kenaz s pochodní, „stytt skrefið“ →
  „stigið skrefið“), 4 zbytečné (čárky, oslovení s dvojtečkou, „tilfinningu“ → „tilfinningar“ — korpus „tilfinningu fyrir“ 9 636×,
  vložené „eru“ — „fáein skref“ 59×).
- **Platí:** ByT5 do „načti reporty“ nejde — v reálných čteních nenašel nic, co Greynir nevidí, a dvě jeho opravy by škodily.
  Nástrojem v CLAUDE.md §2 se nestává; zůstává nainstalovaný u ownera (`~/runar-eval/byt5-venv`). Kontrola čtení mimo GPT = Greynir + korpus.
- **Oprava vlastní chyby (§23):** `scripts/utils/is_greynir_cteni.js` zahazoval Greynirův nález Z002 (velké písmeno po dvojtečce)
  s odůvodněním „v islandštině se po dvojtečce píše malé“ — výmysl. Ritreglur Íslenskrar málnefndar § 29.4: velké písmeno, když za
  dvojtečkou stojí celá samostatná věta, jinak malé (výčet, přístavek, vedlejší věta). Ve 109 větách 7× Z002: 4 skutečné chyby (Asky
  modelu Opus 5, v4.84/v4.90 — „Ehwaz í Skuld: þráðurinn liggur…“), 3 plané (GPT-6 sol). Z002 teď zůstává mezi nálezy a nese pravidlo;
  test chce, aby „Ehwaz í Skuld: þráðurinn…“ prošel jako nález (se starým filtrem padá). U GPT-6 sol 0 skutečných ze 3 → prompt beze změny.
- **Známé místo, nic nového:** ByT5 sáhl i na „stytt skrefið“ (obraz Ehwaz) — vede ho (2026-09-12 (5)) jako nedoložený, ale ponechaný,
  protože každá alternativa je taky 0×. Nově změřeno „stytta skrefin“ 3×, „styttri skref“ 26× — doklad pro změnu to není, obraz zůstává.
- Affected doc(s): `RUNAR_BACKLOG.md` (smyčka ze skutečných čtení; nová položka k IS promptům) — v témže commitu.

## 2026-10-14 (16) — Hlídání provozu běží: SQL pustil owner, zkušební souhrn došel, ops-watch v2 hlásí jen nepřečtená hlášení

- **SQL:** owner pustil `sql/2026-10-14_ops_watch.sql` (*„3. hotovo“*) — běhy `ops-watch-check` (každých 15 min) a `ops-watch-digest`
  (06:00 UTC) aktivní.
- **Zkušební souhrn** (22:47 UTC) došel do runar@ se štítkem Ops, který jsem nedal já → filtr ve schránce funguje.
- **Vada, kterou ukázal:** „Needs you“ hlásil hlášení z appky za 24 h podle data, i už uzavřené (6282e405). Teď jen hlášení ve stavu `new`
  (bez Keep, kdykoli); počty za 24 h zůstávají v číslech. `bug_reports.type` je NOT NULL, takže `neq('keep')` nic neztratí (ověřeno v DB).
  Nasazeno ops-watch v2, ověřeno: bez tajné hodnoty 401, `scripts/utils/nasazene_vs_repo.py` = HEAD.
- **Zbývá:** první ostrý souhrn v 06:00 UTC a první `backup_ok` po noční záloze; prahy po 14 dnech provozu.
- Affected doc(s): `RUNAR_BACKLOG.md` (úkol hlídání provozu) — v témže commitu.

## 2026-10-14 (17) — E-maily krátké, obecně: souhrn a upozornění hlídání provozu se vejdou na jednu obrazovku telefonu

- **Rozhodl:** owner 2026-10-14 po zkušebním souhrnu: *„maily nesmí zabírat moc místa. to myslím obecně.“*
- **Jak to beru (číslo místo přídavného jména):** e-mail se vejde na jednu obrazovku telefonu bez posouvání. Platí pro každý e-mail,
  který posíláme; pravidlo vlastní `memory/emaily-kratke.md` a session, která sáhne na soubory s e-maily, ho dostane od mapy pravidel
  (`scripts/utils/pravidla_mapa.json`, oblast „e-maily“).
- **Hlídání provozu — změřeno:** před: souhrn 14–16 řádků textu i v klidný den (nadpis se stavem, „Needs you“, tabulka devíti řádků,
  patička), HTML ~2 kB; upozornění 4 řádky. Po: klidný den 3 řádky, běžný 6, den s problémem 7, upozornění 1; HTML 0,3–0,7 kB. Nahoře
  zůstává, co potřebuje ownera; čísla jen ta, která nejsou v předmětu, jeden řádek na téma, nuly vynechané. Mez hlídá smoke ㊈,
  útok je v protipříkladech. Mění (13) „nahoře Needs you, pod tím čísla“ — nadpis „Needs you“ odpadl.
- **Ostatní e-maily:** přihlašovací kód (`supabase/templates/prihlaseni-kod.html`) má 5 řádků textu, u účtu bez jazyka 8 (oba jazyky) —
  vejde se, beze změny. Potvrzení registrace z webu je šablona v Brevu, kterou vede CODE-web — pravidlo jí předávám.
- Affected doc(s): `memory/emaily-kratke.md` (nové), `memory/MEMORY.md` (řádek indexu) — v témže commitu.

## 2026-10-15 (1) — Záloha DB padala od 2026-10-12 na zastaralém odhadu řádků; opraveno, záloha hotová, souhrn o ní píše jedním řádkem

- **Jak se přišlo:** první ostrý ranní souhrn (06:00 UTC) přišel jako PROBLEM — záloha selhala v 00:38 UTC. Owner tipoval noční restart
  počítače (*„počítač se přes noc restartoval a tohle je asi výsledek“*); restart ale byl až ve 02:13 (LastBootUpTime), po záloze.
- **Příčina:** `scripts/utils/zaloha_db.js` porovnával export s odhadem `n_live_tup`. U `reading_locks` (zámky běžícího čtení) zůstal
  odhad na 1, tabulka byla prázdná (2026-10-15: count 0, odhad 1). Záloha proto padala každou noc od 2026-10-12 (log.txt: 10-12, 10-13,
  10-15); poslední úspěšná 2026-10-11. Chyba končila jen v lokálním logu — hlídání provozu (2026-10-14 (13)) ji chytilo první noc.
- **Oprava:** prázdný export u tabulky, kde odhad hlásí řádky, rozhodne přesný `count(*)` (role zálohy je postgres a obchází RLS, vidí
  totéž co export) a jeden opakovaný export. Přechodná chyba Supabase (Cloudflare 520, síť) se zkusí znovu, nejvýš 3×: ráno padla záloha
  na 520 dvakrát po sobě a minutu nato prošla. Chyba SQL se neopakuje. Samotest `--test-prechodna`.
- **Ověřeno:** ruční běh 06:57 UTC — `runar-db-2026-10-15.7z` lokálně i na Google Drive, `backup_ok` v `ops_events`.
- **Souhrn o záloze jedním řádkem:** psal dva — „…no successful nightly backup in the last 26 h“ (nepravda, záloha běžela a selhala)
  a pod tím „No database backup has reported yet“. Teď jeden řádek s časem posledního pokusu nebo úspěchu; hlídá smoke ㊈ (útok
  v protipříkladech). Nasazeno a ověřeno (bez tajné hodnoty 401, nasazené = HEAD).
- Affected doc(s): `RUNAR_BACKLOG.md` (hlídání provozu) — v témže commitu.

## 2026-10-15 (2) — Infrastruktura před spuštěním: Cloudflare Pages + Supabase Pro + prompt v claude-proxy; Hetzner vypadl

- **Rozhodl:** owner 2026-10-15 na ověřený plán (BACKLOG „Plán infrastruktury před spuštěním“): *„9. beru. zatím nejedeme komerčně
  a ani nic neprodáváme. ale před spuštěním chci mít připravený přesný plán postupu… zbavit se toho, co už v plánu není“* ·
  *„11. ano“* (druhý Free projekt pro zkoušku obnovy) · *„12. pokud nepotřebujeme za něj platit, tak nebudeme“* (GitHub jen hlášení).
- **Proč:** GitHub Pages podmínky zakazují komerční SaaS (ověřeno přímo) a neumí bezpečnostní hlavičky; Cloudflare Pages Free bere
  soukromé repo, `_headers` a dva weby z jednoho repa; Supabase Free se uspává a nezálohuje; prompt v claude-proxy neopustí server.
  Hetzner = backend znovu a provoz na nás kvůli ~15 € úspory (levné servery 2026-10-15 nedostupné). Fakta a zdroje jen v BACKLOGu (§20).
- **Co ne teď:** nic se nepřepíná, dokud se neprodává; postup se připraví do detailu. GitHub Pro (vynucení kontrol) ne — placené.
- **Nález mimo plán:** Supabase ruší staré klíče `anon`/`service_role` do konce 2026 (krok 9 plánu); Google Workspace nemá DKIM.
- Affected doc(s): `RUNAR_BACKLOG.md` (plán, rozhodnutí, kroky), `RUNAR_PRICING.md` (řádky hostingu, Hetzner pryč), `RUNAR_PRIVACY.md`
  (věta o přechodu na Hetzner) — v témže commitu.

## 2026-10-15 (3) — Mezery 1–4; první obrazovka telefonu je vždy jen Rúnar se šipkou dole

- **Rozhodl:** owner na otázku o mezerách (*„některé mezery mi přijdou zbytečně velké… co navrhuješ?“*) → po návrhu s měřením *„mezery 1–4 ano“*,
  k bodu 1 se snímkem: *„Rúnarova úvodní fotka je vždy jen Rúnar… dole je pak šipka na posun na druhou stránku.“*
- **Co:** hero na telefonu aspoň na výšku obrazovky bez lišty, proužek se šipkou na jejím spodu, volné místo kolem textu pod fotkou (dřív výška
  podle obsahu: na 393×851 pod šipkou vykoukly záložky). Pevné mezery: pod podtitulkem 60 → 24 px, pod záložkami 28 → 16, „Jak vzniká čtení +“
  20 → 14 (i v Kolekci), přepínač MÍN SPÁ 22 → 16, pod HEFJA LESTURINN 82 → 20 (prázdný stavový řádek místo nedrží). Hodnoty v `v2/runar-reader.css`.
- **Hranice:** na telefonu 360×640 je fotka vyšší než obrazovka — šipka je 67 px pod okrajem (na první obrazovce dál jen Rúnar). Zmenšit fotku
  na nízkých obrazovkách by změnilo kompozici — bez ownera ne.
- **Body 5–6** (řádkování čtení 1,9 → 1,65, okraj rámečku čtení) owner zatím nerozhodl.
- Affected doc(s): žádný (hodnoty vlastní CSS).

## 2026-10-15 (4) — „Send Rúnar a line“ / „Sendu Rúnari línu“: zpráva z menu do runar@, vlajka s hlášeními jen testerům

- **Rozhodl:** owner (přes CODE-read: *„dal bych to do menu… odpovědi z runar@therunekeeper.com“*) → plán CODE-tune → *„8. ano 9. ano 10. ano“*.
- **Co:** položka v menu pro přihlášené otevře okno se zprávou; edge funkce `send-line` vezme adresu z přihlášení (ne z klienta), zprávu uloží
  do `bug_reports` (typ `message`) a pošle Brevem do runar@ s Reply-To na uživatele — owner v Gmailu klikne Odpovědět a odpověď jde z runar@
  (štítek **Messages**, Label_7). Nejvýš 3 zprávy za hodinu. Návštěvník má v menu jen odkaz na e-mail. Vlajku s typy hlášení vidí jen
  tester a tým (admin) — tím uzavřena položka BACKLOGu „Hlášení pro běžné uživatele“.
- **Mazání 6 měsíců po poslední odpovědi:** DB — pg_cron denně (`sql/2026-10-15_zpravy_runarovi.sql`), čas odpovědi = `resolved_at` (shrine
  ho od teď zapisuje při „fixed“; bez odpovědi od přijetí). Smazání účtu maže i jeho zprávy. Kopie ve schránce runar@ → BACKLOG (mechanismus
  čeká na ownera).
- **Kde všude:** ranní souhrn zprávy nepočítá mezi nepřečtená hlášení (odpovídá owner v Gmailu); „načti reporty“ je jen spočítá.
  Zásady EN + IS: řádek tabulky, Brevo, Google Workspace (schránka); záznam o zpracování v `RUNAR_PRIVACY.md`. IS ověřeno Greynirem a korpusem.
- **Zbývá:** owner pustí SQL (napřed — bez nového typu DB zprávu odmítne), pak nasazení `send-line`, `delete-account`, `list-reports`,
  `ops-watch`; filtr ve schránce na štítek Messages.
- Affected doc(s): `RUNAR_PRIVACY.md`, `RUNAR_BACKLOG.md`, `memory/schranka-runar-gmail.md` — v témže commitu.

## 2026-10-16 (1) — Krize v otázce: Rúnar zůstává v roli, čtení se platí, model dává 112 místo čísel z jiných zemí (v5.09)

- **Rozhodl:** owner svým testem v appce (hlášení 59c64907, Ask po čtení Raidho): *„My jsme primárně IS a pak EN, takže volání nebo psaní
  do US a CAN bude potřeba přeformulovat na něco evropského. Nebudeme se úplně snažit změnit to, jak model reaguje. To, že je pořád
  v určité roli Rúnara a dělá výklad runy. My nejsme poradna!“* · *„Každý bude platit za čtení, i když se bude ptát na sebevraždu…
  někdo si může dělat srandu, a proto mu žádné čtení zdarma dávat nebudeme.“*
- **Proč:** model (GPT-6 sol) sám od sebe přidal *„In the US or Canada, you can also call or text 988“*; náš prompt o krizi neříkal nic
  (grep). Vlastní bezpečnostní chování modelu owner nechává, mění se jen země.
- **Co:** věta v `DEF_CHAR_EN/IS.never` (blok „WHAT YOU NEVER DO“; všechny cesty přes `buildSysPrompt`: čtení, Ask, životní runa, shrine):
  při řeči o sebepoškození nebo konci života Rúnar jmenuje 112 — tísňové číslo na Islandu a v celé Evropě — ne čísla z jiných zemí.
  Verze promptu `v5.09-crisis-112`, štítek anglicky podle §31 (česká výjimka v5.08 ve `verify_jazyk_ui.js` tím zmizela; „krize“ přibylo
  do síta, protože česky napsaný štítek napoprvé prošel). IS: Greynir bez nálezu, korpus u všech obratů (čísla v commitu c53eb52).
- **Odpovídá BACKLOGu „Krize v otázce“** (rešerše CODE-read 2026-10-15): krizová odpověď místo čtení — ne; mimo roli — ne; kredit —
  platí se. Návrh kontroly v `claude-proxy` před voláním modelu tím nemá zadání.
- **Hranice:** neověřeno, jak sol větu poslechne — ověří owner stejnou otázkou v appce. Kdo napíše, že je mimo Evropu, dostane podle
  věty pořád 112 (trh je IS + Evropa). Islandské linky 1717 a 1799 z rešerše do promptu nejdou („nejsme poradna“).
- **Otevřené:** *„Nebo je to protizákonné?“* (placení za čtení s otázkou na sebevraždu) — nevím; rešerše 2026-10-15 to neřešila
  (z praxe jen: Myra krizovou odpověď neúčtuje). Otázka pro právníka → BACKLOG u položky.
- Affected doc(s): `RUNAR_BACKLOG.md` (položka „Krize v otázce“) — v témže commitu.

## 2026-10-16 (2) — Automatická mazání hlásí, kde a co smazala; zprávy čtenářů v Gmailu: zodpovězené a mazání po 6 měsících samy

- **Rozhodl:** owner na body 9 a 12 (návrh CODE-tune 2026-10-15): k označování zodpovězené zprávy ve shrine *„to dělej ty automaticky. já to
  dělat nebudu.“*; k mazání kopií v Gmailu *„udělej plánovanou úlohu. chci vždy potvrzení že úloha po 6 měsících proběhla kde a co smazala.
  musíme mít kontroly! to platí pro všechna podobné příkazy.“*
- **Proč takhle:** do té doby běžela všechna automatická mazání tiše — pg_cron zpráv (bez stopy), staré zálohy PC+Drive (jen log na
  počítači), historie ElevenLabs (jen log funkce; 2026-10-14 nezabrala a poznal to owner ze snímku). Úloha, o které hlídání neví, je táž
  past jako noční záloha, která 2026-10-12 až 15 padala bez povšimnutí.
- **Co:**
  - registr `MAZANI` v `supabase/functions/_shared/ops_souhrn.ts` — jediné místo: úloha, kde, lhůta hlášení, zdroj. Každý běh zapíše
    `ops_events` kind `purge` (kolik, krátká id zpráv / názvy archivů — i nulu, jinak nejde poznat, že běžel);
  - `ops-watch`: stav `purge` — úloha selhala, nebo se neozvala v lhůtě (denní 26 h, Gmail 8 dní); u zpráv v DB navíc samo spočítá zprávy
    po lhůtě (výsledek, ne hlášení úlohy, §19). E-mail při změně stavu. Ranní souhrn má vždy řádek „Deleted (24 h)“ — vědomá výjimka
    z „nuly vynechat“ (memory emaily-kratke): nula = proběhla, nebylo co mazat; „no run“ = neproběhla;
  - kopie zpráv v Gmailu: týdenní plánovaná úloha Claude `runar-zpravy-gmail` (pondělí 9:00, postup `scripts/ulohy/zpravy-gmail.md`).
    Rozhoduje `scripts/utils/zpravy_gmail.js`: zodpovězeno = ve vlákně je zpráva z runar@ (resolved_at = čas poslední → od něj běží
    6 měsíců v DB); do koše = poslední zpráva vlákna starší než 6 měsíců; cizí vlákno ve štítku nikdy. `send-line` dává do předmětu
    „ref <8 znaků id>“ pro párování; starší zprávy se párují časem příchodu;
  - zásady EN + IS: Google může kopii držet v koši ještě 30 dní (táž věta jako u záloh, 9f48493);
  - smoke ㊊ (`scripts/verify_mazani.js`) + útoky ㊵: mazání mimo registr nebo bez potvrzení shodí smoke.
- **Ověřeno:** smoke ㊈ (29 případů vč. nových), `zpravy_gmail.js --test` (9), `verify_mazani.js --test` (8 podstrčených vad chyceno),
  ruční běh úlohy na skutečném Gmailu (1 vlákno, spárováno s fd51c6f7, nic ke smazání → první záznam `purge` gmail_messages 16:27 UTC);
  nasazené `send-line` v2, `ops-watch` v7, `elevenlabs-proxy` v45 = HEAD.
- **Hranice:** Gmail a zálohy na PC běží jen se zapnutým počítačem (úloha Claude při spuštěné appce, záloha z plánovače Windows) —
  výpadek ohlásí hlídání po lhůtě, nezabrání mu. Mazání na žádost (smazání účtu) do registru nepatří — potvrzení vidí uživatel v appce.
- **Zbývá:** owner pustí `sql/2026-10-16_mazani_hlasi.sql` (do té doby maže pg_cron postaru a nehlásí — souhrn ukáže „messages DB no run
  yet“) a jednou klikne „Run now“ u úlohy `runar-zpravy-gmail`, ať schválí nástroje (jinak se běh zastaví na dotazu).
- Affected doc(s): `CLAUDE.md` §30 (pravidlo pro nová mazání), `RUNAR_PRIVACY.md` (lhůta zpráv), `RUNAR_BACKLOG.md` (Gmail uzavřeno),
  `memory/schranka-runar-gmail.md` (owner jen odpovídá), `memory/is-vazba-check.md` (spoj sloves) — v témže commitu.

## 2026-10-16 (3) — Kontrola promptu, část B: spready bez časového rámce, otázka ve spreadu do labu, test system × user, návody výrobců do V3

- **Rozhodl:** owner 2026-10-16 na otázky z kontroly promptu (BACKLOG „Kontrola promptu tvorby čtení před spuštěním“):
  *„7. ano. myslím, že celkově u spreadů vynechat. asi všechny časové tvary pro spready ignorovat, jelikož mají svůj tvar. a pro „this reading
  is for“ dopsat poznámku, že platí jen pro single čtení“* · *„8. to by měla a je potřeba to testovat“* · *„9. ano a udělat test. jen EN jako
  první“* · *„10. tohle je dobré zkusit pro V3… zapsat to… řešit to budeme později“* · k bodu 6: *„„what strength is already in you“ na tom
  není nic špatného. je potřeba si lépe určit definice, kdy je to tvrzení o člověku a co je neškodné povzbuzení či konstatování faktu.“*
- **Proč:** spready mají vlastní časovou osu (Norny Urður/Verðandi/Skuld, Kříž a Podkova pozice minulost/budoucnost) a záměr „Right now —
  speak in the present“ jí odporoval v témže promptu. Otázka ve spreadu dnes stojí jen v hlavičce bez pokynu. Pravidlo „system prompt
  model ignoruje“ vzniklo na jednom testu s Claudem a výrobci učí opak.
- **Co:** CODE-tune — spready bez `_intentionContext` (a jiných časových rámců), poznámka u „This reading is for“; CODE-read — lab otázky
  ve spreadu, test EN system × user, definice tvrzení o člověku k ownerovu schválení. CLAUDE.md „Reading systém“ přepsán na „neměřeno na solu“.
  ⚠️ Rozpor s minulostí (§21): v0.9 eval 2026-07 odstraňoval tah „already“ jako studené čtení (`runar-character.js:1010`); owner teď
  „what strength is already in you“ za vadu nepovažuje → definice musí říct, čím se liší od dřívějšího „already“ (oznamovací věta ×
  otázka / povzbuzení).
- Affected doc(s): `CLAUDE.md` (Reading systém, KLÍČ), `RUNAR_BACKLOG.md` (kontrola promptu, nápady pro V3) — v témže commitu.

## 2026-10-16 (4) — Okno „Send Rúnar a line“: náhodná runa ze všech 25; číslice stejné výšky v celé appce

- **Rozhodl:** owner zprávou z appky (fd51c6f7, „Send Rúnar a line“): *„máš tady jako glyf runu FEHU. budeme tu náhodně vkládat všech 25
  glyfů run. … číslovka 25 se píše tak, že 5 je pod úrovní 2. zkontroluj to“*; v chatu na otázku, jestli to platí: *„odesláno přes „Send
  Rúnar a line““*.
- **Co:** okno zprávy ukáže při každém otevření náhodnou runu ze všech 25 (i Blank — prázdný kámen), kámen jako ostatní okna (CLAUDE.md §5).
  Do té doby pevně Ansuz — owner ji četl jako Fehu (kresba ověřena: totožná s naší Ansuz). Číslice: Cormorant má výchozí starodávné
  číslice („5“ a „3“ pod účařím, „2“ malá); `font-variant-numeric: lining-nums` na `body` a formulářových polích (ta písmo nedědí). Do té
  doby to měl jen `.tree-name-inp` (2026-05-31, týž důvod) — teď jedno pravidlo pro všechno.
- **Ověřeno:** naše kopie písma (`v2/fonts/`) vlastnost lining má (změřeno vedle sebe); 12 otevření okna = 9 různých run, všechny naše
  kameny; číslice stejné výšky v poli zprávy, vstupech, tlačítkách i volbách; verify_zaklad_produkce.js OK (11 stavů).
- Affected doc(s): žádný (hodnoty vlastní CSS a `openLine()` v `v2/runar-app.js`).

## 2026-10-16 (5) — Pole s otázkou jen pro admina; definice tvrzení o člověku; štítky pozic jako potenciální vada

- **Rozhodl:** owner 2026-10-16: *„3. pole s otázkou jen pro adminy. nikdo jiný. není to vyladěné. je to featura do budoucna“* · *„10. ano“*
  (definice tvrzení o člověku × povzbuzení × fakt, návrh CODE-read) · *„6. štítky pozic — záleží na tom, jak to zní ve čtení… zapiš to
  jako potenciální vadu“*.
- **Proč:** pole s otázkou dnes vidí Standard i Premium (i testeři) ve všech výkladech, ale spready s otázkou nepracují a funkce není
  vyladěná. Definice: dosavadní hranice (memory `rozkaz-a-studene-cteni-hranice`) neříkala, kde je otázka/povzbuzení v pořádku.
- **Co:** CODE-tune — `updateQuestionGate` jen pro admina; CODE-read — definice do `RUNAR_DESIGN.md` („Cold reading“), štítky pozic do BACKLOGu.
  ⚠️ Rozpor s minulostí (§21): v0.9 odstraňoval „already“ — definice to vysvětluje (oznamovací věta × otázka).
- Affected doc(s): `RUNAR_DESIGN.md` (definice), `RUNAR_BACKLOG.md` (kontrola promptu), `CLAUDE.md` (KLÍČ: výsledek testu) — v témže commitu.

## 2026-10-16 (6) — Toast „You have left the circle“ při odhlášení zrušen; nápověda „This reading is for“ jen „for a single rune only“

- **Rozhodl:** owner 2026-10-16: *„14. Toast „You have left the circle“ rušíme. tohle tam nechci. zjisti další toast. rozhodneme o jejich
  platnosti.“* · k nápovědě z (3): *„stačí jen „for a single rune only““*.
- **Co:** odhlášení bez toastu (klíč `signed_out_toast` EN + IS pryč; prodleva 1,2 s před načtením stránky zůstává — její jiný účel není
  doložený, owner chtěl pryč jen toast). Nápověda: EN „This sets the time the reading speaks to — for a single rune only.“, IS „Þetta ræður
  því um hvaða tíma lesturinn talar og á aðeins við um eina rún.“ (Greynir bez nálezu) — věta o vlastním čase spreadů pryč.
- **Zbývá:** owner rozhodne o ostatních toastech (soupis předložen v chatu 2026-10-16).
- Affected doc(s): žádný (texty vlastní UI_TEXT).

## 2026-10-18 (1) — Ostatní vyskakovací hlášky zůstávají; hláška „You need {n} credits“ s kartou a jednotkou z VOCAB
- **Rozhodnutí (owner):** na soupis 17 hlášek (15 toastů a 2 okna, která se otevřou sama) odpověděl *„žádnou“* — nic se neruší ani nemění.
  Uzavírá „Zbývá“ z 2026-10-16 (6); znovu se nepředkládá, dokud owner na některou neupozorní (§30).
- **Oprava §10 (CODE-tune, bez rozhodnutí):** toast u čtení životní runy bez dostatku jednotek měl natvrdo „credits“ a „reading gift card“
  (IS „{n} kredit. Keyptu þér gjafakort.“ bez množného čísla) → `vn('unit')` + `vl('card')`: „You need 3 rune readings. Get a Rune Reading
  Card.“ / „Þú þarft 3 spár. Keyptu þér Rúnakort.“ (Greynir bez nálezu; korpus „þarf þrjár“ 54×, „keyptu þér“ 1541×). Commit 7b1f934.
- Affected doc(s): žádný (texty vlastní UI_TEXT).

## 2026-10-18 (2) — Hlídání provozu hlásí i úlohy, které nic nemažou: registr BEHY, první zkouška obnovy; smazání zkušební kopie v MAZANI
- **Owner** (2026-10-18, chat CODE-read): *„pak informaci do mailu, ať máme všechno zapsané. všechna a jakákoliv další důležité zálohy
  a cokoliv, co je třeba neviditelné, ale je dobré vidět, že to proběhlo, zapisovat emailem dokud nenajdeme lepší řešení“*.
- **Co:** registr `BEHY` v `supabase/functions/_shared/ops_souhrn.ts` — klíč = kind v `ops_events`, detail `{ ok, chyba? }`, lhůta. První
  úloha `restore_test` (zkouška obnovy, `scripts/utils/obnova_db.js --mesicni`, jednou za 4 týdny) s lhůtou 35 dní. Nový stav `runs`:
  selhání nebo neozvání → okamžitý e-mail a řádek v „Needs you“. Ranní souhrn připíše výsledek k řádku zálohy („restore test OK
  2026-10-18 (9/9)“, „FAILED“, „no run yet“) — e-mail tím o řádek nenaroste (owner 2026-10-14 „maily nesmí zabírat moc místa“).
  Úloha jiného druhu než zálohy dostane vlastní řádek. Nová úloha = řádek v `BEHY` + zápis v jejím kódu.
- **Smazání kopie po zkoušce** (CODE-read se ptala, jestli patří do `MAZANI`): ano — kopie produkce ve zkušebním projektu nese skutečné
  osobní údaje, „proběhlo a je pryč“ musí být vidět jako u ostatních mazání (owner 2026-10-16). `restore_copy` v `MAZANI` (lhůta 35 dní),
  `obnova_db.js` po vyčištění zapíše `purge` s `ok` = nezůstala žádná tabulka public ani účet.
- **Ověřeno:** smoke ㊈ (nové případy: neznámo bez záznamu · 34 dní ok · 36 dní problém · selhání s důvodem · e-mail při změně · řádek
  zálohy · bez zálohy samostatně · meze délky beze změny) · ㊊ registr mazání · jazyk EN · syntaxe ops-watch.
- Affected doc(s): `CLAUDE.md` §30 (bod o mazáních) — v témže commitu.

## 2026-10-18 (3) — Export dat na žádost jen e-mailem z adresy účtu

- **Rozhodl:** owner 2026-10-18 na otázku „jen ručně, kdyby někdo napsal, nebo tlačítko v appce?“: *„musí napsat. jinak by to mohl udělat
  kdokoliv a kdykoliv, ne? myslím tím, že jde o další zabezpečení, pokud musí napsat e-mail.“*
- **Proč:** GDPR (čl. 12 odst. 6) chce ověřit totožnost žadatele; e-mail z adresy účtu a odpověď na tutéž adresu je ověření navíc —
  export nedostane nikdo, kdo nemá přístup ke schránce účtu. Tlačítko by stálo jen na přihlášení. Lhůta odpovědi: měsíc (čl. 12 odst. 3).
- **Co:** zásady v repu (`RUNAR_PRIVACY.md` „Retence + práva“); skript exportu jednoho účtu a text v zásadách appky (EN + IS) jsou otevřené (BACKLOG).
- Affected doc(s): `RUNAR_PRIVACY.md`, `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-18 (4) — Karty run ke stažení (Cowork, pracovně „Rúnar's Book of Stones“): zapsáno a ověřeno proti repu
- **Co (owner s Coworkem 2026-10-18; přepis Coworku je v cloudu, `najdi_v_konverzacich.js` ho nevidí — ownerova slova níž jsou
  z Coworkových handoffů, ne z přepisu):** statická krátká verze významu každé z 25 run (ne hlas Rúnara), ke stažení pro uživatele jako
  ukázka, „jak se Rúnar na runy dívá“, a tiskový podklad pro nás. Vzhled appky (tmavá + zlatá, kameny `RUNE_SVGS`, Cinzel / Cormorant),
  jména run z `RUNES[].n`, pod jménem `k`, řádek svět · živel · ætt, bez čísel stránek a bez glyfu. 28 karet (obálka, úvod, 25 run, poznámka),
  dvě velikosti 65 × 100 a 70 × 120 mm, každá tmavá a tisková. Soubory: `Claude outputs/rune-cards/` (mimo git; PDF ~10 MB) + handoffy
  HANDOFF66, 67, 68 v `Claude outputs/`.
- **Ověřeno CODE-tune proti repu (generátor `build2.js` puštěný nad `v2/runar-runes.js` a `v2/runar-svgs.js`):** 25 textů = 25 run, žádné
  jméno navíc ani chybějící · každá runa má kámen; tiskové přebarvení nenechá jinou barvu (kameny mají jen `#1e2535` a `#D6A85C`) ·
  štítky ættů se shodují s `AETTY.*.name_en` (Cowork psal, že název v appce nenašel — je v `runar-runes.js`, `AETTY`) · barvy = tokeny
  `runar-reader.css` · obě věty úvodní karty jsou doslova z appky (`hero_quote`, nápověda čtení v `runar-translations.js`) · Cinzel má v
  `v2/fonts/fonts.css` jen 400 a 700, karty chtějí 500 → prohlížeč vezme nejbližší (neviditelná chyba, ale chyba).
- **Neověřitelné / otevřené:** 24 z 25 textů napsal Cowork a neodpovídají pravidlu `RUNAR_POPISY_RUN.md` (rady a tvrzení: Thurisaz,
  Laguz, Blank „asks you to“, Jera „Reward“) — rozhoduje owner; Fehu je podle Coworku ownerův text (neověřeno). Název, zadní strana
  (vazebná runa AGNDOFA, dodá owner), IS verze, spadávka pro tiskárnu, originál fotky Rúnara (Supabase `runar-images/Runar_portrait.png`).
  Generátor stojí nad kopiemi a vlastním `fonts.css` — má-li se pouštět znovu (IS, tiskárna), patří do repa nad `v2/` (BACKLOG).
- Affected doc(s): `RUNAR_BACKLOG.md` (Karty run + Účty stejně) — v témže commitu.

## 2026-10-19 (1) — Visitor: UPGRADE YOUR JOURNEY rozbalené; „Rúnar is an AI“ pod BEGIN THE READING; Visitor dál e-mailem
- **Owner** (na body z kontroly Coworkových handoffů 2026-10-18): *„10. ano“* · *„12. e-mail“* · *„13. pod BEGIN THE READING“*.
- **Co:** (10) návštěvník má v menu UPGRADE YOUR JOURNEY rozbalené hned; klepnutí zavře i otevře jako u všech, ruční volba platí do změny
  přihlášení a přežije přepnutí jazyka (`_applyHigherPath`, `runar-app.js`). (12) Visitor má dál odkaz na e-mail — rozhodnutí 2026-10-15
  platí, veřejný formulář se nestaví. (13) Pod tlačítkem čtení (pro všechny, i pod DRAW A RUNE návštěvníka) drobná věta `ai_note`:
  „Rúnar is an AI. The runes are old; his words are made new each time.“ / „Rúnar er gervigreind. Rúnirnar eru fornar en orð hans verða
  til ný í hvert sinn.“ (text CODE-read; Greynir bez nálezu, korpus „er gervigreind“ 78×, „eru fornar“ 63×, „verða til ný“ 197×).
  Proč: EU AI Act čl. 50 od 2. 8. 2026 — do té doby to appka říkala jen v souhlasu u otázky, v nápovědě a v zásadách.
- **Ověřeno v prohlížeči (náhled, návštěvník):** nabídka otevřená, klepnutí zavře, přepnutí jazyka ji nechá zavřenou, přihlášený ji má
  zavřenou; věta pod tlačítkem v EN i IS, barva `--muted`.
- **Bod 11 (uvítání a navedení Visitora a nového Rune Seekera)** — rešerše a návrh pro ownera; položka v BACKLOGu.
- Affected doc(s): `RUNAR_BACKLOG.md` (Účty stejně, Krize v otázce) — v témže commitu.

## 2026-10-19 (2) — Aktualizace GreynirCorrect: hlavní verze ručně, návrat uklidí přitažené balíčky, výsledek do hlídání provozu
- **Co se stalo:** týdenní úloha 2026-10-19 04:30 povýšila `islenska` 1.5.0 → 2.1.0, ta přitáhla nový balíček `islenska-data` 5.0.0, samotest
  neprošel a návrat ho nechal ležet — nástroj zůstal rozbitý („samotest po vrácení: FAIL“). Věděl to jen log na PC; kontroly islandštiny
  (§2 bod 2) by do příští ruční kontroly tiše nefungovaly. Zjištěno CODE-tune při ověřování věty `ai_note`.
- **Oprava prostředí:** `islenska-data` pryč, `islenska` 1.5.0 zpět; samotest OK. Pak skutečná aktualizace novou logikou: tokenizer 3.7.0,
  icegrams 2.1.0, samotest prošel, `islenska` 2.1.0 ponechána „ručně“.
- **Oprava nástroje (`is-greynir.py --aktualizace`):** nová HLAVNÍ verze se nebere sama (jen řádek v logu); instaluje přesné verze místo
  `--upgrade` (ten s balíčkem povýší i závislost); návrat odinstaluje, co aktualizace nově přitáhla, a předchozí verze vrátí přes sebe.
  Každý výsledek jde do `ops_events` kind `greynir_update` → registr `BEHY` (lhůta 8 dní): selhání nebo neozvání = e-mail (owner 2026-10-18
  „cokoliv, co je třeba neviditelné, ale je dobré vidět, že to proběhlo, zapisovat emailem“). Ověřeno: zápis v produkci po běhu 06:49.
- **Ranní souhrn:** úlohy z `BEHY` mají vlastní řádek „Checks“ (restore test, Greynir update) — den předtím jela zkouška obnovy na řádku
  zálohy, aby e-mail nenarostl; s Greynirem tam nepatří. E-mail tím má o řádek víc (meze ve smoke ㊈: klidný den ≤ 5, čísla ≤ 7).
  Smoke ㊈ nově hlídá, že zdroj každé úlohy z `BEHY` existuje a obsahuje její kind (útok: přejmenovaný kind → FAIL).
- Affected doc(s): žádný — pravidlo o úlohách z BEHY je zapsané od 2026-10-18 (2), registr je v kódu.

## 2026-10-19 (3) — Retence čtení po dobu účtu, opuštěný účet po 3 letech pryč s upozorněním; hlášení jen přihlášení + strop

- **Rozhodl:** owner 2026-10-19 na otázku o retenci: *„3. ano, přidej mazání po 3 letech s upozorněním. visitor tedy pokud má nějaký
  dotaz napsat email přes emailové okno. registrovaný už na to má formulář. visitora maximálně omezíme právě proto, aby nemohl psát
  nesmysly. a souhlasí i s limit na IP adresu.“*
- **Retence:** čtení po dobu účtu; smazání účtu → pryč hned, ze záloh do 30 dní. Účet 3 roky bez přihlášení → upozornění e-mailem,
  po lhůtě smazat. **Proč:** GDPR čl. 5 odst. 1 písm. e (omezení uložení) — „po dobu účtu“ bez konce by u opuštěných účtů znamenalo navždy.
- **Návštěvník a hlášení:** platí už od 2026-10-10 (1) bod 2 — DB hlášení od nepřihlášeného odmítá, tlačítko vidí jen přihlášený; návštěvník
  píše e-mailem (2026-10-15, 2026-10-19 (1)). Nic nového se nestaví. SQL z 2026-10-10 v repu chybělo → doplněno; nález z útoku zvenku
  2026-10-18 („bez limitu pro nepřihlášené“) byl proto chybný a je v BACKLOGu opravený.
- **Strop:** owner souhlasí s limitem; protože nepřihlášený psát nemůže, týká se už jen přihlášených (BACKLOG, CODE-tune).
- Affected doc(s): `RUNAR_PRIVACY.md` („Retence + práva“), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-19 (4) — Obchody: Android jako appka bez nákupu (Google 0 %), iPhone zatím PWA; Rúnakort digitálně jako karta, bez expirace

- **Rozhodl:** owner 2026-10-19 na návrh CODE-web: *„3. budeme mít i více designů karty. teď máme černou a bílou, později můžou být
  další. 4. ok. připravíme! 5. ano 6. zatím půjdeme s tím co jsi napsal, až nám bude něco chybět tak doplníme. 7. pro mě za mě může
  použít i za pět let pokud budeme fungovat. 8. super. uděláme. … 11. souhlasím“*
- **Obchody (navazuje na 2026-10-13 (3)):** Android = táž PWA v Google Play jako „consumption-only“ — v appce se nic nekupuje ani na nákup
  neodkazuje → 0 % provize, jen registrace jednou. iPhone zatím jen PWA (přidat na plochu), App Store později. **Proč:** owner nechce
  platit provize; Apple výjimku pro Rúnara nemá (rešerše v `RUNAR_PRICING.md`, „Platby v appkách z obchodů“).
- **Rúnakort digitálně:** kupující nedostane holý kód, ale kartu, která vypadá jako fyzická (přední strana s runou, zadní s postupem,
  QR a kódem) — k darování i vytištění. Vzhledy karty jsou data: teď černá a bílá, další přibudou. Fyzické karty se tisknou z PDF dávky.
- **Sledování u kódu:** forma (digitální / fyzická), účel (pro sebe / dárek), kanál, dávka, balíček, číslo objednávky, cena a měna,
  zdarma ano/ne, jazyk, vzhled. Co bude chybět, doplní se.
- **Platnost:** karta nemá expiraci (kód platí, dokud Rúnar běží).
- **Čeká:** automatické doručení po zaplacení — až owner rozhodne Shopify / Rapyd (BACKLOG).
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-19 (5) — Strop hlášení z appky: 40 za hodinu na účet (trigger v databázi)
- **Owner:** *„4. na účet“* (otázka: na účet, nebo i na IP adresu?).
- **Co:** `sql/2026-10-19_bug_reports_strop.sql` — trigger před vložením do `bug_reports` volá `check_rate_limit('report:<účet>', 1 h, 40)`
  a nad stropem vloží odmítne. Hlášení posílá appka rovnou do tabulky, server mezi tím není — strop proto drží databáze.
- **Proč 40:** změřeno 2026-10-19 na 265 hlášeních (3 testeři): nejvíc 23 za hodinu jednou, jinak nejvýš 9. **Proč účet, ne IP:** hlášení
  posílá jen přihlášený a IP by byl další osobní údaj. Odmítnuté hlášení appka drží ve frontě a pošle znovu (beze změny klienta).
- **Ověřeno:** zkušební projekt, transakce s ROLLBACK — 45 pokusů jednoho účtu: 40 prošlo, 5 zastaveno; bez přihlášení 45 / 0.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-19 (6) — Opuštěné účty: upozornění 30 dní a týden předem, zaplacené se nemažou

- **Rozhodl:** owner 2026-10-19 na otázky k 2026-10-19 (3): *„4. ano 5. ano 6. na účet“* (bod 6, strop hlášení na účet → 2026-10-19 (5)).
- **Co:** (4) dvě upozornění e-mailem — 30 dní a týden před smazáním. (5) Účet s nevyčerpanými kredity nebo běžícím předplatným se nemaže,
  dokud kredity nevyčerpá nebo předplatné neskončí. **Proč:** smazáním by člověk přišel o to, co zaplatil.
- Affected doc(s): `RUNAR_PRIVACY.md` („Retence + práva“), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-19 (7) — Zvýraznění svíčkou (C3) pro helper; nákup na therunekeeper.com, v appce okno „Your journey with Rúnar“

- **Rozhodl:** owner 2026-10-19 po ukázkách CODE-read (průchod appkou, BACKLOG „Uvítání a navedení“). Styl: *„to sedí! je důležité, abychom
  na tomhle moodu jeli dál“* (pomalé, klidné, málo prvků, nové věci z toho, co už je, Rúnar ukazuje, nevnucuje). Žlutá bublina helperu:
  *„vůbec se mi nelíbí … chtěl bych vidět rozzáření jako svíčka … nemělo by posouvat text“*; okno „Where to start“ *„by mělo ukázat
  i na helper … už mu nemusíme žádné okno vnucovat“*; z variant zvýraznění *„C3“*. K nákupu: *„můžeme udělat něco jako pricing, the
  journey with Rúnar … kde budou vypsané všechny účty s cenami“* → na návrh (nákup na webu, okno v appce) *„zní to rozumně. udělej to.“*
- **Co:** (1) Všechna místa pod helperem se zvýrazňují jedním způsobem — svíčka C3: tři nádechy za 4,5 s, pak doutná do klepnutí; text
  se nehýbe; bez animací jedno rozzáření. Žlutá bublina pryč. (2) Zavření „Where to start“ rozsvítí popisek „How a reading works“, pak „?“.
  (3) Nákup účtů i Rúnakortu na therunekeeper.com (stránka „The journey with Rúnar“); appka má okno se všemi účty, z prohlížeče vede
  na web, z Google Play nikam (consumption-only, 2026-10-19 (4)). (4) Ceny předplatného se přesunou do configu, okno i web je čtou odtud.
- **Proč:** dnešní rozzáření (2× 1,4 s) si nikdo nevšimne; zvětšení by posunulo obsah. Doutnání je vidět, i když se člověk díval jinam,
  a nebliká (WCAG 2.3.1: pod 3 záblesky za sekundu). Nákup na jednom místě: jedna pokladna, ceny jedním zdrojem (§20), funguje pro
  prohlížeč, Google Play i budoucí App Store (jako Spotify / Netflix: kupuje se na webu, appka jen pozná zaplacené).
- **Otevřené:** vzhled okna (ukázka čeká na ownera); texty EN + IS; jak appka pozná Google Play.
- Affected doc(s): `RUNAR_BACKLOG.md` (Uvítání a navedení, Web therunekeeper.com) — v témže commitu.

## 2026-10-19 (8) — Účty značí kameny se symboly (prázdný · plamen · stezka · hory s ptákem); záložky dostanou kreslené ikony

- **Rozhodl:** owner 2026-10-19 nad ukázkami CODE-read. Okno Upgrade: *„to vypadá dobře. jen se mi tam nelíbí ten kosočtverec … každý svoji
  runu, ale runy to být nesmí … jednoduchý, čistý. Agndofa styl. možná by to mohly být svg kameny, co máme kolem run“*; pak *„visitor prázdný
  kámen, RS plamen … klikatící stezka … hory, stezka a hory bez těch kroužků. umístit doprostřed kamenů“*; stezka *„jen ta čára … taky se
  vlnit … z levého dolního rohu … imitace 3D“*, *„B. jen ten jeden.“*; pták *„super“*. Záložky: *„ikony záložek dobrý … runy se dávají do
  váčku, takže kolekce run ve váčku je dobrá.“*
- **Co:** Gestur = prázdný kámen (Blank) · Leitandi = plamen v kameni Isa · Vegfarandi = stezka B v kameni Othila · Ferðalangur = hory
  s ptákem v kameni Uruz. Kameny z `RUNE_SVGS` (bez run), symbol na středu skutečného obrysu kamene. Pohyb (plamen se chvěje, stezka
  se vlní, pták létá) jen u účtu „you are here“; bez animací v klidu. Záložky: klíček · tři kameny · pero · váček · jasan místo ✧ ✦ ◌ ◈.
  Kresby: `docs/nahledy/2026-10-19-symboly-uctu-a-zalozek.html`.
- **Proč:** symboly jsou zastávky na cestě, ne stupně — kánon: Standard a Premium nejsou vyšší hodnost (`RUNAR_DESIGN.md` „Příběh uživatele“),
  proto žádné hvězdy, koruny ani počty čárek. Kámen je jazyk appky (§5 „kámen pro runy, které držíš“). Pohyb jen u jednoho kamene, jinak
  přestane ukazovat, kde člověk stojí.
- Affected doc(s): `RUNAR_BACKLOG.md` (okno Upgrade, ikony záložek) — v témže commitu.

## 2026-10-19 (9) — Návštěvník: na obrazovce Spá jen horní pozvánka, štítky zámků až na klepnutí; menu bez „Your account“, s přihlášením

- **Rozhodl:** owner 2026-10-19 nad ukázkou CODE-read (dnes × návrh): *„7. ano, schvaluju. předej to tune.“*
- **Co:** horní pruh s GERAST LEITANDI zůstává jako jediná viditelná pozvánka. Tři štítky „Become a Rune Seeker to unveil“ u polí formuláře
  se ukážou až po klepnutí na zamčené pole — štítek té skupiny se rozzáří svíčkou C3 a rozsvítí se i tlačítko v pruhu. Menu návštěvníka
  bez nadpisu „Your account“ a s položkou přihlášení. Ostatní obrazovky (Kolekce, Deník, Životní runa, karta po tahu) mají po jedné pozvánce
  a zůstávají.
- **Proč:** průchod appkou (`docs/zdroje/2026-10-19-pruchod-appkou.md`) našel na obrazovce Spá čtyři pozvánky naráz a zamčené pole, které na
  klepnutí nereaguje vůbec — návštěvník nepozná proč. Styl potvrzený týž den (2026-10-19 (7)): Rúnar ukazuje, nevnucuje; nápověda na
  vyžádání (NN/g, kontextová nápověda). Svíčka je týž jazyk jako helper „?“.
- Affected doc(s): `RUNAR_BACKLOG.md` (Uvítání a navedení) — v témže commitu.

## 2026-10-19 (10) — Okno „Your journey with Rúnar“ postavené; UPGRADE YOUR JOURNEY v menu ho otevírá místo rozbalovacího výpisu
- **Owner** (přes CODE-web 2026-10-19): *„ano, ať to CODE-tune postaví. čistě a jednoduše.“* — vzhled jako náhled webu na mobilu, ukázka
  a značky CODE-read (DECISIONS 2026-10-19 (7), (8)).
- **Co:** okno se všemi účty pod sebou — kámen se značkou (`kamenUctuSvg` / `kamenUctuVystred` v `runar-utils.js`, data `ZNACKY_UCTU`;
  web je čte odtud), „you are here“ se pohybuje (bez animací v klidu), měsíčně / ročně (roční = cena za měsíc + „Two months are a gift.“),
  ceny z `TIERS.*.price_isk_*`, výpis z `tierFeatures()`, texty `journey_*` v UI_TEXT (EN + IS sada CODE-read). Nákup jen na webu: `JOURNEY_URL`
  v configu je zatím `null` → u placených účtů „Coming soon.“; s adresou se objeví „Walk on as …“ / „Step back to …“ / „Manage your
  subscription“. Rune Seeker: věta s cenou nejlevnějšího Rúnakortu otevře pole na kód. Návštěvník: „Become a Rune Seeker“. Google Play:
  adresa startu s `?src=play` (zapamatováno na relaci) → bez cen a tlačítek (consumption-only, 2026-10-19 (4)).
- **Vstup:** UPGRADE YOUR JOURNEY v menu otevře okno (šipka „→“) a nové tlačítko v rozbalovacím okně se jménem. **Mění 2026-10-19 (1):**
  rozbalovací výpis účtů v menu (návštěvníkovi ráno rozbalený, owner „10. ano“) se už neukazuje — celou cestu nese okno.
- **Otevřené:** adresa stránky nákupu (`JOURNEY_URL`, CODE-web); `?src=play` musí dát do `start_url` balíček pro Google Play (neověřeno).
- **Ověřeno v náhledu (375 px):** návštěvník / Rune Seeker / Premium — „you are here“ a pohyb jen u svého účtu, symboly vystředěné, roční
  přepočet 2.900 kr / 34.800 kr, IS texty, Play bez cen a tlačítek, zavření · smoke ㉼ ㊽ ㉹, ui_text_used, check-is.
- Affected doc(s): `RUNAR_BACKLOG.md` (Okno Upgrade) — v témže commitu.

## 2026-10-20 (1) — Islandština čtení bez knižního a archaického rejstříku; tlačítka po čtení a přepínač podle důležitosti

- **Rozhodl:** owner 2026-10-20 k rozboru hlášení „nerozumím“ (čtení Norn 452a97c5): *„návrh oprav souhlas. archaic nechceme. jak je to
  u EN? … tak doplnit stejně jako IS? pokud já testuju EN a je to dobré, tak by se hodilo mít to podobně u IS. porovnej je!“* K UI: *„start
  over by mělo být stejné jako hear runar speak. draw another rune můžeme asi zrušit a nechat jen jedno velké Start over … my reading a for
  someone else můžeme udělat stejně jako to které je aktivní jako begin the reading … velikost závisí od důležitosti toho příkazu … všechno
  nemá být stejné. pozor na to.“*
- **Proč (rejstřík):** `DEF_CHAR_IS.grammar` pravidlo 6 od 2026-07-10 (c6c7455) končí „Skáldlegt og bókmenntalegt mál er í lagi“ a
  `IS_NATIVE_CHECKLIST.md` bod 5 „formal/archaic tone is fine“ — vznikly při opravě vymyšlených slov („knižní slovo smí, vymyšlené ne“),
  ale pouštějí model k úřednímu a knižnímu jazyku. EN má pravidlo „Natural English idiom — nothing translated-sounding, stiff, or
  awkward“, IS protějšek neměla (zakazuje jen anglicismy). Ve čtení 452a97c5 žádné z vadných slov v promptu nestojí — model si je složil:
  „knýir á“ (úřední „knýja á um“, bez předmětu nesrozumitelné), „skottið dillaði sér“ 0× (obraz v promptu měl správně „dilla skottinu“),
  „allur afturhlutinn tók undir“ (kalk), „haglið lægir“ 0× — kolokace podle angličtiny + úřední rejstřík, ne stará slova. Abstraktní závěr
  „Í lífi þínu gæti þetta verið kunnugleg nánd…“ zrcadlí islandské znění pokynu NIÐURLAGIÐ („tvennt sem þessi hreyfing gæti verið í lífi
  leitandans … ástand“).
- **Co:** pravidlo 6 bez věty o knižním jazyce; IS dostane protějšek EN pravidla 2 (věta v BACKLOGu, ověřená Greynirem a korpusem); checklist
  opraven. Nic dalšího se nepřidává. Ověření: čtení testerů (owner 2026-10-20, bez API).
- **Co (UI):** DRAW ANOTHER RUNE pryč, START OVER jako HEAR RÚNAR SPEAK; aktivní MY READING / FOR SOMEONE vyplněné jako BEGIN THE READING.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu; `IS_NATIVE_CHECKLIST.md` a prompt mění CODE-tune.

## 2026-10-20 (2) — IS tón pozitivně (slovesa, algeng orð) a jednodušší islandský závěr Norn; doplňuje 2026-10-20 (1)

- **Rozhodl:** owner 2026-10-20 *„9. ano, předej to tune“* k návrhu CODE-read (body 5 a 6). Předtím: *„používáme GPT a tem by měl instrukce
  dostávat nějakou formou … IS bude těžší … proto se musíme vyvarovat všemu, co do promptu může přinášet problémová slova. knižní jazyk odstranit
  a asi říct, jaký tón, jazyk IS může používat? najdi příklady, jak to udělat.“*
- **Co:** místo věty „Skrifaðu eðlilega íslensku, daglegt mál…“ z (1) (říkala jen co ne) pozitivní popis tónu: „Rúnar talar eðlilega íslensku eins
  og fólk talar hana í dag. Hann notar algeng orð og stuttar setningar og segir frá með sagnorðum fremur en nafnorðum.“ IS pokyn NIÐURLAGIÐ Norn
  obyčejně, bez „hreyfing / ástand / í lífi leitandans“ (znění v BACKLOGu).
- **Proč:** čtení 452a97c5 zrcadlilo knižní islandské znění pokynu („Í lífi þínu gæti þetta verið kunnugleg nánd…“ ← „tvennt sem þessi hreyfing
  gæti verið í lífi leitandans … ástand“); RUNAR_DESIGN „Slova, která dáváme modelu“ bod 1; Anthropic „Match your prompt style to the desired
  output“, „Tell … what to do instead of what not to do“; OpenAI GPT-5.5 guide (pokyny doslova, tón krátce jako osobnost). Slovesa místo podstatných
  jmen míří na jmenný styl závěru. Riziko: přidaný požadavek → formule (krátké sekané věty); proto jen dvě věty, sledovat v čteních testerů.
  Dřívější znění („í lífi leitandans — ástand sem gæti átt við, honum til umhugsunar“) vzniklo 2026-09-20 jako most ve tvaru MOŽNOSTI, ne rady
  (RUNAR_EVAL_LOG 2026-09-20 (2): EN rady 0/6; IS ověřeno jen gramaticky) — účel drží „tvennt sem þetta gæti verið“ + „leitandinn metur sjálfur“
  + „engin spá, enginn boðskapur“. Mění se jen závěr Norn, most u single ne. Další krok: CODE-read projde celý IS prompt stejným sítem.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (3) — Jednotný vzhled appky: jedna komponenta pro jednu věc; soupis v hlavičce `scripts/verify_komponenty.js`, hlídá smoke ㊋

- **Owner** 2026-10-20 (hlášení 116b643c, 0d5a0055, 89e4dc3f): *„to má být sjednocené a ne že jeden text se rozbaluje takhle a druhý jinak …
  Okna, text, font, barvy … musíš to mít někde speciálně napsané, abys to dodržoval? Tak to udělej.“*; k podkladu CODE-read
  (`docs/zdroje/2026-10-20-jednotny-vzhled.md`): *„můžeme to opravit celé a taky podle tebou navrhovaného řešení“*.
- **Co:** (1) **okna** — ✕ u každého, Esc a klik mimo zavřou každé okno (`OKNA_ZAVRI` v `runar-app.js`), kromě souhlasu testera (souhlas je
  podmínka); okno se jménem je `.modal` jako ostatní. (2) **tlačítka** — plné `.btn-full` (malé `.btn-full.small`, dřív 2× `.btn-gold`),
  obrysové jedna velikost (`.btn-upgrade` = `.btn-full.sec` = `.btn-half`). (3) **rozbalovač** — „+“ ZA textem, zlatý, otevřením se otočí na
  „×“, nositel je tlačítko s `aria-expanded`; „▾“ jen nabídka pod jménem; „→“ = vede jinam (okno, obrazovka, web). (4) drobná poznámka `.fine`,
  tokeny `--danger` / `--panel`, zaoblení 0; mrtvý pruh kreditů a brána „monthly readings complete“ pryč. (5) **soupis komponent** =
  hlavička `scripts/verify_komponenty.js`; hook ho ukáže při prvním dotyku `runar-reader.css` / `.html` (mapa pravidel, oblast UI).
- **Proč soupis u kontroly, ne v docu:** kontrola čte týž text (jedno místo, §20) a hook ho ukáže sám (§30) — doc by se nečetl ani nehlídal.
  ㊋ hlídá: třídy ze soupisu existují · nová třída mimo základ (`scripts/komponenty_zaklad.json`, 350 tříd) jen ze soupisu nebo „VLASTNÍ … —
  důvod“ · zaoblení jen 0 / kruh · nová barva natvrdo mimo `:root` ne.
- **Hranice:** velikost podle důležitosti zůstává (owner přes CODE-read, 2026-10-20 (1): *„velikost závisí od důležitosti … všechno nemá být
  stejné“*) — sjednocuje se jen stejná úroveň. Velikosti písma, 25 průhledností zlaté a ~20 velikostí textu karet ㊋ nehlídá → `RUNAR_BACKLOG.md`.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (4) — IS prompt: moderní jména světů, bez knižních obratů a kalků, nový úvod postavy, věta o dulspeki pryč

- **Rozhodl:** owner 2026-10-20 k průchodu CODE-read (`docs/zdroje/2026-10-20-is-prompt-pruchod.md`): *„7. ano předej. 8. ano. 9. vyndat.
  10. navrhni. 11. ano“*.
- **Co:** (7) přepisy z průchodu — staroseverská jména světů Yggdrasilu (Ásgarðr 0× × Ásgarður 1 826×) na moderní, 16 knižních a jmenných
  míst, kalky, Ask „líka þótt“ (Greynir čte „líka“ jako sloveso) — vše ověřeno Greynirem a korpusem. (8) úvod `DEF_CHAR_IS.identity` bez
  trojího „forn / gamall“. (9) věta „Hann sýnir ekki dulspeki…“ z IS promptu pryč (doslovný překlad věty z RUNAR_DESIGN; „dulspeki“ by ve
  čtení vadilo) — kánon v RUNAR_DESIGN a EN prompt beze změny. (10) klíčová slova run: CODE-read navrhne. (11) „í myndum og táknmáli“
  počká na ownerův test otázek (DECISIONS 2026-10-20, BACKLOG „systém × user“).
- **Proč:** owner *„musíme zjistit proč používá starý jazyk IS … musíme se vyvarovat všemu, co do promptu může přinášet problémová slova“*;
  sol bere vstup doslova (RUNAR_DESIGN „Slova, která dáváme modelu“ bod 1) a čtení 452a97c5 zrcadlilo knižní znění pokynu.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (5) — Islandská klíčová slova devíti run: běžná slova místo knižních, nových a kalků

- **Rozhodl:** owner 2026-10-20 *„12. ano, všech devět, předej tune“* k návrhu CODE-read (tabulka v konverzaci, korpus Risamálheild).
- **Co:** `k_is` — Fehu velmegun (4 217×; dřív „efnisleg velsæld“ 3×) · Algiz hið heilaga (417×; „guðleg tenging“ 0×) · Ansuz leiðsögn
  (22 168×; „guðleg leiðsögn“ 0×) · Othila viska forfeðranna („forfeðraviska“ 0×, nové slovo) · Raidho að gera rétt (2 850×; „rétt breytni“ 20×)
  · Nauthiz þroski (3 429×; „vöxtur í áskorun“ 0×, kalk) · Uruz bez „hrár kraftur“ (kalk „raw power“; „frumkraftur“ zůstává) · Ingwaz innri
  vöxtur (379×; „innri þróun“ 16×) · Blank óskrifað blað (1 449×; „óskrifaður möguleiki“ 0×). EN beze změny.
- **Proč:** klíčová slova jdou do promptu (single „áhersla“, Ask „Aðrar merkingar“, výpisy spreadů) a sol je píše doslova (RUNAR_DESIGN
  „Slova, která dáváme modelu“ bod 1); owner *„vyvarovat se všemu, co do promptu může přinášet problémová slova“*. Úpravy 2026-09-27
  (kalky z EN) platí dál, tohle je další krok. Nechány: Tiwaz hermannsandi (= IS jméno runy), Isa skýrleiki í kulda, Perth örlög í mótun;
  Laguz dulvitund a Mannaz mannleg vitund sleduje owner v čteních (jako štítky pozic).
- **Full-path (§13):** 5. sloupec `RUNE_IMAGES` (áhersla páruje proti k_is) — 13 řádků s dotčenými slovy; Kolekce `cd-kw` ukazuje k_is.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (6) — Ingwaz: definiční věta islandsky „innri vaxtar“ místo „innri þróunar“ (sladění s (5))

- **Rozhodl:** owner 2026-10-20 *„4. ano, předej tune“* — CODE-tune při (5) upozornil, že definiční věta Ingwazu (`formula_is`, jde do čtení)
  nese totéž vyměněné slovo a rozhodnutí ji nejmenovalo.
- **Co:** „Ingwaz er rún fræsins, innri vaxtar og þess sem þroskast í kyrrð áður en það kemur í ljós.“ (Greynir OK; korpus „innri vaxtar“
  117× × „innri þróunar“ 9×). Proč: totéž jako (5) — běžné slovo místo nově věkového, a klíč s definiční větou se nemají rozcházet.
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (7) — Deník: pero zapíše do knihy; ikona Rune Reading = dva naše kameny s měnící se runou; UPGRADE v nabídce jako v menu

- **Rozhodl:** owner 2026-10-20 k náhledu `docs/nahledy/2026-10-20-kniha-pero-kameny-nahled.html`: *„3 pero“* · *„runa B ale ta co je naspod
  nesmí jít samozřejmě vidět celá a můžeme to udělat tak, že se runy uvnitř budou měnit? stačí jednou po spuštění appky … v tomhle
  případě může“* · *„upgrade your journey by mělo dělat to stejné co dělá v menu … stejný styl. už jsme to řešili“*.
- **Co:** (1) při otevření deníku pero v záložce JOURNAL pohasne, rozsvítí se u knihy v nadpisu, 3 s píše tři řádky a vrátí se
  (`_peroVDeniku`, `runar-journal.js`); bez animací jen kniha. (2) ikona záložky Rune Reading = prázdný kámen vzadu, přední kámen s runou ho
  zčásti zakryje; runa se losuje jednou při načtení appky (`_ikonaCteni`, `runar-app.js`). (3) UPGRADE YOUR JOURNEY v nabídce pod jménem
  je tlačítko `.btn-upgrade` jako v menu (obojí otevírá okno Walk with Rúnar).
- **Mění 2026-10-19 (8)** jen v jednom: tam *„runu, ale runy to být nesmí“* platí pro značky účtů a dál platí; ikona čtení runu nést smí
  (owner výslovně „v tomhle případě může“).
- Affected doc(s): `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-20 (8) — Ikona Rune Reading zpět na tři kameny (mění 2026-10-20 (7) bod 2)

- **Rozhodl:** owner 2026-10-20 nad snímkem záložky: *„vrátíme tři kameny. tohle nejde přečíst a skoro to vypadá jako karty.“*
- **Co:** záložka Rune Reading má zase ikonu tří vržených kamenů (`TAB_IKONY.reading`, DECISIONS 2026-10-19 (8)); dva naše kameny s losovanou
  runou (`_ikonaCteni`) pryč, důvod zůstal v komentáři u `_zalozka` (`runar-app.js`).
- **Proč neprošla:** ve velikosti záložky (~17 px) obrys kamene i runa splynou a dva obdélníky přes sebe čte oko jako karty. Náhled
  (`docs/nahledy/2026-10-20-kniha-pero-kameny-nahled.html`) ukazoval zvětšeninu vedle skutečné velikosti — rozhodla skutečná velikost v appce.
  Návrat jen s jiným řešením čitelnosti (§21).
- Affected doc(s): žádný jiný — (7) zůstává záznamem toho, co se zkusilo.

## 2026-10-20 (9) — Karty run s dvergy: další produkt, doplněk i samostatně; dverg jménem jen na kartě; podklady do gitu

- **Rozhodl:** owner 2026-10-20: *„chce vytvořit sadu run jako tarotové karty, ale jsou to karty, co budou mít obrázek dvergů. je to vedlejší
  produkt a jelikož ty karty jsou jako runy, tak je uživatel může použít i pro tahání run a na výklad použít Rúnara“*; na otázky CODE-read:
  *„1. ano, přesuň i s PDF 2. ano. je to další produkt, co je jako doplněk k Rúnarovi, ale i jako samostatná věc. pro někoho, kdo chce runové
  karty a udělat si čtení pro sebe nebo při vybrání karty si ji nechat přečíst od Rúnara.“*
- **Co:** (1) karty s dvergy = samostatný produkt i doplněk; dverg na kartě je postava se jménem, **do čtení nevstupuje** — „dverg pod runou“
  (RUNAR_DESIGN, materiál, nikdy jménem) platí dál; hranice zapsána v katalogu dvergů. (2) `Claude outputs/rune-cards/` (Cowork 2026-10-18,
  karty ke stažení z (2026-10-18 (4)) i návrh karet s dvergy, PDF ~11 MB) + HANDOFF68 přesunuty do `docs/inbox/rune-cards/` a do gitu.
- **Proč:** owner s Coworkem kartu s dvergy řešil 18. 10., ale nikam se to nezapsalo a složka nebyla v gitu — dnes ji nikdo nenašel, dokud
  se nehledalo po souborech; hrozila ztráta. Rozpor s „dverg pod runou“ ohlásil už Cowork (DWARVES_25 § A) — hranice ho řeší.
- Affected doc(s): `RUNAR_DESIGN.md` (katalog dvergů), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-21 (1) — BEFORE WE BEGIN: svíčka místo ✦, při otevření appky se rozzáří

- **Rozhodl:** owner 2026-10-20/21 nad náhledy `docs/nahledy/2026-10-20-before-we-begin-symbol-nahled.html` a
  `docs/nahledy/2026-10-21-svicka-lucerna-nahled.html`: *„before we begin by si také zasloužilo hezčí symbol“* → *„A a C“* → *„dej mi návrhy
  a já vyberu to lepší“* → *„A, při otevření okna ji rozzáříme. jako how a reading works.“*
- **Co:** před BEFORE WE BEGIN / ÁÐUR EN VIÐ BYRJUM svíčka (A1 z náhledu, tenká linka jako ikony záložek) místo ✦; ✦ z `reader_card1_lbl`
  pryč. Jednou za načtení appky se rozzáří tou svíčkou jako „How a reading works“ (`window.rozsvit`) — až nadpis poprvé dojede na
  obrazovku (formulář je pod fotkou) a jen když není otevřené okno; svítí jen svíčka, ne nápis (`_svickaPriOtevreni`, `runar-app.js`).
- **Výklad „A“:** svíčka A1 (bez misky a bez paprsků) — rozzáření jí dá život, paprsky A3 by byly navíc. Jiná varianta = výměna jedné kresby.
- Affected doc(s): žádný jiný.

## 2026-10-21 (2) — Dverg Tarot oddělen od Rúnara: vlastní složka `dverg-tarot/`, vlastní lane; opravuje 2026-10-20 (9)

- **Rozhodl:** owner 2026-10-21: *„jde o produkt, který toho moc společného s appkou a Rúnarem nemá. nemá být použit pro tvorbu Rúnara.
  klidně to pořádně odděl, tak aby se to nepletlo. já to chci mít hlavně někde zapsané, aby se to neztratilo … dvergové budou na kartách
  vyobrazení … v situacích, které mají vystihovat meaning runy, přesně jako v tarot kartách. já potřebuju všech 25 run. může k nim přidat
  ještě další postavy jako Freya … dverg tarot oddělíme tak, aby na tom mohl pracovat někdo jiný než vy 4 code.“*
- **Co:** podklady (Cowork 2026-10-18) z `docs/inbox/rune-cards/` → `dverg-tarot/` s README (co to je, hranice, vzhled z Rúnara jen jako
  předloha, postup, otevřené věci); všech 25 run má dverga (Rúnarova pravidla „dverg pod runou“ a „světelné runy bez dverga“ tu neplatí);
  RUNAR_DESIGN a BACKLOG jen ukazatel; v CLAUDE.md lane `[dverg]`. Opravuje (9) z 2026-10-20 („doplněk k Rúnarovi“, „jména do katalogu
  v RUNAR_DESIGN“) — neplatí. Karty run ke stažení (2026-10-18 (4)) zůstávají v `docs/inbox/rune-cards/`, ty k Rúnarovi patří.
- **Cestou opraveno:** `core.autocrlf` v bc2d988 převedl konce řádků uvnitř PDF a JPG karet (cover_photo.jpg 276 440 × 276 442 B) →
  `.gitattributes` *.pdf / *.jpg / *.png … binary, soubory znovu nahrány, otisky ověřeny (174cdb5).
- Affected doc(s): `RUNAR_DESIGN.md`, `RUNAR_BACKLOG.md`, `CLAUDE.md` — v témže commitu.

## 2026-10-21 (3) — CLAUDE.md jen příkazná pravidla; důvody a historie do `docs/pravidla-duvody.md`, stav do `docs/projekt-mapa.md`

- **Rozhodl:** owner 2026-10-21: *„chci aby jsi ještě jednou provedl optimalizaci. udělat to systematicky tak, aby to opravdu pomohlo.
  a nic nerozbilo.“* → na plán *„12. ano, začni“*.
- **Proč:** CLAUDE.md se načítá do každé session celý a rostl (12,8 KB 2026-07-01 → 59 KB 2026-10-21). Většinu přírůstku tvořila historie
  („do X tu stálo“), citace ownera a doklady — ty pravidlo nevynucují, jen ho ředí. Oficiální doporučení: krátký soubor s tím, co by bez
  něj Claude udělal špatně.
- **Co:** CLAUDE.md 59 071 → 27 083 B. Všechna § čísla a nadpisy zůstávají (odkazuje na ně hook `pravidla_pri_dotyku.py`, `verify_nosice.js`,
  smoke ㊉ a 110+ míst v docs). Každý ubraný řádek je **doslova** v `docs/pravidla-duvody.md` (z §1–§32 a lanes) nebo `docs/projekt-mapa.md`
  (popisné sekce) — kontrola přenosu: ztraceno 0 řádků. §28 doplněn: CLAUDE.md nenese historii ani doklady. MEMORY.md: popisy indexu na
  jeden krátký řádek, všechny odkazy zůstávají (79, `verify_memory_index`), v rozcestníku nové docs a Dverg Tarot.
- **Ověřeno:** smoke 94/94, `protipriklady.py --vse` všechny útoky prošly, hook vytáhne každé § z nového souboru.
- Affected doc(s): `CLAUDE.md`, `memory/MEMORY.md`, `docs/pravidla-duvody.md` (nový), `docs/projekt-mapa.md` (nový) — v témže commitu.

## 2026-10-21 (4) — CLAUDE.md drží stroj: strop 32 000 B a zákaz historie, zastaví už commit

- **Rozhodl:** owner 2026-10-21 na otázky z (3) *„11. ano 12. ano“* (11 = strop velikosti, který zastaví push; 12 = odmítnout zápis historie).
- **Proč:** po (3) zbylo jen pravidlo v próze (§28) — a próza CLAUDE.md nezastavila ani předtím (59 KB, ač §20 stálo celou dobu). Fungují
  jen věci, které zastaví čin (hooky na sdílené docy, pre-push).
- **Co:** `scripts/verify_doc_length.js` (smoke ㉝) — CLAUDE.md nad 32 000 B nebo řádek s „do <datum> tu stálo“, „Doloženo“, „KUKY <datum>“
  = FAIL s cestou; zařazeno i do rychlých kontrol při commitu (`scripts/utils/rychle_kontroly.py`), takže commit CLAUDE.md s vadou neprojde
  (útok v `verify_rychle_kontroly.py` + 4 v `protipriklady.py`). Mapa nosičů: §28.
- **Hranice:** hlídá jen tvar (vzory a velikost); historii jinými slovy nepozná. Zastavuje při commitu, ne v okamžiku zápisu do souboru —
  všechny cesty zápisu (cv.zapis, uprav, Cowork přes CODE) se sejdou až v commitu.
- Affected doc(s): žádný jiný (pravidlo §28 v CLAUDE.md už stojí z (3)).

## 2026-10-21 (5) — Vegvísir: směr „runa × místo“ — scéna ramene = karta místa bez vlastního významu (hypotéza k testu)

- **Rozhodl:** owner 2026-10-21 k nápadu „World Decks“ (tři balíčky prostředí vedle run: The Thresholds · Under the Mountain · The Ties;
  islandská příroda jako společné prostředí, ne zvláštní balíček): *„líbí se mi jako možnost pro vegvísir … ta tvorba obrazu je zajímavá.
  o něco takového jsem se pokoušel, ale nešlo to. tohle by to mohlo díru vyplnit.“* Na korekci CODE-read *„8. ano a jako vždy až test ukáže,
  jestli je to správná hypotéza … všechno je předmětem změny, dokud to nebude fungovat.“*
- **Díra, kterou to má vyplnit:** svět statických scén, ze kterého člověk vybírá (2026-09-27 (3)), se nikdy nepostavil.
- **Směr (hypotéza):** rameno = vytažená runa × MÍSTO. Místo je jen prostředí a okamžik (most přes ledovcovou řeku, zavřená pec, lano mezi
  břehy) — **bez otázky pro čtenáře a bez výkladu**; význam nese runa, otázku Ask (2026-09-27 (6)). Kombinace náhodná nebo volbou člověka,
  **nikdy párovaná podle tématu** (místo shodné s runou = runa nemá co dělat, 2026-08-25). Funguje stejně s fyzickými kartami i bez nich.
- **Riziko k měření:** balíček nese téma runy (The Ties = Gebo, Thresholds = Raidho/Ehwaz/Dagaz, Under the Mountain = Perth/Kenaz) a téma scény
  už jednou přetáhlo čtení (Gebo 3/4, cesta se středem 0/4 — EVAL_LOG 2026-09-27 (1), (2)).
- **Test:** napřed jen tady — CODE-read na Opus 5.5 v konverzaci, EN; 3 runy × 3 místa (jedno z balíčku), vede čtení runa, nebo téma místa?
  Obrácená páka: totéž místo s otázkou balíčku a bez ní. Teprve když to sedí, testy jinde přes API (owner: *„tady na 5.5 v EN, uvidíme,
  jak to bude sedět, tak teprve testy jinde na API“*). Vegvísir zůstává odložený; tohle je zapsaný směr, ne úkol.
- **Rúnar a další produkty:** owner *„hranice teď neřešíme. máme hlas Rúnara a toho chci využít pro další produkty. nechci, abys ty míchal
  Rúnara a karty, ale já toho hodlám využít.“* Upřesňuje 2026-10-21 (2): session karty a Rúnara samy nemíchají; propojení řídí owner.
- Affected doc(s): `docs/archive/RUNAR_BACKLOG_odlozene.md` (Vegvísir — ukazatel sem) — v témže commitu.

## 2026-10-21 (6) — Revize dokumentů: toast Yggdrasilu pryč, návod rozbalený po prvním přihlášení, nápověda o výkladech a Asku

- **Rozhodl:** owner 2026-10-21 na otázky z revize nápovědy, zásad a textů v appce: *„4. ano odeber 5. ano 7. ano 8. ano“*.
- **Co:** (4) Hláška „Yggdrasil is open — its full power returns December 14–28“ pryč (runar-reading.js, klíč `yggdrasil_power_toast`
  zrušen) — slibovala sílu o slunovratu, kterou kód nemá; přístup k Yggdrasilu beze změny (kdykoli, kdokoli přihlášený). Vrátit jen
  s postavenou silou. (7) Nápověda má oddíly o výkladech a o Asku; tabulky z configu (`SPREAD_CONFIG`, `SPREAD_COSTS`, `TIERS.*.asks_per_reading`)
  a jmen výkladů z UI_TEXT. Strom do nápovědy nejde, dokud ho vidí jen admin. (8) „How a reading works“ se po prvním přihlášení
  (účet mladší než den) jednou rozbalí — ne, když se ukazuje „Where to start“ (to na návod ukáže samo). Návrh CODE-web 2026-10-21.
  (5) Mazání v ElevenLabs ověří jeden hlas z admin účtu (krátký text) — čeká na token ownera.
- **Proč:** nápověda a hlášky nemají slibovat, co appka nedělá; nový člověk má návod vidět hned, ale ne tři výzvy naráz.
- Affected doc(s): `v2/runar-help.html` (c64f210), `RUNAR_BACKLOG.md` — v témže commitu.

## 2026-10-21 (7) — Registrace čekatelů: přehled v Gmailu bez adres — e-mail při každé registraci + počet v ranním souhrnu

- **Rozhodl:** owner 2026-10-21 po první registraci z webu: *„chceme waitlist sbírat na google, ať mám přehled o aktivitě“* → na korekci
  CODE-read (kopie adres do Google = druhá kopie osobních údajů, zásady říkají „jen u Brevo“) *„4. obojí, předej to“*.
- **Co:** (a) `waitlist-join` (CODE-web): po úspěšném předání do Brevo krátký e-mail do runar@therunekeeper.com, anglicky (§31),
  BEZ adresy — jen „New waitlist signup“ a počet; tichý úspěch u opakované adresy e-mail neposílá. (b) ranní souhrn ops-watch (CODE-tune):
  řádek s počtem nových registrací za 24 h. Zdroj počtu: `ops_events` kind `waitlist_signup` bez osobních údajů (zapisuje waitlist-join).
- **Adresy dál jen v Brevu** — RUNAR_PRIVACY „registrace čekatelů“ beze změny. Plný seznam v Google jen s doplněním zásad (owner nechce).
- Affected doc(s): žádný jiný (zásady se nemění; stav vlastní kód).

## 2026-10-21 (8) — Značka v liště RÚNAR (odkaz na domovskou stránku webu); karta Rúnakort i v appce, kresba na jednom místě v v2/

- **Rozhodl:** owner 2026-10-21 20:37 (CODE-web předal, citát ověřen v přepisu): *„chci i kartu do apky. agndofa přejmenujeme všude
  i web na Rúnar a odkazuje na home page. landing page zůstane agndofa.“* K líci karty: *„ať tam zůstane agndofa. to není odkaz na
  agndofa a hlavně web ani apka neměli návrat do homepage.“*
- **Co:** (1) Značka v liště appky, nápovědy, zásad i shrine = RÚNAR; v appce vede na domovskou stránku webu (`RUNAR_HOME_URL`
  v configu), v Google Play bez odkazu. AGNDOFA zůstává na landing page, na líci karty Rúnakort a jako firma v zásadách.
  (2) Okno cesty, karta Rúnakort: balíček se volí klepnutím, pod seznamem vzhled a náhled líce se zvoleným balíčkem. Kresba karty
  přešla z `web/site/` do `v2/runar-runakort.js` / `.css` (+ `v2/img/`), web ji čte odsud (návrh CODE-web; jedno místo, §20).
- **Proč:** značka má vést tam, kde Rúnar bydlí, ne do e-shopu, kde se Rúnar neprodává; karta v appce ukáže, co si člověk kupuje.
- Affected doc(s): `CLAUDE.md` (soubory, pořadí načítání) — v témže commitu.

## 2026-10-21 (9) — Nižší účet až od konce období; vracení peněz podle islandského zákona 16/2016 (14 dní, poměrně)

- **Rozhodl:** owner 2026-10-21 na otázku „jak může účet downgradovat … jak to budeme řešit, pokud někdo požádá o vrácení peněz?“
  → návrh CODE-tune *„6. ano 7. ano 8. ano“* (8 = CODE-tune přečte zákon sám a pravidla upřesní).
- **Nižší účet:** přechod platí od konce zaplaceného období (měsíc / rok); do té doby zůstává vše zaplacené; poměrně se nevrací. Technicky
  změna plánu v portálu platební brány, server sníží účet podle její zprávy na konci období (brána ještě nevybrána — Shopify / Rapyd).
- **Vracení peněz** — ověřeno proti zákonu 16/2016 (lög um neytendasamninga, althingi.is, znění 2026-10-21): 14 dní na odstoupení bez
  udání důvodu od uzavření smlouvy o službě (16., 17. gr.); peníze zpět do 14 dní stejným platebním prostředkem (21. gr.); kdo si
  vyžádal začátek služby ve lhůtě, zaplatí poměrnou část podle toho, co už dostal (23. gr.); výjimka jen pro službu poskytnutou CELOU
  s výslovným předchozím souhlasem a potvrzením ztráty práva (18. gr. a), a pro digitální obsah bez hmotného nosiče se stejným souhlasem
  (18. gr. m). Bez poučení o právu na odstoupení se lhůta prodlužuje o 12 měsíců (17. gr.).
  - **Rúnakort, kód nepoužitý:** do 14 dní plné vrácení, kód se zruší.
  - **Rúnakort, kód použitý:** do 14 dní vrácení **nevyčerpané části** (kredity, které zbývají). Celá vyčerpaná karta se souhlasem
    u nákupu („chci začít hned, beru na vědomí ztrátu práva“) → nic. *Upřesnění proti návrhu 2026-10-21 („použitá karta se souhlasem =
    nic“): zákon výjimku dává jen u služby poskytnuté celé (18. gr. a), u částečně použité platí poměr (23. gr.).*
  - **Předplatné do 14 dní:** vrácení po odečtení poměrné části; po 14 dnech jen zrušení ke konci období.
- **Neověřeno / otevřené:** čím se měří „poměrná část“ u předplatného (čas, nebo vyčerpaná čtení — zákon říká „podle toho, co bylo
  dodáno“); zda Rúnakort je služba, nebo digitální obsah (pravidla výš platí pro oba případy).
- Affected doc(s): `RUNAR_BACKLOG.md` (úkoly před spuštěním plateb) — v témže commitu.

## 2026-10-22 (1) — Poměrná část předplatného při odstoupení se počítá podle uplynulého času

- **Rozhodl:** owner 2026-10-22 na otevřenou otázku z 2026-10-21 (9): *„5. podle času.“*
- **Co:** kdo od předplatného odstoupí do 14 dní (zákon 16/2016, 23. gr.), zaplatí podíl ceny období podle uplynulých dní; zbytek se vrací.
  Počet vyčerpaných čtení se nezohledňuje. Uzavírá bod „Neověřeno / otevřené“ v 2026-10-21 (9) (část o předplatném).
- Affected doc(s): `RUNAR_BACKLOG.md` (Před spuštěním plateb) — v témže commitu.

## 2026-10-22 (2) — Pod BEGIN THE READING jedna věta: AI + „ne odborná rada“; druhé upozornění pryč

- **Rozhodl:** owner 2026-10-22 18:14 (CODE-read předal, citát ověřen v přepisu): *„5. c, předej to tune“* (varianta c z návrhu CODE-read).
- **Co:** `ai_note` = EN *„Rúnar is an AI. His readings are for reflection, not professional advice.“* / IS *„Rúnar er gervigreind. Lestrar
  hans eru til umhugsunar en ekki fagleg ráðgjöf.“* (IS CODE-read: Greynir, korpus — doklad u klíče). Řádek `#reader-disclaimer` (klíč
  `disclaimer`, od 2026-08-16) zrušen — jeho obsah nese `ai_note`, kterou vidí každý. Upřesňuje 2026-10-19 (13) (znění věty).
- **Proč:** dvě upozornění pod sebou; „his words are made new each time“ znělo divně. Povinná část pro AI Act (čl. 50) zůstává na začátku.
- Affected doc(s): žádný (texty vlastní UI_TEXT).

## 2026-10-22 (3) — Kdo co vidí: vyšší účet vidí vše, co nižší; nižší vyšší jako teaser — jedna tabulka přístupu místo ~70 podmínek

- **Rozhodl:** owner 2026-10-21/22: *„ja potrebuju videt vsechno co vidi ostatni … rune seeker ma videt to co vidi walker, ale s tim ze je to
  teaser. aby videl proc ma jit na vyssi verzi. walker ma videt vsechno co vidi wanderer, ale na co nema povoleni tak jako teaser“* → po auditu
  CODE-read a tabulce dnešního stavu *„5. ano 6. ano, předej 7. ano, předej plán tune“*.
- **Audit (CODE-read, prohlížeč bez okna, 5 účtů, 4 záložky + obrazovka po čtení):** vyšší účet nikde nevidí méně než nižší; admin vidí vše
  co Wanderer + své nástroje. Proti pravidlu: myšlenka ✦ (Rune Seeker ji nevidí ani jako teaser), deník (RS neví, že vyšší má celý). Strom života
  a pole „The situation“ jen admin — záměr do konce testu (2026-10-11, 2026-10-16). Nástroje: `scripts/utils/kdo_co_vidi.js`, `kdo_co_vidi_po_cteni.js`.
- **Co (CODE-tune):** (5) Rune Seeker uvidí myšlenku ✦ jako teaser a u deníku, že vyšší účet má celý. (6) úklid configu: mrtvé příznaky
  `ceremonial` (tvrdil „jen Wanderer“, Yggdrasil mají všichni přihlášení — 2026-07-18), `physical_unlock`, `seasonal_content`, `voice_static`
  pryč; limit deníku jen na jednom místě (dnes `TIERS.journal` pro výpis i `TIER_LIMITS.journal_entries` pro appku). (7) plán: tabulka přístupu
  v configu (u každé funkce od kterého účtu a co vidí nižší: teaser / nic) + jedna funkce, kterou se appka ptá; vlastní podmínky podle jména
  účtu mimo ni hlídá rychlá kontrola. Po kouscích, audit PŘED a PO.
- Affected doc(s): žádný jiný (stav vlastní kód; výpis funkcí účtů dál `TIER_FEATURES`).

## 2026-10-22 (4) — Návštěvník: spready jako jedna runa (vidí, které runy přišly, + karta), místo hlášek „Sign in…“ jednotná pozvánka

- **Rozhodl:** owner 2026-10-22 na krok 2 průchodu CODE-read (návštěvník akci po akci v prohlížeči): *„8. b 9. ano 10. ano, předej tune“*.
- **Nález:** spready si návštěvník vybere bez zámku, vyplní formulář a vytáhne runu — teprve pak mizející hláška `signin_spread_*` („Sign in to
  use the Compass spread.“) a appka ho potichu přepne na jednu runu (`readRune`, `_setSpreadMode('single')`). Zamčená runa v Kolekci taky
  hláškou (`coll_locked_toast` „Sign in, and all twenty-five runes await you.“). Všude jinde pozvánka „Become a Rune Seeker“ (2026-10-19 (9)).
- **Co (CODE-tune):** (8b) návštěvník vytáhne runy spreadu jako u jedné runy a dostane tutéž kartu (které runy přišly, čtení je pro Rune
  Seekery). (9) místo hlášek „Sign in…“ (spready, zamčená runa v Kolekci) se rozsvítí stejná pozvánka jako jinde (svíčka, 2026-10-19 (9)) —
  mění hlášku u zamčené runy z 2026-10-12 (BACKLOG „Procházka appky“: dřív klepnutí nedělalo nic; reakce zůstává, jen jednotná).
  (10) návštěvník je nejnižší řádek tabulky přístupu (2026-10-22 (3)) — jeho podoba teaseru = pozvánka.
- **Mimo:** „free to join“ → „{onboarding} when you join“ ve `vcn_text` a `journal_gate_txt` je otevřené v BACKLOGu (Účty vypadají stejně).
- Affected doc(s): žádný jiný.

## 2026-10-22 (5) — Seznam adminů na třech hlídaných místech místo jedenácti: config · sdílený soubor edge funkcí · funkce v databázi

- **Rozhodl:** owner 2026-10-22 na krok 3 průchodu CODE-read: *„4. ano, připrav to“*.
- **Nález:** seznam adminů stál na 11 místech — config, 6 vlastních kopií v edge funkcích, 4 pravidla přístupu (RLS) v databázi s e-maily
  natvrdo, zapsaná dvojím způsobem (`auth.jwt() ->> 'email'` × `auth.email()`). Kontrola ㉚ hlídala jen kód; změna adminů by v databázi
  tiše zůstala stará (odebraný admin by dál měnil korekce a dárkové kódy).
- **Co:** (b) `sql/2026-10-22_admin_jedno_misto.sql` (CODE-read, **spustí owner**): funkce `public.je_admin()` a čtyři pravidla ji volají;
  kdo smí co, se nemění (ověřeno na testovací DB v transakci s ROLLBACK: admin projde i s velkými písmeny, cizí ne). (c) kontrola ㉚
  (`verify_admin_emails.js`) čte živou databázi: seznam v `je_admin()` = config, po migraci žádné pravidlo s e-mailem natvrdo; bez přístupu
  k DB „neověřeno“, ne FAIL; samotest stavů před a po. Čte i `_shared/*.ts`. (a) CODE-tune: jeden sdílený soubor se seznamem pro edge funkce.
- **Cestou:** tabulky `gpt_reviews` a `runar_character` nic nečte; ponechané kvůli datům (2026-10-09 (8), BACKLOG 2026-10-14) — beze změny.
- Affected doc(s): žádný jiný.

## 2026-10-22 (6) — Přetažení Supabase Free (egress): kontroly bez produkce, statické soubory pryč ze Storage, registr kvót v ranním souhrnu

- **Rozhodl:** owner 2026-10-22 nad bannerem Supabase („Cached Egress“ 11,4 / 5 GB, grace do 20. 11.): *„problém. musíme vyřešit.“* →
  *„6. ano, předej to 7. zatím ne“* (Pro zatím ne) → *„1. ano, předej 2. ano, navrhni 3. ano, zapiš“* → *„1. ano, schvaluji, připomínkou v souhrnu“*.
- **Příčina (nejpravděpodobnější, z čísel):** portrét 2,1 MB ze Storage s `Cache-Control: private, no-cache`; kontroly v prohlížeči s čistým
  profilem ho stahovaly při každém běhu (~5 300× ≈ 11,4 GB, 4 uživatelé). Denní graf Supabase neviděn.
- **Co:** kontroly v prohlížeči blokují `*supabase.co*` (7ab6bfd) · portrét: web z vlastní kopie (CODE-web), appka CODE-tune · zvuky run
  (runar-audio) CODE-tune · ponaučení pro Cloudflare a placenou Supabase v BACKLOG „Plán infrastruktury“ · **registr kvót** (`KVOTY` vedle
  `MAZANI`/`BEHY` v `_shared/ops_souhrn.ts`, CODE-tune): ElevenLabs (API, už čteno), Brevo (`GET /v3/account`), Supabase **připomínkou v ranním
  souhrnu** (veřejné API se spotřebou nenalezeno), modely stropy v konzolích (2026-10-10). Prahy 50 % souhrn / 80 % upozornění.
- Affected doc(s): `RUNAR_BACKLOG.md` (Plán infrastruktury — návrh → schváleno) — v témže commitu.

## 2026-10-22 (7) — Zvuky run v Kolekci zatím ve Storage, ale s ročním cachováním; přesun pryč ze Storage až s Cloudflare

- **Rozhodl:** owner 2026-10-22 *„4. b“* — z návrhu CODE-read (a) soubory do repa · (b) dlouhé cachování ve Storage, přesun s Cloudflare.
  (a) by znamenal krok navíc (export do repa) po každém novém zvuku ze shrine.
- **Co:** `elevenlabs-static` nahrává s `cacheControl` na rok a do `runar_static_audio.audio_url` píše adresu s `?v=<čas nahrání>` (upsert
  přepisuje soubor pod týmž jménem; bez otisku by prohlížeč hrál starý zvuk). 53 stávajících souborů: SQL ownera na `storage.objects.metadata`
  hlavičku NEZMĚNIL (Supabase ji bere z uloženého souboru, ne z řádku v DB — ověřeno MISS s `max-age=3600` po SQL); proto přenahrány
  Storage API (`PUT`, x-upsert, stejné bajty — záloha a kontrola velikostí před tím, součet 21 811 883 B beze změny).
- **Hranice:** ubírá opakovaná stažení téhož posluchače; první stažení se do „cached egress“ počítá dál. Měřeno 2026-10-22 (GET): zvuky šly
  s `public, max-age=3600` (hlavička z uloženého souboru), ne `private, no-cache` — tu vrací jen dotaz HEAD.
- Affected doc(s): `RUNAR_BACKLOG.md` (Plán infrastruktury — ponaučení: změřená hlavička, stav zvuků) — v témže commitu.

## 2026-10-22 (8) — Nová verze appky: kontrola i po návratu z pozadí, obnovení jen s výzvou „klepni pro obnovení“

- **Rozhodl:** owner 2026-10-22 na krok 4 průchodu CODE-read (prostředí appky): *„6. ano, předej 7. s výzvou.“*
- **Nález:** appka hledá novou verzi jen při spuštění (`navigator.serviceWorker.register` po `load`, `runar-auth.js`); nainstalovaná na ploše
  zůstává uspaná dny a bez nového spuštění jede na staré verzi (nejpravděpodobnější vysvětlení, proč owner jako admin neviděl novou větu
  pod BEGIN THE READING — neověřeno). Když nová verze dorazí, `controllerchange` obnoví stránku hned — i uprostřed psaní otázky nebo čtení.
- **Co (CODE-tune):** (a) hledat novou verzi i při návratu z pozadí (`visibilitychange` → `registration.update()`); (b) místo okamžitého
  obnovení drobná výzva „nová verze — klepni pro obnovení“ (UI_TEXT, IS + EN), obnoví se až po klepnutí. Ověřit v prohlížeči: stará verze →
  návrat z pozadí → výzva, rozepsaný text nezmizí.
- Affected doc(s): žádný jiný.

## 2026-10-22 (9) — Výpadky služeb: přihlášení nesmí viset, hlášky lidsky v obou jazycích, vypršelé přihlášení = přihlas se znovu

- **Rozhodl:** owner 2026-10-22 na kolo (c) průchodu CODE-read (co člověk uvidí při výpadku): *„1. ano, předej tune“*.
- **Ověřeno v prohlížeči (odpovědi serveru podvržené):** čtení při výpadku sítě / 500 / 503 / nedostupném modelu → „Rúnar is resting…“, kredit
  se nestrhne; hlas při výpadku ElevenLabs srozumitelně, text čtení zůstane. **Vady:** (1) `sendLoginCode` (runar-auth.js) při výpadku sítě
  hodí výjimku a nechá „Sending…“ navždy; (2) nedoručený e-mail (Brevo / SMTP) → `auth_failed` s technickým textem Supabase („Error sending
  magic link email“) i v IS a se slovem „magic link“, které od 2026-10-10 (14) nepoužíváme; (3) vypršelé přihlášení (401) během čtení → táž
  hláška „try again“, člověk zkouší dokola.
- **Co (CODE-tune):** (1) chyba sítě → srozumitelná hláška, tlačítko znovu volné; (2) vlastní věta EN + IS místo technického textu (např. kód se
  nepodařilo poslat, zkus to za chvíli, nebo napiš na runar@therunekeeper.com), technický text jen do konzole; (3) 401 → otevřít přihlášení
  s výzvou přihlásit se znovu.
- Affected doc(s): žádný jiný.

## 2026-10-22 (10) — Data, která rostou: hlášení 12 měsíců po vyřešení; historie plánovače a provozní události do registru mazání; hlas dál po dobu účtu

- **Rozhodl:** owner 2026-10-22 na kolo (a) průchodu CODE-read (katalog produkční DB, jen čtení): *„6. po celou dobu účtu 7. ano, předej 8. 12 měsíců“*.
- **Stav (2026-10-22):** DB 17 MB (čtení ~2 kB/kus, 596 čtení); uložený hlas ~0,5 MB/čtení (reading-voice) — jediné, co poroste znatelně
  (Free 1 GB ≈ 2 000 hlasů; Pro 100 GB). Bez mazání: `cron.job_run_details` (~100 řádků/den, hlídání po 15 min) a `ops_events`. Samy se
  uklízejí: `net._http_response`, `rate_limits`.
- **Co:** (6) uložený hlas zůstává po dobu účtu (potvrzení 2026-10-11 (61)); úložiště přibude do registru kvót (2026-10-22 (6)).
  (7) CODE-tune: mazání `cron.job_run_details` a `ops_events` (lhůta podle provozu, např. 30 / 90 dní) jako řádky registru `MAZANI` s hlášením
  „purge“. (8) hlášení z appky (`bug_reports` mimo typ `message`) se smažou 12 měsíců po vyřešení (stav `fixed`, `resolved_at`); nevyřešená
  zůstávají do vyřešení. Do toho dne „doba uchování nerozhodnuta“ (RUNAR_PRIVACY). Mazání téže cesty jako zprávy čtenářů (registr `MAZANI`),
  zásady EN + IS doplní CODE-tune (BACKLOG „Před veřejným spuštěním“, bod 8).
- Affected doc(s): `RUNAR_PRIVACY.md` (hlášení testerů — doba uchování) — v témže commitu.

## 2026-10-22 (11) — Hlídání provozu: chyby appky u uživatelů, doména a dostupnost webu, nasazené funkce proti repu

- **Rozhodl:** owner 2026-10-22 na rozbor CODE-read (co nikdo nehlídá): *„8. 1, 2 a 3, předej tune 9. ano — najdi nejlepší řešení!“*
  (9 = appka smí posílat text chyby a obrazovku do naší DB, bez osobních údajů a textu čtení; věta do zásad).
- **Proč:** o pádu appky u uživatele víme jen z ručního hlášení; propadlá doména shodí web, e-mail runar@ i přihlašovací kódy naráz; edge funkce
  v produkci se můžou lišit od repa (`scripts/utils/nasazene_vs_repo.py` existuje, jen ručně).
- **Řešení (ověřeno 2026-10-22):** (1) vlastní edge funkce pro chyby z appky, ne cizí služba (Sentry = další zpracovatel v USA) — appka
  zachytí `error` i `unhandledrejection`, pošle jen text chyby (zkrácený, bez e-mailů a adres), soubor:řádek našeho kódu, verzi, obrazovku;
  max pár za relaci, `sendBeacon`; server limit na IP i celkový strop za hodinu (vzor waitlist-join), `ops_events` kind `client_error`,
  mazání po 90 dnech (registr `MAZANI`), souhrn počet + nejčastější; šum (rozšíření prohlížeče, „Script error.“ bez detailu) pryč.
  (2) doména přes RDAP denně v ops-watch: therunekeeper.com (rdap.verisign.com, konec 2028-06-11) a agndofa.is (rdap.isnic.is, „soft
  expiration“ 2027-10-16) — WATCH pod 60 dní, PROBLEM pod 14; k tomu dostupnost webu a appky po 15 min (výpadek DNS, certifikátu i hostingu
  se projeví jako nedostupnost — lepší než číst data certifikátu, Let's Encrypt se obnovuje sám). Owner jednou: automatické prodloužení u GoDaddy
  a ISNIC. (3) `nasazene_vs_repo.py` potřebuje Supabase CLI s ownerovým přihlášením → běží na PC týdně (plánovač jako noční záloha), výsledek
  do `ops_events` jako úloha registru `BEHY` (`deploy_drift`, ok + seznam rozdílů); souhrn „Deployed ≠ repo“, neozvání do 8 dní = problém.
- Affected doc(s): `RUNAR_PRIVACY.md` doplní CODE-tune s chybami appky (věta do zásad EN + IS, owner bod 9).

## 2026-10-22 (12) — Kreslení Stromu života se načte jen tomu, kdo strom vidí (dnes admin), ne každému při startu

- **Rozhodl:** owner 2026-10-22 na bod 3 rozboru CODE-read (velikost appky): *„bod 3 u předchozí. strom života“*.
- **Proč:** při startu appky se stáhne ~1,6 MB JS; z toho 263 kB je kreslení stromu (`runar-tree-prod.js` 229 kB, `runar-trunk.js` 15 kB,
  `runar-branch.js` 19 kB — `runar-reader.html` je načítá vždy a `sw.js` je ukládá do mezipaměti), přitom strom vidí jen admin
  (`treeVisibleFor`, 2026-10-11 (24)). Každý uživatel ho zbytečně stahuje a pomalý telefon čeká.
- **Co:** CODE-tune — tři skripty pryč ze startu i z předem ukládaného seznamu `sw.js`; načíst je až když `treeVisibleFor()` a strom se má
  kreslit (`renderLivingTree`), jednou za relaci. `runar-tree.js` (životní runa) zůstává pro všechny. Soubory enginu se nemění (CODE-tree).
  Pozor: kontroly, které čtou `window.RunarTreeProd` při startu (㉧ seznam precache, ⑬ signály stromu, založení stromu), upravit, ne vypnout.
- Affected doc(s): žádný jiný (načítání vlastní `runar-reader.html` a `sw.js`; pořadí načítání v hlavním dokumentu pravidel upraví CODE-tune v commitu s kódem).

## 2026-10-23 (1) — Recept čtení: každé nové čtení nese seznam kusů promptu, ze kterých vzniklo

- **Rozhodl:** owner 2026-10-22 *„10. ano 11. ano“* na plán „z čeho se skládá čtení“ (2 kusy → 3 anatomie → **4 recept u čtení** → 5 a 6
  rozbor → 7 obrazy → 8 skladač), recept do produkce výslovně schválen.
- **Co:** `prompt_draws.kusy` = jména kusů promptu v pořadí (`_skladba` v `runar-character.js`, kusy `_kus`), u jedné runy i výkladů,
  včetně myšlenky ✦ a připomínky délky. Spolu s losy, které `prompt_draws` už nese (obraz, úhel, konec, délka, podoba oblasti, sloveso), je
  to recept bez textu — z něj se dá složit přesně to, co model dostal. Text promptu beze změny. Ask, životní runa a rozbor jména se do
  `readings.prompt_draws` neukládají — recept u nich zatím ne.
- **Ověřeno:** skutečné `_generateReading` a `_generateNornsReading` v prohlížeči s podvrženým `callProxy`: jedna runa 15 kusů, Norny 18;
  losy na místě; ㉱ a ㊓ OK.
- Affected doc(s): žádný (co recept nese, vlastní komentář u `_drawsSPinem` v kódu čtení).

## 2026-10-24 (1) — RUNAR_DESIGN.md rozdělen: spready a mytologie mají vlastní doc

- **Rozhodl:** owner 2026-10-24 *„7. ano“* na návrh úklidu (DESIGN 1402 řádků proti limitu ~250, šestnáct témat v jednom docu).
- **Co:** `RUNAR_SPREADY.md` = spready (pozice, místo ve stromě, co má který vyvolat, vztahy mezi runami, přístup — dřív „Tier systém“).
  `RUNAR_MYTOLOGIE.md` = mytologický základ (bytosti, katalog dvergů, vzorce stromu) a islandský kalendář. Obsah se přesunul beze změny
  věty; upravené jsou jen tři odkazy, které by po přesunu vedly do prázdna (kontrola: každý řádek původního DESIGN je právě v jednom ze tří
  docs). **Vegvísir zůstal v DESIGN** jako vlastní sekce — owner 2026-08-24 „Vegvísir NENÍ spread“, do docu spreadů proto nepatří.
  Formulář čtení a faktory čtení (dřív pod Spreads) jsou v DESIGN v sekci „Formulář a faktory čtení“.
- **Zbývá:** DESIGN má pořád ~1000 řádků (hlas, stavba čtení a obraz, Vegvísir, strom) — dluh délky v `scripts/verify_doc_length.js`
  běží dál; další dělení je obsahové rozhodnutí ownera.
- **Ověřeno:** golden beze změny (měnily se jen komentáře v kódu), odkazy v docích OK, interní tagy OK, check-docs OK.
- Affected doc(s): RUNAR_DESIGN.md, RUNAR_SPREADY.md, RUNAR_MYTOLOGIE.md, CLAUDE.md (hlavička), memory/MEMORY.md (rozcestník), RUNAR_POPISY_RUN.md (hlavička)

## 2026-10-27 (1) — Plán „z čeho se skládá čtení“ uzavřen; kroky 7 (obrazy × významy) a 8 (Skladač ve shrine) se nedělají

- **Rozhodl:** owner 2026-10-27 *„uzavřít teď celkově“* po kontrole kroku 6 (RUNAR_EVAL_LOG 2026-10-26 (2)).
- **Hotové a zůstává:** kusy promptu se jménem a vstupem (`_kus` / `_skladba`), anatomie promptu (`scripts/anatomie_promptu.js`), recept
  u každého nového čtení (`prompt_draws.kusy`, 2026-10-23 (1)), prompt čtení složený kódem své doby (`scripts/utils/prompt_doby.js`) a nástroje
  `odkud_vyznam.js`, `rodiny_vyznamu.js`, `fraze_z_historie.js`.
- **Nedělá se:** krok 7 (pokrytí 123 významů obrazy, nese obraz svůj význam) a krok 8 (Skladač ve shrine). Návrat jen novým rozhodnutím.
- **Netýká se:** tabulky přístupu „kdo co vidí“ — ta je samostatné rozhodnutí 2026-10-22 (3) bod 7 a tímhle se neuzavírá.
- Affected doc(s): žádný (stav plánu nesly jen záznamy DECISIONS a EVAL_LOG).

## 2026-10-27 (2) — Opravy z hlášení 23. a 27. 10.: DRAW ANOTHER RUNE pryč, oválná podkova, záložky bez skoku, helper „?“ s odezvou, životní runa na střed

- **Rozhodl:** owner v hlášeních (načtena 2026-10-27, `node scripts/nacti_cteni.js`); DRAW ANOTHER RUNE už rozhodnuto 2026-10-20 (1),
  hlášení 737150f1: *„Stále vidím draw another rune. Přitom jsem to rušil.“*
- **Co:** (1) DRAW ANOTHER RUNE i funkce `drawAnother()` pryč, START OVER = `.btn-voice` jako HEAR RÚNAR SPEAK, aktivní MY READING /
  FOR SOMEONE vyplněné (zlaté, černé písmo) — §13 v CLAUDE.md a kontroly ㉼ a (D) bez cesty drawAnother. (2) Podkova oválné U, 2 a 6
  o půl kroku ven (889be739). (3) Kolekce, životní runa, strom a deník začnou nahoře hned, bez plynulého posunu — deník se dřív ukázal
  dole a pak sjel nahoru (51efe091). (4) Helper „?“ na dotyk plně viditelný jako při najetí myší, podrženo 500 ms (c7ca6a41). (5) Životní
  runa na mobilu: věta na střed, kámen pod ní (f624f328).
- **Ověřeno:** v náhledu 375 px změřené polohy a spočtené styly; smoke ㉼ (základ produkce v prohlížeči) a (D) zelené.
- Affected doc(s): RUNAR_SPREADY.md (tvar podkovy), CLAUDE.md (§13 cesty nového výkladu)

## 2026-10-27 (3) — Okno cesty, záložka karty: pod kartou jen „Have a code? Enter it here.“, na střed a oddělené od patičky

- **Rozhodl:** owner 2026-10-27 k hlášení 41004321: *„jen ‚Have a code? Enter it here‘, ale problém je v tom, že to vypadá jako dvakrát
  podtržené. A zarovnat do středu.“*
- **Co:** `journey_card_note` bez ceny (EN „Have a code? Enter it here.“, IS „Áttu kóða? Sláðu hann inn hér.“ — IS beze změny znění);
  cena nejlevnějšího balíčku dál u Rune Seekera (`journey_seeker_card`). „Dvojité podtržení“ = podtržení odkazu + horní čára patičky
  `.journey-foot` 2 px pod ním → věta na střed a 14 px od čáry. Ověřeno v náhledu (text, zarovnání, mezera 14 px).
- Affected doc(s): žádný (texty bydlí v `runar-translations.js`).

## 2026-10-27 (4) — Rituál pod BEFORE WE BEGIN: nadpis se rozbalí „+“ a ukáže čtyři věty, co udělat před tahem (EN + IS)

- **Rozhodl:** owner (hlášení 5439bcc1, 36f14a03 — návrh od Gemini), znění 2026-10-27 *„12. ano“*; vonná tyčinka podle ownera: *„pleasant
  scent bylo kvůli vonné tyčince, což je přirozená věc, co spousta lidí má a používá“*.
- **Co:** BEFORE WE BEGIN je tlačítko-rozbalovač (komponenta `.xp-plus`, `aria-expanded`), pod ním `#ritual-box` (`.guide` jako „How a
  reading works“). Text `ritual_text` v `runar-translations.js`; IS psaná islandsky a ověřená (Greynir + korpus, doklady v komentáři u
  klíče); kalky z návrhu Gemini („í rólegu rými“, „þægilegum ilmi“, „gefðu þér augnablik“, „finnur fyrir einbeitingu“, všechny 0×) pryč.
- **Zbývá:** owner chce k rituálu Rúnarův hlas (zatím jen text).
- **Ověřeno:** náhled — otevření/zavření, „+“ → ×, IS text, vzhled nadpisu beze změny; smoke ㉼ zelené.
- Affected doc(s): žádný (text bydlí v `runar-translations.js`).

## 2026-10-27 (5) — Menu přeskládané: účet pod jménem, v menu jazyk nahoře, položky bez značek, admin zvlášť; ▾ u jména výraznější

- **Rozhodl:** owner 2026-10-27 *„11. ano“* k návrhu (hlášení c9976b4e: *„pořadí je takové divné, ať to má víc design menu“*) a k připomínce
  *„nezapomeň, že máme i účet uživatele pod jeho jménem. Ten má zůstat … co by mělo být schované pod jménem a co v menu. U jména by mohlo
  jít lépe vidět, že se dá rozbalit.“*
- **Co:** pod jménem: účet, e-mail, zůstatky, MY NAMES, UPGRADE YOUR JOURNEY →, SIGN OUT. Menu: (návštěvník: cesta a SIGN IN) · LANGUAGE ·
  MY JOURNAL, ENTER … CODE (`redeem_card_code` bez runy, jen Rune Seeker jako dřív) · PRIVACY · GUIDE & FAQ, SEND RÚNAR A LINE, INSTALL ·
  ADMIN (štítek, jen admin) · dole PRIVACY POLICY a DELETE ACCOUNT. Hlavička menu bez „YOUR ACCOUNT“ (účet je pod jménem). Značky
  ✦ ✎ ? ⬇ ✉ ⚿ 👥 × z položek pryč (EN i IS). ▾ u jména zlatá, plná, větší, při otevření otočená (`:has`).
- **Ověřeno:** náhled — pořadí u návštěvníka, přihlášeného i admina, nabídka pod jménem, IS texty, otočení ▾; smoke ㉼, komponenty, jazyk UI zelené.
- Affected doc(s): žádný (menu vlastní `runar-reader.html` a `updateSidePanel` / `updateDropdown` v `runar-app.js`).

## 2026-10-27 (6) — Domovská stránka webu na počítači: Rúnar stojí vlevo, obsah se posouvá vpravo; mobil beze změny

- **Rozhodl:** owner 2026-10-27 k /heim/ na počítači („tohle je dobré na mobil, ale webovka?“): *„založíme to na therunekeeper.com, celý panel
  bude možné skrolovat na pravé straně a Rúnar zůstane stále v pozadí. jeho natažená ruka stále nabízí. mobil by zůstal, jak je.“*
- **Co:** od 769 px portrét pevně vlevo přes celou výšku pod lištou (rozplyne se doprava do pozadí jako na landingu), vpravo ubíhá úvod
  (THE RUNE KEEPER, věta, motto, GAKKTU INN), sekce cesty s malou cestou čtyř kamenů (značka, jméno, cena; data jako okno appky) a karta,
  patička. Do 768 px beze změny (styly appky). Stránka je dál skrytá na /heim/; při spuštění nahradí landing (BACKLOG).
- Affected doc(s): žádný (stav vlastní `web/site/heim/index.html` a `git log`).

## 2026-10-27 (7) — Domovská stránka na počítači bez rámečků a bez šipky: posouvá se jen text, Rúnar je pevné pozadí (mění (6))

- **Rozhodl:** owner 2026-10-27 k verzi podle (6): *„nechci to dělat jako oddělené panely. Rúnarovo pozadí chci zachovat… necháš tam šipku
  z mobilu… rámečky už jsem ti omlátil o hlavu. odstraň ty rámečky. posouvat se bude čistě text. pozadí zůstává.“*
- **Co:** od 769 px žádné rámečky sekcí ani proužek se šipkou (ten zůstává jen na mobilu). Rúnar je pevné pozadí vlevo jako na landingu
  (portrét přes celou výšku, ukotvený tak, aby ve vysokém okně zůstal obličej i natažená ruka), vpravo ubíhá jen text: úvod, cesta
  s kameny, karta, patička. Do 768 px beze změny.
- **Proč to selhalo napoprvé:** sekce jsem převzal z mobilu i s rámečky appky a proužkem — přestože owner rámečky odmítl už 2026-10-19
  (náhled stránky cesty, verze 3). Novou plochu je třeba stavět podle toho, co owner u stejné věci už řekl, ne převzít mobil.
- Affected doc(s): žádný (stav vlastní `web/site/heim/index.html`).

## 2026-10-27 (8) — Oprava 2026-10-27 (5) a (4): ikonky menu zpět, bez štítku ADMIN, nahoře MENU, UPGRADE i v menu; „+“ a ▾ podle zavedeného vzoru

- **Rozhodl:** owner 2026-10-27 nad screenshotem: *„odstranil jsi ikonky v menu, ale ty tomu aspoň slušely, teď je to úplně holé … co dělá
  ten ADMIN … má to nějakou funkci? … jak to, že jsi nenačetl, jak má být velké plus? … šipka se má točit kolem své osy … všechno se má
  dělat stejně tak, jak už je to vytvořené“*, *„něco bych nahoru dal, buď MENU, nebo AGNDOFA“*, *„chci upgrade your journey zpět do menu.
  Také bude na dvou místech“*.
- **Co bylo špatně (moje):** ikonky jsem v (5) odstranil bez ownerova rozhodnutí; štítek ADMIN neměl funkci; „+“ u BEFORE WE BEGIN v (4)
  byl `<span>` v menším písmu místo `::after` jako všechny ostatní rozbalovače; ▾ se otáčel kolem boxu znaku, ne kolem sebe.
- **Co:** ikonky položek zpět (✦ ✎ ? ⬇ ✉ ⚿ 👥 ×, kód karty s ᚠ jako pole pro kód); štítek ADMIN pryč; nahoře v menu MENU / VALMYND
  (AGNDOFA v appce od 2026-10-21 (8) není — jen landing, karta, firma); UPGRADE YOUR JOURNEY v menu u každého přihlášeného i pod jménem;
  „+“ u BEFORE WE BEGIN = `#reader-card1-lbl::after` v pravidle rozbalovače (1,35 × písmo nadpisu, jako How a reading works); ▾ =
  trojúhelník kreslený ve čtverci, střed na středu verzálek (odchylka 0,02 px změřená v prohlížeči), otáčí se kolem svého středu.
- **Ověřeno:** náhled — menu návštěvníka, Rune Seekera, Premium, admina v EN i IS; geometrie ▾ a „+“; smoke ㉼ zelené.
- Affected doc(s): žádný.

## 2026-10-27 (9) — Rozbalovače hlídá stroj: ㉼ měří každé „+“ (1,35 × text) a ▾ u jména (kreslená) ve všech 11 stavech

- **Proč:** owner 2026-10-27 k zápisu opravy 2026-10-27 (8): *„to něčemu pomůže? budeš to dodržovat?“* Zápis nepomůže — pravidlo „dělej to
  stejně jako to, co už je“ stojí v paměti (`match-existing-visual-first`) i v CLAUDE.md a dnes jsem ho porušil dvakrát; §30: podruhé
  porušené pravidlo = mechanismus.
- **Co:** `scripts/verify_zaklad_produkce.js` (smoke ㉼, skutečný prohlížeč) v každém stavu: každé viditelné „+“ rozbalovače
  (`::after` nebo `.xp-plus` vedle textu) musí být 1,30–1,40 × svého textu; ▾ u jména musí být kreslená (`clip-path`). Samotest obojí
  podstrčí. Proti chybné verzi 8e7ef69 kontrola spadla (0,85× u BEFORE WE BEGIN, ▾ znak písma).
- **Cestou:** „+“ u zakládacích Norn (`tree-founding-head`) bylo 0,77 × jména → `.tree-rune-name-row .xp-plus` 1.485em (1,35 × 1.1em).
- **Neumí:** posoudit, jestli něco ubrat (ikonky) — to zůstává na ownerovi a na tom, že se napřed ptám.
- Affected doc(s): žádný (vlastník = hlavička a kód kontroly).

## 2026-10-27 (10) — Web: tablet bez rozdělení, AI poznámka, náhled při sdílení, jazyk napříč stránkami, velké obrazovky; Instagram z configu

- **Rozhodl:** owner 2026-10-27 na seznam pěti mezer, které jsem našel na otázku *„je to tak správně? je to nejlépe, jak to může být?“*:
  *„udělej všech pět“*; k Instagramu: *„odkaz na insta bychom měli mít i v appce… jak to udělat pořádně?“*
- **Co (web/site, commit 1e31667):**
  1. /heim/: pod GAKKTU INN poznámka appky `ai_note` (Rúnar je AI, čtení k zamyšlení).
  2. Rozdělení s Rúnarem jako pevným pozadím jen od 1000 px a v okně ne užším než 4:5. Jinde hero appky (portrét vedle textu)
     bez rámečků, linky a šipky; sloupec portrétu se rozplyne do stránky. **Odchylka od návrhu:** tabletu na výšku jsem navrhl
     mobilní rozložení. Emulace iPadu 820×1180 ale ukázala GAKKTU INN pod okrajem první obrazovky (1294 px při výšce 1106), takže
     zamítnuto. Hero appky ukáže obličej, ruku i tlačítko a je to, co na tomtéž iPadu ukazuje appka.
  3. Náhled při sdílení (og, twitter, meta description) na landingu a na /heim/. Popis = `hero_quote` (IS) a doplňuje ho
     `scripts/web_nasad.py` z UI_TEXT, ručně se nepíše. Obrázek `web/site/img/og.jpg` skládá `scripts/web_og_obrazek.py`.
     og:url na /heim/ přibude až při spuštění (BACKLOG).
  4. Volba jazyka platí na všech stránkách webu: localStorage `runar_web_lang`, jen ta volba; první návštěva je islandsky.
     Odkaz na kartu s `#l=` má přednost.
  5. Od 1920 px písmo, karta a lišta rostou se šířkou okna (2560 px → 21 px místo 16).
  6. Instagram: adresa bydlí jen v configu appky (`RUNAR_INSTAGRAM_URL`, lane CODE-tune). Web ji čte a odkaz v patičce ukáže,
     až tam bude; do té doby je skrytý.
- Affected doc(s): žádný (stav vlastní `web/site/*` a `git log`).

## 2026-10-28 (1) — Proužek se šipkou zůstane i v ostatních záložkách; zásady a nápověda bez přepínače jazyka

- **Rozhodl:** owner 2026-10-28 k hlášení 47b63e3f *„7. ano“* (*„chci, aby tam zůstal, i když překliknu na jiné okno“*) a k zásadám: *„nevidím
  důvod mít měnič jazyka v zásadách o soukromí. Má se zobrazit v jazyku appky. Bude se to muset projít, že všechno sedí před spuštěním!“*
- **Co:** (1) Když proužek #hero-down ukazuje nahoru (člověk sjel dolů), při přechodu do Lestrar / Lífsrúnin / Safn rúna se týž prvek přestěhuje
  do `#hero-down-mimo` za sekcí s fotkou (ta se v jiných záložkách sbalí); ťuknutí vrátí čtení nahoru k Rúnarovi; zpět v čtení se vrátí na místo.
  Ven ze sekce trvale nejde — na telefonu je sekce vysoká jako obrazovka. (2) Zásady i nápověda bez přepínače EN/IS — jazyk z `runar_lang`
  (zapisuje appka); přepínač tu navíc přepínal jazyk celé appky.
- **Ověřeno:** náhled — proužek v deníku 49 px pod horní hranou se šipkou nahoru, ťuknutí → čtení, posun 0; bez sjetí v jiné záložce není;
  smoke ㉼ a ㊎ (telefon, i zásady a nápověda EN/IS) zelené.
- Affected doc(s): žádný.

## 2026-10-28 (2) — Účet v liště a menu podle schváleného návrhu: tužka, počet čtení v kolečku, RÚNAR = domů, Instagram a web v menu
- **Rozhodl:** owner 2026-10-28 k návrhu `docs/nahledy/2026-10-28-ucet-a-menu-navrh.html`: *„ano postav to, ale nabídka pod jménem — jméno je
  opakování toho, co je v horní liště, a tu tužku jsem chtěl dát právě do té horní lišty, ale až po tom, co uživatel klikne na to jméno
  a lišta se rozbalí“* · *„jen tužka a nota“* (animované) · *„my journal tak asi být nemusí“*. Hlášení 8b554620, b026bd00, 8bc29ee1,
  fc708c38, e1c2ebdd, 228c8f1c, 85d5ea31, 366d49e4, b3118792, 025f5d2d, 912b92ad.
- **Co:** (1) Lišta: za jménem tužka, viditelná jen při otevřené nabídce; při otevření krátce „podepíše“ dvě písmena (ve velikosti jména).
  Ťuknutí otevře úpravu jména. Jméno se upravuje jen tady: MY NAMES z nabídky a tužka u životní runy odešly. (2) Za jménem je kolečko
  s počtem zbývajících čtení (Rune Seeker = volná + kredity, předplatitel = zbytek měsíce; jedno místo `_zbyvaCteni`). Když číslo stoupne,
  rozzáří se a doběhne z dosavadního. Pruh nad formulářem jen při nule. (3) RÚNAR vlevo = domů v appce (čtení, nahoru), ne web.
  (4) Menu: MY JOURNAL pryč. Kód karty s kreslenou kartou místo ᚠ. Soukromí pod jedním štítkem (přepínač + § PRIVACY POLICY, štítek
  i pro návštěvníka). Přibyl INSTAGRAM (ikona Instagramu) a THERUNEKEEPER.COM (glóbus), oba z configu a ve verzi pro Play skryté.
  Ikony mají 1,35 × písmo položky a zalomený řádek začíná pod textem. (5) Správa předplatného není v nabídce: patří do UPGRADE YOUR JOURNEY,
  až poběží platby (owner: *„správa předplatného — není to upgrade your journey?“*; BACKLOG „Předplatné: měsíční / roční a datum obnovy“).
- **Ověřeno:** náhled — tužka zavřeno `none` / otevřeno vidět, výška 13 px u jména 11,5 px, běží jen `tzKresli`/`tzZmiz`/`tzJed`. Kolečko
  ukazuje 3 (1 + 2); po dobití na 7 dostane `rozzar`. Pruh: 0/0 vidět, 1/0 a 0/4 skrytý. Play: Instagram i web `none`. Ikony 13 px
  u písma 9,9 px. Zalomení EN i IS pod textem (x 163, ikony 140). × u DELETE ACCOUNT bral test písmen za písmeno (rozsah À–ɏ obsahuje
  U+00D7), opraveno na `\p{L}\p{N}`. Smoke ㉼, ㊎, ㊋, ㉻ a mrtvé klíče jsou zelené.
- Affected doc(s): RUNAR_BACKLOG.md (návrh uzavřen, animace symbolů, předplatné v okně cesty).

## 2026-10-28 (3) — Hlas rituálu = varianta F (eleven_v4, klidný hlas, delší pauza před poslední větou); ♪ za „+“ u BEFORE WE BEGIN
- **Rozhodl:** owner 2026-10-28 po poslechu: *„EN a IS F verze jako rituál moc dobrá. Zapíšeme pro rituál a můžeme se od ní odrážet dál pro
  další rituální čtení“*; k textu *„2. ano“* (EN „think about what is on your heart“). Zadání ♪ z 2026-10-27: *„přehrávání bude mít ikonku
  noty. Bude za plus v before we begin“* · *„uživatel ji uvidí bez toho, aby otevíral +“* · *„přehrávat si ho může každý uživatel, od visitora“*.
- **Co:** (1) Recept rituálního hlasu = varianta **F** v `docs/eval/2026-10-27-ritual-hlas/gen.js` (vlastník receptu; čísla se sem neopisují):
  eleven_v4, úvodní značka klidného hlasu, nižší stabilita a rychlost, výpustky mezi větami a `[long pause]` před poslední větou. Výchozí bod
  pro další rituální čtení. (2) Nový `ritual_text` EN i IS (IS „hugsaðu um það sem liggur þér á hjarta“, doklady u klíče). (3) Nahrávky
  leží u appky `v2/audio/ritual_{en,is}.mp3` (GitHub Pages; Storage ne, smoke ㊒); service worker zvuk nechytá (Range/206). (4) ♪ (`.hlas-btn`)
  za nadpisem s „+“ — přehraje / zastaví, při hraní se nota houpe; přepnutí jazyka zastaví. Komponenta „hlas k nadpisu“ (`.hlas-radek`)
  je v soupisu pro další nadpisy (How a reading works, BACKLOG). (5) Smoke ㊗ (`verify_ritual_hlas.js`): nahrávka je namluvená z dnešního
  `ritual_text` (otisk v `RUNAR_RITUAL_HLAS`), jinak FAIL — změna textu bez nové nahrávky by tiše zněla starým textem.
- **Ověřeno:** pauza před poslední větou změřená ze zvuku (s, EN/IS): D 0,76/0,86 · E „… …“ 0,90/0,88 · **F `[long pause]` 1,50/1,44** · C 1,50/1,30
  — výpustky v4 pauzu skoro neprodlouží, značka ano. Náhled: návštěvník, ♪ 12 px za nadpisem, na středu, 1,34 × písmo; hraje EN i IS,
  stop i přepnutí jazyka. Smoke ㉼, ㊎, ㊋, ㉹, ㊗, čitelnost, SW, mrtvé klíče zelené.
- **Cena:** sazby vlastní 2026-10-11 (43). Nově změřeno: v4 stojí jako v2 a v3, 0,4 kreditu na znak v EN i IS (přehled ElevenLabs
  27. a 28. 10.: v4 399 zn. = 160 kr., 994 zn. = 398 kr.). `EL_KREDITY_NA_ZNAK` v4 zatím nezná (počítá 1 kredit — víc, ne míň):
  doplnit, až v4 půjde do čtení.
- Affected doc(s): RUNAR_BACKLOG.md (rituál bez hlasu uzavřen, „How a reading works“ teď stejnou komponentou).

## 2026-10-29 (1) — Myšlenka ✦ i pro Rune Seekera; teaser „With Rune Walker, each reading brings a thought…“ pryč

- **Rozhodl:** owner 2026-10-29, hlášení 17245e7e nad teaserem myšlenky: *„Tady je nějaký text, který nenabízí vysvětlení, co to znamená.
  Myšlenka bude jen text. Dáme ji i pro Rune Seeker.“* Mění 2026-10-22 (3) bod 5 (Rune Seeker viděl myšlenku jako teaser).
- **Co:** `TIERS.rune_seeker.reading_thought` = true → myšlenku má každý přihlášený účet; návštěvník čtení nemá. Větev teaseru
  v `_paintThought` (`runar-reading.js`) a klíč `thought_teaser` (EN, IS) pryč — nikdy by nenastaly. Kontrola `verify_thought.js` čeká
  myšlenku i u Rune Seekera; útok na `_thoughtAllowed` dál chytí (návštěvník a free_trial ji mít nesmí).
- **Cena:** myšlenka je jedna věta do 12 slov v témže výstupu modelu (2026-10-05 (2)) — náklad čtení se měřitelně nemění; hlas ji nečte.
- **Co se mění pro účty:** Rune Walker tím ztrácí jednu výhodu proti Rune Seekerovi; zbývá Ask, víc čtení a deník (tabulka přístupu, `TIERS`).
- Affected doc(s): žádný jiný (přístup vlastní `TIERS` v configu).

## 2026-10-29 (2) — Hlas: eleven_v4_turbo pro EN i IS a recept výkladu R3 (klidný hlas, pauzy, intonační značky od modelu výkladu)

- **Rozhodl:** owner 2026-10-29 po poslechu archivu: *„v4 Turbo je dobré i pro IS. Použijeme, přepočítej ceny. R3 zní dobře pro výklad.“*
- **Co:** (1) `EL_MODEL_EN/IS` = `eleven_v4_turbo` (do té doby EN v2 / IS v3), nastavení stabilita 0,5 + rychlost 0,9 (`_shared/el_voice.ts`;
  platí i pro `elevenlabs-static`). (2) Recept výkladu `_shared/voice_direction.ts`: úvodní značka klidného hlasu, „ … “ mezi větami a 2–4
  značky, které vloží model výkladu (sol). **Pojistka:** text bez značek = čtení slovo od slova, jinak hlas bez značek (= R4); selže-li model
  (chyba, 8 s), totéž — hlas nikdy nepadne kvůli režii. Brzda, ElevenLabs, evidence i úklid historie počítají s připraveným textem.
  (3) `EL_KREDITY_NA_ZNAK` zná v4 (0,4) a v4 Turbo (0,2). (4) Smoke ㊘ `verify_hlas_rezie.js` + 2 útoky. (5) Ceník přepočten
  (`RUNAR_PRICING.md`, `pricing_tabulka.js` teď počítá prodloužení textu i režii).
- **Ověřeno:** Turbo značky nečte nahlas — čistá řeč R5 (R3 na Turbo) 17,9 / 18,5 s = R4 bez značek 17,8 / 18,6 s (EN / IS). Produkční
  `hlasovyText` se skutečným sol na dvou čteních: značky 4 / 3, slova beze změny, **režie trvá ~2 s** (o tolik déle čeká člověk na hlas).
  Turbo: islandštinu umí a stojí polovinu (`/v1/models`, násobek 0,5).
- **Cena:** Single s hlasem $0.041 → **$0.024 EN**, $0.050 → **$0.031 IS**; nejhorší měsíc Premium IS $4.09 → $3.26; kredity EL na nejhorší
  měsíc Premium IS 12 690 → 7 749 (víc uživatelů na tarif EL). Text pro hlas je o 21 / 23 % delší (značky, pauzy) — v ceně je.
- **Mimo:** hlas rituálu zůstává nahrávka F (v4, DECISIONS 2026-10-28 (3)); G = táž na Turbo je v archivu.
- **Nasazeno 2026-10-29** (owner: *„ano, zapiš a nasaď“*): `elevenlabs-proxy` v48, `elevenlabs-static` v23; `nasazene_vs_repo.py` nasazené = HEAD,
  bez přihlášení 401. **Neověřeno:** první skutečný hlas čtení po nasazení (log funkce: „voice direction …“ = šlo bez značek).
- Affected doc(s): RUNAR_PRICING.md (přepočet v témže commitu).

## 2026-10-29 (3) — Přehrávač appky = svíčka (hlas čtení, Kolekce, deník, rituál); svíčka je posuvník; stejné mezery na telefonu

- **Rozhodl:** owner 2026-10-29 po náhledu 2: *„postav svíčku do appky. Když posunu na nějaké místo svíčky, tak by se tam měl vrátit i přehrávač.“*
  a *„přehrávač na mobilu má zbytečně velké mezery mezi play, časovou osou, samotný pruh stopy je tím asymetricky menší… ukaž návrh.“*
  Hlášení 9c7d57f1, 63278a3a; náhled 2 a ownerovy volby v `RUNAR_BACKLOG.md` (položka svíčky).
  **Mění** 2026-10-10 (12) (jeden přehrávač zůstává, jen má podobu svíčky; jezdec-čárka a pruh pryč) a v 2026-10-28 (3) bod ♪ za „+“
  (za notou je teď malá svíčka; nahrávka F beze změny).
- **Co:** (1) Jediný přehrávač appky je `v2/runar-svicka.js` (nota · čas · svíčka · délka; rituál `.svp-mala` bez času). `_makeCapPlayer` /
  `_capWire` / `_capPlay` / `_capReset` / `_capStop` v `runar-app.js` zůstaly jako jména, která volají čtení, Kolekce a deník. Starý ▶/⏸ s pruhem
  `.cap-seek` zmizel; `.cap`, `.cap-btn` a `.cap-seek` dál nese přehrávání růstu stromu. (2) **Svíčka = posuvník:** ťuknutí / tažení přesune
  zvuk i svíčku (dozadu doroste a vosk za místem zmizí, dopředu odhoří), i v pauze; klávesnice ±5 s, čtečka „0:12 / 0:17“. (3) **Mezery:**
  na 375 px dřív 20 / 36 / 21 px a pruh 142 px, teď 10 / 12 / 11 px a svíčka 199 px (svíčka kreslí v jednotkách své skutečné šířky).
  (4) Hraje jen jeden přehrávač; spuštění jiného ztiší předchozí bez poryvu. (5) Rituál: ♪ za nadpisem nahradila malá svíčka; na úzkém
  telefonu se zkrátí (IS nadpis je delší). (6) Nápověda „Rúnarův hlas“: jak zastavit a posouvat (EN + IS, místo okénka „Tap again to stop“).
- **Změna proti náhledu 2:** čáry větru už nestojí trvale vlevo — vyhrazené místo pro ně byla právě ta nesouměrnost; vítr se ukáže jako poryv
  při pauze. Ownerovi položeno jako otázka.
- **Hlídá:** smoke ㊎ `verify_telefon.js` (skutečný Chrome, 375 px): stejné mezery ±3 px, svíčka ≥ 55 % řádku, posun na 70 % a zpět na 20 %
  (zvuk i svíčka, vosk zmizí), malá svíčka rituálu v IS v řádku; samotest odsunuté svíčky + 2 útoky v `protipriklady.py`. Testovací server
  kontroly umí Range — bez něj prohlížeč v nenačteném MP3 neskočí (produkce: GitHub Pages, Supabase a blob hlasu skočí).
- **Neověřeno:** skutečný telefon (iOS Safari: dotyk a tažení po svíčce, zvuk) — kontrola jede v Chrome s emulací dotyku.
- Affected doc(s): RUNAR_BACKLOG.md (položka svíčky odškrtnuta), CLAUDE.md (soubory a pořadí načítání), v2/runar-help.html (nápověda).

## 2026-10-29 (4) — Svíčka: vítr (symbol sfouknutí) zpátky natrvalo; vosku přibývá s délkou stopy, u rituálu méně

- **Rozhodl:** owner 2026-10-29 nad náhledem 3: *„chybí symbol sfouknutí… na delší časové stopy by mělo být více tekoucího vosku. U rituálu
  trošku vosku ubrat.“* Mění 2026-10-29 (3) bod „Změna proti náhledu 2“ (vítr jen jako poryv).
- **Co:** (1) Čáry větru stojí vlevo od svíčky pořád — v klidu tlumeně (`VITR_KLID`), při hraní naplno; ťuknutí na ně při hraní = sfouknutí.
  Mezery zůstaly souměrné, protože vítr je nakreslený i v klidu (10 / 11 / 11 px na 375 px). (2) Rampouchů ≈ sekundy zvuku × √(délka
  svíčky / 200), nejméně 6, nejvýš jeden na 5 jednotek: rituál 17 s 11 (dřív 18), čtení 24 s 24 (dřív 17), od ~40 s strop 39.
- **Hlídá:** smoke ㊎ (mezery počítají vítr jako viditelný jen s `opacity` ≠ 0); útok „vítr v klidu zmizí“ místo útoku na pevný začátek svíčky.
- **Čas bez poskakování** (owner téhož večera: *„čas stopy stále posouvá teď už i sfouknutí a svíčku… nastav na 0:00 ty nejtlustší a ať se to
  už konečně nepohybuje“*): oba časy mají pevnou šířku podle nejširší číslice (Cinzel má číslice různě široké, tabular-nums nepomůže).
  Bez toho „0:00“ → „0:12“ posunulo svíčku o 3,3 px; teď během hraní 0:00–0:11 stojí na místě. Hlídá ㊎ + útok.
- **Otevřené:** owner napsal i *„jak se mění čas stopy, tak se mění délka svíčky“* — čteno jako popis (svíčka ubývá s časem); položeno jako otázka.
- Affected doc(s): žádný jiný (vzhled vlastní `v2/runar-svicka.js` a `v2/runar-reader.css`).

## 2026-10-29 (5) — Svíčka: vítr i poryv pryč, všechno řídí nota

- **Rozhodl:** owner 2026-10-29 nad náhledem 3: *„odstraníme foukanec. Všechno bude řídit nota. Foukanec už nepoletí k plamenu, ale plamen
  zhasne, jak je to teď. To je čisté.“* Mění 2026-10-29 (4) bod (1) (vítr natrvalo vlevo).
- **Co:** nota = přehrát i zastavit; zastavení = plamen zhasne a vzletí kouřek. Čáry větru vlevo a poryv k plameni z `runar-svicka.js`
  i CSS pryč; svíčka začíná hned za časem (mezery na 375 px 10 / 13 / 12 px). Ťuknutí na svíčku dál posouvá; nápověda („ťukni znovu
  na notu“) platí beze změny. Útok ㊎ zase míří na vyhrazené prázdné místo vlevo.
- Affected doc(s): žádný jiný (vzhled vlastní `v2/runar-svicka.js` a `v2/runar-reader.css`).

## 2026-10-29 (6) — Rituál: svíčka až po ťuknutí na notu, po dohrání zmizí

- **Rozhodl:** owner 2026-10-29: *„v rituálu se má svíčka objevit až po kliknutí na notu. A po dohrání zmizet.“*
- **Co:** malá svíčka (`.svp-mala`) startuje skrytá (`.svp-skryta`, jen průhlednost — místo v řádku drží, nic neposkočí; nejde chytit ani
  zaměřit). Nota ji ukáže; po konci dohoří, 3 s vosk a rozplyne se (místo skládání zpátky). V pauze zůstane vidět. Odmítne-li prohlížeč
  přehrání, schová se zase. Přehrávač čtení, Kolekce a deníku beze změny.
- **Hlídá:** smoke ㊎ — před notou skrytá, po notě vidět, po skutečném dohrání skrytá, místo v řádku stejné; + útok. Kontrola pouští Chrome
  s `--autoplay-policy=no-user-gesture-required` (ťuknutí v ní nepřijde od člověka).
- Affected doc(s): žádný jiný (vzhled vlastní `v2/runar-svicka.js` a `v2/runar-reader.css`).

## 2026-10-29 (7) — Přehrávač: ovládání na zamčené obrazovce, hlas se při přepnutí záložky zastaví, nadpis přehrávače bez ♪

- **Rozhodl:** owner 2026-10-29 na otázky k přehrávači: *„zamčený ok … má se zastavit … odeber notu“*.
- **Co:** (1) Zamčená obrazovka / notifikace (Media Session): název = nadpis čtení (jméno runy / výkladu), v Kolekci jméno runy, v deníku
  runa záznamu, u rituálu jeho nadpis; přehrát, pauza, posun. Na skryté stránce animace jiskry proběhne hned (jinak by hlas z lišty nezačal).
  (2) Přepnutí záložky zastaví každý hrající přehrávač (bez poryvu). (3) `voice_player_lbl` EN + IS bez ♪ — nota je hned pod nadpisem.
  Tlačítko po hlasu (`voice_btn_done` „♪ RÚNAR HAS SPOKEN“) beze změny — owner mluvil o nadpisu.
- **Hlídá:** smoke ㊎ — po notě hraje, má název na zamčené obrazovce, přepnutí záložky ho zastaví; 2 útoky.
- **Neověřeno:** skutečný zamčený telefon (iOS / Android) — kontrola vidí jen, že název a ovládání appka prohlížeči předala.
- Affected doc(s): žádný jiný (chování vlastní `v2/runar-svicka.js`, `v2/runar-app.js`).

## 2026-10-30 (1) — „How a reading works“ mluví Rúnar sám a má hlas (malá svíčka jako rituál)

- **Rozhodl:** owner 2026-10-30 nad návrhem dvou verzí: *„5. B“* (Rúnar v 1. osobě, krátké věty pro poslech) a *„6. … nemusíme úplně
  vypisovat každé zvlášť, je to logická volba, takže to zkrátíme“*; zadání 2026-10-29 *„how a reading works — chci taky s hlasem“*
  (BACKLOG, hlášení 5fdcca95, 2026-10-28 *„taky nemluvíme Rúnarem jako statické čtení“*).
- **Co:** (1) `guide_lines` EN + IS: řádky 1–4 nově (otázka · co hledáš → jak mluvím · k čemu čtení → kam v čase se dívám · nic není povinné),
  bez výčtu voleb; řádky 6 a 9 z „Rúnar …“ na „I / Ég“, ať celý návod mluví jedním hlasem. Dřív návod jmenoval jen 3 z 5 voleb hledání.
  (2) Hlas: recept rituálu F (`eleven_v4`, značka klidného hlasu, stabilita 0,5, rychlost 0,85), mezi řádky delší pauza „… …“;
  `gen.js --navod`, soubory `v2/audio/navod_<l>.mp3`, otisk textu v `RUNAR_NAVOD_HLAS`. Nahrávky i v archivu hlasů.
  (3) Za nadpisem návodu malá svíčka jako u rituálu (nota, svíčka až po ťuknutí, po dohrání zmizí); rituál a návod staví jedna funkce
  `_hlasyTextu` z dat. Řádek návodu je nově vlevo jako rituál pod ním: na střed by viditelný nadpis s notou stál ~50 px mimo osu, protože
  skrytá svíčka drží místo (nic se nesmí hýbat, 2026-10-29 (5)).
- **Hlídá:** smoke ㊗ (nahrávka návodu sedí na text) a ㊎ (jazyk nahrávky po přepnutí, startu i zrušeném okně; nadpis a svíčka se vejdou
  na 375 px v IS; svíčka až po notě); 2 útoky.
- **Ověřeno:** IS Greynir čisté, vazby korpusem (čísla u textu v `runar-translations.js`); „hvar/hvert í tímanum“ 0× → „til hvaða tíma“.
- Affected doc(s): žádný jiný (text vlastní `v2/runar-translations.js`, nahrávku `v2/runar-config.js` + `v2/audio/`).

## 2026-10-30 (2) — Myšlenka na konci čtení: pírko Huginna místo ✦

- **Rozhodl:** owner 2026-10-30 nad náhledem pěti návrhů (`docs/nahledy/2026-10-29-symbol-myslenky.html`): *„12. huginn je moc dobrý nápad.
  udělej pírko“*. Huginn = Myšlenka v kánonu (`RUNAR_DESIGN.md`, „Huginn a Muninn“); jeho role upozornění („drip“) tím zůstává — pírko
  je jen značka myšlenky.
- **Co:** kresba `myslenkaSvg()` (`v2/runar-utils.js`) před myšlenkou ve čtení i v deníku, tenká linka v barvě textu; při objevení se
  jednou snese a usadí (`.myslenka-pero`, bez animací jen stojí). Model dál píše ✦ jako značku, prompt se nemění. Hlášení z appky nese
  u myšlenky dál ✦ (kresba nemá text).
- **Hlídá:** `verify_thought.js` (deník: řádek začíná pírkem, ne ✦); soupis komponent ㊋ (`.myslenka-pero` VLASTNÍ s důvodem).
- Affected doc(s): žádný jiný (kresbu vlastní `v2/runar-utils.js`, vzhled `v2/runar-reader.css`).

## 2026-10-30 (3) — Čekání na hlas: svíčka se v přehrávači tvoří; čtení dál s pulzujícím ᚱ

- **Rozhodl:** owner 2026-10-29: *„po zmáčknutí na hear Rúnar speak vlastně nejde poznat, jestli se něco děje… svíčka by se mohla zvětšovat
  jako nahrávání“*; nad návrhem 2026-10-30: *„10. ok“* (svíčka roste napřed rychle, pak pomaleji, sama se nedotvoří; po příchodu hlasu
  se dotvoří a jiskra blikne) a *„11. ne“* (u čtení zůstává pulzující ᚱ s textem a heslem).
- **Co:** po ťuknutí na hlas se přehrávač ukáže hned a svíčka v něm roste od konce ke knotu (`svickaTvor` / `svickaHotovo` v
  `v2/runar-svicka.js`; za 6 s ~58 %, strop 92 % — appka neví, kolik zbývá, server pošle hlas celý). Hlas dorazí → za 0,6 s celá
  a jiskra na knotu dvakrát blikne (výzva ťuknout na notu). Chyba nebo „hlas už zazněl“ → přehrávač zase pryč. Při tvoření žádný vosk.
- **Ask beze změny:** návrh (bod 9) počítal s tím, že Ask při čekání ukazuje jen řádek stavu — neplatí, od 2026-09-28 má týž pulzující ᚱ
  a „Rúnar listens…“ jako čtení. Po „11. ne“ zůstává stejný jako čtení; jiná podoba jen na ownerovo slovo.
- **Hlídá:** smoke ㊎ (tvoří se, bez vosku, sama se nedotvoří; po zvuku celá a v klidu) + útok.
- Affected doc(s): žádný jiný (chování vlastní `v2/runar-svicka.js`, `v2/runar-reading.js` generateVoice).

## 2026-10-30 (4) — Pírko myšlenky padá a houpe se (3 s: pravá, levá, pravá); Ask při čekání zůstává jako čtení

- **Rozhodl:** owner 2026-10-30: *„chtěl bych vidět to pírko animované, jako by padalo. Takže padat ve vzduchu ze strany na stranu.
  Pomalu. 3 sec pravá, levá, pravá.“* · k Asku *„stejný jako čtení“* / *„zůstane jak je, svíčka je jen audio“* · k řádku návodu vlevo *„ok“*.
- **Co:** `.myslenka-pero` (`v2/runar-reader.css`) — pád shora s houpáním, u krajů zpomalí a nakloní se po směru, dosedne před myšlenku;
  nahrazuje snesení z (2). Bez animací stojí. Náhled `docs/nahledy/2026-10-30-pirko-a-symboly.html` bere kresbu i CSS z appky.
  Svíčka zůstává jen u zvuku (hlas, rituál, návod); čekání na čtení a Ask = pulzující ᚱ.
- Affected doc(s): žádný jiný.

## 2026-10-30 (5) — Svitek před „How a reading works“, kadidlo před BEFORE WE BEGIN, tažená runa na zamčené obrazovce

- **Rozhodl:** owner 2026-10-30 nad náhledem `docs/nahledy/2026-10-30-pirko-a-symboly.html`: *„N3 — svitek, který se rozbalí“* · *„Z3 —
  svíčka kadidlo, to by šlo“* · k nápadu runy na zamčené obrazovce *„6. ok“* · k vibraci *„7. to už je moc“* (zamítnuto) · lucerna
  *„symbol je tak malý, že lucerna nejde poznat … třeba ji budeme moci použít větší někde jinde“*.
- **Co:** (1) Před „How a reading works“ svitek; zavřený návod = svinutý, otevřením se list rozvine a objeví se řádky, zavřením se svine
  (`.svitek`, text nadpisu v `#read-guide-txt`). (2) Před BEFORE WE BEGIN kadidlo místo svíčky (svíčka = přehrávač hlasu; rituál nabízí
  „svíčku nebo kadidlo“), rozzáření při otevření appky beze změny (`#card1-ikona`). Svíčka z 2026-10-21 (1) tím odchází. (3) Hraje-li hlas
  jedné runy (čtení jedné runy, Kolekce, deník), na zamčené obrazovce je tažená runa naší kresbou (PNG z `runeSvg`, 512 px); výklady,
  rituál a návod mají ikonu appky.
- **Hlídá:** smoke ㊎ (svitek zavřený / rozvinutý, obraz runy předaný telefonu) + 2 útoky. **Neověřeno:** skutečný zamčený iPhone / Android.
- Affected doc(s): žádný jiný.

## 2026-10-30 (6) — Zamčená obrazovka: u výkladu všechny runy; svitek se jednou sám rozvine

- **Rozhodl:** owner 2026-10-30: *„3. u výkladu více run mohou být všechny runy, ne? Jinak ano.“* · *„7. ano“* (svitek se jednou sám
  rozvine, jako se rozzáří kadidlo).
- **Co:** (1) Obraz na zamčené obrazovce = všechny runy výkladu v řadách po třech (Norny 3, Kříž 3+2, Podkova 3+3+1, Yggdrasil 3×3),
  jedna runa přes celý obraz; čtení bere runy z `_lastDrawn`, deník u výkladu ze `short_text`. Opravuje (5) bod 3 („výklady = ikona“).
  (2) Když nadpis „How a reading works“ poprvé dojede na obrazovku, svitek se rozvine a svine (2,4 s); ne přes okno, ne u otevřeného návodu.
- **Hlídá:** smoke ㊎ (obraz výkladu je jiný než obraz jedné runy).
- Affected doc(s): žádný jiný.

## 2026-10-30 (7) — „How a reading works“ a BEFORE WE BEGIN jsou papír se svislou svíčkou; kadidlo K1 jednou vypustí kouř

- **Rozhodl:** owner 2026-10-30 nad náhledem `docs/nahledy/2026-10-30-papir.html` (šest kol): *„papír super. Svíčka super.“* ·
  *„before we begin se rozbalí na papír stejně“* · *„oddeláme ty zlaté okraje“* · *„insent kouř výborně“* · *„K1 je dobrý, dej to do
  appky, ale bez těch čárek nad tyčkou“* · dřív *„7. ano“* (smotaný papír = hlas utichne).
- **Co:** (1) Oba nadpisy jsou PAPÍR: zavřený proužek s nadpisem (+) a notou drží místo v řádku; otevřený se rozvine dolů PŘES formulář
  (nic neroztahuje), řádky se objevují, jak list sjíždí, nejvýš do 72 % výšky okna (dál se v něm posouvá); boky lehce natržené, bez
  zlatých okrajů; ťuknutí kamkoli vedle ho rychle stáhne a hlas utichne. Jeden papír naráz. (2) Nota zavřený papír napřed rozvine; pak
  se v pravém okraji od knotu dolů vytáhne svislá svíčka (nejvýš 230 px), jiskra ji zapálí, hoří s časem až na dno, po stranách
  i zepředu stéká vosk, který cestou dolů roste a zůstává, kde vznikl; u paty kaluž, která přeteče přes hranu podložky. Po dohrání chvíli
  oharek, pak zmizí. Je to týž přehrávač jako u čtení (`runar-svicka.js`, `.svp-svisla`) — zamčená obrazovka, ztišení při přepnutí
  záložky i posun tažením platí. (3) Kadidlo K1 (tyčinka šikmo v misce) místo tyčinky s podstavcem, v klidu bez obláčků; jednou za
  načtení appky, když nadpis dojede na obrazovku, ~4 s kouř (pomalu roste 3 s, vychází z konce tyčinky, vítr ho ohýbá doprava) — místo
  rozzáření z 2026-10-21 (1).
- **Odchází:** malá vodorovná svíčka za nadpisem (2026-10-29 (6), 2026-10-30 (1) bod 3) — její chování (svíčka až po notě, po dohrání
  zmizí) svislá převzala; symbol svitku a jeho samovolné rozvinutí (2026-10-30 (5) bod 1, (6) bod 2) — nadpis je teď sám papír.
  Papír se sám nerozvine (rozvinul by se přes formulář); po prvním přihlášení se dál otevře návod (2026-10-21 (6)).
- **Hlídá:** smoke ㊎ (oba papíry: zavřený se vejde na 375 px i v IS, nota ho rozvine, obsah pod ním se nehne, svíčka se vytáhne a hraje,
  po dohrání zmizí, ťuknutí vedle ho stáhne) + 3 útoky; ㊋ soupis komponent (papír, svislá svíčka, kadidlo).
- Affected doc(s): žádný jiný (vzhled a chování vlastní `v2/runar-reader.html`, `v2/runar-reader.css`, `v2/runar-app.js`, `v2/runar-svicka.js`).

## 2026-10-31 (1) — Papír: nota přesně nad svíčkou, „How a reading works“ zase na střed, posuvník na počítači mimo svíčku; kadidlo na střed písmen

- **Rozhodl:** owner 2026-10-31 nad screenshotem z počítače: *„kadidlo níž než text. znova. tohle už tu bylo předtím“* · *„nota musí být
  přímo nad svíčkou. zarovnat“* · *„how a reading works můžeme teda zase přesunout do prostřed obrazu. na počítači vidím defekt“*.
- **Co:** (1) Nota stojí v pruhu svíčky (týž pravý okraj a šířka jako svislá svíčka) → osa noty = osa svíčky (dřív 8 px vpravo).
  (2) Nadpis „How a reading works“ na středu listu jako před papírem; BEFORE WE BEGIN s kadidlem zůstává vlevo. Mění 2026-10-30 (1)
  bod 3: vlevo byl proto, že skrytá vodorovná svíčka za notou držela místo a střed by stál ~50 px mimo osu. Ta svíčka odešla (2026-10-30
  (7)) a nota teď leží mimo tok řádku, nadpis má z obou stran stejný okraj → střed = střed listu. (3) Defekt na počítači: text papíru sahal k pravé hraně listu, bílý systémový posuvník ležel přes pruh
  svíčky a natržený okraj ho rozřízl. Text teď končí před pruhem svíčky (řádky stejně široké), posuvník tenký v barvě oddělovačů.
  (4) Kadidlo K1 má těžiště níž než dřívější svíčka; se starým zarovnáním sedělo 3,2 px pod středem písmen (změřeno inkoustem).
  Posunuto o 0,28 em (drží i na telefonu).
- **Proč stroj:** kadidlo/svíčka u nadpisu ujely podruhé (poprvé 2026-10-21) — §30: hlídá smoke ㊎ `verify_telefon.js` (střed kresby
  kadidla = střed verzálek ±1 px, osa noty = osa svíčky ±1,5 px, nadpis návodu na středu listu ±2 px) + 3 útoky.
- Affected doc(s): žádný jiný (vzhled vlastní `v2/runar-reader.css` a `v2/runar-reading.js`).

## 2026-10-31 (2) — Karta tahu bez noty „Close your eyes…“; logo RÚNAR vede domů i z hotového čtení

- **Rozhodl:** owner 2026-10-31 na otázky po screenshotu karty tahu: *„9. zmizet“* (nota před tahem) · *„11. ano“* (logo i z hotového
  čtení) · *„10. zpět, do backlogu. teď nevím“* (viditelné „← zpět“ a tlačítko zpět telefonu → RUNAR_BACKLOG „Krok zpět ve čtení“).
- **Co:** (1) Nota „Close your eyes. Hold your question. Then choose the rune that calls to you.“ (`draw_note`, EN i IS) pod nadpisem
  tahu pryč — byla druhou verzí rituálu BEFORE WE BEGIN (2026-10-27 (4)) těsně před tahem. Nadpis tahu → mřížka run 16 px (okraj nadpisu). (2) Logo
  z hotového čtení = fotka a formulář. Výklad už dřív schovával `_resetReadingTab` (moje zpráva ownerovi „logo ho teď nechává“ byla
  nepravdivá — ověřeno v prohlížeči); nově hlas čtení ztichne (záložka zůstává 'reading', showAppTab ho neztišil a hrál nad formulářem).
  Čtení pro někoho jiného se neukládá — owner to ví a chce to tak.
- Affected doc(s): žádný jiný (chování vlastní `v2/runar-app.js`, text `v2/runar-translations.js`, kartu `v2/runar-reader.html`).

## 2026-10-31 (3) — Papír vysoký jako svíčka, vlastní ukazatel posunu; kolečko s počtem čtení po odhlášení zmizí

- **Rozhodl:** owner 2026-10-31 nad screenshotem počítače a telefonu: *„pořád se objevuje posuvník a pak zmizí. posuvník u how a reading
  works asi být musí, jelikož je dlouhé. ale zkrátíme okno, aby nezabíralo celou plochu … musí být velký min jako celá délka svíčky i s voskem
  přetékajícím přes hranu … ať se okno nenačítá dlouho a uživatel může spustit hlas“* · *„po odhlášení přeskočilo kolečko s počtem čtení
  zprava vedle jména nalevo“*.
- **Co:** (1) Otevřený papír je nejvýš 306 px = horní okraj svíčky + celá svíčka (230 px i s kaluží a voskem přes podložku) + okraj; dál
  se v něm posouvá. Mění 2026-10-30 (7) „nejvýš do 72 % výšky okna“ — na telefonu to byl celý návod přes celou obrazovku. Rozvine se za
  0,9 s místo 1,9 s. (2) Posouvat jde až rozvinutý list: při rozvíjení byl text vyšší než list, posuvník naskočil a na konci zmizel.
  Systémový posuvník je schovaný (telefon ho ukáže jen při posunu, počítač kreslil šipky), místo něj tenký vlastní ukazatel mezi textem
  a svíčkou — jen když se text nevejde. (3) Kolečko po odhlášení: `updateDropdown` bez přihlášeného skončil dřív, než kolečko schoval;
  stálo se starým číslem a po zmizení jména se přisunulo k SIGN IN. Teď ho schová.
- Affected doc(s): žádný jiný (vzhled vlastní `v2/runar-reader.css`, chování `v2/runar-app.js`).

## 2026-10-31 (4) — Zbytek vad z průchodu appkou: okna appky čekají na volno, souhlas testera jednou, nový účet bez „0 spár eftir“

- **Rozhodl:** owner 2026-10-31 *„napřed všechny vady. to co chybí pro spuštění počká“*; vady 2, 3, 7, 8 z `docs/zdroje/2026-10-19-pruchod-appkou.md`.
- **Co:** (2) Souhlas testera po ✕ vyskakoval při každém dalším načtení profilu (obnovení tokenu, po čtení) — teď jednou za načtení
  stránky, dál do dalšího přihlášení jako dřív. (3) Okna, která appka otevírá sama (jméno, souhlas testera), počkají, až nebude otevřené
  jiné okno — „Where to start“ na ně čekalo, obráceně ne. Ťuknutím otevřená úprava jména nečeká. (7) Nový účet: profil se četl dřív, než
  vznikl řádek → „0 spár eftir“; teď napřed řádek, pak čtení. (8) Štítek karty u záměru jen návštěvníkovi (Rune Seekerovi záměr zamčený
  není); EN text stromu „Sign in“ → „Sign up“ (tlačítko pod ním je registrace, IS „Skráðu þig“ sedí); dvě volání bez prvku a bez funkce pryč.
- **Ověřeno:** 2, 3, 8 v prohlížeči (podvržený přihlášený stav, produkční funkce); 7 jen z kódu — registraci nového účtu nejde pustit naostro.
- Affected doc(s): RUNAR_BACKLOG.md (položka „Vady z průchodu appkou“ odškrtnutá).

## 2026-10-31 (5) — Texty pro návštěvníka slibují jen to, co platí; export účtu se zprávami a hlasy

- **Rozhodl:** owner 2026-10-31 *„napřed všechny vady“* — položky RUNAR_BACKLOG „free to join“, `lock_become_rs`, „Export účtu“, „Mrtvé texty“.
- **Co:** (1) Karta Kolekce a brána deníku pro návštěvníka: jména úrovní z `TIERS` (islandský dativ přes `tierLabel`, pády v configu od
  2026-09-30 — do té doby proto stála natvrdo) a místo „Free to join“ to, co registrace dá (`onboarding_label`, jako `visitor_join_note`).
  IS „Skráningunni fylgir {onboarding}“ (onboarding je v 1. pádě; greynir OK, korpus 6×). (2) Štítek zámku u oblasti a hledání
  „to unveil more“ — registrace tam odemkne jen část. (3) Export účtu (`export_uctu.js`) vyveze i zprávy „Send Rúnar a line“
  a mp3 hlasu uložených čtení — zásady slibují „everything linked to your account“. Samotest počítá mp3 proti DB.
  (4) „Mrtvé texty“ zavřené bez změny — nejsou vada (důvody u položky).
- Affected doc(s): RUNAR_PRIVACY.md (co export obsahuje), RUNAR_BACKLOG.md.

## 2026-10-31 (6) — Islandské osy Kříže islandsky (v5.21); ťuknutí na význam a známkování testery nestavět

- **Rozhodl:** owner 2026-10-31 k nápadům z backlogu: *„ťuk není potřeba, známkování NE, … kříž udělej“*.
- **Co:** (1) Islandský Kříž měl u pozic klíče z kódu „verdandi / skuld / urd“ — nejsou to islandská slova a u runy 3 „urd“ (minulost)
  odporovalo EN „hidden“ (kontrola promptu CODE-read 2026-10-16 bod 4). Teď nútíð / framtíð / dulið / fortíð / framtíð, stejně jako EN
  present / future / hidden / past / future („Dulið“ jako v Podkově). Golden: změnily se jen tyto řádky v `kriz_is` a `kriz_lens_is`.
  Prompt v5.21. (2) Meaning-tap a známkování čtení testery — zavřeno, nestavět.
- Affected doc(s): RUNAR_BACKLOG.md (osy Kříže, Meaning-tap, Známkování, písmo čtení).

## 2026-10-31 (7) — Shrine Teach ukládá hlas z náhledu, ElevenLabs se platí jednou

- **Rozhodl:** owner 2026-10-31 *„shrine opravit“* (RUNAR_BACKLOG „Teach ve shrine platí statický hlas dvakrát“, DECISIONS 2026-10-11 (61)).
- **Co:** SAVE VOICE TO MEMORY pošle `elevenlabs-static` mp3 náhledu, který admin právě slyšel (`audio_b64`); funkce ho uloží místo nového
  volání ElevenLabs — brzda kvóty ani evidence se podruhé nepočítají (náhled je zapsal v elevenlabs-proxy). Změna textu náhled zahodí
  (bez náhledu jde uložit jen nově vygenerovaný hlas, jako dřív). Funkce přijme jen mp3 (hlavička ID3 / rámec) a jen od admina.
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-10-31 (8) — Čtení pro někoho jiného má Asky jako vlastní čtení; appka předává podpis hlasu

- **Rozhodl:** owner 2026-10-31 *„pro někoho jiného bude mít to stejné jako pro samotného uživatele. uživatel platí, jako by to byl on sám“*.
- **Co:** (1) Ask k neuloženému čtení (pro někoho jiného, ne tester) se už neúčtuje jako nové čtení: server ho pozná podle podpisu čtení
  (týž, který nese hlas, `_shared/voice_ticket.ts`) a strop Asků tieru počítá ve `voice_tickets` (sloty `t:<odvozId(nonce, ask-N)>` — tvar,
  který tabulka bere, bez nového SQL). Slot se zapíše až po úspěšné odpovědi, jako `follow_up` u uloženého čtení. Bez podpisu se Ask
  účtuje jako dřív. Čtení samo se dál neukládá (třetí osoba nic neodsouhlasila — 2026-10-11). (2) Vada nalezená cestou: `callProxy`
  podpis hlasu (`voice`) od 2026-10-11 zahazoval, takže čtení pro někoho jiného by u ne-testera skončilo bez hlasu (`voice_unbound`);
  testerů se netýkalo (jejich čtení se ukládají). Teď ho předává.
- **Ověřeno:** `odvozId` a podpis na známých vstupech v Node (tvar id podle checku tabulky, cizí uživatel neprojde); mapa ochran
  (nová ochrana zapsaná). Naostro s modelem neověřeno — vyžaduje čtení ne-testera.
- Affected doc(s): RUNAR_BACKLOG.md.

