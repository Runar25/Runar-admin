// verify_prihlaseni_drzi.js — appka nezapomíná přihlášeného a úvodní obrazovka drží, dokud není načteno (CODE-tune 2026-12-25).
//
// Proč: owner 2026-12-25 *„kdy se znova otevru runara v apce tak si me nepamatuje ani moje nastaveni“* a 2026-12-24 *„nějaký wellcome
// statický obrázek … aby se ukázal na 1-2 sec než se v pozadí všechno načte“*. Po víc než hodině musí appka přihlášení obnovit po síti;
// do té doby ukazovala SIGN IN a při odpovědi 429/402 supabase-js uloženou relaci smazal. Skutečná appka v prohlížeči, v KOŘENI adresy jako
// na app.therunekeeper.com; relace je vymyšlená a odpovědi Supabase podvržené (nic neodejde ven).
// (A) platná relace · (B) obnova trvá 4 s · (C) server 503 · (D) 429 · (E) 402 · (F) 400 = opravdu neplatná, musí odhlásit · (G) návštěvník ·
// (H) chyba appky z kořene adresy se ohlásí. Netvrdí nic o telefonu, který úložiště smaže sám — to hlásí appka (runarZaznam, runar-app.js).
//   node scripts/verify_prihlaseni_drzi.js [složka na snímky]
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os'), cp = require('child_process');
const V2 = path.join(path.resolve(process.env.RUNAR_ROOT || path.join(__dirname, '..')), 'v2'), SNIMKY = process.argv[2] || '';
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const srv = http.createServer((req, res) => {
  const f = path.join(V2, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(V2) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPY[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
const UID = '00000000-0000-4000-8000-000000000001';
const UCET = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'test@example.com', created_at: '2026-01-01T00:00:00Z', user_metadata: {}, app_metadata: {} };
const relace = (za) => { const exp = Math.floor(Date.now() / 1000) + za;
  return { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: UID, exp, role: 'authenticated' }) + '.x', refresh_token: 'vymysleny', token_type: 'bearer', expires_in: 3600, expires_at: exp, user: UCET }; };
const PROFIL = { tier: 'standard', credits_balance: 0, free_balance: 0, month_units: 0, month_key: '', voice_month_count: 0, voice_month_key: '', name: 'Bjorn', norse_name: '', address_pref: 'name', lang: 'en',
  dob_day: 5, dob_month: 5, address_gender: 'kk', is_tester: true, analytics_opt_out: false, tester_consent_at: '2026-01-01T00:00:00Z', question_consent_at: null };
const DVOJE = (h) => [{ name: 'Access-Control-Allow-Origin', value: h }, { name: 'Access-Control-Allow-Headers', value: '*' }, { name: 'Access-Control-Allow-Methods', value: '*' }, { name: 'Content-Type', value: 'application/json' }];

(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const ZAKLAD = 'http://127.0.0.1:' + srv.address().port + '/runar-reader.html';
  const EXE = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
  if (!EXE) { console.log('FAIL  prohlížeč (Chrome/Edge) nenalezen'); process.exit(1); }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prihl-'));
  const proc = cp.spawn(EXE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], { stdio: 'ignore' });
  const konec = (kod) => { try { proc.kill(); } catch (e) {} srv.close(); setTimeout(() => { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {} process.exit(kod); }, 300); };
  setTimeout(() => { console.log('FAIL  kontrola nedoběhla do 60 s'); konec(1); }, 60000).unref();
  let dp = null; for (let i = 0; i < 100 && !dp; i++) { await sleep(100); try { dp = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split(/\r?\n/); } catch (e) {} }
  const ws = new WebSocket('ws://127.0.0.1:' + dp[0] + dp[1]); await new Promise((ok, err) => { ws.onopen = ok; ws.onerror = err; });
  let id = 0; const wait = {}, posluchac = {};
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait[d.id]) { wait[d.id](d.result || { chyba: d.error }); delete wait[d.id]; } else if (d.sessionId && posluchac[d.sessionId]) posluchac[d.sessionId](d); };
  const cmd = (method, params, sessionId) => new Promise((ok) => { const i = ++id; wait[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {}, sessionId })); });

  // Jedna situace = vlastní čisté úložiště (browser context). kod/zpozdeni = odpověď serveru na obnovu relace.
  // Poslední snímek nečeká na hodiny, ale na stav `az` (nejvýš 12 s): pod zátěží celé sady je stránka klidně třikrát pomalejší (2026-12-25).
  async function situace(jm, { ulozena, kod = 200, zpozdeni = 0, casy = [], az }) {
    const { browserContextId } = await cmd('Target.createBrowserContext');
    const { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true });
    const c = (m, p) => cmd(m, p, sessionId), exc = [];
    posluchac[sessionId] = async (d) => {
      if (d.method === 'Runtime.exceptionThrown') exc.push((d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description || d.params.exceptionDetails.text || '').split('\n')[0]);
      if (d.method !== 'Fetch.requestPaused') return;
      const u = d.params.request.url, opt = d.params.request.method === 'OPTIONS', tok = !opt && /\/auth\/v1\/token/.test(u);
      if (tok && zpozdeni) await sleep(zpozdeni);
      const st = tok ? kod : 200;
      const telo = opt ? {} : tok ? (kod === 200 ? relace(3600) : { code: kod === 400 ? 'refresh_token_not_found' : 'x', message: 'test' }) : /user_profiles/.test(u) ? [PROFIL] : [];
      c('Fetch.fulfillRequest', { requestId: d.params.requestId, responseCode: st, responseHeaders: DVOJE('*'), body: Buffer.from(JSON.stringify(telo)).toString('base64') });
    };
    for (const x of ['Page', 'Runtime']) await c(x + '.enable');
    await c('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await c('Fetch.enable', { patterns: [{ urlPattern: '*supabase.co*' }] });
    const ref = (fs.readFileSync(path.join(V2, 'runar-config.js'), 'utf8').match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];
    await c('Page.addScriptToEvaluateOnNewDocument', { source: `
      if (!localStorage.getItem('zkouska')) { localStorage.setItem('zkouska','1');
        ${ulozena ? `localStorage.setItem('sb-${ref}-auth-token', ${JSON.stringify(JSON.stringify(relace(ulozena)))}); localStorage.setItem('runar_lang','en'); localStorage.setItem('runar_gender','kk'); localStorage.setItem('runar_wts_seen','1');` : ''} }
      window.__maj=[]; navigator.sendBeacon=function(u,b){b.text().then(function(t){window.__maj.push(t)});return true;};
      window.__odkryto=0; window.__posun=0; window.__byl=false; window.__wtsPod=false;
      new MutationObserver(function(){ var h=document.documentElement, w=document.getElementById('wts-modal'); if(h&&h.classList.contains('uvod')){ window.__byl=true; if(w&&w.classList.contains('open')) window.__wtsPod=true; }
        if(!window.__odkryto && document.documentElement && !document.documentElement.classList.contains('uvod') && document.body) window.__odkryto=Math.round(performance.now()); }).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
      new PerformanceObserver(function(l){l.getEntries().forEach(function(e){ if(window.__odkryto) window.__posun+=e.value; });}).observe({type:'layout-shift',buffered:true});` });
    await c('Page.navigate', { url: ZAKLAD });
    const ev = async (e) => { const r = await c('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? { EXC: r.exceptionDetails.exception && r.exceptionDetails.exception.description } : r.result && r.result.value; };
    const STAV = `(() => { const vid = (i) => { const e = document.getElementById(i); return !!e && !e.hidden && getComputedStyle(e).display !== 'none'; };
      const uvod = document.documentElement.classList.contains('uvod'); if (typeof currentUser === 'undefined' || typeof userGender === 'undefined') return { uvod };   // kód ještě nedorazil
      return { uvod, user: !!currentUser, klic: Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k)), prihlasit: vid('auth-action-btn'),
        jmeno: document.getElementById('auth-user-label').textContent, profil: profileLoaded, lang: lang, rod: userGender, runaDne: vid('rod'), wts: vid('wts-modal') && document.getElementById('wts-modal').classList.contains('open'),
        nula: vid('free-user-banner'), byl: window.__byl, wtsPod: window.__wtsPod, odkryto: window.__odkryto, posun: +window.__posun.toFixed(4) }; })()`;
    const t0 = Date.now(), out = [];
    for (const cas of casy) {
      await sleep(Math.max(0, cas - (Date.now() - t0)));
      out.push(await ev(STAV));
      if (SNIMKY) { fs.mkdirSync(SNIMKY, { recursive: true }); const s = await c('Page.captureScreenshot', { format: 'jpeg', quality: 70 }); fs.writeFileSync(path.join(SNIMKY, jm + '-' + cas + '.jpg'), Buffer.from(s.data, 'base64')); }
    }
    for (let i = 0; i < 80 && (await ev(`(() => { try { return !!(${az}); } catch (e) { return false; } })()`)) !== true; i++) await sleep(150);
    await sleep(500);
    out.push(await ev(STAV));
    if (SNIMKY) { fs.mkdirSync(SNIMKY, { recursive: true }); const s = await c('Page.captureScreenshot', { format: 'jpeg', quality: 70 }); fs.writeFileSync(path.join(SNIMKY, jm + '-konec.jpg'), Buffer.from(s.data, 'base64')); }
    return { out, ev, exc };
  }

  const res = []; const ok = (n, c, i) => res.push((c ? 'OK   ' : 'FAIL ') + n + (i !== undefined ? ' — ' + JSON.stringify(i) : ''));
  const HOTOVO = 'window.__odkryto && profileLoaded && priznakyNacteny && document.getElementById("auth-user-label").textContent', DOST = 'window.__odkryto && performance.now() > 4500';
  // (A) sama, ať měří appku, ne souběh; odkrytí až stropem 3 s = data nestihla dorazit (zatížený počítač) → nejvýš dvakrát znovu
  let A = null;
  for (let i = 0; i < 3; i++) { A = await situace('A-platna', { ulozena: 3600, casy: [700], az: HOTOVO }); if (A.out[1].odkryto < 2900) break; }
  const [B, C, D, E, F, G] = await Promise.all([
    situace('B-pomala', { ulozena: -5000, zpozdeni: 4000, casy: [2200, 3900], az: HOTOVO }),
    situace('C-503', { ulozena: -5000, kod: 503, az: DOST }),
    situace('D-429', { ulozena: -5000, kod: 429, az: DOST }),
    situace('E-402', { ulozena: -5000, kod: 402, az: DOST }),
    situace('F-400', { ulozena: -5000, kod: 400, az: DOST }),
    situace('G-navstevnik', { casy: [700], az: 'window.__odkryto && document.getElementById("wts-modal").classList.contains("open")' }),
  ]);
  const a = A.out, b = B.out, g = G.out;
  ok('(A) platná relace: napřed jen Rúnar, potom přihlášený, jméno, jazyk a oslovení z telefonu, runa dne', a[1].byl && !a[1].uvod && a[1].user && a[1].profil && a[1].jmeno === 'Bjorn' && a[1].lang === 'en' && a[1].rod === 'kk' && a[1].runaDne && !a[1].prihlasit, a);
  ok('(A) odkryje se mezi 1 a 3,8 s (strop 3 s + zátěž) a po odkrytí se nic neposune', a[1].odkryto >= 1000 && a[1].odkryto <= 3800 && a[1].posun < 0.01, { odkryto: a[1].odkryto, posun: a[1].posun });
  ok('(B) obnova trvá 4 s: SIGN IN se neukáže ani na chvíli, ani vyčerpaná čtení; po obnově je profil', b.every((x) => !('user' in x) || (x.user && !x.prihlasit && !x.nula && x.klic)) && !b[2].uvod && b[2].profil && b[2].jmeno === 'Bjorn' && b[2].runaDne, b);
  for (const [n, x] of [['(C) server 503', C], ['(D) server 429 (moc pokusů)', D], ['(E) server 402 (vyčerpaný tarif)', E]])
    ok(n + ': uložené přihlášení zůstane, žádné SIGN IN, žádná vyčerpaná čtení', x.out[0].klic && x.out[0].user && !x.out[0].prihlasit && !x.out[0].nula && !x.out[0].uvod, x.out[0]);
  ok('(F) server 400 (přihlášení opravdu neplatí): appka odhlásí a nabídne SIGN IN, jazyk zůstane', !F.out[0].klic && !F.out[0].user && F.out[0].prihlasit && F.out[0].lang === 'en', F.out[0]);
  ok('(G) návštěvník: napřed jen Rúnar, pak appka se SIGN IN; „Where to start“ až po odkrytí', g[1].byl && !g[1].wtsPod && !g[1].uvod && g[1].prihlasit && !g[1].user && g[1].wts && g[1].odkryto >= 1000 && g[1].odkryto <= 3800, g);
  const maj = await G.ev(`(async () => { const n = window.__maj.length;
    window.dispatchEvent(new ErrorEvent('error', { message: 'zkouska kontroly', filename: location.origin + '/runar-app.js', lineno: 7 }));
    window.dispatchEvent(new ErrorEvent('error', { message: 'cizi', filename: 'https://cizi.example/x.js', lineno: 7 }));
    await new Promise((r) => setTimeout(r, 150)); return window.__maj.slice(n); })()`);
  ok('(H) chyba appky z kořene adresy se ohlásí i se souborem, cizí skript ne', Array.isArray(maj) && maj.length === 1 && JSON.parse(maj[0]).src === 'runar-app.js', maj);
  const exc = [A, B, C, D, E, F, G].flatMap((x) => x.exc);
  ok('bez výjimek v appce', !exc.length, exc.slice(0, 3));
  for (const r of res) console.log(r);
  const zle = res.filter((r) => r.startsWith('FAIL')).length;
  console.log(zle ? '\n' + zle + ' selhalo' : '\nOK  přihlášení drží (platná, pomalá obnova, 503, 429, 402), 400 odhlásí, úvodní obrazovka 1–3 s bez posunu, chyby z kořene adresy se hlásí');
  konec(zle ? 1 : 0);
})().catch((e) => { console.log('FAIL  běh kontroly: ' + (e && e.message)); process.exit(1); });
