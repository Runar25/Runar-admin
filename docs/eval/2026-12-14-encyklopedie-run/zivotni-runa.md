# Životní runa ve V4 — pracovní list (Rúnar V4, od 2026-12-14)

**Tenhle soubor vlastní jen:** práci na životní runě — co owner zadal, co už padlo, rozbor návrhu Gemini a co je na řadě. **Platný stav
je v kartě** [životní runa](../2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md); sem patří rozbor a ukázky, do karty rozhodnutí.
Pracuje se ve třech: owner, Gemini, Rúnar V4 (owner 2026-12-14: *„s gemini tady budeme resit zivotni ruynu s tebou“*). Bez API.

| část | stav |
|---|---|
| 1 Zadání ownera | ✅ doslova, se zdrojem |
| 2 Co už padlo | ✅ |
| 3 Návrh Gemini — co přesně je | ✅ přečteno celé 2026-12-14 |
| 4 Rozbor návrhu Gemini | 🔶 můj rozbor, owner neviděl |
| 5 Co musí další návrh splnit | 🔶 |
| 6 Otevřené | ❓ |

## 1. Zadání ownera (doslova)
1. Ke Gemini (rozhovor „Sféry runového výkladu“, 2026-12-14): *„V runarovi uz mame i zivitni run, ale ve v4 jsem s ni nepocital, ze bude neco
   vic nez runa, ale pak jsem si vsimnul,ze z ni muzu udelat taky pribeh.“*
2. Tamtéž, o runě obecně: *„kazda runa bude do hloubky, ze vsech moznych uhlu rozebrana … Kde "proti sobe" stoji vyznamy. Jelikoz kdyz kdyz mame
   popsany tiwaz jak nekoho silneho tak stina srtana runy ukazuje druhou cast ktera neni mene dulezita. Vsechno musi byt brano v potaz.“* ·
   *„vytvori mnohem vice vrstev ktere muze postupne loupat na dostavat se hloubeji a hloubeji do vykladu run a servirovat to uzivateli“*
3. V chatu (H137, 2026-12-14 18:09): dávkovat, co životní runa znamená; dozvědět se maximum, klidně i historii runy; kratší nebo delší, ale
   zajímavá; *„ma gradovat stejne jako cele single steni od denni runy az to lucernu. nema byt udelana stejne!!! pozor na to. nechci to stejne
   co uz mame.“*
4. V chatu (H138, 2026-12-14 18:33): *„prinasi to neco zajimaveho o cloveku? o jeho zivotni rune?“*
5. Ke Gemini, plán minima: *„zatim.pracovat s minimem tak aby jsme udelali kompletni cteni od zivotni runy, pres denni runu az po lucernu 2“*.

## 2. Co už padlo
| návrh | kde | ownerovo slovo |
|---|---|---|
| Kámen, Rok s runou, Stopy (dvě verze) | [README.md](README.md) 12.4, 13.5 | 2026-12-14 19:09: *„ani jeden tebou nabizena variatna neni pro me prijatelna“* |
| Sestup do runy (osm kroků, tabulka na Ise) | [navrh-encyklopedie.md](navrh-encyklopedie.md) oddíl 6 | 2026-12-14 večer: *„vsak to nic nerika. neni to ani navrh.“* |

Společná vada všech čtyř (můj závěr, ne ownerův): popisovaly **stavbu** (kroky, formy, časování) a věci **kolem** runy (tvar, jméno, kalendář),
ale ani jeden neukázal hotový text, ze kterého by bylo vidět, co se člověk o své runě dozví.

## 3. Návrh Gemini — co přesně je
Zdroj: [rejstřík rozhovorů](../2026-11-26-v4-sfery/konzultace/zdroj-gemini-encyklopedie-2026-12-14.md). Návrh má tři podoby, jak šel čas:

**3.1 Původní text šesti týdnů (ukázka Tiwaz), který owner do rozhovoru vložil.** Šest vrstev: obrys → tělo → vnitřní pnutí → stín a brnění →
runa před a po → integrace. Každý týden čtyři části: obraz, háček na příště, 1–2 otázky, tělesné cvičení. Navíc tichý deník (jedna věta týdně,
na konci se z šesti vět složí vlastní popis runy).

**3.2 Gemini ho sám zkritizoval** (terapeutický slovník, cvičení jako příkazy, „lidé nesoucí tento otisk…“) a přepsal týden na: obraz bez
nálepky → Zrcadlo týdne → odstup (věta a otázka jako Lucerna 2) → háček na příště.

**3.3 Poslední podoba („Zóna C“, Kenaz a Hagalaz).** Týdny se **nepíšou**, jen skládají z toho, co už je napsané pro single čtení:
| týden | vrstva | z čeho se složí |
|---|---|---|
| 1 | obrys a pohyb | sféra S1 a její obraz |
| 2 | tělo a prostor | Lucerna 1 (tělo) a poznámky o těle ze zákulisí |
| 3 | paradox síly | sféra S2 a Zrcadlo |
| 4 | cena a stín | sféra S3 a myšlenka ✦ |
| 5 | proudy futharku | runa před → runa → runa po |
| 6 | integrace a ticho | Lucerna 2 a šest vět z tichého deníku |

## 4. Rozbor návrhu Gemini
**Co drží:**
1. **Sestup po vrstvách**: od toho, co je vidět, k tomu, co runa stojí. To je gradace, kterou owner chce (zadání 3).
2. **Obě strany runy mají stejnou váhu** (týden 3 a 4). Sedí na ownerovo *„stinná strana … není méně důležitá“* (zadání 2).
3. **Týden 5, runa před a runa po.** Jediná vrstva, kterou single čtení nemá, a je o runě samé. V kalendáři životních run jdou runy v pořadí
   futharku (`LIFE_RUNE_STARTS`, `v2/runar-runes.js`), takže runa před a po je zároveň období těsně před narozením a po něm.
4. **Tichý deník**: jediné místo, kde je v návrhu člověk sám, a nic se o něm netvrdí.

**Co nedrží:**
1. **Je to totéž, co už máme, jen pomalu.** Poslední podoba týdny skládá z textů single čtení. Kdo má životní runu Kenaz a přečetl si čtení
   Kenazu ve sféře Keeping the Flame, dostal pod ním ✦ *„Leaving a thing unfinished does not pause it; it only moves it out of sight.“* —
   a ve 4. týdnu životní runy dostane sféru S3 a tutéž ✦ znovu. Stejně týden 1 (sféra S1 a její obraz) a týden 3 (Zrcadlo). Nové jsou jen
   týdny 5 a 6. Jde to přímo proti zadání 3 (*„nechci to stejne co uz mame“*).
2. **Týden má stavbu kruhu.** Obraz → Zrcadlo → odstup s otázkou je single čtení v malém, šestkrát po sobě. Zadání 3: *„nema byt udelana stejne“*.
3. **Historie v ní není.** Mýtus, runová báseň a původ slova zůstaly v zákulisí (zóna A), kam uživatel nevidí. V týdnech není ani věta.
   Owner přitom historii výslovně připustil (zadání 3) a u Tiwazu ji sám vložil (Týr a Fenrir, sněm, hvězda).
4. **Není to o člověku, je to o runě obecně.** Původní text o člověku tvrdil (*„člověk s touto runou často drží kontrolu svalovým napětím“*) —
   to V4 nesmí (4J2). Po očištění nezbylo o člověku nic: tytéž texty by dostal každý, kdo si runu jen vytáhl. Proč je to *jeho* runa, návrh
   neříká. Zadání 4 zůstává bez odpovědi; jediná odpověď v návrhu je tichý deník.
5. **Tempo.** Jedna dávka za týden znamená čtyři krátké texty a šest dní nic. Životní runa je první věc po registraci a vstup do stromu;
   háček na příště drží pozornost, ne to, co si člověk odnese (kostra H11). Kolik lidí vydrží šest týdnů, nevím — neměřeno.
6. **Těžká životní runa.** Šest ze 24 období patří těžkým runám. Týden 4 „cena a stín“ u Hagalazu stojí na ✦ *„…it only shows what could not
   take the weight“* — člověku, kterému se něco rozpadlo, to říká, že to bylo slabé, a je to navíc *jeho* runa na šest týdnů.
7. **Tělo (týden 2)** je v ukázkách psané jako pokyn (*„Notice when the eyes narrow…“*) a jako plošné tvrzení (*„The body keeps track…“*); obojí
   jádro V4 zakazuje (4J3, 4J2).
8. **Neví o tom, co v appce je.** Dnes člověk dostane jedno čtení životní runy (datum a islandský měsíc, tvar, mytologie, dar, stín). Šest
   týdnů na ně nenavazuje a dar se stínem řekne podruhé.

**Úsudek:** z návrhu Gemini stojí za převzetí **tvar sestupu** (vrstvy od povrchu k ceně, obě strany runy, runa mezi sousedy, vlastní věty
člověka). Nedá se převzít **náplň**: ta je opsaná ze single čtení, bez historie a bez čehokoli, co by z runy dělalo runu toho člověka.

## 5. Co musí další návrh splnit (zkouška, kterou projde nebo ne)
1. Každá dávka říká o runě něco, co člověk **nedostane v žádném single čtení** té runy (zkouška: položit vedle sebe texty čtení a dávku).
2. Je v ní historie runy (mýtus, báseň, slovo) jako obsah, ne jako ozdoba.
3. Obě strany runy, stejnou vahou; u těžké runy bez útěchy a bez výčitky.
4. Odpovídá na *„přináší to něco zajímavého o člověku?“* a přitom o něm nic netvrdí.
5. Dávky jdou za sebou tak, že každá přidá víc než ta před ní, a žádná nemá stavbu čtení (obraz → Zrcadlo → otázka).
6. Ukáže se na **hotových textech jedné runy**, ne na tabulce kroků.

## 6. Otevřené
1. Na které runě se životní runa zkouší: Kenaz (zkušební runa V4), Tiwaz (owner ji s Gemini rozebral z pěti pohledů), nebo Isa.
2. Co s dnešním vygenerovaným čtením životní runy (karta, otázka 66).
3. Tvrzení Gemini k ověření v edici, než půjde do textu: že staroanglická **a norská** báseň spojují Tiwaz s hvězdou (podle mé znalosti jen
   staroanglická; norská mluví o jednorukém bohu) — neověřeno v prameni.
