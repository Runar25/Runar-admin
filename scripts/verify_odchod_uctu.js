// verify_odchod_uctu.js — odhlášení platí vždy a nic po účtu v telefonu nezůstane; karta s QR se do otevřené appky dostane (CODE-tune 2026-12-29).
//
// Proč: kolo hledání děr 2026-12-29 (owner „pokračuj v hledání dalších děr a oprav je“). Skutečná appka v prohlížeči, relace vymyšlená, odpovědi
// Supabase podvržené (nic neodejde ven).
// (A) odhlášení odpojí upozornění na runu dne od účtu dřív, než skončí relace · (B) odhlášení s vypršelou relací, když server neodpovídá: do té
// doby knihovna vrátila chybu, relaci nechala a tlačítko neudělalo nic · (C) #kort=… v už otevřené appce předvyplní kód (stránka se nenačte znovu)
// · (D) runa dne, která dorazí po odhlášení, se neukáže · (E) jazyk přepnutý během čekání na runu dne: text skončí v novém jazyce · (F) odběr
// prohlížeče patřící jinému účtu se zruší a přepínač ukáže vypnuto, vlastní zůstane zapnutý · (G) jiný účet přihlášený z druhého okna: stránka
// začne znovu, nic z předchozího účtu nezůstane · (H) jazyk přepnutý, když se píše životní runa: uloží se s jazykem, ve kterém vznikla.
// Netvrdí nic o doručení upozornění ani o naskenování karty foťákem telefonu.
//   node scripts/verify_odchod_uctu.js
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const V2 = path.join(path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..')), 'v2');
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const srv = http.createServer((req, res) => {
  const f = path.join(V2, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(V2) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
const UID = '00000000-0000-4000-8000-000000000001';
const UCET = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'test@example.com', created_at: '2026-01-01T00:00:00Z', user_metadata: { lang: 'en' }, app_metadata: {} };
const relace = (za) => { const exp = Math.floor(Date.now() / 1000) + za;
  return { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: UID, exp, role: 'authenticated' }) + '.x', refresh_token: 'vymysleny', token_type: 'bearer', expires_in: 3600, expires_at: exp, user: UCET }; };
const PROFIL = { tier: 'standard', credits_balance: 0, free_balance: 0, month_units: 0, month_key: '', voice_month_count: 0, voice_month_key: '', name: 'Bjorn', norse_name: '', address_pref: 'name', lang: 'en',
  dob_day: 5, dob_month: 5, address_gender: 'kk', is_tester: true, analytics_opt_out: false, tester_consent_at: '2026-01-01T00:00:00Z', question_consent_at: null };
const HLAV = [{ name: 'Access-Control-Allow-Origin', value: '*' }, { name: 'Access-Control-Allow-Headers', value: '*' }, { name: 'Access-Control-Allow-Methods', value: '*' }, { name: 'Content-Type', value: 'application/json' }];

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const ZAKLAD = 'http://127.0.0.1:' + srv.address().port + '/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { console.log('FAIL  prohlížeč (Chrome/Edge) nenalezen'); process.exit(1); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'odchod-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  const konec = (kod) => { try { proc.kill(); } catch (e) {} srv.close(); setTimeout(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} process.exit(kod); }, 300); };
  setTimeout(() => { console.log('FAIL  kontrola nedoběhla do 75 s'); konec(1); }, 75000).unref();
  let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/); } catch (e) {} }
  const ws = new WebSocket('ws://127.0.0.1:' + dp[0] + dp[1]); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
  let id = 0; const wait = {}, posluchac = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d.result || { chyba: d.error }); delete wait[d.id]; } else if (d.sessionId && posluchac[d.sessionId]) posluchac[d.sessionId](d); };
  const cmd = (method, params, sessionId) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {}, sessionId })); });
  const ref = (fs.readFileSync(path.join(V2, 'runar-config.js'), 'utf8').match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];

  // Jedna situace = vlastní čisté úložiště. token503 = obnova relace selhává; odber = co databáze vrátí na dotaz po řádku odběru.
  async function situace({ ulozena, token503 = false, odber = [] }) {
    const { browserContextId } = await cmd('Target.createBrowserContext');
    const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
    const c = (m, p) => cmd(m, p, sessionId), volani = [];
    posluchac[sessionId] = (d) => {
      if (d.method !== 'Fetch.requestPaused') return;
      const u = d.params.request.url, met = d.params.request.method, opt = met === 'OPTIONS', tok = !opt && /\/auth\/v1\/token/.test(u);
      if (!opt) volani.push(met + ' ' + u.replace(/^https?:\/\/[^/]+/, '').split('?')[0]);
      const telo = opt ? {} : tok ? (token503 ? { message: 'test' } : relace(3600)) : /auth.v1.user/.test(u) ? UCET : /user_profiles/.test(u) ? [PROFIL] : /push_subscriptions/.test(u) && met === 'GET' ? odber : [];
      c('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: tok && token503 ? 503 : 200, responseHeaders: HLAV, body: Buffer.from(JSON.stringify(telo)).toString('base64') });
    };
    for (const x of ['Page', 'Runtime']) await c(x + '.enable');
    await c('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await c('Fetch.enable', { patterns: [{ urlPattern: '*supabase.co*' }] });
    await c('Page.addScriptToEvaluateOnNewDocument', { source: `if (!localStorage.getItem('zkouska')) { localStorage.setItem('zkouska','1');
      localStorage.setItem('sb-${ref}-auth-token', ${JSON.stringify(JSON.stringify(relace(ulozena)))}); localStorage.setItem('runar_lang','en'); localStorage.setItem('runar_wts_seen','1'); }
      navigator.sendBeacon = function () { return true; };` });
    await c('Page.navigate', { url: ZAKLAD });
    const ev = async (e) => { const r = await c('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? { EXC: r.exceptionDetails.exception && r.exceptionDetails.exception.description } : r.result && r.result.value; };
    const az = async (e, ms) => { for (let i = 0; i < ms / 100; i++) { if ((await ev(`(() => { try { return !!(${e}); } catch (x) { return false; } })()`)) === true) return true; await sleep(100); } return false; };
    await az(`startHotov && currentUser && ${token503 ? 'true' : 'profileLoaded && priznakyNacteny'}`, 15000);
    return { ev, az, volani };
  }
  const KLIC = `localStorage.getItem('sb-${ref}-auth-token')`;
  const res = [], ok = (n, c, i) => res.push((c ? 'OK    ' : 'FAIL  ') + n + (c ? '' : ' — ' + JSON.stringify(i)));

  await Promise.all([
    (async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("_rodPush.sub = { endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska' }; handleAuthBtn(); 1");
      const pryc = await s.az('!' + KLIC, 9000), d = s.volani.indexOf('DELETE /rest/v1/push_subscriptions'), l = s.volani.indexOf('POST /auth/v1/logout');
      ok('(A) odhlášení napřed odpojí upozornění na runu dne, pak skončí relaci', pryc && d >= 0 && l > d, { pryc, d, l });
    })(),
    (async () => {
      const s = await situace({ ulozena: -5000, token503: true });
      const pred = await s.ev(`!!${KLIC} && !!currentUser`);
      await s.ev('window.__stara = 1; handleAuthBtn(); 1');
      const nova = await s.az('!window.__stara && startHotov', 15000), stav = await s.ev(`({ klic: !!${KLIC}, ucet: !!localStorage.getItem('runar_ucet'), user: !!currentUser })`);
      ok('(B) vypršelá relace a server neodpovídá: odhlášení přesto platí', pred === true && nova && !stav.klic && !stav.user && !stav.ucet, { pred, nova, stav });
    })(),
    (async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__stara = 1; location.hash = '#kort=FEHU-7K3M-P9QX'; 1");
      await s.az("document.getElementById('redeem-input').value", 3000);
      const k = await s.ev("({ kod: document.getElementById('redeem-input').value, videt: document.getElementById('redeem-section').style.display !== 'none', stejna: !!window.__stara, hash: location.hash })");
      ok('(C) karta s QR otevřená do běžící appky: kód je předvyplněný a z adresy zmizí', k.kod === 'FEHU-7K3M-P9QX' && k.videt && k.stejna && !k.hash, k);
    })(),
    (async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__pust = null; callProxy = function () { window.__volani = (window.__volani || 0) + 1; return new Promise(function (r) { window.__pust = r; }); }; _rodCti(RUNES[0]); 1");
      await s.az('window.__pust', 3000);
      await s.ev("currentUser = null; updateAuthUI(); window.__pust({ text: 'Cizi text dne.', rune: RUNES[0].n }); 1");
      await sleep(400);
      const d = await s.ev("({ ma: _rodMa, text: document.getElementById('rod-result').textContent.indexOf('Cizi text') >= 0, bezi: _rodBezi })");
      ok('(D) runa dne po odhlášení se neukáže a obrazovka nezamrzne', d.ma === false && !d.text && d.bezi === false, d);
    })(),
    (async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__v = []; callProxy = function () { var L = lang; return new Promise(function (r) { window.__v.push({ L: L, r: r }); }); }; _rodCti(RUNES[0]); 1");
      await s.az('window.__v.length === 1', 3000);
      await s.ev("setLang('is'); window.__v[0].r({ text: 'English day.', rune: RUNES[0].n }); 1");
      const dva = await s.az('window.__v.length === 2', 3000);
      await s.ev("window.__v[1] && window.__v[1].r({ text: 'Dagurinn.', rune: RUNES[0].n }); 1"); await sleep(300);
      const e = await s.ev("({ jazyk: _rodText.lang, text: _rodText.text, druhe: window.__v[1] && window.__v[1].L })");
      ok('(E) jazyk přepnutý během čekání: runa dne skončí v novém jazyce', dva && e.jazyk === 'is' && e.text === 'Dagurinn.' && e.druhe === 'is', e);
    })(),
    (async () => {
      const s = await situace({ ulozena: 3600 }), B = '00000000-0000-4000-8000-000000000002';
      const jiny = relace(3600); jiny.user = Object.assign({}, UCET, { id: B }); jiny.access_token = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: B, exp: jiny.expires_at, role: 'authenticated' }) + '.x';
      const tyz = await s.ev(`(async () => { window.__stara = 1; _lifeRuneText = 'Runa uctu A.'; await sb.auth._notifyAllSubscribers('SIGNED_IN', ${JSON.stringify(relace(3600))}, false); await new Promise((r) => setTimeout(r, 600)); return !!window.__stara; })()`);
      await s.ev(`localStorage.setItem('sb-${ref}-auth-token', ${JSON.stringify(JSON.stringify(jiny))}); setTimeout(function () { sb.auth._notifyAllSubscribers('SIGNED_IN', ${JSON.stringify(jiny)}, false); }, 0); 1`);
      const nova = await s.az('!window.__stara && startHotov && currentUser', 12000), g = await s.ev("({ id: currentUser && currentUser.id, runa: _lifeRuneText })");
      ok('(G) jiný účet z druhého okna: stránka začne znovu bez dat předchozího; týž účet ji neobnoví', tyz === true && nova && g.id === B && !g.runa, { tyz, nova, g });
    })(),
    (async () => {
      const s = await situace({ ulozena: 3600 });
      await s.ev("window.__pust = null; callProxy = function () { return new Promise(function (r) { window.__pust = r; }); }; navJdi('liferune'); generateLifeRuneReading(); 1");
      const psal = await s.az('window.__pust', 3000);
      await s.ev("setLang('is'); window.__pust({ text: 'An English life rune.' }); 1"); await s.az('_lifeRuneText', 3000);
      const h = await s.ev('({ jazyk: _lifeRuneLang, app: lang, text: _lifeRuneText })');
      ok('(H) jazyk přepnutý během psaní životní runy: uloží se s jazykem, ve kterém vznikla', psal && h.app === 'is' && h.jazyk === 'en' && h.text === 'An English life rune.', { psal, h });
    })(),
    ...[['cizí', [], 'off', true], ['vlastní', [{ endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska' }], 'on', false]].map(async ([jm, odber, stav, zrusen]) => {
      const s = await situace({ ulozena: 3600, odber });
      const f = await s.ev(`(async () => { window.__zrusen = false; const sub = { endpoint: 'https://fcm.googleapis.com/fcm/send/zkouska', toJSON: function () { return { endpoint: this.endpoint, keys: { p256dh: 'a', auth: 'b' } }; }, unsubscribe: async function () { window.__zrusen = true; } };
        Object.defineProperty(navigator.serviceWorker, 'ready', { configurable: true, value: Promise.resolve({ pushManager: { getSubscription: async function () { return sub; } } }) });
        Object.defineProperty(Notification, 'permission', { configurable: true, get: function () { return 'granted'; } });
        await _rodPushNacti(); return { stav: _rodPush.stav, zrusen: window.__zrusen, sub: !!_rodPush.sub }; })()`);
      ok('(F) odběr upozornění v prohlížeči je ' + jm + ': přepínač ' + (stav === 'on' ? 'zapnutý' : 'vypnutý a odběr zrušený'), f.stav === stav && f.zrusen === zrusen && f.sub === !zrusen, f);
    }),
  ]);
  for (const r of res.sort((a, b) => a.slice(6).localeCompare(b.slice(6)))) console.log(r);
  const zle = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(zle ? '\nFAIL  ' + zle + ' selhalo' : '\nOK    odhlášení platí vždy, po účtu nic nezůstane, karta s QR se do otevřené appky dostane');
  konec(zle ? 1 : 0);
})().catch((e) => { console.log('FAIL  běh kontroly: ' + (e && e.message)); process.exit(1); });
