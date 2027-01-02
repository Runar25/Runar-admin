# Co děláme ve V4 a z čeho

**Vlastní jen:** pořadí práce na runě a u každého kroku jediné místo, odkud se bere. Pravidla sama tu nejsou, stojí v jmenovaném souboru.
**Cíl:** schválené texty pro 25 run, napřed celé anglicky, islandsky až na konec (H392). Kenaz je vzor, další runy se dělají stejně (H208, H375).
**Proč tenhle list je (H379):** pořadí nikde nestálo celé a plán pro pět run začal obrazy, ačkoli runy neměly schválené sféry.

## Tři listy: owner schvaluje jen je (H382)
| list | kroky | kam po schválení |
|---|---|---|
| 1 | 1 až 3: význam, tři sféry, napětí | heslo runy, oddíly 2, 3 a 5 |
| 2 | 4: obrazy a co je pod nimi | heslo runy, oddíl 7 a 7.1 |
| 3 | 5 až 9: čtení, ✦, Zrcadlo, Lucerny, runa dne | heslo runy, oddíl 14; potom další runa |
Uvnitř listu se kroky píšou za sebou bez čekání; další list čeká na schválený předchozí.

## Pořadí: každý krok vzniká z předchozího
| # | krok | vzniká z | jediné místo pravidel | dál pustí |
|---|---|---|---|---|
| 1 | **význam runy**: co v životě dělá, jaká je její druhá strana a čím není | anglický text runy v Kolekci (`UI_TEXT.en.coll_rune`, balíček „rune entry“ ho dá sám); co v něm chybí, napíšeme a v hesle označíme 🔧. Nic českého (H393) | `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md`, řádek *core of a rune*; vzor `docs/runy/kenaz.md` oddíly 2, 5 a 5.1 | owner |
| 2 | **tři sféry**: která událost z podstaty runy se v životě děje, jméno a stín | význam | tamtéž, řádky *sphere* a *name of a sphere* | owner |
| 3 | **napětí**: jedno až dvě na sféru, dvě poctivé strany | sféra | tamtéž, řádek *tension* | owner |
| 4 | **napřed čím je to napětí v životě** (vztah, práce, rozhodnutí, zvyk, síla; H342), **potom obraz**, který se v tom zastaví dřív, než je rozhodnuto | napětí; jako vzor řemesla i schválená čtení Kenazu, `docs/runy/kenaz.md` oddíl 14 | `docs/postup-obraz.md`; rozklad: karta sfér, řádek *breakdown under the image* | slepý čtenář boduje nový obraz zamíchaný mezi ty, které owner schválil a zamítl (H383; otázky: `docs/postup-obraz.md` oddíl 3, bod 10), pak owner |
| 5 | **čtení**: čtyři věty | obraz a napětí | `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` | slepý čtenář, pak owner |
| 6 | **myšlenka ✦** (Rune Seeker) | hotové čtení | `docs/eval/2026-11-26-v4-sfery/kostra-v4/myslenka.md` | slepý čtenář, pak owner |
| 7 | **Zrcadlo** (Standard, Premium; místo ✦, nečeká na ni) | hotové čtení | `docs/eval/2026-11-26-v4-sfery/kostra-v4/zrcadlo.md` | slepý čtenář, pak owner |
| 8 | **Lucerna 1 a 2** | Lucerna 1: otázka čtvrté věty, dokud nejsou jeviště (H390), nad rozborem Zrcadla (H387) · Lucerna 2: napětí čtení, jen všímavost (H221) | `docs/eval/2026-11-26-v4-sfery/kostra-v4/lucerna.md` | slepý čtenář, pak owner |
| 9 | **runa dne** | význam runy; věta, která vede na sféru, z jejího napětí; nikdy z obrazu (H391) | `docs/eval/2026-11-26-v4-sfery/kostra-v4/runa-dne.md` | slepý čtenář, pak owner |
| 10 | **islandsky**, až když jsou anglicky schválené všechny runy (H392) | stejný obraz a napětí, nepřekládá se | `docs/pravidla.md` §2 | čtyři kontroly z `docs/pravidla.md` §2; owner islandsky neumí, jeho „ano“ tu není potřeba |

Vedle toho: **Kolekce** zůstává jako dnes (H326), upraví se po runě dne (BACKLOG, H360). **Životní runa** jde z hesla runy a má vlastní stavbu
(`docs/postup-zivotni-runa.md`). **Výklady** přijdou až po jednotlivém čtení (`docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md`).
Pro každý text navíc platí `kostra/runar.md` a `kostra/pravidla-textu.json`. Kde která runa je: `docs/kostra/stav-run.md` (skládá stroj).

## Co přijde po Jeře (H395, H397, H398)
1. **Zastávka:** Kenaz, Hagalaz, Gebo a Jera do appky za vypínač jen pro adminy; zkouší owner a Sigrún (iPhone). Slepý čtenář dostane všechny čtyři runy zamíchané: pozná runu, není stavba pořád stejná, zní to jako Rúnar? Hagalaz a Kenaz islandsky na zkoušku. Životní runa Hagalazu jako čtvrtý list.
2. **První vlna:** zbylých 20 run, první Isa a Tiwaz, Blank zvlášť. Jeden obraz na sféru, z téhož listu 1 (celého, i s oddíly 5 a 5.1) i životní runa, jen portrét (H399), a na konci nová Kolekce.
3. **Další vlny:** vždy jeden další obraz na sféru pro všechny runy, až když je předchozí vlna celá.

## Pravidla
0. **Štítek říká zdroj** dvěma až čtyřmi slovy (*M2*, *N1*, *stín 3.3*, *K1 3.1b*); je-li text blízko jiné vrstvě, jednou větou které (H394).
1. **List nezačne, dokud owner neschválil ten před ním.** Ani „jen na zkoušku“. Schválené stojí v hesle `docs/runy/<runa>.md`; runa bez hesla je na listu 1. **Před listem 2 a 3 se znovu přečte popis runy** (list 1): je schválený a má stejný tvar jako Kenaz a Hagalaz? Ne-li, je to krok zpátky (H395).
2. **Napřed se podívat, co už je:** heslo runy a její záznam pokusů `docs/runy/<runa>.zkouseno.md`. Schválený text se ukáže, nepíše se znovu.
3. **Před psaním** `node scripts/utils/zdroje.js "<druh>" V4 --rune <Runa>`. Řekne-li MISSING, nepíše se. Definice vrstvy, kterou owner neschválil, nezastaví: balíček ji dá jako *working definition* a owner soudí text, ne definici (H382).
4. **Z ničeho jiného se nebere.** Laby, archiv, rozhovory s Gemini, české popisy run, texty dnešní appky (kromě textu Kolekce pro list 1) ani semínka runy dne nejsou zdroj, ani když na ně některý postup odkazuje. Co je v nich dobré, jde ownerovi jako návrh do kroku, kam patří. Text Kolekce je základ jen pro list 1; obrazy a texty se z něj místo chybějícího hesla nepíšou.
5. **Návrh ownerovi začíná řádkem:** krok · runa a sféra · z čeho vznikl · co v něm chybí. Pak štítek podle `kostra/KOSTRA.md` „Label of a draft“; text jen anglicky.
6. **Chybí-li něco, je to krok zpátky,** ne výjimka.
7. **Dokud nejsou hotové Hagalaz, Gebo a Jera** (všechny tři listy schválené anglicky)**, nepřibývá pravidlo, karta, kontrola ani lab** (H382). Chyba jde do záznamu pokusů té runy; pravidlo se mění, až když se táž chyba objeví u všech tří. Platný řádek karty bez ownerova „ano“ nepustí `scripts/verify_kostra_v4.js`.
8. **Neprojde-li list ani ve třetí verzi,** je chyba v cestě: zastavit a říct to ownerovi.
