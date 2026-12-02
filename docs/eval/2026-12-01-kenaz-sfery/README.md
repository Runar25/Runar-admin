# Kenaz se sférami ve v2 — testovací základ (P22)

*CODE-read 2026-12-01. Owner: „pracovní předělání v2 se sférami nemůže být dobrý základ na testování?“ · „udělej mi to na Kenaz a já ho budu
testovat na produkci … dopiš, co chybí. Alespoň si zjistíš, jak psát obrazy pro sféry“ · „místo zápalka svíčka“ · „ne každý obraz musí mít
přesah do ostatních sfér“. Vlastní: sféry Kenaz pro v2, tabulku obraz × sféra a nové obrazy. Postup psaní obrazů: `docs/postup-obraz.md`.*

**Otázka:** unese v2 beze změny zadání sféru jako vstup (obraz ze sféry + slovo významu sféry) a bude čtení mít směr, který člověk chce?
**Výsledek:** připraveno — 3 sféry, 10 obrazů s tabulkou obraz × sféra, islandština ověřená nástroji. **Stav:** čeká na zápis do banky
(CODE-tune) a ownerovo testování na produkci (volba obrazu adminem v readeru, `IMG_PIN`).

## 1. Sféry Kenaz (z ownerova popisu, `RUNAR_POPISY_RUN.md` „Kenaz“)
| sféra | mechanismus (věta se slovesem) | slovo významu IS / EN (jde do zadání „focus on“) |
|---|---|---|
| **S1 Odhalení** (Insight & Clarity) | světlo dopadne na věc a ta dostane obrys — i to, co bychom raději neviděli; jen malý prostor | það sem ljósið sýnir / what the light shows |
| **S2 Tvoření** (Craft & Shaping) | když se věc ukáže, dá se s ní pracovat: teplo či pozornost umožní vytvořit, opravit, přetvořit | skapandi kraftur / creative power |
| **S3 Péče o oheň** (návrh místo Drive & Friction) | oheň potřebuje potravu; čemu věnuješ pozornost, roste; bez péče zhasne | eldur sem þarf næringu / fire that needs feeding |

**S3 místo „Drive & Friction“:** pracovní jméno z labu V4 (`inventura-aspekty-sfery.md` ř. 45) v ownerově popisu Kenaz oporu nemá;
„oheň potřebuje potravu … bez péče zase zhasne“ ano. Owner 2026-12-01: *„může být, jen test může odhalit, jestli je to správně“*.
**Štítek sféry:** owner *„musím vědět, co testuju — u obrazu ať je napsané zkráceně na začátku S1, 2, 3 … to stejné v reportu“* →
předáno CODE-tune: štítek ve volbě obrazu (admin) a řádek „sphere:“ v READING COMPOSITION. O02–O04 zůstávají v bance (owner „nech je tam“).
Slova významu: islandsky psáno islandsky, Greynir OK; korpus: „ljósið sýnir“ 24, „sem ljósið“ 326, „skapandi kraftur“ 29, „þarf næringu“ 52.
Slovo významu se ve čtení objevuje doslova (S08, sol 17/33) — proto znění, které doslova nevadí.

## 2. Obrazy × sféry
Slepý soudce (subagent, bez API) napřed jen z obrazu napsal, kdo koná a co se stane; potom u každé sféry: unese ji obraz, jak je, bez
dokreslení? (Kdyby model musel něco přidat, vznikne vada VD23 „detail navíc“.) Výsledek: **každý obraz unese právě jednu sféru** — přesah
nemá žádný (owner: „ne každý obraz musí“).

| id | obraz (EN) | S1 | S2 | S3 | stav |
|---|---|---|---|---|---|
| O05 | The torch lights only a few steps of the way ahead. | ✓ | | | v bance (V4 známka C) |
| O06 | Under the lamp the hairline crack in the cup shows, though no one saw it from across the room. | ✓ | | | v bance (B) |
| O07 | A candle is lit in the power cut, and the whole room gets its shape back. | ✓ | | | **nový** — svíčka místo zápalky (owner) |
| O08 | You switch on the lamp over the table, and only then do you see the empty chair. | ✓ | | | v bance (ve v2 „you“ nevadí) |
| O01 | The forge glows in the dark shed and the iron takes its shape. | | ✓ | | v bance (B) |
| O09 | Late in the evening the sketch finally takes the shape she had been looking for. | | ✓ | | **nový** |
| O10 | The clay warms in his hands until it stops cracking and holds its shape. | | ✓ | | **nový** |
| O11 | Before bed she covers the embers with ash, so the fire lives until morning. | | | ✓ | **nový** |
| O12 | The campfire burns only as long as someone keeps feeding it. | | | ✓ | **nový** |
| O13 | The idea she scribbled on a napkin is still alive because she keeps coming back to it. | | | ✓ | **nový** |

Mimo test (soudce: Kenaz slabě nebo ne, žádná sféra): O02 uhlíky pod popelem (oheň trvá sám, bez péče), O03 lampa nad hoblicí (kulisa
bez děje), O04 hobliny od čepele (V4 známka X). V bance zůstávají; o vyřazení rozhodne owner.

**Islandsky** (psáno islandsky, Greynir OK; „skissan“ = Greynir planý poplach u vzácného slova, korpus 27×; vazby: „ösku yfir“ 128,
„yfir glæðurnar“ 5, „bæta á eldinn“ 19, „heldur lögun sinni“ 16, „snýr aftur að“ 38, „krotaði á“ 117, „tekur á sig“ 2601):
- O07 Kveikt er á kerti í rafmagnsleysinu, og allt herbergið tekur aftur á sig mynd.
- O09 Seint um kvöldið tekur skissan loks á sig þá mynd sem hún hafði leitað að.
- O10 Leirinn hitnar í höndum hans þar til hann springur ekki lengur og heldur lögun sinni.
- O11 Fyrir svefninn setur hún ösku yfir glæðurnar svo að eldurinn lifi til morguns.
- O12 Varðeldurinn logar aðeins meðan einhver heldur áfram að bæta á eldinn.
- O13 Hugmyndin sem hún krotaði á servíettu lifir enn af því að hún snýr alltaf aftur að henni.

**Zkoušky podle postupu:** tvar (`kontrola_tvaru.py`) 0 červených; 3 žluté u O12 zodpovězeny: „as long as“ je zákon, který je významem
(oheň potřebuje potravu), „someone“ je ten, kdo pečuje — bez něj děj není, „burns“ nese děj přikládání. Škrtací zkouška: kdo + sloveso =
mechanismus sféry u všech deseti (věty soudce v kroku A). Zkouška čtením produkčním modelem = ownerovo testování.

## 3. Co chybí a co se tím netestuje
- **Gradace čtyř vět** (owner: „chybí tomu dynamika, napětí … má to gradovat“) — tenhle test mění jen vstup, ne stavbu vět. Když se ukáže,
  že sféra sama gradaci nepřinese, je to další krok (stavba vět), ne vada sfér.
- **Jak sféru zvolí člověk** — v testu ji volí owner volbou obrazu (`IMG_PIN`); UI volby sféry pro uživatele se dělá až po testu.
- **Stinná strana Kenaz** (světlo, které ukáže, co bychom raději neviděli) je uvnitř S1 (O06, O08), ne zvlášť.
- **Po testu:** ownerův rozbor + soudci VD23 a VD29 nad čteními (`node scripts/nacti_cteni.js`); co se ukáže, jde do tabulky výš.

## 4. První testy na produkci a rozbor s Gemini (2026-12-02)
Zdroj doslova: `konzultace/2026-12-02-gemini-vrstvy-obrazu.md`. Owner: „největší problém se ukázal být úhel, který zasazuje seekera do
pozic, které obraz nenabízí“.
- **Výheň (S2, úhel [1] „smallest detail“, čtení 21f28faa):** věta 1 „a dull patch remains where the glow does not reach“ — slova
  *edge, dull, patch, remains, where, reach* nejsou v žádném vstupu (rozbor `kostra_vstupy.js`); úhel chtěl místo, které obraz nemá, a model
  sféru obrátil (žár → kam žár nedosáhne). Vada VD24 a VD23. **Soudce VD23 ji nechytil** („tmavé místo plyne z tmavé kůlny“) — první
  ostrý případ, který minul: detail, který sféru obrací, se do jeho otázky nevejde.
- **Věta významu** „Kenaz embodies creative power made visible…“ = slovo sféry doslova (VD12 / S08) ve slovníkovém rámci.
- **Dvě otázky za sebou:** tvar konce „a question“ + otázka pod ✦. (Nebyla to vada: myšlenka ✦ smí oslovit otázkou — kostra K5.1, RUNAR_DESIGN ř. 173; owner 2026-12-02.)
- **Popel přes uhlíky (S3, čtení 96ecdd69):** obraz ve 3. osobě („she“) se kvůli pravidlu oslovení stal „you“; úhel [0] přidal
  *hearth, eye, settles, thin, grey*; soudce VD29 hlásí, že věta významu míří k „uchování žáru“, ne k odhalení — srovnává s popisem celé
  runy, ne se sférou S3. Soudce VD29 pro sféry potřebuje popis sféry.
