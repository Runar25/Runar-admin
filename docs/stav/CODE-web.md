# CODE-web — stav
**Aktualizováno:** 2027-01-01 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-74

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Rozhraní:** karty `kostra/rozhrani-v4.md` a `kostra/rozhrani-v2.md` (dnešní appka, zatím návrh), obě drží CODE-tune.
- **Text na střed a zlatý proužek** jsou naživo v appce (v1031) i na webu od 2026-12-30, oboje projité naživo v IS i EN.
- **Po vydání appky 31. 12. večer** projít naživo IS i EN: světlo na proužku (čtení, runa dne, Kolekce, deník, návod) a zásady soukromí
  otevřené z webu (`#lang=`).
- **Supabase Pro** (DECISIONS 2026-12-28 (3)) běží i s výkonem Micro; obě zálohy po přechodu ověřené 2026-12-29. Připomínka: úloha
  `supabase-pro-rozhodnuti` (2027-03-15).
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd (2026-12-26 owner od Sigrún odpověď ještě nemá): až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

## Pozor na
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
- **W-72** (2027-01-01) V4: HOW IT WORKS stále na jednom místě, vpravo u názvu obrazovky, u runy dne i čtení? (`stranka12.py`)
- **W-73** (2027-01-01) V4: návštěvník bez účtu vidí celou runu dne, přihlášení až u OPEN THE READING?
- **W-74** (2027-01-01) Dokreslit tři chybějící obrazovky (návštěvník, došlá čtení, runa dne už vytažená)?

## Zodpovězeno
- (2027-01-01) W-70, W-71 „ano, průchod výkladem i předem nastavený výběr sedí“ → V4, materiál pro kartu rozhraní u CODE-tune.
- (2027-01-01) W-68 „ano, dej do dnešní appky jen HOW IT WORKS“ → předané CODE-tune (ruší W-62) · W-69 první okno „tohle je vyborne. urcite novy navrh“ → V4.
- (2027-01-01) W-65 „ano, kameny počkají na V4“.
- (2027-01-01) W-63 stavba A (hlas nad textem), bez názvu výkladu. W-64 jméno s místem, kámen vlevo.
- (2027-01-01) W-57, W-58 „ano, udělej čekání všude jako v náhledu“ + losování u runy dne jako u čtení → předáno CODE-tune.
