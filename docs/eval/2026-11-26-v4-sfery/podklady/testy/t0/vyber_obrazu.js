// T0b, krok 3 — spojí strojové síto (sito.json), kontrolu tvaru (docs/postup-obraz.md 3.1), krok A (kdo koná, co se stane; kamera;
// personifikace), krok B (mechanismus runy podle 2.2 + útěcha u těžké runy, J5) a dva soudce síly (obrazy_soudci.json) do přehledu
// pro ownera. Nic nevolá.   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t0/vyber_obrazu.js   → t0/vyber.md
// 2026-11-28 oprava (konfrontace s Gemini, owner „konfrontuj to“): první verze řadila podle mé vlastní otázky „napětí v ději = akce“, která
// četla K1.5 špatně (postup-obraz 2.2: u Isy je dějem samo zastavení) a vynechala kroky postupu 3.1 a 3.4(a) i kontrolu útěchy u těžkých run.
// Pořadí teď: vady (útěcha, mechanismus „ne“, personifikace, červená tvaru) dolů; pak mechanismus ano > částečně; pak síla.
'use strict';
const fs = require('fs'), path = require('path');
const H = __dirname, NL = String.fromCharCode(10);
const klic = JSON.parse(fs.readFileSync(path.join(H, 'obrazy_klic.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(H, 'obrazy_soudci.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(H, 'krokA_soudce.json'), 'utf8')).vysledek;
const B = JSON.parse(fs.readFileSync(path.join(H, 'krokB_soudce.json'), 'utf8')).vysledek;
// kontrola tvaru (python docs/eval/2026-09-26-obrazy/kontrola_tvaru.py, 2026-11-28): červené a žluté nálezy podle textu obrazu
const TVAR = {
  'Hail rakes the hayfield in June and is gone before the sky clears.': '🔴 přesný čas „in June“ (výjimka jen když slovo nese runu)',
  'The pond has iced over and waits without asking for anything.': '🟡 sloveso stání „waits“',
  'The boat lies frozen in at the harbour, and the fjord beyond it is open water.': '🟡 sloveso stání „lies“',
  'In the night the gale tore the old fence down, and the field lies open.': '🟡 sloveso stání „lies“',
  'A single lamp burns over the workbench.': '🟡 sloveso stání „burns“',
  "After the storm the neighbours dig out each other's doors, first one house, then the other.": '🟡 osoba „neighbours“ — zaslouží si místo?',
};
const rad = klic.map((k) => {
  const a = S.s1[k.id], b = S.s2[k.id], ka = A[k.id], kb = B[k.id];
  const vady = [];
  if (a[0] === 'nenese' && b[0] === 'nenese') vady.push('nenese význam (oba soudci)');
  if (kb[1] === 'ano') vady.push('útěcha u těžké runy (J5)');
  if (kb[0] === 'ne') vady.push('děj není mechanismus runy');
  if (ka[3] === 'ano') vady.push('personifikace');
  const tvar = TVAR[k.image] || '';
  if (tvar.startsWith('🔴')) vady.push('tvar: ' + tvar.slice(2).trim());
  return { id: k.id, runa: k.rune, obraz: k.image, sila: a[3] + b[3], rezim: a[1] === b[1] ? a[1] : a[1] + '/' + b[1],
    mech: kb[0], kamera: ka[2], tvar, vady, proc: kb[2] };
});
const skore = (r) => (r.vady.length ? -100 : 0) + (r.mech === 'ano' ? 20 : r.mech === 'castecne' ? 10 : 0) + r.sila;
const runy = ['Raidho', 'Gebo', 'Hagalaz', 'Kenaz', 'Isa'];
const radky = ['# T0b — obrazy v2 pro 5 run, opravené pořadí podle postupu pro obrazy (2026-11-28)', '',
  'Zdroj: `sito.json` (stroj), kontrola tvaru (`docs/postup-obraz.md` 3.1), krok A — kdo koná a co se stane, test kamery (`krokA_soudce.json`),',
  'krok B — je děj mechanismus runy (2.2) a útěcha u těžké runy (`krokB_soudce.json`), síla 2–6 od dvou soudců (`obrazy_soudci.json`).',
  '**Výborný vybíráš ty.** Kamera = návrh Gemini (3 s bez vypravěče) — jen pro informaci, ne vada.', ''];
runy.forEach((jm) => {
  const v = rad.filter((r) => r.runa === jm).sort((x, y) => skore(y) - skore(x));
  radky.push('## ' + jm, '', '| # | obraz | mechanismus | síla | režim | kamera | vady / pozor |', '|---|---|---|---|---|---|---|');
  v.forEach((r, i) => radky.push('| ' + [i + 1, r.obraz, r.mech, r.sila, r.rezim, r.kamera,
    (r.vady.length ? '✘ ' + r.vady.join('; ') : '') + (r.tvar && !r.tvar.startsWith('🔴') ? (r.vady.length ? ' · ' : '') + r.tvar : '')].join(' | ') + ' |'));
  radky.push('');
});
fs.writeFileSync(path.join(H, 'vyber.md'), radky.join(NL) + NL);
console.log('s vadou ' + rad.filter((r) => r.vady.length).length + ' · bez vady ' + rad.filter((r) => !r.vady.length).length + ' (z ' + rad.length + ')');
