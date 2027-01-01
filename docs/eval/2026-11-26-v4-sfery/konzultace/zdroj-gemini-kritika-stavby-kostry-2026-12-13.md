# Gemini — kritika návrhu stavby kostry V4 (2026-12-13), doslova

**Zdroj:** owner vložil do chatu CODE-tune 2026-12-13 večer jen se slovy *„od gemini.“* Gemini dostal návrh
[../kostra-stavba-navrh.md](../podklady/kostra-stavba-navrh.md) (`[cite: 2]`) a kostru (`[cite: 1]`). Je to tvrzení jiného modelu, ne rozhodnutí ownera.
**Zpracováno:** [../kostra-stavba-navrh.md](../podklady/kostra-stavba-navrh.md) oddíl 10 (první odpověď) a oddíl 11 (druhá odpověď, na verzi 2;
owner ji vložil bez vlastních slov, `[cite: 3]` = verze 2 návrhu).

---

Claudova diagnóza problému sedí (dlouhé řádky, rozpadlá pravda, slepé kontroly), ale jeho řešení přestřeluje v byrokracii[cite: 2]. Snaží se z živého, otevřeného systému udělat uzavřený proces řízený zákazovými hooky.

Kritika Claudova návrhu

* Past „hookového pekla“ (body B, G, citace s H): Stop-hook, který nepustí konec tahu, dokud session neupraví historii nebo nenapíše omluvenku, v otevřeném systému nefunguje[cite: 2]. Když za pochodu přemýšlíš nahlas v labu, session buď ztratí čas bojem s hookem, nebo začne psát formální výmluvy („bez nového rozhodnutí, protože...“), jen aby prošla.
* Předčasná formalizace: Nutit zápis do historie v tomtéž tahu předpokládá, že každá tvoje věta v labu je finální architektonické rozhodnutí[cite: 2]. V otevřeném systému ale dneska něco zkusíš a pozítří to zahodíš. Okamžitý zápis jen přesune nepořádek z labu do historie.
* Slepá ulička přísných karet („stejné H ve dvou kartách = FAIL“): Rozdělení čistě podle pojmů řeší otázku „co je ✦?“, ale rozbíjí celkový tok („co se děje od rána do večera?“)[cite: 2]. Pravidla jdou napříč (tarify ovlivňují ✦, Zrcadlo i výklady). Tvrdý zákaz duplicity donutí session hádat se, do které karty pravidlo patří, a vyrobí pavučinu odkazů.
* Kontrola formy místo obsahu: Claude sám přiznává, že stroj nepozná, když session pravidlo zapíše špatně[cite: 2]. Přesto navrhuje šest vrstev mechanických kontrol, které hlídají jen to, jestli je někde nalepené číslo `H`[cite: 2].

Lepší řešení (pro otevřený a měnící se systém)
Místo tvrdého blokování práce v labech je lepší tvrdá hranice jen kolem samotné kostry a lehký, otevřený provoz všude kolem.

1. Karty pojmů ANO, ale se stavem zralosti (místo nuceného zápisu hned)

* Karty pojmů a tahání živých hodnot produkce přímo z kódu přes `uz_vime.js` je nejlepší část návrhu — to ber[cite: 2].
* Každá karta má ale nahoře stav: `STABILNÍ` (platí), `V POHYBU` (aktuálně se mění v labu X) nebo `ODLOŽENO`.
* Výsledek: Když dva dny ladíš výklady v labu, nikdo nemusí v každém tahu přepisovat historii. Na kartě `vyklady.md` jen svítí `V POHYBU → viz lab výkladů`. Ostatní session okamžitě vědí, že se to hýbe a nemají se o to opírat. Do historie a stavu `STABILNÍ` se to přelije najednou, až se prach usadí. <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->

2. Rozcestník = Tok (Kruh) + Jádro, ne jen seznam odkazů

* Rozcestník nemá být jen hloupý rejstřík souborů[cite: 2]. Nech v něm stručný Kruh (max 30 řádků: Runa dne → Single → ✦/Zrcadlo → Lucerna → Deník) a Jádro (4J1–4J11)[cite: 1].
* Detaily patří do karet pojmů. Křížová pravidla neblokuj přes `FAIL` — jen urči, kde je hlavní zdroj, a jinde dej krátký odkaz.

3. Místo Stop-hooku (B) zaveď `inbox.md` <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->

* Laby nech volné — nehlídej v nich H-čísla u každé citace ani hlavičky `patří k:`. Stačí pravidlo, že každý lab má nahoře jasnou hlavičku: „PRACOVNÍ LAB — neplatí, dokud není v kartě kostry“.
* Když v labu padne důležité rozhodnutí, session ho jen hodí jako odrážku do jednoho souboru `kostra-v4/inbox.md` (s odkazem na lab). <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->
* Jednou za čas (nebo před novou fází) se `inbox.md` hromadně uklidí do karet a historie. Nezpomaluje to práci za pochodu, ale nic se neztratí. <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->

Jak odpovědět na Claudovy 4 otázky

1. Zápis do historie v tomtéž tahu a citace v labu jen s H: Ne. Je to moc těžkopádné pro živý vývoj. Místo blokování tahu (stop-hook) raději lehký `inbox.md` pro nová rozhodnutí a jasné označení labů jako pracovních (neplatných). <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->
2. Rozdělit kostru na rozcestník a karty pojmů (začít ✦): Ano. Včetně tahání aktuálního stavu appky přímo z kódu a přesunu H-čísel na konec řádku[cite: 2]. Přidat na každou kartu stav (`STABILNÍ` / `V POHYBU`), a rozcestník nechat jako stručný tok + jádro.
3. Kostra stromu (CODE-tree) a slepý čtenář jen jako odkaz v mapě: Ano. Mají vlastní lane, netahat jejich obsah do kostry V4, jen je mít v mapě a přejmenovat „kostru stromu“ (nebo důsledně psát „Kostra V4“), ať se nepletou názvy[cite: 2].
4. Začít prvním krokem (kontroly a připomínka při zápisu): Jen částečně. Připomínka při zápisu (G) jako neblokující upozornění a rozšíření kontroly mapy na celé `docs/` ano[cite: 2]. Tvrdý stop-hook (B) a zákaz citací bez H v labech vynechat — raději rovnou zkusit vzorovou kartu myšlenky ✦ a ověřit, jak se s ní pracuje.

---

## Druhá odpověď (na verzi 2 návrhu, owner ji vložil 2026-12-13 bez vlastních slov)

Claudův protiargument s `docs/inbox/` sedí — čtyřměsíční zkušenost z repa je jasný důkaz, že „uklidí se později“ u vás nefunguje[cite: 3]. Verze 2 je už velmi blízko dobrému řešení, ale pořád má dvě slepá místa:

1. Nový pojem bez karty: Když v labu vznikne úplně nová věc (jako kdysi Zrcadlo), kontrola „lab musí mít kartu `V POHYBU`“ tě donutí zakládat kartu dřív, než vůbec víš, jestli ten pojem přežije.
2. Slepota pro člověka: Pokud `uz_vime.js` tiskne živé hodnoty z kódu jen do terminálu, ty jako člověk při otevření karty v editoru uvidíš jen názvy proměnných (`TIERS.*.reading_thought`), ne realitu[cite: 3].

Tady jsou tři další (nebo doplňující) řešení, která jdou pro váš multi-agentní systém zkombinovat:

Řešení 1: Auto-generovaný blok z kódu přímo v kartě (vylepšení Verze 2)
Místo aby živé hodnoty z kódu tiskl jen skript `uz_vime.js`, pre-commit skript automaticky přepíše v každé kartě sekci mezi značkami `<!-- AUTO:CODE --> ... <!-- /AUTO:CODE -->`.

* Jak to funguje: V kartě ✦ je odkaz na `TIERS.*.reading_thought`. Při commitu kódu skript sám doplní tabulku: Free: NE | Rune Seeker: ANO | Standard: ANO | Premium: ANO.
* Výhoda: Karta je čitelná napřímo pro tebe i pro každého agenta bez nutnosti spouštět skripty, a přitom nemůže zastarat.

Řešení 2: „Pracovní stůl“ místo předčasného zakládání karet
Kromě stabilních karet existuje jeden krátký soubor `NA-STOLE.md` (max 5–10 řádků: co se právě teď řeší a v jakém labu). <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->

* Jak to funguje: Když se pracuje na existujícím pojmu (výklady), přepne se jeho karta na `V POHYBU → lab`. Když vzniká úplně nový nápad bez karty, napíše se jeden řádek do `NA-STOLE.md`. <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->
* Výhoda: Systém zůstává plně otevřený pro nové nápady za pochodu, ale pořád existuje jedno jediné místo, kde ostatní session vidí, na čem se dělá.

Řešení 3: Nulová ruční údržba přes `git log` (alternativa k ručnímu `V POHYBU`)
Místo aby session ručně přepínala stav karty na `V POHYBU`, skript si při startu session (nebo v `uz_vime.js`) sám přečte `git log` za posledních 7–14 dní.

* Jak to funguje: Pokud se v posledním týdnu commitovalo do labu výkladů, nástroj u karty výkladů automaticky vypíše varování: „⚠️ Aktivní změny v labu výkladů (před 2 dny)“.
* Výhoda: Nulová byrokracie, nulová šance, že na přepnutí někdo zapomene.
* Slabina: Nepozná, kdy je práce hotová a kdy jen usnula. Proto je nejsilnější kombinace Verze 2 + Řešení 1 (karta se stavem `V POHYBU` + automatický blok z kódu).

Doporučení, co teď odpovědět Claudeovi
Verze 2 s pilotem a měřením je pragmatický krok — místo dalšího teoretizování uvidíš tvrdá data z testu na čerstvém agentovi[cite: 3].

1. Karta `V POHYBU` + zápis do historie až při ustálení: Ano. (Případně přidej, aby pro úplně nové věci bez karty stačil řádek v `NA-STOLE.md` nebo v rozcestníku.) <!-- doc-links:ok 2026-12-13 doslovný text Gemini: navržený soubor, který neexistuje -->
2. Stroj hlídá vazbu aktivní lab → karta `V POHYBU`: Ano. Je to levné, nastaví se jednou a nezdržuje v každém tahu[cite: 3].
3. Pilot (rozcestník Kruh + Jádro a karta ✦) s měřením: Ano, spustit hned. Zkus rovnou zvážit i auto-generovaný blok z kódu přímo v kartě (Řešení 1), ať tu kartu můžeš číst i ty bez skriptu.
4. Kostra stromu a slepý čtenář jen jako odkaz v mapě: Ano. (Ať mají vlastní lane a nepletou se do kostry V4[cite: 3].)
