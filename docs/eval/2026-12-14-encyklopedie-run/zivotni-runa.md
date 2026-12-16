# Životní runa ve V4 — pracovní list (Rúnar V4, od 2026-12-14)

**Tenhle soubor vlastní jen:** historii práce na životní runě — ownerova slova v pořadí, rozbory návrhů Gemini, zamítnuté pokusy a
proč padly. **Není to platný stav.** Platí:
- co o životní runě platí → karta [životní runa](../2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md);
- runa, její význam a texty → heslo [docs/runy/tiwaz.md](../../runy/tiwaz.md);
- jak se to dělá → [docs/postup-zivotni-runa.md](../../postup-zivotni-runa.md).
Pracuje se ve třech: owner, Gemini, Rúnar V4 (owner 2026-12-14: *„s gemini tady budeme resit zivotni ruynu s tebou“*). Bez API.

**Kam se došlo (2026-12-14):** životní runa je portrét runy a stránky, které berou šířku z jejího významu (osm otázek); owner:
*„spravna cesta“*. Příběh o vlkovi zazní jednou, pramen se v textu nejmenuje, otázka runy je jen na konci.

| oddíl | co v něm je | stav |
|---|---|---|
| 1 Zadání ownera | jeho slova o životní runě, doslova | ✅ platí |
| 2 Co už padlo | Kámen, Rok s runou, Stopy, Sestup do runy | ❌ zamítnuto |
| 3–5 Návrh Gemini (šest týdnů) a jeho rozbor | tvar sestupu, proč náplň nejde převzít | historie |
| 6 Otevřené | starší otázky | historie; platné otázky jsou v kartě |
| 7 Ztotožnění a „jazyk archetypu“ | čára mezi povahou runy a typem člověka | ✅ zákaz z 2026-09-27 zůstává, portrét runy ano (H141) |
| 8 Portrét Tiwazu ve dvou podobách | G (typ člověka) × R (portrét runy) | ✅ R — znění je v hesle |
| 9 Objevování životní runy, stránka „cena“ | portrét má pokračování | ✅ směr (H141, H142); „cena“ je schválený text, v životní runě už ne (ruka jen jednou) |
| 10 Stránky 3–6 z ownerova popisu | čtyři stránky na jedné ose | ❌ *„neni to ono“* (H143) |
| 11 Ověření pramenů, kontrast se sousedy | co prameny o Týrovi doslova říkají | ✅ ověření — přeneseno do hesla jako zákulisí; texty ❌ |
| 12–14 Šířka z pramenů (mapa dveří, stránky všech os, přepis bez pramenů) | pokus hledat šířku v básních a Eddě | ❌ *„je to jen wikipedia“* (H147), *„porad pise o ruce, vlkovi“* (H149) |
| 15 Šířka z významu runy | osm pohledů z druhého rozboru, nové stránky | ✅ *„spravna cesta“* (H150) — texty jsou v hesle |
| 16 „Najít se, nebo ne“ | co věta znamená a ověření ve výzkumu | ✅ věta (H150, H151); ověření: platí zčásti, důsledky pro texty 🔶 |
| — Isa | zkouška postupu na runě bez mýtu (owner: *„zkus druhou runu bez mytu“*, H152) | 🔶 celé v hesle [docs/runy/isa.md](../../runy/isa.md), oddíly 4 a 7 |
| 17 Co je v původním rozboru Tiwazu a encyklopedie to neměla | tři návrhy stránek, zásoba, ownerovo původní zadání | 🔶 owner neviděl |
| — definice × čtení | owner: věty jsou výborné definice, čtení životní runy musí znít lépe (H154) | ✅ směr; dva zkušené hlasy padly → oddíl 18.4 |
| 18 Rozhovor s Gemini 2026-12-15 | ownerovy otázky, moje odpovědi a kontrola Gemini; proč texty Tiwazu znějí; návrh definice; odmítnuté a odložené texty; skryté pojmy; stavba hesla | 🔶 návrhy čekají na ownera |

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
2. ~~Je v ní historie runy jako obsah.~~ Owner 2026-12-14: *„ja nevim jak to bude s historii vypadat. pokud nemam navrh ktery schvalim
   vsechno je jen mozna.“* (H140) — historie je možnost, ne podmínka; ukáže se až na textu.
3. Obě strany runy, stejnou vahou; u těžké runy bez útěchy a bez výčitky.
4. Odpovídá na *„přináší to něco zajímavého o člověku?“* a přitom o něm nic netvrdí.
5. Dávky jdou za sebou tak, že každá přidá víc než ta před ní, a žádná nemá stavbu čtení (obraz → Zrcadlo → otázka).
6. Ukáže se na **hotových textech jedné runy**, ne na tabulce kroků.

## 6. Otevřené
1. Na které runě se životní runa zkouší: Kenaz (zkušební runa V4), Tiwaz (owner ji s Gemini rozebral z pěti pohledů), nebo Isa.
2. Co s dnešním vygenerovaným čtením životní runy (karta, otázka 66).
3. Tvrzení Gemini k ověření v edici, než půjde do textu: že staroanglická **a norská** báseň spojují Tiwaz s hvězdou (podle mé znalosti jen
   staroanglická; norská mluví o jednorukém bohu) — neověřeno v prameni.
4. **Kde vede čára mezi portrétem runy a nálepkou povahy** (oddíl 7.2) — rozhodnutí ownera, ukázka v oddílu 8.
5. Tvrzení Gemini, že takhle o životní runě v runách nikdo nemluví — neověřeno (konkurenci jsem neprocházel), jako argument ho nepoužívat.

## 7. Druhé kolo Gemini (2026-12-14 večer): ztotožnění a „jazyk archetypu“
Zdroj: rozhovor 3 znovu sdílený (https://share.gemini.google/yWruSYdqaPdj), nový konec. Owner dal Gemini můj rozbor (oddíl 4) a napsal:
*„jsou tam i hypotezy. hledame nejlepsi reseni pro to jak by melo vypadat cteni zivotni runy. jako neco s cim se clovek stotozni jako je
napriklad znameni v astrologii.“* Po odpovědi: *„jazyk archtypu. zajimave a me se libi. je to bezna komunikace v runach nebo je to neco naseho
originalniho?“* V chatu: *„myslim ze gemini to celkem trefil. projdi to. analyzuj jeho navrhy. jak nam to zapada? tvorime neco noveho.“*

### 7.1 Co Gemini navrhl
1. **Rozpor pojmenoval přesně:** člověk se má s runou ztotožnit jako se znamením, a V4 přitom o člověku nesmí nic tvrdit (4J2).
2. **Jazyk archetypu:** podmětem není člověk, ale „otisk“ runy popsaný jako dlouhodobý způsob bytí. Jeho vzor: *„Otisk Kenazu nebere svět
   z nadhledu, ale zblízka — přes detail, řemeslo a přesnost. Kde jiní vidí hotovou věc, tahle stopa vidí spáru, která ještě nesedí. Její
   síla je v tom, že dokáže věci dotáhnout do tvaru. Její daň je v tom, že když světlo míří jen na jeden bod, všechno okolo chladne.“*
3. **Nová část encyklopedie „F2 Archetyp (otisk v životě)“:** přirozený pohyb (*„jak tenhle typ přirozeně čte a řeší svět“*), slepé místo,
   a u těžké runy „životní síla“ (Hagalaz jako *„otisk někoho, kdo se nenechá ukolébat falešným klidem“*).
4. **Portrét hned na začátku** (2–3 odstavce), teprve potom vrstvy (mýtus, dar, stín, sousední runy).
5. **Tempo:** 6–8 dávek, otevírá je návrat, nejvýš jedna denně. **Zkušební runa:** Tiwaz. **Další krok:** první dávka jako hotový text.

### 7.2 Jak to zapadá do toho, co už máme
**Zapadá:**
1. **Ztotožnění není nový směr, owner ho řekl už dvakrát.** 2026-09-27: čtení životní runy *„je to podobný výklad jako v horoskopu
   znamení“* (`RUNAR_DECISIONS.md` 2026-09-27 (8)); 2026-11-17: *životní runa = povaha člověka* (`RUNAR_BACKLOG.md`, „Osobní runa dne se
   životní runou“). Hlavička v appce už dnes říká *„You carry life rune …“*.
2. **Portrét na začátku** odpovídá tomu, proč padly všechny čtyři moje a předchozí návrhy (oddíl 2): neříkaly, co runa je.
3. **Část encyklopedie o dlouhodobé povaze runy** řeší hlavní vadu šesti týdnů (oddíl 4, bod 1): životní runa dostane vlastní zdroj a
   nemusí opisovat single čtení. Sféry jsou jednotlivé situace; povaha je to, co mají společné.
4. **Tempo po návratech** a **Tiwaz** (těžká runa, v ownerově popisu má Týra, cenu i druhou stranu) sedí.

**Naráží — a je potřeba to rozhodnout, ne přejít:**
1. **Vrací větu, kterou jsme 2026-09-27 z promptu vyndali.** Tehdy šlo pryč *„the gift — what comes naturally to someone born under this
   rune“* jako „nálepka povahy, tvrzení o člověku“ a přibylo *„The text is about the rune, not about the person's character, and never tells
   them what they are like“* (`RP_LIFE`, `v2/runar-character.js`; D 2026-09-27 (7)). Geminiho „jak tenhle typ přirozeně čte a řeší svět“
   je tatáž věc jinými slovy.
2. **Změna podmětu sama nestačí.** Kánon říká, že studené čtení se nepozná podle slova „ty“: děj bez vlastníka padne na čtenáře
   (`RUNAR_DESIGN.md` „Cold reading“). Když appka řekne „tvoje runa je Kenaz“ a pod tím „tahle stopa vidí spáru, kde jiní vidí hotovou
   věc“, čtenář je ta stopa. Zkouška jádra 4J2 (*může člověk odpovědět „to o mně není pravda“?*) vyjde ano.
3. **Cíl „sakra, přesně takhle funguju“ je přesně účinek horoskopu.** `RUNAR_DESIGN.md` ho popisuje (Barnum) a říká dvě věci: je to
   poctivý základ, když jsme zrcadlo, a „působí to přesně“ se nedá použít jako měřítko, protože to splní i obecný text.
4. **Těžká runa jako ctnost je útěcha.** „Otisk někoho, kdo se nenechá ukolébat falešným klidem a hned vidí, co je pevné“ dává krupobití
   smysl a čtenáři lichotí (4J5: *dává věta ztrátě smysl?* → ano). Ownerův popis Hagalazu říká jen *„není trest. Je to síla, kterou člověk
   nemůže řídit.“*

### 7.3 Návrh, jak z toho ven (vrátit očištěné, `CLAUDE.md` §21)
Čára nevede mezi „ty“ a „otisk“, ale mezi **povahou runy** a **typem člověka**:
1. **Portrét runy jako postavy:** podmětem je runa sama (jak jedná, co potřebuje, čeho se vzdává, kam zajde, když jde příliš daleko). To
   jádro dovoluje výslovně (4J2: výrok o tom, co dělá runa, tvrzení o člověku není).
2. **Žádný „typ“, „lidé s touto runou“, „kde jiní…“** — tahle slova dělají z runy druh člověka.
3. **Ztotožnění dělá člověk, ne text.** Vztah říká hlavička (*„You carry…“*): runu nese, není jí. Kde se v portrétu pozná a kde ne, je
   jeho; návrh Gemini pro to má tichý deník.
4. **Zkouška věty:** dá se říct o runě, i kdyby ji nikdo jako životní neměl? Ano → portrét runy. Ne → nálepka.
5. **Těžká runa:** portrét říká, co runa je, včetně toho, co po ní zůstane, pokud to říká ownerův popis; ctnost z ní nedělá.
Jestli portrét runy stačí k tomu, aby se člověk ztotožnil, **nevím** — změřit to pocitem přesnosti nejde (bod 3 výš). Rozhodne owner
na textu (oddíl 8). Dá se změřit jen rozlišitelnost: jestli slepý čtenář od sebe pozná portréty dvou run.

## 8. Ukázka: portrét Tiwazu, týž obsah ve dvou podobách
Pracovní angličtina (owner pracuje v EN, IS je jazyk výsledku a napíše se islandsky, až bude podoba schválená). Znění neověřeno korpusem.
Obsah je celý z ownerova popisu Tiwazu (`RUNAR_POPISY_RUN.md`, znění A a B); nic jsem nepřidal.

**G — jazyk archetypu podle Gemini (otisk jako typ):**
> The imprint of Tiwaz does not keep every door open. Where others wait to see how things turn out, this imprint has already chosen a
> direction and accepts what it costs. Its strength is that it knows what it stands for and holds the line when the road gets hard. Its
> blind spot is the fight itself: once the bow is drawn, it can start fighting only to win.

**R — portrét runy (runa jako postava):**
> Tiwaz is an arrow. It stands straight and points one way — not because no other roads exist, but because a moment comes when it is no
> longer possible to stand on every side at once.
>
> An arrow's strength does not come from having many directions. It needs an axis, it needs tension, and it has to be let go. Choosing
> one direction leaves another behind, and Tiwaz gives something up for the sake of what matters more.
>
> This is where Týr stands. The wolf would not trust a promise, so Týr put his hand in its mouth — and when the chain held, he lost it.
> Tiwaz is not the story of someone who wins without consequence.
>
> It does not have to mean a fight. An arrow can stay drawn a long time before it flies. And it warns against another kind of strength:
> fighting only to win. Winning alone does not say the road made sense.
>
> There is a calm in Tiwaz — not of knowing how things will end, but of knowing why to go on.

**Rozdíl:** G popisuje druh člověka (*„where others wait“*) a čtenář je do něj zařazen. R popisuje runu; mýtus je v něm jako obsah, druhá
strana (*boj jen pro výhru*) i klid jsou z ownerova popisu. R je delší a pomalejší; jestli se v něm člověk pozná tak silně jako v G, je
otevřené.

## 9. Objevování životní runy: pokračování po portrétu
Owner 2026-12-14 (H141): *„R zni dobre. moje otazka je. bude zivotni runa jako objevovani zivotni runy. muze byt to tomhle textu pokracovani?
tak aby clovek nahled na vsechny stranky zivotni runy? jinak vsechno by melo byt z encyklopedie takze az udelas schaleny priklad tak
zapisujeme. at mame proformu a vime jak ma vypadat vsech od zivotni runy az po lucernu.“* · *„asi zustane zakaz. me se libi povaha jako
archetyp. nebo se to s necim bije?“*

### 9.1 Bije se „povaha jako archetyp“ s něčím?
Ne, pokud je to **povaha runy**. Zákaz z 2026-09-27 i jádro 4J2 zakazují říkat člověku, jaký je; o tom, jaká je runa a co dělá, mluvit
smí. Kánon s tím jazykem počítá (`RUNAR_DESIGN.md`, „Rúnarův rejstřík“: *rituál + náhodný nový úhel + archetypální jazyk*). Bije se jen
podoba, kde archetyp znamená **druh člověka** („tenhle typ“, „lidé s touto runou“, „kde jiní…“). Slovo „archetyp“ je naše pracovní jméno
části encyklopedie; do textu pro uživatele nepatří (4J9).

### 9.2 Jak by objevování vypadalo
Portrét (R) je **celek ve zkratce**: každá jeho věta je dveře. Pokračování otevírá vždy jedny a řekne o té stránce runy víc, než se do
portrétu vešlo. Stránky proto nevymýšlím podle šablony; jsou to ty, které runa v popisu a v encyklopedii opravdu má. U Tiwazu (z ownerova
popisu, znění A a B):

| # | stránka | která věta portrétu ji otevírá | z čeho je | stav |
|---|---|---|---|---|
| 1 | **portrét** | — | popis celý, ve zkratce | ✅ R |
| 2 | **cena** (Týr a vlk) | *„…when the chain held, he lost it“* | popis: Fenrir, pojistka, ruka | 🔶 text níž |
| 3 | **postoj** (nejde stát na všech stranách) | *„…no longer possible to stand on every side at once“* | popis: zaujmout postoj, jedna věc má větší váhu | možná |
| 4 | **natažený šíp** (síla, která ještě nejedná) | *„An arrow can stay drawn a long time…“* | popis: drží směr, udržuje napětí, čeká | možná |
| 5 | **druhá strana** (boj jen pro výhru) | *„…fighting only to win“* | popis: vítězství samo neříká, že cesta měla smysl | možná |
| 6 | **klid** (ví, proč pokračuje) | *„There is a calm in Tiwaz…“* | popis, znění A | možná |
| 7 | **znak, jméno a staré texty** | *„Tiwaz is an arrow“* | encyklopedie Kořeny — zatím prázdné, fakta neověřená | možná (H140: jak bude vypadat historie, nevíme) |
| 8 | **mezi runami a v roce** | — | Sowilo před, Berkana po; období 27. 2. – 13. 3. (`LIFE_RUNE_STARTS`) | možná |

Tím se liší od šesti týdnů Gemini i od Sestupu do runy: žádná stránka není sféra ani text ze single čtení, kroky nemají společnou
šablonu a jejich počet určuje runa, ne tabulka. Pořadí a tempo (krok za návrat) jsou otevřené.
**Hranice:** popis dává látku na stránky 2–6 jen na krátký text (dvě až pět vět na stránku). Delší stránky potřebují nový obsah
v encyklopedii a ten se musí napřed napsat a schválit.

### 9.3 Druhý text: stránka „cena“ (pracovní angličtina, neověřená korpusem)
Obsah z ownerova popisu, znění B; přidáno není nic. Runa je těžká: bez útěchy, cena se nezjemňuje (4J5).
> The gods needed the wolf bound. Fenrir did not trust their promises; he wanted a pledge. Týr put his hand in the wolf's mouth.
>
> The chain held. The hand was gone.
>
> This is the part of Tiwaz that is easy to pass over: the price was known beforehand. Tiwaz is not the courage of someone who hopes to
> get away with it. It is a direction chosen with the cost in plain sight.
>
> That is why Tiwaz is not a comfortable rune. It does not ask what can be won. It asks what is worth the hand.

### 9.4 Encyklopedie se plní ze schválených textů (pro forma)
Postup podle ownera: napřed schválený příklad, potom zápis. Co schválený text použil, dostane v hesle runy místo a značku (odkud je,
kam smí); šablona hesla tak vzniká z toho, co se osvědčilo, ne napřed. Po životní runě stejným způsobem runa dne, čtení, ✦, Zrcadlo a
Lucerna 1 a 2 téže runy — vznikne jeden úplný vzor od životní runy po Lucernu. Zápis portrétu R do hesla Tiwazu čeká na oddíl 9 a IS.

## 10. Napětí až do konce: gradace, most k člověku, stránky 3–6
Owner 2026-12-14 (H142): *„me se to moc libi. to se fakt povedlo.“* · *„co schaliveme tak ty vis jak si to vytvoril a kazda session by mela
byt schopna udelat stejnou praci jako ty. to plati vsude a pro vsechny.“* · *„delka je dobra a prijde mi ze te to tak zajimave, ze clovek
bude chtit videt co prijde priste. tohle napeti musime drzet az do konce. vis jak takove napeti vytvorit? ja jsem ho uz zminoval vicekrat
jelikoz to chceme pouzit ve vsech ctenich. kazda dalsi cast ma gradovat a ma prines neco noveho, jiny pohled.“*

### 10.1 Slabina, kterou našel Gemini (owner: *„souhlasim s tou slabinou“*)
Zdroj: https://share.gemini.google/WAxxdIQua5YI (rozhovor 3, další konec). Gemini uznal kritiku jazyka archetypu, R má za lepší a
zákaz z 2026-09-27 by nechal. Slabina R: *„Text je zatím čistá esej … potřebuje na konci tichý most k nositeli — třeba jednu přesnou
otázku do Tichého deníku.“* Navrhl tři otázky a pravidlo, že každá dávka končí jednou otevřenou otázkou.
**Můj pohled:** most ano, pravidlo „každá dávka končí otázkou“ ne — byla by to stejná stavba šestkrát a owner stejnou stavbu nechce
(H137). Otázka navíc musí být bez času: čtení životní runy je trvalé a otázka na dnešní život stárne (D 2026-09-27 (8)). Ownerův popis
má na konci **otázku runy**; tu dávám na konec poslední stránky. Stránka „cena“ má most už v sobě (*„It asks what is worth the hand“*).

### 10.2 Jak napětí vzniká (co fungovalo mezi portrétem a „cenou“, a jak to držet dál)
Tohle je můj výklad toho, proč první dva texty fungují; ověřené to není, ukáže se na stránkách 3–6.
1. **Portrét řekne všechno, ale nic nedořekne.** Každá jeho věta je zkratka; člověk cítí, že za ní něco je.
2. **Stránka neprodlužuje, ale obrací.** „Cena“ nepřidala víc o Týrovi, přidala *cena byla známá předem* — a věta z portrétu se od té
   chvíle čte jinak. Stránka, která jen rozvádí, napětí zabije.
3. **Pořadí jde k těžšímu.** Od toho, co je na runě vidět a co se dá obdivovat, k tomu, co stojí, co nechává za sebou, co zadržuje a
   v co se může zvrtnout; končí tím, co zůstane.
4. **Konec ukazuje na stranu, která ještě nezazněla** — tím, co v obsahu zůstalo otevřené, ne slibem „příště“. Totéž chce kruh čtení
   (kostra: každá část přidá něco nového a jde hlouběji, žádná neopakuje předchozí).
5. **Nic se neopakuje doslova**, ani mezi portrétem a stránkou.
Postup pro každou session: [docs/postup-zivotni-runa.md](../../postup-zivotni-runa.md) oddíl 5.

### 10.3 Pořadí stránek Tiwazu a co která obrací
| # | stránka | nový pohled proti předchozímu |
|---|---|---|
| 1 | portrét | celek ve zkratce |
| 2 | cena | cena byla známá předem |
| 3 | jedna strana | cena není jen ruka: se směrem odchází všechno ostatní |
| 4 | natažený šíp | nic z toho nemusí být čin; síla Tiwazu je i v tom, že ještě nejedná |
| 5 | druhá síla | totéž odhodlání bez důvodu: boj jen pro výhru |
| 6 | klid | co zůstane, když konec není vidět; otázka runy |

### 10.4 Texty stránek 3–6 (pracovní angličtina, neověřená korpusem; slepý čtenář nečetl)
Obsah z ownerova popisu Tiwazu. **Co jsem přidal já, je označené ⁺** (spojovací nebo shrnující věta, která v popisu není).

**3 — jedna strana**
> Before any price is paid, there is the moment when standing on every side at once is over.⁺ Other possibilities stay open. But one
> thing has begun to weigh more than the rest.
>
> Taking it is not a gain added to the others. Whatever direction the arrow takes, something else is left behind. Tiwaz is not a force
> that wants to have everything. It is the one that can let something go for the sake of what matters more.

**4 — natažený šíp**
> Between the choice and the price there can be a long stretch where nothing happens.⁺ The arrow is on the string. The direction is
> held, the tension is kept, and Tiwaz waits for the moment when it is clear where the force should really go.
>
> Sometimes that is its greatest strength: it has not acted yet.

**5 — druhá síla**
> Tiwaz carries a warning about a strength that looks like its own: fighting only in order to win.
>
> The line is held just as firmly. Only the reason is gone.⁺
>
> Winning by itself does not say the road made sense. Tiwaz does not need victory at any price. It needs a direction that means
> something.

**6 — klid**
> Tiwaz has an axis, a price, something left behind, a long wait, and a warning. What it has never had is a promise about the ending.⁺
>
> Its calm does not come from one. It can be enough to know what one stands for while the end of the road is still out of sight.
>
> What is important enough to you that it is worth carrying the price it brings?

**Co o těch textech nevím:** jestli stránka 6 nezní jako opakování posledního odstavce portrétu (oba jsou o klidu; doslova se
neopakují, myšlenka je táž) · jestli čtyři věty s ⁺ obstojí · jestli pořadí opravdu graduje — to má říct owner a slepý čtenář,
který přečte všech šest po sobě.

## 11. Šířka Tiwazu: hodnocení Gemini, ověření pramenů, kontrast se sousedy
Owner 2026-12-14 (H143): *„1. neni to ono. gemini to popisuje.. 2. ano muzou zustat.my tvorime a tvorime i nove. 3. jen na konci.“* ·
*„prvne overit az pak popripade zapracovat.“* Ke Gemini (https://share.gemini.google/Mn9wlpNeyeZC): *„je otazka na konci jedina co
popisuje to co tiwaz predstavuje? je mi jasne ze popisujeme ukousnutou ruku a celkove je to dobre. me jde o to co z toho jsme schopni
vymackat?“* · *„ten kontrast se sousedy tak chybi. pro zajimavost bych to chtel videt. nechame to udelat claude.“* · *„proverit ty prvni
tri uhly! tohle je presne co chci. hledat nam dalsi moznosti a otevirat dvere. vsechno se zapisuje do encyklopedie a to je nas zdroj
pravdy. mame vsechno na jednom miste a pak z toho muzeme cerpat. … je potreba to overit, nehadej!“*

### 11.1 Co Gemini na stránkách 3–6 popisuje
1. Stránky 3–5 podle něj drží (4 a 5 má za výborné, věty s ⁺ by nechal). **Stránka 6 padá:** opakuje konec portrétu a její první věta
   je výčet jako ze slajdu. To jsem tušil sám (oddíl 10.4) a souhlasím.
2. **Hlavní vada je jinde:** stránky 2–5 ždímají jednu osu (šíp → volba → cena → zdrženlivost → prázdný boj). Souhlasím — je to
   důsledek toho, že jsem bral jen ownerův popis, a ten tuhle osu má jednu (oddíl 9.2, „Hranice“). Tiwaz podle Gemini unese čtyři další
   úhly: smlouva a slovo · pevný bod v mlze (hvězda) · osa proti ztuhlosti · kontrast se sousedy.

### 11.2 Ověření tří úhlů v pramenech (2026-12-14)
Odkud: Gylfaginning staroseversky na heimskringla.no (primární text, kapitoly 25 a 34) · sloky básní z anglické Wikipedie, stránka
„Tiwaz (rune)“ a „Rune poem“ (cituje edice; edici samu jsem v ruce neměl) · oltář z anglické Wikipedie, stránka „Týr“ (nápis RIB jsem
přímo neověřil).

| tvrzení Gemini | co stojí v prameni | verdikt |
|---|---|---|
| Týr vkládá ruku jako *veð* (zástavu) | *„…þá leggi einn hverr yðarr hönd sína í munn mér at veði, at þetta sé falslaust gert“* (vlk: ať jeden z vás vloží ruku do mé tlamy do zástavy, že se to děje bez lsti) · *„vildi engi sína hönd fram selja, fyrr en Týr lét fram hönd sína hægri“* (nikdo nechtěl ruku nabídnout, až Týr) | ✅ sedí |
| ruka byla *„zástava za dodrženou dohodu“*, téma „držet slovo“ | bohové slovo **nedodrželi** — vlka nepustili, proto o ruku přišel: *„þá er æsir vildu eigi leysa hann, þá beit hann höndina af“* · *„Þá hlógu allir nema Týr. Hann lét hönd sína.“* (smáli se všichni kromě Týra; přišel o ruku) | ❌ obráceně: Týr ručí za slib, který nebyl míněn poctivě |
| Týr jako bůh sněmu a práva | Edda o něm říká *„ekki kallaðr sættir manna“* (nenazývá se usmiřovatelem lidí). Sněm stojí na oltáři z Housesteads u Hadriánova valu (3. století, fríští vojáci): *Deo Marti Thincso…* — že jde o Týra, je výklad badatelů, ne nápis sám | 🔶 doložené jen nepřímo |
| staroanglická báseň: Tiwaz je hvězda | *„Tir biþ tacna sum, healdeð trywa wel wiþ æþelingas; a biþ on færylde ofer nihta genipu, næfre swiceþ“* — *tacna sum* je „jakési znamení“; drží věrnost, je stále na cestě nad nočními mlhami, nikdy nezklame. **Slovo hvězda v básni není**; Polárka je výklad (Wikipedie ho má bez zdroje) | 🔶 znamení ano, hvězda je výklad |
| hvězdu má jen staroanglická báseň | norská: *„Týr er æinendr ása; opt værðr smiðr blása“* (jednoruký bůh; kovář musí často dmýchat) · islandská: *„Týr er einhendr áss ok ulfs leifar ok hofa hilmir“* (jednoruký bůh, co zbylo po vlkovi, vládce chrámů) | ✅ sedí (má první domněnka z oddílu 6 bod 3 potvrzena) |
| osa proti ztuhlosti z tvaru ᛏ | v básních ani v Eddě nic | náš výklad, ne pramen |

**Co z ověření plyne pro texty:** (1) úhel „slovo a smlouva“ v podobě od Gemini nejde použít — pramen říká opak a je silnější: ručit
vlastní rukou za cizí slib a jediný se nesmát. (2) „Znamení, které nezklame, nad nočními mlhami“ je doložený obraz; slovo hvězda do
textu jen jako náš výklad. (3) Stránka „cena“ (*the price was known beforehand*) v prameni drží: ruku nikdo nechtěl nabídnout.

### 11.3 Kontrast se sousedy: Sowilo → Tiwaz → Berkana (pracovní angličtina, neověřená korpusem)
Z ownerových popisů Sowilo a Berkany; kontrast (⁺) je můj. V kalendáři: Sowilo 13.–26. 2., Tiwaz 27. 2.–13. 3., Berkana 14.–29. 3.
> Before Tiwaz stands Sowilo, the sun. It does not say where to go. It lights the road, and suddenly it is plain where one stands.
>
> After Tiwaz stands Berkana, the first green branch after winter. Nothing about it can be forced. What grows there needs room and time,
> and may become something no one planned.
>
> Tiwaz is the narrow place between them.⁺ The sun shows everything and chooses nothing. The birch grows whatever it is given.⁺ Tiwaz is
> the one of the three that closes a door: of all the light has shown, it takes a single direction, pays for it, and hands it on to
> something that will grow at its own pace and can no longer be aimed.⁺

### 11.4 Kandidát na novou stránku z ověřeného pramene: „zástava“ (jen ukázka, co ověření otevřelo)
Děj z Gylfaginning 34; výklad v posledním odstavci je náš (⁺) a je těžší než ownerův popis — rozhodnutí je na ownerovi.
> The wolf's condition was exact: one of the gods was to lay a hand in his mouth as a pledge that the binding was done without deceit.
> Each of them looked at the others. No one offered a hand until Týr did.
>
> When the band held, the gods laughed — all but Týr. He lost his hand.
>
> Tiwaz is not the keeping of a clean promise.⁺ It is the one who stands surety when the promise is not clean, and pays what the pledge
> costs.⁺

### 11.5 Šest mezer v návrhu encyklopedie podle Gemini — můj pohled
1. **Místo pro portrét a stránky runy** (mezi F a G): ano, bez něj se to rozpadne.
2. **Kořeny rozdělené podle pramene** (islandská / norská / staroanglická báseň / Edda / nápis): ano — dnešní ověření ukázalo proč
   (hvězda, smlouva). Jestli smí „fyzická podstata slova“ (veð) do čtení, je proti H116 a rozhoduje owner.
3. **Čas: moderní kalendář × stará fakta:** ano; náš text o původu už moderní rozdělení roku přiznává (D 2026-09-27 (7)). Jeho „20.
   století“ jsem neověřil.
4. **Vazby s typem a stejná pozice v jiném rodu** (Fehu – Hagalaz – Tiwaz jsou první runy tří rodů): ano jako náš výklad.
5. **Jedna nadčasová otázka celé runy:** ano; každý ownerův popis ji už má na konci.
6. **Běžné omyly o runě** (Tiwaz = jen boj, Hagalaz = trest): ano — jsou to hotové „obraty“ pro stránky.

## 12. Jak docílit šířky — u Tiwazu a u každé další runy
**Ownerova věta (jediná jeho v tomhle kole; zbytek rozhovoru je Gemini):** *„2. takze potrebujeme sirku, jak ji docilit? tohle bude
problem u kazde runy. proto tohle delame dokonale, aby to mela pak kazda dalsi runa jednodusi, protoze uz vime co hledame a tvorime.“* (H145)
**Owner chce, abych** našel způsob, jak u runy dostat víc různých pohledů, a udělal ho na Tiwazu tak, aby šel zopakovat u každé runy.
Zdroj kola: https://share.gemini.google/cXCHqxSTTRo6. Geminiho odpovědi na mé tři otázky (heslo ano, zástava ano, sousedé jako stránka)
jsou jeho doporučení, **ne ownerova rozhodnutí**.

### 12.1 Návrh Gemini a co na něm měním
Gemini: každá stránka bere z jiné části encyklopedie — portrét z popisu → zlom z mýtu → druhý obraz z kořenů → druhá strana →
sousedé → otázka. **Příčinu trefil** (všechno šlo z jednoho zdroje). Dvě výhrady:
1. **Šest pevných přihrádek je zase šablona** pro všech 24 run, a stejnou stavbu owner nechce (H137). Mýtus má navíc málokterá runa
   a islandskou a norskou sloku jen šestnáct.
2. **Jiný zdroj nezaručí jiný pohled.** Mýtus o Týrovi je jiný zdroj než ownerův popis, a přesto stránka „cena“ stojí na téže ose
   jako portrét. Šířku nedělá přihrádka, ale **osa**.

### 12.2 Postup: napřed mapa dveří, potom stránky
Celý postup: [docs/postup-zivotni-runa.md](../../postup-zivotni-runa.md) oddíl 1. Ve zkratce: (1) pojmenovat osu ownerova popisu
jednou větou; (2) projít devět míst (popis, tři básně, mýtus v původním textu, jméno v řeči, naše starší podklady, kód, sousedé, čas
v roce, znak) a zapsat, co doslova říkají; (3) každému nálezu dát osu, značku původu a ověření; (4) **dvě stránky nesmí stát na téže
ose**. Devět míst je seznam, **kde hledat**, ne kolik stránek napsat — těch má runa tolik, kolik má os.

### 12.3 Co to dalo u Tiwazu
Mapa je v hesle: [docs/runy/tiwaz.md](../../runy/tiwaz.md) oddíl 3. Jedenáct os; ownerův popis nese jednu (A směr a cena), na ní
stojí portrét, „cena“ i tři z odmítnutých stránek. Dalších deset je mimo popis, z toho pět doložených pramenem:
ručení (Edda) · znamení, které nezklame (staroanglická báseň) · co zbylo po vlkovi (islandská báseň) · jméno v řeči (*týhraustr*,
*týspakr*, Edda) · sněm (oltář). Z našich starších podkladů: pravda proti vlastní straně · širší stín (fanatismus, ztuhlost, zneužití
autority) · sousedé · první z rodu · běžný omyl (runa vítězství).
**Co mapa odkryla navíc:** dva rozpory v našich vlastních docs (Tiwaz v ročních dobách × kalendář životní runy; *warrior spirit*
v kódu × ownerovo *„neříká: vyhraj“*) — zapsané v hesle, neřešené.

**Ukázka stránky z osy C „znamení“** (pracovní angličtina, neověřená korpusem; první odstavec je ze staroanglické básně, ⁺ je můj výklad):
> An old English verse about this rune never mentions an arrow or a wolf. It calls Tiwaz a sign: one that keeps faith, is always on
> its course above the mists of night, and never fails.
>
> That is a different Tiwaz from the one who pays.⁺ This one does not fight and gives nothing up. It keeps to its course night after
> night, and whoever travels under it can tell by it where they are.⁺

### 12.4 Co s tím, co už je napsané (návrh)
Stránky „jedna strana“, „natažený šíp“ a „klid“ stojí na ose A jako portrét a „cena“; podle pravidla šířky z nich má zůstat nejvýš
to, co se vejde do jedné stránky, nebo nic. Kandidáti na stránky z různých os: cena (A) · zástava (B) · znamení (C) · sousedé (I) ·
druhá strana širší (H) · pravda proti vlastní straně (F) · konec s otázkou runy. „Cena“ a „zástava“ jsou obě o ruce — buď jedna
nahradí druhou, nebo se oddělí (cena = věděl předem; zástava = ručil za cizí slib).

## 13. Všechny stránky Tiwazu — jedna pro každou osu
Owner 2026-12-14 (H146): *„1. ano osy. 2. napis vsechny stranky“*. **Owner chce, abych** napsal stránku pro každou osu z mapy v hesle
Tiwazu. Vložené hodnocení Gemini (osy jsou lepší než jeho přihrádky; začátek „znamení“ zní učebnicově; z „ceny“ a „zástavy“ nechat
v životní runě jednu; po Tiwazu zkusit runu bez mýtu) je podklad, ne rozhodnutí.
Pracovní angličtina, korpusem neověřená; islandsky nic. ⁺ = věta, která není z ownerova popisu ani z pramene (můj výklad nebo spojka).
Stránky mají záměrně různou stavbu. Pořadí níž je pořadí os v hesle, ne pořadí pro čtenáře.

**A — portrét** ✅ oddíl 8 · **A — cena** ✅ oddíl 9.3 · **B — zástava** oddíl 11.4 · **I — sousedé** oddíl 11.3

**C — znamení** (staroanglická báseň; začátek přepsán, původní zněl podle Gemini učebnicově — souhlasím)
> One old verse about Tiwaz has no arrow in it and no wolf. It calls the rune a sign: one that keeps faith, is always on its course
> above the mists of night, and never fails.
>
> That is a different Tiwaz from the one who pays.⁺ This one does not fight and gives nothing up. It keeps to its course night after
> night, and whoever travels under it can tell by it where they are.⁺

**D — co zbylo po vlkovi** (islandská a norská báseň)
> Most runes are named for a thing: wealth, ice, a good year. This one is named for a god, and the old verses name the god by what he
> lacks.⁺ One-handed, says the Norwegian verse. One-handed, says the Icelandic, and adds: what the wolf left.
>
> Neither verse explains the hand or praises it. The Icelandic one counts what remains and, in the same breath, calls him prince of
> temples.

**E — jméno v řeči** (Gylfaginning 25)
> Týr left a mark in the language. The Edda records two words: a man who goes further than the rest and does not hold back was called
> týhraustr, Týr-brave; the wisest was called týspakr, Týr-wise.
>
> The same passage adds what the words leave out: he is not called a peacemaker among men.
>
> So the name measures courage and sense together, and withholds a third thing.⁺ Tiwaz does not settle matters between people. It
> shows one of them having decided.⁺

**F — proti vlastní straně** (naše starší podklady: napětí runy)
> There is a quieter cost than the hand.⁺ Tiwaz is in the name signed under a complaint that everyone else only agreed with in the
> corridor. It is in telling the referee the ball was out, when the point then goes to the other team.
>
> Nothing is bitten off. Only the ease of standing with one's own side is gone, and it does not always come back.⁺

**G — sněm** (oltář z Housesteads; nejslabší pramen — že jde o Týra, je výklad badatelů)
> In the third century, Frisian soldiers serving on Hadrian's Wall raised an altar. Its Latin dedicates it to Mars of the Thing —
> the assembly where a people met and made its law.
>
> Scholars take that Mars to be Týr. If they are right, the god who lost a hand over a broken promise is also the one soldiers
> named beside the place where promises were meant to hold.⁺

**H — příliš daleko** (ownerův popis: boj jen pro výhru; naše podklady: ztuhlost, přílišná oběť, zneužití autority)
> Each strength of Tiwaz has a way of going too far.⁺
>
> Holding the line can outlast the reason for it. Then it is only stiffness.
>
> Giving something up can become a habit, and the giving begins to count what it is owed.⁺
>
> Standing for what is right can turn into standing over others.
>
> And the fight can go on for its own sake. Winning by itself does not say the road made sense.

**J — první z osmi** (pořadí run; že rod nese Týrovo jméno, je novodobé — původní jména rodů nejsou známa)
> The twenty-four runes are kept in three groups of eight. Tiwaz opens the third.
>
> The first group begins with wealth, the second with hail. The third begins with a direction.⁺

**K — runa vítězství?** (Gylfaginning 25, Sigrdrífumál 6 × ownerův popis)
> The old texts do give Týr victory. The Edda says he has much say in who wins a battle. An old poem tells whoever wants victory to
> cut runes on the sword-hilt and name Týr twice.
>
> But the one story told about him is not a victory. It is the hand.⁺
>
> Whatever Tiwaz has to do with winning passes through that story.⁺ It does not say: win. It asks what one stands behind.

**konec — otázka runy** (ownerův popis, znění A; jen tady stojí otázka)
> Every side of Tiwaz comes back to one question. It is there before the hand, and it does not go away once the choice is made.⁺
>
> What is important enough to you that it is worth carrying the price it brings?

### 13.1 Co ověření změnilo proti mapě
1. **Osa K není „běžný omyl“.** Prameny Týrovi vítězství dávají: *„hann ræðr mjök sigri í orrostum“* (Gylfaginning 25) a *„Sigrúnar
   skaltu kunna, ef þú vilt sigr hafa … ok nefna tysvar Tý“* (Sigrdrífumál 6; obojí heimskringla.no, původní text). Ownerovo *„neříká:
   vyhraj“* je náš výklad proti důrazu pramene, ne oprava omylu. Stránka to tak říká.
2. **Osa J:** že třetí rod nese Týrovo jméno, v prameni není — anglická Wikipedie („Elder Futhark“): skupinám se *ætt* říká v moderní
   době a jak se jmenovaly původně, není známo. Stránka proto říká jen, že Tiwaz třetí osmici otevírá.

### 13.2 Co o stránkách nevím
1. Jestli unesou vedle sebe „cena“, „zástava“ a „co zbylo po vlkovi“ — všechny tři jsou o ruce, i když každá z jiné osy.
2. „Sněm“ stojí na nepřímém prameni a zní nejvíc jako výklad z dějepisu.
3. „Proti vlastní straně“ jako jediná mluví dnešními obrazy (chodba, rozhodčí); mezi starými texty může trčet, nebo právě osvěžit.
4. Pořadí pro čtenáře a kolik stránek životní runa unese — nenavrhuji, dokud owner neřekne, které stránky bere.
5. Slepý čtenář nic z toho nečetl; pokyn pro něj na tuhle vrstvu neexistuje.

## 14. Přepis: stránka mluví o runě, pramen v textu nezazní
Owner 2026-12-14 (H147) ke stránkám z oddílu 13: *„jenze tvoje priklady to berou hodne ze siroka. me asi nejde o to ze ma byt zmineno ze
to je z nejake basne. to neni dulezite. ma to byt porad stejna runa. to co je v basni muze runu popisovat v jinem uhlu ale kdy to zacnme
rikat neco o ruznych basni je to jen wikipedia.“*
**Owner chce, abych** z básní a starých textů vzal jen to, co runu ukazuje z jiného úhlu, a řekl to jako věc o runě samé — tak, aby
to byl pořád týž Tiwaz jako v portrétu, bez řečí o tom, odkud to je.
**Vada oddílu 13:** stránky „znamení“, „co zbylo po vlkovi“, „jméno v řeči“, „sněm“ a „runa vítězství?“ vyprávěly o pramenech
(*one old verse*, *the Edda records*, *scholars take*). Původ patří do hesla runy, ne do textu pro člověka.

**Znamení** (obsah: staroanglická báseň)
> Tiwaz is also a sign, and a sign does not fight.⁺ It keeps faith. It holds its course above the mists of night and does not fail.
>
> An arrow in flight is over in a moment. This is the same direction held so long that others can travel by it.⁺

**Co zbylo po vlkovi** (obsah: islandská a norská báseň)
> Tiwaz is known by what it lacks. One-handed. What the wolf left.
>
> Nothing in the rune hides the missing hand or makes it noble.⁺ It is counted, and that is all — and the one who lacks it is still
> the one the others look to.⁺

**Dvě míry** (obsah: Edda, slova *týhraustr* a *týspakr*)
> Two things were once measured by Tiwaz: courage and good sense. Whoever went further than the rest and did not hold back was
> Týr-brave. The wisest was Týr-wise.
>
> Peace was never measured by it. Tiwaz does not settle things between people. It is what one of them looks like after deciding.⁺

**Vítězství** (obsah: Edda, Sigrdrífumál, ownerův popis)
> Tiwaz is the rune cut on the sword-hilt by those who want to win, and it does have a say in who wins.
>
> But the one story it carries is not a victory. It is the hand.⁺
>
> So whatever Tiwaz gives to winning passes through that.⁺ It does not say: win. It asks what one stands behind.

**První z osmi** — beze změny (o pramenech nemluvila). **Proti vlastní straně**, **příliš daleko**, **konec** — beze změny.
**Sněm** — nepřepsáno a navrhuji ho mezi stránky nedávat: bez zmínky o oltáři a badatelích by z něj zbylo tvrzení, které pramen přímo
nedává (že Tiwaz patří ke sněmu). Zůstává v hesle jako osa G.

### 14.1 Gemini k témuž (https://share.gemini.google/HTrYsVHvnywj; četl oddíl 13, ne tenhle přepis)
Ownerova věta v rozhovoru je táž jako H147; nové rozhodnutí v něm není. Gemini: *„Claude zaměnil zákulisí za jeviště“* — souhlasím,
přepis výš to opravuje a pravidlo je v postupu (3.6, 3.7). Jeho verze „znamení“: *„Tiwaz is not only a hand and a price. It is also a
fixed sign above the mists of night…“* — úvodní věta dobře váže na portrét; slovo *fixed* ale v básni není (znamení je „stále na
cestě“), nepřebírám ho.
**Jeho výběr stránek (doporučení, ne rozhodnutí):** vzít portrét, cenu nebo zástavu (jednu), znamení, jméno v řeči, sousedy, příliš
daleko, konec; nechat jen v hesle sněm, co zbylo po vlkovi, první z osmi, vítězství, proti vlastní straně. Můj pohled: sedí —
„co zbylo po vlkovi“ je třetí stránka o ruce, „vítězství“ říká podruhé to, co má portrét (*winning alone does not say the road made
sense*), „proti vlastní straně“ stylem trčí. Výběr je na ownerovi.

## 15. Šířka z významu runy, ne z pramenů
**Ownerova slova.** Ke Gemini (https://share.gemini.google/ESHuc9dxPAuk), k přepisu z oddílu 14: *„porad pise o ruce, vlkovi, to uz
pribeh samotny o vlkovy byl dobry, ale tohle neni ta sirka. ma otevirat dvere ma vytvaret napady, ale ty musi byt prepsany tak aby to
nebyla uz zadna ruka. tyhle dalsi basne atd nam to delaji jen tezsi. potrebujeme sirku udelat jinak, kazda runa ma vyznam a to je zatim
to nejlepsi. ale z toho bych chtel dostat tu sirku.“* V chatu (H149): *„je to jeden pohled. dam ti jeste jiny rozbor tiwaz. zkus z toho
vytahnout neco zajimaveho.“* Druhý rozbor: https://share.gemini.google/9yWmQdvLQKKe („Perspectives on Tiwaz“), začíná ownerovou větou
*„Tiwaz. It take courage to soften.“*
**Owner chce, abych** šířku bral z významu runy a z druhého rozboru Tiwazu vytáhl pohledy, které stojí za stránku — bez ruky, vlka
a básní; příběh o vlkovi zazní jednou.
**Co tím padá:** oddíly 11–14 hledaly šířku v dalších pramenech. Prameny zůstávají v hesle jako zákulisí; stránky z nich psané
(zástava, co zbylo po vlkovi, dvě míry, vítězství, znamení) jsou překonané.

### 15.1 Co je v druhém rozboru zajímavého (jen význam; slovník terapie nepřebírám — 4J9)
| # | pohled | jádro vlastními slovy | proč stojí za stránku |
|---|---|---|---|
| 1 | **odvaha změknout** (ownerova věta) | ztvrdnout je obrana, která přijde sama; povolit vyžaduje sílu. Hranici drží páteř, ne brnění na hrudi | úplně jiná osa než směr a cena: pevnost × tvrdost |
| 2 | **tichá hranice** | slabá hranice potřebuje křik a zdi; pevná je klidná. Jasné ne bez nenávisti, jasné ano bez ztráty sebe | Tiwaz mezi lidmi, bez boje |
| 3 | **co pouští** | poslední slovo; výhru v hádce, když by stála to, oč v ní šlo; potlesk | „cena“ v malém a bez ruky |
| 4 | **síla, která se nepoužije** | ví, že může ublížit, a neútočí — tím dělá místo jemnosti | patří k 1; samostatně ne |
| 5 | **vlastní střelka** | jedná podle svého, ne ze strachu z odmítnutí ani pro potlesk | blízko 3; spojeno |
| 6 | **stíny** | účetní kniha obětí · pravda jako zbraň („stavím případ, ne řešení“) · klid, který je zamčené dveře · tunel | „příliš daleko“ přesněji |
| 7 | **zaseknutý Tiwaz** | nekonečné vážení, jestli je volba správná a spravedlivá; cena se nezaplatí, protože se nevybere | strana „když chybí“, kterou ownerův popis nemá |
| 8 | **sousedé** | slunce cestu osvítí, Tiwaz na ni vykročí; drží místo, kde může bříza růst; bez ní ztuhne v chladnou přísnost | doplňuje stránku sousedů |
Situace z partnerství a práce (přiznání chyby, klid pod cizím křikem, poslední slovo) jsou látka pro **Lucernu 1** (jeviště vztahy,
práce), ne pro životní runu — zapsáno v hesle.

### 15.2 Jak z významu dostat šířku u každé runy (oprava postupu, návrh)
Význam runy se nevypisuje, **ptáme se ho**. Otázky, které u Tiwazu daly různé stránky: (1) co runa je; (2) za co se dá zaměnit a čím
se od toho liší; (3) jak vypadá, když nejedná; (4) čeho se vzdává; (5) kam zajde, když je jí moc; (6) co se stane, když chybí nebo se
zasekne; (7) čím je mezi sousedy; (8) otázka runy. Není to pevné pořadí ani počet stránek: otázka, na kterou runa nemá vlastní
odpověď, stránku nedostane. Mýtus, má-li ho runa, zazní **jednou**, v portrétu.

### 15.3 Stránky Tiwazu z významu (pracovní angličtina, neověřená korpusem; bez ruky, vlka a básní)
Portrét ✅ (oddíl 8) zůstává první a jako jediný nese Týra. Všechno níž je nad ownerův popis (zdroj: druhý rozbor a ownerova věta).

**Páteř, ne brnění** (otázka 2)
> Tiwaz is firm, and firmness is easily mistaken for hardness.
>
> Hardness is armor. It is worn on the outside, and it is there because something might get in. Tiwaz is closer to a spine: it holds
> from within, and so the front can stay open.
>
> That is why Tiwaz can be gentle. It takes courage to soften, and only what stands on its own axis can afford to.

**Tichá čára** (otázka 3)
> A line that has to be shouted is not yet a line.
>
> Tiwaz draws its boundary quietly. Its no carries no hatred, and its yes gives nothing of itself away. It can strike and does not —
> and that is what leaves room beside it.

**Co pouští** (otázka 4)
> Tiwaz gives things up, and not only great ones.
>
> It can let the last word go. It can lose an argument when winning would cost what the argument was about. It does not wait for
> applause before it moves, and it does not stop when the applause does.
>
> What it keeps is the direction.

**Šíp, který nevyletí** (otázka 6)
> There is a way for Tiwaz to fail that looks like care.
>
> The arrow is drawn, and the weighing begins: is the direction right, is it fair, is it worth the price. The weighing does not end.
> Nothing is given up, because nothing is chosen.
>
> An arrow can stay drawn a long time. It cannot stay drawn for ever and still be an arrow.

**Příliš daleko** (otázka 5; přepsáno)
> Each strength of Tiwaz has a way of going too far.
>
> Holding the line can outlast the reason for it. Then it is only stiffness.
>
> Giving something up can become a habit that keeps a ledger.
>
> Being right can turn into a case built against someone.
>
> And calm can be a locked door.

**Mezi sluncem a břízou** (otázka 7; přepsáno)
> Before Tiwaz stands the sun. It lights the road and chooses nothing. After Tiwaz stands the birch, the first green branch, which
> grows whatever it is given and cannot be aimed.
>
> Tiwaz is the narrow place between them: it steps onto the road the light has shown. And it holds the ground where something small
> can grow. Without that, it stiffens into a line and nothing else.

**Konec** (otázka 8; otázka runy z ownerova popisu)
> What is important enough to you that it is worth carrying the price it brings?

### 15.4 Co o tom nevím
1. Jestli „páteř, ne brnění“ a „tichá čára“ nejsou jedna stránka (obě o pevnosti bez boje).
2. Jestli konec unese samotnou otázku bez úvodní věty.
3. Slepý čtenář nečetl; angličtina neověřená; islandsky nic.

## 16. „Najít se, nebo ne“ — co ta věta znamená a jestli to platí
**Ownerova slova.** Ke Gemini (https://share.gemini.google/Bu8qZVpywVCY): *„jak by jsi popsal vyznam teto vety. nechci aby byla jen
zapsana ma svuj vyznma v tom, ze to ze se clovek pozna ve cteni nebo zivotni rune neni spatne. jestejne jako se v nejakem prirovnani
poznat nemusi. neco sedet bude a neco ne.“* V chatu (H151): *„gemini to hezky popsal. to presne sedi. over si to! ne proti kostre, ale
ze to plati.“*
**Owner chce, abych** ověřil, jestli Geminiho popis platí ve skutečnosti, ne jestli sedí s kostrou.
**Popis Gemini (tři tvrzení):** (1) poznat se není chyba — bez přesných vzorců, ve kterých se dá najít, čtení ztrácí smysl; (2) nepoznat
se je stejně platný výsledek — rozdíl „tohle je moje, tohle ne“ ukazuje člověku vlastní obrys; (3) text má být ostrý, ne mlhavý —
horoskop je psaný tak obecně, aby seděl na každého, Rúnar tak konkrétně, aby se člověk mohl poznat i vymezit; co sedí, rozhoduje on.

### 16.1 Ověření (2026-12-14; zdroj: anglická Wikipedie „Barnum effect“ a „Astrology and science“, které shrnují studie — studie samy
jsem nečetl)
| tvrzení | co říká výzkum | verdikt |
|---|---|---|
| 1 poznat se není chyba | lidé se v popisu, o kterém věří, že je jejich, poznávají běžně; u znamení je doložené, že ten, kdo své znamení zná, popisuje sám sebe jeho vlastnostmi (self-attribution), a kdo astrologii nezná, to nedělá | ✅ platí jako fakt: poznání nastane. Jestli je to „chyba“, je hodnota, ne fakt — u nás to řeší rámec zrcadla |
| 2 nepoznat se je stejně platné a ukáže vlastní obrys | přijetí není souměrné: lidé přijímají hlavně příznivé rysy a popis, který má být „jen pro ně“ (u nás runa z data narození), přijímají snáz bez ohledu na obsah | 🔶 platí jako postoj (obojí je v pořádku). Neplatí jako tvrzení, že rozdíl ukáže pravdivý obrys: „nesedí“ řekne člověk hlavně u nelichotivého |
| 3 ostrý text, ne mlhavý, odliší Rúnara od horoskopu | efekt se spolehlivě objevuje u vágních výroků, do kterých si člověk dosadí vlastní význam — konkrétnost tedy nesouhlas umožňuje. Popisy znamení jsou ale konkrétní, a lidé se s nimi ztotožní stejně; blind testy astrologie vyšly na úrovni náhody | 🔶 napůl: ostrost ubírá „sedí na každého“, ale hranici proti horoskopu sama nedělá. Tu dělá, že netvrdíme, že runa člověka zná |

### 16.2 Co z toho plyne pro texty (návrh)
1. **Věta platí, jak ji owner řekl:** něco sedět bude a něco ne, a obojí je v pořádku. Text se o shodu nesnaží.
2. **Nelichotivé stránky musí zůstat** (u Tiwazu „šíp, který nevyletí“ a „příliš daleko“). Sada jen z příjemných stránek by seděla
   každému — to je přesně mechanika horoskopu.
3. **Žádné dvojhlavé věty** („někdy takový, jindy opačný“) — to je klasický tvar výroku, který sedí na každého.
4. **„Sedí to?“ není měřítko** (už v `RUNAR_DESIGN.md`, „Rúnarův rejstřík“). Co se měřit dá: jestli se stránky jedné runy liší od
   stránek jiné runy. Kdyby se člověk stejně dobře našel v cizí runě, není to vada textu — jen se nesmí tvrdit, že ho runa popisuje.
5. **Co nevím:** kolik lidí řekne u které stránky „to nejsem já“ — to by ukázali až skuteční čtenáři.

## 17. Co je v původním rozboru Tiwazu a v encyklopedii ještě nebylo
**Ownerova slova** (chat 2026-12-14 noc, H153): *„tahle konverza co jsi uz predtim cetl je ta z ktere prave vzesla encyklopedie. je v ni
jeste neco zajimaveho co v encyklopedii. neni? neco co by nam ji rozsirilo presne tak jako jsme udelali ted. neco asi s upravami.“*
**Owner chce, abych** v rozhovoru „Perspectives on Tiwaz“ (https://share.gemini.google/E3gOS6RqLa3g) našel, co hesla ještě nemají, a
upravil to do naší podoby. Přečteno celé znovu proti heslu Tiwazu.

### 17.1 Co heslo už má
Odvaha změknout, tichá hranice, síla, která neudeří, vlastní střelka místo potlesku, poslední slovo, stíny (účetní kniha, případ proti
někomu, zamčené dveře), zaseknutí, sousedé, situace z partnerství a práce (zásoba pro Lucernu 1).

### 17.2 Co heslo nemělo — a kam to jde
| # | nález | kam | proč |
|---|---|---|---|
| 1 | **odpovědnost: „tohle bylo moje“** bez výmluv a bez ponížení (rozbor: přiznání chyby; „od verdiktu k vlastnímu dílu“) | návrh stránky 4a.1 | ownerův popis má odpovědnost a přijetí důsledku, žádná stránka je nenesla |
| 2 | **opora, ze které se stane břemeno, o které nikdo nežádal** | návrh stránky 4a.2 | jiný pohled než účetní kniha: ne co runa dává, ale co se o ni opře |
| 3 | **přesnost z uvolnění:** síla jde po jedné ose, když ji nic netáhne stranou | návrh stránky 4a.3 | váže se k šípu (osa, napětí) a je opakem ztuhlosti |
| 4 | otázky pro rozhovor 1:1 | zásoba hesla | encyklopedie má sloužit i výkladu 1:1; v appce by byly podsouvání |
| 5 | odstup pro Lucernu 2 (ramena, pohled na jeden bod) | zásoba hesla | cvičení z rozboru přeložená bez pokynu |
| 6 | stín „spravedlnost bez milosti“ | zásoba hesla | blízko „případu proti někomu“, samostatnou stránku nedá |
| 7 | širší řada Algiz → Sowilo → Tiwaz → Berkana | zásoba hesla (výklady) | výklad Gemini, ne tradice |

### 17.3 Co je v rozhovoru obecného pro každou životní runu (ownerovo původní zadání, 2026-12-13)
Doslova: *„Hodne se mi liby jak jsi sel hloubeji a hloubeji do samotneho nitra runy jako by jso sel do nitra cloveka a nastavoval mu
zrcadlo. Nechci aby to bulo tvrzeni o cliveku a rady co ma delat, ale celkove tam vidim nekolik vrstev na zaklade ktwrych by se clovek
pistipne dozvidal vice a vice o sobe. … Chtel bych mu to postupne davkovat a uzavirat kazdou cast mindfulness ucebim … I ta.cast jak
mo.muze.ovlivbovat runy pred a po je hodne zajimave.“* · *„Zacne obecnym popisem to co runa znamena nebo jak.by se clovek vranci te runy
identifikoval. Jak ho popisuje. Kazda cas musi v cloveku vyvolat ,ze se chce priste dozvedet vic a nema za ukol presne vsechno popsat
to je na uzivateli aby to obevil.“*
| z toho | stav dnes |
|---|---|
| vrstvy, po dávkách, hlouběji a hlouběji | máme: portrét a stránky |
| začít popisem, co runa znamená | máme: portrét |
| runy před a po | máme: stránka sousedů |
| bez tvrzení o člověku a bez rad | máme: postup oddíl 5 |
| část nemá všechno popsat, objevit to má člověk | máme jako pravidlo portrétu („nic nedořekne“); u stránek výslovně ne |
| **uzavírat každou část mindfulness** | ❓ nemáme: později owner řekl jen, že otázka runy je na konci. Jestli má mít každá stránka tiché zakončení jako Lucerna 2, je otevřené (karta, otázka 80) |
Z odpovědi Gemini stojí za převzetí ještě dvě věci jako možnost: věta o tom, že životní runa *není úkol, který je potřeba splnit, ale
krajina, ve které člověk bydlí — někdy v její světlé, někdy v její stinné podobě* (hodí se jako společný rámec každé životní runy),
a „navazující prozkoumávání“ run před a po, když člověk svou runu dočte.

### 17.4 Co z toho plyne pro osm otázek (návrh)
Tři nové pohledy Tiwazu osm otázek nenašlo. Dají se z nich udělat otázky, které má smysl zkusit i u jiných run: **co dělá s vlastní
chybou** · **co se stane, když se o ni ostatní opřou** · **v čem je její přesnost**. Jestli dávají odpověď i mimo Tiwaz, nevím —
nezkoušeno.

## 18. Rozhovor s Gemini 2026-12-15: ownerovy otázky, moje odpovědi, kontrola Gemini
Zdroj: sdílený rozhovor „Výklad denní runy“ (stav 2026-12-15), výměny 28–40; ownerova slova doslova v `owner-slova-gemini.json` zr12–zr22.
**Owner chce, abych** na jeho otázky v rozhovoru sám navrhl odpověď, zkontroloval, co napsal Gemini, a vybral, co je zajímavé pro
encyklopedii, kostru a zbytek.

### 18.1 Otázka po otázce
| # | ownerova otázka | můj návrh | Gemini | co si bereme |
|---|---|---|---|---|
| 1 | proč portrét a „cena“ zní dobře, čeho se držet | oddíl 18.2: pevný bod **a** obrat, který od té věci nikdo nečeká | pevná scéna, krátký střih, význam jako obrat, návrat k obrazu; stránku nikdy nezačínat definicí | pevný bod a obrat. Zákaz začínat definicí ne: *„Tiwaz is an arrow“* je definice a owner ji má za nejlepší |
| 2 | je dobrý nápad rozdělit životní runu na víc částí | ano, když první část dá celek a každá je uzavřená sama | totéž, bez dokladu | ano. Doklad, který jsem našel: lidé mají sklon vracet se k přerušené věci, ale lépe si ji nepamatují (metaanalýza Ghibellini a Meier 2025, čteno jen shrnutí). O návratech do appky nic doloženého nemám |
| 3 | co je životní runa, kdo je ústřední postava | oddíl 18.3 | „mapa síly“, „krajina, do které se člověk vrací“ | ústřední postava je runa ✅ shoda; krajina ❌ owner zamítl |
| 4 | čím má začít | tím, co runa je, ukázaným na jedné věci; mýtus až jako část | totéž | ✅ shoda |
| 5 | seznam všeho, co runa je | stavba hesla, oddíl 18.6 | deset, potom patnáct šuplíků | obsah ano, sloučený; patnáct se překrývá |
| 6 | je v životní runě otázka | ne povinně; věta, která zůstane otevřená, udělá totéž (*„It asks what is worth the hand“*) | nemusí být | otevřené, karta ot. 82 |
| 7 | skryté pojmy pod slovem | ano, jako nápad; ukázky 18.5 | „hlubinné uzly“, dvě až tři podoby | zapsáno v `docs/zasobnik.md` |
| 8 | jak z tempa runy udělat něco použitelného pro text a hlas | štítek tempa a jen to, co hlas opravdu umí (18.4b) | stabilita, pauzy čárkami, důraz podle runy | štítek ano; návod pro hlas z větší části neplatí |
| 9 | význam bez setí a ledu | ano, nejdůležitější věc rozhovoru | „čistá mechanika“ oddělená od obrazů | ✅ přebíráme; první heslo tak napsané je Isa |
| 10 | Isa × Jera | „V Jeře čas pracuje. Přes Isu jen přechází.“ | přebírá ownerovu větu | ownerova věta je zdroj |
| 11 | slova jako váha a teplota ukotvit | ke každému slovu: co znamená tady, kde se použije, s čím se nesmí splést | totéž, tři řádky | ✅ přebíráme |
| 12 | co z kostry patří do encyklopedie | identita, těžká runa, pojistky, odkaz na sféry (ne kopie), původ a stav | téměř totéž; sám říká, že rozcestník neměl | ✅; navíc sféry mají vlastní soubor a do hesla se neopisují |

### 18.2 Proč to zní dobře
1. **Pevný bod nestačí.** Obrácená zkouška: portrét Isy měl taky jediný pevný bod (led), a přesto owner řekl „typická Isa, kterou dělá každý“.
2. **Co má Tiwaz navíc, je obrat.** Šíp: každý čeká rychlost a cíl, text řekne, že vybrat jeden směr znamená nechat ostatní být. Ruka: každý
   čeká odvahu, text řekne, že cena byla známá předem. Led v Ise udělal jen to, co od ledu čeká každý: zastavil se a nejde urychlit.
3. **Pravidlo k vyzkoušení 🔶:** jedna věc, kterou si každý představí, a o ní jedna věta, kterou by o ní sám neřekl. Když ta věta chybí, je to učebnice.
4. **Hranice:** dva dobré texty a dva špatné, všechno jedna runa proti jedné; posoudil jen owner.

### 18.3 Návrh definice životní runy 🔶
> Životní runa je runa, v jejímž čase se člověk narodil. Text je o ní, ne o něm: ukazuje ji po částech, pokaždé z jiné strany. Co z ní zná
> ze sebe, pozná sám — a něco nepozná.
1. **Ústřední postava** je runa. Člověk v textu není; jsou v něm lidé obecně.
2. **Dynamika:** první část dá celou runu; další ji otočí. Tři způsoby, jak o ní mluvit: **portrét** (runa sama) · **příběh** (stalo se to
   někomu) · **chvíle** (obyčejný den). Ukázka všech tří: `docs/runy/isa.md` oddíl 7.
3. **Počet částí** určí runa, ne šablona.

### 18.4 Co owner 2026-12-15 odmítl nebo odložil
1. ❌ **Hlas 1, Rúnar v první osobě** — *„velmi spatne. runar tohle nedela. nemluvi sam za sebe.“* Vzal jsem ho z řádku „Viděl jsem…“
   v `RUNAR_DESIGN.md`; ten řádek je opravený.
2. ❌ **Rámec „krajina, ve které člověk bydlí“** — *„nejedna se o zadnou fyzickou krajinu. je to jen metafora, ale stejne v ni nebydli …
   tahle definice vubec nesedi.“* Den předtím ho owner přijal slovy „me se taky libi“; platí novější.
3. ❌ **Stránka „Led, který unese“** — *„je to toceni se v kruhu … typicka ISA kterou dela kazdy protoze to je zaklad.“* Gemini ji chválil.
   Znění: *There is a side of Isa that is easy to miss, because it asks for nothing. / Where the water stopped, there is now a way across …
   Stillness, held long enough, will carry weight. / But it carries on its own terms …*
4. 📦 **Hlas 2, plynulé vyprávění** — *„je lepsi. pro zivotni runu to urcite nepouzijem ale treba nekde jo“* → `docs/zasobnik.md`. Celé znění:
> Isa is ice.
>
> Water stiffens. A movement that was under way a moment ago comes to a stop, and all at once there is nowhere to hurry to. It need
> not be an end — only that the time has not come, and until it does, nothing goes further.
>
> That is hard to leave alone. Something wants to break the surface, to push, to set things running again, and the ice takes no
> notice. Some things will not be hurried. Underneath, the water may still be moving where no one can see.
>
> And when the pushing stops, the quiet turns out not to be empty. Everything else has gone still, and one thing is left standing in
> it: one line, one moment, plain to see.

### 18.4b Kontrola: co Gemini říká o hlasu ElevenLabs
| tvrzení | co máme změřené | platí? |
|---|---|---|
| stabilita řídí, jak hlas skáče, různá podle runy | dnes jedna hodnota pro všechno; mezi variantami bylo nad šumem jen výška a tempo (`RUNAR_EVAL_LOG.md` 2026-10-28 (1), jedno čtení na jazyk) | nedoloženo |
| delší pauzy čárkami a kratšími odstavci | dlouhou pauzu udělá značka `[long pause]` (1,50 s), tečky jen 0,90 s | ne |
| text napsaný v rytmu runy přečte hlas správně skoro sám | nezkoušeno | nevíme |
**Použitelná cesta 🔶:** heslo nese tempo a dvě až tři povolené značky z `supabase/functions/_shared/voice_direction.ts`; model výkladu, který je
dnes vkládá podle textu, by vybíral jen z nich. Rozhodne poslech, ne tabulka. Stojí to volání API, proto až na ownerovo ano.

### 18.5 Skryté pojmy — dvě ukázky 🔶 (pracovní angličtina)
**under someone else's wing** (ownerův příklad)
> There are two ways to stand under someone else's wing. A thing is taken out of another's hands without asking, because that is quicker, or
> kinder. Or a thing is left lying until someone else picks it up, and nobody says so aloud. From outside they look the same.

**whose turn it was** (z příběhu Isy)
> A thing between two people can stand still for different reasons. Each is waiting for the other to go first. Or one of them let it go long
> ago and has never said so. Or both have forgotten what it was about, and only the silence is still being kept.
Hranice: o lidech obecně, ne o čtenáři (4J2); žádná rada (4J3); v jednom textu nanejvýš jeden, ať text není plný odkazů.

### 18.6 Stavba hesla: co z patnácti šuplíků zůstalo 🔶
| v hesle | co z Gemini slučuje |
|---|---|
| význam bez obrazů | podstata, síly a mechanika |
| co slova znamenají a s čím se nesmí splést | paradoxy a záměny, ukotvení slov, odlišení od run |
| příliš a chybí, první reakce | stíny, syrová × usazená |
| životní situace | životní situace |
| obrazy | tvar a obrazy, smyslový otisk |
| texty podle vrstvy | otázky, životní runa |
| vedle jiných run | reakce a vazby |
| tempo a hlas | rytmus a rychlost |
| pojistky | pojistky konkrétní runy |
| zákulisí | kořeny a mýtus, čas |
**„Usazená podoba“ vypuštěna:** u těžké runy by z ní byla ctnost nebo útěcha (4J5); varoval i Gemini. Zůstala jen první reakce.
**Past, kterou Gemini neviděl:** ownerův popis Isy říká, že pod ledem může být voda dál a její pohyb jen není vidět. To je skoro věta o Jeře.
V hesle je proto Isa „co tam bylo, tam pořád je“, ne „tajně se to děje“.

### 18.7 Dva texty Isy, které z hesla odešly (2026-12-15)
1. ❌ **Příběh o dvou sestrách** — owner: *„pribeh je spatny. dve sestry? proc? 9 roku proc? tohle bylo uz davno receno ze nikdy!“* (H161; jádro 4J12, 4J13).
   Gemini ho chválil. Proč se pravidlo k psaní nedostalo: `docs/audit/2026-12-15-pravidla-pro-texty/README.md`.

> Two sisters stopped speaking in the middle of an argument. That was nine years ago.
>
> Since then one of them has moved house twice, and the other has gone grey. The argument has not aged a day. It stands at the same
> sentence, and both of them could still say whose turn it was.
>
> People say that time heals. But time needs something that moves. Over a thing that has stopped, it only passes.
>
> Isa is not the anger, and it is not the end between them. It is the sentence, still open, where it was left.

2. ❌ **Druhé zmáčknutí vypínače** — vyřadil lab sám: výpadek proudu a technika zatím ne (4J14) a „for years“ (4J12). Owner se k němu nevyjádřil.
   Myšlenka (druhé, silnější zabrání, o kterém ruka ví, že nepomůže) zůstává v hesle jako první reakce runy.

> The power goes out in the middle of supper. The fridge shudders and falls silent, and only now does anyone notice that it had been
> humming all along.
>
> Someone presses the switch. Nothing. Someone presses it again, a little harder.
>
> That second press belongs to Isa as much as the silence does. The hand knows it will not help. Doing nothing is simply harder.
>
> Then the hand drops, and for a while nobody speaks. From the next room comes the ticking of a clock that has hung there for years.

3. ❌ **Stuha** a 4. ❌ **První řeky**, dva příběhy podle „ceny“ Tiwazu — owner na otázku, která je blíž: *„ani jedna.“* (H163). Důvod neřekl.
   Napřed chce vidět čtení Tiwazu s Týrem a vlkem o šesti částech: oddíly 8 (R), 9.3 a 10.4.

> The wolf Fenrir had broken every chain the gods could make. Then they brought him a ribbon, smooth and soft as silk.
>
> He pulled. The harder he pulled, the tighter it held.
>
> There was nothing wrong with the wolf's strength. It had been enough for every chain, and now it was the very thing that drew the
> ribbon tight. And when he lay still, the ribbon did not let go either.
>
> That is the hard part of Isa. It does not ask how strong anyone is. It asks what is left once the pulling stops.

> The first rivers ran out into emptiness, farther and farther from their source. On the way, the water began to harden.
>
> Then the rivers were ice. They stopped, and ran no more.
>
> Nothing had stood in their way. There was no wall and no dam. They had only come too far from where they began.
>
> That is what Isa knows about standing still. It does not ask what is blocking the way. It asks how far back the source is.

   Prameny: Stories (checked in the original, heimskringla.no, 2026-12-15). Gylfaginning 34: the wolf broke two fetters; the third was *"sléttr ok blautr sem
silkiræma"*, and *"því harðara er hann brauzt um, því skarpara var bandit"*. Gylfaginning 5: the rivers Élivágar came so far from their springs
that they hardened into ice, and *"sá íss gaf staðar ok rann eigi"*. No source ties either story to the rune Isa; the link is ours. In 7.3 the
source says it was the venom in the rivers that hardened; the text says water.

## 19. Rozbor šestidílného čtení Tiwazu: co je silné, co slabé a jak je udělané (2026-12-15)
Owner (H164): *„ale to cteni do sebe zapada. hlavne je to porad to nejlepsi s cim jsi prisel. zkus ho analyzovat a rozebrat do podrobna“* · *„bude
potreba pridat znacky jak jsi ho udelal tak aby se to dalo replikovat na jinou runu.“* Texty: 1 = oddíl 8 (R), 2 = 9.3, 3–6 = 10.4. K částem 3–6
řekl 2026-12-14 *„neni to ono“*; platí novější: celek se mu líbí.

### 19.1 Změřeno
| část | slov | vět | vět se záporem | vlk / ruka | doslova z portrétu |
|---|---|---|---|---|---|
| 1 portrét | 176 | 13 | 7 | 1 / 1 | — |
| 2 cena | 97 | 11 | 4 | 2 / 4 | jen vložení ruky |
| 3 jedna strana | 79 | 7 | 2 | 0 | *on every side at once* · *for the sake of what matters more* |
| 4 natažený šíp | 56 | 4 | 2 | 0 | nic |
| 5 druhá síla | 55 | 6 | 3 | 0 | *does not say the road made sense* |
| 6 klid | 69 | 5 | 2 | 0 | skoro nic |
1. **Vlk je jen v částech 1 a 2.** Výtka „točí se kolem vlka a ruky“ (Gemini ji 2026-12-15 opakuje) patří stránkám z pramenů, oddíl 13.
2. **Zápor má 20 ze 46 vět.** Portrét Isy 5 z 11.
3. **Kostra i většina vět je ve statickém popisu Tiwazu, znění B** (`RUNAR_POPISY_RUN.md`): osa, napětí, vypuštění, vlk, natažený šíp, boj jen pro
   výhru, otázka. Moje je rozdělení do částí, zkrácení na dopad (*The chain held. The hand was gone.*), *easy to pass over*, návrat k ruce a součet v části 6.

### 19.2 Silné stránky
1. **Jedna věc s více vlastnostmi.** Šíp má osu, napětí a vypuštění; každá vlastnost je kus významu. Proto unese celé čtení.
2. **Portrét má dveře.** Každý jeho odstavec otevírá jednu část: strany → 3 · cena a vlk → 2 · natažený šíp a boj pro výhru → 4 a 5 · klid → 6.
3. **Část 2 je osa času a ostatní stojí kolem ní:** 3 *before any price is paid* · 4 *between the choice and the price* · 6 po všem. Proto to do sebe zapadá,
   i když vlk už nezazní.
4. **Tvrdý dopad** ve dvou krátkých větách.
5. **Součet.** Část 6 začíná výčtem *an axis, a price, something left behind, a long wait, and a warning*: pět slov, pět předchozích částí.
6. **Dvojník.** Část 5 ukáže sílu, která vypadá stejně. *The line is held just as firmly. Only the reason is gone.* je nejlepší věta mimo cenu.

### 19.3 Slabé stránky
1. **Jedna figura pořád dokola:** „ne X, ale Y“. U jedné runy projde, u čtyřiadvaceti to bude šablona.
2. **Vlk se vypráví dvakrát** a portrét prozradí konec (*he lost it*). Část 2 tím přijde o napětí. Oprava: portrét skončí u ruky v tlamě, dopad až v části 2.
3. **Části 3 a 5 opakují portrét** místo aby ho obrátily.
4. **Scénu má jen část 2.** Části 3–6 mluví pojmy (*direction, strength, force*); *a direction that means something* neříká nic a *one thing* neříká co.
5. **Řetěz je nepřesný:** v Gylfaginning 34 vlk řetězy přetrhl a držela stuha. Slovo je z popisu; *the binding held* by sedělo.
6. **Poslední otázka je kostrbatá** (*worth carrying the price it brings*), je to přeložená čeština.
7. **Žádná životní situace,** přitom smí (H157).

### 19.4 Značky — z čeho se to skládá
| značka | co dělá | u Tiwazu |
|---|---|---|
| BOD | jedna věc, kterou si každý představí, aspoň se třemi vlastnostmi; každá je kus významu | šíp: osa, napětí, vypuštění |
| DVEŘE | věta portrétu, která něco nakousne a nechá být; jedna na část | *An arrow can stay drawn a long time* |
| ZLOM | děj, po kterém už nejde vrátit zpátky; scéna ve 2–3 větách | ruka v tlamě |
| DOPAD | dvě krátké věty | *The chain held. The hand was gone.* |
| PŘEHLÉDNUTÉ | co na tom ději člověk mine | cena byla známá předem |
| NÁVRAT | konec se vrátí k věci ze scény | *what is worth the hand* |
| PŘED · MEZI · PO | další části mají místo v čase vůči zlomu, zlom sám neopakují | části 3, 4, 6 |
| DVOJNÍK | síla, která vypadá stejně, a čím se pozná | boj jen pro výhru |
| SOUČET | začátek poslední části jmenuje, co každá část přinesla | *an axis, a price…* |
| OTÁZKA | nepovinná, jestli tam má být, je otevřené (82) | z popisu |

### 19.5 Obrácená zkouška
1. **Proč stuha a řeky nevyšly** (domněnka, owner důvod neřekl): vzal jsem z „ceny“ povrch (mýtus, dopad, závěr „neptá se“). Scéna stála sama: portrét Isy k ní
   nemá dveře a žádná další část kolem ní nestojí.
2. **Dá se to přenést na Isu?** BOD: jedna čára (nic neodbočuje, drží stav, síla se nemá čeho chytit). ZLOM z popisu Isy (*„Rozbít led. Zatlačit.“*): loď zamrzlá
   u břehu a někdo vezme sekeru na led; *The ice gave. So did the hull.* PŘEHLÉDNUTÉ: do té chvíle nebylo nic ztracené. PŘED: poslední pohyb · MEZI: chuť něco udělat ·
   DVOJNÍK: ticho, které je jen odmítání · PO: jedna věc, která zůstala vidět. 🔶 jen mapa, text není.
3. **Hranice:** jeden text, jedna runa, jeden čtenář. Znění B mají jen Tiwaz a Ehwaz; u ostatních run je popis kratší a ZLOM v něm může chybět.

## 20. Otevřený vějíř (2026-12-15)
Zdroj: https://share.gemini.google/bScWBduTJ2V3 (rozhovor „Výklad pětirunového kříže“, dvě poslední výměny). Owner: *„mluvili jsme tady o feature kde by se za
nejakym vyzname objevilo jeho dalsi moznosti nebo popis“* · *„otevreny vejir! to je ono. chtel bych to vice rozebrat, kde by to mohlo najit svoje uplatneni?“*
**Můj obraz:** vějíř má **čep** a **žebra**. Čep je jeden přesný význam a nehýbe se. Žebra jsou dvě až tři různá místa v životě, kde se tentýž význam ukáže.
Zavřený je jedna ostrá věta; otevře ho člověk. Vějíř bez čepu je horoskop.
| místo | Gemini | já | proč |
|---|---|---|---|
| klepnutí na slovo | třetí podoba z tří | ✅ **hlavní podoba** | na tohle se owner ptal; text zůstane ostrý. Jsou to „skryté pojmy“ ze zásobníku č. 2 |
| heslo runy | blok „kde všude se to ozývá“ | ✅ už je | oddíl 5 hesla (životní situace) = zásoba žeber; doplnit, ke kterému významu patří |
| životní runa | neuvádí | ✅ **sedí nejvíc** | portrét je zavřený vějíř, části jsou žebra, BOD je čep (19.4) |
| výklad se vztahovou runou | věta „ať už X, nebo Y“ | 🔶 jen tam a jednou | lab výkladů oddíl 23; domlouvá se tam |
| Lucerna 1 | „někdy proto, že … jindy proto, že …“ | ✅ jako pojistka | dvě příčiny, žádná není soud |
| Zrcadlo | dvě roviny ve větě | ❌ ve větě, smí na klepnutí | Zrcadlo je jedno a obecné (H122) |
| runa dne | nechat otevřené, jestli úleva, nebo odpor | ❌ | má být krátká a úderná (H125); „ať X, nebo Y“ ji otupí |
**Kde s Gemini nesouhlasím:** říká, že vějíř je nástroj proti cold readingu. Věta „někdy tak, jindy opačně“ je ale jeho známý trik, sedne každému; náš postup ji
v životní runě zakazuje (oddíl 1 bod 3). Vějíř je poctivý, jen když žebra ukazují **tentýž** význam na jiném místě, ne jeho opak.
**Pravidla 🔶:** 2–3 žebra · o lidech obecně, nikdy „ty“ · žádný čas, rodinná historie ani technika (4J12–4J14) · žebra mají stejnou váhu · u těžké runy bez útěchy ·
předem napsané, bez volání modelu · hlas je nečte · v jednom textu jeden vějíř.
**Ukázka (Tiwaz, pracovní angličtina, neověřená):** *Tiwaz **gives something up** for the sake of what matters more.* → *The last word is left to someone else, because
winning it was never the point.* · *A piece of work goes out under one name, and so do its mistakes.* · *A good offer is turned down, because taking it would mean standing on two sides.*

## 21. Isa: moje šestidílné čtení proti Gemini (2026-12-16)
**Podle:** V4 (karta životní runy, heslo Isy, postup 4c). Gemini kostru neznal, jeho text je z 2026-12-14.
Owner (H173): *„sekera je pribeh o lodce a nekom kdo ji prisel vysekat. co to ma spolecneho s zivotni runou?“* · *„neni to ono. hodne opakovani. nevim jestli je chyba
prave v tom ze jsme moc dlouzi. zkusime jiny pohled.“* Zdroj Gemini: https://share.gemini.google/EiXQSzP2QFy6 (rozhovor „Anatomie životní runy“, přečten celý). Ownerovo
zadání v něm je nejpřesnější popis úkolu, který máme: *„nemela by o me nic tvrdit, ale mel bych se dozvedet co runa reprezentuje a melo by to byt receno takovou formou
aby se v tom clovek hledal.“*

### 21.1 Změřeno
| | moje Isa (6 částí) | Tiwaz (6 částí) | Gemini Isa | nový pokus |
|---|---|---|---|---|
| slov | 409 | 448 | 153 (přeloženo) | 123 |
| vět o scéně (věci, lidé) | 43 % | 20 % | 8 % | — |
| vět, kde je runa jménem | 20 % | 22 % | 50 % i s odkazy (*it*, *this force*) | — |
| co se vrací | loď v částech 2, 5, 6 · led v 5 ze 6 · sekera v 2, 4, 6 · *nothing* 11× | vlk v 1 a 2 | klid × ustrnutí ve 3 z 5 částí | — |
Čtenář bez znalosti run (jeden, anglicky, Gemini v mém překladu; startovní kontext projektu měl načtený) dostal tři texty bez jmen autorů: moje šestidílné, Gemini a
krátký pokus R. Hlavní postava: u mě *„loď, ke konci ten někdo na břehu“*, u Gemini *„abstraktní síla“*, u R *„Isa sama“*. Pořadí dal moje · R · Gemini; ownerův verdikt váží víc.
**Žádný ze tří textů neříká, proč je to runa narození.**

### 21.2 Moje čtení
- **Silné:** jedna skutečně nová myšlenka (*až do sekery byla loď celá*) · *By now there is a path in the snow* (čtenář se v ní našel, zapamatoval si ji) · obrat na konci ·
  nikoho neutěšuje ani nehodnotí přímo.
- **Slabé:** loď přebila runu · scéna se neopustila (přesně to, co owner vytkl vlkovi; značka ZLOM to má zakázat a já ji porušil) · skoky v čase matou · text se sám
  vysvětluje (*This is the part…*, výčet v části 6) · skryté poučení *nesekej*.
- **Příčina:** potřetí jsem místo významu runy hledal příběh (sestry · stuha a řeky · loď). U Tiwazu příběh funguje, protože ruka je přímo jeho mýtus a zazní jednou.
  Isa takový příběh nemá a vymyšlený ji zakryje. Značky z 19.4 popsaly stavbu, ne podmínku, že příběh musí patřit runě.

### 21.3 Čtení Gemini
- **Silné:** mluví o runě od první věty · krátké · obě strany vedle sebe, tam se člověk hledá · tření se světem, které tlačí na rychlost · **nejlepší myšlenka:** pod ledem může
  téct řeka, nebo tam není nic, a zvenčí to nikdo nepozná. Řeší i naši past s Jerou (heslo Isy oddíl 3).
- **Slabé:** učebnicová Isa (led, řeka, klid × ustrnutí), kterou owner odmítl (H156) · *Led nic neničí* není pravda, led trhá skálu (H42) · útěcha a ctnost u těžké runy
  (*chladná hlava, opora, aby se věci nerozpadly*, 4J5) · jedna dvojice řečená třikrát, text se nikam neposune · otázka předpokládá, že *tě* ticho drží pohromadě (4J2) ·
  obecné obraty (*energie se stáhne, hluk a chaos*) · začíná rámcem „krajina“, který owner zamítl (H156).

### 21.4 Co z porovnání vychází
1. **Já mám obraz bez runy, Gemini runu bez obrazu.** Chybí prostředek: podmětem je runa a drobnosti ze života jí jen projdou, žádná nezůstane.
2. **Délka není příčina, ale zvětšila ji.** Opakuje se i Gemini na 150 slovech. Opakování vzniká, když text drží jednu věc nebo jednu dvojici místo runy.
3. **Kratší obrat je silnější:** *drží to celé a drží to, aby to nešlo dál; nikdy jedno bez druhého.* Gemini má „buď klid, nebo ustrnutí“; tady jsou to dvě strany téhož.
4. **Narození:** text má říct, že runa patří k týdnům, kdy se člověk narodil, a že se vrací. Bez toho je to jen popis runy.

### 21.5 Jiný pohled — jeden krátký text 🔶
V hesle Isy 7.2. Slepý čtenář (část B) v první verzi našel dvě vady: *comes back over something else* a *until there is a path* (četlo se jako „dokud nenajde cestu“); obě opravené,
opravené znění už nečetl. Pokus R, ze kterého vzešel (prošel bez chyby): *Isa is the moment a thing stops, and stays exactly as it was. It is in the sentence that was broken off and
not picked up again. It is in the room where nobody moves the chair. It is in the answer that does not come, however often the question is asked. / Pushing harder does not help … /
From outside, no one can tell what has stopped for good and what has stopped for now. Isa looks the same either way. / It keeps things whole. It keeps them from going on …*

### 21.6 Odmítnuté části 2–6 (z hesla Isy)
#### 2 The axe
> A boat lies frozen in at the shore. The hull is whole, the oars are inside, and the ice has closed around it. Someone comes down with an
> axe.
>
> The ice gives. So does the hull.
>
> This is the part of Isa that is easy to miss: until the axe, the boat was whole. It was held, and it was whole.
>
> Isa takes nothing. It only holds. What broke, broke under the axe.

#### 3 The last wave
> Before the ice, the water was still moving at the edge of the stones. Each wave reached a little less far than the one before.
>
> Then one of them was the last, and no one could have said which.
>
> Isa comes like that. There is no blow, and no door closes. That something has stopped is noticed only afterwards.

#### 4 The path to the shore
> Between the last wave and the axe, someone walks down to see whether the ice has let go, and walks back up. Nothing has changed. A
> little later, the same steps again.
>
> By now there is a path in the snow.
>
> That path is Isa too. Everything has stopped except the one who is waiting.

#### 5 The double
> There is a stillness that is easily taken for Isa. Another boat lies on the same shore, with open water in front of it.
>
> Not yet, someone says, and walks past. It has been said so often that nobody looks at the water any more.
>
> Nothing is holding this boat.

#### 6 What is left
> An axe, a last wave, a path in the snow, and a stillness that only looked the same. Isa says nothing about when it will let go.
>
> The axe lies in the snow, and the walking has stopped. Someone stands on the shore and looks at the boat: the split boards, and the oars
> still lying inside.
>
> Until now, they had only been looking at the ice.

## 22. Isa potřetí: proč nesedí ani krátký text (2026-12-16 noc)
Owner (H177): *„tvoje verze s obrazy neni dobra. jednoiu tam fdas mistnost, pak ruky chcu neco delat.“* · *„klasicky z extremu do extremu.“* · *„problem je ve stavbe vety ne to
ze reknu ze se nejake slovo moc opakuje.“* · *„zadny agent nevi kam se ma koukat. kde ma hleda a kde ma zapisovat data. ty jsou nakonec vsude a nikde!“*
### 22.1 Kritika Gemini ověřená na textu
| co říká | sedí? |
|---|---|
| počítám slova místo stavby myšlenky, a tím skáču z extrému do extrému | ✅ závěr z čísel byl „pryč s příběhem“, náhrada byly čtyři výjevy bez spojení |
| věty mají tutéž kolébku A + B | ✅ pět z devíti vět stojí na *…, and …* |
| *ruce chtějí*, *někdo chodí* drží čtenáře zvenčí | ✅ |
| 120 kontrol nic neříká o textu; opravené znění nikdo nečetl | ✅ kontroly hlídají zákazy, ne stavbu |
| silné: kotva v týdnech narození a závěrečný paradox | beru; owner je nehodnotil |
### 22.2 Co z toho plyne pro psaní
1. **Zkouška přeházením:** když jde věty nebo odstavce přehodit a nic se nestane, není to myšlenka, ale seznam. Minulý text šel přeházet, portrét Tiwazu ne.
2. **Každá věta vyplývá z předchozí** (*proto, protože, a když*), a vychází z jedné věci, kterou runa má sama: u Tiwazu šíp, u Isy holý tah.
3. **Slovo se opakovat smí.** Vada je stejná stavba věty. Počty slov k hodnocení textu nepoužívat.
4. **Výtka neznamená zákaz.** *Moc lodi* neznamená žádný obraz, ale obraz, který patří runě.
### 22.3 „Nový nápad“, který nový nebyl
Myšlenku o řece pod ledem jsem zapsal jako nový nápad N9 od Gemini. Stojí v samotném popisu Isy, varuje před ní heslo, které jsem psal, a hrubé hledání našlo podobné věty ve 119 souborech.
Pravidlo „napřed ověř, že to nikde není“ jsem si den předtím zapsal sám a nepustil jsem ho. Náprava: heslo runy má oddíl 13, jediné místo pro všechno, co o runě padlo; N9 zrušen.
### 22.4 Odmítnutý krátký text
> Isa belongs to the weeks when the light in the north hardly comes, and the year itself seems to stand still.
>
> It is what stops, and stays exactly as it was. The sentence that was broken off. The room where nobody moves the chair.
>
> It is not a rune for a single day. It comes back, and each time it is something else that stops.
>
> The hands want something to do, and there is nothing to do. So someone goes to check, and comes back, and goes to check again, until
> their steps have worn a path in the snow.
>
> What stopped has not changed. Isa keeps it whole, and keeps it from going on. It never does the one without the other.

## 23. Životní runa · Isa · text „tah bez ničeho“: tvrdá kritika a návrat k portrétu (2026-12-16 noc)
Owner (H180): *„proc ISA mluvi o many runes?????? zivotni runa ISA mluvi o runach?????????“* · *„ISA jako jedna myslenka. nevim proc si to takhle nazval protoze tim padem nevim k cemu
to patri.“* · *„chci aby jsi dal tvrdou kritiku to co jsi ted splodil!!!“* Gemini: https://share.gemini.google/rM2nrQeqYply (výměny 4–8, přečteno celé).
### 23.1 Kritika
1. **Začíná jinými runami.** Isa přijde až druhou větou. Člověk si otevřel svou runu a dostal úvod do písma, tedy zase „wikipedii“ (H147).
2. **Isa je popsaná tím, co jí chybí.** Větev, rameno, špička patří jiným runám.
3. **Vysvětlení je slovní hříčka.** Že věci stojí, *protože* kresba nemá špičku, není pravda o životě, jen o čarách. *That is why* to vydává za důvod.
4. **Není v něm člověk.** Chuť něco udělat (M3) zmizela. Z extrému „samé výjevy“ do extrému „žádný život“, a to ve zprávě, kde píšu, že výtka není zákaz.
5. **Vlastní zkouška přeházením neprošla:** třetí odstavec o týdnech narození se dá přesunout kamkoli. Ohlásil jsem, že přeházet nejde, a nezkusil to.
6. **Zní jako důkaz, ne jako Rúnar:** *that is why, because, so, but* v každém odstavci.
7. **Zahodil přijatý portrét.** Owner 15. 12. řekl, že ho bere jako začátek a že se ladí. Čtyřikrát jsem místo ladění napsal něco nového.
8. **Jméno nic neříkalo;** „myšlenka“ je navíc ✦ pod čtením.
9. **Slepý čtenář** hlásí chyby, ne jestli text patří k životní runě. „Prošlo bez chyby“ jsem podal jako doporučení.
### 23.2 Gemini: co platí a co ne
| co říká | můj závěr |
|---|---|
| Isu pořád vysvětluji oklikou přes něco jiného (loď, židle, jiné runy) | ✅ nejpřesnější věta celé kritiky |
| třetí odstavec je šev | ✅ ověřeno přeházením |
| konec řetězí spojky, poslední věta má stát sama | ✅ |
| napřed „zásadní posun“, „naprosto“, a *many runes* vytkne až po ownerovi | ❌ pochvala od něj není doklad; stejně chválil sestry |
| z tvaru se „přirozeně odvíjí celý mechanismus“ | ❌ z kresby nevyplývá, proč se v životě něco zastaví |
| oprava *Isa is one upright stroke, with nothing added – no branch, no arm, no tip* | 🔶 začíná Isou, ale pořád ji popisuje cizími díly |
| jeden text = jeden fyzický prostor | ❌ jako pravidlo: portrét Tiwazu má šíp i ruku ve vlčí tlamě a ownerovi se líbí. Platí, že obraz má patřit runě |
| dvě věty po sobě nesmí mít stejnou stavbu | ❌ jako pravidlo: *It needs an axis, it needs tension* je v Tiwazu silné; vadí, když je stejná celá řada |
| cesta ve sněhu zůstala, protože ji owner pochválil | ❌ pochválil ji slepý čtenář, ne owner |
### 23.3 Řešení
**Ladit přijatý text, nepsat nový.** Portrét verze 3 (heslo Isy 7.1) mění ve verzi 1 tři místa. Nový text jen tehdy, když owner přijatý zavrhne.
První verze konce (*the one thing that stopped is in plain sight*) padla u čtenáře: když stojí všechno kolem, zastavená věc nevynikne.
### 23.4 Odmítnutý text
> Many runes are one upright stroke with something added to it: a branch, an arm, a tip that gives it somewhere to go. Isa is the stroke with
> nothing added.
>
> That is why things stay where they are when Isa comes. Whatever was under way has lost its next step and nothing else, so it stands there just
> as it was, neither gone nor settled. Pushing at it changes nothing, because a push needs somewhere to go, and that is exactly what was never
> added.
>
> Isa belongs to the weeks when the light in the north hardly comes and the year itself seems to stand still. That is why it is the life rune of
> whoever was born in them.
>
> But a stroke with nothing added has nothing to hide behind either. Once everything around has gone still, the thing that stopped can be seen
> for what it is. Isa keeps it whole, and keeps it from going on, and never does the one without the other.
