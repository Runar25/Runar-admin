// JEDNA DEFINICE NA POJEM — kontrola rozporů v tom, CO JE CO (CODE-read 2026-12-13).
//
// PROČ: owner 2026-12-13: „asi by stálo za to tuhle konstrukci zkontrolovat, kde všude a jak je zapsaná, a sjednotit to … ne že si
// přečteš nějaký dokument, kde je to nějak zapsané, a v jiném je to zapsané zase jinak a pokaždé použiješ jinou definici. Jelikož tohle
// sám dodržovat nebude, udělej na to kontrolu.“ Spouštěč: Claude ve zprávě napsal, že druhy výkladu „nejsou tradice“, jako by
// tradice byla měřítko; Rúnar přitom tradiční ani historický výklad nedělá a ta definice nebyla zapsaná nikde celá (pět kousků
// v paměti, kostře V4, DECISIONS a postupu obrazu). Týž den Claude ownerovi poslal ukázku Lucerny 1 z oddílu labu, který už
// nesl ⛔ „nahradil oddíl 14“ — to řeší druhá polovina (uz_vime.js ukáže ⛔ NEPLATÍ).
//
// CO SE TU TVRDÍ (pro každý pojem v scripts/utils/pojmy.json → "definice"):
//   1. definice stojí na JEDNOM místě: v souboru `vlastnik` právě jeden blok <!-- definice:ID --> … <!-- /definice -->, neprázdný;
//      značka téhož ID v žádném jiném sledovaném souboru;
//   2. věta, která pojem definuje jinak (vzory `nesmi`), se v kánonu, paměti, kódu a na webu neobjeví — kromě řádku, který
//      ji popírá (ne, není, nebude, nikdy, bez, not, never…) nebo odkazuje na definici (definice:ID / název bloku).
// KDE: kořenové *.md kromě RUNAR_DECISIONS.md a RUNAR_EVAL_LOG.md (append-only historie) · memory/*.md · docs/postup-obraz.md · karty kostry (kostra/, rozcestník a karty V4) · hesla run docs/runy (bez záznamu pokusů) ·
//   docs/projekt-mapa.md · v2/*.js a v2/*.html (prompt a text pro uživatele) · web/site/**/*.html.
// NETVRDÍ: že najde každý rozpor — jinými slovy napsaná jiná definice projde. Proto má každý pojem i SPOUŠŤ: uz_vime.js
//   (běží před každým návrhem, Stop-hook ho vyžaduje) při shodě vytiskne platnou definici jako první, ať ji session vidí
//   dřív, než napíše svou. Nový rozpor, který kontrola minula → vzor do `nesmi` (síto se zahušťuje, jako CZ_SLOVA v ㉹).
//   Laby, archiv a zdroje se nekontrolují: jsou historie a rozhovory, ne kánon.
//
//   node scripts/verify_definice.js           · node scripts/verify_definice.js --test (kontrola sama sebe)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin').replace(/\\/g, '/') + '/';
const NEGACE = /(^|[^a-zá-ž])(ne|není|nejsou|nebude|nebudou|nedělá|neděláme|nikdy|bez|žádn\w*|not|never|no|don't|isn't)([^a-zá-ž]|$)/i;

function blok(text, id) {
  const re = new RegExp('<!-- definice:' + id + '\\b[^>]*-->([\\s\\S]*?)<!-- /definice -->', 'g');
  return [...text.matchAll(re)];
}
function soubory() {
  const out = [];
  const add = (rel) => { try { if (fs.statSync(ROOT + rel).isFile()) out.push(rel); } catch (e) {} };
  for (const f of fs.readdirSync(ROOT)) if (/\.md$/.test(f) && !/^RUNAR_(DECISIONS|EVAL_LOG)\.md$/.test(f)) add(f);
  try { for (const f of fs.readdirSync(ROOT + 'memory')) if (/\.md$/.test(f)) add('memory/' + f); } catch (e) {}
  add('docs/postup-obraz.md'); add('docs/projekt-mapa.md');
  // 2026-12-17 (CODE-read, owner H187: „tohle je komentoani a opravovani niceho. jak to ze se to deje“): karty kostry, rozcestník a karty V4,
  // hesla run a postupy jsou kánon, ale kontrola je nečetla — v rozcestníku V4 proto po opravě H183 zůstalo „✦ (Rune Seeker)“.
  add('docs/postup-zivotni-runa.md'); add('docs/eval/2026-11-26-v4-sfery/kostra-v4.md');
  const slozka = (d, re) => { try { for (const f of fs.readdirSync(ROOT + d)) if (re.test(f)) add(d + '/' + f); } catch (e) {} };
  slozka('kostra', /\.md$/); slozka('docs/eval/2026-11-26-v4-sfery/kostra-v4', /\.md$/); slozka('docs/runy', /^(?!.*\.zkouseno\.md$).*\.md$/);
  try { for (const f of fs.readdirSync(ROOT + 'v2')) if (/\.(js|html)$/.test(f)) add('v2/' + f); } catch (e) {}
  const web = (d) => { let e; try { e = fs.readdirSync(ROOT + d, { withFileTypes: true }); } catch (_) { return; }
    for (const x of e) { if (x.isDirectory()) web(d + '/' + x.name); else if (/\.html$/.test(x.name)) add(d + '/' + x.name); } };
  web('web/site');
  return out;
}
function zkontroluj(definice, cti, seznam) {
  const chyby = [];
  for (const d of definice) {
    const vl = cti(d.vlastnik);
    const b = vl == null ? [] : blok(vl, d.id);
    if (b.length !== 1) chyby.push(d.id + ': v ' + d.vlastnik + ' má být právě jeden blok <!-- definice:' + d.id + ' -->, je ' + b.length);
    else if (b[0][1].replace(/\s+/g, '').length < 40) chyby.push(d.id + ': blok definice v ' + d.vlastnik + ' je prázdný');
    const vzory = (d.nesmi || []).map((v) => new RegExp(v, 'iu'));   // u kvůli \p{L}: \w v JS neumí „í“ (samotest to chytil)
    for (const f of seznam) {
      const t = cti(f); if (t == null) continue;
      if (f !== d.vlastnik && t.includes('<!-- definice:' + d.id)) chyby.push(d.id + ': druhá definice v ' + f + ' (jediné místo je ' + d.vlastnik + ')');
      const uvnitr = new Set();
      if (f === d.vlastnik) for (const m of blok(t, d.id)) { const od = t.slice(0, m.index).split('\n').length; const n = m[0].split('\n').length; for (let i = od; i < od + n; i++) uvnitr.add(i); }
      t.split(/\r?\n/).forEach((r, i) => {
        if (uvnitr.has(i + 1)) return;
        for (const v of vzory) if (v.test(r) && !NEGACE.test(r) && !r.includes('definice:' + d.id) && !(d.nazev && r.includes(d.nazev)))
          chyby.push(d.id + ': ' + f + ':' + (i + 1) + ' definuje jinak („' + (r.match(v) || [''])[0] + '“) — oprav, nebo odkaž na ' + d.vlastnik + ' „' + (d.nazev || d.id) + '“');
      });
    }
  }
  return chyby;
}
function nacti() { return JSON.parse(fs.readFileSync(ROOT + 'scripts/utils/pojmy.json', 'utf8')).definice || []; }

if (process.argv.includes('--test')) {
  const D = [{ id: 'x', vlastnik: 'A.md', nazev: 'Jaké čtení', nesmi: ['tradi\\p{L}*\\s+výklad'] }];
  const ok = '<!-- definice:x -->\nRúnar nedělá tradiční výklad, runy jsou zdroj sil a čtení míří na dnešní život.\n<!-- /definice -->';
  const pripady = [
    ['čistý stav', { 'A.md': ok, 'B.md': 'Jiné téma.' }, 0],
    ['jiná definice jinde', { 'A.md': ok, 'B.md': 'Rúnar dělá tradiční výklad run.' }, 1],
    ['popření projde', { 'A.md': ok, 'B.md': 'Tohle není tradiční výklad.' }, 0],
    ['odkaz projde', { 'A.md': ok, 'B.md': 'Tradiční výklad → viz Jaké čtení.' }, 0],
    ['druhý blok', { 'A.md': ok, 'B.md': ok }, 1],
    ['chybí blok', { 'A.md': 'nic', 'B.md': '' }, 1],
  ];
  let spatne = 0;
  for (const [jm, fs_, cekam] of pripady) {
    const n = zkontroluj(D, (f) => fs_[f] == null ? null : fs_[f], Object.keys(fs_)).length;
    if ((n > 0) !== (cekam > 0)) { spatne++; console.log('✗ samotest „' + jm + '“: chyb ' + n + ', čekáno ' + cekam); }
  }
  console.log(spatne ? '✗ verify_definice --test: ' + spatne + ' případů špatně' : '✓ verify_definice --test: ' + pripady.length + ' případů sedí');
  process.exit(spatne ? 1 : 0);
}
const definice = nacti();
// Prázdný seznam = tiché zelené (§19.2): útok v čisté kopii bez dat prošel „✓ 0 pojmů“ (2026-12-13). Zmizí-li data, kontrola padá.
if (!definice.length) { console.log('✗ JEDNA DEFINICE NA POJEM: scripts/utils/pojmy.json nemá žádnou definici (data zmizela?)'); process.exit(1); }
const seznam = soubory();
const chyby = zkontroluj(definice, (f) => { try { return fs.readFileSync(ROOT + f, 'utf8'); } catch (e) { return null; } }, seznam);
for (const c of chyby) console.log('  ✗ ' + c);
console.log(chyby.length ? '✗ JEDNA DEFINICE NA POJEM: ' + chyby.length + ' rozporů (scripts/verify_definice.js)'
  : '✓ jedna definice na pojem: ' + definice.length + ' pojmů, ' + seznam.length + ' souborů bez rozporu');
process.exit(chyby.length ? 1 : 0);
