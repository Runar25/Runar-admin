# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží jen posledních 7 dní; starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-15 (1) — Rúnar nikdy nemluví v první osobě, popisuje; encyklopedie run jen v EN a IS; zásobník pro dobré věci bez místa

- **Rozhodl:** owner 2026-12-15 (rozhodnutí: první osoba, jazyk hesel; směr: zásobník), v chatu a ke Gemini: *„hlas 1 velmi spatne. runar tohle nedela. nemluvi sam za sebe.“* · *„Runar nikdy nebude mluvit
  v prvni osobe me ctenari. On popisuje.“* · *„Encyklopedie je striktne v EN a IS. Tedy primarni jazyky kde muze byt vsechno do podrobna vysvetleno bez
  dalsich prekladu.“* · *„nevim jak resite to co se pro nejakou cast nehodi, ale mozna bude pro jinou tak aby session o tom vedeli“*.
- **Co:** (1) texty čtení, životní runy a výkladů jsou ve třetí osobě; řádek „Viděl jsem…“ v `RUNAR_DESIGN.md` „Hlas a styl“ nahrazen. (2) Hesla `docs/runy/`
  se píšou anglicky a islandsky, výjimka z CLAUDE.md §31 (docs česky); první převedená je Isa, Tiwaz po schválení stavby. (3) `docs/zasobnik.md`: věc, která
  se nehodila tam, kam vznikla, ale je dobrá, má jeden řádek; kdo ji použije, zapíše kam. `uz_vime.js` ho prohledává spolu s hesly run a postupy — do
  dneška je neprohledával.
- **Hranice:** produkční prompt první osobu nevyžaduje (v `runar-character.js` nenalezena); uvítací věty a okno „Where to start“ v první osobě jsou, owner o nich
  nerozhodl (kostra V4 ot. 84).
- **Nosič:** `RUNAR_DESIGN.md` „Hlas a styl“ (ukáže hook při psaní textu pro model) · CLAUDE.md §31 (výjimka jazyka) · `scripts/utils/uz_vime.js`
  (zásobník, hesla a postupy v hledání) · `memory/protokol-externi-dokumenty.md` body 0a a 0b. Stroj, který by první osobu v textu poznal, není.
- Affected doc(s): `RUNAR_DESIGN.md`, `CLAUDE.md`, `docs/postup-zivotni-runa.md`, `docs/zasobnik.md`, `docs/runy/isa.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` — týž den.

## 2026-12-15 (2) — Kostra celého Rúnara: rozcestník a karty témat jen s platným, rejstřík ownerových slov s naším výkladem, DECISIONS do archivu po měsících

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), na návrh CODE-tune po stížnosti *„code V4 vůbec nevěděl, jaká je definice Rúnara, jak mluví … je
  něco s naší architekturou špatně“*: *„1. ano 2. ano 3. navrhni nejlepší řešení! udělej kritiku a postav.“* · *„naplánuj to na 23:55 dnes. a udělej je
  všechny postupně bez mého potvrzení“* · *„moje slova se sice můžou zapsat doslova, ale vzápětí musí přijít, jak tomu rozumíš!“*
- **Co:** dokumentace se přestaví na kostru: rozcestník `kostra/KOSTRA.md` + karta na téma (jen platné, řádek = naše definice + váha + zdroj,
  appka dnes a V4 na jedné kartě), rejstřík ownerových slov s povinným „jak tomu rozumíme“, laby se stavem; karta „Rúnar“ a rozcestník se
  načtou každé session při startu; DECISIONS se rozdělí do archivu po měsících; nový .md jen na povoleném místě; audit hooků a kontrol.
  Dělá jedna session (CODE-tune) v nočním běhu podle plánu `docs/eval/2026-12-15-kostra-runara/README.md`.
- **Hranice:** změřeno jen tolik, kolik je v plánu oddíl 1; že nová stavba orientaci zlepší, ověří zkouška orientace (plán oddíl 5) po běhu.
- **Nosič:** plán `docs/eval/2026-12-15-kostra-runara/README.md` (kroky K0–K11) · paměť `ownerovo-slovo-neni-spec.md` (ownerova věta = doklad,
  pravidlo = naše definice + váha) · naplánovaná úloha 23:55. Kontroly vzniknou v krocích K1, K2, K4.
- Affected doc(s): `docs/eval/2026-12-15-kostra-runara/README.md`, `memory/ownerovo-slovo-neni-spec.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

## 2026-12-15 (3) — Obsah Rúnara jen v EN a IS: soubor EN a IS vznikají naráz, IS se doplní po schválení EN; české zdroje obsahu se převedou

- **Rozhodl:** owner 2026-12-15 (pokyn): *„encyklopedie je výhradně v EN a IS. koukám, že některé další soubory, z kterých čerpá kostra nebo
  encyklopedie, jsou česky. to známe, že se musí překládat do EN. to je špatně. vše musí být v EN a IS po tom, co je schválena EN. oba soubory
  jsou založené ve stejnou dobu, jen do IS se doplňuje potom, co je schváleno EN.“*
- **Jak tomu rozumíme:** obsah = co Rúnar říká nebo z čeho to vzniká (hesla run, popisy run, mytologie, sféry a vrstvy, obrazy, lidské situace).
  Ten se píše rovnou anglicky; ke každému souboru EN vznikne týž den soubor IS (kostra s nadpisy), islandský text se do něj napíše islandsky
  (§2), až owner schválí EN. Česky obsah nevzniká. Česky zůstává práce session: pravidla, karty kostry, laby, postupy, DECISIONS (§31).
  Ruší „ownerův popis zůstává česky jako originál“ (`docs/eval/2026-12-14-encyklopedie-run/navrh-encyklopedie.md` oddíl 2).
- **Hranice:** české zdroje obsahu, které už existují (`RUNAR_POPISY_RUN.md`, `RUNAR_MYTOLOGIE.md`, knihovna kostry V4…), se převedou
  v nočním běhu (plán `docs/eval/2026-12-15-kostra-runara/README.md`, krok K5a) jako EN návrh ke schválení; do schválení zůstává čeština
  jako zdroj k převodu. Jestli pravidlo platí i pro samotné karty kostry, owner neřekl — bereme, že ne (karty jsou pravidla pro session).
- **Nosič:** `scripts/verify_jazyk_ui.js` sekce OBSAH (pre-commit + smoke ㉹; owner: *„za chvilku to bude každé session u prdele … jak to vynutíš?“*):
  ve složkách obsahu (dnes `docs/runy/`) má každý `<x>.md` dvojici `<x>.is.md` se stejným počtem nadpisů a v žádném není čeština;
  3 útoky v `scripts/protipriklady.py`, výjimka Tiwaz s důvodem. Neumí: česky psaný obsah uvnitř labu. Další složky přidá noční přestavba (K5a).
- Affected doc(s): `CLAUDE.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

## 2026-12-15 (4) — Text runy v Kolekci bude oddíl hesla „Collection text“; statický popis run je jen původ; cena je znak silného čtení

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), odpovědi na tři otázky CODE-read: k ceně *„8. ano“*; ke „Collection text“ jako oddílu hesla místo
  nového souboru profilů run *„9. ano musi zapadat do kostry a encyklopedie!! code tune o tom musi vedet.“*; k `RUNAR_POPISY_RUN.md` *„10. jen původ.
  vsechno co je cesky a je to povazovano za zdroj bude EN a IS, ceska verze bude jen puvod. najdi dalsi a predej code tune“*.
- **Proč:** Gemini navrhl nový soubor profilů run (pole jádro, situace, stín, hranice, otázky, text pro encyklopedii); heslo runy ta pole už má
  (vzor `docs/runy/isa.md`), třetí místo pro tytéž údaje by byl další chaos. Rozbor: `docs/eval/2026-12-14-encyklopedie-run/README.md` oddíl 14.
- **Co:** (1) text pod runou v Kolekci se bude psát jako oddíl hesla runy „Collection text“ (EN, IS po schválení EN), ze schválených definic hesla;
  (2) `RUNAR_POPISY_RUN.md` dosvědčuje jen původ, nepíše se do něj a nic nového se z něj nebere; doplňuje (3): česká verze zdroje není
  „zdroj k převodu“, ale původ; (3) cena (každý střet něco stojí) je znak silného čtení vedle napětí a dynamiky. V appce se zatím nic nemění.
- **Nosič:** paměť `co-dela-cteni-silnym` bod 8 (spoušť při psaní čtení) · hlavička `RUNAR_POPISY_RUN.md` „Stav: jen původ“ · noční přestavba
  kostry, krok K5/K5a (`docs/eval/2026-12-15-kostra-runara/README.md`; CODE-tune dostal zprávu).
- Affected doc(s): `memory/co-dela-cteni-silnym.md`, `RUNAR_POPISY_RUN.md`, `docs/eval/2026-12-14-encyklopedie-run/README.md` — týž den.

## 2026-12-15 (5) — V EN a IS je všechno, z čeho se čerpá text: i karty kostry, jejich definice a pravidla pro texty (oprava hranice (3))

- **Rozhodl:** owner 2026-12-15 (rozhodnutí), na otázku CODE-tune, jestli karty kostry zůstanou česky: *„en a IS budou všechny texty, ze kterých se
  čerpá!“* · *„jak chceš jinak vyřešit, že se nepřekládá z češtiny do EN nebo dokonce IS?? rozumíme si?“* (řečnická otázka k první větě)
- **Jak tomu rozumíme:** cokoli, z čeho session nebo model píše text pro uživatele — karty kostry (řádky s definicemi), karta „Rúnar“, pravidla pro
  texty (`kostra/pravidla-textu.json`), hesla run, popisy, mytologie, sféry, obrazy, situace — je v EN a k němu IS (soubor naráz, islandský text po
  schválení EN). Česky zůstává jen pracovní řeč, ze které se text nepíše: chat owner ↔ Claude, laby, kroky postupu, commity, DECISIONS, komentáře
  v kódu, paměť, CLAUDE.md. Ownerova věta v rejstříku zůstává doslova česky jako doklad (původ); „jak tomu rozumíme“ k ní je EN.
- **Mění:** hranici v 2026-12-15 (3) („karty kostry bereme, že ne“) — neplatí; karty kostry jsou EN a IS.
- **Nosič:** CLAUDE.md §31 · `scripts/verify_jazyk_ui.js` sekce OBSAH (noční přestavba přidá do `OBSAH` složku `kostra/`) · plán
  `docs/eval/2026-12-15-kostra-runara/README.md` oddíl 2 a K2–K5a.
- Affected doc(s): `CLAUDE.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

---

## 2026-12-16 (1) — RUNAR_DECISIONS.md drží 7 dní, starší záznamy v archivu po měsících

- **Rozhodl:** owner 2026-12-15 (rozhodnutí): *„decision přece nemůže mít 15 000!!“* · *„1. ano“* k návrhu přestavby (DECISIONS 2026-12-15 (2)).
- **Co:** 14 892 řádků → 7 souborů `docs/archive/RUNAR_DECISIONS-RRRR-MM.md` + hlavní soubor se záznamy od 2026-12-09; obsah i pořadí beze změny (ověřeno spojením). Posun okna: `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`. Celou historii čtou nástroje jen přes `scripts/utils/rozhodnuti.js` (uz_vime, čísla záznamů, append-only pořadí); kontrola nosiče a „Affected doc“ běží jen na hlavním souboru — archivované záznamy ji prošly, když vznikly.
- **Hranice:** odkazy „DECISIONS 2026-10-21 (4)“ najde uz_vime a grep v `docs/archive/`; čtenář, který otevře jen hlavní soubor, starší záznam nevidí.
- **Nosič:** `scripts/utils/rozhodnuti.py` (samotest ve smoke u ㉩) · `scripts/verify_doc_length.js` (výjimka „trvalá“ zrušena — přeteče-li soubor strop, archivuj).
- Affected doc(s): `RUNAR_DECISIONS.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

---

## 2026-12-16 (2) — Kostra celého Rúnara: rozcestník a karta „Rúnar“ se načtou každé session, pravidla pro texty jsou data

- **Rozhodl:** owner 2026-12-15 (rozhodnutí): *„1. ano 2. ano“* k přestavbě (D 2026-12-15 (2)); stížnost *„code V4 vůbec nevěděl, jaká je definice Rúnara, jak mluví“*.
- **Co:** `kostra/KOSTRA.md` (jediný rozcestník obsahu, EN) a `kostra/runar.md` (kdo je Rúnar, jak mluví, co čtení musí — EN, definice „druh čtení“ přešla sem z RUNAR_DESIGN.md) importuje CLAUDE.md, takže je session má od startu i po compactu; `kostra/pravidla-textu.json` = 13 pravidel pro každý text s naším výkladem, vzory a odmítnutými větami; IS soubory založené. MEMORY.md už jen pracovní rozcestník; §20: při sporu produkce, pak karta, pak záznam.
- **Hranice:** karty V4 zůstávají česky v `docs/eval/2026-11-26-v4-sfery/kostra-v4/`, dokud je převedou jejich session (mění se právě teď); rozcestník na ně ukazuje.
- **Nosič:** CLAUDE.md (import) · `scripts/verify_pravidla_textu.js` (pre-commit, smoke) · `scripts/verify_jazyk_ui.js` OBSAH + `kostra/` · `scripts/verify_definice.js`.
- Affected doc(s): `CLAUDE.md`, `memory/MEMORY.md`, `RUNAR_DESIGN.md`, `kostra/KOSTRA.md`, `kostra/runar.md`, `docs/eval/2026-12-15-kostra-runara/README.md` — týž den.

---

## 2026-12-16 (3) — Přestavba na kostru celého Rúnara dokončena; zkouška orientace 9/10, karty V4 převedou jejich session

- **Rozhodl:** owner 2026-12-16 (pokyn): *„už to konečně udělej“* · *„chci, aby proběhla celá automaticky, bez mého zásahu“* (noční běh se zastavil na povolení).
- **Co:** kroky K1–K11 plánu, souhrn a zkoušky v `docs/eval/2026-12-15-kostra-runara/ZPRAVA.md`. Zkouška orientace ze startovního textu: PŘED 3 z 10 bez odpovědi, PO 9 z 10 správně s odkazem na kartu. Texty agentů bez porušení pravidel před (životní runa) i po (Zrcadlo — druh, jehož karta pravidla neměla).
- **Hranice:** karty V4 a RUNAR_DESIGN (stavba čtení, obraz) zůstávají česky; rejstřík zůstal v labu V4; obrácená páka na textech neproběhla; zkouška orientace byla nad sestaveným startovním textem, ne nad živou novou session.
- **Nosič:** CLAUDE.md (import karty a rozcestníku) · `scripts/verify_pravidla_textu.js` · `scripts/verify_ulozeni.js` · `scripts/verify_jazyk_ui.js`.
- Affected doc(s): `docs/eval/2026-12-15-kostra-runara/README.md`, `kostra/KOSTRA.md` — týž den.

---

## 2026-12-16 (4) — Karty a rozcestník kostry V4, mytologie a postupy psaní jsou anglicky (+ prázdné IS); Zrcadlo 2–3 věty, střed výkladu bez obrazu

- **Rozhodl:** owner 2026-12-16 (pokyn a rozhodnutí, rejstřík H167–H170): *„vsechno z ceho se cerpa.“* · *„zrcadlo musi byt delsi. 2-3 vety“* · *„jestli spready tak spis ne“* · *„1. zatim nechame.“*
- **Co:** `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` a všech 11 karet v `kostra-v4/` přepsané do EN beze změny obsahu, k nim prázdné `.is.md`; `RUNAR_MYTOLOGIE.md`, `RUNAR_SPREADY.md`, `docs/postup-obraz.md`, `docs/postup-zivotni-runa.md` totéž. Stroje čtou anglické štítky karet (`**State:** STABLE | MOVING | POSTPONED`, `## Gaps and open`, `## On the table`, `## Cards`, `## Map`, `## All of Rúnar`). Karta Zrcadla: 2–3 věty, délka se ověří na ukázkách (H167); jádro 4J4 má výjimku pro výklady (H168); ❓84 uzavřena (H170) — karta `kostra/runar.md`.
- **Hranice:** rejstřík ownerových slov (`kostra-v4-historie.md`) zůstává česky jako doklad; `RUNAR_DESIGN.md` zůstává český původ a doklady; platné z něj přechází do karet `kostra/cteni-v2.md` a `kostra/slova-pro-model.md` (další commit); `RUNAR_POPISY_RUN.md` je jen původ a nahrazují ho hesla run. Překlad dělali agenti; obsah ověřen kontrolou kostry (H-značky, odkazy, stavy), ne čtením každé věty proti originálu.
- **Nosič:** `scripts/verify_jazyk_ui.js` (OBSAH + kostra V4, mytologie, výklady v2, postupy) · `scripts/verify_kostra_v4.js` (EN štítky) · hooky `runar-oznameni.py`, `runar-context.py` (testy `verify_hooky_claude.py`).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra/runar.md`, `kostra/KOSTRA.md`, `RUNAR_MYTOLOGIE.md` — týž den.

---

## 2026-12-16 (5) — Věta nad čtením: „They show where to look.“; návod smí mluvit jako Rúnar, ale vypráví tentýž kruh; jedno místo pro pravdu

- **Rozhodl:** owner 2026-12-16 (rozhodnutí): *„1. a jen nejlepsi.“* · *„3. tak jak je“* (věta a beze změny) · k návodu *„pokud to mluvi jako runar tak jo. ale cely pribeh musi zapadat do sebe“* (H171) · *„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda“* (H172, potvrzeno „1. ano 2. ano“).
- **Co:** `UI_TEXT.hero_quote` EN „The runes do not predict your fate. They show where to look.“, IS „Rúnirnar spá ekki fyrir um örlög þín. Þær sýna hvert á að líta.“ (Greynir čisté, korpus „sýna hvert“ 344). Stará věta tvrdila něco o člověku (❓R1 uzavřena). Karta „Rúnar“: výjimka z třetí osoby pro texty, které Rúnara představují, s podmínkou téhož příběhu (H171). H172 v rejstříku a rozcestníku V4; mechanismus čeká na plán.
- **Hranice:** návod „How a reading works“ zůstává, jak je — popisuje dnešní appku (v2); Zrcadlo a Lucerna v něm budou, až V4 přejde do appky.
- **Nosič:** `UI_TEXT.hero_quote` (`v2/runar-translations.js`, jediné místo věty) · `scripts/verify_kostra_v4.js` (H171, H172 musí stát v kartě) · H172 mechanismus čeká na plán.
- Affected doc(s): `kostra/runar.md`, `kostra/cteni-v2.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

---

## 2026-12-16 (6) — Balíček zdrojů: kdo píše text, bere jen schválené z jednoho místa a řekne, jestli podle v2, nebo V4

- **Rozhodl:** owner 2026-12-16 (rozhodnutí; H172, H174–H179): *„chci aby bylo jen jedno misto ktere ukazuje na to co je pravda“* · *„1. ano mer napred“* · *„1. ano udelje. 2. ano.“*
- **Co:** tabulka „Sources by kind of work“ v `kostra/KOSTRA.md`; `scripts/utils/zdroje.js` skládá jen schválené (návrh jen jménem jako „není zdroj“, díra = MISSING APPROVED SOURCE, runa bez hesla dočasně text z Kolekce, sféry povinné u single, Zrcadla, Lucerny, ✦ a obrazu, „už zkoušeno“ zvlášť, `--nove`, hlavička s otiskem). Podagent bez balíčku nevyrazí; zpráva ownerovi s ukázkou textu chce řádek „Podle:“. Měření před (`docs/eval/2026-12-16-zdroje-podle-prace/`): 3 ze 3 agentů otevřeli laby, 2 na nich postavili obsah.
- **Hranice:** stroj vidí, co balíček nesl a co hlavička tvrdí, ne co pisatel opravdu četl; zkouška s balíčkem na stejných třech úkolech je další krok.
- **Nosič:** `scripts/verify_zdroje.js` (commit, smoke) · `scripts/utils/pravidla_pri_dotyku.py` (podagent) · `hooks/claude/runar-zprava-check.py` (pravidlo 12).
- Affected doc(s): `kostra/KOSTRA.md` — týž den.

## 2026-12-17 (1) — Záznam pokusů runy leží vedle hesla; pisatel ho nedostává, hotový návrh se proti němu kontroluje
- **Rozhodl:** owner 2026-12-17 (rozhodnutí; H182): *„takze protoze jsem nekde rekl ma tam byt vsechno tak to budes delat i kdyz to neni dobre? … udelej lepsi reseni.“* · *„3. ano 4. ano“*. Podnět Gemini (soubor nafouklý, model odmítnutá znění recykluje).
- **Co:** heslo `docs/runy/<runa>.md` nese jen platné; „už zkoušeno“ a rozpory v `docs/runy/<runa>.zkouseno.md` (Kenaz první, Isa a Tiwaz zatím oddíl v hesle). `zdroje.js`: balíček místo záznamu jen počet a cestu (Kenaz single 501 → 319 řádků); `--check` zastaví větu blízkou odmítnutému řádku a vypíše řádky téže části pro session. IS hesla stejně silná jako EN (`docs/postup-zivotni-runa.md` oddíl 8). **Hranice:** shoda je po písmenech: přeformulovanou kopii chytí (hvízdání 0,47), tentýž nápad jinými slovy ne (0,18) — ten hlídá session čtením řádků téže části.
- **Nosič:** `scripts/utils/zdroje.js --test` (18–21) · `scripts/verify_jazyk_ui.js` (záznam bez IS dvojčete, čeština hlídaná).
- Affected doc(s): `kostra/KOSTRA.md`, `docs/postup-zivotni-runa.md` — týž den.

## 2026-12-17 (2) — Konvice v appce bez hvízdání v rukou; napětí sfér se píšou pěti posuny
- **Rozhodl:** owner 2026-12-17 (rozhodnutí; H184): *„1. ano 2. ano 3. ano 4. ano“* na mé otázky (hvízdání pryč, pět posunů, vějíř jen obsahem, sféry tří obrazů).
- **Co:** `SFERY_VETY.Kenaz.konvice` má jedno pokračování (produkční `_vetyPlan`, 20 losů: hvízdání 0, dřív 9); záznam slepého čtení překlíčován |1 → |0. Jak se píše napětí: karta `sfery-a-obrazy.md` řádek tension.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (otisk věty k slepému čtení) · `scripts/verify_kostra_v4.js` (H184 v kartě). **Nasazeno** 2026-12-17: `claude-proxy` v141 = v5.52-kettle-one, SW v960; `nasazene_vs_repo.py` = HEAD.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — týž den.

## 2026-12-17 (3) — Přihlášení kódem: čekající kód přežije nové načtení stránky
- **Rozhodl:** owner 2026-12-17 (rozhodnutí): *„1. ano, oprav to a nasaď“* na plán opravy hlášení 8a780beb (tester kód dostala, neměla kam ho vložit).
- **Co:** e-mail a čas žádosti v `localStorage` (`runar_auth_code`) nejvýš `AUTH_CODE_VALID_MIN` (`v2/runar-config.js`, kopie „Email OTP Expiration“ v Supabase); po startu okno rovnou u políčka; „request this after“ ukáže políčko; prošlý kód poznán z času (`auth_code_expired`); věta o spamu v `auth_code_sent` EN + IS; smaže přihlášení i „Use a different email“. Commit 54f8ddf.
- **Nosič:** `scripts/verify_prihlaseni_kodem.js` (smoke, 9 stavů, `--test` 4 útoky) · `scripts/protipriklady.py`. **Nasazeno** 2026-12-17: SW v962; `claude-proxy` v142 (balík nese jen novou konstantu configu, prompt v5.52-kettle-one beze změny); `nasazene_vs_repo.py` = HEAD.
- Affected doc(s): `RUNAR_PRIVACY.md` (řádek „účet a přihlášení“) — týž den.

## 2026-12-17 (4) — „Kdo co dostane“ má jedno místo a kontrola definic čte i karty V4; kontrola významu runy měří schváleným heslem

- **Rozhodl:** owner 2026-12-17 (pokyn): *„tohle je komentoani a opravovani niceho. jak to ze se to deje. najdi reseni a udelje nejlepe jak to jde!“* (H187, k ✦ „jen Rune Seeker“ × „pro každého“) a (pokyn) *„6. takze asi je potreba najit reseni a opravit“* (kontrola vytkla čtením Kenazu jiný smysl než starý popis). **Provedl:** CODE-read (Rúnar V4).
- **Co:** (a) příčina opakované opravy: `scripts/verify_definice.js` nečetl karty kostry, rozcestník a karty V4 ani hesla run, takže po opravě H183 zůstalo v rozcestníku V4 „✦ (Rune Seeker)“. Teď je čte a „Who gets what“ je definice `who-gets-what` na jednom místě (`docs/eval/2026-11-26-v4-sfery/kostra-v4.md`); tytéž vzory hlídají i zprávu ownerovi. Ownerova otázka, zda Standard a Premium vidí ✦ i Zrcadlo, nebo Zrcadlo místo ✦, zůstává otevřená (karta myšlenky, bod 87). (b) soudce VD29 (`docs/kostra/soudci/VD29.md`) bere za měřítko oddíl 2 hesla runy, nese-li ✅; starý popis jen u run bez něj; výstup nese `zdroj`.
- **Ověřeno:** kontrola definic chytí starou větu rozcestníku i „only for Rune Seeker“, čistý stav projde (222 souborů). VD29 na týchž 17 čteních: dřív ano 6, teď ano 1 (předaná svíčka: sdílení bez ztráty nekryje žádný řádek M), dvě těsná „ne“. **Hranice:** soudce je shovívavý (kalibrace 1 z 12) a sedm řádků M mu dává víc míst, kde se chytit; změna ubírá plané nálezy, nové vady nenajde. n = 14 čtení Kenazu, jeden soudce.
- **Nosič:** `scripts/verify_definice.js` + `scripts/utils/pojmy.json` (`who-gets-what`) · útoky v `scripts/protipriklady.py` (㊞) · `docs/kostra/soudci/VD29.md`.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` — v témže commitu.

## 2026-12-19 (2) — Pravidla pro obraz mají jedno místo: řádky T14+ v pravidlech pro texty, se všemi jmény a zdroji; hledání je ukáže pod kterýmkoli jménem

- **Rozhodl:** owner 2026-12-19 (rozhodnutí, H191): *„pokud mame 4 definice na jednu vec, ale nic co by je spojilo tak to neni dobre. mam byt jedno misto ktere vezme ty definice a udela z jich jenu a porad dokaze ukazat na to z ceho to vniklo“*; k novým slovům *„jak to vyresit? poradne!“*. Spouštěč: zkouška skutečnosti stála na pěti místech pod čtyřmi jmény a session ownerovi napsala, že chybí.
- **Co:** nic nového se nestaví, rozšiřuje se „jedna definice na pojem“ (2026-12-13 (1)) a jedno místo pravidel pro texty (2026-12-16): 11 pravidel pro obraz jako řádky T14–T24 v `kostra/pravidla-textu.json` (`applies_to: image`), každý s jedním zněním, výkladem, `also_called` (všechna jména téhož pravidla, česky i anglicky), `source` (všechna místa, ze kterých vznikl) a `phase` (psaní / kontrola). `zdroje.js` je dává pisateli obrazu; `uz_vime.js` vytiskne řádek jako „PLATNÉ PRAVIDLO“, zazní-li kterékoli jeho jméno.
- **Nové slovo pro starou věc** = položka do `also_called`, ne nové pravidlo.
- **Hranice:** jméno, které v `also_called` není, projde poprvé bez povšimnutí; síto se zahušťuje. Řádky jsou výklad session, owner je ještě nečetl. `docs/postup-obraz.md` zatím nese i stará znění (při sporu vyhrává řádek); zkrátí se, až owner řádky přečte. Pravidla Zrcadla, Lucerny a otázky v řádcích nejsou.
- **Nosič:** `kostra/pravidla-textu.json` · `scripts/utils/zdroje.js` (`DRUH_PRAVIDEL`) · `scripts/utils/uz_vime.js` · `scripts/verify_pravidla_textu.js` (tvar řádků).
- Affected doc(s): `kostra/pravidla-textu.json`, `docs/postup-obraz.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` — commit před tímto záznamem.

## 2026-12-19 (1) — Výklad při hlasu: tvar výkladu nahoře, svítí čtený kámen, pod ním jeho místo, zlatí se jeho text (varianta D)
- **Rozhodl:** owner 2026-12-19 (rozhodnutí): *„D bych udelal ted pro V2 na vyzkouseni. a C v zaloze, je mozne ze ho pouzijeme pro V4“* po náhledu `docs/nahledy/2026-12-17-vyklad-hlas-tvar.html` (hlášení 7a9be37d).
- **Co:** u výkladů (Norny, Kříž, Podkova, Yggdrasil) místo řady run tvar výkladu (rozmístění jako sloty tahu); za hlasu se přilepí pod horní lištu a zmenší, svítí kámen čtené části, pod tvarem její místo (`SPREAD_CONFIG` positions), text se zlatí a stránka ho posouvá; klepnutí na kámen posune hlas. Kde hlas je, se odhaduje z délky textu — časy hlasu (`/stream/with-timestamps`) čekají na ownera. Single beze změny.
- **Nosič:** žádný — vzhled na vyzkoušení, ověřeno v prohlížeči (Podkova s tichou nahrávkou: kámen, místo, zlato, klepnutí, konec; tvary Kříže, Norn a Yggdrasilu); kontrola přijde, až owner variantu potvrdí.
- Affected doc(s): `RUNAR_BACKLOG.md` (7a9be37d) — týž den.

## 2026-12-19 (3) — Výklad při hlasu jde podle časů slov z ElevenLabs, ne podle odhadu z délky textu
- **Rozhodl:** owner 2026-12-19 (rozhodnutí): *„ano, zapni ukládání časů“* po zkušebním hlasu (`docs/eval/2026-12-19-casy-hlasu/`: stejná cena, odhad předbíhá o 0,4–1,0 s).
- **Co:** `elevenlabs-proxy` volá `/with-timestamps` místo `/stream` a z času znaků spočítá začátek každého slova čtení (`_shared/voice_casy.ts`); vrací je jako `casy` u nového hlasu a u uloženého čtení je drží ve `voice_tickets.casy`, aby šly i s přehráním z úložiště. Appka (`_vtZacatky`) bere začátek první věty každé části z časů; nesedí-li slova hlasu na čtení (počet nebo slovo), časy nejsou a jede odhad jako dřív.
- **Hranice:** starší nahrávky časy nemají (odhad). Bez sloupce `casy` (`sql/2026-12-19_casy_hlasu.sql`) jde nový hlas s časy, jen opakované přehrání uloženého hlasu odhaduje. Vzorek: jedna odpověď EN a jedna IS (3 části, 2 značky režie).
- **Nosič:** `scripts/verify_casy_hlasu.js` (smoke ㊠): skutečná odpověď ElevenLabs EN+IS (`scripts/golden/casy_hlasu_vzorek.json`), nesoulad → null, `_vtZacatky` z appky s časy i bez nich, cesta kódem v proxy. **Nasazeno** 2026-12-19: `elevenlabs-proxy` v54 (`nasazene_vs_repo.py` = HEAD, bez přihlášení 401), SW v965; na živé stránce (v966) `_vtZacatky` s časy i bez nich. Sloupec `casy` čeká na SQL.
- Affected doc(s): `RUNAR_PRIVACY.md` (Retence + práva: časy u záznamu „zaznělo“), `RUNAR_BACKLOG.md` (7a9be37d) — v tomtéž commitu.

## 2026-12-20 (1) — Runa podle jména: kdo ji zmíní nebo o ní píše, dostane sám její záznam pokusů
- **Rozhodl:** owner 2026-12-20 (pokyn) k větám runy dne Jery: *„stop chaosu. vsechno musi byt zapsane tak ze ho ostatni session automaticky najdou kdy se jen dotknout JERA!“*
- **Co:** záznam pokusů `docs/runy/<runa>.zkouseno.md` (jediné místo všeho, co se s runou myslelo a zkoušelo, H178) je teď oblast hooku `pravidla_pri_dotyku.py` (`oblasti_run`): zápis nebo příkaz, který runu jmenuje (i v českém pádu: „s jerou“, „k Jeře“), nebo dotyk jejího hesla jednou za session zastaví a ukáže záznam, dlouhý chce napřed Read. Zpráva ownera nebo jiné session, která runu jmenuje, dostane odkaz na záznam (`runy_ve_zprave` v `hooks/claude/runar-oznameni.py`). Seznam run = soubory záznamů; runa bez záznamu nic nespustí, takže materiál k runě bez hesla patří do jejího záznamu, ne do zásobníku.
- **Hranice:** jméno se pozná jen anglicky (a v českých pádech), islandské jméno runy ne. Text, který runu nejmenuje (jen její obraz), záznam nespustí.
- **Nosič:** samotest `pravidla_pri_dotyku.py --test` (66–68) · `scripts/verify_hooky_claude.py` (runa ve zprávě).
- Affected doc(s): žádný — mechanismus popisuje sám sebe v hlavičkách funkcí; KOSTRA „Rune meaning“ místo záznamu už jmenuje.

## 2026-12-20 (2) — Rúnar V4 dostala vlastní jméno CODE-v4; pravidla při dotyku připomínají, nezastavují
- **Rozhodl:** owner 2026-12-20 (rozhodnutí) k otázkám 23–24 kontroly systému: *„ok. takze rozdelit code read a code V4. v4 dela vesmes kostru v4, jadro, a vsechno kolem v4 23.-24. udelej to tak aby to fungovalo! najdi reseni sam.“*
- **Zjištěno:** jméno CODE-read nesly dvě session (Runar-read a Rúnar V4), git ani karta session nepoznaly, kdo co udělal; od 2026-12-17 obě upravily 11 stejných souborů. Od 2026-11-01 98 zastavení „přečti pravidla a zopakuj“ — 65× následoval týž nebo skoro týž krok (`docs/eval/2026-12-19-kontrola-systemu/README.md` oddíl 8).
- **Co:** (1) lane **CODE-v4** `[v4]` = Rúnar V4 (kostra V4, jádro čtení, hesla run, obrazy, vše kolem V4); CODE-read `[read]` = jen Runar-read (výklady). Jméno znají `verify_commit_identity.js`, `commit_vlastni.py`, karta session (`hooks/claude/runar-context.py`), mapa témat. (2) `pravidla_pri_dotyku.py`: pravidla k oblasti, výzva k dohledání a podobná místa jdou jako připomenutí k výsledku nástroje (krok proběhne); už viděné pravidlo se neukáže; zastaví dál jen škody (pasti v příkazech, sdílený soubor mimo commit_vlastni, §11 escape, neviditelné znaky, podagent bez balíčku).
- **Měří se týden:** % zastavených kroků (bylo 6 %), porušení pravidel (smoke, výtky Stop hooku, ownerovy výtky). Pravidlo porušené podruhé se vrací mezi zastavující (§30). Další kroky (vlastník souboru, soubor stavu lane, pravidla podle cesty, kratší CLAUDE.md) až po měření.
- **Nosič:** samotest `pravidla_pri_dotyku.py --test` (86 případů, 2b a 5 upravené) · `verify_commit_identity.js` (smoke ㉛) · `verify_hooky_claude.py`.
- Affected doc(s): CLAUDE.md („N paralelních session“) · kostra/KOSTRA.md · docs/eval/2026-11-26-v4-sfery/kostra-v4.md

## 2026-12-20 (3) — Stav run skládá stroj ze záznamu pokusů: fáze, další krok, čeká na ownera; schválené texty v hesle

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H203): *„ano postav to“* k řešení z labu jádra oddíl 13.4 (H201: *„kenaz je rozdělaný, a ty nevíš, v jaké je fázi, pokud ti neřeknu … tvoje lepší řešení je jen krátkodobé“*).
- **Co:** `scripts/utils/stav_runy.js` skládá `docs/kostra/stav-run.md` (sféra × vrstva se schválenými a čekajícími kusy, další krok podle pořadí vzoru Kenazu, „čeká na ownera“ podle stáří, rozpor sféry heslo × appka) a v hesle Kenazu oddíl 8.4 schválené texty vrstev; ručně se nic nepíše. `scripts/verify_stav_run.js` (smoke, útoky) spadne, když se po zápisu do záznamu stav nepřeskládá.
- **Proč takhle:** z 23 opatření od 1. 11. vydrželo jen to, co se skládá strojem nebo hlídá na souboru; ukazování textu a ručně psaný stav se vracely (lab jádra oddíl 13.2).
- **Hranice:** „čeká na ownera“ pozná jen řádky označené „shown/waiting for the owner“ nebo „🔶 open“; brána podle fáze na úrovni sféry zatím není (štítek návrhu sféru nenese); appka Kenazu jede dál na sedmi sférách (přechod na tři = změna produkce, jen s ownerovým ano); automatické přeskládání v pre-commitu a změnu hooku „runa podle jména“ dělá CODE-tune.
- **Nosič:** `scripts/verify_stav_run.js` (smoke) · `scripts/protipriklady.py` (útok: schválený řádek bez přeskládání).
- Affected doc(s): `docs/eval/2026-12-19-jadro-cteni/README.md` (oddíl 13) · `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` · `docs/runy/kenaz.md` (oddíl 8.4)

## 2026-12-20 (4) — Hesla a záznamy run píše jen CODE-v4; stav run se přeskládá v témže commitu; zmínka runy dostane souhrn, ne celý záznam
- **Rozhodl:** dohoda CODE-tune × CODE-v4 2026-12-20 na ownerův pokyn *„stop chaosu“* a jeho *„ano, postav to“* ke stavu run (H201); Kenaz psaly za tři dny tři session.
- **Co:** (1) pre-commit zastaví commit, který mění `docs/runy/*` a nepodepisuje ho CODE-v4 (výjimka `RUNAR_RUNY_OK="<důvod>"`, log `.git/runar-runy.log`). (2) Nese-li commit záznam, heslo, `v2/runar-character.js` nebo skladač, pre-commit složí `docs/kostra/stav-run.md` a blok schválených textů v hesle z INDEXU (dočasná kopie, `RUNAR_ROOT`) a přidá je do commitu; post-commit srovná hlavní index (`GENEROVANE_OBSAH`). (3) Hook „runa podle jména“ (2026-12-20 (1)) dává při zmínce runy souhrn (`souhrn_runy`: stav, oddíly záznamu s počty, řádky s ownerovým ✅/👍, cesta); celý záznam jen při zápisu do záznamu nebo hesla.
- **Hranice:** zkoušeno ve worktree (brána bez výjimky stojí, s výjimkou projde; přeskládání jde do commitu a index zůstane čistý). Ostrý commit CODE-v4 přes `commit_vlastni` neověřen.
- **Nosič:** `hooks/pre-commit.py` · `hooks/post-commit.py` · samotest `pravidla_pri_dotyku.py --test` (66, 66b) · `scripts/verify_hooky_claude.py` · `scripts/verify_stav_run.js` (smoke).
- Affected doc(s): žádný — pravidlo „docs/runy píše jen CODE-v4“ stojí v `kostra/KOSTRA.md` (keeps it: CODE-v4) a hlídá ho stroj.

## 2026-12-20 (5) — Každý soubor má jednoho vlastníka (mapa, brána v pre-commitu); každá lane má krátký soubor stavu s otázkami ownerovi pod trvalým číslem
- **Rozhodl:** owner 2026-12-20 (pokyn) ke krokům 2 a 3 plánu z labu kontroly systému (oddíl 8): *„23.-24. udělej to tak aby to fungovalo! najdi řešení sám“* a *„pokračuj s vlastníkem souborů a souborem stavu lane“*.
- **Co:** (1) `scripts/utils/lane_mapa.json` = kdo vlastní kterou cestu (nejdelší shoda vyhrává, co tam není, je společné). Pre-commit zastaví commit lane, který nese cizí cestu; výjimka `RUNAR_VLASTNIK_OK="<důvod>"` (log `.git/runar-vlastnik.log`). Brána „docs/runy jen CODE-v4“ z (4) je teď řádkem mapy (`RUNAR_RUNY_OK` platí dál). (2) `docs/stav/<lane>.md`: téma, cíl, další krok, pozor na, otázky ownerovi s trvalým číslem (R- read, V- v4, T- tune, S- tree, W- web), strop 4000 B; karta session ho ukáže po startu i compactu. Výjimka z „stav session nepiš do docu“: jen tenhle soubor, přepisuje se.
- **Proč takhle:** za týden do 2026-12-20 upravovaly tytéž karty kostry V4 tři session a owner slyšel totéž ze dvou stran; otázky číslované znovu v každé zprávě owner nevěděl přiřadit (*„odkazuj, na který bod se to vztahuje“*, H196). Ručně psaný stav se dřív vracel (2026-12-20 (3)) — proto ho hlídá smoke a karta ho ukazuje sama.
- **Hranice:** brána zkoušena ve worktree (CODE-read na `docs/runy/` stojí, s důvodem projde a zapíše se, CODE-v4 projde). Soubor stavu zatím má jen CODE-read; ostatním lane karta a smoke žlutě řeknou, ať ho založí. Zda session stav opravdu přepisují, měří týden 2026-12-27 (lab kontroly systému 8.3).
- **Nosič:** `hooks/pre-commit.py` · `scripts/utils/lane.py` (`--test`) · `scripts/verify_lane.py` (smoke ㊡) · `hooks/claude/runar-context.py` (`blok_stav`).
- Affected doc(s): `CLAUDE.md` („N paralelních session“, řádek Git)

## 2026-12-20 (6) — Kenaz v appce na tři sféry hesla; pokračování věty 3 podle dávky B; konvice a lžíce s novou větou 1; svíčka vypnutá (v5.53)

- **Rozhodl:** owner 2026-12-20 (rozhodnutí, H206): *„1. ano 2. ano 3.ano“* k napětím A1–A7, pokračováním B1–B9 podle sloupce výsledek (lab jádra oddíl 14) a k dokončení přechodu appky ze sedmi sfér na tři (H120).
- **Co:** `v2/runar-character.js`: obrazy Kenazu S4–S7 pod S1 a S3 podle záznamu pokusů; `SFERY_JMENA` jen S1–S3 (taking shape, keeping the flame; IS ověřené korpusem); `SFERY_VETY` nová pokračování (písek a lžíce po dvou, konvice, bota, vrchol, tužka, oheň); konvice věta 1 *…the page on the table is only half written* (IS *…blaðið á borðinu er aðeins hálfklárað*), lžíce věta 1 končí u suku; svíčka vypnutá a bez plánu (Vánoce nese plamen). Prompt `v5.53-kenaz-three-spheres`. Knihovna V4 (`obrazy-navrh.json`) na tři sféry; `verify_obrazy_navrh.js` dovolí, aby vrstvu děje neslo pokračování věty 3 (`pokracovani_nese`, T25).
- **Ověřeno:** golden 40/40 beze změny (Kenaz s plánem do vzorků nepadá); sonda produkční cestou (`_vetyPlan`, `SFERY_JMENA`, `_imgVypnuto`) 11/11, proti staré verzi spadne; slepé čtení nových vět 3 (pevný pokyn): 7 projde, 3 mají nález (písek I, vrchol, oheň III), zapsané s `ceka` na ownera.
- **Hranice:** islandská čtení plán vět nemají (jen věta 1 je IS); měření ve čtení z appky zatím žádné.
- **Nosič:** `scripts/verify_obrazy_navrh.js` (věty 3 se slepým čtením, obraz v appce = knihovna) · `docs/kostra/stav-run.md` (rozpor sfér heslo × appka zmizel).
- Affected doc(s): `docs/runy/kenaz.md` (oddíl 3 a 7) · `docs/eval/2026-11-26-v4-sfery/kostra-v4/sfery-a-obrazy.md` · `docs/eval/2026-11-26-v4-sfery/knihovna/obrazy-navrh.json`

## 2026-12-20 (7) — Platby přes Rapyd, posudek právníka se nezadává
- **Rozhodl:** owner 2026-12-20 (rozhodnutí) na otázky CODE-tune: *„10. pokud to pujde bude rapyd. mensi poplatky.“* · *„11. pravnika asi resit nebudeme.“*
- **Co:** Rúnakort se bude prodávat přímo přes Rapyd (Shopify u cizí brány přidává vlastní poplatek 0,2–2 %, BACKLOG „Pro OWNERA — Rapyd“); podmínka „pokud to půjde“ = účet Agndofy smí přes Rapyd prodávat digitální zboží. Právní/DPO posudek se nezadává; soukromí dál vede `RUNAR_PRIVACY.md` a kontroly.
- **Hranice:** „asi“ u právníka = směr, ne zákaz; změní se novým záznamem. Ceny v `RUNAR_PRICING.md` dál počítají se Shopify ~2,9 % — přepočet až se smlouvou Rapydu.
- **Nosič:** `RUNAR_BACKLOG.md` („Musí být hotové PŘED prvním cizím přihlášením“ → Platby; „Pro OWNERA — Rapyd“; „Právní/DPO review“).
- Affected doc(s): `RUNAR_BACKLOG.md` — v tomtéž commitu.
