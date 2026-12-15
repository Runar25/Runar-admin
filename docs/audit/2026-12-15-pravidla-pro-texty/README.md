# Proč se pravidlo pro texty nedostane k tomu, kdo text píše — soupis míst a návrh nápravy

**Otázka:** kudy se ztratilo ownerovo pravidlo „žádný časový údaj“, kde všude se může stejně ztratit jiné a co s tím?
**Stav labu:** otevřený — předáno CODE-tune k překontrolování; patří k plánu `docs/eval/2026-12-15-kostra-runara/README.md` (K2, K3, K10, K11).
**Vlastní jen:** tenhle rozbor. Pravidla sama vlastní jádro kostry V4 (4J12–4J14). Psal CODE-read (Rúnar V4) 2026-12-15, proti commitu 379739b.

## 1. Co se stalo
Text životní runy Isy začínal *„Two sisters stopped speaking … That was nine years ago.“* Owner: *„dve sestry? proc? 9 roku proc? tohle bylo uz
davno receno ze nikdy! jak to ze to nevis?“* Řekl to předtím nejméně čtyřikrát:
| kdy | co řekl | kam se to zapsalo |
|---|---|---|
| 2026-10-30 | *„vsude cpat rodinu. sousedy. takhle to neni mzslene“* | lab V3 |
| 2026-11-02 | *„do toho cdava sestrenice umrti minule leto.. zadne minuli rok, minule leto vcera. 10 dni zpet“* | lab V3, `zadani-v3.md` bod 18 |
| 2026-11-04 | *„nikdy to nema byt casova lhuta u ktere se da presne rict jak dlouho“*, smí otevřené *„for sometime“* | tamtéž, bod 18 |
| 2026-12-06 | *„zadne for years, tohle uz jsem vysvetloval“* | kostra V4 H76, karta obrazů |

Zákaz studeného čtení v promptu appky platí a známe ho. Zákaz časového údaje ale v promptu jednoho čtení **není**; vymyšlené události a lidi
zakazuje jen prompt Noren. Třetí text (výpadek proudu) porušil další pravidlo: moderní technika zatím ne, výpadek proudu je tam jmenovaný
(DECISIONS 2026-12-02 (5)). Na to owner neupozornil, našel to až tenhle rozbor.

## 2. Problémová místa (všechno změřeno 2026-12-15)
| # | místo | doklad |
|---|---|---|
| P1 | **Pravidlo se při zápisu zúžilo.** Owner mluvil o textech, zapsalo se „do obrazu nepatří“ | H76; životní runa, Zrcadlo, Lucerna ani výklady ho neznají |
| P2 | **Leží pod cizím nadpisem.** V kartě obrazů je to poslední půlvěta řádku „čas a svátky“ | `kostra-v4/sfery-a-obrazy.md` |
| P3 | **Kontrola „zapracováno“ je zelená, když je bod v jediné kartě,** ať platí pro kolik vrstev chce | 112 ze 160 platných bodů je jen v jedné kartě; čas v 1 z 12, rodina v 0 z 12, technika v 1 z 12 |
| P4 | **Nový postup nezdědil společná pravidla.** `docs/postup-zivotni-runa.md` posílal do jádra a do karty životní runy; ani jedno pravidlo nemělo. Moje chyba | matice níž |
| P5 | **Pokyny před 2026-11-26 do V4 nepřešly.** Lab V3 má 57 ownerových bodů a žádný dokument V4 na ně neodkazuje; hook je ukáže jen při práci v labu V3 | `zadani-v3.md`; grep 0 |
| P6 | **Hook ukazuje pravidla podle cesty.** `docs/runy/`, postup životní runy a zásobník v mapě nejsou | `pravidla_mapa.json`: 0; od dnešního večera je na `docs/runy/**` jen paměť o silném čtení |
| P7 | **Stroj hlídá jediný soubor** (`obrazy-navrh.json`) a i tam má díru | `CAS` pustí *nine years ago*, *years later*, *since then … twice* (chytí 1 ze 4); `MODERNI` pustí *the power goes out*, *the switch*, *the fridge* (0 ze 3) |
| P8 | **Slepý čtenář nemá pro čas, rodinu ani techniku druh chyby** a postup životní runy tvrdil, že pro ni čtenář neexistuje. Přitom část B (věty o lidech) existuje a `docs/postup-obraz.md` 3.8 ji žádá pro každou ukázku ownerovi | `docs/slepy-ctenar.md` |
| P9 | **Gemini naše zákazy nezná** a příběh o sestrách označil za „výborné“. Jeho pochvala není doklad | rozhovor 2026-12-15 |
| P10 | **Hledání pravidlo nenajde, když nevím, co hledat.** Dotazy „životní runa příběh situace“ a „příběh životní runa Isa text“ ho v nejlepších nálezech nemají | `uz_vime.js` |
| P11 | **Kniha stížností přeskočí zprávu, která začíná vloženým textem.** Dnešní stížnost se proto nezapsala; tentýž test má hook s oznámením změn | `runar-stiznost.py:40`, `runar-oznameni.py:100`, `runar-context.py:75` |
| P12 | **Porušení leželo i v zásobě hesla** (životní situace, obrazy) a další text by ho zdědil | `docs/runy/isa.md` oddíly 5 a 6, opraveno |
| P13 | **Ukázat nestačí.** Ze 17 zapsaných selhání bylo 7 „zapsáno, neukázáno“ a 6 „ukázáno, přejito“ | `docs/audit/selhani/` |
| P14 | **Dva předchozí pokusy řešily jen ukazování.** Spouště v pamětech drží pravidla o práci, ne o obsahu textu | plán `docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md` |
| P15 | **Když se hook ozve, je to zeď textu.** Zápis oprav k tomuhle rozboru vypsal najednou pět oblastí, desítky tisíc znaků a kartu single dvakrát. Pravidlo o čase v něm bylo jen proto, že skript zmínil cestu labu V3 | výpis `pravidla_pri_dotyku.py` 2026-12-15 večer |

**Matice: kde bylo pravidlo vidět (před opravou).** Hledáno slovy a číslem H; „·“ = nenašlo se, jiné znění mohlo uniknout.
| pravidlo | jádro | obrazy | single | výklady | životní runa | Zrcadlo | Lucerna | postup živ. runy | prompt appky |
|---|---|---|---|---|---|---|---|---|---|
| žádný časový údaj | · | ano | · | · | · | · | · | · | · |
| žádná rodinná historie | · | · | · | · | · | · | · | · | jen Norny |
| moderní technika zatím ne | · | ano | · | · | · | · | · | · | · |
| počtům se vyhnout | · | ano | · | · | · | · | · | · | · |
| fakta musí sedět | · | ano | · | · | · | · | · | · | · |
| žádné tvrzení o člověku | ano | · | · | · | ano | · | · | ano | ano |

**Společná příčina:** pravidlo se ukládá k tématu, u kterého zaznělo, a nikde nestojí, **pro které texty platí**. Kdo píše jiný druh textu, nemá
jak poznat, že nějaké pravidlo minul, a kontrola hlásí, že je všechno v pořádku.

## 3. Návrh
1. **Opsat pravidla do všech karet** ✘ — dvanáct kopií se rozejde (CLAUDE.md §20).
2. **Jeden seznam v jádru a hook, který ho ukáže** — lepší, ale řeší jen P1–P6; šest selhání ze 17 bylo „ukázáno, přejito“.
3. **Jeden seznam jako data, ze kterého čtou všichni** ⭐ doporučuji. Záznam: pravidlo (EN) · proč · **platí pro** (výchozí: všechny texty) · H ·
   co smí · slova pro stroj · věta, kterou owner odmítl. Z téhož záznamu:
   - vznikne blok „Co nesmí žádný text“ v jádru, později na kartě „Rúnar“ (generovaný, jako dnes blok z kódu);
   - hook ukáže krátký seznam (do 15 řádků) při psaní **jakéhokoli** textu, podle druhu práce;
   - kontrola projde texty v `docs/runy/` a ukázky v labech; existující `CAS` a `MODERNI` se tam přesunou, nevznikne druhá kopie (§18);
   - slepý čtenář dostane tytéž druhy chyb;
   - „zapracováno“ znamená: pravidlo je vidět u **každé** vrstvy, pro kterou platí.

## 4. Kritika návrhu a co je na něm lepšího
1. **Stroj nepozná smysl.** Chytí „nine years ago“, ne rodinné drama bez slova „sister“. Proto k němu patří zkušební sada: věty, které owner odmítl,
   musí zachytit stroj nebo čtenář. Nová odmítnutá věta = nový řádek sady.
2. **Falešné poplachy.** V dnešní bance má časové, technické nebo rodinné slovo 14 ze 145 obrazů a část ho nese právem (Jera je koloběh roku,
   owner nechal *in June*; kluk a sestra se sušenkou je pochválený vzor). Výjimka proto jen s důvodem, jako dnešní `cas_nese`.
3. **Další zeď textu.** Hook dnes ukazuje i stovky řádků a učí je přecházet. Krátký seznam má něco nahradit, ne přibýt.
4. **Ještě lepší: měřit výsledek, ne pravidlo.** Čerstvý subagent bez nápovědy napíše text životní runy pro Nauthiz jen z toho, co mu systém sám
   ukáže; pak se spočítají porušení. Jednou před přestavbou, jednou po ní. **Obrácená páka:** po vyndání jednoho pravidla se jeho porušení musí
   vrátit, jinak seznam nic nedrží. Plán přestavby má v K11 jen otázky na orientaci; tahle zkouška chybí.
5. **Starší pokyny se musí přenést ručně.** 57 bodů V3 projít jeden po druhém: platí dál · překonáno (čím) · jen pro V3. Stroj to neudělá.

## 5. Co je opravené hned (CODE-read)
Jádro má 4J12 čas, 4J13 rodinná historie, 4J14 technika · postup životní runy je povinně čte a před ownerem pouští část B slepého čtenáře · příběh
i výpadek proudu jsou z hesla Isy pryč, i jejich zásoba · stížnost je ručně v knize selhání. **Nástroje a hooky jsem neměnil.**

## 6. Prosba na CODE-tune
1. Ověřit tvrzení P1–P15 na HEAD, ne je převzít. 2. Najít místa, která mi unikla (hledal jsem jen v pravidlech pro texty). 3. Rozhodnout, jestli
oddíl 3 bod 3 zapadá do K2, K3 a K10, nebo je cesta jednodušší. 4. Opravit P7 a P11; jsou malé a nezávislé na přestavbě.

**Hranice:** matice hledá slova, ne smysl. Jestli by krátký seznam chybu opravdu zastavil, nikdo neměřil; k tomu je zkouška v oddílu 4 bod 4.
