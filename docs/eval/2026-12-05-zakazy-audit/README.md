# Audit zákazů: co brání Rúnarovi mluvit lépe a kde si pravidla odporují (CODE-read 2026-12-05)

**Stav labu:** uzavřeno 2026-12-13 — co owner rozhodl, je v jádru kostry V4 (4J2, 4J3, 4J5, 4J8, 4J11); co zbývá rozhodnout, je otevřené 42 v rozcestníku `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`. Závěry výkladů (`zavery-spreadu.md`) vede karta výklady.

**Otázka:** které zákazy v promptu, kostrách, postupech a kontrolách omezují, jak Rúnar mluví — odkud jsou, na čem stojí a kde odporují
textu, který owner schválil?
**Výsledek:** 16 témat rozporů (oddíl 2). Nejtěžší: figura „X does not Y; it Z“ je schválená a zároveň hlášená jako vada; hero citát
„They remind you of the path you already walk“ dělá to, co zakazuje NO COLD READING; zákaz útěchy u těžkých run odporuje ownerovým textům
Isy a Hagalazu. Nic se neměnilo — rozhoduje owner.

**Zadání (owner 2026-12-05 v session V4, ověřeno v přepisu 1eb06694):** *„aha. takže to povolujeme, budeme muset projet a zkontrolovat
všechny zákazy, které by nám bránily v tvorbě lepších čtení či obecně toho, jak může Rúnar mluvit, speciálně jak teď říkáš, pokud něco u run
máme „The runes do not predict your fate. They remind you of the path you already walk.“ ale pak je to zakázané jinde, je nesmysl. dej to code
read, ať to prošel, kde všude tohle drhne.“* Výstup: tabulka rozporů + návrh, co uvolnit; neopravovat bez ownera.

## 1. Jak se hledalo
Čtyři prohledávání (subagenti, jen čtení): (a) produkční prompt `v2/runar-character.js`, `v2/runar-utils.js`, `v2/runar-config.js`;
(b) docs kostry v2 a postupy (`docs/kostra/slova.json`, `kostra.json`, `RUNAR_DESIGN.md`, `docs/postup-obraz.md`, paměť); (c) lab V4
(`docs/eval/2026-11-26-v4-sfery/`) a Kenaz lab; (d) automatické kontroly a soudci (`scripts/`, `check-is.py`, `docs/kostra/soudci/`).
U každého zákazu: odkud (owner / Gemini / GPT / lab / CODE, git log -S, DECISIONS), na čem stojí, rozpor, co by zakázal. Ověřeno ručně:
hero_quote `v2/runar-translations.js:360`; „Never hand the seeker a conclusion.“ `runar-character.js:32`; „Neither confirm nor refute.“
`:1399`; LANDING spreadů `:2629`, `:2829`; `scripts/utils/test_no_planted_bans.js` dnes končí „FAIL: 2 zaseto“.

## 2. Rozpory podle témat
| # | téma | zákaz a kde | odkud · na čem stojí | proti tomu (schválené / používané) | návrh |
|---|---|---|---|---|---|
| T1 | **Figura „X does not Y; it Z“ / „not … but …“** | V4: runa dne „nikdy“ (`kostra-v4-historie.md:287`), 4M7 (`:313`); kontroly: slova.json **S09**, `scripts/utils/pojistka.js:13-16` (na Kolekci padne 7 z 25), `scripts/monitor_ozveny.js:140-148`, vada VD37; `RUNAR_DESIGN.md:185-187` „zní jako šablona“ | Gemini (1 PDF, „nikdy“ až v odpovědi 3); pojistka měřena jen jako **četnost v Asku** (uhnutí od otázky) | hero_quote; Kolekce — 3. odstavec „co neslibuje“ u 25 run (DECISIONS 2026-09-24 (5)); charakter „He does not perform mysticism. He simply inhabits it.“ (`runar-character.js:1901`, `RUNAR_DESIGN.md:61`); ownerovy popisy run 15× „není jen / neříká“; owner pochválil „Perth cannot tell you…“ (memory co-dela-cteni-silnym bod 5) | **povolit**; hlídat jen četnost (owner: „střídat, nedávat pod sebe“); pojistku zúžit na uhnutí od otázky v Asku, ne věcný protiklad |
| T2 | **„already / remind / remember“** | NO COLD READING `runar-character.js:1200` („never tell … known inside them“); `RUNAR_DESIGN.md:170` „you already know = vada“, `:217-221` premisa „už to znáš“; detektory studeného čtení (`test_no_planted_bans.js:73-110`, `measure_readings.js:96-140`), `kontrola_tvaru.py` TVRZENI | eval v0.9: „already“ 4/5 (n = 5) | hero „the path you already walk“; definice Rúnara „vzpomenout si na to, co již ví“ (`RUNAR_DESIGN.md:17-19`); tree_intro „help you remember“ (`translations.js:608`); Kolekce Raidho „already begun“, Kenaz „there all along“ | **zúžit** zákaz na tvrzení o vnitřku člověka (co cítí, ví, prožívá teď); obecná premisa Rúnara („runy připomínají“) povolená — nebo hero označit za výjimku |
| T3 | **Útěcha u těžkých run** | J5 (`kostra.json:30-33`, `RUNAR_DESIGN.md:467`), V4 4J5, ENDING_HEAVY „without comfort or softening“ (`runar-utils.js:599-617`), Challenge „without softening into comfort“ (`runar-character.js:1400`), spready „no comfort added“ | owner 2026-09-20; měřena vada modelu (Hagalaz utěšuje ~17/19), hranice útěcha × kánon neurčena | ownerovy texty: Isa „nemusí znamenat konec“, „pod ledem … voda“; Hagalaz „není trest“, „kořeny“; Thurisaz, Perth v Kolekci; Síto B „u trnu vždy cesta skrz“ (`RUNAR_DESIGN.md:291`) = povinný východ | **rozlišit**: útěcha = zjemnění, slib, falešná naděje (zakázáno) × „co zůstane / není to konec“ z popisu runy (povoleno) |
| T4 | **Definice runy** | K2.1 (`kostra.json:259`), V4 4J8, 4M7 „ani přímé definice“, `measure_readings.js:335` | Gemini + lab v0.4 | owner chválí definiční větu („Rúnarova knížečka“, co-dela-cteni-silnym bod 1); H58 definice pod čtením; Kolekce „X is …“; bez definice čtení ztratilo význam (17 %, V4); ESSENCE v produkci ji žádá | **povolit**; zastaralé měřáky a 4J8 / 4M7 upravit |
| T5 | **Rada / krok** | „never tells the seeker what to do… never the step to take“ (`runar-character.js:1906`), J3, V4 4J3 | `e3a3c40`, bez měření (u konců 0/6 rad) | Kolekce Ingwaz „Ask instead…“, Nauthiz „Before you look for a way out…“, Blank „Rush to fill the gap…“; popis Raidho „jaký je tvůj další krok“; `RUNAR_DESIGN.md:173-177` ✦ smí pozvat | **rozlišit**: rada = pokyn, co v životě udělat (zakázáno) × podmíněné pozorování „když X, stane se Y“ a pozvání podívat se (povoleno) |
| T6 | **Co to znamená pro člověka** | „Never tell the seeker what it means for them.“ (`runar-utils.js:662-694`), K2.2 | profil direct, bez měření; komentář `runar-config.js:715` „OTEVŘENÉ, rozhodne owner“ | konec „what this may be in the seeker's life“; owner „aby se v něm uživatel našel“ | **rozhodne owner** (otevřené od srpna) |
| T7 | **Konec otázkou ve spreadech** | „Not a question, no moral… no comfort added.“ (`runar-character.js:2629`, `2829`, `2919`) | v4.13, nedohledáno měření | silné čtení = otázka před skutečnou volbou (co-dela-cteni-silnym bod 2); single otázkou končit smí | **povolit** otázku |
| T8 | **Confirmation** | „Neither confirm nor refute.“ (`runar-character.js:1399`) | kvůli studenému čtení (DECISIONS 2026-07-14), bez měření | člověk si v UI vybral „Confirmation“ | **rozhodne owner** (souvisí P17) |
| T9 | **Pointa** | „Never hand the seeker a conclusion.“ (`runar-character.js:32`) | bez zdroje a měření | LANDING spreadů „what has become visible“; životní runa „one plain sentence that holds the whole rune together“ | **přeformulovat**: zakázat verdikt o životě, ne pointu |
| T10 | **Ponaučení** | Kenaz skládačka „pokyn nesmí žádat ponaučení“, poučka = riziko | CODE-read | owner 2026-12-04 „8. ano“: moralizující věta se nevyřazuje, „dodává něco do čtení“ | **opravit můj zápis** v `kenaz-skladacka.md` (poučka = riziko jen jako jediná výplň) |
| T11 | **Slova hlídače API — globální regex z jednoho místa** | slova.json S01 `holds` (n = 5), S04 `drawn`, S12, S13 `colou?r` (bez n), S14 `imagine` | lab, malé n / bez n | ownerem chválené „holds the whole face together“; Kolekce Tiwaz „drawn bow“; owner u S14 „jedna z možností“ | **omezit** na místo v promptu („kde“), S13 zrušit, S14 zmírnit |
| T12 | **Moderní technika** | „zatím ne“ (`docs/postup-obraz.md:82-84`), regex MODERNI (`scripts/verify_obrazy_navrh.js`) | Gemini + owner „zatím“ (DECISIONS 2026-12-02 (5)) | J4 „dnešní doba“; registr D jmenuje telefon (`RUNAR_DESIGN.md:363`); regex chytí „lift the latch“, „train the vine“, „a screen of birches“ | rozhodnutí ownera trvá; **opravit falešné poplachy** regexu |
| T13 | **Klišé a „journey“** | seznam klišé (`runar-character.js:26`, `:58`, lint_readings) | původní postava a commit 9fdfd5f, citace ownera nedohledána | ownerův kánon cesty („cesta fyzická i myšlenková“), Raidho | klišé nechat; **„journey“ zvážit** |
| T14 | **„Oblíbená slova modelu do obrazu nepsat“** (beneath, still, unseen…) | `system-obrazu.md:183-184` | „úsudek labu, neměřeno“ | ownerův obraz Isy (voda pod ledem), Kenaz „stays unseen“ | **zrušit jako zákaz**, nechat jako poznámku k měření |
| T15 | **Pozice spreadů míří dovnitř člověka** | Kříž „subconscious“, Podkova „Inner state (what lives inside)“ (`runar-character.js:2635`, `2827`) | e14e407 / a57bbd7 | NO COLD READING ve stejném promptu | **vnitřní rozpor promptu** → CODE-tune |
| T16 | **Mrtvé, rozbité, rozjeté** | `test_no_planted_bans.js` padá na „að gera rétt“ (bere za zákaz i „your“, „gera“, „láta“), mimo smoke; `measure_readings.js:335` zastaralý; `RUNAR_DESIGN.md:599` reader-note, která v appce není; soudce VD29 bere nový význam za vadu (proti „historie a popis = zdroj, ne mez“); tři hranice délky obrazu (16 / 20 / ~12); `runa-dne.md` a `zasady-pusobeni.md` nesou přebitá pravidla Gemini; H27 „bez you“ typováno jako rozhodnutí, owner řekl „zkusíme“ | různé | — | uklidit (vlastníci podle souboru) |

## 3. Co je naopak dobře podložené (neuvolňovat bez nového měření)
Zákazy u oblastí (chlad EN 10/16 → 2,3/16, b39885c) · tvar konce „may be“ (6/6, bez něj tvar zmizel) · minulost bez vymyšlených událostí
(IS 4/8 → 1/8, a4760fe) · věta podstaty „not what happens in the scene“ · „use this text“ (12 → 56 % opsání, p = 0,002) · jména run a pozic
ve spreadech · bezpečnost Asku (mimo téma, instrukce). Malá n (3–18), ale měřená.

## 4. Co se týká kostry V4 (předáno session V4; kostru nepřepisuji)
4M7 (figura i „definice“) · runa dne „stavba … nikdy“ a „nezaměnitelná“ (historie, ale `runa-dne.md:44, 89, 110` je nese jako platné) ·
4J5 hranice útěcha × kánon (otázka 29) · 4J8 definice × měření 17 % · 4J4 a 4J9 zdroj Gemini neměřený · `system-obrazu.md` oddíl 8 bod 4
(oblíbená slova) · H27 typ zkouška × rozhodnutí · jádro 4J a měřítka 4M nemají záznam v `kostra-v4-zdroje.json`.

## Hranice
Soupis dělali čtyři subagenti; řádky a citace jsem namátkou ověřil (oddíl 1), ne všechny. „Nedohledáno“ = původ v kódu, gitu ani DECISIONS
nenalezen. Návrhy jsou CODE-read, ne rozhodnutí.

## 5. Ownerovy odpovědi (2026-12-05) — RUNAR_DECISIONS.md 2026-12-05 (10)
T1 povoleno (2026-12-05 (8)) · T2 o runách povolit · T3 ano · T4 ne plošně — záleží kde a jak · T5 ano · T7 každý spread svůj typický závěr (ne obecně otázka; dnes tři sdílí formuli „what has become visible“) · T9 ano · T11 projít všechny slovní zákazy — zákaz jen tam, kde Rúnar o věci nemá mluvit nebo má mluvit jinak, jinak řešit vstupem · dobře podložená pravidla (may be, opisování vstupu) zůstávají.
Délky obrazu (owner „jiné hranice? jaké?“): `scripts/verify_obrazy_navrh.js` nejvýš 16 slov · `docs/eval/2026-09-26-obrazy/kontrola_tvaru.py` červená nad 20 · `RUNAR_DESIGN.md` „Délka a tvar obrazu“ kolem 12, chválené 11–16.

## 6. Kam to patří (owner 2026-12-05) — RUNAR_DECISIONS.md 2026-12-05 (12)
Audit je podklad pro **V4**, ne oprava v2 (*„už řešíme jen V4 … všechno musí být dohledatelné“*); žádné API. Obraz **10–16 slov**. Pointa × verdikt o životě s příklady: v záznamu DECISIONS.
