# CODE-web — stav
**Aktualizováno:** 2026-12-26 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-10

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- **Písmo Literata** (DECISIONS 2026-12-25 (7)): web je v repu upravený a NENASAZENÝ, zadání pro appku `docs/nahledy/2026-12-25-literata/README.md`. Až bude appka
  živá: `web_nasad.py`, ověřit všechny stránky EN i IS, pak dát vědět, že Cormorant smí z `v2/fonts/` pryč. Náhledy `docs/nahledy/2026-12-25-pismo-cteni*.html`.
- **Celá appka znovu promyšlená** (owner 2026-12-26 *„ma to byt promyslene predtim nez se to nekam posle!“*): návrh `docs/nahledy/2026-12-26-cela-appka.html`,
  styly `docs/nahledy/2026-12-26-cela-appka/navrh.css` (nad 594d8b6), měření `mereni.js` tamtéž (20 obrazovek, EN i IS, 320–1280 px). Po schválení W-10: zadání
  pro appku, web srovnat na stejné velikosti, nasadit appku a hned web.
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd: až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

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
- **W-10** (2026-12-26, nahrazuje W-8 a W-9) Schválit celý návrh appky najednou (dvě hustoty textu, tři barvy podle významu, „Aa“ v horní liště, úpravy rozložení)?

## Zodpovězeno
- (2026-12-25) W-7: „ano, udělej to v appce i na webu s dnešní zlatou“ → DECISIONS 2026-12-25 (7).
- (2026-12-25) W-6: „libi se mi tvoje navigace, vetsi text runy. gemini text, tvoje tlacitka. co zlata barva? tvoje je mnohem vyraznejsi. jinak web se bude
  muset predelat aby to vsechno ladilo“ → navigace, jméno runy a tlačítka ze sloupce 2, text čtení ze sloupce 3 (Literata, #E6E2D8); zlatá a web = W-7.
- (2026-12-24) W-5: opravit šest nálezů auditu vzhledu? „ano, oprav všech šest věcí“ → web 2e9e9d9, appka 91554c3 (CODE-tune), obojí ověřeno naživo.
  Neviděno: hotové čtení, plný deník, životní runa, strom (bez přihlášení).
- (2026-12-22) W-1: odkazy na TikTok a YouTube v patičce čekají s celými sítěmi (*„vubec na tom nedelame“*); vrátit se k nim s prvním videem.
- (2026-12-22) W-3, W-4: prověrka zastavena bezpečnostním filtrem, nedokončená → `docs/eval/2026-12-22-bezpecnost/README.md`; místo ní Security Advisor (0 chyb).
- (2026-12-22) Vést web i schránku a přidat strukturovaná data: „ano, ved web i schranku a pridej strukturovana data“ → DECISIONS 2026-12-22 (2).
