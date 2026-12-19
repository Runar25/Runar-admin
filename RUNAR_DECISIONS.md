# RUNAR_DECISIONS.md
# Log rozhodnutí: PROČ je něco tak. CO platí dnes, říká kostra (rozcestník kostra/KOSTRA.md a karty témat) — tady se pravda nehledá.
# Drží jen posledních 7 dní; starší záznamy jsou v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (přesouvá `python -X utf8 scripts/utils/rozhodnuti.py --archivuj`,
# hledá v nich `node scripts/utils/uz_vime.js`). Záznamy se nemažou ani nemění — oprava = nový datovaný záznam.
# Nový záznam: nejvýš ~10 řádků — Rozhodl (typ ownerovy věty) · Co · Hranice · Nosič · Affected doc(s). Obsahové rozhodnutí ownera žije
#   hlavně jako řádek karty kostry s odkazem na jeho výrok v rejstříku; sem jde, co to změnilo a proč.
# Číslo za datem je JEDNOZNAČNÝ KLÍČ napříč celou historií (i archivem): vezmi NEJVYŠŠÍ VOLNÉ číslo toho dne. Hlídá smoke ㉩
#   (`scripts/verify_decisions_numbers.js`, čte i archiv). Historie přečíslování z 2026-09 je v docs/archive/RUNAR_DECISIONS-2026-09.md.

---

## 2026-12-13 (1) — Jedna definice na pojem: „Jaké čtení Rúnar dělá“ na jednom místě a kontrola rozporů; neplatné oddíly labů se poznají

- **Rozhodl:** owner 2026-12-13 (rozhodnutí) *„už dávno neděláme to, co je tradice … doopravdu neděláme tradiční ani historické výklady. je potřeba tohle opravit … napsat to tak, aby tomu každý rozuměl“*; (pokyn) *„jelikož tohle sám dodržovat nebude, udělej na to kontrolu. to jak ji navrhneš, nechávám na tobě … platí to i pro ostatní konflikty“*.
- **Co:** definice bydlí v `RUNAR_DESIGN.md` „Jaké čtení Rúnar dělá“ (runy jako zdroj sil, od tarotu tvar, dnešní život, mindfulness; žádný tradiční ani historický výklad). Pojem s jedinou definicí se zapisuje do `scripts/utils/pojmy.json` → `definice` (vlastník, spoušť, věty, které ho definují jinak). `uz_vime.js` při shodě vytiskne platnou definici jako první a u oddílů labů se značkou ⛔ píše „⛔ NEPLATÍ“.
- **Zjištěno:** hledání v celém repu nenašlo kánon, který by tvrdil tradiční výklad; definice ale nestála nikde celá (paměť, kostra V4, DECISIONS, postup obrazu). Týž den Claude ownerovi poslal jako hotovou Lucernu 1 text z oddílu labu, který byl od 2026-12-11 vyřazený (⛔) — uz_vime to dřív neukazoval. Útok na novou kontrolu našel tiché zelené při prázdných datech; opraveno.
- **Hranice:** kontrola chytí jen známé věty (`nesmi`); jinými slovy napsaná jiná definice projde, proto spoušť v uz_vime. Laby, archiv a zdroje se nekontrolují.
- **Nosič:** scripts/verify_definice.js (smoke ㊞, útoky v scripts/protipriklady.py) · scripts/utils/uz_vime.js (platná definice, ⛔)
- Affected doc(s): `RUNAR_DESIGN.md` „Jaké čtení Rúnar dělá“, `memory/vyznamy-run-historie-jen-zdroj.md` — týž den.

## 2026-12-13 (2) — Agenti, kteří posuzují text: jeden postup, pevný pokyn se vzory od ownera, zkouška na vyvážené sadě; hook ho ukáže při spuštění

- **Rozhodl:** owner 2026-12-13 (rozhodnutí) *„bude potřeba vymyslet pravidla pro tvorbu podobných agentů tak, aby každá session šla a věděla, co má dělat, věděla, jaká pravidla jsou, a hledat zlepšení!“*; k návrhu labu po kontrole Gemini (výměny 40 a 41) *„ano, zapiš“*.
- **Co:** postup v `docs/postup-agenti.md`: agent měří proti platné definici (čtení V4 = kostra oddíl 5), vidí jen to, co uživatel, má jeden úkol; vzory jen ownerovy z téže verze a vrstvy, nejvýš pět v části; před použitím vyvážená zkušební sada (půl schválených, půl zamítnutých); pokyn se mění až při opakované chybě a mění se definice, ne přidaná otázka. Pokyn slepého čtenáře `docs/slepy-ctenar.md` (A čtení, B věty o lidech).
- **Zjištěno:** pokyn čtenáře se psal každé kolo znovu a otázky se k němu lepily; vzor dobré věty V4 byl kluk se sušenkou z V2 (vzor citu, kostra H59, H109) — owner: *„tohle je krok zpět“*. Pravidla pro soudce ležela v pěti pamětech.
- **Hranice:** zkouška části A neplatí (čeká na čtení V4 z appky s hlášením); v části B mají ownerův verdikt dvě věty ze čtyř. Hook pozná soudce jen podle slov v zadání (soudce, judge, blind reader, slepý čtenář).
- **Nosič:** scripts/utils/pravidla_pri_dotyku.py (oblast „soudci a slepí čtenáři“ při spuštění podagenta, samotest 76 a 77) · scripts/utils/pravidla_mapa.json · scripts/verify_obrazy_navrh.js (otisk pokynu u vět z appky od 2026-12-14)
- Affected doc(s): `docs/postup-agenti.md`, `docs/slepy-ctenar.md`, `docs/postup-obraz.md` oddíl 3 bod 8, `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` oddíl 5 — týž den.

## 2026-12-13 (3) — Kostra V4 je rozcestník a karty pojmů se stavem; stroj hlídá stav, blok z kódu a ukáže, kde se pracuje

- **Rozhodl:** owner 2026-12-13 (pokyn) *„sesions ted na nicem nepracjuji. aktualizuj kostru.“* — nad shrnutím verze 3 návrhu, které vložil od Gemini (`docs/eval/2026-11-26-v4-sfery/kostra-stavba-navrh.md` oddíl 11); zadání téhož dne *„každá session bude vždy vědět, že pokud něco děláme k V4, tak to má být zapsané do kostry … code read teď vytvořil spready mimo kostru“*; (pokyn) *„pak jim řekni, co se udělalo, aby věděli, kde mají navázat, kam zapisovat“*.
- **Co:** `kostra-v4.md` je rozcestník (cíl a kruh, karty se stavem, jádro, Na stole, otevřené napříč, Mapa); deset karet v `kostra-v4/` (runa dne, single, ✦, Zrcadlo, Lucerna, návrat, výklady, síly sféry a obrazy, emoce, měření). Karta má stav STABILNÍ / V POHYBU → lab / ODLOŽENO, co to je, co je v appce dnes, co platí ve V4 a hluchá místa (otevřené otázky pod svými čísly z dřívějšího oddílu 8). Karta ✦ má blok z kódu (tarify, Asky, zdrojová runa výkladů), který kontrola porovnává s kódem.
- **Zjištěno:** výklady žily 11.–13. 12. jen v labu a kontrola byla zelená (hlídala jen řádek v mapě); kostra měla 37 tisíc znaků a řádky přes 1 300 znaků, strop v řádcích se tím obcházel. Přenos: všech 117 bodů H, které kostra citovala, je v rozcestníku nebo kartách; nic se nepřepisovalo věcně, dlouhé řádky se jen rozdělily. Inbox s úklidem „jednou za čas“ (návrh Gemini) se nezavádí: `docs/inbox/` čekal na úklid 2026-07-30 až 2026-11-28.
- **Hranice:** stroj nepozná, že je pravidlo v kartě zapsané špatně — jen že stojí na ownerově rozhodnutí; čidlo (lab se hýbe a není na kartě ani na stole) nepozná, kdy práce skončila, proto jen upozorní; H na konec řádku mají jen nově psané řádky, přenesené ne.
- **Nosič:** scripts/verify_kostra_v4.js (pre-commit; 45 útoků `--test`; `--kod` obnoví blok, `--cidlo` pro kartu session) · hooks/claude/runar-oznameni.py (k pojmu ve zprávě karta se stavem, nově i výklady) · hooks/claude/runar-context.py (karta session: karty V POHYBU, Na stole, POZOR) · scripts/verify_hooky_claude.py · scripts/utils/pravidla_mapa.json (dramaturgie vět = karta single)
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` a `kostra-v4/`, `memory/v4-otevrene-otazky-8a.md`, `RUNAR_SPREADY.md` — týž den.

## 2026-12-13 (4) — Kompas EN: Ehwaz na místě překážky jen jeden význam, z ownerova popisu runy (v5.51)

- **Zjištěno:** zkouška 1 výkladů (lab výkladů oddíl 17, texty podagentů, jeden slepý čtenář): Ehwaz měl v `KRIZ_VYZNAM` dva významy spojené „or“
  (*„two pulling different ways, or a task handed over but never let go of“*); čtenář ho ve dvou textech nepochopil. Druhá polovina nestojí v ownerově
  popisu runy ani v lidských situacích — připsal ji CODE-read 2026-12-07, ačkoli komentář u dat tvrdí, že zdroj je ownerův popis.
- **Co:** Ehwaz na místě překážky = *„two pulling different ways, until the movement falls apart“* (popis Ehwaz A: *„Když jeden táhne jinam než druhý,
  pohyb se rozpadá.“*). Prompt `v5.51-ehwaz-one`. IS Kompas `KRIZ_VYZNAM` nepoužívá; golden vzorky beze změny (Ehwaz v nich není).
- **Rozhodl:** CODE-read jako opravu vlastní vady v datech (§20) podle obecného ownerova pokynu téhož dne *„vsechny tyhle spatne informace maji
  byt eliminovany“* (řečeno ke špatným informacím o Rune Seekerovi, o Ehwazu owner nic neřekl); rozbor Gemini, který opravu doporučuje, je jen podklad
  (`docs/eval/2026-12-06-vyklady-myslenka/konzultace/2026-12-13-gemini-zkouska1.md`).
- **Nosič:** komentář u `KRIZ_VYZNAM` Ehwaz (`v2/runar-character.js`) — žádná kontrola: že je zdroj z ownerova popisu, stroj neověří, hlídá to slepé čtení zkoušek.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4/vyklady.md` (otevřené 63 vyřízeno) — v témže commitu.
- **Nasazeno 2026-12-13** (trvalé zmocnění 2026-12-03 (1)): `claude-proxy` v140 = v5.51, SW v958; `nasazene_vs_repo.py claude-proxy` = HEAD.

## 2026-12-14 (1) — Kostra V4 zná celého Rúnara: karta životní runy a oddíl „Celý Rúnar“, kde má místo každá záložka appky

- **Rozhodl:** owner 2026-12-14 (pokyn) *„v kostre nam cybi zivotni runa!. projdi celeho runara a zjisti co jeste chybi!“*
- **Zjištěno:** životní runa vypadla z kostry při přestavbě 2026-12-03 (oddíl 4.8 staré kostry, `2c1438e`) a pak žila jen v labu encyklopedie run;
  ownerova slova o ní (2026-12-14) nebyla v historii. Stejně vypadl Blank (oddíl 4.7). Kostra vznikala z pojmů labu, ne z appky: z šesti záložek appky
  neměly kartu dvě (Life Rune, Tree of Life), Kolekce jen řádek v kartě sfér; o hlasu, čtení pro druhého a návštěvníkovi ve V4 nestálo nic.
- **Co:** karta `kostra-v4/zivotni-runa.md` (V POHYBU → lab encyklopedie, CODE-read) s H137 a H138; oddíl „Celý Rúnar“ v rozcestníku: každá záložka
  a funkce čtení míří na kartu, nebo nese otevřenou otázku (nové 65–74: cesta životní runy, staré čtení životní runy, Lucerna a životní runa, těžká
  životní runa, rozbor jména, Blank, čtení pro druhého, hlas, návštěvník, strom).
- **Hranice:** stroj bere ze zdroje jen záložky (`atab_*`); funkci uvnitř záložky (hlas, Blank, čtení pro druhého) do tabulky zapsal člověk a novou
  takovou funkci stroj nepozná. Co o těch částech V4 platí, se nerozhodlo — jsou to otázky, ne pravidla.
- **Nosič:** scripts/verify_kostra_v4.js (pre-commit; záložka bez řádku zastaví commit kostry i překladů; 8 útoků `--test`, 2 v protipriklady.py) ·
  hooks/claude/runar-oznameni.py (zpráva o životní runě nebo rozboru jména ukáže kartu).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `kostra-v4/zivotni-runa.md`, `kostra-v4/single.md`, `kostra-v4-historie.md` — týž den.

## 2026-12-14 (2) — Schválený výstup má zapsaný postup, aby stejnou práci udělala kterákoli session; první je postup textů životní runy

- **Rozhodl:** owner 2026-12-14 (pokyn), po schválení portrétu Tiwazu a stránky „cena“ pro životní runu V4: *„co schaliveme tak ty vis jak si to
  vytvoril a kazda session by mela byt schopna udelat stejnou praci jako ty. to plati vsude a pro vsechny.“*
- **Co:** když owner schválí text, obraz nebo jiný výstup, session v témže tahu zapíše, jak vznikl (zdroj, kroky, zkoušky, co se nesmí), do
  `docs/postup-<věc>.md` nebo do postupu, který už existuje, a odkáže ho z místa, kam session při té práci přijde. První: `docs/postup-zivotni-runa.md`
  (portrét runy a její stránky; kroky gradace, mostu k člověku a islandštiny jsou v něm označené jako návrh).
- **Hranice:** postup je zapsaný podle dvou schválených textů jedné runy (Tiwaz, pracovní angličtina); jestli podle něj jiná session napíše
  stejně dobrý text jiné runy, zatím nikdo nezkusil.
- **Nosič:** `memory/working-style.md` „Explore → Plan → Implement“ bod 6 (čte se na začátku session) · karta
  `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md`, řádek „postup“ (kartu při zprávě o životní runě ukáže hook). Stroj, který by
  poznal schválený výstup bez postupu, není.
- Affected doc(s): `memory/working-style.md`, `docs/postup-zivotni-runa.md`, `docs/eval/2026-11-26-v4-sfery/kostra-v4/zivotni-runa.md` — týž den.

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

## 2026-12-19 (1) — Pravidla pro obraz mají jedno místo: řádky T14+ v pravidlech pro texty, se všemi jmény a zdroji; hledání je ukáže pod kterýmkoli jménem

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
