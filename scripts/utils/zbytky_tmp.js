// Zbytky po přerušené záloze nebo zkoušce obnovy: rozbalená, NEZAŠIFROVANÁ data v dočasné složce (CODE-tune 2026-12-30).
// Proč: oba skripty si složku po sobě mažou, ale vypnutý počítač nebo zabitý proces to nestihne. 29. 12. tak zůstala složka s osobními údaji
// a nikdo o ní nevěděl. Další běh proto napřed uklidí, co po předchozích zbylo.
// Maže jen složky s naším jménem starší než dvě hodiny (běžící zálohu nechá) a jen ty, které vznikly od PLATI_OD — o starší rozhoduje owner (T-45).
//   node scripts/utils/zbytky_tmp.js --test
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const JMENO = /^runar-(zaloha|obnova)-[A-Za-z0-9]{6}$/, PLATI_OD = Date.parse('2026-12-30T00:00:00Z'), STARI_MS = 2 * 3600e3;
function uklidZbytky(log, kde = os.tmpdir(), ted = Date.now()) {
  const smazano = [];
  for (const j of fs.readdirSync(kde)) {
    if (!JMENO.test(j)) continue;
    const p = path.join(kde, j);
    try {
      const s = fs.lstatSync(p);
      if (!s.isDirectory() || s.mtimeMs < PLATI_OD || ted - s.mtimeMs < STARI_MS) continue;
      fs.rmSync(p, { recursive: true, force: true });
      smazano.push(j); log('smazán nezašifrovaný zbytek přerušeného běhu: ' + j);
    } catch (e) { log('zbytek ' + j + ' nejde smazat: ' + String(e.message).slice(0, 120)); }
  }
  return smazano;
}
module.exports = { uklidZbytky };
if (require.main === module && process.argv.includes('--test')) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'zbytky-test-')), ted = Date.parse('2027-01-05T03:33:00Z');
  const zaloz = (j, kdy) => { fs.mkdirSync(path.join(d, j)); fs.writeFileSync(path.join(d, j, 'a.json'), '[]'); fs.utimesSync(path.join(d, j), new Date(kdy), new Date(kdy)); };
  zaloz('runar-zaloha-abc123', '2027-01-04T03:33:00Z'); zaloz('runar-obnova-Abc123', '2027-01-04T03:33:00Z'); zaloz('runar-zaloha-bezici'.slice(0, 19), '2027-01-05T03:00:00Z');
  zaloz('runar-zaloha-stary1', '2026-12-29T09:35:00Z'); zaloz('runar-prohlizece', '2027-01-01T00:00:00Z'); zaloz('jina-zaloha-abc123', '2027-01-01T00:00:00Z');
  const v = uklidZbytky(() => {}, d, ted).sort().join(), zbylo = fs.readdirSync(d).sort().join();
  fs.rmSync(d, { recursive: true, force: true });
  const ok = v === 'runar-obnova-Abc123,runar-zaloha-abc123' && zbylo === 'jina-zaloha-abc123,runar-prohlizece,runar-zaloha-bezici,runar-zaloha-stary1';
  console.log((ok ? 'OK    ' : 'FAIL  ') + 'zbytky záloh: starší než dvě hodiny pryč, běžící, starší než pravidlo a cizí složky zůstanou · ' + v + ' | ' + zbylo);
  process.exit(ok ? 0 : 1);
}
