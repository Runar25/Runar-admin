// verify_komponenty.js — SOUPIS KOMPONENT APPKY (jediné místo) + kontrola, že ho nový vzhled dodržuje. Smoke ㊋.
//
// Proč (owner 2026-10-20, po soupisu rozdílů od CODE-read docs/zdroje/2026-10-20-jednotny-vzhled.md): „to má být sjednocené … okna,
// text, font, barvy … musíš to mít někde speciálně napsané, abys to dodržoval? Tak to udělej.“ Do té doby každá nová věc dostala
// vlastní třídu (okno se jménem, .btn-gold 2×, šest podob rozbalovače, čtyři podoby drobné poznámky) — 2026-10-19/20 i moje.
// Tahle hlavička se ukáže sama při prvním dotyku runar-reader.css / .html (hook pravidla_pri_dotyku.py, mapa „UI readeru a shrine“).
//
// NOVÝ PRVEK UI = napřed sem. Použij komponentu z tabulky. Nová třída v runar-reader.css, která tu není, projde jen s řádkem
// „VLASTNÍ .třída — důvod“ níž. Hodnoty (barvy, velikosti) bydlí v runar-reader.css, tady jen KTERÁ třída nese KTERÝ kus (§20).
//
// KOMPONENTA        TŘÍDY                                                 KDY
// okno              .modal-overlay .modal .modal-close .modal-title .modal-sub   každé okno; ✕ vždy; Esc + klik mimo = OKNA_ZAVRI
// křížek            .modal-close .redeem-close .side-panel-close          jeden vzhled (zlatý, 44 × 44) u .modal-close
//                                                                         (runar-app.js); souhlas testera jen ✕
// plné tlačítko     .btn-full  (.small = malé plné)                       hlavní akce obrazovky, nejvýš jedna velká
// obrysové          .btn-upgrade .tn-btn .btn-half                        ostatní akce; jedna velikost; .btn-full.sec = totéž
// tlačítko v řádku  .redeem-btn .ask-btn                                  vedle pole (kód karty, otázka)
// široké vedlejší   .btn-voice                                            vedlejší široká akce (START OVER, uložit poznámku)
// řada tlačítek     .btn-row                                              dvě .btn-half vedle sebe
// otazník           ::after u .hint-tgl a .jak-uzko                       „?“ ZA textem = je tu vysvětlení; u .hint-tgl se promění ve větu .hint-veta
// šipka rozbalení   .xp-plus  (::after u .ask-lbl)                         rozbalí další obsah, otevřená míří nahoru; nositel tlačítko s aria-expanded
// šipka „→“         v textu tlačítka/odkazu                              VEDE JINAM (okno, obrazovka, web); jinde nikdy
// nabídka „▾“       .auth-user                                            jen nabídka pod jménem
// přepínač          .lang-toggle .lang-btn                                dvě až tři volby vedle sebe
// pilulky           .pills .pill                                          výběr z možností ve formuláři
// oznámení          .tier-notice  (.tn-compact = bez rámečku)             pruh nad formulářem
// závoj            .zavoj  (uvnitř .tn-text + .tn-btn .btn-upgrade)      zamčená věc po klepnutí: věta „… opens with {tier}“ a jedno tlačítko;
//                                                                         staví zavoj() v runar-utils.js, rozzáří rozsvit (owner 2026-11-01)
// štítek sekce      .flbl .auth-lbl .redeem-lbl                           Cinzel, zlatá
// pole              .txt                                                  podtržení, bez rámečku
// poznámka          .note                                                 vysvětlení pod polem
// drobná poznámka   .fine                                                 upozornění, poznámka v okně
// glyf runy         .rune-svg  (runeSvg v runar-utils.js, §5)             kámen = tahaná runa, holá = popisek
// ikona položky     .sp-ik     (_spText v runar-app.js)                    značka / kreslená ikona položky menu, 1,35 × text (2026-10-28)
// návod             .navod .navod-clona .navod-list .navod-hlava           panel, který vyjede shora zpod lišty: HOW IT WORKS a BEFORE WE BEGIN jako dvě
//                   .navod-zalozky .navod-text .navod-strany .navod-ote    záložky, text po stránkách na střed, nad textem přehrávač (owner 2026-12-29,
//                   .roluje                                                2027-01-01); .navod-ote = stav na body, .roluje = text se nevejde a roluje
// slovo návodu      .jak-btn  (.jak-uzko = jen „?“)                        HOW IT WORKS vpravo u názvu obrazovky čtení (owner 2027-01-01, W-68)
// světlo čekání     .obeh .obeh-step .obeh-once .znacka-svetlo            světlo po obrysu kamene (obehHtml): dokola = čeká se na text, step = výklad
//                                                                         kámen po kameni, once = jednou po vybraném v mřížce; kde kámen není (Ask,
//                                                                         význam jména, profil), jde tahem značky ᚱ (owner 2027-01-01, verify_cekani.js)
// čtečka obrazovky  .sr-say                                               skryté místo, přes které appka mluví jen ke čtečce (ohlas)
// příchod textu     .word .done .wait-out                                slovo čtení, které naskočí zlaté a přejde do barvy textu (stream), a dohasnutí
//                                                                         světla a slov čekání předtím (owner 2027-01-01, verify_cekani.js)
// čekání na model   .whispers-loading-inner .whispers-loading-star        KAŽDÉ čekání na text od modelu: tažený kámen se světlem, pod ním nápis
//                   .whispers-loading-label .reading-loading-motto        „THE STONES SPEAK IN SILENCE…“, heslo zrcadla (_loadingMotto); čtení i runa
//                                                                         dne. Pravidlo E. (2026-11-16: runa dne dostala nápis v .note — hlášení 64005ae3)
// přehrávač         .svp .svp-rada .svp-cara .svp-stopa .svp-nota (.jede   JEDINÝ přehrávač hlasu (runar-svicka.js): světlo na zlatém proužku, čára =
//                   .stoji .tvori .hotov .drzi) .hlas-nad                 posuvník (owner 2026-12-31); stavy: hraje, pauza, čeká na hlas, hlas dorazil,
//                                                                         přilepená nahoře; .hlas-nad = obal nad textem, který sám nic nekreslí;
//                   .svp-cas .svp-slova .aktiv                             zbývající čas za čarou, slova pod čárou v návodu, přehrávač, který je v pruhu
// místo hlasu       .nota-misto .nota-cara .nota-slova                    čára, nota a slova pod runou, stojí pořád stejně (owner 2026-12-31, T-56);
//                                                                         staví svickaMisto(), ťuknutí = svickaTuk()
// pruh z lišty      .nota-pruh .nota-pruh-in .nota-pruh-rada .nota-zavri  přehrávač vysunutý zpod horní lišty, křížek úplně vpravo; .nota-ven na liště
//                   .nota-ven .pruh-plynule                               = je venku, .pruh-plynule na <html> = stránka se pod ním posouvá plynule
// runa jako téma    .runa-tema .tema-kamen .tema-jmeno .tema-nad .tema-vyklad   velký kámen, jméno pod ním: Kolekce, Life Rune, runa dne; staví
//                                                                         runaTemaHtml() v runar-utils.js. U textu čtení a v deníku menší kámen (.runa-tema-m)
// mřížka 25 run     .rune-grid .rb  /  .coll-grid .coll-cell             pět v řadě, bez rámečků; dlaždici staví runaDlazdiceHtml() (2026-12-27)
// ‹ BACK            .nav-back                                             v řádku se šipkou všude, kde je člověk hlouběji; kam vede: _hloubka() v runar-pohyb.js
//
// VLASTNÍ (třída mimo komponenty, s důvodem):
// VLASTNÍ .znacka — jen pravidlo přesahu u ᚱ v čekání (záře světla nesmí být uříznutá); kresbu a velikost má znackaSvg (2027-01-01)
// VLASTNÍ .xp-plus — sám je komponenta rozbalovače (span tam, kde text plní JS a ::after nejde)
// VLASTNÍ .rack .drag .swap — stojan run nad otevřenou runou v Kolekci, stav tahu a prolnutí textu po ustálení (owner W-16, 2026-12-27)
// VLASTNÍ .hint-veta .knows-rune .names-only — pár slov na místě „?“ v popisku; stav na body: rada u runy už není třeba; mřížka na nízké obrazovce bez islandského výkladu pod jmény (2026-12-27)
// VLASTNÍ .j-two .j-one .j-alone .j-left .j-open — deník: seznam a otevřený záznam (telefon jedno místo druhého, od 1000 px vedle sebe; owner 2026-12-26 „ano, schvaluju nový deník podle modelu.“)
// VLASTNÍ .j-bar .j-tab .j-volba .j-rozbal .j-zrus .j-pick — výběr v deníku: přepínač bez rámečku, pod ním ALL RUNES se šipkou a křížek vybraného; rozbalí dlaždice Kolekce a pilulky (2026-12-28)
// VLASTNÍ .blik .ob — nota přehrávače: stav po ťuknutí a světlo, které její kresbu obtéká (owner 2027-01-01, hlášení c2eccded, W-52)
// VLASTNÍ .j-month — měsíc mezi linkami (2026-12-26)
// VLASTNÍ .j-row .j-pic .j-txt .j-head .j-line .j-mine .j-empty .j-none — záznam v seznamu: kámen nebo tvar výkladu, jméno, datum, věta; prázdný deník (2026-12-26)
// VLASTNÍ .j-top .j-name .j-runes .j-next — hlava otevřeného záznamu, řada kamenů výkladu, předchozí a další (2026-12-26)
// VLASTNÍ .j-ghost .j-veil — stíny starších čtení pod závojem Rune Seekera (2026-12-26)
// VLASTNÍ .vt-bezi .vt-hned — stavy hlavičky výkladu: drží nahoře, jen když hraje hlas; zvětšení po hlasu naráz, ať text neposkočí (2026-12-30, T-46)
// VLASTNÍ .toast-klik — modifikátor toastu: výzva k obnovení na novou verzi zůstane a dá se klepnout (2026-10-22, DECISIONS 2026-10-22 (8))
// VLASTNÍ .topbar-tuzka .tz-cara .tz-pero — tužka u jména v liště: jen při otevřené nabídce, „podepíše“ dvě písmena (owner 2026-10-28)
// VLASTNÍ .pocet-cteni .rozzar — počet čtení v kolečku za jménem; po dobití se rozzáří a doběhne (owner 2026-10-28, hlášení 85d5ea31)
// VLASTNÍ .myslenka-pero — pírko Huginna před myšlenkou na konci čtení a v deníku (owner 2026-10-30), jediná kresba myšlenky
// VLASTNÍ .kadidlo .kad-zhava .kad-dym .kad-d1 .kad-d2 .kad-d3 .kad-hori — kadidlo v záložce BEFORE WE BEGIN a jeho kouř (owner 2026-10-30), jediná ikona, která kouří
// VLASTNÍ .appka .jen-runar .ma-text .aa-ote — stavy na <body>: styly jen pro appku (soubor načítá i web), Rúnarova obrazovka, na obrazovce je text ke čtení, otevřené „Aa“ (2026-12-26)
// VLASTNÍ .nav .nav-rada .nav-sipka .nav-strana .nav-okno .nav-nab .nav-polozka .nav-pin — řádek se šipkou a nabídka obrazovek pod lištou, jediná navigace appky (owner 2026-12-26 „10. ano.“)
// VLASTNÍ .nav-ote .nav-pripnuto .nav-no-day .nav-tah .nav-vedle .nav-jede — stavy nabídky a rozjetého posunu do stran (runar-pohyb.js, 2026-12-26)
// VLASTNÍ .aa-btn .aa-okno .aa-pata — velikost a řádkování textu ke čtení (owner 2026-12-26: „bude potreba mit moznost volit velikost pisma“)
// VLASTNÍ .hloub — stav <nav>: člověk je hlouběji než na obrazovce samé, stojí tu ‹ BACK (2026-12-27)
// VLASTNÍ .coll-ote .coll-otazka — Kolekce: runa otevřená přes celou obrazovku telefonu; poslední odstavec textu runy je otázka (2026-12-27)
// VLASTNÍ .strana .strana-nazev .help-hero .help-rune .help-title .help-sub .help-section .help-section-label .help-block .help-block-title .help-block-body .contact-card .contact-card-lbl .contact-card-text — nápověda a zásady: lišta a text jako appka; do 2026-12-27 dvě kopie v těch stránkách
// VLASTNÍ .coll-dve — Kolekce od 1000 px: mřížka run vlevo, vysvětlení vpravo (owner 2026-12-26, W-12)
// VLASTNÍ .zdravi — po dobu pozdravu mu nápis RÚNAR v liště uvolní místo (2026-12-26)
// VLASTNÍ .vyz .vyz-ote .vyz-on .vyz-mer .vyz-slova .vyz-slovo .vyz-pod .vyz-misto — význam runy: scéna kolem kamenů, vystouplý kámen, slova vedle něj, jméno a místo pod výkladem (owner 2026-12-30, W-26)
// VLASTNÍ .lesk .runa-rada — světlo po kameni a řádek „Tap the rune…“, obojí jen do prvního ťuknutí (owner 2026-12-30, W-26)
// VLASTNÍ .runa-tema-m — runa jako téma s menším kamenem: čtení a záznam v deníku (2026-12-30)
// VLASTNÍ .odkud — řádek se šipkou pod textem životní runy: odkud runa je (2026-12-30, místo „?“ u nadpisu)
// VLASTNÍ .vybrano .lze-cist — stavy mřížky tahu, ne prvky: ztmavené kameny kolem vybraného a hlavní tlačítko u okraje (W-17, owner 2026-12-27)
// VLASTNÍ .vt-drzi — stav .vt-lepi: podklad jen, dokud je tvar výkladu přilepený (owner 2026-12-27)
// VLASTNÍ .tree-name-lore — čára nad sekcí jména, ať není součástí životní runy (W-18, owner 2026-12-27)
// VLASTNÍ .vt .vt-lepi .vt-hraje .vt-p .vt-p1 .vt-p2 .vt-p3 .vt-p4 .vt-p5 .vt-p6 .vt-p7 .vt-p8 .vt-p9 .vt-norns .vt-kriz .vt-horseshoe .vt-yggdrasil .vt-misto — tvar výkladu nad textem, za hlasu přilepený a zmenšený se svítícím kamenem a místem (varianta D, owner 2026-12-19, hlášení 7a9be37d); rozmístění jako sloty tahu, žádná komponenta tvar nenese
// VLASTNÍ .rod — runa dne (2026-11-15): jen rozvržení obalu pod nápisem RÚNAR a stavu v okně; uvnitř stávající komponenty
// VLASTNÍ .uvod .u-foto .u-jmeno .u-zbytek .u-runa .u-hned — úvodní obrazovka (owner T-17, T-22): třídy na <html>, jen pořadí, v jakém se appka odkryje
// VLASTNÍ .u-mluvi .u-slovo — věta, kterou Rúnar „říká“ po slovech; jen během úvodu, pak zmizí z DOM
// VLASTNÍ .coll-otisk .coll-let — otisky staré obrazovky a letící kámen Kolekce (2026-12-28, T-36): jen kresba během letu, pak zmizí z DOM
// VLASTNÍ .doma — kámen v mřížce krátce zasvítí po návratu z otevřené runy (tamtéž)
//
// PRAVIDLA, KTERÁ KONTROLA HLÍDÁ:
//   A) každá třída z tabulky v runar-reader.css existuje (soupis nehnije)
//   B) nová třída (mimo základ scripts/komponenty_zaklad.json z 2026-10-20) je v tabulce nebo VLASTNÍ s důvodem
//   C) zaoblení jen 0 nebo 50 % (kruh) — nic jiného v appce zaoblené není
//   D) barva natvrdo (#…) mimo :root jen ta, která tu byla 2026-10-20; nová = token v :root
//   E) nápis čekání t('reading_loading') v JS readeru jen v komponentě čekání (.whispers-loading-label, #reading-loading-txt);
//      jinde jen s výjimkou v CEKANI_VYJIMKY (soubor + kus řádku + důvod). Proč: komponentu, kterou soupis neměl, jsem 2026-11-15 nenašel
//      a nápis dal do .note — bez pulzu, mimo střed (hlášení 64005ae3). Neumí: jiné čekání bez tohoto nápisu.
// Co NEhlídá: velikosti písma a průhlednosti zlaté (25 variant, srovnání čeká — RUNAR_BACKLOG), inline styly v HTML a JS.
//
//   node scripts/verify_komponenty.js          kontrola
//   node scripts/verify_komponenty.js --test   samotest (podstrčené vady musí spadnout)
//   node scripts/verify_komponenty.js --zaklad vypíše dnešní třídy a barvy (jen při vědomé obnově základu)
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const CSS = path.join(ROOT, 'v2', 'runar-reader.css');
const ZAKLAD = path.join(__dirname, 'komponenty_zaklad.json');
const JS_READERU = ['runar-utils.js', 'runar-journal.js', 'runar-tree.js', 'runar-auth.js', 'runar-reading.js', 'runar-app.js',
  'runar-reporter.js', 'runar-rune-popup.js', 'runar-helper.js', 'runar-runa-dne.js', 'runar-pohyb.js', 'runar-svicka.js'];
const CEKANI_OK = /whispers-loading-label|[Rr]dLoadTxt|reading-loading-txt|ohlas\(t\(/;   // ohlas = čtečka obrazovky, na obrazovce nic není
// Pravidlo E — výjimky jen s důvodem ([soubor, kus řádku, důvod]). Prázdné od 2026-11-16: čekání stromu a rozboru jména sjednoceno
// (_cekaniHtml v runar-reading.js — jediné místo, které komponentu skládá v JS).
const CEKANI_VYJIMKY = [];
function zkontrolujCekani(soubory, vyjimky) {   // soubory: [[jméno, zdroj]]
  vyjimky = vyjimky || CEKANI_VYJIMKY;
  const vady = [];
  for (const [jm, src] of soubory) src.split(/\r?\n/).forEach((r, i) => {
    if (!/t\(\s*['"]reading_loading['"]\s*\)/.test(r) || /^\s*\/\//.test(r)) return;
    if (CEKANI_OK.test(r)) return;
    if (vyjimky.some(([f, kus]) => f === jm && r.includes(kus))) return;
    vady.push('E) ' + jm + ':' + (i + 1) + ' nápis čekání mimo komponentu čekání — použij .whispers-loading-inner/-star/-label (+ .reading-loading-motto): '
      + r.trim().slice(0, 100));
  });
  return vady;
}

function soupis() {
  const radky = [];
  for (const l of fs.readFileSync(__filename, 'utf8').split(/\r?\n/)) {   // \r: v kopii s CRLF se řádek VLASTNÍ nepoznal a push spadl, doma prošel (2026-12-27)
    if (/^\s*\/\//.test(l)) radky.push(l); else if (radky.length) break; }
  const komp = new Set(), vlastni = new Map();
  let vTabulce = false;
  for (const l of radky) {
    if (/KOMPONENTA\s+TŘÍDY/.test(l)) { vTabulce = true; continue; }
    if (/PRAVIDLA, KTERÁ KONTROLA HLÍDÁ/.test(l)) vTabulce = false;
    const v = l.match(/VLASTNÍ\s+\.([\w-]+)\s+—\s*(.*)$/);
    if (v) { vlastni.set(v[1], v[2].trim()); continue; }
    if (vTabulce) for (const m of l.replace(/^\s*\/\//, '').matchAll(/\.([a-zA-Z_][\w-]*)/g)) if (!/^js$/.test(m[1])) komp.add(m[1]);
  }
  return { komp, vlastni };
}

function rozeber(css) {
  const bez = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const tridy = new Set();
  for (const m of bez.matchAll(/([^{}]+)\{/g)) {
    if (/^\s*@/.test(m[1])) continue;
    for (const c of m[1].matchAll(/\.([a-zA-Z_][\w-]*)/g)) if (!/^\d/.test(c[1])) tridy.add(c[1]);
  }
  const root = (bez.match(/:root\s*\{[^}]*\}/) || [''])[0];
  const mimo = bez.replace(root, '');
  const barvy = new Set();
  for (const m of mimo.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) barvy.add(m[0].toLowerCase());
  const zaobleni = [];
  bez.split('\n').forEach((l, i) => {
    for (const m of l.matchAll(/border-radius\s*:\s*([^;}]+)/g)) {
      const v = m[1].trim();
      if (!/^(0|0px|50%)$/.test(v)) zaobleni.push('ř. ' + (i + 1) + ': border-radius:' + v);
    }
  });
  return { tridy, barvy, zaobleni };
}

function zkontroluj(css, zaklad, sp) {
  const { tridy, barvy, zaobleni } = rozeber(css);
  const vady = [];
  for (const k of sp.komp) if (!tridy.has(k)) vady.push('A) třída ze soupisu v CSS není: .' + k + ' — oprav soupis v hlavičce verify_komponenty.js');
  for (const [k, d] of sp.vlastni) if (!d) vady.push('B) VLASTNÍ .' + k + ' bez důvodu');
  const zt = new Set(zaklad.tridy);
  for (const t of tridy) if (!zt.has(t) && !sp.komp.has(t) && !sp.vlastni.has(t))
    vady.push('B) nová třída .' + t + ' nepoužívá komponentu ze soupisu — použij komponentu, nebo ji zapiš jako „VLASTNÍ .' + t + ' — důvod“');
  for (const z of zaobleni) vady.push('C) zaoblení ' + z + ' — v appce jen 0 nebo kruh (50 %)');
  const zb = new Set(zaklad.barvy);
  for (const b of barvy) if (!zb.has(b)) vady.push('D) nová barva natvrdo ' + b + ' mimo :root — přidej token do :root (nebo použij existující)');
  return { vady, tridy, barvy };
}

const args = process.argv.slice(2);
const sp = soupis();

if (args.includes('--zaklad')) {
  const { tridy, barvy } = rozeber(fs.readFileSync(CSS, 'utf8'));
  process.stdout.write(JSON.stringify({ _proc: 'Základ pro smoke ㊋ (verify_komponenty.js): třídy a barvy natvrdo v runar-reader.css ke dni vzniku kontroly (2026-10-20). Nová třída nebo barva mimo tenhle seznam musí jít přes soupis komponent / token. Obnovuje se jen vědomě (--zaklad).', tridy: [...tridy].sort(), barvy: [...barvy].sort() }, null, 1) + '\n');
  process.exit(0);
}

if (args.includes('--test')) {
  const zaklad = { tridy: ['a', 'b'], barvy: ['#000'] };
  const s = { komp: new Set(['a']), vlastni: new Map([['v', 'důvod']]) };
  const pripady = [
    ['čisté', '.a{color:#000}.b{border-radius:0}', 0],
    ['nová třída bez soupisu', '.a{}.b{}.nova{}', 1],
    ['VLASTNÍ s důvodem projde', '.a{}.b{}.v{}', 0],
    ['zaoblení 6px', '.a{border-radius:6px}', 1],
    ['kruh projde', '.a{border-radius:50%}', 0],
    ['nová barva mimo :root', ':root{--x:#123456}.a{color:#abcdef}', 1],
    ['barva v :root projde', ':root{--x:#123456}.a{color:var(--x)}', 0],
    ['třída ze soupisu chybí', '.b{}', 1],
    ['třída jen v komentáři se nepočítá', '/* .nova{} */.a{}', 0],
  ];
  let zle = 0;
  const cekani = [
    ['nápis čekání v .note', "stav.innerHTML = '<p class=\"note\">' + escapeHtml(t('reading_loading')) + '</p>';", 1],
    ['nápis v komponentě projde', "+ '<div class=\"whispers-loading-label\">' + escapeHtml(t('reading_loading')) + '</div>'", 0],
    ['čtení (#reading-loading-txt) projde', "if (rdLoadTxt) rdLoadTxt.textContent = t('reading_loading');", 0],
    ['výjimka jen ve svém souboru', "var _tlt = document.getElementById('tree-loading-text'); _tlt.textContent = t('reading_loading');", 1, 'runar-app.js'],
    ['výjimka stromu projde', "var _tlt = document.getElementById('tree-loading-text'); _tlt.textContent = t('reading_loading');", 0, 'runar-tree.js'],
  ];
  for (const [jm, radek, ocek, soubor] of cekani) {
    const n = zkontrolujCekani([[soubor || 'runar-runa-dne.js', radek]], [['runar-tree.js', "getElementById('tree-loading-text')", 'test']]).length;
    if (ocek ? n === 0 : n > 0) { zle++; console.log('FAIL  samotest E „' + jm + '“: ' + n + ' vad'); }
  }
  for (const [jm, css, ocek] of pripady) {
    const n = zkontroluj(css, zaklad, s).vady.length;
    const ok = ocek ? n > 0 : n === 0;
    if (!ok) { zle++; console.log('FAIL  samotest „' + jm + '“: ' + n + ' vad'); }
  }
  if (zle) process.exit(1);
  console.log('OK    samotest soupisu komponent: ' + (pripady.length + cekani.length) + ' případů');
  process.exit(0);
}

if (!fs.existsSync(ZAKLAD)) { console.log('FAIL  chybí ' + path.relative(ROOT, ZAKLAD)); process.exit(1); }
const zaklad = JSON.parse(fs.readFileSync(ZAKLAD, 'utf8'));
const { vady, tridy } = zkontroluj(fs.readFileSync(CSS, 'utf8'), zaklad, sp);
vady.push(...zkontrolujCekani(JS_READERU.map((f) => [f, fs.readFileSync(path.join(ROOT, 'v2', f), 'utf8')])));
if (vady.length) {
  for (const v of vady) console.log('FAIL  v2/' + (/^E\) (\S+) /.test(v) ? v.slice(3) : 'runar-reader.css: ' + v));   // cesta první: podle ní rychlá kontrola pozná, čí commit zastavit (2026-12-31)
  console.log('FAIL  soupis komponent: ' + vady.length + ' vad v v2/runar-reader.css (soupis: hlavička scripts/verify_komponenty.js)');
  process.exit(1);
}
console.log('OK    soupis komponent: ' + sp.komp.size + ' tříd ze soupisu v CSS existuje, ' + tridy.size + ' tříd v CSS bez nové mimo soupis, zaoblení 0/kruh, barvy natvrdo jen ze základu');
