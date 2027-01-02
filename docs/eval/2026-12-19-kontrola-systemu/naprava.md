# Jedna náprava, verze 2 (CODE-v4, 2026-12-24)

**Stav:** schváleno ownerem 2026-12-24 (H245, *„Ano, platí“*). Provedené: řádky karet bez ano označené jako návrh. **Krok 1 zapnutý 2026-12-25** (CODE-tune, commit 75416e4, `RUNAR_DECISIONS.md` 2026-12-25 (1); vypínač `hooks/claude/mene-textu.json`): měří se od 26. 12. do 2027-01-01. **Krok 2 hotový 2027-01-02:** šest vět stojí na začátku CLAUDE.md (owner *„ano“*, T-60; CODE-tune, commit 16c71c1, `RUNAR_DECISIONS.md` 2027-01-02 (5); jestli pomohly, vyhodnotit 2027-01-16). Rozhodnutí: `RUNAR_DECISIONS.md` 2026-12-24 (6).
**Zadání:** owner 2026-12-24 *„udelej z toho celistvou napravu!“* a k verzi 1 *„podrob to kritice, slava a silna mista! jde to jeste lepe? udelej!“*.
Verze 1 je v gitu (commit 94cbc20). Měření a dřívější návrhy: [proč to brzdí](../2026-12-24-proc-to-brzdi/README.md) ·
[pravidla po jednom](pravidla-po-jednom.md) · [kontrola systému](README.md). Čísla níž skládá `mereni_napravy.py` (přepisy od 20. 12.).

## Kritika verze 1
**Silná:** jeden dokument místo tří · nic se nemaže, vše jde vrátit · „platí jen ano k přesné větě“ míří přesně na jeho stížnost · čísla, podle kterých se pozná výsledek.

| # | slabé místo | doklad | opraveno |
|---|---|---|---|
| 1 | chyběla věta proti dvěma nejčastějším stížnostem: zahození toho, co se povedlo, a nečtení zápisů | owner 12-23 *„zahodil si co se do ted povedlo“*, *„nic nectete“* | věty 1 a 2 |
| 2 | dvě věty nic nového nepřinášely (ověřené tvrzení; ptát se na peníze a uživatele): už platí jinde a selhání k nim nemám | test „jakou chybu zastavilo“ | z jádra pryč, zůstávají, kde jsou |
| 3 | „místo dnešních míst“ bez seznamu míst, takže by jen přibyl text | — | u každé věty, co nahrazuje |
| 4 | chyběla zkouška výsledku; čísla o textu neříkají, jestli je čtení lepší | — | krok 3 končí čtením |
| 5 | úklid všech témat před další prací = týdny bez pokroku v appce | práce na appce klesla z 80 % na 10 % změn | jen řádky potřebné pro nejbližší čtení |
| 6 | „nic ke zprávám od strojů“: skoro celá ta úspora je ve zprávách od jiné session, ne od úloh na pozadí | paměť 2 149 z 2 476, runy 1 511 z 2 101 | místo ladění čtyř bloků je vypnout na týden |
| 7 | pět změn najednou, sám jsem psal „jedna změna, jedno číslo“ | — | krok 1 jde sám, věty až po něm |
| 8 | měřicí skript ležel v dočasné složce, za týden by nebyl | — | `mereni_napravy.py` vedle tohoto souboru |

## Náprava

### Krok 1 — jedna vratná změna: méně textu (nastaví CODE-tune), na týden
1. **Vypnout** vše, co se přidává k ownerovým a cizím zprávám (paměť, souhrny run, „co už víme“, kostra V4). Zůstane jeden řádek o změně systému.
2. Připomínka u nástroje: jen odkaz. Po zhuštění: jen ownerovy poslední zprávy a další krok, do 2 500 znaků.
3. Kontrola na konci nevrací zobrazenou zprávu; vadu připomene v dalším tahu.
4. Každé téma nová konverzace; tahle po nápravě skončí.

| číslo | dnes | cíl |
|---|---|---|
| přidaného textu na ownerovu zprávu | 18 200 znaků | do 3 000 (odhad) |
| zpráv vrácených kontrolou na 100 ownerových | 63 (97 ze 155) | 0 |
| zhuštění paměti na 100 zpráv | 22 | pod 12 |

**Cena:** bez připomínek se může vrátit stará chyba, nejspíš navržení už zamítnutého. Bez vracení projde zpráva s vadou podoby (nejčastěji skrytá otázka 28×,
zmínka cizí práce 22×, neúplná cesta 14×) a opraví se až příště. Co se po týdnu vrátí, zapne se zpátky, po jednom.

### Krok 2 — co platí (po ownerově ano)
Šest vět na začátek CLAUDE.md, které se po zhuštění samo znovu načte (dokumentace Claude Code, memory):
| # | věta | nahrazuje |
|---|---|---|
| 1 | Než na tématu něco udělám, přečtu, co je u něj zapsané, a řeknu jednou větou, co je dohodnuté jako další krok. Jde-li úkol jinam, zeptám se. | memory `napred-existujici-postup`, `napred-dohledej-co-uz-je` |
| 2 | Nový text vychází z poslední verze, která se povedla, a mění jen to, co jsi vytkl. Po pochvale se zeptám, jestli takhle platí. | řádek „Pozor na“ ve stavu lane |
| 3 | Řekneš-li stop, nic k té věci nezapíšu ani nepošlu, dokud neřekneš jinak. | nikde dnes není |
| 4 | Platí jen to, na co jsi řekl „ano“ jako na přesnou větu. Otázka nebo nápad se zapíše jako nápad. | memory `ownerovo-slovo-neni-spec`; KOSTRA.md „nový výrok → řádek karty“ |
| 5 | Jak to má být, říká tvoje poslední potvrzené slovo; jak to funguje teď, appka. Liší-li se, řeknu to. | CLAUDE.md §20 a KOSTRA.md „vyhrává produkce“ |
| 6 | Odpovídám nejdřív na otázku, krátce, bez zkratek a bez popisu, co jsem dělal. | memory `write-for-owner-not-process` |

Dřívější pravidla o podobě zpráv (čísla u bodů, celá cesta, žádné okno s otázkou, čtení jen anglicky, zprávu jednou) platí dál.
**Karty:** řádek bez ownerova „ano“ dostane značku návrh; nic se nemaže; nový říká, který nahrazuje. Kontrola při zápisu: platný řádek jen tehdy, když
stroj najde moji zprávu s tou větou pod číslem a ownerovu odpověď s „ano“ k tomu číslu.

**Postaveno 2026-12-25** (H247, *„Ano, postav“*): kontrola karet `scripts/verify_kostra_v4.js` + `scripts/utils/ano.py`, záznamy v `docs/eval/2026-11-26-v4-sfery/kostra-v4-ano.json`, pouští ji smoke při odeslání. Ukazuje se anglický text řádku, ne překlad (H248). Šest vět do CLAUDE.md přišlo 2027-01-02.

### Krok 3 — zpátky k práci a zkouška
1. Potvrdit jen řádky, které potřebuje **jedno čtení** (asi 10–20, po deseti); s nimi rozpory a věci zapomenuté v labech, které se čtení týkají.
2. **Zkouška:** nová konverzace napíše jedno čtení jen z potvrzených řádků. Teprve ownerův verdikt nad ním říká, že náprava funguje.
3. Ostatní témata se potvrzují, až na ně přijde řada. Do zkoušky platí ownerovo stop (žádné jiné texty).

## Zvážené a odmítnuté
- Vestavěná pravidla podle souboru (`.claude/rules/`) místo vlastního hooku: načtou se jen při čtení a zápisu nástrojem, ne při zápisu skriptem, a JS se tu píše skripty.
- Dohlížející session, nový seznam „platí“ vedle kostry: owner odmítl; kostra hierarchii má, chybí jí „ano“.

## Kde to selže i tak
Věty jsou text a model je může přejít; strojem je hlídaný jen zápis do karet. Stroj pozná, že „ano“ zaznělo, ne že bylo pochopené.
**Po dvou týdnech:** kolikrát owner napsal totéž podruhé · platné řádky bez jeho ano (cíl 0) · tři čísla z kroku 1. Nezlepší-li se, vrací se to.
