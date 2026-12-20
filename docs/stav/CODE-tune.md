# CODE-tune — stav
**Aktualizováno:** 2026-12-20 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-5

## Cíl
- Zrychlení (owner 2026-12-20 „pust se do toho“): body 1–4 hotové — vždy načtený text 57 → 41,6 kB s rozpočtem (DECISIONS (8)), karta doporučí novou session (9), přehled BACKLOGu skládá stroj (10). Dál: BACKLOG vyčistit tak, aby 🟡 v `docs/stav/backlog-prehled.md` klesly z 85 pod 20.

## Další krok
- Projít 🟡 položky BACKLOGu po lane: hotové uzavřít (`backlog_uklid.py`), zastaralé smazat s důvodem, ostatním dát lane; cizí lane jen zprávou vlastníkovi.
- Po prvním hlasu výkladu v appce zkontrolovat v logu `elevenlabs-proxy`, že nepadá „voice timing: words … do not match“.

## Pozor na
- Sloupec `voice_tickets.casy` (`sql/2026-12-19_casy_hlasu.sql`) spouští owner v Supabase; bez něj jede přehrání uloženého hlasu z deníku na odhad (nový hlas má časy i tak).
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-1** (2026-12-19, časy hlasu) Spustíš v Supabase → SQL Editor příkaz `alter table public.voice_tickets add column if not exists casy jsonb;` (`sql/2026-12-19_casy_hlasu.sql`), aby měl časy i znovu puštěný uložený hlas? Ověřeno 2026-12-20: sloupec v DB není.

## Zodpovězeno
- (2026-12-20) Runar Testing: nechat, jak je — Free projekt se po 7 dnech sám uspí, měsíční zkouška obnovy ho probudí a vyčistí (owner „ok.“; ověřeno: 0 tabulek, 0 účtů).
- (2026-12-20) T-5: „pust se do toho.“ → body 1–4 udělány v téže session.
- (2026-12-20) T-2, T-3, T-4: „jde to jeste lepe? pokud nam ted neco zacalo fungovat tak je to asi dobry smer. jinak cokoliv co vas zrychli.“ → cíl body 1–4.
- (2026-12-20) Platby: „pokud to pujde bude rapyd. mensi poplatky.“ · Právník: „pravnika asi resit nebudeme.“ → DECISIONS 2026-12-20 (7).
