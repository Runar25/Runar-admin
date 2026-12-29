# CODE-tune — stav
**Aktualizováno:** 2026-12-29 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-42

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** krok 1 běží od 2026-12-25 (DECISIONS 2026-12-25 (1), vypínač `hooks/claude/mene-textu.json`). Po 2027-01-01 změřit `mereni_napravy.py 2026-12-26` (proti 18 200 znaků, 63 vrácených a 22 zhuštění na 100 zpráv), výsledek ownerovi; pak šest vět do CLAUDE.md podle `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2, zároveň smazat, co nahrazují. Do té doby CLAUDE.md neměnit.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Přihlášení a start appky** (DECISIONS 2026-12-25 (2)): po dalších dnech se podívat do `ops_events` na `repeat sign-in` (prázdné úložiště = maže ho telefon, plné = zmizela relace).
- **Nový vzhled** (DECISIONS 2026-12-26 (4), (5), 2026-12-27 (2), (7)): počkat, co owner řekne po vyzkoušení v telefonu (start, posun, ‹ BACK a krok zpět na iPhonu, „Aa“, deník, Kolekce a stojan run).
- **Údržba 2026-12** hotová (DECISIONS 2026-12-26 (6), `docs/udrzba/2026-12.md`), další do 2027-01-27. `claude-proxy` a `elevenlabs-proxy` nasazené 2026-12-27; po prvním čtení a hlasu zkontrolovat log. Opravy pro CLAUDE.md jsou ve zprávě.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): `udrzba.py --uklid`, lhůta 14 dní běží od údržby.
- **Zkouška odolnosti** (DECISIONS 2026-12-27 (9)): hotová; zkouška nad noční zálohou 2026-12-28 prošla i bez `--sql`.
- **Appka jednou denně** (DECISIONS 2026-12-27 (8)): 2026-12-29 po 20:00 UTC ověřit nahrání (`appka_nasad.py --over`): panel návodu, okno runy, poznámka u čtení (DECISIONS 2026-12-29 (1)).
- **Hlas** (DECISIONS 2026-12-27 (10)): opravený ve v1004, skutečný nový hlas zatím nikdo nepustil; po prvním zkontrolovat log `elevenlabs-proxy` („voice timing“).
- **Prohlížeče kontrol** (owner 2026-12-27 „omez ty prohlizece hned“): fronta `scripts/utils/prohlizec_fronta.js`; selhání hlídačů teď hlásí stroj (DECISIONS 2026-12-28 (1)). Po noční záloze 29. 12. ověřit `talks_backup` a `deploy_drift` v `ops_events` a že nevznikl `_provoz.txt` (2026-12-28 (2), (4)).
- **Supabase Pro** od 2026-12-28 (DECISIONS 2026-12-28 (3)): limity v ranním souhrnu změněné; ověřit v souhrnu 2026-12-29.

## Pozor na
- T02 v `kostra/pravidla-textu.json` má v allowed příklady s „you“. Potvrdí-li owner pravidlo o oslovení u jedné runy, navrhnout příklad bez něj; změna T02 jen s jeho „platí“.
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody. Do 2027-01-01 dává jen odkaz: pravidlo si otevři sám.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-34** (2026-12-28) Dát svíčku svisle i do čtení a do otevřeného záznamu deníku?
- **T-42** (2026-12-29, náhled `prostredi-v4`, část 2) Význam runy u výkladu: ťuknutý kámen vystoupí doprostřed a ostatní zmizí?

## Zodpovězeno
- (2026-12-29) T-39 „rub kamen vyhrava“, T-40 a T-41 kruh (DECISIONS 2026-12-29 (3)).
- (2026-12-29) T-37: „je dobra. pouzijem“ → postavené; T-38: „sql hotovo.“ → ověřené.
- (2026-12-28) T-36: „kolekce 3. nejlepsi!“ a T-35: „10. chtel jsem ke cteni.“ → postavené (DECISIONS 2026-12-28 (7)).
- (2026-12-28) T-33: „zapis to do backlogu“ → v BACKLOGu.

