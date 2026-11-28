// Co už víme a co už je hotové — DŘÍV, než se ownerovi něco navrhne nebo nahlásí jako nález.
// KUKY 2026-10-07: „teď mi hlásíš spoustu starých věcí… jak to, že nevíš, co jsme už dělali?“ Doklad téhož dne: první průchod
// auditu promptu nahlásil devět typů vad — grey hour, roots, Blank i Berkana byly opravené 25.–28. 9., home-field 6. 10., „You see
// the room more clearly“ owner 25. 9. označil za NE-vadu a „podobu oblasti jen jednou“ 3. 10. zamítl (DECISIONS 2026-10-03 (4)).
// Všechno to stálo v RUNAR_DECISIONS / RUNAR_BACKLOG; nikdo se tam před hlášením nepodíval. Stop-hook (~/.claude/runar-zprava-check.py)
// proto zprávu s návrhem zastaví, když v témže tahu neběžel tenhle příkaz.
//
// Hledá pojmy (bez ohledu na velikost písmen a diakritiku) ve všech kanonických RUNAR_*.md v kořeni, CLAUDE.md,
// memory/*.md a v poznámkách ownerových hlášení v databázi (bug_reports.notes + stav). U každého nálezu ukáže, kam patří (datovaný
// záznam / sekce backlogu) a značku stavu, je-li na řádku: ✅ hotovo · ✖ není vada · ⏸ odloženo · [ ] otevřené.
// 2026-11-28 (CODE-tune, owner: „Já to hledat nebudu. Vy to hledáte na můj dotaz. Pokud je něco někde schované, dlouhé, že to celé ani
// nečtete, tak na to vytvoř systém. Všeho bude jen přibývat. Vy si nic nepamatujete.“): JEDNO hledání na všechno, co máme — kromě kánonu
// i (1) TVOJE SLOVA: každá ownerova zpráva ze všech přepisů CODE i Cowork, včetně všeho, co vložil (GPT, Gemini, PDF) — rejstřík
// scripts/utils/rejstrik_ownera.js (mimo repo, dočítá jen nové); (2) LABY docs/eval (README i rozbory); (3) ZDROJE docs/zdroje, konzultace
// labů, docs/inbox, soukrome/ a „Claude outputs/“ (Cowork) — poslední dvě jsou v .gitignore, repo je veřejné; (4) zbytek docs/archive.
// Řazení: řádek s víc RŮZNÝMI pojmy napřed, pak novější — s přibývajícími docy by jinak relevantní nález zapadl pod stovky jednoslovných.
// Nález ukazuje soubor:řádek a nadpis sekce → čti jen tu sekci (Read s offset), ne celý dlouhý doc.
//   node scripts/utils/uz_vime.js <pojem> [<pojem> …] [--bez-db] [--bez-konverzaci] [--max 12]
// Víc pojmů = hledá se kterýkoli z nich. Výstup jen do konzole.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..');
const argv = process.argv.slice(2);
const MAX = Number((argv[argv.indexOf('--max') + 1]) || 12) || 12;
const pojmy = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--max');
if (!pojmy.length) { console.log('použití: node scripts/utils/uz_vime.js <pojem> [<pojem> …] [--bez-db]'); process.exit(1); }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Bez diakritiky na obou stranách (2026-10-11): „zalozeni“ najde „založení“ a naopak.
const bezd = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const RE0 = new RegExp(pojmy.map((p) => esc(bezd(p))).join('|'), 'i');
const RE = { test: (t) => RE0.test(bezd(t)) };
const POJMY0 = pojmy.map((p) => bezd(p).toLowerCase());
const skore = (t) => { const n = bezd(t).toLowerCase(); return POJMY0.filter((p) => n.includes(p)).length; };
// Soubory pod složkou (rekurzivně), nejnovější cesta napřed (laby a zdroje nesou datum v názvu).
function pod(dir, re, out = []) {
  let e; try { e = fs.readdirSync(path.join(REPO, dir), { withFileTypes: true }); } catch (_) { return out; }
  for (const x of e) {
    const rel = dir + '/' + x.name;
    if (x.isDirectory()) { if (!/^(node_modules|\.git|__pycache__)$/.test(x.name)) pod(rel, re, out); }
    else if (re.test(x.name)) out.push(rel);
  }
  return out.sort().reverse();
}
const stav = (t) => /✅|\[x\]|HOTOVO|opraveno|ZAVŘENO|NASAZENO/i.test(t) ? '✅' : /✖|NENÍ vada|není vada/i.test(t) ? '✖' : /⏸|ODLOŽ/i.test(t) ? '⏸' : /\[ \]|ČEKÁ|otevřen/i.test(t) ? '[ ]' : '  ';

function hledej(soubor, nadpis) {
  let s; try { s = fs.readFileSync(path.join(REPO, soubor), 'utf8'); } catch (e) { return []; }
  const r = s.split(/\r?\n/), out = []; let h = '';
  for (let i = 0; i < r.length; i++) {
    if (nadpis.test(r[i])) h = r[i].replace(/^#+\s*/, '').slice(0, 110);
    if (RE.test(r[i])) out.push({ kde: soubor + ':' + (i + 1), h, stav: stav(r[i] + ' ' + (r[i - 1] || '')), radek: r[i].trim().slice(0, 170), skore: skore(r[i] + ' ' + h) });
  }
  return out;
}
const souhrn = [];
souhrn.push(['RUNAR_DECISIONS.md', hledej('RUNAR_DECISIONS.md', /^## \d{4}-\d{2}-\d{2}/)]);
souhrn.push(['RUNAR_BACKLOG.md', hledej('RUNAR_BACKLOG.md', /^#{2,3} /)]);
// Archiv hotových a zamítnutých položek BACKLOGu (2026-10-12, scripts/utils/backlog_uklid.py): bez něj by po přesunu „už je hotové“ nikdo
// nenašel. Pokračovací řádky položek značku nemají — v archivu je všechno uzavřené, takže bez ✖ se hlásí jako ✅.
// Od 2026-10-12 i uzavřené záznamy přesunuté celé (RUNAR_BACKLOG_kontrola-architektury.md) — seznam se odvozuje z adresáře, ne opisuje.
try {
  for (const f of fs.readdirSync(path.join(REPO, 'docs', 'archive')).filter((x) => /^RUNAR_BACKLOG_.*\.md$/.test(x)).sort())
    // Odložené (výzkum promptu, Vegvísir — owner 2026-10-12 „prompt prakticky hotovo“) nejsou hotové: bez vlastní značky ⏸, ne ✅.
    souhrn.push(['docs/archive/' + f, hledej('docs/archive/' + f, /^#{2,4} /).map((x) => Object.assign(x, { stav: (x.stav === '✖' || (/odlozene/.test(f) && x.stav === '✅')) ? x.stav : /odlozene/.test(f) ? '⏸' : '✅' }))]);
} catch (e) {}
souhrn.push(['RUNAR_EVAL_LOG.md', hledej('RUNAR_EVAL_LOG.md', /^## \d{4}-\d{2}-\d{2}/)]);
// Archivy měření (docs/archive/RUNAR_EVAL_LOG-*.md; 2026-11-19 odešlo 08-18→09-30) — bez nich by „už je změřeno“ po přesunu nikdo nenašel.
try {
  for (const f of fs.readdirSync(path.join(REPO, 'docs', 'archive')).filter((x) => /^RUNAR_EVAL_LOG-.*\.md$/.test(x)).sort())
    souhrn.push(['docs/archive/' + f, hledej('docs/archive/' + f, /^#{2,3} \d{4}-\d{2}-\d{2}/)]);
} catch (e) {}
souhrn.push(['RUNAR_DESIGN.md', hledej('RUNAR_DESIGN.md', /^#{2,3} /)]);
// Ostatní kanonické docy v kořeni — seznam se odvozuje, ne opisuje (2026-10-11: chyběly RUNAR_TREE, PRICING, POPISY_RUN, PRIVACY;
// pokyn ownera ve RUNAR_TREE.md §2 tak uz_vime nenašel ani se správným pojmem).
for (const f of fs.readdirSync(REPO).filter((x) => /^RUNAR_.*\.md$/.test(x)).sort())
  if (!['RUNAR_DECISIONS.md', 'RUNAR_BACKLOG.md', 'RUNAR_EVAL_LOG.md', 'RUNAR_DESIGN.md'].includes(f)) souhrn.push([f, hledej(f, /^#{1,3} /)]);
souhrn.push(['CLAUDE.md', hledej('CLAUDE.md', /^#{2,3} /)]);
const mem = []; try { for (const f of fs.readdirSync(path.join(REPO, 'memory'))) if (/\.md$/.test(f)) mem.push(...hledej('memory/' + f, /^name:|^# /)); } catch (e) {}
souhrn.push(['memory/', mem]);
// ── Vrstvy mimo kánon (2026-11-28, hlavička) ──
const TEXT = /\.(md|txt)$/i;
const vrstva = (jm, soubory) => souhrn.push([jm, [].concat(...soubory.map((f) => hledej(f, /^#{1,4} /))), true]);
vrstva('laby (docs/eval) — výzkum, ne kánon', pod('docs/eval', TEXT).filter((f) => !/\/konzultace\//.test(f)));
vrstva('zdroje — GPT, Gemini, Cowork, vložené texty (doslova; rozhodnutí je v kánonu)',
  pod('docs/zdroje', TEXT).concat(pod('docs/eval', TEXT).filter((f) => /\/konzultace\//.test(f)), pod('docs/inbox', TEXT), pod('soukrome', TEXT), pod('Claude outputs', TEXT)));
const KRYTO = /^docs\/archive\/(RUNAR_BACKLOG_|RUNAR_EVAL_LOG-)/;
vrstva('archiv (docs/archive) — historie', pod('docs/archive', TEXT).filter((f) => !KRYTO.test(f)));

let celkem = 0;
for (const [jm, hity, podleCesty] of souhrn) {
  if (!hity.length) continue;
  celkem += hity.length;
  // víc různých pojmů napřed; při shodě novější napřed — kánon roste na konec souboru, laby a zdroje nesou datum v cestě (pod() řadí od nejnovější)
  const poradi = podleCesty ? hity.slice() : hity.slice().reverse();
  const h = poradi.map((x, i) => [x, i]).sort((a, b) => (b[0].skore || 0) - (a[0].skore || 0) || a[1] - b[1]).map((x) => x[0]).slice(0, MAX);
  console.log('\n## ' + jm + ' — ' + hity.length + ' nálezů' + (hity.length > MAX ? ' (ukázáno ' + MAX + ': nejvíc pojmů, pak nejnovější)' : ''));
  for (const x of h) console.log(' ' + x.stav + ' ' + x.kde + (x.h ? '  [' + x.h + ']' : '') + '\n      ' + x.radek);
}
// Tvoje slova: rejstřík ownerových zpráv (dočte nové přepisy, ~1 s). Selže-li, řekne to — ticho by znamenalo „owner nic neřekl“.
if (!argv.includes('--bez-konverzaci')) {
  try {
    const o = require('./rejstrik_ownera.js').hledejOwner(pojmy);
    if (o.length) {
      celkem += o.length;
      console.log('\n## tvoje slova (owner v přepisech CODE i Cowork, i vložené texty) — ' + o.length + ' zpráv' + (o.length > MAX ? ' (ukázáno ' + MAX + ': nejvíc pojmů, pak nejnovější)' : ''));
      for (const x of o.slice(0, MAX)) console.log('    ' + (x.cas || '?').slice(0, 16).replace('T', ' ') + ' · ' + x.zdroj + ' ' + x.sid
        + (x.delka > 2000 ? ' · dlouhá zpráva (' + x.delka + ' znaků) — celá: najdi_v_konverzacich.js' : '') + '\n      …' + x.ukazka + '…');
    }
  } catch (e) { console.log('\n(tvoje slova nenačtena: ' + String(e.message).slice(0, 120) + ' — zkus node scripts/utils/najdi_v_konverzacich.js)'); }
}
if (!argv.includes('--bez-db')) {
  try {
    const kde = pojmy.map((p) => "message ilike '%" + p.replace(/'/g, "''") + "%' or notes ilike '%" + p.replace(/'/g, "''") + "%'").join(' or ');
    const sql = 'select left(id::text, 8) as id, created_at::date as den, status, left(coalesce(notes, \'\'), 160) as notes, left(message, 120) as message from bug_reports where '
      + kde + ' order by created_at desc limit ' + MAX;
    const src = cp.execSync('supabase db query --linked "' + sql.replace(/"/g, '\\"') + '"', { cwd: REPO, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    const j = JSON.parse(src.slice(src.search(/[\[{]/))); const rows = Array.isArray(j) ? j : j.rows;
    if (rows.length) {
      celkem += rows.length;
      console.log('\n## hlášení v databázi — ' + rows.length + ' (stav: new = nikdo nečetl · triaged = přečteno · fixed = hotovo)');
      for (const r of rows) console.log(' ' + (r.status === 'fixed' ? '✅' : r.status === 'triaged' ? '[ ]' : ' ●') + ' ' + r.den + ' ' + r.id + ' ' + r.status
        + (r.notes ? '\n      poznámka: ' + String(r.notes).replace(/\s+/g, ' ') : '') + '\n      hlášení: ' + String(r.message || '').replace(/\s+/g, ' '));
    }
  } catch (e) { console.log('\n(hlášení z databáze nenačtena: supabase CLI)'); }
}
console.log('\n' + (celkem ? 'Celkem ' + celkem + ' nálezů pro: ' + pojmy.join(' · ') + ' — hotové (✅) a zamítnuté (✖) ownerovi znovu nenavrhuj.'
  : 'Nic nenalezeno pro: ' + pojmy.join(' · ') + ' — zkus jiná slova (anglický termín, jméno runy, číslo verze).'));
