# CODE-tune — stav
**Aktualizováno:** 2026-12-20 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-4

## Cíl
- Hlas výkladu podle časů slov (elevenlabs-proxy v54, DECISIONS 2026-12-19 (3)): hotovo, až skutečný výklad s hlasem posouvá zlato přesně s hlasem a v `voice_tickets` je sloupec `casy`.
- Hooky „runa podle jména“ a brána `docs/runy` (DECISIONS 2026-12-20 (1), (4)): hotovo, až první ostrý commit CODE-v4 do `docs/runy` projde a stav run se přeskládá v témže commitu.

## Další krok
- Po prvním hlasu výkladu v appce zkontrolovat v logu `elevenlabs-proxy`, že nepadá „voice timing: words … do not match“.

## Pozor na
- Sloupec `voice_tickets.casy` (`sql/2026-12-19_casy_hlasu.sql`) spouští owner v Supabase; bez něj jede přehrání uloženého hlasu z deníku na odhad (nový hlas má časy i tak).
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-1** (2026-12-19, časy hlasu) Spustíš v Supabase → SQL Editor příkaz `alter table public.voice_tickets add column if not exists casy jsonb;` (`sql/2026-12-19_casy_hlasu.sql`), aby měl časy i znovu puštěný uložený hlas? Ověřeno 2026-12-20: sloupec v DB není.
- **T-2** (2026-12-20, co nás zpomaluje) Zmenšit vždy načtený text (CLAUDE.md, MEMORY.md, karty: dnes ~57 kB) na ~15 kB přesunem do pravidel při dotyku?
- **T-3** (2026-12-20, BACKLOG 164 kB) Přehled otevřených položek skládaný strojem (téma, kdo, od kdy, na co čeká) a hotové a zastaralé ven?
- **T-4** (2026-12-20) Další práci CODE-tune začít v nové session (předávka přes tenhle soubor)?

## Zodpovězeno
