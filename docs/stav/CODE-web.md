# CODE-web — stav
**Aktualizováno:** 2027-01-01 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-76

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Rozhraní:** karty `kostra/rozhrani-v4.md` a `kostra/rozhrani-v2.md` (dnešní appka, zatím návrh), obě drží CODE-tune.
- **Po vydání appky 31. 12. večer** projít naživo IS i EN: světlo na proužku (čtení, runa dne, Kolekce, deník, návod) a zásady soukromí
  otevřené z webu (`#lang=`).
- **Supabase Pro** (DECISIONS 2026-12-28 (3)) běží i s výkonem Micro; obě zálohy po přechodu ověřené 2026-12-29. Připomínka: úloha
  `supabase-pro-rozhodnuti` (2027-03-15).
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd (2026-12-26 owner od Sigrún odpověď ještě nemá): až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

## Pozor na
- **Zkušební V4 jsou pro ownera útržky** (2027-01-01: *„uplne to neodpovida tomu jak ted apka funguje“*), celou stavbu teď nechce; „ano“ k obrazovce není „ano“ k celku.
- **Tady jen design, web a appka** (owner 2027-01-01): návrhy textů a obsahu runy dne, čtení a Kolekce patří CODE-v4, nenavrhovat je.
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
- **W-75** (2027-01-01) V4: druhá Lucerna zůstane bez hlasu, Rúnar přečte odraz a první Lucernu?
- **W-76** (2027-01-01) V4: velikost textu (Aa) se přesune do menu, aby vpravo mohlo stát HOW IT WORKS?

## Zodpovězeno
- (2027-01-01) W-72, W-73, W-74 „ano“ → V4, zkušební verze `stranka13.py`, soukromý odkaz claude.ai/artifact/BAha6uhFTyVmkvLD5Gm6sN.
- (2027-01-01) W-70, W-71 „ano, průchod výkladem i předem nastavený výběr sedí“ → V4, materiál pro kartu rozhraní u CODE-tune.
- (2027-01-01) W-68 „ano, dej do dnešní appky jen HOW IT WORKS“ → předané CODE-tune (ruší W-62) · W-69 první okno „tohle je vyborne. urcite novy navrh“ → V4.
- (2027-01-01) W-65 „ano, kameny počkají na V4“.
- (2027-01-01) W-63 stavba A (hlas nad textem), bez názvu výkladu. W-64 jméno s místem, kámen vlevo.
