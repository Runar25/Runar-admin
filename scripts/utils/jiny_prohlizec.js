// jiny_prohlizec.js — tytéž zkoušky appky ve Firefoxu a v jádru Safari (WebKit). Zapíná ho appka_situace.js přes RUNAR_PROHLIZEC.
//   RUNAR_PROHLIZEC=webkit node scripts/verify_vstupy.js        (nebo firefox) · všechny: node scripts/utils/jiny_prohlizec.js [firefox|webkit]
// Proč (owner 2027-01-02, T-59 „urcite ano. at to mame otestovane vsude“): kontroly znaly jen Chrome, na iPhonu ale každý prohlížeč běží na WebKitu.
// Prohlížeče a playwright-core leží mimo repo v ~/.runar-prohlizece (jiné místo: RUNAR_PROHLIZECE_KDE), stažené 2027-01-02 z cdn.playwright.dev.
// Hranice: WebKit na Windows není Safari v telefonu (chybí skutečná klávesnice, přidání na plochu, upozornění, zvuk po ťuknutí a část formátů).
// Příkazy prohlížeče, které jinde nejsou (strom přístupnosti, časové pásmo za běhu), skončí výjimkou „NEUMÍ“ a zkouška se vypíše jako VYNECHÁNO.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const KDE = process.env.RUNAR_PROHLIZECE_KDE || path.join(os.homedir(), '.runar-prohlizece');
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.2 Mobile/15E148 Safari/604.1';
const SOUBOR = { firefox: 'firefox.exe', webkit: 'Playwright.exe' };

function najdi(druh) {
  const d = path.join(KDE, 'prohlizece'), s = fs.existsSync(d) && fs.readdirSync(d).filter((x) => x.startsWith(druh + '-')).sort().pop();
  const kandidati = s ? [path.join(d, s, SOUBOR[druh]), path.join(d, s, druh, SOUBOR[druh])] : [];
  const exe = kandidati.find((f) => fs.existsSync(f));
  if (!exe || !fs.existsSync(path.join(KDE, 'node_modules', 'playwright-core'))) throw new Error('prohlížeč ' + druh + ' není v ' + KDE);
  return exe;
}

// Zkoušky hlasu nesmějí znít z reproduktoru (owner 2027-01-02). Firefox ztlumí předvolba, WebKit ji nemá: hlasitost se srazí při každém přehrání.
// Přehrávání běží dál a stránka vidí hlasitost 1, zkouška tedy měří totéž. `muted` ne: ztlumený zvuk smí hrát i bez ťuknutí a zkouška by to nepoznala.
const TICHO = `(function () { var m = HTMLMediaElement.prototype, v = Object.getOwnPropertyDescriptor(m, 'volume'), src = Object.getOwnPropertyDescriptor(m, 'src'), A = window.Audio;
  function ztis(a) { v.set.call(a, 0); }
  ['play', 'load'].forEach(function (f) { var puv = m[f]; m[f] = function () { ztis(this); return puv.apply(this, arguments); }; });   // už před načtením, jinak začátek krátce lupne
  Object.defineProperty(m, 'src', { configurable: true, enumerable: true, get: src.get, set: function (x) { ztis(this); src.set.call(this, x); } });
  window.Audio = function (x) { var a = new A(); ztis(a); if (x !== undefined) { a.preload = 'auto'; a.src = x; } return a; }; window.Audio.prototype = A.prototype;
  ['loadstart', 'play'].forEach(function (u) { document.addEventListener(u, function (e) { if (e.target instanceof HTMLMediaElement) ztis(e.target); }, true); });
  Object.defineProperty(m, 'volume', { configurable: true, get: function () { return 1; }, set: function () {} }); })();`;

// Stejné rozhraní karty jako v Chromu: ev, c (příkazy, které zkoušky opravdu používají), zavri.
async function spust(druh) {
  const exe = najdi(druh), pw = require(path.join(KDE, 'node_modules', 'playwright-core'));
  const b = await pw[druh].launch({ executablePath: exe, headless: true, firefoxUserPrefs: druh === 'firefox' ? { 'media.autoplay.default': 0, 'media.volume_scale': '0.0' } : undefined });
  async function karta({ skript, odpovez, adresa }) {
    const ctx = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', hasTouch: true }, druh === 'webkit' ? { isMobile: true, userAgent: IPHONE } : {}));
    await ctx.route(/supabase\.co/, async (route) => {
      const r = route.request(), o = await odpovez(r.url(), r.method(), r.postData() || '');
      try { await route.fulfill({ status: o.kod, headers: o.hlavicky, body: o.telo }); } catch (e) {}   // stránka se mezitím zavřela
    });
    if (druh === 'webkit') await ctx.addInitScript({ content: TICHO });
    await ctx.addInitScript({ content: skript });
    const p = await ctx.newPage(), chyby = []; p.on('pageerror', (e) => chyby.push(String(e && e.message)));
    const ev = async (e) => { for (let i = 0; ; i++) { try { const v = await p.evaluate(e); return v === undefined ? undefined : v; } catch (x) {
      if (i < 20 && /context was destroyed|navigation|Target.*frame/i.test(x.message)) { await p.waitForTimeout(150); continue; }
      // upozornění jsou na iPhonu jen u appky přidané na plochu; zkušební WebKit je nemá vůbec (appka se ptá přes 'Notification' in window)
      if (/variable: Notification/.test(x.message)) throw new Error('NEUMÍ Notification');
      return { EXC: x.message }; } } };
    const PRIKAZY = {
      'Emulation.setDeviceMetricsOverride': (a) => p.setViewportSize({ width: a.width, height: a.height }),
      'Emulation.setEmulatedMedia': (a) => { const o = { media: a.media || null }, f = (n) => (((a.features || []).find((x) => x.name === n) || {}).value || null);
        o.reducedMotion = f('prefers-reduced-motion'); o.colorScheme = f('prefers-color-scheme'); o.forcedColors = f('forced-colors') || 'none'; return p.emulateMedia(o); },
      'Page.addScriptToEvaluateOnNewDocument': (a) => p.addInitScript({ content: a.source }),
      'Page.reload': () => p.reload({ waitUntil: 'commit' }), 'Page.navigate': (a) => p.goto(a.url, { waitUntil: 'commit' }),
      'Input.dispatchMouseEvent': async (a) => { await p.mouse.move(a.x, a.y); if (a.type === 'mousePressed') await p.mouse.down(); if (a.type === 'mouseReleased') await p.mouse.up(); },
      'Input.dispatchKeyEvent': (a) => (a.type === 'keyUp' ? p.keyboard.up(a.key) : a.type === 'char' ? p.keyboard.insertText(a.text) : p.keyboard.down(a.key)),
      'Network.emulateNetworkConditions': (a) => ctx.setOffline(!!a.offline),
      'Emulation.setUserAgentOverride': async (a) => { const k = 'Object.defineProperty(Navigator.prototype, "userAgent", { configurable: true, get: () => ' + JSON.stringify(a.userAgent) + ' }); 1'; await p.addInitScript({ content: k }); await p.evaluate(k); },
      'Page.captureScreenshot': async () => ({ data: (await p.screenshot()).toString('base64') }),
      'Runtime.evaluate': async (a) => ({ result: { value: await ev(a.expression) } }),
    };
    const c = async (m, a) => { if (/\.enable$/.test(m) && !/Accessibility/.test(m)) return {}; if (!PRIKAZY[m]) throw new Error('NEUMÍ ' + m); return (await PRIKAZY[m](a || {})) || {}; };
    await p.goto(adresa, { waitUntil: 'commit' });
    return { ev, c, chyby, stranka: p, zavri: () => ctx.close().catch(() => {}) };
  }
  return { karta, konec: () => b.close().catch(() => {}) };
}
module.exports = { spust };

if (require.main === module) {
  // Všechny zkoušky, které stojí na appka_situace.js; dvě naráz. Zkouška chování samotného Chromu (strom přístupnosti) se sama vynechá.
  // Stroje GitHubu nemají zvukovou kartu (změřeno 2027-01-02): WebKit tam na hlas čeká věčně, Firefox hlásí OnMediaSinkAudioError. Zkoušky hlasu se
  // tam vynechají (RUNAR_BEZ_ZVUKU) a pustí je nahraj.py na tomhle počítači: node scripts/utils/jiny_prohlizec.js --hlas
  const slozka = path.join(__dirname, '..'), jenHlas = process.argv[2] === '--hlas', druhy = process.argv[2] && !jenHlas ? [process.argv[2]] : ['webkit', 'firefox'], HLAS = { 'verify_svicka.js': '', 'verify_neztratit.js': 'J' };
  const prace = [].concat(...druhy.map((d) => fs.readdirSync(slozka).filter((f) => /^verify_.*\.js$/.test(f) && /appka_situace/.test(fs.readFileSync(path.join(slozka, f), 'utf8'))).map((f) => [d, f]))).filter((x) => (!jenHlas || x[1] in HLAS) && !(process.env.RUNAR_BEZ_ZVUKU && x[1] === 'verify_svicka.js' && (console.log('VYNECHÁNO  ' + x[0] + ' verify_svicka.js: stroj nemá zvukovou kartu, pouští ji nahraj.py'), 1)));
  let zle = 0; const celkem = prace.length, chyby = [];
  const dalsi = () => new Promise((hotovo) => {
    const x = prace.shift(); if (!x) return hotovo();
    cp.execFile(process.execPath, [path.join(slozka, x[1])], { env: Object.assign({}, process.env, { RUNAR_PROHLIZEC: x[0] }, jenHlas && HLAS[x[1]] ? { RUNAR_JEN: HLAS[x[1]] } : {}), maxBuffer: 1e8, timeout: 400000 }, (e, out) => {
      const radky = String(out).split('\n').filter((r) => /^(FAIL|VYNECHÁNO)/.test(r));
      if (e && e.code === 3 && jenHlas && HLAS[x[1]] && /^OK .*\(J\)/m.test(String(out)) && !radky.some((r) => r.startsWith('FAIL'))) e = null;   // 3 = běžela jen vybraná část, a ta prošla
      // zatížený stroj GitHubu: co nesedělo, zkusí se ještě jednou, teprve druhá chyba platí (jako utoky_github.py)
      if (e && process.env.GITHUB_ACTIONS && !x[2]) { console.log('      znovu ' + x[0] + ' ' + x[1] + '\n   ' + radky.join('\n   ').slice(0, 1500)); prace.push([x[0], x[1], 1]); return dalsi().then(hotovo); }
      if (e) { zle++; chyby.push('FAIL  ' + x[0] + ' ' + x[1], ...radky.filter((r) => r.startsWith('FAIL')).map((r) => r.slice(0, 700))); }
      console.log((e ? 'FAIL  ' : 'OK    ') + x[0] + ' ' + x[1] + (radky.length ? '\n   ' + radky.map((r) => r.slice(0, 700)).join('\n   ') : ''));
      dalsi().then(hotovo);
    });
  });
  Promise.all([dalsi(), dalsi()]).then(() => {
    if (chyby.length && process.env.GITHUB_ACTIONS) console.log('::error::' + chyby.join('\n').replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, '%0A'));   // čte utoky_github.py --prohlizece
    console.log(zle ? 'FAIL  ' + zle + ' z ' + celkem : 'OK    ' + celkem + ' kontrol'); process.exit(zle ? 1 : 0); });
}
