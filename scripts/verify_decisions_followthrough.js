// §16 output B — kontrola na MECHANISMUS, ne na obsah.
//
// Když záznam v RUNAR_DECISIONS.md řekne `Affected doc(s): X`, musí se X opravit.
// Do 2026-07-18 se ta půlka pravidla systematicky neplnila: práce se udělala,
// rozhodnutí zapsalo, doc zůstal špatně. Audit toho dne našel 97 rozporů nad ~12
// fakty — a tenhle nesplněný řádek byl jejich zdroj. Ostatní kontroly (⑭ mrtvé
// pojmy, ⑫ soubory mimo git) chytají NÁSLEDKY; tahle chytá příčinu.
//
// JAK: pro každý `Affected doc(s):` zjistí přes git blame commit, kterým ten řádek
// vznikl, a ověří, že každý jmenovaný soubor byl od té chvíle (včetně) aspoň jednou
// commitnutý. Nesoudí OBSAH opravy — na to stroj nemá. Soudí jen, že se doc vůbec
// pohnul; „zapsal jsem rozhodnutí a doc jsem nechal být" je to, co chytá.
//
// ZPĚTNĚ NEVYMÁHÁ. Záznamy starší než ENFORCE_FROM se jen vypíšou jako informace —
// retroaktivně trestat historii by znamenalo červenou, kterou nikdo nemůže opravit,
// a taková kontrola se do týdne vypne.
//
//   node scripts/verify_decisions_followthrough.js
const { execSync } = require('child_process');
const fs = require('fs');

const R    = (process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin') + '';
const DOC  = 'RUNAR_DECISIONS.md';
const ENFORCE_FROM = '2026-07-18';   // den, kdy pravidlo vzniklo (§20)

const git = (cmd) => execSync('git ' + cmd, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 26 });

const lines = fs.readFileSync(R + '/' + DOC, 'utf8').split('\n');

// ── NOSIČ A TYP OWNEROVY CITACE (2026-12-03, CODE-tune; owner „13. ano“ a „12. všude“; DECISIONS 2026-12-03 (7)) ──────────────────
// Proč: ze 121 ownerových stížností bydlelo porušené pravidlo 34× v CLAUDE.md / docs / DECISIONS a 24× z toho bylo zapsané, ale ve
// chvíli práce neukázané (DECISIONS 2026-12-03 (6)). Rozhodnutí v DECISIONS je historie; pravidlo, které má platit dál, potřebuje NOSIČ.
// A ownerova otázka nebo pochybnost se zapisovala jako rozhodnutí (memory ownerovo-slovo-neni-spec, porušeno 4×).
// Od NOSIC_FROM musí každý záznam mít:
//   - **Nosič:** co pravidlo drží — cesta ke kontrole / hooku / nástroji / paměti (musí existovat), § CLAUDE.md (musí existovat),
//     nebo „žádný — <proč>“ (jednorázová změna, nic trvalého).
//   - **Rozhodl:** s typem ownerovy věty: rozhodnutí · pokyn · směr · otázka · pochybnost · příklad · hodnocení · stížnost · přemýšlení.
//     Typ „rozhodnutí“ / „pokyn“ u citací, které jsou samé otázky (končí „?“), neprojde — otázka není rozhodnutí.
const NOSIC_FROM = '2026-12-04';
const TYPY = /(?<![\p{L}])(rozhodnutí|pokyn\p{L}*|směr\p{L}*|otázk\p{L}*|pochybnost\p{L}*|příklad\p{L}*|hodnocení|stížnost\p{L}*|přemýšlení)/iu;
function kontrolaNosice(radky, existuje) {
  const vady = []; let zaznam = null;
  const konec = () => {
    if (!zaznam || zaznam.datum < NOSIC_FROM) return;
    const z = zaznam, kde = 'RUNAR_DECISIONS.md:' + z.radek + ' (' + z.datum + ')';
    if (!z.nosic) vady.push(kde + ' — chybí řádek „- **Nosič:** …“ (co pravidlo drží, nebo „žádný — proč“)');
    else {
      const hodnota = z.nosic.replace(/^- \*\*Nosič:\*\*\s*/, '').trim();
      const cesty = (hodnota.match(/[\w./-]+\.(?:js|py|json|md|mjs|ts|sh)(?![\w])/g) || []);
      const para = (hodnota.match(/§\s?(\d+)/g) || []).map((p) => p.replace(/\D/g, ''));
      if (!/^žádný\s+—\s+\S/.test(hodnota) && !cesty.length && !para.length)
        vady.push(kde + ' — Nosič „' + hodnota.slice(0, 50) + '“ nejmenuje soubor ani §, ani „žádný — proč“');
      cesty.filter((c) => !existuje.soubor(c)).forEach((c) => vady.push(kde + ' — Nosič jmenuje ' + c + ', který v repu není'));
      para.filter((p) => !existuje.para(p)).forEach((p) => vady.push(kde + ' — Nosič jmenuje §' + p + ', který v CLAUDE.md není'));
    }
    if (!z.rozhodl) vady.push(kde + ' — chybí řádek „- **Rozhodl:** …“');
    else {
      const typ = z.rozhodl.match(TYPY);
      if (!typ) vady.push(kde + ' — Rozhodl neříká, čím ownerova věta je (rozhodnutí / pokyn / směr / otázka / pochybnost / příklad / hodnocení / stížnost / přemýšlení)');
      const cit = (z.rozhodl.match(/„[^“]*“/g) || []).map((c) => c.slice(1, -1).trim());
      if (typ && /^(rozhodnutí|pokyn)/i.test(typ[1]) && cit.length && cit.every((c) => /\?\s*$/.test(c)))
        vady.push(kde + ' — ownerova citace je otázka, ale Rozhodl ji vede jako „' + typ[1] + '“ (otázka není rozhodnutí — memory ownerovo-slovo-neni-spec)');
    }
  };
  radky.forEach((l, i) => {
    const h = l.match(/^## (\d{4}-\d{2}-\d{2})\b/);
    if (h) { konec(); zaznam = { datum: h[1], radek: i + 1, nosic: null, rozhodl: null }; return; }
    if (!zaznam) return;
    if (/^- \*\*Nosič:\*\*/.test(l)) zaznam.nosic = l;
    if (/^- \*\*Rozhodl:\*\*/.test(l)) zaznam.rozhodl = l + ' ' + (radky[i + 1] && /^\s{2}\S/.test(radky[i + 1]) ? radky[i + 1] : '');
  });
  konec();
  return vady;
}
const CLAUDE_TXT = fs.existsSync(R + '/CLAUDE.md') ? fs.readFileSync(R + '/CLAUDE.md', 'utf8') : '';
const EXISTUJE = {
  soubor: (c) => fs.existsSync(R + '/' + c) || fs.existsSync(R + '/scripts/' + c) || fs.existsSync(R + '/scripts/utils/' + c)
    || fs.existsSync(R + '/hooks/claude/' + c) || fs.existsSync(R + '/memory/' + c),
  para: (p) => new RegExp('### §' + p + '\\b').test(CLAUDE_TXT) || new RegExp('§' + p + '→').test(CLAUDE_TXT),
};
if (process.argv.includes('--test-nosic')) {
  // životní cyklus záznamu: starý bez nosiče projde · nový bez nosiče / se špatným nosičem / bez typu / otázka jako rozhodnutí neprojde
  const ex = { soubor: (c) => c === 'scripts/verify_x.js' || c === 'CLAUDE.md', para: (p) => p === '20' };
  const Z = (d, nos, roz) => ['## ' + d + ' (1) — x', '', roz === undefined ? '- **Rozhodl:** owner (pokyn) *„udělej to“*' : roz, nos === undefined ? '- **Nosič:** scripts/verify_x.js' : nos];
  const P = [
    ['starý záznam bez nosiče projde', Z('2026-12-03', '', '- **Rozhodl:** owner *„x?“*'), 0],
    ['nový se správným nosičem a typem projde', Z('2026-12-04'), 0],
    ['nosič § existující projde', Z('2026-12-04', '- **Nosič:** CLAUDE.md §20'), 0],
    ['nosič „žádný — proč“ projde', Z('2026-12-04', '- **Nosič:** žádný — jednorázová oprava textu'), 0],
    ['bez řádku Nosič neprojde', Z('2026-12-04', ''), 1],
    ['nosič s neexistujícím souborem neprojde', Z('2026-12-04', '- **Nosič:** scripts/neni.js'), 1],
    ['nosič s neexistujícím § neprojde', Z('2026-12-04', '- **Nosič:** §99'), 1],
    ['nosič bez souboru, §, i „žádný“ neprojde', Z('2026-12-04', '- **Nosič:** budu si pamatovat'), 1],
    ['Rozhodl bez typu neprojde', Z('2026-12-04', undefined, '- **Rozhodl:** owner *„udělej to“*'), 1],
    ['otázka vedená jako rozhodnutí neprojde', Z('2026-12-04', undefined, '- **Rozhodl:** owner (rozhodnutí) *„nemůže to být jinak?“*'), 1],
    ['otázka vedená jako otázka projde', Z('2026-12-04', undefined, '- **Rozhodl:** CODE-tune na ownerovu otázku *„nemůže to být jinak?“*'), 0],
  ];
  let zle = 0;
  for (const [jm, txt, ma] of P) { const n = kontrolaNosice(txt.filter((x) => x !== ''), ex).length; const ok = ma ? n > 0 : n === 0; if (!ok) zle++; console.log((ok ? 'OK    ' : 'FAIL  ') + jm + (ok ? '' : ' (vad ' + n + ')')); }
  console.log(zle ? 'FAIL  samotest nosiče: ' + zle + ' z ' + P.length : 'OK    samotest nosiče: ' + P.length + ' stavů');
  process.exit(zle ? 1 : 0);
}
const NOSIC_VADY = kontrolaNosice(lines, EXISTUJE);
if (NOSIC_VADY.length) {
  console.log('FAIL  záznam DECISIONS bez nosiče nebo s ownerovou větou bez typu (od ' + NOSIC_FROM + '):');
  NOSIC_VADY.forEach((v) => console.log('  · ' + v));
  process.exit(1);
}
if (process.argv.includes('--jen-nosic')) { console.log('OK    záznamy DECISIONS mají nosiče a druh ownerovy věty'); process.exit(0); }   // před commitem (rychle_kontroly.py)

// `Affected doc(s): CLAUDE.md §2 · memory/MEMORY.md · runar-config.js`
// 2026-12-01: + json/mjs a hranice za příponou — „golden_baseline.json“ se dřív četlo jako „golden_baseline.js“ (FAIL „není v gitu“).
const NAME = /[\w./-]+\.(?:md|json|mjs|js|ts|py|sql)(?![\w])/g;
const targets = [];
lines.forEach((line, i) => {
  if (!/Affected doc\(s\)/i.test(line)) return;
  const names = (line.match(NAME) || []).filter(n => n !== DOC);
  if (names.length) targets.push({ line: i + 1, names: [...new Set(names)] });
});

if (!targets.length) {
  console.log('OK    žádný `Affected doc(s)` řádek k ověření');
  process.exit(0);
}

// CACHE SPLNĚNÝCH ŘÁDKŮ (2026-11-28, CODE-tune, owner „9. udělej sám“ k rozboru pomalého pushe): blame 757 řádků = 3 dávky po ~2,5 s
// a průchod celou historií ~1,8 s při každém smoke (pod zátěží smoke až 20 s). DECISIONS se jen připisuje a splněný slib zůstane splněný
// (historie jen roste), takže řádek, který jednou prošel, se příště jen přečte z cache. Klíč = číslo řádku + jeho přesný text: změněný
// nebo posunutý řádek cache mine a zkontroluje se znovu (miss stojí jen blame, nikdy falešný průchod). Nesplněné (FAIL) se necachují —
// můžou se splnit pozdějším commitem docu. Cache se zahodí, když se změní tenhle skript (otisk VERZE). Soubor ve společném .git (sdílí ho
// i čistá kopie pre-push). Nejde-li cache číst ani zapsat, kontrola jede celá jako dřív.
const path = require('path');
const VERZE = require('crypto').createHash('sha1').update(fs.readFileSync(__filename)).digest('hex');
let CACHE_P = null, cache = {};
try {
  CACHE_P = path.resolve(R, execSync('git rev-parse --git-common-dir', { cwd: R, encoding: 'utf8' }).trim(), 'runar-followthrough-cache.json');
  const c = JSON.parse(fs.readFileSync(CACHE_P, 'utf8'));
  if (c.verze === VERZE && c.radky) cache = c.radky;
} catch (e) { /* bez cache */ }
const klic = (t) => t.line + '\t' + lines[t.line - 1];
const novaCache = {};

// RYCHLOST (2026-10-10, CODE-read — kontrola architektury; CODE-tune hlásil smoke 30+ min): dřív `git blame -L n,n` zvlášť
// pro každý z ~340 řádků nad souborem o 9 000 řádcích, plus `show`/`log` znovu pro tytéž commity a soubory. Teď JEDEN blame celého
// souboru a JEDEN průchod historií (`git log --name-only`) místo `show`/`log`/`ls-files` pro každý řádek. Změřeno: 575 s → 5 s.
// Ověřeno týž den: výstup na repu shodný a v testovacím repu obě verze chytí tentýž nesplněný slib a pustí splněný.
let _blame = null;
function blameOf(lineNo) {
  if (!_blame) {
    _blame = {};
    let out = '';
    // 2026-10-13 (CODE-read, owner „3. ano, podívej se“ na pomalé smoke): blame jen řádků, které kontrola čte (-L n,n po dávkách 300 —
    // příkaz bez shellu, ať nenarazí na délku řádku), ne celého souboru o 11 000 řádcích. Změřeno: 3,8 s → 2,2 s; výstup porcelain má
    // čísla řádků celého souboru, parser níž beze změny.
    try {
      const { spawnSync } = require('child_process');
      const kBlame = targets.filter((t) => !cache[klic(t)]);   // jen řádky, které cache nezná
      for (let k = 0; k < kBlame.length; k += 300) {
        const args = ['blame', '--line-porcelain'];
        for (const t of kBlame.slice(k, k + 300)) args.push('-L', t.line + ',' + t.line);
        args.push('--', DOC);
        const r = spawnSync('git', args, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 26 });
        if (r.status !== 0) throw new Error(r.stderr || 'git blame selhal');
        out += r.stdout;
      }
    } catch (e) { return null; }
    const shaTime = {};
    let cur = null;
    for (const l of out.split('\n')) {
      const h = l.match(/^([0-9a-f]{40}) \d+ (\d+)/);
      if (h) { cur = { sha: h[1], line: +h[2] }; continue; }
      const at = l.match(/^author-time (\d+)$/);
      if (at && cur) shaTime[cur.sha] = new Date(+at[1] * 1000).toISOString().slice(0, 10);
      if (l.startsWith('\t') && cur) { _blame[cur.line] = cur.sha; cur = null; }
    }
    for (const k of Object.keys(_blame)) _blame[k] = { sha: _blame[k], when: shaTime[_blame[k]] || '?' };
  }
  return _blame[lineNo] || null;
}
// Jeden průchod historií: commit → soubory, soubor (basename) → časy commitů (lokální čas jako `git log --since`),
// a seznam souborů v gitu. Nahrazuje `git show`/`git log --since`/`git ls-files` pro každý řádek zvlášť.
let _hist = null;
function hist() {
  if (_hist) return _hist;
  _hist = { files: {}, times: [], tracked: [] };
  const out = git('log --format=@@%H@%cd --date=format-local:%Y-%m-%dT%H:%M:%S --name-only');
  let cur = null;
  for (const l of out.split('\n')) {
    if (l.startsWith('@@')) { const [h, d] = l.slice(2).split('@'); cur = { h, d }; _hist.files[h] = []; continue; }
    if (!l.trim() || !cur) continue;
    _hist.files[cur.h].push(l.trim());
    _hist.times.push([l.trim(), cur.d]);   // cesta + čas; maska "*název" jako u git log -- "*${base}"
  }
  _hist.tracked = git('ls-files').split('\n').map((f) => f.trim()).filter(Boolean);
  return _hist;
}

// Den rozhodnutí = nadpis záznamu, ne den uložení řádku (2027-01-02, CODE-tune): záznam o rozhodnutí z 1. 1. uložený po půlnoci hlásil nesplněný
// slib, ač se docy změnily týž den jako rozhodnutí. Nadpis smí být nejvýš o den starší, jinak by staré datum splnilo cokoli.
function denRozhodnuti(line, when) {
  for (let i = line - 1; i >= 0; i--) {
    const m = lines[i].match(/^## (20\d\d-\d\d-\d\d)\b/);
    if (m) { const o = (Date.parse(when) - Date.parse(m[1])) / 864e5; return o > 0 && o <= 1 ? m[1] : when; }
  }
  return when;
}

const stale = [], legacy = [];

for (const t of targets) {
  const kc = cache[klic(t)];
  if (kc) {
    novaCache[klic(t)] = kc;
    for (const n of kc.legacy || []) legacy.push({ doc: DOC + ':' + t.line, when: kc.when, sha: kc.sha, name: n, exists: true });
    continue;
  }
  // commit, kterým ten řádek vznikl
  const bi = blameOf(t.line);
  if (!bi) continue;
  const sha = bi.sha, when = bi.when, den = denRozhodnuti(t.line, when);
  const staleDriv = stale.length, legacyDriv = legacy.length;
  // Rozepsaný, ještě nezacommitovaný řádek: blame vrací samé nuly. Nelze soudit slib,
  // který zatím není v historii — a hlavně: PRÁVĚ TEĎ ho autor možná plní. Kontrola
  // ho uvidí při dalším běhu, až bude commitnutý. (Chyba nalezena 2026-07-19: bez
  // tohohle guard hlásil vlastní rozepsanou opravu jako porušení.)
  if (/^0+$/.test(sha)) continue;

  // soubory dotčené TÍMŽ commitem se počítají jako splněné
  let sameCommit = [];
  sameCommit = hist().files[sha] || [];

  for (const name of t.names) {
    const base = name.split('/').pop();
    if (sameCommit.some(f => f.endsWith(base))) continue;

    // Pohnul se ten doc v DEN rozhodnutí nebo po něm?
    //
    // Schválně podle DATA, ne podle předků commitu. Původní verze ptala
    // `git log <sha>..HEAD` — jenže jakákoli pozdější editace toho řádku
    // (překlep, doplnění dalšího docu) přepsala blame na nový commit a tím
    // RESETOVALA HODINY: splněné sliby najednou spadly mimo okno a guard
    // hlásil porušení u práce, která byla dávno hotová. Našlo se to 2026-07-19
    // hned první opravou vlastního záznamu.
    //
    // Kompromis, který tím beru vědomě: doc commitnutý dřív TÝŽ den se počítá
    // jako splněný. Volnější, ale nikdy nelže obráceně — a falešný poplach je
    // u kontroly, která má běžet před každým commitem, dražší než průchod.
    let after = '';
    after = hist().times.some(([f, d]) => f.endsWith(base) && d >= den + 'T00:00:00') ? 'ano' : '';
    if (after) continue;

    // existuje ten soubor vůbec?
    let exists = true;
    exists = hist().tracked.some((f) => f.endsWith(base));

    const hit = { doc: DOC + ':' + t.line, when, sha: sha.slice(0, 7), name, exists };
    (when >= ENFORCE_FROM ? stale : legacy).push(hit);
  }
  if (stale.length === staleDriv) {   // řádek bez nesplněného slibu → do cache (i s informativními historickými nálezy)
    novaCache[klic(t)] = { sha: sha.slice(0, 7), when, legacy: legacy.slice(legacyDriv).map((h) => h.name) };
  }
}
if (CACHE_P) {
  try {
    const tmp = CACHE_P + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ verze: VERZE, radky: novaCache }));
    fs.renameSync(tmp, CACHE_P);
  } catch (e) { /* cache je jen zrychlení */ }
}

if (legacy.length) {
  console.log('ℹ  ' + legacy.length + ' historických `Affected doc(s)` bez následné opravy (před '
              + ENFORCE_FROM + ', nevymáhá se):');
  const by = {};
  legacy.forEach(h => { (by[h.when] = by[h.when] || []).push(h.name); });
  Object.keys(by).sort().forEach(d => console.log('     ' + d + '  →  ' + [...new Set(by[d])].join(' · ')));
}

if (stale.length) {
  console.log('\nFAIL  rozhodnutí slíbilo opravu docu, která se nestala:');
  for (const h of stale) {
    console.log('  · ' + h.doc + ' (' + h.when + ', ' + h.sha + ') jmenuje ' + h.name
                + (h.exists ? '' : '  — a ten soubor navíc není v gitu'));
  }
  console.log('\n  Buď ten doc oprav, nebo — pokud oprava opravdu není potřeba — vyškrtni ho');
  console.log('  z řádku `Affected doc(s)`. Nesplněný slib je horší než žádný.');
  process.exit(1);
}

console.log('OK    §16 output B: ' + targets.length + ' rozhodnutí, každý jmenovaný doc se po něm pohnul');
process.exit(0);
