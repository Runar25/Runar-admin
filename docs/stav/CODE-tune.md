# CODE-tune — stav
**Aktualizováno:** 2026-12-27 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-28

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** krok 1 běží od 2026-12-25 (DECISIONS 2026-12-25 (1), vypínač `hooks/claude/mene-textu.json`). Po 2027-01-01 změřit `mereni_napravy.py 2026-12-26` (proti 18 200 znaků, 63 vrácených a 22 zhuštění na 100 zpráv), výsledek ownerovi; pak šest vět do CLAUDE.md podle `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2, zároveň smazat, co nahrazují. Do té doby CLAUDE.md neměnit.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Přihlášení a start appky** (DECISIONS 2026-12-25 (2)): po dalších dnech se podívat do `ops_events` na `repeat sign-in` (prázdné úložiště = maže ho telefon, plné = zmizela relace). iPhone napřed krátce ukáže prázdnou plochu (řešit, jen kdyby vadila).
- **Nový vzhled** (DECISIONS 2026-12-26 (4), (5), 2026-12-27 (2), (7)): počkat, co owner řekne po vyzkoušení v telefonu (start, posun, ‹ BACK a krok zpět na iPhonu, „Aa“, deník, Kolekce a stojan run). Cormorant ve `v2/fonts/` zůstává kvůli generátoru karet a starým náhledům.
- **Údržba 2026-12** hotová (DECISIONS 2026-12-26 (6), `docs/udrzba/2026-12.md`), další do 2027-01-27. `claude-proxy` a `elevenlabs-proxy` nasazené 2026-12-27; po prvním čtení a hlasu zkontrolovat log. Opravy pro CLAUDE.md jsou ve zprávě.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): `udrzba.py --uklid`, lhůta 14 dní běží od údržby.
- E-mail testerům o nové adrese: dva koncepty v Gmailu runar@ (IS, EN) přepsané 2026-12-27 i pro lidi bez účtu, odesílá owner; Site URL už je nová (ověřeno), v konceptech ještě opravit odkaz.
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.

## Pozor na
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody. Do 2027-01-01 dává jen odkaz: pravidlo si otevři sám.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-19** (2026-12-24, odolnost) Udělat druhou část zkoušky odolnosti, s přihlášeným účtem, na zkušební kopii databáze?
- **T-28** (2026-12-27, nasazování; owner: „mozna muzes provadet commity novych verzi v casovych intervalech?“) Vydávat novou verzi appky nejvýš jednou denně, večer, a hned jen vážné chyby? Od 2026-12-21 šly 1–4 denně, 2026-12-27 tři za 82 minut.

## Zodpovězeno
- (2026-12-27) T-26: „ano, nasaď i těch 13 funkcí“ → nasazené a ověřené (DECISIONS 2026-12-27 (6)).
- (2026-12-27) T-27: „kombinace 1 a 2. plus moje uprava“ → postavené (DECISIONS 2026-12-27 (4)); počkat, co řekne po vyzkoušení na starším iPhonu.
- (2026-12-27) T-25: „ano, nasaď“ → nasazeno; T-16: „nech je tam ale priprav novy email“ → příjemci zůstali, text nový.
- (2026-12-25) T-24: „dame jedna.“ → tlačítko runy dne roste málo (86 → 100 %), tak je v appce.
- (2026-12-25) T-22: „runar speaks vzpada nejlepe“ → A s jeho pořadím; T-23: „delsi varianta … po uzavreni apky a calm po znovunacteni“ → zavedené.
