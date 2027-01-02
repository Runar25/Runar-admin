// verify_hodiny.js — appka funguje i v telefonu se špatně nastavenými hodinami a v jiném časovém pásmu.
//
// Proč (CODE-tune 2027-01-01, owner „pokračuj v hledání dalších děr a oprav je“): telefon tři dny napřed obnovil přihlášení 712× za sedm
// vteřin a účet se načetl pozdě nebo vůbec — konec platnosti píše server, měří se hodinami telefonu. Stačí k tomu hodina, tedy čas nastavený ručně
// místo časového pásma. Telefon pozadu měl přihlášení za platné, i když ho server už odmítal.
// Jak: skutečná appka (utils/appka_situace.js), hodiny stránky posunuté proti podvrženému serveru, který mluví skutečným časem.
//   (A) napřed 3 dny · (B) pozadu 3 dny · (C) uložené přihlášení z doby špatných hodin · (D) runa dne podle serveru · (E) deník v Los Angeles
//   a na Kiribati · (F) správné hodiny: appka se do přihlášení neplete
//   node scripts/verify_hodiny.js            RUNAR_JEN=A = jedna zkouška (útoky)
'use strict';
const path = require('path');
const { spust } = require(path.join(__dirname, 'utils', 'appka_situace.js'));
let fail = 0;
const ok = (popis, v, info) => { if (v) console.log('OK    ' + popis); else { fail++; console.log('FAIL  ' + popis + (info ? ' — ' + info : '')); } };
const DEN = 864e5, den = (n) => new Date(Date.now() + n * DEN).toISOString().slice(0, 10);
const POSUN = (dni) => `(() => { const P = ${dni} * ${DEN}, D = Date; const N = function (...a) { return new.target ? (a.length ? new D(...a) : new D(D.now() + P)) : new D(D.now() + P).toString(); };
  N.now = () => D.now() + P; N.UTC = D.UTC; N.parse = D.parse; N.prototype = D.prototype; window.Date = N; })()`;

(async () => {
  const { situace, konec, sleep, zkousky, KLIC } = await spust(75);
  const pust = zkousky(ok);
  const dnesni = { den: den(0), rune: 'Kenaz', text: 'A lamp in the window. What does it light?', lang: 'en', note: '', note_later: '', created_at: den(0) + 'T00:10:00Z' };
  const vcerejsi = Object.assign({}, dnesni, { den: den(-1), rune: 'Isa', text: 'Ice on the bay. What waits?', created_at: den(-1) + 'T23:50:00Z' });
  const odpoved = (u, m) => !/rune_day/.test(u) || m !== 'GET' ? null : { telo: !/den=eq/.test(u) ? [dnesni, vcerejsi] : u.includes('den=eq.' + den(0)) ? [dnesni] : [] };
  const s0 = () => situace({ ulozena: 3600, profil: { tier: 'rune_seeker' }, odpoved });
  const tokenu = (s, od) => s.volani.slice(od).filter((x) => /auth\/v1\/token/.test(x)).length;
  const platnost = (s) => s.ev(`JSON.parse(${KLIC}).expires_at - Math.floor(Date.now() / 1000)`);
  const SEDI = 'startHotov && currentUser && profileLoaded';
  const sHodinami = async (dni) => { const s = await s0(); await s.c('Page.addScriptToEvaluateOnNewDocument', { source: POSUN(dni) }); const od = s.volani.length; await s.c('Page.reload', {}); const nacteno = await s.az(SEDI, 9000); await sleep(1500); return { s, od, nacteno }; };

  const a = pust('(A)', async () => {
    const { s, od, nacteno } = await sHodinami(3), n = tokenu(s, od), p = await platnost(s);
    ok('(A) telefon tři dny napřed: účet se načte a přihlášení se obnoví jednou, ne pořád dokola', nacteno && n >= 1 && n <= 2 && p > 3000 && p <= 3600, JSON.stringify({ nacteno, obnov: n, plati_s: p }));
    const t = await s.ev(`showAppTab('runeday'); new Promise((r) => setTimeout(() => r([_rodDnes(), document.getElementById('apane-runeday').innerText.includes('A lamp in the window')]), 1800))`);
    ok('(D) runa dne je i tak ta dnešní podle serveru', t && t[0] === den(0) && t[1] === true, JSON.stringify(t) + ' server ' + den(0));
  });
  const b = pust('(B)', async () => {
    const { s, od, nacteno } = await sHodinami(-3), n = tokenu(s, od), p = await platnost(s), d = await s.ev('_rodDnes()');
    ok('(B) telefon tři dny pozadu: přihlášení neplatí déle, než mu dal server', nacteno && n >= 1 && n <= 2 && p <= 3600 && d === den(0), JSON.stringify({ nacteno, obnov: n, plati_s: p, den: d }));
  });
  const c = pust('(C)', async () => {
    const s = await s0(); await s.ev(`(() => { const r = JSON.parse(${KLIC}); r.expires_at += 3 * 86400; localStorage.setItem(${KLIC.slice('localStorage.getItem('.length, -1)}, JSON.stringify(r)); })()`);
    const od = s.volani.length; await s.c('Page.reload', {}); const nacteno = await s.az(SEDI, 9000); await sleep(800);
    const n = tokenu(s, od), p = await platnost(s);
    ok('(C) hodiny někdo opravil: přihlášení uložené se špatným časem se hned obnoví', nacteno && n === 1 && p <= 3600, JSON.stringify({ nacteno, obnov: n, plati_s: p }));
  });
  const e = pust('(E)', async () => {
    const vady = [], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], txt = (d) => +d.slice(8) + ' ' + M[+d.slice(5, 7) - 1];
    const s = await s0();
    for (const tz of ['America/Los_Angeles', 'Pacific/Kiritimati']) {
      await s.c('Emulation.setTimezoneOverride', { timezoneId: tz }); await s.ev(`showAppTab('runar'); showAppTab('journal')`); await sleep(900);
      let r = [], sedi = false;   // deník přijde z databáze: čeká se na něj, ne na čas (2027-01-02)
      for (let i = 0; i < 40 && !sedi; i++) { if (i) await sleep(200); r = await s.ev(`[...document.querySelectorAll('#apane-journal .j-row')].map((x) => x.textContent)`) || []; sedi = r.length === 2 && r[0].includes(txt(den(0))) && r[1].includes(txt(den(-1))); }
      if (!sedi) vady.push(tz + ' ' + JSON.stringify(r));
    }
    ok('(E) deník má u runy dne její den i v Los Angeles a na Kiribati', !vady.length, vady.join(' · '));
  });
  const f = pust('(F)', async () => {
    const s = await s0(), od = s.volani.length; await s.c('Page.reload', {}); await s.az(SEDI, 9000); await sleep(800);
    const n = tokenu(s, od), x = await s.ev('[_posunHodin, denServeru()]');
    ok('(F) správné hodiny: nic se neobnovuje navíc a nic se neposouvá', n === 0 && x[0] === 0 && x[1] === den(0), n + ' ' + JSON.stringify(x));
  });
  await Promise.all([a, b, c, e, f]);
  konec(fail ? 1 : 0);
})();
