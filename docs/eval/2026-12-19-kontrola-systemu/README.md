# Kontrola systému: co mě brzdí, co má obsahovat jádro, co změnit (CODE-read, Runar-read, 2026-12-19)

**Stav labu:** otevřeno — čeká na ownera (oddíl 6). Vlastní jen tuhle kontrolu a návrh; pravidla, hooky a CLAUDE.md vlastní CODE-tune,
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
