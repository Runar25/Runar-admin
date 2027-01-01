// T0b, krok 2 — vstup pro soudce obrazů (po kalibraci soudce „nese význam“). Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t0/obrazy_soudce_build.js <výstupní_vstup.json>
// Bere obrazy, které prošly strojovým sítem (t0/sito.json, „k soudcům“), a ownerovy popisy jejich run. Soudce u každého obrazu řekne:
//   (1) nese význam téhle runy? (záměna s jinou runou není vada — DECISIONS 2026-11-28 (1))
//   (2) režim: Land (islandská příroda) · Craft (práce rukou, tradiční materiál) · jiné (kostra 2.4, plan-testu.md T0)
//   (3) napětí nese děj, ne přídavné jméno nebo pojmenovaná emoce? (K1.5, docs/postup-obraz.md 2.7)
// Výstup jde mimo repo (soudce ho čte jako jediný soubor); do repa jde jen výsledek.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const out = process.argv[2];
if (!out) { console.error('chybí cesta výstupu'); process.exit(1); }
const sito = JSON.parse(fs.readFileSync(path.join(__dirname, 'sito.json'), 'utf8')).filter((o) => !o.sito.length);
const POPISY = fs.readFileSync(ROOT + '/RUNAR_POPISY_RUN.md', 'utf8');
const popis = (jm) => { const m = POPISY.match(new RegExp('\\n## ' + jm + '\\b[^\\n]*\\n([\\s\\S]*?)(?=\\n## )')); if (!m) throw new Error('popis ' + jm); return m[1].trim(); };
const runy = [...new Set(sito.map((o) => o.runa))];
const n = sito.length, poradi = []; for (let i = 0; i < n; i++) poradi.push((i * 5 + 2) % n);
if (new Set(poradi).size !== n) throw new Error('není permutace');
const polozky = poradi.map((p, i) => ({ id: i + 1, rune: sito[p].runa, image: sito[p].obraz }));
fs.writeFileSync(out, JSON.stringify({ owner_descriptions: Object.fromEntries(runy.map((r) => [r, popis(r)])), images: polozky }, null, 1));
fs.writeFileSync(path.join(__dirname, 'obrazy_klic.json'), JSON.stringify(polozky, null, 1));
console.log('obrazů ' + n + ' · runy ' + runy.join(', '));
