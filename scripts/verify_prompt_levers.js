// Dojde KAŽDÁ per-čtení páka na KAŽDOU cestu? (§13 přenesené na prompt)
//
// PROČ EXISTUJE — audit promptu 2026-08-17/18 našel čtyři vady a ANI JEDNA nebyla ve znění:
//   · `ÁVARP` (rod oslovení) mělo 6 ze 7 islandských cest — u životní runy si model rod
//     čtenáře volil sám, ačkoli system prompt říká „kynid er tilgreint í ÁVARP; fylgdu því"
//   · úhel čtení má 1 ze 7 cest, ačkoli páteř slibuje „každé čtení z jiného úhlu"
//   · shrine přebil celý jazyk a do islandštiny posílal „Respond only in English"
//   · `journey` byl zakázaný dvakrát a pokaždé jinak
// Všechno našel ČLOVĚK čtením. Pravidlo, které musí hlídat člověk, dřív nebo později spadne
// na ownera (CLAUDE.md) — tohle je z něj kontrola.
//
// JAK: páky se NEVYPISUJÍ znovu — čtou se z `gen_batch.js` (`WITHOUT`), který je jejich
// jediným seznamem (§18). Funkční páka se ve vm obalí špionem (přispěla = vrátila neprázdné),
// řádková se hledá podle markeru z packu TÉ CESTY — stejně jako `gen_batch --without`.
//
// ⚠️ DVĚ VĚCI, KTERÉ MĚŘIDLO NEJDŘÍV HLÁSILO ŠPATNĚ (a proto se sem píšou):
//   1. `voice` má v gen_batch `sys: true` — bydlí v SYSTÉMOVÉM promptu, ne v uživatelském.
//      První verze ho hledala v user promptu a hlásila „NE" u všech sedmi cest. Systémové
//      páky se proto měří zvlášť, na `buildSysPrompt`, a jsou pro všechny cesty společné.
//   2. Marker řádkové páky se bral vždy z `RP_SINGLE`, takže u ostatních packů minul
//      i to, co tam je. Každá cesta má teď svůj pack.
//
// CO JE CHYBA: kontrola NEříká „všude musí být všechno". Některé mezery jsou rozhodnuté.
// Chyba je ZMĚNA proti mapě níž: páka přestala docházet tam, kam dřív docházela, nebo se
// objevila tam, kde být nemá. Přesně tak zmizelo ÁVARP a nikdo si toho nevšiml.
//
//   node scripts/verify_prompt_levers.js
//   node scripts/verify_prompt_levers.js --mapa      (jen vypíše mapu, nic neporovnává)
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = process.env.RUNAR_ROOT || 'C:/Users/zkuku/Downloads/Runar-admin';
const V2 = path.join(ROOT, 'v2');
const JEN_MAPA = process.argv.includes('--mapa');

// ── seznam pák: JEDINÝ zdroj je gen_batch.js ─────────────────────────────
function paky() {
  const zdroj = fs.readFileSync(path.join(ROOT, 'scripts', 'utils', 'gen_batch.js'), 'utf8');
  const zac = zdroj.indexOf('const WITHOUT = {');
  if (zac < 0) return null;
  const kus = zdroj.slice(zac, zdroj.indexOf('};', zac));
  const out = [];
  const re = /^\s*(\w+):\s*\{([^\n]*)$/gm;
  let m;
  while ((m = re.exec(kus))) {
    const telo = m[2];
    const d = /(line|fn):\s*'([^']+)'/.exec(telo);
    if (!d) continue;
    out.push({ klic: m[1], druh: d[1], co: d[2], sys: /sys:\s*true/.test(telo) });
  }
  return out.length ? out : null;
}

function svet(lang) {
  const S = { console: { log() {}, warn() {}, error() {} } };
  S.window = S; S.globalThis = S; S.lang = lang;
  S.document = { getElementById: () => null, querySelector: () => null };
  vm.createContext(S);
  for (const f of ['runar-config.js', 'runar-runes.js', 'runar-utils.js', 'runar-character.js']) {
    vm.runInContext(fs.readFileSync(path.join(V2, f), 'utf8'), S);
  }
  return S;
}

// Vstup musí být PLNÝ, jinak páka mlčí kvůli chybějícímu vstupu a ne kvůli zapojení.
function vstup(S, lang) {
  const R = vm.runInContext('RUNES', S);
  const pole = (jm) => (vm.runInContext('typeof ' + jm + ' !== "undefined" ? ' + jm + ' : {}', S) || {})[lang] || [];
  return {
    runy: R.slice(0, 9),
    u: { name: 'Anna', area: pole('AREAS')[0], seeking: pole('SEEKS')[0],
         // 2026-08-23: R[3] byla MEZI tazenymi (slice 0-9) -> cocka u 5+ run spravne
         // ustoupila a spion hlasil 'nedochazi' — kontrola merila vlastni fixture
         // (§19.3), na cemz stala falesna vyjimka i BACKLOG polozka. Runa MIMO devitku:
         intention: pole('INTENTIONS')[0], question: '', lifeRune: R[10] },
  };
}

// cesta → builder + JEJÍ pack (kvůli markerům řádkových pák)
const CESTY = [
  ['single',    'RP_SINGLE',    (S, u, r, l) => S.buildReadingPrompt(u, r[0], l, null)],
  ['norns',     'RP_NORNS',     (S, u, r, l) => S.buildNornsPrompt(u, r.slice(0, 3), l, null)],
  ['kriz',      'RP_KRIZ',      (S, u, r, l) => S.buildKrizPrompt(u, r.slice(0, 5), l, null)],
  ['horseshoe', 'RP_HORSESHOE', (S, u, r, l) => S.buildHorseshoePrompt(u, r.slice(0, 7), l, null)],
  ['yggdrasil', 'RP_YGGDRASIL', (S, u, r, l) => S.buildYggdrasilPrompt(u, r.slice(0, 9), l, null)],
  ['ask',       'RP_ASK',       (S, u, r, l) => S.buildAskPrompt('Fyrri lestur.', 'Spurning?', r.slice(0, 1), l, null)],
  ['liferune',  'RP_LIFE',      (S, u, r, l) => S.buildLifeRunePrompt(u.name, r[0], 14, 6, 1990, l, null)],
];

function zmer(lang) {
  const seznam = paky();
  if (!seznam) return null;
  const S = svet(lang);
  const { runy, u } = vstup(S, lang);
  const vysledek = {};

  // ── systémové páky: společné pro všechny cesty, měří se na buildSysPrompt ──
  const sysStav = {};
  for (const p of seznam.filter((x) => x.sys && x.druh === 'fn')) {
    if (!vm.runInContext('typeof ' + p.co + ' === "function"', S)) { sysStav[p.klic] = null; continue; }
    S['__spy_' + p.klic] = { hit: false };
    vm.runInContext('var __orig_' + p.klic + ' = ' + p.co + ';\n'
      + p.co + ' = function () { var v = __orig_' + p.klic + '.apply(this, arguments);'
      + ' if (v !== undefined && v !== null && String(v).trim() !== "") __spy_' + p.klic + '.hit = true;'
      + ' return v; };', S);
    try { S.buildSysPrompt(null, lang); } catch (e) { /* projevi se jinde */ }
    sysStav[p.klic] = !!S['__spy_' + p.klic].hit;
    vm.runInContext(p.co + ' = __orig_' + p.klic + ';', S);
  }

  for (const [jmeno, packJm, stav] of CESTY) {
    const zasah = {};
    const obaleno = {};
    for (const p of seznam) {
      if (p.druh !== 'fn' || p.sys) continue;
      if (!vm.runInContext('typeof ' + p.co + ' === "function"', S)) { zasah[p.klic] = null; continue; }
      obaleno[p.klic] = true;
      S['__spy_' + p.klic] = { hit: false };
      vm.runInContext('var __orig_' + p.klic + ' = ' + p.co + ';\n'
        + p.co + ' = function () { var v = __orig_' + p.klic + '.apply(this, arguments);'
        + ' if (v !== undefined && v !== null && String(v).trim() !== "") __spy_' + p.klic + '.hit = true;'
        + ' return v; };', S);
    }
    let prompt = '';
    try { prompt = String(stav(S, u, runy, lang) || ''); } catch (e) { prompt = '__CHYBA__ ' + e.message; }
    for (const p of seznam) {
      if (p.sys) { zasah[p.klic] = sysStav[p.klic]; continue; }
      if (p.druh === 'fn') {
        if (obaleno[p.klic]) {
          zasah[p.klic] = !!(S['__spy_' + p.klic] && S['__spy_' + p.klic].hit);
          vm.runInContext(p.co + ' = __orig_' + p.klic + ';', S);
        }
      } else {
        const pack = vm.runInContext('typeof ' + packJm + ' !== "undefined" ? ' + packJm + ' : null', S);
        const marker = pack && (pack[lang] || pack.en) && (pack[lang] || pack.en)[p.co];
        zasah[p.klic] = marker ? prompt.indexOf(String(marker).slice(0, 30)) !== -1 : null;
      }
    }
    zasah.__chyba = prompt.indexOf('__CHYBA__') === 0 ? prompt.slice(0, 90) : null;
    vysledek[jmeno] = zasah;
  }
  return { seznam, vysledek };
}

// ── MAPA VÝJIMEK — co dnes NEdochází a PROČ (§28: důvod + datum) ─────────
const VYJIMKY = {
  length: {
    cesty: ['norns', 'kriz', 'horseshoe', 'yggdrasil', 'ask', 'liferune'],
    proc: 'Rozpočet délky je od 2026-08-21 losovaná páka (3 nebo 4 věty) a byl MĚŘEN jen '
        + 'na single. Životní runa i follow-up mají vlastní instrukci o délce ve svém '
        + 'builderu — dvě délky proti sobě by si odporovaly. → RUNAR_EVAL_LOG.md 2026-08-21.',
  },
  angle: {
    cesty: ['norns', 'kriz', 'horseshoe', 'yggdrasil', 'ask', 'liferune'],
    proc: 'Rozhodnuto 2026-08-18 po měření na 300 čteních: vypnutí úhlu u single stejnost '
        + 'nezvýšilo, takže „spready bez úhlu splývají" neobstálo. → RUNAR_EVAL_LOG.md 2026-08-18.',
  },
  lens: {
    cesty: ['single', 'norns', 'kriz', 'horseshoe', 'yggdrasil', 'ask', 'liferune'],
    proc: '2026-09-25 VYPNUTÁ VŠUDE (KUKY: „životní runa bude jen na vyžádání v ASK, jinak do čtení zasahovat nebude“) — '
        + '_lifeLens vrací null, životní runa jen v Asku přes _askLifeContext. Dřív: '
        + 'Životní runa JE ta čočka (nemá se zrcadlit sama); `ask` navazuje na hotové čtení. '
        + 'Zápis „u velkých spreadů nedochází" (2026-08-18) byl artefakt fixture (lifeRune mezi '
        + 'taženými — čočka správně ustoupila); opraveno 2026-08-23, čočka dochází všude.',
  },
  name: { cesty: ['ask', 'liferune'], proc: '`ask` je odpověď k hotovému čtení; životní runa má jméno ve svém základu (`buildLifeRuneBase`). Ověřeno 2026-08-18.' },
  image: { cesty: ['ask', 'liferune'], proc: '`ask` navazuje na čtení, kde obraz už zazněl; životní runa staví obraz ve vlastním základu. Ověřeno 2026-08-18.' },
  keywords: { cesty: ['ask', 'liferune'], proc: 'Táž příčina jako u `image` — obě cesty mají vlastní základ. Ověřeno 2026-08-18.' },
  ending: { cesty: ['ask', 'liferune', 'norns', 'kriz', 'horseshoe', 'yggdrasil'], proc: 'Ask/liferune: táž příčina jako u '
    + '`image` (2026-08-18). Spready: dosednutí S.landing NAHRAZUJE otázkový los (v4.13 yggdrasil, v4.14 zbytek, KUKY '
    + '2026-08-23) — dvě instrukce konce by si odporovaly. Single los drží (v4.11 změřená).' },
  domain: { cesty: ['ask', 'liferune'], proc: 'Životní runa oblast života na vstupu nedostává (ověřeno 2026-08-18). '
    + '⚠️ `ask` ji od **2026-09-11 DOSTÁVÁ** — ale vlastním blokem `_askCastContext`, ne `_domainContext`, '
    + 'který tu špehuje spion. Texty se liší záměrně: čtení má oblast ZAKÁZANO vyslovit, Ask ji na '
    + 'vyžádání pojmenovat smí. Do 2026-09-11 tu stálo „ask oblast nedostává" a byla to už nepravda. '
    + '(Single: oblast vrácena v4.1, 22. 8.)' },
  register: { cesty: ['ask', 'liferune'], proc: 'Táž příčina jako u `domain`. Ověřeno 2026-08-18.' },
  intention: { cesty: ['ask', 'liferune', 'norns', 'kriz', 'horseshoe', 'yggdrasil'], proc: 'Táž příčina jako u `domain` — včetně toho, že `ask` záměr '
    + 'od 2026-09-11 dostává přes `_askCastContext`. Ověřeno 2026-08-18, přepsáno 2026-09-11. '
    + 'Spready od 2026-10-16 (v5.11) bez záměru: spread má vlastní časovou osu v pozicích a „Right now — speak in the present“ jí '
    + 'odporovalo (owner: „všechny časové tvary pro spready ignorovat, jelikož mají svůj tvar“, DECISIONS 2026-10-16 (3)).' },
  describe: { cesty: ['norns', 'kriz', 'horseshoe', 'yggdrasil', 'ask', 'liferune'], proc: 'liferune pridano 2026-09-27 (KUKY: vysvetlit runu v kazdem vyznamu, jako Ask explain without image) — esencni radek „after the picture“ patri cteni s obrazem, tady rozporoval vysvetleni → RUNAR_DECISIONS.md 2026-09-27 (7). '
    + 'v4.9 (2026-08-23): esencni radek VEN ze spreadu — rikal pojmenuj proti zamernemu nejmenuj (KUKY: zatim nejmenuj). Jmena nese UI pozic. '
    + 'ask pridano 2026-09-18 (handoff CODE-read #6): pravidlo se tlouklo s vetvi rozlouceni/odmitnuti a jeho zakaz vyznamu-pro-tebe nechal Runara odmitnout primou otazku what does it mean for me. → RUNAR_DECISIONS.md 2026-09-18.' },
  thread: { cesty: ['single', 'ask', 'liferune'], proc: 'Vztahova vazba pozic je z podstaty jen pro spready (v4.9, 2026-08-23).' },
  priority: { cesty: ['single', 'ask', 'liferune'], proc: 'Táž příčina jako u `domain`. Ověřeno 2026-08-18.' },
};
// 2026-12-07: výjimka jen pro jeden jazyk — Kompas EN jede podle významu (RP_KRIZ.en.vyznam, _krizVyznam): bez obrazu, klíčových slov (místo nich KRIZ_VYZNAM),
// vazby a oblasti „through image“. IS má dál obraz, takže pro něj tytéž páky dojít MUSÍ. Až přejde i IS, přesunout do VYJIMKY výš.
const VYJIMKY_JAZYK = { 'kriz:en': ['image', 'keywords', 'thread', 'domain', 'priority'] };
const zvlast = (klic, cesta, jaz) => !!(VYJIMKY[klic] && VYJIMKY[klic].cesty.indexOf(cesta) !== -1) || (VYJIMKY_JAZYK[cesta + ':' + jaz] || []).indexOf(klic) !== -1;

const nalezy = [];
for (const lang of ['en', 'is']) {
  const v = zmer(lang);
  if (!v) { console.log('seznam pák se nepodařilo přečíst z gen_batch.js — kontrola NEBĚŽELA'); process.exit(1); }
  const { seznam, vysledek } = v;
  console.log('\n  ── ' + lang.toUpperCase() + ' ──');
  const sirka = Math.max(...seznam.map((p) => p.klic.length)) + 1;
  console.log('  ' + 'páka'.padEnd(sirka) + CESTY.map(([j]) => j.slice(0, 9).padEnd(10)).join(''));
  for (const p of seznam) {
    const bunky = [];
    for (const [jmeno] of CESTY) {
      const hod = vysledek[jmeno][p.klic];
      const enAdresa = (p.klic === 'address' && lang === 'en');   // ÁVARP je z principu jen IS
      let znak = hod === null ? '  -  ' : (hod ? ' ano ' : ' NE  ');
      if (enAdresa) znak = '  ·  ';
      else if (hod === false && zvlast(p.klic, jmeno, lang)) znak = ' (ne)';
      else if (hod === false) nalezy.push(lang + ' · ' + jmeno + ' · ' + p.klic + ' (' + p.co + ') nedochází a není to zapsaná výjimka');
      if (hod === true && zvlast(p.klic, jmeno, lang)) nalezy.push(lang + ' · ' + jmeno + ' · ' + p.klic + ' NAOPAK dochází, ačkoli mapa říká, že nemá');
      bunky.push(znak.padEnd(10));
    }
    console.log('  ' + p.klic.padEnd(sirka) + bunky.join(''));
  }
  for (const [jmeno] of CESTY) {
    if (vysledek[jmeno].__chyba) nalezy.push(lang + ' · ' + jmeno + ' · builder spadl: ' + vysledek[jmeno].__chyba);
  }
}
console.log('\n  ano = páka přispěla · NE = nedochází · (ne) = zapsaná výjimka · · = neplatí pro jazyk · - = funkce neexistuje');

if (JEN_MAPA) process.exit(0);
// REJSTRIK PAK — kazda paka musi mit radek v RUNAR_EVAL_LOG, aby slo pred tvrzenim o pace
// precist, co uz je o ni zmereno. Rejstrik se jinak rozejde tise: pribude paka, nikdo ji
// tam nezapise, a priste o ni zase nekdo tvrdi neco z hlavy (stalo se 2026-08-21, dvakrat).
(function rejstrik() {
  const LOG = path.join(ROOT, "RUNAR_EVAL_LOG.md");
  if (!fs.existsSync(LOG)) { nalezy.push("RUNAR_EVAL_LOG.md nenalezen — rejstrik pak nelze overit"); return; }
  const cely = fs.readFileSync(LOG, "utf8");
  // Jen sekce rejstriku, ne cely log: `| **intention**` je v logu 3x i mimo nej, takze
  // hledani po celem souboru by paku bez radku pustilo zelene.
  const zacatek = cely.indexOf("## Rejstřík pák");
  if (zacatek < 0) { nalezy.push("rejstrik pak: sekce `## Rejstřík pák` v RUNAR_EVAL_LOG chybi"); return; }
  const dalsi = cely.indexOf(String.fromCharCode(10) + "## ", zacatek + 3);
  const text = dalsi > 0 ? cely.slice(zacatek, dalsi) : cely.slice(zacatek);
  const seznam = paky() || [];
  const chybi = seznam.filter(function (p) { return text.indexOf("| **" + p.klic + "**") === -1; })
                      .map(function (p) { return p.klic; });
  if (chybi.length) nalezy.push("rejstrik pak: bez radku v RUNAR_EVAL_LOG — " + chybi.join(", "));
})();

if (nalezy.length) {
  console.log('\npáka nedochází tam, kam podle mapy má (nebo naopak)');
  for (const n of nalezy) console.log('  • ' + n);
  console.log('  Buď to zapoj, nebo doplň VÝJIMKU s důvodem a datem do verify_prompt_levers.js.');
  process.exit(1);
}
console.log('\nkaždá per-čtení páka dochází tam, kam podle zapsané mapy má');
