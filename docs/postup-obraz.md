# Postup: jak vzniká obraz do banky (jedno místo, kde stojí pořadí kroků)

Vlastní: **pořadí kroků a zkoušek** při psaní nebo přepisu obrazu pro `RUNE_IMAGES`. Pravidla sama vlastní `RUNAR_DESIGN.md`
(„Obraz — dvě síta“, „Typ obrazu“, „Délka a tvar obrazu“, „Obraz od modelu“) — tady se neopisují, jen se na ně ve správný okamžik ukáže.
*Changelog: 2026-11-14 založeno (CODE-read). Owner: „proč je teda tvoříme špatně? jak je máme tvořit lépe?“, „jde to udělat ještě
lépe?“, k jednomu souboru s postupem a strojovou kontrolou „15. ok“. Důvod: pravidla ležela na pěti místech a při psaní obrazu je
nikdo neměl před sebou; rozbor příčin → `docs/eval/2026-11-09-v2-vyklad-z-v3/audit-deje/pruchod-code-read.md` oddíl 4 a 7.*

## 1. Než obraz napíšu
1. **Co už owner o obrazech té runy řekl** — `node scripts/utils/uz_vime.js <runa> obraz` a
   `docs/eval/2026-10-23-v3-charakter/krok43-obrazy-dnesni-doba.md` oddíl 1 (co chválil, co odmítl a proč); **všechny pochválené obrazy na jednom
   místě:** `docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json` (od 2026-12-03, s druhem a ověřenou citací). Pochválený obraz se
   nepřepisuje, odmítnutý se nevrací.
2. **Mechanismus runy jednou větou se slovesem:** co se v té stránce runy stane a mezi kým. Zdrojem je ownerův popis runy
   (`RUNAR_POPISY_RUN.md`); obraz ale není přepis jedné jeho věty do krajiny.
3. **Podoba podle významu runy** (owner 2026-11-14: „záleží podle významu runy. ne vždy to snad musí být věc?“): koná člověk, zvíře,
   věc nebo živel — ten, na kom je mechanismus z bodu 2 vidět. `RUNAR_DESIGN.md` „Typ obrazu“ říká, která podoba sedí které stránce.
   Dvě podoby, které owner chválí: situace, kterou zažil skoro každý · fyzický zákon, který JE tím významem („most stojí, jen když ho
   nesou oba břehy“ — owner: „moc dobrý, pokud se hodí na runu“).

## 2. Když obraz píšu
1. Jedna scéna, jeden děj, přítomnost; kolem 12 slov (`RUNAR_DESIGN.md` „Délka a tvar obrazu“).
2. **Ten, kdo v obraze koná, dělá to, co runa znamená.** U Isy je tím dějem zastavení; u run o dvou stranách (Gebo, Ehwaz) konají obě.
3. Druhá půlka věty smí ukázat, co v záběru není („…a nikdo ho nežádal“).
4. Dnešní doba a věrohodnost: nic, co si dnešní člověk neumí představit (owner o krávě prodané na podzim: „skoro žádný člověk si
   takovou věc nedokáže představit … a hlavně to vůbec není zajímavý obraz“).
   **Podstata (owner 2026-11-15): vadí ČINNOST, ne věc.** „Kráva je přece v pořádku. Ale proč ji dáváš do obrazu, že ji někdo
   prodává na trhu?“ — ptej se, jestli čtenář tu situaci zná ze svého běžného života, ne jestli je slovo moderní. Runu obraz nést
   může a čtenáři přitom nic neříká; to je vada, i když projde slepou kontrolou runy.
   **Opakovaně odmítnutý vzor: „půjčím sousedovi a po čase se něco vrátí“** (owner 2026-11-15: „tyhle obrazy kritizuju pořád, ale
   jelikož sedí na runu, tak se stále objevují“). Místo něj situace, která se v běžném životě opravdu děje — jeho příklad: na
   společnou večeři přinesu talíř něčeho a odcházím s něčím jiným; překvapení smí zůstat.
5. **Osoba si místo v obraze musí zasloužit** (`RUNAR_DECISIONS.md` 2026-11-14 (6)); žádné tvrzení o čtenářově minulosti ani rodině.
6. Dvě síta (`RUNAR_DESIGN.md` „Obraz — dvě síta“).
7. **Obraz říká Rúnar** (owner 2026-11-16: „všechny věty by měly být jak od Rúnara“). Klidně, bez pojmenování emoce a bez
   tvrzení, jaký čtenář je — k větě „You have typed the angry reply…“: „jak moc je potřeba být přímý a přirovnávat to k tomu, když je
   člověk angry? nejde to říct jinak a přitom zachovat dramatičnost a význam?“ Napětí nese děj (odpověď napsaná jedním dechem, palec
   nad odesláním), ne přídavné jméno. Hlas: `RUNAR_DESIGN.md` „Hlas a styl“.
8. **Při krácení se škrtá vysvětlování, ne příčina ani důsledek** (rozbor GPT 2026-11-16, kolo 2: Jera bez „after months of practice“
   šla k Laguz; výtah bez „budova běží dál“ ztratil Isu). Délka kolem 12 slov není cíl sama o sobě; ownerem chválené obrazy mají 11–16.

## 3. Zkoušky, než obraz uvidí owner
1. **Stroj:** `python -X utf8 docs/eval/2026-09-26-obrazy/kontrola_tvaru.py <soubor>` — červená se přepíše; žluté body stroj neposoudí
   a zodpoví je ten, kdo obraz psal, písemně.
2. **Škrtací zkouška:** vyškrtnout přívlastky a okolnosti. Co zbude (kdo + sloveso), musí být mechanismus z 1.2.
   Vzor vady: „The windless snowfall … covers everything“ → „sníh zakrývá všechno“ není nehybnost.
3. **Zkouška opakem:** dá-li se runové slovo vyměnit za opačné a děj se nezmění, runu nese to slovo, ne děj.
4. **Slepá kontrola ve dvou krocích** (soudci tady, bez volání API; ⚠️ krok (b) od 2026-12-03 jen jako údaj, ne brána — bod 5.11): (a) soudce vidí jen obraz, žádné runy, a napíše, kdo koná a co se
   stane; ta věta se porovná s 1.2. (b) Jiný soudce vybírá runu z 25 jednovětých mechanismů — ne z popisů, ze kterých obraz vznikl
   (nástroj `docs/eval/2026-09-26-obrazy/brana_build.py` + `brana_vyhodnot.py`). Projde jen obojí.
5. **Islandsky:** psáno islandsky od začátku a ověřeno nástroji (`CLAUDE.md` §2).
6. **Zkouška čtením:** jedno čtení produkčním modelem s tím obrazem (volání API jen s ownerovým ano, §30) — owner 2026-11-04:
   „pokud to nebude dobré, tak nejsou dobré ani obrazy“.
7. **Stránka runy** (jde do zadání jako „focus on“) se zapíše až podle toho, co obraz dělá.

## 4. Kdo rozhoduje
Že je runa v obraze poznat, neznamená, že je obraz dobrý — o tom rozhoduje owner. Co z oddílu 3 doloženo není, se ownerovi ukáže
jako nedoložené, ne jako hotové.

## 5. Obraz z funkčních vrstev (směr ownera 2026-12-02, roste s tvorbou)
Owner: *„zkusíme, jak to bude fungovat, pokud vše v obraze bude mít svůj význam“* · *„tahle pravidla budou přibývat tím, jak budeme
tvořit či upravovat obrazy a přicházet na ně“*. Metodika od Gemini doslova: `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md`
(směr, ne pravidlo; zkouší se v P22/P23). Co z ní a z ownerových slov platí pro psaní obrazu:
1. **Každé slovo má zasloužené místo:** prvek scény = vrstva s významem v člověku (z ownerova popisu runy, ne ze slov Gemini). Co význam
   nemá, jde pryč. Úhel pohledu (blízko, daleko, z dálky) do obrazu nepatří — dodá ho úhel.
2. **Délka podle potřeby:** 1. věta smí mít i 6 slov, *„pokud je to, co potřebuje“* (owner); horní mez 16.
3. **Scéna, kterou si člověk snadno představí** — *„tohle není fráze, ale úkol, takhle musí vypadat každý obraz“* (owner).
4. **Jednoduše:** víc obrazů s různými vrstvami, ne jeden přecpaný (owner k riziku seznamu).
5. **Seeker:** v ději · pozorovatel · jen čtenář — nikdy semínko, kůň, pes (owner).
6. **Vynucuje stroj:** návrh obrazu žije v `docs/eval/**/obrazy-navrh.json` a `scripts/verify_obrazy_navrh.js` ho bez délky, osoby se
   zdůvodněním, významu každého slova, seekera, sféry, škrtací zkoušky a ověřené islandštiny nepustí do commitu (pre-commit).
   Nové pravidlo z tvorby → sem a do té kontroly.
7. **Pořadí tvorby — lidský význam napřed, obraz až potom** (owner 2026-12-02, z Gemini: `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-lidsky-vyznam-napred.md`):
   (1) lidská situace obyčejnou řečí, 1–2 věty, děj se stínem (co se stane, když je toho moc, málo, nebo ve špatnou chvíli), bez
   terapeutického slovníku; (2) rozložit ji na 3–4 role; (3) teprve teď hmota (Land / Craft) se stejnými rolemi a vztahy; (4) mapovací klíč
   a obraz, kde každé slovo nese jednu roli. Zdroje lidského významu v tomhle pořadí: ownerův popis runy (`RUNAR_POPISY_RUN.md`) → cesty
   runy (`docs/eval/2026-11-23-kostra-cteni/cesty-25-run.md`) → moderní významy (`docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md`, jen směr).
   Každá sféra téže runy míří na jiný lidský úhel. **Zdroje jsou výchozí bod, ne seznam** (owner 2026-12-02: *„nechci, aby došlo k omylu — lidských situací je mnohem víc, než co je tu popsáno“*); katalog lidských situací od Gemini jako inspirace:
   `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-katalog-situaci.md` (jeho přiřazení k runám je návrh, ne kánon).
8. **Domény a doba** (owner 2026-12-02, RUNAR_DECISIONS.md 2026-12-02 (5)): hmota obrazu z pěti domén — Land · Craft · Hearth · Wayfaring · Body (tělo postavy, ne čtenáře). **Moderní technika zatím ne** (telefon, auto, kancelář, plast, výpadek proudu…); bod 2.4 „dnešní doba“ platí jako „scéna, kterou člověk zná“, ne jako moderní kulisa. Hlídá `scripts/verify_obrazy_navrh.js`.
9. **Atmosféra = lidský prožitek** (owner 2026-12-02): *„atmosféra je myšlena jako lidský prožitek … to, když dva lidi sedí u ohně na pláži, je ta atmosféra“*. Vychází z obrazu, ne z pokynu modelu — *„atmosféra má spíš vycházet z obrazu“*; nemusí být za každých okolností a bude se testovat (první: Kenaz S1–S3 obyčejný × atmosférický obraz vedle sebe, P22). Atmosférické slovo musí mít význam jako každé jiné (bod 1). Běžné věci, které člověk zná odjakživa (zrcadlo, svíčka, hrnek), nejsou „moderní technika“ (bod 8). Podnět: `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-atmosfera.md`.
10. **Vrstva se píše a ukládá DŘÍV než obraz** (owner 2026-12-03: *„v zásadě stále nechápeš, jak se má tvořit obraz a proč jsem tě navedl
   na to, že se má jako první udělat vrstva a pak na ni skládat obraz“*). Chyba, kterou to zastavuje: 2026-12-02 vzniklo 16 návrhů
   (Raidho, Gebo, Hagalaz, Isa) opravou obrazů banky a „sféra“ se k nim dopsala zpětně z hotové věty — 16 obrazů, 16 různých „sfér“.
   ⛔ **2026-12-03 opraveno:** tenhle bod do večera nazýval „vrstvou“ sféru (záměna pojmů, rozbor P1). Platí systém
   [`docs/eval/2026-11-26-v4-sfery/system-obrazu.md`](eval/2026-11-26-v4-sfery/system-obrazu.md): **vrstva** = síla nebo prvek runy
   s lidským významem (bod 1), společná pro celou runu, s víc fyzickými podobami; **sféra** = děj mezi vrstvami (owner 2026-12-02: *„sféry,
   které jsou interakce mezi vrstvami“*); **slovo** = podoba vrstvy ve scéně; **jeviště** = zážitek, který zná skoro každý, z pěti domén (bod 8; ownerovy vzory jsou měřítko síly); obraz = jeviště + slova
   + děj sféry. Owner 2026-12-03: *„pokud máme sféru, víme, co by měla dělat, a hledáme pro ni slova. Pokud máme slova, můžeme vymyslet obraz
   … klidně to dělej obráceně, ale najdi systém“*. Data `docs/eval/2026-11-26-v4-sfery/knihovna/sfery-vrstvy.json`; vynucuje
   `scripts/verify_obrazy_navrh.js` (slovo bez vrstvy, sféra bez děje mezi vrstvami, jeviště mimo seznam, míle, runa se symbolem ve všech
   obrazech = FAIL). Starý obraz banky se nepřepisuje — buď vrstvy a sféru nese, jak je, nebo vznikne nový.
11. **Soudce runu ZNÁ, nehádá ji** (DECISIONS 2026-11-28 (1)). Hádání runy z 25 jednořádků táhlo obrazy k symbolu (Hagalaz 3/3 kroupy) —
   bránou je posouzení: nese sféru, nese význam podle ownerova popisu, pravda na Islandu, ownerovy silné i odmítnuté vzory jako stupnice.
