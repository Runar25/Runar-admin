// sedmz.js — jediné místo, kde se balí a rozbaluje archiv 7z s heslem. Heslo jde do 7z vstupem (stdin), nikdy argumentem.
//
// Proč (owner 2026-12-27, W-20): do té doby stálo na šesti místech `-p<heslo>` v příkazové řádce, kterou vidí každý program téhož
// uživatele; 2026-11-23 se tak heslo dostalo z výpisu procesů do přepisu session. Heslo samotné se neměnilo, staré archivy jdou otevřít dál.
// Jak se 7z ptá (změřeno 2026-12-27, 7z ze scoopu): `a … -p` chce heslo 2× (zadání a potvrzení), `t`, `x`, `e`, `l` BEZ `-p` 1×; samotné `-p`
// u čtení znamená prázdné heslo a archiv neotevře. Proto se po zabalení ověřuje i to, že BEZ hesla archiv otevřít nejde.
//   node scripts/utils/sedmz.js --test    samotest v dočasné složce s vymyšleným heslem; hlídá i to, že nikde ve scripts/ nezbylo `-p` + heslo
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const SEVENZ = process.env.RUNAR_7Z || path.join(os.homedir(), 'scoop', 'shims', '7z.exe');

function pust(args, vstup) {
  try { execFileSync(SEVENZ, args, { input: vstup, stdio: ['pipe', 'ignore', 'ignore'], windowsHide: true }); }
  catch (e) { throw new Error('7z ' + args[0] + ' selhalo (kód ' + (e.status == null ? e.code : e.status) + ')'); }   // e.message by nesl celý příkaz
}
function platne(heslo) {
  if (typeof heslo !== 'string' || !heslo || /[\r\n]/.test(heslo)) throw new Error('heslo archivu je prázdné nebo má víc řádků');
  return heslo + '\n';
}
function over(archiv, heslo) { pust(['t', archiv], platne(heslo)); }
// mx = stupeň komprese. Názvy souborů jsou šifrované také (-mhe=on).
function zabal(archiv, vstupy, heslo, mx) {
  const h = platne(heslo);
  pust(['a', '-t7z', '-mx=' + (mx || 3), '-mhe=on', '-p', archiv, ...vstupy], h + h + h);   // 3×: existující archiv chce heslo i na otevření
  over(archiv, heslo);
  let otevreny = false;
  try { pust(['l', archiv], '\n'); otevreny = true; } catch (_) {}
  if (otevreny) throw new Error('archiv ' + path.basename(archiv) + ' jde otevřít bez hesla');
}
// jen = názvy souborů, které stačí vytáhnout (naplocho, z celého archivu); bez nich se rozbalí všechno i se složkami
function rozbal(archiv, kam, heslo, jen) {
  pust([jen ? 'e' : 'x', '-y', '-o' + kam, archiv, ...(jen ? [...jen, '-r'] : [])], platne(heslo));
}

// `-p` slepené s čímkoli proměnným = heslo v příkazové řádce
const VADA = /['"]-p['"]\s*\+|[`]-p\$\{/;
function hledej(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'archive' && e.name !== 'node_modules') out = out.concat(hledej(p)); continue; }
    if (!/\.(js|mjs|py)$/.test(e.name) || /^_patch/.test(e.name) || p === __filename) continue;   // _patch* = místní, mimo git
    fs.readFileSync(p, 'utf8').split(/\r?\n/).forEach((r, i) => { if (VADA.test(r) && /7z|SEVENZ|hesl/i.test(r)) out.push(p + ':' + (i + 1)); });
  }
  return out;
}

function samotest() {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'sedmz-')), ok = [], chk = (jm, v) => ok.push([jm, !!v]);
  const padne = (f) => { try { f(); return false; } catch (_) { return true; } };
  const H = 'vymyslene-Heslo_123456', a = path.join(t, 'a.7z'), f = path.join(t, 'f.txt'), g = path.join(t, 'g.txt'), stary = path.join(t, 'stary.7z');
  try {
    fs.writeFileSync(f, 'první'); fs.writeFileSync(g, 'druhý');
    zabal(a, [f], H); zabal(a, [g], H);
    rozbal(a, path.join(t, 'ven'), H);
    chk('1. zabalí, přidá do existujícího a rozbalí', fs.readFileSync(path.join(t, 'ven', 'f.txt'), 'utf8') === 'první' && fs.readFileSync(path.join(t, 'ven', 'g.txt'), 'utf8') === 'druhý');
    rozbal(a, path.join(t, 'jen'), H, ['g.txt']);
    chk('2. vytáhne jen jmenovaný soubor', fs.readdirSync(path.join(t, 'jen')).join() === 'g.txt');
    chk('3. špatné heslo neotevře', padne(() => over(a, 'spatne')) && padne(() => rozbal(a, path.join(t, 'x'), 'spatne')));
    execFileSync(SEVENZ, ['a', '-t7z', '-mhe=on', '-p' + H, stary, f], { stdio: 'ignore' });   // archiv zabalený jako do 2026-12-27
    chk('4. starý archiv jde otevřít', !padne(() => over(stary, H)));
    chk('5. prázdné heslo a heslo s řádkem se odmítne', padne(() => zabal(path.join(t, 'b.7z'), [f], '')) && padne(() => zabal(path.join(t, 'b.7z'), [f], 'a\nb')));
    let zprava = ''; try { over(a, 'tajne-spatne'); } catch (e) { zprava = String(e.message) + String(e.stack); }
    chk('6. chybová hláška heslo nenese', zprava && !zprava.includes('tajne-spatne'));
    const vz = path.join(t, 'vzor'); fs.mkdirSync(vz); fs.writeFileSync(path.join(vz, 'v.js'), "execFileSync(SEVENZ, ['t', '-p' + h, a]);\n");
    chk('7. hledání pozná heslo v příkazu', hledej(vz).length === 1);
  } finally { fs.rmSync(t, { recursive: true, force: true }); }
  const zbylo = hledej(path.join(__dirname, '..'));
  chk('8. nikde ve scripts/ není heslo 7z v příkazové řádce' + (zbylo.length ? ': ' + zbylo.join(', ') : ''), !zbylo.length);
  for (const [jm, x] of ok) console.log((x ? 'OK    ' : 'FAIL  ') + jm);
  return ok.every(([, x]) => x) ? 0 : 1;
}

module.exports = { zabal, rozbal, over, SEVENZ };
if (require.main === module) process.exit(process.argv.includes('--test') ? samotest() : (console.log('node scripts/utils/sedmz.js --test'), 1));
