// backlog_prehled.js — PŘEHLED OTEVŘENÝCH POLOŽEK BACKLOGu skládaný strojem (CODE-tune 2026-12-20, owner k T-3 „pokud nam ted neco zacalo
// fungovat tak je to asi dobry smer … cokoliv co vas zrychli“ · „pust se do toho“; DECISIONS 2026-12-20 (10)).
//
// Proč: RUNAR_BACKLOG.md má 164 kB a ~1 200 řádků — celý ho nikdo nepřečte, a co hledání netrefí, jako by neexistovalo (kniha selhání
// 2026-12-20-004821). Stejně jako stav run (scripts/utils/stav_runy.js) se tady nic nepíše ručně: skript projde otevřené položky (`- [ ]`)
// a složí docs/stav/backlog-prehled.md — jedna řádka na položku: lane, oddíl, název, kdy naposledy zmíněná (nejnovější datum v položce),
// stáří ve dnech, a zvlášť seznam „čeká na ownera“. Položka starší než STARI dní bez nového data je 🟡.
// Kontrola: `--over` (smoke a pre-commit) = soubor sedí s tím, co by skript složil teď (datum přehledu se nepočítá); jinak FAIL.
//   node scripts/utils/backlog_prehled.js            výpis na stdout
//   node scripts/utils/backlog_prehled.js --zapis    zapíše docs/stav/backlog-prehled.md
//   node scripts/utils/backlog_prehled.js --over     sedí? (exit 1, když ne)
//   node scripts/utils/backlog_prehled.js --test     samotest (rozbor položek na ukázkách)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/') + '/';
const ZDROJ = 'RUNAR_BACKLOG.md', VYSTUP = 'docs/stav/backlog-prehled.md';
const STARI = 30;
// Lane z textu položky: první jmenovaná (podpis session nebo lane); bez jména „—“ = nikdo ji nevede.
const LANES = [[/\bCODE-tune\b|\bRunar-tune\b|\[tune\]/, 'CODE-tune'], [/\bCODE-v4\b|\bRúnar V4\b|\bRunar-V4\b|\[v4\]/, 'CODE-v4'],
  [/\bCODE-read\b|\bRunar-read\b|\[read\]/, 'CODE-read'], [/\bCODE-tree\b|\[tree\]/, 'CODE-tree'], [/\bCODE-web\b|\[web\]/, 'CODE-web'],
  [/\bCowork\b/, 'Cowork']];
// 2026-12-21 (CODE-tune, úklid BACKLOGu): lane bral první lane z POŘADÍ výš, která se v položce vyskytla — položka stromu s větou „do
// aplikace přes CODE-tune“ tak spadla pod CODE-tune, předávka „CODE-read lab → CODE-tune“ pod CODE-tune jen náhodou. Teď: výslovné
// „vede <lane>“ (zapíše ho úklid, když lane přiřadí) vyhrává; jinak lane jmenovaná v textu NEJDŘÍV, jak říká hlavička přehledu.
const VEDE = /\bvede (CODE-(?:tune|v4|read|tree|web)|Cowork)\b/;
function laneZ(t) {
  const v = t.match(VEDE);
  if (v) return v[1];
  let lane = '—', kde = Infinity;
  for (const [re, jm] of LANES) { const m = t.match(re); if (m && m.index < kde) { kde = m.index; lane = jm; } }
  return lane;
}
const OWNER = /čeká na ownera|ceka na ownera|pro ownera|\(owner\)|owner rozhodne|na volbu ownera|\*\*OWNER/i;

function polozky(text) {
  const L = text.replace(/\r/g, '').split('\n');
  const out = []; let oddil = '';
  for (let i = 0; i < L.length; i++) {
    const h = L[i].match(/^##+ (.+)$/);
    if (h) { oddil = h[1].replace(/\*|`/g, '').trim(); continue; }
    if (!/^- \[ \]/.test(L[i])) continue;
    let j = i + 1; const blok = [L[i]];
    while (j < L.length && /^\s{2,}\S/.test(L[j]) && !/^\s*- \[[ x]\]/.test(L[j])) { blok.push(L[j]); j++; }
    const t = blok.join(' ');
    const b = t.match(/\*\*([^*]{3,})\*\*/);
    let nazev = (b ? b[1] : t.replace(/^- \[ \]\s*/, '')).replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();
    if (nazev.length > 110) nazev = nazev.slice(0, 107) + '…';
    const data = (t.match(/20\d\d-\d\d-\d\d/g) || []).sort();
    const lane = laneZ(t);
    out.push({ radek: i + 1, oddil, nazev, posledni: data.length ? data[data.length - 1] : null, lane, owner: OWNER.test(t) });
  }
  return out;
}

function sloz(text, dnes) {
  const p = polozky(text);
  const stari = (d) => d ? Math.round((Date.parse(dnes) - Date.parse(d)) / 864e5) : null;
  const radek = (x) => '| ' + x.lane + ' | ' + (x.posledni || '—') + ' | ' + (stari(x.posledni) === null ? '?' : stari(x.posledni)) +
    ((stari(x.posledni) === null || stari(x.posledni) > STARI) ? ' 🟡' : '') + ' | ' + x.nazev.replace(/\|/g, '/') + ' | ' + x.oddil.slice(0, 50).replace(/\|/g, '/') + ' | ' + x.radek + ' |';
  const poLane = {};
  p.forEach((x) => { poLane[x.lane] = (poLane[x.lane] || 0) + 1; });
  const zluta = p.filter((x) => stari(x.posledni) === null || stari(x.posledni) > STARI).length;
  const L = ['# Přehled otevřených položek BACKLOGu (GENEROVANÉ — needitovat; `node scripts/utils/backlog_prehled.js --zapis`)', '',
    'Skládá se z `' + ZDROJ + '` (otevřené `- [ ]`). Lane = výslovné „vede <lane>“, jinak první session jmenovaná v položce („—“ = nikdo ji nevede). Datum = nejnovější datum v položce.',
    '🟡 = bez data, nebo starší než ' + STARI + ' dní. Položku měň v BACKLOGu, tenhle soubor se přeskládá sám (pre-commit).', '',
    '**Celkem ' + p.length + ' otevřených** · ' + Object.keys(poLane).sort().map((k) => k + ' ' + poLane[k]).join(' · ') + ' · 🟡 ' + zluta, '',
    '## Čeká na ownera (' + p.filter((x) => x.owner).length + ')', '| lane | naposledy | dní | položka | oddíl | řádek |', '|---|---|---|---|---|---|'];
  p.filter((x) => x.owner).forEach((x) => L.push(radek(x)));
  for (const lane of Object.keys(poLane).sort()) {
    const ps = p.filter((x) => x.lane === lane && !x.owner).sort((a, b) => (a.posledni || '') < (b.posledni || '') ? -1 : 1);
    if (!ps.length) continue;
    L.push('', '## ' + lane + ' (' + ps.length + ', nejstarší nahoře)', '| lane | naposledy | dní | položka | oddíl | řádek |', '|---|---|---|---|---|---|');
    ps.forEach((x) => L.push(radek(x)));
  }
  return L.join('\n') + '\n';
}

// Dny stárnou samy: porovnává se obsah bez sloupce „dní“ a bez součtu 🟡 v záhlaví, jinak by soubor „zastaral“ o půlnoci. Součet tu do
// 2027-01-01 chyběl: položka přešla přes 30 dní a smoke zastavil push všem, aniž se BACKLOG změnil. Týž den chybělo i minus: položka s termínem v budoucnu (2027-01-08) má dny záporné a po půlnoci zastavila nahrávání.
const bezDni = (s) => (s || '').replace(/\| (-?\d+|\?)( 🟡)? \|/g, '| · |').replace(/^(\*\*Celkem .*) · 🟡 \d+$/m, '$1');

function dnesni() { return new Date().toISOString().slice(0, 10); }
function cti(p) { try { return fs.readFileSync(ROOT + p, 'utf8').replace(/\r/g, ''); } catch (e) { return null; } }

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a.includes('--test')) {
    const t = '## Oddíl A\n- [ ] **Hlas časy** CODE-tune 2026-12-19, owner 2026-12-20\n  pokračování 2026-11-01\n- [x] hotové\n## B\n- [ ] Bez tučného, čeká na ownera\n- [ ] **Staré** 2026-01-01 CODE-v4\n';
    const p = polozky(t), ok = [];
    const chk = (jm, v) => { ok.push([jm, !!v]); };
    chk('1. tři otevřené, hotová ne', p.length === 3);
    chk('2. nejnovější datum z celé položky', p[0].posledni === '2026-12-20' && p[0].lane === 'CODE-tune');
    chk('3. bez data = null, owner poznán', p[1].posledni === null && p[1].owner && p[1].lane === '—');
    const s = sloz(t, '2026-12-20');
    chk('4. stará položka 🟡, čerstvá ne', /\| CODE-v4 \| 2026-01-01 \| 353 🟡 \|/.test(s) && /\| CODE-tune \| 2026-12-20 \| 0 \|/.test(s));
    chk('5. souhrn počtů', /\*\*Celkem 3 otevřených\*\*/.test(s));
    const q = polozky('## C\n- [ ] **Strom** (CODE-tree, 2026-10-09) do aplikace přes CODE-tune\n- [ ] **Předávka** CODE-read → CODE-tune, vede CODE-web\n');
    chk('6. lane = první jmenovaná v textu, ne první z pořadí', q[0].lane === 'CODE-tree');
    chk('7. výslovné „vede“ vyhrává', q[1].lane === 'CODE-web');
    chk('8. o rok později týž přehled sedí, jiná položka ne', sloz(t, '2026-12-20') !== sloz(t, '2027-12-20') && bezDni(sloz(t, '2026-12-20')) === bezDni(sloz(t, '2027-12-20'))
      && bezDni(sloz(t, '2026-12-20')) !== bezDni(sloz(t.replace('Staré', 'Nové'), '2026-12-20')));
    const u = t + '- [ ] **Termín** CODE-tune 2026-12-28\n';
    chk('9. termín v budoucnu: přehled sedí i další den', bezDni(sloz(u, '2026-12-20')) === bezDni(sloz(u, '2026-12-21')));
    ok.forEach(([j, v]) => console.log((v ? 'OK    ' : 'FAIL  ') + j));
    process.exit(ok.every(([, v]) => v) ? 0 : 1);
  }
  const text = cti(ZDROJ);
  if (text === null) { console.error('CHYBÍ VSTUP: ' + ZDROJ + ' (kořen ' + ROOT + ')'); process.exit(2); }
  const novy = sloz(text, dnesni());
  if (a.includes('--zapis')) { fs.writeFileSync(ROOT + VYSTUP, novy); console.log('zapsáno: ' + VYSTUP); process.exit(0); }
  if (a.includes('--over')) {
    const ted = cti(VYSTUP);
    if (bezDni(ted) === bezDni(novy)) { console.log('OK    přehled BACKLOGu: ' + VYSTUP + ' sedí s ' + ZDROJ); process.exit(0); }
    console.log('FAIL  přehled BACKLOGu: ' + VYSTUP + ' neodpovídá ' + ZDROJ + ' — node scripts/utils/backlog_prehled.js --zapis'); process.exit(1);
  }
  process.stdout.write(novy);
}
module.exports = { polozky, sloz };
