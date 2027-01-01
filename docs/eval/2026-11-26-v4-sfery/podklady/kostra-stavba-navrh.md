# Kostra V4: jak zajistit, aby všechno k V4 skončilo v ní (návrh, CODE-tune 2026-12-13)

**Vlastní jen:** rozbor, proč vznikají dokumenty o V4 mimo kostru, varianty řešení a doporučení.
**Provedeno 2026-12-13 (verze 3, oddíl 11)** — owner: *„sessions teď na ničem nepracují. aktualizuj kostru.“* Kostra je rozcestník
[kostra-v4.md](../kostra-v4.md) a karty v [kostra-v4/](../kostra-v4/); DECISIONS 2026-12-13 (3). Pilot s měřením vedle staré kostry se nedělal,
owner chtěl kostru předělat rovnou; měření čerstvým agentem zůstává jako zkouška, jestli se v kartách hledá líp.

## 1. Co se stalo (změřeno na repu 2026-12-13)

1. **Výklady žily dva dny jen v labu.**
   - Owner mluvil o V4 výkladech 11.–13. 12. Pravidla i jeho odpovědi stály v labu `docs/eval/2026-12-06-vyklady-myslenka/README.md`,
     v oddílech 11–16 (oddíl 12 = „Ownerovy odpovědi“).
   - Do historie (H133–H135) a do kostry se dostaly až commitem 6cd8ff9 v 16:47, tři minuty po ownerově otázce
     *„je to všechno integrované do kostry?“* (16:44).
   - Kontrola byla celou dobu zelená: lab měl v mapě řádek a víc nehlídá.
2. **Týž den vznikly další dva dokumenty o V4 mimo mapu.** Oba leží v `docs/` mimo laby:
   - `docs/strom/kostra-strom.md` (CODE-tree): co ze stromu mizí s V4 a čím ve V4 krmit osy stromu;
   - `docs/slepy-ctenar.md` (CODE-read): měří čtení V4 podle kostry, oddíl 5.

   Kontrola je nevidí, protože hlídá jen dvě složky (lab V4 a lab Kenazu) a README labů v `docs/eval`.
3. **„Co platí“ stojí i mimo kostru, a ne vždy proto, že kostra deleguje:**
   - `retezec-gemini.md` („verze, která platí“);
   - `runa-dne.md` oddíl 0 (můj, CODE-tune);
   - `system-obrazu.md` (na ten kostra výslovně deleguje celý oddíl 4);
   - `plan-testu.md` oddíl 0.

   Kdy smí „co platí“ stát mimo kostru, není zapsané nikde.
4. **„Kostra“ znamená čtyři různé věci:**
   - kostra V4;
   - `docs/kostra/KOSTRA.md` (rejstřík pokusů);
   - `docs/strom/kostra-strom.md`;
   - lab `2026-11-23-kostra-cteni` (v2).
5. **Velikost.**
   - Kostra má 225 řádků, ale 36,8 tisíce znaků. Deset řádků má přes 500 znaků, řádek „runa dne“ 1 312.
   - Strop „nejvýš 120 řádků v oddílech 1–7“ drží (116) jen proto, že řádky rostou do délky. Měří řádky, ne obsah: spojí-li se dva řádky, číslo klesne a obsahu neubude.
   - Historie má 72 tisíc znaků. Lab V4 má 265 souborů a 11 tisíc řádků markdownu.
6. **Co dnes session ke kostře dovede:**
   - CLAUDE.md jako vstup do V4 jmenuje README labu, ne kostru;
   - hook u zprávy ownera ukáže řádky kostry jen na slova ze svého seznamu (`KOSTRA_POJMY`). Výklad, Kompas, spread ani jeviště v něm nejsou.

## 2. Proč se to děje

1. **Kontrola hlídá konec řetězu, ne začátek.** Hlídá, že bod z historie je citovaný v kostře. Ownerovo slovo ale musí napřed někdo do historie
   zapsat. Když ho session zapíše jen do labu, nic ho nevidí.
2. **Pořadí práce je obrácené.** Session pracuje v labu a kostru „uklidí, až to bude hotové“. Úklid na konci se vynechá.
3. **V4 přerostlo hranice, které kontrola zná.** Kontrola a hook vznikly, když V4 znamenalo sféry a obrazy. Dnes do V4 patří i výklady, strom
   a měření, a ty leží jinde a mluví se o nich jinými slovy.
4. **Dlouhé řádky kostry odrazují.** Kdo hledá jedno pravidlo, čte řádek o 1 300 znacích. Session pak raději napíše vlastní souhrn,
   a ten je druhá pravda.

## 3. Co o tom říká praxe (rešerše z webu 2026-12-13)

1. **Jedna „ústava“ projektu, do které se zapisuje napřed.**
   - GitHub Spec Kit má jeden soubor „constitution“ a příkaz `analyze` hlásí rozpor s ní jako kritickou chybu (github.blog 2025-09-02).
   - GitLab „handbook-first“: změna se *napřed* zapíše do příručky, teprve pak se oznámí nebo udělá (handbook.gitlab.com, handbook-first).
2. **Rozhodnutí se nepřepisuje, nahrazuje se.** Záznam rozhodnutí (ADR): nové rozhodnutí výslovně označí staré jako nahrazené a odkáže na ně
   (martinfowler.com, docs.aws.amazon.com). Naše pole `prekonano` dělá totéž.
3. **Podklady musí být viditelně neplatné.** Rust RFC: přijaté návrhy se neaktualizují, ale lidé je čtou jako platné. Komunita si stěžuje,
   že chybí jedno místo pro to, co platí teď (internals.rust-lang.org, „Life after an RFC“). Totéž se nám děje s laby.
4. **Instrukce nestačí, rozhoduje stroj.**
   - Dokumentace Claude Code: CLAUDE.md je kontext, ne vynucení. Co se má stát pokaždé, patří do hooku, a ten umí zápis zastavit
     (code.claude.com/docs, memory a hooks).
   - HumanLayer: *„Never send an LLM to do a linter's job.“*
   - Böckelerová (martinfowler.com) u Spec Kitu viděla, že agent instrukci v dlouhém kontextu přehlédl a vyrobil duplikáty.
5. **Délka škodí, a je to změřené.**
   - „Lost in the middle“ (TACL 2024): to, co leží uprostřed dlouhého textu, model využije hůř.
   - Chroma „context rot“: s délkou vstupu klesá spolehlivost u 18 modelů.
   - IFScale (NeurIPS 2025): čím víc instrukcí, tím menší podíl z nich model splní.
   - Doporučuje se krátký rozcestník a části načítané, až jsou potřeba (Anthropic „context engineering“, Kiro steering, Claude `.claude/rules` s `paths:`).
6. **Stránka mimo rozcestník neprojde.** MkDocs v přísném režimu odmítne build, když stránka chybí v navigaci. Je to totéž, co dělá naše mapa,
   jen pro celé repo místo dvou složek.

## 4. Varianty

| | co | co vyřeší | slabina |
|---|---|---|---|
| **A** | Rozšířit dnešní kontrolu mapy z dvou složek na celé `docs/`. Nadpis „co platí“ smí jen kostra a dokumenty, na které kostra výslovně deleguje. | Kostru stromu i slepého čtenáře by zastavila. | Výklady by **neodhalila**, protože lab měl řádek v mapě. Dokument navíc pozná podle slova „V4“, které dokument o Kompasu mít nemusí. |
| **B** | **Ownerovo slovo hned do historie.** Stop-hook nepustí konec tahu, ve kterém session změnila dokument V4, dokud se v tomtéž tahu nezměnila historie nebo kostra, nebo dokud session nenapíše „bez nového ownerova rozhodnutí, protože …“. | Přesně případ výkladů. Kaskáda, která už existuje (bod historie musí být v kostře), pak pravidlo do kostry dotlačí sama. | Dá se obejít větou „bez rozhodnutí“. Ta ale zůstane zapsaná a dá se zpětně zkontrolovat. |
| **C** | **Hlavička role u každého dokumentu V4:** `role: platí / podklad / rozbor / zdroj` a `patří k: <část kostry>`. Roli `platí` má jen kostra a dokumenty, na které deleguje. Mapa se generuje z hlaviček. | Každý ví, kam co patří, a ruční mapa se nerozejde s diskem. | Napřed je potřeba označit asi 280 souborů (skriptem, nejasné ručně). Hlavička je jen tvrzení, v „podkladu“ může stát „platí“. |
| **D** | **Rozdělit kostru** na rozcestník (~60 řádků: cíl, tok, jádro, tabulka částí) a jeden soubor na každou část ve složce `kostra-v4/` (runa dne, single, Zrcadlo, Lucerna, výklady, obraz, měření, otevřené). V části jen to, co platí: jeden řádek = jedno pravidlo s H. | Konec řádků o 1 300 znacích. Session čte rozcestník a svou část, ne 37 tisíc znaků. Každá píše do své části, takže méně kolizí. Výklady by měly svůj soubor kostry od prvního dne a nebyl by důvod zakládat vlastní dokument. | Víc souborů. Přesun rozbije odkazy, hook `KOSTRA_POJMY`, `verify_kostra_v4.js` i `uz_vime`. Proto jedním skriptem a jedním commitem, ve chvíli, kdy z kostry nikdo nepracuje. |
| **E** | Kostra jako data (JSON pravidel), text z nich generovaný. | Stroj se umí zeptat, co platí pro výklady. | Owner čte text, session by psaly JSON. Velká přestavba, teď zbytečná. **Nedoporučuji.** |
| **F** | Jeden strážce kostry: zapisuje jen jedna session, ostatní jí posílají. | Jeden autor, jedna pravda. | Jde proti „jedna session = jedno téma od návrhu po nasazení“ (DECISIONS 2026-12-06 (4)) a tvoří frontu. **Ne.** |
| **G** | **Připomínka ve chvíli zápisu** (hook před zápisem souboru). Když session zakládá dokument nebo oddíl o V4 mimo kostru, vypíše se jí: „platné patří do části X kostry, tohle je podklad“. Nový soubor bez řádku v mapě se zastaví hned při zápisu. | Dnes se zastaví až při commitu, kdy je dokument hotový a session ho jen „zařadí“. | Otravuje, když se spustí zbytečně. Musí poznat obsah o V4, ne jen slovo. |

## 5. Doporučení: B a G hned, C a D potom

1. **B je jádro.** Řeší příčinu (ownerovo slovo se nedostalo do historie), ne příznak. Navazuje na kaskádu, která už funguje.
2. **G doručí pravidlo včas.** Session se dozví, kam zapsat, ve chvíli psaní, ne až od kontroly.
3. **C bez přestavby:**
   - hlavička `patří k:` jen u nových dokumentů;
   - „platí“ smí stát jen v kostře a v dokumentech, na které kostra deleguje;
   - staré dokumenty se označí, až na ně někdo sáhne.
4. **D v klidu.** Rozdělení kostry nejvíc zrychlí hledání, ale je to i největší zásah. Až ho owner schválí a z kostry zrovna nikdo nepracuje:
   jedním skriptem a jedním commitem, se všemi odkazy. **Řezat podle pojmů, ne podle částí toku → oddíl 9.**

## 6. Jde to ještě lépe? (útok na vlastní doporučení)

1. **B poznává téma podle slov, a přesně to dnes selhalo** (výklad ani Kompas v seznamu hooku nejsou). **Lepší je hlídat čin, ne slovník:**
   - stroj pozná, že session v tahu změnila dokument, který patří k V4 (podle cesty nebo hlavičky `patří k:`);
   - slovník hooku se bere z názvů částí kostry, takže nová část přinese nové slovo a nikdo ho nemusí připisovat ručně.
2. **Hlavička z C může lhát. Lepší je kotva, kterou stroj ověří: každá ownerova citace o V4 mimo historii nese číslo H.**
   - Lab smí ownera citovat, ale jen s odkazem na bod historie. Citace bez H znamená, že slovo v historii není, a commit neprojde.
   - Je to druhá, nezávislá pojistka k B. Oddíl 12 labu výkladů by chytila už 13. 12. ráno.
3. **Rozcestník z D může začít opisovat pravidla a pak by byly zase dvě pravdy.**
   - Pravidlo: rozcestník nese jen to, o čem část je, a odkaz, žádné H.
   - Kontrola: H v rozcestníku = FAIL.
4. **Strop ve slovech, ne v řádcích.** Dnešní strop se obchází dlouhými řádky.
5. **Slovo „kostra“ pro čtyři věci plete.** Kostra V4 se vždy píše celým jménem. Zda přejmenovat ostatní, rozhodnou lane, kterým patří (otázka 3).
6. **Co ani tohle nevyřeší.**
   - Když session pravidlo zapíše do kostry špatně nebo neúplně, stroj to nepozná. Pozná jen, že ownerovo slovo je v kostře citované.
   - Proti tomu pomáhá jen přečíst řádek kostry proti citaci. Dnešní `citace_ownera.py` hlídá doslovnost citace, ne smysl řádku.

## 7. Jak by to vypadalo pro session (kam co zapsat)

| mám | zapíšu do |
|---|---|
| ownerova slova o V4 (rozhodnutí, směr, odpověď na otázku) | **hned** do historie (`citace_ownera.py --zapis`), pak pravidlo do části kostry; obojí v tomtéž tahu |
| otázka na ownera k V4 | kostra, otevřené (oddíl 8, po rozdělení část „otevřené“) |
| rozbor, varianty, ukázky, měření | lab s hlavičkou `patří k: <část>`; ownera cituje jen s H |
| rozhovor s Gemini a GPT | `konzultace/` a řádek v jejím README (beze změny) |
| hotové rozhodnutí, které mění produkci | DECISIONS (beze změny) a odkaz z části kostry |

## 8. Zavedení bez narušení práce ostatních

1. **Krok 1 — kostra se nehýbe:**
   - B hlídá čin;
   - G připomíná při zápisu;
   - ownerovy citace nesou H;
   - kontrola mapy přes celé `docs/`;
   - strop ve slovech;
   - všechno s útoky v `protipriklady.py`;
   - kostra stromu a slepý čtenář dostanou řádek v mapě.
2. **Krok 2:** hlavička `patří k:` u nových dokumentů. Staré, až na ně někdo sáhne.
3. **Krok 3 (po ownerově ano a v klidu):** rozdělení kostry jedním skriptem a jedním commitem.
   - Napřed oznámit ostatním session.
   - Podle `git log` ověřit, že nikdo nemá v kostře rozdělanou práci.

## 9. Doplněk 2026-12-13 večer: karta pojmu (podklady od Runar-read, ověřené)

**Ownerova otázka** (2026-12-13, session Runar-read, ověřeno v přepisu):
- *„je srozumitelné, že je tolik bodů? H1… je to dobře navržený systém?“*
- *„všichni si mají být vědomi a mají vědět, co je aktuální návrh … jaký účet ji používá, kdo ji vidí, co po ní následuje.
  pokud si vyhledáš myšlenku, měl bys hned vidět, jak aktuálně funguje a kde je hluché místo“*

**Doklad, že řez podle částí toku nestačí** (Runar-read 2026-12-13):
1. Session napsala ownerovi, že ✦ je od 3. 12. ze všech výkladů pryč. Byla přitom vrácená (DECISIONS 2026-12-06 (6), `_THOUGHT_SOURCE` v kódu).
2. Omezení volného čtení přečetla jako omezení celého tarifu Rune Seeker.
3. Příčina u obou: otázka „jak dnes funguje X“ jde napříč. Odpověď je rozdělená mezi produkci v2, návrh V4, tarify, to, co následuje, a deník. Hledá se v pěti místech a žádné z nich není „ta karta“.

**Ověřeno v kódu 2026-12-13:**
- `TIERS.*.reading_thought` je true u rune_seeker, standard a premium, u free_trial false.
- Komentáře u free_trial, standard a premium (`v2/runar-config.js` ř. 246, 279, 296) dál citují „Standard a Premium“ z 2026-09-30, i když od 2026-10-29 má ✦ i Rune Seeker (ř. 262). Bylo to zastaralé, CODE-tune to opravil týž den.

**Návrh: kostra V4 = rozcestník + karty pojmů.** Varianta D se nedělí podle částí toku (runa dne, single…), ale **podle pojmů**:
myšlenka ✦, Zrcadlo, Lucerna 1, Lucerna 2, runa dne, sféra, obraz, výklady, deník, emoce…

Každá karta má stálá pole:

| pole | co v něm je | odkud |
|---|---|---|
| co to je | jedna definice | karta (jediné místo, jako dnešní `pojmy.json` → `definice`) |
| produkce dnes | kdo ji má podle tarifu, kde ji vidí, co je před ní a po ní | **z kódu, ne opsané** (níž) |
| V4 návrh | co platí, každé pravidlo s důvodem slovy | karta |
| hluchá místa | co chybí, co se nezkoušelo, otevřené otázky | karta (oddíl 8 se rozpustí do karet) |
| původ | H a D až na konci řádku | historie, DECISIONS |

**Jde to ještě lépe?**
1. **Pole „produkce dnes“ nesmí být opis kódu.** Opis kódu je druhá pravda, která zastará, stejně jako zastaraly ty komentáře (CLAUDE.md §20.1).
   - Karta nese jen jména v kódu (`TIERS.*.reading_thought`, `_THOUGHT_SOURCE`, `asks_per_reading`).
   - Kontrola ověří, že ta jména v kódu existují.
   - `uz_vime.js` při hledání pojmu vytiskne kartu a k ní **živé hodnoty z kódu** (které tarify, kolik Asků).
   - Odpověď „jak to dnes funguje“ tak nemůže zastarat.
2. **H-čísla jsou dobrá pro stroj, špatná pro čtení.**
   - Jako stálé ID původu je potřeba nechat: hlídá je `citace_ownera.py` a `verify_kostra_v4.js` a přečíslování by rozbilo všechny odkazy.
   - Do čtení ale nepatří: řádek říká důvod slovy, H stojí až na konci.
   - Historii přibude rejstřík podle pojmů, takže „všechno, co owner řekl o ✦“ je jeden odkaz, ne 135 bodů.
3. **Karta je zároveň adresa zápisu.** Kotva „ownerova citace nese H“ (oddíl 6) se rozšíří: H patří ke kartě. Stop-hook podle činu (B) pak pozná i kartu, kterou má session upravit.
4. **Riziko:** pojem patří do dvou karet (✦ ve výkladech: karta ✦, nebo karta výklady?).
   - Pravidlo: pravidlo bydlí v kartě pojmu, o kterém mluví. Druhá karta na ně jen odkáže.
   - Kontrola: stejné H ve dvou kartách jako pravidlo = FAIL.

**Dopad na postup (oddíl 8):** krok 1 beze změny. Krok 3 = karty pojmů místo souborů částí. Napřed jedna karta jako vzor, **myšlenka ✦**
(Runar-read ji má rozepsanou a ověřenou), owner ji posoudí a teprve potom ostatní.

## 10. Kritika od Gemini (2026-12-13 večer) a co z ní plyne — verze 2 návrhu

Celé znění Gemini doslova: [konzultace/zdroj-gemini-kritika-stavby-kostry-2026-12-13.md](../konzultace/zdroj-gemini-kritika-stavby-kostry-2026-12-13.md). Je to názor modelu, ne rozhodnutí ownera.

**Kde má Gemini pravdu a beru to:**
1. **Karta se stavem** `STABILNÍ` / `V POHYBU → lab X` / `ODLOŽENO`.
   - Řeší přesně to, co se stalo u výkladů: ostatní session by dva dny viděly, že se výklady hýbou a že se o kartu nemají opírat.
   - Řeší to líp než můj zápis do historie v každém tahu.
   - Dokud se karta hýbe, zůstává na ní poslední platné znění a jedna věta, co se mění.
2. **Rozcestník = Kruh + Jádro**, ne holý seznam odkazů. Otázku „co se děje od rána do večera“ nesmí karty rozbít.
3. **Žádný FAIL za stejné pravidlo ve dvou kartách.** Určí se hlavní karta a jinde stojí krátký odkaz.
4. **Citace s H v labech vypadávají.** Lab nese jen hlavičku „PRACOVNÍ LAB — neplatí, dokud není v kartě kostry“. Odpovídá to rešerši
   (Rust RFC, oddíl 3 bod 3): podklad musí být vidět jako neplatný.
5. **Připomínka při zápisu (G) jen upozorňuje, neblokuje.** Kontrola mapy přes celé `docs/` zůstává; Gemini s ní souhlasí.
6. **Stroj hlídá tvar, ne smysl.** Pravda, proto méně kontrol, ne víc.

**Kde Gemini nemá pravdu:**
1. **Inbox „jednou za čas uklidit“ u nás nefunguje.**
   - Doklad: `docs/inbox/` žil od 2026-07-30 do 2026-11-28 a na úklid čekal čtyři měsíce. Pak se zrušil (memory `working-style.md`).
   - Výklady dnes selhaly přesně na „uklidí se později“.
   - Pravidlo, které hlídá jen paměť session, se tu porušuje (CLAUDE.md §30). Úplně bez stroje to nepůjde.
2. **„Nehlídej nic“ vrací dnešní stav.** Lab výkladů měl dva dny všechno, co Gemini chce, a stejně o tom ostatní session nevěděly.

**Syntéza — co bude stroj hlídat (dvě věci, levné):**
1. **Pracuje se v labu V4 → karta, ke které lab patří, musí být `V POHYBU → ten lab`.**
   - Nastaví se jednou, pak každý další tah v labu projde bez čehokoli. Žádná omluvenka v každém tahu, žádný zápis do historie za pochodu.
   - Tím odpadá inbox: ukazatel z karty do labu *je* ten inbox.
2. **Karta smí přejít na `STABILNÍ` jen s ownerovými slovy v historii.** To dnešní pravidlo kostry už dělá: platný řádek cituje rozhodnutí nebo směr.
   - Do historie se tedy píše jednou, když se ustálí, ne v každém tahu.
   - Gemini to nazývá „až se prach usadí“; tady to dostane jasný okamžik.

**Proti visení:** karta, která je `V POHYBU` déle než dva týdny, se ukáže v kartě session a v `uz_vime`. Lab se tak nestane tichou druhou pravdou.

**Jde to ještě lépe? Ověřit, ne hádat.** Postup:
- Napřed pilot: rozcestník (Kruh + Jádro) a jedna karta ✦.
- Pak stejné otázky čerstvému agentovi bez historie, jednou nad dnešní kostrou a jednou nad pilotem:
  - „jak dnes funguje ✦“;
  - „kdo ji má“;
  - „co je ve V4 jinak“;
  - „kde je hluché místo“.
- Měří se, kolik souborů agent musel přečíst a kolik odpovědí je správně proti kódu.
- Bez API, subagentem.
- Teprve když pilot vyhraje, dělají se další karty.

**Postup verze 2:**
1. Kontrola mapy přes celé `docs/`.
2. Připomínka při zápisu jen jako upozornění.
3. Pilot karty ✦ se stavem a rozcestník Kruh + Jádro.
4. Měření proti dnešní kostře.
5. Hlídání stavu `V POHYBU` zapnout s první kartou. Je levné a bez něj se opakuje dnešek.

## 11. Druhá odpověď Gemini (na verzi 2) — verze 3

Doslova je ve stejném zdroji, oddíl „Druhá odpověď“. Owner ji vložil bez vlastních slov. Ano, která v ní stojí, jsou **Gemini, ne ownerova**.

**Beru, s úpravou:**
1. **Nový pojem bez karty.**
   - Gemini má pravdu: kontrola by nutila zakládat kartu dřív, než se ví, jestli pojem přežije.
   - Místo nového souboru „na stole“ to bude **oddíl „Na stole“ v rozcestníku**, nanejvýš 10 řádků: co se řeší a v kterém labu. Jedno místo, kam se dívá každý, a žádný další soubor.
   - Lab, který nepatří k žádné kartě, musí mít řádek tam.
2. **Blok z kódu přímo v kartě, čitelný bez skriptu.**
   - Pre-commit podobný balík už dělá: `prompt_skladani.mjs` přegeneruje z indexu a přidá do téhož commitu.
   - Karta tedy dostane blok mezi značkami a pre-commit ho přepíše, když commit mění kód, na který karta odkazuje.
   - Tím odpadá i moje „živé hodnoty jen v `uz_vime`“.
   - **Hranice:** blok umí jen hodnoty, které jdou z kódu vyčíst (tarify, počty, přepínače). Jak se věc chová, do bloku nepatří; to zůstává napsané slovy v kartě.
3. **`git log` jako čidlo, ne jako stav.**
   - Ze `git log` se pozná, který lab se za posledních 14 dní hýbal. Na tom stojí obě kontroly z oddílu 10:
     - lab se hýbe a jeho karta není `V POHYBU` (ani řádek „Na stole“) → připomínka;
     - karta je `V POHYBU`, ale lab je 14 dní tichý → „visí“.
   - Stav ale dál nastavuje session, protože stroj nepozná, kdy je práce hotová. To Gemini přiznává taky.

**Verze 3, celé dohromady:**
- **Rozcestník:** Kruh, Jádro, Na stole, tabulka karet se stavem.
- **Karty pojmů:** stav, co to je, blok z kódu, co platí ve V4, hluchá místa, původ na konci.
- **Laby** jsou pracovní a neplatné. Patří ke kartě, nebo mají řádek „Na stole“.
- **Stroj hlídá:**
  - lab, který se hýbe, je vidět na kartě nebo na stole;
  - karta je `STABILNÍ` jen s ownerovými slovy v historii;
  - blok z kódu se přepisuje sám;
  - kontrola mapy běží přes celé `docs/`.
- **Pilot:** rozcestník a karta ✦, vedle dnešní kostry. Měření čerstvým agentem podle `docs/postup-agenti.md` (pevný pokyn, otázky se známou správnou odpovědí z kódu a kostry, výsledek kolik z kolika a kolik souborů agent přečetl).
