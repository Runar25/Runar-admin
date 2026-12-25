# Literata místo Cormorant v appce — zadání pro `v2/` (CODE-web → CODE-tune)

psáno proti commitu df6da81

**Rozhodl:** owner 2026-12-25: *„libi se mi tvoje navigace, vetsi text runy. gemini text, tvoje tlacitka … web se bude muset predelat aby to vsechno
ladilo“* a na W-7 *„ano, udělej to v appce i na webu s dnešní zlatou“*. DECISIONS 2026-12-25 (7).
**Viděl:** `docs/nahledy/2026-12-25-pismo-cteni-2.html`, sloupec A. Styly náhledu: `NAVRH` a `SPOLECNE` v `docs/nahledy/2026-12-25-pismo-cteni.build.js`.

## ZMĚNĚNO:
Ve `v2/` nic. Web (`web/site/`, `scripts/web_runy.py`) je upravený v repu, **nenasazený**: písma a styl bere z appky, čeká na ni.

## Co udělat
1. **Písmo:** čtyři `literata-*.woff2` a `OFL-Literata.txt` z téhle složky do `v2/fonts/`, bloky z `literata.css` do `fonts.css` (Google Fonts, latin + latin-ext,
   400 a kurzíva 400, 77 kB; stažení schválil owner). Cormorant ve `fonts.css` zatím **nechat**: živý web na něm stojí, dokud nenasadím.
2. **Cormorant → Literata všude** ve `v2/` (reader, helper, runakort, shrine; seznam `grep -rn Cormorant v2`). Zůstanou dvě písma: Cinzel (nadpisy, navigace,
   tlačítka) a Literata (všechno ke čtení). Na kartě Rúnakortu změřit, jestli se text vejde.
3. **Tokeny v `:root`:** `--read:#E6E2D8` (web ho už čte) · `--read-size:18px` · `--read-line:1.7`. **Ostatní barvy beze změny, zlatá `#FFBF00`.**
4. **Rúnarův text** (`.out-txt`, `.tree-reading-text`, `.jcard-text` a výňatek deníku, `.coll-detail-shape` a text v Kolekci, `.rlbl-tvar`): rovně, `--read-size`,
   `--read-line`, `--read`. Deník může být o stupeň menší (`calc`), ale z téže proměnné.
5. **Zlatá myšlenka** (`.reading-thought`, `.jcard-thought`): kurzíva, `calc(var(--read-size) * .96)`, řádkování 1.55, `--gold`.
6. **Poznámky** (`.note`, `.fine`, `.pill`, `.ask-hint` a podobné): rovně, nejmíň 14 px (Literata je při stejných px větší než Cormorant: 19 → 18, 17,6 → 16).
   Kurzívou zůstanou citáty a otázka člověka.
7. **Větší Cinzel:** `.app-tabs button` 10,4 px s prostrkáním 0,2 px (víc se na 360 px nevejde, změřeno v EN; IS změřit) · `.app-tabs-primary button`, `.btn-voice`,
   `#start-over-btn`, `.rlbl-name` 12,5 px · `.ask-btn` 12 px.
8. **Nápověda v polích:** `.ask-input::placeholder` a `.redeem-input::placeholder` z `--dim` na `--muted` (§5; dnes 2,0 : 1).
9. **„Aa“** vpravo nahoře v kartě čtení (všechny výklady): panel s velikostí 15–21 px (krok 1), řádkováním 1.5–1.9 (krok 0.05) a Reset (18 / 1.7). Mění jen
   `--read-size` a `--read-line` na `<html>`, tedy všechen Rúnarův text; runy, jména a tlačítka ne. Uložit do `localStorage`, načíst před vykreslením.
   Texty přes UI_TEXT (EN „Text size“, „Line spacing“, „Reset“; IS návrh „Leturstærð“, „Línubil“, „Endurstilla“, ověřit). Zaoblení 0, klávesnice a Esc.
10. **Ověřit na vykreslené stránce** EN i IS, 360 px i počítač: čtení, výklady, Ask, deník, životní runa, runa dne, Kolekce, okna; þ ð æ ö; číslice stejné výšky.

## Pořadí nasazení
Appka → dát mi vědět (hash) → hned nasadím web a ověřím ho → napíšu, že Cormorant smí z `v2/fonts/` pryč.
