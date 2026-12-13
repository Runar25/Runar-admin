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
- **Nový ownerův výrok:** (1) `python -X utf8 scripts/utils/citace_ownera.py --ukaz "<text>"` a přečíst celou zprávu i to, na co odpovídal; (2) do historie doslova; (3) `--zapis` zjistí, kde to řekl, jestli to nebyla otázka, pochybnost nebo text Gemini;
  (4) novější výrok o téže věci přepíše řádek. Co není jasné, se napřed zeptat (H110).
- **Ownerovy rozhovory s Gemini** (H115, H117): čtou se celé a platí, **kam myšlenka došla**, ne první pochvala. Co owner nechal bez komentáře, lab porovná s kostrou, řekne svůj názor a zeptá se; každá výměna má řádek, co s ní (hlídá stroj).
- Do kostry jde jen rozhodnutí a směr. Otázka, pochybnost a přemýšlení nahlas zůstávají v historii.
- Hlídá `node scripts/verify_kostra_v4.js` (pre-commit): každý platný bod historie je v kostře zapracovaný (nebo označený jako přebitý či
  jednorázový); platný řádek nestojí na otázce, pochybnosti ani přebitém bodu; žádná dlouhá ownerova citace místo popisu; oddíly 1–7 mají
  strop délky — co se nevejde, patří do dokumentu části.

## 1. Cíl
- V4 je **nový způsob výkladu**, ne další verze promptu v2. Rúnar zůstává; jestli se promění, se uvidí (H1, H11). Z v2 se bere jen to, co obstojí.
- **Kruh** (H66–H68, H101, H102, H106; kontrola návaznosti [kruh-rozbor.md](kruh-rozbor.md) oddíl 18): **runa dne** zaujme → proklik → **single čtení téže sféry** ukáže situaci, ze které ranní věta vzešla → podle tarifu (H126) **myšlenka ✦**, nebo
  **Zrcadlo**, které děj přeloží na obecnou lidskou situaci → **Lucerna 1** posvítí do části života, kterou si vybere, **Lucerna 2** nabídne odstup (H122, H123) → **deník a týden** ho přivedou zpátky k další runě dne. Všechno spojuje **sféra**.
- **Každá část přidá něco nového a jde hlouběji**, žádná neopakuje předchozí (H101), ani jinými slovy. Těžké věci si lidé nesou uvnitř a nejsou na nich vidět: najít a sundat si je musí každý sám, my jen posvítíme a ukážeme směr, bez úzkosti (H128). Cílem je, aby se člověk vracel, protože si z appky něco odnese (H11).
- **Co chceme předat** (H91): runy v dnešním kabátě, které člověka nenásilně vedou k tomu, aby se na běžnou životní zkušenost podíval i jinak. Když se sám zeptá, jak to má vidět, je to chvíle **ukázat mu směry**, kterými se dá dívat. První téma je otevřený cyklus, tedy
  věc odložená na později; další přibudou. Jestli to funguje, teprve zjišťujeme (H99). Obraz je jen forma, jak čtení udělat zajímavějším a dostat do něj islandskou přírodu (H108).
- **Zkouší se na Kenazu** (H80). Návrhy a první testy dělá lab tady bez volání API (H35, H41); Kenaz zkouší owner přímo v appce (H113); celé V4 půjde ven až po jeho schválení (H33).
- **Fakta musí sedět s tím, co člověk zná** — nepravdivý detail (mohyla, kterou za jasna vidíš jinak) čtení shodí; jednotky metrické (H42, H56). Pravda tu znamená jen zkušenost člověka (fyzika, příroda, běžný
  život): obrazy jsou mýtické, islandská příroda je jejich zdroj, ne místo, které obraz tvrdí — předpisy, povolení ani vlastnictví se neřeší (H63).

## 2. Tok pro člověka
| část | co platí a proč | stav |
|---|---|---|
| runa dne | **destilát jedné sféry, ne obraz** — popisuje, co vyjadřuje runa nebo sféra, a dotýká se tématu sféry, ne obrazu v ní; jako nadpis kapitoly, který sedí na to, nad čím člověk přemýšlí. Styl neosobního aforismu ve třetí osobě (H121). Stejná síla jako ✦ na opačné straně: runa dne táhne do čtení, ✦ je výtažek z něj. Postřeh nebo otázka z **napětí sféry**, za kterou si člověk najde víc možností, dobrých i těžkých; situaci ukáže až čtení (H66, H67, H77). Úkol: zaujmout, zůstat v hlavě přes den a vzbudit chuť na čtení (H11); člověk se v ní má poznat, aniž o něm něco tvrdí (H125). Dva druhy: věta o významu runy samé a věta, která míří na sféru (H121). Smí být delší, kolem 20 slov (H121, mění 10–16 z H67); 3–5 vět, pro začátek třetí osoba, z knihovny bez volání modelu, a proto zdarma; člověku se neopakuje (H7, H67); věta o sféře vede do single téže sféry (H68), věta o runě do single s volbou sféry (H121) | ✅ směr; pravidla Gemini a GPT k výběru a otevřené konflikty: [runa-dne.md](runa-dne.md) oddíl 0; Kenaz: tři pochválené věty jsou vzor stylu (oddíl 11); v appce běží starší texty; V4 pro Kenaz owner chtěl nasadit (H114), 2026-12-10 ji odložil (BACKLOG) |
| single | emoce (volitelná) → tah → volba **sféry**, nebo žádné, nebo nechá Rúnara → obraz sféry → čtení → Rune Seeker ✦ · Standard Zrcadlo a Lucerna 1 · Premium navíc Lucerna 2 (H126) → uložit. Sféru volí člověk, obraz pod ní Rúnar (H13). **Z runy dne** se volba přeskočí: otevře se hned čtení její sféry, i když ji člověk už četl (H68). Jiné vstupy než emoce před čtením nebudou (H103); výběr „co hledáš“ měl jít do Asku (H19), jestli ještě bude, je otevřené (48) | 🔶 tok; sféra ≠ obraz ✅; vstup z runy dne ✅ |
| volba sféry | jedna sféra na čtení, příště jiná; u runy je vidět, co už otevřel (H10, H12). Jméno má člověka přitáhnout: 2–4 slova, živý stav nebo děj, přirozená angličtina; **pod ním jedna věta, která ukáže obě strany sféry**, bez věcí z obrazu a bez oblasti života. Osa dvou sil zůstává jen nám (H124). Runa má tolik sfér, kolik jich nese, většinou tři. Podobu jména rozhodne test T8 (H37) | ✅ směr; mapa 68 sfér je základ, opravy: [retezec-gemini.md](retezec-gemini.md) oddíl 5 |
| Zrcadlo | po čtení ho člověk symbolicky otočí a uvidí **jednu obecnou lidskou situaci ke sféře** (H122): děj z obrazu přeložený na to, co se lidem děje, s prázdným místem, kam si každý dosadí svoje téma. Ukáže obě strany: **napřed opěrný bod**, tedy k čemu ta síla slouží nebo co drží, pak kde drhne (H128). Není to útěcha ani pochvala. **Oblast života neříká**, jeviště se vybírá až v Lucerně 1 (mění H101, H107 a H118: dřív se vybíralo tady a počet byl podle tarifu). Bez obrazu, bez rady a bez tvrzení, co člověk dělá; 1–2 věty, kolem 20 slov; nevyčerpá všechno a položí základ pro Lucernu. Psané dopředu, bez modelu. Celý řetěz, chyby a ukázka: [retezec-gemini.md](retezec-gemini.md) | ✅; nic není v appce |
| Lucerna (Ask) | **Ask se přejmenuje na Lucernu** (H102, H119) a má **dva kroky po Zrcadle** (H123). **Lucerna 1:** člověk klikne na jeviště (vztahy · práce a tvoření · směr a rozhodnutí · já a moje návyky · tělo a energie, H118) nebo na celý obraz bez oblasti a uvidí, podle čeho se tam pozná, na které straně věc je; končí tečkou. V první verzi jen připravené volby, vlastní otázka později. **Lucerna 2:** mindfulness skrytě ve větě — odstup, který sedí nadšenému i člověku pod tlakem — a jedna otázka na cestu. Obě 1–2 věty do 25 slov, bez obrazu, nepředpokládají potíž. Psychologické vzorce jsou jen naše kontrola tónu, člověk je nevidí a poradna z toho nebude (H129). Čtení neříká všechno (H95). Otázky k sebepoznání se zkusí třemi cestami (H16) | ✅ směr; Lucerna 1 od Standardu, Lucerna 2 v Premium (H126, dřív H10); znění Lucerny 1 se porovnává (53); nic není v appce |
| návrat | k runě dne si člověk píše poznámku; přehled týdne a souhrn jsou v BACKLOGu a teď se neřeší (H106) | deník runy dne v appce je |
| spready (výklady) | v produkci běží v2; co dnes mají (místa, ✦ pod každým výkladem), vlastní `RUNAR_SPREADY.md` a kód. V4 pro ně, až bude hotové single (H6, H26); i pak napřed ověřit samo čtení výkladu, teprve potom vstupy a kdo je kde zadá (H133). Platí pro ně jádro a tok single: před čtením jen emoce, jeviště až v Lucerně 1, po čtení podle tarifu ✦, nebo Zrcadlo a Lucerny (H126); pět jevišť (H118); Zrcadlo výkladu se zkusí generované i psané dopředu ke středové runě (H134); jména druhů a míst anglicky a islandsky od začátku (H135). Zkoušky: lab výkladů oddíl 0 | ✅ odloženo; zkoušky čtení běží v labu |
| Kolekce run | karta sféry jako hlubší vrstva u runy; napřed ukázka, pak rozhodnutí (H9, H100) | ✅ směr |

## 3. Jádro (platí pro všechno ve V4)
| id | zásada |
|---|---|
| 4J1 | zrcadlo, ne orákulum: nic nepředpovídá |
| 4J2 | žádné tvrzení o člověku (co cítí, ví, prožívá); výrok o tom, co dělá runa (*„the runes remind…“*), tvrzení o člověku není a smí (D 2026-12-05 (10) T2) |
| 4J3 | žádný pokyn, co má člověk v životě udělat; podmíněné pozorování (*„když X, stane se Y“*) a pozvání podívat se smí (T5) |
| 4J4 | čtení stojí na hmotném obrazu runy. **Runa dne, ✦, Zrcadlo ani Lucerna obraz nemají** (H77, H104, H101, H119) |
| 4J5 | těžká runa (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) bez útěchy — zjemnění, slibu, falešné naděje; co zůstane a „není to konec“ z ownerova popisu runy smí (T3). Zkouška: dává věta ztrátě smysl nebo slibuje lepší konec? Ano → útěcha |
| 4J6 | Rúnarův hlas: věcný, klidný, bez klišé |
| 4J7 | islandština psaná islandsky a ověřená nástroji (Greynir, korpus) |
| 4J8 | definice runy chybou není — kde a jak ji použít, se určí u každého místa čtení zvlášť (T4, směr). Dnes: věta 2 runu pojmenuje uvnitř děje, definice ve čtení není (H116, H127) |
| 4J9 | žádný terapeutický slovník |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |
| 4J11 | **pointa ano, verdikt o životě ne** (T9, D 2026-12-05 (12)): pointa sváže, co se v obraze stalo viditelným; verdikt rozhodne, co v životě čtenáře je, bude nebo co musí udělat. Zkouška: dá se věta říct, aniž víme cokoli o čtenářově životě? Ano → pointa |
Z v2 zůstává zákaz tvrdit něco o čtenáři (NO COLD READING). Ostatní zákazy a podezřelá slova (S01–S15 v `docs/kostra/KOSTRA.md`) platí, dokud je neprověříme (42); vada se řeší napřed vstupem, ne zákazem (H18, H74).
Figura „X does not Y; it only Z“ smí: vadí jen opakovaná stavba ve všech textech a popření, které utěšuje těžkou runu (H74, 4J5).

## 4. Obsah runy: vrstvy, sféry, obrazy — celý systém v [system-obrazu.md](system-obrazu.md)
- **Jak tomu lab rozumí** (H56, H57): runa má několik **sil** (vrstev) — každá znamená něco v lidském životě a dá se ukázat víc fyzickými podobami. **Sféra** je jeden děj mezi těmi silami (u Hagalazu: síla zvenčí během chvíle změní, na co
  se člověk spoléhal) — proto má runa víc sfér a každá ukazuje jinou stránku. **Obraz** postaví ten děj na místo, které člověk zná, a má mít dynamiku mezi silami; nemusí to být činnost, čtenář může být pozorovatel (H55, H92).
- **Podtext** (H100, H111): co je v obraze, má něco představovat z lidské situace (prasklina v oblíbeném hrnku není závada na nádobí). Každé slovo umíme vysvětlit a má si místo zasloužit, ne však za každou cenu (atmosféra smí); ověří se testem.
  Data: [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json), [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json); hlídá
  `scripts/verify_obrazy_navrh.js`.
- **Zdroj významu runy:** ownerovy popisy run (`RUNAR_POPISY_RUN.md`) jsou výchozí zdroj, ne jediný — síly a sféry z nich berou citace,
  ale lidských situací je víc a další zdroje (klíčová slova v2, mytologie, cesty run, moderní významy) se proti nim ověří (H61).
- **Sféry:** runa jich má tolik, kolik jí význam dovolí (H3), ale začíná se málem, aby člověk poznal, na co kliknout, a přidává se postupně; jméno je srozumitelné i bez znalosti run (H120); sféra je směr, kterým se na runu dá podívat, a má člověka zaujmout (H12);
  záměna s jinou runou není vada, protože člověk ví, jakou runu táhl (H32, D 2026-11-28 (1)); Kenaz bez sféry nemoci (H8).
- **Dva druhy ownerových vzorů** (H58, H59): **vzor citu** — malé dítě dá poslední sušenku, kterou má samo rádo; je to gesto, chce se podělit (H109). Je to měřítko, ne podmínka každého obrazu ani předloha ke kopírování. **Vzory prostředí** (chůze po
  pláži, výšlap, cesta lesem, oheň v krbu) jsou místa, která zná skoro každý; samy o runě nic neříkají. Pochválené obrazy: [knihovna/pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json).
- **Lidská situace (archetyp situace) není obraz** (H75, H79, H82; katalog [knihovna/lidske-situace.md](knihovna/lidske-situace.md)): jak lidé reagují se neskládá z vrstev a větu 1 nenahradí. Její místo je **Zrcadlo** (H101), dál Ask a karta sféry (H100); ve větách 2 a 3 jen
  jako podklad (návrh labu). Má v sobě víc možností, dobrých i těžkých. Runy popisujeme dnešním životem: příroda islandská, situace dnešní, bez techniky (D 2026-12-02 (5)): termoska, spacák nebo teplá bunda smí, auto, telefon, traktor ne (H130).
- **Obraz** je jednotka knihovny pod sférou: Rúnar vybírá ten, který člověk ještě nečetl, model ho jen upraví (H17); když člověk přečte všechny
  obrazy sféry, jede se znovu od začátku (H62). Týž začátek obrazu smí mít i jiná runa: věty 2–4 pak ukážou týž děj odjinud (H96). Začít se dá se 2–3 sférami a přidávat (H95). Dobré starší obrazy zůstanou, většina se opraví podle systému, další vzniknou nově (H24, H49).
- **Obraz:** sada obrazů runy rozmanitá — stejné čtení dvakrát odradí (H2); dodáváme ho my a model ho jen upravuje, protože
  ověřit (i islandsky) jde jen hotový text (H14, H23); člověk se v něm má poznat, pohlednice nestačí (H51, H54); napřed 1–3 nejsilnější
  obrazy se sférami jako základ (H51; „na sféru“ je výklad labu); hmota z **pěti domén** — Land (krajina), Craft (řemeslo), Hearth (dům a oheň), Wayfaring (cesta), Body (tělo) — ne jen Land a Craft; moderní technika zatím ne (D 2026-12-02 (5)); roční období zatím neřešíme plošně, kde ho runa potřebuje (Isa, zimní věta Wunja), smí být (H38, H112); **svátek** smí: jen týden před ním a po něm a každému nejvýš jednou za rok (H98); žádný údaj, jak dlouho to trvá — model ho vezme jako téma (H76);
  počtu se vyhnout, když není potřeba, a fyzika musí sedět (H92, [system-obrazu.md](system-obrazu.md) oddíl 9); **nejvýš 16 slov**, kolem 10 orientačně — delší je příběh, který model převypráví; kratší projde, když splní kritéria tvorby (D 2026-12-05 (12), (13)).
- **Co model s obrazem udělá:** obraz vždy dá do věty 1, často doslova, a přidá 5–7 vlastních slov (okolí, detail, co chce úhel); když
  obraz nemá, na co úhel nebo věta 3 ukáže, model to vymyslí. Proto se u každého obrazu napřed zapíše odhad (system-obrazu.md oddíl 8, H64).
- **Souboj sil — hypotéza, ověřuje se u každé sféry** (H71): sféra = dvě síly táhnou proti sobě. Co to znamená pro čtení: když obraz
  ukáže souboj ještě nerozhodnutý (zrnko tlačí, chůze pokračuje), mají věty 2–4 kam gradovat; když věta 1 ukáže celý děj, čtení se točí
  v kruhu (zrnko: *size → small → large*). **Ověřeno 2026-12-05** na 13 sférách: tah proti (stín) má každá, přímo v obraze jde souboj
  ukázat jen u 3; u 4 jedna síla vyhraje vždy, protože to je runa, u 6 je sféra stav nebo odhalení a tah žije až ve větě 3 (rozbor
  [kruh-rozbor.md](kruh-rozbor.md) oddíl 14). Každá sféra nese zápis `souboj` v `knihovna/sfery-vrstvy.json`; nová bez něj neprojde strojem.
- **Známky u zdroje:** každý vstup, nejen obraz, má známku přímo v datech, aby se hodnocení neztratilo v chatu (H39); známku A dává jen owner (pravidlo labu;
  [knihovna/README.md](knihovna/README.md)).

| runa | vrstvy a sféry | obrazy | stav |
|---|---|---|---|
| Kenaz | **3 sféry** (H120): What the Light Shows (co tu bylo celou dobu, dostane obrys) · Taking Shape (něco vzniká a materiál má taky co říct) · Keeping the Flame (co dostane péči, žije). Dřívější S4–S7 jsou napětí a obrazy pod nimi; význam, napětí a návrh runy dne: [kenaz-tri-sfery.md](../2026-12-08-sfery-kontrola/kenaz-tri-sfery.md) | obrazy zůstávají, nový se přidává vedle starého (H97, D 2026-12-07 (2)); **v appce a v knihovně jsou zatím štítky S1–S7** | ✅ sféry; znění napětí čeká na ownera |
| Hagalaz | 6 vrstev, 3 sféry | 3 — ukázka systému (vlna na pláži, pobřeží po bouři, sesuv na výstupu); citová váha u vlny malá | 🔶 čeká na ownera |
| Isa, Raidho, Gebo | vrstvy a sféry | žádné — 12 obrazů owner odmítl 2026-12-03 (`knihovna/stare/`) | 🔶 |

## 5. Single čtení (věty) — dramaturgie čtyř vět
Owner 2026-12-03 přijal opravu od Gemini jako platnou (H57); dramaturgie pochází z metodiky, kterou owner předal 2026-12-02
([../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md)).
Obraz dodáváme my, věty 2–4 píše model ze vstupů (H14, H23, H127). **Celé čtení zůstává v obraze**, na lidi ho překládá až Zrcadlo (H127); samo musí být úplné, protože pro část lidí tady výklad skoro končí. **Každou větu před ownerem i před appkou přečte slepý čtenář** (H132): co natočí kamera, není-li něco tam, kde být nemůže, a u vět o lidech, jestli nezní jako výčitka tomu, komu je těžko; věta s výjimkou vadou není. Pevný pokyn a vzory: [../../slepy-ctenar.md](../../slepy-ctenar.md).
| věta | co dělá | stav |
|---|---|---|
| 1 vstupní brána | hotový obraz z knihovny se všemi silami sféry; model ho smí jen upravit. Kde to sféra unese, začne obraz **ve chvíli, kdy ještě není rozhodnuto**, a pokračování dostane až věta 3 (H87). **Úhel** smí měnit, odkud se na obraz díváme, ale musí držet jeho podstatu (H105); zkoušelo se i bez něj (H29), Kenaz s plánem vět ho dnes nemá | ✅; úhel 🔶 zkouší se |
| 2 runa v ději | pojmenuje runu **uvnitř děje z věty 1** a řekne, co v něm dělá, neosobně a bez slovníkové definice (H127; mění H57, kde tahle věta překládala obraz na lidský princip). Vzor: *„Kenaz teď svítí na tu stránku…“* | ✅; **v appce je ještě starý pokyn** „jedna věta o lidech“ a čtení v ní říkají „you“ |
| význam runy staticky | **ve čtení definice ani historický výklad runy nebude** (H116). Statický text o runě je něco jiného a patří mimo čtení; kandidát jsou dnešní texty runy dne, až je nahradí V4 (BACKLOG) | ✅ směr; místo neurčené |
| 3 posun | zapojí další sílu obrazu a **zůstane v ději**; kulisy věty 1 neopakuje. Dostane **pokračování z losu**: jednou vyhraje jedna síla, podruhé druhá (H87), takže týž obraz dá příště jiné čtení (H131). U činu se něco stane, u krajiny se ukáže další detail, u odhalení se věc nezmění, ale už nejde nevidět. Cena může být vidět (kdo jde pro dřevo, přijde o místo u ohně), podmínkou není: smí to být i něco, co nic nestojí a ostatním udělá radost. Žádné pokračování není to správné (🔶 lab). Vzor všech vět a proč: [kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) oddíl 6 (H88) | 🔶 ukázky owner pochválil; Kenaz B a G k testu v appce od v5.45 |
| 4 závěrečný hrot | otevřená, neosobní otázka **uvnitř obrazu** (H57, H127), patří k větvi z věty 3. Ve čtení je vždy, i když má Lucerna 2 vlastní; ta se ptá na skutečný den. Nesmí opakovat ✦ (H104). Že se má ptát na místo zlomu, je návrh Gemini; owner neví, jak přesně má znít (H90). Jen tady smí působit emoce (oddíl 6). **Hypotéza k testu (H69):** stejný obraz má příště skončit jiným závěrem, aby se napříč čteními ukázaly různé způsoby, jak runu číst (4J10). V systému to znamená ke každé sféře **sadu napětí** pro větu 4 a los jednoho na čtení. Základ je aspoň jedno napětí na sféru (Kenaz A–H ho má), pak se přidávají další (H72). Kolik se závěry opravdu liší, ukáže test. Že věta 4 vede do Lucerny (dřív Ask), je verze Gemini k testu (H65); dnes mezi nimi stojí ✦, nebo Zrcadlo (H126) | 🔶 neověřeno — ukáže test |
| myšlenka ✦ | věta pod čtením, kterou si člověk odnese (H66). **Má ji Rune Seeker; od Standardu ji nahrazuje Zrcadlo** (H126), aby pod sebou nestály dvě obecné věty. **Co to znamená v systému:** každá sféra dostane zapsaný **princip** — jak se na věc dívat o krok dál, než ukazuje děj obrazu (u zrnka v botě: dívat se o krok dopředu, ne jen na bolest pod patou). Z principu se dopředu píše runa dne a model z něj skládá ✦; ✦ proto nesmí shrnout obraz ani zopakovat větu 4 — je to jeho **hlubší význam bez obrazu** (H78, H104), žádné věci ze scény; přidá směr, který v obraze není. Tvar: otázka nebo postřeh do 12 slov, bez příkazu (4J3); bez přilepeného dovětku na čtenáře („…including you“), závěr si udělá sám (H93). Zdroj je princip sféry, ne Kolekce. Dnes model bere zdroj ✦ z odstavce runy v Kolekci nebo z myšlenky sféry, z obrazu nikdy (`_thoughtLine`) | ✅ směr; principy sfér zapsané nejsou, test ne |
| každá věta | **Klec slovníku** (H89): u Kenazu se všechno točilo kolem slov ohně a to nás omezuje; jde to říct i jinak. Jak z ní ven, navrhl lab a owner to nepotvrdil: věci z obrazu jen do vět 1 a 3, ostatní zdroje mluví o člověku; slova modelu nedáváme, místo abychom je zakazovali. Každá věta dostane vlastní vstup, který ji mírně pozmění, aby dvě čtení téže runy nezněla stejně (H20) | problém ✅, řešení 🔶 běží u Kenazu |
| osoba | **není rozhodnutá**: zkusí se bez „you“ (H27) a s „you“ jako pozorovatelem (H46); owner neví, co se bude víc líbit. Roli čtenáře (v ději, pozorovatel, jen čtenář) určuje obraz. Čtení Kenazu v appce dnes „you“ mají | 🔶 zkouší se (24) |
Testy T2–T4b měřily starší podobu vět; jejich data platí jako údaj o modelu, ne jako rozhodnutí o dramaturgii. Z v2 víme, že model bere
vstup doslova — obraz v knihovně musí být napsaný tak, jak má zaznít, a slovo emoce mu nedáváme, jinak ho vysloví (S08, S12; H21).

## 6. Emoce
- **Obraz a věty 1–3 se podle emoce nemění:** obraz je ověřený (síly, islandština) a věta typu „nevšimne si, protože je rozrušený“ by tvrdila
  něco o člověku (4J2, 4J7). Emoce smí působit jen ve **větě 4** (tvar konce, směr pohledu) nebo v **jedné větě mimo čtení**, když ji člověk
  zvolí (H57). Owner schválil vzor takové věty: obraz z obrazu runy (mokré dřevo místo suchého polena — potřebuje čas, než začne hřát),
  podaný jako možnost „někdy…“, bez tvrzení o čtenáři ([../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md)).
- Emoce je **jediný vstup před čtením** a nahradí dnešní výběr hledání a času (H103, H5); owner se klonil i k emoci po čtení, rozhodne test (H22); jak ji použít, se staví proti tomu, co z v2 víme o modelu a co v2 s emocí
  dělala, ne od nuly (H25).
- **Emoce a konec čtení — později** (H73): emoce může tvarovat větu 4 (která stránka sféry, jak ostrý konec). **Myšlenka ✦ se podle nálady nemění** (H119). Zkusí se až
  potom, co bude hotové a změřené čtení bez emocí.
- Modelu se emoce nepojmenuje (H21); řádek tónu v zadání nic nezměnil, proto pryč (H47, měřeno v T4); **pět nálad**: nadšení · klid · napětí · nejistota · únava (H118, H103, H15).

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
od 2026-12-05 to hlavní, co si člověk odnese — oddíl 5, H66), 15 (runa dne = destilát sféry — oddíl 2, H67). Uzavřeno 2026-12-08: 47 (větu 4 u obrazu lab odvodil z chyb Gemini; platí řádek věty 4), 50 (souhrn týdne — do BACKLOGu), 2, 3 a 14 (pět nálad a pět jevišť, H118), 45 (poznámka u čtení — do BACKLOGu). Uzavřeno 2026-12-11: 51 (tarify, H126), 52 (čtení v obraze, H127). Uzavřeno 2026-12-07: 44 (sváteční obrazy — ano, oddíl 4, H98). Uzavřeno 2026-12-06: 43 (tichý předpoklad jako pole sféry — nezavádí se, práci dělá napětí sféry; rozbor je v archivu).
| # | otevřené | odkud |
|---|---|---|
| 4, 5 | třídění podkladů V4 do `docs/v4/` a šablona pro vstupy zvenku | konzultace/sfery-2026-11-27-rozbor.md |
| 8 | obecná osoba (*someone who…*) proti postavě ve větě 3 | pokracovani-obrazu.md |
| 11, 12 | čas („pro kdy“) a jméno člověka ve V4 | v2-v4-rozbor.md |
| 13 | co smí model změnit v hotovém islandském obraze a jak se to ověří | oddíl 5 |
| 15b | sféry 25 run: mapu od Gemini (68) projít podle popisů run a opravit překryvy | H124, retezec-gemini.md oddíl 5 |
| 16 | otázky k sebepoznání — pořadí testů tří cest | H16 |
| 17 | volné čtení bez sféry | plan-testu.md T7 |
| 24 | osoba čtení: bez „you“, nebo s „you“ jako pozorovatelem; T4 už proběhl, srovnání chybí | H27, H46 |
| 28 | slepé řazení T4 ownerem (list k dispozici) | t4/slepe-razeni.md |
| 37 | **sféry a vrstvy Isa, Raidho, Gebo, Hagalaz** — schválit; pak obrazy podle systému | oddíl 4 |
| 40 | **Ask ve V4:** co dát modelu, aby přidal, co čtení neřeklo — dnes 32 ze 46 vět odpovědi opakuje čtení (měření CODE-tune, jeden soudce, n 12); v produkci se nemění. Nápad k testu: Ask sáhne po tom, co čtení neukázalo — druhé pokračování obrazu nebo druhá strana lidské situace (Gemini 2026-12-06, lab) | D 2026-12-05 (7), BACKLOG 9ae64c17 |
| 48 | jestli v Lucerně zůstane výběr „co hledáš“; řeší se, až bude hotové to předtím | H19, H118 |
| 53 | **Lucerna 1:** styl Gemini „zvenku × zevnitř“ proti opravě labu „podle čeho se to pozná“; u každé ukázky obě, owner porovná | retezec-gemini.md oddíl 3 bod 2 |
| 54 | **předané světlo nepatří do Keeping the Flame:** ostatní obrazy spojuje „něco potřebuje ruku, přijde někdo?“, tohle je dát a neztratit. Návrh: vlastní sféra | retezec-gemini.md oddíl 14 |
| 55 | **čtení bez sféry** (tok single ho dovoluje, viz i 17): Zrcadlo i Lucerna se píšou ke sféře. Návrh Gemini, lab souhlasí: když člověk sféru nevybere, vybere ji Rúnar | oddíl 2, retezec-gemini.md oddíl 14 |
| 56 | **kdo píše Lucernu 1 a 2:** hotové texty, nebo model; jedna Lucerna 2 na sféru, nebo ke každé volbě | retezec-gemini.md oddíl 3 bod 11 |
| 57 | **čím vrstva končí:** kdo skončí u ✦ nebo Lucerny 1, konec Lucerny 2 neuvidí; návrh pro Lucernu 2: otázka, která se neptá na to, co tíží | H128, retezec-gemini.md oddíl 10 a 14 |
| 58 | **co se uloží do deníku:** dnes čtení a ✦; Zrcadlo a Lucerna nikde popsané nejsou | oddíl 2 |
| 59 | **nálada** je jediný vstup a zatím nic nemění; lab: smí jen zjemnit, nikdy přitvrdit | oddíl 6, retezec-gemini.md oddíl 11 |
| 61 | **deset vět děje v appce neprošlo slepým čtením**; nové znění čeká na ownera | knihovna/vety-zkouska.json, retezec-gemini.md oddíl 14 |
| 60 | **zkoušky pro Zrcadlo a Lucernu** nejsou; islandština nového řetězu taky ne | oddíl 7, retezec-gemini.md oddíl 13 |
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
| kruh | [kruh-rozbor.md](kruh-rozbor.md) | ownerovy zprávy O1–O9 proti kostře, souboj sil, „o krok dál“, **kontrola celého kruhu (oddíl 18)** | ✅ |
| **celý řetěz od runy dne po Lucernu 2** | [retezec-gemini.md](retezec-gemini.md) | platná verze z 2026-12-10 a 11, chyby a opravy, ukázky Gebo a Kenaz, opěrný bod, vzorce, posun, mapa 68 sfér | ✅ |
| Zrcadlo a Lucerna | [zrcadlo-lucerna.md](zrcadlo-lucerna.md) | úkol, vzor, co řekl owner a co jen Gemini, ukázka na S2 | 📦 starší krok, platí jen co je v řetězu |
| co z výkladu chceme dostat | [zrcadleni-psychologie.md](zrcadleni-psychologie.md) | psychologie zrcadlení (Gemini 2026-12-09): roviny odrazu, tři vrstvy hloubky, hranice proti manipulaci; názor ke každému návrhu | 📦 rešerše v oddílu 7 a 9 platí, zbytek nahradil řetěz |
| deník a týden | [souhrn týdne](../2026-11-19-souhrn-tydne/README.md) · BACKLOG „Deník runy dne“, „Souhrn týdne“ | první ukázky souhrnu, co z deníku už běží | 📦 |
| Kenaz rozebraný | [kenaz-rozbor.md](../2026-12-01-kenaz-sfery/kenaz-rozbor.md) · [kenaz-skladacka.md](../2026-12-01-kenaz-sfery/kenaz-skladacka.md) · [kenaz-vety-navrh.md](../2026-12-01-kenaz-sfery/kenaz-vety-navrh.md) · [kenaz-obrazy-ze-skladacky.md](../2026-12-01-kenaz-sfery/kenaz-obrazy-ze-skladacky.md) | jádra, vrstvy, stíny a metoda · sféry a otázky · **zdroje vět, napětí každé sféry, vzor co od které věty chceme** · obrazy | ✅ zkušební runa |
| Kenaz v produkci | [README.md](../2026-12-01-kenaz-sfery/README.md) · [obrazy-navrh.json](../2026-12-01-kenaz-sfery/obrazy-navrh.json) · [sfery-data.json](../2026-12-01-kenaz-sfery/sfery-data.json) | test P22, obrazy a řízení sfér S1–S3 | ✅ |
| runa dne | [runa-dne.md](runa-dne.md) (oddíl 0 = co platí) | pravidla se zdrojem a stavem; věty z napětí sféry pro Kenaz; starší návrhy | ✅ |
| runa dne, starší lab | [lab 2026-11-14](../2026-11-14-runa-dne/README.md) | knihovna, která dnes běží v appce | 📦 |
| lidské situace | [knihovna/lidske-situace.md](knihovna/lidske-situace.md) | **archetypy situací** s oporou v popisech run; Kenaz má jednu ke každé sféře | ✅ protříděno 2026-12-06 |
| proč se člověk pozná | [proc-se-clovek-pozna.md](../2026-12-01-kenaz-sfery/proc-se-clovek-pozna.md) · [zasady-pusobeni.md](zasady-pusobeni.md) | pět znaků obrazu, výzkum · jak má Rúnar působit | 📦 |
| napětí 25 run | [napeti/README.md](../2026-11-09-v2-vyklad-z-v3/napeti/README.md) · [obrazy-77-pro-gpt.md](../2026-11-09-v2-vyklad-z-v3/napeti/obrazy-77-pro-gpt.md) | mechanismus a **napětí každé runy jednou větou**, 77 obrazů | 📦 pro sféry dalších run |
| významy run | [moderni-vyznamy-25-zdroj.md](../2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md) · [zdroj-gpt-2026-11-02-az-04.md](../2026-10-23-v3-charakter/zdroj-gpt-2026-11-02-az-04.md) · [cesty-25-run-v2.md](../2026-11-23-kostra-cteni/cesty-25-run-v2.md) · [inventura-aspekty-sfery.md](inventura-aspekty-sfery.md) | dnešní významy a stíny · výklady s otázkou · cesty · stránky run v bance v2 | 📦 |
| kontrola sfér | [2026-12-08-sfery-kontrola](../2026-12-08-sfery-kontrola/README.md) | sféry proti původním rozhovorům: počet, jména, kdo vybírá; proč osm a jak ke třem · [kenaz-tri-sfery.md](../2026-12-08-sfery-kontrola/kenaz-tri-sfery.md): napětí, runa dne, nálezy k Zrcadlu | ✅ sféry, 🔶 znění |
| sféry a vrstvy | [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json) | Hagalaz, Isa, Raidho, Gebo, **Kenaz** (6 sil, 7 sfér), Jera a Othila (jedna sféra) | 🔶 |
| obraz | [system-obrazu.md](system-obrazu.md) · `docs/postup-obraz.md` · [pruchod-chata.md](pruchod-chata.md) | jak vzniká · pravidla věty · jeden obraz celou cestou | ✅ |
| obrazy a známky | [knihovna/README.md](knihovna/README.md) · [obrazy-navrh.json](knihovna/obrazy-navrh.json) · [obrazy.json](knihovna/obrazy.json) · [pochvalene-obrazy.json](knihovna/pochvalene-obrazy.json) · [prehled.md](knihovna/prehled.md) · [navrh-prepracovani.md](knihovna/navrh-prepracovani.md) · [vety-zkouska.json](knihovna/vety-zkouska.json) (slepé čtení vět děje v appce) | návrhy, banka se známkami, co owner pochválil; odmítnuté ve `stare/` | ✅ |
| co owner na obrazech chválí | [krok43-obrazy-dnesni-doba.md](../2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md) · [rozbor-pochvalenych-cteni.md](../2026-11-09-v2-vyklad-z-v3/napeti/rozbor-pochvalenych-cteni.md) · [cil-a-vzory.md](../2026-10-23-v3-charakter/cil-a-vzory.md) · [pravdivost obrazů](../2026-12-02-pravdivost-obrazu/README.md) | dnešní doba, pochválená čtení, vzorové věty, co v bance není pravda | 📦 |
| věty 2–4 | [pokracovani-obrazu.md](pokracovani-obrazu.md) | jeden obraz, víc pokračování | 📦 k testu |
| emoce | [emoce.md](emoce.md) · [emoce-ve-cteni-resers.md](emoce-ve-cteni-resers.md) | sada emocí, kam ve výkladu dosedají | 📦 až po čtení bez emocí |
| jak se chová model | [pro-gpt-gemini.md](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md) ([README](../2026-11-27-jak-model-pracuje/README.md)) · [co-pridava-model.md](co-pridava-model.md) · [rozklad čtení](../2026-12-04-rozklad-ca12831e/README.md) · [rozbor hlášení](../2026-12-01-rozbor-hlaseni/README.md) | co dělá se vstupem, co přidává sám, druhy vad | ✅ |
| zákazy | [audit zákazů](../2026-12-05-zakazy-audit/README.md) | co Rúnarovi brání mluvit líp | ✅ otevřené 42 |
| testy | [plan-testu.md](plan-testu.md) · oddíl 7 · [test-zameny/](test-zameny/README.md) | pořadí a co který rozhodne | ✅ |
| v2 × V4 | [v4-v2-mapa.md](v4-v2-mapa.md) · [v2-v4-rozbor.md](v2-v4-rozbor.md) | co už máme ve v2 pod jiným jménem | 📦 pro přechod do kódu |
| výklady | [lab výkladů](../2026-12-06-vyklady-myslenka/README.md) | oddíl 0: pořadí zkoušek; oddíly 1–16 historie (závěry a ✦ ve v2, druhy výkladu, návrh G — ⛔ proti H103) | ✅ oddíl 0, 📦 zbytek |
| stavba kostry (návrh) | [kostra-stavba-navrh.md](kostra-stavba-navrh.md) | proč dokumenty o V4 vznikají mimo kostru, varianty, doporučení; nic nemění | 🔶 čeká na ownera |
| rozhovory s Gemini a GPT | [konzultace/README.md](konzultace/README.md) | rejstřík: téma a kde je zpracované | ✅ |
| zrušené a překonané | `docs/archive/v4/` | tichý předpoklad · runa dne oddíly 2–9 · 25 vět runy dne · text pro GPT a Gemini z 2026-11-27 | ❌ nebrat |
| původ pravidel | [kostra-v4-historie.md](kostra-v4-historie.md) · [kostra-v4-zdroje.json](kostra-v4-zdroje.json) · [owner-slova-gemini.json](konzultace/owner-slova-gemini.json) · [README.md](README.md) | ownerova slova doslova, typ a ověření · vstup do složky | ✅ |

**❓ Nezařazené — projít, až se dělá ta část** (nic se nemaže):
| co | proč visí | kdy projít |
|---|---|---|
| kroky 1–47 labu V3 ([v3-k-ledu.md](../2026-10-23-v3-charakter/v3-k-ledu.md)) | pro V4 je vytažené jen to, co je v mapě výš; druhá strana runy (kroky 39–41) a poloha čtenáře (krok 44) patří k větám 2–4 | před testem vět 2–4 |
| lab v2 z V3 ([README](../2026-11-09-v2-vyklad-z-v3/README.md)), výměna prostředí v obraze ([obrazy-jadro-a-prostredi.md](../2026-11-09-v2-vyklad-z-v3/obrazy-jadro-a-prostredi.md)) | jádro obrazu zůstane, mění se místo; owner 2026-12-07 přidal výměnu jednoho prvku (system-obrazu.md oddíl 9) | až budou obrazy Kenazu schválené |
