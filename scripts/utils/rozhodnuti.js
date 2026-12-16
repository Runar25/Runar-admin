// rozhodnuti.js — jedno místo, odkud nástroje v JS čtou celou historii rozhodnutí (CODE-tune 2026-12-16).
// Proč: RUNAR_DECISIONS.md drží jen poslední dny, starší záznamy přesouvá scripts/utils/rozhodnuti.py do docs/archive/RUNAR_DECISIONS-RRRR-MM.md  doc-links:ok 2026-12-16 záměrně: vzor jména archivu, ne soubor
// (owner 2026-12-15: „decision přece nemůže mít 15 000!!“). Kdo potřebuje celou historii (jednoznačná čísla, zrušené záznamy, hledání),
// čte ji odsud, ne přímo ze souboru — jinak by po přesunu tiše viděl jen týden.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const HLAVNI = 'RUNAR_DECISIONS.md';
const ARCHIV = 'docs/archive';
const JMENO = /^RUNAR_DECISIONS-\d{4}-\d{2}\.md$/;
const ZAZNAM = /^## \d{4}-\d{2}-\d{2}\b/;

// Archivní soubory v pořadí (relativní cesty) — nejstarší první, hlavní soubor na konci.
function soubory(root) {
  let a = [];
  try { a = fs.readdirSync(path.join(root, ARCHIV)).filter((f) => JMENO.test(f)).sort().map((f) => ARCHIV + '/' + f); } catch (e) { /* bez archivu */ }
  return a.concat([HLAVNI]);
}
// Celá historie jako jeden text (hlavičky archivů vynechány — začínají až prvním záznamem).
function bezHlavicky(t) {
  const r = t.split(/\r?\n/);
  const i = r.findIndex((l) => ZAZNAM.test(l));
  return i < 0 ? '' : r.slice(i).join('\n');
}
function textVse(root) {
  return soubory(root).map((s) => {
    const t = fs.readFileSync(path.join(root, s), 'utf8');
    return s === HLAVNI ? t : bezHlavicky(t);
  }).join('\n');
}
// Totéž v revizi gitu (pre-push porovnává se serverem): archiv v té revizi + hlavní soubor.
function textVRevizi(root, rev) {
  const g = (a) => { try { return cp.execSync('git ' + a, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { return ''; } };
  const arch = g('ls-tree --name-only ' + rev + ' ' + ARCHIV + '/').split('\n').map((x) => x.trim()).filter((x) => JMENO.test(path.basename(x))).sort();
  return arch.map((s) => bezHlavicky(g('show ' + rev + ':"' + s + '"'))).concat([g('show ' + rev + ':"' + HLAVNI + '"')]).join('\n');
}
module.exports = { HLAVNI, ARCHIV, JMENO, soubory, textVse, textVRevizi };
