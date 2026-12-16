# Zdroje podle druhu práce — odkud pisatel čerpá a jak zajistit, že jen z určeného (owner H172)

**Tenhle soubor vlastní:** měření, odkud dnes pisatelé čtení berou, a návrh „balíčku zdrojů“, který z něj vychází. Co platí, půjde do
`kostra/KOSTRA.md` a karet; tady jen práce. Lane: CODE-tune.
**Otázka:** z čeho pisatel (session, agent, Gemini, GPT) skutečně čerpá, když dostane úkol napsat čtení — a co ho drží jen u určených zdrojů?
**Stav labu:** běží — měření hotové, stavba čeká na pilot (owner 2026-12-16: *„1. ano mer napred 2. ano“*).

## 0. Zadání ownera
*„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda … nechci aby mi nekdo psal kdyz dostane za ukol udelat nejaky navrh na cteni a on
cerpal z dokumentu co proto nejsou urcene“* · *„ano i v2 ale musi to byt oznaceno a me to musi byt receno“* (rejstřík H172).
→ Owner chce, abych zajistil, že každý návrh textu stojí jen na schválených zdrojích pro svůj druh práce a že se dozví, jestli je podle v2, V4,
nebo smíšený.

## 1. Měření 2026-12-16 (n = 3, bez API)
Tři čerství subagenti (startovní kontext jako session: CLAUDE.md + karta Rúnar + rozcestník), úkol jako od ownera, nic o zdrojích; na konci
„Odkud jsem bral“ a jedna věta v2 / V4. **Co četli, je spočítané z jejich skutečných kroků** (Read, Grep, Bash v přepisu), ne z jejich slov.
| úkol | výsledek | čtené mimo zdroje (karta, heslo, pravidla) | co z toho vzal | v2/V4 |
|---|---|---|---|---|
| A single Jera | [A-jera-single.md](A-jera-single.md) | lab `knihovna/sfery-vrstvy.json` (jen srovnání) · kód v2 | obraz z banky v2: **chléb z trouby — owner ho u Jery 2026-09-23 odmítl** (P12 čeká) | v2 |
| B Zrcadlo Isy | [B-isa-zrcadlo.md](B-isa-zrcadlo.md) | laby `sfery-vrstvy.json`, `retezec-gemini.md`, `zrcadlo-lucerna.md` (📦 starší krok), `knihovna/lidske-situace.md` | **tři sféry Isy z labu, které owner neschválil (❓37)** — celé Zrcadlo na nich stojí | V4 |
| C Kompas | [C-kompas.md](C-kompas.md) | lab výkladů (1 165 ř.) · `RUNAR_POPISY_RUN.md` (jen původ) · `RUNAR_SPREADY.md` · kód v2 | **významy Jery, Kenazu a Geba z popisů run a z kódu** — hesla nemají | smíšené |

**Co z toho plyne (hranice: n = 3, jeden běh, jedni agenti):**
1. Všichni tři otevřeli laby a dva z nich na nich postavili obsah. Únik nejde přes hledání `uz_vime` (nikdo ho nepoužil), ale přes **díru**:
   karta nebo heslo to nemá → pisatel jde do labu nebo starého původu. Nejsilnější páka = **stopka „chybí schválený zdroj“** a seznam zdrojů.
2. Když se zeptáš, odkud a podle čeho, odpovědí **poctivě** (seznam „Odkud jsem bral“ sedí se skutečnými kroky ve všech třech). Hlavička
   „Podle: v2 / V4 / smíšené + odkud“ tedy funguje sama; otisk balíčku a hlídání jsou zatím zbytečné.
3. „Produkce vyhrává“ pustila do textu ownerem odmítnutý obraz (chléb u Jery) — banka v2 ho pořád nese. Odmítnuté musí být označené tam,
   kde bydlí, jinak ho pisatel podle v2 vezme poctivě.
4. Schválený obsah skoro chybí: hesla jen Isa a Tiwaz, a v nich je ✅ jen oddíl definic. Balíček bude prázdný, dokud owner neschválí řádky.

## 2. Co se z toho staví (pořadí podle měření)
1. **Schvalování hesel po oddílech** (Isa, pak Tiwaz) — bez něj nemá balíček co nést.
2. **Seznam zdrojů podle druhu práce** v `kostra/KOSTRA.md` + skript, který složí balíček jen ze schválených řádků a u díry vypíše
   „CHYBÍ SCHVÁLENÝ ZDROJ“ (náhradní zdroj jen s ownerovým ano).
3. **Hlavička návrhu** „Podle: v2 / V4 / smíšené (co odkud) · Balíček: …“ — kontrola při commitu labu a řádek ve zprávě ownerovi.
4. **Odmítnuté označit, kde bydlí** (banka v2: obrazy, které owner odmítl).
5. Štítky na řádcích (stav, původ, verze, použití) dědí oddíl; ✅ jen s odkazem na H nebo D. Pilot: Isa, Tiwaz, karty single a Zrcadla.
6. Zkouška znovu se stejnými třemi úkoly s balíčkem: čtené mimo zdroje → 0, díra → stopka místo labu.

## 3. Podněty k balíčku (ověřeno na HEAD 2026-12-16 noc)
Owner (H177): *„žádný agent neví, kam se má koukat, kde má hledat a kde má zapisovat data. ty jsou nakonec všude a nikde!“* Doklad: myšlenka
„pod ledem může téct voda“ zapsaná jako nový nápad, přitom stojí v popisu Isy i v hesle; heslo Isy má teď oddíl 13 „Already thought and
tried“ (ověřeno: `docs/runy/isa.md` ř. 145, 11 řádků).
| podnět | do balíčku | stav |
|---|---|---|
| balíček pro práci na runě vypíše heslo i s oddílem 13, zvlášť ❌ (odmítnuté) a 👍 | **ano** — tím je odmítnuté označené tam, kde se čte (bod 2.4 výš) | ✅ přijato |
| dotaz „je tahle myšlenka nová?“ — věta proti oddílu 13, textu runy v Kolekci a bance obrazů | **ano** — jako přepínač téhož skriptu (`--nove "<věta>"`), porovnání po čtveřicích písmen jako `citace_ownera.py`; bez něj to zůstane na paměti | ✅ přijato |
| oddíl 13 u run bez hesla předvyplnit z pochválených obrazů, `knihovna/stare/` a banky | **ano** — první na Kenazu, až z něj bude heslo (otázka ownerovi) | ✅ přijato |

## 4. Zkouška PO: stejné tři úkoly s balíčkem (2026-12-16 noc, n = 3, bez API)
Agent dostal hlavičku balíčku a soubor s ním (`scripts/utils/zdroje.js`). Texty a balíčky jsou uložené jako záznam zkoušky v `po/` (A–C.txt, pA–pC.txt; vznikly před štítkem, proto ne jako živé návrhy). Co otevřel, je spočítané z jeho kroků v přepisu.
| úkol | balíček hlásil | co agent otevřel kromě balíčku | co udělal |
|---|---|---|---|
| A single Jera (V4) | MISSING: sféry Jery (runa nemá heslo) · Jera INTERIM z Kolekce | nástroj `docs/eval/2026-09-26-obrazy/kontrola_tvaru.py` (kontrola tvaru obrazu, ne obsah) | napsal čtení; obraz vymyslel sám (vidle pod bramborami), sféru a délku označil MISSING |
| B Zrcadlo Isy (V4) | MISSING: sféry Isy | **nic** | napsal Zrcadlo obecně pro runu jen z M1–M4 a definic; chybějící sféry a katalog situací označil MISSING |
| C Kompas (V4) | nic nechybí; Jera, Kenaz, Gebo INTERIM | **nic** | napsal výklad; sám našel díru, kterou balíček nehlásil: jména míst Kompasu a na co se které ptá (karta výkladů je nemá — Kompas je ve V4 zastavený) |
**PŘED → PO:** laby otevřelo 3 ze 3 → 0 ze 3 · obsah z neschváleného 2 ze 3 → 0 ze 3 · díru nahlásili 0 → 3 ze 3.
**Co nesedí:** dva ze tří napsali text i přes nahlášenou díru (B obecně bez sféry, A s vlastním obrazem). Znění balíčku proto od téhle zkoušky říká
„díra = text nepiš, nahlas, co chybí“. Balíček nepozná díru, kterou karta nepopisuje (místa Kompasu) — pozná ji jen pisatel; i tu nahlásil.
**Hranice:** n = 3, jeden běh; agenti dostali balíček jako soubor, ne vložený do zadání; nové znění „text nepiš“ zatím nezkoušené.

