// ㉨ MOST A PER-CTENI LOSY: co rozhoduje o konci, a da se to precist zpetne
//
// PROC: od v4.36 uz konec neni cisty los. TVAR urcuje rejstrik (SEEK_SHAPE), CIL oblast
// (podoba oblasti z AREA_FACES -> {L}; do 2026-09-25 BRIDGE_AREAS), a tezkost jen to, ze se sahne do druheho poolu. Tri veci se tu
// rozbiji tise:
//  (1) nekdo prehodi AREAS nebo SEEKS v configu a INDEXOVANE mapy zustanou — cil i tvar
//      pak patri jine oblasti/rejstriku, a v textu to nikdo nepozna,
//  (2) jedna varianta prestane padat (preklep, filtr navic) — vystup je jen chudsi,
//  (3) `_promptDraws` prestane tvar poznavat, protoze {L} se nahrazuje az za behu — pak se
//      ztrati zapis losu a kazde dalsi mereni ma nezaznamenany confounder (presne to se
//      stalo losu DELKY: zapisoval se az od 2026-09-20).
//
// GOLDEN TOHLE NEPOKRYJE: jeho sandbox ma Math.random = 0.5, takze z kazdeho poolu vidi
// JEDNU polozku (doloženo 2026-09-20 — zmenu rozpoctu delky ani jmena neukazal).
//
// CO SE TU TVRDI (protlaceno pres produkcni funkce, ne tvarem kodu — §19):
//  · rejstrik dava DETERMINISTICKY tvar (Clarity veta · Confirmation dve moznosti · Reflection otazka),
//  · „Insight into Challenge" bere tezke zneni i u LEHKE runy; tezka runa vynuti tezke zneni,
//    ale tvar rejstriku NEMENI,
//  · bez rejstriku (i u „General Guidance") padnou VSECHNY tvary poolu (od 2026-09-26 ctyri, + napeti),
//  · kazdy tvar kazdeho poolu `_promptDraws` pozna pod SVYM indexem (napeti a dve moznosti v IS zacinaji stejne),
//  · kazda z osmi oblasti da svuj cil a bez oblasti zustane obecny,
//  · kazdy esencni ram, rozpocet delky i umisteni jmena padne,
//  · `_promptDraws` pozna tvar i s vlozenou frazi oblasti (ending · essence · len · name),
//  · kazda PODOBA oblasti dosedne do radku oblasti i mostu, v jednom cteni stejna, a zapise se (od 2026-09-25).
//
//   node scripts/verify_ending_angle.js
'use strict';
const fs = require('fs'), vm = require('vm');
const D = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S;
S.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
S.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js'])
  vm.runInContext(fs.readFileSync(D + f, 'utf8') + '\n;\n', S);

let fail = 0;
const rekni = (ok, popis) => { if (ok) console.log('  ✓ ' + popis); else { fail++; console.log('  ✗ ' + popis); } };

const es = vm.runInContext('_endingShape', S);
const draws = vm.runInContext('_promptDraws', S);
const A = { en: vm.runInContext('READING_ANGLES', S), is: vm.runInContext('READING_ANGLES_IS', S) };
const O = { en: vm.runInContext('ENDING_OPEN', S), is: vm.runInContext('ENDING_OPEN_IS', S) };
const lehka = { n: 'Raidho' }, tezka = { n: 'Isa' };
const H = { en: vm.runInContext('ENDING_HEAVY', S), is: vm.runInContext('ENDING_HEAVY_IS', S) };
const AR = vm.runInContext('AREAS', S);
const SK = vm.runInContext('SEEKS', S);
const tvrdy = (t) => /without comfort|no comfort|nothing softened|umbúðalaust|engin huggun/.test(t);
// tvar podle prvnich slov — stejny rozliseni jako pouziva clovek, ne index do pole
const tvar = (t, L) => {
  const q = L === 'is' ? 'einni spurningu' : 'one question';
  const dve = L === 'is' ? 'nefnir tvennt' : 'two things';
  const nap = L === 'is' ? 'bæði í senn' : 'at the same time';   // napeti (2026-09-26) — obsahuje i „dve“, proto napred
  const nav = L === 'is' ? 'spurning hans birtist aftur' : 'their question is seen again';   // navrat k otazce (2026-09-26)
  if (t.indexOf(nav) !== -1) return 'navrat';
  return t.indexOf(q) !== -1 ? 'otazka' : (t.indexOf(nap) !== -1 ? 'napeti' : (t.indexOf(dve) !== -1 ? 'dve' : 'veta'));
};

for (const L of ['en', 'is']) {
  const oblast = AR[L][0];
  // (1) rejstrik = deterministicky tvar
  const ocekavane = L === 'is'
    ? [['Skýrleiki', 'veta'], ['Staðfesting', 'dve'], ['Hugleiðing', 'otazka']]
    : [['Clarity', 'veta'], ['Confirmation', 'dve'], ['Reflection', 'otazka']];
  for (const [rejstrik, chtene] of ocekavane) {
    const videno = new Set();
    for (let i = 0; i < 300; i++) videno.add(tvar(es(lehka, L, rejstrik, oblast), L));
    rekni(videno.size === 1 && videno.has(chtene),
      L + '  rejstrik „' + rejstrik + '" dava vzdy tvar ' + chtene + ' (300 losu, videno ' + [...videno].join('/') + ')');
  }

  // (2) tezkost: „Insight into Challenge" i u LEHKE runy · tezka runa vynuti, tvar nemeni
  const vhled = L === 'is' ? 'Innsýn í áskorun' : 'Insight into Challenge';
  rekni(tvrdy(es(lehka, L, vhled, oblast)), L + '  vhled do tezkosti: tezke zneni i u lehke runy');
  rekni(!tvrdy(es(lehka, L, ocekavane[0][0], oblast)), L + '  lehka runa + jiny rejstrik: zneni zustava normalni');
  const potvrzeni = ocekavane[1][0];
  const tt = es(tezka, L, potvrzeni, oblast);
  rekni(tvrdy(tt) && tvar(tt, L) === 'dve', L + '  tezka runa: tezke zneni, ale TVAR rejstriku nemeni');

  // (3) bez rejstriku i u „General Guidance" padnou vsechny tvary poolu
  for (const rej of [undefined, SK[L][0]]) {
    const videno = new Set();
    for (let i = 0; i < 2000; i++) videno.add(tvar(es(lehka, L, rej, oblast), L));
    rekni(videno.size === O[L].length - 1 && videno.has('napeti') && !videno.has('navrat'), L + '  bez urceni (' + (rej || 'nezadano') + '), bez otazky: padne ' + (O[L].length - 1) + ' tvaru vc. napeti, NIKDY navrat (videno ' + [...videno].join('/') + ')');
    // s vlastni otazkou tazatele (hasQ) padne i navrat k otazce — a jen tehdy
    const sQ = new Set();
    for (let i = 0; i < 2000; i++) sQ.add(tvar(es(lehka, L, rej, oblast, undefined, true), L));
    rekni(sQ.size === O[L].length && sQ.has('navrat'), L + '  bez urceni (' + (rej || 'nezadano') + '), s otazkou: vsech ' + O[L].length + ' tvaru vc. navratu (videno ' + [...sQ].join('/') + ')');
  }
  // pevne tvary rejstriku se s otazkou NEMENI (owner: „pridat vic moznosti, ne vymenit“)
  for (const [rejstrik, chtene] of ocekavane) {
    const v2 = new Set();
    for (let i = 0; i < 300; i++) v2.add(tvar(es(lehka, L, rejstrik, oblast, undefined, true), L));
    rekni(v2.size === 1 && v2.has(chtene), L + '  rejstrik „' + rejstrik + '" s otazkou dava dal ' + chtene);
  }
  // (3b) kazdy tvar obou poolu pozna `_promptDraws` pod SVYM indexem — v IS zacinaji dve moznosti [1] a napeti [3]
  //      stejne („nefnir tvennt sem þetta gæti verið“), rozlisi je az cast za {L}; zamena by tise zkreslila kazde mereni konce.
  {
    let zle = 0;
    for (const [pool, zn] of [[O[L], 'open'], [H[L], 'heavy']]) pool.forEach((t, i) => {
      const d = draws('X' + String.fromCharCode(10) + t.split('{L}').join(AR[L][2]) + String.fromCharCode(10) + 'Y', L);
      if (!d || d.ending !== zn + i) { zle++; console.log('    ' + zn + '[' + i + '] -> ' + (d && d.ending)); }
    });
    rekni(zle === 0, L + '  _promptDraws pozna kazdy tvar pod svym indexem (' + (O[L].length + H[L].length) + ')');
  }

  // (4) kazda oblast da SVUJ cil; bez oblasti obecny
  const cile = new Set();
  for (const a of AR[L]) cile.add(es(lehka, L, ocekavane[0][0], a));
  rekni(cile.size === AR[L].length, L + '  ' + AR[L].length + ' oblasti = ' + cile.size + ' ruznych cilu mostu');
  const obecny = L === 'is' ? 'í lífi leitandans' : "in the seeker's life";
  rekni(es(lehka, L, ocekavane[0][0], '').indexOf(obecny) !== -1, L + '  bez oblasti zustava obecny cil');

  // (5) tezka runa sahne VZDY do tezkeho poolu (kazdy jeho tvar je tvrdy)
  rekni(H[L].every(t => tvrdy(t)), L + '  tezky pool: vsechna zneni jsou bez utechy (' + H[L].length + ')');

  // (6) _promptDraws pozna tvar i s vlozenou frazi oblasti
  let spatne = 0;
  for (const rej of [ocekavane[0][0], ocekavane[1][0], ocekavane[2][0], vhled]) {
    for (const a of [AR[L][0], AR[L][4], '']) {
      for (const r of [lehka, tezka]) {
        const t = es(r, L, rej, a);
        const d = draws('X' + String.fromCharCode(10) + t + String.fromCharCode(10) + 'Y', L);
        if (!d || typeof d.ending !== 'string') { spatne++; console.log('    nepoznan: ' + rej + ' / ' + (a || 'bez oblasti') + ' / ' + r.n); }
      }
    }
  }
  rekni(spatne === 0, L + '  _promptDraws pozna tvar i s vlozenou frazi (24 kombinaci)');

  // (7) ESENCNI RAM + ROZPOCET DELKY: kazda polozka poolu padne a je zpetne poznana
  // 2026-10-09: výchozí READ_ENGINE je 'sol' (všichni, DECISIONS 2026-10-09 (13)). Tenhle řádek hlídá pool OPUSU (u EN jiný
  // než u solu), proto engine nastaví výslovně. Do 2026-10-08 se spoléhal na výchozí 'opus' a po přepnutí viděl 12 rámců
  // solu místo 2 rámců Opusu. Pool solu hlídá blok níž (nastavuje si 'sol' sám).
  vm.runInContext('READ_ENGINE = "opus";', S);
  var dalsi = [
    { jm: 'esencni ram', fn: vm.runInContext('_essenceFrame', S), pool: vm.runInContext(L === 'is' ? 'ESSENCE_FRAMES_IS' : 'ESSENCE_FRAMES', S), klic: 'essence' },
    { jm: 'rozpocet delky', fn: vm.runInContext('_lengthBudget', S), pool: vm.runInContext(L === 'is' ? 'LENGTH_BUDGETS_IS' : 'LENGTH_BUDGETS', S), klic: 'len' },
  ];
  for (const d of dalsi) {
    const videno = new Set();
    for (let i = 0; i < 2000; i++) videno.add(d.fn(L));
    // 2026-10-06: i to, že padají VARIANTY TÉHOŽ POOLU — samotný počet prošel, když sol dostal rámce Opusu (mutace).
    rekni(videno.size === d.pool.length && [...videno].every((x) => d.pool.indexOf(x) !== -1),
      L + '  ' + d.jm + ': vsech ' + d.pool.length + ' variant padlo (videno ' + videno.size + ')');
    let chyb = 0;
    d.pool.forEach((t2, i) => {
      const dr = draws('X' + String.fromCharCode(10) + t2 + String.fromCharCode(10) + 'Y', L);
      if (!dr || dr[d.klic] !== i) { chyb++; console.log('    ' + d.jm + '[' + i + '] -> ' + (dr && dr[d.klic])); }
    });
    rekni(chyb === 0, L + '  ' + d.jm + ': _promptDraws pozna vsechny (' + d.pool.length + ')');
  }
  if (L !== 'is') {
    // v5.01: rámce pro sol jsou šablony „{R} {V}“ (sloveso z korpusu, ESSENCE_VERBS_SOL). Každá kombinace rámec × sloveso musí padnout,
    // nesmí padnout nic jiného, _promptDraws pozná rámec i sloveso a Opus nikdy nedostane rámec pro sol (a naopak).
    const solR = vm.runInContext('ESSENCE_FRAMES_SOL', S), slov = vm.runInContext('ESSENCE_VERBS_SOL', S), op = vm.runInContext('ESSENCE_FRAMES', S);
    const runa = { n: 'Fehu' }, ef = vm.runInContext('_essenceFrame', S);
    const ocek = new Map();
    solR.forEach((t, i) => slov.forEach((v, k) => ocek.set(t.replace('{R}', runa.n).replace('{V}', v), [i, k])));
    vm.runInContext('READ_ENGINE = "sol";', S);
    const videno = new Set();
    for (let i = 0; i < 3000; i++) videno.add(ef(L, runa));
    rekni(videno.size === ocek.size && [...videno].every((x) => ocek.has(x)),
      L + '  esencni ram (sol): vsech ' + ocek.size + ' kombinaci ramec × sloveso padlo a nic jineho (videno ' + videno.size + ')');
    let chyb = 0;
    for (const [t, [i, k]] of ocek) {
      const dr = draws('X' + String.fromCharCode(10) + t + String.fromCharCode(10) + 'Y', L);
      if (!dr || dr.essence !== i || dr.verb !== k) { chyb++; console.log('    sol ' + i + '/' + k + ' -> ' + (dr && dr.essence) + '/' + (dr && dr.verb)); }
    }
    rekni(chyb === 0, L + '  esencni ram (sol): _promptDraws pozna ramec i sloveso (' + ocek.size + ')');
    let cizi = 0;
    for (let i = 0; i < 400; i++) { if (op.indexOf(ef(L, runa)) !== -1) cizi++; }
    vm.runInContext('READ_ENGINE = "opus";', S);
    for (let i = 0; i < 400; i++) { if (ocek.has(ef(L, runa))) cizi++; }
    rekni(cizi === 0, L + '  esencni ram: Opus nikdy rámec pro sol, sol nikdy rámec pro Opus (' + cizi + ')');
  }

  // (8) UMISTENI JMENA: kazda varianta padne; varianta „vubec" je POSLEDNI a zamerne vetsinova
  {
    const np = vm.runInContext('_namePlacement', S);
    const poolN = vm.runInContext(L === 'is' ? 'NAME_PLACEMENTS_IS' : 'NAME_PLACEMENTS', S);
    const videno = new Set();
    for (let i = 0; i < 4000; i++) videno.add(np('Anna', L));
    rekni(videno.size === poolN.length, L + '  umisteni jmena: vsech ' + poolN.length + ' variant padlo');
    rekni(np(L === 'is' ? 'þú' : 'you', L) === '' && np('', L) === '', L + '  bez jmena zadny pokyn o jmene (§12 fallback)');
  }
}

// (9) PODOBY OBLASTÍ (2026-09-25): každá podoba × jazyk padne a nese se do řádku oblasti i do mostu; v jednom čtení je
//     podoba v obou STEJNÁ (jeden los) a `_promptDraws` ji pozná. Protlačeno celým single builderem (character.js),
//     proto vlastní sandbox — ten výš character.js nenačítá.
{
  const T = { console: { log() {}, warn() {}, error() {} } };
  T.window = T; T.globalThis = T;
  T.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
  T.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
  vm.createContext(T);
  vm.runInContext(['runar-config.js', 'runar-runes.js', 'runar-translations.js', 'runar-utils.js', 'runar-character.js']
    .map((f) => fs.readFileSync(D + f, 'utf8')).join('\n;\n') + '\n;var lang = "en";', T);
  const FACES = vm.runInContext('AREA_FACES', T), AREAS2 = vm.runInContext('AREAS', T), RUNES2 = vm.runInContext('RUNES', T);
  const dom = vm.runInContext('_domainContext', T), most = vm.runInContext('_bridgeTarget', T);
  const bld = vm.runInContext('buildReadingPrompt', T), drw = vm.runInContext('_promptDraws', T);
  rekni(FACES.length === AREAS2.en.length, '     podoby: ' + FACES.length + ' oblastí = ' + AREAS2.en.length + ' v AREAS');
  for (const L of ['en', 'is']) {
    vm.runInContext('lang = "' + L + '";', T);   // rn()/rk() čtou globální jazyk jako v appce
    let spatne = 0, podob = 0;
    AREAS2[L].forEach((a, i) => FACES[i].forEach((f, k) => {
      podob++;
      const d = dom(a, L, k), m = most(a, L, k), land = f[L][0], cil = f[L][1];
      if (d.split((L === 'is' ? 'lenda á ' : 'land on ') + land + '.').length !== 2 || d.indexOf('{F}') !== -1 || m !== cil) {
        spatne++; console.log('    podoba ' + L + ' ' + i + '.' + k + ' nesedí');
      }
    }));
    rekni(spatne === 0, L + '  podoby oblastí: všech ' + podob + ' dosedne do řádku oblasti i mostu');
    // (10) NÁVRAT K OTÁZCE přes CELÝ builder (2026-09-26): s vlastní otázkou tazatele ho single builder v losu dá, bez ní nikdy.
    //      Kontrola výš volá _endingShape přímo — díra v produkčním volání (hasQ nepředané) by jí prošla, tahle ne.
    {
      const nav = L === 'is' ? 'spurning hans birtist aftur' : 'their question is seen again';
      let sQ = 0, bezQ = 0;
      for (let n = 0; n < 400; n++) {
        const r = RUNES2[n % RUNES2.length];
        if (bld({ name: 'Anna', area: '', seeking: '', question: 'Should I go?', intention: '' }, r, L, []).indexOf(nav) !== -1) sQ++;
        if (bld({ name: 'Anna', area: '', seeking: '', question: '', intention: '' }, r, L, []).indexOf(nav) !== -1) bezQ++;
      }
      rekni(sQ > 0 && bezQ === 0, L + '  builder: návrat k otázce s otázkou ' + sQ + '/400, bez otázky ' + bezQ + '/400');
    }
    // štítek v DRUHÉM jazyce (DB má IS čtení s EN štítkem) dá tutéž oblast
    const cizi = AREAS2[L === 'is' ? 'en' : 'is'][2];
    rekni(most(cizi, L, 0) === FACES[2][0][L][1], L + '  štítek oblasti v druhém jazyce dá tentýž cíl mostu');
    // celý builder: jeden los pro obojí + zápis do draws; všechny podoby padnou
    let nesoulad = 0, bezZapisu = 0, sPlanem = 0; const videno = FACES.map(() => new Set());
    for (let n = 0; n < 1200; n++) {
      const i = n % FACES.length;
      const p = bld({ name: 'Anna', area: AREAS2[L][i], seeking: '', question: '', intention: '' }, RUNES2[n % RUNES2.length], L, []);
      const dr = drw(p, L);
      // 2026-12-23 (v5.60, H238): stálé čtení (jen EN Kenaz) je hotový text — řádek oblasti ani most v zadání nejsou, záměrně.
      if (dr && dr.vety && L === 'en') { sPlanem++; continue; }
      const k = dr ? dr.area_face : undefined;
      if (typeof k !== 'number') { bezZapisu++; continue; }
      videno[i].add(k);
      if (p.indexOf(FACES[i][k][L][1]) === -1) nesoulad++;
    }
    rekni(bezZapisu === 0, L + '  _promptDraws zapíše podobu u každého čtení s oblastí (1200 promptů)');
    rekni(nesoulad === 0 && sPlanem < 1200 / 4, L + '  řádek oblasti a most mají v jednom čtení TUTÉŽ podobu' + (sPlanem ? ' (' + sPlanem + ' stálých čtení bez oblasti a mostu — záměr)' : ''));
    rekni(videno.every((st, i) => st.size === FACES[i].length), L + '  všechny podoby padají (' + videno.map((st) => st.size).join('/') + ')');
    const bez = drw(bld({ name: 'Anna', area: '', seeking: '', question: '', intention: '' }, RUNES2[3], L, []), L);
    rekni(bez && bez.area_face === undefined, L + '  bez oblasti se podoba nezapisuje');
  }
}

console.log('');
if (fail) { console.log('FAIL — ' + fail + ' kontrol mostu/losu neproslo.'); process.exit(1); }
console.log('OK    most: rejstrik dava tvar, oblast cil, tezkost jen pool — a vse se pozna zpetne.');
