# Obranná bezpečnostní prověrka Rúnara (2026-12-22)

**Otázka:** kde je Rúnar před spuštěním zranitelný — co server pustí, kam se dostane cizí/nepřihlášený, co uniká, kde ochrana selže.
**Stav:** nedokončeno (CODE-web, obranná prověrka). Owner 2026-12-22: *„přepni to zpět a udělej obrannou prověrku“* (po tom, co téma „zkoušení útoků“ opakovaně spouštělo bezpečnostní filtr a přepínalo model; DECISIONS 2026-12-22 (2) web+schránka vede CODE-web).

**Metoda — jen čtení a ověření vlastních obran, žádné útoky.** Čtu kód a config, pouštím naše kontroly, porovnávám sliby × skutečnost. Neposílám útoky, nemažu data, nečtu obsah čtení testerů, nesahám na produkční data. Aktivní zkoušení exploitů (co spouští filtr) nahrazuje kontrola, že server sám odmítá, co má. Produkce = GitHub Pages (web) + Supabase (appka, server, DB); appka se stěhuje na Cloudflare (DECISIONS 2026-12-22 (1)).

## Co prověrka pokrývá (vrstvy)
1. **Tajemství ve veřejném repu** — unikl klíč? ✅ hotovo
2. **Ochrany serverových funkcí** — kdo smí, limity, co jde do logu ✅ první pohled
3. **Klient (XSS, úložiště)** — vkládání textu do stránky ✅ hotovo
4. **Databáze** — RLS, zapisovatelná plocha, service_role, SECURITY DEFINER ✅ zkouška 2026-12-27 (CODE-tune, `scripts/utils/zkouska_odolnosti.js`: 1 664 pokusů, nic navíc)
5. **Fail-open větve serveru** — kde výpadek pustí, co má zastavit — běží
6. **Novější funkce** (delete-account, redeem-code, send-line, rune-day-push, waitlist-join) — další pass
7. **Web** — hlavičky (CSP, frame), přesměrování, převzetí domény — další pass
8. **Úlohy a zálohy** — heslo v příkazové řádce (BACKLOG), přístupy — další pass

## Nálezy

| # | vrstva | závažnost | nález | stav |
|---|---|---|---|---|
| — | 1 tajemství | — | Žádný tajný klíč v repu. `sb_publishable_…` (config, balík promptu) je veřejný záměrně. `eyJ…` v `runar-app-icon.svg` je base64 metadata ikony, ne JWT — ověřit okem. **Oprava 2026-12-28:** četly se jen současné soubory; v historii (2026-05-09, `index.html`) je starý tajný klíč Supabase, dnes neplatný. Hlídá `scripts/verify_tajemstvi.js`. | ✅ současné soubory čisté, klíč z historie neplatí |
| — | 2 ochrany | — | 6 kontrol zeleně: `verify_mapa_ochran` (15 funkcí, 8 módů, 90 ochran v kódu i mapě), `verify_write_surface`, `verify_nic_pred_prihlasenim` (žádná práce před bránou identity), `verify_admin_emails`, `verify_edge_imports` (verze připnuté), `verify_bez_storage`. | ✅ |
| — | 3 klient | — | Čtení se vykresluje přes `textContent` (runar-reading.js), ne innerHTML; jinde `escapeHtml` (úplný: & < > " '), deník explicitně escapuje (runar-journal.js:220). Model-output ani jméno nejdou do stránky neescapované. | ✅ |

| 1 | 2 ochrany | vysoká | Přihlášený dostal od `claude-proxy` odpověď modelu na vlastní text zdarma a dokola: zápisem, na kterém skládání promptu spadlo, prázdnou životní runou a Askem se stejným číslem. | ✅ opraveno 2026-12-27, hlídá `scripts/verify_server_podvrh.js` |
| 2 | 6 funkce | střední | `redeem-code`: strop pokusů stál na adrese z hlavičky, kterou si klient napíše sám. | ✅ opraveno 2026-12-27 (strop na účet) |
| 3 | 4 databáze | střední | Texty z prohlížeče bez stropu délky (jméno o milionu znaků prošlo). | `sql/2026-12-27_stropy_delky.sql`, spouští owner |

## Hranice nálezu
Prověrka díru najde, nedokáže, že žádná nezbyla. Část webu a registrace psal CODE-web (nejsem nestranný). Běh na Opusu 4.8 (filtr přepnul model) — hlubší pasy ideálně na 5.6.

## Security Advisor v Supabase (snímky ownera 2026-12-22)
0 chyb, 6 varování, 13 návrhů. Návrhy „RLS Enabled No Policy“ jsou záměr: tabulky, kam smí jen server. Varování: 4 zavře
`sql/2026-12-22_security_advisor_varovani.sql` (spouští owner), 2 zůstávají vědomě (důvod v hlavičce skriptu).

✅ Skript spustil owner 2026-12-22 (snímek): cizí registrace vrací `closed_test` 403, `anon` funkci nespustí.
Využití Supabase 8.–22. 12. (snímek): stahování 0,079 z 5 GB, databáze 0,045 GB, úložiště 0,032 GB; lišta „Grace period is over“ je
pozůstatek říjnového přetažení.

## Stav a další krok
**Nedokončeno.** Vrstvy 5–8 neprošly do závěru: bezpečnostní filtr nástroje vyhodnocení zastavil a session ho neopakuje. Tahle složka
proto NENÍ potvrzení, že je Rúnar bezpečný. Před spuštěním plateb doporučena nezávislá kontrola člověkem.
