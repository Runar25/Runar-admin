// zkousky_v4.js — byla definice vrstvy V4 opravdu použita? Zdroj kostra/zkousky-v4.json, zobrazuje stránka kostra/vrstvy-v4.md (sloupec „tried“).
//
// Proč (owner 2027-01-01, H370): „pokud neni definice vyzkousena jak muze obstat jako definice? za me je to cerna dira“. Měření téhož dne:
// z osmi druhů textu měly zkoušku na platném znění dva: runa dne (neobstála) a čtyři věty čtení, ty jen na Kenazu; platná slova o Lucerně 2 dala dechové cvičení a u ✦
// prošly všechny tři texty, které owner odmítl. Na papíře nebylo vidět nic z toho.
//
// Zkouška má dvě strany, obě na přesném znění:
//   dopředu  — pisatel bez znalosti projektu píše jen z definice, slepý čtenář čte: kolik z kolika prošlo, na kterých runách;
//   zpětně   — soudce třídí texty, o kterých už owner rozhodl, a verdikty nevidí: kolik schválených pustí, kolik odmítnutých zastaví.
// Stav se POČÍTÁ z čísel, nikdo ho nepíše ručně. Zkouška platí jen pro otisk znění: změní-li se řádek, propadne.
//
//   node scripts/utils/zkousky_v4.js                     přehled
//   node scripts/utils/zkousky_v4.js --otisky "<druh>"    otisky řádků druhu (do záznamu zkoušky)
//   node scripts/utils/zkousky_v4.js --pro <karta> "<řádek>"   smí se k řádku zapsat „ano“? (volá ano.py) 0 = ano, 1 = ne
//   node scripts/utils/zkousky_v4.js --test              útoky
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/');
const ZDROJ = 'kostra/zkousky-v4.json', KARTY = 'docs/eval/2026-11-26-v4-sfery/kostra-v4';
const cti = (p) => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r/g, ''); } catch (e) { return null; } };
const MIN_RUN = 3, MIN_TEXTU = 6;   // tři texty z jedné ruky nic nedokazují; šest na třech runách je nejmíň, co už něco říká

// otisk znění: bez jména řádku a stavu, bez odkazů na registr a zvýraznění — přesun řádku ani nový odkaz zkoušku neruší, změna slova ano
const otisk = (text) => crypto.createHash('sha256').update(text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\((?:[^()]*\b(?:H\d+|V-\d+)[^()]*)\)/g, '').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 10);

function radky(text) {
  const o = {};
  for (const l of text.split('\n')) {
    if (!l.startsWith('|')) continue;
    const c = l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim());
    if (c.length >= 3 && !(c[0].replace(/\*\*/g, '') in o)) o[c[0].replace(/\*\*/g, '')] = { otisk: otisk(c.slice(1, -1).join(' ')), platny: /^(✅|🔒)/.test(c[c.length - 1]) };
  }
  return o;
}

function druhy(ctiF, karty) {
  const o = {};
  for (const k of karty) {
    const t = ctiF(KARTY + '/' + k); if (!t) continue;
    for (const m of t.matchAll(/^\*\*Needed to write — ([^*:]+):\*\*(.*)$/gm)) {
      const r = radky(t);
      o[m[1].trim()] = { karta: k, potreba: m[2].split(' — ')[0].replace(/🔶/g, '').split('·').map((x) => x.trim()).filter(Boolean).map((jm) => ({ jm, ...(r[jm] || { chybi: true }) })) };
    }
  }
  return o;
}

const pomer = (p) => (p ? p[0] + ' of ' + p[1] : '—');
function stav(druh, d, zkousky) {
  const z = zkousky.filter((x) => x.for === druh);
  if (!z.length) return { kod: 'never', text: '⛔ never' };
  const ted = d.potreba.filter((r) => !r.chybi);
  const sedi = z.filter((x) => ted.length && ted.every((r) => Object.values(x.rows).includes(r.otisk)));
  if (!sedi.length && ted.length > 1) {   // druh z víc definic, každá zkoušená zvlášť (Lucerna 1 a 2): platí nejhorší z nich
    const po = ted.map((r) => ({ jm: r.jm, s: stav(druh, { potreba: [r] }, zkousky) })), PORADI = ['never', 'changed', 'partly', 'works'];
    if (po.every((x) => !['never', 'changed'].includes(x.s.kod))) return { kod: po.map((x) => x.s.kod).sort((a, b) => PORADI.indexOf(a) - PORADI.indexOf(b))[0], text: po.map((x) => x.jm + ': ' + x.s.text).join(' · ') };
  }
  if (!sedi.length) return { kod: 'changed', text: '⛔ not in this wording' };
  const x = sedi[sedi.length - 1];
  const uplna = x.forward && x.kept && x.stopped;
  const obstala = uplna && x.runes.length >= MIN_RUN && x.forward[1] >= MIN_TEXTU && x.forward[0] * 3 >= x.forward[1] * 2 && x.kept[0] === x.kept[1] && x.stopped[0] === x.stopped[1];
  return { kod: obstala ? 'works' : 'partly', text: (obstala ? '✅ ' : '⚠ ') + (x.forward ? 'passed ' + pomer(x.forward) + ' on ' + x.runes.join(', ') : 'nothing written from it') + (x.kept ? '; lets through ' + pomer(x.kept) + ' approved' : '') + (x.stopped ? ', stops ' + pomer(x.stopped) + ' rejected' : ''), zkouska: x };
}

function prehled(ctiF, karty) {
  ctiF = ctiF || cti; karty = karty || fs.readdirSync(path.join(ROOT, KARTY)).filter((f) => f.endsWith('.md') && !f.endsWith('.is.md'));
  const v = []; let d;
  try { d = JSON.parse(ctiF(ZDROJ)); } catch (e) { return { v: [ZDROJ + ': chybí nebo není platný JSON (H370)'], stavy: {} }; }
  if (!d) return { v: [ZDROJ + ': chybí nebo není platný JSON (H370)'], stavy: {} };
  const dr = druhy(ctiF, karty), stavy = {};
  if (!Object.keys(dr).length) v.push('žádná karta V4 neříká, co je potřeba k psaní — přehled zkoušek by byl prázdný');
  for (const x of d.trials || []) {
    const kde = ZDROJ + ': ' + (x.id || '?');
    if (!dr[x.for]) v.push(kde + ' — druh „' + x.for + '“ žádná karta nemá');
    if (!x.date || !x.where || !x.rows || !Object.keys(x.rows).length || !Array.isArray(x.runes)) v.push(kde + ' — chybí datum, místo, řádky nebo runy');
    for (const p of ['forward', 'kept', 'stopped']) if (x[p] && !(x[p].length === 2 && x[p][1] > 0 && x[p][0] >= 0 && x[p][0] <= x[p][1])) v.push(kde + ' — „' + p + '“ není poměr');
    if (!x.forward && !x.kept) v.push(kde + ' — zkouška bez výsledku');
    if (x.where && ctiF(x.where.split('#')[0]) == null) v.push(kde + ' — ' + x.where + ' neexistuje');
  }
  const radkyS = {};
  for (const k of Object.keys(dr)) { stavy[k] = stav(k, dr[k], d.trials || []); for (const r of dr[k].potreba) radkyS[k + '#' + r.jm] = stav(k, { potreba: [r] }, d.trials || []); }
  return { v, stavy, radky: radkyS, druhy: dr, trials: d.trials || [] };
}

// smí se k řádku zapsat ownerovo „ano“? Řádek, podle kterého se píše text, napřed potřebuje zkoušku téhož znění.
function pro(karta, radek, ctiF, karty) {
  ctiF = ctiF || cti; const p = prehled(ctiF, karty);
  const t = ctiF(KARTY + '/' + karta); if (!t) return null;
  const r = radky(t)[radek]; if (!r) return null;
  const pise = Object.entries(p.druhy || {}).find(([, d]) => d.karta === karta && d.potreba.some((x) => x.jm === radek));
  if (!pise) return null;
  return p.trials.some((x) => Object.values(x.rows).includes(r.otisk)) ? null : 'řádek „' + radek + '“ (' + karta + ') je definice, podle které se píše „' + pise[0] + '“, a jeho znění nikdo nevyzkoušel (H370). Napřed z něj nech psát a nech roztřídit rozhodnuté texty, výsledek zapiš do ' + ZDROJ;
}

function test() {
  const K = '**Needed to write — thought:** what · shape — while…\n| what | rule | state |\n|---|---|---|\n| what | takes away (H1) | ✅ H1 |\n| shape | one line | 🔶 proposal |\n| other | x | 🔶 |\n';
  const o = radky(K), T = { id: 'Z1', for: 'thought', date: 'd', runes: ['A', 'B', 'C'], rows: { what: o.what.otisk, shape: o.shape.otisk }, forward: [8, 9], kept: [4, 4], stopped: [3, 3], where: 'lab' };
  const f = (karta, tr) => (p) => (p === ZDROJ ? (tr === null ? null : JSON.stringify({ trials: tr })) : p === 'lab' ? 'x' : p.endsWith('/k.md') ? karta : null);
  const s = (karta, tr) => prehled(f(karta, tr), ['k.md']), sel = []; let n = 0;
  const je = (jm, ok) => { n++; if (!ok) sel.push(jm); };
  je('dobrá zkouška obstojí', s(K, [T]).stavy.thought.kod === 'works' && !s(K, [T]).v.length);
  je('žádná zkouška', s(K, []).stavy.thought.kod === 'never');
  je('změněné slovo zkoušku ruší', s(K.replace('one line', 'two lines'), [T]).stavy.thought.kod === 'changed');
  je('nový odkaz na registr ji neruší', s(K.replace('(H1)', '(H1, H9)'), [T]).stavy.thought.kod === 'works');
  je('nový potřebný řádek ji ruší', s(K.replace('what · shape', 'what · shape · other'), [T]).stavy.thought.kod === 'changed');
  je('jedna runa nestačí', s(K, [{ ...T, runes: ['A'] }]).stavy.thought.kod === 'partly');
  je('pustí odmítnutý text', s(K, [{ ...T, stopped: [0, 3] }]).stavy.thought.kod === 'partly');
  je('zastaví schválený text', s(K, [{ ...T, kept: [1, 4] }]).stavy.thought.kod === 'partly');
  je('tři texty nestačí', s(K, [{ ...T, forward: [3, 3] }]).stavy.thought.kod === 'partly');
  je('jen zpětně', s(K, [{ ...T, forward: undefined }]).stavy.thought.kod === 'partly');
  je('slabý výsledek dopředu', s(K, [{ ...T, forward: [3, 9] }]).stavy.thought.kod === 'partly');
  { const a = { ...T, rows: { what: T.rows.what } }, b = { ...T, rows: { shape: T.rows.shape }, forward: [3, 9] };
    je('každý řádek má svou zkoušku, platí horší', s(K, [a, b]).stavy.thought.kod === 'partly' && s(K, [a, b]).radky['thought#what'].kod === 'works');
    je('jeden ze dvou řádků bez zkoušky', s(K, [a]).stavy.thought.kod === 'changed'); }
  je('zkouška bez výsledku', s(K, [{ ...T, forward: undefined, kept: undefined }]).v.some((x) => /bez výsledku/.test(x)));
  je('nesmyslný poměr', s(K, [{ ...T, kept: [5, 4] }]).v.some((x) => /není poměr/.test(x)));
  je('neznámý druh', s(K, [{ ...T, for: 'x' }]).v.some((x) => /žádná karta/.test(x)));
  je('místo, které není', s(K, [{ ...T, where: 'nic#1' }]).v.some((x) => /neexistuje/.test(x)));
  je('záznam chybí', s(K, null).v.length === 1);
  je('ano bez zkoušky zastaví', /nikdo nevyzkoušel/.test(pro('k.md', 'shape', f(K, []), ['k.md']) || ''));
  je('ano po zkoušce pustí', pro('k.md', 'shape', f(K, [T]), ['k.md']) === null);
  je('řádek, podle kterého se nepíše, pustí', pro('k.md', 'other', f(K, []), ['k.md']) === null);
  if (sel.length) { console.log('FAIL scripts/utils/zkousky_v4.js --test: ' + sel.join(' · ')); process.exit(1); }
  console.log('OK  zkousky_v4 --test: ' + n + ' případů');
}

if (require.main === module) {
  const [a, b, c] = process.argv.slice(2);
  if (a === '--test') test();
  else if (a === '--otisky') { const d = prehled().druhy[b]; if (!d) { console.log('CHYBA: druh „' + b + '“ není. Druhy: ' + Object.keys(prehled().druhy).join(' · ')); process.exit(1); } console.log(JSON.stringify(Object.fromEntries(d.potreba.map((x) => [x.jm, x.chybi ? 'CHYBÍ V KARTĚ' : x.otisk])))); }
  else if (a === '--pro') { const x = pro(b, c); if (x) { console.log(x); process.exit(1); } }
  else { const p = prehled(); p.v.forEach((x) => console.log('FAIL  ' + x)); for (const [k, s] of Object.entries(p.stavy)) console.log((k + '                    ').slice(0, 18) + s.text); if (p.v.length) process.exit(1); }
}
module.exports = { prehled, pro };
