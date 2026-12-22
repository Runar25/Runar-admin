# CODE-web — stav
**Aktualizováno:** 2026-12-22 · **Téma:** web therunekeeper.com, schránka runar@ a její úlohy, monitoring sítí, příprava nákupu na webu
**Poslední číslo otázky:** W-4

## Cíl
- Web, který Google i lidé najdou, a schránka, ve které nic důležitého nezapadne; stránky pro spuštění připravené (`/heim/`, `/ferdin/`, `/kort/`).

## Další krok
- Po každém pondělním přehledu zapsat čísla do `docs/monitor/site-a-web.md` (úloha jen čte).
- Hlídat běhy úloh runar-schranka, runar-zpravy-gmail a runar-prehled-site-a-web (`list_task_runs`); postup schránky `scripts/ulohy/schranka.md`.
- Platby přes Rapyd: až bude jasné, že Agndofa smí prodávat digitální zboží, připravit nákup na `/ferdin/` (BACKLOG „Pro OWNERA — Rapyd“).

## Pozor na
- Runa dne na web zatím ne: texty V4 jsou odložené (karta `runa-dne.md`), stavělo by se na textech, které se vymění.
- Web běží na GitHub Pages z repa therunekeeper-web; nasazuje jen `scripts/web_nasad.py`. DNS a Cloudflare vede CODE-tune.
- Soubory a logo na webu míří na adresu appky (`APP` ve `scripts/web_runy.py`, `web.js`, `<head>` stránek) — s app.therunekeeper.com změnit všude.

## Otázky ownerovi
<!-- čeká: - **W-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **W-1** (2026-12-22, patička webu) Mám do patičky webu přidat vedle Instagramu i odkazy na TikTok a YouTube?

## Zodpovězeno
- (2026-12-22) W-3, W-4: prověrka zastavena bezpečnostním filtrem, nedokončená → `docs/eval/2026-12-22-bezpecnost/README.md`; místo ní Security Advisor (0 chyb).
- (2026-12-22) W-2: „smaz i zkusebni stranku s ikonami“ → smazáno z webu, originály ikon ve `v2/assets/`.
- (2026-12-22) Vést web i schránku a přidat strukturovaná data: „ano, ved web i schranku a pridej strukturovana data“ → DECISIONS 2026-12-22 (2).
