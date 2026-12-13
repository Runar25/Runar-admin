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
2. **Mechanismus runy jednou větou se slovesem:** co se v té stránce runy stane a mezi kým. Výchozím zdrojem je ownerův popis runy
   (`RUNAR_POPISY_RUN.md` — výchozí, ne jediný; kostra V4 H61); obraz ale není přepis jedné jeho věty do krajiny.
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
   (nástroj `docs/eval/2026-09-26-obrazy/brana_build.py` + `brana_vyhodnot.py`). Od 2026-12-03 rozhoduje (a) a posouzení podle bodu 5.11;
   (b) se zapíše jen jako údaj — záměna s jinou runou není vada (DECISIONS 2026-11-28 (1)) a jako brána táhla obrazy k symbolu runy.
5. **Islandsky:** psáno islandsky od začátku a ověřeno nástroji (`CLAUDE.md` §2).
6. **Zkouška čtením:** jedno čtení produkčním modelem s tím obrazem (volání API jen s ownerovým ano, §30) — owner 2026-11-04:
   „pokud to nebude dobré, tak nejsou dobré ani obrazy“.
7. **Stránka runy** (jde do zadání jako „focus on“) se zapíše až podle toho, co obraz dělá.
8. **Slepé čtení každé věty, ne jen obrazu** (2026-12-11, owner: „hvízdání v rukou je samozřejmě totální nesmysl. Jak to, že si to po sobě nekontroluješ?“). Platí pro všechny čtyři věty čtení, Zrcadlo i
   Lucernu, pro texty labu i převzaté od Gemini nebo GPT, a pro každou ukázku, která jde ownerovi. Čte nový podagent bez souborů, který neví, kdo text psal ani co se změnilo. Dvě zkoušky:
   **kamera** (děj): co natočí kamera a mikrofon · je něco tam, kde být nemůže (zvuk v rukou) · dá se na otázku odpovědět z té scény;
   **protipříklad** (věta o lidech): platí to i pro toho, kdo pečuje o umírajícího nebo přišel o práci · koho to uhodí · není to skrytá rada;
   **druhé čtení** (2026-12-13, owner k *„…kdy ruce nedrží nic. Co je v ní slyšet?“*: *„co má jít slyšet v rukách? pořád ten stejný problém“*): ke každému zájmenu, na co ukazuje, a jestli se při rychlém čtení
   nevztáhne k bližšímu slovu (čtenář četl „ní“ jako chvíli, owner jako ruce — platí, jak to přečte owner) · nemíchá věta dva smysly (ruce a sluch) · **říká něco?** Opatrná věta, která nikoho nezraní, ale nic neřekne, je taky vada (Gemini ke Zrcadlu *„něco někdo zachytí včas“*).
   Když vada čtenáři proklouzne, rozšíří se pokyn o to, na co se nezeptal: věta s rukama prošla, protože druhé čtení v pokynu nebylo.
   **Píše se a čte anglicky** (owner 2026-12-13: *„proč to děláš na češtinu, když to má být EN, a až to bude fungovat na EN, tak IS? Všechna pravidla atd. mají být na EN“*). Text se napíše anglicky a čtenář posuzuje anglické znění, které uvidí uživatel; česky je jen překlad pro ownera. Zkouška české věty za anglickou neplatí: dvojznačnosti se mezi jazyky liší (české „v ní“ se dá číst jako „v rukou“, anglické „in it“ k rukám nevede). Islandština až potom, psaná islandsky od začátku (bod 5).
   Po každé změně slova znovu — proto autor nekontroluje sám sebe: hledá, co změnil, ne co věta říká. Čtenáři se v drobnostech rozcházejí; rozhoduje nesmysl, nepravda a zranění, ne styl.
   Věty děje v appce hlídá stroj (`scripts/verify_obrazy_navrh.js`, záznam s otiskem znění v `docs/eval/2026-11-26-v4-sfery/knihovna/vety-zkouska.json`).

## 4. Kdo rozhoduje
Že je runa v obraze poznat, neznamená, že je obraz dobrý — o tom rozhoduje owner. Co z oddílu 3 doloženo není, se ownerovi ukáže
jako nedoložené, ne jako hotové.

## 5. Obraz z funkčních vrstev (V4, od 2026-12-02)
Jak obraz vzniká (síly runy → sféra → slova → jeviště → obraz), pojmy a návod krok za krokem bydlí jen v
[`docs/eval/2026-11-26-v4-sfery/system-obrazu.md`](eval/2026-11-26-v4-sfery/system-obrazu.md). Tady jsou pravidla pro samotnou větu obrazu —
každé s tím, co znamená a proč platí. Nové pravidlo z tvorby přibude sem a do stroje (bod 6). Ownerova slova doslova: kostra V4, historie.
1. **Každé slovo nese význam.** Prvek scény je síla runy (vrstva) s významem v lidském životě; slovo, které nenese žádnou sílu ani místo děje,
   je omáčka a jde pryč. Proč: model dostane obraz, ve kterém nic není navíc, a nemá co rozvádět do šířky (owner 2026-12-02). Úhel pohledu
   (zblízka, z dálky) do obrazu nepatří — ten dodá úhel ve čtení.
2. **Délka: nejvýš 16 slov, kolem 10 orientačně** (owner 2026-12-05, DECISIONS 2026-12-05 (12) a oprava (13): *„spodní hranice není … může
   to být klidně míň. ale musí to splňovat kritéria pro tvorbu obrazu“*). Proč: nad 16 je to příběh, který model převypráví a čtenář
   nepobere naráz; krátký obraz projde, když nese děj sféry a ostatní kritéria tohoto oddílu (`RUNAR_DESIGN.md` „Délka a tvar obrazu“).
3. **Scénu si člověk představí hned, bez vysvětlování.** Je to podmínka pro každý obraz, ne ozdoba — co si čtenář nepředstaví, to ho nezasáhne
   (owner 2026-12-02).
4. **Jeden obraz nese jednu sféru.** Má-li runa víc stránek, vznikne víc obrazů; jeden přecpaný obraz se čte jako seznam (owner 2026-12-02).
5. **Seeker (kdo v obraze stojí za čtenáře):** v ději, pozorovatel, nebo jen čtenář — vždy člověk. Proč: úhel jednou udělal ze čtenáře psa —
   u každého obrazu se proto určí, jestli v něm čtenář může být, nebo se jen dívá (owner 2026-12-02).
6. **Vynucuje stroj:** návrh obrazu žije v `docs/eval/**/obrazy-navrh.json` a `scripts/verify_obrazy_navrh.js` ho bez splněných pravidel
   nepustí do commitu (výčet v system-obrazu.md oddíl 4).
7. **Lidský význam:** síly a sféry runy se berou z ownerova popisu runy (citace); cesty runy (`docs/eval/2026-11-23-kostra-cteni/cesty-25-run.md`),
   moderní významy (`docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md`) a katalog situací od Gemini
   (`docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-katalog-situaci.md`) jsou nápady, které se proti popisu ověří. Lidských
   situací je mnohem víc než ve zdrojích — zdroje jsou výchozí bod, ne seznam (owner 2026-12-02). Popis je výchozí zdroj, ne jediný (kostra V4 H61).
   (Do 2026-12-03 tu stál starší postup přes „role“ — nahradil ho systém se silami runy.)
8. **Pět domén, moderní technika zatím ne:** hmota obrazu z Land · Craft · Hearth · Wayfaring · Body (tělo postavy, ne čtenáře). Telefon,
   auto, kancelář, plast, výpadek proudu zatím ne — owner je vyřadil a vrátí později (DECISIONS 2026-12-02 (5)). Dnešní doba (bod 2.4)
   znamená situaci, kterou člověk zná, ne moderní kulisu; věci známé odjakživa (zrcadlo, svíčka, hrnek) moderní technika nejsou.
9. **Atmosféra je to, co člověk ve scéně prožívá** (dva lidé u ohně na pláži), ne náladové přídavné jméno. Musí vyjít z obrazu samotného, ne
   z pokynu modelu, a atmosférické slovo nese sílu jako každé jiné (bod 1). Nemusí být v každém obrazu; zkouší se (Kenaz P22: obyčejný ×
   atmosférický obraz vedle sebe). Podnět: `docs/eval/2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-atmosfera.md`.
10. **Napřed síly a sféra, pak obraz** (owner 2026-12-03). Obraz se skládá na sféru, která už je zapsaná; vznikne-li obraz dřív, zpětně se mu
   přiřadí síly a sféra a co žádnou nenese, jde pryč. Proč: 2026-12-02 vzniklo 16 obrazů opravou banky a „sféra“ se k nim dopsala z hotové věty
   — každá jiná, žádný systém. Do večera 2026-12-03 tu navíc stála záměna pojmů (vrstva = sféra), rozbor P1 v system-obrazu.md. Starý obraz
   banky se nepřepisuje — buď síly a sféru nese, jak je, nebo vznikne nový.
11. **Soudce runu zná, nehádá ji** (DECISIONS 2026-11-28 (1)). Hádání runy z 25 jednořádků táhlo obrazy k symbolu (Hagalaz 3/3 kroupy). Bránou
   je posouzení: nese sféru, nese význam podle popisu runy, je věrohodný podle zkušenosti člověka (ne předpisů — kostra V4 H63), jak obstojí proti ownerovým pochváleným i odmítnutým
   obrazům (`docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json`, `knihovna/stare/`).
