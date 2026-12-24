# CODE-tune — stav
**Aktualizováno:** 2026-12-24 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-19

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Přechod na Cloudflare (T-6 „ano, začneme“):** projekt `hosting/` + `scripts/appka_nasad.py` nahrané na `runar-app.therunekeeper.workers.dev` a ověřené (DECISIONS 2026-12-22 (1): Workers, ne Pages). Telefon OK (owner 2026-12-22, Android i iPhone). Doménu therunekeeper.com řídí od 2026-12-22 Cloudflare (nameservery přepnul owner, záznamy sedí: `node soukrome/dns/porovnej.js`); hlavní adresa je od 2026-12-23 `app.therunekeeper.com`, stará na ni přesměruje (DECISIONS 2026-12-23 (3)). Nahrávání po každé změně: `.github/workflows/appka-cloudflare.yml` (DECISIONS 2026-12-23 (1)). DNSSEC i nahrávání z GitHubu běží a jsou ověřené. Dál zbytek kroku 8 (`RUNAR_BACKLOG.md` „Plán infrastruktury před spuštěním“: Site URL v Supabase ukládá owner), pak repo soukromé (s ním BACKLOG „Actions jen hlášení“) a F4. Nameservery, DNS a soukromé repo jen s novým „ano“ ownera. Místní náhled: `preview_start` „cf-appka“.
- **Úvodní obrazovka (T-17):** vyzkoušená kopie, 0 posunů: skripty z hlavičky na konec, `html.uvod` skryje vše kromě Rúnara, dokud nejsou písma a profil (1–3 s). Ikony pod NOVÝM názvem souboru (Chrome 144 jinak změnu nepozná), iPhone startup obrázek; ověřit i přihlášeného. Obrázek: `Claude outputs/2026-12-24-uvod-runar-dnes-a-navrh.png`.
- **Údržba týdně** (owner přes CODE-read 2026-12-24 „10. jednou tydne. max jednou na za tydny“): po potvrzení druhé půlky u CODE-read změnit `RUNAR_UDRZBA.md` a `BEHY.udrzba` (`ops_souhrn.ts`) a nasadit.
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

## Zodpovězeno
- (2026-12-23) T-15: „ano, přepni hlavní adresu na app.therunekeeper.com“ → přepnuto.
- (2026-12-23) T-14: „9. ano“ → DNSSEC platí po celé cestě (DS u GoDaddy vložil owner).
- (2026-12-23) T-13: „ano, priprav automaticke nahravani na cloudflare“ → hotové, klíč vložil owner.
