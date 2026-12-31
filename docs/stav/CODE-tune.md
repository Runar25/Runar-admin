# CODE-tune — stav
**Aktualizováno:** 2026-12-31 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-57

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** krok 1 běží od 2026-12-25 (DECISIONS 2026-12-25 (1), vypínač `hooks/claude/mene-textu.json`). Po 2027-01-01 změřit `mereni_napravy.py 2026-12-26` (proti 18 200 znaků, 63 vrácených a 22 zhuštění na 100 zpráv), výsledek ownerovi; pak šest vět do CLAUDE.md podle `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2, zároveň smazat, co nahrazují. Do té doby CLAUDE.md neměnit.
- **Přechod na Cloudflare:** hotový (DECISIONS 2026-12-22 (1) a dál); zbývá soukromé repo, F4 a zvuky run ze Storage, vše jen s ano (BACKLOG).
- **Přihlášení a start appky** (DECISIONS 2026-12-25 (2)): po dalších dnech se podívat do `ops_events` na `repeat sign-in` (prázdné úložiště = maže ho telefon, plné = zmizela relace).
- **Nový vzhled** (DECISIONS 2026-12-26 (4), (5), 2026-12-27 (2), (7)): počkat, co owner řekne po vyzkoušení v telefonu (start, posun, ‹ BACK a krok zpět na iPhonu, „Aa“, deník, Kolekce a stojan run).
- **Údržba 2026-12** hotová (DECISIONS 2026-12-26 (6), `docs/udrzba/2026-12.md`), další do 2027-01-27. Opravy pro CLAUDE.md jsou ve zprávě.
- **Úklid týdně** (DECISIONS 2026-12-24 (4)): `udrzba.py --uklid`, lhůta 14 dní běží od údržby.
- **Appka jednou denně** (DECISIONS 2026-12-27 (8), 2026-12-30 (1), (15)): plány GitHubu 29. a 30. 12. nenaběhly; od 21:47 dluh splatí kterýkoli push.
- **Kola hledání děr** (DECISIONS 2026-12-30 (1) až (4), (10)): zbytek v BACKLOGu.
- **Hlas** (DECISIONS 2026-12-27 (10)): opravený ve v1004; po prvním novém hlasu zkontrolovat log `elevenlabs-proxy` („voice timing“). Selhání od 2026-12-29 (6) hlásí `ops_events` (`voice_error`, `client_error`).
- **Prohlížeče kontrol** (owner 2026-12-27 „omez ty prohlizece hned“): fronta `scripts/utils/prohlizec_fronta.js`; selhání hlídačů teď hlásí stroj (DECISIONS 2026-12-28 (1)).

## Pozor na
- T02 v `kostra/pravidla-textu.json` má v allowed příklady s „you“. Potvrdí-li owner pravidlo o oslovení u jedné runy, navrhnout příklad bez něj; změna T02 jen s jeho „platí“.
- `pravidla_pri_dotyku.py` od 2026-12-20 připomíná, nezastavuje (DECISIONS 2026-12-20 (2)); zastavují jen škody. Do 2027-01-01 dává jen odkaz: pravidlo si otevři sám.
- CLAUDE.md čtou všechny session: každá změna v jednom commitu se seznamem, kam který řádek odešel.

## Otázky ownerovi
<!-- čeká: - **T-N** (datum, k čemu) Otázka? · zodpovězeno: přesunout pod „Zodpovězeno“ s jeho odpovědí, nejvýš 5 posledních -->
- **T-44** (2026-12-29) Má odhlášení platit jen na zařízení, kde člověk klepne? Dnes odhlásí všechna.
- **T-48** (2026-12-30) Platí nové znění výjimky u pravidla T06 (kdy smí Rúnar mluvit v první osobě)? Owner: „ano, ale podivame se na to pozdeji“ → odložené, sám se nepřipomínat.
- **T-57** (2026-12-31) Platí dvě pravidla pro každý text? V `kostra/runar.md` jsou 🔒 od 2026-12-20, v `kostra/pravidla-textu.json` chybí. Znění:
  - T29 | The meaning is never bent back. | If the person says the reading does not fit, Rúnar does not call it resistance, denial or 'not yet ready'. The person is right about their own life. | Another image or angle may be offered; the first one is not defended.
  - T30 | No fear, no urgency. | Never say or hint that ignoring the reading will cost something, bring bad luck or a crisis, and never push 'now or never'. |

## Zodpovězeno
- (2026-12-31) T-56 „ano“, nota nemá mizet → postavené (DECISIONS 2026-12-31 (3)). Zeptat se po vyzkoušení na iPhonu, zda hlas začne sám.

