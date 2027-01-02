// stav_runy.js — STAV RUNY skládaný strojem z jednoho místa (Rúnar V4, 2026-12-20, owner H201: „kenaz je rozdělaný, a ty nevíš, v jaké je
// fázi, pokud ti neřeknu … tvoje lepší řešení je jen krátkodobé“ → „ano, postav to“).
//
// Proč: stav runy psaný ručně (lab, zpráva, paměť) za pár dní neplatí a session ho nenajde; rozbor 23 opatření od 1. 11. (lab
// docs/eval/2026-12-19-jadro-cteni/README.md oddíl 13) ukázal, že vydrží jen to, co se skládá strojem a hlídá na souboru. Tenhle skript
// nic nepíše ručně: čte záznam pokusů záznam pokusů runy (docs/runy, přípona zkouseno) (jediné místo verdiktů), heslo docs/runy/<runa>.md (sféry a napětí)
// a appku v2/runar-character.js (štítky sfér v SFERY_JMENA) a skládá:
//   1. tabulku fáze: sféra × vrstva (napětí · obraz · ✦ · runa dne · Zrcadlo · Lucerna) se schváleným / čekajícím počtem a DALŠÍM KROKEM
//      = první vrstva podle pořadí vzoru, která ještě nemá nic schváleného;
//   2. seznam „čeká na ownera“: řádky záznamu, které byly ownerovi ukázané a verdikt nemají, seřazené podle stáří;
//   3. rozpor heslo × appka: sféry, které appka nese a heslo ne.
// Výstup: docs/kostra/stav-run.md (GENEROVANÉ, needitovat). Kontrola: `--over` (smoke) = soubor sedí s tím, co by skript složil teď;
// jinak FAIL — stav tedy nemůže tiše zestárnout. `--test` = útoky (prázdný záznam dá prázdnou tabulku, verdikt se počítá ze sloupce
// verdiktu, ne z popisu, čekající bez data se nezahodí).
// NETVRDÍ: že je text dobrý (to rozhoduje owner); jen kde co stojí podle záznamu.
//   node scripts/utils/stav_runy.js [runa]   · --zapis · --over · --test
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = (process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')).replace(/\\/g, '/') + '/';
const VYSTUP = 'docs/kostra/stav-run.md';
// Pořadí vzoru Kenazu (lab jádra oddíl 9 a 10; karta single, kenaz-vety-navrh oddíl 6): napřed napětí sféry, pak obraz, pak to, co stojí na čtení.
// 2026-12-20 (owner H212, R-11 přes CODE-read: „3 sfery, kazda jeden obraz“): hotová runa = tři sféry, v každé schválené napětí, obraz, čtení
// (věty 1–4, štítek „single · <Runa> · S<n> …“), ✦, Zrcadlo a Lucerna. Runa dne hotovou sféru nepodmiňuje (H212): sloupec zůstává, další krok ji přeskočí.
const VRSTVY = [
  ['tension', 'napětí'], ['image', 'obraz'], ['single', 'čtení'], ['thought', '✦'], ['rune of the day', 'runa dne'], ['mirror', 'Zrcadlo'], ['lantern', 'Lucerna'],
];
const MIMO_HOTOVOU = new Set(['rune of the day']);
// „🔶 open“ na začátku verdiktu = ukázané ownerovi, verdikt chybí (tak píšou záznamy Isy a Tiwazu); „seed“ a soudce bez ownera se nepočítají.
const CEKA = /(waiting for the owner|waits for the owner|shown to the owner|čeká na ownera|ceka na ownera|new wording waiting|^🔶 open)/i;

function cti(p) { try { return fs.readFileSync(ROOT + p, 'utf8').replace(/\r/g, ''); } catch (e) { return null; } }

// Řádky záznamu: | # | label | first tried | what became of it | where |
function radkyZaznamu(text) {
  const out = [];
  for (const r of (text || '').split('\n')) {
    const b = r.split('|').map((x) => x.trim());
    if (b.length < 6 || !/^\d+$/.test(b[1])) continue;
    const label = b[2], verdikt = b[4];
    const m = label.match(/^([a-z][a-z ]*?) · ([A-Z][a-z]+) · ([^·]*)/);
    if (!m) continue;
    const sf = (m[3].match(/\bS([1-9])\b/) || [])[1] || null;
    // stav jen ze sloupce verdiktu, ne z popisu návrhu
    // 2026-12-20: řádek nahrazený jiným (verdikt začíná ⇄ #n) není schválený text, i když v historii nese ✅ — jinak by heslo ukazovalo staré znění vedle nového (#114 → #170)
    const stav = /^\s*⇄/.test(verdikt) ? 'nahrazeno' : /✅|👍/.test(verdikt) ? 'ok' : /❌/.test(verdikt) ? 'ne' : 'ceka';
    out.push({ n: +b[1], druh: m[1], runa: m[2], sfera: sf ? +sf : null, label, datum: b[3], verdikt, stav, ukazano: CEKA.test(verdikt) });
  }
  return out;
}

// Sféry z hesla: „### 3.1 Name (v2 label S1)“ a jejich napětí (tabulka se sloupcem state)
// 2027-01-02: hesla osekané verze (H382, první Hagalaz) mají sféry i napětí jako řádky tabulek „| 3.1 | **Name** |“ a „| 3.1a | … |“.
// Skladač je neznal a o schváleném Hagalazu psal „heslo nemá sféry“. Stav nese nadpis oddílu (✅), 🔶 u řádku ho přebije.
function sferyHesla(text) {
  const L = (text || '').split('\n'), sf = [];
  let cur = null, oddil = false;
  for (const l of L) {
    if (/^## /.test(l)) oddil = /^## 3\. Spheres.*✅/.test(l);
    const ks = oddil && l.match(/^\| 3\.(\d) \| \*\*(.+?)\*\*/), kn = oddil && l.match(/^\| 3\.(\d)([a-z])\b([^|]*)\|/);
    if (ks) { sf.push({ n: +ks[1], jmeno: ks[2].trim(), napeti: [] }); continue; }
    if (kn) { const s = sf.find((x) => x.n === +kn[1]); if (s) s.napeti.push({ id: kn[2], stav: /❌/.test(kn[3]) ? 'ne' : /🔶/.test(kn[3]) ? 'ceka' : 'ok' }); continue; }
    const h = l.match(/^### 3\.(\d) (.+?)(?: \(|$)/);
    if (h) { cur = { n: +h[1], jmeno: h[2].trim(), napeti: [] }; sf.push(cur); continue; }
    if (/^## /.test(l)) cur = null;
    if (cur) {
      const b = l.split('|').map((x) => x.trim());
      if (b.length >= 6 && /^[a-z]$/.test(b[1])) cur.napeti.push({ id: b[1], stav: /✅/.test(b[4]) ? 'ok' : /❌/.test(b[4]) ? 'ne' : 'ceka' });
    }
  }
  return sf;
}

function sferyAppky(runa, kod) {
  const i = (kod || '').indexOf('var SFERY_JMENA = {');
  if (i < 0) return [];
  const blok = kod.slice(i, kod.indexOf('\n};', i));
  const j = blok.indexOf('\n  ' + runa + ': {');
  if (j < 0) return [];
  const k = blok.indexOf('\n  }', j);
  return [...blok.slice(j, k).matchAll(/\bS(\d):/g)].map((x) => +x[1]);
}

// Čekající nápady karet V4 (Rúnar V4 2026-12-20, owner: „kdo bude řešit ty nápady?“, H204): nápad v kartě, který nikdo nevezme do ruky,
// zůstane ležet stejně jako v labu. Proto se k dalšímu kroku runy vypíše, které nápady karty té vrstvy čekají — kdo vrstvu staví, je vidí
// sám a každý použije, nebo zamítne s důvodem (řádek nápadu pak nese ✅ nebo ❌ a z výpisu zmizí).
const KARTY_VRSTEV = { 'napětí': 'sfery-a-obrazy', 'obraz': 'sfery-a-obrazy', 'čtení': 'single', '✦': 'myslenka', 'runa dne': 'runa-dne', 'Zrcadlo': 'zrcadlo', 'Lucerna': 'lucerna' };
function napadyKarty(karta, io) {
  const t = io.cti('docs/eval/2026-11-26-v4-sfery/kostra-v4/' + karta + '.md') || '';
  const i = t.indexOf('### Waiting ideas');
  if (i < 0) return [];
  const out = [];
  for (const r of t.slice(i).split('\n').slice(1)) {
    if (/^#/.test(r)) break;
    const m = r.match(/^\| (N\d+) \|/);
    if (m && !/✅|❌/.test(r)) out.push(m[1]);
  }
  return out;
}

function stav(runa, io) {
  io = io || { cti };
  const heslo = io.cti('docs/runy/' + runa.toLowerCase() + '.md');
  const zaznam = io.cti('docs/runy/' + runa.toLowerCase() + '.zkouseno.md');
  const rows = radkyZaznamu(zaznam).filter((r) => r.runa === runa);
  const sf = sferyHesla(heslo);
  const obrazy = {};
  for (const m of (heslo || '').matchAll(/^\| (K\d+) \|[^|]*\|[^|]*\| S(\d) \|/gm)) obrazy[m[1]] = +m[2];
  for (const r of rows) if (!r.sfera) {
    const cast = r.label.split(' — ')[0], a = cast.match(/\b3\.(\d)[a-z]?\b/), k = cast.match(/· (K\d+)\b/);
    r.sfera = a ? +a[1] : k && obrazy[k[1]] || null;
  }
  const tab = sf.map((s) => {
    const bunky = VRSTVY.map(([druh]) => {
      if (druh === 'tension') return { ok: s.napeti.filter((x) => x.stav === 'ok').length, ceka: s.napeti.filter((x) => x.stav === 'ceka').length };
      const rr = rows.filter((r) => r.druh === druh && r.sfera === s.n);
      return { ok: rr.filter((r) => r.stav === 'ok').length, ceka: rr.filter((r) => r.stav === 'ceka').length };
    });
    const i = bunky.findIndex((b, k) => b.ok === 0 && !MIMO_HOTOVOU.has(VRSTVY[k][0]));
    const dalsi = i < 0 ? 'sféra hotová (napětí, obraz, čtení, ✦, Zrcadlo, Lucerna)' : VRSTVY[i][1];
    const napady = i < 0 ? [] : napadyKarty(KARTY_VRSTEV[dalsi], io);
    return { s, bunky, dalsi, napady };
  });
  const cekaNaOwnera = rows.filter((r) => r.stav === 'ceka' && r.ukazano).sort((a, b) => String(a.datum).localeCompare(String(b.datum)));
  const app = sferyAppky(runa, io.cti('v2/runar-character.js'));
  const navic = app.filter((n) => n > sf.length);
  return { runa, maHeslo: !!heslo, maZaznam: !!zaznam, sf, tab, cekaNaOwnera, app, navic, celkem: rows.length };
}

// Schválené texty vrstev (✦, runa dne, Zrcadlo, Lucerna, věty čtení) z verdiktů záznamu → blok v hesle mezi značkami. Proč: schválené kusy Kenazu
// ležely jen v záznamu pokusů a heslo vypadalo prázdné (lab jádra oddíl 9, H200); blok se skládá, takže se se záznamem nerozejde.
const ZNACKA_OD = '*[generated from the record of tries: approved texts by layer; do not edit]*', ZNACKA_DO = '*[end of generated]*';
const DRUHY_TEXTU = [['single', 'reading'], ['thought', '✦'], ['rune of the day', 'rune of the day'], ['mirror', 'Mirror'], ['lantern', 'Lantern']];
const kurziva = (x) => [...x.matchAll(/\*([^*]{8,})\*/g)].map((m) => m[1].trim());
// 2026-12-30 (lab jádro čtení §94): zamítnutí ownera v hlavě verdiktu; „❌ by … readers“ je nález čtenářů, ne ownerovo ne.
function schvalene(r) {
  const hlava = String(r.verdikt).split(/earlier:/)[0];
  const kusy = kurziva(r.label.replace(/(replaces|instead of)( v\d+)?:? \*[^*]+\*/g, '$1'));
  const cit = kurziva(hlava.split('❌')[0]).filter((t) => kusy.includes(t));
  const ne = hlava.replace(/❌ by [^;·.]*readers?/g, '').includes('❌');
  return { kusy: cit.length ? cit : (ne ? [] : kusy), necituje: ne && !cit.length && kusy.length > 0 };
}
// řádky, kde u ✅ stojí i ownerovo ❌ a verdikt necituje, která věta platí — do bloku nejde nic a --over to ohlásí
function necitovane(runa, io) {
  io = io || { cti };
  return radkyZaznamu(io.cti('docs/runy/' + runa.toLowerCase() + '.zkouseno.md')).filter((r) => r.runa === runa && r.stav === 'ok' && schvalene(r).necituje).map((r) => r.n);
}
function blokSchvalenych(runa, io) {
  io = io || { cti };
  const rows = radkyZaznamu(io.cti('docs/runy/' + runa.toLowerCase() + '.zkouseno.md')).filter((r) => r.runa === runa && r.stav === 'ok');
  const o = [ZNACKA_OD, 'Texts the owner approved, as written in the record of tries (row number in brackets; the verdict and its reason are there).'];
  for (const [druh, jm] of DRUHY_TEXTU) {
    const rr = rows.filter((r) => r.druh === druh);
    if (!rr.length) continue;
    // jen schválený TEXT (kurzíva ve štítku), ne komentář k verdiktu — heslo je zdroj obsahu, pravidla pro texty v něm hledají vzory
    const texty = [];
    // Týž text z více řádků jen jednou (s čísly všech řádků). Útržek do tří slov bez interpunkce je zmínka ve štítku (#195 „*Kenaz shows*“),
    // ne schválený text — 2026-12-27 v hesle stál mezi čteními a věty tam byly dvakrát (audit hesla, lab jádro-čtení §46).
    // Nahrazené znění („replaces *…*“, „instead of *…*“) se nebere. Řádek schválený zčásti: berou se jen věty, které sloupec verdiktu
    // cituje před prvním ❌; když cituje-li žádnou a ownerovo ❌ v něm je, nebere se nic (2026-12-27: blok „schválené“ nesl odmítnuté věty).
    for (const r of rr) {
      const kusy = schvalene(r).kusy;
      for (const t of kusy) {
      if (t.split(/\s+/).length < 4 && !/[.?!…]$/.test(t)) continue;
      const uz = texty.find((x) => x.t === t);
      if (uz) { if (!uz.n.includes(r.n)) uz.n.push(r.n); } else texty.push({ t, n: [r.n] });
      }
    }
    if (texty.length) o.push('- **' + jm + ':** ' + texty.map((x) => '*' + x.t + '* (' + x.n.map((n) => '#' + n).join(', ') + ')').join(' · '));
  }
  if (o.length === 2) o.push('- nothing approved yet');
  o.push(ZNACKA_DO);
  return o.join('\n');
}
function hesloSBlokem(runa, io) {
  io = io || { cti };
  const h = io.cti('docs/runy/' + runa.toLowerCase() + '.md');
  if (!h || h.indexOf(ZNACKA_OD) < 0) return null;
  const i = h.indexOf(ZNACKA_OD), j = h.indexOf(ZNACKA_DO, i);
  return h.slice(0, i) + blokSchvalenych(runa, io) + h.slice(j + ZNACKA_DO.length);
}

function md(st) {
  const o = [];
  o.push('## ' + st.runa);
  if (!st.maHeslo) { o.push('Heslo zatím není' + (st.maZaznam ? '; záznam pokusů má ' + st.celkem + ' řádků.' : '.')); return o.join('\n'); }
  if (!st.sf.length) o.push('Heslo nemá schválený oddíl se sférami → podle vzoru je další krok **sféry** (obrazy, čtení, Zrcadlo ani Lucerna se nepíšou).');
  else {
    o.push('| sféra | ' + VRSTVY.map((v) => v[1]).join(' | ') + ' | další krok |');
    o.push('|---|' + VRSTVY.map(() => '---').join('|') + '|---|');
    for (const t of st.tab) o.push('| ' + t.s.n + ' ' + t.s.jmeno + ' | ' + t.bunky.map((b) => (b.ok ? '✅ ' + b.ok : '—') + (b.ceka ? ' · 🔶 ' + b.ceka : '')).join(' | ') + ' | **' + t.dalsi + '**' + (t.napady.length ? ' (napřed projít čekající nápady karty: ' + t.napady.join(', ') + ')' : '') + ' |');
  }
  if (st.navic.length) o.push('⚠ Appka nese sféry S' + st.navic.join(', S') + ', které heslo nemá (heslo: ' + st.sf.length + ').');
  o.push('**Čeká na ownera** (ukázané, bez verdiktu): ' + (st.cekaNaOwnera.length ? '' : 'nic'));
  for (const r of st.cekaNaOwnera) o.push('- #' + r.n + ' · ' + r.datum + ' · ' + r.label.slice(0, 110));
  return o.join('\n');
}

function runy(io) {
  io = io || { cti };
  const sez = new Set();
  try { for (const f of fs.readdirSync(ROOT + 'docs/runy')) { const m = f.match(/^([a-z]+)\.(zkouseno\.)?md$/); if (m) sez.add(m[1][0].toUpperCase() + m[1].slice(1)); } } catch (e) {}
  return [...sez].sort();
}

function vystup(io) {
  const hlava = '# Stav run (GENEROVANÉ — needitovat; `node scripts/utils/stav_runy.js --zapis`)\n\n' +
    'Skládá se ze záznamu pokusů každé runy (`záznam pokusů runy (docs/runy, přípona zkouseno)`, sloupec verdiktu), z hesla (sféry a napětí) a z appky (štítky sfér).\n' +
    'Další krok = první vrstva podle pořadí vzoru Kenazu, která ještě nemá nic schváleného (runa dne hotovou sféru nepodmiňuje, H212). Hotová runa = tři sféry, každá hotová (H212). Ručně se nic nepíše; stav se mění jen tím, co se zapíše do záznamu.\n';
  const s = runy(io).map((r) => stav(r, io));
  const s1 = s.filter((x) => x.maHeslo), s2 = s.filter((x) => !x.maHeslo);
  return hlava + '\n' + s1.map(md).join('\n\n') + '\n\n## Runy bez hesla\n' + s2.map((x) => x.runa + (x.maZaznam ? ' (' + x.celkem + ')' : '')).join(' · ') + '\n';
}

function test() {
  const Z = (rows) => '| # | label | first tried | what became of it | where |\n|---|---|---|---|---|\n' + rows.join('\n') + '\n';
  const H = '## 3. Spheres ✅\n### 3.1 One (v2 label S1)\n| tension | a | b | state |\n|---|---|---|---|\n| a | x | y | ✅ (owner, H1) |\n| b | x | y | 🔶 v2 |\n## 4. Next\n';
  const io = (z, h, k) => ({ cti: (p) => p.endsWith('.zkouseno.md') ? z : p.endsWith('.md') ? h : p.endsWith('.js') ? (k || '') : null });
  const ok = [];
  const chk = (jm, v) => ok.push([jm, !!v]);
  const prazdny = stav('Kenaz', io(Z([]), H));
  { const R = (v) => io(Z(['| 9 | single · Kenaz · S1 whole · v1 — *First sentence here.* *Second sentence here.* | d | ' + v + ' | w |']), H);
    chk('9b. ✅ i ownerovo ❌ bez citace: do schválených nic a řádek se ohlásí', !/sentence here/.test(blokSchvalenych('Kenaz', R('✅ H1 · ❌ owner on one'))) && necitovane('Kenaz', R('✅ H1 · ❌ owner on one')).join() === '9');
    chk('9c. s citací jen citovaná věta; ❌ čtenářů se za ownerovo nepočítá', /First sentence here/.test(blokSchvalenych('Kenaz', R('✅ *First sentence here.* ❌ owner'))) && !/Second sentence/.test(blokSchvalenych('Kenaz', R('✅ *First sentence here.* ❌ owner')))
      && /Second sentence/.test(blokSchvalenych('Kenaz', R('✅ H1 · ❌ by blind readers'))) && !necitovane('Kenaz', R('✅ H1 · ❌ by blind readers')).length); }
  chk('1. prázdný záznam: žádný obraz, další krok je obraz (ne „hotovo“)', prazdny.tab[0].bunky[1].ok === 0 && prazdny.tab[0].dalsi === 'obraz');
  const s2 = stav('Kenaz', io(Z(['| 1 | image · Kenaz · S1 · v1 — x ✅ in the label | 2026-12-01 | 🔶 waiting for the owner | w |']), H));
  chk('2. ✅ v popisu návrhu se nepočítá, verdikt je jen ze sloupce verdiktu', s2.tab[0].bunky[1].ok === 0 && s2.cekaNaOwnera.length === 1);
  const s3 = stav('Kenaz', io(Z(['| 2 | image · Kenaz · S1 · v2 — y | 2026-12-02 | ✅ owner H5 | w |']), H));
  chk('3. schválený obraz posune další krok na čtení', s3.tab[0].dalsi === 'čtení');
  const vse = ['| 3 | image · Kenaz · S1 · v1 — a | d | ✅ H1 | w |', '| 4 | single · Kenaz · S1 whole reading · v1 — b | d | ✅ H1 | w |', '| 5 | thought · Kenaz · S1 · v1 — c | d | ✅ H1 | w |',
    '| 6 | mirror · Kenaz · S1 · v1 — e | d | ✅ H1 | w |', '| 7 | lantern · Kenaz · S1 · v1 — f | d | ✅ H1 | w |'];
  const s7 = stav('Kenaz', io(Z(vse), H));
  chk('7. všechno kromě runy dne schválené = sféra hotová (runu dne H212 nepočítá)', /hotová/.test(s7.tab[0].dalsi));
  const s8 = stav('Kenaz', io(Z(vse.filter((r) => !/mirror/.test(r))), H));
  chk('8. chybí Zrcadlo = další krok Zrcadlo, ne hotovo', s8.tab[0].dalsi === 'Zrcadlo');
  const s4 = stav('Kenaz', io(Z([]), '# no spheres\n'));
  chk('4. heslo bez sfér: žádná tabulka, krok sféry', s4.sf.length === 0 && /sféry/.test(md(s4)));
  const s5 = stav('Kenaz', io(Z([]), H, 'var SFERY_JMENA = {\n  Kenaz: {\n    S1: { en: 1 },\n    S2: { en: 2 },\n  },\n};'));
  chk('5. appka se sférou navíc proti heslu = varování', s5.navic.join() === '2');
  const K = '### Waiting ideas\n| no. | idea | from | how |\n|---|---|---|---|\n| N1 | a | b | c |\n| N2 | x ✅ used | b | c |\n';
  const io6 = { cti: (p) => p.endsWith('sfery-a-obrazy.md') ? K : p.endsWith('.zkouseno.md') ? Z([]) : p.endsWith('.md') ? H : '' };
  const s6 = stav('Kenaz', io6);
  chk('6. čekající nápad karty stojí u dalšího kroku, vyřízený (✅) ne', s6.tab[0].napady.join() === 'N1' && /N1/.test(md(s6)));
  const s9 = blokSchvalenych('Kenaz', io(Z(['| 8 | single · Kenaz · S1 — *Much effort goes around it.* | d | ✅ H1 | w |', '| 9 | single · Kenaz · S1 — without *Kenaz shows* — *Much effort goes around it.* | d | ✅ H1 | w |']), H));
  chk('9. týž text ze dvou řádků stojí jednou s oběma čísly', s9.split('Much effort goes around it.').length === 2 && /\(#8, #9\)/.test(s9));
  chk('10. útržek do tří slov bez interpunkce (zmínka ve štítku) se za schválený text nebere', !/\*Kenaz shows\*/.test(s9));
  const b = (lab, verd) => blokSchvalenych('Kenaz', io(Z(['| 8 | single · Kenaz · S1 — ' + lab + ' | d | ' + verd + ' | w |']), H));
  chk('11. nahrazené znění v popisu („replaces“, „instead of“) se za schválené nebere', !/Old wording stays out/.test(b('v2 (replaces v1 *Old wording stays out here.*) — *New wording is in now.*', '✅ H1')) && !/Old wording stays out/.test(b('*New wording is in now.* instead of *Old wording stays out here.*', '✅ H1')));
  const c = b('*The first one is good.* · *The second one is bad.*', '✅ H1 (*The first one is good.*); in v2');
  chk('12. verdikt cituje schválenou větu = stojí jen ta', /first one is good/.test(c) && !/second one is bad/.test(c));
  chk('13. řádek schválený zčásti bez citace = nestojí nic', !/first one is good/.test(b('*The first one is good.* · *The second one is bad.*', '✅ H1 for one; ❌ the other')));
  chk('14. ❌ od slepých čtenářů schválení nemaže', /first one is good/.test(b('*The first one is good.*', '✅ H1: in the app; ❌ by the readers: a riddle')));
  const HK = '## 3. Spheres ✅ (owner)\n| | sphere | event |\n|---|---|---|\n| 3.1 | **One** | M1 |\n| 3.2 | **Two** | M2 |\n| tension | a | b |\n|---|---|---|\n| 3.1a | x | y |\n| 3.2a 🔶 | x | y |\n## 7. Images\n| id | EN | IS | sphere |\n|---|---|---|---|\n| K2 | t | — | S2 |\n';
  const s15 = stav('Kenaz', io(Z(['| 1 | image · Kenaz · 3.1a · v1 — a | d | ✅ H1 | w |', '| 2 | mirror · Kenaz · K2 step · v1 — b | d | ✅ H1 | w |']), HK));
  chk('15. krátký tvar hesla: dvě sféry z tabulky, napětí podle značky, řádky záznamu podle 3.1a a K2', s15.sf.map((x) => x.jmeno).join() === 'One,Two' && s15.sf[0].napeti[0].stav === 'ok' && s15.sf[1].napeti[0].stav === 'ceka'
    && s15.tab[0].bunky[1].ok === 1 && s15.tab[1].bunky.reduce((x, c) => x + c.ok, 0) === 1);
  chk('16. týž tvar bez ✅ v nadpisu oddílu sféry nedá', stav('Kenaz', io(Z([]), HK.replace('Spheres ✅', 'Spheres 🔶'))).sf.length === 0);
  for (const [j, v] of ok) console.log((v ? 'OK    ' : 'FAIL  ') + j);
  const zle = ok.filter((x) => !x[1]).length;
  console.log(zle ? 'FAIL  stav_runy --test: ' + zle + ' nesedí' : 'OK    stav_runy --test: ' + ok.length + ' stavů');
  process.exit(zle ? 1 : 0);
}

// Povinné vstupy skladače (CODE-tune 2026-12-20 po 4f9c844: pre-commit skládal z kopie indexu bez karet V4 a skladač je tiše nenašel —
// stav v commitu zůstal starý). Chybí-li některý, skladač NIC nesloží a skončí chybou: commit se zastaví a je vidět, který vstup chybí
// v kopii (_STAV_KOPIE v hooks/pre-commit.py). Nový vstup skladače = řádek sem i tam.
const POVINNE_VSTUPY = ['v2/runar-character.js', 'docs/runy'].concat([...new Set(Object.values(KARTY_VRSTEV))].map((k) => 'docs/eval/2026-11-26-v4-sfery/kostra-v4/' + k + '.md'));
function chybejiciVstupy() { return POVINNE_VSTUPY.filter((x) => !fs.existsSync(ROOT + x)); }

if (require.main === module) {
  const a = process.argv.slice(2);
  if (!a.includes('--test')) {
    const ch = chybejiciVstupy();
    if (ch.length) { console.error('CHYBÍ VSTUP: ' + ch.join(', ') + ' (kořen ' + ROOT + ') — stav run se nesloží'); process.exit(2); }
  }
  if (a.includes('--test')) test();
  else if (a.includes('--zapis')) {
    fs.writeFileSync(ROOT + VYSTUP, vystup()); console.log('zapsáno: ' + VYSTUP);
    for (const r of runy()) { const n = hesloSBlokem(r); if (n !== null && n !== cti('docs/runy/' + r.toLowerCase() + '.md')) { fs.writeFileSync(ROOT + 'docs/runy/' + r.toLowerCase() + '.md', n); console.log('zapsáno: heslo ' + r + ' (schválené texty)'); } }
  }
  else if (a.includes('--over')) {
    const bezCitace = runy().map((r) => [r, necitovane(r)]).filter((x) => x[1].length);
    if (bezCitace.length) { console.log('FAIL  stav run: řádek záznamu má ✅ i ❌ a necituje, která věta platí — ' + bezCitace.map((x) => x[0] + ' #' + x[1].join(', #')).join(' · ') + ' (ve verdiktu před prvním ❌ uveď schválené věty kurzívou)'); process.exit(1); }
    const zastarale = runy().filter((r) => { const n = hesloSBlokem(r); return n !== null && n !== cti('docs/runy/' + r.toLowerCase() + '.md'); });
    if (zastarale.length) { console.log('FAIL  stav run: schválené texty v hesle ' + zastarale.join(', ') + ' neodpovídají záznamu pokusů — node scripts/utils/stav_runy.js --zapis'); process.exit(1); }
    const teď = vystup(), soubor = cti(VYSTUP);
    if (soubor === teď) { console.log('OK    stav run: ' + VYSTUP + ' sedí se záznamy pokusů, hesly a appkou'); process.exit(0); }
    console.log('FAIL  stav run: ' + VYSTUP + ' neodpovídá záznamům (něco se zapsalo a stav se nepřesložil) — node scripts/utils/stav_runy.js --zapis'); process.exit(1);
  } else if (a[0]) console.log(md(stav(a[0])));
  else console.log(vystup());
}
module.exports = { stav, md, vystup, radkyZaznamu, sferyHesla, blokSchvalenych };
