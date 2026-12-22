# CODE-tune — stav
**Aktualizováno:** 2026-12-22 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-12

## Cíl
- Zrychlení hotové: body 1–4 (DECISIONS 2026-12-20 (8)–(10)) a úklid BACKLOGu 2026-12-21 (🟡 85 → 22, CODE-tune 0; zbytek mají tree, v4, read, Cowork).

## Další krok
- **Přechod na Cloudflare (T-6 „ano, začneme“):** `cf` přihlášené (účet kukula@agndofa.is); projekt `hosting/` + `scripts/appka_nasad.py` nahrané na `runar-app.therunekeeper.workers.dev` a ověřené (DECISIONS 2026-12-22 (1): Workers, ne Pages). Telefon OK (owner 2026-12-22, Android i iPhone). Doménu therunekeeper.com řídí od 2026-12-22 Cloudflare (nameservery přepnul owner, záznamy sedí: `node soukrome/dns/porovnej.js`); appka běží i na `app.therunekeeper.com` (DECISIONS 2026-12-22 (5)), hlavní adresa je dál GitHub Pages. Čeká: odpověď z runar@, přihlášení Googlem a kódem na nové adrese, výměna hesla k DB (`heslo_db.js`), T-12; pak nasazování po každém pushi strojem a přepnutí hlavní adresy (krok 8). Další kroky: `RUNAR_BACKLOG.md` „Plán infrastruktury před spuštěním“ (4–8), pak repo soukromé (s ním BACKLOG „Actions jen hlášení“) a F4. Nameservery, DNS a soukromé repo jen s novým „ano“ ownera. Místní náhled: `preview_start` „cf-appka“.
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.
- Zkouška obnovy: probouzení Runar Testing z úlohy runar-schranka do `obnova_db.js --mesicni` (BACKLOG).

## Pozor na
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-12** (2026-12-22, kvóta Supabase) Pošleš screenshot stránky Usage v Supabase (organizace Agndofa)? Odklad skončil: při dalším přetažení přenosu Supabase appku zastaví.

## Zodpovězeno
- (2026-12-22) T-11: „8. ano“ → Always Use HTTPS zapnuté a ověřené.
- (2026-12-22) T-10: „ano, zapni app.therunekeeper.com“ → běží a ověřené.
- (2026-12-22) T-1: „sql hotovo.“ → sloupec v DB ověřený.
- (2026-12-22) T-8: „8. ano“ → heslo mění owner v Supabase, uloží ho `node scripts/utils/heslo_db.js`; jediné místo použití je `~/.claude/runar-db-url.txt`. ⏳ výměna ještě neproběhla.
- (2026-12-22) T-9: „ano, pridej domenu do cloudflare a nahraj zaznamy“ → hotovo.
