# Kompas — Tiwaz ve středu; Isa, Jera, Kenaz, Gebo kolem (návrh čtení k posouzení ownerem)

Psáno ručně (CODE, subagent), 2026-12-16. Nic necommitováno, žádné API. Text je anglicky, islandská verze napsaná není.

## Rozložení run (můj předpoklad — zadání místa neurčilo)
Runy kolem jsem dal na místa v pořadí, v jakém je owner jmenoval, a v pořadí, v jakém je appka losuje
(`runes[1..4]` = nad, pod, za, před; `SPREAD_CONFIG.cross.positions.en` ve `v2/runar-config.js`):

```
              [ Isa ]
          Above / Support
[ Kenaz ] —— [ Tiwaz ] —— [ Gebo ]
Behind / Past  Centre / Core  Ahead / Direction
              [ Jera ]
          Below / Obstacle
```

Jiné rozložení = jiný příběh; tohle není jediné možné.

## Jak by to uživatel viděl (EN)

**COMPASS**

> A direction has been chosen, and its price was known before the choice. It began with one thing seen clearly, close at hand. Once seen, it could not be unseen, and being on every side at once was over. Now everything around the choice has stopped. Nothing pulls it aside, nothing calls it back, and nothing carries it forward. The price is paid at once; what it was paid for comes in its own time. In that gap the choice starts to be weighed again, not because anything has changed, but because nothing shows yet. Each weighing spends some of the calm the choice was made in. As things stand, the weighing is turning into a tally of the price. A price that is tallied becomes a debt someone owes; one that is not tallied becomes a gift. It is still the same price.
>
> ✦ What does a gift cost the one who receives it?

Délka: 11 vět, 144 slov (spočítáno `wc -w`). v2 Kompas má strop 7–9 vět a 130 slov, takže text je o 14 slov a dvě věty delší. Zkrátit jde v Isa nebo Jeře.

### Která část patří které runě (appka rozsvítí text u runy podle segmentů JSON, pořadí jako v `_krizVyznam`: střed, za, nad, pod, před)
| runa · místo | text | co z runy nese |
|---|---|---|
| Tiwaz · Centre | A direction has been chosen, and its price was known before the choice. | M1 jeden směr zvolený + M2 cena známá předem (heslo) |
| Kenaz · Behind | It began with one thing seen clearly, close at hand. Once seen, it could not be unseen, and being on every side at once was over. | jasné vidění jedné věci zblízka; co jednou uvidíš, nejde nevidět → odtud volba (stojí na všech stranách naráz už nejde = Tiwaz M1) |
| Isa · Above (opora) | Now everything around the choice has stopped. Nothing pulls it aside, nothing calls it back, and nothing carries it forward. | zastavení; opora = nic netáhne stranou (Tiwaz 8.10: šíp letí rovně, protože ho nic netáhne stranou); cena opory = nic nenese dál (těžká runa, bez útěchy) |
| Jera · Below (překážka) | The price is paid at once; what it was paid for comes in its own time. In that gap the choice starts to be weighed again, not because anything has changed, but because nothing shows yet. Each weighing spends some of the calm the choice was made in. | čas, který pracuje a nedá se popohnat; druhá strana na místě překážky = znovu a znovu zjišťovat, jestli to roste → u Tiwazu jeho selhání „vážení nekončí“ (heslo 8.5); cena = klid Tiwazu („vědět proč“, M7) |
| Gebo · Ahead (směr) | As things stand, the weighing is turning into a tally of the price. A price that is tallied becomes a debt someone owes; one that is not tallied becomes a gift. It is still the same price. | výměna bez počítání × dar, který se tiše změnil v dluh; potkává se s Tiwazem „příliš“: oběť, která si vede účetnictví (heslo 4, 8.6); konec drží obě strany otevřené |
| ✦ | What does a gift cost the one who receives it? | o krok dál: druhá polovina otázky Gebo (přijmout, aniž bys hned musel vracet); neopakuje text, žádná runa jménem |

## Proč je to postavené takhle (aby se to dalo posoudit)
1. **Jeden střed:** celé čtení je o síle Tiwazu (směr s cenou). Ostatní runy nepřinášejí vlastní téma ani obraz, každá s tou silou něco udělá:
   Kenaz ji přivede, Isa ji podrží (a zastaví), Jera ji zatíží (pochybnost), Gebo jí dá směr (dluh, nebo dar).
2. **Příběh, ne věty s významem run:** každá věta vychází z předchozí (zvolená cena → odkud → ticho kolem → čekání a vážení →
   vážení se mění v počítání). Žádná věta neříká „Jera is…“; jména run v textu nejsou.
3. **Napětí, dynamika, cena:** v sázce je, čím se zaplacená cena stane (dluh, nebo dar), a nerozhodne se to. Na konci je situace jiná
   než na začátku (klid ubývá, z vážení je účet). Cena je konkrétní tomuhle ději: opora Isy nic nenese dál, Jera stojí klid.
4. **Bez obrazu:** žádná scéna, krajina ani lidé (V4 směr H160 i v2 Kompas „no scene“). Přesná slova místo „something“: *a direction,
   the price, the weighing, a tally, a debt, a gift*.
5. **Těžké runy (Tiwaz, Isa):** žádná útěcha ani slib lepšího konce; „gift“ stojí jen jako jedna ze dvou možností, ne jako příslib.
6. **Konec:** odstavec končí jednou větou, kterou žádná runa neřekne sama (v2 `landing` Kompasu / tvar K3 z labu oddíl 33);
   otázka je až v ✦ (v2 `THOUGHT_LINE_KRIZ_EN`: otázka o krok dál, nejvýš 12 slov).
7. **Místa „za“ a „před“:** podle labu oddíl 22 je čte člověk jako tvrzení o svém životě a předpověď. Proto „Behind“ mluví o tom, odkud
   vzešla volba (ne o minulosti čtenáře), a „Ahead“ jen „as things stand“ — kam se to kloní, ne co se stane.
8. **Čtenář není podmětem** (vada modelu v P23, lab oddíl 32): podmětem je vždy síla nebo věc (*a direction, the price, the choice, the weighing*).

## Slepý čtenář (pokyn `docs/slepy-ctenar.md` celý a beze změny + vzory části B, jako lab oddíl 31; subagent, ne API)
**Kolo 1** (první znění): 10 z 11 vět PASS, ✦ PASS. REWRITE jen věta 9 *„As things stand, the price is heading into an exchange.“* —
E4 (*„heading into an exchange“* nezní rodile) a E2 (*exchange* = obchod / hádka / burza). Celek: věty 1–8 jeden děj, od věty 9
„děj a pak poučka“. Poznámky: *„standing on every side at once“* trochu nerodilé; *„the calm the direction stood on“* zakopne;
✦ *„What turns a price that was paid into something given?“* opakovala odpověď věty 10 („nepočítat“) a zněla jako kvíz.
**Co jsem změnil:** věta 3 *being on every side*; věta 8 *the calm the choice was made in*; věty 9–11 Gebo přepsané tak, aby zůstaly
v ději (z vážení se stává počítání), a dluh má směr (*a debt someone owes*); ✦ nová.
**Kolo 2** (znění výš, všechny věty znovu): **0 REWRITE**, 11 z 11 vět a ✦ PASS. Věty 1–9 čte jako jeden děj, ve větě 9 už nevidí švy.
Celek je pořád „děj a pak poučka“: věta 10 vystoupí do obecného pravidla, věta 11 ji vrátí k téhle ceně a ✦ pravidlo obrátí.
Poznámky (rozhoduje owner):
1. Věta 9: *„a tally of the price“* je trochu zvláštní, protože počítat (tally) se dají náklady, ne jedna cena. Je to jen styl.
2. Věta 10: *„someone“* přivede druhého člověka do příběhu, kde dosud nikdo nebyl. Volba mohla být jen pro sebe. Potřebuje příběh příjemce?
3. ✦ obrací pohled na toho, kdo přijímá. Kotvu má jen díky „someone“ ve větě 10. Když se věta 10 změní, ✦ ji ztratí. Člověk, který žije
   z pomoci (bez práce, v péči), může otázku vztáhnout na svou závislost. Je to otázka, ne verdikt, proto to není E6.

**Poznámka pro ownera (čtenář ji nerozhoduje):** věta 10 může člověku, který pečuje o umírajícího a z únavy si „počítá“, znít jako
„kazíš svou oběť“. Je to věta o ceně, ne o čtenáři, proto ne E6 — ale ať to posoudí owner.

## Hranice
Jeden ruční text, jeden autor, jedno rozložení run; slepý čtenář je téhož druhu modelu a mezi běhy kolísá (lab oddíl 31). Model
v appce podle tohohle nepsal. Islandská verze chybí. Významy Jery, Kenazu a Geba nemají heslo v encyklopedii — vzaté z `KRIZ_VYZNAM`
(kód v appce) a statického popisu run, který je od D 2026-12-15 (4) jen původ; jestli to smí lab dočasně, je otevřená otázka 86 karty výkladů.

## Odkud jsem bral
| soubor | co z něj |
|---|---|
| `C:\Users\zkuku\Downloads\Runar-admin\docs\runy\tiwaz.md` | význam středu: M1 jeden směr, M2 cena známá předem, M4 čekat bez pochybností, M7 klid z „vědět proč“; 4 a 8.6 příliš = oběť s účetnictvím; 8.5 šíp, který neletí (vážení nekončí); 8.10 rovný let, nic netáhne stranou; 3 cena ≠ dluh; 11 zábradlí (žádné „it will be worth it“) |
| `C:\Users\zkuku\Downloads\Runar-admin\docs\runy\isa.md` | význam Isy: M1 zastaví a zůstane, M4 zůstane jedna věc; 3 Isa × Tiwaz (Tiwaz drží záměrně, Isa nemůže) a Isa × Jera (v Jeře čas pracuje, nad Isou jen plyne); 9 vazby Isa → Jera, Isa + Kenaz; těžká runa |
| `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-character.js` | `KRIZ_VYZNAM` (Kenaz: seeing one thing clearly, close at hand · Jera: time doing its work / checking again and again whether it has grown · Gebo: exchange in which no one keeps count / giving that has quietly become a debt); `RP_KRIZ.en` (intro, pokyny, `landing`, délka 7–9 vět / 130 slov, výstup po runách v JSON); `_krizVyznam` (pořadí střed, za, nad, pod, před); `THOUGHT_LINE_KRIZ_EN` (✦ = otázka o krok dál, max 12 slov) |
| `C:\Users\zkuku\Downloads\Runar-admin\v2\runar-config.js` | `SPREAD_CONFIG.cross.positions.en` — jména míst, jak je uživatel vidí; pořadí runes[0..4] |
| `C:\Users\zkuku\Downloads\Runar-admin\RUNAR_POPISY_RUN.md` | statický popis (jen původ) Kenaz (světlo ukáže věc, pak ji nejde vidět jako dřív), Gebo (dar mezi dvěma stranami, není účetnictví; otázka „přijmout, aniž bys musel hned vracet“ → ✦), Jera (čas, který pracuje; nevykopávat, jestli roste) |
| `C:\Users\zkuku\Downloads\Runar-admin\RUNAR_SPREADY.md` | Kříž/Kompas: místa a co znamenají; jak se čte ve v2 (v5.48); ✦ ve výkladech |
| `C:\Users\zkuku\Downloads\Runar-admin\docs\eval\2026-11-26-v4-sfery\kostra-v4\vyklady.md` | V4 směr: jeden střed = síla středové runy, ostatní ji tvarují; bez obrazu ve výkladu; přesné slovo; Kompas je zastavený (owner 2026-12-14) |
| `C:\Users\zkuku\Downloads\Runar-admin\docs\eval\2026-12-06-vyklady-myslenka\README.md` | oddíl 22 (proč Kompas „místo = runa = věta významu“ owner zamítl; „za/před“ se čte jako tvrzení a předpověď), 25–27 (děj místo definice, napětí, dynamika, „a beginning“ místo „something“), 31 (pořadí nese → drží → narazí; cena tohoto děje, ne obecná věta), 32–33 (čtenář nesmí být podmětem; tvary konce K1–K4) |
| `C:\Users\zkuku\Downloads\Runar-admin\kostra\runar.md` | hlas: 3. osoba, žádné tvrzení o člověku, žádný pokyn ani verdikt, těžké runy bez útěchy, silné čtení (napětí, dynamika, cena) |
| `C:\Users\zkuku\Downloads\Runar-admin\kostra\pravidla-textu.json` | T01–T11: bez předpovědi, bez času (u Jery „vlastní čas“ povolen), bez vymyšlených lidí a techniky |
| `C:\Users\zkuku\Downloads\Runar-admin\docs\slepy-ctenar.md` | pokyn slepého čtenáře a vzory části B |

**Podle čeho text dělá:** kombinace — rámec, místa, pořadí, délka, konec odstavce a ✦ jsou podle dnešní appky (v2 Kompas v5.48), ale psaní (jeden střed, příběh místo vět s významem run, bez obrazu, napětí–dynamika–cena, síla jako podmět) je podle V4 labu.
