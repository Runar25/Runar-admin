# Pravidla po jednom: co si zaslouží místo (owner 2026-12-24)
**Pozn. CODE-v4 (2026-12-24):** návrh jádra (oddíl 8) nahrazen [nápravou](naprava.md); data a hodnocení platí.
**Stav:** hodnocení a návrh; **žádné pravidlo se nezměnilo**. Vznik: *„kazde pravidlo projdi jednotlive estli si zaslouzi sve misto tam kde je? co to
rika a jestli pomaha nebo ublizuje pro plynulost … jak maji byt pravidla zapsana aby jsi je neignoroval“*. Hodnocení je úsudek CODE-read;
čísla v oddíle 1 jsou změřená, sloupce „verdikt“ a „proč“ změřené nejsou. Úpravy pravidel, paměti a hooků vede CODE-tune.

## 1. Co víme z dat
| měření | výsledek |
|---|---|
| poznámky v paměti (typ „pokyn od ownera“, 1. 11. až 24. 12., `scripts/utils/pamet_ctenost.py`) | 50 poznámek, 60 session: session si poznámku **sama otevřela 16×**, hook ji podstrčil 468×, **15 poznámek se k žádné session nedostalo nikdy** |
| kontrola na konci tahu od 21. 12. | zprávu **vrátila 60×** (ownerových zpráv za tu dobu asi 95). Přichází **až po zobrazení zprávy**, takže owner dostane druhou verzi |
| zastavení před krokem od 21. 12. | 59×, z toho 53× tři pasti v příkazech (heredoc se zpětným lomítkem 34×, `cd … &&` 13×, `cat` bez souboru 6×): stejná past pořád dokola |
| vždy načtený text | CLAUDE.md 103 ř. + karta 58 + rozcestník 90 + rejstřík paměti 88 = 339 řádků, 41 kB (importy se načítají celé) |

**Co říká Anthropic** ([memory](https://code.claude.com/docs/en/memory.md), [best practices](https://code.claude.com/docs/en/best-practices.md), [hooks](https://code.claude.com/docs/en/hooks.md)):
CLAUDE.md a paměť jsou *kontext*, ne vynucená nastavení (bez záruky dodržení) · cíl pod 200 řádků na soubor, delší text se dodržuje hůř · rozporná
pravidla si model může vybrat libovolně · z paměti se při startu načte jen rejstřík, poznámky ne · co musí platit vždy, patří do hooku · text,
který hook vloží, se nad 10 000 znaků uřízne na náhled.

## 2. Proč selhalo to poslední (laby výkladů 49 a 50 a tento týden)
| co se stalo | bylo pravidlo? | kde a proč nezabralo |
|---|---|---|
| po pochvale jsem psal další text a výklady nic nedotáhl | ne | nikde nestojí, co je hotový text |
| po „tady se ted zastavime“ jsem poslal další výklad | ne | „stop“ není nikde jako pravidlo |
| psal jsem výklady V4, i když čekají na single | ano (karta, stav lane) | zapsané jako podmínka o „voláních modelu“, čtené volně |
| z tvých vět jsem dělal pravidla v kartě | ano (`ownerovo-slovo-neni-spec`) | poznámka v paměti; v rejstříku jen jeden řádek, žádná kontrola |
| opakoval jsem zapsané chyby (obraz zvenku, slovo ze sféry) | ano (lab, záznam pokusů) | před odesláním žádné porovnání |
| zprávy plné zkratek a postupu | ano (`write-for-owner`) | poznámka v paměti; stroj hlídá jen tvar |

**Závěr: stroj dnes vynucuje hlavně tvar** (číslování, cesty, příkazy v terminálu) **a to, na čem záleží** (dělej, co bylo dohodnuté; pochvala
není schválení; věta není pravidlo; stop je stop) **leží v poznámkách, které se nenačtou, nebo není zapsané vůbec.**

## 3. Zkouška, podle které si pravidlo zaslouží místo
1. Jakou chybu s datem zastavilo? Žádnou → pryč, nebo do poznámek.
2. Může to udělat nebo ověřit stroj bez dalšího zdržení? Ano → **S** (stroj), text se nenačítá.
3. Nemůže a platí v každém tahu → **J** (jádro, vždy na očích, celkem nejvýš asi 10 vět).
4. Platí jen u určité práce → **P** (ukáže se při dotyku souboru té práce, ne podle slov v textu).
5. Je to fakt nebo postup → **N** (poznámka, hledá se; netváří se jako pravidlo).
6. Zdvojené, zastaralé, mrtvé → **X** (sloučit nebo smazat).

## 4. Pravidla §1 až §32 (krátká věta v CLAUDE.md + plné znění v docs/pravidla.md)
| § | co říká | verdikt | proč / co škodí |
|---|---|---|---|
| 1 | JS jen Python skriptem | P + S | platí u kódu; hook hlídá jen sdílené soubory |
| 2 | islandština primární, ověřená | P | zásada patří do karty (už tam je), nástroje k práci s IS |
| 4 | verzi SW zvedne pre-commit | X | dělá stroj sám, nic k dodržování |
| 5 | vzhled: barvy, značka, runy | P | jen při práci na UI |
| 6 | co se do IS nepřekládá | P | k islandštině |
| 7 | jeden commit jedna věc, push | S + J část | „ihned“ si odporuje s „push jednou za úkol“ |
| 10 | texty a hodnoty z configu | P | jen u kódu; kontroly existují |
| 11 | IS znaky doslova ve skriptech | X do §1 | |
| 12 | jméno uživatele | P | jen u kódu appky |
| 13 | nová věc všemi cestami | P | dobré, jen u kódu |
| 14 | updateUIText jen statické | N | jedna past jedné funkce, patří do komentáře v kódu |
| 16 | změna = práce + záznam + oprava docu | J | ale tři různá znění, kdy psát DECISIONS; sjednotit |
| 17 | jeden zdroj = repo | N | popis uspořádání, ne pravidlo chování; Cowork část mrtvá |
| 18 | žádné paralelní kopie | P, sloučit s §20 | |
| 19 | ověřuj výsledek | sloučit s §24, §25 do jedné věty J | tři pravidla o ověřování |
| 20 | jedna informace jedno místo | J | „vyhrává produkce“ může přebít ownerovo rozhodnutí; doplnit „ownerovi to řekni“ |
| 21 | nápad = směr, napřed kritika | J | krátká verze ztratila „při rozporu varuj“ |
| 23 | nevymýšlej | J | |
| 24, 25 | měř, vyvrať se | J (jedna věta), návody P | dlouhé znění se ukazuje i tam, kde se neměří |
| 28 | důvod tam, kde bydlí | P | u zápisu do docu; vede k dlouhým zápisům |
| 29 | hlášení z appky | S + P | hlídá stroj |
| 30 | co se opakuje, dělá stroj | N | pravidlo pro toho, kdo pravidla mění; pasti patří hooku |
| 31 | jazyky | J | |
| 32 | základ produkce neodebrat | S + J | krátké verzi chybí „napřed se zeptej“ |

## 5. Poznámky v paměti (59) a working-style
**J (dnes jsou v paměti, patří do jádra):** ownerovo-slovo-neni-spec · write-for-owner-not-process.
**S (tvar, hlídá stroj; text zkrátit na řádek):** cela-cesta-k-souboru · bez-okna-s-otazkou · bash-no-cd-prefix (ověřit, zda je ještě potřeba) · push-jednou-na-ukol · parallel-code-sessions-collision · sanity-check-measurements · ask-owner-for-checks.
**P (dobré, jen u své práce):** always-show-reading-samples · co-dela-cteni-silnym (do karty čtení) · rekni-kterou-variantu · soudce-vidi-jen-co-uzivatel · naklady-testovani · cheapest-deciding-measurement-first · napred-existujici-postup · ukladej-cteni-a-hlasy · is-vazba-check · is-grammar-adjective-gender · copy-always-in-runar-voice · match-existing-visual-first · glyph-text-vs-our-svg · edit-tool-escapes · fix-substance-not-shape · break-your-own-work · review-everything-first-pass · schranka-runar-gmail · emaily-kratke · protokol-externi-dokumenty · verify-agent-claims · ostatni-session · windows-ui-v-en · runar-trunk-incremental · tree-roots-rebuild · v4-otevrene-otazky · znamky-u-zdroje · guard-test-the-lifecycle · selhany-verifier · naplanovana-uloha · nasazuj-claude-proxy-sam (sjednotit s working-style) · paste-sql-explicitly.
**N (fakta, ne pravidla):** admin-ucty · read-token-from-clipboard · runar-api-key-file · runar-not-public-yet · strop-serveru · shrine-admin-not-lab · testovani-jedne-runy · vyznamy-run-historie · loading-a-page · vocab-natvrdo · modelove-stromy.
**X (sloučit nebo zrušit):** cowork-bash-mount · cowork-handoff-quality-bar · propose-content-not-code (Cowork podle ownera vynechán) · neposilat-praci-coworku · handoff-text-in-code-block · v4-vady-v2 · napred-dohledej (dělá hook) .
**working-style.md:** pořadí „než sáhneš“ a „Explore → Plan“ → P; zbytek (úložiště, snapshoty, compact) je popis → N; „HTML mockupy nikdy“ a chybějící tabulka „kam psát“ → X.

## 6. Automatické kontroly
| kontrola | pomáhá / škodí | návrh |
|---|---|---|
| placené volání modelu | brání škodě | nechat |
| ochrana cizí práce, rychlé kontroly, test před pushem | brání škodě | nechat |
| pasti v příkazech | brání poškození, stojí jeden pokus | nechat; zkusit, zda `cd` past ještě má důvod |
| karta po compactu (ownerovy zprávy, otázky) | pomáhá | nechat |
| kontrola zprávy na konci tahu | **škodí plynulosti**: vrací už zobrazenou zprávu | neblokovat tvar; zapsat vadu a dát ji jako připomínku do příštího tahu. Blokovat jen to, co by ublížilo, kdyby ve zprávě zůstalo |
| připomínky pravidel při dotyku | napůl: spouští se i podle slov (při psaní inventury přišla pravidla o runě Hagalaz) | jen podle cesty souboru, jednou, krátce |
| chybí | | (a) změna řádku karty jen s ownerovou větou, kterou stroj najde v konverzaci; (b) stav lane se slovem STOP = zápis textů výkladů neprojde. Mez: stroj pozná, že věta zazněla, ne že to bylo schválení |

## 7. Jak pravidlo zapsat, aby se neignorovalo
- Jedna věta: **Když <situace>, udělej <krok>.** Bez dějin a důvodů (ty do DECISIONS).
- Nejvýš asi 10 vět v jádru; nová jde dovnitř, jen když jiná jde ven.
- Žádné dvě věty si neodporují; jedna věta na jednom místě.
- U každé věty: kdo pozná porušení (stroj, nebo owner) a počet porušení. Týdenní údržba: porušená dvakrát → stroj nebo přepsat; nikdy
  nepotřebná → ven.

## 8. Navržené jádro (nahrazuje věty 7 až 14 ze stranka-pravidel-navrh.md)
1. Když začínám, napíšu jednou větou, co je dohodnuté jako další krok; jde-li úkol jinam, zeptám se dřív, než něco udělám.
2. Když řekneš stop nebo nic neměnit, nezapisuju a neposílám další text, dokud neřekneš jinak.
3. Když text pochválíš, zeptám se „platí takto?“; po pochvale měním jen to, co jsi vytkl.
4. Když z tvé věty chci udělat pravidlo nebo řádek karty, ukážu ti tu větu a počkám na „ano“.
5. Když něco tvrdím, mám to ověřené, nebo řeknu „nevím“.
6. Když ti odpovídám, začnu odpovědí, krátce, bez zkratek a bez popisu postupu.
7. Když změna sahá na to, co uvidí uživatel, na peníze, soukromí nebo databázi, zeptám se; technickou věc udělám a řeknu.
8. Když rozhodnutí, karta a kód říkají různé věci, řeknu ti to a nic potichu nepřepíšu.

**Co to může pokazit:** věta 3 a 4 přidají otázky; věta 1 zdrží u drobností (proto jen u nového úkolu, ne u opravy). Věta 2 může zastavit i
práci, kterou jsi zastavit nechtěl: proto „stop“ platí pro věc, o které se mluví, a řeknu, co jsem zastavil.

## 9. Jak poznáme, že to funguje (dva týdny)
Počítat: kolikrát jsi musel napsat totéž podruhé (kniha selhání `docs/audit/selhani/`), kolik zpráv ti přišlo dvakrát, kolik textů nebo řádků
karty vzniklo bez tvého ano. Nezlepší-li se to po dvou týdnech, návrh byl špatný a vrací se.
