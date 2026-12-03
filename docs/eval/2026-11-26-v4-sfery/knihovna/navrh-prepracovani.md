# Knihovna V4 — návrh přepracování obrazů po vrstvách (2026-12-02) — ⛔ NEPLATÍ

> ⛔ **2026-12-03:** postup obrácený — obrazy banky opravené a význam („sféra“) k nim dopsaný zpětně, žádná vrstva napřed. Owner:
> *„v zásadě stále nechápeš, jak se má tvořit obraz a proč jsem tě navedl na to, že se má jako první udělat vrstva a pak na ni skládat
> obraz … řekl bych, že jsi to odignoroval“* · *„udělej napřed jen třeba Isu, ať vím, že to chápeš“*. Pak vrstvy Isy (`stare/vrstvy-2026-12-03-zamena-pojmu.json`) — i ty neplatí (záměna vrstvy a sféry, ../system-obrazu.md P1);
> těchto 16 návrhů leží v `stare/obrazy-navrh-2026-12-02-neplatne.json` jen jako záznam. Zjištění níž
> (slepé kontroly, R1 → Perth, I3 → Laguz, co je moderní) dál platí jako fakta o obrazech banky.

**Proč:** owner 2026-12-02: *„myslím, že všechny obrazy plus minus budeme předělávat. Read teď pracoval na tom, jak má být obraz sestaven,
napřed vrstvy a pak obraz, atmosféra atd. Podívej se na to a navrhni změny, některé obrazy se hodit nebudou. To je realita. Většina se
bude muset opravit.“* Postup: [../../../postup-obraz.md](../../../postup-obraz.md) oddíl 5 (každé slovo s významem v člověku, lidský význam
napřed, seeker, doména, bez moderní techniky, ≤ 16 slov). Návrhy: `stare/obrazy-navrh-2026-12-02-neplatne.json` (tehdy prošly `scripts/verify_obrazy_navrh.js`).
**Jen Raidho, Gebo, Hagalaz, Isa** — Kenaz předělává P22 (`docs/eval/2026-12-01-kenaz-sfery/obrazy-navrh.json`, v produkci od v5.30).

## Ověření (postup oddíl 3)
| zkouška | výsledek |
|---|---|
| stroj `verify_obrazy_navrh.js` | ✔ všech 16: délka, význam každého slova, osoba se zdůvodněním, seeker, doména, škrtací zkouška |
| islandština | ✔ Greynir OK u všech 16 (1 přepsán po E001, 1 po falešném poplachu); vazby v korpusu Risamálheild u každého nového obratu (`is_overeno`) |
| slepý soudce A (jen obraz: kdo koná, co se stane, pravda, srozumitelnost) | ✔ pravdivé 16/16; nejasné 2 → přepsáno (mapa místo „stops counting“, „what others brought“ místo „something else“) a znovu ✔ |
| slepý soudce B (runa z 25 jednořádkových významů v2) | runa jako 1. volba **15 z 16**; R1 mlha jen 2. volba (1. Perth — mlha táhne ke skrytému); **I3 potok pod ledem → Laguz** (voda teče) |
| čtení produkčním modelem (3.6) | ✘ neproběhlo (API jen s ownerovým ano) |

## Raidho — cesta, která už začala; rytmus se najde chůzí; směr
| dnes | známka | návrh | proč |
|---|---|---|---|
| raidho-v2-03 mohyly | C | **R1** *„In the fog, the next cairn only shows when the walker stands at the last.“* | dnes stav bez děje (T0: mechanismus jen částečně) a pravdivé jen v mlze (owner: za pěkného počasí jich vidíš víc) → mlha + chodec; ⚠️ soudce B: Raidho až 2. volba |
| raidho-v2-02 rytmus | D | **R2** *„Halfway across the heath, the walker puts the map away and walks on.“* | „you“ pryč; ownerovo *„rytmus cesty objevíš až tím, že po ní jdeš“* jako viditelný úkon (mapa = plán celé cesty) |
| raidho-v2-05 stopy | D | **R3** *„The walker looks back, and the tracks in the snow make a line down the valley.“* | „you/your“ pryč; je to ownerova věta *„teprve zpětně je vidět, že vytvořily cestu“* |
| raidho-v2-06 láva | C | **R4** *„The track bends round the lava and comes back to its line.“* | „on the other side“ nemá význam → pryč; B6 u něj nelosovat (2.45) |
| raidho-v2-01, -04 | X | — | zůstávají venku |

## Gebo — dar mezi dvěma, ne obchod; přijmout bez povinnosti vracet
| dnes | známka | návrh | proč |
|---|---|---|---|
| gebo-v2-07 dveře | B | **G1** *„After the storm, the neighbours dig out each other's doors.“* | pryč *„first one house, then the other“* — pořadí svádí k účtování (T3 „fair trade“, T4 „even trade“) |
| gebo-v2-03 ruka | D | **G2** *„Each guest brings a dish to the table and goes home with what others brought.“* | abstraktní ruka (a slovo *holds*, S01) → ownerův vlastní příklad Gebo (postup 2.4: společná večeře) |
| gebo-v2-04 přikrývka | D | **G3** *„Two share one blanket on a cold evening, and neither pulls it to their side.“* | 21 slov → 15; svoboda: nikdo si nebere |
| gebo-v2-05 auto | D | **vyřadit** | moderní technika (DECISIONS 2026-12-02 (5)) |
| gebo-v2-06 přívěs a jehněčí | D | **vyřadit** | ownerem opakovaně odmítnutý vzor „půjčím a něco se vrátí“ (postup 2.4) |
| gebo-v2-01, -02 | X | — | zůstávají venku |

## Hagalaz — síla, kterou nikdo neřídí; ne trest; nejde pokračovat jako předtím
| dnes | známka | návrh | proč |
|---|---|---|---|
| hagalaz-v2-03 plot | B | **H1 ponechat** | každé slovo má roli; bez útěchy |
| hagalaz-v2-06 kroupy v červnu | B | **H2 ponechat** | owner *„zůstat“* (červen) |
| hagalaz-v2-07 řeka | B | **H3** *„The river swells overnight and takes with it everything along the bank.“* | *„whatever stood too near“* podsouvá vinu (Hagalaz není trest) → bere všechno bez výběru |
| hagalaz-v2-08 okno a svíčky | C | **H4 ponechat** | ochrana selže, klid skončí; Hearth |
| hagalaz-v2-04 výpadek proudu | B | **odložit** | moderní (štítek moderni-zatim-ne) |
| hagalaz-v2-05 strom s kořeny | X | — | útěcha; venku |

## Isa — zastavení, ne konec; nedá se urychlit; pod ledem dál; soustředění
| dnes | známka | návrh | proč |
|---|---|---|---|
| isa-v2-06 loď | B | **I1 ponechat** | |
| isa-v2-05 hodiny | B | **I2 ponechat** | owner *„celkem se mi líbily“* |
| isa-v2-04 potok pod ledem | ? | **I3 ponechat jako otázku** | ownerova věta *„pod ledem může voda stále existovat“*; ⚠️ soudce B čte Laguz (tekoucí voda) — rozhodne čtení |
| isa-v2-02 rybník „waits without asking“ | D | **I4 nový** *„The ice on the pond is too thin to walk on and too thick to row.“* | polidštění pryč; *„nemůže se pohnout dál, protože ještě nenastal čas“* — ani pěšky, ani lodí |
| isa-v2-07 mráz | D | **I5** *„In the hard frost, the farm across the fjord looks close enough to touch.“* | 19 slov → 14; soustředění: jedna věc ostře |
| isa-v2-03 káva | D | **vyřadit** | „you“ a čekání už nesou hodiny |
| isa-v2-01 | X | — | venku |

## Shrnutí
Z 26 obrazů mimo X: **ponechat 7** (H1, H2, H4, I1, I2, I3 a R4 jen zkrácený — počítán u oprav), **opravit 8**, **nové 2**, **vyřadit 4**
(gebo -05 auto, -06 přívěs, isa -03 káva; hagalaz -04 odložit jako moderní) a Kenaz 8 → P22. Atmosféra (postup 5.9) zatím jen tam, kde
nese význam (mlha u R1, mráz u I5, studený večer u G3); atmosférické varianty vedle obyčejných, jak to dělá P22, jsou další krok.
