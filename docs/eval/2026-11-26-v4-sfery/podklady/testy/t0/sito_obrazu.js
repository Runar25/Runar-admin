// T0b — strojové síto obrazů v2 pro prvních 5 run (plan-testu.md T0; owner 2026-11-28 „začít pěti runami“). Nic nevolá.
//   node docs/eval/2026-11-26-v4-sfery/podklady/testy/t0/sito_obrazu.js <cteni.json>
// <cteni.json> = výstup `supabase db query` (readings s prompt_draws.image pro těch 5 run). ⚠️ Jsou to čtení SKUTEČNÝCH LIDÍ a repo je
// veřejné → soubor zůstává mimo repo (scratchpad / ~/runar-eval) a do repa jde jen souhrn po obrazech bez textu čtení (t0/sito.json, sito.md).
// Co síto měří u každého obrazu z banky (EN):
//   celá věta (velké písmeno … tečka) · „you/your“ v obraze (V4 je ve 3. osobě) · slov · kolik úhlů obraz unese (P21, znacky-obraz-uhel.json)
//   · ze skutečných čtení: kolik jich z obrazu vzniklo, kolik slov obrazu model převzal (podíl) a nejdelší doslovný úsek.
// Značku Land / Craft / jiné stroj nedává — to je úsudek (soudce, pak owner).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const H = __dirname, NL = String.fromCharCode(10);
const S = { console: { log() {}, warn() {}, error() {} } };
S.window = S; S.globalThis = S; S.document = { getElementById: () => null, querySelector: () => null };
vm.createContext(S);
for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js'])
  vm.runInContext(fs.readFileSync(ROOT + '/v2/' + f, 'utf8'), S);
const IMGS = vm.runInContext('RUNE_IMAGES', S);
const RUNY = ['Raidho', 'Gebo', 'Hagalaz', 'Kenaz', 'Isa'];
const vstup = process.argv[2];
if (!vstup) { console.error('chybí soubor se čteními'); process.exit(1); }
const cteni = JSON.parse(fs.readFileSync(vstup, 'utf8')).rows.filter((r) => r.lang === 'en');
const znacky = JSON.parse(fs.readFileSync(ROOT + '/docs/eval/2026-11-23-kostra-cteni/obraz-uhel/znacky-obraz-uhel.json', 'utf8'));

const norm = (s) => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const FUNKCNI = new Set('the a an and of to in on at by for with from into over is it its as that this be are was or but not no one its their'.split(' '));
const obsah = (s) => norm(s).split(' ').filter((w) => w && !FUNKCNI.has(w));
function nejdelsiUsek(a, b) {   // nejdelší společný úsek slov (doslovné převzetí)
  const x = norm(a).split(' '), y = norm(b).split(' '); let best = 0;
  for (let i = 0; i < x.length; i++) for (let j = 0; j < y.length; j++) { let k = 0; while (x[i + k] && x[i + k] === y[j + k]) k++; if (k > best) best = k; }
  return best;
}
const vysl = [];
RUNY.forEach((jm) => {
  IMGS.filter((r) => r[0] === jm).forEach((r) => {
    const text = String(r[3]).trim();
    const z = znacky.find((x) => norm(x.image) === norm(text));
    const unese = z ? Object.keys(z.supplies || {}).filter((k) => String(z.supplies[k] || '').trim()).length : null;
    const moje = cteni.filter((c) => c.rune_name === jm && norm(c.img) === norm(text));
    const ow = obsah(text);
    const podil = moje.map((c) => { const t = new Set(obsah(c.text)); return ow.filter((w) => t.has(w)).length / (ow.length || 1); });
    const useky = moje.map((c) => nejdelsiUsek(text, c.text));
    vysl.push({
      runa: jm, obraz: text, vyznam: r[5], druh: r[6], obdobi: r[1],
      cela_veta: /^[A-Z].*\.$/.test(text), you: /\byou(r|rs|rself)?\b/i.test(text), slov: text.split(/\s+/).length,
      unese_uhlu: unese, cteni: moje.length,
      prevzato: moje.length ? +(podil.reduce((a, b) => a + b, 0) / moje.length).toFixed(2) : null,
      nejdelsi_usek: moje.length ? Math.max(...useky) : null,
    });
  });
});
const pravidla = (o) => {   // strojové síto: co zastaví obraz pro V4 hned (s důvodem); ostatní jde k soudcům
  const d = [];
  if (!o.cela_veta) d.push('útržek, ne věta');
  if (o.you) d.push('„you“ v obraze (V4 3. osoba — přepsat, nebo vyřadit)');
  if (o.slov > 20) d.push('dlouhý (> 20 slov)');
  if (o.unese_uhlu === 0) d.push('neunese žádný úhel (P21) — obraz je spíš myšlenka');
  return d;
};
vysl.forEach((o) => { o.sito = pravidla(o); });
fs.writeFileSync(path.join(H, 'sito.json'), JSON.stringify(vysl, null, 1));
const md = ['# T0b — strojové síto obrazů v2 (5 run), ' + new Date().toISOString().slice(0, 10), '',
  'Generuje `sito_obrazu.js` ze banky v2 a ze skutečných čtení (jen čísla, bez textů čtení — čtení jsou lidí). EN. „převzato“ = podíl ' +
  'plnovýznamových slov obrazu, která stojí ve čtení; „úsek“ = nejdelší doslovný úsek. Značku Land/Craft dávají soudci, ne stroj.', '',
  '| runa | obraz | význam | slov | úhly | čtení | převzato | úsek | síto |', '|---|---|---|---|---|---|---|---|---|',
  ...vysl.map((o) => '| ' + [o.runa, o.obraz, o.vyznam, o.slov, o.unese_uhlu ?? '—', o.cteni, o.prevzato ?? '—', o.nejdelsi_usek ?? '—',
    o.sito.length ? '✘ ' + o.sito.join('; ') : 'k soudcům'].join(' | ') + ' |')];
fs.writeFileSync(path.join(H, 'sito.md'), md.join(NL) + NL);
const k = vysl.filter((o) => !o.sito.length).length;
console.log('obrazů ' + vysl.length + ' · ke soudcům ' + k + ' · zastaveno ' + (vysl.length - k) + ' · čtení EN ' + cteni.length);
