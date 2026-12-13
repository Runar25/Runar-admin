# Kostra stromu života — návrh (2026-12-13, CODE-tree)

**Vlastní jen:** co o stromě platí **teď**, podle částí stromu, a co z toho přežije přechod čtení na V4. Je to **návrh**: dokud ho owner
neschválí, kánon zůstává `RUNAR_TREE.md`. Po schválení ho tahle kostra nahradí a starý text půjde do `docs/archive/tree/`.

**Proč vznikla** (owner 2026-12-13): `RUNAR_TREE.md` má 83 kB a vrství přes sebe modely z července až listopadu; platné věty stojí vedle
zrušených a nedá se z něj vyčíst, jak strom dnes vypadá. Pravidlo čtení: **novější datovaný záznam ruší starší** (`RUNAR_DECISIONS.md`).

**Jak psát:** řádek = co platí a proč, vlastními slovy. ✅ rozhodl owner · 🔶 návrh, owner neschválil · ❓ otevřené (jen oddíl 7).
Zdroj v závorce: **D** = `RUNAR_DECISIONS.md` s datem. Měření, zkoušené slepé uličky a postup stavby sem nepatří (zůstávají v archivu a v D).

## 1. Co strom je
- ✅ **Strom je člověk.** Kmen je on (životní runa), všechno ostatní vyrostlo z jeho čtení. Strom je obraz týchž dat, která leží v deníku
  (D 2026-07-30).
- ✅ **Zrcadlo pozornosti, ne věštba.** Ukazuje, kam člověk dává pozornost; nic nepředpovídá a nehodnotí (vyvážený strom není „lepší“).
- ✅ **Opírá se o to, co člověk zadal, ne o to, co mu padlo.** Tah runy je náhoda; vzorec z náhody by byl výmysl. Co o člověku něco říká,
  jsou jeho volby (D 2026-07-30, vrstva významu).
- ✅ **Co vyrostlo, se nehýbe.** Místo je dané při vzniku, strom roste na špičkách a do tloušťky; s novým čtením nic nepřeskočí.
- ✅ **Každá větev nese runu.** Ozdobné větve bez významu nejsou (D 2026-09-28).
- ✅ **Nový vstup = jen souřadnice na osách.** Nová oblast nebo typ čtení nemá vyžádat přestavbu (princip „otevřenost“, 2026-07-04).

## 2. Jak strom dnes vypadá (části)
Strom je kresba z **pramenů**: jeden pramen jde od špičky kořene kmenem do větve. **Listy, květy ani jizvy strom nemá.**
| část | co je a co ji tvaruje | zdroj |
|---|---|---|
| kmen | svazek pramenů; člověk sám. Životní runa (přes svůj živel) dává tloušťku, prohnutí a vlnitost, **výšku ne**. Je nejtlustší u země a s každým odchodem ramene zeštíhlí. Roste s počtem čtení a s rozpětím ramen | ✅ D 2026-10-01, 2026-10-05 (4) |
| rameno | hlavní větev z kmene. **Rameno = strana × zóna:** na každé straně tři (dole minulost, uprostřed přítomnost, nahoře budoucnost) a k tomu vrchol. Založí ho první čtení, které tam patří | ✅ D 2026-10-10 (38) |
| vedlejší větev | další živel na témž místě; vyrůstá z ramene. Dohromady nejvýš 25 větví | ✅ D 2026-10-10 (38) |
| větvička | jedno čtení. Visí na svém místě, tvar má od své runy, strany se kolem větve střídají | ✅ D 2026-10-05 (12), 2026-10-09 (16) |
| kořen | každá větev má svůj. Tři zakládací Norny jsou tři hlavní kořeny. Kořen se smí natočit, ohnout a prodloužit, nikdy předělat | ✅ D 2026-10-10 (23), (30), 2026-10-11 (13) |
| barva | živel runy (oheň, voda, vzduch, země, stín). Prázdná runa je běžná runa stínu | ✅ |
| délka a tloušťka | délka podle počtu čtení na místě, tloušťka podle stáří | ✅ D 2026-10-10 (44) |

## 3. Co dnes který vstup čtení dělá
| vstup (v2) | co ve stromě dělá | ve V4 |
|---|---|---|
| runa | tvar větvičky; první runa místa dá tvar větvi | **zůstává** |
| živel runy | barva; druhý živel na místě = vedlejší větev | **zůstává** |
| ætt runy | charakter růstu (plynulý, uzlovitý, řízený) | **zůstává** |
| oblast života | **strana**: nitro vlevo (Healing, Family, Inner Growth), svět vpravo (Purpose, Career, Spirituality); Love, Crossroads a čtení bez oblasti jdou na lehčí stranu | ⛔ před čtením **mizí** |
| záměr (kdy) | **výška**: minulost dole, přítomnost uprostřed, rozhodnutí před sebou nahoře | ⛔ **mizí** |
| seeking | kam míří konec větvičky, tvar celé větve a jejího kořene | ⛔ **mizí** |
| pozice ve výkladu | výška (Norny 1–3, Kříž, Podkova, Yggdrasil mají tabulku míst) | zůstává, dokud výklady běží na v2 |
| pořadí a počet čtení | růst: výška kmene, délka větví, stáří | **zůstává** |
| návrat runy | prohloubí kořen té runy; čtení o minulosti a nitru víc | zůstává jen návrat |
| životní runa, zakládací Norny | kmen; tři první prameny a tři hlavní kořeny. Bez založení strom neroste | **zůstává** |

**Co z toho plyne:** tři vstupy, které dnes dávají stromu tvar (strana, výška, zakončení), V4 před čtením nemá. Z dnešního stromu by ve V4
zbyly jen barvy a tvary run, tedy náhoda z tahu. To odporuje oddílu 1.

## 4. Stav v appce
- ✅ Strom v appce kreslí týž kód jako lab (port 2026-10-11) a vidí ho **jen admin**; puštění testerům čeká na ownera.
- ✅ Runy bere z políčka runy (jednoduché čtení) nebo z políčka a krátkého textu (výklad); staré THE GATHERING ve stromě nejsou (D 2026-11-14 (1)).
- ✅ Kreslí se na pozadí po čtení a obrázek se ukládá; posuvník ukazuje historii po čteních.
- ✅ Runa dne do stromu nejde (owner 2026-11-14).

## 5. Vrstva významu (co strom člověku říká)
- ✅ směr: popis větve hlasem Rúnara mluví o tom, co runy říkají dohromady; větev je jen místo, kde visí. Bez obrazu, bez počtů, tři výšky
  (D 2026-10-09 (19); zkouška 2026-11-14 v BACKLOGu).
- ✅ směr: zvířata stromu (orel, veverka, had) až později; každé by řeklo, co ze svého místa vidí.
- 🔶 Gathering (vzorec přes víc čtení) postavený není; má stát na vstupech člověka, ne na runách.
- ❓ hypotéza ownera: stáří čtení se pozná polohou na větvi (staré u kmene, nové ve špičce), takže popis může mluvit o jednom období.

## 6. Stavba, která unese změnu čtení (návrh)
🔶 Celý oddíl je návrh labu.
1. **Tři vrstvy.** (a) **Záznam čtení pro strom**, uložený jednou při čtení. (b) **Tabulka převodu**: které pole záznamu krmí kterou osu.
   (c) **Kreslení**, které zná jen osy a o názvech polí neví nic. Změna čtení je pak změna tabulky, ne přestavba kreslení.
2. **Osy, které kreslení potřebuje:** co (runa, živel) · kdy (pořadí) · **strana** (−1 nitro … +1 svět, nebo „bez strany“) · **výška**
   (−1 minulost … +1 budoucnost, nebo „bez výšky“) · **zakončení** (čtyři tvary, nebo žádný) · síla (kolikrát).
3. **Chybějící osa nesmí strom rozbít.** Už dnes platí „co chybí, doplní strom sám“ (D 2026-10-09 (10)): čtení bez strany jde na lehčí stranu.
   Totéž pravidlo se rozšíří na výšku a zakončení.
4. **Dnes** názvy polí do kreslení prosakují (tabulka oblastí v `runar-branch.js`, převod seekingu v `runar-tree.js`). Krok k téhle stavbě
   je vytáhnout je do jedné tabulky; kresba ownerova stromu se tím nesmí změnit ani o bod.
5. **Čím osy krmit ve V4** rozhodne owner, až bude V4 stát (oddíl 7). Kandidáti z kostry V4: sféra, jeviště z Lucerny 1, nálada, hloubka,
   kam člověk došel, poznámka v deníku. Co každý z nich je, vlastní karty kostry V4 (`docs/eval/2026-11-26-v4-sfery/kostra-v4/`):
   jeviště → `lucerna.md` · sféra → `sfery-a-obrazy.md` a `single.md` · nálada → `emoce.md`. Tady se neopisují.

## 7. Otevřené
| # | otázka | proč |
|---|---|---|
| 1 | Co ve V4 krmí **stranu**? Kandidát: jeviště z Lucerny 1 (výčet vlastní karta `kostra-v4/lucerna.md`) | jeviště zná jen Standard a výš; strom by pak ukazoval tarif |
| 2 | Co ve V4 krmí **výšku**? Čas (minulost · teď · budoucnost) V4 jako vstup nemá | bez výšky rozhoduje jen pořadí vzniku |
| 3 | Co ve V4 krmí **zakončení** větvičky, nebo zmizí? | seeking ve V4 není |
| 4 | Kam patří **sféra**? Je to hlavní volba člověka ve V4, ve stromě zatím místo nemá | oddíl 1: strom stojí na volbách |
| 5 | Mají se čtení z v2 po přechodu překreslit podle nové tabulky, nebo zůstat, jak vyrostla? | „co vyrostlo, se nehýbe“ |
| 6 | Výklady: druhy Kříže jako jedna větev, oblast až z Lucerny 1 (podnět CODE-read 2026-12-13, BACKLOG) | výklady V4 ještě nejsou |
| 7 | Má životní runa hýbat stranou mladého stromu? (otevřené od 2026-09-30) | míchá se se signálem nitro × svět |

## 8. Co neplatí (aby se to nevracelo)
Per-runa pramen 25 = 25 (do 2026-09-28) · větev za každé tažení, „kapradí“ (2026-09-29) · letorosty a ozdobné větve bez runy · duch-větev
Prázdné runy · bonus a trest za pauzu mezi čteními · oblast a seeking ve výšce (2026-10-09) · kořeny jako kopie koruny (2026-10-10 (23)) ·
„dóm“ (2026-10-10 (15)) · váha větve podle počtu vyplněných polí a záloha výšky (2026-11-14) · boughs přestavba · živé síly mezi runami
jako pohyb větví. Podrobnosti: `RUNAR_TREE.md` (do nahrazení), `docs/archive/tree/`, `RUNAR_DECISIONS.md`.
