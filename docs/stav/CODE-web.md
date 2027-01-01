# CODE-web — stav
**Aktualizováno:** 2027-01-01 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-64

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
Náhled `docs/nahledy/2027-01-01-runa-dne-a-nota/`:
- **W-62** (2027-01-01) Oba návody do lišty místo panelu z boku? (`stranka5.py`, část 2)
- **W-64** (2027-01-01) Dnešní výklad do appky jako souvislý text s kameny v liště, i za hlasu (pojme W-61)? (`stranka7.py` vpravo)

## Zodpovězeno
- (2027-01-01) W-63 stavba A (hlas nad textem), bez názvu výkladu ve čtení a bez čar u jmen run; jak bude výklad stavěný, owner zatím neví.
- (2027-01-01) W-59 světlo zmizí z runy, text se vypisuje ze zlaté do bílé, bez čáry → CODE-tune · W-60 kameny dojdou na svá místa a zmizí, pak v liště.
- (2027-01-01) W-57, W-58 „ano, udělej čekání všude jako v náhledu“ + losování u runy dne jako u čtení → předáno CODE-tune.
- (2027-01-01) W-52 „nota ať všude dýchá a jeste ji svetlo obteka, v klidu stojí“ → předáno CODE-tune; nadpis v čáře jako měsíc v deníku všude.
- (2027-01-01) W-53 až W-56 „navrhy nechame na code v4“ → texty runy dne, kdo co uvidí a otázky run vede CODE-v4.
