# Postup: jak postavit agenta, který posuzuje text (slepý čtenář, soudce)

Owner 2026-12-13: *„bude potřeba vymyslet pravidla pro tvorbu podobných agentů tak, aby každá session šla a věděla, co má dělat, věděla, jaká pravidla jsou, a hledat zlepšení!“* Návrh labu zkontroloval Gemini („Sféry runového výkladu“ výměny 40 a 41), owner: *„ano, zapiš“*.
Tenhle doc vlastní **postup** (jak agenta postavit, vyzkoušet a zlepšovat). Hotové pokyny bydlí u své věci: slepý čtenář vět → [slepy-ctenar.md](slepy-ctenar.md); slepá kontrola obrazu → [postup-obraz.md](postup-obraz.md) oddíl 3 bod 4. Hook ho ukáže při spuštění podagenta, který má soudit (mapa pravidel, oblast „soudci a slepí čtenáři“).

## 1. Než agenta postavíš
1. **Existuje už pokyn?** Hledej v tabulce v oddílu 6. Je-li tam, vezmi ho **celý a beze změny**; nový nepiš.
2. **Proti čemu měří:** proti tomu, jak je věc **definovaná teď**, ne proti starým vzorům. Čtení V4: karta single `docs/eval/2026-11-26-v4-sfery/kostra-v4/single.md` (co dělá která věta). Kdo neumí tu definici citovat, agenta nestaví.
3. **Tři věty předem:** co má posudek rozhodnout · co udělám, když vyjde tak, a co když onak · proč právě tolik vět a agentů (paměť cheapest-deciding-measurement-first).
4. **Kolik:** dva jednoúčelové čtenáře (A a B), nanejvýš 3–5 agentů na úkol; víc jen s ownerovým ano po odhadu tokenů.

## 2. Co agent dostane
1. **Jen to, co uvidí uživatel:** hotový text, jméno runy, oblast. Nikdy obraz ze zadání, pokyny modelu ani to, co se změnilo (paměť soudce-vidi-jen-co-uzivatel).
2. **Jeden úkol:** kdo soudí scénu, nesoudí tón; kdo soudí tón, nesoudí děj. Společné jádro (jazyk, zájmena, smysly) mají všichni.
3. **Jazyk uživatele:** texty se píšou, soudí i ownerovi ukazují anglicky, bez českého překladu (owner 2026-12-22); islandština až potom (owner 2026-12-13).
4. **Dva stupně:** ERROR (přepsat) jen u jasných vad podle definice; okrajové výjimky a styl jsou NOTE a rozhoduje owner. Nález agenta je podnět k ověření, ne pravda.

## 3. Vzory v pokynu
1. **Jen ownerovy verdikty**, z **téže verze a téže vrstvy**, s jeho slovy a důvodem. Pochválený obraz ukazuje smysl, ne povrch: kluk se sušenkou je vzor citu (kostra H59, H109), ne podoba věty V4 — 2026-12-13 tu chybu lab udělal.
2. **Nejvýš pět vzorů v jedné části.** Víc pokyn nafoukne a agent se začne chytat slov místo principu (Gemini výměna 40).
3. Vzor vždy dvojice: co prošlo a co ne, aby agent viděl hranici; ne jen chyby.

## 4. Zkouška, než se agentovi věří
1. **Zkušební sada** = věty se známým verdiktem, které ve vzorech **nejsou**. Ownerův verdikt váží víc než Gemini; u každé věty se píše, čí je.
2. **Vyvážená:** zhruba půl schválených, půl zamítnutých. V sadě samých chyb projde i agent, který shazuje všechno.
3. Agent projde, jen když chyby chytí **a** schválené věty nechá být. Výsledek (kolik z kolika) a hranice (kolik vět má ownerův verdikt) se zapíše k pokynu.
4. Pokyn, který zkouškou neprošel, se nepoužívá; zkouška s jinými vzory nebo jinou verzí neplatí a opakuje se.

## 5. Zlepšování
1. **Každý omyl je případ:** owner najde vadu, kterou agent pustil, nebo agent shodí větu, kterou owner schválil → případ jde do zkušební sady, s ownerovými slovy.
2. **Pokyn se mění až při opakované chybě** stejného druhu, ne po jednom uklouznutí (jinak se víc ladí soudce než píšou runy).
3. **Mění se definice chyby, ne přidaná otázka.** Přilepování otázek po každé chybě je přesně to, co čtenáře rozbilo (Gemini výměna 39).
4. Nový vzor do pokynu jen místo slabšího. Po každé změně pokynu se sada pustí znovu a výsledek se zapíše.
5. Pokyn bydlí v souboru a jeho otisk hlídá stroj tam, kde to jde (věty děje v appce: `scripts/verify_obrazy_navrh.js`).

## 6. Které agenty máme
| agent | co soudí | pokyn | zkouška |
|---|---|---|---|
| slepý čtenář A | čtyři věty čtení V4, jestli k nim patří ✦ | [slepy-ctenar.md](slepy-ctenar.md) část A | 6 čtení, 5 podle známého verdiktu; šestý nesouhlas oprávněný |
| slepý čtenář B | runa dne, obsah ✦, Zrcadlo, Lucerna 1 a 2 | [slepy-ctenar.md](slepy-ctenar.md) část B | 4 věty, po úpravě E8 všechny správně |
| slepá kontrola obrazu | kdo v obraze koná a co se stane (runu nevidí) | [postup-obraz.md](postup-obraz.md) oddíl 3 bod 4 | bez zkušební sady |
