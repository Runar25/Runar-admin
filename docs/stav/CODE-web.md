# CODE-web — stav
**Aktualizováno:** 2026-12-28 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-22

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- v1007 (W-17 až W-19, pozadí čtení, islandské věty, „×“) je naživo od 2026-12-28 a prošla živou kontrolou EN 390 i IS 360, bez vady.
- Runes Collection, ‹ BACK a jednotný vzhled jsou naživo (v1000, DECISIONS 2026-12-27 (2)); appka i web přeměřené 2026-12-27, bez vady; ‹ BACK na telefonu ownera funguje.
- **Nový vzhled je naživo** v appce (v995) i na webu (2026-12-26; web ověřen EN i IS na 360 a 1280 px, 62 stránek bez Cormorantu).
  Čeká se na připomínky ownera. Velikost textu bere web z appky (`--read-size`), změna v appce platí i tady.
- **Supabase Pro** (DECISIONS 2026-12-28 (3)): owner uplatní kredit a přepne plán do 2026-12-31. Potom ověřit appku, `supabase backups list`, Micro a strop útraty,
  opravit cenu v `RUNAR_PRICING.md` a limity Free v ranním souhrnu (`KVOTY`, vede CODE-tune). **Od 2027-03-15 se ownera zeptat, jestli Pro zůstane.**
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd (2026-12-26 owner od Sigrún odpověď ještě nemá): až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

## Pozor na
- Vzhled, který se liší schválně, neměnit: bronzový nápis a obraz na úvodní stránce, zaoblení a bílé QR na kartě, světlý e-mail s kódem.
- **Čeká, ownerovi nenabízet** (2026-12-22): odkaz z agndofa.is a e-mail o něm pro Sigrún *„pocka“* · sítě a video *„vubec na tom nedelame“* ·
  spuštění (skryté stránky, nákup) *„zatim cekame na zpusteni. to bude trvat“* · Bing Webmaster Tools
  *„udelame pozdeji“* (2026-12-23), pár týdnů před spuštěním.
- Runa dne na web zatím ne: texty V4 jsou odložené (karta `runa-dne.md`), stavělo by se na textech, které se vymění.
- Web běží na GitHub Pages z repa therunekeeper-web; nasazuje jen `scripts/web_nasad.py`. DNS a Cloudflare vede CODE-tune.
- Soubory, logo a odkazy na appku bere web z app.therunekeeper.com (od 2026-12-23; `APP` ve `scripts/web_runy.py`, `web.js`, `<head>` stránek).
  Při zkoušce 2026-12-23 23:28 prohlížeč jednou nedostal z téhle adresy nic (ERR_CONNECTION_CLOSED), dalších 200 dotazů prošlo — opakuje-li se to, řešit.

## Otázky ownerovi
<!-- čeká: - **W-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **W-22** (2026-12-28, připomínka Supabase Pro) Mám založit jednorázovou naplánovanou úlohu na 2027-03-15? (první pokus zablokoval režim Auto)

## Zodpovězeno
- (2026-12-28) W-21: „ano, využijeme nabídku supabase.“ → DECISIONS 2026-12-28 (3).
- (2026-12-27) W-20: „ano, uprav zálohování a heslo nech stejné“ → DECISIONS 2026-12-27 (13).
- (2026-12-27) W-19: „ano, schvaluju zkrácení úvodní věty v obou jazycích“ → DECISIONS 2026-12-27 (12).
- (2026-12-27) W-17, W-18: „ano, schvaluju vybranou runu i věty u životní runy“ → DECISIONS 2026-12-27 (11).
- (2026-12-27) W-16: „ano, schvaluju stojan s runami nahoře.“ → DECISIONS 2026-12-27 (5).
