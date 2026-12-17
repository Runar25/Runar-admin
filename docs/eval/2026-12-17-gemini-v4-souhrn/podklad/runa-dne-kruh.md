# Podklad: runa dne, kruh/systém, emoce, návrat (+ co dalšího V4) — klíč runa-dne-kruh

**Zkratky zdrojů** (vše v `docs/eval/2026-11-26-v4-sfery/konzultace/`):
- **KR** = zdroj-gemini-kruh-2026-12-05.md (owner ↔ Gemini, značky „## Owner n / ## Gemini n“ — mluvčí jisté)
- **OC** = zdroj-gemini-otevreny-cyklus-2026-12-07.md (owner = řádky 7–13 a bloky po „You said“; zbytek Gemini — určeno podle obsahu, značky chybí)
- **AR** = zdroj-gemini-architektura.txt („User prompt“ = owner, „Response“ = Gemini; datum v souboru není, rozhovor „Architektura runového výkladu Kenaz“ založen 2026-11-26 podle KR:4)
- **RDA** = zdroj-gemini-runa-dne-architektura.md (Gemini, 2026-11-26)
- **RD25** = zdroj-gemini-runa-dne-25-2026-12-06.md (Gemini HODNOTÍ 25 vět; **ty věty nejsou Gemini**, napsal je CODE-tune/lab, RD25:3)
- **KK** = zdroj-gemini-kontrola-kostry-2026-12-05.md · **KD** = zdroj-gemini-krok-dal-2026-12-05.md · **PV** = zdroj-gemini-predpoklad-vyhrady-2026-12-06.md (kritika Claudova `tichy-predpoklad.md`) · **KS** = zdroj-gemini-kritika-stavby-kostry-2026-12-13.md (kritika Claudova návrhu stavby kostry)
- **GPT** = zdroj-gpt-navrh-denni-runy-2026-11-25.md — **to je GPT, ne Gemini** (výtah CODE-tune; ownerovy věty v něm jsou převyprávěné přes GPT)
- Karty: `kostra-v4/<x>.md` = **K:x**; `kostra/runar.md` = **RUNAR**; lab `runa-dne.md` = **RDlab**; `kruh-rozbor.md` = **KRroz**.

---

## Téma runa dne

### A. Ownerovy věty
- 2026-12-05, KR:301–303 — *„Ta myslenka jak jsi zrovna popsal i hagalaz a Isa je moc zajimava a prijde mi ze jsi to rekl runarovim hlasem.“* · *„Vyhoda denni runy je ze muslenky muze tvorit jako text a nepotrebujeme aby nam to delal model pres API jen potrebujeme vedet ceho se drzet, co od toho chce a kam to ma mirit.“*
- 2026-12-05, KR:343 — *„destilat by mel vychazet ze sfer jelikoz chce mit moznost pro uzivatele udelat si denni runy zdarma … pokud se mu libila ta myslenka tak by mel mit moznost si precit cteni runy te sfery … tak by tam mel videt tu situaci za kterou se skriva ta myslenka.“*
- 2026-11-25 (přes GPT, převyprávěno), GPT:47 — *„Máme buď runu, kde to může být popsané, a proto to člověk může otevřít, jakmile bude chtít, nebo nemusí.“*; GPT:49 — *„Jde mi o to, abys přicházel s vylepšeními v oblasti denní runy. Nechci odcházet od tématu.“*

### B. Co Gemini navrhl
1. Runa dne = jméno + znak + **jedna samostatná věta**; obstojí i pro toho, kdo runy nezná; ne hádanka, ne definice; hlubší studium patří do Kolekce run. RDA:19–26 (shodně GPT:4, 6, 7).
2. Varianty skládat jako matice **sféra × režim obrazu (Land / Craft)**, Current odložit; věta nese hmotný obraz z ověřitelné fyziky. RDA:29–46, 85–90.
3. Pravidla věty: jedna věta · 3. osoba bez „you“ · bez rady/pokynu/předpovědi · nezaměnitelná s jinou runou · kontrast místo „because“ · pestrá syntax (ne pořád „X does not Y; it simply Z“). RDA:50–59.
4. Runa dne a ✦ sdílí „stejnou DNA“ — jedna statická banka bez API, předem psaná, ověřená Greynirem. KR:306–310.
5. Pět pravidel banky: 10–16 slov · **stopa hmoty** (path, ice, ledger…) · posun postoje, ne rozkaz · těžká runa bez úlevy · neosobní tvar. KR:314–324.
6. **Freemium smyčka:** ranní destilát nese `sphere_id` → proklik otevře single **téže sféry** → na konci generovaná ✦ → Ask. Data: každá sféra pole `destilaty` (2–3 věty EN+IS). KR:346–368.
7. Hodnocení 25 vět labu: druhá půlka nesmí vysvětlovat obraz (Thurisaz, Wunjo, Ingwaz); Isa „lets go in its own time“ = slib u těžké runy; sjednotit rod (he/she → IS hann/hún); slepý soudce na páry Ansuz×Kenaz, Algiz×Laguz, Perth×Laguz. RD25:14, 19, 22, 33, 38–43.
8. Islandsky psát přímo (hraun, sprunga, hver), ne překládat, ověřit korpusem/Greynirem. RDA:90.
9. (GPT) Vrstvy (kotva, napětí, bod pozornosti) jsou **nástroje autora, ne části textu**; „Jedna runa, jeden obraz, jedna myšlenka, jedna věta“; nevytvářet mechanický systém 7 významů × 7 vět; při opakování runy jiný úhel. GPT:25, 30, 42–44.

### C. Silné
- **Kruh runa dne → single téže sféry → ✦** (B6): přesně to, co owner chtěl (KR:343) a co karta zapsala (K:runa-dne:5, 14; K:single:12). Dává runě dne úkol „pozvánka, ne náhrada“ (RDlab:27) a zdarma bez API (K:runa-dne:15).
- **Runa dne bez modelu, z knihovny** (B4) — sedí s kartou (K:runa-dne:15) a ownerem (KR:303).
- **„Vrstvy = nástroje autora, ne části textu“** (GPT, B9) — lab to vzal (RDlab:47); chrání před šablonou.
- **Kritika „druhá půlka vysvětluje obraz“** (B7, RD25:14, 33) — u Thurisazu a Ingwazu trefná (komentář autora místo děje). Pointa: věta nesmí vysvětlovat sama sebe. Nesedí: u Wunja se Gemini mýlil (viz F).
- **Isa bez slibu** (RD25:22, 41) — přesně RUNAR:42 (4J5).
- **Rod osoby ve větě** (RD25:13, 42) — reálný problém pro islandštinu (hann/hún); souvisí s otevřeným bodem 8 „obecná osoba“ (K:single:44).
- **Stopa hmoty** (KR:318) — pointa: abstraktní myšlenka musí stát na slově z hmoty, jinak je plakát; lab to potvrdil rozborem Wunja (RDlab:86). Nesedí: runa dne dnes **není obraz** (K:runa-dne:10), stopa hmoty ≠ scéna — smí to být znak runy (RDlab:22).

### D. Slabé
- Matice sféra × Land/Craft a hmotný obraz v denní větě (B2) — přebito: runa dne je „distillate of one sphere, not an image“ (K:runa-dne:10; RDlab:56).
- „Nezaměnitelný otisk“ (RDA:57) — nepožaduje se, runa je člověku ukázaná (RDlab:42; K:sfery-a-obrazy:14).
- 10–16 slov (KR:316) × ✦ do 12 slov (KR:270) — Gemini si odporuje (KRroz:36); karta dnes ~20 slov (K:runa-dne:15).
- „Těžké runy“ jen 4 (KR:322) — kánon jich má 6 i s Perth a Tiwaz (RUNAR:42; KRroz:38).
- Vlastní věta „Clear sight begins the moment guessing stops.“ nemá stopu hmoty, kterou sám žádá (KRroz:37).
- Isa „Stillness on the surface is not failure…“ = útěcha u těžké runy + slova *still, beneath*, která model přidává sám (KRroz:40; KRroz:113).
- „A blocked pass does not end the climb; it only moves the start…“ = figura „X does not Y; it only Z“ + měkká útěcha u Hagalazu (KRroz:39).
- Pole `destilaty` „2–3 věty“ (KR:358) — karta 3–5 variant (K:runa-dne:15); jen počet, ne princip.
- Hodnocení 25 vět stojí na pravidle „obraz i význam“, které padlo; oddíly přesunuty do archivu „nebrat odsud věty ani pravidla“ (RDlab:70–71).

### E. Příklady textů Gemini k zachování
1. *„A gift only stays a gift when neither side counts the weight.“* — KR:330. Silné: pravda o světě a místo, kde se zlomí, nic netvrdí o čtenáři (stejná stavba jako ownerem schválený vzor RDlab:24–25); Gebo není těžká runa.
2. *„True generosity leaves no ledger behind.“* — KR:282, 330; KD:32. Silné: krátké, hmotná stopa (ledger). Opravit: „True …“ zní jako verdikt/moralizace (RUNAR:41), hodí se spíš jako ✦ postřeh než denní věta.
3. *„What still stands after the storm did not need shelter to survive.“* — KR:332. Silné: Hagalaz bez útěchy — říká, co zůstalo, jako fakt (RUNAR:42 to dovoluje). Ověřit, že „did not need shelter“ nezní jako pochvala čtenáře.
4. *„When the old path is gone, energy goes into finding the next valley, not mourning the trail.“* — KR:284, 310, 332, 350, 360; KD:31. Owner ji pochválil jako Rúnarův hlas (KR:301). Opravit: „not mourning“ hodnotí smutek jako chybu — u těžké runy blízko rady/útěchy (KRroz:181, 242).
5. *„Stillness on the surface is not failure when the current still moves beneath.“* — KR:286, 334. Owner ji pochválil (KR:301). Opravit nutně: popření slouží jako útěcha u Isy (4J5, KRroz:40, 113); pointa „pod povrchem se pořád něco děje“ jde zachovat bez „is not failure“.
6. *„Forcing frozen ground only dulls the blade before the thaw.“* — KR:334. Silné: cena tlačení, Isa „nedá se urychlit“ (sféra Isa S2, KRroz:158). Pozor: „before the thaw“ = slib tání.
7. *„The line of a journey only becomes clear when looking back at the tracks.“* — KR:336. Silné: Raidho bez rady; sedí na sféru „kam ta cesta vede“ (KRroz:162).
8. *„Clear sight begins the moment guessing stops.“* — KR:276, 328. Silné: úderné, Kenaz = konec hádání poslepu (KR:184). Opravit: bez stopy hmoty (KRroz:37); kandidát na „větu o runě samé“ (K:runa-dne:14).
9. *„A blocked pass does not end the climb; it only moves the start to another valley.“* — KR:360. Pointa: nový začátek jinde. Opravit: figura popření + útěcha u Hagalazu (KRroz:39).
10. (GPT, ne Gemini) *„The first attempts often feel clumsy, until one day your hands know what your mind once had to think through.“* · *„Metal does not become stronger by avoiding the heat, but too much heat can destroy what was meant to endure.“* · *„There is a difference between looking at something for a long time and finally seeing what is actually there.“* — GPT:34–36. Silné: lidská zkušenost Kenazu (učení, žár, vidění). Opravit: „your hands“ (osoba neurčena), druhá má stavbu „not … but“; GPT sám říká, že některé sedí na jakoukoli runu (GPT:37).

### F. Owner odmítl / už rozhodnuto jinak
- Runa dne jako obraz/scéna (RDA:29–46, 63–81; hodnocení RD25 celé) — 2026-12-06 přebito: runa dne není obraz (RDlab:56; K:runa-dne:10).
- Kenaz sféra **Fever & Exposure** (RDA:35, 79–81; AR:64, 69) — owner: Kenaz bez sféry vředu/horečky, *„obojí mi zní divně“* (RDlab:62–63).
- Wunjo *„joy does not wait for the summit“* — Gemini ji hodnotil jako motivační citát (RD25:19, 40; PV:12–14), owner: *„je to core našeho Rúnara“* (RDlab:74–76). Věta je od labu, ne Gemini.
- Slepý soudce na „zaměnitelné páry“ (RD25:43) — záměna run není vada (K:sfery-a-obrazy:14).
- 10–16 slov → dnes ~20 (K:runa-dne:15).
- Režim Current (město, technologie) — zatím ne (RDlab:53–55; RUNAR:43).

---

## Téma myšlenka ✦

### A. Ownerovy věty
- 2026-12-05, KR:83 — *„Ta myslenka nakonec je moc zajimava. Uplne mi to rika, ze by to mohla byt otazka ve 4 vete.“*
- KR:219 — *„je to celkem hlubova otazka keterou uprimne nedokazu uplne v tom cteni videt. To nerikam ze je spatne, slis dobre jelikoz uzivatel musi hledat.“*
- KR:259 — *„Myslenka by mela prave uzivatele tou jednou kratkou vetou posovat dal … ta myslenka by mela mit nejvetsi vahu na konec a pokud je myslenka silna tak prebyje i ne moc dobre cteni runy.“*

### B. Co Gemini navrhl
1. **„O krok dál“** = posun úhlu kamery: věty 1–4 uvnitř střetu, ✦ za něj — postoj nebo otázka do běžného dne, bez rozkazu. KD:14–21, 35; KR:226–232, 250–256.
2. ✦ = „destilát pro reálný život“, hlavní nosič hodnoty, do 12 slov, samostatně srozumitelná, můstek do Asku. KR:262–296.
3. Tři podmínky: na způsob pohledu, ne čin · ukotvená v principu sféry · vlastní váha i vytržená. KR:276–288.
4. ✦ se mění s obrazem (u krbu jinam než u zrnka). KR:256.
5. ✦ na konci „mírně obměněná podle obrazu/emoce“. KR:354; KK:17–20.

### C. Silné
- **„O krok dál“ jako posun za střet** (B1) — přesně zapsáno v K:myslenka:26–27 (princip sféry, „look one step ahead, not only at the pain under the heel“). Gemini navíc rozšířil ✦ na **postoj do dne, ne jen pohled** (KRroz:179–180).
- **Kalibrační protipříklady** (KD:25–28; KR:236–238, 276) — „shrnutí obrazu“ × „rada“ × „klišé“ × „správně“: hotová sada pro soudce ✦.
- **✦ smí být i postřeh, ne jen otázka** (Gebo, KD:32; KRroz:180) — sedí s K:myslenka:28.

### D. Slabé
- ✦ podle emoce (B5) — owner: ✦ se s náladou nemění (K:emoce:15; K:myslenka:29, H119).
- „Mění se s obrazem“ (B4) × karta: zdroj ✦ je **princip sféry, ne obraz**, bez věcí ze scény (K:myslenka:26–27). Gemini sám v KR:318 chce stopu hmoty — dnes ✦ „without the image“.
- Hagalaz ✦ „not mourning the trail“ hodnotí smutek (KRroz:181).

### E. Příklady textů Gemini k zachování
1. *„What comes into view when the stride stops guarding against a small weight?“* — KR:240. Silné: Kenaz o krok dál bez rozkazu. Opravit: nese věc ze scény (stride), karta chce ✦ bez obrazu (K:myslenka:27).
2. Protipříklady pro soudce (doslova): *„✦ A small grain inside the boot can make every step painful.“* (shrnutí, KD:26) · *„✦ Take off your boot and check what is slowing you down.“* (rada, KD:28) · *„✦ Truth always reveals itself in the end.“* (klišé, KR:238) · *„✦ Stop ignoring small problems and fix them today.“* (koučování, KR:276). Silné jako měřítko, ne jako text pro Rúnara.
3. Gebo/Hagalaz/Isa ✦ — viz runa dne E2, E4, E5 (stejné texty; Gemini je vede pro obojí, KR:308).

### F. Owner odmítl / už rozhodnuto jinak
- ✦ jako otázka ve větě 4 (owner sám KR:83) — přebito O6–O7: ✦ samostatná, nesmí opakovat větu 4 (KRroz:66; K:single:32, H104).
- ✦ podle emoce — H119 (K:emoce:15).
- **Pozor na původ:** chválená ✦ *„What comes into view when you look just one step ahead?“* **není od Gemini** — je to výstup produkčního modelu v5.40 (KR:11–14; zdroj z Kolekce, KRroz:81). Gemini ji jen citoval.

---

## Téma single/sféry/obrazy

### A. Ownerovy věty
- 2026-12-05, KR:81 — *„Obraz je typicka lidska situace. Jak ti zni to jeslti cteni graduje.“*; KR:85 — *„3 a ctvrta mi zni skoro stejne. Nevidim stin runy.“*
- KR:127 — *„4 veta by mela umoznovat vice ruznych zaveru … ne v jednom cteni to bude schovane pomoci losu na dalsi stejne cteni.“*
- KR:163 (přemýšlení nahlas, sám to tak nazval) — *„Pokud mame vrstvy jako „2 pohyby proti sobe" tak by to mel byt urcity souboj mezi nimi. Jednou vyhraje tenhle a podruha ten druhy. Nerikam ze to tak je spis premyslim nahlas.“*
- 2026-12-07, OC:11 — *„Nerikam takhle to popsat, ale spis jen jak by mel obraz smerovat.“*
- OC:129 — *„tyhle pocty kdy co obrazu cpeme nejaky pocet neni uplne dobre. Model to muze zbytecne pouzivat.“*
- OC:133 — *„Ne vzdy je to predmet, ne vzdy je uzivatel v deni, muze byt i pozorovatel. Nemusi jit vzdy o cinost.“*
- OC:275–277 — *„Je potreba zachovavat fyzikalni zakony. Lod i proti proudu se bude pohybovat, ale bude to stat mnohem vice usili.“* · *„pritahnout plachty moc neco znamena a zase malo taky neco znamena, tak akorat je to co hledame.“*
- OC:411 — lodička na řece zmizí, na jezeře bez vnější síly stojí: *„to je co bych rad aby jsme pocital.“*
- OC:469–473 — k sekeře ve špalku: *„Drevo je nasekane a sekera ve spalku. No a co?“* · konvice: *„piskajici konvice vola o pozornost, ale (nejaka nedodelana prace) od ktere se nemuzes odtrhnout te nepusti.“*
- OC:511–515 — polena pod zatahující se oblohou *„To je mnohem lepsi“*; konvice *„Tohle je tady dobre.“*
- OC:571 — *„stejny obraz muze nabizet uplne jine napeti. U obrazu se taky muze neco zmenit. Misto mracna to muze byt treba zlomena sekyrka. Je to jen napad.. je potreba to zkontrolovat.“*
- AR:663–666 — *„kdyz si clovek zvoli jednu sferu priste u stejne runy se mu musi ukazat kterou si predtim vybral aby si mohl vybrat jinak. Vsechno musi byt postaveno tak aby to dokazal ovladat kazdy … i dite.“*
- AR:384–389 — *„ne kazdy clovek ma vkus pro neco co by jsme si mohli stanovit jako nas zaklad, ale dat mu i tuhle moznost muze byt zajimave“* (příroda × moderní s telefonem).
- AR:852–857 — obraz bude dělaný přímo na sféru; area/seeking/intention přijdou později přes Ask; na začátku vstup, jak se uživatel cítí.

### B. Co Gemini navrhl
1. Věta 1 nesmí uzavřít děj; čtení musí gradovat: 1 tlak · 2 princip · 3 stín · 4 otevření; žádné dvě věty se stejným slovem (size→small→large). KR:88–124, 168–178.
2. Věta 4 = **los z 3–4 úhlů závěru** nad týmž obrazem; zrnko A–D. KR:132–148.
3. Zkušební otázka obrazu: *„Stojí scéna v okamžiku napětí mezi dvěma silami, kdy ještě není rozhodnuto?“* (zobecněno po ownerově opravě: i pozorovatel/stav). OC:119, 154–162.
4. Test **„No a co?“** — když po větě 1 napadne „no a co“, obraz je mrtvý. OC:505–507.
5. Bez zbytečných počtů (jediný uhlík, dvě lodě). OC:137–146, 181.
6. Fyzika: proti proudu víc úsilí, ne zastavení; plachta moc × málo × tak akorát; jezero bez síly = stání. OC:285–299, 417–431, 447–450.
7. Sdílené jádro obrazu s vyměněným prvkem (mrak × zlomená sekera) = metoda labu; v knihovně hlídat, aby je člověk nedostal po sobě, a přepsat vrstvy. OC:573–620.
8. 4 sféry na runu (Kenaz Insight/Craft/Drive/Fever; Isa 4; Wunjo 4) a 4větný pevný obraz ~60 slov na sféru, model ho jen doladí. AR:59–64, 143–169, 196–247, 780–832, 891–895.
9. Systém obstojí na 25 runách; riziko = stereotyp (Isa jen zamrzlá řeka); Blank bez sfér. AR:273–325.
10. „Moderní Rúnar“: Isa jako ložisko, prázdná místnost, beton, zamrzlý displej; tři režimy Land/Craft/Current jako přepínač. AR:327–375, 427–481.
11. **Paměť sfér v UI:** prozkoumaná sféra tlumená + „Explored“, klikatelná; 4/4 sféry → zlatý okraj runy v Kolekci. AR:690–701.
12. Merkstave netřeba — stín je ve větě 3. AR:716–719.
13. Starší vstupy (area, seeking, time) pustit; situaci přesunout do Asku. AR:866–889.
14. Vrstvy = síly sféry; Kenaz není rychlost rozhodnutí, je to okamžik rozpoznání. KR:182–184.

### C. Silné
- **Gradace a „stín runy“** (B1) — pointa převzatá: věta 3 nese třecí bod/stín, nesmí opakovat scénu (K:single:30); RUNAR:30 „strong reading = tension, dynamics, cost“.
- **Los závěru věty 4** (B2) — přesně hypotéza H69/H72 „set of tensions … drawn by lot“ (K:single:34). Úhly A–D jsou hotový vzor sady.
- **Otevřený začátek obrazu + pokračování losem** (B3) — zapsáno: obraz začíná „when nothing is decided yet“, věta 3 dostane pokračování losem (K:single:26, 30). Gemini sám zúžení opravil po ownerovi (OC:148–156) — pozorovatel, stav, ne jen činnost (K:sfery-a-obrazy:22).
- **Test „No a co?“** (B4) — levný, srozumitelný test obrazu; pointa: obraz musí nést cenu hned v 1. vteřině.
- **Bez počtů** (B5) — zapsáno (K:sfery-a-obrazy:30, H92).
- **Fyzika moc × málo × tak akorát** (B6) — ownerova myšlenka, Gemini ji zformuloval jako mechaniku pro Ehwaz/Berkanu; sedí s K:sfery-a-obrazy:30 „the physics must be right“.
- **Sdílené jádro s hlídáním** (B7) — sedí s K:sfery-a-obrazy:25 („same beginning“ jiné runy, H96); Gemini přidal správnou pojistku (rozprostřít, přepsat vrstvy).
- **Paměť sfér** (B11) — sedí s ownerem (AR:663) a K:single:14 „the rune shows what the person has already opened“. Pointa „Explored“ + zlatý okraj v Kolekci: nesedí zatím nic, Kolekce jako hlubší vrstva je jen směr (K:sfery-a-obrazy:17).
- **Kenaz = okamžik rozpoznání, ne rychlost rozhodnutí** (B14) — čistá hranice proti záměně run, užitečné pro definice v hesle.
- **Vynechat starší vstupy** (B13) — sedí s H103 (K:single:13).
- **Konvice** — ownerův nápad, Gemini ho postavil jako střet dvou sil (OC:487–501); dnes v kartě jako obraz Kenaz Keeping the Flame (K:sfery-a-obrazy:41, H181).

### D. Slabé
- **Pevný počet 4 sfér** (B8) — karta: tolik, kolik význam nese, obvykle 3, start 2–3 (K:sfery-a-obrazy:12; K:single:16).
- **4větný obraz ~60 slov psaný celý předem** (B8) × karta: obraz max 16 slov, model píše věty 2–4 (K:sfery-a-obrazy:31; K:single:24).
- Obrazy AR plné vysvětlujících vět o člověku („Emotion clouds the water…“, AR:220; „Relief is not laziness“, AR:813) — výklad místo děje, blízko poučky (RUNAR:41).
- **Technologie / Current / zamrzlý displej / programátor** (B10, AR:39–42, 356–361, 454–463) — zakázáno „no modern technology for now“ (RUNAR:43; K:sfery-a-obrazy:28). Gemini sám přiznal, že stárne (AR:372–375). „Steel bearing“ (AR:337) odporuje jeho vlastnímu „žádná strojní ložiska“ (RDA:46).
- **Fyzikální chyby:** dvě lodě na krátkém laně (OC:175, sám to přiznal OC:211); „sotva udrží loď na místě“ (OC:265, opraveno OC:289); ruka drží plachtu (OC:219, owner OC:277).
- Islandská krajina jako „výchozí DNA“, láva, ledovec pod tlakem tisíců tun (AR:413–425) — karta: islandská příroda je zdroj, ne místo, které obraz tvrdí; obraz = místo, které člověk zná (K:sfery-a-obrazy:22, 36).
- Gemini přiřazuje runy k obrazům sebejistě a nejednotně (konvice „Kenaz / Thurisaz“ OC:541; sníh na bříze „Isa / Eihwaz“ OC:160; dveře „Thurisaz / Ansuz“ OC:162) — runa podle lomítka není přiřazení.
- „Sféra = souboj nerozhodnutý v obraze“ jako obecné pravidlo — lab na 13 sférách: v obraze jen u části (KRroz:147–175); viz F.

### E. Příklady textů Gemini k zachování
1. Zrnko, přestavěné čtení (EN): *„A grain of sand inside the boot presses like a sharp stone with every step.“* · *„Left unexamined, a tiny irritation grows in weight until it dictates every move.“* · *„What stays hidden only because the boot has not come off yet?“* — KR:116, 120, 122. Silné: věta 1 nerozhodnutá, věta 3 stín bez tvrzení o čtenáři. Nebrat větu 2 *„Kenaz is the light that asks for a pause…“* (KR:118) — definice, dnes zakázaná (K:single:28–29, H127).
2. Úhly závěru věty 4 pro zrnko — KR:142–148: A *„What stays hidden only because the boot has not come off yet?“* · B *„How much of the weight comes from guessing in the dark instead of looking?“* · C *„Where is the stride already adjusting around a pressure that could simply be shaken out?“* · D *„What comes into view once the next step no longer has to guard against the pain?“* Silné: první hotová „sada napětí“ jedné sféry (K:single:34). C a D ověřit, zda „simply“/„no longer“ nevedou k radě.
3. Totéž česky (Gemini 5) — KR:194–200, věta 4: *„Co by se ukázalo, kdyby se krok zastavil dřív, než bolest přeroste samotnou příčinu?“* Silné: otázka se dvěma možnostmi, žádný soud.
4. Berkana (owner: *„Berkana dobry“*, OC:127) — OC:106: *„Křehký výhonek zakrslé břízy se v těžké hlíně sotva zvedá nad zem.“* · A *„Kolem kořene se jen zlehka uvolní krusta a stonek se narovná.“* · B *„Snaha vytáhnout ho výš přetrhne tenký kořínek pod povrchem.“* Silné: moc × málo péče, fyzika sedí. Jen CZ — EN/IS chybí.
5. Kenaz uhlíky po ownerově opravě — OC:146: *„Pod vrstvou šedého popela v ohništi stále drží žhavé.“* + pokračování OC:116 *„Tichý dech u dna ohniště probudí tenký plamen v suchém chrastí.“* · *„Prudký závan rozfouká popel po místnosti a uhlík zhasne.“* Silné: nerozhodnutý stav, dvě cesty. Opravit: „uhlík“ v B vrací počet; sféra Keeping the Flame (K:sfery-a-obrazy:41).
6. Polena pod oblohou (owner *„mnohem lepší“*, OC:511) — OC:525–539: CZ *„Polovina polen je srovnaná pod střechou, zbytek leží rozházený na zemi pod zatahující se oblohou.“* / EN *„Half the split wood is stacked under the roof, the rest lies scattered on the ground beneath a darkening sky.“* · A EN *„The last armful is carried inside before the first drops hit the bare ground.“* · B EN *„Rain falls onto the unstacked logs, soaking wood that had already been split.“* Silné: cena nedokončeného vidět hned. Pozor: „Polovina“ je počet (OC:129); EN 1. věta 21 slov (strop 16, K:sfery-a-obrazy:31); runa nejistá („Ingwaz / Jera“, OC:521).
7. Varianta se zlomenou sekerou — OC:589: *„Polovina polen je naštípaná, zbytek kulatiny leží na zemi vedle prasklého topůrka sekery.“* Silné: vzor, jak výměna jedné věci přepne napětí. Owner: *„je potřeba to zkontrolovat“* (OC:571).
8. Konvice (nápad ownera, OC:473; owner *„dobře“*, OC:513–515) — OC:545–559: EN *„The kettle whistles on the stove, yet the hand will not let go of the unfinished work on the table.“* · A *„The tool is set down on the table, the kettle comes off the heat, and the room goes quiet.“* · B *„The whistle fades as the water boils dry, while the work on the table still lies unfinished.“* Silné: dvě oprávněná volání. Pozor: dnešní karta chce, aby píšťala „never goes into the hands“ (K:sfery-a-obrazy:41) — porovnat s A.
9. Ehwaz plachta (mechanika po ownerově opravě) — OC:293–297: *„Přetažená plachta = vítr ji jen nakloní a brzdí trup. Povolená (plápolající) plachta = vítr proteče bez tahu. Správný úhel (tak akorát) = plachta chytí tah a loď zrychlí.“* Silné: přesný princip „tak akorát“, sedí na čekající nápad N5 (K:sfery-a-obrazy:58). Samotné věty OC:219–227 mají chybnou fyziku (ruka drží plachtu).
10. Proud × jezero — OC:423–429: *„Lodička položená na jezero bez větru a proudu zůstane stát přesně tam, kam jsi ji položil. Ne proto, že by byla rozbitá, ale proto, že chybí vnější impuls.“* Silné: ownerova fyzika, kandidát pro Laguz/Isa. Runy (Isa/Perth) jen Gemini.
11. Pozorovatel/stav bez činnosti — OC:160, 162: *„Těžký mokrý sníh leží na tenké větvi břízy a vítr teprve začíná foukat.“* · *„Dveře mezi dvěma místnostmi zůstaly pootevřené v průvanu.“* Silné: obraz bez lidské činnosti (H92). Runa neurčená.
12. Isa a Uruz bez mechaniky (owner nekomentoval) — OC:173–174: *„Potok pod tenkým ledem stále teče, zatímco mráz od břehů dál svírá hladinu.“* · *„Proti proudu ledové vody stojí tělo v plné váze, zatímco dno pod nohama ujíždí.“* Silné: nerozhodnutý tah. Pozor: Isa nese „thin, still, while“ = slova, která model rád přidává (KRroz:211).
13. Isa beton — AR:351–354: *„Fresh concrete poured into a wooden frame must stand completely untouched while chemical bonds lock the aggregate into stone. … Nothing appears to happen on the outside during the wait, yet the entire load-bearing strength is decided in that stillness.“* Silné: Isa „nedá se urychlit“ mimo led (stereotyp, AR:324). Opravit: dlouhé, výklad; materiál Craft projde, není to technologie.
14. Isa prázdná místnost — AR:344–347, věta: *„Yet only inside an uncrowded space can a single clear note be heard at its true pitch.“* Silné: Isa S3 „jedna věc v tichu“ (KRroz:159). Zbytek odstavce vykládá pocity (Silence feels uncomfortable…).
15. Kenaz světlo, Land a Craft — AR:438–441, 449–452: *„A single flare dropped into a lava tube exposes the jagged basalt walls long hidden in pitch darkness. Light does not smooth the rock; it simply reveals where the ground drops away.“* · *„A sharp beam of light across a raw concrete floor exposes every grain of dust and hairline crack left behind. Brightness does not fix the surface; it simply removes the shadow where flaws could hide.“* Silné: Kenaz S1 „What the Light Shows“ — světlo nic neopraví, jen ukáže. Opravit: obě figura „does not … simply“ (střídat, KRroz:134); lávový tunel není místo, které zná každý.
16. Kenaz výheň (základní kotva) — AR:931–934: *„Too little fire leaves the ore brittle, while too much turns the edge to slag. Between ash and flame lies the brief window where hard matter becomes willing to take a new form.“* Silné: moc × málo × okno (Kenaz Taking Shape). Ověřit fyziku („ore brittle“ — správně spíš studené železo praská).
17. Kenaz láva (původně pro runu dne) — RDA:68: *„A fresh crack in the black lava crust reveals the bright orange glow that has been moving underneath all along.“* Pointa: odhalení toho, co tam bylo celou dobu. Nesedí: 19 slov, místo, které nezná každý, runa dne už není obraz.
18. Wunjo — AR:782: *„Two strings tuned to the same pitch stop fighting the air and carry a single clear note.“* Silné: soulad jako fyzika, bez klišé. AR:803–804: *„Yet comfort can dull the edge when everyone agrees only to keep the peace.“* Silné: stín Wunja bez útěchy. AR:814: *„Holding tension after the work is done wastes strength on an empty target.“* Silné: cena. AR:826–827: *„Clarity in calm weather is meant to be witnessed, not locked inside a jar.“* Pointa dobrá, „meant to be“ zní jako poučka.
19. Isa — AR:198–199 *„Still water becomes strong enough to hold weight only when every ripple gives way to winter.“* · AR:229–231 *„Clear ice looks solid from the shore, yet its strength depends entirely on the unseen temperature beneath it. … Walking across frozen water requires reading the texture of the surface rather than trusting its stillness.“* · AR:243 *„Yet a winter that never breaks turns preservation into permanent dormancy.“* Silné: Isa bez útěchy, s cenou. Pozor: „Isa jen jako led“ = stereotyp, na který Gemini sám upozornil (AR:324); fyzika ledu sedí.

### F. Owner odmítl / už rozhodnuto jinak
- Tabulka Isa (závora), Uruz, Ehwaz (kůň) — owner: *„Prijdou mi slabe“* (OC:127; texty OC:86–96).
- Ehwaz dvě lodě — owner: *„Porad nechapes“* (OC:189; text OC:175).
- „jediný uhlík“ — owner: bez počtu (OC:129).
- Sekera ve špalku (Ingwaz) — owner: *„No a co?“* (OC:469–471; text OC:351–356).
- Fehu horká voda v konvici — owner: *„spatne recena“* (OC:473; text OC:389–394).
- Lžička se sukem — owner: *„ne dostatecne dobry“* (OC:7); Gemini A/B varianty OC:34–43 owner dál nehodnotil.
- Souboj sil jako pravidlo pro všechny runy (KK:12–15, 33) — owner to nazval přemýšlením (KR:163); platí jen jako hypotéza testovaná po sféře (K:sfery-a-obrazy:16; KRroz:139).
- Emoce mění větu 1 a 3 (AR:902–950) — karta: obraz a věty 1–3 se s emocí nemění (K:emoce:10).
- Gemini NO COLD READING ve větě 3 a délka 30–38 slov (KR:38–52) — owner opravil, Gemini vzal zpět (KR:63–74).
- Věta 2 jako překlad na lidský princip (KR:28, 118) — změněno: věta 2 jmenuje runu uvnitř děje bez definice (K:single:28, H127).
- Technologie, telefon — RUNAR:43; čekající nápad N3 až po povolení (K:sfery-a-obrazy:56).

---

## Téma Lucerna 1

### A. Ownerovy věty
- AR:5–7 — *„u remesla nechame uzivatele zadat o co je presne to co ho zajima. Nekdo muze treba byt art painter … muze hledat inspiraci.“*
- AR:91–95 — *„Dostane vyklad s nametem na co se ptat jelikoz mu runa da jasne moznosti. My ho muzeme nasmerovat stejne jako to nechat na nem, spis mu ukazat cestu co delat dal.“*
- AR:486–493 — *„Maximum ASKu je 2 pro premium … podstata runy by mela jen ukazat kde clovek podle vyznamu runy ma hledat odpoved. Nekdy je venku nekdy uvnitr.“*
- KR:163 — chvíle souboje *„jsou i indicie pro uzivatele na co se zeptat v ASK. Vylozene se ptat na ten moment ktery uz treba sam poznal.“*
- KR:219 — *„chci se zeptat jak to mysli s tim obrazem. Od toho je tu ASK.“*
- OC:279 — *„ne vsechno musime rict hned, od toho ma uzivatel Ask … Otevreny cyklus je takove odkladani na pozdeji … I ho naucit pro nej nevedome lepsim habitum.“*

### B. Co Gemini navrhl
1. **„Dveře“ do Asku**: 2 připravené otázky na sféru (Princip + Stín) + vlastní dílna. AR:110–136, 151–169.
2. **Polohy A–C** z mechaniky obrazu jako čipy (už to nesu dlouho / váhám u prvního tlaku / vyklepal jsem a nic tam nebylo). KR:202–208.
3. **„Odraz“**: pod čtením volitelné pole „na čem pracuješ“, model dopíše 2 věty, které přeloží fyziku runy do materiálu člověka. AR:22–42.
4. **Směr pohledu runy** ven × dovnitř (Kenaz ven do hmoty, Isa dovnitř do zastavení). AR:507–530.
5. Placeholder vlastní otázky podle runy. AR:543–546.
6. **Kontextové čipy** jedním klepnutím: In my work · With another person · Inside myself. AR:726–735.
7. Ask = uzavření otevřeného cyklu z věty 4: neopakovat čtení, rozkrýt druhou možnost sféry. OC:301–324, 403, 458–460.
8. Ask smí „you“; zakázat slovesa rady (should, must, need to, try to). AR:594–601.

### C. Silné
- **Kontextové čipy** (B6) — pointa přesně dnešní Lucerna 1: klik na jeviště místo psaní (K:lucerna:11–12). Nesedí: karta má 5 jevišť (H118), Gemini 3.
- **Polohy A–C** (B2) — pointa: volby z mechaniky obrazu, člověk se k poloze přihlásí sám → žádné tvrzení o něm (KR:190). Nesedí: Lucerna 1 dnes nabízí jeviště života, ne fáze souboje; otevřená otázka 14 (čipy v Asku, KRroz:91).
- **Ask nemá opakovat čtení, má říct, co nezaznělo** (B7) — přesně otevřený bod 40 (K:lucerna:23; 32 ze 46 vět opakuje čtení).
- **Odraz / specifikace oboru** (B3) — sedí s čekajícím nápadem N2 „what exactly interests you … painter“ (K:lucerna:34). Nesedí: Lucerna dnes bez obrazu, 1–2 věty do 25 slov (K:lucerna:14).
- **Ven × dovnitř** (B4) — pointa: odpověď ukáže směr, kam se dívat, ne radu; sedí s RUNAR:41 „invitation to look“.
- **Zákaz sloves rady, ne slova „you“** (B8) — sedí s H136 (Lucerna 2 smí „you“, K:lucerna:13).

### D. Slabé
- Odraz 2 větami „stále ve 3. osobě“ a obraz runy v Lucerně — Lucerna je bez obrazu (K:lucerna:14).
- „Kódová“ ukázka (programátor, AR:40–42) — technologie (RUNAR:43).
- Ask „you“ ukázka *„the weight in your hand already knows which one it is“* (AR:599–600) — tvrzení, co člověk ví (RUNAR:40, 4J2).
- „Curiosity gap … tah přejít na Premium“ (AR:495–498) a „otevřený cyklus jako obchodní motor“ (OC:301–324) — prodejní nátlak není cíl; RUNAR:28 mindfulness, ne háček.
- Odpověď poloh A–C „samotné jádro bývá menší než jeho stín“ (KR:204) — útěšný/slibný závěr.

### E. Příklady textů Gemini k zachování
1. Dveře Kenaz — AR:117, 127: *„How is the right heat recognized before the metal turns to slag?“* · *„What happens when the hammer strikes cold iron without fire?“* Silné: otázky z fyziky, učí runu bez učebnice.
2. Dveře Isa — AR:211, 214, 224–225, 234, 246–247: *„How does stillness differ from stagnation beneath a frozen surface?“* · *„What happens when force is used to break ice before the thaw arrives?“* · *„Where is the line between clear sight and cold detachment?“* · *„What signs reveal whether frozen ground can carry real weight?“* · *„When does protection inside the ice turn into being trapped?“* Silné: každá má dvě skutečné možnosti (RUNAR:30). „before the thaw arrives“ = slib tání.
3. Dveře Wunjo — AR:794–832: *„What happens to a structure when one part carries all the tension alone?“* · *„When does keeping the peace turn into hiding what is real?“* · *„What breaks when a bow stays strung long after the shot?“* · *„Why does trying to hold onto a peaceful moment break its stillness?“* Silné: stín Wunja bez útěchy.
4. Polohy A–C (CZ) — KR:204–208: *„Co když už to tlačilo tak dlouho, že z toho vyrostla velká věc?“* · *„Má smysl zastavit hned u prvního malého tlaku?“* · *„Proč to bolelo tolik, když to nakonec byla drobnost?“* Silné: hlas člověka, ne Rúnara; vhodné jako volby. Odpovědi KR:204–208 jen jako směr.
5. Odraz malíř — AR:35–38: *„Pigment stays inert on the palette until friction and heat force a first mark onto raw canvas. Inspiration rarely arrives before the brush meets the surface; it gathers around the movement already started.“* Silné: fyzika runy v cizím materiálu bez rady. Ověřit: „friction and heat“ na paletě je nepřesná fyzika.
6. Směr ven/dovnitř (CZ) — AR:518–519, 524–526: *„Jiskra nevzniká v prázdné hlavě před plátnem, ale až ve chvíli, kdy surový nástroj narazí na odpor povrchu a začne ho měnit.“* · *„Nový tvar se neobjeví uprostřed hluku a neustálého přidávání dalších podnětů; vynoří se až tehdy, když se hladina úplně zastaví a kal klesne ke dnu.“* Silné: odpověď na „kde hledat inspiraci“ bez rady.
7. Placeholdery — AR:545–546: *„Ask where the heat is needed (e.g., "Where to look for inspiration in my painting?")“* · *„Ask what needs to be paused (e.g., "Why does my current project feel frozen?")“* Silné: učí ptát se na směr, ne na budoucnost. UI text (smí „you“).

### F. Owner odmítl / už rozhodnuto jinak
- „Dveře“ před Zrcadlem jako Ask pod čtením — kruh se změnil: čtení → ✦/Zrcadlo → Lucerna 1 a 2 (K:single:10; K:lucerna:4–5, H123, H126).
- Počty Asků „Standard 1, Premium 2“ (AR:487) — dnes Lucerna 1 od Standardu, Lucerna 2 Premium (K:lucerna:5).

---

## Téma Lucerna 2
### A. Ownerovy věty
- Nic přímo k Lucerně 2 v mých souborech (vzniklo později, H123).
### B. Co Gemini navrhl
1. Psychologie „pod kapotou“: projekce, přerámování, vrácení kontroly; nikdy terapeutický slovník (trauma, mindset, bloky…). AR:610–650.
### C. Silné
- **Psychologie jen jako naše kontrola tónu** — přesně K:lucerna:15 (H129) a RUNAR:39 (no therapy vocabulary). **Projekce** = RUNAR:18 „mirror, not oracle“; „čím méně runa vysvětluje, tím silněji si to člověk vztáhne“ (AR:620–621).
### D. Slabé
- Přerámování s příkladem „vztek jako tření, které něco čistí … okamžitě snižuje úzkost“ (AR:628–630) — dává pocitu smysl (útěcha) a slibuje účinek (RUNAR:42, 4J2).
### E. Příklady textů Gemini k zachování
- Žádný hotový text pro Lucernu 2.
### F. Owner odmítl / už rozhodnuto jinak
- —

---

## Téma Zrcadlo

### A. Ownerovy věty
- OC:413 — *„Runy oblecene do moderniho kabatu … ten musi mit skryte sdeleni, ale skryte jen tak aby se uzivatel sam sebe musel zeptat, ja vim ja nad tim premyslel, ale jak to mam teda videt a to je nas okamzit jinam ukazat nejake smery jak na to koukat.“*
- OC:279 — otevřený cyklus jako lidská situace *„Plati pro vselijake mozne zivotni situace.“*

### B. Co Gemini navrhl
1. **„Otevřený cyklus“** (odložit na později → ztráta energie / zapomenutí) zapsat do katalogu lidských situací; učit lepší návyk tím, že věta 3 ukáže cenu, ne příkazem. OC:326–335, 399.
2. Tichý předpoklad nesmí být jen omyl, který scéna vyvrací — chybí kladný/podpůrný předpoklad, jinak Rúnar „usvědčuje“ čtenáře. PV:20–22, 28.
3. Věta 3 nesmí popisovat, co si člověk myslí, ale cenu/důsledek. PV:17–19, 27.
4. Název „Kotva + Zrcadlo“ pro pevný obraz + osobní odraz (AR:14).

### C. Silné
- **Otevřený cyklus** (B1) — pointa: obecná lidská situace s prázdným místem, kam si každý dosadí své (K:zrcadlo:10); katalog `knihovna/lidske-situace.md` je místo (K:zrcadlo:15). Nesedí: Gemini ho dává do věty 3, Zrcadlo je dnes samostatný krok bez obrazu.
- **Nejen omyl, i opora** (B2) — přesně K:zrcadlo:11 „first a point of support … then where it chafes“ (H128).
- **Cena místo myšlenek čtenáře** (B3) — RUNAR:40 (4J2).

### D. Slabé
- Věty z tabulky „co se člověk nevědomky učí“ (OC:358, 377, 396) jsou poučky („podívat se hned je lehčí…“) — kdyby šly k uživateli, byla by to rada (RUNAR:41). Jako podklad pro nás OK.

### E. Příklady textů Gemini k zachování
1. Lidská situace — OC:349, 368: *„Nedokončená věc visí ve vzduchu — člověk nechá rozdělanou práci nebo rozhovor otevřený „na později“, místo aby udělal poslední krok a uzavřel cyklus.“* · *„Odložená drobnost na později — člověk vidí malý zádrhel, ale řekne si „vyřeším to příště“, až na něj zapomene a věc mu mezitím vezme tah.“* Silné: kandidáti do katalogu lidských situací. Opravit: „místo aby“ hodnotí; Zrcadlo začíná oporou (H128).
2. Kenaz otevřený cyklus — OC:375: *„Odložený pohled nic neulehčí — jen nechá malou věc řídit celé tempo chůze.“* Silné: cena bez rozkazu.
3. Fehu — OC:394: *„Čím déle se okamžik odkládá, tím víc z toho, co bylo připravené, potichu vystydne.“* Pointa dobrá (Fehu oběh); obraz konvice k Fehu owner odmítl (OC:473), věta sama nehodnocena.

### F. Owner odmítl / už rozhodnuto jinak
- —

---

## Téma výklady

### A. Ownerovy věty
- AR:493 — *„U spreadu to pak bude asi trochu jinak, system muzeme upravit.“*

### B. Co Gemini navrhl
1. Ve spreadu nevolit sféry u každé runy; „sféru“ určí pozice, AI propojí fyziku run (Isa na Situaci + Kenaz na Tření = led pod tlakem plamene), Ask až na celek. AR:553–563.

### C. Silné
- Nezahltit spread volbami a nechat runy reagovat na sebe — sedí s K:vyklady:16 (H148) a K:vyklady:12 (otázka smí před čtením).

### D. Slabé
- „Led pod tlakem plamene“ = obraz z run — K:vyklady:18: ve spreadu žádný obraz; jeden střed = síla středové runy (K:vyklady:17, H160). „Pozice = sféra“ je stará rama „místo = runa = věta“, kterou owner zastavil (K:vyklady:30).

### E. Příklady textů Gemini k zachování
- Žádný hotový text.

### F. Owner odmítl / už rozhodnuto jinak
- Pozice nese vlastní téma/obraz — přebito H160 (K:vyklady:17–18).

---

## Téma životní runa

### A. Ownerovy věty
- Nic k životní runě v mých souborech.

### B. Co Gemini navrhl
1. Life Rune do hlavního čtení nemíchat, zapojit až v Asku jako kontrast (Isa × Wunjo „dialog mezi ledem a teplem“). AR:897–900, 845–847, 995–997.
2. Klik na „ISA | YOUR LIFE RUNE“ rozbalí jednořádkový tahák (*„Your baseline filter: Stillness, clear boundaries, weight under pressure“*). AR:737–743.

### C. Silné
- Mimo hlavní čtení — sedí s dneškem (K:zivotni-runa:64, D 2026-09-25 (7)); zda ji Lucerna zná, je otevřené (K:zivotni-runa:49, bod 67). Pointa taháku: člověk musí vidět, proč tam ta runa visí.

### D. Slabé
- „Baseline filter“ = tvrzení o povaze člověka — karta: text je o runě, ne o člověku (K:zivotni-runa:15; RUNAR:40).

### E. Příklady textů Gemini k zachování
- Žádný (tahák AR:742 tvrdí něco o člověku).

### F. Owner odmítl / už rozhodnuto jinak
- —

---

## Téma kruh/systém/měření — emoce

### A. Ownerovy věty
- AR:856–857 — *„na zacatku je vstup jak se uzivatel citi coz musi model nekam zasadit. Co navrhujes?“*

### B. Co Gemini navrhl
1. Emoce filtruje **los závěru věty 4** (unavený → klidnější úhel B; neklidný → ostřejší C; bez emoce rovnoměrně). KR:150–158.
2. Emoce jako „počasí“ ve větě 1 a 3; věty 2 a 4 beze změny; emoční slovo nikdy nejmenovat. AR:902–957, 987–988.
3. „Let the rune choose“: systém podle emoce vybere **kontrastní** sféru. AR:66–74, 254–256.
4. Emoce by měla tvarovat ✦. KK:17–20.
5. Věta podle emoce mimo čtení u těžké runy výslovně pod 4J5. KK:22–25, 34.
6. Mřížka 9 stavů (Restless, Foggy, Heavy, Burning…). AR:54, 78, 754.

### C. Silné
- **Emoce jen v závěru, přes los** (B1) — sedí s kartou: emoce smí tvarovat jen větu 4 (K:emoce:11, 15). Pointa „unavený → měkčí úhel“ sedí s labem „may only soften“ (K:emoce:22). Nesedí: „neklidný → ostřejší řez“ zostřuje (bod 59).
- **Emoční slovo modelu nedávat / nejmenovat** (B2, AR:987) — sedí s H21 (K:emoce:16) a K:single:39 (model bere vstup doslova).
- **Pojistka 4J5 i pro větu mimo čtení** (B5) — lab: platí už z jádra (KRroz:143). Pointa správná.
- Pointa „Let the rune choose“ — K:single:10 „leave it to Rúnar“; „reading without a sphere → Rúnar chooses it“ (K:single:46).

### D. Slabé
- Emoce mění větu 1 a 3 (B2) — karta: obraz a věty 1–3 se nemění (K:emoce:10).
- Kontrastní sféra podle emoce s vysvětlením *„jeho únava není lenost, ale vnitřní horečka, která spaluje něco, co už tam nepatří“* (AR:69–71) — tvrzení o člověku + útěcha (RUNAR:40, 42) + zamítnutá sféra horečky.
- 9 stavů — karta 5 nálad (K:emoce:17).
- Prompt s `{{EMOTION_TAG}}` v modelu (AR:971) — emoce se modelu nejmenuje; tónová řádka nic nezměnila (K:emoce:16, T4).

### E. Příklady textů Gemini k zachování
- Ukázka pevného základu bez emoce — viz single E16 (AR:931–934). Emoční varianty AR:939–950 nezachovávat (F).

### F. Owner odmítl / už rozhodnuto jinak
- Emoce ve větách 1–3 (AR:902–950) — K:emoce:10.
- Emoce tvaruje ✦ (KK:17–20; KR:354) — H119 (K:emoce:15).
- Emoce do modelu jako tag (AR:971) — H21, T4 (K:emoce:16).

---

## Téma kruh/systém/měření — návrat

### A. Ownerovy věty
- AR:486–487 — *„diky sferam ma uzivatel moznost videt ze je toho vic na prozkoumani a jelikoz mu nenabidneme vsechno naraz tak ma duvod se vratit.“*

### B. Co Gemini navrhl
1. **„Save with a note“** — uložit do deníku s jednou vlastní větou; při dalším tahu téže runy vidět, co u ní člověk řešil. AR:745–750.
2. Paměť sfér + progres 4/4 v Kolekci jako důvod návratu (viz single B11). AR:690–701.

### C. Silné
- Poznámka — sedí s K:navrat:10 (H106: poznámka k runě dne); u čtení zatím jen BACKLOG (KRroz:250). Pointa „připomenout si, co jsem tehdy řešil“ míří na otevřený bod 58 „co se ukládá do deníku“ (K:navrat:16).

### D. Slabé
- „Last seen 12 Nov“ (AR:696) — datum v UI je v pořádku, jen ne v textu Rúnara (RUNAR:43). Nic dalšího.

### E. Příklady textů Gemini k zachování
- Žádný.

### F. Owner odmítl / už rozhodnuto jinak
- —

---

## Téma kruh/systém/měření — stavba kostry a kontroly

### A. Ownerovy věty
- KS:3 — owner vložil jen *„od gemini.“* (vlastní rozhodnutí v souboru není).
- KK:5 — owner o Gemini: *„nemá nejvíc aktuální informace“*.

### B. Co Gemini navrhl
1. Karty se **stavem zralosti** STABILNÍ / V POHYBU / ODLOŽENO místo okamžitého zápisu do historie. KS:22–26.
2. Rozcestník = stručný kruh + jádro, ne rejstřík; křížová pravidla jen odkazem, ne FAIL. KS:28–31.
3. Místo stop-hooku soubor inbox; ve 2. odpovědi sám uznal, že „uklidí se později“ v repu nefunguje. KS:33–37, 50.
4. **Auto-generovaný blok z kódu přímo v kartě** (`<!-- AUTO:CODE -->`). KS:57–61.
5. „NA-STOLE.md“ pro nové věci bez karty. KS:63–67.
6. Varování z `git log` o aktivním labu. KS:69–74.
7. Kostra stromu a slepý čtenář jen odkazem; rozlišit „Kostra V4“. KS:43, 82.
8. Kontrola kostry 2026-12-05: zobecnit souboj sil · emoce do ✦ · pojistka 4J5 u emoce · uzavřít bod 29. KK:12–35.

### C. Silné (vše převzato)
- Stavy karet → KOSTRA dnes STABLE/MOVING/POSTPONED (kostra/KOSTRA.md tabulka Topics; každá karta „**State:**“).
- Blok z kódu → K:myslenka:7–17 (`<!-- kod:myslenka -->`, „written by a machine“).
- Nové věci bez karty → oddíl „On the table“ v kostra/KOSTRA.md.
- Kontroly tvaru ≠ kontroly obsahu (KS:17) — lab to sám zjistil (KRroz:122–123).

### D. Slabé
- KK:29 „už jsme si vyjasnili“ bod 29 — v ownerových přepisech rozhodnutí není (KRroz:145, 244).
- KK:14 opírá zobecnění o řádek, který lab omylem zapsal (KRroz:139).

### E. Příklady textů Gemini k zachování
- Žádný (systémové návrhy, ne texty).

### F. Owner odmítl / už rozhodnuto jinak
- Zobecnit souboj sil, emoce do ✦, uzavřít 29 — viz F výš (KRroz:139–145).

---

## Texty v mých souborech, které NEJSOU od Gemini (nepřipisovat mu)
- 25 vět runy dne (RD25:12–36) — návrh labu/CODE-tune (`docs/archive/v4/runa-dne-25/navrh.md`); Gemini je jen hodnotí. Z nich owner zvlášť pochválil Wunjo (RDlab:74).
- Čtení se zrnkem a ✦ *„What comes into view when you look just one step ahead?“* (KR:12–14) — produkční model v5.40.
- *„By the stove, you carve a spoon…“* a ✦ *„What comes into view when light reaches one step ahead?“* (OC:19, 48) — screenshot z appky.
- Wunjo *„You stand in a house…“* (AR:678–679, 774) — starý text appky.
- Obraz konvice — nápad ownera (OC:473), Gemini ho jen zformuloval.
- GPT:* — GPT.

## Co jsem nepřečetl nebo nepochopil
- Všech 10 souborů jsem přečetl celé. Nečetl jsem archiv `docs/archive/v4/runa-dne-25/navrh.md` a `tichy-predpoklad.md`, na které RD25 a PV odpovídají — u PV proto nevím přesně, co Claude v oddílech 3 a 5 navrhl (posuzuji jen Gemini).
- OC nemá značky mluvčích kromě „You said“; řádky 7–13 připisuji ownerovi podle stylu (bez diakritiky, první osoba). AR nemá datum.
- Nevím, zda owner reagoval na Gemini přepis Isa/Uruz (OC:173–174) — v souboru reakce jen na Ehwaz.
- U Kenaz/Isa/Wunjo textů z AR jsem fyziku neověřoval měřením; poznámky „ověřit fyziku“ jsou můj dojem, ne nález (§24).
