// Jednorázově (2026-11-28): založí knihovna/obrazy.json z výsledků T0 (t0/sito.json, krokA, krokB, obrazy_soudci) a z ownerových odpovědí
// téhož dne. Pravidla první známky (soudci + stroj) jsou níž; owner je pak může kdykoli přepsat přes znamky.js dej. Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/knihovna/zaloz_z_t0.js      (odmítne přepsat existující obrazy.json — historie se nesmí ztratit)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, T0 = path.join(H, '..', 't0');
const OUT = path.join(H, 'obrazy.json');
if (fs.existsSync(OUT)) { console.error('obrazy.json už existuje — známky měň přes znamky.js dej'); process.exit(1); }
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js'])
  vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
const IMGS = vm.runInContext('RUNE_IMAGES', S);
const rd = (f) => JSON.parse(fs.readFileSync(path.join(T0, f), 'utf8'));
const sito = rd('sito.json'), klic = rd('obrazy_klic.json'), SO = rd('obrazy_soudci.json'), A = rd('krokA_soudce.json').vysledek, B = rd('krokB_soudce.json').vysledek;
const D0 = '2026-11-28';
const hist = (znamka, proc, kdo = 'soudci+stroj') => ({ datum: D0, kdo, znamka, proc });
const OWNER = {   // ownerovy odpovědi 2026-11-28 (chat) k obrazům
  'The power goes out in the storm, and everything that runs by itself stops.': { proc: '„hagalaz je technicky správný“ (k výpadku proudu)' },
  'The clock on the wall has stopped and no one has wound it.': { znamka: 'B', proc: '„hodiny se mi celkem líbily. zatím necháme“ (B = výklad labu)' },
  'Hail rakes the hayfield in June and is gone before the sky clears.': { proc: '„in June“ — „zůstat“' },
  'Under the ice the stream can still be heard.': { znamka: '?', proc: '„fakt nevím. musí se to ukázat jako dobré čtení později“' },
};
const pocet = {};
const obrazy = sito.map((o) => {
  pocet[o.runa] = (pocet[o.runa] || 0) + 1;
  const row = IMGS.find((r) => r[0] === o.runa && String(r[3]).trim() === o.obraz);
  const k = klic.find((x) => x.rune === o.runa && x.image === o.obraz);
  const p = { id: o.runa.toLowerCase() + '-v2-' + String(pocet[o.runa]).padStart(2, '0'), runa: o.runa, en: o.obraz, is: row ? row[2] : null,
    vyznam: o.vyznam, puvod: 'banka v2 (RUNE_IMAGES)', rezim: null, mechanismus: null, sila: null, stitky: [], historie: [] };
  if (o.sito.length) {   // zastaveno strojem
    if (o.sito.some((s) => /útržek/.test(s))) p.historie.push(hist('X', 'útržek, ne věta — obraz V4 je jedna věta (kostra 2.28)'));
    else { p.historie.push(hist('D', o.sito.join('; '))); if (o.you) p.stitky.push('you-prepsat'); }
    return p;
  }
  const id = String(k.id), s1 = SO.s1[id], s2 = SO.s2[id], ka = A[id], kb = B[id];
  p.rezim = s1[1] === s2[1] ? s1[1] : s1[1] + '/' + s2[1]; p.mechanismus = kb[0]; p.sila = s1[3] + s2[3];
  let z, proc;
  if (s1[0] === 'nenese' && s2[0] === 'nenese') { z = 'X'; proc = 'nenese význam runy (oba soudci)'; }
  else if (kb[1] === 'ano') { z = 'X'; proc = 'útěcha u těžké runy (J5): ' + kb[2]; p.stitky.push('utecha'); }
  else if (/windless snowfall/.test(o.obraz)) { z = 'X'; proc = 'postup-obraz 3.2: vzor vady („sníh zakrývá všechno“ není nehybnost)'; }
  else if (ka[3] === 'ano') { z = 'D'; proc = 'personifikace: ' + ka[1]; p.stitky.push('personifikace'); }
  else if (kb[0] === 'ano' && p.sila >= 5) { z = 'B'; proc = 'mechanismus runy ano, síla ' + p.sila + '/6'; }
  else if (kb[0] === 'ano' && p.sila >= 3) { z = 'C'; proc = 'mechanismus runy ano, síla ' + p.sila + '/6'; }
  else if (kb[0] === 'castecne' && p.sila >= 5) { z = 'C'; proc = 'mechanismus jen částečně (' + kb[2] + '), síla ' + p.sila + '/6'; }
  else { z = 'D'; proc = 'mechanismus ' + kb[0] + ', síla ' + p.sila + '/6'; }
  if (/in June/.test(o.obraz) && z === 'X') { z = 'B'; }
  if (/in June/.test(o.obraz)) { proc = 'mechanismus runy ano, síla ' + p.sila + '/6; kontrola tvaru: přesný čas „in June“'; p.stitky.push('presny-cas'); }
  if (o.runa === 'Raidho' && kb[0] === 'castecne') p.stitky.push('chybi-pohyb');
  if (/power cut|power goes out/.test(o.obraz)) p.stitky.push('dnesni-slovo');
  p.historie.push(hist(z, proc));
  const ow = OWNER[o.obraz];
  if (ow) p.historie.push({ datum: D0, kdo: 'owner', znamka: ow.znamka || null, proc: ow.proc });   // bez známky = ownerova poznámka
  if (/Under the ice/.test(o.obraz)) p.stitky.push('mozna-utecha');
  return p;
});
fs.writeFileSync(OUT, JSON.stringify({ _co: 'Knihovna obrazů V4 se známkou u zdroje — viz README.md. Měň přes znamky.js dej, ne ručně.', obrazy }, null, 1));
console.log('obrazů ' + obrazy.length);
