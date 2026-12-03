# Systém tvorby obrazu V4 — a proč obrazy dosud selhávaly (CODE-read 2026-12-03)

**Vlastní:** příčiny selhání obrazů V4 a jeden systém, jak obraz vzniká (pojmy, postup, data, měření, stroj). Kostra V4 na něj odkazuje
([kostra-v4.md](kostra-v4.md) oddíl 4); pravidla psaní věty dál bydlí v [docs/postup-obraz.md](../../postup-obraz.md).

**Proč (owner 2026-12-03, doslova):** *„já nejedu v mílích, ale km a metrech. Za mě to jsou špatné obrazy. Dostal jsi jasné indicie, co já
považuji za dobré, a dáš tam nemocného v posteli … když máš Hagalaz, tak jediný obraz, který dokážeš stvořit, je krupobití, a přitom význam
té runy je rozmanitější … chci, abys našel příčinu! … napřed vrstva, potom obraz. Klidně to dělej obráceně, mě je to jedno, ale najdi
systém, jak to dělat. Pokud máme vytvořenou nějakou sféru, tak víme, co by měla dělat, a hledáme pro ni slova. Pokud máme slova, můžeme
vymyslet obraz … musíš brát v potaz všechny ovlivňující faktory, ne jen dílčí věci.“*

## 1. Příčiny (každá s dokladem)
| # | příčina | doklad | co ji teď zastaví |
|---|---|---|---|
| P1 | **Záměna pojmů: „vrstvou“ jsem nazval sféru.** Owner 2026-12-02 (17:40, bod 11): *„máme vrstvy, které se dají vyložit zvlášť, a sféry, které jsou interakce mezi vrstvami“*; postup-obraz 5.1: *„prvek scény = vrstva s významem v člověku“*. Já v postupu 5.10 a v souboru vrstev Isy (dnes `knihovna/stare/vrstvy-2026-12-03-zamena-pojmu.json`) napsal „vrstva runy = sféra“. Každá sféra pak dostala vlastní scénu bez společných sil a „dynamika v podobě vrstev“ (owner 2026-12-03) neměla kde vzniknout. | `stare/vrstvy-2026-12-03-zamena-pojmu.json` (soubor jménem vrstvy, uvnitř sféry) | oddíl 2 (pojmy); `sfery-vrstvy.json` má vrstvy a sféry zvlášť; stroj chce u sféry děj mezi ≥ 2 vrstvami |
| P2 | **Měřítko táhlo k symbolu runy.** Bránou byl soudce „runa z 25 jednořádkových významů“ — proti DECISIONS 2026-11-28 (1) (*„záměna s jinou runou není vada; člověk ví, o jakou runu jde“*). Jednořádek Hagalazu začíná „hail“, Isy „ice“, Raidho „the road“ — obraz prošel, jen když symbol nesl. | Hagalaz S3: strom přes cestu → Raidho, zahrada s břízou → Eihwaz; po přidání slova „hail“ → Hagalaz. Konečná sada: Hagalaz 3/3 kroupy, Isa 3/3 led/mráz/sníh, Raidho 3/3 cesta | soudce runu ZNÁ a posuzuje, jestli obraz nese její význam podle ownerova popisu (pole `posouzeni`); stroj zastaví runu, jejíž ≥ 3 obrazy všechny stojí na symbolu |
| P3 | **Ownerův vkus jsem nahradil soudcem-modelem.** Ownerovy vzory (oheň v krbu, chůze po pláži, výšlap, cesta lesem; dva u ohně na pláži; mokré dřevo) jsem nepoužil jako měřítko; „sám se vidí 1–5“ dal nemocnému v posteli 5/5. A ztratila se islandská příroda — owner 2026-12-02: *„obraz je prostě jen forma, jak to čtení udělat zajímavější, jak do něj dostat islandskou tematiku, přírodu“*. | 5 z 12 odmítnutých obrazů bez přírody (nemocný, dopis, deštník, zahradní slavnost, šála) | jeviště jen z ownerových vzorů (`jeviste`, další přidá owner); soudce dostává ownerovy silné i odmítnuté vzory jako stupnici; poslední slovo má owner |
| P4 | **Island a pravda jen v islandštině.** Anglická věta měla míle, islandská km; pravdivost jsem hlídal fyzikálně, ne kulturně. | R-S2 „counting miles“ (IS „kílómetra“) | stroj zastaví míle, stopy, yardy, libry; u obrazu pole `pravda` (proč to na Islandu platí) |
| P5 | **Oprava po kouscích.** Šest kol slepých soudců za odpoledne, přes 25 znění; každé kolo opravilo jednu větu podle posledního soudce. Celek (rozmanitost runy, příroda, ownerův vkus) nehlídal nikdo. | knihovna/stare/… pole `nahrazuje` | postup v oddílu 3 začíná celou runou (vrstvy a sféry napřed, pak sada obrazů), soudce posuzuje sadu runy, ne větu |
| P6 | **Kostra byla zápis, ne návrh.** 55 ownerových výroků chronologicky; novější rušil starší bez škrtu (emoce: bod 21 → 47 → 52); otevřené otázky na dvou místech; oddíly 4–11 opravované jen poznámkami ⚠️. | kostra-v4.md do 2026-12-03 → [kostra-v4-historie.md](kostra-v4-historie.md) | nová [kostra-v4.md](kostra-v4.md): podle částí systému, u každé části „co platí teď“ a odkaz na zdroj; historie zvlášť, beze změny |
| P7 | **Pravidla obrazu na šesti místech** (postup-obraz oddíl 5, kostra, knihovna/README, Kenaz README, rešerše „proč se člověk pozná“, Gemini konzultace); hook je ukazuje po kusech. | — | tenhle soubor je jediný průchod; ostatní na něj odkazují |

## 2. Pojmy (jeden význam každý)
- **Runa** — význam je jen ownerův popis (`RUNAR_POPISY_RUN.md`). Ostatní zdroje (cesty runy, moderní významy, Gemini) jsou nápad, ne zdroj.
- **Vrstva** — jedna síla nebo prvek runy s lidským významem, společná pro celou runu (Hagalaz: síla zvenčí · co vypadalo pevně · co je pryč ·
  co se ukázalo · co zůstalo · jinak než předtím). Každá má citaci z popisu a **víc fyzických podob** (síla zvenčí = kroupy, vlna, skriða,
  vichr) — aby obraz nestál pořád na symbolu.
- **Sféra** — jeden děj mezi vrstvami (Hagalaz S1: „síla zvenčí během chvíle změní, co vypadalo pevně“). Má citaci, situaci obyčejnou řečí
  a stín. Owner: *„sféry jsou interakce mezi vrstvami“*.
- **Slovo** — konkrétní podoba vrstvy v jedné scéně. Owner 2026-12-03: *„pokud máme sféru, víme, co by měla dělat, a hledáme pro ni slova“*.
- **Jeviště** — zážitek, který zná skoro každý; zatím jen ownerovy vzory: oheň v krbu · chůze po pláži · výšlap na kopec nebo horu · cesta
  lesem · dva u ohně na pláži. Krásné místo je jen kulisa — obraz je, **co se na něm stane** (rešerše
  [proc-se-clovek-pozna.md](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md)).
- **Obraz** — jeviště + slova + děj sféry v jedné větě (≤ 16 slov). Každé plnovýznamové slovo nese vrstvu nebo jeviště.

## 3. Postup (oba směry vedou do stejných dat)
1. **Runa celá napřed:** vrstvy (3–6) s citacemi a podobami → sféry (děj mezi vrstvami, situace, stín). Zapisuje se do
   [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json).
2. **Sféra → slova:** pro každou vrstvu v ději sféry vyber podobu — u každé runy aspoň jednou jinou než symbol (Hagalaz ne vždy kroupy).
3. **Slova → jeviště → obraz:** které z ownerových jevišť tu podobu přirozeně má (vlna → pláž, skriða → výšlap) a co se na něm stane.
   Obráceně je to stejně dobré (owner: *„klidně to dělej obráceně“*): začnu jevištěm nebo slovy a zpětně zapíšu, kterou vrstvu které slovo
   nese a který děj je sféra — stroj kontroluje totéž.
4. **Sada runy, ne věta:** 1–3 obrazy na sféru (owner 2026-12-03); posuzuje se celá runa: různé podoby vrstev, různá jeviště, žádné opakování
   symbolu.
5. **Posouzení** (soudce runu zná, dostane ownerův popis, sféry a ownerovy silné i odmítnuté vzory): nese sféru · nese význam runy podle popisu ·
   pravda na Islandu · ownerova škála silný/střední/slabý · útěcha nebo rada · pět znaků z rešerše. Hádání runy z 25 jednořádků se už
   nepoužívá (P2).
6. **Islandsky** psáno islandsky, Greynir + korpus (CLAUDE.md §2).
7. **Owner** dává konečnou známku; jen owner dává A. Odmítnuté obrazy jdou do `knihovna/stare/` s jeho slovy.

## 4. Co hlídá stroj (`scripts/verify_obrazy_navrh.js`, pre-commit; `--test` 25 útoků)
Vrstvy 3–6 s citací doslova z popisu a ≥ 2 podobami · sféra s dějem mezi ≥ 2 existujícími vrstvami, citací, situací a stínem · seznam jevišť ·
obraz: sféra existuje, jeviště ze seznamu, každé slovo začíná vrstvou (V1…) nebo J, všechny vrstvy děje sféry v obraze jsou, ≤ 16 slov,
osoba se zdůvodněním, seeker, doména, žádná moderní technika, **žádné míle a stopy**, islandština s ověřením, škrtací zkouška, **posouzení** ·
runa s ≥ 3 obrazy nesmí mít symbol ve všech. Stroj nepozná vkus ani pravdu — ty posoudí soudce a owner.

## 5. Ukázka: Hagalaz podle systému (2026-12-03)
| sféra | děj | slova (vrstva) | jeviště | obraz |
|---|---|---|---|---|
| S1 Narušení | V1 během chvíle změní V2 | vlna (V1) · boty a deka (V2) | pláž | *On the beach one wave runs far past the rest and takes the shoes and blanket.* |
| S2 Po bouři | V3, V4, V5 vedle sebe | břeh pryč (V3) · vrak odkrytý (V4) · skála (V5) | pláž | *Walking out after the storm: the shore cut back, a wreck uncovered, the rock unmoved.* |
| S3 Postaru to nejde | V1 vzala V2, zbývá V6 | skriða (V1) · stará stezka (V2) · z vedlejšího údolí (V6) | výšlap | *After the landslide the old trail is gone, and the climb starts from the next valley.* |

Soudce (runu znal): každý obraz nese svou sféru (S1 a S2 jistě, S3 pravděpodobně), všechny nesou význam Hagalazu podle popisu, všechny jsou
pravdivé pro Island (sneaker waves na Reynisfjara, vraky odkryté bouří na jižním pobřeží, skriður beroucí stezky), všechny řadí k ownerovým
silným vzorům; mírná útěcha u skály a „jde to jinudy“. Kroupy v žádném. Islandsky Greynir OK, korpus u obrazu. Hranice: jeden soudce, model.
Data: [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json).
