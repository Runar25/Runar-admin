# CODE-tune — stav
**Aktualizováno:** 2026-12-22 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-9

## Cíl
- Zrychlení hotové: body 1–4 (DECISIONS 2026-12-20 (8)–(10)) a úklid BACKLOGu 2026-12-21 (🟡 85 → 22, CODE-tune 0; zbytek mají tree, v4, read, Cowork).

## Další krok
- **Přechod na Cloudflare (T-6 „ano, začneme“):** `cf` přihlášené (účet kukula@agndofa.is); projekt `hosting/` + `scripts/appka_nasad.py` nahrané na `runar-app.therunekeeper.workers.dev` a ověřené (DECISIONS 2026-12-22 (1): Workers, ne Pages). Telefon OK (owner 2026-12-22, Android i iPhone). Doménu therunekeeper.com řídí od 2026-12-22 Cloudflare (nameservery přepnul owner, záznamy sedí: `node soukrome/dns/porovnej.js`); čeká zkouška pošty a přihlašovacího kódu, pak `app.therunekeeper.com`. Další kroky: `RUNAR_BACKLOG.md` „Plán infrastruktury před spuštěním“ (4–8), pak repo soukromé (s ním BACKLOG „Actions jen hlášení“) a F4. Nameservery, DNS a soukromé repo jen s novým „ano“ ownera. Místní náhled: `preview_start` „cf-appka“.
- Provoz webu a schránky runar@ zatím vede CODE-tune (owner 2026-12-20 „8. zatim jo“): hlídat úlohy runar-schranka, runar-zpravy-gmail, runar-prehled-site-a-web (`list_task_runs`) a ops_events purge gmail_messages (2026-12-21 ok:true).
- Po prvním hlasu výkladu zkontrolovat log `elevenlabs-proxy` („voice timing: words … do not match“); do 2026-12-21 žádný nový hlas.
- Zkouška obnovy: probouzení Runar Testing z úlohy runar-schranka do `obnova_db.js --mesicni` (BACKLOG).

## Pozor na
- Sloupec `voice_tickets.casy` (`sql/2026-12-19_casy_hlasu.sql`) spouští owner v Supabase; bez něj jede přehrání uloženého hlasu z deníku na odhad (nový hlas má časy i tak).
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-1** (2026-12-19, časy hlasu) Spustíš v Supabase → SQL Editor příkaz `alter table public.voice_tickets add column if not exists casy jsonb;` (`sql/2026-12-19_casy_hlasu.sql`), aby měl časy i znovu puštěný uložený hlas? Ověřeno 2026-12-21: sloupec v DB pořád není.
- **T-8** (2026-12-22, bezpečnost) Chceš heslo k databázi změnit? Vypsalo se do místního přepisu session, v repu není. Před změnou dohledat, kde se používá.

## Zodpovězeno
- (2026-12-22) T-9: „ano, pridej domenu do cloudflare a nahraj zaznamy“ → hotovo.
- (2026-12-22) T-7: „ano, therunekeeper, nahraj to tam.“ → jméno účtu nastavené, appka nahraná.
- (2026-12-21) T-6: „ano, začneme. zalozeno ted.“ + „ano, nainstaluj cf“ → plugin a `cf` nainstalované, přechod pokračuje v nové session CODE-tune.
- (2026-12-20) Runar Testing: nechat, jak je — Free projekt se po 7 dnech sám uspí, měsíční zkouška obnovy ho probudí a vyčistí (owner „ok.“; ověřeno: 0 tabulek, 0 účtů).
- (2026-12-20) Platby: „pokud to pujde bude rapyd. mensi poplatky.“ · Právník: „pravnika asi resit nebudeme.“ → DECISIONS 2026-12-20 (7).
