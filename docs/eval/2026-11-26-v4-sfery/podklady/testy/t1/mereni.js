// T1 — strojové měření 18 čtení (README.md). Nic nevolá.   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t1/mereni.js → mereni.md
// Měří: slov a vět · obraz celý doslova (celá věta obrazu ve čtení) a nejdelší doslovný úsek · vlastní slova ve větě 1 (plnovýznamová slova
// věty 1, která v obrazu nejsou) · „you/your“ celkem a v poslední větě · jméno runy (kolikrát) · rámec definiční věty („<Runa> <sloveso>“).
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const mapa = Object.fromEntries(fs.readFileSync(path.join(H, 'mapa.txt'), 'utf8').trim().split(/\r?\n/).map((l) => l.trim().split(/\s+/)));
const cteni = JSON.parse(fs.readFileSync(path.join(H, 'cteni.json'), 'utf8'));
const t0zadani = path.join(H, '..', 't0', 'zadani');
const norm = (s) => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const FUNKCNI = new Set('the a an and of to in on at by for with from into over is it its as that this be are was or but not no one its their his her they them what which who when where while than then there here so just only'.split(' '));
const obsah = (s) => norm(s).split(' ').filter((w) => w && !FUNKCNI.has(w));
const vety = (t) => String(t).split(/(?<=[.?!])\s+/).filter(Boolean);
function nejdelsi(a, b) { const x = norm(a).split(' '), y = norm(b).split(' '); let best = 0;
  for (let i = 0; i < x.length; i++) for (let j = 0; j < y.length; j++) { let k = 0; while (x[i + k] && x[i + k] === y[j + k]) k++; if (k > best) best = k; } return best; }
const YOU = /\b(you|your|yours|yourself)\b/gi;
const rad = cteni.map((c) => {
  const [runa, oi, ram] = mapa[c.id].split('-');
  const zad = fs.readFileSync(path.join(t0zadani, mapa[c.id] + '.txt'), 'utf8');
  const obraz = (zad.match(/word for word: (.*)/) || [])[1].trim();
  const v = vety(c.text), v1 = v[0] || '';
  const ov = new Set(obsah(obraz));
  const vlastni = obsah(v1).filter((w) => !ov.has(w));
  return { id: c.id, runa, obraz: oi, ram, slov: c.text.split(/\s+/).length, vet: v.length,
    obraz_cely: norm(c.text).includes(norm(obraz)), usek: nejdelsi(obraz, c.text), slov_obrazu: norm(obraz).split(' ').length,
    vlastni_v1: vlastni.length, vlastni_slova: vlastni.join(' '),
    you: (c.text.match(YOU) || []).length, you_konec: ((v[v.length - 1] || '').match(YOU) || []).length,
    jmeno: (c.text.match(new RegExp('\\b' + runa + '\\b', 'g')) || []).length,
    definice: (c.text.match(new RegExp('\\b' + runa + ' (\\w+)')) || [])[1] || '' };
});
const r = ['# T1 — strojové měření (generuje `mereni.js`)', '',
  '| id | runa | obraz | rameno | slov | vět | obraz celý | úsek/slov obrazu | vlastní slova v 1. větě | you (z toho v konci) | jméno runy | „Runa …“ |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|'];
rad.sort((a, b) => (a.ram + a.runa + a.obraz).localeCompare(b.ram + b.runa + b.obraz)).forEach((x) => r.push('| ' + [x.id, x.runa, x.obraz, x.ram, x.slov, x.vet,
  x.obraz_cely ? 'ano' : 'ne', x.usek + '/' + x.slov_obrazu, x.vlastni_v1 + (x.vlastni_slova ? ' (' + x.vlastni_slova + ')' : ''),
  x.you + ' (' + x.you_konec + ')', x.jmeno, x.definice].join(' | ') + ' |'));
r.push('', '## Po ramenech', '', '| rameno | čtení s „you“ | „you“ celkem | obraz celý | ø vlastních slov v 1. větě | ø slov |', '|---|---|---|---|---|---|');
['A', 'B', 'C'].forEach((ram) => { const s = rad.filter((x) => x.ram === ram); const avg = (f) => (s.reduce((a, x) => a + f(x), 0) / s.length).toFixed(1);
  r.push('| ' + [ram, s.filter((x) => x.you).length + '/' + s.length, s.reduce((a, x) => a + x.you, 0), s.filter((x) => x.obraz_cely).length + '/' + s.length,
    avg((x) => x.vlastni_v1), avg((x) => x.slov)].join(' | ') + ' |'); });
fs.writeFileSync(path.join(H, 'mereni.md'), r.join(NL) + NL);
console.log(r.slice(-5).join(NL));
