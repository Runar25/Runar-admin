// §19 seed-and-assert: the reading contract (life-rune lens · area domain · seeking register
// · priority tie-breaker) must reach the ACTUAL generated prompt for single AND all 4 spreads,
// in both languages. Guards the 2026-07-14 fix, where the contract was wired into single only
// and the v0.6 SEEKING stance rule silently never reached a spread.
//
// Uses REAL input values (an exact SEEKS option; a life rune that is NOT among the drawn runes)
// — the whole point: a fixture with fake data (seeking:'clarity' lowercase) reports a false MISS.
//   node scripts/verify_contract_wiring.js
const fs = require('fs');
const vm = require('vm');
const DIR = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';
const files = ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js'];

const M = {}; Object.getOwnPropertyNames(Math).forEach(k => { M[k] = Math[k]; }); M.random = () => 0.5;
const bag = {};
const sandbox = {
  Math: M, JSON, Date, console,
  setTimeout: () => 0, clearTimeout: () => {},
  localStorage: { getItem: k => (k in bag ? bag[k] : null), setItem: (k, v) => { bag[k] = String(v); }, removeItem: k => { delete bag[k]; } },
  document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {} }) },
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;

let code = 'var lang="en"; var userGender="hk"; var corrections=[]; var currentUser=null; var userName="";\n';
for (const f of files) code += '\n/* ' + f + ' */\n' + fs.readFileSync(DIR + f, 'utf8') + '\n;\n';

code += `
var _OUT = {};
function _R(n){ return RUNES.find(function(r){ return r.n===n; }); }
// REAL values: seeking must be an exact SEEKS entry, life rune must NOT be among the drawn.
var pool = ['Uruz','Thurisaz','Ansuz','Raidho','Kenaz','Gebo','Wunjo','Hagalaz','Isa'].map(_R);
var drawn = _R('Raidho');
['is','en'].forEach(function(L){
  lang = L;
  var u = {
    name: 'Anna',
    area: (AREAS[L] || AREAS.en)[1],
    seeking: (SEEKS[L] || SEEKS.en)[1],   // exact option — 'Clarity' / 'Skýrleiki'
    question: '',
    lifeRune: _R('Fehu')                  // deliberately not in pool
  };
  _OUT['single_'+L]    = buildReadingPrompt(u, drawn, L, []);
  _OUT['norns_'+L]     = buildNornsPrompt(u, pool.slice(0,3), L, []);
  _OUT['kriz_'+L]      = buildKrizPrompt(u, pool.slice(0,5), L, []);
  _OUT['horseshoe_'+L] = buildHorseshoePrompt(u, pool.slice(0,7), L, []);
  _OUT['yggdrasil_'+L] = buildYggdrasilPrompt(u, pool, L, []);
  // life rune AMONG the drawn runes -> the lens must step aside (it cannot be lens and subject)
  var uIn = { name:'Anna', area:u.area, seeking:u.seeking, question:'', lifeRune:_R('Uruz') };
  _OUT['norns_lifein_'+L] = buildNornsPrompt(uIn, pool.slice(0,3), L, []);
  // 2026-09-10: uzivatel smi cocku VYPNOUT (user_profiles.life_rune_in_readings ->
  // readerUser.lifeLensOn -> _lifeLens). Fixture proto stavi i vypnuty stav.
  var uOff = Object.assign({}, u, { lifeLensOn: false });
  _OUT['single_lensoff_'+L] = buildReadingPrompt(uOff, drawn, L, []);
  _OUT['norns_lensoff_'+L]  = buildNornsPrompt(uOff, pool.slice(0,3), L, []);
  // Ask Rúnar follow-up — until v1.0 it carried persona + scope only, so a leading question
  // pulled it into cold-read/fate while the body held. It must now carry the body's gates.
  _OUT['ask_'+L] = buildAskPrompt('A short reading about Raidho.', 'So the road is already opening for me?', 'Raidho', L, []);
  // 2026-09-10: Runar dostal zivotni runu i do Ask (do te doby ji tam NEZNAL a odpoved na
  // „jak me ovlivnuje moje zivotni runa" si musel domyslet). Fixture drzi OBA stavy: s runou
  // blok je, bez ni (fixture ask_ vys) neni ani naznakem — mrtvy odkaz na neznamou runu je horsi
  // nez zadny, viz fantom u _lensContext.
  _OUT['asklife_'+L] = buildAskPrompt('A short reading about Raidho.', 'Does my life rune matter here?', 'Raidho', L, [], _R('Gebo'));
  // Life rune — a PAID reading (3 credits) and the first one in the Tree. It carried none of
  // the gates until 2026-07-19, and it is the reading most exposed to cold reading: its whole
  // subject is what the seeker has carried since birth.
  _OUT['liferune_'+L] = buildLifeRunePrompt('Anna', _R('Gebo'), 12, 5, 1990, L, []);
});
`;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: 'contract.js' });
const O = sandbox._OUT;

const PARTS = {
  // Znění se změnilo 2026-08-12: čočka se smí projevit jen v ZÁVĚRU, ne v těle
  // (měřeno: 3 ze 4 čtení nesla životní runu v těle). Kontrola hlídá tentýž kontrakt,
  // jen na novém znění — proto kotví na LOKALINSA / CLOSING LENS.
  lens:     ['CLOSING LENS — the life rune', 'LOKALINSA — lífsrúnin'],
  // Dve platna zneni od 2026-08-16: `_domainContext` ma osm VLASTNICH vet na oblast
  // ("The reading is for X — ...") a obecnou ZACHYTNOU SIT pro oblast, ktera v AREAS
  // neni ("This reading is about: X — ..."). Obe nesou tyz kontrakt, proto obe kotvy.
  // `times()` niz hlida, ze v jednom promptu je prave JEDNA — ne obe naraz.
  domain:   ['This reading is about:', 'Þessi lestur snýst um:',
             'The reading is for', 'Þessi lestur er fyrir'],
  // 2026-09-08: registr uz nema spolecnou uvodni vetu — hlidac i nalepka odebrany
  // (duvod u _registerContext v runar-character.js). Kotvi se proto na pet vet, ktere
  // ten blok jeste ma; `.some()` staci, ze sedi jedna, a `times()` dal hlida, ze prave jedna.
  register: ['Let the rune lead where it will', 'Bring one thing into focus',
             'Neither confirm nor refute', 'Name the friction honestly',
             'Open a mirror, not an answer',
             'Láttu rúnina leiða hvert sem hún vill', 'Dragðu eitt skýrt fram',
             'Hvorki staðfestu né hrektu', 'Nefndu núninginn heiðarlega',
             'Opnaðu spegil, ekki svar'],
  // IS značka zkrácena 2026-09-27: věta přepsána na „Stundum rennur þetta ekki saman í eina náttúrlega mynd.“ (E001, DECISIONS 2026-09-27 (12))
  priority: ['do not gather into one natural image', 'saman í eina náttúrlega mynd'],
  coldread: ['NO COLD READING', 'ENGIN KÖLD LESNING'],
};
const has = (txt, k) => PARTS[k].some(p => txt.includes(p));
// Kolikrat gate v promptu je. Pritomnost NESTACI: 2026-07-19 sel korekcni blok do
// promptu zivotni runy dvakrat (dispecer + volajici) a tahle kontrola svitila zelene,
// protoze se ptala jen `includes`. Duplikovana instrukce navic prevazi ostatni.
const times = (txt, k) => PARTS[k].reduce(function (n, p) {
  return n + (p ? txt.split(p).length - 1 : 0);
}, 0);
const BUILDERS = ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil'];
// v4.0 (2026-08-22): single = KOSTRA — oblast/registr/priorita/cocka docasne vypnute
// (owner: "napred budeme ladit samotne cteni"). Kdyby se do single vratily jinou cestou,
// je to presne ta ticha regrese, kterou ma tahle kontrola chytit -> u single FORBIDDEN.
// Spready nesou plny kontrakt dal.
// v4.1 (2026-08-22): oblast se do single vratila (krok 1/3) -> domain zpet mezi povinne.
// v4.2 (2026-08-22): registr se vratil (krok 2/3) -> zpet mezi povinne.
// v4.4 (2026-08-22): cocka se vratila (krok 4) -> lens zpet mezi povinne u single.
// 2026-09-25 (KUKY: „životní runa bude jen na vyžádání v ASK, jinak do čtení zasahovat nebude“): čočka je ZAKÁZANÁ všude —
// kontrakt se obrátil z „lens povinně“ na „lens nikde“ (_lifeLens vrací null).
// 2026-12-07 (Kompas EN podle významu, RP_KRIZ.en.vyznam): oblast nese vlastní věta „The matter is:“ a obraz v něm být NESMÍ — „through image“ a „one natural image“
// by odporovaly „No scene“. IS Kompas má dál plný kontrakt i obraz.
const BEZ_OBRAZU = (b, L) => b === 'kriz' && L === 'en';
const REQUIRED  = (b, L) => BEZ_OBRAZU(b, L) ? ['coldread', 'register'] : b === 'single' ? ['coldread', 'domain', 'register'] : Object.keys(PARTS).filter(k => k !== 'lens');
const FORBIDDEN = (b, L) => BEZ_OBRAZU(b, L) ? ['domain', 'priority', 'lens'] : b === 'single' ? ['priority', 'lens'] : ['lens'];
let fail = 0;

for (const L of ['en', 'is']) {
  for (const b of BUILDERS) {
    const txt = O[b + '_' + L] || '';
    const missing = REQUIRED(b, L).filter(k => !has(txt, k));
    if (BEZ_OBRAZU(b, L) && !txt.includes('The matter is: ')) missing.push('oblast (The matter is:)');
    if (missing.length) { fail++; console.log('FAIL  ' + b + '_' + L + '  missing: ' + missing.join(', ')); }
    const navic = FORBIDDEN(b, L).filter(k => has(txt, k));
    if (navic.length) { fail++; console.log('FAIL  ' + b + '_' + L + '  kostra prolomena — ledova brana v promptu: ' + navic.join(', ')); }
    if (!missing.length && !navic.length) console.log('OK    ' + b + '_' + L + (b === 'single' ? '  kostra: coldread + ledove brany NEJSOU, cocka nikde' : '  domain+register+priority+coldread, cocka nikde'));
    const dup = Object.keys(PARTS).filter(k => times(txt, k) > 1);
    if (dup.length) { fail++; console.log('FAIL  ' + b + '_' + L + '  gate dvakrat v promptu: ' + dup.join(', ')); }
  }
  // the lens must NOT appear when the life rune is itself one of the drawn runes
  const t = O['norns_lifein_' + L] || '';
  if (has(t, 'lens')) { fail++; console.log('FAIL  norns_lifein_' + L + '  lens present though the life rune was drawn'); }
  else console.log('OK    norns_lifein_' + L + '  lens correctly steps aside');
  // ...a stejne tak nesmi byt nikde, kdyz si ji uzivatel vypnul
  for (const b of ['single', 'norns']) {
    const off = O[b + '_lensoff_' + L] || '';
    if (has(off, 'lens')) { fail++; console.log('FAIL  ' + b + '_lensoff_' + L + '  lens present though the user turned it off'); }
    else console.log('OK    ' + b + '_lensoff_' + L + '  lens off when the user says so');
  }
  // 2026-09-30 (KUKY „tak to můžeme vynechat“ — minimalizace údajů jdoucích k modelu do USA): rok narození do promptu
  // životní runy NESMÍ; den a měsíc ano. Fixture výš staví prompt produkčním builderem s rokem 1990 — rok v textu = FAIL.
  const lr = O['liferune_' + L] || '';
  if (!lr) { fail++; console.log('FAIL  liferune_' + L + '  prompt se nepostavil'); }
  else if (lr.indexOf('1990') !== -1) { fail++; console.log('FAIL  liferune_' + L + '  rok narození je v promptu'); }
  else console.log('OK    liferune_' + L + '  bez roku narození (den a měsíc stačí)');
}

// Zneni pravidla `describe` VLASTNI `_describeRule` (a prepisuje ho aktivni hlasovy profil).
// Kontrola si ho proto bere odtud, misto aby drzela vlastni kopii — 2026-08-21 prave takova
// kopie zcervenala na zmenu, ktera byla v poradku. Bere se prvnich 40 znaku, at staci
// i pri jinem zalomeni.
const DESCRIBE_MARK = {
  en: String(sandbox._describeRule('en')).slice(0, 40),
  is: String(sandbox._describeRule('is')).slice(0, 40),
};
if (!DESCRIBE_MARK.en || !DESCRIBE_MARK.is) {
  console.log('FAIL  pravidlo `describe` je prazdne — marker by prosel na cokoli');
  process.exit(1);
}

// ── M1 (2026-09-18, krok 2): pravidla OBRAZU bydli ve ZPRAVE (blok THE IMAGE/MYNDIN nad
// radkem IMAGE) a v SYSTEMU uz nejsou — kazda cast cteni na jednom miste. Ask obraz nema.
// Navrat do systemu NEBO ztrata ve zprave = tataz ticha regrese jako u esencniho radku.
{
  const IMG = { en: 'Rúnar uses one image per reading', is: 'Rúnar notar eina mynd í hverjum lestri' };
  const HDR = { en: 'THE IMAGE', is: 'MYNDIN' };
  for (const L of ['en', 'is']) {
    const chybi = ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil']
      .filter(b => !BEZ_OBRAZU(b, L))
      .filter(b => { const t = O[b + '_' + L] || ''; return !(t.includes(IMG[L]) && t.includes(HDR[L])); });
    if (BEZ_OBRAZU('kriz', L) && (O['kriz_' + L] || '').includes(HDR[L])) { fail++; console.log('FAIL  kriz_' + L + '  Kompas podle významu obraz-blok nemá mít'); }
    if (chybi.length) { fail++; console.log('FAIL  obraz-blok chybi ve zprave: ' + chybi.map(b => b + '_' + L).join(', ')); }
    if ((O['system_' + L] || '').includes(IMG[L])) {
      fail++; console.log('FAIL  system_' + L + '  pravidla obrazu se vratila do systemu (M1 presun)');
    }
    if ((O['ask_' + L] || '').includes(IMG[L])) {
      fail++; console.log('FAIL  ask_' + L + '  Ask obraz-blok nema mit');
    }
  }
  console.log('OK    obraz-blok: ve zprave single+4 spready, v systemu ne, v Ask ne');
}

// ── SEZONA UZ NENI V PROMPTU (2026-09-20, KUKY): radek se odstranil, protoze tlacil
// rocni obdobi i do DOMACICH scen (31 % banky) — „late-summer floor" v mistnosti.
// Kontrola se OBRATILA: driv hlidala, ze sezona v 5 cestach JE; ted hlida, ze nikde NENI.
// Sezona dal rozhoduje o vyberu obrazu (RUNE_IMG_SEASONS), tam se nesaha.
{
  const STOPY = ['SEASON — where Rúnar stands', 'ÁRSTÍÐIN — þar sem Rúnar stendur', 'belongs to another season', 'tilheyrir annarri árstíð'];
  const vsude = ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil', 'system', 'ask', 'liferune'];
  let nasel = 0;
  for (const L of ['en', 'is']) for (const b of vsude) {
    const t = O[b + '_' + L] || '';
    for (const s of STOPY) if (t.includes(s)) { fail++; nasel++; console.log('FAIL  sezona se vratila do ' + b + '_' + L + ': ' + s); }
  }
  // A jeste zdroj: funkce ani stitky uz nesmi v kodu byt (jinak vznikne mrty kod, ktery
  // priste nekdo zavola — tatáž past jako applyISCorrections, CLAUDE.md §2).
  const zdroj = fs.readFileSync(DIR + 'runar-character.js', 'utf8');
  // DEFINICE, ne zminka: komentar u _imageBlock obe jmena vyslovuje schvalne (nese duvod
  // odchodu, §26/§28) — hlidac na nej cervenal, dokud kotvil na holy vyskyt jmena.
  const DEFINICE = [/function\s+_seasonLine/, /(var|const|let)\s+SEASON_LABELS/];
  for (const re of DEFINICE) {
    if (re.test(zdroj)) { fail++; nasel++; console.log('FAIL  sezona ozila ve zdroji: ' + re.source); }
  }
  if (!nasel) console.log('OK    sezona: nikde v 8 cestach x 2 reci, ani ve zdroji (vyber obrazu ji dal pouziva)');
}

// ── 2026-09-19 (handoff CODE-read): veta „sensory" z bloku obrazu VEN (jediny namereny
// ucinek = barva/pocasi; duplikat hlasu focused). Osirele zajmeno opraveno na podmet.
// A prompt_draws musi umet rict, jestli bezela COCKA (lens 1/0) — rekonstrukce ji hadala.
{
  for (const L of ['en', 'is']) {
    const vsude = ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil', 'system'];
    const sens = { en: 'must be sensory', is: 'vera skynræn' };
    const zpet = vsude.filter(b => (O[b + '_' + L] || '').includes(sens[L]));
    if (zpet.length) { fail++; console.log('FAIL  veta sensory se vratila: ' + zpet.map(b => b + '_' + L).join(', ')); }
    const podmet = { en: 'The image must connect to where', is: 'Myndin verður að tengjast því' };
    if (!(O['single_' + L] || '').includes(podmet[L])) {
      fail++; console.log('FAIL  single_' + L + '  misto-veta ztratila podmet (osirele zajmeno)');
    }
    // lens flag: od 2026-09-25 cocka nebezi nikde → draws.lens = 0 u vsech fixtur (i norns_ se zivotni runou).
    const dS   = sandbox._promptDraws(O['norns_' + L] || '', L);
    const dBez = sandbox._promptDraws(O['single_lensoff_' + L] || '', L);
    if (!dS || dS.lens !== 0) { fail++; console.log('FAIL  draws.lens: norns_' + L + ' ma byt 0, je ' + (dS && dS.lens)); }
    if (!dBez || dBez.lens !== 0) { fail++; console.log('FAIL  draws.lens: single_lensoff_' + L + ' ma byt 0, je ' + (dBez && dBez.lens)); }
  }
  console.log('OK    obraz bez „sensory" (podmet drzi) · prompt_draws nese lens 1/0');
}

// ── Spready NESMI nest esencni radek (v4.9, 2026-08-23): rikal 'pojmenuj runu' proti
// zamernemu 'nejmenuj' spreadu. Navrat jinou cestou = presne ta ticha regrese.
for (const L of ['en', 'is']) {
  for (const b of ['norns', 'kriz', 'horseshoe', 'yggdrasil']) {
    const txt = O[b + '_' + L] || '';
    if (txt.includes(DESCRIBE_MARK[L])) { fail++; console.log('FAIL  ' + b + '_' + L + '  esencni radek se vratil do spreadu (v4.9 skrt)'); }
  }
}
console.log('OK    spready bez esencniho radku (nejmenuj drzi, v4.9)');

// ── Life rune: a full reading, so it carries the body's gates ────────────────
for (const L of ['en', 'is']) {
  const txt = O['liferune_' + L] || '';
  // 2026-09-27 (KUKY „vysvětlena v každém významu… do hloubky a srozumitelně“): `describe` (esenční řádek „after the picture…“)
  // ze životní runy ODEBRÁN — čtení runu vysvětluje, obraz nestaví; řádek o obrazu tam rozporoval zadání (DECISIONS 2026-09-27 (7)).
  // Brána coldread zůstává povinná; describe tu teď NESMÍ být.
  const need = {
    coldread: ['NO COLD READING', 'ENGIN KÖLD LESNING'],
  };
  const missing = Object.keys(need).filter(k => !need[k].some(x => txt.includes(x)));
  if (txt.includes(DESCRIBE_MARK[L])) missing.push('describe NESMÍ být (od 2026-09-27)');
  if (missing.length) { fail++; console.log('FAIL  liferune_' + L + '  missing: ' + missing.join(', ')); }
  else console.log('OK    liferune_' + L + '  coldread, bez describe');
  // pritomnost nestaci — gate dvakrat prevazi zbytek promptu
  const dupLR = Object.keys(need).filter(function (k) {
    return need[k].reduce(function (n, p) { return n + (txt.split(p).length - 1); }, 0) > 1;
  });
  if (dupLR.length) { fail++; console.log('FAIL  liferune_' + L + '  gate dvakrat v promptu: ' + dupLR.join(', ')); }
}

// ── Ask Rúnar: the follow-up gates ───────────────────────────────────────────
// 2026-09-18 (handoff CODE-read #6, owner schvalil): `describe` z Ask ODEBRANO — tlouklo se
// s vetvi rozlouceni/odmitnuti a „Never tell the seeker what it means for them" nechavalo
// Runara odmitnout primou otazku „what does it mean for me". Ocekavani se proto OBRACI:
// navrat esencniho radku do Ask je ta sama ticha regrese jako u spreadu (v4.9).
const ASK = {
  coldread:  ['NO COLD READING', 'ENGIN KÖLD LESNING'],
  antimirror:['Do not mirror the seeker', 'Speglaðu ekki leitandann'],
};
for (const L of ['en', 'is']) {
  const txt = O['ask_' + L] || '';
  const missing = Object.keys(ASK).filter(k => !ASK[k].some(x => txt.includes(x)));
  if (missing.length) { fail++; console.log('FAIL  ask_' + L + '  missing: ' + missing.join(', ')); }
  else if (txt.includes(DESCRIBE_MARK[L])) { fail++; console.log('FAIL  ask_' + L + '  esencni radek se vratil do Ask (2026-09-18 skrt)'); }
  else console.log('OK    ask_' + L + '  coldread+antimirror, bez describe');
  // the instruction itself must not model the move it forbids
  const echo = L === 'is' ? 'rúnirnar sögðu þegar' : 'the runes already said';
  if (txt.includes(echo)) { fail++; console.log('FAIL  ask_' + L + '  still says "' + echo + '"'); }

  // Zivotni runa v Ask — OBA stavy jednim dechem. Kdyby se hlidal jen ten s runou, prosla by
  // by i verze, ktera o zivotni rune mluvi vzdycky: „leitandinn ber sjalfur null".
  const zn = L === 'is' ? 'LÍFSRÚNIN — leitandinn ber sjálfur' : 'LIFE RUNE — the seeker carries';
  const sRunou = O['asklife_' + L] || '';
  if (!sRunou.includes(zn) || !sRunou.includes('Gebo')) {
    fail++; console.log('FAIL  asklife_' + L + '  Rúnar zivotni runu v Ask NEZNA (blok nebo jmeno chybi)');
  } else if (txt.includes(zn)) {
    fail++; console.log('FAIL  ask_' + L + '  blok zivotni runy je v promptu i bez zivotni runy');
  } else {
    console.log('OK    asklife_' + L + '  zivotni runa je v Ask znama, a jen kdyz existuje');
  }
}

// ── Volající nesmí přidávat korekce podruhé (§18) ────────────────────────────
// Tvar chyby z 2026-07-19: runar-tree.js predal `corrections` do buildLifeRunePrompt()
// A ZAROVEN si sam pripojil getCorrPrompt(). Dynamicka cast tohle nikdy neuvidi —
// vola buildery primo, ne pres volajici. Proto staticky.
const V2 = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '/v2/';
const CALL = /\bbuild\w*Prompt\s*\([^;]*\bcorrections\b[^;]*\)/;
// Deklarace NENI volani. Dispecer `function buildLifeRunePrompt(..., corrections)` ma
// getCorrPrompt primo v tele — to je jeho ulohou (jedno misto, §18). Bez teto vyjimky
// hlasila kontrola chybu pokazde, kdyz se telo dispecera zkratilo pod okno 7 radku.
const DECL = /^\s*(?:async\s+)?function\s+build\w*Prompt\s*\(/;
for (const f of fs.readdirSync(V2).filter(n => n.endsWith('.js'))) {
  const L = fs.readFileSync(V2 + f, 'utf8').split('\n');
  L.forEach(function (line, i) {
    if (!CALL.test(line) || DECL.test(line)) return;
    const win = L.slice(i + 1, i + 8).join('\n');
    if (!/getCorrPrompt\s*\(/.test(win)) return;
    fail++;
    console.log('FAIL  ' + f + ':' + (i + 1) + '  builder uz korekce dostal, volajici je pridava znovu');
    console.log('      ' + line.trim().slice(0, 96));
  });
}

console.log(fail === 0 ? '\nALL OK — contract reaches single + all 4 spreads + the follow-up, both languages.'
                       : '\n' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
