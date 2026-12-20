// verify_backlog_prehled.js — přehled otevřených položek BACKLOGu (docs/stav/backlog-prehled.md) sedí s RUNAR_BACKLOG.md a rozbor položek
// drží na ukázkách. Smoke ㊢. Skladač a důvod: scripts/utils/backlog_prehled.js (DECISIONS 2026-12-20 (10)).
//   node scripts/verify_backlog_prehled.js
'use strict';
const { spawnSync } = require('child_process'), path = require('path');
const sk = path.join(__dirname, 'utils', 'backlog_prehled.js');
let spatne = 0;
for (const arg of ['--test', '--over']) {
  const r = spawnSync('node', [sk, arg], { encoding: 'utf8', env: process.env });
  const out = ((r.stdout || '') + (r.stderr || '')).trim();
  if (r.status !== 0) { spatne++; console.log(out.split('\n').filter((l) => /FAIL|CHYBÍ/.test(l)).join('\n') || ('FAIL  backlog_prehled.js ' + arg + ' exit ' + r.status)); }
}
console.log(spatne ? 'FAIL  přehled BACKLOGu: nesedí nebo samotest padá — node scripts/utils/backlog_prehled.js --zapis'
  : 'OK    přehled BACKLOGu: docs/stav/backlog-prehled.md sedí s RUNAR_BACKLOG.md, samotest rozboru položek OK');
process.exit(spatne ? 1 : 0);
