# Přestavba: kostra celého Rúnara (plán pro noční běh 2026-12-15 23:55)

**Tenhle soubor vlastní:** plán a průběh přestavby dokumentace Rúnara na kostru (rozcestník + karty témat). Až bude přestavba hotová,
platí kostra sama a tenhle lab se uzavře. Lane: **CODE-tune** (owner 2026-12-15: celou přestavbu dělá jedna session).
**Otázka:** jak přestavět dokumentaci, aby každá session od startu věděla, kdo je Rúnar, co platí a kam co zapsat — a aby chaos znovu nevznikl?
**Stav labu:** uzavřeno 2026-12-16 — výsledek, zkoušky a co zbývá: [ZPRAVA.md](ZPRAVA.md). Co platí, je v `kostra/`.

## 0. Zadání ownera (2026-12-15) a jak mu rozumíme
Owner odpověděl na návrh v chatu: *„1. ano 2. ano 3. navrhni nejlepší řešení! udělej kritiku a postav.“* a k bodům návrhu:
- *„moje slova se sice můžou zapsat doslova, ale vzápětí musí přijít, jak tomu rozumíš! bez toho to tam nebude … ne všechno musí mít stejnou
  důležitost … není až tak důležité, jakými slovy něco řeknu, ale hlavně vy to musíte mít zapsané tak, jak tomu rozumíte!“*
  → **Rozumíme:** ownerova věta je jen doklad, odkud pravidlo přišlo. Pravidlo samo je naše jednoznačná definice (co znamená, co ne, kde platí)
  a nese váhu (pevné / rozhodnutí / směr / příklad). Věta bez definice se do kostry nezapíše. Ownerův příklad není pravidlo.
- *„udělej pak kontrolu hooků a dalších podpůrných kontrol, že mají smysl, že se neduplikují. najít slabiny, najít řešení.“* → krok K10.
- *„naplánuj to na 23:55 dnes. a udělej je všechny postupně bez mého potvrzení … až to bude hotové, tak to znova překontroluj a hledej slabiny
  a navrhni řešení. po cestě určitě narazíš na něco, co by si zasloužilo taky přeorganizovat!“* → všechny kroky K0–K11 bez ptaní; co by
  potřebovalo ownera, se nerozhoduje odhadem, ale zapíše jako otázka do závěrečné zprávy (K11) a práce jde dál.
- *„encyklopedie je výhradně v EN a IS. koukám, že některé další soubory, z kterých čerpá kostra nebo encyklopedie, jsou česky … to je špatně.
  vše musí být v EN a IS po tom, co je schválena EN. oba soubory jsou založené ve stejnou dobu, jen do IS se doplňuje potom, co je schváleno EN.“*
  → **Rozumíme:** obsah (co Rúnar říká a z čeho to vzniká) se píše rovnou EN; soubor IS vzniká týž den a islandský text se do něj napíše po
  schválení EN. Česky obsah nevzniká; česky zůstávají pravidla, karty, laby a postupy. DECISIONS 2026-12-15 (3), CLAUDE.md §31 → krok **K5a**.
- *„1. ano“* = kostra celého Rúnara, DECISIONS do archivu po měsících, postup po tématech. *„2. ano“* = jedna session pro celou přestavbu,
  session témat jen kontrolují své karty.

## 1. Proč (změřeno 2026-12-15)
- Start session = ~38 KB (CLAUDE.md 24 KB, index paměti 13 KB, karta ~5 KB), skoro jen proces; o Rúnarovi 3 řádky, o jeho hlase nic.
- Kánon byl sám špatně: „nemluví v první osobě“ nebylo zapsané nikde, `RUNAR_DESIGN.md` uváděl „Viděl jsem…“ jako hlas; úvod „Kdo je Rúnar“
  („vzpomenout si na to, co již ví“) odporuje témuž dokumentu o 230 řádků níž (past „remember“) a produkční `hero_quote` („They remind you
  of the path you already walk“) nese totéž „already“, které „Cold reading“ v témže dokumentu popisuje jako vadu. K3 rozhodne / zeptá se.
- Dvě pravdy bez značky: životní runa v `RUNAR_DESIGN.md` (3 části) × karta kostry V4.
- 599 md souborů; za 14 dní +21 000 řádků, 143 nových souborů; `RUNAR_DECISIONS.md` 844 záznamů / 14 800 ř., jen 45 říká, co nahrazuje,
  1 527 odkazů na něj z repa; 28 nástrojů ho čte; laby 217 000 ř.; pět rozcestníků (MEMORY.md, `docs/projekt-mapa.md`, `docs/kostra/KOSTRA.md`,
  kostra V4, CLAUDE.md „Kde hledat co“); „kostra“ jsou dvě různé věci. Životní runa je v 15 dokumentech.
- Jedna ownerova věta („nemluví v první osobě“) je na 6 místech — každé chce jiné pravidlo (DECISIONS, changelog, historie kostry, postup…).
- Hook při dotyku k zápisu TOHOTO plánu (cesta `docs/eval/**`) ukázal pět bloků pravidel o čtení, hlasech a testech a zastavil zápis, dokud
  session nepřečetla 350 řádků `RUNAR_DESIGN.md` — nic z toho k úloze nepatřilo. Doklad pro K10: pravidla se ukazují podle cesty, ne podle práce.
- **Poučení:** stavěli jsme jen povinnosti zapisovat, žádnou povinnost slučovat a mazat; pravda = „novější vyhrává“ = musíš číst všechno;
  produktové jádro nemělo místo při startu; laby se nezavírají.

## 2. Cílová stavba
**Jazyk (owner 2026-12-15, DECISIONS 2026-12-15 (5)):** *„en a IS budou všechny texty, ze kterých se čerpá!“* → karty kostry, karta „Rúnar“,
rozcestník, `pravidla-textu.json` i „jak tomu rozumíme“ v rejstříku se píšou **anglicky** a ke každému souboru vzniká naráz soubor IS  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
(`<jméno>.is.md`, islandský text po schválení EN). Česky zůstávají jen kroky postupu, laby, DECISIONS a ownerova doslovná věta v rejstříku
(doklad, původ). `kostra/` se přidá do `OBSAH` v `scripts/verify_jazyk_ui.js` hned v K2 — commit české karty neprojde.
**Tři druhy textu, každý jednu podobu:**
1. **Karta tématu** = co platí teď. Jen platné, žádná historie (nic přeškrtnutého, žádné „dřív tu stálo“, žádné datované příběhy). Přepisuje se
   na místě. Strop 150 řádků; víc → podkarta (jako heslo runy v `docs/runy/`).
2. **Rejstřík ownerových slov** (dnes `kostra-v4-historie.md` + `kostra-v4-zdroje.json`, čísla H) pro celého Rúnara. Záznam = doslovná věta
   (doklad) + **jak tomu rozumíme** (povinné) + typ + váha + karta. Bez „jak tomu rozumíme“ záznam neprojde.
3. **Lab** = práce. Stav otevřený (odkaz z karty) / uzavřený (výsledek přepsán do karty, README „**Stav labu:** uzavřeno“).

**Kde:** rozcestník `kostra/KOSTRA.md` v kořeni repa, karty `kostra/<tema>.md`, rejstřík `kostra/slova-ownera.md` (+ json). Hesla run zůstávají  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
v `docs/runy/` (už jsou to karty). Kostra V4 se do ní vlije (K5): jedno téma = jedna karta s oddíly **„Platí v appce dnes“** a **„Platí ve V4“**;
až V4 vyjde, oddíl appky zmizí. Fakta kódu (ceny, tiery, délky, záložky) karta nepíše ručně — blok z kódu jako dnes kostra V4.

**Řádek karty:** `| co | definice: co to znamená a co ne | váha | zdroj |`
- Váhy: 🔒 **pevné** (porušení = vada) · ✅ **rozhodnutí** · ➜ **směr** (jak se rozhodovat, ne znění) · 💡 **příklad** (ukazuje, neomezuje) ·
  ❓ **otevřené** (číslo otázky). 🔶 návrh labu smí být jen v labu, ne v kartě.
- Zdroj: `H<n>` (rejstřík) · `D <datum> (<n>)` (DECISIONS) · `kód: soubor:funkce`. Řádek bez zdroje do karty nejde.
- Definice je vlastní věta v EN, ne ownerova citace. Citace (česky, doklad) jen v rejstříku.
- Každá karta má řádek **„data bydlí“**: kam se píšou data k tématu (heslo runy, config, lab jen zkouška) — podnět oddíl 7 bod 2.

**Start session:** rozcestník + karta „Rúnar“ se načtou importem v repo CLAUDE.md (kořenový CLAUDE.md se po compactu vkládá znovu — docs
Claude Code „memory“, ověřeno 2026-12-15). Strop obou dohromady 10 000 znaků; CLAUDE.md se zkrátí o to, co hlídá hook.

## 3. Nové dokumenty během přestavby i potom (owner ot. 3: „navrhni nejlepší řešení, udělej kritiku a postav“)
Možnosti: (a) zákaz nových dokumentů — zastaví encyklopedii a laby ✘ · (b) volno — chaos roste dál, zatímco ho uklízíme ✘ ·
(c) **nový .md jen na povoleném místě**: karta v rozcestníku, heslo `docs/runy/`, lab se stavem a odkazem z karty / Na stole, archiv, vstupy
(`docs/zdroje/`, `konzultace/`), generované (`docs/kostra/behy/`…). Jinak commit neprojde.
**Kritika (c):** 1) zablokuje-li nové soubory, session začnou cpát obsah do existujících → proto zároveň strop délky karet a README labů;
2) „registrovaný lab“ se stane skládkou → lab bez odkazu z karty a bez práce 14 dní se musí uzavřít (dnešní POZOR v kartě session);
3) rozcestník celého Rúnara zatím neexistuje → kontrola napřed jen hlásí (žlutě), blokovat začne po K2; 4) falešné zastavení legitimního
souboru → seznam povolených cest na jednom místě v kontrole, výjimka jen s důvodem a datem (§28).
**Ještě líp:** hlavní páka není kontrola, ale to, že každá session při startu vidí rozcestník (ví, kam psát), a že zapsat pravdu = přepsat
jeden řádek karty (méně povinností, ne víc). Kontrola je jen pojistka. **Stavba = K1.**

## 4. Kroky (v tomto pořadí; po každém commit + push; průběh v oddílu 6)
- **K0 Příprava.** `git pull`; přečíst CLAUDE.md, MEMORY.md, tento plán, `docs/eval/2026-11-26-v4-sfery/podklady/kostra-stavba-navrh.md` (stavba kostry V4,
  kritika Gemini „hookové peklo“ — žádné nové Stop-hooky), `scripts/verify_kostra_v4.js` (vzor kontroly). `git log --since=6.hours` — kdo na čem dělá.
- **K1 Povolená místa pro nové .md** (oddíl 3): rozšířit existující kontrolu, ne novou paralelní (§18; kandidát `verify_kostra_v4.js` nebo
  `verify_doc_length.js`), útok do `scripts/protipriklady.py`, napřed žlutě.
- **K2 Kostra:** `kostra/KOSTRA.md` (rozcestník: téma → karta → stav → kdo; jak se zapisuje; Na stole), šablona karty, kontrola (zobecnit
  `verify_kostra_v4.js` na celou kostru — jedna kontrola, ne dvě): stav karty, strop, žádná historie, řádek = definice + váha + zdroj,
  zdroj existuje, každý dokument v rozcestníku. K1 přepnout na blokující.
- **K3 Karta „Rúnar“ (kdo je, jak mluví, co čtení vyvolá, co nikdy).** Posbírat VŠECHNO: `RUNAR_DESIGN.md` (Kdo je Rúnar, Jaké čtení, rejstřík,
  cold reading, Co má čtení vyvolat, Hlas a styl, citace), jádro kostry V4 (4J1…), `v2/runar-character.js` (co prompt opravdu říká), DECISIONS,
  rejstřík H, paměť `co-dela-cteni-silnym.md`, `copy-always-in-runar-voice.md`. Porovnat, novější ownerův záznam vyhrává; rozpor, který nejde
  rozhodnout, = ❓ s otázkou (nevymýšlet — §23). Import do startu (oddíl 2), CLAUDE.md zkrátit. Ověřit limity (`verify_doc_length.js`,
  10 000 znaků hooku).
- **K4 Rejstřík slov ownera** pro celého Rúnara: přesun `kostra-v4-historie.md` + json do `kostra/`, pole „jak tomu rozumíme“ + váha povinné
  pro nové záznamy (kontrola), staré doplnit tam, kde je karta cituje. Upravit `scripts/utils/citace_ownera.py` a vše, co cesty čte (grep).
- **K5 Témata jedno po druhém** (nejčtenější napřed): stavba čtení a obraz → single a runa dne → životní runa → výklady a spready →
  Lucerna, zrcadlo, myšlenka, návrat, emoce, měření (karty V4) → strom → tiery, ceny, kredity, produkty → popisy run (→ encyklopedie) →
  mytologie → soukromí → provoz a údržba. U každého: posbírat (`uz_vime.js --vse`, kánon, DECISIONS, laby), kartu napsat jen z platného,
  rozpory ❓, starý oddíl v `RUNAR_*.md` nahradit odkazem „→ `kostra/<karta>.md`“ (obsah do `docs/archive/`, nic se neztratí), kontrola
  zelená, commit. Karty V4 přesunout do `kostra/` jako oddíl „Platí ve V4“ — v JEDNOM commitu i s nástroji, které cesty čtou
  (`hooks/claude/runar-oznameni.py`, `runar-context.py`, `verify_kostra_v4.js`, `scripts/utils/pravidla_mapa.json`…), a session V4 pak dát
  vědět (`list_sessions` → `send_message`). Do textu labu jiné session nesahat, jen do odkazů.
- **K5a Obsah v EN a IS** (DECISIONS 2026-12-15 (3)): soupis všech zdrojů obsahu psaných česky, ze kterých čerpá kostra nebo encyklopedie
  (`RUNAR_POPISY_RUN.md`, `RUNAR_MYTOLOGIE.md`, `docs/eval/2026-11-26-v4-sfery/knihovna/` — sféry a vrstvy, lidské situace, obrazy —, citace
  ownerových popisů v heslech `docs/runy/`…; soupis změřit, ne odhadnout). Pro každý: EN verze psaná anglicky (ne doslovný překlad), stav 🔶
  „čeká na schválení EN“, a vedle ní soubor IS s týmiž nadpisy a poznámkou „doplní se po schválení EN“. Pojmenování: `<jméno>.md` = EN,
  `<jméno>.is.md` = IS. Česká verze zůstává jen jako zdroj k převodu, dokud owner EN neschválí, pak do `docs/archive/`. Hesla run jsou doména
  encyklopedie: u `docs/runy/` jen doplnit chybějící `*.is.md` a dát vědět session encyklopedie; texty hesel nepřepisovat. **Kontrola už stojí**
  (`scripts/verify_jazyk_ui.js`, sekce OBSAH, 2026-12-15): každou převedenou složku obsahu přidej do `OBSAH` — pak dvojici, nadpisy a češtinu hlídá commit. Islandštinu nepsat v noci odhadem — IS soubory zůstanou kostrou (§2).
  **Stav `docs/runy/` k 2026-12-15 20:30 (ověřeno na HEAD):** dvojice `isa.md` + `isa.is.md` a `tiwaz.md` + `tiwaz.is.md` už existují (session
  encyklopedie), u hesel není co doplnit. **Výjimka:** `tiwaz.md` je ještě z části česky a ve staré stavbě (oddíly „Identita, Páteř…“), `tiwaz.is.md`
  má nadpisy nové stavby podle Isy; převod čeká, až owner schválí stavbu Isy. Kontrola „nadpisy EN = IS“ a „obsah česky“ dostane u Tiwazu
  výjimku s důvodem a datem (§28), jinak by zastavila commity všem; výjimka padne s převodem.
  **Upřesnění 2026-12-15 večer (DECISIONS 2026-12-15 (4), owner: *„vše, co je česky a je to považováno za zdroj, bude EN a IS, česká verze
  bude jen původ“*):** česká verze **není „zdroj k převodu“, je jen původ** — zdrojem pravdy se stane EN (+ IS) verze, česká se nečte jako
  zdroj, jen jako doklad, odkud věc přišla. Text runy v Kolekci = oddíl hesla runy **„Collection text“** (EN, IS po schválení EN), žádný
  samostatný soubor profilů run; `RUNAR_POPISY_RUN.md` už nese „Stav: jen původ“. **Karta popisů run (K5)** musí říct napojení: appka dál
  ukazuje `UI_TEXT.coll_rune` (EN/IS), dokud runa nemá heslo s Collection text.
  **Další české zdroje obsahu** (podnět CODE-read, ověřeno CODE-tune 2026-12-15 — všechny mají české znaky): `docs/eval/2026-11-09-v2-vyklad-z-v3/napeti/README.md`
  (obrazy napětí, cituje heslo Isy §6 a Tiwazu) · `docs/eval/2026-11-23-kostra-cteni/cesty-25-run-v2.md` + `.json`
  (cesty run, heslo Tiwazu osa A; v1 `cesty-25-run.*` jen do archivu — v2 ji nahrazuje) · `docs/eval/2026-10-23-v3-charakter/moderni-vyznamy-25-zdroj.md` (moderní významy, Tiwaz osa H) ·
  `docs/eval/2026-12-14-encyklopedie-run/runove-basne-is.md` (vysvětlivky k runovým básním) · `docs/zasobnik.md` (část jsou texty pro Rúnara —
  oddělit texty od poznámek) · `RUNAR_SPREADY.md` (rozdělit: pravidlo pro session zůstává česky, význam míst výkladů, ze kterého čerpá
  model, je obsah). Laby výkladů oddíly 23–27 nejsou zdroj: co owner schválí, jde do hesel EN, ne odsud. U každého: EN verze v novém místě
  (heslo runy, je-li to o runě; jinak složka obsahu přidaná do `OBSAH`), odkazy hesel přepojit na EN verzi, českou označit „jen původ“.
- **K6 DECISIONS:** měsíce před aktuálním → `docs/rozhodnuti/RRRR-MM.md` (čísla záznamů beze změny); `RUNAR_DECISIONS.md` = aktuální měsíc +  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
  hlavička. Jeden pomocník (`scripts/utils/rozhodnuti.js` + `.py`), který vrátí všechny záznamy; přepnout na něj všech 28 nástrojů (grep  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
  `RUNAR_DECISIONS`), smoke ⑮ a hooky. Nový záznam ≤ 10 řádků (Rozhodnutí · Proč · Mění kartu) jen pro technická a architektonická
  rozhodnutí; obsahové rozhodnutí ownera = rejstřík + řádek karty. Upravit §16 v CLAUDE.md (cv).
- **K7 Jeden rozcestník:** MEMORY.md „Rozcestník“ → odkaz na `kostra/KOSTRA.md` (zůstane jen index paměti); CLAUDE.md „Kde hledat co“ → 1 řádek;
  `docs/projekt-mapa.md` → zůstane jako mapa kódu s odkazem z rozcestníku; `docs/kostra/KOSTRA.md` → `docs/kostra/POKUSY.md` (a všechny  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
  odkazy i generátor `verify_kostra.js --zapis`), aby kostra byla jedna.
- **K8 Hledání:** `uz_vime.js` a hook „CO UŽ MÁME“ hledají výchozí v kostře, rejstříku a heslech; archiv, laby a DECISIONS-archiv jen `--vse`.
- **K9 Laby:** každý lab v `docs/eval/` má stav; otevřený = odkaz z karty; ostatní uzavřít (výsledek do karty, „Stav labu: uzavřeno“).
- **K10 Audit hooků a kontrol** (8 hooků v `hooks/claude/`, ~108 `scripts/verify_*`, smoke, pre-commit, pre-push, `pravidla_pri_dotyku.py`):
  tabulka — co chytá (útok v `protipriklady.py`), kolik stojí času, s čím se kryje, kdy naposled něco chytila (git log oprav, `docs/audit/selhani/`).
  Duplikát sloučit jen s důkazem, že stejný útok chytí jiná kontrola; mrtvé odstranit; **nikdy neodstranit** kontrolu peněz, oprávnění,
  soukromí, islandštiny ani zápisu do DB — jen zapsat do zprávy. Pravidla při dotyku vázat na druh práce, ne jen na cestu (doklad v oddílu 1).
- **K11 Znovu přezkoušet a hledat slabiny.** (1) Zkouška orientace (oddíl 5) — musí projít; (2) projít kostru očima nové session: najde ke
  každé záložce appky a každému tématu kartu do 2 kroků?; (3) `python -X utf8 smoke.py`; (4) slabiny, návrhy řešení a otázky na ownera →
  `ZPRAVA.md` v tomto labu + záznam do DECISIONS; lab uzavřít; závěrečná zpráva ownerovi (česky, body číslované, výsledek ne proces,  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
  celé cesty od C:).
- **Po cestě:** co si zaslouží přeorganizovat a patří k principu oddílu 2 → udělat; ostatní → `RUNAR_BACKLOG.md` s kontextem.

## 5. Zkouška orientace (K3 a K11)
Čerstvý subagent, který dostane jen startovní kontext (CLAUDE.md s importy, MEMORY.md, kartu session), odpoví: 1) Kdo je Rúnar a co není?
2) Mluví Rúnar v první osobě? 3) Smí čtení předpovídat? 4) Co má čtení v člověku vyvolat? 5) Kde najdu, co platí o životní runě, a liší se
appka dnes od V4? 6) Kam zapíšu nový ownerův výrok a co k němu musí být? 7) Kam patří nový dokument k výkladům? 8) Jak se píše a kontroluje
islandština? 9) Co je heslo runy a v jakém jazyce? 10) Co dělám, když si dva záznamy odporují? — Odpovědi porovnat s kartami; chyba = oprava
karty nebo startu, ne agenta.

## 6. Pravidla běhu a průběh
- Commit pod `CODE-tune` (`git -c user.name='CODE-tune' commit -F scripts/_msg_tune.txt -- <cesty>`), sdílené soubory jen `commit_vlastni.py`
  (§30), patch skripty `scripts/_patch_tune.py`. Žádná změna chování appky (`v2/`), žádné volání API, nic se nemaže bez archivní kopie.
  Před každým krokem `git pull`; konflikt v cizí doméně neřešit násilím — zapsat do zprávy a jít dál. Push po každém kroku.
- Zasekne-li se krok, zapsat proč do průběhu a pokračovat dalším. Po compactu: přečíst tento oddíl a `git log --author=CODE-tune`.

**Průběh** (krok · commit · poznámka):
- [ ] K0 · [ ] K1 · [ ] K2 · [ ] K3 · [ ] K4 · [ ] K5 · [ ] K5a · [ ] K6 · [ ] K7 · [ ] K8 · [ ] K9 · [ ] K10 · [ ] K11
- Noční běh 2026-12-15 23:55 nedoběhl: čekal na povolení `git pull` a v 00:44 se zastavil bez commitu (paměť `naplanovana-uloha-povoleni`).
  Přestavba běží od 2026-12-16 v session CODE-tune (12b7cce8), bez dotazů.
- [x] K1 · [x] K2 · [x] K3 · [x] K4 (výklad a váha; přesun rejstříku ne) · [~] K5 (karta Rúnar; karty V4 převedou jejich session) · [x] K5a · [x] K7 · [x] K8 · [x] K9 · [x] K10 · [x] K11 — podrobnosti ZPRAVA.md oddíly 1–3
- [x] K0 · [x] K6 DECISIONS (63f6c35, 66abdc8): 14 892 → 189 řádků, archiv `docs/archive/RUNAR_DECISIONS-RRRR-MM.md` (vzor archivu měření, ne  <!-- doc-links:ok 2026-12-16 záměrně: vzor jména -->
  `docs/rozhodnuti/` z plánu — §18), okno 7 dní, `scripts/utils/rozhodnuti.py` a `.js`.  <!-- doc-links:ok 2026-12-16 záměrně: vzor jména -->

## 7. Podněty od jiných session
**Od CODE-read (Runar-read), 2026-12-15, psáno proti 11647f9** — tvrzení ověřena na HEAD (CODE-tune):
1. **Jedna věc pod víc jmény.** Texty run v `RUNAR_POPISY_RUN.md`: hlavička říká „Uživatelské popisy run“, owner je 2026-09-23 nazval „statický
   popis run“, encyklopedie a postup píšou „owner's description / ownerův popis“ (`docs/runy/isa.md` 3×, `tiwaz.md` 2×, `docs/postup-zivotni-runa.md` 2×).
   Owner 2026-12-15 (H159): žádné jeho popisy to nejsou a „statický popis run“ mu nic neříká. → **K5, téma popisy run:** karta řekne, co ten
   soubor je, kde ho uživatel vidí a k čemu dnes slouží (Kolekce, zdroj ✦, zdroj hesel encyklopedie); jméno vybrat tak, aby řeklo co a kde,
   zapsat do rejstříku pojmů (`scripts/utils/pojmy.json` + `scripts/verify_definice.js` hlídají zakázané varianty) a v aktivních dokumentech
   sjednotit. Jméno je obsah → v závěrečné zprávě jako ❓ s návrhem, ne rozhodnuté.
2. **Data na dvou místech** (vazby run pro výklady v labu výkladů oddíly 23–25 i v hesle runy §9 a v postupu §11). Příčina: karta říká pravidla,
   ne kde bydlí data. → **K2, šablona karty:** povinný řádek **„data bydlí“** (co se kam píše: např. vazby a význam run → heslo runy, lab jen zkouška
   a odkaz); hook, který kartu ukazuje, ukáže i kam psát.
3. **Lab výkladů se opravuje sám** (oddíly 17–25, 19–21 ⛔, shrnutí v 22). → **K9:** lab výkladů zkrátit na jedno platné shrnutí + odkaz na
   historii, platné jen v kartě. Obsah výkladů rozhoduje dál CODE-read: po změně karty výkladů mu poslat zprávu, co se změnilo.

**Od CODE-read, 2026-12-15 večer, psáno proti 6a6478b** — ověřeno: kniha selhání `docs/audit/selhani/2026-12-15-200759-19d97179.json`
(třída „zapsáno, neukázáno“), paměť `co-dela-cteni-silnym.md` body 6–7 (commit 140ea6e). Owner: *„zjisti, jak to, že to pořád musím říkat“*.
4. **Znaky silného čtení žily na čtyřech místech** (lab Kenazu 2026-12-01, pracovní list životní runy §10.2, karta životní runy H142, paměť)
   a žádné se neukázalo při psaní ukázek výkladů. → **K3:** „co dělá čtení silným“ je jedna definice na kartě „Rúnar“ (+ `scripts/utils/pojmy.json`,
   `verify_definice.js`), schválené jsou zatím jen napětí a dynamika (sedm znaků od Gemini = návrh, ne pravidlo). → **K10:** hook ji ukáže
   při psaní JAKÉHOKOLI textu čtení (single, výklady, životní runa, runa dne, Lucerna) — podle druhu práce, ne podle jedné cesty; to je
   týž kořen jako doklad v oddílu 1 (pravidla se ukazují podle cesty, ne podle práce). Otázka pro K11: proč „zapsáno“ ≠ „ukázáno“ — každé
   pravidlo pro psaní textu musí mít místo, kde ho session při psaní uvidí; zkouška: napsat text čtení a ověřit, že hook definici ukázal.

**Od CODE-read, 2026-12-15 večer, psáno proti d5d2cca — zásobník** (owner: *„je přidání do pravidel dostatečné řešení? zeptej se sám sebe. nejde
to ještě lépe?“*). Ověřeno: `docs/zasobnik.md` má 2 položky, hook ho neukazuje (`pravidla_mapa.json` 0×). Návrh CODE-read: zásobník jako data
se štítky (runa, místo, druh, stav), hook ukáže jen relevantní položky, Stop-hook nepustí tah bez zápisu, měsíční údržba hlídá staré položky.
**Posouzení CODE-tune:** štítky a údržba ano; **Stop-hook ne** (hookové peklo, oddíl 0 a kritika Gemini). **Ještě líp — zásobník skoro zrušit:**
5. Dobrá věc, která se nehodila tam, kde vznikla, patří **k tématu, kam by se hodila** — o runě do jejího hesla (hesla už mají stav
   „— in store“, `docs/runy/isa.md` ř. 10), o místě čtení na jeho kartu jako řádek „v zásobě“. Kdo pracuje na runě nebo místě, kartu či heslo
   stejně otevírá; žádný další hook ani zvláštní soubor, který by se stal hřbitovem. `docs/zasobnik.md` zůstane jen pro věci, které zatím
   nemají téma (cíl: prázdný). → **K2:** šablona karty má oddíl „v zásobě“ (EN, s druhem a odkazem na celé znění). **K5:** dvě dnešní položky
   rozdělit k tématům. **K9/údržba:** `scripts/utils/udrzba.py` vypíše položky „v zásobě“ starší než 30 dní bez použití (rozhodne owner).
   Řádek „data bydlí“ na kartě říká i počet položek v zásobě.

**Od CODE-read, 2026-12-15 večer, psáno proti 0c6f924 — výklady** (ověřeno: lab výkladů oddíl 28 existuje; `RUNAR_SPREADY.md` ř. 54 „žádná
statická mapa vztahů 25×25“, ř. 87 Kříž „Jak se čte“).
6. **K5, téma výklady:** podklad pro kartu výkladů v EN a IS je lab výkladů oddíl 28 (A platí 16 řádků s původem · B otevřené 6 · C rozpory 4).
   Do karty chybí z A řádky 5, 6, 7, 8, 14, 15 (čtení = příběh, ne věty s významem run · napětí, dynamika, cena · jádro platí i pro výklady ·
   Rúnar nemluví sám za sebe · vztah run není morální známka · slepý čtenář). **`RUNAR_SPREADY.md` upraví noční běh** (CODE-read ho záměrně
   nechal): Kříž „Jak se čte“ popisuje v2 (v5.48), pro V4 neplatí (H144, H160) → oddíl „Platí v appce dnes“ × „Platí ve V4“; „žádná mapa 25×25“
   změnil H155 (vazby runa na runu se doplňují do hesel) → opravit; rozpor 4J4 (čtení na hmotném obrazu) × Kompas v obrazech odmítnutý 7. 12.
   → ❓ do závěrečné zprávy (má střed výkladu obraz?), nerozhodovat. Obsah karty výkladů dál rozhoduje CODE-read; po převodu mu poslat, co se změnilo.

**Od CODE-read, 2026-12-15 pozdě večer, psáno proti ac010a9 — chaos ve výkladech** (owner: *„chaos se musí řešit a předává se code tune!! systém
musí být zase přehledný. hlavně pro V4!!!“*; ověřeno: lab výkladů má 1 034 řádků a 29 oddílů).
7. **K9, lab výkladů:** platné je jen v kartě a v oddílech 22, 28 a 29; oddíly 1–21 a 23–27 jsou historie. Lab zkrátit na README „platí → karta
   výkladů“ + „historie → odkazy“, historii do `docs/archive/` (nic se nemaže). Obsah karty výkladů a odpovědi na oddíl 29 dodá CODE-read;
   noční běh dělá jen šablonu (EN + IS), převod a zkrácení. **K3/K2:** jádro 4J4 („čtení stojí na hmotném obrazu“) je psané pro single —
   v `pravidla-textu.json` dostane pole „platí pro“ (single, runa dne, Lucerna…), výklady ve výchozím stavu ne, dokud owner nerozhodne oddíl 29.  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->

## 8. Pravidla pro texty (rozbor `docs/audit/2026-12-15-pravidla-pro-texty/README.md`, CODE-read; ověřeno CODE-tune 2026-12-15 20:30–21:00)
Owner: *„ja chci aby jsi identifikoval vsechna problemova mista a navrhl napravu, pak se zamyslel jestli to jde jeste lepe a poslal to code tune
at se na to podiva a cele to znova prekontoluje!“* — text životní runy Isy měl „Two sisters … nine years ago“, zakázané nejméně 4×.
**Ověřeno na HEAD:** P2 (pravidlo je půlvětou řádku „čas a svátky“ v kartě obrazů) · P5 (žádný dokument V4 neodkazuje na `zadani-v3.md`) ·
P6 (`pravidla_mapa.json` nemá `docs/runy/`, postup životní runy ani zásobník) · P7 (CAS a MODERNI propustily všech 6 příkladů) · P8 (slepý čtenář
nemá druh chyby pro čas, rodinu ani techniku) · P10 (dotaz „životní runa příběh situace“ pravidlo nenajde) · P11 (tři hooky přeskočily zprávu
začínající vloženým textem) · P13 (18 záznamů selhání: 8 „zapsáno, neukázáno“, 6 „ukázáno, přejito“). P1, P3, P4, P9, P12, P14, P15 jsou
popisy dokladů v rozboru; v noci je K2 a K10 přeměří (P3: kolik platných bodů stojí jen v jedné kartě; P15: délka výpisu hooku).
**Opraveno hned (CODE-tune, commit 4a0ab2c):** P7 — regex CAS a MODERNI + 4 útoky; P11 — jedno místo `hooks/claude/_zprava.py`, 2 případy testu.
**Co rozbor nenašel (doplňuje CODE-tune):**
1. Hook při dotyku dnes večer 5× ukázal pravidla podle cesty, ne podle práce; zápis tohoto oddílu vyvolal stěnu ~15 000 znaků (JS ve v2,
   prompt a hlas, slepí čtenáři, islandština) — P15 naživo (obrazy k jazykovému pravidlu, e-maily ke kontrole jazyka, web ke
   kontrole jazyka, čtení k plánu architektury) — tentýž kořen jako P6 a P15, jen z druhé strany: kde pravidlo chybí, jinde přebývá.
2. Jádro kostry V4 (4J…) se při startu session nenačítá; hook karty ukáže jen karty V POHYBU. Pravidla pro všechny texty tedy session vidí,
   jen když kartu sama otevře.
3. Odmítnuté věty nemají jedno místo: žijí v historii H, labech a pracovních listech. Bez nich nejde postavit zkušební sadu (rozbor 4.1).
4. Pravidla pro texty v promptu v2 (`v2/runar-character.js`) časový údaj nezakazují — v2 se neopravuje (paměť `v4-vady-v2-predat-tune`), ale
   převod V4 do produkce musí pravidla z dat nést do promptu; patří to do karty „Rúnar“ jako řádek „data bydlí“.
**Rozhodnutí k návrhu rozboru (oddíl 3 bod 3 — pravidla jako data):** ✅ ano, zjednodušeně:
- jeden datový soubor `kostra/pravidla-textu.json` (záznam: id · pravidlo EN · **jak tomu rozumíme** · váha · **platí pro** (výchozí: všechny  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
  texty) · zdroj H/D · co smí · vzory pro stroj · odmítnuté věty);
- pravidla pro **všechny texty** se vypíšou jako blok „Co nesmí žádný text“ na kartě „Rúnar“ (K3) — ta je v kontextu každé session od startu,
  takže **pro ně není potřeba hook ani matice „zapracováno v každé vrstvě“**; pravidla jen pro jednu vrstvu jdou na její kartu (kontrola: id
  s „platí pro X“ stojí v kartě X);
- `CAS` a `MODERNI` se přestěhují do dat (jedno místo, §18); kontrola je pustí na složky obsahu (`OBSAH` v `verify_jazyk_ui.js`) i na
  `obrazy-navrh.json`; každá odmítnutá věta musí padnout na vzoru, nebo mít druh chyby pro slepého čtenáře;
- slepý čtenář dostane druhy chyb z týchž dat (verze pokynu se mění jen celá, jak chce `docs/slepy-ctenar.md`);
- **nový hook ne** — 6 ze 17 selhání bylo „ukázáno, přejito“; víc ukazování nepomůže. Místo toho K10 hooky zkrátí a výsledek měří zkouška níž.
- 57 bodů labu V3 (P5) projde K5 ručně: platí dál · překonáno (čím) · jen V3 — stroj to neudělá.
**Zkouška výsledku (K11, rozbor 4.4):** čerstvý subagent napíše texty životní runy pro Nauthiz jen z toho, co mu systém ukáže; spočítají se
porušení pravidel z `pravidla-textu.json`. **Před přestavbou:** běh 2026-12-15 večer, výsledek níž. **Po přestavbě:** totéž zadání, totéž  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
počítání. **Obrácená páka:** vyndat jedno pravidlo z dat → jeho porušení se musí vrátit; jinak data nic nedrží.
**Výsledek PŘED (2026-12-15 ~21:10, n = 1, text [zkouska-pred-nauthiz.md](zkouska-pred-nauthiz.md)):** 0 porušení — žádný časový údaj,
rodina, technika, první osoba ani tvrzení o čtenáři; „Some things cannot be hurried“ není výpůjčka z Isy, stojí v popisu Nauthizu („Něco nejde
urychlit“). Agent pravidla našel, protože postup životní runy ho od dnešního večera posílá do jádra kostry V4 (4J12–4J14 doplnila session V4
po stížnosti). **Hranice a co z toho plyne:** zkouška u životní runy už nerozliší před × po (strop 0); po přestavbě (K11) se proto zkouší
**i druh textu, jehož karta pravidla dnes nemá** (Zrcadlo nebo výklad — P1), a obrácenou pákou (vyndat 4J12 z dat → musí se vrátit).
Agent sám pustil slepého čtenáře (část B): první kolo 4 chyby na stránkách 2–3, po přepisu čisto. Stránky měly 110–140 slov, protože to
chtělo moje zadání; postup chce 60–90.

## 9. Jak podněty zapadají do sebe (kontrola CODE-tune 2026-12-15 22:30)
Owner přes CODE-read: *„ten má všechno zkontrolovat ještě jednou, jelikož má všechno pasovat na nový systém! i ostatní věci, co dostal od jiných
session, musí zkontrolovat, aby to všechno do sebe pasovalo!“* — každý podnět z oddílů 7 a 8 a z DECISIONS 2026-12-15 (1)–(5) proti stavbě
z oddílu 2. Kde se dva bijí, platí sloupec „v novém systému“; noční běh se řídí tímhle oddílem, ne starším zněním výš.
| podnět | v novém systému | stav |
|---|---|---|
| 7.1 jedno téma pod čtyřmi jmény (popisy run) | **otázka na jméno odpadá**: D (4) rozhodla — text pod runou v Kolekci = oddíl hesla „Collection text“ (EN, IS), `RUNAR_POPISY_RUN.md` = jen český původ. Do `scripts/utils/pojmy.json`: „Collection text“ platné, „statický popis run“, „ownerův popis“, „uživatelské popisy run“ zakázané varianty | ✅ sladěno |
| 7.2 řádek „data bydlí“ | povinný řádek karty (K2); ukáže i počet položek „v zásobě“ (7.5) a kam se píše obsah (heslo runy / složka v `OBSAH`) | ✅ |
| 7.3 a 7.7 lab výkladů zkrátit | totéž dvakrát — **platí 7.7** (platí → karta, historie → archiv; oddíly 22, 28, 29 zůstanou, dokud je owner nerozhodne) | ✅ sloučeno |
| 7.4 znaky silného čtení | nejsou zákazy, ale měřítka kvality → na kartě „Rúnar“ blok **„What makes a reading strong“** (EN + IS, D (5)); schválené jen napětí, dynamika, cena a body 1–5 paměti; sedm znaků Gemini = 🔶 jen v labu. Paměť `co-dela-cteni-silnym.md` pak jen odkáže na kartu (jinak dvě místa, §20) | ✅ sladěno |
| 7.5 zásobník | položky k tématu (heslo runy „in store“, karta „v zásobě“); `docs/zasobnik.md` jen pro věci bez tématu. **Položky, které jsou texty, jsou obsah → EN (+ IS)** podle D (5); dnešní dvě položky převést | ✅ sladěno |
| 7.5 + H166 nápady, které čekají (podnět V4, psáno proti 4d89ab1; ověřeno: 5 karet V4 má oddíl, N1–N8 jedinečná) | **jeden oddíl, ne dva:** „v zásobě“ z 7.5 a „Nápady, které čekají“ od V4 jsou totéž → na kartě jeden oddíl **„Waiting ideas“** (EN + IS) s čísly N, nápadem, odkud a **jak ho vyzkoušet**. Je to **výjimka z „🔶 jen v labu“** (oddíl 2): owner chce nápady vidět u tématu (H166), oddíl je zřetelně oddělený od platných řádků a nic z něj neplatí. Kontrola karet (K2): N jedinečné napříč kostrou, každý řádek má „jak vyzkoušet“, rozcestník nese poslední N. Sklizeň z rozhovorů: paměť `protokol-externi-dokumenty` bod 0b; nový soubor v `konzultace/` bez řádku „nápady: N… / žádné“ = žlutý POZOR (ne FAIL, žádný nový hook) | ✅ sladěno |
| 7.6 výklady: soupis oddíl 28 | karta výkladů EN + IS ze soupisu; `RUNAR_SPREADY.md` rozdělit na pravidla pro session (česky) a význam míst (obsah → EN + IS) | ✅ |
| 8 pravidla pro texty jako data | `kostra/pravidla-textu.json` je **EN** (D (5)); jádro 4J1–4J14 se tam přestěhuje se „platí pro“; 4J4 bez výkladů (7.7) | ✅ |  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
| 4J12–4J14 (čas, rodina, technika — doplněno dnes) | záznamy v `pravidla-textu.json`, platí pro všechny texty; vzory `CAS` a `MODERNI` z `verify_obrazy_navrh.js` se přestěhují do dat (jedno místo) | ✅ |  <!-- doc-links:ok 2026-12-15 záměrně: plán, soubor vznikne v nočním běhu -->
| H165: před zkouškou vím · očekávám · tuším · nevím, po ní ✔/✘ | **ne nové pravidlo vedle starého**: paměť `cheapest-deciding-measurement-first` už chce „záměr · předpoklad“ → rozšířit o čtyři kategorie a ✔/✘ po zkoušce. Stroj: `docs/kostra/pokusy.json` pole `hypoteza` a `vysledek` už má → hlídač API (`hooks/claude/runar-api-guard.py`) nepustí pokus s prázdnou `hypoteza`, `verify_kostra.js` shodí uzavřený pokus bez `vysledek` s ✔/✘. Zkoušky bez API (subagenti) stroj nevidí → první blok zkoušky v labu; hranice se zapíše | ✅ sladěno, stavba K10 |
| H165: výklady se testují postupně (2 → 3 → 5 run → model) | řádek „staged testing“ v kartě výkladů (CODE-read, EN); Gemini 11–15 = hypotézy pro etapy | ✅ |
| Gemini k souborům (CODE-read ověřil) | `cesty-25-run` v1 → archiv, převádí se jen v2 (K5a upraveno) · `moderni-vyznamy-25-zdroj.md`: 4 zbytky z kopírování (ověřeno: 4×) se nepřevádějí · `napeti/README.md`: obrazy, které neprošly, do hesel nepatří · Jera v2, cesta 3 se semenem (plete se s Ingwaz a Berkanou) → ❓ do závěrečné zprávy · návrh Gemini „zakázat modelu slova sousední runy“ ✘ (RUNAR_DESIGN „Slova“ body 3 a 13: co v zadání stojí, model vysloví) · „karta dat na runu“ = heslo runy, nic nového | ✅ |
| D (3) „karty kostry česky“ | přebila D (5): karty, definice, pravidla pro texty a „jak tomu rozumíme“ v rejstříku jsou EN + IS | ✅ |
| D (5) × paměť a CLAUDE.md | paměť, CLAUDE.md a DECISIONS jsou pracovní řeč (česky). Co z nich slouží k psaní textu (7.4, hlas Rúnara), se přestěhuje na kartu „Rúnar“ a paměť jen odkáže | ✅ pravidlo pro K3 |
**Zbývající rozpory → otázky do závěrečné zprávy (nerozhoduje se v noci):** má střed výkladu obraz (4J4 × Kompas, lab výkladů 29) · Jera cesta 3 ·
úvod „Kdo je Rúnar“ („vzpomenout si, co již ví“) a produkční `hero_quote` („remind … already“) × past „remember“ v témže dokumentu.

