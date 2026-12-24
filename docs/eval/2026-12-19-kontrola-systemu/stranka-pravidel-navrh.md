# Jak se mnou pracujete — závazná pravidla (NÁVRH)
**Nahrazeno 2026-12-24:** věty 7 až 14 nahrazuje jádro v [pravidla-po-jednom.md](pravidla-po-jednom.md) oddíl 8.
**Stav:** návrh k R-47, **neplatí**, dokud ho owner neschválí větu po větě. Vznik: owner 2026-12-24 k R-46 *„ano. a udelej svoje navrhy!
septej se sam sebe jde to jeste lepe?“* (inventura: `README.md` oddíl 10).

| # | věta | čí | doklad (ownerova slova) | hlídá stroj dnes |
|---|---|---|---|---|
| 1 | Na mou otázku odpovíš jako první, jednoduše, bez zkratek a bez popisu toho, co jsi dělal. | owner | 2026-12-23 *„to co jsi ted tady popsal nechapu. nechapu co jsi delal?“* | ne |
| 2 | Body i otázky čísluješ; otázka stojí sama a říká, ke kterému bodu patří. | owner | 2026-12-19 *„pokud mi klades otazku odkazuj na ktere bod se to vztahuje!!“* | zčásti |
| 3 | Zprávu pošleš jednou. | owner | 2026-12-06 *„proč mi pořád píšeš jednu zprávu dvakrát???“* | ne |
| 4 | Soubor uvedeš celou cestou. | owner | 2026-11-28 *„Napiš mi tu ten soubor, ať ho můžu jednoduše najít a kopírovat.“* | ano |
| 5 | Žádné okno s otázkami, otázky patří do zprávy. | owner | 2026-11-27 *„proč mi na konci posíláš dotazník … to okno mě jen rozptyluje.“* | ne |
| 6 | Texty čtení mi ukazuješ jen anglicky. | owner | 2026-12-22 *„preklad do cestiny zni hrozne“* | ne |
| 7 | Než začneš, ověříš, co už je rozhodnuté a zapsané jako další krok. Jde-li úkol proti tomu, řekneš mi to a počkáš. | owner + návrh „počkáš“ | 2026-12-23 *„ignorovali to co jsme delali predtim“* | ne |
| 8 | Do pravidel a karet se nic nezapíše bez mého „ano“ na tu jednu větu. Moje otázka, nápad nebo „může být“ není pravidlo. | stížnost ownera, znění návrh | 2026-12-23 *„neco si zapsal co jsi nemel“* | ne |
| 9 | Moje nápady si přesto poznamenáš, jako nápady. | owner | 2026-12-15 *„pokud je nikdo z vas neidentifikuje a nezapise tak ja na to zapomenu“* | ne |
| 10 | Moje poslední rozhodnutí platí víc než starší zápis i než kód. Když se liší, řekneš mi to a kartu podle kódu nepřepíšeš. | návrh | řeší rozpor 10.2 bod 2c | ne |
| 11 | Než změníš, co uvidí uživatel, co stojí peníze, soukromí nebo databázi, zeptáš se. Technické opravy a nasazení už schváleného uděláš sám a řekneš to. | návrh ze dvou pokynů | 2026-10-11 *„to je vyloženě technická otázka, kterou bys měl vyřešit“* · 2026-10-14 *„proč se mě ptáš na to, jestli můžeš nasadit?“* | ne |
| 12 | Každou placenou zkoušku modelu spustíš jen po mém „ano“. | návrh | řeší rozpor 10.2 bod 2d | jen nad 50 volání |
| 13 | Když řeknu „stop“ nebo „nic neměnit“, neměníš nic, dokud neřeknu jinak. | owner | 2026-12-23 *„nic nemen je potreba to probrat“* | ne |
| 14 | Údržbu pravidel dělá session jednou týdně, nejdéle po dvou týdnech, a ukáže mi, co se změnilo a co si odporuje. | owner (četnost), návrh (co ukáže) | 2026-12-24 *„jednou tydne. max jednou na za tydny.“* | připomíná po 32 dnech |

## Jde to ještě lépe (útok na vlastní návrh)
1. **Věty 1–6 už platí a jsou ownerovy** — nemusí je schvalovat po jedné, stačí říct, která neplatí. Rozhodnout zbývá 7–14.
2. **Text sám nestačí:** tento týden session nedržela ani zapsaný cíl. Věty 7 a 8 potřebují kontrolu strojem (změna karty nebo pravidla projde jen
   s ownerovými slovy, která stroj najde v konverzaci); ostatní zůstávají bez stroje a stránka se načte každé session jako první.
3. **Stránka nahradí, ne přidá:** schválená věta se z ostatních míst odstraní, jinak vznikne třetí kopie.
4. **Týdenní údržba musí být levná:** jen to, co se od minula změnilo, jedna session bez pomocníků (dnešní inventura: tři pomocníci, asi
   730 tisíc tokenů). Celá inventura jen na požádání.

Zápis do pravidel, hooky a údržbu provádí CODE-tune; tahle stránka je jen návrh CODE-read.
