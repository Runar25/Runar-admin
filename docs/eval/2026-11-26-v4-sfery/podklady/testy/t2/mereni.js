// T2 — strojové měření 36 čtení (README.md). Nic nevolá.   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t2/mereni.js → mereni.md
// Měří: obraz celý · „you“ · věta 3: začátky (různost u téhož obrazu) a podobnost mezi čteními téhož obrazu · konec: začátky a opakované
// obraty („in a life“, „this may be“, „some lives … others“) · formule z T1 („By morning“).
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const mapa = Object.fromEntries(fs.readFileSync(path.join(H, 'mapa.txt'), 'utf8').trim().split(/\r?\n/).map((l) => { const p = l.trim().split(/\s+/); return [p[0], { jm: p[1], konec: p[2] }]; }));
const cteni = JSON.parse(fs.readFileSync(path.join(H, 'cteni.json'), 'utf8'));
const norm = (s) => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const vety = (t) => String(t).split(/(?<=[.?!])\s+/).filter(Boolean);
const FUNKCNI = new Set('the a an and of to in on at by for with from into over is it its as that this be are was or but not no one its their his her they them what which who when where while than then there here so just only'.split(' '));
const obsah = (s) => new Set(norm(s).split(' ').filter((w) => w && !FUNKCNI.has(w)));
const jacc = (a, b) => { const A = obsah(a), B = obsah(b); const i = [...A].filter((x) => B.has(x)).length; return i / (A.size + B.size - i || 1); };
const OBRAZ = { Raidho: 'The track bends round the lava and comes back to its line on the other side.', Gebo: "After the storm the neighbours dig out each other's doors, first one house, then the other.", Hagalaz: 'The river swells overnight and takes with it whatever stood too near the bank.' };
const rad = cteni.map((c) => { const [runa, druh, zn] = mapa[c.id].jm.split('-'); const v = vety(c.text);
  return { id: c.id, runa, druh, zn, konec: mapa[c.id].konec, text: c.text, v3: v[2] || '', vk: v[v.length - 1] || '', vet: v.length, slov: c.text.split(/\s+/).length,
    obraz: norm(c.text).startsWith(norm(OBRAZ[runa])), you: (c.text.match(/\b(you|your|yours|yourself)\b/gi) || []).length }; });
const r = ['# T2 — strojové měření (generuje `mereni.js`)', ''];
const RUNY = ['Raidho', 'Gebo', 'Hagalaz'];
const DRUH = { B1: 'B1 situace ze života', B2: 'B2 zákonitost jinde', B3: 'B3 napětí runy', B4: 'B4 stín (bez síly / přes míru)', B5: 'B5 fáze (před / po)', B6: 'B6 dvě rozuzlení' };
r.push('## Celkem', '', '| | hodnota |', '|---|---|',
  '| obraz celý doslova | ' + rad.filter((x) => x.obraz).length + '/36 |',
  '| čtení s „you“ | ' + rad.filter((x) => x.you).length + '/36 |',
  '| „By morning“ (formule z T1) | ' + rad.filter((x) => /by morning/i.test(x.text)).length + '/36 (T1: 6/18) |',
  '| konec začíná „This may be“ | ' + rad.filter((x) => /^this may be/i.test(x.vk)).length + '/36 (T1: 11/18) |',
  '| konec obsahuje „in a life“ | ' + rad.filter((x) => /in a life/i.test(x.vk)).length + '/36 — **nová formule z mého znění konce („a life“)** |',
  '| konec „Some lives … others“ / „One life … another“ | ' + rad.filter((x) => /(some lives|one life)/i.test(x.vk)).length + '/36 |',
  '| slov (ø) | ' + (rad.reduce((a, x) => a + x.slov, 0) / 36).toFixed(1) + ' |', '');
r.push('## Věta 3 u téhož obrazu — jak moc se liší (12 čtení na runu)', '', '| runa | různých začátků (2 slova) | ø podobnost vět 3 mezi sebou (0–1) |', '|---|---|---|');
RUNY.forEach((jm) => { const s = rad.filter((x) => x.runa === jm); const zac = new Set(s.map((x) => norm(x.v3).split(' ').slice(0, 2).join(' ')));
  let sum = 0, n = 0; for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) { sum += jacc(s[i].v3, s[j].v3); n++; }
  r.push('| ' + jm + ' | ' + zac.size + '/12 | ' + (sum / n).toFixed(2) + ' |'); });
r.push('', '## Konec: opakované otázky (stejná věta ve víc čteních)', '');
const pocty = {}; rad.forEach((x) => { const k = norm(x.vk); pocty[k] = (pocty[k] || 0) + 1; });
Object.entries(pocty).filter(([, c]) => c > 1).forEach(([k, c]) => r.push('- ' + c + '× „' + k + '“'));
r.push('', '## Všechna čtení podle runy a druhu', '');
RUNY.forEach((jm) => { r.push('### ' + jm, '');
  rad.filter((x) => x.runa === jm).sort((a, b) => (a.druh + a.zn).localeCompare(b.druh + b.zn)).forEach((x) => r.push('- **' + (DRUH[x.druh] || x.druh) + ' ' + x.zn + '** (' + x.id + ', konec ' + x.konec + ') — ' + x.text));
  r.push(''); });
fs.writeFileSync(path.join(H, 'mereni.md'), r.join(NL) + NL);
console.log(r.slice(2, 22).join(NL));
