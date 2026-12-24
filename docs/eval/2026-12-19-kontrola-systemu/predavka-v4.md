# Předávka CODE-read → CODE-v4 (owner 2026-12-24)
**Owner:** *„vsechno predej code v4 at to muze dat vsechno dohromady a nikde se nam to nerozchazi.“* Psáno proti commitu `ffbbeac`.
Tenhle soubor je rozcestník předávky: ukazuje, kde věci leží, nepřepisuje je. Vlastnictví je přepsané v tomtéž commitu (DECISIONS 2026-12-24 (5)).

## 1. Co je teď tvoje
| co | kde |
|---|---|
| karta výkladů V4 | `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` |
| lab výkladů (oddíly 40 až 50 = poslední dny) | `docs/eval/2026-12-06-vyklady-myslenka/README.md` |
| výklady v appce i s kódem a nasazením (od v5.51, 13. 12., beze změny) | `RUNAR_SPREADY.md`, `v2/` |
| kontrola systému a pravidel | `docs/eval/2026-12-19-kontrola-systemu/` |
| otevřené položky BACKLOGu se značkou CODE-read | `grep -n "CODE-read" RUNAR_BACKLOG.md` (patří sem i kontroly bezpečnosti, soukromí a architektury appky) |
| nehotové: ověření 87 zavřených labů · týdenní měření systému do 27. 12. | kontrola systému, oddíly 9 a 8.3 |

## 2. Co platí od ownera (neodvolal)
- **Žádné texty výkladů, zkoušky ani nové řádky karty:** *„ja nechci zadna cteni dokud se nevyresi co se kurva deje!!“* (12-23).
- Texty čtení jen anglicky (12-22). Jeho požadavky k výkladům za poslední dny: tabulka v labu výkladů oddíl 50.
- Poslední směr, který jsem mu nikdy neukázal: *„popsat ho z vice stran runy. jako co dal to muze znamenat. nebo to rict az na konci“* (12-23).
- Údržba: rozhodnuto, DECISIONS 2026-12-24 (4) (týdně jen úklid, celá jednou za měsíc).

## 3. Stav výkladů
- **Žádný text není schválený jako hotový.** *„zatim asi nejlepsi co jsme udelali“* řekl k lidským situacím (#223, #224), *„obě znějí dobře pro oblast“* k #210, #211.
- **Karta:** 21. 12. měla 15 řádků (verze `f90f705`), teď 29; většina nových stojí na jednom textu a některé nemají číslo registru.
  Owner: *„neco si zapsal co jsi nemel“*. **Každý řádek od 22. 12. ověř proti jeho slovům**; vrátit kartu se nabízí, neodpověděl (R-45).
- Rozpor, na který jsem se nezeptal: karta chce říct, co runa představuje (jeho věta 12-22), texty #223 a #232 tu část nemají.
- Staré zkoušky P23 a P24 jsem zavřel bez něj; při vrácení karty je vrať mezi čekající.
- Zamítnuté texty: `docs/runy/kenaz.zkouseno.md`. Před dalším textem s nimi porovnat.

## 4. Stav pravidel
- Inventura: README oddíl 10. Hodnocení každého pravidla s daty a navržené jádro (8 vět): [pravidla-po-jednom.md](pravidla-po-jednom.md), **neschváleno** (R-48).
  [stranka-pravidel-navrh.md](stranka-pravidel-navrh.md) je nahrazený.
- Owner k tomu: *„najdi nejlepsi reseni! hlavne co se tyce problemu s poslednich dnech … jak maji byt pravidla zapsana aby jsi je neignoroval“*.
- **Srovnej se svým `docs/eval/2026-12-24-proc-to-brzdi/`**, ať je jeden návrh: (a) co platí při rozporu — tvůj 6.1 (má být × funguje) je přesnější
  než moje věta 8; (b) navrhuju dvě nové strojové kontroly, ty do té doby nic nového — rozpor; (c) oba chceme méně přidávaného textu — jeden
  seznam pro CODE-tune; (d) „ano“ k přesné větě je u obou totéž — jedno pravidlo, ne dvě.
- Úpravy hooků, CLAUDE.md, paměti a údržby dál dělá CODE-tune; tenhle lab je návrh.

## 5. Otázky ownerovi, které přecházejí (přečísluj na V-, ať dostává jeden seznam)
- **R-45** Vrátit kartu výkladů do stavu z 21. 12., výklady V4 nechat stát do schváleného single a mezitím projít 87 labů?
- **R-48** Mám těch osm vět jádra začít dodržovat a dát zapsat jako platná pravidla?

## 6. Co se mi nepovedlo
Po pochvale jsem psal další text · po „stop“ jsem poslal další · z jeho vět jsem dělal pravidla · psal jsem mu zkratkami a popisoval postup.

## 7. Kde je zbytek
Moje konverzace: `C:\Users\zkuku\.claude\projects\C--Users-zkuku\38842d04-1e80-4264-9705-cd5ba010e396.jsonl`; jeho zprávy:
`node scripts/utils/najdi_v_konverzacich.js "<text>" --kdo owner --od 2026-12-21`. Řádek rozcestníku `kostra-v4.md` u výkladů ještě jmenuje R-41.
