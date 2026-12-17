// PŘIHLÁŠENÍ KÓDEM — čekající kód projde všemi stavy produkčními funkcemi z v2/runar-auth.js (seed-and-assert, §19).
//
// Proč (CODE-tune 2026-12-17, hlášení 8a780beb, owner „1. ano, oprav to a nasaď“): tester kód e-mailem dostala, ale po návratu do appky
// neměla kam ho vložit — adresa čekajícího kódu žila jen v paměti stránky a nové načtení ji zahodilo; druhá žádost do minuty skončila
// jen hláškou bez políčka. Teď leží e-mail a čas žádosti v localStorage nejvýš AUTH_CODE_VALID_MIN (runar-config.js).
// Co hlídá (každý stav životního cyklu, „nové načtení“ = nový kontext se stejným úložištěm):
//   odeslání → uloženo, krok s kódem · nové načtení → okno samo otevřené u kódu · špatný kód → auth_code_bad · prošlý → auth_code_expired
//   · „request this after“ → políčko na kód + auth_code_wait · „Use a different email“ → smazáno · přihlášení → smazáno
//   · prošlý uložený kód po startu → okno zavřené, smazáno · úspěšné ověření → smazáno · fokus v kroku s kódem nejde do pole e-mailu.
// Co NEvidí: vzhled okna a skutečné doručení e-mailu (to je Brevo/Supabase); DOM je zástup, funkce jsou produkční.
//   node scripts/verify_prihlaseni_kodem.js        · --test = kontrola sama sebe (rozbitá kopie musí padnout)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = process.env.RUNAR_ROOT || path.resolve(__dirname, '..');
const AUTH = fs.readFileSync(path.join(R, 'v2', 'runar-auth.js'), 'utf8');
const CONFIG = fs.readFileSync(path.join(R, 'v2', 'runar-config.js'), 'utf8');
const TRANS = fs.readFileSync(path.join(R, 'v2', 'runar-translations.js'), 'utf8');

function platnost(cfg) {
  const m = cfg.match(/const\s+AUTH_CODE_VALID_MIN\s*=\s*(\d+)\s*;/);
  return m ? Number(m[1]) : null;
}

// „Stránka“: zástup DOM + úložiště, které přežije nové načtení (předává se mezi kontexty).
function stranka(zdroj, uloziste, min) {
  const el = {};
  const prvek = (id) => el[id] || (el[id] = { id, hidden: id === 'auth-step-code', value: '', textContent: '', className: '', style: {},
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); }, contains(c) { return this._s.has(c); } },
    focus() { ctx.document.activeElement = this; } });
  const casovace = [];
  const ctx = {
    console: { warn() {}, log() {}, error() {} }, JSON, Date, Math, RegExp, String, Number, Promise, URLSearchParams,
    setTimeout: (f) => { casovace.push(f); return 0; }, requestAnimationFrame: (f) => f(),
    localStorage: { getItem: (k) => (k in uloziste ? uloziste[k] : null), setItem: (k, v) => { uloziste[k] = String(v); }, removeItem: (k) => { delete uloziste[k]; } },
    document: { getElementById: prvek, addEventListener() {}, activeElement: null, title: '' },
    window: { addEventListener() {}, matchMedia: () => ({ matches: false }), location: { search: '', hash: '', pathname: '/' } },
    navigator: { userAgent: '' }, history: { replaceState() {} },
    AUTH_CODE_VALID_MIN: min, AUTH_EMAIL_ENABLED: true, DELAY_FOCUS: 0, lang: 'is',
    t: (k) => k, tp: (k, v) => k + ':' + JSON.stringify(v),
    setSt: (id, txt, cls) => { const p = prvek(id); p.textContent = txt; p.className = cls || ''; },
    sb: { auth: {} },
  };
  vm.createContext(ctx);
  vm.runInContext(zdroj, ctx, { filename: 'runar-auth.js' });
  ctx._dobehni = () => { while (casovace.length) casovace.shift()(); };
  ctx._el = prvek;
  return ctx;
}

async function zkus(zdroj, cfg, trans) {
  const vady = [];
  const ok = (jm, podm) => { if (!podm) vady.push(jm); };
  const min = platnost(cfg);
  ok('runar-config.js nemá AUTH_CODE_VALID_MIN', min > 0);
  ['auth_code_expired', 'auth_code_wait', 'auth_code_bad', 'auth_code_sent'].forEach((k) => {
    const n = (trans.match(new RegExp('^\\s*' + k + ':', 'gm')) || []).length;
    ok('překlad ' + k + ' není v EN i IS (' + n + '×)', n === 2);
  });
  if (!min) return vady;
  const U = {}, KLIC = 'runar_auth_code', EM = 'tester@example.is';

  // 1) odeslání
  let s = stranka(zdroj, U, min);
  s.sb.auth.signInWithOtp = async () => ({ data: {}, error: null });
  s._el('auth-email').value = EM;
  await s.sendLoginCode(); s._dobehni();
  ok('po odeslání není kód v úložišti', !!U[KLIC] && JSON.parse(U[KLIC]).e === EM);
  ok('po odeslání není vidět krok s kódem', s._el('auth-step-code').hidden === false);

  // 2) nové načtení → okno samo otevřené u kódu, fokus na kódu
  s = stranka(zdroj, U, min);
  s._authKodPoStartu(null, 'INITIAL_SESSION'); s._dobehni();
  ok('po novém načtení se okno neotevřelo', s._el('auth-modal').classList.contains('open'));
  ok('po novém načtení není vidět krok s kódem', s._el('auth-step-code').hidden === false && s._el('auth-step-email').hidden === true);
  ok('po novém načtení chybí v poznámce adresa', s._el('auth-code-note').textContent.indexOf(EM) >= 0);
  ok('po novém načtení míří fokus jinam než do pole kódu', s.document.activeElement && s.document.activeElement.id === 'auth-code');

  // 3) špatný kód, pak prošlý
  s.sb.auth.verifyOtp = async () => ({ error: { message: 'Token has expired or is invalid' } });
  s._el('auth-code').value = '12345678';
  await s.verifyLoginCode();
  ok('špatný kód nehlásí auth_code_bad', s._el('st-auth').textContent === 'auth_code_bad');
  vm.runInContext('_authCodeT = Date.now() - (AUTH_CODE_VALID_MIN + 1) * 60000', s);
  await s.verifyLoginCode();
  ok('prošlý kód nehlásí auth_code_expired', s._el('st-auth').textContent === 'auth_code_expired');

  // 4) „Use a different email“ → smazáno
  s.authCodeBack();
  ok('„Use a different email“ kód nesmazal', !(KLIC in U));

  // 5) druhá žádost do minuty → políčko na kód + hláška čekání
  s.sb.auth.signInWithOtp = async () => ({ data: {}, error: { message: 'For security purposes, you can only request this after 41 seconds.', status: 429 } });
  s._el('auth-email').value = EM;
  await s.sendLoginCode();
  ok('„request this after“ neukáže políčko na kód', s._el('auth-step-code').hidden === false);
  ok('„request this after“ nehlásí auth_code_wait', s._el('st-auth').textContent === 'auth_code_wait' && s._el('st-auth').className !== 'err');
  ok('„request this after“ kód neuloží', !!U[KLIC]);

  // 6) úspěšné ověření → smazáno
  s.sb.auth.verifyOtp = async () => ({ data: {}, error: null });
  vm.runInContext('closeAuthModal = function () {}', s);
  s._el('auth-code').value = '12345678';
  await s.verifyLoginCode();
  ok('úspěšné ověření kód nesmazalo', !(KLIC in U));

  // 7) přihlášení jinou cestou (Google) → smazáno
  U[KLIC] = JSON.stringify({ e: EM, t: Date.now() });
  s = stranka(zdroj, U, min);
  s._authKodPoStartu({ id: 'u' }, 'SIGNED_IN');
  ok('přihlášení kód nesmazalo', !(KLIC in U));

  // 8) prošlý uložený kód po startu → nic se neotevře, smazáno
  U[KLIC] = JSON.stringify({ e: EM, t: Date.now() - (min + 1) * 60000 });
  s = stranka(zdroj, U, min);
  s._authKodPoStartu(null, 'INITIAL_SESSION');
  ok('prošlý uložený kód otevřel okno', !s._el('auth-modal').classList.contains('open'));
  ok('prošlý uložený kód zůstal v úložišti', !(KLIC in U));

  // 9) bez čekajícího kódu se po startu nic neotevře (návštěvník)
  s = stranka(zdroj, U, min);
  s._authKodPoStartu(null, 'INITIAL_SESSION');
  ok('návštěvníkovi bez kódu se po startu otevřelo okno', !s._el('auth-modal').classList.contains('open'));
  return vady;
}

(async () => {
  if (process.argv.includes('--test')) {
    const rozbite = [
      ['bez uložení', AUTH.replace('  _kodUloz();\n', '\n').replace('  _kodUloz();\r\n', '\r\n'), CONFIG],
      ['bez obnovy', AUTH.replace("o = JSON.parse(localStorage.getItem(KOD_KLIC) || 'null');", ''), CONFIG],
      ['fokus do e-mailu', AUTH.replace('if (emailOn && !_authCodeEmail) setTimeout', 'if (emailOn) setTimeout'), CONFIG],
      ['bez platnosti', AUTH, CONFIG.replace(/const\s+AUTH_CODE_VALID_MIN[^\n]*/, '')],
    ];
    let spatne = 0;
    for (const [jm, a, c] of rozbite) {
      if (a === AUTH && c === CONFIG) { console.log('FAIL  --test: útok „' + jm + '“ nic nezměnil'); spatne++; continue; }
      const v = await zkus(a, c, TRANS).catch((e) => ['výjimka ' + e.message]);
      if (!v.length) { console.log('FAIL  --test: rozbitá kopie „' + jm + '“ prošla'); spatne++; }
    }
    console.log(spatne ? 'FAIL  kontrola přihlášení kódem je slepá' : 'OK    kontrola přihlášení kódem chytí rozbité kopie (' + rozbite.length + ')');
    process.exit(spatne ? 1 : 0);
  }
  const vady = await zkus(AUTH, CONFIG, TRANS).catch((e) => ['výjimka ' + e.stack]);
  vady.forEach((v) => console.log('  ✗ ' + v));
  console.log(vady.length ? 'FAIL  přihlášení kódem: ' + vady.length + ' vad' : 'OK    přihlášení kódem: čekající kód přežije nové načtení, všechny stavy (9) sedí');
  process.exit(vady.length ? 1 : 0);
})();
