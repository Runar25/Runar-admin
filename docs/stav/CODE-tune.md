# CODE-tune — stav
**Aktualizováno:** 2026-12-21 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-6

## Cíl
- Zrychlení (owner 2026-12-20 „pust se do toho“) hotové: body 1–4 (DECISIONS 2026-12-20 (8)–(10)) a úklid BACKLOGu 2026-12-21 — 🟡 85 → 22, CODE-tune 0; zbylých 22 má CODE-tree 10, CODE-v4 9, CODE-read 2, Cowork 1. Lane v přehledu = výslovné „vede X“, jinak první jmenovaná.

## Další krok
- **Přechod na Cloudflare Pages (T-6 „ano, začneme“, owner 2026-12-21):** účet Cloudflare založený ownerem; plugin `cloudflare@cloudflare` (skills + MCP `https://mcp.cloudflare.com/mcp`) nainstalovaný pro uživatele — MCP chce v nové session autorizaci přes `/mcp`; CLI `cf` 1.3.0 nainstalované (npm, Cloudflare), `cf auth login` čekalo na potvrzení v prohlížeči — ověř `cf auth whoami`. Postup a fakta: `RUNAR_BACKLOG.md` „Plán infrastruktury před spuštěním“ (kroky 3–4): Pages projekt pro `v2/` → zkouška na `*.pages.dev` (CSP v `_headers`) → export všech DNS záznamů (pošta Google, Brevo DKIM, SPF, DMARC) → owner přepne nameservery u GoDaddy → `app.therunekeeper.com` → repo soukromé → F4 (skládání promptu pryč ze souborů appky).
- Provoz webu a schránky runar@ zatím vede CODE-tune (owner 2026-12-20 „8. zatim jo“; vlastní session web nemá): hlídat naplánované úlohy runar-schranka, runar-zpravy-gmail, runar-prehled-site-a-web (`list_task_runs`) a ops_events purge gmail_messages. Mazání v Gmailu po 66e1558 ověřeno 2026-12-21 (purge ok:true, 0 vláken ke smazání).
- Prompt na server (krok F4) stojí na infrastruktuře: repo je veřejné a appka běží z GitHub Pages, takže skládání promptu je veřejné, i kdyby ho appka neposílala. Napřed soukromé repo + Cloudflare Pages (kroky 3–4 plánu v BACKLOGu), pak F4.
- Po prvním hlasu výkladu v appce zkontrolovat v logu `elevenlabs-proxy`, že nepadá „voice timing: words … do not match“ (do 2026-12-21 žádný nový hlas, poslední `voice_tickets` 2026-11-24).
- Zkouška obnovy: probouzení uspaného Runar Testing přesunout z úlohy runar-schranka do `obnova_db.js --mesicni` (BACKLOG „Zkouška obnovy jednou měsíčně“).
- Soudci 2026-12-21 (17 čtení): VD23 „ano“ u Fehu 06b9f733 (v5.50, „A loose knot sits at the edge of a new net“ — uzel v obrazu není) čeká na ownera; VD29 „ano“ u Kenazu b59df667 (obraz kostela, „light passed on“ mimo M1–M7) předáno CODE-v4.

## Pozor na
- Sloupec `voice_tickets.casy` (`sql/2026-12-19_casy_hlasu.sql`) spouští owner v Supabase; bez něj jede přehrání uloženého hlasu z deníku na odhad (nový hlas má časy i tak).
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-1** (2026-12-19, časy hlasu) Spustíš v Supabase → SQL Editor příkaz `alter table public.voice_tickets add column if not exists casy jsonb;` (`sql/2026-12-19_casy_hlasu.sql`), aby měl časy i znovu puštěný uložený hlas? Ověřeno 2026-12-21: sloupec v DB pořád není.

## Zodpovězeno
- (2026-12-21) T-6: „ano, začneme. zalozeno ted.“ + „ano, nainstaluj cf“ → plugin a `cf` nainstalované, přechod pokračuje v nové session CODE-tune.
- (2026-12-20) Runar Testing: nechat, jak je — Free projekt se po 7 dnech sám uspí, měsíční zkouška obnovy ho probudí a vyčistí (owner „ok.“; ověřeno: 0 tabulek, 0 účtů).
- (2026-12-20) T-5: „pust se do toho.“ → body 1–4 udělány v téže session.
- (2026-12-20) T-2, T-3, T-4: „jde to jeste lepe? pokud nam ted neco zacalo fungovat tak je to asi dobry smer. jinak cokoliv co vas zrychli.“ → cíl body 1–4.
- (2026-12-20) Platby: „pokud to pujde bude rapyd. mensi poplatky.“ · Právník: „pravnika asi resit nebudeme.“ → DECISIONS 2026-12-20 (7).
