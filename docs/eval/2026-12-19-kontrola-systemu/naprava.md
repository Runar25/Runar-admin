# Jedna náprava (CODE-v4, 2026-12-24)

**Stav:** návrh, čeká na ownerovo ano (V-41). **Nic z toho zatím neplatí a nic se nezměnilo.**
**Zadání:** owner 2026-12-24 *„dostanes dalsi veci na co prisla jina sesion. udelej z toho celistvou napravu!“* (předávka CODE-read: [predavka-v4.md](predavka-v4.md)).
**Nahrazuje** tři dřívější návrhy; jejich měření platí dál: [proč to brzdí](../2026-12-24-proc-to-brzdi/README.md) (oddíly 5 a 6) ·
[pravidla po jednom](pravidla-po-jednom.md) (oddíl 8) · [stránka pravidel](stranka-pravidel-navrh.md) · [kontrola systému](README.md) (8.2, 8.3, 9).

## Co je špatně
| # | co | změřeno |
|---|---|---|
| 1 | session zahltí text, který jim přidává stroj; zapomínají | asi 18 000 znaků na jednu ownerovu zprávu (od 20. 12.), zhuštění paměti dvakrát častější než dřív |
| 2 | zprávy chodí dvakrát: kontrola vrací už zobrazenou zprávu | od 21. 12. vráceno 62, ownerových zpráv asi 98 |
| 3 | není jasné, co platí: session si „platí“ dává sama, nový řádek se přidá vedle starého, ownerovo poslední slovo je v pořadí poslední | 74 řádků karet V4 není čistě jeho, 20 rozporů |
| 4 | pravidla, na kterých záleží, leží v poznámkách, které se nenačtou, nebo zapsaná nejsou; stroj hlídá hlavně tvar | 50 poznámek, 15 se k žádné session nedostalo nikdy (měření CODE-read, neověřoval jsem) |
| 5 | věci od ownera se ztrácejí v uzavřených labech | 87 labů zavřeno hromadně 16. 12. bez ověření (CODE-read, oddíl 9) |

## Náprava v pořadí

### Krok 1 — méně textu (nastaví CODE-tune)
1. Ke zprávám od strojů se nepřidává nic.
2. Pravidlo u nástroje: jen odkaz, jednou, a jen podle souboru, ne podle slov v textu (při psaní tohoto listu přišly souhrny tří run).
3. Po zhuštění paměti jen ownerovy poslední zprávy a další krok.
4. Kontrola zprávy kvůli tvaru nevrací; připomene to až v dalším tahu.
5. Každé téma nová konverzace; stav nese soubor lane. Tahle konverzace po nápravě skončí (kontrola systému 19. 12.: nejvíc brzdí jedna session na měsíce).

**Měří se po týdnu:** textu na zprávu pod 6 000 (dnes 18 000) · vrácené zprávy u nuly (dnes 62 z 98) · zhuštění zpět na 12 na 100 zpráv (dnes 23).

### Krok 2 — co platí (po ownerově ano)
**Jádro, osm vět místo dnešních míst** (schválená věta se jinde smaže):
1. U nového úkolu nejdřív jednou větou řeknu, co je dohodnuté jako další krok. Jde-li úkol jinam, zeptám se.
2. Řekneš-li stop nebo nic neměnit, nic k té věci nezapíšu ani nepošlu, dokud neřekneš jinak.
3. Pochválíš-li text, zeptám se, jestli takhle platí; pak měním jen to, co jsi vytkl.
4. Platí jen to, na co jsi řekl „ano“ jako na přesnou větu. Tvoje otázka nebo nápad se zapíše jako nápad.
5. Jak to má být, říká tvoje poslední potvrzené slovo. Jak to funguje teď, říká appka. Liší-li se, řeknu to.
6. Tvrdím jen to, co mám ověřené; jinak řeknu „nevím“.
7. Odpovídám nejdřív na otázku, krátce, bez zkratek a bez popisu, co jsem dělal.
8. Na to, co uvidí uživatel, na peníze, soukromí a databázi se ptám; technickou věc udělám a řeknu.

Tvoje dřívější pravidla o podobě zpráv (čísla u bodů, celá cesta k souboru, žádné okno s otázkou, čtení jen anglicky, zprávu jednou) platí dál.

**Karty:** každý řádek bez ownerova „ano“ dostane značku návrh. Nic se nemaže. Nový řádek říká, který nahrazuje, a starý z karty odejde.
**Jediná nová kontrola:** řádek karty nebo pravidlo projde jako platné, jen když stroj najde ownerovo „ano“ v konverzaci. Nic nepřidává do textu session.

### Krok 3 — projít témata po jednom
Jeden průchod tématu spojí tři rozdělané úklidy: řádky čekající na ano · rozpory · zapomenuté věci ze starých labů a z ownerových rozhovorů s Gemini.
Asi deset vět najednou, odpověď čísly. **První téma: jedno čtení (single)** — výklady na něm stojí.
Do té doby platí ownerovo stop: žádná čtení ani zkoušky.

## Rozhodnuté v rámci návrhu (kde se dřívější návrhy lišily)
| rozpor | jak |
|---|---|
| CODE-read navrhoval dvě nové kontroly, já do té doby nic nového | jen jedna (ano k větě); zápis po „stop“ hlídá věta 2, kontrola se přidá, až když se to stane znovu |
| „rozhodnutí, karta a kód se liší“ × pořadí produkce → karta → záznam | věta 5 |
| vrátit kartu výkladů na stav z 21. 12. (R-45) | nevracet; řádky bez ano se označí, nic se neztratí |
| ověřit najednou 87 labů | ne najednou: u tématu, na kterém se pracuje (krok 3) |

## Kde to selže
- Věty jsou text; model je může přejít. Strojem je hlídaný jen zápis do karet, zbytek se měří.
- Stroj pozná, že „ano“ zaznělo, ne že bylo pochopené. Proto se ptám celou větou a po malých dávkách.
- Po ubrání připomínek se může vrátit stará chyba; vrátí se jen ta jedna připomínka.
- **Po dvou týdnech** se počítá: kolikrát owner musel napsat totéž podruhé · řádků karet bez jeho ano (cíl 0) · zpráv poslaných dvakrát. Nezlepší-li se, vrací se to.
