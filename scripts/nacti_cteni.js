// NAČTI ČTENÍ A REPORTY — rutina, kterou CODE pouští, když owner řekne „načti (si) čtení a reporty“ (CODE-tune 2026-10-06).
//
// PROČ (KUKY 2026-10-06): „stačí, že to uděláš automaticky, když řeknu načti si čtení a reporty. To, co je v reportech, je taky
// důležité — ukazuje to na něco, co zmíním nebo někdo jiný!“ Do té doby se čtení a reporty stahovaly ručně a monitor ozvěn se
// pouštěl, jen když si na něj někdo vzpomněl. Jeden příkaz = pokaždé stejné okno a nic se nevynechá.
//
// CO DĚLÁ (vše od posledního zápisu monitoru — značka „do:“ v docs/monitor/ozveny.md; bez značky 2 dny zpět):
//   1) nová čtení → CELÉ řádky do souboru MIMO repo (nesou jména a otázky lidí; repo je veřejné) — ten soubor CODE čte
//   2) monitor ozvěn --nove --zapis → tabulka do docs/monitor/ozveny.md + ⚠ k ohlášení
//   2c) islandská čtení přes Greynir (lokálně, zdarma; scripts/utils/is_greynir_cteni.js) — nálezy k ověření korpusem (owner 2026-10-14)
//   3) hlášení z appky (bug_reports) se stavem „new“ (NEPŘEČTENÁ, bez ohledu na datum) → do terminálu (texty lidí do repa nepatří,
//      RUNAR_PRIVACY.md) a hned se OZNAČÍ jako přečtená („triaged“). Stav v DB je jediný zdroj (§20): každá session i po compactu
//      vidí jen to, co ještě nikdo nečetl. KUKY 2026-10-06: „načteš je, označ jako přečtené, uděláme je, co se neudělá, je backlog!“
//      Hotové:   node scripts/nacti_cteni.js --hotovo <id8> "<co se udělalo, commit>"   → „fixed“
//      Nehotové: node scripts/nacti_cteni.js --backlog <id8> "<položka v RUNAR_BACKLOG.md>" → zůstane „triaged“ s odkazem
//      ✦ Keep = „nechat“ (uložený text, ne úkol) — označí se přečtené a dál se neřeší.
//      Od 2026-12-01 povinně i --vada <VDxx[,VDyy]|mimo:<oblast>> (owner: „aby to bylo jednou provždy hotové, tak aby se z toho dalo číst“):
//      hlášení se zařadí do registru vad JEDNOU, při zpracování, a zapíše do docs/kostra/hlaseni.json (jen id, datum, verze — bez textu).
//      Nová vada → napřed do docs/kostra/kostra.json (sloty[].vady). Přehled: node scripts/verify_kostra.js --vady.
//   node scripts/nacti_cteni.js [--od 2026-10-06] [--vystup <soubor.json>] [--bez-zapisu]
//   --bez-zapisu = monitor jen vypíše, nepřipíše do tabulky (zkušební běh — neposune značku pro ownerovo příští „načti“)
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const CTENI = require('./utils/cteni_analyza.js');   // čtení bez odhlášených z analýzy — RUNAR_PRIVACY.md bod 4 (2026-10-10)
const ROOT = path.join(__dirname, '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i !== -1 ? process.argv[i + 1] : null; };
const TABULKA = path.join(ROOT, 'docs', 'monitor', 'ozveny.md');
function znacka() {   // táž značka, kterou čte monitor_ozveny.js --nove (stav žije v tabulce, §20)
  if (!fs.existsSync(TABULKA)) return null;
  const m = fs.readFileSync(TABULKA, 'utf8').match(/<!-- do: ([^>]+?) -->/g);
  return m ? m[m.length - 1].replace(/^<!-- do: | -->$/g, '') : null;
}
function dotaz(sql) {
  const src = cp.execSync('supabase db query --linked "' + sql.replace(/"/g, '\\"') + '"', { cwd: ROOT, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
  const j = JSON.parse(src.slice(src.search(/[\[{]/)));
  return Array.isArray(j) ? j : j.rows;
}
const sqlText = (t) => String(t || '').replace(/'/g, "''");
// Načtená hlášení BEZ zápisu, co se s nimi stalo (2026-10-07, KUKY: „prostě si piš po načtení reportů, co jsme udělali“). Soubor
// mimo repo; --hotovo / --backlog z něj hlášení odebere a Stop-hook (~/.claude/runar-zprava-check.py) session, která hlášení načetla,
// tah neukončí, dokud v něm něco zbývá. Keep („nechat“) se nezapisuje — jeho zápis je samo označení přečtené.
const K_ZAPISU = path.join(os.homedir(), '.claude', 'runar-hlaseni-k-zapisu.json');
const kZapisu = () => { try { return JSON.parse(fs.readFileSync(K_ZAPISU, 'utf8')); } catch (e) { return {}; } };
const ulozKZapisu = (o) => { try { fs.writeFileSync(K_ZAPISU, JSON.stringify(o, null, 1)); } catch (e) {} };
// --soudce <VDxx> <výstup.json>: výsledek podagenta-soudce (docs/kostra/soudci/<VDxx>.md) — vypíše nálezy a smaže závazek „soudce:VDxx“,
// který Stop-hook drží, dokud soudce neproběhne (owner 2026-12-01: kontrola se má dít sama, ne až si někdo vzpomene — CLAUDE.md §30).
if (arg('--soudce')) {
  const v = arg('--soudce'), soubor = process.argv[process.argv.indexOf('--soudce') + 2];
  let odp = null; try { odp = JSON.parse(fs.readFileSync(soubor, 'utf8')); } catch (e) { odp = null; }
  if (!/^VD\d+$/.test(v || '') || !Array.isArray(odp)) { console.log('Použití: --soudce VD23 <výstup soudce .json> (pole {cislo, odpoved, citat, proc})'); process.exit(1); }
  const ano = odp.filter((o) => o.odpoved === 'ano'), nelze = odp.filter((o) => o.odpoved === 'nelze');
  console.log('══ SOUDCE ' + v + ': ' + odp.length + ' čtení · ano ' + ano.length + ' · nelze ' + nelze.length);
  for (const o of ano) console.log('   ⚠ ' + o.cislo + ' — „' + (o.citat || '') + '“ (' + (o.proc || '') + ')');
  // soudce s větou pro ownera (VD29: co podle čtení runa znamená) — vypsat u všech, owner ji srovná s popisem runy sám
  for (const o of odp.filter((x) => x.krok1)) console.log('   ' + (o.odpoved === 'ano' ? '⚠' : '·') + ' ' + o.cislo + ' ' + (o.runa || '') + ': ' + o.krok1);
  if (ano.length) console.log('   → nálezy ukaž ownerovi; potvrzená vada = hlášení / registr ' + v + ' (verify_kostra.js --vady)');
  const kz = kZapisu(); for (const k of Object.keys(kz)) if (k.indexOf('soudce:' + v) === 0) delete kz[k]; ulozKZapisu(kz);
  process.exit(0);
}
// --plytvani-vyreseno "<co>": uvolní závazky z varování plýtvání (2026-12-05) — co se udělalo, se vypíše do přepisu session.
if (process.argv.includes('--plytvani-vyreseno')) {
  const co = process.argv[process.argv.indexOf('--plytvani-vyreseno') + 1] || '';
  if (co.trim().length < 15) { console.log('Použití: --plytvani-vyreseno "<příčina a oprava, nebo proč to není problém>" (aspoň věta)'); process.exit(1); }
  const kz = kZapisu(); let n = 0; for (const k of Object.keys(kz)) if (k.indexOf('plytvani:') === 0) { delete kz[k]; n++; } ulozKZapisu(kz);
  console.log('plýtvání: uvolněno ' + n + ' závazků — ' + co);
  process.exit(0);
}
// --hotovo / --backlog: jedno hlášení podle prvních znaků id (musí sedět právě jedno)
for (const [prep, stav, popis] of [['--hotovo', 'fixed', 'hotovo'], ['--backlog', 'triaged', 'backlog']]) {
  const id = arg(prep);
  if (!id) continue;
  const pozn = process.argv[process.argv.indexOf(prep) + 2] || '';
  if (!/^[0-9a-f-]{6,36}$/i.test(id) || !pozn.trim()) { console.log('Použití: ' + prep + ' <id8> "<poznámka>" --vada <VDxx[,VDyy]|mimo:<oblast>>'); process.exit(1); }
  const vada = arg('--vada');
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'kostra', 'kostra.json'), 'utf8'));
  const znamé = new Set(reg.sloty.flatMap((s) => s.vady.map((v) => v.id)));
  const vadyH = /^mimo:/.test(vada || '') ? [] : String(vada || '').split(',').map((x) => x.trim()).filter(Boolean);
  if (!vada || (!/^mimo:\S/.test(vada) && (!vadyH.length || vadyH.some((v) => !znamé.has(v))))) {
    console.log('Chybí nebo nesedí --vada. Dej číslo vady z registru (node scripts/verify_kostra.js --vady), víc čárkou: --vada VD23,VD24 · '
      + 'mimo čtení: --vada mimo:UI | mimo:chyba appky | mimo:islandština | mimo:runa dne | mimo:chvála … · nová vada → napřed do docs/kostra/kostra.json.');
    process.exit(1);
  }
  // 2026-12-05 (owner: „pokud někdo něco opraví i bez toho, aby se díval, jestli je to v backlogu, tak to tam zůstane ležet“): hotové
  // hlášení nejde uzavřít, dokud v RUNAR_BACKLOG.md visí otevřená položka s jeho id — odškrtni ji (opraveno + ověřeno s datem,
  // verify_backlog_data.js), nebo napiš, proč zůstává: --backlog-ok "<důvod>" (např. hotová jen část položky).
  if (stav === 'fixed' && !arg('--backlog-ok')) {
    const otevrene = fs.readFileSync(path.join(ROOT, 'RUNAR_BACKLOG.md'), 'utf8').split('\n')
      .map((l, i) => ({ l: l, n: i + 1 })).filter((x) => /^\s*- \[[ ~]\]/.test(x.l) && x.l.indexOf(id.slice(0, 8)) !== -1);
    if (otevrene.length) {
      console.log('V RUNAR_BACKLOG.md je otevřená položka s tímhle hlášením — napřed ji odškrtni (opraveno RRRR-MM-DD <commit> · ověřeno RRRR-MM-DD <jak>),'
        + ' nebo přidej --backlog-ok "<proč zůstává otevřená>":');
      otevrene.forEach((x) => console.log('  RUNAR_BACKLOG.md:' + x.n + '  ' + x.l.slice(0, 110)));
      process.exit(1);
    }
  }
  const kolik = dotaz("select count(*) as n from bug_reports where id::text like '" + id + "%'");
  if (Number(kolik[0] && kolik[0].n) !== 1) { console.log('Id „' + id + '“ nesedí na právě jedno hlášení (' + (kolik[0] && kolik[0].n) + ').'); process.exit(1); }
  const r = dotaz("update bug_reports set status='" + stav + "'" + (stav === 'fixed' ? ', resolved_at=now()' : '')
    + ", notes=coalesce(nullif(notes,'') || ' · ', '') || '" + new Date().toISOString().slice(0, 10) + ' ' + popis + ': ' + sqlText(pozn) + "'"
    + " where id::text like '" + id + "%' returning id, status");
  console.log((r[0] ? r[0].id.slice(0, 8) + ' → ' + r[0].status : 'nic') + ' (' + popis + ')');
  // registr: hlášení → vada (jedno místo vazby; commit souboru je na session — jako každá změna v docs/)
  const meta = dotaz("select left(id::text,8) as id, created_at::date::text as datum, coalesce(app_version,'') as verze from bug_reports where id::text like '" + id + "%'")[0];
  const HP = path.join(ROOT, 'docs', 'kostra', 'hlaseni.json');
  const HJ = JSON.parse(fs.readFileSync(HP, 'utf8'));
  const zaznam = Object.assign({ id: meta.id, datum: meta.datum, verze: meta.verze }, vadyH.length ? { vady: vadyH } : { mimo: vada.slice(5) });
  const i = HJ.hlaseni.findIndex((x) => x.id === meta.id);
  if (i >= 0) HJ.hlaseni[i] = zaznam; else HJ.hlaseni.push(zaznam);
  fs.writeFileSync(HP, JSON.stringify(HJ, null, 1) + '\n');
  try { cp.execFileSync('node', [path.join(ROOT, 'scripts', 'verify_kostra.js'), '--zapis'], { cwd: ROOT, stdio: 'ignore' }); } catch (e) { console.log('   ⚠ KOSTRA.md se nepřegenerovala — pusť node scripts/verify_kostra.js --zapis'); }
  console.log('   registr: ' + meta.id + ' → ' + (vadyH.join(', ') || vada) + ' (docs/kostra/hlaseni.json + KOSTRA.md — commitni)');
  const kz = kZapisu(); let zbyva = 0;
  for (const k of Object.keys(kz)) { if (k.indexOf(id) === 0) delete kz[k]; else zbyva++; }
  ulozKZapisu(kz);
  if (zbyva) console.log('   ještě bez zápisu: ' + zbyva + ' (' + Object.keys(kz).map((k) => k.slice(0, 8)).join(', ') + ')');
  process.exit(0);
}
const od = arg('--od') || znacka() || new Date(Date.now() - 2 * 864e5).toISOString();
const odSql = od.replace(/'/g, '');
const kratce = (s, n) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t; };

// 1) čtení
const cteni = dotaz("select id, drawn_at, lang, rune_name, area, aol, seeking, intention, question, reading_mode, life_rune, short_text, deep_text, follow_up, "
  + "prompt_draws, prompt_version, usage from " + CTENI + " where drawn_at > '" + odSql + "' order by drawn_at");
const vystup = arg('--vystup') || path.join(os.tmpdir(), 'runar_cteni_' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.json');
fs.writeFileSync(vystup, JSON.stringify(cteni, null, 1));
const poModelu = {}, poJazyku = {}; let asku = 0;
for (const r of cteni) {
  const m = String((r.usage && r.usage.model) || '?').replace('claude-', ''); poModelu[m] = (poModelu[m] || 0) + 1;
  poJazyku[r.lang] = (poJazyku[r.lang] || 0) + 1; asku += (r.follow_up || []).length;
}
console.log('══ ČTENÍ od ' + od.slice(0, 16) + ': ' + cteni.length + ' (Asků ' + asku + ') · ' + Object.entries(poModelu).map(([k, n]) => k + ' ' + n).join(', ')
  + ' · ' + Object.entries(poJazyku).map(([k, n]) => k + ' ' + n).join(', '));
console.log('   celé řádky (mimo repo): ' + vystup);

// 2) monitor ozvěn — jen když přibyla čtení (bez nich nemá co měřit a nic nepřipíše).
// VYPNUTO 2026-12-05 do spuštění V4 (owner: „vypnout do spuštění V4“): od 2026-11-03 čtyřikrát „⚠ Upozornit ownera: obraz opsán“ a nic se
// nestalo — v2 se už neopravuje (DECISIONS 2026-12-05 (6)), V4 dělá obraz jinak. Zapnout = MONITOR_OZVEN na true, až V4 poběží v produkci.
const MONITOR_OZVEN = false;
if (MONITOR_OZVEN && cteni.length) {
  const okno = arg('--od') ? ['--od', arg('--od')] : ['--nove'];   // táž okna jako čtení výš
  const zapis = !process.argv.includes('--bez-zapisu');
  const r = cp.spawnSync('node', [path.join(__dirname, 'monitor_ozveny.js')].concat(okno, zapis ? ['--zapis'] : []), { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  console.log('\n══ MONITOR OZVĚN' + (zapis ? ' (připsáno do docs/monitor/ozveny.md)' : ' (jen výpis, bez zápisu)'));
  console.log(String(r.stdout || '').split('\n').filter((l) => l.trim() && !/^Initialising/.test(l)).join('\n'));
  if (r.status !== 0) console.log('   ⚠ monitor skončil chybou: ' + kratce(r.stderr, 300));
}

// 2d) rozbor čtení — z čeho model každou větu složil a co do obrazu přidal sám (CODE-read 2026-11-24, owner: „když dám načíst reporty,
// tak udělat automaticky i rozbor a zapíšeš čtení. určíš automaticky, z čeho to složil, a dáš mi kratší analýzu, ať vidím, o co jde“).
// Krátký rozbor do terminálu (texty mimo repo), souhrn přes všechna čtení ze solu do docs/kostra/VSTUPY.md (jen čísla a slova).
if (cteni.some((r) => r.area !== 'spread' && r.short_text && r.prompt_draws)) {
  console.log('\n══ ROZBOR ČTENÍ (z čeho je každá věta; scripts/kostra_vstupy.js)');
  try {
    const K = require('./kostra_vstupy.js');
    for (const r of cteni) if (r.area !== 'spread' && r.short_text && r.prompt_draws) console.log(K.kratky(r).join('\n'));
  } catch (e) { console.log('   ⚠ rozbor se nepovedl: ' + kratce(e.message, 200)); }
  // Soudci vad (2026-12-01, owner „1. ano“): sada nových čtení pro každého soudce v docs/kostra/soudci/ (mimo repo — texty lidí);
  // spuštění podagenta drží Stop-hook přes závazek „soudce:VDxx“, dokud nepřijde výsledek (--soudce). Kalibrace v hlavičce soudce.
  const SOUDCI = path.join(ROOT, 'docs', 'kostra', 'soudci');
  const jedn = cteni.filter((r) => r.area !== 'spread' && r.lang === 'en' && r.short_text && r.prompt_draws);
  if (jedn.length && fs.existsSync(SOUDCI) && !process.argv.includes('--bez-zapisu')) {
    const UH = (() => { try { const c = {}; require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'v2', 'runar-utils.js'), 'utf8')
      .match(/const READING_ANGLES = \[[\s\S]*?\n\];/)[0].replace('const READING_ANGLES', 'this.U'), c); return c.U; } catch (e) { return []; } })();
    const kz = kZapisu();
    for (const f of fs.readdirSync(SOUDCI).filter((x) => /^VD\d+\.md$/.test(x))) {
      const v = f.replace('.md', '');
      const sada = jedn.map((r) => { const d = typeof r.prompt_draws === 'string' ? JSON.parse(r.prompt_draws) : r.prompt_draws;
        return { cislo: String(r.id).slice(0, 8), runa: r.rune_name, image: d.image || '', angle: typeof d.angle === 'number' ? (UH[d.angle] || '') : '', cteni: r.short_text }; });
      const vstup = path.join(os.tmpdir(), 'runar_soudce_' + v + '_' + new Date().toISOString().slice(0, 10) + '.json');
      fs.writeFileSync(vstup, JSON.stringify(sada, null, 1));
      kz['soudce:' + v + ':' + new Date().toISOString().slice(0, 16)] = { nacteno: new Date().toISOString().slice(0, 16), zprava: 'soudce ' + v + ' nespuštěn',
        session: process.env.CLAUDE_CODE_SESSION_ID || null, soudce: v, sada: vstup };
      console.log('\n══ SOUDCE ' + v + ' (' + sada.length + ' nových čtení): pusť podagenta — zadání docs/kostra/soudci/' + f + ', sada ' + vstup
        + ', výstup např. ' + vstup.replace('.json', '_odp.json') + '; pak node scripts/nacti_cteni.js --soudce ' + v + ' <výstup>. Do té doby Stop-hook tah neukončí.');
    }
    ulozKZapisu(kz);
  }
  if (!process.argv.includes('--bez-zapisu')) {
    const k = cp.spawnSync('node', [path.join(__dirname, 'kostra_vstupy.js'), '--zapis'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    console.log(k.status === 0 ? '   souhrn obnoven: docs/kostra/VSTUPY.md' : '   ⚠ souhrn VSTUPY.md se neobnovil: ' + kratce(k.stderr, 200));
  }
}

// 2c) islandská čtení přes Greynir — owner 2026-10-14 na hlášení 6282e405 („Potřebuju najít řešení jak IS čtení analyzovat“): „zdarma ano“.
// Smyčka ze skutečných čtení (DECISIONS 2026-09-23 (6) bod 3) tak běží při každém načtení sama, ne až si na ni někdo vzpomene.
if (cteni.some((r) => r.lang === 'is')) {
  const g = cp.spawnSync('node', [path.join(__dirname, 'utils', 'is_greynir_cteni.js'), vystup], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  console.log('\n══ ISLANDŠTINA (Greynir lokálně, zdarma)');
  console.log(String(g.stdout || '').split('\n').filter((l) => l.trim() && !/^Initialising/.test(l)).join('\n') || '   ⚠ kontrola se nespustila: ' + kratce(g.stderr, 300));
}

// 2b) plýtvání voláními — KUKY 2026-10-10: „budeme ještě chtít hlídat případné plýtvání voláním, což nás stojí peníze“.
// Jen čtení DB (scripts/utils/plytvani.js), týden zpět, krátce: souhrn + varování. Podrobně: node scripts/utils/plytvani.js.
{
  const p = cp.spawnSync('node', [path.join(__dirname, 'utils', 'plytvani.js'), '--dny', '7', '--kratce'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  console.log('\n══ PLÝTVÁNÍ VOLÁNÍMI (7 dní)');
  console.log(String(p.stdout || '').split('\n').filter((l) => l.trim()).join('\n') || '   ⚠ přehled se nespustil: ' + kratce(p.stderr, 200));
  // 2026-12-05 (owner k počítání bez následku: „jestli je to problém, tak se má řešit“): každé varování = závazek, který drží Stop-hook,
  // dokud session nenapíše, co s ním udělala: node scripts/nacti_cteni.js --plytvani-vyreseno "<příčina a oprava / proč to není problém>".
  const varPl = String(p.stdout || '').split('\n').map((l) => l.trim()).filter((l) => l.indexOf('⚠') === 0);
  if (varPl.length) {
    const kzP = kZapisu();
    varPl.forEach((v, i) => { kzP['plytvani:' + new Date().toISOString().slice(0, 16) + ':' + i] = { nacteno: new Date().toISOString().slice(0, 16), zprava: kratce(v, 80), session: process.env.CLAUDE_CODE_SESSION_ID || null }; });
    ulozKZapisu(kzP);
    console.log('   → ' + varPl.length + ' varování: najdi příčinu a oprav ji, pak node scripts/nacti_cteni.js --plytvani-vyreseno "<co>". Do té doby Stop-hook tah neukončí.');
  }
}

// 3) hlášení — NEPŘEČTENÁ (stav „new“), bez ohledu na datum
const rep = dotaz("select id, created_at, type, status, message, flagged_text, suggested_replacement, screen_context, locale, app_version "
  + "from bug_reports where status = 'new' and type <> 'message' order by created_at");
// Zprávy čtenářů („Send Rúnar a line“, typ message, od 2026-10-15) nejsou hlášení k opravě: přijdou e-mailem do runar@ a owner odpovídá
// v Gmailu (štítek Messages). Tady jen počet — session je neoznačuje a nechtějí --hotovo. Po odpovědi je owner ve shrine označí „fixed“;
// od toho času běží 6 měsíců do smazání (sql/2026-10-15_zpravy_runarovi.sql).
const zpravy = dotaz("select count(*) as n from bug_reports where type = 'message' and status <> 'fixed'");
const rozdelana = dotaz("select count(*) as n from bug_reports where status = 'triaged' and type <> 'keep'");
console.log('\n══ HLÁŠENÍ NOVÁ (nepřečtená): ' + rep.length + ' · přečtená a nehotová: ' + ((rozdelana[0] && rozdelana[0].n) || 0)
  + ' (hotová: --hotovo, nehotová do BACKLOGu: --backlog)');
const nZprav = Number((zpravy[0] && zpravy[0].n) || 0);
if (nZprav) console.log('   zprávy čtenářů bez odpovědi: ' + nZprav + ' — odpovídá owner v Gmailu (štítek Messages), pak ve shrine „fixed“');
// Jména testerů v textu hlášení maskovaná (KUKY 2026-10-11 „nepotřebuju vidět nic ohledně uživatele ani jeho jméno“; DECISIONS 2026-10-11 (30) c).
const _MJ = require('./utils/maskuj_jmena.js'), _JM = rep.length ? _MJ.nacti(ROOT) : [];
const _m = (t) => _JM ? _MJ.maskuj(t, _JM) : '(text skryt — jména z DB nejdou načíst)';
for (const x of rep) {
  console.log('\n· ' + x.id.slice(0, 8) + ' · ' + String(x.created_at).slice(0, 16) + ' · ' + (x.type === 'keep' ? 'keep (nechat)' : x.type) + (x.locale ? ' · ' + x.locale : '') + (x.screen_context ? ' · ' + kratce(x.screen_context, 40) : ''));
  if (x.message) console.log('  zpráva: ' + _m(kratce(x.message, 400)));
  if (x.flagged_text) console.log('  označeno: ' + _m(kratce(x.flagged_text, 300)));
  if (x.suggested_replacement) console.log('  návrh: ' + kratce(x.suggested_replacement, 200));
}
// Přečteno → „triaged“ (keep s poznámkou „nechat“). Zkušební běh (--bez-zapisu) nic neoznačí.
if (rep.length && !process.argv.includes('--bez-zapisu')) {
  const ids = rep.map((x) => "'" + x.id + "'").join(',');
  dotaz("update bug_reports set status='triaged', notes=coalesce(nullif(notes,'') || ' · ', '') || '" + new Date().toISOString().slice(0, 10)
    + " přečteno' || case when type='keep' then ' (keep — nechat)' else '' end where id in (" + ids + ") and status='new' returning id");
  console.log('\n   ' + rep.length + ' hlášení označeno jako přečtená (triaged).');
  const kz = kZapisu();
  // 2026-10-10: + `session` (CLAUDE_CODE_SESSION_ID = session_id, který dostává Stop-hook) — hook pak zastaví jen session, která hlášení
  // načetla. Do té doby ji poznával podle textu „nacti_cteni.js“ v příkazech a zastavil i CODE-read, která soubor jen četla grepem.
  for (const x of rep) if (x.type !== 'keep') kz[x.id] = { nacteno: new Date().toISOString().slice(0, 16), zprava: kratce(x.message || x.flagged_text, 80),
                                                       session: process.env.CLAUDE_CODE_SESSION_ID || null };
  ulozKZapisu(kz);
  const n = Object.keys(kz).length;
  if (n) console.log('   ⚠ K zápisu (' + n + '): ke každému --hotovo <id8> "<co se udělalo>", nebo --backlog <id8> "<položka>". Dokud něco zbývá, Stop-hook tah neukončí.');
}
