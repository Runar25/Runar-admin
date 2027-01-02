// appka_situace.js — skutečná appka v prohlížeči s vymyšlenou relací a podvrženou databází (nic neodejde ven). Spodek kontrol
// verify_odchod_uctu.js, verify_cesty_cteni.js a verify_administrace.js; vyňato 2026-12-30, aby druhá kontrola nebyla kopií první (§18).
//   const { situace, konec, UID, UCET, relace, b64, sleep, ref } = await spust(75);   // strop v sekundách
//   const s = await situace({ ulozena: 3600, profil: { tier: 'rune_seeker' } });   s.ev(kód) · s.az(podmínka, ms) · s.volani · s.c(příkaz prohlížeče)
// Jiná stránka: stranka: '/runar-shrine.html', email, hotovo: 'podmínka'. odpoved(url, metoda, telo) smí vrátit { kod, telo, po: ms zpoždění } a přebije
// podvrženou databázi. Stránky dostávají stejná pravidla obsahu (CSP) jako ostrá adresa, z hosting/_headers (2026-12-30: náhled hlasu tím neprošel).
// Zkoušky: const pust = zkousky(ok);   await pust('(A)', async () => { … })   — spadlá zkouška je FAIL jen své zkoušky a karty, které si
// otevřela, se po ní zavřou (2026-12-31: dřív zůstaly do konce, na konci kontroly běžela celá appka až v 70 kartách naráz).
// RUNAR_JEN=A,J (jen útoky, protipriklady.py): pustí jen tyhle zkoušky. Takový běh nikdy nekončí zeleně, bez nálezu vrátí 3.
// RUNAR_POMALU=1200,3: každá odpověď databáze o 1200 ms později a procesor 3× pomalejší. Novou zkoušku takhle pusť: co čeká pevný čas místo na stav,
// spadne tady, a ne až na strojích GitHubu (2027-01-02: takhle padala verify_cekani.js, dalších šest zkoušek na to čekalo). Výjimka:
// verify_tlacitko_runy.js, appka tam po chvíli bez odpovědi tlačítko ukáže schválně.
// RUNAR_PROHLIZEC=firefox|webkit: tytéž zkoušky v jiném prohlížeči než Chrome (jiny_prohlizec.js, 2027-01-02).
'use strict';
const { AsyncLocalStorage } = require('async_hooks');
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const V2 = path.join(path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..', '..')), 'v2');
const CSP = (fs.readFileSync(path.join(V2, '..', 'hosting', '_headers'), 'utf8').match(/Content-Security-Policy: (.+)/) || [])[1].trim();
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
let zvukPryc = false;   // „bez signálu“ v jiném prohlížeči: WebKit si zvuk stáhl i s vypnutou sítí, spojení proto přeruší server
const srv = http.createServer((req, res) => {
  if (zvukPryc && /\.mp3/.test(req.url)) { req.socket.destroy(); return; }
  const f = path.join(V2, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(V2) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Content-Security-Policy': CSP });
  fs.createReadStream(f).pipe(res);
});
const UID = '00000000-0000-4000-8000-000000000001';
const UCET = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'test@example.com', created_at: '2026-01-01T00:00:00Z', user_metadata: { lang: 'en' }, app_metadata: {} };
const relace = (za) => { const exp = Math.floor(Date.now() / 1000) + za;
  return { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: UID, exp, role: 'authenticated' }) + '.x', refresh_token: 'vymysleny', token_type: 'bearer', expires_in: 3600, expires_at: exp, user: UCET }; };
const PROFIL = { tier: 'standard', credits_balance: 0, free_balance: 0, month_units: 0, month_key: '', voice_month_count: 0, voice_month_key: '', name: 'Bjorn', norse_name: '', address_pref: 'name', lang: 'en',
  dob_day: 5, dob_month: 5, address_gender: 'kk', is_tester: true, analytics_opt_out: false, tester_consent_at: '2026-01-01T00:00:00Z', question_consent_at: null };
const HLAV = [{ name: 'Access-Control-Allow-Origin', value: '*' }, { name: 'Access-Control-Allow-Headers', value: '*' }, { name: 'Access-Control-Allow-Methods', value: '*' }, { name: 'Content-Type', value: 'application/json' }];

const [POMALU, BRZDA] = (process.env.RUNAR_POMALU || '0,1').split(',').map(Number);
const JINY = process.env.RUNAR_PROHLIZEC || '';
const JEN = (process.env.RUNAR_JEN || '').split(',').filter(Boolean), mojeKarty = new AsyncLocalStorage();

// Společné pro Chrome i jiny_prohlizec.js: co databáze odpoví, s čím stránka začíná a kdy je appka připravená.
function odpovedDb({ u, met, data, volani, odpoved, token503, rel, ucet, profil, odber }) {
  const opt = met === 'OPTIONS', tok = !opt && /\/auth\/v1\/token/.test(u);
  if (!opt) volani.push(met + ' ' + u.replace(/^https?:\/\/[^/]+/, '').split('?')[0]);
  const vl = !opt && odpoved && odpoved(u, met, data);
  const telo = vl ? vl.telo : opt ? {} : tok ? (token503 ? { message: 'test' } : rel(3600)) : /auth.v1.user/.test(u) ? ucet : /user_profiles/.test(u) ? [Object.assign({}, PROFIL, profil)] : /push_subscriptions/.test(u) && met === 'GET' ? odber : [];
  return { telo, po: POMALU + (vl && vl.po || 0), kod: vl && vl.kod ? vl.kod : tok && token503 ? 503 : 200 };
}
const skriptStart = (ref, rel) => `if (!localStorage.getItem('zkouska')) { localStorage.setItem('zkouska','1');
      localStorage.setItem('sb-${ref}-auth-token', ${JSON.stringify(JSON.stringify(rel))}); localStorage.setItem('runar_lang','en'); localStorage.setItem('runar_wts_seen','1'); }
      navigator.sendBeacon = function () { return true; };`;
const azPro = (ev) => async (e, ms) => { for (let i = 0; i < ms / 100; i++) { if ((await ev(`(() => { try { return !!(${e}); } catch (x) { return false; } })()`)) === true) return true; await sleep(100); } return false; };
const START = (token503) => `startHotov && currentUser && ${token503 ? 'true' : 'profileLoaded && priznakyNacteny'}`;

async function spust(strop) {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const ZAKLAD = 'http://127.0.0.1:' + srv.address().port + '/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { console.log('FAIL  prohlížeč (Chrome/Edge) nenalezen'); process.exit(1); }
  if (JINY) return spustJiny(strop, ZAKLAD);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'situace-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-audio-output', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  const konec = (kod) => { try { proc.kill(); } catch (e) {} srv.close(); setTimeout(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} process.exit(kod || (JEN.length ? 3 : 0)); }, 300); };
  setTimeout(() => { console.log('FAIL  kontrola nedoběhla do ' + strop + ' s'); konec(1); }, strop * 1000).unref();
  let dp = null; for (let i = 0; i < 300 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/); } catch (e) {} }
  if (!dp) { console.log('FAIL  prohlížeč nenaběhl do 30 s (vytížený počítač?)'); konec(1); return new Promise(() => {}); }
  const ws = new WebSocket('ws://127.0.0.1:' + dp[0] + dp[1]); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
  let id = 0; const wait = {}, posluchac = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d.result || { chyba: d.error }); delete wait[d.id]; } else if (d.sessionId && posluchac[d.sessionId]) posluchac[d.sessionId](d); };
  const cmd = (method, params, sessionId) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {}, sessionId })); });
  const ref = (fs.readFileSync(path.join(V2, 'runar-config.js'), 'utf8').match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];

  // Jedna situace = vlastní čisté úložiště. token503 = obnova relace selhává; odber = co databáze vrátí na dotaz po řádku odběru.
  async function situace({ ulozena, token503 = false, odber = [], profil = {}, stranka = '/runar-reader.html', email = '', hotovo = '', odpoved = null }) {
    const ucet = email ? Object.assign({}, UCET, { email }) : UCET, rel = (za) => Object.assign(relace(za), { user: ucet });
    const { browserContextId } = await cmd('Target.createBrowserContext');
    const karty = mojeKarty.getStore(); if (karty) karty.push(browserContextId);
    const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
    const c = (m, p) => cmd(m, p, sessionId), volani = [];
    posluchac[sessionId] = (d) => {
      if (d.method !== 'Fetch.requestPaused') return;
      const { telo, kod, po } = odpovedDb({ u: d.params.request.url, met: d.params.request.method, data: d.params.request.postData || '', volani, odpoved, token503, rel, ucet, profil, odber });
      const vydej = () => c('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: kod, responseHeaders: HLAV, body: Buffer.from(JSON.stringify(telo)).toString('base64') });
      if (po) setTimeout(vydej, po); else vydej();
    };
    for (const x of ['Page', 'Runtime']) await c(x + '.enable');
    await c('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    if (BRZDA > 1) await c('Emulation.setCPUThrottlingRate', { rate: BRZDA });
    await c('Fetch.enable', { patterns: [{ urlPattern: '*supabase.co*' }] });
    await c('Page.addScriptToEvaluateOnNewDocument', { source: skriptStart(ref, rel(ulozena)) });
    await c('Page.navigate', { url: ZAKLAD.replace('/runar-reader.html', stranka) });
    const ev = async (e) => { const r = await c('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? { EXC: r.exceptionDetails.exception && r.exceptionDetails.exception.description } : r.result && r.result.value; };
    const az = azPro(ev);
    await az(hotovo || START(token503), 15000);
    return { ev, az, volani, c };
  }
  const zkousky = (ok) => async (nazev, f) => {
    if (JEN.length && !JEN.some((p) => nazev.includes('(' + p + ')'))) return;
    const karty = [];
    try { await mojeKarty.run(karty, f); } catch (e) { ok(nazev + ' doběhla', false, String(e && e.message)); }
    for (const k of karty) await cmd('Target.disposeBrowserContext', { browserContextId: k });
  };
  const KLIC = `localStorage.getItem('sb-${ref}-auth-token')`;
  return { situace, konec, UID, UCET, relace, b64, sleep, ref, KLIC, zkousky };
}

// Táž situace v jiném prohlížeči: odpovědi databáze, účet i počáteční úložiště jsou stejné jako výš, jen prohlížeč ovládá jiny_prohlizec.js.
async function spustJiny(strop, ZAKLAD) {
  const J = await require('./jiny_prohlizec.js').spust(JINY), ref = (fs.readFileSync(path.join(V2, 'runar-config.js'), 'utf8').match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];
  const konec = (kod) => { srv.close(); Promise.race([J.konec(), sleep(4000)]).then(() => process.exit(kod || (JEN.length ? 3 : 0))); };
  setTimeout(() => { console.log('FAIL  kontrola nedoběhla do ' + strop * 3 + ' s'); konec(1); }, strop * 3000).unref();
  const situace = async (v) => {
    const { ulozena, token503 = false, odber = [], profil = {}, stranka = '/runar-reader.html', email = '', hotovo = '', odpoved = null } = v;
    const ucet = email ? Object.assign({}, UCET, { email }) : UCET, rel = (za) => Object.assign(relace(za), { user: ucet }), volani = [];
    const k = await J.karta({ adresa: ZAKLAD.replace('/runar-reader.html', stranka), skript: skriptStart(ref, rel(ulozena)),
      odpovez: async (u, met, data) => { const o = odpovedDb({ u, met, data, volani, odpoved, token503, rel, ucet, profil, odber }); if (o.po) await sleep(o.po);
        return { kod: o.kod, telo: JSON.stringify(o.telo), hlavicky: Object.fromEntries(HLAV.map((h) => [h.name, h.value])) }; } });
    const karty = mojeKarty.getStore(); if (karty) karty.push(k);
    const az = azPro(k.ev);
    await az(hotovo || START(token503), 30000);
    const c = (m, a) => { if (m === 'Network.emulateNetworkConditions') zvukPryc = !!a.offline; return k.c(m, a); };
    return { ev: k.ev, az, volani, c, chyby: k.chyby, stranka: k.stranka };
  };
  const zkousky = (ok) => async (nazev, f) => {
    if (JEN.length && !JEN.some((p) => nazev.includes('(' + p + ')'))) return;
    const karty = [];
    try { await mojeKarty.run(karty, f); } catch (e) { const m = String(e && e.message); if (/^NEUMÍ/.test(m)) console.log('VYNECHÁNO  ' + nazev + ' ' + m + ' (' + JINY + ')'); else ok(nazev + ' doběhla', false, m); }
    for (const k of karty) await k.zavri();
  };
  return { situace, konec, UID, UCET, relace, b64, sleep, ref, KLIC: `localStorage.getItem('sb-${ref}-auth-token')`, zkousky };
}
module.exports = { spust };
