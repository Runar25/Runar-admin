# Kostra Rúnar V4 — návrh systému (přestavěno 2026-12-03)

**Vlastní jen:** co v systému V4 platí **teď**, podle částí systému — a proč. Každé pravidlo je napsané tak, jak mu lab rozumí; ownerova
slova doslova bydlí jen v [kostra-v4-historie.md](kostra-v4-historie.md). Do 2026-12-03 tu stálo 55 výroků chronologicky a novější rušil
starší bez škrtu — kostra nemohla vést práci (rozbor P6 v [system-obrazu.md](system-obrazu.md)).

**Kaskáda — jak číst** (H61): (1) **tahle kostra** je jediná verze, kterou je potřeba číst; je úplná — každý platný ownerův bod je tu
zapracovaný a oddíl 11 je **mapa, kde co leží**, i to, co ještě zařazené není (H83); (2) **dokumenty částí** (systém obrazu, postup obrazu, testy) nesou detail, na který kostra odkazuje; (3) **historie a rejstřík
zdrojů** jsou jen původ — co přesně owner řekl a kdy; číst se nemusí. Že nic platného nezůstalo jen dole a že kostra nepřerostla, hlídá stroj.

**Jak psát:**
- Řádek = co platí a proč. ✅ rozhodl owner · 🔶 návrh labu, owner neschválil · ❓ otevřené (jen oddíl 8).
- Zdroj v závorce: **H<n>** = bod oddílu 2 historie · **D** = `RUNAR_DECISIONS.md`. U H je v [kostra-v4-zdroje.json](kostra-v4-zdroje.json)
  zapsané, čím ownerova věta je (rozhodnutí, směr, otázka, pochybnost …) a proti čemu ji lab ověřil.
- **Napřed porozumět, pak zapsat** (H58, H60): nová ownerova věta se nejdřív ověří (proti jádru, novějším bodům a měření), lab ji řekne vlastními
  slovy a teprve pak přepíše řádek tady; doslovné znění jde do historie. Citace ownera v řádku nestačí — když lab neumí říct, co věta znamená
  a proč platí, nezapisuje ji.
- Do kostry jde jen rozhodnutí a směr. Otázka, pochybnost a přemýšlení nahlas zůstávají v historii.
- Hlídá `node scripts/verify_kostra_v4.js` (pre-commit): každý platný bod historie je v kostře zapracovaný (nebo označený jako přebitý či
  jednorázový); platný řádek nestojí na otázce, pochybnosti ani přebitém bodu; žádná dlouhá ownerova citace místo popisu; oddíly 1–7 mají
  strop délky — co se nevejde, patří do dokumentu části.

## 1. Cíl
- V4 je **nový způsob výkladu**, ne další verze promptu v2; postava Rúnara zůstává (H1, H11). Lab staví z kusů v2 jen to, co obstojí; nic se
  nepřebírá jen proto, že to ve v2 je.
- Člověk začne **runou dne** — jednou větou, která v něm něco nechá, takže chce runu ten den rozebrat v **single** čtení; osobní rovina přijde
  v Asku. Cílem je, aby se člověk vracel, protože si z appky něco odnese (H11).
- **Kruh** (H66–H68; rozbor [kruh-rozbor.md](kruh-rozbor.md)): runa dne (destilát jedné sféry, zdarma, bez modelu) → proklik → single
  **téže sféry**, kde člověk vidí situaci, ze které ranní věta vzešla → **myšlenka ✦** = to, co si odnese → Ask. Spojuje je **princip
  sféry**: z něj je ranní věta napsaná dopředu i ✦ na konci čtení, která proto vyzní trochu jinak.
- **Co chceme předat** (H91): nenásilně ukázat, jak se dá dívat na běžné životní zkušenosti — runy v dnešním kabátě. Sdělení je skryté jen tolik, aby se člověk sám zeptal „a jak to mám vidět já?“. Obraz je cesta, jak čtení udělat poutavým a dostat do něj **islandskou přírodu** — ne ozdoba (H56; rozbor P3 v system-obrazu.md).
- **Všechno se zkouší napřed na Kenazu**; teprve když tam kruh drží, dělají se další runy (H80). Lab zkouší všechno tady, bez volání API; do kódu jde V4 až po schválení jako druhá cesta vedle v2 (H33, H35, H41).
- **Fakta musí sedět s tím, co člověk zná** — nepravdivý detail (mohyla, kterou za jasna vidíš jinak) čtení shodí; jednotky metrické (H42, H56). Pravda tu znamená jen zkušenost člověka (fyzika, příroda, běžný
  život): obrazy jsou mýtické, islandská příroda je jejich zdroj, ne místo, které obraz tvrdí — předpisy, povolení ani vlastnictví se neřeší (H63).

## 2. Tok pro člověka
| část | co platí a proč | stav |
|---|---|---|
| runa dne | **destilát jedné sféry, ne obraz** — stejný druh věty jako myšlenka ✦: postřeh nebo otázka z **napětí sféry**, za kterou si člověk najde víc možností, dobrých i těžkých. Z hmoty v ní zůstane jen stopa; situaci ukáže až čtení (H66, H67, H77). 10–16 slov, třetí osoba, z knihovny bez modelu, člověku se neopakuje — psaná dopředu, aby ji šlo ověřit a islandsky napsat (H7, H67); nese, ze které sféry je, a vede do single téže sféry (H11, H68) | ✅ směr; tři věty pro Kenaz owner pochválil ([runa-dne.md](runa-dne.md) oddíl 11) |
| single | emoce (volitelná) → tah → volba **sféry** (nebo nechá Rúnara) → obraz sféry → čtení → ✦ → Ask → uložit. Sféru volí člověk, obraz pod ní Rúnar (H13). **Z runy dne** se volba přeskočí: otevře se hned čtení její sféry, i když ji člověk už četl (H68) | 🔶 tok; sféra ≠ obraz ✅; vstup z runy dne ✅ |
| volba sféry | jedna sféra na čtení, příště jiná; jméno sféry má zaujmout, aby člověk chtěl zkusit i další; u runy je vidět, co už otevřel (H10, H12); podobu jména ve výběru rozhodne test T8 (H37) | ✅ směr |
| Ask | Standard 1, Premium 2 Asky na čtení (H10); otázka „co hledáš“ patří do Asku, ne do čtení (H19); otázky k sebepoznání se zkusí třemi cestami a vybere se podle testu (H16). Čtení neříká všechno: kdo chce otevřenou věc domyslet, má na to Ask (H95) | ✅ |
| spready | až bude hotové single (H6, H26) | ✅ odloženo |
| Kolekce run | sféry jako hlubší vrstva u runy — napřed ukázka, pak rozhodnutí (H9) | ✅ směr |

## 3. Jádro (platí pro všechno ve V4)
| id | zásada |
|---|---|
| 4J1 | zrcadlo, ne orákulum: nic nepředpovídá |
| 4J2 | žádné tvrzení o člověku (co cítí, ví, prožívá); výrok o tom, co dělá runa (*„the runes remind…“*), tvrzení o člověku není a smí (D 2026-12-05 (10) T2) |
| 4J3 | žádný pokyn, co má člověk v životě udělat; podmíněné pozorování (*„když X, stane se Y“*) a pozvání podívat se smí (T5) |
| 4J4 | každý text nese hmotný obraz runy — i odpověď v Asku |
| 4J5 | těžká runa (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) bez útěchy — zjemnění, slibu, falešné naděje; co zůstane a „není to konec“ z ownerova popisu runy smí (T3). Zkouška: dává věta ztrátě smysl nebo slibuje lepší konec? Ano → útěcha |
| 4J6 | Rúnarův hlas: věcný, klidný, bez klišé |
| 4J7 | islandština psaná islandsky a ověřená nástroji (Greynir, korpus) |
| 4J8 | definice runy chybou není — kde a jak ji použít, se určí u každého místa čtení zvlášť (T4, směr). Dnes: věta 2 obraz překládá na lidský princip, slovníková definice stojí pod čtením (oddíl 5) |
| 4J9 | žádný terapeutický slovník |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |
| 4J11 | **pointa ano, verdikt o životě ne** (T9, D 2026-12-05 (12)): pointa sváže, co se v obraze stalo viditelným; verdikt rozhodne, co v životě čtenáře je, bude nebo co musí udělat. Zkouška: dá se věta říct, aniž víme cokoli o čtenářově životě? Ano → pointa |
Zábrany modelu z v2 zůstávají (NO COLD READING, slova se známým účinkem S01–S15 v `docs/kostra/KOSTRA.md`), protože hlídají totéž jádro (H18).
Figura „X does not Y; it only Z“ smí: vadí jen opakovaná stavba ve všech textech a popření, které utěšuje těžkou runu (H74, 4J5).

## 4. Obsah runy: vrstvy, sféry, obrazy — celý systém v [system-obrazu.md](system-obrazu.md)
- **Jak tomu lab rozumí** (H50, H56, H57): runa má několik **sil** (vrstev) — každá znamená něco v lidském životě a dá se ukázat víc fyzickými
  podobami. **Sféra** je jeden děj mezi těmi silami (u Hagalazu: síla zvenčí během chvíle změní, na co se člověk spoléhal) — proto má runa víc
  sfér a každá ukazuje jinou stránku. **Obraz** postaví ten děj na místo, které člověk zná, a každé slovo v něm nese některou sílu. Pořadí je
  sféra → co v ní má nastat → slova pro síly → obraz; jde to i obráceně, ale na konci musí jít ke každému slovu říct, kterou sílu nese. Obraz
  tak ukazuje děj mezi silami, ne jen stav (H55).
  Data: [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json), [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json); hlídá
  `scripts/verify_obrazy_navrh.js`.
- **Zdroj významu runy:** ownerovy popisy run (`RUNAR_POPISY_RUN.md`) jsou výchozí zdroj, ne jediný — síly a sféry z nich berou citace,
  ale lidských situací je víc a další zdroje (klíčová slova v2, mytologie, cesty run, moderní významy) se proti nim ověří (H61).
- **Sféry:** runa jich má tolik, kolik jí význam dovolí (H3); sféra je směr, kterým se na runu dá podívat, a má člověka zaujmout (H12);
  záměna s jinou runou není vada, protože člověk ví, jakou runu táhl (H32, D 2026-11-28 (1)); Kenaz bez sféry nemoci (H8).
- **Dva druhy ownerových vzorů** (H58, H59): **vzor citu** (kluk posune poslední sušenku sestře — malý čin, který něco stojí; člověk tu
  chvíli zná ze svého života a něco v něm pohne) říká, jakou váhu má obraz mít; **vzory prostředí** (chůze po pláži, výšlap, cesta lesem,
  oheň v krbu) jsou místa, která zná skoro každý a ve kterých se člověk snadno cítí být — samy o runě nic neříkají. Obraz pro sféru vznikne,
  až se do takového prostředí dostanou síly runy a mezi nimi se odehraje děj sféry s citovou vahou jako u sušenky. Pochválené obrazy:
  [knihovna/pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json). **Lidská situace (archetyp situace) není obraz** (H75, H79, H82; katalog [knihovna/lidske-situace.md](knihovna/lidske-situace.md)): jak lidé reagují (dva mlčky na lavičce, každý čeká na druhého) se neskládá z vrstev a větu 1 nenahradí; v jiné podobě může najít místo ve čtení (🔶 věty 2 a 3, přes `situace` sféry). Má v sobě víc možností, dobrých i těžkých. Runy popisujeme dnešním životem: příroda islandská, situace dnešní, bez techniky (D 2026-12-02 (5)).
- **Obraz** je jednotka knihovny pod sférou: Rúnar vybírá ten, který člověk ještě nečetl, model ho jen upraví (H17); když člověk přečte všechny
  obrazy sféry, jede se znovu od začátku (H62). Týž začátek obrazu smí mít i jiná runa: věty 2–4 pak ukážou týž děj odjinud (H96). Začít se dá se 2–3 sférami a přidávat (H95). Obrazy knihovny se skoro všechny předělají podle systému (H49).
- **Obraz:** nový, a sada obrazů runy rozmanitá — stejné čtení dvakrát odradí (H2); dodáváme ho my a model ho jen upravuje, protože
  ověřit (i islandsky) jde jen hotový text (H14, H23); člověk se v něm má poznat, pohlednice nestačí (H51, H54); napřed 1–3 nejsilnější
  obrazy na sféru jako základ (H51); hmota z **pěti domén** — Land (krajina), Craft (řemeslo), Hearth (dům a oheň), Wayfaring (cesta), Body (tělo) — ne jen Land a Craft; moderní technika zatím ne (D 2026-12-02 (5)); roční období stranou (H38), **svátek** smí: jen týden před ním a po něm a každému nejvýš jednou za rok (H98); žádný údaj, jak dlouho to trvá — model ho vezme jako téma (H76);
  počet jen tehdy, když nese runu, a fyzika musí sedět (H92, zkoušky [system-obrazu.md](system-obrazu.md) oddíl 9); **nejvýš 16 slov**, kolem 10 orientačně — delší je příběh, který model převypráví; kratší projde, když splní kritéria tvorby (D 2026-12-05 (12), (13)).
- **Co model s obrazem udělá:** obraz vždy dá do věty 1, často doslova, a přidá 5–7 vlastních slov (okolí, detail, co chce úhel); když
  obraz nemá, na co úhel nebo věta 3 ukáže, model to vymyslí. Proto se u každého obrazu napřed zapíše odhad (system-obrazu.md oddíl 8, H64).
- **Souboj sil — hypotéza, ověřuje se u každé sféry** (H71): sféra = dvě síly táhnou proti sobě. Co to znamená pro čtení: když obraz
  ukáže souboj ještě nerozhodnutý (zrnko tlačí, chůze pokračuje), mají věty 2–4 kam gradovat; když věta 1 ukáže celý děj, čtení se točí
  v kruhu (zrnko: *size → small → large*). **Ověřeno 2026-12-05** na 13 sférách: tah proti (stín) má každá, přímo v obraze jde souboj
  ukázat jen u 3; u 4 jedna síla vyhraje vždy, protože to je runa, u 6 je sféra stav nebo odhalení a tah žije až ve větě 3 (rozbor
  [kruh-rozbor.md](kruh-rozbor.md) oddíl 14). Každá sféra nese zápis `souboj` v `knihovna/sfery-vrstvy.json`; nová bez něj neprojde strojem.
- **Známky u zdroje:** každý obraz má známku přímo v datech, jen owner dává A — aby se hodnocení neztratilo v chatu (H39;
  [knihovna/README.md](knihovna/README.md)).

| runa | vrstvy a sféry | obrazy | stav |
|---|---|---|---|
| Kenaz | **jedna řada sfér** (H97): S1 odhalení · S2 tvoření · S3 péče o oheň · S4 co volá o pozornost · S5 pravá velikost věcí · S6 oheň svolá lidi · S7 předané světlo · S8 kousek po kousku (bez obrazu). Dřívější písmena A–H: převod v [kenaz-skladacka.md](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) oddíl 3 | plán vět má 9 obrazů a drží se **obrazu**, ne sféry; nový obraz se přidává vedle starého (D 2026-12-07 (2)) | ✅ test na produkci |
| Hagalaz | 6 vrstev, 3 sféry | 3 — ukázka systému (vlna na pláži, pobřeží po bouři, sesuv na výstupu); citová váha u vlny malá | 🔶 čeká na ownera |
| Isa, Raidho, Gebo | vrstvy a sféry | žádné — 12 obrazů owner odmítl 2026-12-03 (`knihovna/stare/`) | 🔶 |

## 5. Single čtení (věty) — dramaturgie čtyř vět
Owner 2026-12-03 přijal opravu od Gemini jako platnou (H57); dramaturgie pochází z metodiky, kterou owner předal 2026-12-02
([../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md)).
Obraz dodáváme my, věty 2–4 píše model ze vstupů (H14, H23).
| věta | co dělá | stav |
|---|---|---|
| 1 vstupní brána | hotový obraz z knihovny se všemi silami sféry; model ho smí jen upravit; úhel otevření se zkusí bez něj (H29). Kde to sféra unese, začne obraz **ve chvíli, kdy ještě není rozhodnuto**, a pokračování dostane až věta 3 (H87) | ✅ |
| 2 vnitřní kompas | přeloží síly z věty 1 na obecný lidský princip, ve třetí osobě — čtenář pochopí, na co se v obrazu dívá, bez slovníkové definice runy (H57) | ✅ směr; test zatím ne |
| definice runy | slovníková definice runy jako samostatná věta pod čtením, podobně jako myšlenka ✦ — owner ji chce mít, ale mimo čtyři věty (H58) | ✅ směr; podoba a místo v UI zatím ne |
| 3 třecí bod | zapojí další sílu obrazu (vedlejší účinek, přílišná síla, špatná chvíle) a ukáže, kde v lidském jednání vzniká chyba nebo slepé místo; kulisy věty 1 neopakuje. U obrazu s otevřeným začátkem dostane **pokračování z losu**: jednou vyhraje jedna síla, podruhé druhá, a je vidět, **co to někoho stojí** (kdo jde pro dřevo, přijde o své místo u ohně) (H87). Žádné pokračování není to správné: každé něco dá a něco vezme (🔶 lab). Vzor všech vět a proč: [kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) oddíl 6 (H88) | 🔶 ukázky owner pochválil; Kenaz B a G k testu v appce od v5.45 |
| 4 závěrečný hrot | otevřená, neosobní otázka postavená na napětí mezi silami — ptá se na **místo zlomu**, ne znovu na to, co řekla věta 2, a nejde odbýt „no někdo z nich“ (H90); jen tady smí působit emoce (oddíl 6). **Hypotéza k testu (H69):** stejný obraz má příště skončit jiným závěrem, aby se napříč čteními ukázaly různé způsoby, jak runu číst (4J10). V systému to znamená ke každé sféře **sadu napětí** pro větu 4 a los jednoho na čtení. Základ je aspoň jedno napětí na sféru (Kenaz A–H ho má), pak se přidávají další (H72). Kolik se závěry opravdu liší, ukáže test. Ask zůstává produkční; „vede do Asku“ je verze Gemini k testu (H65) | 🔶 neověřeno — ukáže test |
| myšlenka ✦ | věta pod čtením, kterou si člověk odnese; owner jí dává největší váhu (H66). **Co to znamená v systému:** každá sféra dostane zapsaný **princip** — jak se na věc dívat o krok dál, než ukazuje děj obrazu (u zrnka v botě: dívat se o krok dopředu, ne jen na bolest pod patou). Z principu se dopředu píše runa dne a model z něj skládá ✦; ✦ proto nesmí shrnout obraz ani zopakovat větu 4 — je to jeho **hlubší verze**, ne převyprávění (H78); přidá směr, který v obraze není. Tvar: otázka nebo postřeh do 12 slov, bez příkazu (4J3); **nekončí obrácením na čtenáře** („…including you“) — závěr si udělá sám (H93). Zdroj je princip sféry, ne Kolekce. Dnes model bere zdroj ✦ z odstavce runy v Kolekci nebo z myšlenky sféry, z obrazu nikdy (`_thoughtLine`) | ✅ směr; principy sfér zapsané nejsou, test ne |
| každá věta | **Klec slovníku** (H89): věci z obrazu (oheň, dřevo, bota) patří jen do vět 1 a 3; zdroj věty 2, napětí a ✦ mluví o člověku. Model vysloví slova, která dostane, a pak se runa točí v jednom slovníku — slova mu proto nedáváme, místo abychom je zakazovali. každá věta dostane vlastní vstup, který ji mírně pozmění — aby dvě čtení téže runy nezněla stejně (H20) | ✅ směr |
| osoba | čtení ve třetí osobě bez „you“, aby neříkalo nic o čtenáři (H27); „you“ jako pozorovatel se zkusí až po T4 (H46) | ✅ zkouší se |
Testy T2–T4b měřily starší podobu vět; jejich data platí jako údaj o modelu, ne jako rozhodnutí o dramaturgii. Z v2 víme, že model bere
vstup doslova — obraz v knihovně musí být napsaný tak, jak má zaznít, a slovo emoce mu nedáváme, jinak ho vysloví (S08, S12; H21).

## 6. Emoce
- **Obraz a věty 1–3 se podle emoce nemění:** obraz je ověřený (síly, islandština) a věta typu „nevšimne si, protože je rozrušený“ by tvrdila
  něco o člověku (4J2, 4J7). Emoce smí působit jen ve **větě 4** (tvar konce, směr pohledu) nebo v **jedné větě mimo čtení**, když ji člověk
  zvolí (H57). Owner schválil vzor takové věty: obraz z obrazu runy (mokré dřevo místo suchého polena — potřebuje čas, než začne hřát),
  podaný jako možnost „někdy…“, bez tvrzení o čtenáři ([../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md)).
- Emoce je vstup, který člověk může zvolit před tahem (H5); jak ji použít, se staví proti tomu, co z v2 víme o modelu a co v2 s emocí
  dělala, ne od nuly (H25).
- **Emoce a konec čtení — později** (H73): emoce může tvarovat větu 4 nebo myšlenku ✦ (která stránka sféry, jak ostrý konec). Zkusí se až
  potom, co bude hotové a změřené čtení bez emocí.
- Modelu se emoce nepojmenuje (H21); řádek tónu v zadání nic nezměnil, proto pryč (H47, měřeno v T4); seznam emocí je zatím náčrt (H15).

## 7. Měření a testy
| test | otázka | výsledek |
|---|---|---|
| [T0](t0/README.md) | zadání V4, třídění obrazů v2, kalibrace soudce | hotovo 2026-11-28 |
| [T1](t1/README.md) | drží zadání hotový obraz, zůstane 3. osoba? | 2026-11-28 |
| [T2](t2/README.md) | víc pokračování jednoho obrazu (věta 3) | 2026-12-01 |
| [T3](t3/README.md) | jak má znít věta 2 (tehdy definice; dnes kompas a definice pod čtením — H57, H58) | 2026-12-01 |
| [T4](t4/README.md), [T4b](t4b/README.md) | emoce jako tón → tón 0 účinku; konce s formulí | 2026-12-01/02 |
| T5 | islandsky | čeká na opravu konců (H48) |
Měřítka čtení 4M1–4M7: [kostra-v4-historie.md](kostra-v4-historie.md) oddíl 7 (4M1: soudce runu zná, záměna není vada). Měřítka obrazu:
[system-obrazu.md](system-obrazu.md) oddíl 3 bod 5 — hádání runy z 25 jednořádků už není brána, protože táhlo obrazy k symbolu runy.

## 8. Otevřené (jediné místo; čísla zůstávají z dřívějšího oddílu 8a)
Když owner odpoví, lab odpověď ověří, řekne vlastními slovy, přepíše řádek v oddílech 1–7 a tady ho smaže. Uzavřeno 2026-12-03: 1, 6, 7,
19, 20, 25, 26, 27, 30–36 (vyřešeno systémem obrazu a dramaturgií — oddíly 4–6), 38 (popisy run = výchozí zdroj, ne jediný — oddíl 4, H61),
39 (po přečtení všech obrazů sféry od začátku — oddíl 4, H62). Uzavřeno 2026-12-05: 29 (Hagalaz — útěcha ne, „co zůstane“ z popisu runy ano — jádro 4J5, D 2026-12-05 (10) T3), 10 (myšlenka ✦ — 2026-12-03 „ve V4 se neřeší“,
od 2026-12-05 to hlavní, co si člověk odnese — oddíl 5, H66), 15 (runa dne = destilát sféry — oddíl 2, H67). Uzavřeno 2026-12-07: 44 (sváteční obrazy — ano, oddíl 4, H98). Uzavřeno 2026-12-06: 43 (tichý předpoklad jako pole sféry — nezavádí se, práci dělá napětí sféry; rozbor je v archivu).
| # | otevřené | odkud |
|---|---|---|
| 2 | patří „Lonely“ mezi emoce? | lab 2026-11-27 |
| 3 | seznam emocí — schválit, změnit? | H15 |
| 4, 5 | třídění podkladů V4 do `docs/v4/` a šablona pro vstupy zvenku | konzultace/sfery-2026-11-27-rozbor.md |
| 8 | obecná osoba (*someone who…*) proti postavě ve větě 3 | pokracovani-obrazu.md |
| 11, 12 | čas („pro kdy“) a jméno člověka ve V4 | v2-v4-rozbor.md |
| 13 | co smí model změnit v hotovém islandském obraze a jak se to ověří | oddíl 5 |
| 14 | oblast života ve V4 — čipy v Asku? | H19 |
| 15b | kdo navrhne sféry 25 run? | historie 4R8 |
| 16 | otázky k sebepoznání — pořadí testů tří cest | H16 |
| 17 | volné čtení bez sféry | plan-testu.md T7 |
| 24 | „you“ jako pozorovatel — po T4 | H46 |
| 28 | slepé řazení T4 ownerem (list k dispozici) | t4/slepe-razeni.md |
| 37 | **sféry a vrstvy Isa, Raidho, Gebo, Hagalaz** — schválit; pak obrazy podle systému | oddíl 4 |
| 40 | **Ask ve V4:** co dát modelu, aby přidal, co čtení neřeklo — dnes 32 ze 46 vět odpovědi opakuje čtení (měření CODE-tune, jeden soudce, n 12); v produkci se nemění. Nápad k testu: Ask sáhne po tom, co čtení neukázalo — druhé pokračování obrazu nebo druhá strana lidské situace (Gemini 2026-12-06, lab) | D 2026-12-05 (7), BACKLOG 9ae64c17 |
| 45 | **Co chybí myšlence „učit dívat se jinak“** (H91): kritika labu má sedm bodů — seznam pohledů a jejich rub, návrat téhož pohledu, místo pro odpověď člověka, definice runy, těžké chvíle, jak poznat, že to funguje | [kruh-rozbor.md](kruh-rozbor.md) oddíl 17 |
| 46 | **Obrazy pro slunovrat a Vánoce u dalších run** (Jera, Gebo, Othila) — tři návrhy; okno a strop jsou hotové | [system-obrazu.md](system-obrazu.md) oddíl 10 |
| 41 | **Měřítka 4M1–4M6 dnes nespouští žádný stroj** — jen tabulka v historii (4M7 má od 2026-12-06 bránu v `verify_obrazy_navrh.js`). Podle D 2026-12-05 (9) buď brána, nebo pryč: 4M5 opisování mezi variantami a 4M6 islandština jako brána při commitu knihovny, soudci 4M1–4M4 při změně varianty | CODE-tune 2026-12-05, D 2026-12-05 (9) |
| 42 | **Audit zákazů** (Runar-read): owner rozhodl T2, T3, T5, T9 (jádro 4J2, 4J3, 4J5, 4J11) a T4 jako směr (4J8); zbývá: 4J4, 4J9 a 4M stojí na Gemini, neměřeno; „oblíbená slova do obrazu nepsat“ (system-obrazu 8.4) neměřené; jádro a měřítka nemají v rejstříku typ a původ; T11 — projít všechny slovní zákazy, jestli vadu neřeší vstup | [../2026-12-05-zakazy-audit/README.md](../2026-12-05-zakazy-audit/README.md), D 2026-12-05 (10) |

## 9. Jak lab pracuje
- Bez API; soudci = subagenti bez kontextu (paměť naklady-testovani). Před návrhem `node scripts/utils/uz_vime.js`; ownerova slova se čtou
  celá v přepisu (`node scripts/utils/najdi_v_konverzacich.js`), ne ve shrnutí jiné session.
- Obraz: [system-obrazu.md](system-obrazu.md) (postup) + [docs/postup-obraz.md](../../postup-obraz.md) (pravidla věty); stroj `scripts/verify_obrazy_navrh.js`.
- Vady v2 nalezené v labu jdou do Runar-tune, ne sem.

## 10. Vztah ke kostře v2
Kostra v2 (`docs/kostra/`) je napojená na produkční kód; V4 v kódu není, proto **zůstávají oddělené**. Až V4 půjde do produkce, stane se
z ní nová verze kostry.

## 11. Mapa — kde co je (jediné místo)
Platí, co říkají oddíly 1–7. Mapa říká, **kde leží podrobnosti a podklady**, aby šly najít a použít, až budou potřeba (H83). Nový dokument labu bez řádku
tady neprojde commitem. Stav: ✅ používá se · 📦 **starší a neprověřený podklad** · ❓ nezařazené.
**Jak s 📦** (H86): nic z něj nebrat naslepo. Každý kus napřed ověřit proti kostře a popisu runy; co projde, přepsat do platného dokumentu; starý dokument pak hned do
`docs/archive/v4/`, aby se nepletl do cesty. Platné oddíly 1–7 na archiv neodkazují (hlídá stroj).

| část | kde | co v tom je | stav |
|---|---|---|---|
| kruh | [kruh-rozbor.md](kruh-rozbor.md) | ownerovy zprávy O1–O9 proti kostře, souboj sil, „o krok dál“ | ✅ |
| Kenaz rozebraný | [kenaz-rozbor.md](../2026-12-01-kenaz-sfery/kenaz-rozbor.md) · [kenaz-skladacka.md](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) · [kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) · [kenaz-obrazy-ze-skladacky.md](../2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md) | jádra, vrstvy, stíny a metoda · sféry a otázky · **zdroje vět, napětí každé sféry, vzor co od které věty chceme** · obrazy | ✅ zkušební runa |
| Kenaz v produkci | [README.md](../2026-12-01-kenaz-sfery/README.md) · [obrazy-navrh.json](../2026-12-01-kenaz-sfery/obrazy-navrh.json) · [sfery-data.json](../2026-12-01-kenaz-sfery/sfery-data.json) | test P22, obrazy a řízení sfér S1–S3 | ✅ |
| runa dne | [runa-dne.md](runa-dne.md) (oddíl 11 = platný směr) | věty z napětí sféry pro Kenaz; starší návrhy | ✅ |
| runa dne, starší lab | [lab 2026-11-14](../2026-11-14-runa-dne/README.md) | knihovna, která dnes běží v appce | 📦 |
| lidské situace | [knihovna/lidske-situace.md](knihovna/lidske-situace.md) | **archetypy situací** s oporou v popisech run; Kenaz má jednu ke každé sféře | ✅ protříděno 2026-12-06 |
| proč se člověk pozná | [proc-se-clovek-pozna.md](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md) · [zasady-pusobeni.md](zasady-pusobeni.md) | pět znaků obrazu, výzkum · jak má Rúnar působit | 📦 |
| napětí 25 run | [napeti/README.md](../2026-11-09-v2-vyklad-z-v3/napeti/README.md) · [obrazy-77-pro-gpt.md](../2026-11-09-v2-vyklad-z-v3/napeti/obrazy-77-pro-gpt.md) | mechanismus a **napětí každé runy jednou větou**, 77 obrazů | 📦 pro sféry dalších run |
| významy run | [moderni-vyznamy-25-zdroj.md](../2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md) · [zdroj-gpt-2026-11-02-az-04.md](../2026-10-23-v3-charakter/zdroj-gpt-2026-11-02-az-04.md) · [cesty-25-run-v2.md](../2026-11-23-kostra-cteni/cesty-25-run-v2.md) · [inventura-aspekty-sfery.md](inventura-aspekty-sfery.md) | dnešní významy a stíny · výklady s otázkou · cesty · stránky run v bance v2 | 📦 |
| sféry a vrstvy | [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json) | Hagalaz, Isa, Raidho, Gebo | 🔶 |
| obraz | [system-obrazu.md](system-obrazu.md) · `docs/postup-obraz.md` · [pruchod-chata.md](pruchod-chata.md) | jak vzniká · pravidla věty · jeden obraz celou cestou | ✅ |
| obrazy a známky | [knihovna/README.md](knihovna/README.md) · [obrazy-navrh.json](knihovna/obrazy-navrh.json) · [obrazy.json](knihovna/obrazy.json) · [pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json) · [prehled.md](knihovna/prehled.md) · [navrh-prepracovani.md](knihovna/navrh-prepracovani.md) | návrhy, banka se známkami, co owner pochválil; odmítnuté ve `stare/` | ✅ |
| co owner na obrazech chválí | [krok43-obrazy-dnesni-doba.md](../2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md) · [rozbor-pochvalenych-cteni.md](../2026-11-09-v2-vyklad-z-v3/napeti/rozbor-pochvalenych-cteni.md) · [cil-a-vzory.md](../2026-10-23-v3-charakter/cil-a-vzory.md) · [pravdivost obrazů](../2026-12-02-pravdivost-obrazu/README.md) | dnešní doba, pochválená čtení, vzorové věty, co v bance není pravda | 📦 |
| věty 2–4 | [pokracovani-obrazu.md](pokracovani-obrazu.md) | jeden obraz, víc pokračování | 📦 k testu |
| emoce | [emoce.md](emoce.md) · [emoce-ve-cteni-resers.md](emoce-ve-cteni-resers.md) | sada emocí, kam ve výkladu dosedají | 📦 až po čtení bez emocí |
| jak se chová model | [pro-gpt-gemini.md](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) ([README](../2026-11-27-jak-model-pracuje/README.md)) · [co-pridava-model.md](co-pridava-model.md) · [rozklad čtení](../2026-12-04-rozklad-ca12831e/README.md) · [rozbor hlášení](../2026-12-01-rozbor-hlaseni/README.md) | co dělá se vstupem, co přidává sám, druhy vad | ✅ |
| zákazy | [audit zákazů](../2026-12-05-zakazy-audit/README.md) | co Rúnarovi brání mluvit líp | ✅ otevřené 42 |
| testy | [plan-testu.md](plan-testu.md) · oddíl 7 · [test-zameny/](test-zameny/README.md) | pořadí a co který rozhodne | ✅ |
| v2 × V4 | [v4-v2-mapa.md](v4-v2-mapa.md) · [v2-v4-rozbor.md](v2-v4-rozbor.md) | co už máme ve v2 pod jiným jménem | 📦 pro přechod do kódu |
| výklady | [výklady a ✦](../2026-12-06-vyklady-myslenka/README.md) | závěry a ✦ výkladů ve v2 | 📦 až po single |
| rozhovory s Gemini a GPT | [konzultace/README.md](konzultace/README.md) | rejstřík: téma a kde je zpracované | ✅ |
| zrušené a překonané | `docs/archive/v4/` | tichý předpoklad · runa dne oddíly 2–9 · 25 vět runy dne · text pro GPT a Gemini z 2026-11-27 | ❌ nebrat |
| původ pravidel | [kostra-v4-historie.md](kostra-v4-historie.md) · [kostra-v4-zdroje.json](kostra-v4-zdroje.json) · [README.md](README.md) | ownerova slova doslova, typ a ověření · vstup do složky | ✅ |

**❓ Nezařazené — projít, až se dělá ta část** (nic se nemaže):
| co | proč visí | kdy projít |
|---|---|---|
| kroky 1–47 labu V3 ([v3-k-ledu.md](../2026-10-23-v3-charakter/v3-k-ledu.md)) | pro V4 je vytažené jen to, co je v mapě výš; druhá strana runy (kroky 39–41) a poloha čtenáře (krok 44) patří k větám 2–4 | před testem vět 2–4 |
| lab v2 z V3 ([README](../2026-11-09-v2-vyklad-z-v3/README.md)), výměna prostředí v obraze ([obrazy-jadro-a-prostredi.md](../2026-11-09-v2-vyklad-z-v3/obrazy-jadro-a-prostredi.md)) | jádro obrazu zůstane, mění se místo; owner 2026-12-07 přidal výměnu jednoho prvku (system-obrazu.md oddíl 9) | až budou obrazy Kenazu schválené |
