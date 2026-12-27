# CODE-tune — stav
**Aktualizováno:** 2026-12-27 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-27

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** krok 1 běží od 2026-12-25 (DECISIONS 2026-12-25 (1), vypínač `hooks/claude/mene-textu.json`). Po 2027-01-01 změřit `mereni_napravy.py 2026-12-26` (proti 18 200 znaků, 63 vrácených a 22 zhuštění na 100 zpráv), výsledek ownerovi; pak šest vět do CLAUDE.md podle `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2, zároveň smazat, co nahrazují. Do té doby CLAUDE.md neměnit.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Přihlášení a start appky** (DECISIONS 2026-12-25 (2)): po dalších dnech se podívat do `ops_events` na `repeat sign-in` (prázdné úložiště = maže ho telefon, plné = zmizela relace). iPhone napřed krátce ukáže prázdnou plochu (řešit, jen kdyby vadila).
- **Nový vzhled** (DECISIONS 2026-12-26 (4), (5), 2026-12-27 (2)): počkat, co owner řekne po vyzkoušení v telefonu (start, posun, ‹ BACK a krok zpět na iPhonu, „Aa“, deník, Kolekce). Cormorant ve `v2/fonts/` zůstává kvůli generátoru karet a starým náhledům.
- **Údržba 2026-12** hotová (DECISIONS 2026-12-26 (6), `docs/udrzba/2026-12.md`), další do 2027-01-27. `claude-proxy` a `elevenlabs-proxy` nasazené 2026-12-27; po prvním čtení a hlasu zkontrolovat log. Opravy pro CLAUDE.md jsou ve zprávě.
- **Nápověda bez oken:** tři návrhy ukázané ownerovi (`docs/nahledy/2026-12-27-napoveda/README.md`), stavět až po jeho volbě.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): `udrzba.py --uklid`, lhůta 14 dní běží od údržby.
- **Site URL** v Supabase je 2026-12-27 pořád `https://runar25.github.io` (změřeno: `/auth/v1/verify` s neplatným tokenem → Location); postup owner má.
- E-mail testerům o nové adrese: dva koncepty v Gmailu runar@ (IS, EN) přepsané 2026-12-27 i pro lidi bez účtu, odesílá owner.
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.

## Pozor na
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody. Do 2027-01-01 dává jen odkaz: pravidlo si otevři sám.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-19** (2026-12-24, odolnost) Udělat druhou část zkoušky odolnosti, s přihlášeným účtem, na zkušební kopii databáze?
- **T-26** (2026-12-27, server) Mám nasadit i ostatních 13 serverových funkcí, aby noční hlídání přestalo hlásit rozdíl? Chování se nezmění.
- **T-27** (2026-12-27, nápověda) Který ze tří návrhů nápovědy mám postavit?

## Zodpovězeno
- (2026-12-27) T-25: „ano, nasaď“ → nasazeno; T-16: „nech je tam ale priprav novy email“ → příjemci zůstali, text nový.
- (2026-12-25) T-24: „dame jedna.“ → tlačítko runy dne roste málo (86 → 100 %), tak je v appce.
- (2026-12-25) T-22: „runar speaks vzpada nejlepe“ → A s jeho pořadím; T-23: „delsi varianta … po uzavreni apky a calm po znovunacteni“ → zavedené.
- (2026-12-25) T-17: „rikal jsem ze to chci napravit“ → úvodní obrazovka a ikona hotové; T-18: název „Rúnar“ podle doporučení, řečeno ownerovi.
