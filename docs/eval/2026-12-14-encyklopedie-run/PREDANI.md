# Předání: encyklopedie run (CODE-read končí, 2026-12-14)

*📦 Převzato téhož dne (Rúnar V4). Otevřené body níž jsou vyřízené nebo překonané; platný stav: `docs/runy/tiwaz.md`, `docs/postup-zivotni-runa.md` a karta životní runy.*

**Proč předání:** owner 2026-12-14: *„cely je rozhazeny? pritom ty jsi ten co resi V4 a kostru ktera je organizovana, ale novou vec proste chaos?
za me jsi nebyl schopny urdzet co je tvoje hlavni prace. koncis a tvoji praci prebira nekdo jiny.“* Chyba: návrh encyklopedie vznikal ve
čtyřech dávkách (README oddíly 5, 9, 12, 13) místo jednoho dokumentu se strukturou, jakou má kostra (rozcestník + karta + stav). Celý návrh
vznikl až na ownerovo „kde je celý návrh?“. Záznam selhání: `docs/audit/selhani/2026-12-14-193000-1eb06694.json`.

## Co je kde
| soubor | co v něm je | stav |
|---|---|---|
| [navrh-encyklopedie.md](navrh-encyklopedie.md) | **jediný celý návrh**: heslo runy A–N, definované položky × volné věty, tvorba hesla v 9 krocích, tok, kontrola opakování, Sestup do runy (životní runa a Projít runu, ukázka Isa), kdo z hesla čerpá | owner ho neviděl ani neschválil |
| [README.md](README.md) | rozbor tří chatů s Gemini, slepá místa, zkoušky, ownerovy odpovědi doslova (oddíly 12, 13) | historie a důkazy, ne platný návrh |
| [runove-basne-is.md](runove-basne-is.md) | islandská báseň pro Kaun, Hagall, Íss: originál (Wikipedie), IS vysvětlivky (Greynir 9/9), EN překlad, definice | čeká na rodilého mluvčího; norská a staroanglická neověřené |
| `../2026-11-26-v4-sfery/konzultace/zdroj-gemini-encyklopedie-2026-12-14.md` | rejstřík tří chatů, ownerova slova a posuzované texty doslova | ✅ |
| karta `../2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` | karta životní runy (založil CODE-tune), otázky 65–69 | rozhodnutí o cestě zapisovat sem |

## Co owner řekl a platí (směr, ne schválený návrh)
1. Každá runa od A do Z; z encyklopedie čerpá čtení, statické čtení, životní runa a výklad 1:1. EN a IS, islandština primární (i pro 1:1).
2. Definovaná položka (proč, k čemu, kam) × volná věta, kterou kdo použije, tím ji definuje nebo změní. Nic se nikam nedává násilím.
3. Texty musí mít tok — jedno vede k druhému.
4. Obrazy: vždy aspoň tři návrhy, slepý soudce vybere, owner ano/ne; slova runy (stěžejní a další) se odškrtávají, když mají schválený obraz;
   první nápad bývá doslovný (Hagalaz = kroupy).
5. Poznámky si dělá ten, kdo výklad dostává; vykladač si píše, jak by věc řekl příště.
6. Runové básně v originále ano, IS verze zkusit (hotovo pro tři runy). Jeden zdroj pro appku, web a hlas ano.
7. Začít Kenazem, pak Hagalaz (owner „ano“).
8. **Životní runa:** owner chce, aby člověk poznal, co je jeho životní runa, po dávkách, co nejvíc, i s historií, s gradací jako kruh, ale ne
   stejnou stavbou. Odmítl všechny tři moje varianty (Kámen, Rok s runou, Stopy): *„ani jeden tebou nabizena variatna neni pro me prijatelna“*.
   Návrh Gemini (šest týdnů) je podle něj blíž, *„neni dokonaly, ale alespon popisuje runu“*. Rok s runou je *„spis neco navic“*. Sestup do runy
   v `navrh-encyklopedie.md` oddíl 6 je poslední pokus, owner ho neviděl.

## Co je otevřené
1. Schválit nebo přepracovat `navrh-encyklopedie.md` jako celek.
2. Životní runa (karta, otázka 65) — owner zatím nic nepřijal.
3. Projít runu: co přesně nabízí, k čemu se vztahuje, co otevírá, cena — návrh v oddílu 6, owner neviděl.
4. Norská a staroanglická báseň z edice; IS vysvětlivky přečíst rodilým mluvčím.
5. Zkouška slepého soudce na sadě obrazů (README 12.5) byla jedno spuštění bez kalibrace; pokyn podle `docs/postup-agenti.md` ještě není.

## Na co si dát pozor (moje chyby v tomhle tématu)
1. Novou věc stavět rovnou jako kostra: jeden dokument se strukturou, stav, kam co patří — ne dávky oddílů v rozboru.
2. Neodpovídat na ownerovu otázku krátkým výčtem; owner chce vidět, jak věc funguje, na příkladu.
3. Tvrzení o ownerových slovech ověřit v celém kontextu (*„Tahle csst se mi libi“* patřilo k omylem vloženému textu).
4. Pravidlo, které navrhuju, ověřit, jestli ho věc vůbec může splnit (definice u každé položky encyklopedie splnit nešla).
