// T4b — vstup pro dva slepé soudce (bez řad, bez tónu ze zadání): runa + čtení + ownerovy popisy. Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t4b/soudci_build.js <výstup.json>
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname;
const mapa = Object.fromEntries(fs.readFileSync(path.join(H, 'mapa.txt'), 'utf8').trim().split(/\r?\n/).map((l) => { const p = l.trim().split(/\s+/); return [p[0], p[1]]; }));
const c = JSON.parse(fs.readFileSync(path.join(H, 'cteni.json'), 'utf8'));
const P = fs.readFileSync(ROOT + '/RUNAR_POPISY_RUN.md', 'utf8');
const popis = (j) => { const m = P.match(new RegExp('\\n## ' + j + '\\b[^\\n]*\\n([\\s\\S]*?)(?=\\n## )')); if (!m) throw new Error(j); return m[1].trim(); };
const out = { owner_descriptions: Object.fromEntries(['Raidho', 'Gebo', 'Hagalaz'].map((r) => [r, popis(r)])), heavy_runes: ['Hagalaz'],
  readings: c.map((x) => ({ id: x.id, rune: mapa[x.id].split('-')[0], reading: x.text })) };
fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(out.readings.length);
