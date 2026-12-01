// Rejstřík ownerových slov — každá zpráva ownera ze všech přepisů (CODE i Cowork) v jednom souboru, hledatelná za zlomek sekundy.
//
// Proč (owner 2026-11-28): „Já to hledat nebudu. Vy to hledáte na můj dotaz. Pokud je něco někde schované, dlouhé, že to celé ani nečtete,
// tak na to vytvoř systém. Všeho bude jen přibývat. Vy si nic nepamatujete.“ Do té doby šla ownerova slova najít jen přes
// najdi_v_konverzacich.js, který pokaždé čte všech ~3 700 přepisů (34 s) — proto ho nikdo nepouštěl a session hledaly jen v docích.
// Tady se přepisy přečtou jednou a pak se dočítá jen to, co přibylo (přepis jen roste → čte se od posledního konce řádku). Do rejstříku jde
// i vše, co owner vložil (texty od GPT a Gemini, PDF, handoffy) — vložený text je součást jeho zprávy, takže se neztratí, ani když ho žádná
// session neuloží. Hledá v něm scripts/utils/uz_vime.js (vrstva „tvoje slova“), který hooky vynucují před každým návrhem.
// Klasifikaci zpráv (owner / Claude / jiná session / systém) nedělá tenhle soubor — bere ji z najdi_v_konverzacich.js (zpravaZRadku), §18.
// Soubor rejstříku žije MIMO repo (~/runar-eval/rejstrik/): přepisy nesou osobní údaje a repo je veřejné (DECISIONS 2026-08-08).
// Je odvoditelný z přepisů — smazat ho jde kdykoli, příští běh ho postaví znovu (první stavba ~1 min).
//   node scripts/utils/rejstrik_ownera.js            aktualizuje a vypíše stav
//   node scripts/utils/rejstrik_ownera.js --test     samotest (dočasná složka, skutečný rejstřík se nemění)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const K = require('./najdi_v_konverzacich.js');

const VERZE = 4;   // 4 = 2026-11-28 čtení po kusech (přepisy nad 512 MB dřív chyběly);   // 3 = 2026-11-28 přesnější rozlišení owner × systém (najdi_v_konverzacich.js)   // změna tvaru záznamu nebo pravidel klasifikace → rejstřík se postaví znovu
const VYCHOZI = path.join(os.homedir(), 'runar-eval', 'rejstrik', 'owner.json');
// Bloky, které do zprávy ownera přidává prostředí, ne owner (připomínky, kontext IDE) — do rejstříku nepatří.
const CIZI_BLOK = /^\s*<(system-reminder|ide_|local-command|command-|task-notification)/;

function textOwnera(m) {
  return K.text(m.content, false).map((x) => x.t).filter((t) => t && !CIZI_BLOK.test(t)).join('\n').trim();
}

// Po kusech přes najdi_v_konverzacich.radkySouboru — přepis nad ~512 MB se jako jeden řetězec načíst nedá (2026-11-28: 758 MB přepis chyběl).
function prectiOd(soubor, od, velikost) {
  const r = K.radkySouboru(soubor, od, velikost);
  return { radky: r.radky, novyOd: r.konec };
}

function aktualizuj(opt = {}) {
  const cil = opt.soubor || VYCHOZI;
  const prepisy = opt.prepisy || K.vsechnyPrepisy();
  let rej = { verze: VERZE, soubory: {} };
  try { const r = JSON.parse(fs.readFileSync(cil, 'utf8')); if (r.verze === VERZE) rej = r; } catch (_) {}
  const zive = new Set();
  let zmeneno = 0;
  for (const { soubor, zdroj } of prepisy) {
    zive.add(soubor);
    let st; try { st = fs.statSync(soubor); } catch (_) { continue; }
    const byl = rej.soubory[soubor];
    if (byl && byl.velikost === st.size) continue;
    let zaznam = byl && st.size > byl.velikost ? byl : { zdroj, sid: path.basename(soubor, '.jsonl').slice(0, 8), velikost: 0, od: 0, zpravy: [] };
    let cteni; try { cteni = prectiOd(soubor, zaznam.od, st.size); } catch (_) { continue; }
    for (const line of cteni.radky) {
      if (!line || line.indexOf('"user"') < 0 && line.indexOf('queued_command') < 0) continue;   // rychlé síto: owner je jen v user / queued_command
      const z = K.zpravaZRadku(line, soubor);
      if (!z || z.kdo !== 'owner') continue;
      const t = textOwnera(z.m);
      if (t) zaznam.zpravy.push({ cas: z.e.timestamp || '', t });
    }
    zaznam.velikost = st.size; zaznam.od = cteni.novyOd;
    rej.soubory[soubor] = zaznam; zmeneno++;
  }
  // Přepis, který z disku zmizel, v rejstříku ZŮSTÁVÁ (ownerova slova se neztrácejí; přepisy se od 2026-10-11 nemažou, zálohy jsou šifrované).
  if (zmeneno) {
    fs.mkdirSync(path.dirname(cil), { recursive: true });
    const tmp = cil + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(rej));
    fs.renameSync(tmp, cil);
  }
  return { rej, zmeneno, zive: zive.size };
}

// pojmy: pole slov; nález = zpráva s aspoň jedním pojmem. Řazení: víc různých pojmů napřed, pak novější. Ukázka kolem prvního výskytu.
function hledejOwner(pojmy, opt = {}) {
  const { rej } = opt.rej ? { rej: opt.rej } : aktualizuj(opt);
  // opt.koncepty (uz_vime.js, synonyma z pojmy.json): skóre = počet RŮZNÝCH pojmů, synonyma téhož pojmu se nesčítají
  const koncepty = (opt.koncepty || pojmy.map((p) => [p])).map((k) => k.map((p) => K.norm(p)).filter(Boolean)).filter((k) => k.length);
  const out = [];
  for (const z of Object.values(rej.soubory)) {
    for (const x of z.zpravy) {
      const n = K.norm(x.t);
      const shod = koncepty.map((k) => k.find((p) => n.includes(p))).filter(Boolean);
      if (!shod.length) continue;
      const i = n.indexOf(shod[0]);
      const ukazka = x.t.slice(Math.max(0, i - 140), i + shod[0].length + 220).replace(/\s+/g, ' ').trim();
      out.push({ cas: x.cas, zdroj: z.zdroj, sid: z.sid, skore: shod.length, delka: x.t.length, ukazka });
    }
  }
  out.sort((a, b) => b.skore - a.skore || (b.cas || '').localeCompare(a.cas || ''));
  return out;
}

function samotest() {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'rej-')), f = path.join(t, 'abc12345.jsonl'), cil = path.join(t, 'rej.json');
  const rad = (o) => JSON.stringify(o) + '\n';
  const ok = [], chk = (jm, v) => ok.push([jm, !!v]);
  fs.writeFileSync(f, rad({ type: 'user', timestamp: '2026-11-01T10:00:00Z', message: { content: 'runa dne má být statická' } })
    + rad({ type: 'assistant', timestamp: '2026-11-01T10:01:00Z', message: { content: [{ type: 'text', text: 'runa dne od Claude' }] } })
    + rad({ type: 'user', timestamp: '2026-11-01T10:02:00Z', message: { content: [{ type: 'text', text: 'Gemini píše: Kenaz je oheň' }, { type: 'text', text: '<system-reminder>runa dne připomínka</system-reminder>' }] } }));
  const P = [{ soubor: f, zdroj: 'CODE' }];
  let r = aktualizuj({ soubor: cil, prepisy: P });
  chk('1. první stavba přečte přepis', r.zmeneno === 1);
  chk('2. jen ownerova slova (2 zprávy), Claude ne', r.rej.soubory[f].zpravy.length === 2);
  chk('3. připomínka prostředí se do textu nedostane', !/připomínka/.test(r.rej.soubory[f].zpravy[1].t));
  chk('4. vložený text (Gemini) je hledatelný', hledejOwner(['kenaz'], { soubor: cil, prepisy: P }).length === 1);
  r = aktualizuj({ soubor: cil, prepisy: P });
  chk('5. beze změny přepisu se nečte znovu', r.zmeneno === 0);
  fs.appendFileSync(f, rad({ type: 'user', timestamp: '2026-11-02T10:00:00Z', message: { content: 'runa dne a Kenaz bez světla' } }) + '{"type":"user","message":{"content":"rozepsan');
  r = aktualizuj({ soubor: cil, prepisy: P });
  chk('6. přibylo → dočte jen nové celé řádky (3 zprávy, rozepsaný řádek čeká)', r.zmeneno === 1 && r.rej.soubory[f].zpravy.length === 3);
  const h = hledejOwner(['runa dne', 'kenaz'], { soubor: cil, prepisy: P });
  chk('7. víc shodných pojmů napřed', h[0].skore === 2 && /bez světla/.test(h[0].ukazka));
  chk('8. bez diakritiky: „svetla“ najde „světla“', hledejOwner(['svetla'], { soubor: cil, prepisy: P }).length === 1);
  fs.rmSync(f);
  chk('9. smazaný přepis v rejstříku zůstane', hledejOwner(['statick'], { soubor: cil, prepisy: [] }).length === 1);
  fs.rmSync(t, { recursive: true, force: true });
  for (const [jm, v] of ok) console.log((v ? 'OK    ' : 'FAIL  ') + jm);
  return ok.every(([, v]) => v) ? 0 : 1;
}

if (require.main === module) {
  if (process.argv.includes('--test')) process.exit(samotest());
  const t0 = Date.now();
  const { rej, zmeneno, zive } = aktualizuj();
  const n = Object.values(rej.soubory).reduce((a, z) => a + z.zpravy.length, 0);
  console.log('OK    rejstřík ownerových slov: ' + n + ' zpráv z ' + Object.keys(rej.soubory).length + ' přepisů (na disku ' + zive + '), aktualizováno '
    + zmeneno + ' přepisů za ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s · ' + VYCHOZI);
}
module.exports = { aktualizuj, hledejOwner, VYCHOZI };
