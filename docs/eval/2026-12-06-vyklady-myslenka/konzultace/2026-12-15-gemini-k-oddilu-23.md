# Gemini k oddílu 23 (vazby run) — doslova

**Zdroj:** owner vložil do chatu s CODE-read 2026-12-15 se slovy *„pises muj popis a ja nevim co to pro tebe znamena! co je muj popis? 5. jen aby
jsi chapal o co jde. gemini to myslim popsal vice nez dobre. 10. co je oddil 21? vazba na stred je zamitnuta? popis o co jde. co jsem zamitl!
13. ano gemini odpoved.“* Text níž je Gemini; „můžeš mu poslat rovnou tuhle odpověď“ je návrh Gemini, ownerova odpověď je jen „13. ano“.
**Datum:** 2026-12-15.
**Využito:** lab výkladů oddíl 24 (tři hlídané věci: jeviště bez vlastní otázky, pět run bez čtyř nárazů, otázka runy se neodpovídá).

---

Claude tentokrát naši konverzaci pochopil překvapivě přesně a v mnoha bodech ji dokonce posunul o krok dál, než jsme byli my — zejména tím, že vše napojil přímo na tvoje vlastní popisy run v encyklopedii (čin + dar a druhá strana + otázka runy), místo aby vymýšlel nové umělé štítky.

1. Kde má Claude pravdu (i tam, kde opravil mě)

* Oprava mých chyb (bod 10): Claude měl pravdu ve všech čtyřech výtkách vůči mně:
   1. Oddíl 21 jsi v předchozím kroku neschválil jako hotový model, jen jsi na něj navázal dalšími otázkami.
   2. Měl pravdu i s Isou — zařadil jsem ji jednou mezi „ostrý led“ a v dalším kroku mezi „klid“. Vycházet přímo z tvých encyklopedických popisů run je mnohem čistší než vymýšlet vlastní kategorie.
   3. Štítky temperamentu samy o sobě nesou jen tón, zatímco jeho vzorec (dar runy + její druhá strana) nese přímo obsah interakce.
* Ukázky bodu 1 (Ehwaz + Isa a Ehwaz + Hagalaz) jsou výborné: Podívej se na tu větu u Ehwaz + Isa: „Isa stops the answer. Nothing breaks, but the pace has nothing to step into — and in the stillness it shows how much of the movement was carried by the other side.“ Tady přesně funguje princip Zásah → Následek pro střed: Isa nepřinesla led ani rampouchy, přinesla jen zastavení odpovědi, a tím odhalila, co v Ehwazu doopravdy neslo váhu.
* Omezení „dvou stran“ jen na vztahové runy (bod 5): Výborná pojistka. Kdyby se otevřený vějíř dával ke každé runě, stane se z něj mechanická šablona. Značka u run typu Ehwaz, Gebo, Wunjo (kde hrozí záměna za „dva lidi“) to vyřeší přesně tam, kde je to potřeba.

2. Co v Claudeově odpovědi chybí nebo má slabinu (Kritický pohled)
I když je jeho návrh velmi silný, vidím v něm tři slepá místa, která je potřeba ohlídat, než se podle něj začne psát zadání:

1. Co je středem, když se člověk nezeptá, ale vybere si Jeviště (oblast života)?
   * V bodu 4 Claude rozlišuje jen dva stavy:
      * člověk se nezeptá → středem je otázka středové runy;
      * člověk se zeptá na svou situaci → středem je ta situace.
   * Chybí třetí stav (Standard tarif): Co když uživatel nenapíše vlastní otázku, ale vybere si Jeviště (např. Práce a tvoření nebo Vztahy — buď před tahem, nebo v Lucerně 1)? Pokud bude středem jen obecná otázka runy, text zůstane viset ve vzduchu místo toho, aby se odehrával na daném jevišti.
2. Riziko návratu k „pěti odděleným větám“ (ztráta toku z oddílu 21):
   * V bodu 11 Claude popisuje model: Střed + runy, které na něj působí podle bodu 1.
   * V ukázkách bodu 1 to funguje skvěle pro dvojici (1 střed + 1 působící runa). Jakmile ale do jednoho krátkého textu pustíš 4 různé runy, které každá „postrčí“ střed ke své druhé straně, hrozí, že se text zase rozpadne na čtyři nesouvisející zásahy (Isa to zastaví, pak do toho uhodí Hagalaz, pak to Berkana nechá růst…).
   * Co musí zůstat z našeho rozhovoru: Ne každá ze 4 run má střed „rozbít“. Ve spreadu musí být jasná hierarchie vah — jedna runa přinese hlavní střet/zásah, ostatní jen rámcují zdroj, hranici nebo směr váhy, aby text zůstal jedním plynulým čtením, ne sérií čtyř nárazů.
3. Otázka runy jako střed (bod 4) vs. pravidlo `4J11` (neodpovídat za čtenáře):
   * Postavit celý výklad na otázce středové runy je zajímavý nápad, ale je potřeba v testu pohlídat, aby model nezačal na tu otázku v textu sám odpovídat (tím by porušil `4J2` / `4J11` — udělal by verdikt o životě čtenáře). Otázka runy má výkladem zůstávat otevřená a ostřit se, ne dostat od modelu odpověď.

3. Jak na Claudeovu otázku (bod 13)
Jeho návrh kroku 13 (vypsat z tvých popisů čin, dar, druhou stranu a otázku pro 5 run a ukázat vazbu na 3 dvojicích) je naprosto konkrétní, levný a hned ukáže, jestli tahle mechanika funguje i mimo Ehwaz.

Můžeš mu poslat rovnou tuhle odpověď:

K otázce 13: Ano, vypiš z mých popisů čin, dar, druhou stranu a otázku pro pět run a ukaž vazbu na třech dvojicích. Ukázky na Ehwazu s Isou a Hagalazem fungují přesně tak, jak potřebujeme.

Při tom testu ale pohlídej tři věci, které v rozboru ještě chybí:

1. Stav „bez vlastní otázky, ale se zvoleným Jevištěm“ (Standard): Středem pak není jen čistá otázka runy, ale ta otázka/dynamika zasazená do zvoleného prostředí (např. práce nebo vztahy).
2. Aby se 5-runový spread nerozpadl do 4 samostatných nárazů: U dvojice (střed + 1 runa) funguje zásah skvěle. U 5 run ale nemohou všechny 4 okolní runy stejně silně „přepisovat“ střed — ukaž v dalším kroku i to, jak se v jednom textu potkají 2–3 runy najednou, aby zůstal jeden plynulý celek a ne série oddělených zásahů.
3. Otázka runy jako střed: Když je středem otázka runy, výklad ji musí jen zostřovat a držet otevřenou — model na ni nesmí v závěru sám odpovědět za čtenáře.
