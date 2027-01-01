# Kostra Rúnar V4 — HISTORIE do 2026-12-03 (jen záznam, nepřepisuje se)

> ⛔ **Platný stav je v [kostra-v4.md](kostra-v4.md)** (přestavěno 2026-12-03 podle částí systému). Tady zůstává původní kostra beze změny:
> oddíl 2 = ownerova slova doslova (nová kostra na ně odkazuje jako **H<n>**), oddíly 3–11 = stav labu, jak byl. Proč přestavěno:
> [system-obrazu.md](system-obrazu.md) P6. Nové ownerovy výroky se sem připisují jako další H-bod v oddílu 2 (doslova), platný dopad se
> zapíše do kostra-v4.md.

**Vlastní jen:** jednu základní kostru V4 — co platí pro **runu dne**, **single čtení** a **spready**, co je jen návrh a co je otevřené.
Stále se mění. Podklady a historie: [README.md](README.md). Tenhle soubor jde i ke konzultaci s Gemini, proto je napsaný tak, aby se dal
číst bez repa. Rozhodnutí a jejich důvody: `RUNAR_DECISIONS.md` 2026-11-26 (4), (6), (7), (9), (10).

**Značky:** ✅ rozhodl owner · 🔶 návrh (lab V4 nebo Gemini), čeká na ownera · ❓ otevřené. Čísla 4J, 4K, 4V, 4M, 4R jsou jen pro odkazy.

---

## 1. Co je V4
Rúnar je AI průvodce runami islandské značky Agndofa (islandština primární, angličtina vedlejší). Dnes (v2) píše model každé čtení celé znovu
z losů a vstupů. **V4 mění, kdo text píše:** obraz runy je předem napsaný a ověřený; člověk si vybírá, kterou stránkou (sférou) se na runu
podívá; osobní rovina přichází až v Asku. Rúnar jako postava zůstává.

## 2. Co owner rozhodl (✅)
1. V4 je nový pohled na výklad, ne další verze promptu v2. **Rúnar zůstává**; uvidí se, jestli se bude muset proměnit.
2. **Obrazy jsou úplně nové**, začínáme jedním obrazem pro každou runu. **Rozmanitost je nutná** — čtení téže runy nesmí být stejná.
3. **Sfér má runa tolik, kolik dovolí** — někde víc, někde míň.
4. **Režimy obrazu:** Land (islandská příroda, přednost) a Craft (práce rukou, tradiční materiál). Current (město, technologie) zatím ne.
5. **Na vstupu emoce** (mřížka nebo seznam, je jedno).
6. **Nejdřív single.** Norny (spread) až bude single.
7. **Runa dne:** jedna kratší věta, **obraz i význam v ní**, **třetí osoba** (start), z knihovny bez volání modelu, člověku se neopakuje.
   Obsah runy dne dělá lab V4.
8. **Kenaz bez sféry vředu nebo horečky** (*kaun*). O sféře rozhoduje owner, historický zdroj je jen nápad.
9. **Sféry v Kolekci run** (hlubší vrstva) — napřed ukázka, pak rozhodnutí.
10. Ask: Standard 1, Premium 2 na čtení (config). Ovládne to každý, „i dítě“; u runy je vidět, kterou sféru už člověk otevřel.

**Směr ownera 2026-11-27** (směr, ne zákon — owner: *„pravidla se pořád mění, je to směr“*; zdroj [konzultace/sfery-2026-11-27-rozbor.md](konzultace/sfery-2026-11-27-rozbor.md)):
11. **V4 je nový ekosystém**, jiný než v2; spoustu věcí může být lepší postavit znovu. Základ je **runa dne**: má v člověku vyvolat něco, co
    bude chtít **ten den prozkoumat hlouběji v single čtení**. Odkaz z runy dne na single; rituály na spready (později). Hledáme, jak člověka
    u appky udržet.
12. **Sféra je směr runy z jejího napětí** a **podnět, na který člověk reaguje emocí nebo zvědavostí**; má ho vtáhnout do světa run a zaujmout
    jménem, aby chtěl zkusit všechny — vždy jen jednu, příště další. Zobrazí se až po výběru runy; **podobné sféry u různých run jsou
    v pořádku**, když se dívají z jiného úhlu.
13. **Sféra ≠ obraz:** člověk volí sféru (nebo žádnou, nebo nechá Rúnara), obraz pod ní vybírá Rúnar.
14. **Obraz dodáváme my; model ho jen upravuje** podle toho, co mu chybí pro výklad. Model píše tam, kde mu řekneme, a dostává vstupy, ne
    volnost (jinak opakuje favority). **Střídání losem**, podobně jako ve v2. K člověku mluví, když se na něco zeptá — spíš v Asku.
15. **Emoce:** počet je náčrt; kam je dát a kdy a jak se člověka zeptat, se teprve zkoumá (psychologicky) a testuje. **Volné čtení** (bez sféry)
    není hotové.
16. **Otázky k sebepoznání:** vyzkoušet všechny tři cesty (pevná otázka ke sféře · dvě připravené otázky jako dveře do Asku · otázky tvoří
    model v Asku) a pak rozhodnout; *„co není otestované, je složité říct“*. Občas je dobré mít statické, a mají odrážet čtení.
17. **Obraz = jednotka knihovny** pod sférou, jako dnes v bance; Rúnar vybírá nečtený, model ho upraví pro výklad. Prostředí Land a Craft;
    **některé runy mohou mít i jiné prostředí**. Co dělat, když člověk přečte všechny obrazy sféry: *„najdeme řešení“*.
18. **Model ve V4:** zábrany z v2 (cold reading a další, co model usměrňuje) zůstávají; mění se hlavně **způsob výkladu** — ve v2 dostává každá
    věta pokyn, co se v ní má objevit, ve V4 se to pravděpodobně změní (oddíl 11).
19. **Hledání (seeking) jde do Asku** — *„což bylo od vzniku Asku stejně lepší“*.
20. **Každá věta čtení má mít vstup, který ji mírně pozmění.**
21. **Emoce se modelu nepopisuje**; řídí, jak Rúnar k člověku promlouvá — podobně jako ve v2 hledání mění tvar závěrečné věty. Za volbou
    člověka („I'm feeling down“) stojí pro model jiný text, který nejde doslova převzít. Možná i humor (dřív zkoušen v labu v3: *„to by šlo“*,
    jen občas, ne u těžkých run, ne na účet čtenáře). 🔶 návrh, zkusí se.
22. **Emoce na obou místech** (před tahem i po čtení); kde zůstane a jestli vůbec, rozhodnou testy. Pojmenovat pocit má smysl spíš jako
    symbolickou otázku; emoce ve čtení jako **čočka** ([emoce-ve-cteni-resers.md](podklady/emoce-ve-cteni-resers.md)).

**Směr ownera 2026-11-28** (k [v2-v4-rozbor.md](podklady/v2-v4-rozbor.md)):
23. **Píšeme jen obraz, ne všechny čtyři věty.** Obraz se taky mění (model ho upravuje). Pro ostatní věty se hledají **vstupy**, které modelu
    řeknou, aby vyšel žádaný směr, závěr nebo otázka — podobně jako ve v2. V2 v tom pomůže (zapsané testy vstupů a výstupů), ale neopisuje se.
24. **Obrazy v2 mohou zůstat, pokud jsou dobré** — potřebujeme mechanismus, jak oddělit výborné, dobré a nedostačující. Napřed pár prvních
    silných obrazů. Islandská kontrola zůstává.
25. **Emoce:** postavit všechno z v2 proti V4, najít průniky a co změnit, aby vzniklo čtení V4; V4 má trochu jiný cíl než v2 a je to celý
    komplex (každé slovo v zadání ovlivňuje čtení — proto lab v3).
26. **Spready:** začneme tím, jak to máme teď; řeší se, až na ně přijde čas.
27. **Bez „you“ se zkusí** (k rozboru oddíl 2, střet charakteru se 3. osobou): *„zkusíme bez you a uvidíme“*. Pro test V4 tedy charakter bez
    řádky „Second person, consistent“ (jen lab; produkce v2 beze změny).
28. **Celý pevný obraz ne** — byl by pořád stejný. Cíl: **víc se mají měnit věty 2–3**; možná proměnou přes životní situace nebo příklady ze
    života, ke kterým si člověk vztáhne vlastní zkušenost. **Jeden obraz o jedné větě může mít víc pokračování (rozuzlení)**, a pak nezevšední.
    Hledat i jiná řešení; *„je to psychologie, takže hledáme cesty, kdekoliv jsou“*. Návrhy: [pokracovani-obrazu.md](podklady/pokracovani-obrazu.md).
29. **Úhel otevření:** zkusit bez něj (*„ok“*).
30. **Definiční věta** (věta 2) *„určitě stojí za hlubší prozkoumání“*: jaké jsou cesty → varianty otestovat a zjistit, co je lepší. V4 je ve stavu
    tvorby — klademe si otázky a hledáme odpovědi i alternativní odpovědi.
31. **Strom života** (roste dnes z oblasti, času a hledání): *„to se asi bude celé měnit“*.
32. **Třídění obrazů v2: začít pěti runami** (*„ano“*). Soudce obrazu neposuzuje, jestli jde poznat runa, ale jestli obraz nese její význam
    (DECISIONS 2026-11-28 (1)).
33. **Postup:** V4 se staví v labu z kusů v2 a do kódu jde jako druhá cesta vedle v2 — *„napřed testujeme tady a po schválení půjde do
    produkce“*.
34. Návrhy pro věty 1–4 (rozbor oddíl 3) a emoci jako tón (oddíl 4): *„zasloužilo by si otestovat“* · *„ok“*.
35. **První testy tady, bez API:** *„z testování máš vědět, jak máme psát, aby to sol řekl správně. Takže první testy určitě tady bez volání
    API.“* Ověření na solu až nad vítězi ([plan-testu.md](podklady/plan-testu.md), krok V).
36. **T0 se spouští** (*„ano“*, 2026-11-28). Výsledky: [t0/README.md](podklady/testy/t0/README.md).
37. **T8 porovná tři podoby názvu sféry ve výběru** — jen směr · směr + podtitul napětí · obrazný název (*„ok“*); titulek obrazu až u obrazu.
38. **Roční období teď stranou** (*„dáme teď roční období stranou“*, 2026-11-28): knihovna V4 obrazy podle období nefiltruje.
39. **Známky u zdroje:** každý vstup má známku přímo v datech, ne jen v chatu — *„silné, méně silné, slabé, klidně víc rozlišení … mít to
    přímo u zdroje. Platí i pro ostatní vstupy“*. Systém: [knihovna/README.md](knihovna/README.md) (A–D, X, ?; historie kdo/kdy/proč).
40. Obrazy (2026-11-28): Hagalaz výpadek proudu *„technicky správný“* · Isa hodiny *„celkem se mi líbily, zatím necháme“* · Hagalaz „in June“
    *„zůstat“* · Isa potok pod ledem *„fakt nevím, musí se to ukázat jako dobré čtení“* (?) · výborné *„těžko říct“*. Zapsáno u zdroje
    (knihovna/obrazy.json).
41. **Všechno jen tady, žádné volání API** (*„pusť to. Všechno děláme jen tady, žádné volání API“*, 2026-12-01). Jak se zachová sol, se
    zjišťuje z dat, která o něm už máme (*„jestli to dělá sol, můžeš zjistit už teď podle toho, jak jsme ho už testovali“*), a zadání se píše
    podle toho, co sol opakuje (*„právě proto máš využít toho, co víme z v2 … a jak to máme psát, aby to neopakoval“*).
42. **Fakta musí být pravdivá** (2026-12-01, ke čtení T1 *„A walker at one cairn sees the next, and nothing past it“*): *„v mlze asi vidíš jen
    jeden cairn, ale za pěkného počasí jich vidíš určitě víc. Nemůžeme si vymyslet něco, co člověk zná a vidí, že to je jinak, než popisujeme.
    Pokud tvoříš obraz, tak si zjisti, jestli co říkáš, je pravda.“* → u obrazů ověřit fakta; u čtení soudce „pravdivost“ (od T2).
43. **Los věty 3 a další krok** (*„ano, pokračuj s T3“*, 2026-12-01, k návrhu labu a Gemini): do losu **B1** situace ze života · **B2** zákonitost
    jinde · **B3** napětí runy (víc znění zdroje) · **B4 jen „přes míru“** · **B5 jen „po“** · **B6** dvě rozuzlení (se soudcem pravdivosti);
    konec víc znění bez společného slova; u těžké runy změřit těžké znění ve větě 3 (v T3). „You“ jako pozorovatel až po T3 (8a bod 24).
44. **Věta 2 = D1** (*„1. ano“*, 2026-12-01, k T3): definice runy jako ve v2 (řádek ESSENCE, sloveso z losu korpusu); **D3 vyřazeno**;
    D2 až se schválenými sférami ([t3/README.md](podklady/testy/t3/README.md)).
45. **Raidho stezka kolem lávy: B6 nelosovat** (*„2. ano“*, 2026-12-01); fakt o lávě se do zadání nedopisuje (slovo ze zadání se vrací).
46. **Dál T4, „you“ jako pozorovatel až po něm** (*„3. ano, pusť T4“*, 2026-12-01).
47. **Emoce před tahem = jen sada tvarů konce, řádek tónu pryč** (*„5. tón vynechej, emoci jako tvar konců“*, 2026-12-02; T4: tón 0 účinku).
48. **Napřed opravit konce, pak T5** (*„6. ano“*, 2026-12-02): formule tvaru J „the same way / ordinary“, otázka těžké runy v řadě otvírá.
49. **Obrazy knihovny se budou skoro všechny předělávat** (*„myslím, že všechny obrazy plus minus budeme předělávat … některé obrazy se hodit
    nebudou. To je realita. Většina se bude muset opravit“*, 2026-12-02) — podle postupu obrazu oddíl 5 (vrstvy napřed, pak obraz, atmosféra).

**Směr ownera 2026-12-03** (CODE 19d97179 18:10 a tahle session; ověřeno `najdi_v_konverzacich.js --kdo owner`):
50. **Napřed vrstva, pak na ni obraz** (*„stále nechápeš, jak se má tvořit obraz … jako první udělat vrstva a pak na ni skládat obraz“* ·
    *„udělej napřed jen třeba Isu, ať vím, že to chápeš“*). Isa: [knihovna/stare/vrstvy-2026-12-03-zamena-pojmu.json](knihovna/stare/vrstvy-2026-12-03-zamena-pojmu.json) → [knihovna/stare/obrazy-navrh-2026-12-03-owner-spatne.json](knihovna/stare/obrazy-navrh-2026-12-03-owner-spatne.json) (přesunuto 2026-12-03)
    (78e1a2b); postup-obraz oddíl 5 bod 10. Raidho, Gebo, Hagalaz owner 18:32 *„1. ano“* → tytéž soubory (8 obrazů; Hagalaz S2 viz 55).
51. **Nejsilnější obrazy = typický zážitek, člověk je jeho součástí** (*„člověk se musí cítit být součástí obrazu. Nepůjde to vždy na 100 %,
    ale určitě pro nejsilnější obrazy to dokážeme. Otevřený oheň v krbu, chůze po pláži, výšlap na kopec nebo horu, cesta lesem — to všechno
    jsou jasně typické obrazy, které naprostá většina lidí zažila“*). **Napřed 1–3 nejlepší obrazy na sféru** jako základ (*„proto jedeme
    prvně 1–3 nejlepší a nejsilnější obrazy se sférami, abychom měli základ, na kterém můžeme stavět“*).
52. **Emoce — zkoušet obě cesty zároveň** a srovnat (*„měli bychom možná zkoušet obě verze zároveň, ať vidím, jak to vypadá a co bude lépe
    fungovat“*): (a) mimo čtení jedna věta navíc, jen když člověk emoci zvolí · (b) skrytá ve čtení jako událost v obraze, o které člověk neví
    (*„maskujeme ve všech čteních emoci za nějakou událost ve čtení“*). Emoce mění předmět i čin v obraze podle role seekera (*„prasklinu si
    nevšimne, protože se nesoustředí, je rozrušený“*); člověk si má odnést poučení *„jinou formou a snad i zábavnější“*. Schválený vzor věty
    a rozbor: [../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md).
    Navazuje na 47 (tvar konce); při sporu platí tenhle novější směr.
53. **Věty 2–4 přepsat** (k Kenaz v5.32: *„je otázka, jestli jsme schopni změnit znění 2, 3 a 4 věty. 4. věta nedělá dobrotu, chce to lepší
    formu. Mě se u druhé věty zatím asi líbí to, že vysvětlí, co se skrývá v obrazu, místo toho, aby prodlužovalo obraz do nekonečna. 3. věta
    teď už nevím, co má dělat a co dělá teď“*). Doklady: hlášení VD31, VD18, VD29, VD32 (518be03).
54. **Obraz, ve kterém se člověk pozná — ne pohlednice** (18:32: *„ty obrazy akorát lépe popsané jsou zajímavým prožitkem, ke kterým si lidé
    rádi obrazí, když chtějí mít hezké myšlenky. My potřebujeme obrazy, ve kterých se lidé uvidí. Najdi, proč tomu tak je, nebo není.“*).
    Slepý soudce u obrazu měří SÁM SE VIDÍ 1–5 a POHLEDNICE (knihovna/obrazy-navrh.json `_sam_se_vidi`); proč — zjišťuje Runar-read.
55. **Dynamika vrstev v obraze** (k vrstvám a obrazům: *„mě je jedno, jak to bude. Klidně vytvoř první obraz, ale prostě v nich chci mít tu
    dynamiku v podobě vrstev tak, aby to zapadalo do sfér“*). Obraz nese pohyb mezi rolemi vrstvy (co bylo → co se stane → co zůstane),
    ne jen stav; Hagalaz S2 se tvoří i bez rozhodnuté hranice útěchy.
56. **Obrazy, příčina, systém, kostra** (2026-12-03 18:59, k 12 obrazům Isa/Raidho/Gebo/Hagalaz a rekapitulaci kostry, doslova): *„já nejedu
    v mílích, ale km a metrech. Za mě to jsou špatné obrazy. Dostal jsi jasné indicie, co já považuji za dobré, a dáš tam nemocného v posteli
    a to má být jako zajímavý obraz? To si začne člověk číst a řekne si, je to super obraz? Když máš Hagalaz, tak jediný obraz, který dokážeš
    stvořit, je krupobití, a přitom význam té runy je rozmanitější … 7. proč … tohle je jako kostra, která nás má provázet celým systémem,
    jo? Já chtěl robustní návrh a dostanu co? … chci, abys našel příčinu! 8. napřed vrstva, potom obraz. Klidně to dělej obráceně, mě je to
    jedno, ale najdi systém, jak to dělat. Pokud máme vytvořenou nějakou sféru, tak víme, co by měla dělat, a hledáme pro ni slova. Pokud
    máme slova, můžeme vymyslet obraz. Neptej se mě na žádné otázky, dokud ten bordel a chaos nevyřešíš! … musíš brát v potaz všechny
    ovlivňující faktory, ne jen dílčí věci.“* → [system-obrazu.md](system-obrazu.md), nová [kostra-v4.md](kostra-v4.md).
57. **Oprava od Gemini je poslední správná** (2026-12-03 večer, k nové kostře, doslova): *„máš tam chyby. Moje poznámky, které nejsou cesta
    pro systém, jsi uvedl jako kostru. … „3. věta teď už nevím, co má dělat“ … „4. věta nedělá dobrotu, chce to lepší formu“. Tohle nebylo
    myšleno k zapsání jako směr. To snad jde poznat z toho textu, kde říkám, že nevím, jak to je. Takže to má zůstat, jak to je, že nevím,
    jak to bude … Gemini ti to opravil. Protože v tom máš pořád chaos, tak chci, abys prošel to, co ti opravil, a zjistil, proč to je
    špatně. Gemini verze je poslední správná.“* Gemini: věta 2 = vnitřní kompas, věta 3 = třecí bod, věta 4 = závěrečný hrot; emoce jen ve
    větě 4 nebo mimo čtení (ne přepis obrazu); jeviště z pěti domén; H-S2 plynuleji. → [system-obrazu.md](system-obrazu.md) oddíl 6.
58. **Definice runy pod čtením; ověřit všechno; vzory jako měřítko** (2026-12-03 večer, doslova): *„jak to, že jsi to jen zapsal bez ověření?
    … 2. slovníková definice může být uvedena někde jinde. Dáme to jako větu stejnou, co máme myšlenku pod čtením. 3. já si taky myslel, že je
    to dobrý nápad. To, že to jiná session nenašla a ty jsi to nezkontroloval, je největší chyba. Všechno, co dostaneš od někoho, musíš
    zkontrolovat. I ode mě. 4. ty „obrazy“, co jsem napsal, jsou měřítko pro to, co já nazývám obraz, který v člověku vytvoří dojem, že je
    v obraze, protože to funguje u mě. Pokud je můžeme použít pro nějaké runy, můžeme na ně vytvořit obrazy.“*
59. **Vzor citu a vzory prostředí** (2026-12-03 večer; lab vysvětlil vlastními slovy, owner potvrdil *„ano, tak to zapiš“*):
    dva druhy ownerových vzorů měří dvě různé věci: **vzor citu** (kluk posune poslední sušenku sestře — malý čin, který něco stojí;
    člověk tu chvíli zná ze svého života a něco v něm pohne) říká, jakou váhu má obraz mít; **vzory prostředí** (chůze po pláži, výšlap,
    cesta lesem, oheň v krbu) jsou místa, která zná skoro každý a ve kterých se člověk snadno cítí být — samy o runě nic neříkají. Obraz
    pro sféru vznikne, až se do takového prostředí dostanou vrstvy runy a mezi nimi se odehraje děj sféry s citovou vahou jako u sušenky.
60. **Napřed porozumět, pak zapsat** (2026-12-03 večer, k celé dokumentaci obrazu V4): owner chce, aby lab každé pravidlo uměl vysvětlit
    vlastními slovy — kde v dokumentu stojí jen jeho slova bez popisu, je to podle něj nejspíš špatně a má se to opravit a dodělat
    (*„pokud tam jsou moje slova čistě zapsaná bez pořádného popisu, tak je to pravděpodobně špatně“*).
61. **Popisy run = výchozí zdroj, ne jediný; kaskáda místo rostoucího seznamu** (2026-12-03 večer): owner odpověděl na 8.38 — ownerovy
    popisy run jsou výchozí zdroj významu, ne jediný. A upozornil, že pravidla, která si lab zapíše, nedodržuje: historie roste a pozdější
    session ji číst nebude. Chce kaskádu — hlavní verzi navrchu a pod ní to, z čeho vychází, tak aby na sebe navazovaly; provedení nechal
    na labu, „ale pořádně“.
62. **Po přečtení všech obrazů sféry se jede od začátku** (2026-12-03 večer, k 8.39): když člověk přečte všechny obrazy sféry, nabídka
    začne znovu od prvního. Zároveň owner řekl, že zatím neviděl obraz, který by stál za to, a chce vidět kompletní obraz s jeho vrstvami,
    s tím, co dělají, a se sférami, které nese.
63. **Obrazy jsou mýtické, ne reálná aplikace** (2026-12-03 večer, k obrazu Gebo u krbu): lab vyřadil scénu „dva u ohně na pláži“, protože
    na islandské pláži táborák potřebuje povolení a dříví patří majitelům. Owner: obrazy nikde netvrdí, že jsou na Islandu, a i kdyby, tyhle
    věci se neřeší — děláme mýtické runy a islandskou přírodu bereme jako zdroj obrazů. Pravda v obraze znamená jen to, co člověk zná ze
    zkušenosti (fyzika, příroda, běžný život), ne předpisy a vlastnictví. Jako příklad dal chatu v horách za špatného počasí, kde člověk
    najde dřevo.
64. **Co model s obrazem udělá, se ví napřed** (2026-12-03 večer, k průchodu chaty): model obraz hlavně sám upravuje a přidává do něj podle
    instrukcí; to se neliší podle verze zadání a lab to má znát, kdykoli sahá na obraz nebo na to, co má model říkat — co model asi udělá, je
    podle ownera hodně důležité. Zapsat, ať se to nehledá pořád znovu. K chatě: dřevo si poutník může muset udělat sám; věty 3 a 4 ukázky se
    mu nelíbí (obraz je jednoduchý, ukazuje od začátku, co se děje, není to velká metafora); poslední věta „asi není tak špatná“ — přidá tření, že by
    poutník měl oplatit stejně a nachystat dřevo dalšímu. Chce chatu obohatit a najít víc variant.
65. **Věta 4 „vede do Asku“ je nápad Gemini, ne rozhodnutí** (2026-12-04, k Kenazu, předáno session Runar-read, ověřeno v přepisu 19d97179):
    *„s tim ze vede do ASK byla gemini napad. pro me je ASK zatim tim co je ted v produkci. ale i jeho verzy vyzkousime.“* Ask zůstává
    takový, jaký je v produkci; verze Gemini (konec čtení jako dveře do Asku) se vyzkouší.
66. **Myšlenka ✦ je to, co si člověk odnese** (2026-12-05, konverzace s Gemini, doslova v konzultace/zdroj-gemini-kruh-2026-12-05.md,
    zprávy O6, O7): *„myšlenka by měla právě uživatele tou jednou krátkou větou posouvat dál … nenásilně říká, jak se zlepšit … čtení runy,
    a tedy obrazu, je něco, co má mít děj kvůli pochopení a udělat příjemný zážitek, a myšlenka je to, co by si měl z toho odnést … ta myšlenka
    by měla mít největší váhu na konec, a pokud je myšlenka silná, tak přebije i ne moc dobré čtení runy.“* K otázce labu, z čeho ✦ vychází
    (2026-12-05, odpověď 15): *„má to být spojka u denní runy přes sféry k single čtení“* + vložená odpověď Gemini
    (konzultace/zdroj-gemini-mysl-zdroj-2026-12-05.md): ✦ vychází z principu sféry, z obrazu bere stopu hmoty. Přebíjí 2026-12-02
    *„myšlenka ✦ má svoje pravidla … tu vůbec neřešíme“* (kostra oddíl 8 bod 10).
67. **Runa dne = destilát sféry** (2026-12-05, O8, O9, odpovědi 9 a 16): *„výhoda denní runy je, že myšlenky může tvořit jako text a
    nepotřebujeme, aby nám to dělal model přes API“* · *„destilát by měl vycházet ze sfér, jelikož chci mít možnost pro uživatele udělat si
    denní runy zdarma“* · délka *„10-16“*.
68. **Proklik z runy dne otevře hned čtení té sféry** (2026-12-05, O9, odpověď 17): *„pokud se mu líbila ta myšlenka, tak by měl mít možnost
    si přečíst čtení runy té sféry … měl by tam vidět tu situaci, za kterou se skrývá ta myšlenka“* · *„znova ta sféra a hned čtení té sféry“*.
69. **Věta 4: různé závěry napříč čteními** (2026-12-05, O4): *„4. věta by měla umožňovat více různých závěrů, tak aby byly vysvětleny všechny
    možnosti, jak číst runu Kenaz. Ale ne v jednom čtení, to bude schované pomocí losu na další stejné čtení … samozřejmě až samotný test
    odhalí jak moc, ale myslím, že to je směr pro 4. větu.“*
70. **Souboj dvou sil ve větě 1 — přemýšlení nahlas, ne směr** (2026-12-05, O5, pak odpověď 14; lab to týž den omylem zapsal do kostry
    jako směr, owner: *„ty jsi tam zase zapsal moje poznámky jako pravidlo bez toho, aby to bylo jasně řečeno, co to znamená“*): *„určitě by to mohl být
    směr pro tento obraz, a hlavně runu. Nějaké jiné runy budou potřebovat možná něco jiného“*. Obsah O5: zrnko, které se každým krokem zdá
    větší, proti „to ještě vydržím“; když je všechno řečeno ve větě 1, je čtení uzavřené jedním pohybem.
71. **Souboj sil je směr, lab ho má ověřit u každé runy** (2026-12-05 večer, k opravě H70): *„pokud jsme se s Gemini dohodli na tom, že by to
    měl být souboj sil, tak to tak je. ty máš snad ověřit, jestli to tak je ve skutečnosti!!! každá runa je jiná a u některých to třeba nebude
    jen souboj … pokud to nemůžeš hned ověřit, tak uděláš maximum pro to, abychom to zapsali tak, že se na to nezapomene a prověří se to, až
    budou dostupné části kostry, jako například další sféry run, obrazy run atd.“* · k 6: *„máš se napřed podívat, jestli je to pravda pro
    všechny runy, nebo zda runa potřebuje trochu jiné zacházení, co si já osobně myslím, že je pravda. ale ty to máš zjistit.“*
72. **Věta 4: hypotéza, základ aspoň jedno napětí** (2026-12-05 večer): *„ano. je to hypotéza. je potřeba ji otestovat. základ je mít
    alespoň jednu. pak se posouváme dál.“*
73. **Emoce a věta 4 / myšlenka ✦ — až po čtení bez emocí** (2026-12-05 večer, k Gemini): *„emoce právě může říct něco o tom, jak by se mohla
    tvarovat 4. věta nebo myšlenka. je potřeba to zkusit. napřed jedeme bez emocí a přidáme je později.“*
74. **Figura „X does not Y; it only Z“ povolená; projít zákazy, které brání lepšímu čtení** (2026-12-05 večer): *„aha. takže to povolujeme,
    budeme muset projet a zkontrolovat všechny zákazy, které by nám bránily v tvorbě lepších čtení či obecně toho, jak může Rúnar mluvit …
    pokud něco u run máme … ale pak je to zakázané jinde, je nesmysl.“* Audit zákazů předán session Runar-read; k počítání četnosti
    (4M7): *„k čemu nám to bude, pokud to bude jen někde ležet … kolik takových míst … máme? ať to najde code tune“* — předáno Runar-tune.
75. **Za obrazem má být schováno víc možností** (2026-12-06, k návrhu dvou přátel zády k sobě): *„tohle je dobrý princip. sedí beze slov vedle
    sebe na lavičce a čekají jeden na druhého. snažíme se do toho dostat to, že za tím má být schováno více možností.“*
76. **Časové údaje do obrazu nepatří** (2026-12-06, k „For years she saves him the chair…“): *„žádné for years, tohle už jsem vysvětloval“* ·
    *„časové údaje jsou úplně zbytečné, viz čekat na někoho, kdo nikdy nechtěl přijít. proč bych tam měl dávat nějaký časový údaj, aby ho pak
    model použil???“*
77. **Runa dne není obraz** (2026-12-06, k ukázce labu „On the bench between two people lies a word…“): *„denní runa by neměla být obraz. je to podobné jako
    myšlenka, ale navázané na sféry, třeba jejich napětí. ale to by mělo být zapsané … je to kruh, který je potřeba držet“*. Totéž říkal 2026-12-05
    (O8, kruh-rozbor oddíl 2); v kostře ale zůstalo starší „obraz i význam“ z H7.
78. **Myšlenka ✦ je hlubší verze obrazu** (2026-12-06, k „What could be asked instead of guessed?“ — *„3. věta zní dobře, myšlenka ještě lépe“*):
    *„myšlenka nemá být převyprávění obrazu, ale jeho hlubší verze. to by sedělo.“*
79. **Lidská situace není obraz; runy dnešním životem** (2026-12-06, k lavičce a k „čekat na někoho, kdo nikdy přijít nechtěl“): *„není tohle spíš jen popis
    určité lidské situace, která v jiné formě může ve čtení najít svoje místo“* · *„já nic z tohohle nepovažuju za obraz, ale popis, jak lidé reagují …
    chci jim dodat to, co lidé v dnešní době prožívají … využíváme IS obrazy přírody, ale situace chceme, aby byly dnešní, teda bez mobilu a další
    techniky“* · víc možností *„jak pozitivních, tak negativních“*.
80. **Zkouší se na Kenazu** (2026-12-06): *„máme Kenaz, na kterém všechno teď zkoušíme, tak abychom si ověřili, že víme, jak to máme udělat pro ostatní
    runy, nebo ne?“*
81. **Tichý předpoklad v celém kruhu je špatně** (2026-12-06): *„za mě je to špatně a z něčeho, co jsem myslel, že bude pro nás určité rozšíření, děláš
    něco, co by to asi nikdy být nemělo.“*
82. **Archetyp situace** (2026-12-06, k odpovědi Gemini, doslova v konzultace/zdroj-gemini-archetyp-situace-2026-12-06.md): *„přesně popsal to, co já se snažím
    říct: jsou to archetypy situací, které jsme už nějaké podobné dříve taky dělali a zapisovali.“*
83. **Kostra drží všechno pohromadě, i nezařazené** (2026-12-06): *„v kostře má být všechno srozumitelně zapsané tak, abychom to mohli kdykoliv najít. kostra nám má
    pomoct držet všechno pohromadě, a pokud je něco nezařazeného, tak to musíme zařadit tak, abychom to mohli vidět a zařadit, když bude potřeba.“*
84. **Runa dne a kruh na Kenazu — hodnocení** (2026-12-06): pravá velikost *„zní dobře“*, světlo předané dál *„výborné“*, oheň *„nevím, možná“*; celý kruh na zrnku
    *„zatím asi to nejlepší, co jsi dnes ukázal … ale je to jen jedna runa, ale dobrá“*.
85. **Obraz na části — přemýšlení nahlas** (2026-12-06, k Gemini „za chůze“): *„když bude náš obraz delší, ale každou část bude model muset použít jinak, v jiné větě,
    jako ty síly proti sobě. pomůže nám to nějak? já přemýšlím nahlas, neříkám, že je to správně.“*
86. **Starší dokumenty prověřovat, opravené archivovat** (2026-12-06, ke kontrole katalogu situací): *„budeme muset dávat pozor na ty starší dokumenty a prověřovat je.
    nemůžeme je naslepo použít, a jakmile něco opravíme, starý dokument archivovat, ať se nám neplete do cesty. tím zároveň čistíme kostru od nežádoucích věcí.“*
87. **Obraz s otevřeným začátkem a pokračováním ve větě 3** (2026-12-06, k ukázkám v kenaz-vety-navrh oddíl 5): *„mnohem lepší. všechno.“* · k ohni: *„tohle tomu chybělo. to, že
    se někdo musí zvednout, aby šel pro to dřevo, co je blízko, a přenechal tak svoje místo“* · k ranní větě a tmě v botě: *„tohle se mi moc líbí“* · runa dne o ohni s opraveným
    čtením *„dobrý“*.
88. **Vědět, jak to má vypadat, a hlavně proč** (2026-12-06): *„samozřejmě pořád je co ladit, ale taky je důležité, že víme, jak by to mělo vypadat, a hlavně proč, co od toho
    chceme!! to je hrozně důležité!“* · *„aby nezapadlo, že obrazy už máme ne jen Land a Craft, ale další tři“*.
89. **Klec slovníku** (2026-12-06, v konverzaci s Gemini a pak labu): *„neni jednodušší to říct prostě jinak, a tím vystihnout podstatu? vím, že je tu u Kenaz držet něco při životě,
    tedy ten oheň, ale pak nás to uzavírá v kleci. moc nám to omezuje slovník“* · *„jen vytáhnu jednu věc, a to je klec, která nás drží a nepustí ven“*.
90. **Věta 4 — ne otázka, na kterou se odpoví „kdokoliv z nich“** (2026-12-06, Gemini): *„nevím, jestli by vůbec tak měla 4. věta vypadat“* · k jeho otázkám u zrnka *„zrna se ti povedla
    a myslím, že je to dobrý odrazový můstek“* · k ohni *„seeker si řekne: no kdokoliv z těch lidí … blízko u ohně je tak příjemně, že nikdo nejde přiložit“*. Appka: *„ok. zkusíme v appce.“*
91. **Co chceme předat: nenásilně učit dívat se jinak** (2026-12-07, v konverzaci s Gemini): *„to, že bychom uživatele takhle nenásilně učili, jak přemýšlet nad běžnými životními zkušenostmi, se mi
    líbí čím dál víc … runy oblečené do moderního kabátu … musí mít skryté sdělení, ale skryté jen tak, aby se uživatel sám sebe musel zeptat: já vím, já nad tím přemýšlel, ale jak to mám teda vidět, a to je náš okamžik jim ukázat nějaké směry, jak na to koukat“* ·
    první případ **otevřený cyklus**: *„otevřený cyklus je takové odkládání na později, o kterém víme, že lidi obecně žene do problémů … i ho naučit pro něj nevědomě lepším habitům. … takhle zapracovat jednu
    a později přidávat další“* · Ask: *„ne všechno musíme říct hned, od toho má uživatel Ask … tady je teda asi schované to, proč by měl chtít lepší účet“*.
92. **Obraz: počty, pozorovatel, fyzika** (2026-12-07, v konverzaci s Gemini): *„tyhle počty, když do obrazu cpeme nějaký počet, není úplně dobré“* · *„ne vždy je to předmět, ne vždy je uživatel v dění, může být
    i pozorovatel“* · *„je potřeba zachovávat fyzikální zákony“*. (Do 2026-12-08 tu byly i dvě ownerovy otázky k jednotlivým větám Gemini, vedené jako pravidlo; pravidlem nejsou.)
93. **✦ neobracet na čtenáře** (2026-12-07, hlášení fa8567cd): *„nevím, jestli je správně takhle na závěr věty říct including you. to je celkem rozkaz … ten závěr si udělá sám a sám se nad ním
    zamyslí. nemusíme mu to posouvat.“*
94. **Sváteční obrazy — otázka** (2026-12-07, hlášení 6fdc986d): *„mohli bychom udělat speciální obrazy pro tyhle významné dny … aktivní jen třeba týden před a týden po té události … dovolit jen max počet
    nabízení toho svátku … pak bude možné ho dostat zase až napřesrok. jak to vidíš ty? dává tohle nějak smysl?“* · k výměně prvku ve společném obrazu (Gemini výměna 96, ne hlášení): *„je to jen nápad … je potřeba to zkontrolovat“*.
95. **Otevřený cyklus a Ask — nesouhlas s výhradou labu** (2026-12-07): *„nesouhlasím. od toho má Asky, a pokud je použijí tak, jak jsem popsal, tak dobře pro ně. samozřejmě se můžou ptát i na jiné věci … my budeme
    do produkce postupně přidávat obrazy, takže jich nebude málo. možná budeme začínat i třeba jen s 2–3 sférami a pak je přidávat“*.
96. **Stejný obraz u jiné runy je v pořádku** (2026-12-07): *„když člověk narazí na stejný obraz a zprvu mu to přijde zvláštní, tak tím, že model nakonec od 2.–4. věty popisuje něco jiného, zase ukáže uživateli
    se koukat na ten děj z jiné perspektivy“*.
97. **Přidávat, ne nahrazovat; jedno značení sfér** (2026-12-07): *„žádný místo. písek v botě chci. prostě ho přidej“* · *„taky není důvod odstraňovat lžíci. prostě přidej tužku“* · *„v Kenaz obrazech máš S1, 2, 3
    a pak A–F … nevím proč, každopádně to je asi nějaká chyba“*.
98. **Sváteční obrazy — ano** (2026-12-07, k návrhu začít Vánocemi a slunovratem, týden před a po, každému nejvýš jednou za rok): *„14. ok. super.“* · *„15. ok.“*
99. **Odpovědi na kritiku labu** (2026-12-08): k Asku *„je to pořád to stejné … seeker se zeptá na otázku a Rúnar mu odpoví. vůbec nechápu, co tam vymýšlíš za nová pojmenování“* · k „no a co?“ *„byla to prostě moje otázka,
    na kterou jsem chtěl dostat odpověď“* · *„zatím spíš vytváříme všechno tak, abychom zjistili, jestli to funguje“* · k odkládání *„to, že škodí, je zavádějící“* · k paměti na sdělení *„někde zapiš, že se to musí dodělat, než
    to půjde ven“* · ke sférám *„S jako sféry … S1 mělo třeba 2 obrazy pro jednu sféru, tím jsme snad věděli, kolik máme sfér“* · sváteční obrazy *„zkus to“* · dotáhnout S4 *„ano“*.
100. **Podtext obrazu a sdělení vykladače** (Gemini výměny 97–99 a hlášení ce7f1a88): *„každý obraz má mít skrytý podtext“* · k významu praskliny ve vztahu, návyku a představě o sobě: *„takhle si představuju, že bude vypadat sdělení vykladače run“* · *„tohle je přesně to, co bychom měli v sobě mít. a někde mít možnost tohle uživateli sdělit“* · k místům Ask, karta sféry a čipy: *„3 místa k aplikaci se mi líbí“*, *„karta sféry tak výborná“*.
101. **Zrcadlo** (Gemini výměny 105, 106, 117–119, 123): *„pokud můžeme vytvořit zrcadlo, které uživatel symbolicky otočí, a na druhé straně se zobrazí buď výběr, nebo jedna z možností“* · *„udělat jedno pro standard a 2 pro premium. zrcadel je vždy víc než 2“* · *„ty jsi teď řekl 5 různých zrcadel a to se mi moc a moc líbí“* · *„zrcadlo by nemělo mluvit obrazem. to už má být životní situace“* · *„výklad 4 vět, myšlenka, zrcadlo a lucerna by se neměli opakovat, ale přicházet s hlubším rozšířením“* · *„zrcadlo musí položit základ pro lucernu“*.
102. **Lucerna je Ask v novém kabátu** (2026-12-08 20:24 a Gemini výměny 107, 111): *„Lucerna zatím zůstane ASK v novém kabátu, jen bude mít novou nápovědu otázek“* · *„já lucernu beru jako ASK“* · *„lucerna je jen symbol, otázka je na seekerovi. není potřeba se ho na něco ptát“*.
103. **Emoce: nejvýš pět a i dobré; jiné vstupy před čtením nebudou** (Gemini výměny 99, 100, 110): *„spíš bych jich nedával moc, ale max 5 kategorií“* · *„úplně ti z toho vypadly pozitivní stavy mysli“* · o oblasti, hledání a čase: *„ostatní už v V4 nebudou. nové je emoce, která je nahrazuje, a volný text je zatím nedosažitelný“*.
104. **Myšlenka ✦ je bez obrazu a neopakuje větu 4** (2026-12-06 13:20 a Gemini výměny 100, 102): *„právě že v myšlence nemá být obraz vůbec přítomný, má to být význam toho sdělení“* (řečeno u kříže) · *„myšlenka je to, co by si měl ze čtení uživatel odnést, ale je to hlubší význam bez obrazu“* · *„4. věta a myšlenka se nemají opakovat“*.
105. **Úhel mění znění, ale drží podstatu obrazu** (Gemini výměna 102 a 2026-12-02 18:04): *„úhel je dobrý v tom, že mění znění textu, ale musí držet podstatu obrazu“* · *„můžeme vytvořit čistý jednoduchý obraz a pomocí úhlu nechat model na něj nahlížet z jiných pozic“*.
106. **Týden, souhrn, uložená věta** (Gemini výměny 24, 26): *„uživatel vidí vždy celý týden a jednotlivou runu pro každý den“* · *„určitá viditelnost toho, co udělal, je na místě“* · *„uživatel by měl být trochu v napětí s tím, že chce vědět, jaké je shrnutí jeho týdne, ale už to není zdarma. to se mi líbí“* · *„rychlé uložení jedné věty je super“*.
107. **Oblast života je jeviště, ne sféra** (Gemini výměna 110): *„takže zrcadlo je to, kde se ukážou tyhle jeviště“* · *„area of life jako jeviště by se upravila a sníž počet na přijatelný“* · *„ty jsi řekl jeviště. to dává smysl“*.
108. **Obraz je forma** (2026-12-02 17:40): *„ten obraz je prostě jen forma, jak to čtení udělat zajímavější. jak do něj dostat islandskou tématiku, přírodu“*.
109. **Sušenka — oprava výkladu** (2026-12-04 16:16 a 18:07): *„primárně jde o to, že dítě dává něco, co má samo rádo. je to gesto. chce se podělit“* · *„obraz nebude vždy úžasný, ale zbytek být může, a taky úžasný obraz neznamená úžasné čtení“*.
110. **Kontrola a systém proti špatnému zápisu** (2026-12-08 20:24 a 2026-12-03 20:42): *„všechno to pořádně zkontroluj, ne že zase něco špatně přečteš a zapíšeš“* · *„máš si v tom udělat takový systém, že se to dít nebude“* · *„pokud ti něco není jasné, tak se mě na to zeptej“* · *„už nic nezapisuj, jak to říkám, ale napřed mi řekni lepšími slovy, jak to chápeš“*.
111. **Každé slovo umět vysvětlit, ne za každou cenu** (2026-12-04 18:16 a 2026-12-02 21:49): *„každé slovo, které používáme, musíme umět vysvětlit“* · *„nejde o to plnit to za každých okolností. taky se to bude muset testovat“*.
112. **Roční období jen tam, kde ho runa potřebuje** (2026-12-04 20:34 a 2026-12-06 20:08): *„dřív jsme sezónu řešili, ale moc úzkostlivě, jelikož třeba Isa ji spíš potřebuje“* · k zimní větě Wunja: *„klidně. zní to jako dobrý směr“*.
113. **Kenaz se zkouší v appce** (2026-12-01 21:22 a Gemini výměna 112): *„udělej mi to na Kenaz. a já ho budu testovat na produkci“* · *„udělej to pro Kenaz, jelikož na něm testujeme V4 v produkci“*.
114. **Runa dne V4 pro Kenaz do appky** (hlášení 9f99c6c9, 2026-12-08): *„Kenaz rune of the day V4 už bychom měli taky nasadit“*.
115. **Jak číst rozhovory s Gemini** (2026-12-08 20:52): *„já přece po tobě nechci, abys něco slepě přepisoval“* · *„pokud něco Gemini pochválím, tak je to pro tebe impuls, že se mi to líbí a je to směr, kterým asi chci jít“* · *„pokud něco píše Gemini, já to nekomentuju, tak to máš ty projít a dát mi na to svůj názor, jelikož znáš naši kostru“*.
116. **Definice runy ve čtení ne; staticky jinde** (2026-12-08 20:52): *„ne, definici Kenaz tak úplně nechci. takže takhle historicky ne. určitě teda ne ve čtení“* · *„statické, to je něco jiného. tam přemýšlím, že přesuneme to, co máme teď pro denní runu. zapiš to do backlogu“*.
117. **Pochvala v rozhovoru ještě není směr** (2026-12-08 21:49): *„když řeknu, že se mi to líbí, ale pak to s Gemini probíráme dál, tak se ta myšlenka rozvíjí a vyvíjí se. není automaticky řeknu líbí se mi to, směr“*.
118. **Pět jevišť, pět nálad, Lucerna jako Ask** (2026-12-08 21:49): *„pět částí života v Zrcadle ok. pět nálad ok. Lucerna bude teda, jak jsem říkal, zatím to stejné jako ASK. bude přístupné i pro Zrcadlo a dál to budeme řešit, až bude vyřešeno to předtím“* · k jménu *„gemini nazval jevištěm. což se mi líbí“*.
119. **Lucerna pod Zrcadlem bez obrazu, otázky nabízíme my; myšlenka bez nálady** (2026-12-08 večer, k ukázce labu): *„ASK se bude jmenovat Lucerna“* · *„v lucerně pod zrcadlem žádný obraz používat nebude“* · *„to, na co se může uživatel zeptat, je to, co mu máme my nabídnout“* · *„myšlenka bez nálady“* · k větě 4 *„tohle přece vyšlo z toho, co psal Gemini, a sám bys měl poznat, že tam dělal hromadu chyb“*.
120. **Kenaz tři sféry, srozumitelná jména** (2026-12-08 22:21, k návrhu CODE-tune sloučit osm sfér do tří): *„mně nevadí, že tam bude více sfér, ale 8? to je trochu hodně. jak to má pak uživatel poznat, na co kliknout, je to prostě matoucí“* · *„takže teď je méně více. pak můžeme postupně přidávat nebo obměňovat“* · ke třem sférám *„1. souhlas“* · ke jménům *„srozumitelná. pořád se to testuje“*.
121. **Co je runa dne** (2026-12-09, k přehledu vývoje runy dne): *„denní runa by neměla mít žádný obraz, ale popisovat to, co runa nebo pak sféra vyjadřují. má se dotýkat tématu sféry. ne obrazu ve sféře“* · *„člověk otevře na kapitole, která má nadpis spot on přesně na téma, nad kterým jsem přemýšlel“* · *„denní runa má zaujmout a nepustit člověka a ideálně by si měl udělat čtení té runy. myšlenka je … výtažek toho, co řeklo či bylo myšleno čtením“* · ke stylu *„neosobní aforismus ve třetí osobě, jako vytesaný nápis na kameni“* a třem větám Kenazu *„tohle je styl, který chci vidět“* · k pravidlům Gemini *„přidat. já z toho budu vyzobávat, co se mi líbí“*. Večer k délce *„ano, takhle je delší“*, k počtu vět *„3–5 může být ten počet“*, k větě o pochodni *„denní runa může popisovat to, co je význam runy“* a *„pak jako další jiná denní runa, co míří přímo na sféru“*; k výkladu labu (druhy se střídají po dnech, věta o runě vede do čtení s volbou sféry, věta o sféře rovnou do čtení té sféry) *„1. ano“*.
122. **Zrcadlo je jedno a obecné; tuhle verzi bere owner jako správnou** (2026-12-10 a Gemini „Psychologie runového zrcadlení“ výměny 10, 11): *„dam ti ted verzi od gemini co bude ta spravna“* · *„Prusecik je vyborny“* · *„Zrcadlo jako univerzalni prusecik je myslim presne to co potrebujeme“* · *„zrcadlo tomu doda to co by mel clovek vudet v odraze obrazu“*.
123. **Lucerna 1 a Lucerna 2** (Gemini „Psychologie runového zrcadlení“ výměna 11, „Sféry runového výkladu“ výměny 17, 18, 20): k tomu, že první jen překlopí Zrcadlo do jeviště, souhlasí · *„prvni chceme mit prepripravene otazky“* · *„chce obecny popis az do lucerny2“* · *„Je to presne co hledam. A lucerna 1 je uplne jak mental i kouc“* · k druhé *„Spis by se mi libilo.mu proste ukazat oba smery a sikovne je smisit ve dvou vetach“*.
124. **Jména a popis sfér, mapa pro 25 run jako základ** (Gemini „Sféry runového výkladu“ výměny 13–16): *„nazev je to co cloveka pritahne“* · *„Me se spis libi A“* · *„me se tak jak.jsi ty sfery vytvoril libi, urcite je to dobry zaklad pro dalsi praci“* · k popisu pod jménem *„vnimam jako.dulezity aby se clovek zorientoval“*.
125. **V runě dne se člověk musí poznat** (Gemini „Sféry runového výkladu“ výměny 11, 23): *„Denni runa ma byt onboarding pro cele cteni jedne runy nema to byt nahrazka toho“* · *„Kratke uderne a spousta lidi se v tom pozna“* · *„V denni rune se clovek.musi poznat“*.
126. **Tarify vrstev** (2026-12-11, odpovědi na čtyři otázky labu z 2026-12-10; Gemini „Sféry runového výkladu“ výměna 27): na otázku, jestli má mít Standard čtení, Zrcadlo a Lucernu 1 a Premium navíc Lucernu 2, *„1. ano“* · *„Zde je na kazdou otazku odpoved ano“*.
127. **Čtení celé v obraze, runa pojmenovaná uvnitř děje, otázka na konci zůstává, píše model** (2026-12-11 k otázkám 2 a 3; Gemini „Sféry runového výkladu“ výměna 28): *„2. ano“* · *„3. ano“* · *„Lucerna nemohla prevzit zaverecnou otazku. Tak musi byt vzdy pritomna ve cteni jelikoz je to zaklad pro vsechny“* · *„mozna nekteri lide by ji tam radi vydeli kdyz uz je to o runach“*.
128. **Opěrný bod a břemeno, které není vidět** (Gemini „Sféry runového výkladu“ výměna 28; 2026-12-11): *„Tohle mi prijde dulezite“* · *„kazdy clovek si nese nejake bremeno. identifikovat ho musi on sam a sundat ho musi taky on sam“* · *„nenasilne identifikovali ale nevyvolavali v cloveku uzkost“* · *„spis mu ukazat smer kam jit“*.
129. **Vzorce jsou pro nás, ne pro člověka** (Gemini „Sféry runového výkladu“ výměny 29, 30): *„Vzorce jsi pojmenoval vyborne a jak pristupovat“* · *„tim uz jsme.spis pordna a tam jit nechceme“* · k tomu, že zůstanou v pozadí, *„Souhlasim. Pouzijeme“*.
130. **Dnešní obyčejné věci do obrazu smí** (Gemini „Sféry runového výkladu“ výměna 27): *„Chceme spis vyuzit unikatni prirody islandu a vyvarovat se vecem jako je auto, telefon, traktor, zbijecka“* · *„Slovo jako termoska, spacak, tepla bunda jsou v poradku“*.
131. **Obraz se mírně změní a je z toho jiné čtení** (Gemini „Sféry runového výkladu“ výměny 30, 31): k větvím místo „buď, anebo“ *„To vypada dobre“* · *„obraz se mirne zmeni a je z toho jine cteni“* · *„samozrejme se to musi otestovat a overit“*.
132. **Každou větu po sobě přečíst, z obrazu nesmí vzniknout nesmysl** (2026-12-11 večer, k ukázce labu): *„hvizdani v rukou je samozrejme totalni nesmysl“* · *„jak to ze si to po sobe nekontrolujes jak vyresit to aby jsi z obrazu nedelal nesmysly“*.
133. **Výklady: napřed čtení, pak vstupy** (2026-12-13, k návrhu voleb před tahem): *„napred potrebujeme zjistit, ze nam bude fungovat cteni tak jak chceme pak do nej muzeme zacit pridavat dalsi vstupy a popripade upravit kde je bude kdo vkladat.“*
134. **Zrcadlo výkladu: zkusí se obě verze** (2026-12-13, na otázku, zda proti generovanému Zrcadlu postavit i Zrcadlo středové runy z knihovny): *„ano. zkusime obe verze.“*
135. **Jména druhů výkladu a míst anglicky a islandsky od začátku** (2026-12-13, k bodu labu o jménech druhů): *„tohla ma byt podle EN od zacatku ne podle cestiny“*.
136. **Lucerna 2 smí oslovit čtenáře „you“** (2026-12-13, na otázku labu „Smí Lucerna 2 oslovit čtenáře „you“?“ k anglickému znění *What can you hear right now?*): *„ano you muze“*.
137. **Životní runa: dávkovat, co znamená, gradovat jako kruh, ale postavená jinak** (2026-12-14 18:09, k šestitýdenní cestě od Gemini v labu
     encyklopedie; owner chtěl tři jiné varianty): *„maji rekl bych uzivateli davkovat to co znamena jeho zivotni runa a mel by se o ni dozvedet
     maximum. to klidne muze byt i historie runy, jelikoz je to neco co ho definuje. muze byt kratsi delsi, ale zajimava, ma gradovat stejne jako
     cele single steni od denni runy az to lucernu. nema byt udelana stejne!!! pozor na to. nechci to stejne co uz mame.“*
138. **Životní runa musí říct něco zajímavého o člověku** (2026-12-14 18:33, k prvním třem variantám labu Kámen, Rok s runou, Stopy):
     *„prinasi to neco zajimaveho o cloveku? o jeho zivotni rune?“* · *„napsdal jsi to tak ze me to nezaujalo. zkus to znova a mnohem lepe!“*
139. **Životní runa: Sestup do runy není návrh; dál se řeší s Gemini** (2026-12-14 19:45, odpověď na zprávu, že na stole je „Sestup do runy“
     z labu encyklopedie; s odkazem na rozhovor s Gemini): *„vsak to nic nerika. neni to ani navrh.“* · *„s gemini tady budeme resit zivotni
     ruynu s tebou. projdi jeho navrh.“*
140. **Životní runa: bez schváleného návrhu je všechno jen možná** (2026-12-14 večer, k bodům 7 a 8 rozboru návrhu Gemini — historie
     v životní runě a „není o člověku“; s odkazem na druhé kolo s Gemini): *„ja nevim jak to bude s historii vypadat. pokud nemam navrh
     ktery schvalim vsechno je jen mozna.“* · *„nektere veci nesedi a je potreba upravit nebo najit reseni jak to udelat zajimave!“*
141. **Životní runa: portrét runy zní dobře; objevování životní runy; encyklopedie se plní ze schváleného příkladu** (2026-12-14 večer,
     odpověď na otázky k portrétu Tiwazu ve dvou podobách — G jako typ člověka, R jako portrét runy — a k zákazu z 2026-09-27):
     *„R zni dobre. moje otazka je. bude zivotni runa jako objevovani zivotni runy. muze byt to tomhle textu pokracovani? tak aby clovek
     nahled na vsechny stranky zivotni runy?“* · *„vsechno by melo byt z encyklopedie takze az udelas schaleny priklad tak zapisujeme. at mame
     proformu a vime jak ma vypadat vsech od zivotni runy az po lucernu.“* · *„asi zustane zakaz. me se libi povaha jako archetyp.“*
142. **Životní runa: portrét a stránka „cena“ se povedly; napětí držet až do konce; schválená práce má být opakovatelná pro každou session**
     (2026-12-14 večer, k portrétu Tiwazu a jeho pokračování „cena“): *„me se to moc libi. to se fakt povedlo.“* · *„co schaliveme tak ty vis jak
     si to vytvoril a kazda session by mela byt schopna udelat stejnou praci jako ty. to plati vsude a pro vsechny.“* · *„delka je dobra a
     prijde mi ze te to tak zajimave, ze clovek bude chtit videt co prijde priste. tohle napeti musime drzet az do konce.“* · *„kazda dalsi cast
     ma gradovat a ma prines neco noveho, jiny pohled.“*
143. **Životní runa: stránky Tiwazu 3–6 nejsou ono; nové věty smí; otázka runy jen na konci** (2026-12-14 večer, odpovědi na tři otázky ke
     stránkám 3–6: drží napětí · smí zůstat věty, které nejsou z ownerova popisu · kde má stát most k člověku): *„1. neni to ono. gemini to
     popisuje.. 2. ano muzou zustat.my tvorime a tvorime i nove. 3. jen na konci.“* · k hodnocení Gemini: *„prvne overit az pak popripade
     zapracovat.“*
144. **Výklady: Kompas zní jako výklad každé runy zvlášť, slovníkově, bez archetypu; stavět se bude podle encyklopedie run** (2026-12-14
     večer, po zkoušce 1b, místo odpovědi na otázky o Mostu a opravě Kompasu): *„i ted naposledy definovali, ze ma kompas vypadat? prijde mi
     to jako vyklad kazde runy zvlast! prijde mi ze to na sebe nejak hezky nenavazuje a je to slovnikovy vyklad bez archetypu.“* ·
     *„kazdopadne ted vytvarime encyklopedii run podle ktere se ted bude stavet. podivej se na to. zatim to stavime pro jednu runu.“*
145. **Životní runa potřebuje šířku; na první runě se to dělá důkladně, aby to každá další měla jednodušší** (2026-12-14 večer, k bodu 2
     mé zprávy — stránky Tiwazu ždímají jednu osu): *„takze potrebujeme sirku, jak ji docilit? tohle bude problem u kazde runy. proto tohle
     delame dokonale, aby to mela pak kazda dalsi runa jednodusi, protoze uz vime co hledame a tvorime.“*
146. **Životní runa: šířka se měří osami; napsat stránky pro všechny osy Tiwazu** (2026-12-14 večer, odpovědi na otázky 1 a 2: měřit
     šířku osami místo pevných přihrádek · které osy mají být stránkami): *„1. ano osy. 2. napis vsechny stranky“*
147. **Životní runa: stránka mluví o runě, ne o básních; pořád táž runa** (2026-12-14 večer, ke stránkám Tiwazu pro všechny osy, které
     vyprávěly o pramenech): *„jenze tvoje priklady to berou hodne ze siroka. me asi nejde o to ze ma byt zmineno ze to je z nejake basne.
     to neni dulezite. ma to byt porad stejna runa. to co je v basni muze runu popisovat v jinem uhlu ale kdy to zacnme rikat neco
     o ruznych basni je to jen wikipedia.“*
148. **Výklady: runy, které na sebe reagují, přinášejí do výkladu něco navíc; Tiwaz je předloha popisu runy, ne obsah výkladu** (2026-12-14
     večer, po zastavení Kompasu a otázce, jestli má počkat na hesla encyklopedie): *„ok. udelej si poradek. tec to byl velky chaos! to jak s polu
     runy reaguji. mi prijde jako hodne zajimave. neco co do sreadu vnasi neco navic. to jak budou presne vypada sready z encyklopedie neni jasne.
     nebude to tyr a vlk. to slozi jako predloha toho co popisuje runu tiwaz.“*
149. **Životní runa: šířka z významu runy, ne z dalších pramenů; vytáhnout zajímavé z druhého rozboru Tiwazu** (2026-12-14 večer, s odkazy
     na dva rozhovory s Gemini — v prvním ownerova výhrada k přepsaným stránkám, druhý je starší rozbor Tiwazu): *„napsal jsem to gemini.
     co vidim jako problem.“* · *„je to jeden pohled. dam ti jeste jiny rozbor tiwaz. zkus z toho vytahnout neco zajimaveho.“* Výhrada
     sama je řečená ke Gemini (doslova v pracovním listu životní runy, oddíl 15): pořád ruka a vlk, další básně to dělají těžší, šířka má
     jít z významu runy.
150. **Životní runa: stránky z významu runy jsou správná cesta; člověk se v ní má najít, nebo ne; v encyklopedii jen platné** (2026-12-14 večer, k šesti stránkám Tiwazu psaným z významu runy; ke Gemini v rozhovoru „Výklad denní runy“ o tom, k čemu životní runa je):
     *„spravna cesta. jeste to zkoutroluj ze to sedi v encyklopedii a ze je vse na spravnem miste. opravit chyby . nechceme tam mit to co neni
     platne. prvni navrh musi byt cisty.“* · *„opakuji. je to zivotni runa. at chci nebo ne tak se v ni ma clovek najit nebo ne, ale tak to ma byt.“*
151. **„Najít se, nebo ne“: poznat se není špatně a poznat se člověk nemusí; něco sedět bude a něco ne** (2026-12-14 večer; ke Gemini, co ta věta
     znamená, a v chatu k jeho popisu): *„jak by jsi popsal vyznam teto vety. nechci aby byla jen zapsana ma svuj vyznma v tom, ze to ze se clovek pozna ve cteni nebo zivotni rune
     neni spatne. jestejne jako se v nejakem prirovnani poznat nemusi. neco sedet bude a neco ne.“* · *„gemini to hezky popsal. to presne sedi.
     over si to! ne proti kostre, ale ze to plati.“*
152. **Životní runa: šest stránek Tiwazu schváleno, „cena“ do zásoby, zkusit druhou runu bez mýtu** (2026-12-14 noc, odpovědi na tři otázky:
     schvalujete znění šesti stránek · má „cena“ zůstat v zásobě pro výklad 1:1 · islandština Tiwazu, nebo druhá runa bez mýtu):
     *„1. ano. 2. zasoba. 3. zkus druhou runu bez mytu“*
153. **Životní runa: původní zadání z rozboru Tiwazu (vrstvy, zrcadlo, runy před a po, nemá všechno popsat) a pokyn hledat v něm, co encyklopedii rozšíří**
     (ke Gemini 2026-12-13 v rozhovoru „Perspectives on Tiwaz“; v chatu 2026-12-14 noc): *„Hodne se mi liby jak jsi sel hloubeji a hloubeji do
     samotneho nitra runy jako by jso sel do nitra cloveka a nastavoval mu zrcadlo. Nechci aby to bulo tvrzeni o cliveku a rady co ma delat“* ·
     *„Kazda cas musi v cloveku vyvolat ,ze se chce priste dozvedet vic a nema za ukol presne vsechno popsat to je na uzivateli aby to obevil.“* ·
     *„je v ni jeste neco zajimaveho co v encyklopedii. neni? neco co by nam ji rozsirilo presne tak jako jsme udelali ted. neco asi s upravami.“*
154. **Životní runa: věty jsou definice, čtení musí znít lépe; tři stránky Tiwazu ano, bez zakončení, rámec „krajina“ použijeme** (2026-12-14 noc;
     odpovědi na otázky ke třem novým stránkám Tiwazu, k zakončení stránek a ke třem otázkám navíc; ke Gemini o portrétu Isy):
     *„1. vsechny tri. 2. bez nej. 3. ano zkus na ise 7. me se taky libi. pouzijeme.“* · *„tyhle interakce mezi runama se nam budou hodit pro
     sready. je dobre vedet jak je gemini vytvoril at mame stejny ci podobny styl.“* · *„kazda veta zvlast je vyborna definice, ale v zivotni
     rune to musi snit lepe kdyz se to cte nebo posloucha.“* · *„u ISA se mi vety libi jako definice z kterych cerpame pro jine texty, ale jako
     cteni zivotni runy to neni moc plynule. mluvim o portretu. takze je to spis o zvoleni jak ma mluvit.“*

155. **Výklady: vazby runa na runu pojmenovat a doplňovat, aby se výklad skládal; tvrdá runa přinese krátký úderný pohled na změnu;
     nezamykat čtenáře do škatulky; vyřčená a nevyřčená otázka; víc variant stavby** (2026-12-15, v rozhovoru s Gemini, který owner poslal
     CODE-read se slovy *„ty odpovidas ted stejne a hledame pruseciky“*): *„Kazda runa ma nejkaou interanci s vedlejsi runou. A proto by asi bylo
     fajn si to presne pojmenovat a doplnovat tyhle vazby runy na runu“* · *„Samotna stavba vety je malo. Toho si clovek ani nevsimne.“* ·
     *„rychla , tvrda runa prinese kratke "uderny" pohledn nantu zmenu kterou udela“* · *„zbytecne samo zamika do skatulky misto aby stale
     zustalo vice otevrene dalsim moznostem. Porad zalezi na cloveku co si sam vybere.“* · *„vyrcena otazka uzivatele. Nevyrcena je ta kdy si
     necha udslat nejaky obecny vyklad“* · *„Prakticky nam to umoznuje mit vice variant vykladu.“*
156. **Životní runa: Rúnar nemluví sám za sebe, rámec „krajina“ nesedí, učebnicová Isa nestačí; co se nehodí sem, může jinam** (2026-12-15; odpovědi na
     tři otázky: který hlas, kterou runu přepsat, kde má zaznít rámec „krajina“): *„nejedna se o zadnou fyzickou krajinu. je to jen metafora, ale
     stejne v ni nebydli. takze za me je to cele spatne. tahle definice vubec nesedi.“* · *„hlas 1 velmi spatne. runar tohle nedela. nemluvi sam za sebe.“* ·
     *„hlas 2 je lepsi. pro zivotni runu to urcite nepouzijem ale treba nekde jo.“* · *„rikam, ze nechci ucebnicove cteni run a co dostanu typicka ISA
     kterou dela kazdy protoze to je zaklad.“*
157. **Životní runa: pevný bod drží text, portrét a „cena“ jsou základ, víc částí z různých úhlů, třetí osoba** (2026-12-15, ke Gemini): *„Jakmile ma cteni
     pevny bod kolem ketereho se muze pohybovat vznika dobre cteni.“* · *„Runar nikdy nebude mluvit v prvni osobe me ctenari. On popisuje.“* ·
     *„Zivotni runa muze obsahovat zivotni situace.“* · *„A portret, cena je dobry zaklad tady u tiwaz.“* · *„Tady tvorime zivotni runu ktera mam mit svuj styl.“*
158. **Encyklopedie: význam bez obrazu, ze životních situací; každé slovo ukotvit; jen EN a IS** (2026-12-15, ke Gemini): *„Popisovat ted nece jen na
     zaklade seti do zeme neni nejlepsi. To je jen jeden pohled ostatni musi vychazet ze zivotnich situaci jinak nenabizime nic noveho.“* · *„Ale ja
     tam spis v ise se vsechno zastavi, v jera se.vsechno.meni jen to nejde videt!“* · *„slova jako vaha, rteplota maji vice vyznamu a je vzdy potreba je
     jasne ukotvyt“* · *„Encyklopedie je striktne v EN a IS.“*

159. **Výklady: otázka před čtením je logická; texty run mají mít jméno, ne „moje / tvoje popisy“; organizace potřebuje údržbu** (2026-12-15,
     odpovědi na mou zprávu o oddílu 24): *„to ze by mohla byt otazka pred cteni je logicke. mas na to jiny pohled?“* · *„ja zadne popisy nedelam.
     pokud referujes k necemu jako moje popisy tak nevim o cem mluvis. takze ty popisy maji mit nejake jmeno, ale ne moje nebo tovje popisy.“* ·
     *„vidim ze mame hrozny bordel v organicazi. a chtelo by to poradnou udrzbu tak aby jsi vedel kde co je, co ma byt kde zapsane“*

160. **Výklady: jeden střed, kolem kterého se čtení točí — síla středové runy čtení začíná i končí, ostatní runy ji tvarují; jasný mantinel
     z encyklopedie místo nejasných slov** (2026-12-15, odpovědi na oddíl 25): *„nez davat kazdemu aby se rozhodl jak to bude vnimat jasny mantnel.
     proto delame encyklopedii run kde ma byt presne dane jak budeme chapat vsechny tyhle detaily“* · *„jak je mysleno something? … ja z toho
     necitm napeti a dynamiku“* · *„u spredu mi prijde ze je potreba mit nejaky bod kolme ktereho se to "toci" … a "stredova" runa kde jen jeji
     "sila" je to kde to zacina a konci. ostatni runy ji tvaruji“* · *„nechci aby jsi to zapisova jak jsme to rekl,a le aby to bylo tak jak se
     kazdy pochopi.“*

161. **Žádný časový údaj a žádná vymyšlená historie lidí v žádném textu; pravidla se mají dostat k tomu, kdo píše** (2026-12-15 večer, k příběhu
     o dvou sestrách v životní runě Isy): *„pribeh je spatny. dve sestry? proc? 9 roku proc? tohle bylo uz davno receno ze nikdy!“* ·
     *„pravidla jako zadny casovy udaleje v v obraze a vykladech“* · *„ja chci aby jsi identifikoval vsechna problemova mista a navrhl napravu“*.

162. **Životní runa: portrét Isy je začátek, způsob psaní se pořád ladí; druhá část Isy podle „ceny“ Tiwazu** (2026-12-15 večer, na otázku, jestli
     bere portrét „Isa is a single line…“): *„bereme ji jako zacatek. porad se snazime odladit to aby jsi vedel jak je psat.“* ·
     *„ta verze tiwaz s vlkem a tyrem. ona znela dobre. zkus to udelat podobne pro ISA.“*

163. **Životní runa: příběhy Isy „stuha“ a „první řeky“ ne; napřed najít čtení Tiwazu s Týrem a vlkem o šesti částech** (2026-12-15 večer, na otázku,
     která verze je blíž): *„ani jedna.“* · *„najdi mi napred cteni tiwaz s tyr a vlkem! ma mysli 6 casti.“*

164. **Životní runa: šestidílné čtení Tiwazu je vzor, rozebrat a označit, jak je udělané; otevřený vějíř** (2026-12-15 večer, na otázku, jestli je to to čtení,
     které myslel; o vějíři ke Gemini v rozhovoru „Výklad pětirunového kříže“): *„ale to cteni do sebe zapada. hlavne je to porad to nejlepsi s cim jsi prisel.“* ·
     *„samozrejme bude potreba pridat znacky jak jsi ho udelal tak aby se to dalo replikovat na jinou runu.“* · *„mluvili jsme tady o feature kde by se za nejakym
     vyzname objevilo jeho dalsi moznosti nebo popis.“* · *„otevreny vejir! to je ono.“*

165. **Výklady se ověřují postupně; před zkouškou zapsat, co vím, co očekávám, co tuším a co nevím** (2026-12-15, k oddílu 29 a odpovědím
     Gemini na otázky 11–15): *„hlavne zapis ze se jedna o postupne testovani!!“* · *„tohle by se melo stat pravidle. urcit si co vime, co ocekavame,
     co tusime, a co nevime … cim mene je otazek nevim a cim vice je otaze tusim nebo vim. pak to znamena ze vis co delas. a co bude delat model.
     zatim testujeme tady, ale to pak bude platit i pro to co bude posilat model jako odpoved.“*

166. **Nápady mají čekat přímo u tématu, kam patří, a někdo je musí z rozhovorů vytáhnout; vějíř = klepnutí na slovo; Isa o šesti částech a oprava Tiwazu ano**
     (2026-12-15 večer, odpovědi na tři otázky: napsat celou Isu podle značek · opravit slabá místa Tiwazu · je klepnutí na slovo to, co si představoval):
     *„1. ano 2. ano 3. ano“* · *„mit jeste nekde misto kde se budou presne tam kam to patri vkladat tuhle podobne napady“* · *„nechci aby se dobre napady ztraceli!“* ·
     *„pokud je nikdo z vas neidentifikuje a nezapise tak ja na to zapomenu“*

167. **Myšlenka ✦ je krátká, jedna věta; Zrcadlo je delší, 2–3 věty, délka se ověří na ukázkách**
     (2026-12-16, odpověď na otázku 6 „Karta Zrcadla chce 1–2 věty, ty jsi 13. 12. řekl delší rozvedení. Platí delší?“):
     *„myslenak je kratka 1 veta. zrcadlo musi byt delsi. 2-3 vety uvidime jak to bude vypadat.“*

168. **Střed výkladu bez obrazu — spíš ne, jako ve v3**
     (2026-12-16, odpověď na otázku 3 „Má mít střed výkladu obraz?“; owner se napřed zeptal, k čemu otázka je):
     *„jestli spready tak spis ne. pokud se nemilim. tka v3 tak fungovala dlouho.“*

169. **Všechno, z čeho se čerpá, do EN a IS hned — i mytologie; karty V4 vyřešit a domluvit se se session**
     (2026-12-16, odpovědi na otázku 4 „Mám převést celou mytologii do EN hned, nebo až se z ní bude psát?“ a na opravu bodu 6
     „karty V4 zůstávají česky, protože se na nich právě pracuje“): *„vsechno z ceho se cerpa.“* · *„tak to vyres! reknio jim to. se nejak domluvte.“*

170. **Uvítací věty a „Where to start“ v první osobě zatím zůstávají**
     (2026-12-16, odpověď na otázku 1 „Uvítací věty a okno Where to start mluví v první osobě, čtení nikdy. Nechat je, nebo přepsat?“):
     *„1. zatim nechame.“*

171. **Návod smí mluvit v první osobě, když mluví jako Rúnar; celý příběh appky musí zapadat do sebe — zrcadlo a světlo = Zrcadlo a Lucerna**
     (2026-12-16, odpověď na otázku, jestli návod „How a reading works“ v první osobě zůstane jako uvítání):
     *„pokud to mluvi jako runar tak jo. ale cely pribeh musi zapadat do sebe. runar is helping you to mirror yourself in the mirror. runar carrys the light.“* ·
     *„to se da popsat jako ta nase lucerna1,2 coz je prevleceny ASK runar.“*

172. **Jedno místo, které ukazuje, co je pravda; kdo píše návrh, čerpá jen z určených zdrojů a řekne, jestli dělá podle v2, nebo V4**
     (2026-12-16): *„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda. to co runy znamenaji to jak je ctene atd. mame kostru a encyklopedii.“* ·
     *„nechci aby mi nekdo psal kdyz dostane za ukol udelat nejaky navrh na cteni a on cerpal z dokumentu co proto nejsou urcene.“* ·
     *„ano i v2 ale musi to byt oznaceno a me to musi byt receno. delam podle v2 nebo v4 nebo vzal jsem necoz v2 a tady to z v4“*

173. **Životní runa: šestidílná Isa o lodi není ono; moc opakování; zkusit jiný pohled** (2026-12-16 večer, k šesti částem Isy; ke Gemini 2026-12-14 v rozhovoru
     „Anatomie životní runy“): *„sekera je pribeh o lodce a nekom kdo ji prisel vysekat. co to ma spolecneho s zivotni runou?“* · *„neni to ono. hodne opakovani.“* ·
     *„zkusime jiny pohled.“* · *„nemela by o me nic tvrdit, ale mel bych se dozvedet co runa reprezentuje a melo by to byt receno takovou formou aby se v tom clovek hledal.“*

174. **Heslo Isy, oddíl „Meaning without images“ (M1–M5) schválený**
     (2026-12-16, odpověď na otázku 1 „Schvaluješ řádky M1–M5?“): *„1. ok schvaleno.“*

175. **Každý návrh a zkouška nese štítek: co se testuje, odkud se bralo a podle čeho; když agent neví, odkud brát, je to díra kostry**
     (2026-12-16, k měření tří agentů): *„to ze to sam vezme mi nevadi, ale to ze nevi odkud to brat je problem. jeden zdroj pravdy.“* ·
     *„ale agent nenapsal teda kde to vzal a co stim dela je to tak? nema to stitek. treba testujeme znemu. testujeme spread atd..“*

176. **Chleba v troubě u Jery nevadí; Kenaz V4 je předloha, podle které se budou dělat ostatní runy**
     (2026-12-16, odpověď na otázku 2 o obrazu chleba v bance): *„hele me chleba v troube nevadi. ale nemam kontext.“* ·
     *„prave proto delame kenaz ktery ma byt predloha pro to jak se a podle ceho budou delat ostatni runy, kenaz v4.“*

177. **Nikdo neví, kde hledat a kam zapisovat; text runy: vadí stavba věty, ne opakované slovo; výtka není zákaz** (2026-12-16 noc, k myšlence o řece pod ledem
     zapsané jako nový nápad a ke krátkému textu Isy): *„tohle je veta co se v nasem systemu opakuje dokola“* · *„zadny agent nevi kam se ma koukat. kde ma hleda a kde
     ma zapisovat data. ty jsou nakonec vsude a nikde!“* · *„klasicky z extremu do extremu.“* · *„problem je ve stavbe vety ne to ze reknu ze se nejake slovo moc opakuje.“*

178. **Oddíl „už zkoušeno“ u runy nese všechno od založení přes zkoušky po schválené nebo vyřazené; Kenaz napřed celý jako předloha — informace se má proměnit v práci, ne jen přečíst**
     (2026-12-16 noc, k balíčku zdrojů): *„ma tam byt vsechno od zalozeni, testu az po schalene nebo ryrazene. s tim ze pokud se nejaky podobny napad v moji hlave objevi tak vi ze se to testovalo.“* ·
     *„a pritom jsem to rikal, kenaz se tvori jako prvni cely aby pak vznikli dalsi. tomu komu jsem to rekl nevedel co s tou informaci udelat. proste ji jen precetl a konec.“*

179. **Kenaz bude první úplné heslo se štítky a jedním skladem obrazů; do té doby smí pisatel brát význam runy bez hesla z textu runy v Kolekci (dočasně); napřed dořešit chaos se zdroji, pak Kenaz**
     (2026-12-16 noc, odpovědi na mé dvě otázky): *„3. ok. az doresime tenhle chaos tak jdeme na kenaz.“* · *„1. ano udelje. 2. ano.“*

180. **Životní runa Isa nemluví o jiných runách; jméno návrhu musí říct, k čemu patří; štítky řeší CODE-tune** (2026-12-16 noc, k textu o tahu bez ničeho): *„zivotni runa ISA
     mluvi o runach?????????“* · *„nevim proc si to takhle nazval protoze tim padem nevim k cemu to patri.“* · *„delame stitky s code tune. takze mu predas na co jsi prisel
     on najde reseni a informuje te o tom jak to delas spravne!“*

181. **Hvízdání v rukou je nesmysl; konvice = dvě oprávněná volání, která se v člověku mísí (dopsat myšlenku, než se ztratí × trouba hotová a ostatní urgují); na větu o pozornosti si nevzpomíná**
     (2026-12-17, k mé otázce, zda vyřadit z appky dvě zamítnuté věty): *„samozrejme ze hvizdani v rukou je nesmysl.“* ·
     *„ted se mi to zrovna stalo, timer na troube rikal hotovo, ale ja potreboval dopsat myslenku, jinak by se mozna ztratila. takze jsem napred dopsal, ale ostatni v dome uz urgovali a dostava to cloveka do mirne neprijemne situace. v cloveku se misi.“* ·
     *„o te atention nic nevimm. nevim proc by se mi mela nelibit!“*

182. **M1–M7 Kenazu schválené (M1 blíž jeho větě, M7 bez dovětku); jeho dřívější slovo se nepoužije mechanicky, když řešení není dobré — najít lepší; každá naše věta se porovná se skutečností (může se to stát a jak často; vzácné si člověk nepřisvojí); napětí 3.3c = myšlenka, která by se ztratila × volání, které nepočká**
     (2026-12-17, odpovědi na mé body 4, 6, 10 a otázky 1–5): *„4. pockat. ja rekl ma tam byt vse. nechapu te. takze protoze jsem nekde rekl ma tam byt vsechnotak to budes delat ikdy to neni dobre? co ja vim k cemu jsem rekl ze tam ka byt vsechno. udelej lepsi reseni.“* ·
     *„6. prilisne prikladani si nikdo nespoji s tim ze by ohen udusil. samozrejme je potreba vsechny nase vety porovnavat s realitou. jestli se to muze stat. pokud je to velmi zridka si to clovek neprisvoji.“* ·
     *„10. myšlenka, která by se ztratila, proti volání, které nepočká. takhle se mi to libi. dobra definice.“* · *„1 ano … 3. ano 4. ano 5. ano.“*

183. **✦ je pro každého, vždy byla; runa dne krátká, k zamyšlení na den; co jsme netestovali, neví nikdo — víc variant, testovat, vyřadit; ve výkladu jedna runa nese střet a ostatní rámují, otázka runy se nezodpoví; Lucerna 2 střídá čtyři druhy otázky; Zrcadla runy projdou kontrolou pokrytí**
     (2026-12-17, odpovědi na mé otázky 12–17 k souhrnu Gemini): *„12. dnesni runa dne zni moc dlouze. trochu zni jako neni spatna, ale ma to byt spis neco nad zamysleni pro tento den. ale ja se ted zase jen opakuju.“* · *„13. myslenka je pro kazdeho!! vzdy byla. neco jsi spatne pochopil kdyz rikas ze jesem to rekl. najdi presne co jsem rekl!“* · *„14. zrcadlo jsme jeste nezkouseli takze neni potreba urcovat co je lepsi kdyz to nevim. plati i u ostatnvich casti. pokud jsme to netesovali tak nikdo nevi. takze radsi vice variant, tesovat a vzradit co nesedi.“* · *„15. pokud je to dobry smer tak ano. 16. ano 17. pokud je to dobry napad tak ano.“*

184. **Hvízdání z appky pryč; pět posunů (prožitá chvíle · obě strany oprávněné · každá strana tím, o co přijde · nic, co by někdo popřel · dost časté, aby se v tom člověk poznal) platí pro každé napětí a přepíšou se jimi ostatní napětí Kenazu; vějíř: teď jen situace v hesle k významům, klepnutí v appce až po V4; uhlíky S3, hobliny S2, prázdná židle S1, horký pramen, „ruce si pamatují“ a lampa nad ponkem zůstanou mimo**
     (2026-12-17, odpovědi na mé otázky 1–4): *„1. ano 2. ano 3. ano 4. ano“*

185. **Rozlišení „popření jako útěcha“ má mít své místo, aby ho čtenáři i kritika znali hned; runu dne popsat tak, aby ji pisatelé chápali a věděli; zápisy v souladu se systémem proti chaosu**
     (2026-12-17, k mým bodům 7 a 12): *„7. tohle miprijde jako dulezite rozdeleni. tyhle informace by meli mit sve misto tak aby ctenari, nebo tvoje kritika byl spravna a vime to hned. je to jasne bez dalsiho zkoumani je to tak?“* · *„12. jak lepe popsat jak by mela dennir una vypadat. tak aby jste to chapali a hlevne to vedeli!!“* · *„doufam ze vsechno co ted zapisujes je v souladu s tim co delal tune proti chaosu. pokud neco neni v systemu jednoduse rozpoznatelneho tak najit reseni, a udelat to jeste lepe.“*
186. **Definovat útěchu a všechna sporná místa podle toho, co věta dělá; pravidla přeháníme**
     (2026-12-17, k mé otázce 8): *„musime si definovat utechu. co pro tebe znamena utecha. rekneme se ti presne na tomhle prikladu stilness in not failure. je to jen utecha nebo to nabiva i jine stavy? chapou to vsichni lide stejne? jako utechu. myslim, ze musime udelat definice pro vsechny konfliktni situace, kdy se preme co to zname a jestli je to jeste v pohode nebo ne. uz nekolik jsem ti opravoval, jelikoz jsi to prehanel. a proto poradna hluboka anazlyza je za potrebi. i pro ostatni veci.“*
187. **Mají Standard a Premium ✦ i Zrcadlo, nebo Zrcadlo místo ✦? Oprava jednoho dokumentu není řešení: najít, proč se totéž opravuje znovu**
     (2026-12-17, k mému bodu 8 „jeden dokument ještě tvrdil, že ve V4 je ✦ jen pro Rune Seekera; opraveno“): *„standard a premium maji v zakladu zrcadlo takze technicky ho ma fakt jen rune sekker. nebo je to jinak? tohle je komentoani a opravovani niceho. jak to ze se to deje. najdi reseni a udelje nejlepe jak to jde!“*
188. **U Standard a Premium se myšlenka mění v Zrcadlo: Zrcadlo stojí místo ✦, ne pod ní**
     (2026-12-18, odpověď na otevřenou otázku z H187): *„2. standard a premium nemaji myslenku, protoze ja se u nich nemi na zrcadlo. uz je ti to jasne?“*
189. **„Art of communication“ je interní, pracovní věc; owner chce vidět, jak ji chápu, ne zápis**
     (2026-12-18, k hlášení f18617ba, které jsem zařadil k runě Ansuz): *„5. art of comunications je interni vec, pracovni!!!!!!!!!!!!!!!!!! jedna sesion to jasne chape a druhe to musim  vysvetlovat. ja potrebuju videt jak ty to chapes! ne jen neco nekam zapsat!“*

190. **Definovat runu tím, čím není, je to nejhorší; vždy začít tím, čím je. Co runa je a není zapsat jasně a čistě pro Isu i ostatní runy; led jako jeden silný obraz přesně z runy, další příklady pro další významy; Hagalaz „not mourning the trail“ je útěcha**
     (2026-12-18, k mým bodům 3, 5, 6 a otázce 11 z 2026-12-17): *„3. ano to ze ji definuje tim cim neni je myslim to nejhorsi. od toho by se melo vzdy zacit. takze si budeme muset opravit co ISA je a co neni a asi stejne udelat ostatni runy tak at vecne nebojujeme s tim, ze nekdo pouzije neco co nema. jde to jeste lepe? protoze pro me kdyz je to led s voudou pod ni tak to neco znamena. pokud nic pod ledem nevidim tak nepozuivat reku tu muzeme i slyset. ale musi byt zvoleny mnohel lepsi prikaldy. i diru do ledu muzes vyrezat a tim najit pod ledem vodu treba jezera a chytat ryby, nerikam ze je to ISA rikal co se muze stat. prorazeni ledu trochu mi to pripominka spojeni dvou run. ISA a URUZ? ale led ma byt pouzit jako jeden silny priklad. presne vychzejici z runy a dalsi by meli byt dalsi vyznami. ale to taky rikam neco co jsem uz rikal. proste definice co je a co neni runa by meli byt jasne a ciste zapsane. uz me nebavi kolem toho dokola krouzit!“* · *„5. ok“* · *„6. je potreba to ananlyzovat zodpovedne a upravit nejlepe jak to jen jde. silne a slabe stranky a jde to jeste lepe?“* · *„11. je to nejlepsi reseni nebo to jde jeste lepe?“*
191. **Jedno místo, které z několika definic téže věci udělá jednu a umí ukázat, z čeho vznikla; z materiálu má vzniknout jádro**
     (2026-12-19, k mým bodům 7–9 o tom, že zkouška skutečnosti stála na čtyřech místech pod čtyřmi jmény a já napsal, že chybí): *„pokud mame 4 definice na jednu vec, ale nic co by je spojilo tak to neni dobre. mam byt jedno misto ktere vezme ty definice a udela z jich jenu a porad dokaze ukazat na to z ceho to vniklo.“* · *„novy material se porad bude tvorit pokud bude potreba, ale uz ho je hodne ktery neni sjednoceny.“* · k novým slovům pro staré věci: *„porad se budou objevovat nova slova. jak to vyresit? poradne!“*
192. **Verdikty k obrazům Isy z 2026-12-19: dveře, M4, M5; nabobtnalé dveře a „nejde fintou“**
     (2026-12-19, k mým ukázkám obrazů Isy M1–M5 a třem variantám dveří): *„nabobtnale dvere je zbytecne expresivni, ty dvere to delaji diky mrazu.“* · *„nejde fintou neni dobre receno a radsi to uvidim anglicky ikdy to pise gemini cesky.“* · *„M4 to nezni moc silne. proste se ukaze kamen. predelat. M5 zacatek dobry, your hand rest on the top bar. mi taky neprijde nejek napinave. zajimave.“* · *„a, prvni pulka b, nothing behind it move je divne., c je takova reciaklace predchozich.“*
193. **Oslovení ty se v obraze dá použít; z Gemini si vyzobat to nejlepší, krátký tvar obraz–překlad–otázka není nový prvek**
     (2026-12-18, k mému bodu 12 „jeho věty oslovují ty, u nás třetí osoba“ a k mé otázce, kam krátký tvar patří): *„12. ty se urcite da pouzit. driv jsme ho pouzivali.“* · *„1. nikam nepatri. ty si mas jen vyzobat to nejlepsi co gemini napsal co by se nam mohlo hodit pro runara!“*

194. **Nepřisuzovat věci runám jako škatulky („řeka patří Jeře“); rozhoduje, jak se to popisuje. Jezero pod ledem ano, řeka ne. Obrazy Isy A, B, C (vodopád v ledu, zamrzlé jezero, bubliny v ledu) se líbí. Mlha v údolí jako nápad pro „zbude jedna věc“. Zda tvar hesla platí pro všechny runy, má zjistit session sama; zkušební sadu zkusit**
     (2026-12-19, k mým bodům 4 a 6 a otázkám 12–14 z 2026-12-18): *„4. je dobry napad prisuzovat reku jen JEra? nerad aby jsme si vytvareli skatulky tohle patri jen tehle rune a tamto zase jine rune. spis jde o to ja se to popisuje ne? takze jeste jednou. poradne zjisti co to resi a neresi. jestli nas ne neomezuje jinde, silne slabe stranky, jde to jeste lkepe?“* · *„6. ted me napadl priklad pro když se zastaví všechno kolem, zbude na očích jedna věc. mhla se vali udolim a nejde nic videt, kdyz se vypari vidis ten dum, chatu, most, cestu, neni to presny navrh spis jen co me napadlo. nevim jak je to dobre. silne a slabe stranky, jde to jeste lepe?“* · *„12. to ja nevim. jak to mam vedet? kdyz se me na to takhle ptas tak to nemas poradne zjistene. bude to platit pro vsechny runy? odpovez si na tuhle otazku! slaba silan mista. jde to jeste lepe?“* · *„13. me to dava smysl je jezero jo, reka ne. ano“* · *„14. zkus to.jde to jeste lepe?identifikuj slaba a silna mista!“* · k obrazům Isy A, B, C (vodopád v ledu, zamrzlé jezero, bubliny v ledu): *„libi se mi.“*
195. **Verdikty k obrazům Isy (dveře, M4) a k tomu, co obrazům chybí: jak věty čtení gradují; jádro pro celou stavbu čtení**
     (2026-12-19, k mé zprávě s body 1–20): *„9. celkem to ukazuje napeti rozebertu vetu, analizuj. proc zni dobre?“* · *„10. a. nerika nic zajimaveho the dancing stops je dobre. ale za tim musi prijit neco vic nez ze dve ruse se drzi. nebo co to ma vyjadrovat?. b nic zajimaveho. tak nic nerika.“* · *„11. jedna velka otazka. tvorime ted obrazy pro ISA. je to tak? jelikoz mi v tom chybi to co jsme vykkoumali s gemini o tvorbe vet. jak maji gradovat.“* · *„2. takhle budeme pokracovat se vsim co je potreba pro stavbu vykladu. chapes co chci? chci kompletni analyzu co ma pod tyhle pravidla byt.“* · *„12. … aby jsme uz konecne meli jadro ktere bude rikat jak to ame delat.“*

196. **Mlha, která stojí, a jedna střecha (nebo vrcholek hory) zní lépe; obraz Prázdné runy najít; „dead“ je příliš expresivní; otázka musí říct, ke kterému bodu patří; kam ve čtení patří „its time has not come“ — analyzovat**
     (2026-12-19, k mým bodům 2, 3, 5 a otázkám 15, 16 z téhož dne): *„2. Fog lies still over the valley, and only one roof stands out of it.“ ok to zni lepe. muze to byt i vrcholek hory.“* · *„3. prazdna runa. hledej. kdo hleda ten najde!“* · *„5. „Not everything that has stopped is dead or lost“ to dead je az moc expresivni.“* · *„15. pokud mi klades otazku odkazuj na ktere bod se to vztahuje!! ja nevim o kterych ted mluvis a je to pro me hadani!!“* · *„16. nevim jestli to patri do obrazu. spis to parti do jine casti cteni ne? analyzuj!“*
197. **Psát podle vzoru, ne ho jen jmenovat; Kenaz je vzorová runa — je hotový?; definiční věta: kde a jak se o ní dozví ten, kdo tvoří obraz**
     (2026-12-19, k mé zprávě, kde jsem v bodu 1 jmenoval vzor zrnka a ohně a v bodech 5–10 rozebral dveře mimo něj): *„5-10predelat podle podle vzoru ne? jinak jestli to chapu dobre. kenaz a to si pamatuju jsem rekl ze to bude vzorova runa podle ktere budeme tvorit dalsi runy, je to tak? je kenaz hotovy? hluboka analyza!“* · *„bod 10. je to podle kenaz vzoru nebo ceho?“* · *„v prvnim bode jasne reknes co je vzor. a v dalsich bodech pokracujes jako by nic! tak se tady zastavime..“* · k otázce o definiční větě: *„3. na jake pozici. kdy se o tom dozvi ten co bude tvorit obraz? pokud bude nekdo skaldat obraz z jadra, jak tomu zacnu rikat. tedy podle tech hlavnich pravidel, jak to bude vedet?“*
198. **Napřed dokončit Kenaz jako vzorovou runu; definiční věta do čtení nepatří; hláška nástroje o chybějícím zdroji se nesmí přejít**
     (2026-12-19, k mým otázkám 1–3 a k přiznání, že nástroj hlásil chybějící sféry Isy a já obrazy napsal): *„Nástroj na zdroje to dokonce hlásil („chybí schválené sféry“) a já to přešel.!!!!!!!!!!!!!!!!!!!!!!! jak je to mozne???????? jak to nejlepe opravit?“* · *„1. samozrejme!!!!!!!!!!!“* (k: napřed dokončit Kenaz jako vzorovou runu až po jedno schválené celé čtení, pak jádro a další runy) · *„2. je to uplne jedno. navrhni plan jak to nejlep udelat!!!!“* · *„3. ano!!!!!!!!!! co jeste je v karte Runara spatne?“* (k: odstranit z karty Rúnar „čistou definiční větu“)
199. **Jera: druhá a třetí věta dnešní runy dne se líbí, mohou být materiál pro heslo a sféry Jery**
     (2026-12-19, ke screenshotu runy dne Jera v appce, v session Runar-tune): *„dostal jsem ted denni runu. druha a treti veta se mi libi. ktrera z nich je vic blize denni rune? prvni veta je definice runy. to ve v4 nebude, ale to uz vime. nevim jestli 2 a 3 veta nejak odpovidaji necemu co by slo pouzit pro jera a sfery.“* · *„ja si myslim, ze budou castecne pozuitelne a pisu to ted proto, ze mi prijde ze se nam vetsinou povedli tak pokud zjistime ze jsou pouzitelne pro nase runy muze to byt pomoc.“*
200. **Uříznutý konec musí být vyřešený pro všechny dokumenty; plán Kenazu musí vycházet z toho, co už běží v appce**
     (2026-12-19, k mé opravě, že hláška o chybějícím zdroji teď stojí na prvním řádku balíku, a k plánu dokončení Kenazu): *„2. tohle musi byt pro vsechny dokumnety! co je teda problem? cokoliv co je pres 200 radku tak je problem? zatim mi to prijde ze obecne nao. zjistit jak to je!!!! tohle se musi vyresit!“* · *„2-6 jde to jeste lepe?“* · *„plan kenaz. ja myslim ze takhle uz zkousime docela dlouho obrazy kenaz v apce! nejsem si jisty ze vis co se deje!!!!!!!!“*
201. **Session neví, v jaké fázi je rozdělaná runa, a navrhuje řešení, která vždy nakonec selžou; každý bod důkladně, aspoň tři varianty, kombinace a nejlepší**
     (2026-12-20, k mým třem pojistkám a plánu Kenazu): *„kenaz je rozdelany, a ty nevim v jake je fazi pokud ti nereknu. pak mi nabidnes reseni ktere pravdepodbne zase selze. jelikoz vzdy nakonec selzou. tvoje lepsi reseni je jen kratkodobe a ja pak musim zase do tohodle kocka vam davat ukoli aby jste zastavili ten chaos! kazdy bod projdi znova a velmi velmi duladne analyzuj. prescti si co mame udelane, taky velmi velmi duladne a hledej reseni. najdi alespon 3 varianty, jejich kombinace a nejlepsi reseni. tak se sam sebe zeptej jestli to nejde jeste lepe!!“*
202. **Nabídnutá možnost není tvrzení o člověku: „to o mně není pravda“ nevadí, člověk sám rozhodne, jestli to sedí; podklady k runám zapsat tak, aby je session našly samy**
     (2026-12-20, k rozboru dvou vět runy dne Jera v session Runar-tune): *„2. Na to může odpovědět „to o mně není pravda“ a toho se máme vyvarovat. to by ve skutecnosti nemelo vadit. clovek sam rozhodne jestli to sedi nebo ne! mi nabizime moznosti a on se rozhoduje. nekde jsme to uz rozebirali. bylo to celkem definovane. myslim konverzace s gemini.“* · *„3.ok to je dobre vedet. chce to zapsat ze je to potencial a muzes takhle rozebrat vsechny obrazy denni runy co jsme delali, jestli tam je tohle taky schovane. stop chaosu. vsechno musi byt zapsane tak ze ho ostatni session automaticky najdou kdy se jen dotknout JERA!“* · *„5. az se bude stavet jera. ted se snazime jen hledat podklady at mame mene prazce pozdeji.“*
203. **Postavit jedno místo pravdy o runě se stavem skládaným strojem; ukázat dávku Kenazu, na které Kenaz stojí**
     (2026-12-20, k mým otázkám 1 a 2 o řešení z labu jádra oddíl 13.4 a o dávce napětí a pokračování): *„ano postav to a ukaz mi tu davku kenaz“*
204. **Silná místa a definice ze souhrnu Gemini nesmí zůstat v labu; zapsat je tak, aby je viděli všichni**
     (2026-12-20 00:48, v session Runar-tune, k labu souhrnu Gemini × V4, který od 17. 12. čekal na ownera): *„1. jak to ze jsi to nevedel? jak to ze to neni zapsane tak bay to vsichni videli? tohle jsou extremne dulezite informace pro celou stavbu a jsou proste v prdeli. ja travim hodiny najit tyhle definice, zbiram material a ty ho pak ignorujes. ostatni session pracuji na vylepseni systemu. predej jim to. najdi kdo! hooky nefunguji. zjisti poradne kam to mas zapsat. jak to ma presne byt!!!!!“*
205. **Pocit, že věc roste, je skutečnost obrazu (tříska); obrazy s týmž motivem jsou podskupina, střídají se a v nabídce je vždy jen jeden**
     (2026-12-20, k dávce Kenazu B, bod B1 písek a můj bod 6 o dvojici B1 a B3): *„B1 - pisek nerosto ale pocit ze se v bote zvetsuje ano. jelikoz bolestive misto se zvetsuje. stejne jako kdyz si clovek zarazi trisku, je mala a neviditelna, ale pokud ji nevytahnu tak me bude bolet vetsi oblast druhy den.“* · *„obrazy kde popisujeme neco v bote muzeme nechat jako podskupinu prave obrazu s necim v bote. plati i pro dalsi obrazy ktere vymyslime a dodame samotne zneni toho obrazu.“* · *„6. sam to tady rikas. klidne at se stridaji. ale vzdy v nabidce jen jeden.“* · *„par dni zpet uz nejaka session zacala tech 7 sfer zmensovat na 3.“*
206. **Napětí Kenazu A1–A7 a pokračování věty 3 B1–B9 schválená podle sloupce „výsledek“; v appce dokončit přechod ze sedmi sfér na tři**
     (2026-12-20, k mým otázkám V-1, V-2 a 3 po kritice dávky proti Gemini a záznamu, lab jádra oddíl 14): *„1. ano 2. ano 3.ano“*
207. **Věta 3 vrcholu a ohně III se přepíše; ptá se, jestli oheň III opakuje jinou větu banky**
     (2026-12-20, k mé otázce V-3 o třech nálezech slepého čtenáře): *„4. vrchol predelat, ohen III taky! jako ze je stejna jako jina veta v bance vet?“*
208. **Otázky R-2 až R-10 ano; obrazy, které odporují pravidlu otevřeného začátku, se přepíšou; napětí zatím 1–2 na sféru, všechny runy a nabalovat postupně**
     (2026-12-20 20:31, v session Runar-read, k otázkám R-2 až R-10 a bodu 20 přehledu V4; předal CODE-read): *„moje odpovedi. 20. predelat aby to neodporovalo pravidlu. otazky. vse ano. projdi gemini upravy jestli davaji smysl. napeti udelame mit a budeme pridavat jak jak jsme probrali s gemini. nad kazdou otazkou se zamtysli. jestli to nejde jerste lepe!“*
     V rozhovoru s Gemini (týž den): *„pocet napeti muze dodavat ze? ja jsem tu uz rikal predtim ,ze chci to mit na zacatek jednoduche a funkcni. 3 sceny 1,2 napeti zatim staci. udelat vsechny runy a nabalovat postupne.“*
209. **Obrazy kovadliny z appky pryč; ptá se, které poleno je K59 a jestli už podobný obraz máme**
     (2026-12-20, k mé otázce V-5 o K41, K42 a K59): *„2. ano kovadlina pryc, polenoi je ktere? mame uz poodobny obraz?“*
210. **✦ je to, co si člověk ze čtení odnese, Zrcadlo je hlubší myšlenka; otázka je jen věta 4; Zrcadlo zkusit na 2 i na 3 věty; po Kenazu Gebo a Hagalaz; runy rozdělit podle toho, jak fungují**
     (2026-12-20 21:03, v session Runar-read, k přehledu bodů 5–16; předal CODE-read): *„5. vlastne odpovida na 4. gebo a hagalaz jako dalsi. v nedavne konverzaci s gemini jsme probirali presne to jak rozdelil runy na myslim tri skupiny, druhy run podle toho jak funguji. dohledej to. sam je rozdel. fyzicke citove a jeste jeden druh nebo kolik jich je. 6.ano 7. ano 8. ano 9. ano 10. ano. zrcadlo zkusime na 2 vety a na 3 vety. uvidime ktere zni lepe. 11. ano 12. myslenka ma byt to co si uzivatel ma ze cteni odnest! zrdcadlo je hlubsi myslenka! nevim kde se tam vzalo ze tam ma byt otazka. dohledej vsechno ohledne myslenky a zrcadla . zase se nam tu zapletlo vice informaci do sebe. pravdepodobne vice verzi. otazka ma byt 4 veta ne? 13. ano 16. prisel jsi na to. ale je v tom borcel a chci to sjednotit. nemuze nam to litat mozna takhle mozna tak.“*
211. **Sjednocení ✦ a Zrcadla platí; Zrcadlo konvice na tři věty; ✦ sféry 1 jako výrok platí; projít obrazy a zjistit, proč při ladění vznikaly nové**
     (2026-12-20, k mým bodům 1–3 a otázkám 10, 11; s odkazem na kritiku Gemini): *„2. poleno k59 .. projdi obrazy. nevim proc se pri ladeni obrazu vytvatreli nove. najdi co a jak se testovalo a kdy. 3. 1. myslenka ok. 4. 2. zrcadlo konvice 3 vety. 5. myslenka pro sferu. ok. https://share.gemini.google/5ziSdv2tMtb5 projdi gemini kritku, udelej vlastni kritiku na tvoje napady. co z toho vychazi.“*
212. **Runy ve čtyřech skupinách podle toho, jak v nich funguje napětí; po Kenazu Hagalaz, Gebo, Jera; hotová runa = tři sféry, každá jeden obraz**
     (2026-12-20 21:44, v session Runar-read, k bodům 2 (skupiny run), 4 (zkouška Hagalaz, Gebo, Jera), 7 (✦ #114 jako výrok), 8 (R-11), 9 (R-13); předal CODE-read): *„2. tvoje rozdeleni se mi libi. je to o tom napeti a to jde z nich pekne poznat. 4. ano to dava smysl. 7. aha. zrovna tahle myslenka se mi libila. je otazka jak to udealme bez te otazky. nebo na zamysleni, jak to muzeme udelat jinak? myslim ze z ceho ma myslenka vychazet? bude staticka? co vsechno bude staticke? 8. 3 sfery, kazda jeden obraz. 9. nevim.“*
213. **Lucerna 1 příliš konkrétní; napřed všechno obecně, bez jeviště a bez emocí, ty až po všech 25 runách; nové obrazy a pokračování do appky**
     (2026-12-20, k mým otázkám 6 a 7): *„6. lucernaa1 se mi nelibi. je moc konkretni. jde evidentne o email. mi nevime jakou delaji praci. a halvne budeme delat jako prvni vsechny obecne! bez jeviste. to pridame pozdeji. az bude vsechn 25 run, to stejne plati pro emoci. lucerna 2 spis dobry. 7. ok projdi co navrhuje gemini. https://share.gemini.google/NGQD8joFmUjd“*
214. **✦ psaná předem ke každému napětí jako krátká podoba Zrcadla; otázka #114 do Lucerny 2; Lucerna 2 je mindfulness; napřed psát předem, model až budeme vědět, jak to má znít**
     (2026-12-20 23:02, v session Runar-read, k R-15 a R-16; předal CODE-read): *„R-15 ano, R-16 ano lucerna dve by teoreticky mohla vyuzit to co nejvice ta runa ci napeti, sfery, cokoliv co je rekl bych bohate mohlo nabidnout rpo lucernu2. moment lucerna dva ma byt vice jako mindfullness. ja si mysklim, ze pro zacatek je to dobry napad. timhle vime co se bude dit a model muzeme nechat pracovat az budeme vedet co by mel rikat, tim si pojistime to, ze budeme vedet jak to ma znit!“*
215. **Lucerna na vrcholu hory není věrohodná, vrchol změnit; forma mokrého polena ke kritice; napětí 3.2b a 3.3d platí; z motivu jeden obraz; pokračování písku I přepsat, napřed hledat podobný obraz; je Lucerna 2 dost mindfulness?**
     (2026-12-20, k mým bodům 1, 4 a otázkám 6, 8, 9): *„vrchol. lantern se da pouzit napriklad nekde blizko chaty, ale ne ze sni nekdo jde na vrchol hor. musi se zmenit. mokre drevo. nevimjestli se mi libi forma jak to rikame. the log you add is still wet. neco jak when you add wet log in the fire. jako ukazka toho co se stane pokud? nevim jestli je to tak muzeme pouzit. kritika! 8.9.ano 4. prepis. ale napred. nemame uz podobny obraz? 6. je lucerna 2 dost mindfulness?“*
216. **Lucernu 1 a 2 píšeme jako hotové texty, model až později (odpověď na otevřenou #56); co jde, píše se předem**
     (2026-12-20 23:16, v session Runar-read, k otázce #56 a bodu 3 „co jde, napíšeme předem, model pustíme, až víme, jak to má znít“; předal CODE-read): *„ano, zapiš to jako odpověď na #56 3. ano souhlasim.“*
217. **Mindfulness definovat; Zrcadlo a Lucerna se měří pohyby a intonací, ne počtem vět; vrchol na pochodni a písek I do appky; mokré poleno zastavené před volbou**
     (2026-12-20, k mým bodům 1–7 a otázkám 8, 9; dvě zprávy): *„definuj mi mindfulness! … dej svoji a jeho odpoved dohromady a najdi reseni! … pocet vet. at nejsme zaseknuti na tom, ze musime mit 2 nebo tri vety … vety maji obsahovat i carky. to ma vsechno vychazet z urcite intonace, kde davame duraz atd.. takze 2 vety muzou byt rozdelene i carkou. jde mi ot to aby jsme meli nase jak cteni. jednotlive vety zrcadla, lucerny zajimavejsi! 2. ok 3.ok 4. me se nelibi jak to rikame … rekni mi co si muzu predstavit pod tim mokrym polenem. proc by me to melo oslovit?“* · *„8. ano 9. ano The fire is getting low, and the only log within reach is still wet. tohle je dobre si myslim. gemini to taky analyzoval. https://share.gemini.google/QRULwDKnl5ho co ti z toho vychazi jako nejlepsi? jde to jeste lepe? dal ti gemini dobrou odezvu?“*
218. **Čtení na konvici je vzor první vlny; u obrazu otázka „co si člověk může představit pod …“ jako předpoklad k definici, znění přesné jako u Ask; výtka: znovu objevené staré**
     (2026-12-21, k mým bodům 3, 4 a otázkám 6, 10; s vloženým textem Gemini o mokrém polenu): *„3. tohle se uz resilo! projdi a najdi kde a proc jsi znova objevil to co uz byli drive? 4. je to podbne jako ASK v v2. otazka musi byt dobre polozena model odpovi bud presne nebo oklikou. kazde jendo slovo muze zmenit tu odpoved. zkusime to i na model v produkci v dalsi fazi. takze tohle se nesmi ztratit. protoze ta otazka neni co obraz predstavuje, ale co si muze clovek predstavit pod mokrym drevem. a to je dulezite. jsou to ty vazby. clovek ve cteni sedi u ohne a ma se rozhodnout jestli prida mokre poleno a to reprezentuje to co gemini popsali viz nize!! ale tuhle vcast jsem uz s gemini resil a byl hodne presny. dohledej to v starsich konverzacich. protoze to je presne to co jsem nechtel, aby nas uzitecne veci zapadli a zustali zapomenuty. … takze projdi vsechny konvercaze gemini se mnou a hledej vsechno zajimaveho co by se nam mohlo hodit! 6. ano. 10. je to predpoklad. ale je potreba aby jsi to spravne definoval.“*
219. **Zrcadlo obecně, konkrétní situace patří Lucerně (otevřený vějíř); single = každodenní rituál, otázka na situaci = výklady; štítek oblasti pro Premium; práce = tvoření; oblasti podle sféry; stará banka runy dne; Lucerna 2 „dnes, nebo až se to objeví“**
     (owner Gemini v rozhovoru „Kontrola stavby Kenaz“ https://share.gemini.google/afe6im7CImq0, výměny 13–26, předáno přes CODE-read 2026-12-21, citace ověřené v rozhovoru; Gemini, ne mně): *„Pokud to odpovida zrcadlo tak by z toho melo byt vynechana kontretni zivotni situace … Melby popsat zrcadlo jen obecne jelikoz mi prijde, ze jinak vykrada jeviste pro lucernu. Ale zatez na posledni rezervy bych rekl,ze presne odpovida zrcadlu. … Je hidne dulezite se na to spravne zeptat jelikoz model odpovida presne na otazku.“* · *„Kazde ukazuje co se v cloveku muze dit v zavyslosti castecne i tam jaky je clovek. Jeden udela tohle, druhy tamto. … Kde by to sedelo v systemu?“* · *„Otevreny vehir umistit do lucerny zni rozumne. Svoji obecnosti si tam sve misto zaslouzi. … otazka primo na zivotni situaci by mlbyla spis domena spreadu a single by zustalo jako takove kazdodeni cteni osobniho rozvoje.“* · *„Prave to rozdeleji. Nam chybi. Single jako cisty kazdodeni ritual je vyborne! … Stitek by byla predem pripravena nabidka a uzivatrl muze kloknout jen na jednu moznost. Super pro premium! Jen me napada budeme rikat prace, work? … Jen bych nechtel aby to bylo vylozene vztazeno jen na nucenou praci.“* · *„Do prace nemusime davat vztahy v peaci jelikoz to jsou prave relationships. Takze prace je spis o tom tvori. O kreativite. … Kde to cloveka omezuje nebo otevira pri tvorbe at myslove nebo manualni.“* · *„Vsechny tyhle skupiny muzou mit svoje podskupiny. … zalezi na tom co z te runy a tedy i sfery vychazi!“* · *„V kritice mas pravdu! Souhlasim s navrhem jaknz.toho vzit do dobre.“* · *„Sice se libi, ale jinak popisuji to stejne z jineho uhlu je to tak? Co tam.je a ja to nevidim?“* · *„Ta uplne prvni je slis jem definice runy jako takove a je zbytecna pro.denni runu. Clovek si ji ma najit ve statickych runach. Denni runa ma mit navaznost na sfery … Mame jich asi 3x25 nebo dokonce vic. Dalo by se to nejak pouzit.“* · *„Mannaz mluvi zajimave. Napriklad 3 veta je jak ze zivota! Uplne miri na samotne nitro mnoha lidi. … Ano taky si myslim.ze ty vety maji porad velky potencial jen je umet poradne vyuzit.“* · *„Takhle si.myslim, ze by nase mimdfulness mela fungovat!“* · *„Ma.to byt mimdfulness tak to muzeme udelat jako zamereni na to co si ma z toho dnes odnest. Tes nebo az se to objevi zni rozumne.“*
220. **Pevná otázka k obrazu platí; Lucerna 2 konvice „What hurries and what matters…“ (jak spíš ne × jak spíš ano); pokračování věty 3 jen uvnitř napětí sféry**
     (2026-12-21, k mým otázkám 15, 17, 18; u 17 odkazuje na svou odpověď Gemini, afe6im7CImq0 výměna 16 = H219): *„15. ano 17. s gemini jsme to probrali, jak jsem mu odpoveedl? 18. pokracovani jen uvnitr napeti sfery“* · *„Tohle urcite zni lepe. Oba priklady jsou dobre jak spis ne a jak spis ano. Prave kvuli tomu ze je dulezite videt ten rozdil.“*
221. **Lucerna 2 je mindfulness a nic jiného; šestá oblast „Zázemí a zdroje“ nejasná; model může psát všechny věty, rozhoduje, co mu řekneme; oblasti u sféry v hesle**
     (2026-12-21, psáno CODE-read k labu výkladů oddíl 37; předáno sem, ověřeno citace_ownera): *„tak jinak, at se to nezamota. lucerna 2 je mindfulness a ne jinak! to ze si z toho clovek neco odnese nema nic spolesneho s myslenkou!!!“* · *„nevim co si pod ni predstavit abych byl uprimny. nabizi neco noveho nebo staci 5?“* · *„muzeme generovat vsechny vety, ale modelu rekne co ma delat. kdyz mu rekneme zachovej 1 vertu jak je asi stim nic neudela.“* · *„kritika, jde to jeste lepe?“* · *„ok to zni dobre.“*
222. **„Same voice“ zůstává: posunuté rčení (same time → same voice) je Rúnarův hlas, ne vada; automatická kontrola to musí poznat**
     (2026-12-22, k poznámce slepého čtenáře u Lucerny 2 #179 a k otázce 19): *„2. ...arrives in the same voice, muze take byt same time. me se tady kvuli konvici libi same voice jen timn chci rict, ze to ma sve dvojce ktere se nejvice pozuziva v case. at the same time. pokud rekneme voice tak do toho slova uz si clovek muze dosazovat co tim hlasem nebo zvukem je. tohle je potreba vnimat poukud kontrolujeme cteni automaticky. pro ma zajimave, ze to nazval mene obviklou, ale to je v pohode. je to runar. 19. musis mi ukazat cele zneni, z uryvku to nepoznam.“*
223. **Odhalená verze čtení (předměty pojmenované tím, co znamenají v životě) jako pokus; Kenaz celý od runy dne, která ukazuje sféru, k single čtení**
     (ownerovy zprávy Gemini, „Kontrola stavby Kenaz“ https://share.gemini.google/dw3MqZaCaJrH, publikováno 2026-12-22; Gemini, ne nám): *„Co chci docilit je abych videl verzi kde je vsechno odhale. Kde je jasne napsane co to muze znamenat v zivote cloveka.“* · *„Mel by zacinat denni runou kdy denni runa ukazuje primo nejakou sferu. Pokid cloveka zaujme mel by chtit si nechat udslat single cteni.“*
224. **Smí být myšlenka ✦ i otázka? (owner si není jistý, spíš obojí); jádro se sférami a napětím je zdroj a drží i to, co si pod obrazem člověk může představit; odpověď Gemini na otázky 19, 21, 22 provést, dává-li smysl**
     (2026-12-22 20:38, k mé zprávě o rozhovoru dw3MqZaCaJrH, s vloženým textem Gemini): *„uprimne ja sam nevim jestli smi byt myslenka jen vyrok nebo muze byt i otazka a trochu my prijde, ze oboji je spravne jako rozumnejsi odpoved. co ty na to?“* · *„por me to je mit databazi, jadro kde jsou sfery a napeti jako zdroj. jelikoz kdyz pouzijeme jen obraz tak nemame uplne ulozene co si pod tim muze clovek predstavit nebo ne.“* · *„dava ti gemini odpoved smysl. pokud ano tak udelej.“*
225. **Jméno „Zázemí a zdroje“ asi není dobré, hledat chytlavější; jedna věc se nedělá na dvou místech, oblasti řešit s V4**
     (2026-12-22 20:46, psáno CODE-read k šesté oblasti, předáno sem): *„nevim jestli zazemi a zdroje je dobry nazev. asi bude chcit najit chytlavejsi jmeno. nevim jestli chci delat jednu stejnou vec na dvou mistech. s code V4 resime cela cteni konzultuj to s nim at v tom nedelame bordel.“*
226. **✦ od teď zhruba napůl výrok a otázka, uvidí se, co sedí lépe; vymyslet, kdy je lepší která**
     (2026-12-22 20:52, odpověď na V-23): *„takze od ted to delame cca 50 na 50 uvidime co bude sedel lepe. bylo by dobre vymyslet kdy je lespi pouzit otazku a kdy zase verdikt“*
227. **Oblast ve výkladu jednou, před losováním a nepovinně; Lucerna 1 pod výkladem se už neptá; výklady bez oblasti jsou ownerův test**
     (2026-12-22 21:16, psáno CODE-read k R-22, předáno sem, ověřeno citace_ownera): *„tak ja jsi to navrhl zni dobre. 2. to neni relevantni. to delam ja protoze chci testovat genaral resading bez oblasti. 3. je to tak.“*
228. **Runa jmenovaná jako věc v obraze nefunguje; ✦ nesmí jen pojmenovat, co je v obraze, má ukázat hlouběji: co se v životě skrývá za nožem a sukem**
     (2026-12-22 21:40, k novým větám Kenazu v5.59, #180 a #184): *„and no one has looked there yet, ale pritom obraz je inside your boot. to nedava smysl. vubec to neni dobre recene.“* · *„myslenka prebira co je v obraze a jen to naziva veci. spatne. pro je moje otazka na obraz. co v zivotni situacich a napeti predstavuje zezajici nuz a suk? nuz predstavuje plan a suk problem. co se muze v zivotnich sitauci skrivat na sukem? nepredpokladany problem, mozna neco so nas vyvedlo z miry. pod tim slovem na konci nema byt jen vec, ale ma to ukaza hloubeji aby si clovek mohl predstavit i neco vic nez jen ten nuz.“* · *„jmenovat runu timto zpusobem nefunguje.“*
229. **Výklad úplně jinak: ukázky bez myšlenky jsou skládání slov; smí se říct, co runa představuje, a dalšími runami na to navázat**
     (2026-12-22 21:58, psáno CODE-read k R-23, ukázce výkladu T4 bez obrazu; předáno sem, ověřeno citace_ownera): *„musime uplne jinak. tvoje priklady jsou nezajimave, je to jen placani. davani slov dohromady nic vic. chybi tomu myslenka. pokud si clovek vytahne runy muze byt receno co runa reprezentuje a pak navazat temi dalsimi runami. najdi priklady ktere jsme delali s gemini. jsou tam nejake ktere jsem pochvalil?“*
230. **Výklad Kenaz · Jera · Gebo už vypadá mnohem lépe; sladit, co významy run představují, runy mají přicházet ze sfér; text čtení ownerovi jen anglicky**
     (2026-12-22 22:34, psáno CODE-read k R-24; ve zprávě i vložený text Gemini; předáno sem, ověřeno citace_ownera): *„only while it is fed. co si mam pod tim predstavit? co to zname?“* · *„nase ryny maji prichazet ze sfer. neni tohle co potrebujeme? sfery?“* · *„uz to vypada mnohem lepe. myslim, ze je potreba sladit to co jednotlive vyznamy run reprezentuji stejne jako jsem se ptal na feed, ale to nerikam nic noveho! tohle sme resili“* · *„preklad do cestiny zni hrozne pos mi to jebn anglicky. pro vsechny session. psat cteni eng! cestina to zbytecne komplikuje.“*
231. **Vzorem je způsob, jakým se napsané překládá do života, ne text; neříkáme, co se stane, jen co může nastat**
     (2026-12-22 22:41, k přepsaným čtením #185; a jeho slova Gemini v rozhovoru UpxOcZct1yZ9, výměny 13–31): *„s gemini jsme meli vzorova cteni ktera znela dobre, mozna i ty jsi je delal. to chce pouzit! jako vzor. ale nejde o to co napsal ale o to jak se toi co je napsane prelozi.“* · *„Obraz 1. 1 a 3 odpoved zni dobre.“* · *„Tohle je dulezite mi prijde. Nerikame co se stane jen rikame co muze nastat. Neuzavirame ani jednu moznost.“*
232. **Výklad s jedním ohněm od začátku do konce je lepší; zkusit jinou sféru Kenazu, bez plamene**
     (2026-12-22 22:46, psáno CODE-read k R-25, trojici Kenaz · Jera · Gebo v2; předáno sem, ověřeno citace_ownera): *„ano, verze s jednim ohnem je lepsi. zkus jinou sferu pro kenaz. bez plamene.“*
233. **Myšlenky písku a boty jsou výborné; z myšlenky udělat runu dne, která navede na čtení (třeba otázkou); čtení nesmí v první větě říct všechno; z uložených nápadů má být vidět vývoj**
     (2026-12-22 23:00, k sedmi čtením #187, body 4 písek a 5 bota): *„4. myslenka zni dobre … rekl bych vyborna myslenka. presne ukazuje svoji otevrenot kdy si clovek muze dosadit svuj vlastni zazitek, trapeni, problem.“* · *„5. taky vyborna myslenka. jako by jedno stiplave slovo znelo cely den v usich. jak z myslenky udelat denni runu. jen takovaou aby navedla na cteni. mozna muzeme pouzit otazku u denni runy pokud je myslenka konstatovani?“* · *„u ctenich pouzivas vylozene vzorove obrazy ale nerespektujes to ze nemaji v prvni vete rict vsechno.“* · *„dobre napady maji byt ulozene a znich ma jit videt vyvoj. to nam pomaha se vracet ztep a videm kde jsme treba odbocili sptane.“*
234. **Myšlenka je jen jedna, buď otázka, nebo věta; žádná dvojice ráno a večer. Bota, tužka, oheň a pochodeň dobré; písek má říct, co v botě bylo; lžíce nesmí v první větě jmenovat suk; svíčka znovu; ke každému čtení napsat, kde se v něm člověk pozná**
     (2026-12-22, k sedmi čtením #190 a otázce 29): *„nikde jsme nerekli ze je to zrnko pisku. to tomu celkem cybi. bota je lepsi. ma v sobe presne to co se deje a co to je. lzice prozradi v prvni vete ze je tam suk. spatne! myslenka jako jedna z moznosti dobra. tuzka dobry. ohen na plazi. tkay dobry. pochoden. taky dobry. svicka druha je fakt nic moc.“* · *„co budu jeste chtit je aby jsi pospsal co kazde ze cteni muze znamenat v zivotni zituaci. kde a jak se v tom clovek muze poznat! ne slovo po slove jak je cteni, ale 1,2 vetama.“* · *„jak jinak by se dal kenaz nahradit uplne? dej mi alespon 5 variant.“* · *„myslenka je jen jedna ne? o zadnme vecer nevim. to ze ta myslenka ma byt tak silmna aby o ni premyslel az do vecera je neco jineho!“* · *„mokre poleno ma cteni. minimalne s gemini jsme ho meli.“* · *„29. neni ranni otazka a vecerni myslenka. je jen jedna myslenka a to bud jako otazka nebo jako veta!“*
235. **Tvary druhé věty se smějí střídat a jméno runy v ní být nemusí, když čtení zní dobře; jméno runy je jedna z možností a losem se objeví jen občas**
     (2026-12-22, k otázce 30 a tvarům #195): *„16. tim jsi nasel recept na ruzne variace druhe vety. stejne jako dela nas SOL 6 model.  je to single cteni. myslim ze to vadit nebude pokud bude znit cteni dobre. tohle stejne jsme resili u V2.“* · *„dalsi je ze jedna z tech moznosti bude i jmeno runy. mozna runa pasuje ve vice v tech varianach a jen se tam muze losem objevit jednou za cas?“* · *„jeste to cele prosdi. slabe a silne stranky, jde to jeste lepe?“*
236. **Výklad nemá žádný obraz zvenku; runa v něm smí být jen tím, čím sama je (Kenaz světlo nebo plamen). Slova sféry se do výkladu neopisují, píše se z místa čtenáře. Výklad musí obstát i bez otázky uživatele**
     (2026-12-22 a 23, session 38842d04, k výkladům Kenaz · Jera · Gebo): *„ale to nema byt v obrazu!!! proc do toho davas obraz! kenaz mas flame nebo light protoze to je kenaz ale co tak dela dira ve stene?“* · *„porad spatny! rozeber to na jednotlive casti. ty proste vezmes slovo ze sfery a das ho do cteni! takhle to delame u single cteni?“* · *„stredobodem je thing. zkus to popisovat s zpozice ctenare.“* · *„pokud berkana napriklad ukazuje na zacatek neceho, na co ukazuje kenaz? pro budou spready dobre s otazkou uzivatele. ale pokud nekdo nezvoli otazku, musime mit vyklad.“* · *„1. ano takhle to fungujre.“*
237. **Výklad: jméno runy nad částí, ne ve větě; bez zvolené oblasti 3. osoba, s oblastí 2. osoba; Gebo hned na začátku nezamykat do více osob; ke zkoušce jádro runy, které sféra tvaruje**
     (2026-12-23, k otázce R-32): *„je to dobry zacatek. probral jsem to cele s gemini. projdi to. odpovez sam na otazky silne slabe stranky, porovnej s gemini. jde to jeste lepe?“* · jeho slova ke Gemini (https://share.gemini.google/MfdlL4vPhvE7, výměny 49, 51 a 52, ověřeno v rozhovoru): *„jmenovani runy neni chyba. ale zkusime i s nejmenovanim runy“* · *„ve spreadech bude asi jmeno runy a pod nim vyklad, dalsi jmeno runy a pokracovani az do konce bez toho aby jmeno runy bylo ve vete.“* · *„gebo - zamykani obecne do vice osob hned na zacatku muze byt problem. to by melo byt jako jedna z variant.“* · *„vytvoris jadro a sfera ho tvaruje. stoji za to otestovat.“* · *„takze 3 osoba pro obecny vyklad a druha pro urcenou oblast? to zni rozumne.“*
238. **Tři nová Zrcadla začínají stejně („… a thing“) a nezní jako Rúnar; obraz čáry z appky pryč; texty čtení Kenazu zatím předem napsané, aby šla runa dokončit, cílem je model**
     (2026-12-23, k Zrcadlům #205–#209 a k otázkám 17 a 18, tedy V-31, V-27 a V-28): *„zni to dobre. vyhrady. putting up with a thing. caring about a thing, idea of how a thing, vsechno zni stejne a neprijde mi ze to zni jako runar.“* · *„17. bez obrazu.“* · *„18. zatim jdeme staticky, at muzeme dokoncit kenaz, ale ultimatne to bude na modelu. prave aby to nezleno porad stejne.“*
239. **Obecný výklad má mluvit silou runy, bez osoby a bez jejího jména; verze s lidmi znějí dobře pro zvolenou oblast; zamykat Gebo do dvou lidí je špatně**
     (2026-12-23 10:39, psáno CODE-read k bodům 5, 9 a 10 zprávy s R-33 a R-34; předáno sem, ověřeno citace_ownera): *„5. neni v ni ucetnictvi? co to znamena? nechapu to! pokud moje veta zamyka do dvou lidi tak je to spatne.“* · *„9. co kdyby to nebyla osoba, nekdo jiny, ale ta runa. bez toho jmenovani runy.“* · *„10. obe verze zni dobre pro oblast. u obecneho by to melo zni jinak si myslim.“*
240. **Píše se z podstaty celé runy, ne z jednoho slova, kterým se jmenuje sféra; jméno sféry je jen jméno, chytlavé a napovídající napětí**
     (2026-12-23 12:04, psáno CODE-read k verzím se světlem a plamenem, R-35; předáno sem, ověřeno citace_ownera): *„3. ty vychazis z toho, ze clovek si urci sferu a tak pouzijes jmeno ze sfery. to je cele. hrozna zktratka! to ma byt definice ne jedno slovo se sfery.“* · bod 1 k větě „není v ní účetnictví“ u Gebo: *„1. nemyslim si ze jsem to rekl, spis jsem prijal tvoji definici.“* · ke Gemini téhož dne: *„proste silne slovo ze sfery. jenze to je zkratka“* · *„bavime se o cele rune ne o jednom slove sterym jsme pojmenovali sferu.“* · *„je to jmeno. ma byt chtlave a napovedet o jake napeti v vykladu pujde. ale to co je podstata runy se to cteni uplne vyhlo.“*
241. **Zrcadlo se má udělat z textu, který už ve čtení je, dobře položenou otázkou, jako to v produkci dělá Ask; prázdná slova „by someone“ a „many things“ pryč**
     (2026-12-23 18:39, k otázce V-33 o třech Zrcadlech): *„Much of what gets made was once seen whole by someone, - by someone proste nezni dobre. co se stane pokud to tam vubec nebude?“* · *„One more try has saved many things that were almost right. proc many thing?“* · *„zrcadlo asi bude psane. je jednodusi pouzit dostupny text ze cteni a udelat z nej zrcadlo. tohle nam funguje dobre uz v produkci u ASK. staci se dobre zeptat a model to zvladal. jaky je tvuj pohled. zkontroluj to!“* · ke Gemini téhož dne: *„lucerna 2 by mela zustat mindfulness!“* · *„muzeme pozuti i stinou stranku bud do cteni nebo v nejake dalsi casti.“*
242. **Obecný výklad jde přes popis lidské situace: jedno téma, popsané z více stran runy; co dál to může znamenat, případně až na konci**
     (2026-12-23, ke Gemini, rozhovor EqQyeP2WkqFj výměna 56, k verzím v2 obecného výkladu Kenaz · Jera · Gebo; mění H239 v tom, že podmětem byla síla runy bez osoby): *„smer ted v tuhle chvili vidim spis pres popisovani lidskych situaci. a o tom by asi melo byt obecne cteni.“* · *„vzit jedno tema a popsat ho? obecne cteni komplexni, popsat ho z vice stran runy. jako co dal to muze znamenat. nebo to rict az na konci.“* · k verzím v2 *„zatim si mysklim, ze nejlepsi cteni co jsme udelali. jak to udelat jeste lepe?“* · 2026-12-23 22:01 v session Runar-read, na otázku R-37 (vycházet z jedné věty nebo chvíle, kterou zná skoro každý?): *„popisuje to lidske mysleni. zatim asi nejlepsi co jsme udelali.“* (ano ke směru; který text tím myslel, neřekl)
243. **Stín runy má dostat své místo (ve čtení, nebo až v Zrcadle, ukáže zkouška) a tím odlišit Zrcadlo od Lucerny 1; Zrcadlo nesmí být jen překlad čtení do srozumitelné řeči; Rúnar v Asku je Rúnar, jen má mluvit jednodušeji**
     (2026-12-23 21:50, k bodům 8, 10 a 11 mé zprávy o H241): *„mam pocit ze to je runar jen ma mluvis jednoduseji mam ten pocit.“* · *„ale kdyz jsme vytvareli navrh V4 tak se snim pocitalo. jen nevim kde, nebylo to napeti?“* · *„a pokud neni nikde tak je to skvela vec co pridat a tim vyresit koflikt toho ze se nam nedari doddelit zrcadlo a lucernu jedna. ma byt stin primo ve cteni nebo treba az v zrcadle?“* · *„urcite to muzeme otestovat a zjistit.“* · ke Gemini téhož dne (SrAtUd0VzHbm, výměna 58): *„treba zrcadlo kolikrat zni jako preklad do pochopitelneho jazyka a chybi mu neco navic. stin by to mohl resit.“*
244. **Zrcadlo k tužce zní mnohem lépe než nová Zrcadla se scénou; nový návrh nesmí zahodit, co se už povedlo**
     (2026-12-23, k #220, #225 a #226): *„tohle teda zni mnohem lepe nez to co jsi ted vytovirl. proc si myslis ze nove pohledy jsou lepsi? udelej rozbor. rozeber to do poslednicho sroubku. proc to tahle moc uhnulo od celkem dobreho predposledniho navrhu?“* · *„za me si zahodil co se do ted povedlo a proste sel na druhou stranu!“*
245. **Náprava systému platí: šest vět pro každou session, týden s méně přidávaným textem, řádek karty bez ownerova „ano“ je návrh**
     (2026-12-24, odpověď na V-41 k nápravě verze 2, [naprava.md](../2026-12-19-kontrola-systemu/naprava.md)): *„Ano, platí“*
246. **Postup po krocích platí: nejvýš pět vět pod čísly, po každém zápisu účtenka (co, kam, co to nahradilo), do appky až po druhém „ano“; začít opravou, aby pisatel bez schválené stavby nepsal**
     (2026-12-25, odpověď na V-42): *„ano, platí, začni opravou té chyby“* · k tomu zadání: *„musime jit nejak systematicky. krok po kroku. tak abych vedel co delas. co delas myslim, jak co zapisujes“* · *„potrebuju videt kdyz neco tvorime aby vedel co s tim uddelat.“*
247. **Kontrolu „ano“ postavit: nový nebo změněný řádek karty platí jen s ownerovým „platí“ k přesné větě, kterou viděl pod číslem**
     (2026-12-25, odpověď na otázku, zda postavit kontrolu, která bez jeho „ano“ neuzná řádek za platný): *„Ano, postav“*
248. **Návrhy textů pro Rúnara se ukazují jen anglicky; česky je jen hovor mezi námi**
     (2026-12-25, po otázce, zda mu ukázat prvních pět vět o čtení, a po účtence s českou větou v kontrole): *„navrhy se delaji jen anglicky! mi komunikujeme cesky, ale texty pro runara anglictky. tim nerikam nic noveho.“*
249. **Stín runy měla nést třetí věta; u svých slov chce vidět, na co je říkal, a stavbu čtyř vět na skutečných čteních, ne na abstraktních řádcích** (2026-12-26, k pěti anglickým větám a k jeho starším slovům u nich): *„kdyz jsem naposledy resit stin runy tak jsme zjistili, ze to mela obsahovat 3 veta, ale uplne ti to z toho vypadlo.“* · *„tim, ze mi napises co jsem rekl bez toho na co jsem to rekl, ja samozrejme vubec nevim co ta moje poznamka znamena.“* · *„nemam nic hmatatelneho. je to pro ne abstraktni a memuzu rict tohle ano a tohle ne.“*
250. **Nic se nezačíná znovu: uspořádat, co už je zapsané, do pevného jádra pro celou runu (u Kenazu), od horních vrstev dolů; každé pravidlo dohledatelné k tomu, z čeho vzniklo** (2026-12-26, po tom, co mu jiná odpověď nedala, co chtěl): *„ja chci dohledat jak vznika vsechno od denni runy az po zrcadlo a lucernu u kenaz kde jsme nejdal.“* · *„vytvorit pevne jadro z ktereho se bude cerpat, kdyz do nej nahlednete tak vite jak vytvorit vsechno co je potrebne pro celou runu“* · *„to ze to udelat znova me nevadi, ale uplne jste ignorovali to co melo byt zapsane predtim.“* · *„me staci zacit od hodnich vrstev a jit dolu.“* · *„nechci vsechno zacinat znova. ani se snazit ted vytvorit neco noveho. chci aby to bylo organizovane.“*
251. **U každé věty (Zrcadlo, Lucerna a další) má být dohledatelné, jak zněla, kdy, kdo s ní přišel a jak se změna projevila; nahoře nejlepší věta a definice, ne celá historie** (2026-12-26, po H250, k návrhu plánu): *„protoze prave to ztraceni detailu mi hrozne vadilo.“* · *„mit zapsanou vetu jak znela, datum, kdo  s nim prisel.“* · *„nejdulezitejsi je jak ta zmena vypada v obraze.“* · *„neni potreba zkousat celou historii, zaklad je ta nejlepsi veta, ci vety a pak tovje definice tak aby kazda session i po kompresy vedela co to znamena!!“* · *„ja nerikam ze to musi byt presne podle meho navrhu, ja jen chchi aby vas se v tom dobre hledalo a nebyl v tom chaos!“*
252. **Hotová je věta, která projde zkouškou proti definici toho, čím má být (Zrcadlo k tužce: hotové); stavy návrh · dobrý směr, něco chybí · hotovo; staré doložení nehledat; „obraz“ = první věta čtení; definice se nesmí potichu rozejít** (2026-12-26, po vzorku Zrcadla k tužce a po tom, co se ukázalo, že se rozešlo, kam patří stín): *„kazda veta kterou udelas ty, gemini nebo ja musi byt podrobena zkousce jestli odpovida tomu jak jsme si definovali zrcadlo!“* · *„pokud veta projde testem ze splnuje definici zrcadla tak ji budeme pouzivat za hotovou.“* · *„takze si musi urcovat co jsou jen navhry, co jsou dobre smery, ale neco jim chybi a co je hotovo? nebo rozdelit jeste nejak jinak?“* · *„hledat dolozeni nebudeme. je dulezite aby to fungovalo odted.“* · *„ANO. jak rikam. pokud odpovida tomu co ma rikat Zrcadlo, tak ano.“* · *„je to moc dobra veta. hotova.“* · *„obraz jako prvni vetu ktera popisuje runy, sfery.“* · *„muzeme sejit z cety a pokud si toho nevsimnu tak ty jedes dal. a tohle je taky jedna z veci ktera se musi vyresit.“*
253. **Definice říká „má to být takhle“; co neprojde, dostane řečeno, co tomu překáží, a pracuje se na tom dál; definice se mění jen velmi výjimečně; Zrcadel je víc; vzorovou ani odstrašující větu model nedostane; postup má vést krok za krokem** (2026-12-26 13:30, ke zprávě o zkoušce Zrcadla k tužce, k bodu o stínu, který z karty vypadl, a k otázce, zda Zrcadlo vždy začíná oporou): *„ja nechtel aby neco zmizelo, jen jsme heldali dobre zneni. proto nase definice maji rikat ma to byt takhle.“* · *„pokud udelame navrh a ten ji neprosjde rekne se co tomu prekazi a pak se s tim muze pracovat dal.“* · *„definice nemam v palnu nejak menit. takze se meni jen velmi vyjmecne.“* · *„tech verzi zrcadel bude vic. mi nemame jedno zrcadlo.“* · *„uzivatel nemuze dostat stale stejne zrcadlo.“* · *„to mi udelat nemuzeme protoze to model pak opakuje. je to zapsane.“* · *„proto by mela byt vytvorena hirarchie, ktera vede od jednoho k druhemu a tim padem by nemel byt zadny krok preskocen.“*
254. **Nade vším stojí jedna definice; když owner nebo Gemini řekne něco jiného, upozornit, jak je to zapsané, a měnit jen když je nápad lepší, se zápisem kdy, kdo a proč; stejný postup pro všechny části** (2026-12-26 13:55, k jedenácti bodům o Zrcadle, k rozporu dvou jeho starších vět a k bodům 13 „návrh, který neprojde, dostane řečeno, co mu brání“ a 14 „hotové věty jdou do appky a ke kontrole, nová se píše jen z definice a čtení“): *„tohle jsou veti jak se dostat k definici zrcadla. nad timhle vsim by mela stat jasna definice, kterou jste schopni pouzit.“* · *„protoze definice ma rikat takhle to je a pokud reknu neco jinak tak me upozornit, jak to je ted zapsane.“* · *„ja davam jen pohled. pak je potreba ho p[odrobit kontrole s definici. to stejne je s gemini.“* · *„pokud je ale muj nebo jeho napad lepsi nez to co rika definice tak jedine tehdu je moznost ji upravit.“* · *„zase se zapise kdy, kdo a proc a definice primarni je jen jedna. ostatni je jen historie na kterou se odkazuje.“* · *„13. ano 14. ano“* · *„tohle co delame pro zrcadlo by teoreticky melo fungovat pro ostatni casti.“*
255. **Ownerova věta je pohled, ne definice: prověřit ji jako nápad od Gemini; k rozboru od Gemini: každé čtení má své vlastní Zrcadlo** (2026-12-26 18:28, k pěti anglickým řádkům „definice Zrcadla“ složeným z jeho vět; rozbor od Gemini, o kterém píše, ve zprávě nebyl): *„ty jsi zapsal doslova co jsme rekl a pritom ja jsem nedrkl ze to je definice.“* · *„ja to reklk jasne, ze prinasim pohled, nerekl jsem ze to mas analyzovat, ale taky jsem nerekl ze je to definice.“* · *„to co pak napise gemini kontolujes a proverujes, ale  co napisu ja beres jako pravdu a delas z toho definici aniz bych to rekl, ze to je definice.“* · *„Je dobré v kartě upřesnit, že každé čtení má své vlastní Zrcadlo.“*
256. **Nedělat od začátku; žádná jeho věta není sama definice, a nejít do extrému** (2026-12-26 18:50, k prověrce pěti řádků; přiložil další rozbor od Gemini): *„tohle vsechno nas vraci zpet a me nebai tohle cele delat od zacatku. bylo udelano spousta dobre prace.“* · *„nejake definice jsi mel mozna jsi jim rikal jinak“* · *„proc by nejka moje veta mela byt definice?? ja muzu rict 1000 vet a zadna nebude definice? nechapu proc jdes zade do extremu!“*
257. **Každé čtení má své vlastní Zrcadlo** (2026-12-26 19:14, odpověď v session CODE-read na bod 6 „Every reading has its own Mirror, drawn from that reading.“): *„co si myslis co tom co rika gemini k bodu 5.?“* · *„6. ano“*
258. **Opora je cesta, jak se návrh vyvíjel, ne vytržené věty: u každého kroku datum, kdo s ním přišel a proč; k rozhovoru s Gemini odpovědět, porovnat s posledním krokem a říct, kam se posunul** (2026-12-27, k rekapitulaci a k otázce 43): *„neni tam posloupnost toho jak se myuslenka vyvijela.“* · *„prijde prvni navrh a ten se posouva dal a meni na zaklade bud toho s cim prijdu ja, ty nebo gemini“* · *„chtel mit ke vsemu datum a kdo s tim prisel tak aby jsme vedeli kde jsme jak jsme se tam dostali a pokud potrebujeme tak sli o krok ci vice zpet“* · *„tvym ukolem bylo to co jsme delali naposledy. precist. odpovedet na moje otazky. porovnat co s tim co rekl gemini a napsat kam se myslenka, navrh posunul.“* · *„a to jsou ty mista kde se melo jen hledat jak zmenit to aby to znelo jinak“*
259. **Cesta návrhu je správný směr; nad ní stojí definice věty se svou cestou; co větu posunulo je důležitější než kdo; V4 je nový otevřený systém, z V2 bere, co fungovalo** (2026-12-27, k ukázce cesty druhé věty u boty): *„tohle uz vypada jako dobry posun.“* · *„videt jak se to posouva a mit moznsot se vratit si udelat takhle vypis co se kde posunuslo a tim lepe urcit kam se vratit, co kombinovat a pak urcit co je pro nas vzor.“* · *„to ze tam chybi kdo s ni prisel je ted uz jedno.“* · *„nad tou tabulkou by asi mela stat definice co ma ta veta rikat. ta si prochayi taky vyvojem.“* · *„V4 je novy pohled na vyklad run. neni to V2, ale bere si z V2 co v ni fungovalo, ale tvorime novy system. ktery se bude dale vyvijem a rozsirovat. je otevreny.“*
260. **Druhá věta napovídá, ale neříká; definice věty se nesmí míchat s tím, jak má znít; plné cesty hlavně pro základní runy** (2026-12-27, k cestě definice druhé věty a k pokusům #234 a #235; k otázce 51 *„B“*): *„to je misto ktere chce lepsi vysvetleni? je to tak? jde mi o to ze rict tvary se střídají a jméno runy zazní jen občas vlastne nerika nic o tom co by ta veta mela byt.“* · *„to co je ted byla jen mensi zmena ktera se mela ukazat na cteni jak by to bypadalo bez jmena runy nemelo to byt co veta rika.“* · *„vratit se kde se to rozeslo a nasadit to zpet na spravnou cestu.“* · *„B je zni moc dobre. napovida ale nerika a clovek to tusi a myslet si muze je to male i je to velke.“* · *„tohle delame halvne pro ty zakladni runy, ktere vytvari vzor pro ty ostatni.“* · *„tohle jsem uz rikal. takze pokud to nevis neni to asi dobre zapsane jelikoz se to k tobe nedostalo.“*
261. **Znění druhé věty je dobré, ale je to ladění jedné věty pro jednu sféru; chybí definice jádra a sfér, zkontrolovat podle Gemini** (2026-12-27, k otázce 52, s vloženým textem Gemini: [zdroj](konzultace/zdroj-gemini-jadro-sfery-kenaz-2026-12-27.md)): *„zneni druhe vety je dobre. ale ted pozor. tady jsem asi udelal sam chybu.“* · *„tohle je ladeni jedne vety pro jednu sferu, ale neni do definice jelikoz to je sfera.“* · *„gemini to krasne rozebratl. chci aby jsi to zkontrolovat podle jeho opripominky. tohle nam mozna v navrhu chybi.“*
262. **Co je u nás jádro Kenazu: zkontrolovat, jak je to zapsané, a určit; podle Gemini se naše „jádro“ liší** (2026-12-27, s vloženým textem Gemini: [zdroj](konzultace/zdroj-gemini-na-cem-stoji-kenaz-2026-12-27.md)): *„co je u nas jadro Kenazu? jelikoz jak spravne upozornuje gemini.“* · *„takze je potreba tomporadne zkontolovat jak to mame zapsane a urcit! jelikoz podlet toho co pise je u nas jadro neco jineho.“*
263. **Jádro runy je společné všem sférám** (2026-12-27, odpověď na otázku 54, co znamená „jádro runy“): *„ano, jadro je spolecne vsem sferam, pokracuj“*
264. **Geminiho rozbor druhé strany: zodpovědět tytéž otázky a navrhnout, co zapsat** (2026-12-27, s vloženým textem Gemini: [zdroj](konzultace/zdroj-gemini-druha-strana-kenazu-2026-12-27.md)): *„gemini to analyzoval a prisel s par upravama. odpovez na stejne otazky, silne slabe stranky, jde to jeste lepe? co z toho vychazi. navhr co zapiseme?“*
265. **Porovnat návrh s pohledem Gemini: má díry?** (2026-12-27, k větám 60–63, s vloženým textem Gemini: [zdroj](konzultace/zdroj-gemini-diry-druhe-strany-2026-12-27.md)): *„porovnej to s gemini pohledem. ma to diry?“*
266. **Platí: věta o jádru runy, druhá strana Kenazu dvěma společnými větami, řádek první reakce pryč, Kenaz a Gebo bez dvou lidí** (2026-12-27, odpověď na otázky 54 a 61–64): *„54, 61–64 platí“*
267. **Platí třetí část jádra Kenazu, čím runa není: čtyři věty (jedna věc se vyjasní a ostatní se vidí jako dřív · je připravené k vidění · vidět není tvarovat ani udržovat · začíná tím, co se vidí, ne tím, co se řekne)** (2026-12-27, odpověď na otázky 65, 67, 69 a 70): *„65, 67, 69, 70 platí“*
268. **„Jako kámen“ v první větě čtení u boty zůstává: věta říká, jak velké to připadá, ne co to je** (2026-12-27, k otázce, jestli je „jako kámen“ v první větě v pořádku): *„ok. mas pravdu. je to v pohode.“*
269. **Platí stín první sféry a definice sféry: sféra říká, kterou událostí a kterým napětím z podstaty runy čtení jde, a každá má svůj stín** (2026-12-27, odpověď na otázku „Platí věty 72 a 76?“): *„72, 76 platí“*
270. **Platí řádek o jménu sféry a úvod karty, definice se v nich neopakuje** (2026-12-28, odpověď na otázku „Platí věty 77 a 78?“): *„77.78 ano“*
271. **Čekající nápady: dobrý a pasuje k runě zapracovat; mimo to, co u Rúnara chceme, smazat; patří-li jiné runě, jde k ní a čeká; stejně s nápady ležícími mimo tyto dokumenty, ale opatrně** (2026-12-28, s Geminiho rozborem čekajících nápadů): *„gemini prosel waitong idea. to je prave to co se ma zapracovat pokud je to donbry napad a pasuje pro runu. ideas ktere jsou mimo to co u runara chceme ta smazat. to co si najde misto u jine runy jak gemini treba popisuje tak ma jit k te rune a cekat na zapojeni.“* · *„takhle mame hodne napadu mimo tyhle dokumenty a melo by se snema zachazet stejne, ale opatrne aby nevznikl chaos!“*
272. **Platí zařazení čekajících nápadů: neutrální dvojice smazat (nahrazené pravidlem o napětí); stejné prostředí pro jinou runu až u Hagalazu; atmosféru a modernější obrazy nechat; proměnné scény a pokračování vyzkoušet jako jednu věc na tužce** (2026-12-28, odpověď na otázku „Platí zařazení 81 až 84?“): *„81–84 platí“*
273. **Platí definice čtyř vět jednoho čtení; stín ve třetí větě být může, nemusí** (2026-12-28, odpověď na otázku „Platí věty 89 až 92?“): *„89–92 platí“* · věty: 1 *an image that sets the event of the sphere in a place the person knows; where the sphere can carry it, nothing is decided yet; it gives nothing away of sentence 3* · 2 *it says impersonally how such a thing goes in a life; it hints: it does not say what the image means, and gives nothing away of sentence 3* · 3 *something shifts in the scene and another force comes in, without repeating sentence 1; it stays inside one tension of the sphere; the shadow of the sphere may happen here, nothing names it* · 4 *an open, impersonal question inside the image that grows out of sentence 3; it has at least two honest answers and does not repeat ✦*
274. **Runa dne odložená není; odložit ji mohla nanejvýš ta session, která ji s ním dělala** (2026-12-28, k mé rekapitulaci, která ji hlásila jako odloženou): *„runa dne by nemala byt odlozena. delali sni asi pokusi, ale odpolozena mela byt max pro tu session ktera ho se mnou delala.“* · Jak tomu rozumíme: *„nechavame to tady byt“* z 2026-12-10 zastavilo tu práci v té session (nasazení vět do appky), ne vrstvu. Runa dne se dělá jako ostatní vrstvy; karta je MOVING.
275. **Runa nesmí být to, co ve čtení něco ukazuje; čtvrtá věta zkušebního čtení je slabá** (2026-12-28, k čtení #252 a rozboru Gemini): *„souhlasim s gemini. uplne to byje do oci. kenaz neco ukazuje. najdi proc to do toho porad leze kenaz.“* · *„4 veta taky slaba. gemini na to dava pohled jiny a od tebe chci aby jsi na to dal svuj.“* · Jak tomu rozumíme: runa jako ta, která v ději něco ukazuje, je vada (totéž co H228). Jestli tím padá i tvar *Kenaz shows how…*, schválený jako jedna z možností (H235, H238), neřekl.
276. **Tužka: pokračování 93 bereme, 94 dáváme stranou** (2026-12-28): *„souhlasim s gemini.“* k vloženému *„V-93 a V-94: Ano — 93 vzít, 94 dát stranou.“* · Jak tomu rozumíme: #250 schválené jako druhý konec u tužky, #251 ne (utíká z druhé sféry, H220). Do appky až po druhém ano (H246).
277. **Napřed rozebrat, co má čtení čtenáři říct a kde se v něm pozná; druhá věta opraveného čtení je dobrá, třetí a čtvrtá slabé** (2026-12-28, k čtení #253): *„chci aby jsi napred rozebrat to cteni co ma ctenari rict! co mu nabizi? nejaky pohled na jeho moznou zivotni zkusenost v ktere by se mel videt a poznat.“* · *„druha veta zni dobre. navozuje pocit ze problem muze byt docasne vyresen a igrnorovan, ale na jak dlouho. nevim co ma 3 veta rict.“* · *„nemusi se to tocit kolem ni, ale prave kolem toho obchazeni problmu.“* · *„takze bud mame spatne definovane jak maji znit nebo je nekde zase chyba.“* · Jak tomu rozumíme: nejdřív záměr čtení, potom věty; třetí a čtvrtá věta se drží lidské věci, ne rekvizity z první.
278. **Druhou postavu do čtení není třeba pouštět; dům (nebo jeho detail) může stát za člověka, co se v něm děje, za to, jak přemýšlí a jedná; nápad na pravidlo pro víc run** (2026-12-28, k čtení #255): *„neprijde mi dulezite aby do toho cteni byl vpusten dalsi protagonista.“* · *„ten dum je jako metaforicky receno hlava to kdo stoji v obraze a proto zustava u nej. rikam dum ale pokud tady je v obraze jen nejaky tedail domu je to v poradku.“* · *„prijde mi to jako takove univerzalni pravidlo pro vice run, kde se to muze hodit ale dej se meni jen to ze se to vlastne deje v cloveku a dum predstavuje neco co je on sam nebo jeho cast. dava to smyl.“* · *„jak by se stim dalo pracovat.“* Jak tomu rozumíme: věta 3 bez hosta; dům jako mapa člověka je nápad k rozpracování, ještě ne pravidlo.
279. **Zůstat u té samé věci; dům je jen jeden příklad prostředí, krajina zůstává; čtení má jen vyvolat, člověk si dosadí svoje a nasměrování přijde až potom** (2026-12-28, k čtení #256): *„normalne nechame krajinu zachovanou a hodne pribehu bude s krajinou. dum je prostredi ikdyz se nam v tohle hodi jako "hlava: cloveka. je to vlastne jen jeden priklad z mnoha.“* · *„neni potreba odchazet od hrnce ke dverim. to nic neresi.“* · *„docasne reseni zastavi prvni problem ktery se ale muze zvetsovat.“* · *„a o to jde, ze si clovek dosadi co proziva a mi to jen vyvolame. upozornime na to a pozdeji nabizime nasmerovani. myslenka. zrcadlo, lucerna1, 2.“* · *„takove dvere mi spise symbolizuji nejakou cestu ven ktera je zavrena, ale to by melo byt z toho cteni patrne.“* · *„one evening? proc.“* Jak tomu rozumíme: věta 3 prohlubuje tutéž věc jako věta 1 a nepřidává jiný předmět, osobu ani prázdný časový údaj; dům není pravidlo; zavřené dveře jsou obraz pro jiný případ (N33).
280. **Čtení o misce platí; jak se dívat na to, co obraz ukazuje, jsme už řešili; pravidla z ladění jsou hlavně pro session, u dalších run to bude jednodušší** (2026-12-28, k čtení #257): *„109. plati.“* · *„meli jsme zakladni otazky jako co si clovek muze prestavit co se mysli tim kapanim vody a hrnec ktery ji zachyti. jak se tohl projevuje v zivotni situaci.“* · *„ty pravidla jsou spis jen pro tebe, aby jsi vedel jak se vyvijelo to cteni.“* · *„tohle nebudeme delat pro kazdou runu. u tech dalsich by to uz melo byt jednodusi s mensim ladenim si myslim.“* Jak tomu rozumíme: #257 schválené (do appky až po druhém ano, H246); před větami se napíše, co může obraz v životě znamenat; ladění Kenazu se u dalších run neopakuje.
281. **Otázku pod obrazem (H218) je potřeba použít a stojí za zkoušku na celém Kenazu; zákazy nic neřeší, je potřeba říct, co a jak použít; pět rovnocenných oblastí je důležitých; „no a co?“ byla nedorozuměná otázka** (2026-12-28, Gemini HQcA3TGw1rFH, vloženo odkazem): *„h218 je potreba narazdit. je dulezite.“* · *„N30, H223 to stejne. prave to je co tim myslim. vis ze jsem to resil a byl to napad zapsat co ten predmet ve cteni muze predstavovat. ja si myslim, ze za zkousku to stoji kdyz tvorime cely kenaz. jestli to dal bude potreba uvidime.“* · *„2. zakazy obecne nic neresi. jen rikaji v dalsich pripadech tohle nepuzivej misto toho aby jsme dobre rekni co ma pouzit nebo jak to ma pouzit.“* · *„pet rovnocenych rovnocenych domen je dulezite. malem jsem an to zapomnel.“* · *„n20 je myslim jen chyba. spatne pochopena moje otazka. nevim urcite. musime dohladat s claude.“* Jak tomu rozumíme: ke každému obrazu Kenazu zapsat, co v něm předmět může představovat (zkouška, ne trvalé pravidlo pro všechny runy); do podkladů pisatele patří návod a vzory, zákazy do kontroly po napsání. N20 dohledáno: byla to jeho otázka k jednomu obrazu (H99), test z ní udělal až lab; řádek z karty vyřazen.
282. **Pisateli nestačí obraz: má udělat víc pohledů na to, co může představovat, a dostat řečeno, kde hledat (jeviště); Gemini návrhy k zadání pro pisatele se měly zapracovat už dávno** (2026-12-29 09:52, s rozhovorem Gemini https://share.gemini.google/JK70mtwKIIqS): *„jak jsi zapracoval gemini navrhy pro navrhy? uz jsem to rikal predtim ze je chci zapracovat. melo se to stat uz davno.“* · *„tezko si pod tim predstavi ze muze jit o mysleni cloveka, on to vidi jako mechanicke poskozeni“* · *„musi nejspis rict at udela nekolik, tedy vice pohledu na to co to muze predstavovat a rovnou mu rict kde to ma hledat.“* · *„tim budeme vedet jak nad tim premysli pro nase pokracovani“* · Jak tomu rozumíme: rozklad pod obrazem (H218) se dělá z několika míst v životě, i z toho, co se děje jen v hlavě, a slouží i dalším vrstvám, popřípadě statickým textům. Řádek karty zatím není (112, 113 čekají).
283. **Gemini návrhy, které se měly zapracovat, jsou celá tabulka z rozhovoru o Kenazu (H218 s N30, H234, životní situace, H231, H20 a H21, lidská situace, test dvou scén a kontroly), ne jen poznámka pod obrazem** (2026-12-29 10:40, s vloženým textem Gemini): *„tyto navrhy.“* · Jak tomu rozumíme: odpověď na otázku, které návrhy myslí. Každý se projde a u každého se řekne, co s ním; řádky karet dál čekají na jeho „platí“.
284. **Zdroj pravdy má být jen jeden: brát jen z jasně daných zdrojů, a když tam něco není, jít hlouběji; kvůli tomu vznikla kostra. ✦ znamená myšlenku** (2026-12-29, k mé chybě s citacemi pravidel a s konvicí, s vloženým rozborem Gemini k řádkům 114–118): *„jak to ze jsi hledal pravidla nekde jinde?“* · *„meli mit jasne dane zdroje a brat jen z nich a pokud to tam neni tak jit hloubeji, ale zdroj pravdy ma byt jen jeden ne?“* · *„jaka bude naprava?“* · *„✦ tohle symbolizuje myslenku!“* · Jak tomu rozumíme: platí karta a soubor pravidel; číslo v závorce ukazuje na doklad, ne na pravidlo; totéž pravidlo se nepíše dvakrát; ✦ v textu pro něj se píše „myšlenka“.
285. **Soubory předávat kartou „Show in Explorer“, platí pro všechny session; opakované chyby potřebují nápravu, ne tisíce kontrol, a „you“ se má napsat jednou provždy** (2026-12-29, se snímkem karty a s verdikty Gemini k řádkům 113–120): *„takhle mi predavej vsechny vypisi souboru. show in explorer i ostatni session!“* · *„musime udelat vice prace nez jen ze ti reknu dobre. potrebuje to projit kde jsou chyby a udelat to lepe tak at to nikdo nedela spatne.“* · *„zkuz me to.“* (k bodu 120, kontrola rozporů) · *„to you me tam zarazi. jednou ano jendou ne.“* · *„potrebujeme jednou provzdy napsat tak aby to uz bylo jasne.“* · *„nechci aby jste meli tisice kontrol. je potreba najit perfecktni balance co kontrolovat co ne a jak.“* · Jak tomu rozumíme: kontrolu z bodu 120 zkusit; verdikty Gemini nejsou jeho „platí“.
286. **Řádky 114–126 s úpravami Gemini platí** (2026-12-29, s vloženou tabulkou verdiktů Gemini): *„gemini navrhuje mensi upravu a jinak plati.“* · Jak tomu rozumíme: navržené řádky platí i s Geminiho úpravou (druhá věta v jednom řádku s dřívější definicí 90); do karet se značkou platnosti až po „platí“ k přesnému sloučenému znění pod číslem.
287. **Jak se stala chybná oprava a jaká bude náprava; „platí“; bude to fungovat i pro živá čtení, kde věty píše sol bez přemýšlení?** (2026-12-29, k mé zprávě s osmi řádky 114–127): *„jak to ze jsi to opravil spatne? naka bude naprava aby se to uz nestalo?“* · *„plati.“* · *„bude tohle fungovat i pro ziva cteni? nektere vety budou zive na modelu sol 6 bez premysleni?“* · Jak tomu rozumíme: osm řádků platí; ptá se na nápravu a na živé psaní vět.
288. **Kontrolu upravit a živé věty na solu jen vyzkoušet (nejvýš 10 čtení, pak rozbor a předem očekávaný výstup); „platí“ patřilo všem osmi řádkům** (2026-12-29, k mým otázkám V-128 a V-129): *„ano, uprav kontrolu a zkus to na solu. max 10 cteni. chceme to jen vyzkouset.“* · *„pak je potreba udelat rozbor tech cteni tak at vime jak model reaguje. ty by jsi mel predpokladat jaky bude vystup.“* · *„plati bylo na vsechny protoze jsme je ladili zaroven nejakou dobu.“* · Jak tomu rozumíme: osm řádků (114, 115, 117, 118, 121, 122, 123, 127) platí; před voláním modelu stojí očekávaný výstup, po něm rozbor.
289. **Pod zvolenou oblastí v Lucerně pár slov, co se pod ní dá představit** (2026-12-29, k náhledu V4): *„lucerna s textem pod je dobra. pod textem si predstavuju co vsechno se da pod pojmem napriklad relationship predstavit, at nevytvarime jen jednu skatulku, ale hned uzivateli nabidne kam ma jeho mysl smerovat. je to dobry napad to jak nad tim premyslim?“* · Jak tomu rozumíme: pod oblastí stojí, co všechno pod ni patří, aby to nebyla jedna škatulka a člověk věděl, kam se dívat; směr, podoba (jen ke čtení, nebo k výběru) otevřená.
290. **Zatím statické části doplněné živým; zapsat, z čeho se co vzalo** (2026-12-29, po rozboru živých vět a druhém pohledu od Gemini): *„vsechno musi byt zapsane jinak nevime odkud to prichzi, proc to rika.“* · *„ja urcite souhlasim s tim, zatim vyuzit staticke casti doplnene zivym. v ASKu byli odpovedi vetsinou lepsi kdyz uz mel model hotove cteni z ktereho mohl cerkat a byla mu polozena spravna otazka.“* · *„ty otazky ted ladime mi a uzivatel nema moznost rict svoji. mizi tim urcita pestrost, ale zase my vime ze kdy polozime otazku trochu jinam vznikne jina odpoved a to nje pro nas dulezite.“* · *„tady by jsme si mohli ted stanovit co pro nas bude dulezite a kudy jit. za me hybrid tak jak bylo od zacatku je dobry zacatek.“* · Jak tomu rozumíme: čtení je napsané a schválené dopředu; živý model odpovídá nad hotovým čtením na otázku, kterou ladíme my; pořadí toho, co je důležité, se má stanovit.
291. **Slova pod oblastí života v Lucerně jsou jen ke čtení** (2026-12-29, k otázce „Mají být slova pod oblastí života jen ke čtení, bez dalšího vybírání?“): *„t-43 ano“* · Jak tomu rozumíme: pod oblastí se nic dalšího nevybírá; samotná slova zatím nejsou napsaná.
292. **Pole THE SITUATION před losem ve V4 nebude; vrátit ho může model, který pozná klíčová slova; odloženo** (2026-12-29, k bodu o vlastní otázce): *„pokud mluvis o the situation tak tam ve V4 nebude. co by ji mohlo vratit je ze naucime model rozeznat co jsou klicova slova v tom co uzivatel napise. ale to ted resit nebudeme. takhle vec je odlozena.“* · Jak tomu rozumíme: volné pole před čtením se ve V4 nedělá (potvrzuje H103); k otázce napsané po čtení se tím nevyjádřil.
293. **Statické se napíše a neladí se na modelu; ladí se jen živé čtení; teď se ladí pisatel** (2026-12-29, dvě zakončené otázkou, zda to říká dobře): *„to co bude staticke proste napiseme mi a jeni potreba to ladit. jelikoz rekneme co chceme, ladeni delame kvuli zivemu cteni. tady jsem i ja sam udelal chybu a zbytecne tlacil na zive veci u vseho. lepsi je si prave rict co bude staticke a co zive a pak ladit jen to zive. rikam to dobre?“* · *„takze co vlastne ted mame ladit je vyroba textu tady pro vsechno staticke. hledame jak tady vyladit pisatele aby dodavali zadany material. je to tak?“* · Jak tomu rozumíme: napřed se u každé části řekne, zda je psaná, nebo živá; prompt modelu se ladí jen pro živé; u psaných textů se ladí ten, kdo je tady píše (podklady, zadání, kontrola po napsání). Živé čtení zůstává cílem (H238), jen později.
294. **Na začátek jedno čtení na sféru, varianty později** (2026-12-29, k návrhu „Rozsah na začátek: jedno čtení na sféru, varianty později.“): *„8. ano gemini odpovida na to stejne.“* (druhá věta patří k další části zprávy) · Jak tomu rozumíme: nejdřív jedno napsané čtení pro každou sféru; další varianty se přidávají potom.
295. **Pořadí důležitého platí: nevymýšlet si a dobrá islandština, potom že se v tom člověk najde, pak pestrost a nakonec cena** (2026-12-29, k otázce „Platí pořadí důležitého: nevymýšlet si a dobrá islandština, potom že se v tom člověk najde, pak pestrost a nakonec cena?“): *„132. plati 136. urcite nedavat.“* (k tomuto bodu patří první část) · Jak tomu rozumíme: kde si tyto čtyři věci překážejí, rozhoduje toto pořadí.
296. **První verze V4 nemá otázku, kterou člověk píše po čtení** (2026-12-29, k otázce „Po tvém bodu 6 bych do první verze V4 nedával ani otázku psanou po čtení. Platí, že první verze bude bez ní?“): *„136. urcite nedavat.“* · Jak tomu rozumíme: v první verzi si člověk po čtení jen vybírá z připravených voleb; vlastní psaná otázka přijde později (potvrzuje H123).
297. **Přechod z runy dne do čtení je varianta A: kámen se zmenší na své místo, věta zmizí a text čtení se rozsvěcí po větách** (2026-12-30, k náhledu přechodu): *„3. A 4. ano. urcite!“* (k tomuto bodu patří „3. A“) · Jak tomu rozumíme: z věty runy dne se do čtení nepřeskočí na novou obrazovku, kámen zůstane a text přibývá.
298. **Čtení otevřené z runy dne stojí jako každé jiné** (2026-12-30, k otázce na cenu čtení z runy dne): *„3. A 4. ano. urcite!“* (k tomuto bodu patří „4. ano. urcite!“) · Jak tomu rozumíme: runa dne sama zůstává zdarma; čtení otevřené z ní ubere jedno čtení runy a cena je vidět před klepnutím.
299. **Obraz kovárny vypnout** (2026-12-30, k bodu 140 o obrazech bez napětí): *„140. kovarnu vypnout.“* · Jak tomu rozumíme: obraz s výhní (K04) se do čtení nedává; nový obraz místo něj jsme si neslíbili.
300. **Skoro stejné obrazy nedávat vedle sebe, ale jako varianty téhož** (2026-12-30, k bodům 137–139, položeno s otázkou, zda to dává smysl): *„pokud jsou nejkae obrazy prakticky stejne jako treba 138. stone a 137. pisek tak bych je nedaval asi vedle sebe ale jako jinou variantu tehoz?“* · Jak tomu rozumíme: obrazy se stejným motivem (kámen a písek v botě) jsou jedna rodina, nabídne se z ní jen jeden a ostatní přijdou jindy; potvrzuje H205.
301. **Slabý obraz se upraví, nebo vyřadí** (2026-12-30, k bodu o dřevě na pláži, které jsem označil za slabé): *„pokud je to slabe tak bud ho upravit nebo vyradit.“* · Jak tomu rozumíme: obraz, o kterém víme, že je slabý, se nenechává jako tichá varianta; buď se přepíše, nebo jde pryč.
302. **Poslední dřevo na pláži se ruší** (2026-12-30): *„kovarna je vypnuta a tedy pryc a ted rusim i posledni driftwood.“* · Jak tomu rozumíme: oba obrazy jsou pryč, i ze čtení v appce; věta o naplaveném dříví uvnitř čtení o ohni na pláži je jiná věc a zůstává.
303. **Uzavřené obrazy smějí mít své místo, ale tím říkáme, že se nehodí** (2026-12-30, k rolím první věty): *„muzeme mit uzavrene, ale tim rikame, ze se nehodi.“* · *„bude to delat automat takze mit misto na slabe neni spatne.“* · Jak tomu rozumíme: obraz, který děj zavírá, se smí uložit pod značkou „uzavřený“; v té značce čeká na přepsání nebo smazání. Zeptal se, zda to vidíme jinak.
304. **Vánoční svíčka je jen zpestření, u dalších svátků stejně** (2026-12-30, k tomu, že o Vánocích přibývá čtvrtý obraz): *„svicka na vanoce je jen sprestreni.“* · *„kratky cas a jen jendou nidky dvakrat v tom obdobi.“* · Jak tomu rozumíme: sváteční obraz se ukáže jen krátce kolem svátku a jednomu člověku nanejvýš jednou; potvrzuje H98.
305. **Čtyři body platí** (2026-12-30, k očíslovaným otázkám 137, 141, 143 a 144): *„platí všechny čtyři“* · Jak tomu rozumíme: (137) napětí přiřazená obrazům Kenazu v tabulce platí; (141) dva obrazy s botou v appce nepřijdou po sobě; (143) losování runy dne vynechá runy z posledních 7 dní, ruční výběr ne; (144) u mokrého polena platí napětí „what the only help at hand takes before it gives × what runs out while better help is awaited“.
306. **Poznámka runy dne není večerní** (2026-12-30, k porovnání náhledu V4 s kartami): *„runa dne nema vecerni poznamku. je to poznamka a je jedno kdy bude zapsana.“* · Jak tomu rozumíme: poznámku jde zapsat kdykoli; žádný text ji nenazývá večerní.
307. **Lucerna 2 má vystupovat i vzhledem** (2026-12-30, k porovnání náhledu V4 s kartami): *„lucerna 2 je mindfullness a tak by mela vizualne vysputovat.“* · Jak tomu rozumíme: vzhled Lucerny 2 se liší od ostatních vrstev, protože je to mindfulness.
308. **Výběr sféry napřed textem; premium ukazuje detaily** (2026-12-30, k porovnání náhledu V4 s kartami): *„urcite muzeme zacit od textu a popripade grafiku doplnit.“* · *„premium ma mit prave takove detaily ktere ho delaji premiem.“* · *„nechat vybrat runara ale nevim jestli je dobry napad“* · Jak tomu rozumíme: sféry se napřed vybírají z textu; u sféry už čtené má premium vidět přesné datum posledního tažení; volba „ať vybere Rúnar“ a obecný popis vedle sfér jsou otevřené.
309. **Věta pod sférou: ukázat, jak by vypadala s oběma stranami** (2026-12-30, k porovnání náhledu V4 s kartami): *„to bych chtel videt jak by to vypadalo. kdyby melo opbe strany sfery.“* · Jak tomu rozumíme: připravit návrh věty pod sférou, která drží obě strany; o zařazení zatím nerozhodl.
310. **Životní runa zůstává, dokud nebude lepší** (2026-12-30, k porovnání náhledu V4 s kartami): *„dokud nenajdeme lepsi verzy tak zustava to co je ted. melo by to vsak projit kontrolou.“* · Jak tomu rozumíme: dnešní text životní runy platí i pro V4, má projít kontrolou; teď se neřeší.
311. **Čtení pro někoho jiného bez jména; návštěvník jako dnes** (2026-12-30, k porovnání náhledu V4 s kartami): *„cteni pro nekoho jineho bude jako cteni pro sebe, ale bez jmena“* · *„navstevnik bez uctu bude to stejne jako je ted.“* · Jak tomu rozumíme: ve V4 se jméno nezadává; čtení pro druhého se neliší; návštěvník se nemění.
312. **Zrcadlo a Lucerna se ukládají jako dosud myšlenka a Ask** (2026-12-30, k porovnání náhledu V4 s kartami): *„zrcadlo a lucerna by se meli asi ukladat stejne jako doted napriklad myslenka a ask“* · Jak tomu rozumíme: žádné zvláštní tlačítko uložit; ukládá se stejně jako ✦ a Ask (řekl „asi“).
313. **Věta pod sférou musí projít zkouškou: bez obrazů, s napětím, unese různé obrazy i napětí, zve k otevření** (2026-12-30, k náhledu V4): *„ty vetu musi projit testem jestli jsou spravne postavene. nemaji ukazovat jake ma obrazy a maji mit napeti. maji take byt schopne vydrzet i ruzne obrazy.“* · *„to musi snest ruzne obrazy a napeti a musi je umet rict tak aby uzivatel mel chut je otevrit.“* · *„plamen vidim jako srdce, zapal, lasku. nabira to hodne podob.“* · Jak tomu rozumíme: věta není popis jednoho napětí ani obrazu; platí pro všechno, co pod sférou leží, a čtenář si pod ní smí představit své (péče o blízkého je jeho příklad, ne zadání).
314. **Každé čtení nejdřív sám rozebrat: drží napětí a graduje? verdikt čtenáře to nenahrazuje** (2026-12-30, k prvnímu čtení z lab §82): *„zaprve jsi to cteni sam nerozebral. zadna analyza. jen beres to co ti poslal. podrobil jsi to kriteriim, jestli to drzi napeti a graduje? ja to tam nevidim!“* · *„co ma rikat druha veta? pak tim miri.“* · Jak tomu rozumíme: než čtení uvidí owner, rozeberu je sám: co čtenáři nabízí, jestli drží obě strany napětí, co se mezi větami zvedá a jestli otázka není hádanka. Slepý čtenář hledá jen chyby.
315. **Scéna se nemusí dohrát: první věta uvede do obrazu, napětí otevře volbu, obraz skončí a přenos do života pokračuje; *you* smí vstoupit až ve třetí větě** (2026-12-30, k čtení z lab §84): *„muzu poleno vzit a tady prichazi volba. to zni dobre. protoze mi nepotrebujeme scenu ukoncit tim co se musi stat.“* · *„obraz konci, ale prenos na zivotni situaci pokracuje. mozna nam to dava navod jak ty obrazy pri cteni resit.“* · *„149. ano“* · Jak tomu rozumíme: věta 3 smí skončit u otevřené volby, nemusí říct, co se stane (vzor bota napůl rozvázaná, H217); jde o způsob, ne o povinnost pro každý obraz. 149: *you* smí vstoupit poprvé ve větě 3, když tím čtenář nic nerozhodne; řádek karty čeká na potvrzení anglického znění (V-150).
316. **Nápady na obrazy dalších run zapisovat hned; semínko v květináči jako plán, který vyrůstá** (2026-12-30): *„nech ten plan vyrust ze seminka. seminko muze byt jen napad nad kterym clovek premysi.“* · *„vsechno je jen prilkad. jen jeden pohled.“* · *„chtel bych i zapsat napady na obry pro dalsi runy.“* · Z jeho rozhovoru s Gemini téhož dne (shrnuto, ne citace): jeden obraz může nabízet čtení pro víc run; vzpomínka (bouřka na hoře, ze které sešel pod modrou oblohu) se nikdy nepoužije celá, berou se základní slova; směr cesty není důležitý; rozpracovat se to bude až u dalších run.
317. **Co je pod obrazem, se pojmenovat nemusí, pokud si tam člověk dosadí své** (2026-12-30, k písku v botě): *„rict ze to je pisek nebo neni je jen uhel pohledu, ale rict ho nemusime pokud si clovek muze dosadit neco sveho. at je to klidne trava. spatne usita nebo stara bota.“* · Jak tomu rozumíme: zpřesňuje H234 (tam mu zrnko chybělo): jmenovat věc je jeden z úhlů; podmínka je, aby čtenáři zbylo místo na vlastní věc.
318. **Čtvrtá věta se ptá na věc z obrazu, ne na nové slovo** (2026-12-30, k čtení v16): *„2 veta vyborna, 4 veta nejsem si jisty, nejk mi tam nepasuje.“* · *„to teplo musi neco reprezentovat pokud je pouzite.“* · *„me prijde ze misto tepla ma byt prave ten ohen. protoze v obraze jde o ohen a ne o teplo.“* · Jak tomu rozumíme: druhá věta platí; každá věta musí dát čtenáři něco, pod co si dosadí své; čtvrtá věta se vrací k tomu, co už v obraze obsadil (oheň, uhlíky), ne k novému abstraktnímu slovu.
319. **Ve čtení mokrého polena je čtvrtá věta o uhlících (b); co je těžko čitelné, rozvedou další vrstvy** (2026-12-30, k čtení v17): *„ja mel spatny usudek. ohen dohoriva a posledni moznost je mokre poleno takze ember je dobre.“* · *„a proto tady zni lepe b) a myslim ze to zapada do cteni.“* · *„rozsifrovani ktere muze byt pro nekoho spatne citelne by melo prijit v dalsich krocich.“* · Jak tomu rozumíme: platí *What are the embers still strong enough to take on?*; čtení smí zůstat obrazné, k životu ho postupně přibližuje myšlenka, Zrcadlo a Lucerna.
320. **Slova ohně nejvýš v jednom obrazu na sféru** (2026-12-30): *„jinak pravidlo co jsem tam zminil se musi upravit. napis jak.“* · Z jeho rozhovoru s Gemini téhož dne (shrnuto, ne citace): pravidlo o slovech *light, fire, torch* je špatně popsané; jde o to, aby významové slovo nebylo všude; spíš jeden obraz na sféru. Jak tomu rozumíme: jednotka je obraz v jedné sféře, ne věta ve skupině textů.
321. **Kdy smí stát „you“ ve třetí větě** (2026-12-30, k řádku 151): *„151. ano. nestalo by za to zkontrolovat“* · Jak tomu rozumíme: platí nové znění řádku `who is addressed`; čtení mokrého polena je tím celé.
322. **Pravidlo o slovech ohně platí, pokud se bude dodržovat** (2026-12-30): *„154. pokud ho ty budes dodrzovat a chapes co je tim mysleno tak ano.“* · Jak tomu rozumíme: platí nové znění v heslu Kenaz §4; dodržení nesmí viset na paměti.
323. **Obraz může být v záloze** (2026-12-30): *„155. pouzijeme obe zaraz? nemuze byt jedno v zaloze? ted tvorime jen to co potrebujeme na produkci, ale obrazy budeme pridavat!“* · Jak tomu rozumíme: pravidlo o slovech se počítá z obrazů, které se používají; obraz v záloze se nepřepisuje.
324. **Rune Seeker: ✦ má být i impuls k vyššímu tarifu** (2026-12-30): *„presne tak. ale pro rune seeker to ma byt take impuls prejit na standard nebo premium.“* · Jak tomu rozumíme: ✦ je celá a pravdivá sama a zároveň vzbudí chuť pokračovat k Zrcadlu a Lucerně.
325. **Projít všechna pravidla** (2026-12-30): *„nestalo by za to zkontrolovat vsechny pravidla? je jich celkem dost? aby nebyla podobna. aby jich nebylo moc? jestli maji smysl? budes je cist? hledej v nich diry! jde to jeste lepe?“* · Jak tomu rozumíme: úkol projít pravidla pro psaní textů: zdvojení, rozpory, zbytečná pravidla, díry; a jestli je pisatel opravdu čte.
326. **Kolekce run zůstává bez sfér** (2026-12-30, odpověď na otázku z webu a rozhraní): *„do rune colection davat sfery nebudeme!! ta je jen pro to si precist co runa znamena. zatim nechame jak je.“* · Jak tomu rozumíme: Kolekce jen říká, co runa znamená, jako dnes; sféry tam nepatří. Nahrazuje bod 9.
327. **Po ✦ se Rune Seekerovi otočí kámen** (2026-12-30, k bodu 324): *„2. kamen se otoci.“* · Jak tomu rozumíme: pod ✦ stejné tlačítko jako u ostatních, kámen se otočí a na rubu je místo Zrcadla pozvánka k vyššímu tarifu.
328. **Mezi slova ohně patří i *flame*** (2026-12-30, odpověď na 157): *„151.ano 156. ano 157. ano“* · Jak tomu rozumíme: slova *light, fire, flame, torch* dohromady smí mít v každé sféře jen jeden používaný obraz.
329. **Pravidla pro pisatele uklidit** (2026-12-30, odpověď na 156): *„151.ano 156. ano 157. ano“* · Jak tomu rozumíme: obsah pravidel se nemění; v balíčku stojí každé jednou a jen ta, která pisatel k té práci potřebuje; co jde spočítat, hlídá stroj.
330. **Tlačítko k Zrcadlu se jmenuje LOOK INTO THE MIRROR** (2026-12-30, odpověď v rozhraní): *„ano, změň tlačítko na LOOK INTO THE MIRROR“* · Jak tomu rozumíme: nahrazuje název TURN THE STONE OVER; kámen se dál otočí.
331. **Není jisté, že se emoce vůbec použije** (2026-12-30): *„uvidime jestli emoci vubec pouzijeme.“* · Jak tomu rozumíme: emoce před čtením ani po 25 runách není daná věc. Totéž už řekl dřív (H22: jestli vůbec, rozhodnou testy).
332. **Oblast Lucerny bez textu se neukáže** (2026-12-30, odpověď na bod, že oblasti bez textů musí být schované): *„11.ano 12. ano. tohle jeste neni vyresne.“* (k bodu 11 „ano“) · Jak tomu rozumíme: dokud oblast nemá text, na obrazovce není a Lucerna 1 svítí na celý obraz. Navazuje na H213 (napřed všechno obecně).
333. **Seznam oblastí života není vyřešený, ani jejich počet** (2026-12-30): *„tohle jeste neni vyresne. ani to kolik jich bude. bude zalezet na tom co runa nabizi. jake pohledy.“* · Jak tomu rozumíme: pět ani osm neplatí jako dané; počet se bude řídit tím, jaké pohledy runa nabízí. Totéž už řekl dřív (H219: podskupiny podle toho, co z runy a sféry vychází; H107: počet snížit na přijatelný).
334. **Potvrzené řádky o scéně, příčině, otázce čtvrté věty a zákazy Kenaza** (2026-12-30, odpověď na otázky 158–161): *„158-161. plati.“* · Jak tomu rozumíme: tři řádky karty jednoho čtení a oddíl zákazů v hesle Kenaz platí ve znění, které mu bylo ukázáno.
335. **Slova musí fungovat i islandsky** (2026-12-30, odpověď v rozhraní): *„uplne jsem zapomnel ze se slova musi hodit i pro IS. to je dulezite.“* · Jak tomu rozumíme: jména, která ve V4 vybíráme anglicky (cesty runy, vrstvy, tlačítka), se rovnou zkoušejí i na islandštinu.
336. **Prázdná runa se bude řešit později** (2026-12-30, odpověď v rozhraní): *„prazdnou runou se teprve budeme zabivat.“* · Jak tomu rozumíme: Blank ve V4 zatím nemá stavbu a teď se nenavrhuje.
337. **Zrcadlo je hladina** (2026-12-30 17:49, v rozhraní): *„pouzijeme hladinu. krasne se hodi k ostatnim pro jeji zlaty prouzek.“* · Jak tomu rozumíme: kameny padají do vody a text vystoupá pod zlatým proužkem; rub kamene jde do zálohy. Mění H327: místo otočeného kamene stojí pozvánka pro Rune Seekera pod proužkem.
338. **Obě myšlenky do zásoby; myšlenka má být rozmanitá a bere se z toho, co věci v obraze v životě zastupují** (2026-12-30, odpověď na otázku 163): *„proc ne obe. jednou takhle podruhe tamta. pokud jsou dobre muzeme mit zasobu.“* · *„myslenka by mela byt rozmanitejsi protoze dokaze prevozit cteni do zivotni situace“* · *„co nam rika o zivotni stuacich! prto je to hrozne dulezite. vytvarime si tim zasobu kterou dale muzeme pouzit.“* · Jak tomu rozumíme: obě ✦ k mokrému polenu zůstávají a střídají se; obraz se napřed rozloží slovo po slově na to, co může v životě zastupovat, a z té zásoby se berou další myšlenky, Zrcadlo a Lucerna.
339. **Zrcadlo jako hladina: zajímavé i slovy?** (2026-12-30 22:47, v rozhraní, k bodu o hladině): *„asi budeme ladit kdyz se to zmenilo na hladinu.“* · *„to spis jestli jsme a jak jsme schopni to udelat zajimave i slovne.“* · Jak tomu rozumíme: otevřená otázka, ne pravidlo: jestli a jak umíme Zrcadlo po změně na hladinu udělat zajímavé i ve slovech.
340. **Vzorové čtení má být srozumitelné a samostatné, aby další runy šly snáz** (2026-12-30): *„delame vzorove cteni ktere bude vyuzivano pro tvorbu dalsicvh cteni a melo by byt maximalne srozumitelne a samostatne!“* · *„co mazes udealt aby to bylo maxilamne srozumitelne, jednoduche a tim padem nedoichazelo k tomu ze nekdo neco nevidi, nenajde, nebo neudela?“* · Jak tomu rozumíme: vzor má stát sám na jednom místě, se vším potřebným, aby se podle něj dala udělat další runa a nic se nepřehlédlo.
341. **Definici nedávat ke schválení bez jejího výstupu** (2026-12-30, k otázce 166): *„pokud mi reknes tohle je zneni a tohle je jeho vystup a ja ho vidim tak ti neco muzu rict, ale to ze si neco definujes a me to das na schaleni bez toho aniz bych vedel jaky je z toho vystup, to asi nejde uplne dohromady ze?“* · Jak tomu rozumíme: ke schválení jde znění spolu s tím, co z něj vyjde; bez výstupu se neptat.
342. **Napřed rozklad toho, co runa znamená v životě, teprve potom obraz** (2026-12-30, v rozhovoru s Gemini, share.gemini.google/Gmz7vp2QrjC0): *„prvnotne je potreba mit kvatli rozklad toho co runa zname pro zitovni situace.“* · *„jak kenaz a jeho vyznamy vyjadruji co se v cloveku deje? jelikoz stavet rozklad na obrazech ktere tvorime z runy je trochu zvlastni postup!“* · Jak tomu rozumíme: zdrojem obrazů a vrstev je rozklad významů runy (co se děje v člověku); rozbor pod obrazem je až kontrola, že obraz ten význam nese.
343. **Kontrola dokumentů po dávkách přes Gemini; systém má být čistý** (2026-12-30): *„prijde mi ze musime udelat kontrolu dokumentu, gemini zatim nachazi hodne der v dokumentech ktere nejak spolu souvisi.“* · *„potrebuje mit system cisty. jelikoz to sam neudelas dobre tak mi budes davat davky souboru ktere spolu souvisi a ja je budeu predavat gemini na kontrolu.“* · Jak tomu rozumíme: dokumenty se projdou po dávkách souvisejících souborů; kontroluje je Gemini, já dávky chystám, nálezy ověřuju a opravuju.
344. **Tlačítko k Zrcadlu se jmenuje SEE THE REFLECTION** (2026-12-31, v rozhraní): *„look into the water nedava smylsl. see the reflexion? proc by si mel nekdo spojitvodu s necim co mu chcem ukazat? on ma chcit videt odraz ne?“* · Jak tomu rozumíme: tlačítko zve vidět odraz, ne se dívat do vody; potvrzené znění SEE THE REFLECTION (islandsky v kartě rozhraní). Nahrazuje LOOK INTO THE MIRROR (H330).
345. **Na obrazovce se Zrcadlo všude jmenuje The Reflection** (2026-12-31, k otázce W-50, zda se i nadpis pod čárou jmenuje The Reflection, tedy jedno jméno všude): *„w-50 ano.“* · Jak tomu rozumíme: tlačítko, nadpis, deník i pozvánka ukazují člověku jediné jméno The Reflection (islandské znění v kartě rozhraní); „Mirror“ zůstává naším pracovním jménem kroku v kartách. Nahrazuje dřívější ponechání The Mirror.
346. **Není těch souborů moc a k čemu kontrola je** (2026-12-31, k dávce 1): *„neni tech souboru hodne? cim vice materailu tim horsi pro kohokoliv udelat co je potreba spravne?“* · *„co je smyslem tehle kontroly? jen kontrola textu, jeste neco hlubsiho, vytvorit maximalne srozumitelny a kratky vytah pro tvorbu vzorovych cteni? ceho vseho muzeme touhle kontrolou docilit?“* · Jak tomu rozumíme: otázka na cíl, ne rozhodnutí: kontrola má vést k tomu, aby ten, kdo píše, dostal málo a srozumitelně.
347. **Ke každé věci jeden jasný závěr na jednom místě, s cestou k tomu, jak jsme se o tom bavili; udělat krátký list pro Kenaz a ukázat čtení** (2026-12-31, po odpovědi o dávkách a měření balíčku pisatele): *„ano, udělej ten krátký list pro Kenaz a ukaž i čtení. ale napred se sam sebe zeptej jeslti to jde jeste lepe!“* · *„za me to dava nejvetsi smysl. nemelo by to byt takhle na vice mistech.“* · *„zaver by mel byt urcity souhrn, urcity jasny, srozumitelny vystup, ktery ty sam chapes a pokud potrebujes ty i treba na muj pozadavek najit jak jsme se o tom bavili tak k tomu mas jasnou cestu.“* · *„ja prave cekal ce uz to mas zorganizovane. ale protoze na tvoji pamet se neda spolehnout tak jak to posunout na spravnou kolej?“* · Jak tomu rozumíme: výsledkem má být jeden krátký závěr, který nezávisí na paměti session a vede zpátky ke zdroji; tentýž cíl jako H250 a H254.
348. **Čtení z listu se nelíbí a obrazy neprocházejí kontrolou sféry a napětí; měly vznikat nové obrazy** (2026-12-31, k čtení #276): *„me se nejak zvlast nelibi. je to runarovim hlasem? 2 veta muze byt. 3. veta proc by nekdo prikladal do popele? proc je tam jakysi popis toho co v tom obraze udela.“* · *„co mi to ma jako rict? co je smysl tehle vety? 4. veta se do toho hodi? nikde predtim neni receno ze nekdo jiny sel pro drevo“* · *„prijde mi zvlastni ze zatim obrazy neprochazi zakladni kontrolou jestli splnuji to co se od nich ceka. tedy sfera. napeti.“* · *„ty jsi nevytvoril nic noveho ale porad pises to co jsem uz ja udelal. ja myslel ze tvorime nove obrazu. takze ted vubec nevim co se deje. kde jsme, jak jsme se tam dostali, co ma byt vysledkem. kam dal!“* · Jak tomu rozumíme: čtení #276 neprošlo; před čtením musí být nový obraz ověřený proti sféře a napětí; chce vidět cestu a cíl.
349. **Obrazy mají mířit k tomu, co se děje v nás; postavy v obraze; směr spíš než zákazy, a zůstat jednoduší** (2026-12-31): *„jake postavi nam uz vstoupili do obrazu a co si z toho muzeme vzit? mysleno aby nase obrazy a cteni fungovali?“* · *„tyhle neurcito nas posunuji spravnym smerem a je dulezite je spravne uchopit“* · *„zakazy a prikazy, nemelo by to byt treba vice o smerovani? z moji strany je to otevrena otazka, nema vyznit jen tak ci onak.“* · *„dulezite je aby jsme zustali stale jednodusi nez slozitejsi nebo je to jinak?“* · *„hodne dulkezite bude projit dokumnety bud at se nam to nikde nerozchazi“* · z rozhovoru s Gemini, který poslal (6uKsMg56vO9o): *„vsechni obrazy maji smerovat k tomu co se deje v nas nez co se deje u druhych.“* · *„neni to proste komplexnejsi nez jen rict ano , ne“* (smysl: hledat hranici, ne ano/ne). Jak tomu rozumíme: kdo v obraze je, se posuzuje podle toho, kam táhne čtenářovu pozornost; pravidla pro pisatele psát spíš jako směr (otevřená otázka, ne rozhodnutí); dokumenty sjednotit a nepřidávat složitost.
350. **Druhou větu ukazovat vždy i s obrazem nad ní, v přesném znění** (2026-12-31, k ukázce „projde / neprojde“ u řádku 4J8): *„to co ti proslo zni rozumne, ale asi by jsi me musel ukazat presne ten obraz. 1 vetu at to muzu videt pod sebou.“* · *„jde o to ze si ten obraz musim doplnit, ted to jeste jde, ale videt presne zneni a navaznost druhe vety je mnohem lepsi.“* · Jak tomu rozumíme: věta čtení se k rozhodnutí ukazuje se všemi větami, na které navazuje, pod sebou a doslova; návaznost se nedá posoudit z věty samotné.
351. **Druhá věta bez jména Kenaz; „nikdo se nepodíval do boty“ je celkově špatně. „You“ v runě dne je v pořádku. Z denních run pryč první část s popisem runy, popis schovat a použít** (2026-12-31, k bodům 47 a 48): *„47. predej tu druhou vetu! me se jeji zneni libi. udelej to bez kenaz.“* · *„Kenaz keeps pointing at the boot, and no one has looked inside yet. celkove spatne nikdo se nepodival do boty.“* · *„48. you v rune dne je v poradku. ale jeste jsme nove verze neudelali a zatim budeme drzet to co mame. jen jsem chtel z dennich run  odstranit prvni cast kde je popis runy. ale ten popis je tak dobry ze bych ho chtel schovat a pouzit“* · Jak tomu rozumíme: odpověď na V-181 — věta 2 jméno runy nenese, zní jinak jen beze jména; myšlenka věty #180 (nikdo to neprozkoumal) smí zůstat, její znění ne. Runa dne běží dál v dnešních textech, jen bez popisu runy; kde se popis použije, neřekl (dřív: statický text k runě, BACKLOG).
352. **Runa dne o dvou částech: první věta, pod zlatou čárou druhá zlatá, která řekne, co runa dělá, a je pojítkem ke čtení. Zamyšlení na den až od placeného účtu, bez registrace celá ukázka** (2027-01-01, session ffc81eb4, k náhledu runy dne Othila): *„zajimalo by me jestli tyhle popisi z dennich run nejak zapadaji do naseho konceptu? to zamysleni na den zni zajimave, ale neco mi riaka, ze by ho nemusel dostat ten kdo u nas nema placeny ucet.“* · *„teaser pro ty co maji sice apku, ale nic neplati je, urcite povina registrace a asi az od standard uctu. pro denni runu musi byt uzivatel registrovany, ale pro neregitronave by to chtelo udelat teaser v podobe cele deni runy jak bude vypadat kdyz se registruje.“* · *„to by mohl byt pro nas zaklad jak vytvaret popripade opravit tyhle co mame. jsou dobre. otazka je jestli zkratit?“* · *„prvni veta vipada celkem dobre.druha veta jen rika co runa dela. to my priste zajimave i rpo cteni single kde uz jmeno runy nepouzijeme takze pro ty co prijdou pres runu dnes tak maji na runu pojitko a vysvetleno co ta runa dela.“* · *„druha muze byt zlate. mezi nema zlata cara. mela by dostat nejaky nazev? jako myslenka dne nebo neco podobnehoi?“* · *„navrhy nechame na code v4.“* · Jak tomu rozumíme: dnešní texty (od H351 bez popisu runy) jsou dobrý základ i pro nové; zkrácení, název druhé části a hranice mezi zdarma a placeným jsou otázky, ne rozhodnutí („asi“). Mění se tím H298 (runa dne celá zdarma), pokud to potvrdí. Jméno runy má v runě dne místo právě proto, že ve čtení jedné runy nestojí (H351).
353. **Zkrácení a podoba otázek run v Kolekci patří V4** (2027-01-01, session ffc81eb4, k návrhu zkrátit otázku Tiwazu): *„ok to neni rpace na tady a ted. bude to resit code V4“* · *„ok muze byt nel stylove jinak a mozna i jina slova?“* · Jak tomu rozumíme: otázka runy v Kolekci se má odlišit od myšlenky ✦ stylem a možná i slovy; návrh udělá V4, zkrácení samo neschválil.
354. **Druhá věta u boty: „Much effort…“ v něm vyvolává, kolik síly mysl dává do problému, na který se ani pořádně nepodívala; „What is not looked at…“ je jako nést těžké břímě** (2027-01-01, k bodům 51 a 52): *„51. nema to byt how much effort? jinak mi rika kolik energie,sily, zaujeti, atd tvoje mysl invertuje do problemu na ktery jsi ani poradne nevidel?  tohle jsem jen moje slova. to nerikam tak jak by to mel rict runar. rikam co to vyvolava.“* · *„52. uplne jako hest si tezke brimne.“* · Jak tomu rozumíme: popisuje účinek, nedává znění. V „Much effort…“ mu chybí to, na co se nikdo nepodíval; #235 působí silně, slovo „ano“ k nasazení nepadlo.
355. **Runa dne: jedna otázka, kterou pokládá runa sama, z podstaty runy v životní situaci; nezamykat ji do sféry; kam míří, se nevysvětluje. Z ní okno do čtení, tam sféry a u jedné „navazuje na runu dne“; volba je na člověku. Odkaz i do Kolekce a schovaný popis patří tam** (2027-01-01, k bodům 53 a 60, a rozhovor s Gemini „kenaz vety“ https://share.gemini.google/0NSxuQPjJDfY): *„zase neco prinasi kenaz. jak to mame ted definovane at se v tom neztracime.“* · *„napada me, ze jedna otazka kterou poklada ta runa sama o sobe. je to denni runa takze otazka vychazi ze samotne podstaty runy v zivotni situaci.“* · *„nevim jak moc se zamikat do toho, ze to musi vychazet na sferu. ono to zni zajimave, ale zase mi prijde ze nam to zamyka dvere“* · *„53. schovany popis mi prijde super pro rune collection. denni runa by mela mit odkaz i na rune colletion a tim jeste propojit denni runu jne jen se single reading ale i sni.“* · Gemini řekl: *„mi u deni runy nepotrebuje vysvetlovat kam miri, to at si kazdy najde sam. jedina zkratka je, pokud ho deni runa zaujme a miri primo na sferu muze si nechat udelat vyklad te sfery, jinak je volba na nem. prvni krok by asi stejne mleo byt jen denni runa. z ni okno na dsingle cteni, tam se objevi sfery a u jedne sfery bude navazuje na runu dne.“* · *„apka je runar. jen ukazuje kas se clovek muze porivat nerika mu sem by jsi mel jit.“* · Jak tomu rozumíme: otázka vychází z jádra runy, sféra je jen možná souvislost. Zpřesňuje H68: čtení té sféry se neotevře samo, sféry se ukážou všechny a jedna nese tichou značku. Jméno runy jako činitel („Kenaz brings…“) ho ruší i tady. Dvě části z H352 tím padají, zůstává jedna věc na den.
356. **Pohled z více úhlů ucelit: od významu dolů, ne od každého slova; víc pohledů, protože runy jsou různé; nechce souhlas, ale usměrnění** (2027-01-01, rozhovor s Gemini „kenaz vety“ https://share.gemini.google/0NSxuQPjJDfY): *„pohled z vice uhlu se musi ucelit. za me dava smysl.“* · *„nam nejde o kazde slovo, protoze hodne slov je jen omacka do prihebu, me jde ty vyznamova slova.“* · *„tedymit co je vyznam a dat pod nej co to znamena, jak se na nej divat a tu uz myslim mame.“* · *„nehci souhlas, ale usmerneni myslenek.“* · *„jen to asi chce vice pohledu jelikoz mame hodne ruznych run.“* · Jak tomu rozumíme: má pravdu, že to máme: osm otázek k významu runy (`docs/postup-zivotni-runa.md` oddíl 3) je přesně tenhle pohled. Použít je i pro runu dne, nezakládat další tabulku.
357. **Nadpis u runy dne stojí v zlaté čáře jako měsíc v deníku, ne pod ní; stejný styl všude** (2027-01-01, v session CODE-web k náhledu runy dne): *„for today jsem myslel, ze by bylo soucasti te cary jako mame mesic v journal. chtel bych drzet stejny styl vsude.“* · Jak tomu rozumíme: mluví o podobě, ne o znění; slovo FOR TODAY tím schválené není. Platí i pro jednu otázku z H355: čára s nadpisem, pod ní otázka.
358. **Druhá věta u boty: #284 je silná, protože v člověku vyvolá otázky o jeho životě; #235 podle něj velikost neříká, a právě proto je na dosah** (2027-01-01, k bodům 51 a 52): *„51. tohle mi prijde silne. vyvolava to spustu otazke co to muze byt pro cloveka. co to pro nej muze znamenat. kde se mu to v zivote deje. kde to muze byt pro tebe jen obchazeni problem misto jejiho vyreseni?“* · *„52. ale mi se divame jak je to velke nebo nedivame? neni to prave to, ze nerekneme jak je ve skutecnosti problme velky a proto je to na dosazeni uzivateli?“* · Jak tomu rozumíme: měřítko silné věty je, jestli si člověk sám položí otázku ze svého života. U #235 opakuje H260.
359. **Runa dne pro každou runu vždy ve více podobách: jedna význam runy jmenuje (Gebo, gift), jiná ho přímo nejmenuje, aby to jedno slovo nevypadalo jako jediné řešení** (2027-01-01, k bodu 55): *„jen pro poradek mi prijde dulezite pro kazdou runu mit vzdy variantu kde je receno vyznam runy jako ma gebo gift a vetu kde neni vyznam primo jmenovan, jelikoz to pak vypada, ze rict gift je jedine reseni. ale pritom to jak ma znit by melo mit vice verzi.“*
360. **Řešení platí pro celou knihovnu runy dne, ne pro jednu větu; Kolekce teď není dobrá a projde úpravou, návrhy uložit a udělat později** (2027-01-01, k bodům 53 a 58): *„53. tim resime jen tuto vetu, ale mame uz databazi techto vet. tim chci poukazat na to ze potrebuje reseni pro veschny. treba ne ted ale aby to nezapadlo!“* · *„58. kolekce musi projit upravou. ted neni dobra. tomu se budeme jmenovat. chci aby byli navrhy ulozene a pozdeji to udelame.“* · Jak tomu rozumíme: obě práce stojí v BACKLOGu se spouštěčem.
361. **Otázka runy dne vychází z podstaty runy; dvě okna (čtení a Kolekce), všechny sféry a tichá značka: ano** (2027-01-01, k bodům 56 a 57): *„56. to zni rozumne.“* · *„57.ano“* · Jak tomu rozumíme: platí obsah, který četl česky; přesné anglické znění řádků ještě neviděl.
362. **Chce vidět návrh pohledů, jak teď vypadá, a jestli je v něm všechno, co se probralo; „máme to“ není odpověď. U definice runy dne chce vidět výstup** (2027-01-01, k bodu 59, a Gemini https://share.gemini.google/Xih5o8KYbcW1): *„59. ok, dej mi ten navrh jak to ted vypada. jestli je tam vsechno co jsme ted brobrali. to ze reknes mame to mi spis rika ze jsi to necetl takze jakakoliv infomace co byla ted zminena tam byt nemusi. nemusi to ani zapdat do szstemu.“* · *„pro 186. ja nevim co bude vystup takove definice.“* · Jak tomu rozumíme: měl pravdu, v osmi otázkách čtyři věci z rozhovoru chyběly (lab `runa-dne.md` oddíl 13).
363. **Otázka runy v Kolekci: zjistit, jak zapadá do celého systému; Rúnar se ptá na hodně místech a nemá toho být příliš** (2027-01-01, v session CODE-web): *„otazka v koleci. musime zjitit jak ta otazka zapada to celeho syustemu. prijde mi ze rikame otazku na hodne mistech a nechci aby toho bylo prilis.“* · Jak tomu rozumíme: nejde jen o Kolekci, ale o celou cestu člověka; každá otázka musí mít svůj důvod.
364. **Napřed zavřít díry, pak jít dál: čistá V4 připravená na práci; audity uzavřít, dlouhé soubory napravit, klidně větší úklid** (2027-01-01): *„mas ve svych navrzich diru a vubec nevim co jsi schopny navrhnout spravne a co ne. chci napred zavrit diry.“* · *„soubory jsou moc dlouhe to chapu, tak najdi napravu.. delei jsme audity, nejsou uzavrene.“* · *„dokud nebudes mit v systemu porad nema cenu jit dal. V4 je co chceme mit nastavene. klidne muzme udelat vetsi uklid tak aby se nam soubory co nejsou potreba do systemu nepletly. ale rad bych videl cistou V4 pripravenou na dalsi praci.“* · Jak tomu rozumíme: než přijde další obsah, musí být na jednom místě vidět, co každá vrstva je, a co neplatí, nesmí stát mezi platným. K pravidlu o otázkách (V-190) řekl jen, že zní dobře a má dobrý směr; to není ano.
365. **Lucerna 2 je všímavost a Lucerna 1 v přehledu chyběla; po měsících práce neví, jaká je definice základních věcí, a je to kruh** (2027-01-01, rozhovor s Gemini https://share.gemini.google/23PU8Rb7xzpx): *„lucerna 2 je mindfulness takze jak rikas!. ma ji zase nekde spatne zapsanou nebo cte z mista ze ktereho by nemel. lucerna 1 chybi mas pravdu.“* · *„napred identifikovat diru, najit pricinu, najit reseni. jde to jeste lepe?“* · *„nevim jaka je definice zakaldnich veci po mesicich prace je az moc zasadni a je to kruh v kterem se porad tocime.“* · Jak tomu rozumíme: u každé vrstvy musí jít hned ukázat jedna definice s místem, odkud je.
366. **Uříznutý text se nesmí brát v potaz a díra, ze které vznikl, musí být napravená; neví, kolik děr zůstalo neuzavřených** (2027-01-01, tentýž rozhovor s Gemini): *„to kde se cast urizne musi byt napraveno. zaprve by to nemel ani brat v potaz jelikoz to neni cele a ukazuje to na jasnoou diru ktera musi byt vyresena.“* · *„takze mame audit. ktery nei vyreseny.“* · Jak tomu rozumíme: z neúplného výpisu se nic netvrdí ani nenavrhuje; buď se text přečte celý, nebo se řekne, že přečtený není.
367. **Definice runy dne platí; vedle ní zůstává samostatné pravidlo, že runa má otázku, která její význam jmenuje, i otázku, která ne** (2027-01-01, V-186, s rozborem Gemini https://share.gemini.google/kB3dKX9U7YrC): *„186. platí, 190. platí obe s upravami od gemini.“* · Jak tomu rozumíme: anglické znění definice viděl celé a platí. Úprava od Gemini ho nemění, přidává k němu H359 a připomíná rozpor vět #127 a #128 (oheň a světlo).
368. **Pravidlo, kde se Rúnar ptá, platí; Lucerna 2 má dva pohyby, napřed pozorování, pak otázka; otázky z Kolekce se do runy dne přepíšou, neopisují** (2027-01-01, V-190, tamtéž): *„186. platí, 190. platí obe s upravami od gemini.“* · Jak tomu rozumíme: viděl ho jen česky, proto anglický řádek čeká na jeho slovo (V-191); obsah už otázka není.
369. **Dát ke schválení jen znění je málo; kdo dává definici, má vědět, jak bude znít výstup. Gemini nemusí mít pravdu, ale ukazuje, že díry jsou** (2027-01-01, po otázkách 191–193 a 182, Gemini https://share.gemini.google/NBWCIbPkryGX): *„pokud mi das zneni definice mas vedet jaky zni bude vystup. to ze mi das schvalit text je proste malo. ale to jsme si rikali uz drive“* · *„ja nerima ze musi mit pravdu, ale rika mi to ze tam jsou porad diry.“* · k bodu o plné paměti: *„zeptej se sam sebe jestli to jde jeste lepe!“* · Jak tomu rozumíme: totéž co H341, podruhé. Znění se napřed samo použije, ukáže se, co z něj vyjde a co neprojde, a teprve pak se na něj ptáme.
370. **Definice, kterou nikdo nevyzkoušel, nemůže obstát jako definice; zjistit, které další to jsou, a najít cestu ven** (2027-01-01, po rozboru Gemini https://share.gemini.google/nsliNV46V19q): *„me to privedlo k velmi jasne otazce, ktere dalsi definice nebyli vubec vyzkousene a tim padem vubec nevime co budou delat? pokud neni definice vyznousena jak muze obstat jako definice? za me je to cerna dira ktera nas vtahuje do problemu.“* · *„jak jsou na tom ostatni defince? novy audit? jak z toho ven. co vylepsist a jak. a jde to jeste lepe?“* · Jak tomu rozumíme: definice platí, až když se z ní opravdu psalo a výsledek obstál; stav zkoušky musí být vidět u každé vrstvy a znění, které se změní, se zkouší znovu. Zkoušky: `docs/eval/2027-01-01-zkousky-definic/README.md`.
371. **Audit vynechal závažné chyby: definice se musí porovnat i mezi sebou, jestli si neodporují a nejsou tam dvakrát** (2027-01-01 18:43, s rozborem Gemini https://share.gemini.google/0Uuh5sNCguHT): *„dal jsem jednoducho otazku gemini. uz jsme delali audit a bohuzel tvuj audit vynechal zavazne chyby. cerne diry jak hluboky vesmir.“* · v tom rozhovoru ke Gemini: *„u vsechn definic se take musi overit ze nemaji duplikaty, odporuji si atd.“* · Jak tomu rozumíme: vedle zkoušky psaním a tříděním má každé znění třetí zkoušku, porovnání se všemi ostatními pravidly V4; rozpor se řeší, nebo čeká pod číslem na ownera, a je vidět.
372. **Druhá Lucerna zůstane bez hlasu** (2027-01-01 20:25, v session Runar-web, otázka W-75): *„ano, druhá Lucerna bez hlasu a Aa do menu“* · Odpověď na: „Má druhá Lucerna zůstat bez hlasu? Doporučuju ano: chceš ji jako ticho, takže by Rúnar četl jen čtení, odraz a první Lucernu.“ · Jak tomu rozumíme: Lucerna 2 je ticho, člověk si ji čte sám; nahlas se ve V4 čte čtení, Zrcadlo a Lucerna 1. Druhá půlka věty (velikost písma v menu) patří rozhraní, vede ji CODE-tune.

## 3. Pravidla pro všechny texty (platí pro všechno ve V4; do 2026-12-27 „Jádro“)
| id | zásada |
|---|---|
| 4J1 | zrcadlo, ne orákulum: nic nepředpovídá |
| 4J2 | žádné tvrzení o člověku (co cítí, ví, prožívá) |
| 4J3 | žádná rada ani rozkaz (*should, must, need to, try to*) |
| 4J4 | každý text nese hmotný obraz runy — i odpověď v Asku |
| 4J5 | těžká runa nikdy útěchu (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) |
| 4J6 | Rúnarův hlas: věcný, klidný, bez klišé |
| 4J7 | islandština se píše islandsky od začátku a ověřuje nástroji (GreynirCorrect, korpus vazeb); nikdy překlad z angličtiny |
| 4J8 | runa se nevysvětluje slovníkem; člověk se v obrazu pozná sám — ⚠️ 2026-11-28: jde proti tomu, co owner u v2 potvrdil (definiční věta), a zákaz definice v září 2026 vzal čtením význam (17 %); rozhodne test T3 ([plan-testu.md](podklady/plan-testu.md)) |
| 4J9 | žádný terapeutický slovník (trauma, healing, inner child, mindset, blocks, toxic) |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |

## 4. Single čtení

### 4.1 Tok
emoce (volitelná) → tah runy → volba sféry (nebo „Let the rune choose“) → obraz sféry → Ask → uložit (paměť sfér, deník)

### 4.2 Sféry runy (4K0)
- Sféra = stránka runy, kterou jde runu číst (Kenaz: odhalení, tvarování…). **Počet podle runy** ✅. Blank sféry nemá.
- **Test sféry** 🔶: (1) stojí na ownerově popisu runy, nebo ji owner schválí; (2) **nese význam téhle runy** — soudce runu zná a dostane
  ownerův popis; **záměna s jinou runou není vada** ✅ (owner 2026-11-28, DECISIONS 2026-11-28 (1): *„člověk ví, o jakou runu jde, nehádá
  na základě čtení“*); (3) **odlišnost** — dvě sféry **téže** runy nesdílí jeden mechanismus (jinak není co zkoušet příště).
- **Název v UI** 🔶: měřítko je, jestli **táhne** (emoce, zvědavost); jen název + značka „otevřeno“. Pracovní podoba (GPT): srozumitelný směr
  (*Finding Direction*), silný obraz (*Stone Cairn*) jako titulek **obrazu**, který se ukáže až po výběru — ve výběru sféry ne (prozradil by
  obraz; 2.13). Varianta k testu: směr + podtitul napětí (Gemini 2026-11-28; plan-testu.md T8).
- **Stav:** žádná runa nemá schválené sféry. Kenaz pracovně: Insight & Clarity · Craft & Shaping · Drive & Friction (Fever & Exposure ✅ pryč).
  Kenaz je **směrované světlo ve tmě** (pochodeň, jiskra, ohniště), které odhalí tvar — tím se liší od Sowilo (slunce, denní jas).
- ⚠️ **2026-11-28:** záměna už není měřítko vady (DECISIONS 2026-11-28 (1)); výsledek níž platí jen jako údaj, ne jako „propadly“.
- **Test záměny 2026-11-27** (4M1, věta o mechanice sféry, čtyři slepí soudci s ownerovými popisy; [test-zameny/](podklady/testy/test-zameny/README.md)):
  - propadly Wunjo Clean Joint (čte se jako Gebo nebo Ehwaz) a Nauthiz Bare Exposure (čte se jako Hagalaz),
  - slabé jsou Hard Friction, Slack String, Thin Ice a Sharp Air,
  - věty psané z ownerových popisů prošly všechny, ale z části díky shodě slov s popisem.

### 4.3 Obraz sféry (4K1)
- ⚠️ **2026-11-28:** odstavec níž je z doby, kdy obraz byl celé čtení. Podle 2.23 píšeme jen obraz a ostatní věty píše model ze vstupů →
  **délka obrazu: směr jedna věta s víc pokračováními** 🔶 (owner 2.28; zkouší se). [konzultace/odpoved-4-rozbor.md](konzultace/odpoved-4-rozbor.md)
- **Přísady, ne osnova** 🔶: scéna · mechanika runy · třecí bod (kde síla tlačí nebo co stojí) · dozvuk. Text má **2–4 věty**, délka podle scény;
  pevné pořadí čtyř vět ne (dělalo by šablonu).
- **Odkud:** obraz dodáváme my z knihovny; **model ho jen upravuje** podle toho, co mu chybí pro výklad (owner 2026-11-27, bod 2.14).
  ❓ Co přesně smí model v obraze změnit — a jak se úprava ověří islandsky (dvě ze čtyř islandských vět od Gemini neprošly kontrolou).
- **Varianty** 🔶: 3–5 na sféru, v režimech Land a Craft; liší se osou (děj · detail · vztah dvou věcí), délkou a stavbou věty.
  Počítadlo jako u runy dne: člověk dostane variantu, kterou ještě nečetl.
- **Jazyky** 🔶: jedna předloha scény (co je v obraze · jaká síla působí · kde je třecí bod) → islandský text a anglický text zvlášť.
- **Osoba** ❓: třetí osoba (bez oslovení, islandsky jedna varianta místo tří rodů), nebo místy „you“ jako ve v2 (4R1).

### 4.4 Emoce (4V1)
| řada | volba | hmota v obraze |
|---|---|---|
| tíží | Heavy · Hollow · Foggy | váha · prázdný prostor · mlha |
| napíná | Tense · Restless · Burning | tlak · pohyb bez směru · žár |
| otvírá | Shifting · Hopeful · Light | půda v pohybu · první světlo · výdech |

- Mimo devítku **Skip**. **Conflict** je situace s druhým → čip v Asku. 🔶 (devítku navrhl lab, Gemini doporučuje beze změny; owner neschválil)
- ⚠️ **2026-11-27/28:** novější směr ownera (2.21, 2.34): emoce se modelu nepopisuje a **řídí tón** (skrytá věta tónu + tvar konce); test T4.
  Odrážky níž o výběru varianty podle emoce jsou starší návrh labu a Gemini.
- **Emoce vybírá variantu** obrazu podle řady, nepíše text 🔶. Smí vybrat i **kontrast** (přehlíženou stránku), nejen shodu 🔶.
- **Emoce je přednost, ne filtr** 🔶 (2026-11-27): když člověk varianty své řady u téže sféry už četl, přijde nečtená varianta jiné řady
  (jinak by se počítadlo z 4.3 a výběr podle emoce popřely). Minimum na sféru: jedna varianta na řadu + jedna bez zabarvení (Skip) = 4.
- **Emoci ve čtení nejmenovat** 🔶 (lab i Gemini; owner nerozhodl).
- **Těžká runa + světlá emoce = jasnost pohledu, ne úleva** 🔶.
- **Hollow:** obraz prázdna jako nádoby nebo ticha, nikdy propast nebo pád 🔶. Krize (112) jen z toho, co člověk napíše v Asku; emoce se v čase
  neukládají ani nevyhodnocují 🔶.

### 4.5 Ask (4K5, 4K6)
- ~~Jediné místo, kde píše model~~ — neplatí od 2.23 (model píše i věty 2–4 čtení). Ask smí oslovit „you“; bez rad; s hmotným obrazem runy 🔶.
- Nabídka: 2 připravené otázky ke sféře (princip · stín) · čipy (v práci · s druhým člověkem · uvnitř · životní runa) · volná otázka s nápovědou
  podle runy.
- Odpověď ukáže, **kde hledat**, ne co dělat.

### 4.6 Návrat a paměť
- Otevřená sféra má značku, zůstává klikatelná. Po otevření všech sfér: nová varianta obrazu + v Asku spojení se životní runou 🔶.
- Uložit do deníku s jednou vlastní větou 🔶.

### 4.7 Blank
Bez sfér; ~3 obrazy (nepopsaný kámen, ticho před prvním úderem, sníh bez stopy); emoce vybere variantu; Ask jen 3 čipy 🔶.

### 4.8 Životní runa
V záhlaví čtení, v obrazu ne; aktivní až v Asku 🔶. Věta pro nováčka: islandská verze od Gemini neprošla kontrolou, napíše se znovu.

## 5. Runa dne
| | pravidlo | stav |
|---|---|---|
| forma | jedna věta, kratší (vzory ownera mají 12–16 slov), **obraz i význam** | ✅ |
| osoba | **třetí osoba**; bez „you“ a „today“ | ✅ start |
| obsah | bez rady, rozkazu a předpovědi; nezaměnitelná s jinou runou | ✅ (jádro) |
| stavba | význam nedovysvětlovat („…because…“); střídat stavbu vět; ~~nikdy „X does not Y; it simply Z“~~ — od 2026-12-05 povoleno, vadí jen opakování a útěcha (H74) | 🔶 |
| zdroj významu | sféry runy z V4 | 🔶 owner nepotvrdil jako jediný zdroj |
| varianty | sféra × režim (Land, Craft), knihovna, počítadlo | ✅ |
| islandština | psaná islandsky, ověřená; ve třetí osobě jedna varianta místo tří rodů | ✅ (§2) |

**Ownerovy vzory (2026-11-21):** *„Something unexpected may reveal what was never as firmly in place as it seemed.“* · *„A few words, spoken or
heard, may stay with you longer than you expect.“* (Ansuz). Druhý má „you“ — podle bodu 2.7 se píše ve třetí osobě.

**Stav Kenaz:** žádná věta schválená. Návrhy Gemini jsou čistý obraz o 19–20 slovech (proti 2.7), tři ze čtyř jsou láva, jedna je střet lávy
a ledu (spíš Hagalaz). Podrobně: [runa-dne.md](podklady/runa-dne.md).

## 6. Spready
- **Norny:** odloženo, až bude single ✅. Zapsaný nápad (Gemini) 🔶: pozice Norny (Urður = co tě utvořilo · Verðandi = co se právě tká ·
  Skuld = kam se kloníš) vybere sféru každé runy sama; emoce jeden filtr pro všechny tři nebo vynechat; jeden Ask na celý rozklad.
  ❓ Co spojí tři runy pro toho, kdo Ask nepoužije?
- **Ostatní výklady:** ve V4 zatím nic; v produkci zůstávají výklady v2.

## 7. Měření
| id | co | jak |
|---|---|---|
| 4M1 | text **nese význam téhle runy** podle ownerova popisu a není prázdný; záměna s jinou runou není vada ✅ (2026-11-28) | soudce zná runu a její popis (nový, nekalibrovaný); stroj: nese prostý význam (měřák 2026-09-09) |
| 4M2 | žádné tvrzení o člověku, žádná rada | dva soudci, vada jen při shodě (kalibrovaní ve v2) |
| 4M3 | sféry **téže** runy se neslévají (pestrost) | slepý soudce: text + seznam sfér runy (nový) |
| 4M4 | varianta v knihovně nese atmosféru své řady emocí a emoci nejmenuje (měří značení knihovny, ne model — obraz model nepíše) | stroj + slepý soudce: text → řada (nový) |
| 4M5 | varianty téže sféry se neopakují | stroj: nejdelší společný úsek |
| 4M6 | islandština | GreynirCorrect + korpus vazeb |
| 4M7 | figura popření (*„does not … it simply“*, *„…, not a loss“*) povolená (H74); vadí **opakování** → brána ve `scripts/verify_obrazy_navrh.js`: nejvýš 1 text s figurou na runu a nejvýš 1 z 10 textů knihovny (2026-12-06; produkce sol 0/277, Opus v srpnu 16/69) | stroj, commit knihovny |

## 8. Otevřené otázky (❓) a návrhy čekající na ownera
> **2026-11-27:** 4R3 a 4R9 odpověděl owner směrem v bodě 2.14 (obraz dodáváme my, model ho upravuje; střídání losem); k 4R1 řekl, že
> k člověku se mluví spíš v Asku, když se zeptá. 4R4: počet emocí je náčrt (2.15).

1. **4R1** Single: obraz jen ve třetí osobě (jako runa dne), nebo místy „you“?
2. **4R2** Oblast a hledání z v2 (AREA OF LIFE, WHAT ARE YOU SEEKING): pryč úplně, nebo jako čipy v Asku?
3. **4R3** Obraz single čtení jen z ověřené knihovny a model jen v Asku?
4. **4R4** Devět emocí z tabulky 4.4 — schválit, nebo změnit? Emoci ve čtení nejmenovat?
5. **4R5** Kolik variant na sféru na začátek (návrh 3–5)?
6. **4R6** Sféry runy dne = jediný zdroj jejích významů?
7. **4R7** Norny bez Asku: spojovací text od modelu, nebo jen tři obrazy?
8. **4R8** Sféry všech 25 run — kdo navrhne první sadu a podle čeho (ownerovy popisy run)?
9. **4R9** Režim obrazu (Land, Craft): volí ho člověk, nebo ho knihovna střídá sama? (Gemini počítá s volbou člověka; kostra to dosud neříkala.)

### 8a. Na co owner ještě neodpověděl — sběrný seznam (od 2026-11-28)
Owner 2026-11-28: *„vrátíme se ke všemu, na co jsem neodpověděl. Takže to hlavně nezapomeň.“* **Tohle je jediné místo** pro otevřené otázky
a návrhy labu V4, které čekají na ownera. Když owner odpoví, položka se **přesune do oddílu 2** (směr) nebo do DECISIONS a tady se smaže;
nová otázka se sem zapíše hned, když ji lab položí. Stav 4R1–4R9 výš: 4R1 částečně (2.27 bez „you“ se zkusí), 4R2 hledání ✅ do Asku
(2.19), oblast otevřená; 4R3 a 4R9 směrem 2.14; 4R7 až se spready (2.26).

| # | otázka / návrh | odkud | stav |
|---|---|---|---|
| 1 | **Emoce, první test:** jen jako tón (skrytá věta tónu + tvar konce) + občasný humor, pár run, tři emoce z různých řad? | lab 2026-11-27 | owner *„vrátíme se k tomu“*; návrh rozpracovaný v [v2-v4-rozbor.md](podklady/v2-v4-rozbor.md) oddíl 4 |
| 2 | **„Lonely“** — patří mezi emoce? | lab 2026-11-27 | bez odpovědi |
| 3 | **Devítka emocí** (4.4) schválit, nebo změnit? (= 4R4) | 2026-11-26 | počet je náčrt (2.15) |
| 4 | **Třídění podkladů V4** do `docs/v4/` (kostra, postřehy, slovník, oblasti, zdroje, ven, testy, šablona) + postup příjmu podnětů zvenku | [konzultace/sfery-2026-11-27-rozbor.md](konzultace/sfery-2026-11-27-rozbor.md) oddíl 4 | ani schváleno, ani zamítnuto |
| 5 | **Šablona** pro vstupy zvenku (GPT, Gemini) | owner 2026-11-27 *„pak z toho uděláme šablonu“* | čeká, až bude třídění (4) |
| 6 | **Druhy pokračování věty 3** (B1–B8) — které pustit do prvního testu? Gemini: dvě rozuzlení (B6) napřed | [pokracovani-obrazu.md](podklady/pokracovani-obrazu.md) oddíl 2 | bez odpovědi |
| 7 | **Definiční věta D1–D7** (+ kombinace D2 + D7 od Gemini) — které cesty testovat? | pokracovani-obrazu.md oddíl 3; [konzultace/odpoved-5-rozbor.md](konzultace/odpoved-5-rozbor.md) | owner *„stojí za hlubší prozkoumání“* (2.30); výběr bez odpovědi |
| 8 | **Obecná osoba** (*someone who…*) proti konkrétní postavě ve větě 3 | pokracovani-obrazu.md oddíl 4 bod 2 | bez odpovědi |
| 10 | **Myšlenka ✦** — zůstává ve V4? | v2-v4-rozbor.md oddíl 2 | 2026-12-02 „tu vůbec neřešíme“; 2026-12-05 ano, to hlavní, co si člověk odnese (H66) |
| 11 | **Pro kdy** (čas, INTENTION) — ve V4 vypustit? | v2-v4-rozbor.md oddíl 2 | bez odpovědi |
| 12 | **Jméno člověka** ve čtení V4 (třetí osoba ho vylučuje)? | v2-v4-rozbor.md oddíl 2 | bez odpovědi |
| 13 | **Islandština:** co smí model v hotovém islandském obraze změnit, a jak se úprava ověří? | 4.3 | bez odpovědi |
| 14 | **Oblast** ve V4: čipy v Asku? (zbytek 4R2) | 4R2 | bez odpovědi |
| 15 | **Počet variant** obrazu na sféru (= 4R5), **sféry runy dne jako jediný zdroj** (= 4R6), **kdo navrhne sféry 25 run** (= 4R8) | oddíl 8 | bez odpovědi |
| 16 | **Otázky k sebepoznání:** tři cesty k testu (2.16) — kdy na ně dojde | 2.16 | rozhodnuto testovat; pořadí neurčeno |
| 19 | **Výborné obrazy** (A) pro 5 run — vybírá owner | [knihovna/prehled.md](knihovna/prehled.md) | owner *„těžko říct“* (2.40) — vrátí se po čtení T1/T2 |
| 20 | **Kenaz zápalka při výpadku proudu** — patří do Current (zatím ne, 2.4)? (Hagalaz výpadek a Isa hodiny owner nechal, 2.40) | [konzultace/odpoved-8-rozbor.md](konzultace/odpoved-8-rozbor.md) oddíl 3 | bez odpovědi |
| 25 | **Věta 2 = D1 (definice runy jako ve v2)?** D3 nebrat; D2 až se schválenými sférami | [t3/README.md](podklady/testy/t3/README.md) | ✅ owner 2026-12-01 *„1. ano“* → 2.44 |
| 26 | **Raidho stezka kolem lávy: B6 (dvě rozuzlení) nelosovat?** Model si 3× vymyslel, že přes lávu se dojde dřív | t3/README.md, t2/README.md | ✅ owner 2026-12-01 *„2. ano“* → 2.45 |
| 29 | **Hagalaz: je „co po tom zůstane“ kánon, nebo útěcha?** Sol utěšuje ~17 z 19 při každém tvaru konce (CODE-tune); soudce J5 v labu počítá „what survives“ jako útěchu — odpověď mění i soudce V4 | RUNAR_BACKLOG „Vady v2 z labu V4“, t1/README.md | owner 2026-12-02 *„to nevím. zjisti, jak to je!“* → zjištěno: ownerův popis (RUNAR_POPISY_RUN.md) má „co po tom zůstane“ jako **otevřenou otázku** a *„některé možná přežily … pevné kořeny“* (kánon); pravidlo ownera 2026-07-17: těžké runy *„konec bez měkké útěchy“*; 2026-12-01 *„otestujem bez útěchy“* → produkce v5.26 + v5.28 (DECISIONS 2026-12-01 (4), 2026-12-02 (3)); **produkčních čtení Hagalazu od té doby 0** → test ještě neběžel. **2026-12-03:** owner *„mě je jedno, jak to bude. Klidně vytvoř první obraz“* → obraz Hagalaz S2 bez slova o smyslu (2.55); otázka útěchy u čtení (sol) dál otevřená. Rozpor labu: soudce J5 počítá „what survives is the strong part“ jako útěchu — to je věta z popisu |
| 27 | **Emoce před tahem = jen sada tvarů konce, bez řádku tónu?** (T4: řádek tónu 0 měřitelného účinku; řadu nese konec) — napřed obrácená páka | [t4/README.md](podklady/testy/t4/README.md) | bez odpovědi |
| 28 | **Slepé řazení T4 ownerem** — 24 čtení bez označení řady | t4/slepe-razeni.md | owner 2026-12-02 odpověděl k obrazům (2.49), řazení nedělal; list zůstává k dispozici |
| 30 | **Konce: J jen J3 a J4; J1 a J2 přepsat? B6 (dva lidé) u Hagalazu nelosovat?** (T4b: „It might be met“ 5/5, „In a person's days“ 4/4; útěcha ve 2 ze 4 B6 u Hagalazu) | [t4b/README.md](podklady/testy/t4b/README.md) | bez odpovědi |
| 31 | **Emoce: ke tvaru konce přidat větu směru po vzoru Gemini (tíží / napíná / otvírá / nejistota) a změřit tvrzení a radu proti T4b?** | [konzultace/zdroj-gemini-odpoved-14.md](konzultace/zdroj-gemini-odpoved-14.md) | bez odpovědi |
| 32 | **Knihovna: návrh přepracování obrazů Raidho, Gebo, Hagalaz, Isa** (16 návrhů, 4 vyřadit) — schválit, nebo upravit? | [knihovna/navrh-prepracovani.md](knihovna/navrh-prepracovani.md) | ⛔ neplatí — obrácený postup (owner 2026-12-03); nahrazeno vrstvami a obrazy → 2.50, 2.54, 2.55 |
| 24 | **„You“ jako pozorovatel ve scéně** (ne hodnocený čtenář) — zkusit jako variantu vedle třetí osoby? (2.27 „zkusíme bez you“) | odpoved-10-rozbor.md 1.6, 2.1 | owner 2026-12-01 *„3. ano, pusť T4“* → až po T4 (2.46) |
| 17 | **Volné čtení bez sféry:** co obsahuje? Návrh: obraz z celé runy (los přes všechny sféry), věta 2 nese celou runu; Blank totéž | [plan-testu.md](podklady/plan-testu.md) T7 | owner 2026-11-28 *„napiš mi ho sem“* — návrh vysvětlen ve zprávě, čeká na odpověď |

## 9. Názory labu V4 (Claude) a co je potřeba pro úpravu — ke konzultaci s Gemini

> **Kolo 3 proběhlo 2026-11-27** — odpověď a rozbor v `konzultace/` (odpověď 3). Výsledek: z 16 sfér 7 stojí na ownerově popisu, dvě jdou
> proti němu (Isa Stillness, Wunjo Slack String); věty runy dne jsou potřetí čistý obraz bez významu (proti 2.7). Zadání níž platí dál.

**Názory:**
1. **Sféry jsou teď hlavní práce.** Bez schválených sfér nejde napsat obraz, emoci ani runu dne. První krok je sada sfér pro pár run různé povahy
   a hned test záměny proti ostatním runám. *(2026-11-28: záměna není vada — DECISIONS 2026-11-28 (1); test = nese význam téhle runy.)*
2. **Knihovna místo modelu v obrazu** je správně kvůli islandštině: GreynirCorrect odmítl větu o životní runě a i opravenou větu Nauthiz.
3. **Třetí osoba** u runy dne šetří islandštinu (jedna varianta místo tří rodů). U single čtení ale ve v2 nesla most k člověku; čekáme na ownera.
4. **Světlo je u Kenaz kánon** („světlo, které něco odhalí“), vadí jen světlo všude. Odlišit od Sowilo směrovaným světlem ve tmě.
5. **Kulisa se nesmí opakovat:** tři ze čtyř vět Kenaz v lávě se slejí a zabijí rozmanitost i test 4M3.
6. **Historie a runové básně jsou jen zdroj nápadů**, ne podmínka. Rozhoduje ownerův popis runy a jeho slovo.
7. **Fakta o přírodě a islandštinu od modelu nebrat bez kontroly** (obsidián, magma tavící stěny, fumaroly — zatím jen tvrzení).

**Co je potřeba od Gemini (pro úpravu kostry):**
1. **Sféry pro pět run různé povahy:** Kenaz (bez vředu), Isa, Wunjo, Nauthiz, Ansuz. U každé sféry: krátký název (1–2 slova), jedna věta
   mechaniky, **čím se liší od nejbližší jiné runy**. Opřít o ownerovy popisy run (owner je přiloží).
2. **Runa dne Kenaz, Land:** jedna věta na sféru, obraz i význam v jedné větě, třetí osoba, 12–16 slov, každá v jiné kulise (ne dvakrát láva).
   Jen anglicky; islandštinu napíšeme a ověříme my.
3. **Pravidla psaní variant** tak, aby 3–5 variant téže sféry nebylo šablonou — konkrétně, ne obecně.
4. **Ukázka sfér v Kolekci run** (jak by vypadala stránka jedné runy).
5. Kde v této kostře vidíš **rozpor nebo díru**.

**Formát odpovědi:** česky, číslovaně podle oddílu 9 (např. „9.2: …“); u tvrzení o přírodě nebo runách napiš, odkud to víš, nebo „bez zdroje“.

## 10. Vztah ke kostře v2
Kostra v2 (`docs/kostra/`) je napojená na produkční kód; V4 v kódu není, proto **zůstávají oddělené**. V4 si z v2 bere jen odkazem: jádro,
kalibrovaného soudce tvrzení (4M2) a slova se známým účinkem (4M1 od 2026-11-28 nový soudce, viz oddíl 7). Až V4 půjde do produkce, stane se z ní nová verze kostry.

## 11. Čtení V4 a model (lab, 2026-11-27)
> **2026-11-28:** owner (bod 2.23) — píšeme jen obraz, ostatní věty vznikají ze vstupů. Tabulka níž (pevné věty 2 a 4 podle Gemini) tím
> neplatí jako cíl; srovnání po větách a vrstvách zadání s návrhy: [v2-v4-rozbor.md](podklady/v2-v4-rozbor.md) oddíly 2–4.

**Podoba čtení V4 se nestaví z vět v2** (owner 2026-11-27 k prvnímu návrhu tohoto oddílu: *„tím neděláš V4, ale v2“*). Výchozí ukázky jsou
v rozhovoru s Gemini ([konzultace/zdroj-gemini-architektura.txt](konzultace/zdroj-gemini-architektura.txt), Kenaz Craft & Shaping, Heavy ×
Restless): **pevný obraz sféry o čtyřech větách** — scéna · mechanika runy · třecí bod · dozvuk; emoce u Gemini mění jemně věty 1 a 3,
věty 2 a 4 drží. Owner 2026-11-27 jde dál: **každá věta má mít vstup, který ji mírně pozmění** (bod 2.20).

| věta (Gemini) | co drží | vstup, který ji mírně pozmění | stav |
|---|---|---|---|
| 1 scéna | obraz z knihovny sféry | ❓ emoce, nebo vstup do scény (los) | ❓ |
| 2 mechanika runy | sféra | ❓ | ❓ |
| 3 třecí bod | sféra | emoce (u Gemini) | 🔶 |
| 4 dozvuk | sféra | ❓ tvar konce podle emoce (jako hledání ve v2, bod 2.21) | 🔶 |

Zábrany modelu z v2 zůstávají ✅ (owner 2026-11-27): jádro J1–J7, NO COLD READING, slova se známým účinkem S01–S15 (`docs/kostra/KOSTRA.md`).
Jak model ve v2 pracuje se vstupy: [docs/eval/2026-11-27-jak-model-pracuje/pro-gpt-gemini.md](../2026-11-27-jak-model-pracuje/pro-gpt-gemini.md).

**Co z měření v2 platí o chování modelu** (hranice: sol, EN):
- Model bere vstup doslova (obraz z banky ve 2/3 čtení aspoň tři slova za sebou) → **obraz v knihovně musí být napsaný tak, jak má zaznít**;
  model ho rozvine o 5–7 vlastních slov, hlavně podle úhlu.
- Co v zadání stojí jako slovo, model vysloví (S08, S12). V P10 dostal pocit jako slovo a **pojmenoval ho ve 4/4 čteních** (n = 4) → emoci
  modelu nepojmenovávat; skrytý text za volbou (bod 2.21) musí být napsaný tak, aby nevadil ani doslova, a mít víc znění na los (jinak
  formule ve stejném místě, S15). Neověřeno pro V4.