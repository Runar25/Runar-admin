# Výklady: myšlenka ✦, oprava závěru Yggdrasilu, dynamika (CODE-read 2026-12-06, k ownerovi)

**Vlastní jen:** návrh myšlenky ✦ pro výklady (Norny, Kříž, Podkova, Yggdrasil), opravu závěru Yggdrasilu a návrhy dynamiky výkladů.
Závěry výkladů vlastní `docs/eval/2026-12-05-zakazy-audit/zavery-spreadu.md`. Myšlenku ✦ u single vlastní `v2/runar-character.js`.
Odchod ✦ z výkladů je zapsaný v RUNAR_DECISIONS.md 2026-12-03 (2).

**Otázka:** jak má výklad skončit myšlenkou ✦, kterou si člověk odnese, a co do výkladu vnese dynamiku, jakou má single?
**Stav:** owner 2026-12-06 vybral: ✦ bez obrazu, význam sdělení (ne V1–V3 doslova) a oprava závěru Yggdrasilu → v5.44 (DECISIONS 2026-12-06 (6)); dynamika D1, D3, D4 po jedné, D2 (úhel) ne.

## Odkud to jde
- Owner 2026-12-06 nad prvními čteními s novými závěry (Kříž efdab89b, Yggdrasil f805890a, Norny 71742903): *„čtení zní dobře. hezký příběh
  a dobře se čte, ale to je celé. v single je větší dynamika.“*
- Hlášení 6e86f8a6: ✦ by ve výkladech měla být. Hlášení 9761c318: udělat ji z poslední věty, víc jako u single. Hlášení b3611915: hezký
  příběh, kromě něj nic, opakované „You see“.
- Owner na otázky 1–3: (1) *„důvod už nevím. každopádně cítím, že to tam patří po tom, co jsme včera vymysleli s Gemini, a myšlenka jako
  nosič toho, co si má seeker odnést speciálně z dlouhého příběhu, mi přijde ještě víc důležitá.“* (2) *„nechal bych konec, jak je, zatím
  kromě Yggdrasilu … myšlenka musí mít například význam té runy čtený z obrazu … je to závěrečná myšlenka a měla by říct, co si má uživatel
  odnést z toho čtení … musí to hodně vystupovat a zapůsobit na seekera.“* (3) *„ano“* (návrh dynamiky).
- Včerejší rozhovor s Gemini: `docs/eval/2026-11-26-v4-sfery/konzultace/zdroj-gemini-kruh-2026-12-05.md`, Gemini 7 a 8 (✦ = hlavní pointa,
  princip runy převedený do postoje, bez rozkazů a útěchy, stopa hmoty, kolem 10–16 slov). Owner 8: *„myšlenka … i Hagalaz a Isa je moc
  zajímavá a přijde mi, že jsi to řekl Rúnarovým hlasem.“*
- Hranice z DECISIONS 2026-12-05 (12): pointa smí, verdikt o životě ne. Zkouška: dá se věta říct, aniž víme cokoli o čtenářově životě?

## 1. Proč závěr Yggdrasilu nevyšel (příčina v zadání, ne v modelu)
Formát výkladu chce JSON: jeden objekt na runu v pořadí pozic, texty za sebou dávají jedno čtení. Poslední věta tedy musí ležet v textu
deváté runy (Hel). Model ji spojil s obrazem deváté runy (Ingwaz, semínko) a skončil runou, ne celkem:
*„You have opened the door to light, but what grows there remains unseen.“* Totéž hrozí u Podkovy (poslední pole = runa 7). U Kříže
a Norn nehrozí, tam má poslední runa závěr nést.
**Návrh doplnit do závěru Yggdrasilu (a Podkovy):** EN *„This closing sentence comes after the ninth rune's part, at the end of its text:
step back from that rune to the whole tree.“* IS znění se napíše a ověří po ownerově ano.

## 2. Myšlenka ✦ ve výkladu — tři varianty k vyzkoušení
Ukázky napsal CODE-read k dnešním třem čtením, ne model. Do zadání nepůjdou, model by je opsal (RUNAR_DESIGN „Slova, která dáváme
modelu“ bod 10).
| | V1 — princip klíčové runy čtený z obrazu | V2 — závěr celého čtení jako obecná pravda | V3 — otázka ze závěru (jako u single) |
|---|---|---|---|
| Kříž (střed Ansuz, sáně) | *A sled stays straight only while the call between two hands still carries.* | *Two hands on one sled go further than either pulls alone.* | *Whose call keeps your hands on the same sled?* |
| Norny (Skuld Perth, třpyt pod bahnem) | *What lies under silt is not lost; it waits for the water to clear.* | *Hidden things come up in the moments the water rests.* | *What would show if the water settled for a while?* |
| Yggdrasil (Midgard Thurisaz, dveře a vítr) | *A door held open against the wind lets in the light, not the calm.* | *Light fills a room at its own pace, however wide the door is thrown.* | *What have you let in that still needs time to reach the corners?* |
Klíčová runa ve V1 = táž, ze které ✦ brala do 2026-12-03: Kříž střed, Norny Skuld, Podkova runa 7, Yggdrasil runa 4 (Midgard).
Rozdíl proti tehdejší ✦: má nést závěr celého čtení, ne jen jednu runu.

## 3. Dynamika — co by ve výkladu neslo zlom
Zadání dnes chce jeden plynulý příběh: „Each rune takes up what the one before it left off — one continuous weave, never a list“ a jeden
obraz nesený celým čtením. Nic v něm nenese zlom. Single má navíc losovaný úhel, plán vět a ✦.
- **D1 — zlomová pozice:** u každého výkladu jedna pozice, kde se v obraze něco změní nebo vzepře (Kříž výzva, Norny Verðandi, Podkova
  překážka, Yggdrasil kmen).
- **D2 — úhel pro celý výklad:** los z úhlů jako u single, odkud se na celou scénu díváme.
- **D3 — obraz se posune:** druhý obraz smí přijít, „táž scéna o krok dál“. Ve výkladu by musel přijít jednou, u zlomové runy.
- **D4 — obrácená páka:** ubrat větu „one continuous weave, never a list“. Když se dynamika zvedne, nesla ji ta věta.
Bez API nejde žádnou z variant změřit na modelu. Zkouší se nasazením a čtením v appce, po jedné.

## Hranice
Návrh, neměřený. „You see“ 6× jen v čtení f805890a; v dalších 24 EN výkladech za 90 dní 4× celkem.

## 4. Ownerova volba (2026-12-06) a co se nasadilo
- Owner k ukázkám: *„dvě ruce určitě není potřeba pořád používat, to nemá být doslovný posun slov do myšlenky, právě že v myšlence nemá být
  obraz vůbec přítomný, má to být význam toho sdělení!“* Ukázky V1–V3 nesly slova obrazu (sáně, bahno, dveře), proto žádná neplatí doslova.
- **v5.44 ✦ výkladu** (EN): *„… a single sentence of at most 12 words: the point of this whole reading, the one thing the seeker takes away.
  It carries what <runa> is in this reading. Say it as a plain truth about how things are: no picture, no scene and no object from the reading,
  and name no rune. Not a question, no advice about their life, no claim about what they feel or know, no comfort.“* IS psáno islandsky
  (Greynir 0 nálezů, korpus v komentáři u `THOUGHT_LINE_VYKLAD` ve `v2/runar-character.js`). Zdrojová runa: Kříž střed, Norny Skuld, Podkova
  runa 7, Yggdrasil runa 4. Dostane ji tarif s `reading_thought` (jako u single).
- **v5.44 Yggdrasil:** do závěru přibylo *„This closing sentence comes after the ninth rune's part, at the end of its text: step back from that
  rune to the whole tree.“* / *„Þessi lokasetning kemur á eftir hluta níundu rúnarinnar, í lok textans. Þar víkur hún frá þeirri rún að
  heildinni.“* Podkova zatím beze změny (owner: konec nechat, kromě Yggdrasilu).
- Dynamika: owner *„4. můžeme zkusit. 5. úhel do toho dávat nebudeme. 6. můžeme zkusit. 7. může to být cesta. musíme zkoušet jednu po druhé,
  ať v tom není guláš.“* → D1, D3, D4 po jedné, až owner přečte čtení s v5.44.

