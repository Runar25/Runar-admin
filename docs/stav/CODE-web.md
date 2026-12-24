# CODE-web — stav
**Aktualizováno:** 2026-12-24 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-5

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd: až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).
- Audit vzhledu 2026-12-24 (W-5): web hotový a nasazený (2e9e9d9). Tři opravy appky předané CODE-tune (zpráva 2026-12-24): tabulka
  v `runar-privacy.html` přetéká, křížky oken `var(--dim)` → zlaté s větší plochou, pozadí nápovědy a zásad z jednoho místa. Až budou naživo,
  ověřit a říct ownerovi. Neviděno: hotové čtení, plný deník, životní runa, strom (bez přihlášení).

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

## Zodpovězeno
- (2026-12-24) W-5: opravit šest nálezů auditu vzhledu? „ano, oprav všech šest věcí“ → web 2e9e9d9, appka předaná CODE-tune.
- (2026-12-22) W-1: odkazy na TikTok a YouTube v patičce čekají s celými sítěmi (*„vubec na tom nedelame“*); vrátit se k nim s prvním videem.
- (2026-12-22) W-3, W-4: prověrka zastavena bezpečnostním filtrem, nedokončená → `docs/eval/2026-12-22-bezpecnost/README.md`; místo ní Security Advisor (0 chyb).
- (2026-12-22) W-2: „smaz i zkusebni stranku s ikonami“ → smazáno z webu, originály ikon ve `v2/assets/`.
- (2026-12-22) Vést web i schránku a přidat strukturovaná data: „ano, ved web i schranku a pridej strukturovana data“ → DECISIONS 2026-12-22 (2).
