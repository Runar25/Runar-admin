# CODE-tune — stav
**Aktualizováno:** 2026-12-24 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-20

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Úvodní obrazovka (T-17):** vyzkoušená kopie, 0 posunů: skripty z hlavičky na konec, `html.uvod` skryje vše kromě Rúnara, dokud nejsou písma a profil (1–3 s). Ikony pod NOVÝM názvem souboru (Chrome 144 jinak změnu nepozná), iPhone startup obrázek; ověřit i přihlášeného. Obrázek: `Claude outputs/2026-12-24-uvod-runar-dnes-a-navrh.png`.
- **Údržba 2026-12 má termín 2026-12-25** (poslední 2026-11-23, lhůta 32 dní, pak e-mail PROBLEM): projít `RUNAR_UDRZBA.md` A–I. `udrzba.py` nezná `--help`, spustí celou automatickou část. Zná už jeden rozdíl: nasazený `claude-proxy` nese smazaný kód stop bot (ed07766), na čtení bez vlivu, srovná ho příští nasazení.
- **Četnost údržby (T-20):** ownerovo „10. jednou tydne. max jednou na za tydny“ odpovídalo na úklid dvojic a starých věcí (CODE-read 2026-12-24 10:29), druhou půlku nepotvrdil. Do odpovědi platí 32 dní; pak `RUNAR_UDRZBA.md` a `BEHY.udrzba` (`ops_souhrn.ts`) najednou a nasadit.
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
- **T-20** (2026-12-24, údržba) Má být týdně jen levný úklid změn a pravidel (nejdéle po dvou týdnech) a celá údržba dál jednou za měsíc?

## Zodpovězeno
- (2026-12-23) T-15: „ano, přepni hlavní adresu na app.therunekeeper.com“ → přepnuto.
- (2026-12-23) T-14: „9. ano“ → DNSSEC platí po celé cestě (DS u GoDaddy vložil owner).
- (2026-12-23) T-13: „ano, priprav automaticke nahravani na cloudflare“ → hotové, klíč vložil owner.
