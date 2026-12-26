# CODE-v4 — stav
**Aktualizováno:** 2026-12-26 · **Téma:** kostra V4 a vše kolem V4; od 24. 12. i výklady a kontrola systému (DECISIONS 2026-12-24 (5), předávka `docs/eval/2026-12-19-kontrola-systemu/predavka-v4.md`)
**Poslední číslo otázky:** V-45

## Cíl
- Napřed náprava; potom Kenaz jako vzor (u tří sfér schválené napětí, obraz, věty, ✦, Zrcadlo, Lucerna a jedno celé čtení; H197, H198, H203).

## Další krok
- **Zadání H250 (12-26):** nic nezačínat znovu; uspořádat zapsané do jednoho jádra pro Kenaz, po vrstvách od horních (čtyři věty → ✦ → Zrcadlo → Lucerna → runa dne, pak výklady a životní runa), u pravidla vždy jeho původní věta; dlouhé smíšené řádky napřed rozdělit; hotovo = balíček `zdroje.js` pro Kenaz žádnou vrstvu neblokuje (způsob práce neschválil, ukázat mu ho na první vrstvě).
- **Postup platí (H246):** po pěti větách pod čísly; odpovědi platí · uprav · později · pryč; po zápisu účtenka; do appky až po druhém ano. Oprava balíčku hotová (DECISIONS 2026-12-25 (3)).
- **Kontrola „ano“ postavena (H247).** Řádek se odznačí z 🔶 až po `python -X utf8 scripts/utils/ano.py zapis --otisk … --cislo N`; ukazuje se anglický text řádku, ne překlad (12-25).
- **Teď:** stavba čtyř vět na skutečných čteních, která 12-22 hodnotil (tužka, oheň, pochodeň); stín ve větě 3 (H249). Abstraktní řádky karty mu neukazovat bez čtení.
- **Náprava schválena (H245)**, `docs/eval/2026-12-19-kontrola-systemu/naprava.md`; šest vět se do CLAUDE.md zapíše až po týdnu (DECISIONS 2026-12-25 (1)).
- **Krok 1 běží od 2026-12-25** (CODE-tune, vypínač `hooks/claude/mene-textu.json`). Změřit 2027-01-01: `python -X utf8 docs/eval/2026-12-19-kontrola-systemu/mereni_napravy.py 2026-12-26` (25. 12. je smíšený den), výsledek a další krok předložit ownerovi. Cíle: naprava.md krok 1.
- Karty: 74 řádků bez jeho slov je 🔶 proposal (commit 93e8993), 82 z jeho slov zůstává ✅ do svého tématu.
- **Owner stop (12-23): žádná jiná čtení ani zkoušky** do té zkoušky.
- **Do 27. 12.:** týdenní měření zavedené změny z 20. 12. (kontrola systému, oddíl 8.3).

## Pozor na
- Verze textu vychází z poslední povedené a mění jednu věc; před psaním přečíst registr k vrstvě (H219, H244).
- Výklady: žádný text není schválený; jeho nepředložený směr „popsat ho z vice stran runy … nebo to rict az na konci“ (12-23); předávka oddíl 3.
- Isa a Tiwaz nemají schválené sféry: obrazy ani čtení až po nich.
- **Kenaz, dvě jeho hlášení z appky (bug_reports 322156bc, 1e9ecdd1, 12-22), přečíst celá před prací na Kenazu; nápady, ne rozhodnutí:** smí Kenaz nést drobné dráždění, které neřešené narůstá? · konvice = symbol naléhavosti, do kterého si člověk dosadí své; 4. věta by mohla mluvit o volání naléhavosti proti dokončení myšlenky (on: surový návrh).

## Otázky ownerovi
- **V-37** (2026-12-23, #220, lab §36) Platí tužka jako hotové Zrcadlo?
- **V-43** (2026-12-26) Platí stavba čtyř vět, jak ji ukazují čtení tužky, ohně a pochodně?
- **V-44** (2026-12-26, H249) Má být stín runy ve větě 3 vždycky, nebo jen když se hodí?
- **V-45** (2026-12-26) Která čtení, která se ti líbila a dodal jsi je, máš na mysli?

## Zodpovězeno
- (2026-12-25) V-42: *„ano, platí, začni opravou té chyby“* → H246.
- (2026-12-24) V-40: odpadá, náprava (H245) zavádí pro každé téma novou konverzaci.
- (2026-12-24) V-41: *„Ano, platí“* → H245; nahradilo R-45 a R-48.
- (2026-12-23) V-38, V-39: staženo. Owner: *„ani jeden dvuj navrh nechapu … nechce se mi zkouset neco“*; dvě session zůstávají, žádná dohlížející, žádná nová kontrola.
- (2026-12-23) V-34: tužka zní mnohem lépe, je vzor (H244). V-36: ne, Zrcadlo není scéna (H244). V-35 stahuji, zadání stálo na V-36.
- (2026-12-23) V-31, V-32, V-27, V-28: registr H238.
- (do 2026-12-22) V-1 až V-30 a R-2 až R-16: registr H206–H235 (docs/eval/2026-11-26-v4-sfery/kostra-v4-historie.md).
