# CODE-tune — stav
**Aktualizováno:** 2026-12-25 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-23

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** krok 1 běží od 2026-12-25 (DECISIONS 2026-12-25 (1), vypínač `hooks/claude/mene-textu.json`). Po 2027-01-01 změřit `mereni_napravy.py 2026-12-26` (proti 18 200 znaků, 63 vrácených a 22 zhuštění na 100 zpráv), výsledek ownerovi; pak šest vět do CLAUDE.md podle `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2, zároveň smazat, co nahrazují. Do té doby CLAUDE.md neměnit.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Přihlášení a start appky** (DECISIONS 2026-12-25 (2)): po dalších dnech se podívat do `ops_events` na `repeat sign-in` (prázdné úložiště = maže ho telefon, plné = zmizela relace). iPhone před Rúnarem krátce ukáže prázdnou plochu; obrázek pro něj (apple-touch-startup-image) jen kdyby vadila.
- **Start appky postupně** (hlášení b4e7e933): návrhy a měření v `docs/eval/2026-12-25-start-appky/README.md`; po výběru (T-22, T-23) postavit, do té doby appku neměnit.
- **Údržba 2026-12 má termín 2026-12-25** (poslední 2026-11-23, lhůta 32 dní, pak e-mail PROBLEM): projít `RUNAR_UDRZBA.md` A–I. Zná už jeden rozdíl: nasazený `claude-proxy` nese smazaný kód stop bot (ed07766), na čtení bez vlivu, srovná ho příští nasazení.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): poprvé v rámci údržby 2026-12 (`--hotovo` zapíše obojí a lhůta 14 dní začne běžet), pak `udrzba.py --uklid`.
- **Site URL** v Supabase je 2026-12-24 pořád `https://runar25.github.io` (změřeno: `/auth/v1/verify` s neplatným tokenem → Location); postup owner má.
- E-mail testerům o nové adrese: dva koncepty v Gmailu runar@ (IS, EN), odesílá owner; příjemci podle T-16.
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.
- Zkouška obnovy: probouzení Runar Testing z úlohy runar-schranka do `obnova_db.js --mesicni` (BACKLOG).

## Pozor na
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody. Do 2027-01-01 dává jen odkaz: pravidlo si otevři sám.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-16** (2026-12-24, e-mail testerům) Mám z e-mailu o nové adrese vyřadit eyrarpuki a kolbrun.reynisdottir1, kterým z runar@ nikdy nic nepřišlo a účet nemají, a připravit jim místo něj uvítací e-mail?
- **T-19** (2026-12-24, odolnost) Udělat druhou část zkoušky odolnosti, s přihlášeným účtem, na zkušební kopii databáze?
- **T-22** (2026-12-25, start appky) Která podoba startu: A Rúnar mluví, B světlo lucerny, nebo C klid?
- **T-23** (2026-12-25, start appky) Má celý úvod běžet jen při prvním otevření dne a jindy krátce?

## Zodpovězeno
- (2026-12-25) T-17: „rikal jsem ze to chci napravit“ → úvodní obrazovka a ikona hotové; T-18: název „Rúnar“ podle doporučení, řečeno ownerovi.
- (2026-12-25) T-21: „ano, vypni to na týden, šest vět až potom“ → zapnuto do 2027-01-01.
- (2026-12-24) T-20: „ano, týdně jen úklid, celá údržba jednou za měsíc“ → zavedené.
- (2026-12-23) T-15: „ano, přepni hlavní adresu na app.therunekeeper.com“ → přepnuto.
- (2026-12-23) T-14: „9. ano“ → DNSSEC platí po celé cestě (DS u GoDaddy vložil owner).
