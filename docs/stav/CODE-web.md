# CODE-web — stav
**Aktualizováno:** 2026-12-29 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-25

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Rozhraní V4** má jednu kartu `kostra/rozhrani-v4.md` (založená 2026-12-29, drží CODE-tune); runa dne a přechod do čtení: náhled
  `docs/nahledy/2026-12-29-runa-dne-v4.html`, čeká na W-23 a W-24. Další sjednocení čeká na W-25.
- Nový vzhled je naživo v appce (v1007) i na webu, přeměřený 2026-12-27 a 28 bez vady; čeká se na připomínky ownera. Velikost textu bere web z appky (`--read-size`).
- **Supabase Pro** (DECISIONS 2026-12-28 (3)) běží i s výkonem Micro; obě zálohy po přechodu ověřené 2026-12-29. Připomínka: úloha
  `supabase-pro-rozhodnuti` (2027-03-15).
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd (2026-12-26 owner od Sigrún odpověď ještě nemá): až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

## Pozor na
- Vzhled, který se liší schválně, neměnit: bronzový nápis a obraz na úvodní stránce, zaoblení a bílé QR na kartě, světlý e-mail s kódem.
- **Čeká, ownerovi nenabízet** (2026-12-22): odkaz z agndofa.is a e-mail o něm pro Sigrún *„pocka“* · sítě a video *„vubec na tom nedelame“* ·
  spuštění (skryté stránky, nákup) *„zatim cekame na zpusteni. to bude trvat“* · Bing Webmaster Tools
  *„udelame pozdeji“* (2026-12-23), pár týdnů před spuštěním.
- Runa dne na web zatím ne: texty V4 se teprve píšou (karta `runa-dne.md`), stavělo by se na textech, které se vymění.
- Web běží na GitHub Pages z repa therunekeeper-web; nasazuje jen `scripts/web_nasad.py`. DNS a Cloudflare vede CODE-tune.
- Soubory, logo a odkazy na appku bere web z app.therunekeeper.com (od 2026-12-23; `APP` ve `scripts/web_runy.py`, `web.js`, `<head>` stránek).
  Při zkoušce 2026-12-23 23:28 prohlížeč jednou nedostal z téhle adresy nic (ERR_CONNECTION_CLOSED), dalších 200 dotazů prošlo — opakuje-li se to, řešit.

## Otázky ownerovi
<!-- čeká: - **W-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **W-23** (2026-12-29) Který přechod z runy dne do čtení: A kámen, B věta zůstane, C do strany?
- **W-24** (2026-12-29) Má čtení otevřené z runy dne stát jedno čtení jako každé jiné?
- **W-25** (2026-12-29) Mám založit kartu dnešního vzhledu appky a předat ostatní nálezy (RUNAR_DESIGN, BACKLOG, obrazy) těm, kdo je drží?

## Zodpovězeno
- (2026-12-28) W-22: „ano, založ připomínku na 15. března“ → úloha `supabase-pro-rozhodnuti` založená.
- (2026-12-28) W-21: „ano, využijeme nabídku supabase.“ → DECISIONS 2026-12-28 (3).
- (2026-12-27) W-20: „ano, uprav zálohování a heslo nech stejné“ → DECISIONS 2026-12-27 (13).
- (2026-12-27) W-19: „ano, schvaluju zkrácení úvodní věty v obou jazycích“ → DECISIONS 2026-12-27 (12).
- (2026-12-27) W-17, W-18: „ano, schvaluju vybranou runu i věty u životní runy“ → DECISIONS 2026-12-27 (11).
