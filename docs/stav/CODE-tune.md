# CODE-tune — stav
**Aktualizováno:** 2026-12-20 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-5

## Cíl
- Zrychlit všechny session tím, co se osvědčilo u stavu run (owner 2026-12-20 „pokud nam ted neco zacalo fungovat tak je to asi dobry smer … cokoliv co vas zrychli“): krátký výtah skládaný strojem + kontrola, že nezastará, místo ručně psaných dlouhých souborů. Hotovo = body 1–4 níž, každý s kontrolou ve smoke.
  1. Rozpočet vždy načteného textu: CLAUDE.md + importy + MEMORY.md nejvýš 15 kB (dnes ~57 kB), hlídá `verify_doc_length.js` (součet, ne jen řádky).
  2. CLAUDE.md jen příkazy, lanes a pasti; pravidla k souborům do `scripts/utils/pravidla_mapa.json` (ukáže hook při dotyku); MEMORY.md jen protokol + paměti bez spouště (40 z 61 spoušť má).
  3. BACKLOG: přehled otevřených položek skládaný strojem (téma, lane, od kdy, na co čeká) v `docs/stav/`; položka „čeká na ownera“ se sama objeví jako otázka v souboru stavu lane; starší 30 dní bez pohybu = žlutě. Opravit zastaralý oddíl „Musí být hotové PŘED…“ (klíče hotové 23. 11.).
  4. Karta session doporučí novou session, když přepis přeroste 300 MB nebo jsou dnes 3 compacty.

## Další krok
- Bod 1 (rozpočet + měření), pak bod 2 po kouscích s kontrolou, že žádné pravidlo nezmizí (každý vyjmutý řádek CLAUDE.md musí mít cíl: mapa, paměť se spouští, karta).
- Po prvním hlasu výkladu v appce zkontrolovat v logu `elevenlabs-proxy`, že nepadá „voice timing: words … do not match“.

## Pozor na
- Sloupec `voice_tickets.casy` (`sql/2026-12-19_casy_hlasu.sql`) spouští owner v Supabase; bez něj jede přehrání uloženého hlasu z deníku na odhad (nový hlas má časy i tak).
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-1** (2026-12-19, časy hlasu) Spustíš v Supabase → SQL Editor příkaz `alter table public.voice_tickets add column if not exists casy jsonb;` (`sql/2026-12-19_casy_hlasu.sql`), aby měl časy i znovu puštěný uložený hlas? Ověřeno 2026-12-20: sloupec v DB není.
- **T-5** (2026-12-20, zrychlení) Otevřeš pro body 1–4 novou session CODE-tune se zadáním „pokračuj podle docs/stav/CODE-tune.md“?

## Zodpovězeno
- (2026-12-20) T-2, T-3, T-4: „jde to jeste lepe? pokud nam ted neco zacalo fungovat tak je to asi dobry smer. jinak cokoliv co vas zrychli.“ → cíl body 1–4.
- (2026-12-20) Platby: „pokud to pujde bude rapyd. mensi poplatky.“ · Právník: „pravnika asi resit nebudeme.“ → DECISIONS 2026-12-20 (7).
