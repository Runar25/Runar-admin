# Kostra Rúnar V4 — rozcestník (přestavěno 2026-12-13 na rozcestník a karty pojmů)

**Vlastní jen:** co v systému V4 platí **teď** a kde. Tenhle soubor nese cíl, kruh a jádro (platí pro všechno); každý pojem má svou **kartu**
ve složce [kostra-v4/](kostra-v4/). Ownerova slova doslova bydlí jen v [kostra-v4-historie.md](kostra-v4-historie.md). Proč takhle:
[kostra-stavba-navrh.md](kostra-stavba-navrh.md) (do 2026-12-13 byla kostra jeden soubor o 37 tisících znaků a výklady dva dny žily jen v labu).

**Jak číst:** (1) tenhle rozcestník; (2) karta pojmu, na kterém pracuješ — je úplná: co to je, co je v appce dnes, co platí ve V4, hluchá
místa; (3) laby a podklady jsou **pracovní a neplatné**, dokud jejich výsledek není v kartě; (4) historie a rejstřík zdrojů jsou jen původ.

**Kam co zapsat:**
| mám | zapíšu do |
|---|---|
| pracuju na pojmu, který má kartu | kartě nastavím **Stav: V POHYBU → odkaz na lab**; po skončení zpět na STABILNÍ nebo ODLOŽENO |
| nový nápad nebo pojem bez karty | jeden řádek do oddílu **Na stole** níž (co a v kterém labu); kartu založ, až pojem přežije |
| ownerova slova o V4 | doslova do historie (`citace_ownera.py --ukaz`, pak `--zapis`), vlastními slovy do karty; **karta smí být STABILNÍ, jen když její platné řádky stojí na ownerově rozhodnutí nebo směru v historii** |
| otázka na ownera | karta, oddíl „Hluchá místa a otevřené“, další volné číslo (poslední použité: **86**; 75–77 má lab výkladů); co nepatří k žádné kartě, do „Otevřené napříč“ |
| rozbor, varianty, ukázky, měření | lab nebo podklad (řádek v Mapě níž); ownera cituj s číslem H, je-li v historii |
| rozhovor s Gemini a GPT | `konzultace/` a řádek v [konzultace/README.md](konzultace/README.md) |
| **nápad, který stojí za vyzkoušení** (H166) | do karty, kam by patřil, oddíl „Nápady, které čekají“: další číslo **N** (poslední použité: **8**), odkud je a jak ho vyzkoušet. Hodí-li se na víc míst, bydlí na jednom a ostatní jsou v řádku. Po zkoušce řádek zmizí: platí → pravidlo karty, neplatí → lab s důvodem |
| dobrá věc, která nemá žádné téma | `docs/zasobnik.md` (jeden řádek; kdo ji použije, napíše kam) |
| rozhodnutí, které mění produkci | `RUNAR_DECISIONS.md` a odkaz z karty |

**Jak psát řádek karty:** co platí a proč, vlastními slovy; ✅ rozhodl owner · 🔶 návrh labu · ❓ otevřené. Zdroj **na konci** v závorce: **H<n>** = bod
historie (typ a ověření v [kostra-v4-zdroje.json](kostra-v4-zdroje.json)) · **D** = `RUNAR_DECISIONS.md`. Napřed porozumět, pak zapsat (H58, H60);
do karty jde jen rozhodnutí a směr, otázka a přemýšlení nahlas zůstávají v historii. Ownerovy rozhovory s Gemini se čtou celé a platí, **kam
myšlenka došla** (H115, H117). Co není jasné, se napřed zeptat (H110).

**Co hlídá stroj** (`node scripts/verify_kostra_v4.js`, při každém commitu): každý platný bod historie je v rozcestníku nebo kartě; platný řádek
nestojí na otázce, pochybnosti ani přebitém bodu; každá karta má stav a V POHYBU míří na existující soubor; blok „V appce dnes“ sedí s kódem
(jinak zastaví commit kódu — obnoví `node scripts/verify_kostra_v4.js --kod`); každý dokument labu je v Mapě. **POZOR** (nezastaví): lab V4,
do kterého se za 14 dní commitovalo, a přitom není ani na kartě, ani na stole · karta V POHYBU, jejíž lab 14 dní stojí.

## Cíl a kruh
- V4 je **nový způsob výkladu**, ne další verze promptu v2. Rúnar zůstává; jestli se promění, se uvidí (H1, H11). Z v2 se bere jen to, co obstojí.
- **Kruh** (H66–H68, H101, H102, H106; kontrola návaznosti [kruh-rozbor.md](kruh-rozbor.md) oddíl 18): **runa dne** zaujme → proklik → **single čtení téže sféry** ukáže situaci, ze které ranní věta vzešla → podle tarifu (H126) **myšlenka ✦**, nebo
  **Zrcadlo**, které děj přeloží na obecnou lidskou situaci → **Lucerna 1** posvítí do části života, kterou si vybere, **Lucerna 2** nabídne odstup (H122, H123) → **deník a týden** ho přivedou zpátky k další runě dne. Všechno spojuje **sféra**.
- **Kdo co dostane** (H126): Rune Seeker čtení a ✦ · Standard čtení, Zrcadlo a Lucerna 1 · Premium navíc Lucerna 2.
- **Každá část přidá něco nového a jde hlouběji**, žádná neopakuje předchozí (H101), ani jinými slovy. Těžké věci si lidé nesou uvnitř a nejsou na nich vidět: najít a sundat si je musí každý sám, my jen posvítíme a ukážeme směr, bez úzkosti (H128). Cílem je, aby se člověk vracel, protože si z appky něco odnese (H11).
- **Co chceme předat** (H91): runy v dnešním kabátě, které člověka nenásilně vedou k tomu, aby se na běžnou životní zkušenost podíval i jinak. Když se sám zeptá, jak to má vidět, je to chvíle **ukázat mu směry**. První téma je otevřený cyklus, tedy
  věc odložená na později; další přibudou. Jestli to funguje, teprve zjišťujeme (H99). Obraz je jen forma, jak čtení udělat zajímavějším a dostat do něj islandskou přírodu (H108).
- **Zkouší se na Kenazu** (H80). Návrhy a první testy dělá lab bez volání API (H35, H41); Kenaz zkouší owner přímo v appce (H113); celé V4 půjde ven až po jeho schválení (H33).

## Karty
| karta | o čem | stav |
|---|---|---|
| [runa dne](kostra-v4/runa-dne.md) | ranní text u runy, který zve do čtení | ODLOŽENO |
| [single čtení](kostra-v4/single.md) | tok, volba sféry, čtyři věty v obraze, osoba | V POHYBU |
| [myšlenka ✦](kostra-v4/myslenka.md) | věta pod čtením (Rune Seeker); v appce dnes z kódu | STABILNÍ |
| [Zrcadlo](kostra-v4/zrcadlo.md) | obecná lidská situace ke sféře (od Standardu) | STABILNÍ |
| [Lucerna](kostra-v4/lucerna.md) | dnešní Ask: Lucerna 1 jeviště, Lucerna 2 odstup | V POHYBU |
| [návrat](kostra-v4/navrat.md) | deník, poznámka k runě dne, týden | ODLOŽENO |
| [výklady](kostra-v4/vyklady.md) | spready ve V4 | V POHYBU |
| [síly, sféry a obrazy](kostra-v4/sfery-a-obrazy.md) | obsah runy, sféry, obraz, runy v práci | STABILNÍ |
| [emoce](kostra-v4/emoce.md) | nálada před čtením | ODLOŽENO |
| [měření a testy](kostra-v4/mereni.md) | testy, měřítka, slepé čtení | STABILNÍ |
| [životní runa](kostra-v4/zivotni-runa.md) | runa půlměsíce narození, cesta, která o ní člověku postupně řekne co nejvíc | V POHYBU |
Stav v tabulce je opis z karty; platí ten v kartě (stroj hlídá, že se shodují).

## Celý Rúnar
Každá část appky a kde o ní V4 rozhoduje. Kostra do 2026-12-14 vznikala z pojmů labu, ne z appky, a životní runa v ní chyběla.
Stroj hlídá, že tu je každá záložka appky (`atab_*` v `v2/runar-translations.js`) a že každý řádek míří na kartu, nebo nese ❓ s číslem otázky.
| část appky | kde ve V4 |
|---|---|
| RUNE OF THE DAY — text runy, poznámka, deník runy dne, upozornění | [runa dne](kostra-v4/runa-dne.md) · [návrat](kostra-v4/navrat.md) |
| RUNE READING — single, výklady, Ask, ✦ | [single](kostra-v4/single.md) · [výklady](kostra-v4/vyklady.md) · [✦](kostra-v4/myslenka.md) · [Zrcadlo](kostra-v4/zrcadlo.md) · [Lucerna](kostra-v4/lucerna.md) · [emoce](kostra-v4/emoce.md) |
| RUNE READING — Blank, čtení pro druhého (FOR SOMEONE) | [single](kostra-v4/single.md) ❓ 70, 71 |
| RUNE READING — hlas čtení (svíčka) | ❓ 72 |
| LIFE RUNE — životní runa, rozbor jména | [životní runa](kostra-v4/zivotni-runa.md) (rozbor jména ❓ 69) |
| RUNES COLLECTION — popisy run, stránka runy | [sféry a obrazy](kostra-v4/sfery-a-obrazy.md), řádek Kolekce run; encyklopedie run je Na stole |
| TREE OF LIFE — strom, zakládací Norny | kostra stromu (CODE-tree, Mapa níž); co ze stromu ve V4 zůstane, owner nerozhodl ❓ 74 · Norny v [výkladech](kostra-v4/vyklady.md) |
| JOURNAL — uložená čtení | [návrat](kostra-v4/navrat.md) |
| návštěvník bez účtu | ❓ 73 |

## Jádro (platí pro všechno ve V4)
| id | zásada |
|---|---|
| 4J1 | zrcadlo, ne orákulum: nic nepředpovídá |
| 4J2 | žádné tvrzení o člověku (co cítí, ví, prožívá); výrok o tom, co dělá runa (*„the runes remind…“*), tvrzení o člověku není a smí (D 2026-12-05 (10) T2) |
| 4J3 | žádný pokyn, co má člověk v životě udělat; podmíněné pozorování (*„když X, stane se Y“*) a pozvání podívat se smí (T5) |
| 4J4 | čtení stojí na hmotném obrazu runy. **Runa dne, ✦, Zrcadlo ani Lucerna obraz nemají** (H77, H104, H101, H119) |
| 4J5 | těžká runa (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) bez útěchy — zjemnění, slibu, falešné naděje; co zůstane a „není to konec“ z ownerova popisu runy smí (T3). Zkouška: dává věta ztrátě smysl nebo slibuje lepší konec? Ano → útěcha |
| 4J6 | Rúnarův hlas: věcný, klidný, bez klišé |
| 4J7 | islandština psaná islandsky a ověřená nástroji (Greynir, korpus) |
| 4J8 | definice runy chybou není — kde a jak ji použít, se určí u každého místa čtení zvlášť (T4, směr). Dnes: věta 2 runu pojmenuje uvnitř děje, definice ve čtení není (H116, H127) |
| 4J9 | žádný terapeutický slovník |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |
| 4J11 | **pointa ano, verdikt o životě ne** (T9, D 2026-12-05 (12)): pointa sváže, co se v obraze stalo viditelným; verdikt rozhodne, co v životě čtenáře je, bude nebo co musí udělat. Zkouška: dá se věta říct, aniž víme cokoli o čtenářově životě? Ano → pointa |
| 4J12 | **žádný údaj, kdy se něco stalo nebo jak dlouho to trvá** (roky, měsíce, „loni“, „včera“), v žádném textu, nejen v obraze. Smí otevřené *„for a while“* a slovo času, které nese samu runu (Jera). Proč: model z něj udělá tvrzení o čtenářově minulosti a čtenář, u kterého to je jinak, z textu vypadne (H76, H161) |
| 4J13 | **žádná vymyšlená historie lidí**, hlavně rodinná (sestry, které spolu nemluví; kdo zemřel). Drobný čin v přítomnosti smí (kluk dá sestře sušenku, H109), jinak neurčitě: „někdo“, „dva lidé“ (H161) |
| 4J14 | **moderní technika zatím ne**, v žádném textu; situace jsou přitom dnešní (H79, H130, D 2026-12-02 (5)) |
Z v2 zůstává zákaz tvrdit něco o čtenáři (NO COLD READING). Ostatní zákazy a podezřelá slova (S01–S15 v `docs/kostra/KOSTRA.md`) platí, dokud je neprověříme (42); vada se řeší napřed vstupem, ne zákazem (H18, H74).
Figura „X does not Y; it only Z“ smí: vadí jen opakovaná stavba ve všech textech a popření, které utěšuje těžkou runu (H74, 4J5).

## Jak se pracuje
- Bez API; soudci = subagenti bez kontextu podle `docs/postup-agenti.md` (paměť naklady-testovani). Před návrhem `node scripts/utils/uz_vime.js`;
  ownerova slova se čtou celá v přepisu (`node scripts/utils/najdi_v_konverzacich.js`), ne ve shrnutí jiné session.
- Obraz: [system-obrazu.md](system-obrazu.md) (postup) + [docs/postup-obraz.md](../../postup-obraz.md) (pravidla věty); stroj `scripts/verify_obrazy_navrh.js`.
- Vady v2 nalezené v labu se v2 neopravují (paměť v4-vady-v2-predat-tune).
- **Kostra v2** (`docs/kostra/`) je napojená na produkční kód; V4 v kódu není, proto zůstávají oddělené. Až V4 půjde do produkce, stane se z ní nová verze kostry.
  Kostra stromu (`docs/strom/kostra-strom.md`, CODE-tree) je třetí, samostatná; na V4 navazuje jen odkazem v Mapě.

## Na stole
Co se právě řeší a ještě nemá kartu (nejvýš 10 řádků; když pojem přežije, dostane kartu, když ne, řádek zmizí).
| co | kde | kdo |
|---|---|---|
| **encyklopedie run** — heslo každé runy jako zdroj pravdy pro životní runu, čtení, Lucernu, výklady a výklad 1:1, jen EN a IS; první heslo je Tiwaz, druhé Isa (první v nové stavbě: význam bez obrazů, ukotvená slova, životní situace, obrazy zvlášť, tempo, pojistky). Runa po runě | hesla `docs/runy/tiwaz.md`, `docs/runy/isa.md` · postup `docs/postup-zivotni-runa.md` | Rúnar V4 (CODE-read) |
| **kostra celého Rúnara** — přestavba dokumentace na rozcestník a karty témat (i mimo V4); karty V4 se do ní vlijí jako oddíl „Platí ve V4“. Noční běh 2026-12-15 23:55 | [plán](../2026-12-15-kostra-runara/README.md) | CODE-tune |
| **otevřený vějíř** (dřív „skryté pojmy“) — slovo v textu, které po klepnutí ukáže 2–3 místa v životě, kde platí týž význam; předem napsané, bez volání modelu. Ownerův nápad (H164), hledá se, kde ho použít | [pracovní list](../2026-12-14-encyklopedie-run/zivotni-runa.md) oddíl 20 · `docs/zasobnik.md` č. 2 | Rúnar V4 (CODE-read) |

## Otevřené napříč
Otevřené otázky bydlí v kartách (oddíl „Hluchá místa a otevřené“) pod svými čísly; tady jen ty, které k žádné kartě nepatří. Uzavřená čísla
a proč: git historie kostry do 2026-12-13 (oddíl 8).
| # | otevřené | odkud |
|---|---|---|
| 4, 5 | třídění podkladů V4 do `docs/v4/` a šablona pro vstupy zvenku (částečně vyřešilo rozdělení na karty 2026-12-13) | konzultace/sfery-2026-11-27-rozbor.md |
| 42 | **audit zákazů** (Runar-read): owner rozhodl T2, T3, T5, T9 (jádro 4J2, 4J3, 4J5, 4J11) a T4 jako směr (4J8); zbývá: 4J4, 4J9 a 4M stojí na Gemini, neměřeno; T11 — projít všechny slovní zákazy, jestli vadu neřeší vstup | [../2026-12-05-zakazy-audit/README.md](../2026-12-05-zakazy-audit/README.md), D 2026-12-05 (10) |
| 72 | **hlas:** ve v2 Rúnar čtení čte nahlas (ElevenLabs, svíčka); ✦ do hlasu nejde, životní runa je bez hlasu. Které části kruhu V4 se čtou nahlas (čtení, Zrcadlo, Lucerna, runa dne) a co to udělá s cenou (délka = znaky = cena hlasu, CLAUDE.md „Čtení“) | `RUNAR_PRICING.md`, `v2/runar-svicka.js` |
| 73 | **návštěvník bez účtu:** ve v2 vidí Kolekci a výpočet životní runy, čtení po tahu zastaví výzva k registraci; co z kruhu V4 uvidí (runa dne?), nikdo neřekl | CLAUDE.md „Gating“, karta [✦](kostra-v4/myslenka.md) |
| 74 | **strom života:** dnes roste z oblasti, času a hledání, které V4 nemá; owner čeká, že se celý změní (jen odhad, H31). Kostra stromu (CODE-tree) má kandidáty, čím ho krmit | `docs/strom/kostra-strom.md` |
| 84 | **Rúnar v první osobě v dnešní appce:** ve čteních nikdy nemluví za sebe (H156), ale uvítací věty a okno „Where to start“ jsou v první osobě (*„I speak in images…“*) — platí to i tam? | `v2/runar-translations.js` (`hero_phrases`, `wts_l1`) |

## Mapa — kde co je (jediné místo)
Platí, co říkají rozcestník a karty. Mapa říká, **kde leží podrobnosti a podklady**, aby šly najít a použít, až budou potřeba (H83). Nový dokument labu bez řádku
tady neprojde commitem. Stav: ✅ používá se · 📦 **starší a neprověřený podklad** · ❓ nezařazené.
**Jak s 📦** (H86): nic z něj nebrat naslepo. Každý kus napřed ověřit proti kartě a popisu runy; co projde, přepsat do karty; starý dokument pak hned do
`docs/archive/v4/`, aby se nepletl do cesty. Rozcestník ani karty na archiv neodkazují (hlídá stroj).

| část | kde | co v tom je | stav |
|---|---|---|---|
| přestavba na kostru celého Rúnara | [plán](../2026-12-15-kostra-runara/README.md) | proč (měření), cílová stavba, kroky K0–K11 nočního běhu 2026-12-15 | ✅ |
| kruh | [kruh-rozbor.md](kruh-rozbor.md) | ownerovy zprávy O1–O9 proti kostře, souboj sil, „o krok dál“, **kontrola celého kruhu (oddíl 18)** | ✅ |
| **celý řetěz od runy dne po Lucernu 2** | [retezec-gemini.md](retezec-gemini.md) | řetěz z 2026-12-10 a 11 (co platí, je v kartách), chyby a opravy, ukázky Gebo a Kenaz, opěrný bod, vzorce, posun, mapa 68 sfér | ✅ |
| Zrcadlo a Lucerna | [zrcadlo-lucerna.md](zrcadlo-lucerna.md) | úkol, vzor, co řekl owner a co jen Gemini, ukázka na S2 | 📦 starší krok, platí jen co je v řetězu |
| co z výkladu chceme dostat | [zrcadleni-psychologie.md](zrcadleni-psychologie.md) | psychologie zrcadlení (Gemini 2026-12-09): roviny odrazu, tři vrstvy hloubky, hranice proti manipulaci; názor ke každému návrhu | 📦 rešerše v oddílu 7 a 9 platí, zbytek nahradil řetěz |
| deník a týden | [souhrn týdne](../2026-11-19-souhrn-tydne/README.md) · BACKLOG „Deník runy dne“, „Souhrn týdne“ | první ukázky souhrnu, co z deníku už běží | 📦 |
| Kenaz rozebraný | [kenaz-rozbor.md](../2026-12-01-kenaz-sfery/kenaz-rozbor.md) · [kenaz-skladacka.md](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) · [kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) · [kenaz-obrazy-ze-skladacky.md](../2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md) | jádra, vrstvy, stíny a metoda · sféry a otázky · **zdroje vět, napětí každé sféry, vzor co od které věty chceme** · obrazy | ✅ zkušební runa |
| Kenaz v produkci | [README.md](../2026-12-01-kenaz-sfery/README.md) · [obrazy-navrh.json](../2026-12-01-kenaz-sfery/obrazy-navrh.json) · [sfery-data.json](../2026-12-01-kenaz-sfery/sfery-data.json) | test P22, obrazy a řízení sfér S1–S3 | ✅ |
| runa dne | [runa-dne.md](runa-dne.md) (oddíl 0 = pravidla k výběru se zdrojem) | podklad ke kartě [runa dne](kostra-v4/runa-dne.md); věty z napětí sféry pro Kenaz; starší návrhy | ✅ podklad |
| runa dne, starší lab | [lab 2026-11-14](../2026-11-14-runa-dne/README.md) | knihovna, která dnes běží v appce | 📦 |
| lidské situace | [knihovna/lidske-situace.md](knihovna/lidske-situace.md) | **archetypy situací** s oporou v popisech run; Kenaz má jednu ke každé sféře | ✅ protříděno 2026-12-06 |
| proč se člověk pozná | [proc-se-clovek-pozna.md](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md) · [zasady-pusobeni.md](zasady-pusobeni.md) | pět znaků obrazu, výzkum · jak má Rúnar působit | 📦 |
| napětí 25 run | [napeti/README.md](../2026-11-09-v2-vyklad-z-v3/napeti/README.md) · [obrazy-77-pro-gpt.md](../2026-11-09-v2-vyklad-z-v3/napeti/obrazy-77-pro-gpt.md) | mechanismus a **napětí každé runy jednou větou**, 77 obrazů | 📦 pro sféry dalších run |
| významy run | [moderni-vyznamy-25-zdroj.md](../2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md) · [zdroj-gpt-2026-11-02-az-04.md](../2026-10-23-v3-charakter/zdroj-gpt-2026-11-02-az-04.md) · [cesty-25-run-v2.md](../2026-11-23-kostra-cteni/cesty-25-run-v2.md) · [inventura-aspekty-sfery.md](inventura-aspekty-sfery.md) | dnešní významy a stíny · výklady s otázkou · cesty · stránky run v bance v2 | 📦 |
| kontrola sfér | [2026-12-08-sfery-kontrola](../2026-12-08-sfery-kontrola/README.md) | sféry proti původním rozhovorům: počet, jména, kdo vybírá; proč osm a jak ke třem · [kenaz-tri-sfery.md](../2026-12-08-sfery-kontrola/kenaz-tri-sfery.md): napětí, runa dne, nálezy k Zrcadlu | ✅ sféry, 🔶 znění |
| sféry a vrstvy | [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json) | Hagalaz, Isa, Raidho, Gebo, **Kenaz** (6 sil, 7 sfér), Jera a Othila (jedna sféra) | 🔶 |
| obraz | [system-obrazu.md](system-obrazu.md) · `docs/postup-obraz.md` · [pruchod-chata.md](pruchod-chata.md) | jak vzniká · pravidla věty · jeden obraz celou cestou | ✅ |
| obrazy a známky | [knihovna/README.md](knihovna/README.md) · [obrazy-navrh.json](knihovna/obrazy-navrh.json) · [obrazy.json](knihovna/obrazy.json) · [pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json) · [prehled.md](knihovna/prehled.md) · [navrh-prepracovani.md](knihovna/navrh-prepracovani.md) · [vety-zkouska.json](knihovna/vety-zkouska.json) (slepé čtení vět děje v appce) | návrhy, banka se známkami, co owner pochválil; odmítnuté ve `stare/` | ✅ |
| co owner na obrazech chválí | [krok43-obrazy-dnesni-doba.md](../2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md) · [rozbor-pochvalenych-cteni.md](../2026-11-09-v2-vyklad-z-v3/napeti/rozbor-pochvalenych-cteni.md) · [cil-a-vzory.md](../2026-10-23-v3-charakter/cil-a-vzory.md) · [pravdivost obrazů](../2026-12-02-pravdivost-obrazu/README.md) | dnešní doba, pochválená čtení, vzorové věty, co v bance není pravda | 📦 |
| věty 2–4 | [pokracovani-obrazu.md](pokracovani-obrazu.md) | jeden obraz, víc pokračování | 📦 k testu |
| emoce | [emoce.md](emoce.md) · [emoce-ve-cteni-resers.md](emoce-ve-cteni-resers.md) | sada emocí, kam ve výkladu dosedají | 📦 až po čtení bez emocí |
| jak se chová model | [pro-gpt-gemini.md](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) ([README](../2026-11-27-jak-model-pracuje/README.md)) · [co-pridava-model.md](co-pridava-model.md) · [rozklad čtení](../2026-12-04-rozklad-ca12831e/README.md) · [rozbor hlášení](../2026-12-01-rozbor-hlaseni/README.md) | co dělá se vstupem, co přidává sám, druhy vad | ✅ |
| zákazy | [audit zákazů](../2026-12-05-zakazy-audit/README.md) | co Rúnarovi brání mluvit líp | ✅ otevřené 42 |
| testy | [plan-testu.md](plan-testu.md) · oddíl 7 · [test-zameny/](test-zameny/README.md) | pořadí a co který rozhodne | ✅ |
| v2 × V4 | [v4-v2-mapa.md](v4-v2-mapa.md) · [v2-v4-rozbor.md](v2-v4-rozbor.md) | co už máme ve v2 pod jiným jménem | 📦 pro přechod do kódu |
| výklady | [lab výkladů](../2026-12-06-vyklady-myslenka/README.md) | oddíl 0: pořadí zkoušek; oddíly 1–16 historie (závěry a ✦ ve v2, druhy výkladu, návrh G — ⛔ proti H103) | ✅ oddíl 0, 📦 zbytek |
| slepý čtenář a agenti-soudci | `docs/slepy-ctenar.md` · `docs/postup-agenti.md` | pevný pokyn a vzory pro slepé čtení vět V4 · jak agenta-soudce postavit a vyzkoušet (CODE-read) | ✅ |
| strom života ve V4 | `docs/strom/kostra-strom.md` | kostra stromu (CODE-tree): co ze stromu přežije přechod na V4, čím krmit osy | 🔶 návrh CODE-tree |
| stavba kostry | [kostra-stavba-navrh.md](kostra-stavba-navrh.md) | proč je kostra rozcestník a karty, rešerše, kritika Gemini, varianty | ✅ provedeno 2026-12-13 |
| encyklopedie run | hesla `docs/runy/tiwaz.md` a `docs/runy/isa.md` · postup `docs/postup-zivotni-runa.md` · [pracovní list životní runy](../2026-12-14-encyklopedie-run/zivotni-runa.md) (historie práce, zamítnuté pokusy) · [lab encyklopedie](../2026-12-14-encyklopedie-run/README.md) · [starší návrh](../2026-12-14-encyklopedie-run/navrh-encyklopedie.md) · [předání](../2026-12-14-encyklopedie-run/PREDANI.md) · [runové básně IS](../2026-12-14-encyklopedie-run/runove-basne-is.md) | heslo: co o runě platí · postup: jak heslo a texty vznikají · list: jak se k tomu došlo · lab, starší návrh, předání a básně: podklady z 2026-12-14, které heslo a postup nahradily (návrh hesla A–N, „Sestup do runy“, tři varianty cesty) | ✅ heslo a postup · 📦 ostatní |
| rozhovory s Gemini a GPT | [konzultace/README.md](konzultace/README.md) | rejstřík: téma a kde je zpracované | ✅ |
| zrušené a překonané | `docs/archive/v4/` | tichý předpoklad · runa dne oddíly 2–9 · 25 vět runy dne · text pro GPT a Gemini z 2026-11-27 | ❌ nebrat |
| původ pravidel | [kostra-v4-historie.md](kostra-v4-historie.md) · [kostra-v4-zdroje.json](kostra-v4-zdroje.json) · [owner-slova-gemini.json](konzultace/owner-slova-gemini.json) · [README.md](README.md) | ownerova slova doslova, typ a ověření · vstup do složky | ✅ |

**❓ Nezařazené — projít, až se dělá ta část** (nic se nemaže):
| co | proč visí | kdy projít |
|---|---|---|
| kroky 1–47 labu V3 ([v3-k-ledu.md](../2026-10-23-v3-charakter/v3-k-ledu.md)) | pro V4 je vytažené jen to, co je v mapě výš; druhá strana runy (kroky 39–41) a poloha čtenáře (krok 44) patří k větám 2–4 | před testem vět 2–4 |
| lab v2 z V3 ([README](../2026-11-09-v2-vyklad-z-v3/README.md)), výměna prostředí v obraze ([obrazy-jadro-a-prostredi.md](../2026-11-09-v2-vyklad-z-v3/obrazy-jadro-a-prostredi.md)) | jádro obrazu zůstane, mění se místo; owner 2026-12-07 přidal výměnu jednoho prvku (system-obrazu.md oddíl 9) | až budou obrazy Kenazu schválené |
