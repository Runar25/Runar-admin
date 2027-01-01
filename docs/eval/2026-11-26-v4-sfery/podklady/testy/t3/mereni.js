// T3 — strojové měření 24 čtení (README.md). Nic nevolá.   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t3/mereni.js → mereni.md
// Po cestách D1–D4: nese klíčové slovo runy (měřák EVAL_LOG 2026-09-09) · jméno runy ve větě 2 · začátek věty 2 (konstrukce) · nejdelší úsek
// věty 2 ze zdroje P09 „strany“ (ozvěna zdroje, hlavně D4) · „you“ · „in a life“ · konec (začátky). K tomu všechna čtení k přečtení.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, NL = String.fromCharCode(10);
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.document = { getElementById: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js']) vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
const RUNES = vm.runInContext('RUNES', S);
const P09 = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/data-5-run.json', 'utf8'));
const mapa = Object.fromEntries(fs.readFileSync(path.join(H, 'mapa.txt'), 'utf8').trim().split(/\r?\n/).map((l) => { const p = l.trim().split(/\s+/); return [p[0], p.slice(1)]; }));
const cteni = JSON.parse(fs.readFileSync(path.join(H, 'cteni.json'), 'utf8'));
const vety = (t) => String(t).split(/(?<=[.?!])\s+/).filter(Boolean);
const slova = (s) => String(s).toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
function nejdelsi(a, b) { const x = slova(a), y = slova(b); let best = 0;
  for (let i = 0; i < x.length; i++) for (let j = 0; j < y.length; j++) { let k = 0; while (x[i + k] && x[i + k] === y[j + k]) k++; if (k > best) best = k; } return best; }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CESTA = { D1: 'D1 definice jako ve v2', D2: 'D2 definice stránky (sféry)', D3: 'D3 zákon z obrazu', D4: 'D4 dvě strany' };
const rad = cteni.map((c) => {
  const [jm, konec, sl] = mapa[c.id]; const [runa, d, z] = jm.split('-'); const v = vety(c.text);
  const k = String(RUNES.find((r) => r.n === runa).k).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  return { id: c.id, runa, d, z, konec, sl, text: c.text, v2: v[1] || '',
    kw: k.some((w) => new RegExp('\\b' + esc(w), 'i').test(c.text)),
    jmenoV2: new RegExp('\\b' + runa + '\\b').test(v[1] || ''), jmeno: (c.text.match(new RegExp('\\b' + runa + '\\b', 'g')) || []).length,
    p09: nejdelsi(v[1] || '', P09[runa].strany.map((o) => o.t).join(' . ')),
    you: /\b(you|your)\b/i.test(c.text), inalife: /in a life/i.test(c.text) };
});
const r = ['# T3 — strojové měření (generuje `mereni.js`)', '', '| cesta | klíčové slovo runy v čtení | jméno runy ve větě 2 | ø nejdelší úsek věty 2 ze zdroje P09 | „you“ | „in a life“ |', '|---|---|---|---|---|---|'];
['D1', 'D2', 'D3', 'D4'].forEach((d) => { const a = rad.filter((x) => x.d === d);
  r.push('| ' + [CESTA[d], a.filter((x) => x.kw).length + '/6', a.filter((x) => x.jmenoV2).length + '/6', (a.reduce((s, x) => s + x.p09, 0) / a.length).toFixed(1) + ' slov',
    a.filter((x) => x.you).length, a.filter((x) => x.inalife).length].join(' | ') + ' |'); });
r.push('', '## Všechna čtení podle cesty (věta 2 tučně)', '');
['D1', 'D2', 'D3', 'D4'].forEach((d) => { r.push('### ' + CESTA[d], '');
  rad.filter((x) => x.d === d).sort((a, b) => (a.runa + a.z).localeCompare(b.runa + b.z)).forEach((x) => {
    const v = vety(x.text); r.push('- **' + x.runa + ' ' + x.z + '** (' + x.id + ', konec ' + x.konec + ') — ' + v[0] + ' **' + v[1] + '** ' + v.slice(2).join(' ')); });
  r.push(''); });
fs.writeFileSync(path.join(H, 'mereni.md'), r.join(NL) + NL);
console.log(r.slice(2, 8).join(NL));
