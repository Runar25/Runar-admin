# Celá appka najednou — podklad k návrhu (schválený W-10, naživo od 2026-12-26)

Náhled `docs/nahledy/2026-12-26-cela-appka.html` · styly `navrh.css` (sedí na 594d8b6, brát z gitu, ne ze složky `v2/`) · měření `mereni.js`.
Postavené a nasazené (DECISIONS 2026-12-26 (1), (5)); co platí dnes, říká kód (`v2/runar-reader.css`), tady je původ.

## Na co si dát pozor při stavbě (změřeno na 594d8b6, 360 px)
- Pozdrav v horní liště nejvýš 13 px (u 14 px se u krátkého jména uřízne); po dobu pozdravu se „Aa“ schová, dlouhé jméno se zkracuje na 112 px.
- „Aa“ musí být nad přilepenou řadou run ve výkladech (`.vt-lepi`, z-index 30). `aa.patch` ve složce `2026-12-25-literata` má umístění A
  (u textu); návrh počítá s horní lištou a panelem dole, hodí se z něj ukládání a texty.
- Při otevřeném panelu „Aa“ a na obrazovkách se čtením se „?“ (`#hb-btn`) schová; v měření to dělá skript, ne `navrh.css`.
- Citát u Rúnarovy hlavy má v IS 3 řádky místo 2; nápověda v poli Ask se vedle tlačítka uřízne; tři záložky v EN vyplní celou šířku.
- Mění se `.hero-sub` (1.12em → 16 px): s ním upravit útok v `scripts/protipriklady.py`, který hledá `1.12em`.

## Neověřeno
- Strom, skutečný telefon, posouvání dlouhého výkladu s přilepenou řadou run a otevřeným panelem „Aa“.
