# CODE-web — stav
**Aktualizováno:** 2026-12-30 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-35

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Rozhraní:** karty `kostra/rozhrani-v4.md` a `kostra/rozhrani-v2.md` (dnešní appka, zatím návrh), obě drží CODE-tune. Význam runy je
  vybraný (náhled `docs/nahledy/2026-12-30-vyznam-runy.html`) a předaný ke stavbě do dnešní appky; po nasazení projít v appce.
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

- **W-30** (2026-12-30) Výběr sféry: A, B, nebo C? (`docs/nahledy/2026-12-30-sfery-a-lucerna2.html`)
- **W-31** (2026-12-30) Lucerna 2: 1 dech, 2 odstup, nebo 3 ticho?
- **W-32** (2026-12-30) Sedí věty s oběma stranami jako vzor pro ostatní runy?
- **W-33** (2026-12-30) Obecné čtení ne, LET RÚNAR CHOOSE nechat?
- **W-34** (2026-12-30) Blank: po tahu rovnou čtení?
- **W-35** (2026-12-30) Číst nahlas i Zrcadlo a Lucernu?

## Zodpovězeno
- (2026-12-30) W-28: „ano“ (životní runu teď ne) → náhled sfér; W-29: „ano“ → `kostra/rozhrani-v4.md`, krok 2.
- (2026-12-30) W-27: „ano.“ na doporučení postavit význam runy už do dnešní appky → předáno CODE-tune.
- (2026-12-30) W-26: „světlo po kameni, a všude stejně“ → `kostra/rozhrani-v4.md`, oddíl o runě.
- (2026-12-30) W-25: „ano. zatim je to navrh.“ → karta `kostra/rozhrani-v2.md`, opravy předané.
- (2026-12-30) W-24: „ano. urcite!“, W-23: „A“ → `kostra/rozhrani-v4.md`, oddíl Rune of the day.
