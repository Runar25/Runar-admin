# Karta V4: síly, sféry a obrazy (obsah runy)

**Stav:** STABILNÍ — systém platí; Kenaz má 3 sféry, sféry dalších run čekají na ownera (37). Postup tvorby obrazu: [../system-obrazu.md](../system-obrazu.md).
**Co to je:** z čeho čtení stojí. Runa má **síly**, **sféra** je jeden děj mezi nimi, **obraz** ten děj postaví na místo, které člověk zná.
**Kde se používá:** volba sféry a věta 1 ([single.md](single.md)); sféra spojuje celý kruh (runa dne, ✦, Zrcadlo, Lucerna).

## Platí ve V4 — síly a sféry
| co | pravidlo a proč | stav |
|---|---|---|
| jak tomu lab rozumí | runa má několik **sil** (vrstev) — každá znamená něco v lidském životě a dá se ukázat víc fyzickými podobami (H56, H57) | ✅ |
| sféra | jeden děj mezi silami (u Hagalazu: síla zvenčí během chvíle změní, na co se člověk spoléhal) — proto má runa víc sfér a každá ukazuje jinou stránku (H56, H57) | ✅ |
| počet sfér | runa jich má tolik, kolik jí význam dovolí (H3), ale začíná se málem, aby člověk poznal, na co kliknout, a přidává se postupně; začít se dá se 2–3 sférami (H95) | ✅ |
| jméno sféry | srozumitelné i bez znalosti run (H120); sféra je směr, kterým se na runu dá podívat, a má člověka zaujmout (H12) | ✅ |
| záměna run | záměna s jinou runou není vada, protože člověk ví, jakou runu táhl (H32, D 2026-11-28 (1)); Kenaz bez sféry nemoci (H8) | ✅ |
| zdroj významu | ownerovy popisy run (`RUNAR_POPISY_RUN.md`) jsou výchozí zdroj, ne jediný — síly a sféry z nich berou citace; další zdroje (klíčová slova v2, mytologie, cesty run, moderní významy) se proti nim ověří (H61) | ✅ |
| souboj sil | **hypotéza, ověřuje se u každé sféry** (H71): sféra = dvě síly táhnou proti sobě. Ověřeno 2026-12-05 na 13 sférách: tah proti má každá, přímo v obraze jde souboj ukázat jen u 3 ([../kruh-rozbor.md](../kruh-rozbor.md) oddíl 14). Každá sféra nese zápis `souboj` v `knihovna/sfery-vrstvy.json` | ✅ zápis; 🔶 hypotéza |
| Kolekce run | karta sféry jako hlubší vrstva u runy; napřed ukázka, pak rozhodnutí (H9, H100) | ✅ směr |

## Platí ve V4 — obraz
| co | pravidlo a proč | stav |
|---|---|---|
| obraz | postaví děj sféry na místo, které člověk zná, a má mít dynamiku mezi silami; nemusí to být činnost, čtenář může být pozorovatel (H55, H92) | ✅ |
| podtext | co je v obraze, má něco představovat z lidské situace (prasklina v oblíbeném hrnku není závada na nádobí). Každé slovo umíme vysvětlit a má si místo zasloužit, ne však za každou cenu (atmosféra smí); ověří se testem (H100, H111) | ✅ |
| knihovna | obraz je jednotka knihovny pod sférou: Rúnar vybírá ten, který člověk ještě nečetl, model ho jen upraví (H17); po přečtení všech obrazů sféry se jede znovu od začátku (H62) | ✅ |
| týž začátek | týž začátek obrazu smí mít i jiná runa: věty 2–4 pak ukážou týž děj odjinud (H96). Dobré starší obrazy zůstanou, většina se opraví podle systému, další vzniknou nově (H24, H49) | ✅ |
| rozmanitost | sada obrazů runy rozmanitá — stejné čtení dvakrát odradí (H2); dodáváme ho my a model ho jen upravuje, protože ověřit (i islandsky) jde jen hotový text (H14, H23) | ✅ |
| poznat se | člověk se v obraze má poznat, pohlednice nestačí (H51, H54); napřed 1–3 nejsilnější obrazy se sférami jako základ (H51; „na sféru“ je výklad labu) | ✅ |
| hmota | z **pěti domén** — Land, Craft, Hearth, Wayfaring, Body — ne jen Land a Craft; moderní technika zatím ne (D 2026-12-02 (5)); termoska, spacák nebo teplá bunda smí, auto, telefon, traktor ne (H130) | ✅ |
| čas a svátky | roční období zatím neřešíme plošně, kde ho runa potřebuje (Isa, zimní věta Wunja), smí být (H38, H112); **svátek** smí jen týden před ním a po něm a každému nejvýš jednou za rok (H98); žádný údaj, jak dlouho to trvá (H76) | ✅ |
| počty a fyzika | počtu se vyhnout, když není potřeba, a fyzika musí sedět (H92, [../system-obrazu.md](../system-obrazu.md) oddíl 9) | ✅ |
| délka | **nejvýš 16 slov**, kolem 10 orientačně — delší je příběh, který model převypráví (D 2026-12-05 (12), (13)) | ✅ |
| co s ním udělá model | obraz vždy dá do věty 1, často doslova, a přidá 5–7 vlastních slov; když obraz nemá, na co úhel nebo věta 3 ukáže, model to vymyslí. Proto se u každého obrazu napřed zapíše odhad (system-obrazu.md oddíl 8, H64) | ✅ |
| vzory | **vzor citu** — malé dítě dá poslední sušenku, kterou má samo rádo; měřítko, ne předloha (H58, H59, H109). **Vzory prostředí** (pláž, výšlap, les, krb) jsou místa, která zná skoro každý; samy o runě nic neříkají. Pochválené: [../knihovna/pochvalene-obrazy.json](../knihovna/pochvalene-obrazy.json) | ✅ |
| lidská situace | archetyp situace **není obraz** (H75, H79, H82): neskládá se z vrstev a větu 1 nenahradí. Její místo je Zrcadlo (H101), dál Lucerna a karta sféry (H100); ve větách 2 a 3 jen jako podklad (návrh labu) | ✅ |
| známky | každý vstup, nejen obraz, má známku přímo v datech (H39); známku A dává jen owner ([../knihovna/README.md](../knihovna/README.md)) | ✅ |
| fakta | musí sedět s tím, co člověk zná; jednotky metrické (H42, H56). Pravda = zkušenost člověka (fyzika, příroda, běžný život); islandská příroda je zdroj, ne místo, které obraz tvrdí (H63) | ✅ |

## Runy
| runa | vrstvy a sféry | obrazy | stav |
|---|---|---|---|
| Kenaz | **3 sféry** (H120): What the Light Shows · Taking Shape · Keeping the Flame. Dřívější S4–S7 jsou napětí a obrazy pod nimi: [kenaz-tri-sfery.md](../../2026-12-08-sfery-kontrola/kenaz-tri-sfery.md) | obrazy zůstávají, nový se přidává vedle starého (H97, D 2026-12-07 (2)); **v appce a v knihovně jsou zatím štítky S1–S7** | ✅ sféry; znění napětí čeká na ownera |
| Hagalaz | 6 vrstev, 3 sféry | 3 — ukázka systému (vlna na pláži, pobřeží po bouři, sesuv na výstupu) | 🔶 čeká na ownera |
| Isa, Raidho, Gebo | vrstvy a sféry | žádné — 12 obrazů owner odmítl 2026-12-03 (`knihovna/stare/`) | 🔶 |

## Hluchá místa a otevřené
| # | otevřené | odkud |
|---|---|---|
| 13 | co smí model změnit v hotovém islandském obraze a jak se to ověří | karta [single.md](single.md) |
| 15b | sféry 25 run: mapu od Gemini (68) projít podle popisů run a opravit překryvy | H124, [../retezec-gemini.md](../retezec-gemini.md) oddíl 5 |
| 37 | **sféry a vrstvy Isa, Raidho, Gebo, Hagalaz** — schválit; pak obrazy podle systému | tato karta |
| 54 | **předané světlo nepatří do Keeping the Flame:** ostatní obrazy spojuje „něco potřebuje ruku, přijde někdo?“, tohle je dát a neztratit. Návrh: vlastní sféra | [../retezec-gemini.md](../retezec-gemini.md) oddíl 14 |

### Nápady, které čekají
| č. | nápad | odkud | jak ho vyzkoušet |
|---|---|---|---|
| N3 | **přírodní, nebo víc moderní obrazy podle vkusu člověka** | owner ke Gemini, `owner-slova-gemini.json` | až bude technika povolená (dnes ne, 4J14) |
| N4 | **náměty s atmosférou:** polární záře, dívání do ohně, malování krajiny nebo portrétu, odraz v zrcadle | tamtéž | na sféry, které nemají obraz |
| N5 | **loď, vítr a proud:** moc a málo napnuté plachty, proti proudu a s proudem | tamtéž | obraz pro Raidho nebo Ehwaz podle systému |

## Podklady
[../system-obrazu.md](../system-obrazu.md) (celý systém) · `docs/postup-obraz.md` (pravidla věty) · [../knihovna/sfery-vrstvy.json](../knihovna/sfery-vrstvy.json) · [../knihovna/obrazy-navrh.json](../knihovna/obrazy-navrh.json) (hlídá `scripts/verify_obrazy_navrh.js`)
