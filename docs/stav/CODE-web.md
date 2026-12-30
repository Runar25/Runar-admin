# CODE-web — stav
**Aktualizováno:** 2026-12-30 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-45

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Rozhraní:** karty `kostra/rozhrani-v4.md` a `kostra/rozhrani-v2.md` (dnešní appka, zatím návrh), obě drží CODE-tune. Význam runy je
  vybraný (náhled `docs/nahledy/2026-12-30-vyznam-runy.html`) a předaný ke stavbě do dnešní appky; po nasazení projít v appce.
- **Svíčka pod textem** (owner 2026-12-30): příčina a ověřená oprava předané CODE-tune; po nasazení přeměřit návod, rituál, Kolekci, runu dne.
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
- **W-45** (2026-12-30) Text pod vystředěnou runou je na střed; má svíčka ležet nad ním místo stát vpravo, i v dnešní appce? Potom zarovnat i stránky run na webu a jejich krátkou čárku (`scripts/web_runy.py`), naráz s appkou.

## Zodpovězeno
- (2026-12-30) W-44 „ano, dej proužek na všechna tři místa a srovnej měsíc“; text pod vystředěnou runou nebo nadpisem na střed → `kostra/rozhrani-v4.md`; appka předaná CODE-tune.
- (2026-12-30) „pouzijeme hladinu“ místo rubu kamene; proužek všude stejný → `kostra/rozhrani-v4.md`; IS popisky doplněné v `.is.md`.
- (2026-12-30) W-43 „ano, změň tlačítko na LOOK INTO THE MIRROR a oprav náhledy“ → hotovo; oblasti Lucerny skryté, dokud nemají texty; IS popisky dodělat.
- (2026-12-30) W-42 „nechame mirror“; jména se musí hodit i pro islandštinu → `kostra/rozhrani-v4.md`.
- (2026-12-30) W-36 a W-37 „ano“; W-34 prázdná runa později; W-35 hlas: pevné texty ano, jinak napřed spočítat → spočítáno, `kostra/rozhrani-v4.md`, Missing 3.
