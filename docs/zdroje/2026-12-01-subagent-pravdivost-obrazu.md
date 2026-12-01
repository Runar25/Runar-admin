# Pravdivost obrazů banky RUNE_IMAGES — kontrola subagentem

**Zdroj:** subagent (general-purpose), zadání od CODE-tune · **Datum:** 2026-12-01 · **Proč:** owner 2026-12-01 *„pokud tvoříš obraz,
tak si zjisti, jestli co říkáš je pravda“* a na otázku, jestli projít banku: *„13. ano projdi“*.
**Vstup:** všech 195 řádků RUNE_IMAGES (EN + IS) na commitu 1d2fabb. Posuzována jen věcná pravda (příroda, Island, řemeslo, fyzika),
ne styl ani to, jestli obraz sedí na runu. Web nepoužit, jen znalost modelu. **Nejsou to ověřená fakta:** každý nález je podnět
k ověření, ne vada (memory `verify-agent-claims-about-code`).
**Využito:** RUNAR_BACKLOG.md „Vady v2 z labu V4“, bod Pravdivost obrazů. Číslo řádku = pořadí v RUNE_IMAGES (1 = první řádek pole).

Doslova (zkráceno jen o úvodní větu):

**FALSE**

- 142 · Berkana · „The ewe gives birth indoors in midwinter and the lamb finds the warmth in the dark.“ · Na Islandu se ovce připouštějí
  v prosinci (fengitími) a rodí v květnu (sauðburður). Jehnění uprostřed zimy je jen vzácná náhoda, ne obraz běžného hospodářství.
- 53 · Eihwaz · „The rowan by the farmhouse bends flat in the gust and rights itself the moment it drops.“ · Jeřáb u statku má dřevnatý kmen.
  Poryv ho nepoloží naplocho tak, aby se hned zase narovnal: ohnou se větve, nebo se kmen zlomí či vyvrátí.

**DOUBTFUL**

- 1 · Jera · „…heavy with bilberries when August comes.“ · Borůvky a vlochyně dozrávají hlavně od poloviny až konce srpna do září.
- 2 · Fehu · „…the flock is bigger than it was in spring.“ · Stádo roste při jehnění v květnu (jaro); přes léto na horách ubývá.
- 31 · Hagalaz · „The squall strikes out of a clear sky…“ · Él potřebuje přeháňkový mrak; přijde mezi slunečnými chvilkami, ne z úplně jasné oblohy.
- 32 · Hagalaz · „The hail hammers the roof and melts in an instant.“ · Kroupy a krupky zůstanou ležet minuty, v chladu déle.
- 38 · Nauthiz · „…toward the one hour of light it gets.“ · O slunovratu má Reykjavík asi 4 h denního světla, sever 2–3.
- 44 · Jera · „The day lengthens slowly toward spring.“ · Pomalu jen kolem slunovratu; od února do března den přibývá rychle (~6–7 min denně kolem rovnodennosti).
- 54 · Eihwaz · „When the scree starts to slide the root takes the strain…“ · Sesuv, který se už dal do pohybu, jeden kořen nezastaví; suť bývá bez kořenů.
- 61 · Sowilo · „The midnight sun never quite sets around Midsummer.“ · Nezapadá jen na nejsevernějších místech (Grímsey); v Reykjavíku je asi 3 h pod obzorem, jen se nesetmí.
- 73 · Hagalaz · „After the storm, only the tree with deep roots is still standing.“ · Absolutní „only“; kořeny chrání před vyvrácením, ne před zlomením. Slabší nález.
- 74 · Fehu · „The more rhubarb is pulled, the more comes up again.“ · Platí jen do míry; přetrhávání rostlinu oslabí (bere se nejvýš asi třetina řapíků).
- 86 · Uruz · „The reindeer stag wades through chest-deep snow and does not slow down.“ · Sníh po hruď zpomalí i soba; sobi hluboký sníh obcházejí.
- 95 · Dagaz · „The last wall of rock in the tunnel is blasted, and daylight shines in…“ · Při proražení bývá čelo kilometry v hoře; světlo „nezasvítí“, jen u krátkého tunelu.
- 97 · Dagaz · „At midnight all goes quiet a moment…“ · Rozdíl EN/IS: IS „um lágnættið“ = sluneční půlnoc (~1:30 na hodinách), ne 0:00.
- 100 · Blank · „Black sand stretches out to the horizon, and nowhere are any landmarks…“ · Na islandských písčinách je vždy vidět hory nebo ledovec, kromě mlhy či písečné bouře.
- 101 · Berkana · „The birch leafs out before all the rest…“ · Vrby, modřín i topol raší dřív nebo současně.
- 122 · Dagaz · „The first glimmer returns after the blackest midwinter dark.“ · Obydlený Island nemá polární noc; vrací se přímé slunce do stinných fjordů, ne první záblesk.
- 138 · Ingwaz · „The puffin chick huddles deep in its burrow all summer…“ · V noře je asi 6 týdnů (červenec–srpen), ne celé léto. Slabší nález.
- 140 · Thurisaz · „The thorn hedge lets nothing through without cost.“ · Trnité živé ploty k islandské krajině nepatří; absolutní „nothing“.
- 141 · Thurisaz · „The thorn-bush stands bare and black in the blizzard…“ · Trnitý keř ve vánici v otevřené islandské krajině skoro není.
- 163 · Kenaz · „The clay warms in his hands until it stops cracking and holds its shape.“ · Hlína praská, protože je suchá; teplo ji vysouší, pomůže voda nebo hnětení. (Nový obraz P22.)
- 179 · Thurisaz · „A thorn tears your sleeve one step short of the gully's edge.“ · Na hraně islandské rokle trnitý keř prakticky neroste.

Prověřené a v pořádku mimo jiné: 45, 49, 70, 84, 94, 102, 143, 144, 158, 169.

*Checked 195 rows, flagged 2 FALSE, 21 DOUBTFUL.*
