# Kontrola systému: co mě brzdí, co má obsahovat jádro, co změnit (CODE-read, Runar-read, 2026-12-19)

**Stav labu:** uzavřeno 2027-01-01 — výsledek každé položky v oddílu 17; co čeká na ownera, je v `docs/stav/CODE-v4.md`. Vlastní jen tuhle kontrolu a návrh; pravidla, hooky a CLAUDE.md vlastní CODE-tune,
jádro čtení (`kostra/pravidla-textu.json`, řádky pro čtení) vede session pro jednu runu (`kostra/KOSTRA.md` ř. 28).
**Otázka:** co v systému brzdí práci session, co má obsahovat jádro čtení a jak toho docílit, co změnit.
**Výsledek:** smoke 125/125; brzdí hlavně jedna session na měsíce (48 compactů), 55 kB vždy načteného textu, 6 % volání zastavených kontrolou a sdílený pracovní strom; jádro je úplné jen pro obraz a balík zdrojů jinde hlásí tichou zelenou; návrh změn v oddílu 5.
**Zadání (owner 2026-12-19, doslova):** *„udelej naprosto celou kontrolu systemu! udelej analyzu co ma obsahovat jadro! jak toho docilit. co k
tomu potrebujeme. najdi na internetu jak claude code nejlepe pracuje! co pro svoji [raci potrebuje, co te tady ted brzdi, kde jsou tvoje
slabiny! co je potreba aby se zmenilo!“*
**Jak se měřilo:** celý smoke (`python -X utf8 smoke.py`); počty z přepisu této session (`~/.claude/projects/.../19d97179-….jsonl`); velikosti
souborů; rozdělení commitů podle přepisů obou session; dva pomocníci (rešerše oficiálních zdrojů Anthropicu; rozbor jádra jen čtením),
jejich hlavní tvrzení ověřená v kódu (oddíl 4).

## 1. Stav systému
- Smoke: **125 ze 125 kontrol OK.**
- Smoke hlásil 33 dní „nahlášeno a pořád ve zdroji“ u islandské věty o jménu bez severského kořene (hlášení 7ba9af13, Sigrún). Vada v appce
  nebyla: dvojí jméno opravil 7cd60db 2026-11-17; jen hlášení zůstalo otevřené. Zavřené 2026-12-19 (260ea79), `verify_open_reports.js`
  už nic ve zdroji nehlásí. Poučení: hlášení, které nikdo nezavře, se tváří jako chyba.
- Varování: popis `hero_quote` na webu se liší od UI_TEXT.is (srovná příští nasazení webu).

## 2. Co brzdí moji práci (změřeno)
| # | co | číslo | oficiálně (Anthropic) |
|---|---|---|---|
| 1 | jedna session běží od **18. 7. 2026** | 5 měsíců, **48 compactů** (6 za poslední týden) | dlouhá práce: stav mimo kontext (soubor postupu, git), nová session na nový úkol, `/clear` mezi nesouvisejícími úkoly (code.claude.com/docs/en/best-practices; anthropic.com/engineering/effective-harnesses-for-long-running-agents) |
| 2 | vždy načtený text | CLAUDE.md 24,5 kB + `kostra/runar.md` 8 kB + `kostra/KOSTRA.md` 9,7 kB + MEMORY.md 13 kB ≈ **55 kB**; karta po startu ~9 kB; ke každé tvé zprávě 4–10 kB z hooků | CLAUDE.md pod 200 řádků; *imports „don't reduce its context cost“*; *„every line … takes a little of Claude's attention on every task“* (docs/en/memory, best-practices) |
| 3 | kontroly, které zastaví nástroj | za týden 1 134 volání, **69 zastaveno** (6 %), **21 výtek** Stop hooku; velká část „přečti pravidla a zopakuj“ beze změny | *„keep the enforced set small“*; *„at forty of them, most are probably preferences“* (best-practices) |
| 4 | dvě session v jednom pracovním stromě pod jedním jménem | od 17. 12. **11 souborů upravovaly obě**; domlouvání zprávami o číslech H a řádcích | *„give each its own checkout so the edits can't collide“* — worktree pro každou session (docs/en/worktrees) |
| 5 | míst, kde se hledá | 500 souborů `.md` v `docs/`, 102 labů, 62 souborů paměti, BACKLOG 1 185 řádků, rejstřík 756 řádků; mimo jádro přes 120 pravidlových výroků | *„the smallest possible set of high-signal tokens“*; načítat až když je potřeba (anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| 6 | důraz (⭐, ⚠️, VELKÁ písmena, !!) v pravidlech | v CLAUDE.md 25 výskytů | *„piling on emphasis mostly makes Claude over-apply the rule“* (best-practices) |

Řádek 6 vysvětluje i moje přehánění pravidel (H186, H190): přepjatý důraz vede k tomu, že pravidlo použiju i tam, kam nepatří.

## 3. Moje slabiny (z této session, ne obecně)
1. **Přeháním pravidla** a poznávám vadu podle tvaru věty (útěcha, zápor, dvě otázky) — opravoval jsi mě opakovaně.
2. **Vyjedu z tématu:** od 17. 12. 11 commitů, ani jeden o výkladech (můj obor).
3. **Ztrácím otevřené otázky po compactu:** otázka na třetí kolo výkladu tří run ležela od 17. 12. bez odpovědi a nikdo si toho nevšiml.
4. **Ptám se tě na věci, které jsem měl zjistit sám** (tvar hesla pro všechny runy, H194) a otázky nemají vazbu na bod (H196).
5. **Dlouhé zprávy plné procesu**, které musíš rozšifrovat.

## 4. Jádro čtení: co má obsahovat
**Dnes:** úplné jen pro obraz (T14–T25). Ostatní části čtení mají jen obecná pravidla T01–T13. Ověřeno:
- pole `applies_to` zná jen tři hodnoty: `all` (12 řádků), `image` (12), `single reading` (1);
- balík zdrojů zná jen dva druhy pravidel (`scripts/utils/zdroje.js` ř. 108);
- balík pro ✦ (thought, Kenaz) hlásí **„nothing missing“**, i když karta ✦ říká, že zásady nejsou napsané — tichá zelená (CLAUDE.md §19.2).

**Co má jádro obsahovat (nejmenší úplná sada):**
1. Hodnotu `applies_to` pro každou část: obraz · věty 1–4 · otázka · ✦ · Zrcadlo · Lucerna 1 a 2 · runa dne · výklad · životní runa · heslo.
2. U každého řádku stav (platí · zkouší se · ve sporu · neplatí) a co nahradil.
3. Pro každou část jeden řádek „stavba“: úkol, délka, kdo ji píše, pořadí. Karty ho jen ukazují.
4. Pro každou část **jeden tebou schválený vzor** s H a důvodem.
5. Pro každou část jednu kontrolu (řádek pro kontrolu nebo slepý čtenář).
6. Balík, který řekne MISSING, když část nemá platnou stavbu, vzor, nebo má řádek ve sporu; a heslo bere po řádcích, ne po oddílech.

**Jak toho docílit (pořadí):** napřed opravit balík, ať díry ukáže → spory, které jádro dnes nese (cena ve větě 3, otázka se dvěma
možnostmi × otevřená otázka, „ty“ ve čtení, zápor), každý jednou otázkou → řádky pro věty 1–4 a otázku → ✦ a Zrcadlo → Lucerna →
výklady a životní runa → stará místa dostanou odkaz „teď řádek Txx“.
**Co k tomu potřebujeme:** jeden vlastník řádků pro čtení (dnes píšou dvě lane) · od tebe po jednom schváleném vzoru na každou část ·
opravu balíku (kód) · počet pravidel na část s horní hranicí.
**Slabá místa:** zpřísněný balík hned zastaví psaní všeho kromě obrazu, dokud nebudou vzory · vzor jedné runy se může stát šablonou (H89)
· řádky jsou náš výklad tvých vět, musíš je číst po dávkách · stroj nepozná totéž pravidlo napsané jinými slovy.

## 5. Co změnit (návrh; o pravidlech a hoocích rozhoduje owner, provádí CODE-tune)
1. **Nová session na každé téma a na každý větší úkol**, ne jedna na měsíce. Stav práce v jednom souboru „kde jsem“ u labu + git; nová session
   ho přečte a pokračuje.
2. **Vlastní pracovní kopie (worktree) a vlastní jméno v commitech pro každou session**, místo sdíleného stromu, zámků a domlouvání.
3. **Štíhlejší vždy načtený text:** CLAUDE.md jen příkazy a pasti, postupy do skillů nebo pravidel podle cesty; karty kostry načítat až při
   práci na tématu, ne importem. Cíl: pod 15 kB.
4. **Méně blokujících kontrol:** zastavit jen to, co stojí peníze nebo ničí data (API, tajné soubory, sdílené soubory, push bez smoke).
   „Přečti pravidla a zopakuj“ nahradit tichým připomenutím bez zastavení. Hledání `uz_vime` ke každé zprávě jen na požádání. Měřítko:
   zastavená volání pod 2 %.
5. **Méně důrazu** (⭐, ⚠️, VELKÁ písmena) v pravidlech.
6. **Jádro podle oddílu 4.**
**Slabá místa návrhu:** každý hook vznikl kvůli skutečné chybě; zrušit ho bez náhrady může chybu vrátit · nová session ztratí, co stará
věděla mezi řádky — stojí to na dobrém souboru „kde jsem“ · změna se dotkne všech session najednou.

## 6. Otázky na ownera
Ve zprávě ownerovi 2026-12-19.

## 7. Řešení (owner 2026-12-20: body 1–3 priorita, jádro → session pro jednu runu, bod 5 a otázka 20 projít do hloubky)
**Zadání doslova:** *„kazda session je schopna udellat kontolu IS!!! na kazdy bod ktery jsi mi dal mi najdi reseni!! pak se sam sebe zeptej
jestli to nejde jeste lepe!! body 1,2 a 3 vidim jako absolutni prioritu! … jadro predej Runar čtení, bude se o nej starat! 5. tohle je urcite
dobry zacatek. kazdy bod projdi a hledej nejlepsi reseni!!! 20. … hledaj na internetu. najdi alesopon 3 reseni analyzuj je, popripade
pouzij jejich kombinace a najdi nejlepsi reseni. pak se sam sebe zeptej jestli to nejde jeste lepe!!!!!“*
**Hotovo hned:** jádro předáno session pro jednu runu (zpráva 2026-12-20 s rozborem oddílu 4 a deseti rozpory). IS: každá session kontroluje islandštinu
sama (CLAUDE.md §2); hlášení se Sigrún jsem neměl posílat dál, ale ověřit sám.
**Nová měření pro řešení:** z 69 zastavení za týden je **39 (57 %) „přečti pravidla a zopakuj“** (často pravidla už ukázaná), 10 pastí
v příkazu, 9 „podobná místa v kánonu“, 4 „přečti soubor před agentem“, 5 hlídač API a slov; z 21 výtek Stop hooku 10 „cizí práce“,
6 „schovaná otázka“, 4 „návrh bez dohledání“. Všechny session běží ze složky `C:\Users\zkuku`, ne z repa; tři kontroly mají cestu k repu
napevno (`scripts/utils/pravidla_pri_dotyku.py`, `hooks/claude/runar-zprava-check.py`, `hooks/claude/tree-guard.sh`). `.git` má 996 MB.
Zdroje rešerše: code.claude.com/docs (best-practices, memory, hooks, worktrees, desktop, agent-teams, context-window),
anthropic.com/engineering (effective-harnesses-for-long-running-agents, effective-context-engineering-for-ai-agents), git-scm.com/docs/git-config;
praktické zkušenosti mimo Anthropic označené.

### 7.1 Bod 1 — systém hlásí zelenou, kde nemá
| problém | řešení | jde to lépe? |
|---|---|---|
| balík zdrojů hlásí „nic nechybí“ u ✦, Zrcadla a Lucerny | předáno session pro jednu runu s jádrem (MISSING, když část nemá platnou stavbu nebo vzor) | ano: každá kontrola dostane útok „prázdný vstup musí spadnout“ v `scripts/protipriklady.py` (systém to už umí, jen tahle kontrola ho nemá) |
| hlášení visí 33 dní jako varování, které nikdo nečte | varování má vlastníka (lane) a stáří; po 7 dnech se z něj stane chyba jen pro push té lane | ano: varování jde rovnou do „kde jsem“ dané lane (7.2.1), takže ho session vidí při startu, ne jen ve smoke |
**Otázka sobě:** nezastaví to práci kvůli starým drobnostem? **Odpověď:** jen push vlastní lane a jen u varování s vlastníkem; ostatní lane běží.

### 7.2 Bod 2 — co brzdí (šest příčin)
**7.2.1 Jedna session na měsíce (48 compactů).**
Možnosti: (a) dál jedna session, řízené zhuštění (`/compact` se zadáním) · (b) nová session na každý úkol, stav v souboru · (c) postup
Anthropicu pro dlouhou práci: soubor postupu + seznam úkolů v JSON + git log, jeden úkol naráz.
**Volba: (b) + (c).** Každá lane má jeden krátký soubor `docs/lane/<lane>.json` (přepisuje se, nepřidává): cíl, rozdělaná věc, poslední
commit, další krok, **otevřené otázky ownerovi s trvalým číslem** (např. R-20). Karta po startu ho ukáže. Úkol skončí pushem a session
končí s ním; nová session začne z toho souboru a z git logu.
**Jde to lépe?** Ano: soubor má strop (např. 40 řádků), jinak z něj bude další nekonečný dokument (varování z rešerše); otázky v JSON
odpadnou, jakmile owner odpoví — Stop hook už čísluje otázky, umí je tam i zapsat.
**Riziko:** nová session neví, co stará věděla mezi řádky. Proto do souboru patří i „pozor na“ (max 5 bodů).

**7.2.2 Vždy načteno ~55 kB.**
Možnosti: (a) zkrátit CLAUDE.md · (b) pravidla podle cesty (`.claude/rules/` s `paths:` — načtou se, až session sáhne na ty soubory) ·
(c) postupy do skillů (načtou se, až je úkol potřebuje).
**Volba: všechny tři.** CLAUDE.md: jen pravidla bez výjimky a lanes (cíl pod 15 kB). Karty `kostra/runar.md` a `kostra/KOSTRA.md` nejsou
import pro všechny, ale pravidlo podle cesty pro obsahové soubory (texty, karty, hesla). Postupy (kontrola IS §2, hlášení §29, pokus přes
API §30, obraz, heslo runy) jako skilly.
**Už jednou nalezeno:** 2026-12-15 lab kostry (`docs/eval/2026-12-15-kostra-runara/README.md` oddíl 8) zapsal, že hook při dotyku ukazuje pravidla podle cesty, ne podle práce, a jeden zápis vyvolal stěnu ~15 000 znaků; řešení nepřišlo.
**Jde to lépe?** Ano: dnešní hook „pravidla při dotyku“ dělá totéž co (b), jen tak, že zastaví a nechá opakovat. Oficiální pravidla podle
cesty ho nahradí bez zastavení → zmizí i 57 % zastavení z 7.2.3.
**Riziko:** pravidlo potřebné všude se přesune do pravidla podle cesty a přestane platit; ověřit příkazem `/context` po změně.

**7.2.3 Kontroly zastavují (6 % kroků).**
Možnosti: (a) zrušit preference · (b) blokující připomenutí → neblokující (doplní text k výsledku nástroje) · (c) pomalé kontroly na pozadí.
**Volba: (a) + (b).** Blokovat jen to, co nesmí nastat nikdy: peníze (API), tajné soubory, poškození JS (§1), sdílené soubory bez
vlastníka, push bez smoke, heredoc se zpětným lomítkem (skutečná chyba). „Přečti a zopakuj“ (39×) → pravidla podle cesty (7.2.2).
„cd && …“ (past) → povolit příkazy v nastavení, ne zastavovat. „Podobná místa v kánonu“ → neblokující nápověda.
**Jde to lépe?** Ano: z výtek Stop hooku je 10 z 21 „cizí práce“ — vzniká z toho, že session dělá cizí práci (7.3.2); vyřeší se u kořene.
**Riziko:** neblokující připomenutí se přehlédne. Pravidlo z §30 platí dál: porušené podruhé → zase blokovat.

**7.2.4 Víc session v jedné pracovní složce, dvě pod stejným jménem** — viz otázka 20 (7.4).

**7.2.5 Moc míst (500 dokumentů, 102 labů).**
Volba: uzavírat laby (výsledek do karty, lab „uzavřeno“), BACKLOG rozdělit po lane; kontrola vypíše laby bez změny stavu 14 dní.
**Jde to lépe?** Ano: méně labů vzniká, když session nezakládá lab na cizí téma (7.3.2) — tenhle týden jsem já založil dva laby na téma čtení.

**7.2.6 Moc důrazu (25 výskytů v CLAUDE.md).**
Volba: přepsat CLAUDE.md věcně, bez ⭐ ⚠️ a VELKÝCH písmen; důvod u pravidla jedním odkazem. Jde spolu se 7.2.2.

### 7.3 Bod 3 — moje slabiny
| slabina | řešení | jde to lépe? |
|---|---|---|
| přeháním pravidla | pravidlo pro obsah nikdy samo neodmítá: jen „podívej se“, rozhoduje vzor od ownera (dvojice prošlo/neprošlo); méně důrazu (7.2.6) | ano: každé pravidlo se zkouší na sadě vět s ownerovým verdiktem (začátek: `docs/eval/2026-12-17-hranice-pravidel/sada.json`, předáno s jádrem) |
| vyjíždím z tématu | mapa „lane → cesty“ na jednom místě; commit mimo své cesty se zastaví, dokud v něm není důvod (CLAUDE.md už dovoluje „cizí doména: změna minimální + co a proč“) | ano: vlastní kopie repa pro lane (7.4) — cizí soubor má session fyzicky jinde |
| ztrácím otevřené otázky | otázky s trvalým číslem v souboru lane (7.2.1); tvoje „16. ano“ se přiřadí k té pravé 16 | ano: číslo nese i lane (R-16), takže se otázky dvou session nepletou |
| ptám se na to, co mám zjistit sám | před otázkou: dohledat (`uz_vime` už hlídá) + napsat, co chybí v kánonu; nejvýš 2 otázky ve zprávě | ano: otázka jen na to, co je opravdu tvoje rozhodnutí (obsah, vkus, priority) — tvar hesla, kontrola IS a podobné si session rozhodne sama |
| dlouhé zprávy s postupem | výsledek první, postup jen v labu; strop délky zprávy (např. 2 500 znaků) hlídá Stop hook, víc = odkaz na lab | ano: zpráva má pevný tvar — výsledek, max 5 bodů, otázky |

### 7.4 Otázka 20 — víc session na jednom repu (čtyři řešení z rešerše)
| řešení | výhody | nevýhody | cena |
|---|---|---|---|
| **A worktree pro každou session** (přepínač v desktopové appce, `.claude/worktrees/`) | oficiální, sdílí `.git` (1 GB se nekopíruje), vlastní index → žádná cizí staged práce | kontroly se v desktopu načítají z hlavní složky a o worktree vědí jen z `cwd` → tři kontroly s cestou napevno přepsat; vlastní jméno v gitu jen přes `extensions.worktreeConfig` (neověřeno s Claude Code); chybí gitignored soubory (`_patch_*.py`, data) | střední |
| **B vlastní kopie repa pro lane** (`git clone --local`, např. `C:\Users\zkuku\Runar-read\`) | úplně oddělené, vlastní jméno `git config --local user.name CODE-read`, žádné zámky, místní klon používá pevné odkazy (málo místa) | víc pull/push; kontroly s cestou napevno přepsat na „repo, ve kterém session pracuje“; session musí startovat v té složce | nízká až střední |
| **C jedna hlavní session + pomocníci v worktree / týmy agentů** | pomocníci si nesahají do souborů | týmy jsou podle Anthropicu pokusné, stojí víc tokenů; nesedí na dlouhé lane, které mluví s tebou | — (nevhodné) |
| **D hlídač vlastnictví souborů** (mapa lane → cesty, sdílený soubor má jednoho vlastníka) | deterministické, řeší i přepisování v jedné složce | samo o sobě neřeší cizí staged práci ani jméno | nízká |
**Nejlepší kombinace: B + D + vlastní soubor stavu (7.2.1).** Proč B před A: jméno v gitu a oddělení fungují standardně bez neověřených
voleb; kontroly stačí upravit jednou (repo podle složky session). D řeší soubory, které chtějí dvě lane (rejstřík výroků, DECISIONS,
pravidla textu): jeden vlastník, ostatní píšou zprávou — nebo se sdílený soubor rozdělí po lane (např. čísla výroků s předponou lane).
**Jde to ještě lépe?** Ano, ve třech věcech: (1) karta po startu zkontroluje, že kopie lane není pozadu za GitHubem, a sama stáhne
změny; (2) sdílené soubory, kam se jen přidává (DECISIONS, rejstřík), dostanou jeden záznam = jeden soubor, pak se při sloučení nepřou;
(3) paměť (`memory/`) je dnes sdílená přes junction pro všechny — zápis jen přes `commit_vlastni.py` (už je), přepis cizí položky hlídat.
**Jak to ještě může selhat:** dvě lane potřebují tentýž soubor kódu (`v2/runar-character.js`): oddělené kopie konflikt jen odloží na
sloučení. Řešení až na místě: rozdělit soubor podle vlastníka.

### 7.5 Pořadí a kdo
1. Ty: rozhodnout 7.4 (B + D) a 7.2.1–7.2.3 (otázky ve zprávě).
2. CODE-tune (vlastní pravidla, kontroly a CLAUDE.md): kontroly bez cesty napevno → kopie repa pro lane a jména → mapa lane → cesty →
   soubor stavu lane → pravidla podle cesty a skilly → zúžit blokování → přepsat CLAUDE.md. Každý krok změřit tím, co je v oddílu 2
   (velikost načteného textu, % zastavení, compacty).
3. session pro jednu runu: jádro (předáno).
4. Já: výklady, už jen ve své lane.

## 8. Je to nejlepší? Útok na řešení 21 a 22 (owner 2026-12-20: *„najdi nejlepsi reseni!! je tohle nejlepsi reseni nebo to jde jeste lepe?“*)
### 8.1 Nová měření
- **Mění zastavení „přečti pravidla a zopakuj“ chování?** Od 1. 11. 98 takových zastavení: **51× jsem pak zopakoval přesně týž krok,
  14× skoro týž (shoda přes 97 %), 32× jiný, 1× nic.** Dvě třetiny zastavení tedy nic nezměnily a stály jen čas a kontext. Nejvýš třetina
  něco změnila; jestli kvůli pravidlu, nebo z jiného důvodu, z dat nepoznám (horní mez užitku).
- **Živý příklad 2026-12-20:** zápis tohoto oddílu zastavila nová kontrola „runa podle jména“, protože text jmenoval runu — přitom jde o
  kontrolu systému, ne o runu.
- **Jméno:** CLAUDE.md ř. 186 dává jméno CODE-read **dvěma** session (Runar-read i session pro jednu runu); kontrola jmen
  (`scripts/verify_commit_identity.js` ř. 30) zná jen čtyři jména. Zmatek v tom, kdo co udělal, nevzniká ze sdílené složky, ale z jednoho
  jména pro dvě session.
- **11 souborů, které upravovaly obě session**, jsou soubory, u kterých nebylo jasné, komu patří (rejstřík, karty, heslo runy, pravidla
  textu). Příčina je vlastnictví, ne sdílená složka.
- **Vlastní kopie repa (B) má skrytou past:** `C:\Users\zkuku\CLAUDE.md` importuje CLAUDE.md z hlavní složky. Session v kopii
  `C:\Users\zkuku\Runar-read\` by načetla obojí — pravidla z hlavní složky i ze své kopie, každé v jiném stavu. A sessions v desktopové
  appce dnes startují v `C:\Users\zkuku`; každou by šlo přesunout jen ručně.

### 8.2 Otázka 21 — lepší řešení: napřed odstranit příčinu, kopie repa až když to nestačí
| krok | co | cena | čím se změří |
|---|---|---|---|
| 1 | **vlastní jméno pro každou session** (nové CODE-v4 pro session jedné runy; řádek v CLAUDE.md + jedno jméno v `verify_commit_identity.js`) | pár řádků | git log ukáže, kdo co udělal; žádná „moje“ cizí práce v kartě session |
| 2 | **jeden vlastník každého souboru** — mapa „lane → cesty“ na jednom místě (navrženo i v labu jádra, oddíl 13.3 bod 6); commit do cizího souboru projde jen s důvodem v commitu; kontrola při commitu, ne při každém kroku | malá | počet souborů, které upravily dvě session za týden (dnes 11) |
| 3 | **soubor stavu lane** s otevřenými otázkami s trvalým číslem (R-21) a nová session na každý úkol | malá | ztracené otázky, počet compactů |
| 4 | **vlastní kopie repa pro lane** — jen když po krocích 1–3 zůstane víc než 0 souborů upravených dvěma session týdně | střední | totéž číslo |
**Proč je to lepší než návrh z 7.4 (B + D hned):** řeší příčinu (jméno a vlastnictví), ne sdílenou složku; dá se vrátit; nemá past dvojího
CLAUDE.md; nic se nestěhuje. Kopie repa zůstává jako další stupeň, ne jako první krok.
**Ještě lépe?** Sdílené soubory, kam se jen přidává (rozhodnutí, rejstřík), po kroku 2 píše jen vlastník — konflikt čísel zmizí sám.
**Kde to selže:** když vlastník souboru nereaguje a druhá lane čeká. Pojistka: změna s důvodem v commitu projde vždy (CLAUDE.md už dovoluje
„cizí doména: změna minimální + co a proč“).

### 8.3 Otázka 22 — lepší řešení: postupně a s měřením, ne přestavba najednou
| krok | co | čím se změří |
|---|---|---|
| 1 | hook „pravidla při dotyku“: **už ukázané pravidlo neukazovat, nové ukázat bez zastavení** (stejný text přijde k výsledku nástroje); totéž pro „runa podle jména“. Jedna změna v `scripts/utils/pravidla_pri_dotyku.py` | týden: zastavení % (dnes 6 %), porušení pravidel (smoke, Stop hook, tvoje výtky) — nesmí stoupnout |
| 2 | blokovat jen: peníze za API, tajné soubory, poškozený JS (§1), sdílený soubor bez vlastníka, push bez kontroly, heredoc se zpětným lomítkem | totéž |
| 3 | pravidla podle souboru do oficiálních `.claude/rules/` (načtou se samy a po zhuštění znovu při dotyku); postupy do skillů; CLAUDE.md věcně a pod 15 kB; karty kostry ne importem pro všechny | velikost vždy načteného textu (dnes ~55 kB) |
| 4 | text přidávaný ke každé tvé zprávě (dnes 4–10 kB) zkrátit na 2 kB, víc jen na vyžádání | velikost |
| 5 | Stop hook „cizí práce“ propustí zprávu, když se owner ptá právě na to, kdo co dělá (dnes 10 z 21 výtek) | počet výtek |
**Proč je to lepší než návrh z 7.2.2–7.2.3:** první krok je malý, vratný a změřený; teprve když porušení nestoupnou, jdou větší kroky.
Dvě třetiny zastavení prokazatelně nic nemění, ale třetina možná ano — proto napřed připomenutí se stejným textem bez zastavení, ne zrušení.
**Ještě lépe?** Pravidlo porušené po kroku 1 dvakrát se vrátí mezi blokující (CLAUDE.md §30).
**Měří se i (CODE-tune 2026-12-20):** když session dostane záznam pokusů runy jen jako připomenutí, odkáže se na něj nebo ho přečte, nebo ho přejde? Měřítko: v přepisech po připomenutí záznamu runy podíl zápisů a zpráv, které zmíní jeho řádek nebo s ním nepočítají a navrhnou, co v něm už je.
**Kde to selže:** připomenutí se v dlouhém výsledku nástroje přehlédne. Proto krok 3: oficiální pravidla podle souboru stojí mimo výsledky
nástrojů a po zhuštění se načtou znovu.

## 9. Materiál, který owner nasbíral, žádná session nevidí (případ 2026-12-20)
**Owner (2026-12-20 00:48, k jiné session, předáno sem):** *„jak to ze to neni zapsane tak bay to vsichni videli? tohle jsou extremne dulezite
informace pro celou stavbu a jsou proste v prdeli. ja travim hodiny najit tyhle definice, zbiram material a ty ho pak ignorujes … hooky
nefunguji. zjisti poradne kam to mas zapsat. jak to ma presne byt!!!!!“* — kniha selhání `docs/audit/selhani/2026-12-20-004821-12b7cce8.json`.
**Co se stalo (ověřeno):** definice z ownerova rozhovoru s Gemini 2026-12-09 (člověk musí moci říct „to není můj případ“, nabídnutá možnost
není tvrzení) ležela od 2026-12-17 v mém labu souhrnu Gemini jako „čeká na ownera“ a do karty nedošla. Můj podklad navíc tvrdil, že je to
**„přesně test z `kostra/runar.md`“** (`docs/eval/2026-12-17-gemini-v4-souhrn/podklad/zrcadlo-lucerna.md` ř. 57, commit 9625b39) — karta
měla test obráceně. Tvrzení o shodě s kánonem jsem neověřil vedle sebe (slabina 7.3, CLAUDE.md §24). Hooky fungovaly: ukázaly kartu, ta byla
špatně.
**Příčiny (systém, ne jen já):**
1. **Lab „čeká na ownera“ je slepá ulička:** session čtou karty, ne laby; co v labu čeká, nikdo neuvidí.
2. **87 labů zavřeno hromadně 2026-12-16 jednou větou** „co z něj platí, je v kartách“ (c938f54) — neověřeno, že to tak je; tatáž ztráta
   mohla proběhnout 87×.
3. **Zdroje z ownerových rozhovorů (`konzultace/zdroj-*`) nemají vazbu na řádky karet;** když je souhrn přečte špatně, nic to nechytí.
4. **Shoda „X = kánon“ bez citace obou stran** prošla bez kontroly.
**Řešení (a jde to lépe?):**
| příčina | řešení | lépe |
|---|---|---|
| 1 | otevřená věc pro ownera nežije v labu, ale v souboru stavu lane (krok 3 z 8.2) a v kartě tématu jako řádek „open“; lab nese jen podrobnosti | ano: kontrola spadne, když lab má „čeká na ownera“ a jeho otázka není v souboru stavu lane ani v kartě — stejný mechanismus jako mapa labů čtení |
| 2 | ověřit 87 zavřených labů: u každého „Výsledek“ dohledat v kartách (`uz_vime`); co se nenajde, vypsat a projít | ano: nejdřív stroj (hledání výsledku v kartách), pak lidsky jen nenalezené; dělá se jednou, výsledek do labu |
| 3 | každý bod ze zdroje, který owner potvrdil, nese cíl: řádek karty, nebo „zamítnuto H…“, nebo „čeká“; kontrola vypíše body bez cíle | ano: to je totéž, co dělá rejstřík H pro ownerova slova — rozšířit ho i na schválené body ze zdrojů, ne stavět nový seznam |
| 4 | tvrzení „odpovídá kánonu“ jen s citací obou textů vedle sebe | ano: slepý čtenář ověří shodu dvojice, ne já sám |
**Kdo:** 1 a 3 patří k souboru stavu lane a k rejstříku (krok 3 plánu; rejstřík vede CODE-v4); 2 udělám v rámci téhle kontroly; obsah
souhrnu Gemini převzal CODE-v4.

## 10. Inventura pravidel (owner 2026-12-24)

**Owner:** *„pokud v nich nikdo nedelal dlouho poradek pravidla si muzou odporovat, duplivat, byt rozdilna nez co ted vyzaduji … a ja vlastne nevim
co do nich ani pisete a kdy! takze je projdi, udelje inventuru. najdi slaba silna mista. jde to jeste lepe? navrh!“*

**Jak:** čísla složil skript z historie gitu; obsah četli tři podagenti (paměť · hlavní pravidla · automatické kontroly), každý jen četl.
✔ = ověřeno mnou v souboru; bez značky = tvrzení podagenta, před zásahem ověřit. Pravidla se neměnila.

### 10.1 Co se kde mění (30 dní do 2026-12-24, úpravy souborů v gitu)
| skupina | souborů | velikost | úprav za 30 dní |
|---|---|---|---|
| načítá se každé session (CLAUDE.md, karta Rúnara, rozcestník, rejstřík paměti) | 4 | 41 kB | 65 ✔ |
| pravidla na vyžádání (docs/pravidla.md, pravidla pro texty, working-style, mapy) | 7 | 126 kB | 37 ✔ |
| ostatní paměť | 60 | 97 kB | 164 ✔ |
| postupy a další karty | 11 | 81 kB | 63 ✔ |
| automatické kontroly (hooky, pre-commit) | 9 | 199 kB | 76 ✔ |

Žádná z úprav se ownerovi nehlásí; oznámení o změnách jde jen session (`docs/pravidla.md:124-126`). Poslední měsíční údržba 2026-11-23
(`docs/udrzba/2026-11.md`), pravidla ani paměť neprošla (`RUNAR_UDRZBA.md` „Proč“) ✔; další nejpozději 2026-12-25.

### 10.2 Slabá místa (pořadí podle toho, jak snadno vedou session špatně)
1. **Schválení ownera před řádkem karty nikde není jako krok ani kontrola.** `kostra/KOSTRA.md:17-18` (nový výrok → registr → řádek karty) ✔;
   `memory/ownerovo-slovo-neni-spec.md:12` nechává typ věty posoudit session. Obecná věta „zeptej se u rozhodnutí o produktu“ je
   (`memory/working-style.md:48-49` ✔), ale nic ji nehlídá. Řádky T14–T24 nesou „výklad session, owner je nečetl“ (DECISIONS 2026-12-19 (2)) ✔.
2. **Rozpory, které rozhodne jen owner:** (a) nasazení bez ptaní na všechny funkce (`memory/nasazuj-claude-proxy-sam.md:10,22`) × ptát se u
   nového chování a peněz (`memory/working-style.md:52-56`) ✔ · (b) „co se ukáže špatně, rozhodni a řekni“ (`working-style.md:47-48`) ✔ ×
   dnešní „držte se dohodnutého“ · (c) „vyhrává kód“ (`KOSTRA.md:88`, `docs/pravidla.md:89`) ✔ × zamčené řádky karet · (d) placené zkoušky:
   ano vždy (`naklady-testovani.md:13`, `pravidla.md:121`) × ano jen nad 50 (`cheapest-…md`, `runar-api-guard.py`) · (e) oznam ownerovi
   změnu od jiné session (`runar-oznameni.py:88`) × kontrola zprávy zmínku jiné session zablokuje (`runar-zprava-check.py`).
3. **Dvě ručně psané kopie pravidel** (věta v CLAUDE.md, plné znění v docs/pravidla.md), shodu nic nehlídá (DECISIONS 2026-12-20 (8)) ✔.
   U §32 v krátké verzi chybí „napřed se zeptej ownera“ ✔.
4. **Zastaralé a schované:** sedm platných poznámek v `memory/MEMORY.md:81-87` leží pod nadpisem „historický záznam“ ✔ · `working-style.md:166`
   odkazuje na tabulku „co kam zapsat“, která tam není ✔ · `pravidla.md:50` odkazuje na příklady, které ve working-style nejsou ✔ · HTML mockupy
   „nikdy“ × složka náhledů (`working-style.md:116,88`) ✔ · mapa pravidel má oblasti uzavřených labů, `/zabal` píše snímek, který nikdo neukáže.
5. **Kontroly dělají hluk:** podle podagenta vrací kontrola na konci tahu asi každou pátou zprávu (69 z 353) a owner dostane dodatek; 21 běhů
   spadlo na limit 10 s a neprošlo nic; k tvým zprávám a krokům se přidává hodně textu a část se uřízne. Roli session hook hádá z přepisu
   (`runar-context.py:14`) a může ji přepsat citovaný text.
6. **Chyba:** pravidla pro texty T27 a T28 (Lucerna, Zrcadlo, ✦) pisateli nikdy nepřijdou — `zdroje.js:108-111` zná jen single a image ✔. **Opraveno 2026-12-24** (commit 3647960).

### 10.3 Silná místa
Jedna karta na téma s váhou a zdrojem · DECISIONS píše i „Hranice“ (co ověřeno není) · pojistka na placené volání modelu · ochrana před smazáním
cizí práce a celá kontrola před odesláním na GitHub · karta po zhuštění vrací ownerova poslední slova.

### 10.4 Návrh
**Ne přidávat, ale ubrat:** závazná jsou jen pravidla, která owner schválil, na **jedné české stránce**; všechno ostatní jsou poznámky, které jí
nesmí odporovat. Do stránky ani do karet nic bez jeho „ano“ na jednu větu; kontrola mu změnu ukáže v té samé zprávě. Úklid (dvojice,
zastaralé, hluk kontrol) udělá údržba (vede CODE-tune; pravidla a hooky mění ona, ne CODE-read). Rozpory z 10.2 bod 2 rozhoduje owner po jednom.

**Stav:** R-46 ano (owner 2026-12-24 *„ano. a udelej svoje navrhy! septej se sam sebe jde to jeste lepe?“*); k bodu o údržbě
*„jednou tydne. max jednou na za tydny.“* Návrh stránky: [stranka-pravidel-navrh.md](stranka-pravidel-navrh.md). Na R-47 owner 2026-12-24: *„ja ani nevim jestli to dodrzujes … potrebuju vedet, solidne vedet co ma smysl!“* → [pravidla-po-jednom.md](pravidla-po-jednom.md) (hodnocení s daty a navržené jádro), čeká na R-48.

## 11. Kontrola dokumentů po dávkách přes Gemini (owner 2026-12-30, H343)

Owner: Gemini nachází v souvisejících dokumentech hodně děr; systém má být čistý; dávky souvisejících souborů mu budu chystat, on je
předá Gemini. Postup: (1) sestavím dávku (nejvýš 10 souborů se zadáním pro Gemini, včetně toho, co už víme); (2) owner ji dá do
nového rozhovoru Gemini a pošle odkaz; (3) každý nález ověřím v souborech, co nepotřebuje ownera opravím, ostatní přinesu jako otázky
s ukázkou výstupu; (4) další dávku sestavím až z opravených souborů.

| dávka | téma | stav |
|---|---|---|
| 1 | životní runa a runa dne (dvě chybějící části vzorového řetězu) | připravená, čeká na ownera |
| 2 | mapa a pravidla psaní a kontroly | připravená, před předáním obnovit |
| 3 | vrstvy po čtení, výklady, obrazovky | připravená, před předáním obnovit |

Dávky leží mimo repo (`Downloads/pro-gemini/2026-12-31-kontrola/`), jsou to jen snímky.

**Dávka 1, část 2 (hesla Kenaz, Tiwaz, Isa; 2026-12-31).** Deset nálezů Gemini. Potvrzeno a opraveno: výčet schválených obrazů jmenoval
K12 a K24, které v tabulce nejsou; úvod tabulky tvrdil, že zamítnuté obrazy v ní nejsou (K04, K62 jsou); vzorový řetěz konvice neříkal, co
mu chybí; rozklad §6.1 neříkal, které významy chybí; slovo *chain* ve schválené definici Tiwaze bez upozornění. Ponecháno: stavy K49, K51,
K62 (říkají platný stav), otevřená otázka 3.3d (vlastní ji karta sfér), hlavička Isy (není to chyba). Čeká na ownera: dva formáty rozkladu
(otázka 171), Tiwaz jako vzor celého hesla, týdny narození v portrétu životní runy (při práci na životní runě). Část 1 (karty) zatím nedorazila.

**Změřeno 2026-12-31 (balíček pisatele, `zdroje.js`, Kenaz):** jedno čtení o čtyřech větách dostává asi 4 900 slov (karta Rúnara 900,
pravidla 530, karta čtení 610, karta sfér 650, heslo 1 750), ✦ asi 4 800. Balíček hlásí MISSING u čtení, ✦, Zrcadla, Lucerny, runy dne i
životní runy (chybí schválený rozbor pod obrazem nebo řádek „Needed to write“); projde jen obraz.

## 12. Krátký list pro pisatele a jeho zkouška (owner 2026-12-31, H347)

List: [list pro Kenaz](list-kenaz-single.md) (v2, 🔶): část A společná pro všechny runy, část B jen Kenaz a jedno napětí, tři schválená
čtení. Část pro pisatele má asi 800 slov proti 4 900 v balíčku. Text listu je souhrn schválených řádků; dokud ho owner neschválí, je to další
kopie, ne platné místo.

**Zkouška.** Dva pisatelé (subagenti, bez API), napětí 3.3b, obraz K64; čtení #275 a #276 v záznamu pokusů.
- První kolo (list v1) nebylo čisté: pisatel měl v kontextu i pokyny projektu. Ukázalo ale chybu listu: rozklad vzatý od konvice patří
  k jinému napětí. **Rozklad musí být pro každé napětí, ne pro runu.**
- Druhé kolo (list v2): pisatel dostal jen list (agent bez pokynů projektu, žádný nástroj). Slepý čtenář bez chyby. Vlastní rozbor: věta 2
  silná; věta 3 rozhoduje za čtenáře, že vstává (řádek H288 v listu je, nezabral); věta 4 vrací naplavené dřevo, které owner 30. 12. zrušil
  (H302) a o němž pisatel neví.

**Co dál, až owner řekne ano:** list se stane platným místem (karty jako důvody a historie), stroj ohlásí, když se zdrojový řádek změní a list
ne, a `zdroje.js` dá pisateli list místo balíčku. Nálezy Gemini k dávce 1 (část 1, 18) a k dávce 2 (10) jsou v rozhovoru OXvdf650QxsM a čekají
na ověření; dva ověřené: T29/T30 v souboru pravidel chybí, řádek 4J8 je zastaralý (nové znění jen s ownerovým ano).

## 13. Obraz se ověřuje před čtením (owner 2026-12-31, H348)

**Zjištění.** Čtení #276 neprošlo. Obraz K64 nikdo neprověřil proti napětí: devět zkoušek v `docs/postup-obraz.md` 3 hlídá, jestli obraz ukazuje
runu, žádná, jestli nese obě strany napětí; řádek karty „dynamics between the forces“ platí, ale nehlídá ho nic. List kázal pisateli vzít obraz
doslova, takže nic nového vzniknout nemohlo. Moje chyby v listu: vypadlo „never theatrical, never sweet“ a „never dazzles“, záměr čtení měl
pisatel dostat (H288), ne psát, a řádek „místo může být zabrané“ jsem si vymyslel — z něj vznikla věta 4.

**Návrh cesty (🔶).** napětí (co se děje v člověku) → několik nových obrazů → soudce, který vidí jen větu → owner vybere → čtení → slepý
čtenář a vlastní rozbor → vrstvy. Zkouška soudce: *co se děje · dvě věci, které tam člověk může udělat, a co stojí · která slova táhnou kam ·
stává se to · co je divné.* Projde obraz, kde obě strany ukáže na slovech věty a odpovídají napětí. Pomůcka k psaní (ne pravidlo): v jedné větě
jedna věc pro každou stranu — tak je stavěná miska, konvice i mokré poleno.

**Zkouška 2026-12-31** (jeden soudce, bez API, osm obrazů: čtyři nové 3.3b #277–#280 a čtyři staré pro srovnání). Nové houpačka a kočka u
kamen první a druhé, obě strany doložené slovy. Oheň na pláži sedmý a louč osmá: soudce našel jen jednu volbu. Konvice (schválená) až šestá:
podle soudce se přes pískání stejně nepíše — zkouška tedy hlídá, jestli jsou strany vidět, nenahrazuje ownerův soud o obrazu.

**Gemini** (rozhovor Sb7bYFXjex9C) se shoduje: K64 neunese napětí, čtení zamítnout, dva listy (obraz, čtení). Liší se: navrhuje, aby pisatel
obraz sám obhájil jednou větou; to je ten, kdo se plete — proto soudce bez znalosti záměru. T21 říká, kde v obraze stojí čtenář, ne že každá
postava musí mít oporu, jak Gemini píše.

**Oprava téhož dne.** Obrazy proti napětí už jednou zkoušené byly: lab jádra čtení §78 (2026-12-29, slepý čtenář, dvanáct obrazů). K64 tam vyšel
„jedna strana“, stejně jako dnes; před výběrem obrazu pro zkoušku jsem to nedohledal. Platí tedy: jednorázová zkouška byla, ale není krokem
postupu (`docs/postup-obraz.md` 3) a tabulka obrazů ji neukazovala (teď ano, sloupec „tension“). Podle §78 drží obě strany sám obraz jen u
3.1a (K27), 3.3c (K72) a 3.3e (K61); schválená čtení o lžíci a tužce druhou stranu dodávají až další větou. Síto, které by jednostranný obraz
zahodilo, by tedy zahodilo i je — o tom rozhoduje owner (V-178).

## 14. Postavy v obraze, zákazy a jednoduchost (owner 2026-12-31, H349)

**Co už v obrazech vystupuje** (banka dnešní appky, 217 anglických obrazů, překryvy možné): „you“ 71 · jiný člověk nebo dítě asi 25 · zvíře 20 ·
„nikdo“ nebo prázdné místo 15 · bez živé bytosti i čtenáře 105. Schválená čtení Kenaze: tři ze čtyř začínají stopou po člověku bez člověka
(lžíce, stránka, poleno), jedno „you“ (miska).

**Zkouška** (čtyři slepí čtenáři bez repa, každý čtyři věty, čtyři scény × čtyři způsoby; žádné placené volání):

| kdo je ve větě | tvrdí něco o čtenáři | kde čtenář stojí | chce další větu (1–5) |
|---|---|---|---|
| „you“ | 4 ze 4 | uvnitř | 3,0 |
| on / ona | 0 ze 4 | dívá se zvenku | 3,5 |
| nikdo, jen stopa | 1 ze 4 (lehce) | uvnitř nebo vedle | 3,5 |
| druhý živý, který něco potřebuje (3 věty ze 4 i s „you“) | 4 ze 4 (lehce) | uvnitř | 4,0 |

Každý ze čtyř čtenářů vybral jako nejvolnější větu bez „you“. „The kettle whistles, but the page on the table is only half written.“ čtenář
četl jako svou a nic mu netvrdila. „The child’s swing…“ čtenář četl jako rodič, který musí vstát — houpačku z §13 jsem doporučil špatně.
**Hranice:** modeloví čtenáři, jedna rodina modelu, jedno kolo; věty se lišily i obsahem.

**Co z toho (🔶).** Nezužuje počet postav, ale to, že věta čtenáři přidělí roli („you have only just sat down“). Věta o někom druhém (dvě osoby
u houpačky s otcem) nechala místa nejvíc, ale čtenář stojí venku. Stopa po člověku drží obojí: je uvnitř a nic se o něm neříká.

**Gemini** (6uKsMg56vO9o): dítě táhne pozornost ven, doporučil kočku a jednu otázku „dovnitř, nebo ven“; pravidlo „čím víc bytostí, tím užší“
zkouška nepotvrzuje (počet sám nerozhodl). Správně našel, že napětí 3.3b je v §6 č. 8 i v Zrcadle #209 o skupině, a moje čtyři obrazy z §13 byly
pro jednoho člověka — ověřeno. Správně, že konvice šestá u soudce znamená: soudce hlídá, jestli jsou dvě strany vidět, ne kvalitu. Otázku
„dovnitř, nebo ven“ má dostat slepý čtenář, ne autor: autor si odpoví, co chce.

**Nové obrazy pro 3.3b ze stopy** (jeden slepý čtenář; `zdroje.js --new`: nic podobného): džbán a židle — nic netvrdí, vstát může kdokoli, 3;
koš u kamen — nic netvrdí, kdokoli, 4; rostlina a křeslo — jen pro jednoho, lehce vyčítá, 4. Ke každé si čtenář sám vybavil dvě životní situace.

**Zákazy a směr (🔶, čeká na ownera).** 12 z 28 pravidel v `kostra/pravidla-textu.json` je napsaných jako zákaz a list pisatele má celý oddíl
„Never“, kde zakázané fráze i jmenuje — proti `kostra/slova-pro-model.md` č. 13. Návrh: pisatel dostane, co dělat; zákazy zůstanou v kontrole a
v kartě. Příklad místo čtyř zákazů u Kenaze: *Keep the light small and close: it shows one thing at hand, in plain words, and leaves open what to
do with it.* Meze, kde by porušení člověku ublížilo (věštba, tvrzení o něm, útěcha u těžké runy, 112), se nemění.

**Jednoduchost a dokumenty.** Nesrovnávat všechny dokumenty mezi sebou, ale to, co z nich dojde k pisateli a ke kontrole: každá věta v listu má
jeden zdrojový řádek, všechno ostatní pisatel nevidí. 28 nálezů Gemini (rozhovor OXvdf650QxsM) zůstává neověřených.

## 15. Ověření 28 nálezů Gemini z dávek 1 a 2 (owner 2026-12-31 „tak je over“)

Dávka 1 část 1 (karty) 18 nálezů, dávka 2 (mapa a pravidla) 10. Každý porovnán s řádkem v souboru, sporné s registrem. Navíc postaveny
balíčky pisatele Kenaze (`zdroje.js`), aby bylo vidět, co se k němu opravdu dostane: `docs/postup-obraz.md` a `docs/postup-zivotni-runa.md`
jdou do balíčku celé, `kostra-v4.md` v žádném není.

| nález | verdikt | co s ním |
|---|---|---|
| 1-1 rozbor pod obrazem (✅ H288) proti novému pořadí | pravda, známé | čeká na otázku 171 |
| 1-2 hotová runa bez runy dne a životní runy | pravda | opraveno (řádek 🔶 `finished rune`) |
| 1-3 v pravidlech chybí „neohýbat význam zpět“ a „žádný strach“ | pravda | CODE-tune |
| 1-4 islandština „od začátku“ proti „po schválení EN“ | není rozpor (jazyk psaní × pořadí) | nic |
| 1-5 T06 má starou výjimku pro první osobu | pravda, dostane ji každý pisatel | CODE-tune |
| 1-6 postup: vzor hesla a čísla oddílů | pravda | opraveno |
| 1-7 životní runa bez šablony pro runu bez mýtu | pravda, už otevřené (karta č. 65) | nic |
| 1-8 T04 nejmenuje životní runu | není vada (T04 je jen čtení, životní runa má postup §4) | nic |
| 1-9 vzorová ranní věta s „you“, chválená věta se slovem light | drobnost v ✅ řádku | nechat |
| 1-10 čtyři zastaralá tvrzení v postupu | pravda, všechna čtyři | opraveno |
| 1-11 runa dne: 3–5 na co, co po vyčerpání, z čeho věta o runě | pravda | zapsáno jako otevřené v kartě |
| 1-12 T09 bez svátků a ročních období | není vada (období není datum ani délka) | nic |
| 1-13 nedefinované „sphere card“ a „stage“ | pravda, ✅ řádek | nechat do příští úpravy řádku |
| 1-14 metry, „kolem 10 slov“, traktor | pravda; první dvě pisatel obrazu dostává z karty sfér | traktor CODE-tune, zbytek nic |
| 1-15 zdvojená pravidla životní runy s rozdílným stavem | zčásti | závěrečná otázka upřesněna |
| 1-16 postup: portrét „asi 170 slov“ (vzor má asi 125) | pravda | opraveno; „runa narození“ a trojice beze změny |
| 1-17 T28 a zdvojené údaje v runě dne | T28 sedí s kartou lucerny; 7 dní zdvojeno | opraveno |
| 1-18 dva řádky o H137 si odporují | není rozpor (gradace jako kruh, stavba jiná) | nic |
| 2-1 postup obrazu zdvojuje T14–T25 | pravda, soubor sám čeká, až owner řádky přečte | otevřené |
| 2-2 kroky 3.4(b) a 3.6 | není vada (označené) | nic |
| 2-3 český překlad pro ownera | pravda, dostane to pisatel obrazu | opraveno |
| 2-4 rozcestník V4 nejmenuje Kenaze | pravda | opraveno |
| 2-5 4J8: věta 2 jmenuje runu | pravda (proti ✅ řádku karty single) | ✅ řádek, čeká na ownerovo ano |
| 2-6 kontrola obrazu nemá zkušební sadu | pravda (proti `postup-agenti.md` §4.4) | úkol: sada ze schválených a zamítnutých obrazů |
| 2-7 čtenář bez islandské sady | pravda, soubor to říká sám | nic |
| 2-8 KOSTRA bez zdrojů v2 pro životní runu a runu dne | pravda, drobné (v2 se nepíše) | CODE-tune |
| 2-9 slova pro model bez označení pro V4 | k pisateli V4 nejde | nic |
| 2-10 měřítka 4M1–4M6 bez stroje | pravda, už otevřené (č. 41) | nic |

Hranice: ověřil jsem je sám, bez druhého čtenáře; u „není vada“ je to můj soud. Dávka 3 (vrstvy, výklady, obrazovky) se neposílala.

## 16. Námitky Gemini k novým obrazům, opravám a řádku 4J8 (owner 2026-12-31, H350)

Rozhovor eBDEozfNPOU9, ověřeno v souborech:

| námitka | verdikt |
|---|---|
| koš je z nových obrazů nejsilnější, ale pořád u kamen a se stejnou dvoudílnou stavbou jako džbán | souhlas |
| „light“ v ukázce směru pisatele zase táhne ke světlu | souhlas, slovo do ukázky nepatří |
| §14, čtvrtý řádek: „druhý živý“ se překrývá s „you“ | souhlas (3 ze 4 vět měly obojí) |
| 1-9 není drobnost | **má pravdu, můj verdikt byl špatně:** ✅ řádek `who is addressed` (single.md, H321) říká, že runa dne nikdy neříká „you“, a ✅ vzorová věta v runa-dne.md (H125) „you“ má. Vyřešit před psaním runy dne. |
| 1-12: vzor T09 chytá „all winter“, „in December“ | chytá jen trvání a datum; samotné roční období nebo svátek projde (zkoušeno na vzorech) |
| 2-9 je nedůsledné (č. 13 karty slov používám v §14) | není: č. 13 jsem použil na to, jak píšeme list; karta sama k pisateli V4 nejde |
| 4J8: „never a thing or an actor in it“ se bije se schválenými „Kenaz shows how…“ | **pravda a podstatné:** ✅ řádek karty single (H288) to zakazuje, pět vět „Kenaz shows how…“ je ✅ (H234) a appka je má v losu (`SFERY_VETY`, pole `jmeno`). H275 vadu pojmenoval, o tom tvaru nerozhodl. Otázka V-181, V-180 čeká na ni. |
| 4J8 nikdo nezkusil na čtenáři | pravda; zkouška má smysl až po V-181 |

Oprava mé ukázky: *Kenaz points at the boot.* je zkratka z karty single. Skutečná zamítnutá věta (#180) zní *Kenaz keeps pointing at the boot, and no one has looked inside yet.*

**Odpověď (H351, 2026-12-31):** V-181 — druhá věta bez jména runy; pět vět „Kenaz shows how…“ je z appky pryč. Řádek 1-9: „you“ v runě dne je v pořádku, mění se tedy karta single (`who is addressed`), ne vzorová věta; přesné znění čeká jako V-182. Pro botu bez jména už schválená věta je (#235, H260), do appky čeká jako V-183.

## 17. Uzavření: každá otevřená položka všech auditů (2027-01-01, H364–H366)

**Proč díry vznikaly (změřeno v přepisu této session od 24. 12.).** 886 příkazů četlo karty nebo pravidla, 733 z nich (83 %) s řádky uříznutými (`cut -c`, nejčastěji na 300 znaků);
nástrojem, který čte celé, jen 69. Řádky karet mají až 700 znaků, takže se ztrácela druhá polovina pravidla, a tu session domyslela. Lab jádra §21 totéž našel 19. 12. a rozhodl
to nehlídat při čtení, ale až na výstupu; výstup to nechytil. Druhá příčina: v kartách stálo 97 návrhů (🔶) mezi platnými řádky, v jedné složce s rozcestníkem 220 souborů rozborů a testů.

| audit | položka | výsledek |
|---|---|---|
| tento, §4 a §12 | nejmenší úplná sada pro čtení, krátký list | řádek „Needed to write“ má teď každá karta vrstvy; list čeká na V-171 |
| tento, §7–8 | jméno lane, mapa vlastníků, soubor stavu, hook bez zastavení | hotovo (4771969, `lane_mapa.json`, `docs/stav/`) |
| tento, §7–8 | kratší CLAUDE.md | hotovo (80579f3) |
| tento, §10.2 | 21 pádů kontroly na 10 s | hotovo 17. a 28. 12. |
| tento, §10.2 | rozpory (a)–(e), osm vět jádra (R-48) | nahradilo je šest vět z `naprava.md`; rozhoduje se v T-60, zvlášť se neptáme |
| tento, §11 | dávka 3 pro Gemini (vrstvy, výklady, obrazovky) | zrušena: karty vrstev prošly celé teď; nová dávka až z čistých karet |
| tento, §13–14, §16 | obraz před čtením, zákazy, 4J8, „you“, bota | u ownera: V-176 až V-180, V-182, V-183 |
| tento, §15 | 1-3, 1-14 | hotovo (298548a, 7f6fec1) |
| tento, §15 | 1-5 T06, 2-1 dvojí pravidla obrazu, 2-8 | otevřené, drobné: T06 a 2-8 CODE-tune (T-58), 2-1 CODE-v4 při práci na obrazech |
| tento, §15 | 2-6 zkušební sada pro kontrolu obrazu | otevřené, CODE-v4, po V-177 |
| `naprava.md` | krok 1, týden s méně textem | změřeno: přidaný text 15 800 → 3 400 znaků na ownerovu zprávu. Vracení zpráv 0, protože bylo vypnuté; vady se našly dál zhruba stejně často. Zhuštění přibylo (24 → 51 na 100 zpráv), příčina v oddílu 19 |
| `naprava.md` | krok 2, šest vět | u ownera (T-60) |
| `naprava.md` | krok 3, nová konverzace napíše jedno čtení | otevřené, až platí rozklad pod obrazem (V-171, V-176) |
| `2026-12-24-inventura-v4` | 20 rozporů, 35 řádků bez jeho slov | uzavřeno, každý rozpor má výsledek v tom labu. **Nestačilo:** porovnávala řádky s ownerovými slovy, ne mezi sebou; to udělala až křížová zkouška 2027-01-01 (26 rozporů, `docs/eval/2027-01-01-zkousky-definic/README.md` §5, H371) |
| `2026-12-19-jadro-cteni` | deset rozporů, otevřené otázky | uzavřeno; co platí, je v kartách, co čeká, pod čísly V- |
| `2026-12-17-hranice-pravidel` | test útěchy · Prázdná runa · Isa 8.2 | test patří do zkušební sady (2-6) · Prázdná runa později (H336) · Isa až po Kenazu |
| 87 labů zavřených hromadně 16. 12. (c938f54) | ověření, že nic platného nezapadlo | **neprošly se celé.** Strojem: na 79 ukazuje karta, heslo, kód nebo záznam rozhodnutí; zbylých 8 přečteno: všech 8 je o promptu v2, pět nemá zapsaný výsledek, tři ano (dvě srovnání modelů, jedno ověření mostu). Odkaz nedokazuje, že se přepsalo všechno. Pro V4 to nic neblokuje: platí jen karty |
| `2026-10-05-bez-duplicit`, `2026-12-15-kostra-runara`, `2026-12-24-proc-to-brzdi` | — | uzavřené už dřív |

**Co se při zavírání opravilo v kartách:** Lucerna 2 a chybějící Lucerna 1 · runa dne měla v kartě tři definice téže věci, teď jednu (čeká na V-186) · zdroj runy dne už není sféra ·
✦ dvě znění téhož · čtení „bez sféry“, které rozhraní nezná · ukládání Zrcadla a Lucerny rozhodnuté v rozhraní a v kartě otevřené · nápad N8 a N30 dvakrát pod stejným číslem ·
druhy otázek Lucerny 2 proti T27 · v Mapě sedm překonaných rozborů vedených jako platné.

**Co to hlídá teď:** `scripts/utils/vrstvy_v4.js` (stránka všech vrstev, každá buňka doslovná citace řádku, který ji vlastní) · `scripts/verify_kostra_v4.js` (návrh nesmí stát mezi platnými,
strop platné části, číslo nápadu jen jednou, uzavřené nezůstává mezi otevřenými) · `uz_vime.js` tiskne stránku vrstev celou před každým návrhem.
**Hranice:** stroj nepozná, že krátké slovo na stránce citaci špatně shrnuje, ani rozpor dvou řádků napsaný jinými slovy. Zkouška na čistém čtenáři je v oddílu 18.

## 18. Zkouška stránky vrstev na čistém čtenáři (2027-01-01)
Podagent, který o projektu nic nevěděl a směl číst jen `kostra/vrstvy-v4.md`, dostal 12 otázek (ptá se Lucerna 2 na další krok? smí ✦ nést otázku? smí Zrcadlo oslovit čtenáře?
hodí se ranní text, který runu vysvětlí a poradí?…). **Správně 12 z 12**, u každé poznal i to, co platí, co je návrh a co nikdo nerozhodl.
**Našel a je opravené:** osm krátkých slov říkalo víc než citace · chybělo, co platí všude (nic neradit, nic netvrdit, jméno runy) · nebylo vysvětlené „waits for“.
**Našel a je to skutečná díra v kartách:** řádek `who is addressed` říká, že „you“ stojí *jen* ve větách 1 a 3 a v otázce Lucerny, kdežto návrh pro výklady ho s vybranou oblastí
dovoluje (přidáno k V-182) · žádný řádek neurčuje délku vět 2–4.
**Hranice:** jeden čtenář, jedna rodina modelu, otázky jsem psal já. Zkouška říká, že stránka jde správně přečíst, ne že session podle ní bude psát dobře.

## 19. Proč paměť přetéká častěji, i když hooky přidávají méně (2027-01-01, otázka Gemini)
Změřeno z přepisů všech sessions: 18.–24. 12. proti 25. 12.–1. 1. (177 a 249 ownerových zpráv), znaky na jednu jeho zprávu.

| co plní okno | před | po |
|---|---|---|
| výpisy příkazů | 46 100 (42 %) | 104 000 (56 %) |
| moje příkazy a skripty | 22 600 | 36 800 |
| text z hooků | 17 400 (15 %) | 3 600 (1 %) |
| čtení celých souborů nástrojem Read | 5 400 (4 %) | 12 300 (6 %) |
| kroků na jednu ownerovu zprávu | 32 | 46 |

Gemini hádala delší čtení celých souborů nebo víc podagentů. Celé soubory jsou jen 6 %. Hlavní příčina jsou výpisy příkazů, kterých je na zprávu víc než dvakrát tolik, a delší práce na
jednu zprávu. Polovina zhuštění (71 ze 136) je z jedné session. **Co z toho:** zarážka proti uříznutému čtení paměť nezhorší, když se čte stránka vrstev (11 kB) místo všech karet (92 kB).
Pomůže, když příkazy vypíšou jen výsledek a dlouhý výpis jde do souboru. **Hranice:** znaky, ne tokeny; obrázky se nepočítají.

**Jde to lépe? (owner, H369)** Rozebráno podle druhu příkazu, všechny sessions od 25. 12.: 56 % výpisů je čtení souborů v příkazové řádce, 26 % kontroly, 8 % git, 5 % hledání v zápisech. Víc než polovina objemu (54 %) přišla ve výpisech delších
než 8 000 znaků. Příčina tedy není počet příkazů, ale kusy souborů tažené dokola. **Co s tím:** před návrhem jedna stránka vrstev místo všech karet; celý řádek jedné vrstvy `node scripts/utils/vrstvy_v4.js "Lantern 2"`;
dlouhý výsledek do souboru a z něj jen závěr. Nezměřeno, jestli to pomůže: totéž měření zopakovat po týdnu.
