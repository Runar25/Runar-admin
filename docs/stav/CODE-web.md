# CODE-web — stav
**Aktualizováno:** 2026-12-24 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-5

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd: až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

- Audit vzhledu appky a webu 2026-12-24 (vykresleno, počítač 1280 a telefon 375; návrhy čekají na W-5):
  - **appka (v2/, předat CODE-tune):** (a) `runar-privacy.html` — tabulka přetéká: `.data-table td:first-child{white-space:nowrap}` × buňka se
    191 znaky, naživo okno 1024 px a stránka 1747 px; oprava od 601 px `white-space:normal;width:32%` (zkoušeno, vejde se) · (b) křížek oken
    `.modal-close` (i `.redeem-close`, `.coll-detail-close`) má `var(--dim)`, kontrast 2,0 : 1 a plochu 16 × 26 px; menu má křížek zlatý →
    stejný křížek všude, plocha aspoň 44 × 44 · (c) `runar-help.html`, `runar-privacy.html` mají vlastní slabší pozadí (jedna záře 0,25 místo tří)
    a vlastní kopii barev → pozadí a barvy z jednoho místa.
  - **web:** (d) `/kort/` bez záře v pozadí, lišta bez pruhu, tlačítka se zaoblením 2 px (appka má 0) · (e) `/kort/`, `/ferdin/`, `/skilmalar/`
    bez patičky · (f) odstíny mimo paletu: landing `.fine` #b9c8d8, `/ferdin/` `.j-ft` #c9d6e3.
  - Záměr, neměnit: bronzový nápis a obraz na úvodní stránce, zaoblení a bílé QR na kartě, světlý e-mail s kódem, ztlumené volby návštěvníka.

## Pozor na
- **Čeká, ownerovi nenabízet** (2026-12-22): odkaz z agndofa.is a e-mail o něm pro Sigrún *„pocka“* · sítě a video *„vubec na tom nedelame“* ·
  spuštění (skryté stránky, nákup) *„zatim cekame na zpusteni. to bude trvat“* · Bing Webmaster Tools
  *„udelame pozdeji“* (2026-12-23), pár týdnů před spuštěním.
- Runa dne na web zatím ne: texty V4 jsou odložené (karta `runa-dne.md`), stavělo by se na textech, které se vymění.
- Web běží na GitHub Pages z repa therunekeeper-web; nasazuje jen `scripts/web_nasad.py`. DNS a Cloudflare vede CODE-tune.
- Soubory, logo a odkazy na appku bere web z app.therunekeeper.com (od 2026-12-23; `APP` ve `scripts/web_runy.py`, `web.js`, `<head>` stránek).
  Při zkoušce 2026-12-23 23:28 prohlížeč jednou nedostal z téhle adresy nic (ERR_CONNECTION_CLOSED), dalších 200 dotazů prošlo — opakuje-li se to, řešit.

## Otázky ownerovi
<!-- čeká: - **W-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **W-5** (2026-12-24, audit vzhledu) Mám opravit všech šest nálezů?

## Zodpovězeno
- (2026-12-22) W-1: odkazy na TikTok a YouTube v patičce čekají s celými sítěmi (*„vubec na tom nedelame“*); vrátit se k nim s prvním videem.
- (2026-12-22) W-3, W-4: prověrka zastavena bezpečnostním filtrem, nedokončená → `docs/eval/2026-12-22-bezpecnost/README.md`; místo ní Security Advisor (0 chyb).
- (2026-12-22) W-2: „smaz i zkusebni stranku s ikonami“ → smazáno z webu, originály ikon ve `v2/assets/`.
- (2026-12-22) Vést web i schránku a přidat strukturovaná data: „ano, ved web i schranku a pridej strukturovana data“ → DECISIONS 2026-12-22 (2).
