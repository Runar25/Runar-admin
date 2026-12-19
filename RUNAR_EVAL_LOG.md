# RUNAR_EVAL_LOG — deník pákových změn hlasu (prompt · pooly · pravidla)

**Jedno místo pro KAŽDOU změnu, která mění, jak Rúnar mluví.** Prompt, obraznost (pooly),
gramatická pravidla, voice profil, konce, openery. Cíl: po dalších čteních jde **změřit,
jestli změna zabrala** — ne hádat. Žádný drift: co se sáhlo do hlasu, stojí TADY, ne
roztroušené po git logu a cizích sandboxech. (KUKY 2026-08-02.)

## Kontrolní mapa hlasu — co lze měnit, co ne, nad čím uvažovat (§20: jen ukazatele)
**🗺 Vizuální mapa (snapshot):** https://claude.ai/code/artifact/e32dbd2b-5277-414a-a187-8277efe99f69 — celý oblouk vrstev (system prompt · reading stack · korekce → opus-4-8 → JSON), „kde ladit nuanci" a „co je mrtvé". Pravda = kód (character.js/config/proxy); po změnách přepublikovat na stejné URL. Detail → RUNAR_DECISIONS.md 2026-10-11, mapa promptu zrušena.
✅ **Ověřeno 2026-08-07:** `runar_character` má **0 aktivních řádků** → file `DEF_CHAR` je živý hlas. Mrtvý loader (`app.js:1380`) zbývá smazat → `RUNAR_BACKLOG.md`.

⭐ **Rozhodující fakt:** model POSLECHNE **user** prompt, **system** prompt z velké části IGNORUJE.
→ Reálné páky jsou v USER promptu. Úpravy system promptu (identita, zákazy, voice profil) mají
SLABÝ účinek — proto „přepiš voice profil" většinou nehne jehlou; sáhni na user-prompt pooly.

**🔄 PÁKY (tady se hlas reálně mění — každou změnu loguj níž):**
- Obraznost: `RUNE_IMAGES` / `_seasonalImagery` (character.js) — ⚠️ `SEASON_POOLS` je **mrtvá větev**, do čtení nedojde (2026-09-08)
- Úhel otevření: `READING_ANGLES` / `_randomAngle` (utils, jen single)
- Tvar konce (dle valence): `ENDING_*` / `_endingShape` (utils, **jen single** — spready mají pevnou `S.landing`)
- Esenční řádek (co runa DĚLÁ skrz obraz): `VOICE_PROFILES.*.rules.essence` (runar-config.js:456) — ⚠️ **jeden tvar v 60/60**, viz rejstřík
- Sampling modelu: **není páka** — `temperature`/`top_p`/`top_k` na `opus-4-8` vrací HTTP 400 „deprecated for this model" (jediné, co projde, je `temperature: 1`, tedy default). Ověřeno voláním 2026-09-08
- Jméno (umístění/vynechání): `_namePlacement` (utils)
- Reading contract (čočka/doména/registr): `_lensContext`/`_domainContext`/`_registerContext`/`_priorityContext` (character.js)
- Norns čas: `_intentionContext` (character.js)
- Gates (nevysvětluj / no cold-read): `_describeRule`/`_noColdRead` (character.js, vždy on)
- Délka/počet vět: `RP_* length` (character.js) — ⚠️ = náklad na hlas (RUNAR_PRICING.md)
- Slovní/vazbové korekce: `runar_corrections` → `getCorrPrompt` (character.js)
- Voice profil `focused`: `VOICE_PROFILES` (config) — ⚠️ system prompt → SLABÁ páka
- Model: proxy `MODELS` (dnes opus-4-8; měnit = eval + cena)

**⛔ NEMĚNIT tuningem (kánon / fakt / architektura):**
- Kdo Rúnar je · osobnost · filozofie · zákazy (`never`) = 📜 kánon → RUNAR_DESIGN.md (mění rozhodnutí o kontinuitě)
- IS gramatika = 🔒 (musí být správně, ne stylová volba) — enforcement přes korekce + kontroly IS podle CLAUDE.md §2 (do 2026-10-10 tu stálo is-grammar-qa — API zaniklo, DECISIONS 2026-10-10 (39))
- Data run + význam pozic spreadů = 🔒/📜 (runar-runes.js / RUNAR_DESIGN.md)
- Struktura pipeline + JSON kontrakt = 🏛 architektura (CLAUDE.md „Reading systém — stav")

**❓ NAD ČÍM UVAŽOVAT:** tabulka „nadcházející" níž (12 položek) · zda voice profil vůbec držet
v system promptu (model ho ignoruje) · dead/lab zapojit-nebo-zabít (`buildSysPromptV2`, `VARIABILITY POOLS`).

> Jak se čtení skládá (pořadí toku pipeline) → CLAUDE.md „Reading systém — stav". Proč každé změny → RUNAR_DECISIONS.md.

## Rejstřík pák — co je o které páce změřeno (čti PŘED tím, než o ní něco tvrdíš)

**Proč existuje:** 2026-08-21 jsem dvakrát tvrdil věc, kterou dřívější měření v tomhle logu
vyvracelo — log je chronologický a přes 1500 řádků, takže „co víme o úhlu" v něm nebylo
nikde pohromadě. Rejstřík je nit. Datum = kde v logu hledat detail.

| páka | co je změřeno |
|---|---|
| **angle** | 18.8. vypnutí = **změna beze změny** (pestrost, n≈300, mez citlivosti 3,2 b.) · plochy bez úhlu čistší (Ask 4 % · spread 10 % · single 18 %) ⚠️ **18 %, ne 23 %** — 23 % byl mezivýsledek téhož dne, zneplatněný opravou detektoru (archiv evalu 16. 8.: „dřívější hodnoty z dneška neplatí", 15 → 23 → **18**); dohledáno 2026-09-08, protože komentář v `runar-reader.html` na tom zamrzl · 21.8. tvrzení „úhel je kotva k obrazu" **NEDOLOŽENO** (n=8, jeden běh) |
| **describe** | 20.8. zavedeno do `focused`: pojmenování 0/8→6/8 EN (p=0,0035), 0/20→8/20 IS (p=0,0016) · 21.8. ablace: bez něj EN 4/8→**0/8** — jediné, co pojmenování drží |
| **thread** | 23.8. zavedeno (v4.9): vztahová vazba sousedních pozic spreadu — náhrada za esenční řádek, který ve spreadech říkal „pojmenuj" proti záměrnému „nejmenuj" (KUKY: zatím nejmenuj; jména nese UI pozic). Baseline před: svět norns 1,63/1,75 · kříž 1,25/1,50 — měření po v4.9 následuje |
| **coldread** | 20.8. ablace: bez něj studené čtení EN 0→3/8, IS beze změny · 21.8. žebřík: **v minimu nekupuje nic** (0/8 před i po), vydělává až když jsou přidané bloky, které ke tvrzení svádějí |
| **length** | 21.8. ablace: vypnutí → pojmenování EN 4→**8/8**, IS 0→**6/8**, ale délka 2× (58→97, 40→92 slov) · 21.8. losovaná 3/4 věty zavedena · IS volnější rozpočet: pojmenování 7/8, ale soulad padá na 4/8 (houpačka, n=8) |
| **domain** | 21.8. jako **zdroj obrazu** ANO (studené čtení EN 10→2,3/16, IS 11→2,7/16) · vlastní obrázky v ní **NE** — otvírají druhý svět (1,25→1,00 světa po odebrání, soulad EN 5→7/8) |
| **lens** | 21.8. žebřík: krok  byl **nejhorší stupeň** v EN (chlad 0→3, pojmenování 8→4, soulad 7→5) — měřeno ve dvojici, samostatně ne · ㉚ hlásí nezapojenost u velkých spreadů od 18.8., neuzavřeno |
| **priority** | 21.8. měřeno jen ve dvojici s  (viz řádek výš); samostatný účinek **neznámý** · ablace: bez něj délka 58→48 slov, jinak ±1 |
| **intention** | 21.8. ablace: bez něj pojmenování EN 4→7/8 — malý blok (78 zn.), který stojí v cestě |
| **register** | 21.8. bez měřitelného účinku (ablace ±1; v žebříku IS pojmenování 5→2 při přidání) · 60 % textu byla sdílená preambule napříč pěti variantami — **odebrána 8.9.** (v4.16-seek) · 8.9. **poprvé změřeno, jestli registr vůbec něco dělá:** ANO, ale slabě — široké echo vlastního registru 20 % proti podlaze 8–11 %, kdežto globální podobnost ho nevidí (0,239 proti šumové podlaze 0,250). „Registr nic nedělá" tedy NEPLATÍ; jeho stopa je pod rozlišením té metriky · 8.9. zkrácení 45 → 12 slov: echo nálepky 0/20 v obou verzích, tvar beze změny, stopa obsahu o něco silnější |
| **ending** | 21.8. `heavy[1]` „asks for honesty" = **8/8 studených čtení**, nejhorší jednotlivá páka z dvaceti — přepsáno · `open[0]`/`open[1]` přepsány pod čáru podmětu |
| **image** | 21.8. ablace: bez něj IS soulad 7→5/8 · 25/25 run má vlastní obraz ve všech 6 sezónách (2026-08-20) · 22.8. **test naslepo** (obraz → pětice sad významů, náhoda 20 %): 71/80 trefeno; **7 obrazů jednomyslně ukazuje na JINOU runu** (Wunjo úkryt→ochrana, Hagalaz poryv→Perth, Algiz 2× →Nauthiz/Raidho, Sowilo zimní slunce→Isa, Berkana svíce→Eihwaz, Mannaz stopy→Raidho) + Kenaz „hands remember" nevyjadřuje nic + Thurisaz brána nevyhodnocena (soudce 2× bez odpovědi). Data `docs/eval/2026-08-22-obrazy-blind/`. ⚠️ Měkký test (21.8., „unese aspekt?") a slepý test se rozcházejí na Kenaz hot-spring — měkký NE, slepý ANO; dvě otázky, ne jedna pravda |
| **keywords** | 21.8. model sáhne po nejznámějším klíči (Jera → „harvest") i když obraz nese jiný · 22.8. **VYŘEŠENO PRO IS** (v3.2): klíč = stránka vylosovaného obrazu (mapa 79/80), soulad 24/32→30/32 (p=0,041), dva nezávislé vzorky · **EN se neváže** — efekt žádný, náhoda drží pestrost · klauzule do promptu zamítnuta už 21.8. (srazila pojmenování) |
| **name** | 21.8. bez měřitelného účinku (ablace ±1) |
| **voice** (systémový prompt) | 21.8. ablace: vypnutí **nezhoršilo ani jedno** ze tří měřítek, pojmenování EN 4→7/8 — ⚠️ ale **hlas se neměří**, a ten tenhle blok vlastní. 57 % plochy promptu |
| **essence** | 8.9. **nejméně pestré místo čtení**: tvar „\<Runa\> is …"/„This is \<Runa\>, …" v **60/60** (a 28/28 v produkční ablaci; napříč 399 čteními 64 %) proti **0/53** u statických květnových · odebrání vzoru z promptu srazí jen 100→92 % — **zdroj je zadání**, ne příklad: ablace řádky „Mention \<Runa\> by name once" dá 33 %, ale v 8/12 jméno runy nepadne vůbec |
| **address** | jen IS, neměřeno |

⚠️ **ŘÁDEK SE ČTE CELÝ — a poslední klauzule přebíjí první (KUKY 2026-09-12).** Řádky jsou
chronologické a append-only, takže **nejstarší tvrzení stojí vlevo a to platné vpravo**. Kdo se
zastaví na začátku, odnese si přesně opak. Doloženo: 2026-09-12 jsem si z řádku `register` vzal starou
půlku **dvakrát** („ablace ±1, nic to nedělá" · „60 % je sdílená preambule") a ohlásil je jako
živý stav — přitom týž řádek o pár slov dál říká „odebrána 8.9." a „‚Registr nic nedělá' tedy
NEPLATÍ". Owner: *„je to špatně zapsané, že se to nedá najít, nebo co?"* Zapsané to bylo správně;
**vadný je tvar, ne záznam.** Kdo řádek doplňuje, ať **současný stav píše na ZAČÁTEK** a historii
za něj — u `register` už to tak je.

⚠️ **Prázdná buňka není „neškodné".** Znamená to, že o té páce nevíme nic — ne že nic nedělá.

---

## Jak má vypadat VSTUP do promptu (čti, než napíšeš nové ukotvení)

**Proč tahle stránka existuje:** odpověď na „jak podat modelu význam, aby ho použil, ale neopsal"
už **byla naměřená — v pěti řádcích Rejstříku výš, každý na kus.** Nikdo je nesložil, a tak se
otázka pokládala znovu (KUKY 2026-09-12: *„zaráží mě, že to dávno nevíme, tohle je pro mě základ"*).
Tady je to složené. Žádné nové měření, jen jedna stránka místo pěti řádků.

| tvar vstupu | co se s ním stane | odkud |
|---|---|---|
| **hotová věta O RUNĚ** („X je runa, která…") | **opíše se doslova** — þula ve výstupu 2/2; po odebrání 0/25 | v1.4 |
| **vložený obraz jako věta** | opíše se **12 % → 28 %** (IS) — a čím líp obraz k runě sedí, tím víc | doslovné opisování, 14.8. |
| **CELÝ klíčový seznam runy** | stopa prostého významu **17 % → 0 %** ↓ | `KLICE`, sonda „proč metafora" |
| **JEDEN konkrétnější klíč** téže runy | **17 %** — beze změny, drží | `ASPEKT`, táž sonda |
| **pokyn hlasu** („name the friction honestly") | echo nálepky **0/20**, ale stopa obsahu ve čtení **silnější** | register, 8.9. |
| **sloveso dělá z runy aktéra** („what the rune **DOES** through this image") | runa si vezme děj, který v obrazu koná někdo jiný — *„Berkana is that crossing"* (kajka převádí káčata), *„Hagalaz is the water taking…"*: EN **4/6**; znění *„which side of the rune this picture shows"* **2/6**, cizinec pochopí 2/6 → 5/6 | esence [0], 28.9. (DECISIONS 2026-09-28 (6)) |
| **slovo z pokynu v dovětku** („They know which rune **fell**") | slovo se objeví v odpovědi — *„the rune that fell"* 4/10 (Opus i GPT) | Ask životní runa, 28.9. |
| ⚠️ **„není to X": kontrast „the runes that were drawn" v pokynu** | podezřelý z upozornění *„…does not change the rune that was drawn"* — **větu odebrat nepomohlo** (GPT 4/5, Opus 5/5 i bez ní). Upozornění rodí OTÁZKA na runu, která nepadla, ne náš pokyn | Ask životní runa, 28.9. |

⚠️ **Měřítko se dvakrát mýlilo (§27):** regex na „does not change" minul *„Isa was not drawn here"* a *„Uruz alone"* — model upozornění
přeformuluje. Počítat **smysl věty** (tvrdí, že životní runa není tažená / nic nemění?), ne jeden tvar.

⭐ **Pravidlo, které z toho plyne:**
1. **Nikdy hotovou větu o runě.** Je to definice a definice se opisují. Platí i pro krásně
   napsanou větu — čím líp sedí, tím spíš se objeví v textu.
2. **Nikdy seznam.** Tři klíče už míří k `KLICE`. **Jedna věc, ne nabídka.**
3. **Substance musí BÝT PŘÍTOMNÁ, a jako JEDNA VAZBA** (`Gebo — exchange ↔ response`).
   ⚠️ **Samotný pokyn hlasu nestačí — změřeno 2026-09-12** (5 formátů × Eihwaz, slepý soudce):
   u formátu „jen pokyn" (*„let the exchange show in what you describe — never name it"*)
   soudce vazbu vůbec nenašel: *„every act attributed to the lower party is negative — the
   matching is asserted rather than enacted."* ⭐ **A tím se opravuje čtení řádku `register`:**
   echo nálepky **0/20 nebyla ctnost, byl to příznak** — neopsalo se to, protože tam nebylo
   co opsat. Pokyn řídí ZPŮSOB, ale žádný obsah nedodá.
4. ⚠️ **Jazyk to mění.** Opisování je jev hlavně islandský: táž krátká věta dala v EN 0 % → 9 %
   (v šumu), v IS **12 % → 44 %**. Co v EN projde, v IS nemusí.

**Změřeno 2026-09-12** — 5 formátů ukotvení životní runy (Gebo) proti jednomu rameni (Eihwaz,
strukturálně nejužší runa: 2 obrazy, 1 aspekt). Mechanicky = doslovná shoda + kolik klíčů
dorazilo; kvalitativně = slepý soudce bez znalosti hypotézy:

| formát ukotvení | opsaná fráze | klíče v textu | vazba dorazila | pojmenovaná |
|---|---|---|---|---|
| hotová věta o runě | **10 slov** ❌ | 3/6 | ano | ne |
| seznam tří klíčů | 2 | **4/5** ❌ | ano | **ANO** ❌ |
| **jedna vazba** | 0 | 0/3 | **ano** ✅ | ne |
| jen pokyn hlasu | 1 | 0/3 | **NE** ❌ | ne |
| vazba + pokyn | 1 | 0/5 | **ano** ✅ | ne |

⇒ **Jedna vazba stačí; pokyn navíc nepřidal nic měřitelného** → ber jednodušší.
Runa ramene zůstala sama sebou ve všech pěti (Eihwaz drží 5/5), takže formát ji nepřebarvuje.

⚠️ **Hranice:** n=1 na formát, jedno rameno, jedna životní runa, texty psal CODE se znalostí
predikce. Co tu domněnku drží: (a) výsledek u „hotové věty" sedí na **nezávislý produkční
precedens** (þula 2/2), (b) výsledek u „jen pokynu" šel PROTI očekávání pisatele. Netvrdí se
nic o jiných runách ani o islandštině.

## Co sem NEpatří (§20 — neopisovat)
Samotný obsah bydlí v kódu; deník na něj jen odkazuje:
- prompty + gramatika + korekce → `v2/runar-character.js`
- obrazové pooly (SEASON_POOLS) + voice profil (`focused`) → `v2/runar-character.js` (pooly) · `v2/runar-config.js` (VOICE_PROFILES)
- konce/openery/úhly → `v2/runar-utils.js` (ENDING_*, READING_ANGLES)
- kohorta na měření → `readings.prompt_version` (tag dnes **v1.4**, config; ⚠️ glyf-fix se nasadil ještě pod v1.0 — tag se tehdy nebumpnul, takže jeho efekt NENÍ v eval oddělený od v1.0; „verze" ve spodních tabulkách = plánovací nálepky, ne vždy skutečný tag)

## Jak zapisovat
Jeden řádek = jedna páka. **Jedna páka na verzi** — když se sáhne na pět věcí naráz,
nepozná se, která zabrala (proto se bumpuje `RUNAR_PROMPT_VERSION`, ať nová čtení nesou tag).
- **Očekávaný efekt** napiš PŘED dávkou (predikce, ne alibi po měření).
- **Naměřený efekt** doplň po čteních (owner reálná + `gen_batch` syntetická přes probe set).
- **Verdikt**: kept / tuned / reverted.
- **Defekt (bug) ≠ páka.** Tvrdá chyba (glyf v textu, špatný tvar slova) se opravuje na nulu,
  neměří se „kolik zbylo" — jen se zapíše, že je opravená. Páka (styl, obraznost, konce) se měří.

---

## 2026-08-21 — MYND definována ownerem · dvě vlastní tvrzení stažena · meze soudců přeměřeny

**MYND (potvrzeno ownerem, jeho slovy):** *„jeden svět, ve kterém runa a obraz splývají."*
Sedí doslova na blok [11] charakteristiky („one image per reading… two unrelated pictures side
by side say nothing"). Pojmenování runy k MYND **patří** — owner výslovně žádal „zachovat obraz,
ale i vysvětlit runu" — ale splývá s obrazem, nestojí vedle něj.

**Stažená tvrzení (ověřeno na výzvu ownera):**
1. *„Čtyři chválená čtení se liší od zbytku dávky"* — p = 0,18 na obou měřítkách (n=4 vs 12).
   Rozdíl je směr, ne nález. Navíc provenience: „je to co jsem hledal" padlo na dávku z 20. 8.
   (ramena most3/most4 z artifactu), první čtyři z domobraz dávky 21. 8. owner takto výslovně
   nechválil — dva okamžiky chvály jsem slil do jednoho.
2. *„Owner nechtěl definici runy (smysl jen 1/4)"* — DVAKRÁT špatně: owner definici výslovně
   žádal, a soudce „řekne smysl" je na MYND-textech nespolehlivý (viz níž).

**Meze soudců — přeměřeno, horší než dřív tvrzené ±1:**
- Soudce **smysl** na větách, kde pojmenování splývá s obrazem („Berkana is early growth, the
  new thing pushing up"), kolísá 0/3–3/3 na TÉMŽE textu. Trestá přesně tu fúzi, kterou MYND
  chce — čím lepší splynutí, tím spíš řekne „jen obraz". **Pro MYND nepoužitelný.**
- Soudce **soulad** dává na témže souboru 15/16 (znění s příklady+SKIP) vs 9–11/16 (bez nich).
  Drift mezi zněními ±4, uvnitř znění ±2. Používat jen znění S PŘÍKLADY a n≥16.
- **Měřicí pár MYND: počet světů (nejstabilnější) + soulad s příklady.** Smysl pro MYND-styl
  vyřadit, dokud nemá znění, které fúzi nepovažuje za „jen obraz".

---

## 2026-08-21 — migrace do produkce: naměřeno PO zásahu (baseline k příštímu srovnání)

Produkce po pěti změnách (n=16 na jazyk, dva běhy soudce): studené čtení **EN 9–10/16 → 3–4/16**,
**IS 11/16 → 1–4/16** · „řekne smysl runy" **EN 0/8 → 9/16** · oblast jde ze čtení poznat stejně
dobře jako předtím (EN 7/16, IS 11/16; náhoda 2/16) · délka kolísá 3 věty ×6 / 4 věty ×10.

⚠️ **Islandské „řekne smysl runy" zůstává 2/16.** Pravidlo tam dochází (ověřeno ⑧), ale model ho
plní řádově méně než anglický. Nevzniklo migrací — bylo to tak už u kandidáta. Otevřené.

⚠️ **Číslo, které málem prošlo jako regrese:** první měření dalo EN 3/16 a vypadalo to na propad.
Byl to můj soudce — v přegenerované verzi mu vypadlo „Rune drawn: X" z user promptu. Se správným
zněním 9/16. Texty samy naming nesly, jen se ho soudce neptal na tom, co má.

Rozhodnutí a co přesně se změnilo → `RUNAR_DECISIONS.md` 2026-08-21.

---

## 2026-08-21 — přisouzení studeného čtení jednotlivým pákám (data: `docs/eval/2026-08-21-attribution/`)

**Metoda:** každé páce vlastní dávka se zamčeným zbytkem zadání (20 pák × 2 jazyky × n=8),
soudce nad hotovým čtením. Textový průchod po dvojicích pravidel byl zkoušen jako první a
**neprošel kalibrací** — minul jeden ze dvou rozporů doložených měřením, ověřovatel v přísném
znění nepotvrdil nic a v mírném hlásil i nevinné dvojice. Prompt je na tuhle otázku špatná
plocha: každá řádka zní sama o sobě rozumně.

**Co z toho plyne:** studené čtení **není rovnoměrné** — kdyby šlo jen o povahu modelu, seděly
by všechny páky kolem průměru. Nesedí: v angličtině `zakonceni_heavy` „one hard question that
asks for honesty" 8/8 a oblast Inner Growth 8/8 proti Career & Creativity 2/8. **Pořadí pák se
ale mezi jazyky nepřenáší** — úhel „the one thing that stays fixed" je v EN nejčistší (3/8)
a v IS nejhorší (5/8). Opravit jednu řeč tedy neopraví druhou.

**Meze:** n=8 na páku (rozdíl 1–2 je šum, čte se odchylka od průměru poolu) · soudce kolísá
o ±1 z 16 · mezijazyčné srovnání není čisté (EN čtení jsou o 6 slov delší). Celý výčet mezí
i způsob vzniku → `README.md` v tom adresáři.

---

## Baseline — naměřený stav výstupu (s čím příště srovnávat)

**Čísla se dají srovnat jen tehdy, když se měří TOUTÉŽ metodou.** Do 2026-08-09 se počítala
ad-hoc skripty, které nikde nezůstaly. Metoda proto bydlí v repu, ne tady:

```
node scripts/utils/measure_readings.js <dávka.jsonl>   # tvar · délka · papouškování · definice
node scripts/utils/lint_readings.js    <dávka.jsonl>     # zákazy na VÝSTUPU (tahá si je z promptu)
# IS gramatika: kontroly podle CLAUDE.md §2 (E001 = nerozparsováno ≠ OK) (do 2026-10-10 tu stálo is-grammar-qa — API zaniklo, DECISIONS 2026-10-10 (39))
```

⚠️ **Srovnávej jen srovnatelné.** Probe dávka = jeden druh čtení + jedna verze. Export z produkce
míchá spready se single a šest verzí → `scripts/utils/measure_readings.js` na to sám upozorní. Délku a tvar konce
mezi nimi neporovnávej.

### IS — islandská probe dávka (2026-08-09, tag v1.4, n=25, `docs/eval/2026-08-09-sondy-uhly/probe-is-v14.jsonl`)

| co | naměřeno | pozn. |
|---|---|---|
| papouškování obrazu — celá fráze doslova | **12 %** | EN pro srovnání 0 %; poměrně 34 % vs 31 % fráze → skoro totéž |
| přepsáno vlastními slovy | **76 %** | EN 84 % |
| různých vložených obrazů | **25/25** | žádné opakování (po +14 obrazech; Raidho měl dřív jedinou volbu) |
| délka | **medián 40 slov** (32–53) | zadáno 38–45 → poprvé v rozsahu |
| konec otázkou | **40 %** | cíl ~33 % |
| otevřeno definicí runy | **0/25** | ⚠️ regex chytá „X er rún…"; jiná IS definice by unikla |
| rúnaþula ve výstupu | **0/25** | před vypnutím 2/2 |
| zákazy na výstupu | **0 nálezů** | `lint_readings.js` |
| IS gramatika: nerozparsovatelných (E001) | **12 %** | před gramatickým blokem 71 % |
| IS gramatika: čtení s flagem | **36 %** | před blokem 88 % |
| skutečné chyby | **2 / 25** | `hlénu`→`hléinu` · překlep `uppréttt`; zbylých 7 flagů false-pos |

### EN — probe dávky (`docs/eval/2026-08-09-sondy-uhly/probe-self-life*.jsonl`)

| co | v1.2 (n=25) | v1.3 (n=25) |
|---|---|---|
| „trunk speaks of itself" v próze | **60 %** | **0 %** ← opravený defekt |
| papouškování obrazu — celá fráze | 0 % | 0 % |
| přepsáno vlastními slovy | 68 % | 84 % |
| **otevřeno definicí runy** | 0 % | **28 %** ⚠️ `_describeRule` to zakazuje — neřešeno |
| „already" | 20 % | 32 % |
| konec otázkou | 20 % | 48 % |
| délka | medián 48 (41–57) | medián 46 (42–54) |

### Produkce — reálná čtení (2026-08-08, n=271, export mimo repo)

Smíšená dávka (5 druhů čtení, 6 verzí, oba jazyky) → **jen jako hrubý obraz**, ne k porovnání s probe:
zákazy **1 nález** („journey") ve 271 · EN „already" **47 %** (podle verze: v0.x 52–67 % → v1.0 26 %)
· definicí otevřeno 4 % · 23 sezónních obrazů posloužilo **víc runám** (jeden až 11) — to řeší v1.4, ale jen v IS.

> **Otevřené, co z baseline plyne:** EN otevírá definicí ve 28 % (IS neměřitelné stávajícím regexem)
> · konec otázkou drží nad cílem (40–48 % vs ~33 %) · délka v EN pořád přetéká (medián 46).

### Úhly [0]+[1] přepsané — 2026-08-09 (v1.5): **změna JE nasazená, dopad NENÍ prokázaný**

Úhly [0] „shadow" a [1] „gift" se ptaly na **vlastnost runy** → model odpovídal definicí.
Přepsány na **projev v životě leitanda** (Cowork obsah; CODE ověřil EN a opravil IS vazbu).
Dvě probe dávky, obě stejným zadáním jako jejich baseline (`--all-runes --n 1 --life-rune self --name you|þú`):

| | EN baseline v1.3 | EN nová | IS baseline v1.4 | IS nová |
|---|---|---|---|---|
| n | 25 | 23 | 25 | 25 |
| otevřeno definicí runy | 7/25 = 28 % | 4/23 = **17 %** | 0/25 | **0/25** |
| papouškování obrazu (celá fráze) | 0 % | 0 % | 3/25 = 12 % | 7/25 = **28 %** |
| konec otázkou | 48 % | 43 % | 40 % | 40 % |
| délka (medián) | 46 | 47 | 40 | 41 |
| zákazy na výstupu | — | 0 | — | 0 |

⚠️ **Žádný z těch rozdílů není odlišitelný od šumu.** Fisher exact, oboustranně:

| co | čísla | p |
|---|---|---|
| EN definice celkem | 7/25 → 4/23 | **0,50** |
| EN definice jen na přepsaných úhlech [0]+[1] | 5/11 → 1/5 | **0,59** |
| IS papouškování obrazu | 3/25 → 7/25 | **0,29** |

Takže: „28 % → 17 %" **není zlepšení, je to nevím** — a stejně tak IS papouškování **není regrese**.
Důvod je strukturální, ne smůla: úhel se losuje ze sedmi, takže n=25 dá **~3 čtení na úhel**.
Změnu jednoho úhlu tím změřit nelze. Coworkův handoff to předpověděl („potvrdí až vynucený úhel").

**Řešeno v nástroji:** `gen_batch.js --angle 0..6` úhel vynutí (`--angle list` vypíše pool pro daný
jazyk); tvrdě selže, když se vynucený úhel do promptu nedostane, aby dávka tiše neměřila jiný.
Skutečné měření = **n≥25 na jeden úhel**, staré znění proti novému.

**Co z dat plyne bez ohledu na n** (rozdělení podle `angle_idx`, který si `gen_batch` zapisuje):
definice se nerozdělují rovnoměrně, drží se na úhlech, které se ptají **na runu**. V baseline to byly
[0] 2/3 a [1] 3/8; v nové dávce **[5] „what is stirring — name the movement this rune makes visible"
2/2** (a v IS týž úhel 2/2 na papouškování obrazu). n=2 nic nedokazuje, ale **formulace má přesně tu
vadu, kterou Cowork právě odstranil z [0] a [1]** — mluví o runě, ne o životě. Kandidát na stejné
ošetření → `RUNAR_BACKLOG.md`.

**Tag verzí je u těchhle dvou dávek posunutý:** `docs/eval/2026-08-09-sondy-uhly/probe-en-angles-v15.jsonl` a
`probe-is-angles-v15.jsonl` nesou `prompt_version: v1.4`, ale obsahují už přepsané úhly.
`RUNAR_PROMPT_VERSION` se bumpnul na **v1.5 až po jejich vygenerování** (moje chyba — úhly jsou
změna promptu). Názvy souborů říkají pravdu, tag ne.

### Od 2026-08-09 se měří na REÁLNÝCH čteních testerů — a proto si čtení pamatuje svůj los

KUKY: *„teď už budeme měřit jen na základě reálných čtení testerů."* K tomu bylo potřeba
zavřít jednu díru: `readings` nepersistovala **ani jeden z pěti losů promptu**, takže
z produkčního čtení nešlo zjistit, kterým úhlem přišlo ani který obraz dostalo. Od téhle
verze nese každé čtení `prompt_draws` — úhel · obraz · tvar konce · umístění jména.
(Migrace `sql/2026-08-10_readings_prompt_draws.sql`; starší čtení mají `null` a tak to zůstane.)

**Rámec, který ruší předchozí způsob čtení čísel.** KUKY tentýž den: *„nejde nám o to zbavit
se například `already` úplně. To byla chyba a nedorozumění. Chceme mít čtení vyvážená.
Nejdeme hardcore zákaz na 0."* Losy jsou páky na **rozložení**, ne zákazy. Metriky se proto
nehlásí jako počty prohřešků — hlásí se jako rozdělení. Extrém je vada na **obou** koncích;
0 % je stejně podezřelé jako 90 %. Jediné, co je opravdu vada, je **otevření definicí runy**
(zakazuje ho `_describeRule`).

Postup na jednu dávku:

```
node scripts/utils/export_readings.js --testers-only --since <datum>   # ven z repa
node scripts/utils/measure_readings.js --balance <dávka.jsonl>         # rozložení pák
node scripts/utils/lint_readings.js <dávka.jsonl>                      # zákazy na výstupu
# IS gramatika: kontroly podle CLAUDE.md §2 (do 2026-10-10 tu stálo is-grammar-qa — API zaniklo, DECISIONS 2026-10-10 (39))
```

⚠️ **Co dávka neunese, to `--balance` řekne nahlas** místo mlčky vytištěné nuly: čtení bez
`draws` se hlásí jako nezapočítaná, a když na jednu možnost připadá **méně než 5 pozorování**,
nástroj sám napíše, že o (ne)rovnováze nevypovídá. Úhel dostane ~1/7 dávky — takže na otázku
„udělala změna JEDNOHO úhlu něco?" produkční dávka neodpoví ani s losy; na to je
`gen_batch.js --angle N` (n≥25 na úhel). Produkční data odpovídají na *jak čtení čtou*,
vynucená probe na *co udělala konkrétní páka*.

### Žebřík k holému promptu — jak zjistit, jestli je část promptu k něčemu

Owner 2026-08-10: *„začínali jsme úplně s holým promptem a začali přidávat … chtěl bych vidět,
jestli některé věci nejsou zbytečné."* Nástroj na to je `--without`:

```
node scripts/utils/gen_batch.js --without list                       # co jde vypnout
node scripts/utils/gen_batch.js --lang is --all-runes --n 1 --out A.jsonl
node scripts/utils/gen_batch.js --lang is --all-runes --n 1 --without image --out B.jsonl
node scripts/utils/compare_readings.js A.jsonl B.jsonl               # čtení vedle sebe
```

⚠️ **Přidávej, neodebírej.** Páky se překrývají: definice runy dnes drží zpátky `_describeRule`,
vypnutá rúnaþula i přepsané úhly [0]/[1] **současně**. Vypneš-li je po jedné z plného promptu,
každá vyjde jako „nic to nezměnilo" — a po vypnutí všech se definice vrátí. Cesta, která tuhle
past nemá: `--without all` → holý základ → přidávat po jedné a poslouchat, co která přinese.

⚠️ **Tady se nepočítají procenta.** Jeden čtenář a hrstka čtení: nejsilnější tvar je **totéž
zadání dvakrát** — stejná runa, jednou s pákou a jednou bez — a přečíst je za sebou. Na to je
`scripts/utils/compare_readings.js`. Statistika má smysl až u desítek čtení na rameno.

Nástroj nesahá na produkci (přepíná se helper v sandboxu) a **nespustí dávku**, když vypnutí
prompt prokazatelně nezkrátilo — tichá „vypnuto" dávka by měřila plný prompt pod cizí hlavičkou.

### Doslovné opisování obrazu — IS (2026-08-14)

| stav | doslova celá fráze | nejdelší úsek |
|---|---|---|
| v1.4 dlouhá věta | 12 % | 34 % |
| v2.0 krátká věta (`notaðu þessa`) | 56 % | 73 % |
| v2.0 + rámec zdroje | 44 % | 59 % |
| **v2.1 + kontext za obrazem** | **32 %** | **52 %** |

⚠️ **Jazykový řez je klíč:** táž krátká věta dala v EN **0 % → 9 %** (v šumu), v IS **12 % → 44 %**.
Zkracování promptu nezasáhlo oba jazyky stejně — islandský prompt přišel o víc (~484 → ~306 slov),
takže jediná hotová věta v něm váží víc. **Metriku doslovnosti měř v IS**, tam má prostor; v EN je u dna.

⚠️ **Extraktor obrazu kotví na OBA konce** (`': '` … začátek ocasu). Když kotvil jen na dvojtečku,
počítal do fráze i pokyn za obrazem — délka 19 slov místo 10 a výsledek falešná **0 %**.

## Páky — retrospektiva (co už se s hlasem dělalo; detail = `git log` [reading]/[tune])

| verze | co se změnilo | proč | naměřeno | verdikt |
|---|---|---|---|---|
| v0.4 | honest intro copy + strop délky follow-upu | eval dávka v0.4 | — (Cowork sandbox) | kept |
| v0.5 | pravidlo „Describe, don't explain" | čtení vysvětlovalo místo ukazovat | — | kept |
| v0.6 | SEEKING stance + Confirmation reframe | postoj podle „co hledáš" | — | kept |
| v0.7 | reading contract dojel do všech 4 spreadů | pokrytí | — | kept |
| v0.8 | SEASON_POOLS rebalanc voda→pevnina | moc vodních obrazů | — | kept |
| v0.9 | Clarity register: zaostři, nedoručuj odpověď | čtení dávalo hotové odpovědi | NEZMĚŘENO (nula ostrých v0.9) | kept |
| v1.0 | No-cold-read gate + follow-up gates | „already/þegar" ve 4/5 · follow-up klouzal do cold-read | NEZMĚŘENO (traffic) | kept |
| — | SEASON_POOLS 110→133 (highsummer +12, +23) | malá zásoba → monotónnost | — | kept |
| — | follow-up strop 120→140 | IS se sekala uprostřed věty | — | kept |
| — | slepý post-procesor korekcí VYPNUT (`CORRECTIONS_POSTPROCESS=false`) | neuměl pád → korekce jdou do promptu (in-context) | — | kept |
| — (D6, **není páka**) | focused profil: „jeden obraz" řečeno **1× bohatě** místo 3× (2 restatementy smazány, EN+IS) — copy rozhodl Cowork. Smazáním zmizela i IS shodová chyba „Ein nákvæm hlutur" (hlutur = kk). **Bez bumpu tagu** (jede ve v1.3). | kritika 2026-08-06: „jeden obraz" 4× → ředí a staví zeď zákazů | **NULOVÁ změna obraznosti** — je to system prompt, model ho z velké části ignoruje; úklid clutteru + oprava IS shody, ne páka | check-is OK · E001 na dotčených řádcích **existovalo i před změnou (2/2 → 2/2, bez regrese)** | kept |
| **v1.1** (tag) | ENDING_OPEN pool 2/3→1/3 otázek (utils, IS+EN) **+** voice focused „na konci VŽDY otázka" → podmíněné (config). Řeší i kritiku-T3 (voice „otázka VŽDY" × `_endingShape` „bez otázky" rozpor). Těžiště v poolu (silná páka), profil jen přestal tlačit. | eval 2026-08-02: 34/50 (68 %) konec „Hvað?" — moc otázkových konců | konec „otázka" klesne k ~1/3 | — (příští dávka owner + `gen_batch`) | čeká na měření |
| **v1.2** (tag) | `_noColdRead` reframe (kritika-T2): gate VEDE pozitivně (leitandinn kannast við sig í myndinni) a už NEjmenuje „already/þegar" — jmenoval je 3× → sám si to slovo sázel do user-promptu. Oba zákazy (inner-claim + fate-in-world) drží; zahozeno koncové „Lýstu…" (byl to duplikát `_describeRule`). IS ověřeno is-grammar-qa (0 flagů) + is-vazba (kannast við sig · láta+þf). **+ voice focused: 2 stejno-tvaré příklady → 4 různé tvary** (v1.2a, Coworkův obsah, IS ověřeno; SLABÁ páka, jede v témž tagu — nasazeno v témž okně jako T2, nelze oddělit). | eval v0.9/v1.0: „already/þegar" ve 4/5 čtení — model kopíroval slovo z gate | výskyt „already/þegar" v próze klesne | — (příští dávka) | čeká na měření |
| **v1.3** (tag) | **DEFEKT: vlastní životní runa v single** — při `drawn == life` pryč duplicitní `LIFE RUNE:` kontext + hotová citovaná věta „…\"The trunk speaks of itself.\"" (+ mrtvá copy `lifeRuneNote`); `_priorityContext` už nespouští sama tažená životní runa. Proč + varianta C → RUNAR_DECISIONS.md 2026-08-08. | self-reference probe (25 run, v1.2, EN): **self-ref 24/25** · naming-token 24/25 · gloss 0/25 · úhel NENÍ příčina — model opisoval citovanou větu (táž třída jako „already", v1.2) | self-ref v próze klesne na ~0 (defekt = na nulu) | **prompt: golden diff = jen 2 selflife klíče, 14 builderů byte-identických · seed-and-assert: věta i duplicita pryč** · čtení: rerun `gen_batch --all-runes --life-rune self` → Cowork delta | opraveno (zdroj vzoru pryč) |
| **v1.3** (tag) | **DEFEKT: life-rune prompt předváděl cold reading** — z IS builderu smazán blok „Stíllíkan" se dvěma vzory, které porušovaly `_noColdRead` stojící ve **stejném** promptu („orkan sem er **þegar** á leið" · „Rúnirnar **sjá hvað þú ert að ganga í gegnum**"), uvozené jako „uč se z tónu". EN blok neměl → srovnána i asymetrie. Proč → RUNAR_DECISIONS.md 2026-08-08. | probe reálného promptu: gate a jeho protipříklad **v jednom promptu**; životní runa = čtení nejvíc vystavené cold readingu | vzor pryč → model nemá co kopírovat | **golden (nově pokryto 4 klíči, dřív ŽÁDNÉ): změněny jen 2 IS klíče, 18 builderů byte-identických** | opraveno |
| **v1.3** (tag) | **DEFEKT: fantomová životní runa** — 4 spready jmenovaly životní runu v kontextu i když už byla mezi taženými (position-blok ji jmenoval znovu); `_priorityContext` mluvil o „čočce", která v promptu není. Jede v témž tagu (obojí defekt, opravuje se na nulu). Proč → RUNAR_DECISIONS.md 2026-08-08. | golden fixtures: fantomová čočka ve **3 ze 4** případů — i u uživatele BEZ životní runy | fantom = 0; runa jmenovaná 1× | **golden: 12 klíčů změněno, kontrolní `single_*` s reálnou čočkou byte-identický · seed-and-assert 14/14** | opraveno |

| **v1.4** (tag) | **obraznost klíčovaná runou** — 67 Coworkových obrazů (50 přírodních + 17 lidských) vedle sezónního poolu; runový obraz vyhraje, když sedí do aktuální části roku, jinak fallback. Sezónu hlídá **výběr, ne nový zákaz** (KUKY). U spreadů losuje runa z tažených. **Jen IS** — EN verze obrazů nejsou. Proč → RUNAR_DECISIONS.md 2026-08-08. | eval: 100 % obrazů příroda · týž obraz zdobil nesouvisející runy (pool byl klíčovaný sezónou, ne runou) | obraz sedí významu runy · víc domén (domov/práce/tělo/lidé) · žádný obraz mimo sezónu | **IS dávka 25 čtení (2026-08-09): obraz se neopakoval 25/25** (Raidho měl dřív jedinou volbu) · délka **medián 40 slov** (zadáno 38–45) — poprvé v rozsahu · konec otázkou 40 % · zákazy: **0 nálezů** (linter) · gramatika: E001 **12 %** (před gramatickým blokem 71 %), 2 skutečné chyby ve 25 čteních | kept 

| **v1.4** (tag) | **IS rúnaþula se už neinjektuje** (`useFormula:false`) — byla to hotová DEFINICE runy tři řádky nad zákazem definic a **opisovala se doslova**. Proč → RUNAR_DECISIONS.md 2026-08-09. | ostrá IS čtení: þula ve výstupu **2/2** | tvar „X er rún…" zmizí | **IS dávka 25: v promptu 0/25, ve výstupu 0/25** — úplně pryč | opraveno |

## Páky — nadcházející (stav 2026-08-08; hotové jsou v retrospektivě výš, §20 je neopisuje)

| # | co změnit | proč (změřeno) | čeká na |
|---|---|---|---|
| 1 | **obrazy pro runy, kde je díra** — Raidho má JEDINÝ obraz celý rok (= vždy tatáž věta, přesně „bergmál"), Isa/Ingwaz/Thurisaz/Berkana jediný aspoň v jednom období, **Sowilo** (2 období) a **Hagalaz** (4) nemají žádný → fallback | audit 2026-08-08, protlačeno všemi 6 obdobími | **Cowork** — obraznost CODE nevymýšlí |
| 2 | **počítadlo obrazů → „jeden pohyb, ne seznam"** — `DEF_CHAR.grammar` říká „EXACTLY ONE… count the images… delete the rest", ale záměr ve voice profilu zní „crowded says nothing". Počítadlo zakazuje i **dobrý** případ (dva obrazy, kde druhý rozvíjí první — KUKY to na reálném čtení schválil) | audit + rozbor čtení Raidho/Gebo | rozhodnutí ownera → vlastní tag + eval |
| 3 | **IS rúnaþula = hotová DEFINICE tři řádky nad zákazem definic** (`RP_SINGLE.is.useFormula:true`, EN má false). Navíc citovaná fixní věta = třída, u které změřeno 15/25 doslovného opisu | audit 2026-08-08 | owner/Cowork (lore) |
| ~~4~~ | ~~T3 zbytek: úhel č. 8 × pravidlo čočky~~ | | ✅ **HOTOVO 2026-08-09** — úhel vyřazen (pool 8→7); detail RUNAR_DECISIONS.md
| 5 | **dva pokyny si nárokují první větu** — úhel („otevři obrazem") × `qBranch`/`noqBranch` („Open with X"). V IS doslovná srážka: obojí `Byrjaðu á…` | audit 2026-08-08 | EN jde hned; IS přeformulování = Cowork |
| ~~6~~ | ~~T1 dedup~~ | | ✅ **HOTOVO 2026-08-09** — obě duplicity pryč (studená runa v létě · otázka 2×); detail RUNAR_DECISIONS.md
| 7 | **vzorová věta učí zakázané** — jeden ze 4 příkladů ve voice profilu je označen „tvær kyrrar myndir / two still images", zatímco pravidlo žádá přesně jeden obraz | audit 2026-08-08 | Cowork (je to jeho copy) |
| 8 | **délka přetéká** — medián single čtení **47–78 slov** proti zadaným 38–45, ve všech verzích | 271 reálných čtení | — (souvisí s #2: obraz zabírá rozpočet) |
| ~~9~~ | ~~output linter~~ | | ✅ **HOTOVO 2026-08-09** — : zákazy si tahá Z PROMPTU (§20, nemají jak se rozejít), čte hotová čtení. První měření: **1 nález („journey") ve 271 reálných čteních**, probe v1.3 čistý.
| ~~10~~ | ~~T4 škrty~~ | | ✅ **HOTOVO 2026-08-09** — vzhled přesunut do RUNAR_DESIGN.md, „posbírej kontext" ven (system prompt −86 EN / −77 IS slov)
| 11 | **v1.1 zbytek: kalky** — `eitt strá í einu → í senn` · `standa í berhögg → í berhöggi við` = checklist-pravidlo, NE slepá korekce. `fær→fer` vědomě NEvloženo (fær je jinde platné) | Cowork eval | zapsat do `IS_NATIVE_CHECKLIST.md` |
| 12 | **EN nemá runové obrazy** — v1.4 je IS-only, takže EN dávky efekt neukážou | v1.4 | Cowork (EN verze obrazů) |

> **Pravidlo pořadí:** jedna páka = jeden tag = jedno měření. Nejdřív to, co nemá riziko (#4, #6),
> pak to, co čeká na obsah (#1, #7, #12), a #2/#3 až s rozhodnutím ownera — mění hlas.


## Starší měření (2026-08-06 → 2026-08-17) → archiv

Odsunuto 2026-08-21 do `docs/archive/RUNAR_EVAL_LOG-2026-08-06_08-17.md` — bylo to
1 144 řádků detailu, který se už nečetl, zatímco živý doc měl osminásobek povolené délky.
**Trvalé závěry z nich drží „Rejstřík pák" výš**; archiv má postup, n a meze citlivosti.

---

## Měření 2026-08-18 → 2026-09-30 → archiv

Odsunuto 2026-11-19 do `docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md` (odklad délky vypršel a zastavil push všem lanům).
Odkazy „RUNAR_EVAL_LOG 2026-08-18 … 2026-09-30“ v kódu a docích míří tam; **trvalé závěry drží „Rejstřík pák“ výš.**
`uz_vime.js` archiv prohledává.

---

## Měření 2026-10-01 → 2026-10-31 → archiv

Odsunuto 2026-12-19 do `docs/archive/RUNAR_EVAL_LOG-2026-10-01_10-31.md` (odklad délky vypršel). Odkazy „RUNAR_EVAL_LOG 2026-10-…“
v kódu a docích míří tam; **trvalé závěry drží „Rejstřík pák“ výš.** `uz_vime.js` archiv prohledává.

---

## Měření od 2026-11-01

## 2026-11-03 (1) — Ask převypráví čtení: zhruba 4 z 5 vět opakují čtení, u „What is this reading telling me?“ stejně jako u ostatních otázek

- **Proč:** hlášení 9ae64c17 (owner 2026-11-03: *„ASK je od toho aby vysvětlil, ne jen opakoval co bylo ve čtení“*) u Raidho efbf762b;
  owner *„6. ano“* k měření.
- **Data:** produkční DB, 300 čtení s Askem, 374 výměn; na „What is this reading telling me?“ / „Hvað segir þessi lestur mér?“ 9 výměn
  (2026-09-30 – 11-03, v4.80 – v5.22). Kontrola: 9 náhodných výměn na jiné otázky (pevné semínko).
- **Nástroj 1 — slovní (slepý):** opsané slovní trojice 3 % (cíl) × 2 % (ostatní 365), nová obsahová slova 72 % × 73 %, půlky ostatních
  2 % × 2 %. Ownerův případ efbf762b vychází 2 % / 71 % — **slepota dokázaná**: model opakuje parafrází („a road revealed one stretch at
  a time“ → „a road you can see only a little at a time“), trojice ji nevidí. Nulová transformace v pořádku (čtení proti sobě 100 % / 0 %).
- **Nástroj 2 — slepý soudce (subagent, nevěděl, které páry jsou cíl):** každou větu odpovědi označil „opakuje čtení i parafrází“ /
  „říká něco nového“. **Cíl: 37 z 46 vět opakuje (80 %), skóre „hlavně opakování“ 8/9. Kontrola: 26 z 33 (79 %), 8/9.** Dva páry dostal
  napoprvé s vadným čtením (můj export, viz DECISIONS 2026-11-02 (13) oprava měření) — po opravě oba „hlavně opakování“.
- **Nález:** vada není u té jedné otázky — převyprávění čtení je obecné chování Asku (i „Explain Nauthiz without the image“, „What does
  Fehu mean in this reading?“, „What is the dark water?“). V `RP_ASK.rules` pravidlo „vysvětli, co čtení neřeklo“ není; první věta
  říká *„speak from what the picture holds“* a pravidlo o zrcadlení *„stay with this reading“* — obojí táhne zpátky do čtení (neověřeno,
  že je to páka).
- **Hranice:** n 9 + 9, jeden soudce, bez druhého soudce a bez opakování; nerozlišuje, kdy je návrat k obrazu žádoucí (owner 2026-10-03
  chtěl u „clearer image“ zůstat u obrazu). Netvrdí se, která věta promptu to dělá.
- Podklady: skripty, vzorek a klíč soudce jen ve scratchpadu session (mimo repo, nezachovají se).
