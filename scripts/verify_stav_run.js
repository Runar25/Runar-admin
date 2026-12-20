// verify_stav_run.js — stav run (docs/kostra/stav-run.md) sedí se záznamy pokusů, hesly a appkou; útoky na skladač (Rúnar V4, 2026-12-20, H201).
// Proč: stav runy se skládá strojem (scripts/utils/stav_runy.js), aby session i owner viděli fázi a otázky bez ptaní; kdyby se po zápisu do
// záznamu nepřesložil, ukazoval by starý stav tiše — proto FAIL, dokud se nepustí --zapis.
//   node scripts/verify_stav_run.js        · --test = útoky na skladač
const { spawnSync } = require('child_process'), path = require('path');
const s = path.join(__dirname, 'utils', 'stav_runy.js');
const r = spawnSync('node', [s, process.argv.includes('--test') ? '--test' : '--over'], { encoding: 'utf8' });
process.stdout.write(r.stdout || '');
process.stderr.write(r.stderr || '');
process.exit(r.status === null ? 1 : r.status);
