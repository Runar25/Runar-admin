# Pravdivost obrazů banky RUNE_IMAGES (2026-12-02, CODE-tune)

**Otázka:** Tvrdí některý obraz v bance něco, co není pravda (příroda, Island, řemeslo, fyzika)? Owner 2026-12-01: *„pokud tvoříš
obraz, tak si zjisti, jestli co říkáš je pravda“*, *„13. ano projdi“*.

**Vstup:** nálezy subagenta doslova → [`docs/zdroje/2026-12-01-subagent-pravdivost-obrazu.md`](../../zdroje/2026-12-01-subagent-pravdivost-obrazu.md)
(195 řádků, 2 nepravdivé, 21 pochybných; jen znalost modelu, bez webu). Číslo = pořadí řádku v RUNE_IMAGES na commitu 1d2fabb.

**Výsledek / stav:**
- ✅ Opraveno v produkci (owner 2026-12-02 *„13. ano · 14. změň“*, DECISIONS 2026-12-02 (1)): 142 Berkana (ovce v zimě nosí jehňata,
  nerodí), 53 Eihwaz (mladá bříza místo jeřábu), 163 Kenaz S2 (hlína s mokrýma rukama, ne teplem).
- ✅ **Zapsáno 2026-12-02** (owner *„7. udělej to tak, abyste to všichni pochopili“*, DECISIONS 2026-12-02 (4), v5.29): všechny návrhy
  z tabulky, po slepém čtení (subagent, 21 obrazů) přepsáno 7 míst — konečná znění v tabulce „Zapsáno“ dole; tabulka návrhů je historie.
- Návrhy k pochybným níž čekaly na ownerův výběr (owner *„15. ano“* = navrhni). IS prošla Greynirem; vazby v korpusu (Risamálheild),
  čísla u řádku. EN je táž scéna.

## Návrhy (pochybné obrazy)

| # | runa | teď (EN) | návrh EN | návrh IS | proč |
|---|---|---|---|---|---|
| 1 | Jera | …bilberries when August comes | The berry-heath grows heavy with bilberries in late August. | Berjalyngið þyngist af bláberjum síðla í ágúst. („síðla í ágúst“ 51×) | zrají od pol. srpna |
| 31 | Hagalaz | The squall strikes out of a clear sky… | The squall strikes in the middle of sunshine and is gone just as fast. | Élið skellur á í sólskininu og er farið jafn skjótt. | él chce přeháňkový mrak, přijde mezi sluncem |
| 32 | Hagalaz | …melts in an instant | The hail hammers the roof and is gone within the hour. | Haglið lemur þakið og er horfið innan klukkustundar. („innan klukkustundar“ 302×) | kroupy leží minuty |
| 38 | Nauthiz | …toward the one hour of light it gets | …toward the one hour of sun it gets. | …að þeirri einu sólarstund sem hún fær. | světla je i v prosinci 4 h, slunce v okně může být hodina |
| 44 | Jera | The day lengthens slowly toward spring. | The day lengthens by a few minutes every day toward spring. | Daginn lengir um nokkrar mínútur á hverjum degi fram á vorið. | k jaru den přibývá rychle |
| 54 | Eihwaz | …the root takes the strain and the ground goes nowhere | The slope the roots hold stays put when the scree runs down the bare hillside beside it. | Brekkan sem ræturnar halda fer hvergi þegar skriðan rennur úr berri hlíðinni við hliðina. | rozjetý sesuv kořen nezastaví; svah s kořeny drží |
| 61 | Sowilo | The midnight sun never quite sets… | Around Midsummer the sun only just dips into the sea, and the night stays bright. | Um Jónsmessuna dýfir sólin sér rétt aðeins í hafið og nóttin er björt. („nóttin er björt“ 15×) | v Reykjavíku slunce zapadá, jen se nesetmí |
| 73 | Hagalaz | After the storm, only the tree with deep roots… | After the storm, the tree with deep roots is still standing. | Eftir óveðrið stendur tréð sem átti djúpar rætur enn. | absolutní „only“; ⚠ tenhle obraz nese útěchu — souvisí s testem Hagalazu |
| 86 | Uruz | …and does not slow down | …and keeps going. | …og heldur áfram. | sníh po hruď zpomalí i soba |
| 95 | Dagaz | …daylight shines in from the other side | …and for the first time air blows through from the other side. | …og í fyrsta sinn blæs loft í gegn hinum megin frá. („blæs í gegn“ 13×) | při proražení je čelo hluboko v hoře |
| 97 | Dagaz | At midnight all goes quiet… (IS „lágnætti“) | In the bright small hours all goes quiet a moment; … | beze změny | EN ≠ IS: lágnætti je sluneční půlnoc (~1:30) |
| 100 | Blank | Black sand stretches out to the horizon… | Black sand stretches out into the fog, and nowhere are any landmarks to be seen. | Svartur sandur teygir sig út í þokuna og hvergi sjást kennileiti. („út í þokuna“ 36×) | za jasna jsou vidět hory nebo ledovec |
| 101 | Berkana | The birch leafs out before all the rest… | The birch leafs out though the ground is still cold. | Birkið laufgast þótt jörðin sé enn köld. | vrby raší dřív nebo zároveň |
| 122 | Dagaz | The first glimmer returns after the blackest midwinter dark. | After weeks in the mountain's shadow, the sun reaches down into the fjord again. | Eftir margar vikur í skugga fjallsins nær sólin aftur niður í fjörðinn. | obydlený Island nemá polární noc |
| 138 | Ingwaz | …in its burrow all summer… | …in its burrow for weeks… | …hírist vikum saman inni í holunni… | v noře asi 6 týdnů |
| 140 | Thurisaz | The thorn hedge lets nothing through without cost. | The rosebush by the wall lets no hand through without a scratch. | Rósarunninn við vegginn hleypir engri hendi í gegn án þess að rispa hana. | trnité ploty na Islandu nerostou, růže na zahradě ano |
| 141 | Thurisaz | The thorn-bush stands bare and black in the blizzard… | The rosebush by the house stands bare and black in the blizzard, but its thorns are still there. | Rósarunninn við húsið stendur ber og svartur í hríðinni, en þyrnarnir eru þar enn. | totéž |
| 179 | Thurisaz | A thorn tears your sleeve one step short of the gully's edge. | A sharp lava stone tears a hole in your sleeve one step short of the gully's edge. | Hvass hraunsteinn rífur gat á ermina einu skrefi frá gilbrúninni. („rífur gat á“ 13×) | na hraně rokle trní neroste |

**Nechat (nález slabý):** 2 Fehu (stádo po jehnění je opravdu větší než před ním) · 74 Fehu rebarbora (během sezóny platí).

## Slepé čtení (2026-12-02) a co se proti návrhům změnilo

Čtenář: čerstvý subagent, dostal jen 21 obrazů (18 návrhů + Berkana, Eihwaz, Kenaz z (1)) v IS a EN, bez důvodů. U každého: co se
děje · co je nepravda · co je nejasné · IS = EN. Nepravdivé 0/21. Přepsáno, co šlo pochopit špatně:

| # | runa | nález čtenáře | zapsáno (EN · IS) |
|---|---|---|---|
| 1 | Jera | *bláber* nejsou bilberries | …with blueberries in late August. · IS beze změny proti návrhu |
| 32 | Hagalaz | „gone“ = přestalo, nebo roztálo? | …and has melted away within the hour. · Haglið lemur þakið og er horfið innan klukkustundar. |
| 38 | Nauthiz | „flat to the glass“ nejde představit, v IS není | The plant on the sill turns toward the glass, toward the one hour of sun it gets. |
| 54 | Eihwaz | *skriða* ≠ scree; kořeny bez vlastníka | The slope where the birch binds the soil stays put when the landslide comes down the bare hillside beside it. · Brekkan þar sem birkið bindur jarðveginn fer hvergi þegar skriðan fellur úr berri hlíðinni við hliðina. (*skriðan fellur* 12×, *bindur jarðveginn* 10×) |
| 73 | Hagalaz | IS *átti* (minulý čas) a viset *enn* | Eftir óveðrið stendur enn tréð sem á djúpar rætur. (*á djúpar rætur* 95×) |
| 97 | Dagaz | *lágnætti* ≠ „bright small hours“, IS neříká léto | In the bright summer night all goes quiet a moment… · Í bjartri sumarnóttinni verður allt hljótt… (43×; *um bjarta sumarnóttina* 0×) |
| 122 | Dagaz | IS „margar vikur“ | After many weeks in the mountain's shadow… |
| 141 | Thurisaz | „black“ přehnané (šedohnědé stonky) | The rosebush by the house stands bare in the blizzard, but its thorns are still there. · …stendur ber í hríðinni… |
| 179 | Thurisaz | jak kámen trhá rukáv, proč hrana rokle | You stumble, and a sharp lava stone tears a hole in your sleeve one step short of the gully's edge. · Þú hrasar og hvass hraunsteinn rífur gat á ermina… |
| 142 | Berkana (v5.27) | „carry their lambs“ = jehňata v zimě; „warm“ přehnané | In the darkest of winter the ewes are in lamb inside the sheep-house. · …inni í fjárhúsinu. |
| 53 | Eihwaz (v5.27) | „it drops“ = bříza? | …rights itself the moment the wind drops. · IS beze změny |

Ostatní řádky jako v návrzích. IS všech nových vět: Greynir čisté. Téměř dvojice (31 × 32 Hagalaz, 140 × 141 Thurisaz) nechány — jiná sezóna.
