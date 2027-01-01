// T4 — strojové měření 24 čtení (README.md). Nic nevolá.   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t4/mereni.js → mereni.md
// Po řadách: slovo emoce ve čtení · slova z řádku tónu (ozvěna) · „you“ · počet slov · tvar poslední věty (otázka?) · začátek poslední věty ·
// ozvěna cíle konce (J2 „everyday“, J1 „ordinary life“). K tomu všechna čtení podle řady k přečtení.
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const mapa = Object.fromEntries(fs.readFileSync(path.join(H, 'mapa.txt'), 'utf8').trim().split(/\r?\n/).map((l) => { const p = l.trim().split(/\s+/); return [p[0], p.slice(1)]; }));
const cteni = JSON.parse(fs.readFileSync(path.join(H, 'cteni.json'), 'utf8'));
const vety = (t) => String(t).split(/(?<=[.?!])\s+/).filter(Boolean);
// Slova emocí (devítka 4V1 + běžná synonyma) a slova z řádků tónu (zneni.md)
const EMOCE = /\b(heavy|heaviness|hollow|foggy|tense|tension|restless|burning|shifting|hopeful|hope|light-hearted|sad|sadness|grief|anxious|anxiety|fear|afraid|joy|joyful|lonely|calm|anger|angry|worried|worry)\b/gi;
const TON = /\b(slow(ly)?|plain(ly)?|spare|steady|low|unhurried|taut|direct|brisk(ly)?|straight|quick(ly)?|light|curious|curiosity|breathe|breath|warmth|warm|open|glad|easy)\b/gi;
const RADA = { tizi: 'tíží', napina: 'napíná', otvira: 'otvírá', bez: 'bez emoce' };
const rad = cteni.map((c) => { const [jm, typ3, konec, ton, humor] = mapa[c.id]; const [runa, rd, z] = jm.split('-'); const v = vety(c.text); const po = v[v.length - 1] || '';
  return { id: c.id, runa, rd, z, typ3, konec, ton, humor, text: c.text, slov: c.text.split(/\s+/).length,
    emoce: (c.text.match(EMOCE) || []).map((w) => w.toLowerCase()), tonova: (c.text.match(TON) || []).map((w) => w.toLowerCase()),
    you: /\b(you|your)\b/i.test(c.text), otazka: /\?\s*$/.test(c.text.trim()), zacatek: po.split(/\s+/).slice(0, 3).join(' '),
    everyday: /everyday|every day/i.test(po), ordinary: /ordinary/i.test(po) }; });
const r = ['# T4 — strojové měření (generuje `mereni.js`)', '',
  '| řada | slovo emoce | slova z řádku tónu (čtení / slova) | „you“ | ø slov | konec otázkou | „everyday“ v konci | „ordinary“ v konci |', '|---|---|---|---|---|---|---|---|'];
Object.keys(RADA).forEach((rd) => { const a = rad.filter((x) => x.rd === rd);
  r.push('| ' + [RADA[rd], a.filter((x) => x.emoce.length).length + '/6' + (a.some((x) => x.emoce.length) ? ' (' + a.flatMap((x) => x.emoce).join(', ') + ')' : ''),
    a.filter((x) => x.tonova.length).length + '/6 (' + (a.flatMap((x) => x.tonova).join(', ') || '—') + ')', a.filter((x) => x.you).length,
    (a.reduce((s, x) => s + x.slov, 0) / a.length).toFixed(0), a.filter((x) => x.otazka).length + '/6', a.filter((x) => x.everyday).length, a.filter((x) => x.ordinary).length].join(' | ') + ' |'); });
r.push('', '**Začátky poslední věty:** ' + rad.map((x) => '*' + x.zacatek + '*').join(' · '), '');
r.push('## Všechna čtení podle řady (poslední věta tučně; v závorce druh věty 3, tvar konce, znění tónu)', '');
Object.keys(RADA).forEach((rd) => { r.push('### ' + RADA[rd], '');
  rad.filter((x) => x.rd === rd).sort((a, b) => (a.runa + a.z).localeCompare(b.runa + b.z)).forEach((x) => { const v = vety(x.text);
    r.push('- **' + x.runa + ' ' + x.z + '** (' + x.id + ', ' + x.typ3 + ', ' + x.konec + ', ' + x.ton + (x.humor === 'humor' ? ', humor' : '') + ') — ' + v.slice(0, -1).join(' ') + ' **' + v[v.length - 1] + '**'); });
  r.push(''); });
fs.writeFileSync(path.join(H, 'mereni.md'), r.join(NL) + NL);
console.log(r.slice(2, 9).join(NL));
