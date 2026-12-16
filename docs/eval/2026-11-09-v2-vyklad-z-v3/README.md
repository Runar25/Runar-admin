# Lab: výklad run z V3 do v2 (CODE-read, od 2026-11-09)
**Stav labu:** uzavřeno 2026-12-16 (přestavba kostry: bez práce od 2026-11-25). Co z něj platí, je v kartách `kostra/` a `docs/eval/2026-11-26-v4-sfery/kostra-v4/`; tenhle lab je historie a podklad.

Owner 2026-11-09: *„implementovat do v2 to, co jsme se snažili dostat do V3. Což bylo shadow rune, co jsme měli dál, co nemá v2, ale mělo mít V3,
výslovně co se týče výkladu run.“* Rozhodnutí → `RUNAR_DECISIONS.md` 2026-11-09 (1). V3 je k ledu → [../2026-10-23-v3-charakter/v3-k-ledu.md](../2026-10-23-v3-charakter/v3-k-ledu.md).
**Tenhle soubor vlastní jen jednu věc:** co z výkladu run ve V3 ve v2 chybí, v jakém pořadí se to zkouší a výsledky zkoušek. Pokyny vlastní
`../2026-10-23-v3-charakter/zadani-v3.md` (čísla bodů A–G odkazují tam), kód v2 vlastní `v2/`. Postup: lab měří tady na produkční cestě
(sol, buildery v2), do produkce to po jednom převádí CODE-tune (lanes v CLAUDE.md).

## 1. Co ve výkladu run V3 měla a v2 nemá
| # | věc | pokyn (zadani-v3) | ve v2 dnes | co je potřeba |
|---|---|---|---|---|
| 1 | **druhá strana významu**: stín u světlé runy, světlo u těžké, bez nálepky | A4, F45, G55; krok 40 verdikt („pravidlo sedí“) | nic. Těžké runy (`HEAVY_RUNES`) jen konec „without comfort“. Mrtvý pool `READING_ASPECTS` v `v2/runar-utils.js` má položku „shadow — the cost beneath the gift“, nikdy nezapojenou (komentář: nevracet bez rozhodnutí) | řádek vstupu v `RP_SINGLE` (+ data na runu); světlo pro těžké runy data nemá |
| 2 | **moderní významy** jako zdroj | B9–B11 | „focus on: <aspekt>“ ze sloupce obrazu (`RUNE_IMAGES`), jinak 3 klíče z `RUNES[].k` | mapa aspekt → moderní význam a stín na 25 run; tabulka GPT je neověřená (F32) |
| 3 | **otázka na konci z významu, v každém čtení** (zrcadlení) | A3, F36, owner 10-28 | los konce 5 tvarů (`ENDING_OPEN`/`HEAVY`), otázka jen 1 z 5; most „may be X“ nese v Asku pojistku | změna konce = velká změna v2 → napřed test, rozhodne owner |
| 4 | **oblast vybere úhel významu**, ne vlastní větu | G52, krok 36 | věta oblasti „land on {podoba}“ + výběr obrazu podle oblasti | data úhlů se značkami oblastí (na bod 2) |
| 5 | **suchý humor občas** (ne Healing, ne těžká runa, ne na účet čtenáře) | F45, krok 38 verdikt | nic | jedna losovaná věta |
| 6 | **fáze runy** (nástup, vrchol, přechod, odpor) | F34, G51 (rozhodne test) | nic | test, znění nové |
| — | už ve v2: význam řečený jasně pro cizince (A2), jeden pohled na čtení losem (F43) | | `ESSENCE_FRAMES_SOL` + los slovesa; aspekt losem | nic |

## 2. Pořadí zkoušek (jedna změna na test, ownerova metoda 2026-11-05)
Základ = produkční prompt v2 single EN na solu (`scripts/utils/gen_batch.js`, produkční buildery), pevné losy, 10 čtení na rameno, víc run
(F44: závěr nikdy z jedné runy). Měří se: zda se věc ve čtení objeví, nálepka, délka, pojistka (`scripts/utils/pojistka.js`), tvrzení o čtenáři,
opis vstupu; texty čte owner. API jen s ownerovým ano (§30).
1. Druhá strana (bod 1) — nejmenší zásah, jen vstup; v GPT testu 1 přišla sama uvnitř scény 10/10.
2. Humor (bod 5).
3. Otázka na konci (bod 3).
4. Moderní význam (bod 2) — až s daty.
5. Oblast → úhel (bod 4) — na datech z 4.
6. Fáze (bod 6).
Islandština každého kusu až po EN, nástroji z CLAUDE.md §2.

## 3. Výsledky
Prompt = produkční `buildReadingPrompt` + `_promptKonec` (single EN, bez oblasti, hledání, jména a otázky, účet bez ✦) + `buildSysPrompt`; jeden řádek navíc.
Sol jako `callSol` (gpt-6-sol, reasoning none, explicit cache). Stejné semínko losů v porovnávaných čteních. Skripty a JSON s celým promptem ve scratchpadu session.

### 3.1 Druhá strana — Fehu, 3 + 3 (owner 2026-11-09 „6. ok“), 6 volání
Řádek za esencí: „WHERE THIS MEANING GOES WRONG: loss, hoarding, greed, resources handled badly.“
1. Druhá strana se objevila 3/3, bez nálepky, pokaždé jinými slovy. Produkce bez řádku ji nemá ani jednou.
2. Kam padla: do věty 3 nebo do konce; ze čtení ubyla věta o krok dál ve scéně (v produkci „each needs pasture through winter“, „still needs pasture“).
3. Délka a počet vět beze změny: 4 věty, 59–69 slov produkce × 61–62 s řádkem (obě nad 58).

- **1077 produkce:** At the mountain’s edge, your flock comes down to the grass below, larger than it was in spring, with a young lamb keeping close to its mother. Fehu stands for wealth that grows and needs tending. Each new animal adds to the flock, and each needs pasture through winter. Could wealth in your life carry both increase and care?
- **1077 s druhou stranou:** Where the mountain track meets the pasture, the sheep come down with more lambs than they took up in spring, one still finding its footing. Fehu stands for wealth that grows through care. A larger flock can sustain you, but it can also be lost when keeping it becomes the only concern. Where might that balance appear in what you have now?

- **1154 produkce:** You stand where the sheep have come down from the mountain, their damp wool brushing the gate as you count more heads than you saw in spring. Fehu stands for wealth that grows through tending. You can see the flock is larger, but it still needs pasture. What you hold now may be a welcome reserve, or a living resource waiting to be used.
- **1154 s druhou stranou:** You stand at the gate as the sheep come down from the mountain, and their wet wool brushes your hand. You count more heads than you sent up in spring. Fehu stands for wealth that stays useful when it is cared for and allowed to move. What you hold may be a steady resource, or something kept so tightly it cannot serve.

- **1231 produkce:** A small tuft of wool catches on the gate as the sheep come down from the mountain, more of them than went up in spring. Fehu is the rune of wealth that grows while it is cared for. You can count the flock, but its wool still catches on the gate. What is in your hands may be both something to keep and something that needs room to move.
- **1231 s druhou stranou:** A small hoofprint holds water beside the gate, where the sheep return from the mountain with more lambs than you counted in spring. Fehu is the rune of wealth that grows when it is tended and shared. Your fuller flock can still thin through careless keeping. What you hold now may be both shelter and a burden if it never moves.

### 3.2 Fáze — Raidho, 4 čtení, týž los, jen řádek fáze (owner „7. ok“), 4 volání
Řádek za hlavičkou tažené runy: „THE MOMENT OF THE RUNE IN THIS READING: <fáze> — <co znamená>“ (znění CODE-read z textu, který owner poslal 2026-10-26).
1. Obraz z banky je ve všech čtyřech týž (chůze přes zasněženou pláň, přestaneš počítat kroky); fáze mění, co se v něm řekne, ne obraz.
2. Odpor a vrchol přinesly vlastní pohled (vrchol: tak silný rytmus, že si nevšimneš změny terénu; odpor: když se rytmu bráníš, každý krok
   zase počítáš). Nástup a přechod jsou blízko výchozímu čtení.
3. Slovo z řádku se vyslovilo: „At its height“, „At this turning“ (2/4) — totéž jako štítky v DESIGN „Slova“ bod 3.

- **nastup:** At the edge of the snowy heath, your steps begin to fall into a rhythm, and you stop counting them. A little snow still clings to the edge of your boot. Raidho stands for finding a natural pace rather than forcing one. Could this be the beginning of a steadier rhythm in something you do each day?

- **vrchol:** Where counting gives way to walking, you cross the snowy heath with your boots settling into the same worn prints. Raidho stands for a natural rhythm that carries movement without constant effort. At its height, that rhythm can grow so strong that a change in the ground passes unnoticed. Where might a familiar pace carry you well, yet leave little room to notice a change?

- **prechod:** On the snowy heath, your counted steps give way to an even pace, while a thin crust of snow breaks beneath your boots. Raidho stands for finding a natural rhythm as you move. At this turning, the counting falls away, but the path remains underfoot. Where in your life might a steady pace be taking the place of careful measure?

- **odpor:** At the edge of the snowy heath, your counting gives way to the sound of your boots settling into an even pace. Raidho stands for moving at a pace you can keep. When you push against that rhythm, each step becomes something to measure again. Where might you be counting what could simply carry you forward?

### 3.3 Konec u Reflection: otázka z významu runy, která se dotkne života — Raidho, 3 čtení (owner 2026-11-10 „9. reflection, zkus to“)
Produkční konec `ENDING_OPEN[2]` nahrazen: „End on one open question that grows from the meaning of {R} and touches what this may be {L} — one that different
readers could take in different ways, never something you know about them.“ Seeking Reflection, jinak produkce.
1. Otázka vychází z významu (rytmus, tempo) 3/3, žádné tvrzení o čtenáři.
2. Začátek otázky je šablona: „Where in your life…“ 3/3.

- **reflection-1:** At the edge of the snowy heath, your careful steps become an even walk, with snow gathering in the seams of your boots. You stop counting as the distance passes underfoot at its own pace. Raidho stands for finding a natural rhythm rather than measuring every step. Where in your life does the pace feel less forced?

- **reflection-2:** You cross the snowy heath, and the faint creak under your boots fades from notice as you stop counting steps. Raidho stands for finding a natural rhythm rather than forcing a pace. Your feet still meet the same ground, but each step no longer needs measuring. Where in your life does the pace feel easier when you stop counting?

- **reflection-3:** A thin crust of snow breaks beneath your boot, then the next step falls without counting. Across the heath, you keep walking, and the small crunch of each step settles into a pace you can hold. Raidho is the rune of finding a rhythm that fits the ground beneath you. Where in your life does your pace feel like your own?

### 3.4 Konec u Confirmation: tři tvary místo dvou možností — Raidho, týž los (owner „confirmation všechny 3 varianty chci vidět“)
(a) runa podpoří · (b) podmínka · (c) kde se to ukáže ve dnech. Znění ve vstupu úloh ve scratchpadu session; produkční konec `ENDING_OPEN[1]` nahrazen.
1. Všechny tři skončily u téže věci („…where you want to go“) — týž los, liší se jen tvar.
2. (a) zní krkolomně („It supports your sense of whether…“); (b) čistě; (c) opsal slova pokynu „In ordinary days“.

- **confirmation-a:** At the edge of the snowy heath, you leave the last dark stones behind and follow a faint track across the white. After a while, you stop counting steps, and your boots fall into an even rhythm. Raidho stands for finding a pace you can keep. It supports your sense of whether this road still leads where you want to go.

- **confirmation-b:** At the edge of the snowy heath, your boot leaves firm ground for a narrow track. You walk until the soft crunch beneath your feet becomes steady, and you stop counting the steps. Raidho stands for finding a natural rhythm as you move. That rhythm holds only if the track still leads where you want to go.

- **confirmation-c:** At the edge of the snowy heath, your measured steps become a steady walk, and you stop counting them. Snow gathers in the seam of your boot as you cross the open ground. Raidho stands for a natural rhythm that leaves room to notice where you are going. In ordinary days, you may notice whether a familiar routine still takes you where you want to go.

### 3.5 Druhá strana — Raidho, 3 čtení (owner: Fehu obraz na zkoušení není dobrý, „dej mi jen 3 čtení s druhou stranou“)
1. Druhá strana 3/3 bez nálepky (zdržení, tempo, které nerozhoduje o směru, jdeš, protože jsi začal).
2. U čtení 2 a 3 padla do konce, který dnes losuje „may be X, or Y“.

- **stin-raidho-1:** Where the snowy heath meets your next step, a shallow print catches blue shadow, and the long walk settles into a pace you no longer count. Raidho stands for finding a natural rhythm as you move. A delay can break that rhythm without meaning you have lost direction. Where in your life might a slower pace still carry you forward?

- **stin-raidho-2:** You cross the snowy heath, and your boots begin to fall into an even pace as the wind brushes loose snow from your tracks. Raidho stands for movement that finds its natural rhythm. You no longer need to count each step, but a steady pace does not settle where the road leads. You may be moving toward something you want, or simply keeping pace with a choice you once made.

- **stin-raidho-3:** A thin crust of snow breaks beneath your heel, and the next step follows without a count. Across the heath, your pace settles into the distance before you. Raidho is the rune of finding a natural rhythm as you move. Your steady pace may carry you toward something you want, or keep you walking because you began.

### 3.6 Fáze — Isa (těžká runa), 4 čtení, týž los (owner „fáze vypadá dobře, zkus 4 čtení pro Isa“)
1. Každá fáze dala jiný okamžik v témže obrazu (sníh padá bez větru): začínající ticho · ticho, které zakryje, co je důležité · pauza,
   která se mění v konec · tlačení proti klidu. Slovo pokynu vysloveno 1/4 („At its turning“).

- **faze-isa-nastup:** You can see where the dark ground turns white as snow falls straight down without wind, gathering along the edge of a stone. Isa stands for stillness beginning to take hold. The stone remains visible, though its edges grow less distinct beneath the quiet fall. Where in your life might a pause be starting before you have noticed it?

- **faze-isa-vrchol:** At the edge of your doorstep, the last dark strip of stone turns white as windless snow falls straight down. You hear nothing as it covers the threshold, and the line between outside and inside grows harder to see. Isa stands for stillness held so firmly that it begins to hide what matters. Where might stillness be covering a line you need to see?

- **faze-isa-prechod:** Where the dark path meets the white, snow falls straight down, and the last visible footprints disappear without a sound. Isa stands for stillness, the pause before anything takes a new shape. At its turning, even the marks that seemed fixed grow harder to see beneath the snow. Could a pause in your life be changing into an ending?

- **faze-isa-odpor:** At the edge of the path, windless snow turns dark ground white, settling over your footprints without a sound. Isa stands for stillness that cannot be hurried. When you push against it, you may keep crossing the same ground, trying to leave a mark that the snowfall quietly covers. Where might you be pressing for movement when nothing is moving?

## 4. Pokyny ownera k obrazům (2026-11-10), zatím neudělané
1. Obraz Fehu (ovce se vracejí z hor) není na zkoušení dobrý: člověk těžko pochopí, co mu čtení říká; Fehu je runa, na kterou si lidé stěžují
   nejčastěji („bohatství v pohybu“). Ovce z hor je dobrá, špatné je, jak je obraz vytvořený. Fehu předělat v obrazech podle nových významů.
2. Raidho (chůze, stopy ve sněhu) je obraz, který člověk zažívá často, hravý a zajímavý.
3. Udělat rozbor obrazů v bance: vyřadit ty, které čtení zhoršují. Podklad: ownerova hlášení, kde psal, která čtení se mu líbí a která ne
   (poslední hlášení = čtení, která se mu líbila). Hlášení se čtou přes `node scripts/nacti_cteni.js` (CLAUDE.md §29).

## 5. Rozbor produkce: kolik místa bere scéna a kolik význam (2026-11-10, bez API)
Owner 2026-11-10: *„ve čtení je milion informací, které se tam model snaží napasovat, a rozbíjí to scénu. Scéna má být jednoduchá … obraz je většinou
dlouhý a model se ho snaží využít a popsat celý. Je to vůbec dobré? Chybí mi v tom jednoduchost.“* Zkoušky z oddílu 3 se tím zastavují; napřed ubrat.
Data: 42 single čtení EN ze solu z produkce od 2026-10-09 s uloženým losem (`prompt_draws`), 34 různých obrazů, 17 run. Skript ve scratchpadu session.
1. **Obraz ve vstupu má průměrně 14 slov (7–26); scéna ve čtení před první zmínkou runy 26 slov.** Model obraz zhruba zdvojnásobí.
2. **Model převypráví skoro celý obraz:** 71 % obsahových slov obrazu se vrátí ve čtení (kontrola s cizím obrazem 4 %), u krátkých i dlouhých obrazů stejně.
3. **Ve 20 ze 42 čtení zabere scéna dvě věty** a runa přijde až ve třetí; pak má scéna 33 slov ze 62. Když je runa ve větě 2, má scéna 19 slov.
   Úhel „out of sight“ [4] to dělá v 8 z 10.
4. **Delší obraz = delší scéna** (korelace 0,45); čtení s obrazem od 18 slov má skoro dvě věty scény, do 12 slov necelou jednu (n 5 a 20).
5. **Význam runy má jednu větu, průměrně 14 slov** — nejkratší část čtení. Konec 16 slov, k člověku („you“ 40/42, „may/might“ 32/42, otázka 8/42).
6. **Délka přetéká:** průměr 62 slov, 32 ze 42 nad 58. Vždy 4 věty.
7. Do čtyř vět jde průměrně 13,6 kusu promptu. Věta 1 nese obraz + úhel + „one detail the sentence does not name“; poslední nese konec + oblast +
   hledání + jméno + otázku runy.
Hranice: jen EN, jen sol, 42 čtení; „scéna“ = věty před jménem runy; shoda slov je hrubé měřítko (ověřeno kontrolou s cizím obrazem). Neříká, která čtení
jsou dobrá — to řeknou ownerova hlášení.

## 6. Zkouška ubráním: scéna na jednu větu (2026-11-10, owner „10. ano, zkus to“), 6 volání
Za řádek obrazu přidáno „The scene gets one sentence, no more.“; jinak produkce, tytéž losy. Raidho, Isa, Gebo, po jednom páru.
1. Scéna zůstala v jedné větě 3/3 a runa přišla ve větě 2 (v produkci 2/3; u Raidha až ve třetí).
2. Scéna se zkrátila jen málo: 23 · 16 · 19 slov proti 28 · 18 · 22. Jedna věta je pořád dlouhá. Celková délka beze změny (57–62 slov).
3. **Změnila se věta 3:** v produkci se vrací do obrazu („As the rail disappears…“, „Here, neither movement cancels the other“), s řádkem mluví
   o významu („You can walk steadily without knowing whether the direction still suits you“, „how quickly a gift becomes a debt when return is expected“).
   U Raidha a Geba je to druhá strana významu, i když ji vstup nedodal.
Hranice: 3 páry, jedno semínko, EN. Co zní líp, rozhodne owner.

- **raidho produkce:** You cross the snowy heath, and the wind smooths the edges of your footprints behind you. Your steps settle into a pace you no longer need to count. Raidho stands for the rhythm that carries you along a chosen road. Your pace may fit where you want to go, or it may belong to a road you no longer choose.
- **raidho scéna na jednu větu:** You cross the snowy heath, and your boots fall into an even pace as a crust of ice gives way beneath each heel. Raidho stands for finding a natural rhythm in movement. You can walk steadily without knowing whether the direction still suits you. Your pace may belong to a road you still want, or one you keep walking because you began.

- **isa produkce:** You stand beneath a windless snowfall, watching flakes settle straight down onto a fence rail without a sound. Isa stands for stillness, when movement has stopped but nothing is settled. As the rail disappears beneath the snow, you can still make out its shape. What is not moving in your life may be stuck, or it may be clearer when left undisturbed.
- **isa scéna na jednu větu:** You stand where windless snow falls straight onto the path, covering your footprints without a sound. Isa stands for stillness that leaves things as they are. When nothing moves, you can see the shape of what remains, though the snow makes its edges harder to judge. In your life, something may be at rest, or something may be stuck.

- **gebo produkce:** You stand at the shore where a wave leaves a dark line of sand, then draws grains back as it falls away. Gebo stands for the give and take that does not always settle at once. Here, neither movement cancels the other. Perhaps you are giving without a promise of return, or receiving something you cannot yet repay.
- **gebo scéna na jednu větu:** You stand where the sea leaves a dark strip of sand, then draws back with a few small stones. Gebo stands for the give and take between people, without keeping score. You can notice how quickly a gift becomes a debt when return is expected. Perhaps you can give without a promise, or receive without immediate repayment.

## 7. Návrh: význam vede, obraz ho ukáže (CODE-read 2026-11-10, čeká na ownera)
Owner 2026-11-10: *„obraz slouží k popisu významu runy v životní situaci. Popis runy, její význam je pak to, co tvoří zbytek čtení“* · *„převzít V3, ale
využít toho, že v2 funguje, a aplikovat ho na něj … potřebuju vytvořit návrh, jak by to mohlo vypadat.“* Dřívější výroky téhož: 2026-10-23, 10-24, 10-27,
10-28 (krok 28), 11-04, 11-10 (přepis konverzace).

### 7.1 Princip
Dnes ve v2 vede obraz: vylosuje se z banky, model ho převypráví a rozvede (26 slov z 62, oddíl 5) a runa ho jednou větou vyloží; třetí věta se vrací do obrazu.
Návrh obrací pořadí vzniku, kostra v2 zůstává:
1. **Kód vylosuje jeden úhel významu runy** (z moderních významů), i s jeho druhou stranou.
2. **K úhlu patří obraz:** jedna krátká životní situace, ve které se ten úhel děje. Obraz je v bance přivázaný k úhlu, ne k runě obecně.
3. **Čtení:** scéna v jedné větě → runa a její význam → runa dál (druhá strana, jak to chodí) → konec podle hledání.

### 7.2 Co se v promptu v2 mění (tři věci) a co zůstává
| | dnes | návrh | opora |
|---|---|---|---|
| A. význam | „focus on: <slovo>“ podle obrazu | význam pro tohle čtení + kde se kazí (u těžké runy světlá strana), z dat | druhá strana 3/3 bez nálepky (3.1, 3.5) |
| B. scéna | celý obraz + úhel otevření + „přidej detail“ | krátký obraz k úhlu, „scéna dostane jednu větu“; **los otevření zůstává** (úhly v2 + poloha člověka s „Imagine“, zadání G48, A7); „one detail“ ven | scéna v jedné větě 3/3 a věta 3 přešla k významu (oddíl 6); úhel [4] dělá dvě věty scény 8/10 (oddíl 5) |
| C. věta po runě | často návrat do obrazu | mluví o runě: druhá strana významu | oddíl 6 bod 3 |
Zůstává: los (úhel významu místo slova obrazu, sloveso věty o runě, jméno), konec podle hledání, oblast vybírá obraz, délka, formát, ✦, charakter, korekce.
Neověřeno: jestli „one detail“ nechybí proti opisování obrazu (EVAL_LOG 2026-09-23 (9)); který úhel otevření scénu natahuje (úhel [4] 8/10, oddíl 5).
⚠️ 2026-11-11: první verze návrhu úhel otevření vyřadila — proti ownerovu rozhodnutí G48 („otevření se losuje jako ve v2, Imagine je jedna z možností“). Opraveno.

### 7.3 Data, která to potřebuje
Na runu 3–4 úhly významu; ke každému druhá strana a 2–3 krátké situace (do ~12 slov). Začít třemi runami (Fehu, Raidho, Isa), obsah schvaluje owner;
obrazy z dnešní banky, které k úhlu sedí, zůstanou, ostatní se přepíšou (oddíl 4).

### 7.4 Jak by čtení vypadalo — ukázky napsal CODE-read, ne model (jen tvar; rozhodne zkouška na solu)
⚠️ **Dvakrát opraveno.** 2026-11-10: obraz ovcí u Fehu, který owner odmítl, a staré významy. 2026-11-11 první oprava: významy už z tabulky, ale všechny tři
obrazy byly příroda (owner: obraz = význam runy **v životní situaci**; zadání C15 asi půl na půl), chyběla poloha člověka (A7), všechny konce byly otázka,
ač konec řídí hledání, a nebylo vidět, kudy vstupuje hledání. Owner: *„co ještě jsi neudělal, jak jsem chtěl? Máš to udělat pořádně!“*
Význam a druhá strana = slova z `../2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md`.
| runa | význam (úhel) | druhá strana | obraz | poloha (los) | hledání → konec |
|---|---|---|---|---|---|
| Fehu | Bohatství a zdroje → hojnost, oběh | hromadění | životní situace, nová: zahrada dá víc rajčat, než dům sní | B: „Imagine“, někdo jiný | Clarity → jedna věta |
| Raidho | Cesta a pohyb → směr | bezcílný pohyb | Island: stopy ve sněhu v jedné linii (banka v2) | A: „Imagine“, čtenář uvnitř | Reflection → otázka |
| Isa | Zastavení → čekání, klid | zablokování | životní situace, nová: vlak zastaví mezi stanicemi | C: bez „Imagine“ | Confirmation → podmínka (tvar b z 3.4, nevybráno) |
- **Fehu:** Imagine someone whose garden gives more tomatoes than the house can eat, so bags of them go round to the neighbours. Fehu stands for abundance,
  for having more than you need. Kept in the kitchen, the same tomatoes would only rot. Plenty may be most yours at the moment it leaves your hands.
- **Raidho:** Imagine you stop at the top of the pass and look back: your tracks in the snow make one line down the valley. Raidho represents direction,
  movement that is going somewhere. Without direction you can walk all day and only add tracks. If you looked back today, what line would your steps make?
- **Isa:** A train stops between two stations, and after a while people put their phones away and look out of the window. Isa stands for the standstill,
  a wait that pushing does not shorten. The same stop turns into being stuck when the doors open and nobody gets up. This pause holds as rest only if you
  would move once the way opens.

### 7.5 Co návrh a ukázky ještě nesplňují (kontrola proti `zadani-v3.md` a ownerovým zprávám 11-09 až 11-11)
1. **Oblast a záměr** v ukázkách nejsou (owner 11-10: „všechno je odvozené od toho, co za vstupy jdou do čtení, plus area, seeking, intention“). Návrh: oblast vybere
   obraz k úhlu (G52), záměr dá čas scény (krok 36) — neukázáno, nezkoušeno.
2. **Nové obrazy (rajčata, vlak) nikdo neviděl ani neověřil:** neprošly slepou kontrolou, jestli nesou runu (krok 45), ani ownerem. Fehu má ownerův pokyn
   i na druhý úhel — hodnota jako práce, pozornost, ruční výroba (F46) — ten tu není.
3. **Tabulka moderních významů je od GPT a není ověřená** (F32).
4. **Ukázky nejsou poměřené s ownerovými vzorovými větami** (`../2026-10-23-v3-charakter/cil-a-vzory.md`, F33).
5. **Ownerova hlášení** o čteních, která se mu líbí a nelíbí, nejsou přečtená; **rozbor banky obrazů** neudělán (oddíl 4).
6. **Isa** je ve v2 těžká runa (konec bez útěchy, u druhé strany světlo); tady vedená jako ostatní — rozhodnutí ownera chybí.
7. **Otevřené z dřívějška:** tvar konce pro Confirmation (3.4) a Reflection (3.3), fáze (3.2, 3.6) — owner ještě nevybral; humor až na konec.
8. Islandština ničeho z toho; všechno jen EN.
9. Ukázky psal CODE-read; jak to napíše sol, se neví.

### 7.6 Owner k ukázkám 7.4 (2026-11-11) a co z toho plyne
1. **Fehu (rajčata):** „ok, lepší“; zelenina může být i něco jiného — „pořád něco ze zahrady“.
2. **Raidho (stopy):** dobré, hlavně konec *If you looked back today, what line would your steps make?* — „míří přímo na člověka, aby se zamyslel nad
   tím, co sám udělal, dnes, tento týden; má si udělat rekapitulaci dnes“.
3. **Isa (vlak):** „nic moc; radši něco, co staví člověka přímo do obrazu a je víc o něm. To platí pro všechny runy. Některé vyžadují víc osob ve
   čtení, jiné ukazují přímo na uživatele. Nemusíme hledat obrazy úplně mimo.“
4. Oblast a záměr: „zatím doladíme bez“. Fehu druhý význam (práce, pozornost, ruční výroba): „zkusit, ať to vidím“. Jen EN. Napřed základ.
5. „Lépe popsat, jak a co vidíme na runě … má vycházet z toho, co jsme už probírali: jak má výklad run fungovat, co má v člověku vyvolat, jaká
   větná skladba ho vtáhne do obrazu … na všechno, na co přijdeš, si ještě ověřit.“
6. **Nápad ownera — nálada člověka jako vstup** (smutný, veselý, zaneprázdněný): Rúnar podle ní směruje čtení nebo jen závěrečnou otázku (smutnému
   něco povzbudivého, veselému něco vtipného); „dodává to jen Rúnara, nic, co by šlo do čtení navíc“. Stav: zapsáno, nezkoušeno. Souvisí: nálady
   Rúnarova hlasu jsou odložené (`docs/archive/RUNAR_BACKLOG_odlozene.md` „Nálady“, 2026-08-14) — to byla nálada mluvčího, tohle je nálada tazatele.
   Kde to drhne (CODE-read): čtvrté pole ve formuláři; „povzbudivé“ u těžké runy naráží na konec bez útěchy; čtení nesmí tvrdit, jak se člověk cítí
   (smí jen zvolit tón). Nejlevnější zkouška: nálada mění jen větu 4, tři čtení.

### 7.7 Co na runě vidíme — popis tří run (CODE-read 2026-11-11, k posouzení ownerem)
Skladba podle ownerových podkladů: jádro → úhly významu → u každého „kde je to v životě vidět“ a druhá strana → kdo je v obraze (jen čtenář / čtenář
a druhý člověk; vždy čtenář uvnitř, bod 3 výše) → čím se runa liší od sousední. Zdroje: tabulka moderních významů, výklady GPT, které owner označil
za dobré (`../2026-10-23-v3-charakter/zdroj-gpt-2026-11-02-az-04.md`), runové básně.
| runa | jádro | úhel | kde je to v životě vidět | druhá strana | kdo je v obraze |
|---|---|---|---|---|---|
| Fehu | co máš, je v pohybu | hojnost a oběh | máš víc, než spotřebuješ, a jde to dál (oblečení po dětech, jídlo, čas) | hromadění: leží to a kazí se | čtenář + ten, kdo dostane |
| Fehu | | hodnota z práce a pozornosti | něco, do čeho někdo dal hodiny (ruční výroba, podaný hrnek) | ocenit to cenou z obchodu, nevidět to | čtenář + ten, kdo dal |
| Fehu | | mít × čerpat | věc, kterou máš a nepoužíváš (kabát s visačkou) | hlídat ze strachu, že o to přijdeš | jen čtenář |
| Raidho | cesta má směr a rytmus | směr | ohlédnutí za vlastní stopou; kam vede, co dělám | pohyb bez cíle, pokračuju, protože jsem začal | jen čtenář |
| Raidho | | krok za krokem | věc, která dává smysl až v řadě (první stránka učebnice) | chtít přeskočit úsek | jen čtenář |
| Raidho | | rytmus a načasování | tempo, které tě nese; vyjet včas | hnát se nebo otálet | čtenář, někdy spolucestující |
| Isa | věci stojí | zastavení, které netlačíš | den, kdy nejde nic z plánu (zavřená silnice) | zůstat stát, i když už se dá jet | jen čtenář |
| Isa | | klid, ve kterém je vidět | když se nic nehýbe, vidíš, co za pohybu ne | chlad, odstup od lidí | jen čtenář |
| Isa | | led drží i klame | led jako most i jako kluzká plocha | spolehnout se na to, co neunese | jen čtenář |
Hranice: Fehu × Gebo — Fehu mluví o hodnotě a co se s ní děje, Gebo o vazbě mezi dvěma (obraz daru táhne ke Gebu, viz 7.8 bod 4).

### 7.8 Ověření (2026-11-11)
1. **Runové básně** (Wikipedia: Rune poem, Fehu, Raido, Isaz; přečteno agentem, parafráze): Fehu — bohatství je útěcha, ale má se rozdávat (staroangl.);
   působí svár mezi příbuznými (norská, islandská). Raidho — jízda je snadná pro toho, kdo sedí doma, a těžká na dlouhé cestě (staroangl.). Isa — led je
   velmi studený, kluzký, krásný jako drahokam (staroangl.); „široký most“ (norská); zkáza odsouzených (islandská). Oběh i stín Fehu, námaha cesty
   u Raidha a dvojí tvář ledu u Isy tedy mají oporu už ve starých textech.
2. **Moderní tabulka (GPT) proti webu:** runecasting.com dává hlavní slovo Fehu „Abundance“, Raidho „Direction“, Isa „Stillness“ — základ sedí. Rozšířená
   slova tabulky (hodnota, příležitosti, rytmus, načasování, soustředění, kontrola …) ani stíny tam NEJSOU; web převrácené významy nevede. ifate.com
   nešel načíst (403). Hranice: jeden moderní web; rozšířená slova a stíny zůstávají neověřené moderním zdrojem.
3. **Slepá kontrola scén** (agent vidí jen větu scény, neví nic): oblečení → „dát dál, co už nepotřebuješ“ · šála → „dar nese čas dárce“ · stopy →
   „ohlédnutí za vlastní cestou“ · zavřená silnice → „vynucená pauza, zrušené plány“. Všechny čtyři trefily zamýšlený úhel. Známost situace 4 · 3 · 2 · 4
   z 5 (stopy v průsmyku doslova zažil málokdo, jako obraz srozumitelné).
4. **Vady, které slepá kontrola našla:** šála se čte jako dar (táhne ke Gebu) a čtenář v ní jen přijímá; u stop je „one line down the valley“
   dvojznačné (jedna linie × jen jedny stopy = samota); dvě neobratné formulace opraveny před zápisem.
5. **Proti vzorovým větám ownera** (`../2026-10-23-v3-charakter/cil-a-vzory.md`): známá situace ✔ (1, 4), stopy slabší; žádná věta netvrdí nic o čtenáři ✔;
   věta 3 ukazuje, co v obraze není ✔; konce: výrok / otázka k zamyšlení / podmínka. Délka 51–58 slov.

### 7.9 Ukázky po ownerových připomínkách (psal CODE-read; sol je neviděl)
- **Fehu, hojnost a oběh** (Clarity → výrok): Imagine you pack the clothes your children have outgrown into a bag and carry it to the family next door.
  Fehu stands for abundance, for having more than you need. In the attic the same clothes would only wait for the moths. What you have plenty of is
  worth most while it is still moving.
- **Fehu, hodnota z práce a pozornosti** (Reflection → otázka): Imagine a friend hands you a scarf she knitted all through November, evening after
  evening. Fehu represents wealth, and here the wealth is the hours of someone's attention. Priced like a scarf from a shop, it would be worth almost
  nothing. What do you own that no shop could sell you?
- **Raidho, směr** (beze změny, owner: dobré): Imagine you stop at the top of the pass and look back: your tracks in the snow make one line down the
  valley. Raidho represents direction, movement that is going somewhere. Without direction you can walk all day and only add tracks. If you looked back
  today, what line would your steps make?
- **Isa, zastavení** (Confirmation → podmínka; čtenář přímo v obraze): Imagine you wake to a road closed by snow, and for one day none of your plans
  can go ahead. Isa stands for the standstill, a time when pushing changes nothing. The same stillness turns into being stuck if the road opens and you
  stay in. This pause is rest only as long as you are ready to go when the road clears.

### 7.10 Owner 2026-11-14 k ukázkám 7.9 a co k tomu už V3 lab věděl
Owner: „Imagine“ měla být jen jedna možnost, jak člověka dostat z nějakého pohledu do obrazu; začíná-li jím každé čtení, je to špatně z podstaty —
„vezmeš holé slovo a cpeš ho všude“ (možnost „you can imagine“ úplně vypadla). Obrazy: oblečení sousedům lidé nedávají (nanejvýš charitě), totéž
platilo pro zeleninu — „plácáš jedno přes druhé“. Pokyn: projít vše, co je pro V3 udělané a zapsané.
Co lab V3 už měl zapsáno a ukázky 7.4 a 7.9 to porušily (všechny odkazy do `../2026-10-23-v3-charakter/`):
1. **„Imagine“ je jedna položka losu, ne stavba** (`zadani-v3.md` G48, G57). Čtení z GPT, které owner pochválil, mělo „Představ si“ 1/5; ostatní začínají
   scénou rovnou („Někdo ti přinese dárek“, „Člověk sedí v autě“) (`prompt-v3-navrh.md` F). Ve v2 staví člověka do obrazu jen 1 úhel ze 7.
   Poloha člověka (uvnitř / dívá se na někoho / scéna bez něj) je jedna věc, slovo na začátku druhá (`krok44-poloha-a-zkusenost.md`). Ukázky: 4/4 „Imagine“.
2. **Fehu jako dávání se čte jako Gebo** — krok 44: „radost ze sdílení“ 3/3 čtena jako Gebo; závěr z 2026-11-03: Fehu potřebuje úhel vlastnictví (co máš
   a jak s tím zacházíš), ne darování. Ukázky: rajčata sousedům, oblečení sousedům, šála od kamarádky = třikrát dávání; slepá kontrola 7.8 to řekla počtvrté.
3. **Jedna výchozí scéna a v ní vyměněné podstatné jméno** je přesně to, co dělá model (`napric-labem.md`: ke každé myšlence jedna výchozí scéna,
   dar skoro vždy jídlo). Pestrost dá jiný děj, ne jiný předmět v témže ději.
4. **Věrohodnost je ownerovo stálé měřítko:** „jak moc se někomu stane, že vymění vlnu za cukr a kávu?“ (krok 45), loď sedící hluboko „nevěrohodné“
   (krok 43). Pochválené obrazy = situace, kterou zažil skoro každý, nebo fyzický zákon, který je tím významem; u Fehu kvásek, který žije, protože ho
   někdo krmí, a teplá voda do domů — obojí o tom, co máš a co se s tím děje, ne o předání.
5. Výklad Fehu, o kterém owner řekl „tohle je ono“ (`zdroj-gpt-2026-11-02-az-04.md`): bohatství může růst i se ztrácet; mít něco a čerpat z toho
   nejsou stejné věci.
Plyne pro postup: (a) obraz se hledá od děje významu („co se s tou věcí děje“), a teprve pak předmět; (b) každý obraz projde otázkou „stává se tohle
lidem opravdu takhle?“; (c) vstup do scény se losuje a „Imagine“ je v losu jedna z možností; (d) před psaním ukázky projít `zadani-v3.md` a verdikty
u kroků 43–45 — tahle kontrola u 7.4 a 7.9 neproběhla.
6. **Oprava vlastního tvrzení:** 7.8 bod 5 uvádí délku 51–58 slov; `kontrola_ukazky.py` naměřila u Isy 63. Číslo bylo odhad, ne měření.
7. **Od 2026-11-14 platí `postup.md`** (kam se dívat napřed, kontroly před ukázkou) a `kontrola_ukazky.py`; na ukázkách 7.9 kontrola hlásí „imagine“ 4/4 a délku Isy.


## 8. Zkoušky 2026-11-14: obraz na jednom místě, sjednocená zdvojení, islandský obraz jako rozpojená slova (21 volání)

Owner 2026-11-14 k soupisu (`soupis-obraz-v2.md`): *„3. tohle zkusme na 3 čteních … 6. chtělo by to napsat jinak, lépe, na jedno místo a zkusit,
jestli to změní a jak čtení, např. na 3 čteních … 8. zkus mi to všechno sjednotit … otázka je, jestli něco změní podobná znění v promptu …
9. v3 měla být vylepšená verze v2 … aby prompt nebyl tak chaotický: jen jsme do něj přidávali, když jsme objevili problém, ale neřešili,
co ten problém způsobuje.“*
Podklady (prompty, čtení, skripty): složka `zkouska-1114/`. Runy Raidho, Isa, Gebo, týž los (seed 1154, úhel „člověk v obraze“), bez oblasti
a hledání, sol jako v produkci (`gpt-6-sol`, bez přemýšlení). Co která změna v promptu přesně dělá: `zkouska-1114/sloz1114.js` (`ZMENY`).

| varianta | co se změnilo | zadání slov | třetí věta se vrací do scény | délka čtení |
|---|---|---|---|---|
| A produkce (dnes + 3 z 11-10) | nic | 446–451 | **6 ze 6** | 58–72 |
| B1 obraz na jednom místě, **týž obsah** | pět míst o obrazu → jeden odstavec (nes ho celým čtením, detail, dotkni se člověka) | 348–353 | 2 ze 3, třetí napůl | 60–62 |
| B2 obraz na jednom místě, **jiný směr** | jeden odstavec: obraz dostane jednu větu, „every sentence after it belongs to the rune, not to the scene“ | 351–356 | **0 ze 3** | 61–63 |
| C ostatní zdvojení sjednocená | „nic o člověku“ 6× → jeden odstavec; prostá slova 4× → jednou; připomínka délky a „one clear insight“ pryč; systém 354 → 290 slov | 414–419 | 3 ze 3 | 58–61 |
| D = B2 + C | obojí | 322–327 | **0 ze 3** | 56–67 |

**Co z toho plyne**
1. **Stejný obsah řečený jednou místo pětkrát čtení nezměnil** (B1) a **odebrání zdvojených zákazů také ne** (C): scéna dál zabírá dvě věty,
   žádné tvrzení o člověku ani rada se neobjevily, délka se nezhoršila. Podobná znění na víc místech tedy na třech čteních nic nedržela.
2. **Čtení změnil směr, ne počet opakování** (B2, D): jakmile zadání řekne, že věty po obrazu patří runě, třetí věta mluví o významu 6 ze 6
   (proti 0 ze 6 v produkci; dvě produkční trojice z různých dní vyšly stejně, takže to není šum mezi běhy).
3. **Opisování první věty to nezlepšilo, spíš naopak:** když scéna dostane jednu větu, model do ní vměstná obraz těsněji
   (Raidho B2 *„your boots find an even pace, and you stop counting the steps“*; nejdelší doslovný úsek 2,3 → 3,0 až 3,7 slova). n = 3.
4. **Délka 50–58 slov neplatí ani v produkci** (5 ze 6 čtení nad 58) a žádná varianta to nezměnila.
5. Třetí věta ve směru B2/D občas zní jako rada (*„You may find that a pause makes room to notice what haste kept out of view“*) — hlídat, až se bude ladit znění.

**Islandština — obraz jako rozpojená slova** (odložený test z `docs/archive/RUNAR_BACKLOG_odlozene.md` bod 4): 3 + 3 čtení.
Věta obrazu nahrazena slovy v základním tvaru (např. *„lognkafald · beint niður · hylja · hljóðlaust“*). Nejdelší doslovný úsek 3,3 → 2,0 slova,
vrácená slova obrazu 64 % → 49 %; v produkční verzi Isa opsala šest slov za sebou, se slovy žádné čtení víc než tři. Scéna dál zabírá dvě věty.
Směr ano, **neprokázáno**: n = 3, bez druhé produkční trojice na odhad šumu; islandštinu čtení jsem nástroji neověřoval a u Raidho je slovo
ze zadání vložené neobratně (*„þar sem löng ganga er fram undan“*).

**Hranice:** 3 čtení na variantu, jeden los, jeden úhel otevření, bez oblasti a hledání. Kvalitu čtení tohle neměří — texty musí přečíst owner.
**K otázce „sol nepřemýšlí, co to znamená“:** výrobce k tomu nic konkrétního neuvádí (přečteny čtyři stránky dokumentace 2026-11-14: stránka
modelu, prompt guidance, advice on prompting, migrace; rady, které tam jsou, se týkají jiných modelů). Co víme, je naše měření:
`RUNAR_DESIGN.md` „Model čtení: gpt-6-sol × Opus 5“ a tahle zkouška — sol dělá to, co zadání říká nejvíc konkrétně, a opakování téhož mu nic nepřidá.

**Opravy soupisu z téhož dne:** (1) nástroj brány runy existuje — `docs/eval/2026-09-26-obrazy/brana_build.py` + `brana_vyhodnot.py`
(CODE-tune, commit 68a3013); hledal jsem jen ve `scripts/`. (2) Řádek významu má dvě znění losem; jedno z nich už říká „keep the line on the
rune's own sense, not on what happens in the scene“ — tvrzení „žádný kus neříká, že zbytek patří runě“ platí pro věty po řádku významu, ne pro něj.

### 8.1 Owner k oddílu 8 (2026-11-14)
Owner nad ukázkou Isa (produkce × varianta D): *„produkce zní lépe.“* Smysl: čtení, kde se třetí věta vrací do scény, se mu čte lépe
než čtení, kde třetí věta mluví obecně o významu („You can look at what remains unchanged without deciding yet what it means“).
Co z toho plyne: směr „věty po obrazu patří runě“ v tomhle znění **není zlepšení** — třetí věta bez scény vyjde abstraktní.
Co zůstává jako nález: opakování téhož na víc místech čtení nedrží (B1, C), takže zadání jde zkrátit beze změny čtení; a sol dělá to,
co zadání říká nejkonkrétněji. Verdikt je nad jednou dvojicí čtení; všech 15 čtení owner dostal vedle sebe týž den.

### 8.2 Owner k 15 čtením a k obrazu (2026-11-14, druhá zpráva)
1. K variantě D u Isy: *„You can look at what remains unchanged without deciding yet what it means. It may be a standstill you cannot shift,
   or a pause in which you see more clearly. — mně se tohle celkem líbí, ta první část, popis obrazu, se mi nelíbí.“*
   Smysl: věta o významu a konec z varianty D se líbí; nelíbí se první věta, která jen převypráví obraz. (Upřesňuje 8.1: „produkce zní lépe“
   platilo pro celek, ne proti třetí a čtvrté větě varianty D.)
2. B1: *„příliš konkrétní.“*
3. Nápad k obrazu: *„líbilo by se mi, kdyby obraz byl upravován podle toho, jak je potřeba, a tím se řešila jak sezóna, tak variabilita obrazů
   obecně. snow heath může být třeba across sand beach atd. … tím měnit klíčová slova.“*
   Smysl: obraz jako pevné jádro (to, co nese runu) + vyměnitelné prostředí; výměnou prostředí by se řešila sezóna i pestrost.
   Co k tomu už víme: „slovo, které nese runu, zůstává; ostatní jde pryč“ a po každé změně znovu brána — 12 z 15 zkrácených drželo
   (`RUNAR_DESIGN.md` „Délka a tvar obrazu“ 4); sol má na jednu myšlenku jednu výchozí scénu, pestrost sám nevyrobí
   (`../2026-10-23-v3-charakter/napric-labem.md`) — výměnu proto musí dělat los v kódu, ne pokyn „obměň to“. Nezkoušeno.
4. Owner vložil rozbor GPT o psaní promptu pro sol bez přemýšlení → `zdroj-gpt-2026-11-14-prompt-sol-bez-premysleni.md` (i s ověřením).

### 8.3 Owner k 8.2 a zkouška „postup místo zákazů“ (2026-11-14, třetí zpráva)
**Owner:** 15 čtení ještě nečetl celá, z jeho dvou poznámek se nemá nic vyvozovat (*„nic z toho neplyne, nečetl jsem to“*) — závěr
„problém je první věta“ v mé odpovědi byl předčasný. K obrazu: *„ano. je potřeba projít obrazy a určit ty, které by se dali tímhle
způsobem vylepšit“*, *„samozřejmě že to budeme losovat my“* → `obrazy-jadro-a-prostredi.md`. K radám GPT: *„všechno, co napsal GPT a
stálo by za to vyzkoušet, musíš ověřit sám a zjistit, jak to udělat. najít cestu … hledej. kdo hledá, tak najde“* →
`zdroj-bez-premysleni-2026-11-14.md`. K postupu místo zákazů: *„napiš 3 varianty, jak to modelu napsat. udělej 3 runy … ale model
je bez přemýšlení. zjistit si, co to znamená … jestli to má cenu vůbec zkoušet.“*

**Má to cenu zkoušet?** Ano, ale jen jedním směrem: model bez přemýšlení píše na jeden průchod a plánovat umí jen do výstupu
(`zdroj-bez-premysleni-2026-11-14.md` oddíl 5). Proto tři úhly: dát mu pořadí vět hotové (P1, P2), nebo ho nechat plán napsat (P3).

**Zkouška:** stejné tři runy, stejný los a obrazy jako varianta A v oddíle 8 (seed 1154), systém = produkce beze změny; zadání
napsané znovu s nadpisy (úkol, runa, obraz, postup, o čem čtení mluví, výstup), bez zákazů, 257–304 slov místo 446. 9 volání solu.
Skladatel `zkouska-1114/sloz1114p.js`, úlohy `u1114_postup.json`, výsledky `u1114_postup_vysledky.json` (i se zadáním a syrovou odpovědí).
- **P1 recept po větách:** 1 člověk na místě obrazu · 2 o co v obraze jde · 3 „X stands for“ · 4 dvě možnosti.
- **P2 význam napřed:** 1 „X stands for“ · 2 obraz jednou větou · 3 co je z té chvíle vidět nebo co v ní jde dělat · 4 dvě možnosti.
- **P3 viditelný plán:** model napřed napíše do výstupu „moment“ (chvíle, kde je runa nejvíc vidět) a „sense“ (smysl do 8 slov), pak čtení.

**Čtení (doslova):**
1. Raidho P1 — You cross the snowy heath, with cold air brushing your cheeks. You find a steady pace and no longer count your steps. Raidho stands for a rhythm that feels natural as you move. You may be heading somewhere you still want to go, or you may be walking on because you once set out.
2. Isa P1 — You stand by a dark fence as snow falls straight down around you. Nothing stirs, and the snow covers each fence post without a sound. Isa stands for stillness, when something stops long enough for you to notice what is there. Perhaps a conversation has gone quiet, or perhaps a plan sits unchanged while you see it more clearly.
3. Gebo P1 — You stand at the shore with cold sand under your feet. You watch the sea leave water on the sand as it draws the next wave back. Gebo stands for giving and receiving, though neither needs to happen on a fixed account. You may be giving without knowing what returns, or receiving something you cannot repay at once.
4. Raidho P2 — Raidho stands for finding a pace that fits you, rather than forcing each step. You cross the snowy heath with cold air on your cheeks, and your feet settle into a steady rhythm. You no longer count the steps, so you can notice where the path bends. Perhaps this road still suits you, or perhaps you follow it because you began.
5. Isa P2 — Isa stands for stillness, when nothing moves and you can see what is there. You stand beside a stone wall as snow falls straight down, silently covering the ground. With no wind to scatter it, you can see where each flake settles. Perhaps something in your life is stalled, or perhaps it needs no movement just now.
6. Gebo P2 — Gebo stands for giving and receiving without keeping a strict count. You stand barefoot at the shore, where the sea leaves a shell beside your foot and draws the sand away. You can feel what arrives and what leaves in the same breath. Perhaps you give without knowing what returns, or you receive without repaying it at once.
7. Raidho P3 — You stop counting steps across the snowy heath, and your boots settle into an even pace over the crusted snow. Raidho stands for a natural rhythm, though ease alone says nothing about where you are going. You can feel the difference between moving freely and simply keeping on. Perhaps your road still suits you, or perhaps an old choice keeps you walking.
   (plán: moment „You stop counting steps across the snowy heath.“ · sense „Your pace feels natural, but your direction still matters.“)
8. Isa P3 — Snow falls straight onto your sleeve, and nothing stirs beneath it. Isa stands for stillness that lets you notice what stays hidden. You can hear your own breath while the ground grows white around you. In your life, this may be a pause you cannot change, or a quiet you have not yet had time to understand.
   (plán: moment „Snow falls straight onto your sleeve in windless air.“ · sense „Stillness lets you notice what stays hidden.“)
9. Gebo P3 — You stand where a wave pulls back over cold pebbles as another comes in. Gebo stands for giving without certainty and receiving without debt. You feel the water leave your feet, then return, with no promise that either movement lasts. You may be offering something without knowing what comes back, or receiving kindness you cannot repay at once.
   (plán: moment „The wave draws back as another reaches the shore.“ · sense „You give without certainty and receive without debt.“)

**Co je změřeno (`mer1114.py`, n = 3 na variantu):**
| | produkce A | P1 | P2 | P3 |
|---|---|---|---|---|
| slov (cíl 50–58) | 61, 72, 63 | 54, 59, 58 | 61, 57, 58 | 62, 57, 58 |
| v mezích 50–58 | 0 ze 3 | 2 ze 3 | 2 ze 3 | 2 ze 3 |
| věta s „X stands for“ je | 3., 1., 2. | 3., 3., 3. | 1., 1., 1. | 2., 2., 2. |
| nejdelší doslovný úsek obrazu (slov) | 3, 2, 2 | 3, 3, 2 | 3, 2, 4 | 4, 1, 1 |
| nejdelší doslovný úsek otázky runy v poslední větě | 2, 3, 3 | 5, 2, 2 | 2, 4, 7 | 2, 3, 2 |

1. **Pořadí vět model drží přesně: 9 z 9.** V produkci, kde pořadí dané není, stojí věta o významu pokaždé jinde.
2. **Délka je blíž cíli** (2 ze 3 v mezích proti 0 ze 3). Co to způsobilo, nejde oddělit: zadání je o 40 % kratší, délka stojí jednou
   na konci a čtení má pevné čtyři kroky.
3. **První věta:** P1 pořád začíná popisem místa („You cross…“, „You stand by…“, „You stand at…“) — to pokyn přímo žádal. P2 začíná
   významem. P3 začíná chvílí; u Isy a Geba vlastními slovy (úsek obrazu 1 slovo), u Raidha skoro opsal obraz (4 slova).
4. **Plán ve výstupu funguje a přidává obsah, který ve vstupu nebyl:** u Raidha si model do smyslu sám dopsal „but your direction
   still matters“ a čtení pak mluví o směru, ne o rytmu, který byl zadaný. Limit 8 slov překročil o jedno.
5. **Tvrzení o čtenáři:** žádné čtení neříká nic jako fakt o jeho životě; možnosti jsou podané s „perhaps / may“ (čteno okem, 9 z 9).
   Zákaz studeného čtení tedy v téhle zkoušce nechyběl — na 9 čteních bez oblasti a bez otázky; s oblastí nezkoušeno.
6. **Otázku runy v uvozovkách model opisuje** — Gebo P2 převzal 7 slov za sebou („receive without repaying it at once“). Stojí v zadání
   jako hotová věta; produkce ji má také a přebírá 2–3 slova.
7. **Hranice:** n = 3 na variantu, jedno čtení na buňku, tři runy, jeden úhel, anglicky, bez oblasti; změněno je víc věcí naráz
   (nadpisy, kladné pokyny, pořadí vět, délka zadání) — zkouška ukazuje, jak si model s každým úhlem poradí, ne co z toho působí.
   Jestli jsou čtení lepší, rozhoduje owner.

### 8.4 Owner: „analýza od GPT, se kterou souhlasím“ (2026-11-14, čtvrtá zpráva)
Sdílená konverzace s GPT nad 15 čteními z oddílu 8 → `zdroj-gpt-2026-11-14-kritika-obrazu.md` (ownerova slova, závěry GPT, porovnání
s tím, co máme). Jádro: *„Právě ty obrazy mi přijdou jako největší brzda“* (owner); „Nejdříve musí být správně zvolený obraz. Teprve
potom má smysl testovat, jak dobře ho model dokáže interpretovat“ (GPT). Isa — sníh padá a mění vše, to není nehybnost; Gebo — moři
a břehu chybí druhá strana. Z čtení GPT vybírá D u Raidha a Isy, C u Geba; jedna stavba pro všechny runy podle něj nesedí.
Co z toho hned vzniklo: audit celé banky „odehrává se v obraze to, co runa znamená?“ → `audit-deje/README.md` (28 ze 190 sporných;
nástroj je shovívavý — obraz Isy, který owner odmítl, pustil).

### 8.5 Oprava: čtení BEZ OBRAZU (2026-11-14, pátá zpráva)
**Owner k 8.3:** *„proč je všude obraz, když jsem říkal, že tam žádný být nemá? dostal jsi jasné zadání bez obrazu! dostal jsi čtení,
jak má vypadat.“* **Chyba CODE-read:** owner v 8.2 řekl, že se mu popis obrazu nelíbí a které věty se mu líbí (bez scény) — a všechny
tři varianty P1–P3 obraz přesto měly. Zadání „bez obrazu“ a ownerův vzor stavby (popis runy · co se na základě runy může v člověku
odehrávat · na co se může zaměřit) stály od 14:40 téhož dne v `RUNAR_BACKLOG.md` u „Rune of the Day“ (zapsala CODE-tree) — před
zkouškou jsem to nedohledal. Zkouška 8.3 tedy neodpovídá na to, co owner chtěl; platí z ní jen měření pořadí vět a délky.

**Nová zkouška:** tytéž tři runy, systém = produkce, v zadání **žádný obraz ani stránka z banky**; zdroj významu = popis runy z appky
(`UI_TEXT.en.coll_rune`, 1. a 3. odstavec; 2. mluví o obraze, proto ven; 4. = otázka runy). Zadání říká: „It contains no scene: no
place, weather, object or animal.“ 9 volání solu. Skladatel `zkouska-1114/sloz1114n.js`, úlohy `u1114_bezobrazu.json`, výsledky
`u1114_bezobrazu_vysledky.json`.
- **N1 tři části** (ownerova stavba + konec z v2): 1 „X stands for“ · 2 co se v člověku může dít, co je nebo chybí · 3 „You can…“ na
  co se může podívat · 4 dvě možnosti.
- **N2 bez pořadí:** pojmenuj runu, řekni, co je, a zůstaň u toho, jaké to může být v životě; konec dvě možnosti.
- **N3 viditelný plán:** napřed do výstupu smysl (do 8 slov) a dvě tváře runy (do 12 slov), pak čtení.

**Čtení (doslova):**
1. Raidho N1 — Raidho stands for a course you have already begun, whose direction becomes clearer as you go. You may feel steady in it, or you may no longer know why you continue. You can notice whether your reasons still feel like your own. Perhaps this course still matters to you, or perhaps you keep going because you once began.
2. Isa N1 — Isa stands for silence when something that once moved has come to a halt. You may feel unable to make progress, though this pause need not mean an end. You can notice what remains unclear when you stop pressing for change. You may be waiting for the right time, or you may be ready to leave something as it is.
3. Gebo N1 — Gebo stands for a gift freely given and received, with no debt between you and another person. You may feel close to someone, or you may feel that kindness comes with a price. You can notice whether you give freely and whether receiving kindness makes you uneasy. Perhaps you can give without expecting anything back, or perhaps you can receive without rushing to repay; only you know which feels harder.
4. Raidho N2 — Raidho is the way you have already begun, shaped by each step rather than set out in advance. You may only see its course when you look back, and a change of direction may not make sense yet. You may find yourself continuing because you chose this way once. You may still want where you are going, or you may no longer want it.
5. Isa N2 — Isa is silence, when something that was moving comes to a halt. You may feel this in a conversation that goes quiet or a decision that stays unresolved. The pause need not mean an end; something may still be changing beyond your notice. You may be waiting for time, or seeing what still matters to you.
6. Gebo N2 — Gebo speaks of a gift freely given and freely received, with no debt between you. You may want to give something, yet hesitate because you cannot know what comes back. Or you may find it hard to receive without offering something at once. Perhaps you are ready to give without return, or perhaps you need room to receive.
7. Raidho N3 — Raidho stands for a course already begun, whose shape you see more clearly in hindsight. You may find that what once felt right still matters, even when your reasons change. You may also find yourself continuing because you have continued for so long. You may be moving toward what you want, or staying with a choice that no longer fits.
   (plán: sense „Your course takes shape as you continue.“ · faces „You may feel purposeful, or bound by an earlier choice.“)
8. Isa N3 — Isa stands for silence when what once moved comes to a stop. You may feel that pause as room to notice something you have missed, or as a limit you cannot yet explain. Stillness does not always mean an ending, and change may continue beyond your view. You may be waiting for the right time, or you may be avoiding what you already see.
   (plán: sense „Silence when movement stops.“ · faces „A pause that protects; a pause that confines.“)
9. Gebo N3 — Gebo stands for giving and receiving without keeping score. You may feel ready to offer something, though you cannot know whether anything comes back. You may also find it hard to accept care when you cannot repay it at once. Perhaps you are willing to give freely, or perhaps you are learning to receive without debt.
   (plán: sense „A gift freely given and freely received.“ · faces „You give without keeping count, or receive without owing.“)

**Co je změřeno (n = 3 na variantu):**
1. **Scéna:** žádné z 9 čtení nemá místo, počasí, předmět ani zvíře (strojově hledaná slova scény: jediný nález „step“ u Raidho N2,
   převzaté z popisu runy „each step“).
2. **Délka** (cíl 50–58): N1 58, 60, 70 · N2 64, 56, 58 · N3 60, 64, 56 → v mezích 1, 2 a 1 ze 3. Čtyři věty 9 z 9.
3. **Opisování popisu runy** (nejdelší doslovný úsek): Isa N1 a N2 po 5 slovech („need not mean an end“), Raidho N2 4, jinak 1–2.
4. **Tvrzení o čtenáři:** všechno je podané s „may / perhaps“ (čteno okem, 9 z 9); žádná rada. Gebo N1 přidalo dovětek „only you know
   which feels harder“ a vyšlo nejdelší.
5. **Plán (N3)** si u Raidha tentokrát nic nepřidal; dvě tváře runy z plánu se pak objeví ve 2. a 3. větě.
6. **Hranice:** n = 3, jedno čtení na buňku, anglicky, bez oblasti a otázky. Bez obrazu nese čtení jen popis runy — u téže runy bude
   vstup pokaždé stejný, takže pestrost mezi čteními téže runy tahle zkouška neměří a nic ji nezaručuje. Jestli jsou čtení dobrá,
   rozhoduje owner.

**Upřesnění ownera (týž večer):** *„špatně adresovaný problém. spletl jsem session. tohle musím pročíst znova.“* Výtka „bez obrazu“
tedy nepatřila téhle zkoušce (zadání bez obrazu je Rune of the Day u CODE-tune). Odstavec „Chyba CODE-read“ výš proto neplatí jako
ownerův soud o 8.3; owner si 8.3 teprve přečte. Čtení N1–N3 zůstávají jako vedlejší doklad, jak sol píše bez obrazu — nikdo si je
pro tenhle lab nevyžádal.

