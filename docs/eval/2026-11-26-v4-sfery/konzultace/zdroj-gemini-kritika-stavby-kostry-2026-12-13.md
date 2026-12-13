# Gemini — kritika návrhu stavby kostry V4 (2026-12-13), doslova

**Zdroj:** owner vložil do chatu CODE-tune 2026-12-13 večer jen se slovy *„od gemini.“* Gemini dostal návrh
[../kostra-stavba-navrh.md](../kostra-stavba-navrh.md) (`[cite: 2]`) a kostru (`[cite: 1]`). Je to tvrzení jiného modelu, ne rozhodnutí ownera.
**Zpracováno:** [../kostra-stavba-navrh.md](../kostra-stavba-navrh.md) oddíl 10.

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
