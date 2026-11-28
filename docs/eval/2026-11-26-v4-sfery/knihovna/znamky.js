// Známky vstupů V4 u zdroje (knihovna/README.md; owner 2026-11-28 „mít to přímo u zdroje“). Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/knihovna/znamky.js                       kontrola + prehled.md
//   node docs/eval/2026-11-26-v4-sfery/knihovna/znamky.js dej <id> <A|B|C|D|X|?> --kdo owner|soudci+stroj|lab --proc "<proč / ownerova slova>"
// Pravidla: A jen od ownera · X jen s důvodem · historie se jen přidává · platná známka = poslední ownerova, jinak poslední.
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const SOUBOR = path.join(H, 'obrazy.json');
const ZNAMKY = ['A', 'B', 'C', 'D', 'X', '?'];
const POPIS = { A: 'výborné', B: 'silné', C: 'použitelné', D: 'slabé', X: 'vyřazeno', '?': 'nevíme' };
const data = JSON.parse(fs.readFileSync(SOUBOR, 'utf8'));
// platná = poslední ownerova ZNÁMKA, jinak poslední známka vůbec; ownerova poznámka bez známky (znamka null) známku nemění
const sZnamkou = (hs) => hs.filter((h) => h.znamka);
const platna = (p) => { const o = sZnamkou(p.historie.filter((h) => h.kdo === 'owner')); const z = o.length ? o : sZnamkou(p.historie); return z.length ? z[z.length - 1] : null; };
const duvod = (p) => { const z = sZnamkou(p.historie.filter((h) => h.kdo !== 'owner')); return z.length ? z[z.length - 1].proc : ''; };

function kontrola() {
  const vady = [];
  const ids = new Set();
  data.obrazy.forEach((p) => {
    if (ids.has(p.id)) vady.push(p.id + ': id dvakrát'); ids.add(p.id);
    if (!platna(p)) vady.push(p.id + ': bez známky');
    p.historie.forEach((h) => {
      if (h.znamka !== null && !ZNAMKY.includes(h.znamka)) vady.push(p.id + ': neznámá známka ' + h.znamka);
      if (h.znamka === 'A' && h.kdo !== 'owner') vady.push(p.id + ': A smí dát jen owner');
      if (h.znamka === 'X' && !String(h.proc || '').trim()) vady.push(p.id + ': X bez důvodu');
      if (!h.datum || !h.kdo) vady.push(p.id + ': záznam bez data nebo bez „kdo“');
    });
  });
  return vady;
}
function prehled() {
  const poradi = { A: 0, B: 1, C: 2, '?': 3, D: 4, X: 5 };
  const runy = [...new Set(data.obrazy.map((p) => p.runa))];
  const r = ['# Knihovna obrazů V4 — přehled známek (GENEROVANÉ `knihovna/znamky.js`, needitovat)', '',
    'Známky: A výborné (jen owner) · B silné · C použitelné · D slabé · X vyřazeno · ? nevíme. Platná = poslední ownerova, jinak soudci+stroj.', ''];
  runy.forEach((jm) => {
    r.push('## ' + jm, '', '| známka | id | obraz | štítky | proč (soudci + stroj) | owner |', '|---|---|---|---|---|---|');
    data.obrazy.filter((p) => p.runa === jm).sort((a, b) => poradi[platna(a).znamka] - poradi[platna(b).znamka]).forEach((p) => {
      const z = platna(p), ow = p.historie.filter((h) => h.kdo === 'owner').map((h) => (h.znamka ? h.znamka + ': ' : '') + h.proc).join(' · ');
      r.push('| **' + z.znamka + '** | ' + [p.id, p.en, p.stitky.join(', '), String(duvod(p)).replace(/\|/g, '/'), ow].join(' | ') + ' |');
    });
    r.push('');
  });
  const pocty = {}; data.obrazy.forEach((p) => { const z = platna(p).znamka; pocty[z] = (pocty[z] || 0) + 1; });
  r.push('Souhrn: ' + ZNAMKY.filter((z) => pocty[z]).map((z) => z + ' ' + POPIS[z] + ' ' + pocty[z]).join(' · '));
  fs.writeFileSync(path.join(H, 'prehled.md'), r.join(NL) + NL);
  return pocty;
}
const a = process.argv.slice(2);
if (a[0] === 'dej') {
  const [, id, z] = a; const arg = (k) => { const i = a.indexOf('--' + k); return i > 0 ? a[i + 1] : ''; };
  const p = data.obrazy.find((x) => x.id === id);
  if (!p) { console.error('neznámé id ' + id); process.exit(1); }
  if (!ZNAMKY.includes(z)) { console.error('známka musí být jedna z ' + ZNAMKY.join(' ')); process.exit(1); }
  const kdo = arg('kdo'), proc = arg('proc');
  if (!kdo) { console.error('chybí --kdo'); process.exit(1); }
  if (z === 'A' && kdo !== 'owner') { console.error('A smí dát jen owner'); process.exit(1); }
  if (z === 'X' && !proc) { console.error('X bez důvodu nejde'); process.exit(1); }
  p.historie.push({ datum: new Date().toISOString().slice(0, 10), kdo, znamka: z, proc });
  fs.writeFileSync(SOUBOR, JSON.stringify(data, null, 1));
}
const vady = kontrola();
const pocty = prehled();
if (vady.length) { console.log('FAIL knihovna: ' + vady.join(' | ')); process.exit(1); }
console.log('OK knihovna: ' + data.obrazy.length + ' obrazů · ' + ZNAMKY.filter((z) => pocty[z]).map((z) => z + ' ' + pocty[z]).join(' · '));
