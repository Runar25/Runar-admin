# CODE-web — stav
**Aktualizováno:** 2026-12-26 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-15

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- Po odpovědi na W-15 předat appce celé zadání `docs/nahledy/2026-12-26-kolekce/README.md` (Kolekce a ‹ BACK jsou schválené, zbytek návrh).
- **Nový vzhled je naživo** v appce (v995) i na webu (2026-12-26; web ověřen EN i IS na 360 a 1280 px, 62 stránek bez Cormorantu).
  Čeká se na připomínky ownera. Velikost textu bere web z appky (`--read-size`), změna v appce platí i tady.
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
- **W-15** (2026-12-26, `docs/nahledy/2026-12-26-jednotny-vzhled.html`) Sjednotit celou appku podle návrhu a postavit naráz s Runes Collection a ‹ BACK?

## Zodpovězeno
- (2026-12-26) W-14: „ano, schvaluju Runes Collection podle modelu, i všude jinde“ a ‹ BACK stále vidět → DECISIONS 2026-12-26 (7).
- (2026-12-26) W-13: „ano, schvaluju nový deník podle modelu.“ → DECISIONS 2026-12-26 (4).
- (2026-12-26) W-12: „ano, Journal a Runes Collection vedle sebe.“ → DECISIONS 2026-12-26 (3).
- (2026-12-26) W-11: „10. ano.“, nabídka bez RÚNAR, na počítači připnutí → DECISIONS 2026-12-26 (2).
- (2026-12-26) W-10: „dobre je to. schvaluju s pripominkama.“ → DECISIONS 2026-12-26 (1).
