# CODE-tune — stav
**Aktualizováno:** 2026-12-24 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-21

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému (T-21):** `docs/eval/2026-12-19-kontrola-systemu/naprava.md`, DECISIONS 2026-12-24 (6). Po ano krok 1 (`runar-oznameni.py`, `pravidla_pri_dotyku.py`, `runar-context.py`, `runar-zprava-check.py`, jeden vypínač), hlídač API a commitů beze změny; šest vět do CLAUDE.md až po týdnu, ať se měří jen jedna změna.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Úvodní obrazovka (T-17):** vyzkoušená kopie, 0 posunů: skripty z hlavičky na konec, `html.uvod` skryje vše kromě Rúnara, dokud nejsou písma a profil (1–3 s). Ikony pod NOVÝM názvem souboru (Chrome 144 jinak změnu nepozná), iPhone startup obrázek; ověřit i přihlášeného. Obrázek: `Claude outputs/2026-12-24-uvod-runar-dnes-a-navrh.png`.
- **Údržba 2026-12 má termín 2026-12-25** (poslední 2026-11-23, lhůta 32 dní, pak e-mail PROBLEM): projít `RUNAR_UDRZBA.md` A–I. Zná už jeden rozdíl: nasazený `claude-proxy` nese smazaný kód stop bot (ed07766), na čtení bez vlivu, srovná ho příští nasazení.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): poprvé v rámci údržby 2026-12 (`--hotovo` zapíše obojí a lhůta 14 dní začne běžet), pak `udrzba.py --uklid`.
- **Site URL** v Supabase je 2026-12-24 pořád `https://runar25.github.io` (změřeno: `/auth/v1/verify` s neplatným tokenem → Location); postup owner má.
- E-mail testerům o nové adrese: dva koncepty v Gmailu runar@ (IS, EN), odesílá owner; příjemci podle T-16.
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.
- Zkouška obnovy: probouzení Runar Testing z úlohy runar-schranka do `obnova_db.js --mesicni` (BACKLOG).

## Pozor na
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-16** (2026-12-24, e-mail testerům) Mám z e-mailu o nové adrese vyřadit eyrarpuki a kolbrun.reynisdottir1, kterým z runar@ nikdy nic nepřišlo a účet nemají, a připravit jim místo něj uvítací e-mail?
- **T-17** (2026-12-24, start appky) Postavit a nasadit úvodní obrazovku s Rúnarem i s opravou ikony?
- **T-18** (2026-12-24, start appky) Jaký název pod ikonou při startu — jen „Rúnar“?
- **T-19** (2026-12-24, odolnost) Udělat druhou část zkoušky odolnosti, s přihlášeným účtem, na zkušební kopii databáze?
- **T-21** (2026-12-24, náprava systému) Vypnout teď na týden text přidávaný ke zprávám a vracení zobrazených zpráv, a šest vět do CLAUDE.md dát až po týdnu?

## Zodpovězeno
- (2026-12-24) T-20: „ano, týdně jen úklid, celá údržba jednou za měsíc“ → zavedené.
- (2026-12-23) T-15: „ano, přepni hlavní adresu na app.therunekeeper.com“ → přepnuto.
- (2026-12-23) T-14: „9. ano“ → DNSSEC platí po celé cestě (DS u GoDaddy vložil owner).
- (2026-12-23) T-13: „ano, priprav automaticke nahravani na cloudflare“ → hotové, klíč vložil owner.
