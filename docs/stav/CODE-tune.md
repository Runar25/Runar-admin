# CODE-tune — stav
**Aktualizováno:** 2026-12-31 · **Téma:** appka v2 a provoz (reader, překlady, config, přihlášení, hlas, hlášení) a pravidla, hooky a kontroly všech session
**Poslední číslo otázky:** T-60

## Cíl
- Appka hotová hned při otevření (úvodní obrazovka s Rúnarem) a odolná před spuštěním plateb.

## Další krok
- **Náprava systému:** týden změřen 2027-01-01 (26.–31. 12. proti 20.–24. 12.): textu 18 200 → 3 334 znaků na zprávu, zhuštění 22 → 51 na 100 zpráv (horší),
  vracení 63 → 0, protože bylo vypnuté; vada se našla dál zhruba ve stejném podílu zpráv. Vypínač zůstává. Dál podle odpovědi na T-60: šest vět z `docs/eval/2026-12-19-kontrola-systemu/naprava.md` krok 2 do CLAUDE.md a zároveň smazat, co nahrazují.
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
- **T-58** (2026-12-31) Sloučit deset pravidel zapsaných dvakrát (`kostra/runar.md` × `kostra/pravidla-textu.json`: T01–T03, T05–T08, T09–T11, T12, T13)? Znění by zůstalo v JSON, v kartě název a odkaz.
- **T-59** (2026-12-31) Stáhnout zkušební Firefox a WebKit (Playwright)?
- **T-60** (2027-01-01) Dát šest vět do CLAUDE.md místo toho, co nahrazují?

## Zodpovězeno
- (2026-12-31) T-57 „ano“, u strachu s dotazem, zda už to není zapsané: je, obojí jen v `kostra/runar.md`, a balíček to pisateli dává → do JSON nepřidáno, byla by to druhá kopie.
- (2026-12-31) T-56 „ano“, nota nemá mizet → postavené (DECISIONS 2026-12-31 (3)). Zeptat se po vyzkoušení na iPhonu, zda hlas začne sám.

