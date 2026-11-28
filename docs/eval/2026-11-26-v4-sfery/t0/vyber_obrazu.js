// T0b, krok 3 — spojí strojové síto (sito.json) a dva soudce (obrazy_soudci.json) do krátkého výběru pro ownera. Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/t0/vyber_obrazu.js   → t0/vyber.md
// Pravidla (v2-v4-rozbor.md oddíl 5): nenese = vyřadit (shoda obou soudců) · dobrý = oba „nese“ · výborný vybírá jen owner.
// Pořadí kandidátů v runě: součet síly obou soudců, pak napětí v ději (K1.5), pak režim Land/Craft před „jiné“ (kostra 2.4).
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const sito = JSON.parse(fs.readFileSync(path.join(H, 'sito.json'), 'utf8'));
const klic = JSON.parse(fs.readFileSync(path.join(H, 'obrazy_klic.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(H, 'obrazy_soudci.json'), 'utf8'));
const rad = klic.map((k) => {
  const a = S.s1[k.id], b = S.s2[k.id], o = sito.find((x) => x.runa === k.rune && x.obraz === k.image);
  const shoda = (i) => (a[i] === b[i] ? a[i] : a[i] + ' / ' + b[i]);
  return { id: k.id, runa: k.rune, obraz: k.image, nese: shoda(0), rezim: shoda(1), dej: shoda(2), sila: a[3] + b[3],
    cteni: o ? o.cteni : 0, prevzato: o ? o.prevzato : null,
    stav: a[0] === 'nenese' && b[0] === 'nenese' ? 'nedostačující' : (a[0] === 'nese' && b[0] === 'nese' ? 'dobrý' : 'sporný') };
});
const skore = (r) => r.sila * 10 + (r.dej === 'ano' ? 3 : r.dej.includes('ano') ? 1 : 0) + (/^(Land|Craft)$/.test(r.rezim) ? 1 : 0);
const runy = ['Raidho', 'Gebo', 'Hagalaz', 'Kenaz', 'Isa'];
const radky = ['# T0b — krátký výběr obrazů v2 pro ownera (5 run), ' + new Date().toISOString().slice(0, 10), '',
  'Ze `sito.json` (stroj) a `obrazy_soudci.json` (dva slepí soudci). **Výborný vybíráš ty** — tady je jen pořadí podle soudců: síla (2–6 = součet',
  'obou soudců), napětí v ději (K1.5), režim. „nedostačující“ = oba soudci: obraz nenese význam runy. Strojem zastavené obrazy (útržky, „you“,',
  'dlouhé) jsou v `sito.md`.', ''];
runy.forEach((jm) => {
  const v = rad.filter((r) => r.runa === jm).sort((x, y) => skore(y) - skore(x));
  radky.push('## ' + jm, '', '| pořadí | obraz | síla | napětí v ději | režim | stav |', '|---|---|---|---|---|---|');
  v.forEach((r, i) => radky.push('| ' + [r.stav === 'dobrý' && i < 3 ? '**' + (i + 1) + '**' : i + 1, r.obraz, r.sila, r.dej, r.rezim, r.stav].join(' | ') + ' |'));
  radky.push('');
});
const pocty = (s) => rad.filter((r) => r.stav === s).length;
radky.push('Souhrn: dobrý ' + pocty('dobrý') + ' · sporný ' + pocty('sporný') + ' · nedostačující ' + pocty('nedostačující') + ' (z ' + rad.length + ').');
fs.writeFileSync(path.join(H, 'vyber.md'), radky.join(NL) + NL);
const shodaNese = rad.filter((r) => !r.nese.includes('/')).length, shodaRez = rad.filter((r) => !r.rezim.includes('/')).length;
console.log('shoda soudců: nese ' + shodaNese + '/' + rad.length + ' · režim ' + shodaRez + '/' + rad.length + ' · dobrý ' + pocty('dobrý') + ' · nedostačující ' + pocty('nedostačující'));
