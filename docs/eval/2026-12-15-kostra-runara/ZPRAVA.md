# Přestavba na kostru celého Rúnara — závěrečná zpráva (2026-12-16)

**Vlastní jen:** výsledek přestavby, zkoušky a slabiny. Plán a průběh: `README.md` v téže složce. Co platí, je od teď v `kostra/`.

## 1. Co je hotové (commity CODE-tune 2026-12-16)
| krok | výsledek | commit |
|---|---|---|
| K6 DECISIONS | 14 892 → ~200 řádků; drží 7 dní, starší v `docs/archive/RUNAR_DECISIONS-RRRR-MM.md` (obsah i pořadí ověřeny spojením); archivátor `scripts/utils/rozhodnuti.py`, čtení celé historie `rozhodnuti.js`; samotest ve smoke | 63f6c35, 66abdc8 |  <!-- doc-links:ok 2026-12-16 záměrně: vzor jména archivu -->
| K2 + K3 kostra | `kostra/KOSTRA.md` (jediný rozcestník obsahu) + `kostra/runar.md` (kdo je Rúnar, jak mluví, co čtení musí) v EN, IS kostry; CLAUDE.md je importuje → každá session je má od startu i po compactu; definice „druh čtení“ přešla z RUNAR_DESIGN.md na kartu | 11413ab, 99534b1 |
| pravidla pro texty | `kostra/pravidla-textu.json` — 13 pravidel (T01–T13) s naším výkladem, váhou, vzory a odmítnutými větami; `scripts/verify_pravidla_textu.js` (pre-commit, smoke); kontrola obrazů bere vzory času a techniky z dat | 11413ab |
| K1 nové dokumenty | `scripts/verify_ulozeni.js` (E): nový kořenový `RUNAR_*.md`, nová složka v `docs/` nebo karta, kterou rozcestník nejmenuje, zastaví commit | 3fcfa78 |
| K4 rejstřík | od H167 povinné pole `vyklad` (EN — jak tomu rozumíme) a `vaha` v `kostra-v4-zdroje.json` | d2bfb75 |
| K7 rozcestník | MEMORY.md už jen pracovní rozcestník; §20: při sporu produkce → karta → záznam | 99534b1 |
| K8 hledání | `uz_vime.js` vypíše nejdřív „CO PLATÍ — karty kostry“; české a anglické pojmy karet jako synonyma | 87c6c0d |
| K9 laby | 87 labů bez práce 14+ dní dostalo „Stav labu: uzavřeno“ (řádek v README, nic se nemaže) | c938f54 |
| K5a české zdroje | obrazy napětí, cesty run, moderní významy, vysvětlivky básní = „jen český původ“ (EN vzniká v hesle runy); `RUNAR_SPREADY.md`: Kříž „jak se čte“ = appka dnes, „mapa 25×25“ pro V4 změněna (H155) | abd473b, fca3235 |
| K10 hooky | hook pravidel při dotyku: kus, který session viděla, jen nadpisem; výpis nad 6 000 znaků jen nadpisy (dřív stěna 15 000+); „podobná místa“ nehledá v DECISIONS | d894f48, abcc036 |

## 2. Zkoušky
1. **Orientace (plán oddíl 5), 10 otázek, jen startovní kontext.**
   - PŘED (agent se starým startem): otázky 2, 3, 4 „not in context“, 1, 5, 6, 9 jen zčásti — o Rúnarovi věděl jen „AI průvodce runami“.
   - PO (přesný startovní text nové session, `scratchpad/start_kontext.txt` sestavený z CLAUDE.md s importy + MEMORY.md): 9 z 10 správně
     s odkazem na kartu; chyběla jen „životní runa v dnešní appce“ → doplněno do rozcestníku (74ddad2).
   - Hranice: PO byl subagent nad sestaveným textem, ne skutečně nová session (naplánovanou úlohu zablokoval režim oprávnění); že CLAUDE.md
     import načte při startu a po compactu, říká dokumentace Claude Code (ověřeno 2026-12-15), nezměřil jsem to na živé session.
2. **Výsledek textu (plán oddíl 8).** PŘED: životní runa Nauthiz, 0 porušení (`zkouska-pred-nauthiz.md`). PO: Zrcadlo Hagalazu — druh textu,
   jehož karta pravidla pro texty neměla — 0 porušení; agent pravidla našel sám v `kostra/runar.md` a `kostra/pravidla-textu.json` a cituje
   je (T02, T03, T05, T06, T09…) (`zkouska-po-hagalaz-zrcadlo.md`). Hranice: n = 1 na zkoušku; obrácená páka (vyndat pravidlo → chyba se vrátí)
   neproběhla — stojí další dva běhy agenta.
3. **Hooky (sum_hooku.py od 2026-12-01):** „podobná místa“ 78 zarážek, 55 % zopakováno beze změny; „pravidla oblasti“ 139, 45 % beze změny;
   „past v příkazu“ 41 a „přečti doc“ 22 — 0 % beze změny (ty fungují). Přeměřit po týdnu: `python -X utf8 scripts/utils/sum_hooku.py 2026-12-17`.

## 3. Co hotové není a proč
1. **Karty V4 jsou pořád česky** (`docs/eval/2026-11-26-v4-sfery/kostra-v4/`): právě na nich pracují dvě session; převod za ně by kolidoval.
   Obě dostaly zprávu, že kartu při přepisu píšou anglicky. Riziko: zůstane to viset → návrh v oddílu 4 bod 1.
2. **RUNAR_DESIGN.md** (948 ř., česky): identita, hlas a druh čtení přešly na kartu „Rúnar“; stavba čtení, obraz, formulář a strom v něm
   zůstávají jako jediné místo pro appku dnes (v2). Karty pro ně = další krok.
3. **RUNAR_MYTOLOGIE.md** je obsah (svět Rúnara) a česky — převod do EN čeká (rozhodnutí o rozsahu níž, otázka 4).
4. **Rejstřík ownerových slov** zůstal v labu V4 (`kostra-v4-historie.md`), ne v `kostra/`: čtou ho nástroje V4, které se právě používají.
   Povinný výklad a váha od H167 platí už teď.
5. **Dva soubory „KOSTRA.md“** (rozcestník `kostra/` a generovaný přehled pokusů `docs/kostra/`): přejmenování na `POKUSY.md` sahá do 13 souborů  <!-- doc-links:ok 2026-12-16 záměrně: navržené jméno, soubor neexistuje -->
   a generátoru, který CODE-read používá; zatím vysvětlivka v rozcestníku.
6. **Lab výkladů** (1 034 ř.) se zkrátí, až CODE-read dodá obsah karty výkladů (podnět 7.7).

## 4. Slabiny nové stavby a návrhy
1. **Převod karet V4 nemá termín** — stroj ho nevynutí, protože `kostra-v4/` není v `OBSAH`. Návrh: přidat `kostra-v4/` do `OBSAH` ve
   `verify_jazyk_ui.js` jen jako žlutý POZOR s počtem českých karet, po týdnu jako FAIL.
2. **Hook pravidel při dotyku vybírá podle cesty, ne podle práce** (45 % zarážek přejito). Dedup a strop výpisu šum zmenšily, kořen zůstává.
   Návrh: oblasti pro psaní textu spouštět obsahem zápisu (anglický text pro uživatele), ne složkou.
3. **Karta „Rúnar“ je teď jediné místo pro hlas** — kdo ji změní bez ownera, změní všechny session. Chrání ji jen to, že každý řádek nese zdroj.
4. **Zkouška orientace na živé session** — jakmile bude možné pustit novou session bez dotazu na povolení, zopakovat oddíl 2 bod 1 naostro.

## 5. Otázky na ownera
1. ❓84 — uvítací věty a „Where to start“ v appce mluví v první osobě; čtení nikdy. Nechat, nebo přepsat?
2. ❓R1 — věta nad čtením „They remind you of the path you already walk“: „the runes remind“ smí, ale „you already walk“ tvrdí něco o člověku. Nechat?
3. Má mít střed výkladu obraz (jádro 4J4 × odmítnutý Kompas v obrazech, lab výkladů 29)?
4. Mytologie: převést celý `RUNAR_MYTOLOGIE.md` do EN (+ IS kostra) hned, nebo až se bude z mytologie psát?
5. Jera, cesta 3 se semenem — plete se s Ingwaz a Berkanou; vyřadit?
6. Karta Zrcadla chce 1–2 věty (~20 slov), owner 2026-12-13 řekl „delší rozvedení“ ✦ — platí delší?
