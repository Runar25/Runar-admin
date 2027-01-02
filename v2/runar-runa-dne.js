// runar-runa-dne.js — Runa dne (Rún dagsins). Jen reader, načítá se za runar-helper.js.
// KUKY 2026-11-14 (DECISIONS 2026-11-14 (6)): tlačítko pod nápisem RÚNAR; od 2026-12-27 vede na obrazovku runy dne, kde se táhne jako
// jinde (mřížka 25 run, pod ní „Let the runes decide“ = runa hned); do té doby okno se dvěma volbami. Text se pak objeví místo tahu. Jen text, zdarma, jednou za islandský
// den (= UTC) na účet, při znovuotevření týž text; jen přihlášení; do deníku ani do stromu ne. KUKY 2026-11-15: „postav to, ať to můžu
// dát i testerům na zkoušku“ → komu je otevřená, říká RUNE_OF_DAY.open_to (runar-config.js); bránu drží server (claude-proxy, rune_day).
// Prompt: buildDayRunePrompt (runar-character.js) — páky a výjimky run tam. Text dne drží tabulka rune_day (sql/2026-11-15_rune_day.sql):
// appka ho jen čte (RLS: své řádky), zapisuje claude-proxy.

function _rodDnes() { return denServeru(); }   // islandský den = UTC, týž klíč jako claude-proxy (denDnes)
function _rodSmi() {   // smí se na ni ptát serveru
  if (!_rodVidet()) return false;
  if (typeof relaceCeka !== 'undefined' && relaceCeka) return false;   // bez relace by dotaz vrátil prázdno a den by zůstal označený jako načtený (2026-12-25)
  return true;
}
// Je člověku otevřená — stačí účet z telefonu (runar-app.js _ucetZTelefonu), tlačítko pak nenaskočí až po síti a neposune text (2026-12-25)
function _rodVidet() {
  if (typeof currentUser === 'undefined' || !currentUser) return false;
  if (typeof RUNE_OF_DAY !== 'undefined' && RUNE_OF_DAY.open_to === 'all') return true;
  return (typeof isTester !== 'undefined' && isTester) || isAdmin(currentUser.email);
}
var _rodNacteno = '';
// Ukázat / skrýt prvek. NE jen atribut hidden: .rune-grid má v CSS display:grid a ten atribut přebije — mřížka pak v okně zůstala
// i po další volbě (hlášení 66f64c6b, KUKY 2026-11-16 „zůstane při další volbě zaseknuté… mělo by se to vracet k oknu se dvěma volbami“).
function _rodVid(id, ukaz) {
  var el = document.getElementById(id);
  if (!el) return;
  el.hidden = !ukaz;
  el.style.display = ukaz ? '' : 'none';
}
// Admin: „táhnout znovu“ týž den (KUKY 2026-11-15 „jako admin potřebuju reset tlačítko pro opakování vícekrát za den“). Klient jen
// pošle rod_znovu; adminovi ho uzná SERVER (claude-proxy: admin z JWT, uložený text dne přepíše) — tlačítko v DOM není brána.
var _rodZnovu = false;
// 2026-11-18 (hlášení d9df437e): text dne bydlí v záložce RUNE OF THE DAY (vlevo od LIFE RUNE); tlačítko pod RÚNAR zůstává a po tahu do ní
// vede. _rodMa = dnešní text je na obrazovce (pak tlačítko neotevírá okno, ale záložku).
var _rodMa = false;
function _rodAdmin() { return !!(typeof currentUser !== 'undefined' && currentUser && isAdmin(currentUser.email)); }   // uživatel + den, pro který už se dnešní text hledal (ať se DB neptá při každém překreslení)

// Tlačítko na Rúnarově obrazovce je tu jen do vytažení a vrátí se další den (owner 2026-12-30: „než si uživatel nechá runu dne vyložit a pak má
// zmizet do druhého dne“). 27. 12. bylo vždycky vidět, protože v appce otevřené přes půlnoc zůstávalo schované i ráno; to teď hlídá _rodHlidejDen.
// Vytaženo si pamatuje i telefon (účet|den): bez signálu nebo než databáze odpoví, tlačítko neproblikne. Ještě se neví → drží místo neviditelně,
// nejdéle 2,5 s. Hledá se dnešní text v databázi = _rodHleda.
var _rodHleda = false;
var _rodTazeno = '';   // účet|den, kdy byla runa dne vytažená
var _rodVi = '', _rodCeka = '';   // účet|den, u kterého už se ví, zda je taženo · na který se čeká
try { _rodTazeno = localStorage.getItem('runar_rod_den') || ''; } catch (e) {}
function _rodKlic() { return (currentUser ? currentUser.id : '') + '|' + _rodDnes(); }
function _rodZnam(tazeno) {
  _rodVi = _rodKlic();
  _rodTazeno = tazeno ? _rodVi : '';
  try { if (tazeno) localStorage.setItem('runar_rod_den', _rodTazeno); else localStorage.removeItem('runar_rod_den'); } catch (e) {}
  _rodTlacitko();
}
function _rodTlacitko() {
  var el = document.getElementById('rod');
  if (!el) return;
  if (!_rodVidet()) return _rodVid('rod', false);
  var klic = _rodKlic();
  _rodVid('rod', _rodTazeno !== klic);
  el.style.visibility = _rodVi === klic ? '' : 'hidden';
  if (_rodVi === klic || _rodCeka === klic) return;
  _rodCeka = klic;
  setTimeout(function () { if (_rodVi !== klic && _rodKlic() === klic) { _rodVi = klic; _rodTlacitko(); } }, 2500);
}
// Co obrazovka runy dne ukazuje: 'uvod' (popis a tlačítko) · 'hleda' (popis bez tlačítka, než se ví, zda dnes už taženo) · 'tah' (mřížka; ‹ BACK vede na 'uvod', _hloubka v runar-pohyb.js) · 'ceka' · 'text'.
var _rodStav = 'uvod';
function _rodNaStav(s, chyba) {
  _rodStav = s;
  _rodVid('rod-about', s === 'uvod' || s === 'hleda'); _rodVid('rod-pane-btn', s === 'uvod'); _rodVid('rod-tah', s === 'tah');
  _rodVid('rod-state', s === 'ceka'); _rodVid('rod-result', s === 'text');
  var c = document.getElementById('rod-err'); if (c) c.textContent = chyba || '';
  _rodVid('rod-err', !!chyba);
  if (s === 'tah') mrizkaVejdi('rod-grid');   // ať je vidět i tlačítko pod mřížkou (runar-app.js)
}
// Ukáže/skryje tlačítko a obrazovku runy dne podle přihlášení a přístupu; jednou za den a uživatele zkusí najít dnešní text.
function _rodPaint() {
  if (!document.getElementById('apane-runeday')) return;
  if (!_rodVidet()) {
    _rodTlacitko(); _rodVid('atab-runeday', false); _rodNacteno = ''; _rodMa = false; _rodNaStav('uvod');
    if (typeof activeAppTab !== 'undefined' && activeAppTab === 'runeday') showAppTab('runar');   // odhlášení na záložce runy dne
    if (typeof navKresli === 'function') navKresli();   // nabídka a kruh bez runy dne
    if (typeof denikUcet === 'function') denikUcet();
    return;
  }
  _rodVid('atab-runeday', true); _rodTlacitko();
  if (typeof navKresli === 'function') navKresli();
  if (typeof denikUcet === 'function') denikUcet();   // deník ukazuje i runu dne (runar-journal.js)
  if (!_rodSmi()) return;   // relace se obnovuje; _rodPaint přijde znovu s updateAuthUI
  var klic = _rodKlic();
  if (_rodNacteno === klic) return;
  _rodNacteno = klic;
  _rodMa = false; _rodHleda = true;
  setTimeout(function () { if (_rodNacteno === klic) _rodHleda = false; }, 2500);   // databáze neodpovídá → táhnout jde i tak, dnešní text vrátí server
  if (_rodStav === 'text') _rodNaStav('uvod');   // cizí nebo včerejší text pryč; rozdělaný tah a čekání nech (po výpadku databáze se sem chodí při každém překreslení účtu)
  _rodPushNacti();
  sb.from('rune_day').select('rune, text, lang').eq('user_id', currentUser.id).eq('den', _rodDnes()).maybeSingle()
    .then(function (r) {
      if (r && r.error) throw new Error(r.error.message);   // klient chybu nevyhazuje; bez tohohle vypadal výpadek jako „dnes ještě netaženo“
      var ma = !!(r && r.data && r.data.text); _rodHleda = false; if (_rodNacteno === klic && _rodKlic() === klic && !_rodBezi) _rodZnam(ma); if (ma) { _rodUkaz(r.data.rune, r.data.text, r.data.lang); _rodJazyk(); } _rodZUpozorneni(ma); })
    .catch(function (e) { console.error('rune day read failed:', e && e.message); if (_rodNacteno === klic) _rodNacteno = ''; _rodHleda = false; });   // bez tabulky (než owner pustí SQL) zůstane tlačítko; server pak runu dne odmítne
}

// Kámen = glyf s popupem významu (runar-rune-popup.js: .rlbl-glyph + data-rune/data-kw, jako ve čtení). Hlas (zatím jen admin, owner
// 2026-11-18 „zatím jen pro admina na vyzkoušení“): nota pod kamenem a nad textem jako všude
// (runar-svicka.js); nahrávka se dělá až na ťuknutí (_rodHlas).
var _rodText = { runa: null, text: '', lang: '' };
function _rodUkaz(runa, text, jazyk, den) {   // den = kterému dni text patří (nic = dnešku)
  var r = RUNES.find(function (x) { return x.n === runa; });
  if (!r || !text) return;
  var odst = String(text).split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
  var hlas = _rodAdmin();
  svickaStop('rdv');
  _rodText = { runa: r, text: odst.join('\n\n'), lang: jazyk || lang, ui: lang, den: den || _rodDnes() };
  document.getElementById('rod-result').innerHTML =
    '<div class="runa-tema">' + runaTemaHtml(r) + '</div>'
    + (hlas ? svickaMisto('rdv') : '')
    + '<div id="rod-cteni">'
    + odst.map(function (p) { return '<p class="tree-reading-text">' + escapeHtml(p) + '</p>'; }).join('')   // jako text životní runy
    + '</div>'
    + (hlas ? '<button type="button" class="tree-tester-btn" onclick="rodZnovu()">' + escapeHtml(t('rod_reset')) + '</button>' : '');
  // název a runa na zamčené obrazovce
  if (hlas) svickaNazev('rdv', function () { return t('rod_btn') + (_rodText.runa ? ' · ' + rn(_rodText.runa) : ''); }, function () { return _rodText.runa ? [_rodText.runa] : []; });
  _rodMa = true;
  if (_rodText.den === _rodDnes()) _rodZnam(true);   // taženo před půlnocí, odpověď po ní: dnešek zůstává volný
  _rodNaStav('text');
}
var _rodHlasBezi = false;
async function _rodHlas() {
  if (_rodHlasBezi || !_rodAdmin() || !_rodText.text) return;
  _rodHlasBezi = true;
  var text = _rodText.text, jazyk = _rodText.lang;   // text, ke kterému hlas vzniká: přepnutí jazyka ho mezitím vymění (2026-12-31)
  svickaTvor('rdv');
  try {
    var s = await sb.auth.getSession();
    var tok = s && s.data && s.data.session ? s.data.session.access_token : '';
    // admin text bez čtení (elevenlabs-proxy, větev „admin“ — jako Teach ve shrine); nikomu jinému server text nevezme
    var res = await fetch(EL_PROXY, { method: 'POST', signal: casovyStrop(150000), headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
      body: JSON.stringify({ text: text, lang: jazyk }) });
    var d = await res.json().catch(function () { return {}; });
    if (!res.ok || !d.audio_url) throw new Error('voice ' + res.status + ' ' + ((d && d.error) || ''));
    var blob = await hlasBlob(d.audio_url);
    var a = document.getElementById('rdv-a');
    if (!a || _rodText.text !== text) return;
    a.src = URL.createObjectURL(blob);
    svickaHotovo('rdv');   // kdo mezitím odešel, pustí si ho notou, až se vrátí
  } catch (e) {
    console.error('rod voice:', e && e.message);
    if (_rodText.text !== text) return;
    svickaStop('rdv');
    showToast(t('err_generic'));
  } finally { _rodHlasBezi = false; }
}

// 2026-12-05 (hlášení 12967a15, owner „platí pro všechno stejné pravidlo … nic nebude v jiném jazyce než zbytek“): text dne v jiném jazyce,
// než ve kterém appka teď běží → server vrátí TUTÉŽ runu z knihovny v jazyce appky a řádek dne přepíše (claude-proxy, rune_day).
// Volá se po přepnutí jazyka (setLang, confirmLangSwitch v runar-app.js) a když se dnešní text načte v jiném jazyce.
var _rodJazykBezi = false;
// Appka na novém zařízení startuje islandsky a jazyk účtu se dozví až s profilem. Do té doby se o jiné znění neříká: server by jím přepsal
// uložený text a anglický účet by měl runu dne islandsky (2026-12-30). Jazyk vybraný na tomhle zařízení platí hned.
function _rodJazykZnam() {
  try { if (localStorage.getItem('runar_lang') === lang) return true; } catch (e) {}
  return typeof profileLoaded === 'undefined' || profileLoaded;
}
function rodPoProfilu() {
  _rodPushKresli(); _rodJazyk();
}
// Jméno runy a popisky kolem ní v jazyce appky hned, text až ze serveru (2026-12-30). Do té doby zůstaly v původním jazyce, dokud nepřišla odpověď.
function _rodPopisky() {
  if (_rodStav === 'ceka' && _rodCteRunu) document.querySelector('#rod-state .runa-tema').innerHTML = runaTemaHtml(_rodCteRunu, { ceka: true });
  else if (_rodStav === 'text' && _rodText.runa && _rodText.ui !== lang) _rodUkaz(_rodText.runa.n, _rodText.text, _rodText.lang, _rodText.den);
}
async function _rodJazyk() {
  _rodPopisky();
  // Tah před půlnocí, jazyk přepnutý během čekání, odpověď po půlnoci: server by žádost o jiný jazyk vzal jako dnešní tah (2026-12-30).
  if (_rodText.den !== _rodDnes()) return;
  if (!_rodMa || !_rodText.runa || !_rodText.lang || _rodText.lang === lang || _rodJazykBezi || !_rodSmi() || !_rodJazykZnam()) return;
  _rodJazykBezi = true;
  var L = lang, r = _rodText.runa, uid = currentUser.id;
  try {
    var res = await callProxy(buildSysPrompt(activeChar, L), buildDayRunePrompt(r, L, corrections), RUNAR_MODES.rune_day.max_tokens, false, 0, null, 'rune_day', null, null);
    if (res && !res.error && res.text && L === lang && currentUser && currentUser.id === uid) {
      _rodUkaz(res.rune || r.n, res.text, L);
      var dnes = _rodJ.rows.find(function (x) { return String(x.den) === _rodDnes(); });   // deník drží týž řádek
      if (dnes) { dnes.text = res.text; dnes.lang = L; if (typeof prekresliDenik === 'function') prekresliDenik(); }
    }
  } catch (e) { console.error('rune day language switch:', e && e.message); }
  finally { _rodJazykBezi = false; }
}
function rodOtevri() {
  if (!_rodVidet()) return;
  if (!_rodMa && !_rodBezi) _rodNacteno = '';   // netaženo jen podle této obrazovky: odpověď se mohla ztratit, nebo se táhlo jinde (2026-12-30)
  _rodNovyDen();
  if (activeAppTab === 'runeday') window.scrollTo(0, 0); else showAppTab('runeday');
  if (_rodBezi || (_rodMa && !_rodZnovu)) return;   // runa se čte, nebo dnes už taženo
  _rodKTahu(0);
}
// Mřížka, jakmile se ví, že dnes taženo není. Ťuknuto dřív, než server obnovil relaci nebo našel dnešní text: počká se (nejdéle 10 s).
function _rodKTahu(p) {
  if (_rodSmi() && !_rodHleda) { if (_rodMa && !_rodZnovu) return; rodMrizka(); _rodNaStav('tah'); return; }
  if (!p) _rodNaStav('hleda');
  if (p >= 100) { _rodNaStav('uvod', t('err_generic')); return; }
  setTimeout(function () { if (_rodStav === 'hleda') _rodKTahu(p + 1); }, 100);
}
// Appka zůstává otevřená přes půlnoc (telefon ji jen uspí): při návratu a před tahem se ověří den, jinak by platilo „dnes už taženo“ ze včerejška.
function _rodNovyDen() { if (_rodSmi()) _rodPaint(); }
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') _rodNovyDen(); });
// Appka na očích přes půlnoc žádnou událost nedostane: den se hlídá každou půlminutu. Kdo právě čte včerejší runu, tomu se neodebere.
function _rodHlidejDen() { if (_rodNacteno && _rodNacteno !== _rodKlic() && activeAppTab !== 'runeday') _rodNovyDen(); }
setInterval(_rodHlidejDen, 30000);
// ‹ BACK z tahu; admin, který chtěl táhnout znovu, se vrátí ke svému dnešnímu textu
function rodZpet() { _rodZnovu = false; _rodNaStav(_rodMa ? 'text' : 'uvod'); window.scrollTo(0, 0); }
function rodZnovu() {
  if (!_rodAdmin()) return;
  _rodZnovu = true;
  rodOtevri();
}

// Mřížka 25 run, táž jako v tahu čtení (runaDlazdiceHtml)
function rodMrizka() {
  var g = document.getElementById('rod-grid');
  g.innerHTML = ''; g.classList.remove('vybrano');
  RUNES.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'rb'; b.innerHTML = runaDlazdiceHtml(r, 'rb');
    b.onclick = function () { _rodCti(r); };
    g.appendChild(b);
  });
}
function rodJazykMrizky() { if (_rodStav === 'tah') rodMrizka(); }   // přepnutí jazyka uprostřed tahu (setLang)
// „Let the runes decide“ — světlo běží po kamenech jako u čtení (losBeh v runar-app.js) a pak jednou oběhne kámen, na kterém zůstalo; do
// 2027-01-01 přišla runa hned (owner, W-58). 2026-12-30 (owner H305, D 2026-12-30): runa, která padla v posledních RUNE_OF_DAY.no_repeat_days dnech,
// se nelosuje — tester dostal za pár dní třikrát tutéž. Z 25 jich zbývá aspoň 18, takže se na konci nedá uhodnout, co přijde (balíček bez vracení
// by to dovolil). Ruční výběr z mřížky se neomezuje. Když se poslední dny nepodaří přečíst, losuje se ze všech: tah nesmí stát na databázi.
function _rodNedavne() {
  var od = new Date(Date.parse(_rodDnes()) - RUNE_OF_DAY.no_repeat_days * 86400000).toISOString().slice(0, 10);   // den = UTC, jako _rodDnes
  var dotaz = Promise.resolve().then(function () { return sb.from('rune_day').select('rune').eq('user_id', currentUser.id).gte('den', od); })
    .then(function (r) { if (r && r.error) throw new Error(r.error.message); return ((r && r.data) || []).map(function (x) { return x.rune; }); })
    .catch(function (e) { console.error('rune day recent read failed:', e && e.message); return []; });
  return Promise.race([dotaz, new Promise(function (hotovo) { setTimeout(function () { hotovo([]); }, 2500); })]);
}
function rodNahoda() {
  var kameny = Array.from(document.querySelectorAll('#rod-grid .rb')), tl = document.getElementById('rod-random');
  if (_rodBezi || tl.disabled || !kameny.length) return;
  tl.disabled = true;
  var plati = function () { return _rodStav === 'tah' && !_rodBezi && kameny[0].isConnected; };   // mezitím zpět, odhlášení, jiný jazyk nebo runa vybraná z mřížky
  losBeh(kameny, plati, _rodNedavne().then(function (n) {
    var volne = kameny.filter(function (b, i) { return n.indexOf(RUNES[i].n) === -1; });
    return volne.length ? volne : kameny;
  }), function (b) {
    var r = b && RUNES[kameny.indexOf(b)];
    if (b) { b.parentNode.classList.add('vybrano'); b.classList.add('on'); obehniKamen(b, r); }
    setTimeout(function () { tl.disabled = false; if (b && plati()) _rodCti(r); }, b && !bezPohybu() ? 1200 : 0);
  });
}

var _rodBezi = false;
var _rodCteRunu = null;   // runa, na jejíž čtení se čeká (_rodPopisky)
async function _rodCti(r) {
  if (_rodBezi) return;
  _rodBezi = true; _rodCteRunu = r;
  var uid = currentUser && currentUser.id, L = lang, den = _rodDnes();   // čí, v jakém jazyce a pro který den runa vznikla (2026-12-29)
  var jiny = function () { return !currentUser || currentUser.id !== uid; };   // odhlášení nebo jiný účet během čekání: text mu nepatří
  try {   // celé uvnitř try: výjimka kdekoli níž nesmí nechat _rodBezi zamčené (pak by runa dne do obnovení stránky nereagovala)
  document.getElementById('rod-state').innerHTML = '<div class="runa-tema">' + runaTemaHtml(r, { ceka: true }) + '</div>' + _cekaniHtml(true);   // komponenta čekání jako u čtení (hlášení 64005ae3; runar-utils.js)
  ohlas(t('reading_loading'));
  _rodNaStav('ceka');
  window.scrollTo(0, 0);
    var mode = RUNAR_MODES.rune_day;
    var prompt = buildDayRunePrompt(r, lang, corrections);
    var sys = buildSysPrompt(activeChar, lang);
    // Zdarma rozhoduje PROXY podle mode='rune_day' (claude-proxy, isRuneDay), ne tahle čísla.
    var res = await callProxy(sys, prompt, mode.max_tokens, false, 0, null, 'rune_day', null, _rodZnovu ? { rod_znovu: true } : null);
    if (jiny()) return;
    if (res.error || !res.text) { _rodNaStav(_rodMa ? 'text' : 'uvod', t('err_generic')); return; }
    // Server mohl vrátit dnešní text z jiného zařízení — pak platí jeho runa, ne ta, kterou člověk právě zvolil.
    _rodZnovu = false;
    // Čerstvý text přichází jako čtení (owner 2027-01-02, W-77: „text runy dne ať se objevuje ze zlaté do bílé“): světlo na kameni dohasne a slova
    // naskakují zlatá. Jen tady; uložený text, návrat a text v jiném jazyce, než má appka teď, stojí hned celý.
    var st = document.getElementById('rod-state'); st.classList.add('wait-out');
    if (!bezPohybu()) await new Promise(function (hotovo) { setTimeout(hotovo, 450); });
    st.classList.remove('wait-out'); if (jiny()) return;
    _rodUkaz(res.rune || r.n, res.text, L, den); if (L === lang) stream('rod-cteni'); _rodJazyk(); ohlas(res.text);   // jazyk přepnutý během čekání: táž runa v něm; kdo mezitím odešel jinam, toho runa dne z obrazovky nevytrhne (2026-12-26)
  } catch (e) {
    console.error('rune day:', e && e.message);
    if (!jiny()) _rodNaStav(_rodMa ? 'text' : 'uvod', t('err_generic'));   // obrazovka nesmí zůstat viset na čekání
  } finally { _rodBezi = false; }
}

// ─── Runa dne v deníku (2026-11-17) ──────────────────────────────────────────
// Owner 2026-11-17: „umožníme zápis do deníku … vidí, jakou runu ten den vytáhl, a může si zapsat, co se mu líbilo“: jedno volné pole a volitelné
// ohlédnutí později. Od 2026-12-26 je runa dne v jednom seznamu se čteními (runar-journal.js, DECISIONS 2026-12-26 (4)); tady zůstává načtení.
// Poznámky zapisuje denikUloz (runar-journal.js) stejně jako u čtení (2026-12-28).
var _rodJ = { rows: [], chyba: false };
var _rodJKolik = 0;   // starší odpověď nepřepíše novější ani deník jiného účtu (2027-01-02), jako _jNacitani u čtení
async function rodDenikNacti() {
  if (!currentUser) return;
  var uid = currentUser.id, moje = ++_rodJKolik, plati = function () { return moje === _rodJKolik && !!currentUser && currentUser.id === uid; };
  try {
    const { data, error } = await sb.from('rune_day').select('den, rune, text, lang, note, note_later, created_at')
      .eq('user_id', currentUser.id).order('den', { ascending: false }).limit(1000);
    if (!plati()) return;
    if (error) throw error;
    _rodJ.rows = data || []; _rodJ.chyba = false;
  } catch (e) {
    console.error('rune day journal read failed:', e && e.message);
    _rodJ.chyba = !_rodJ.rows.length;   // co už na obrazovce je, zůstane
  }
}

// ─── Upozornění na runu dne (2026-11-18) ─────────────────────────────────────
// Owner 2026-11-17 „11. ok udělej pro android, apple backlog“ (RUNAR_BACKLOG „Upozornění na runu dne“). Ráno v 09:00 UTC pošle funkce
// rune-day-push upozornění každému odběru, jehož člověk dnes runu ještě netáhl. Server posílá upozornění BEZ textu: text v jazyce
// uživatele (UI_TEXT) uloží appka sem do Cache Storage a sw.js ho při push ukáže (_shared/web_push.ts proč). Odběr = řádek v
// push_subscriptions (sql/2026-11-18_push_odbery.sql; appka smí vložit / smazat jen svůj). iPhone a iPad zatím ne — BACKLOG.
var _RODN_CACHE = 'runar-notif';   // týž název v sw.js (activate ji nesmí smazat s ostatními cache)
// Kdo je na tomhle zařízení zapnul (id účtu). Odběr je prohlížeče, ne člověka: bez toho je zdědil další přihlášený, a když odběr prohlížeč
// zahodil, upozornění potichu skončila (2026-12-30).
var _RODN_UCET = 'runar_push_ucet';
function _rodPushCi(id) {   // bez parametru čte, '' maže
  try {
    if (id === undefined) return localStorage.getItem(_RODN_UCET) || '';
    if (id) localStorage.setItem(_RODN_UCET, id); else localStorage.removeItem(_RODN_UCET);
  } catch (e) {}
  return id || '';
}
var _rodPush = { sub: null, stav: '' };   // stav: '' neznámý · 'on' · 'off' · 'blocked'
function _rodPushUmi() {
  if (typeof VAPID_PUBLIC_KEY !== 'string' || !VAPID_PUBLIC_KEY) return false;
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return false;
  // 2026-12-05 (owner „6. ok. udělej. řeknu jí to.“ — zkouší Sigrún na iPhonu): Apple web push umí jen appka přidaná na plochu (iOS 16.4+);
  // v kartě Safari PushManager chybí a výš to vrátí false samo. Z plochy (standalone) se přepínač ukáže i na iPhonu a iPadu; server Apple
  // službu bere od 2026-11-18 (CHECK v push_subscriptions, SLUZBY ve web_push.ts). Do té doby Apple vypnutý napevno.
  var ua = navigator.userAgent || '';
  var apple = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var zPlochy = navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  return !apple || zPlochy;
}
function _rodB64(s) {
  var t = String(s).replace(/-/g, '+').replace(/_/g, '/');
  var bin = atob(t + '==='.slice((t.length + 3) % 4));
  return Uint8Array.from(bin, function (c) { return c.charCodeAt(0); });
}
// Text upozornění pro sw.js — v jazyce, který má člověk teď zapnutý; adresa po ťuknutí otevře runu dne (?rod=1).
async function _rodPushTexty() {
  try {
    var c = await caches.open(_RODN_CACHE);
    await c.put(new URL('__notif', location.href).href, new Response(JSON.stringify({ title: t('rod_push_title'), body: t('rod_push_body'),
      url: location.origin + location.pathname + '?rod=1' }), { headers: { 'Content-Type': 'application/json' } }));
  } catch (e) { console.error('rod push texty:', e); }
}
async function _rodPushUloz(sub) {
  var j = sub.toJSON();
  const { error } = await sb.from('push_subscriptions').upsert({ endpoint: j.endpoint, user_id: currentUser.id, p256dh: j.keys.p256dh,
    auth: j.keys.auth, lang: lang === 'is' ? 'is' : 'en' }, { onConflict: 'endpoint', ignoreDuplicates: true });
  if (error) {
    console.error('push_subscriptions insert:', error.message);
    return false;
  }
  // Odběr téhož prohlížeče může v databázi patřit účtu, který tu byl přihlášený dřív (vložení ho potichu přeskočí): upozornění by se řídila
  // jeho runou dne a přepínač by lhal (2026-12-29). null = cizí; nejde-li to zjistit, platí za uložený.
  const { data: muj, error: chyba } = await sb.from('push_subscriptions').select('endpoint').eq('endpoint', j.endpoint).maybeSingle();
  return muj || chyba ? true : null;
}
// Odhlášení: odběr se od účtu odpojí, jinak by upozornění na jeho runu dne chodila do odhlášeného telefonu dál. Odběr v prohlížeči zůstává,
// po přihlášení se připojí znovu (_rodPushNacti). Odhlášení na síť nečeká déle než 2 s.
async function _rodPushOdhlas() {
  var sub = _rodPush.sub;
  if (!sub) return;
  var odpojeno = await Promise.race([sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint).then(function (r) { if (r && r.error) console.error('push_subscriptions delete:', r.error.message); return !(r && r.error); }, function () { return false; }),
    new Promise(function (r) { setTimeout(function () { r(false); }, 2000); })]);
  if (!odpojeno) { try { await sub.unsubscribe(); } catch (e) {} }   // bez signálu: ať do odhlášeného telefonu nechodí dál; po přihlášení se zapne znovu
  _rodPush.sub = null;
}
// 2026-11-18 (hlášení db02d0e0): přepínač bydlí v menu (#sp-notif), ne u runy dne — skupina je vidět jen s přepínačem.
function _rodPushSkupina(ukaz) { var g = document.getElementById('sp-notif'); if (g) g.style.display = ukaz ? '' : 'none'; }
async function _rodPushNacti() {
  var box = document.getElementById('rod-push');
  if (!box) return;
  if (!_rodPushUmi() || !_rodSmi()) { box.innerHTML = ''; _rodPushSkupina(false); return; }
  var sub = null;
  try { var reg = await navigator.serviceWorker.ready; sub = await reg.pushManager.getSubscription(); } catch (e) { return; }
  var uid = currentUser && currentUser.id, ci = _rodPushCi(), smi = Notification.permission === 'granted';
  if (sub && smi && !ci) {   // zapnuto dřív, než se účet pamatoval: platí ten, komu odběr patří v databázi
    const { data: muj, error: chyba } = await sb.from('push_subscriptions').select('endpoint').eq('endpoint', sub.endpoint).maybeSingle();
    if (chyba) { console.error('push_subscriptions read:', chyba.message); return; }   // nevíme: nic neměnit, zkusí se příště
    if (muj) ci = _rodPushCi(uid);
  }
  if (!currentUser || currentUser.id !== uid) return;   // mezitím odhlášení nebo jiný účet
  if (sub && smi && ci !== uid) { try { await sub.unsubscribe(); } catch (e) {} sub = null; }   // zapnul je někdo jiný
  if (!sub && smi && ci === uid) {   // tenhle člověk je zapnuté má, odběr zmizel
    try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: _rodB64(VAPID_PUBLIC_KEY) }); } catch (e) { console.warn('rod push obnova:', e && e.message); }
  }
  _rodPush.sub = sub;
  _rodPush.stav = Notification.permission === 'denied' ? 'blocked' : (sub && smi ? 'on' : 'off');
  if (_rodPush.stav === 'on' && (await _rodPushUloz(sub)) === null) {   // odběr z prohlížeče do DB i po přihlášení na jiný účet nebo smazaném řádku
    try { await sub.unsubscribe(); } catch (e) {}   // patří jinému účtu: zrušit, tenhle člověk si upozornění zapne sám (nový odběr)
    _rodPushCi(''); _rodPush.sub = null; _rodPush.stav = 'off';
  }
  _rodPushKresli();
}
function _rodPushKresli() {
  var box = document.getElementById('rod-push');
  if (!box) return;
  setText('sp-notif-lbl', t('sp_notif_lbl'));
  var s = _rodPush.stav;
  if (!s) { box.innerHTML = ''; _rodPushSkupina(false); return; }
  if (s === 'on') _rodPushTexty();   // i po přepnutí jazyka (setLang) — upozornění přijde v jazyce, který má člověk zapnutý naposled
  // přepínač jako u soukromí (.sp-toggle); zablokované = zaškrtnout nejde, pod ním proč
  box.innerHTML = '<label class="sp-toggle"><input type="checkbox" onchange="rodPushPrepni(this)"' + (s === 'on' ? ' checked' : '')
    + (s === 'blocked' ? ' disabled' : '') + '><span>' + escapeHtml(t('rod_push_lbl')) + '</span></label>'
    + (s === 'blocked' ? '<p class="note">' + escapeHtml(t('rod_push_blocked')) + '</p>' : '')
    + (s === 'on' && _rodAdmin() ? '<button type="button" class="tree-tester-btn" onclick="rodPushTest()">' + escapeHtml(t('rod_push_test')) + '</button>' : '');
  _rodPushSkupina(true);
}
function rodPushPrepni(el) { el.disabled = true; if (el.checked) rodPushZapni(); else rodPushVypni(); }
async function rodPushZapni() {
  try {
    var p = await Notification.requestPermission();
    if (p !== 'granted') { _rodPush.stav = p === 'denied' ? 'blocked' : 'off'; _rodPushKresli(); return; }
    var reg = await navigator.serviceWorker.ready;
    var sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: _rodB64(VAPID_PUBLIC_KEY) });
    await _rodPushTexty();
    if (!(await _rodPushUloz(sub))) {
      try { await sub.unsubscribe(); } catch (e) {}
      _rodPush.sub = null; _rodPush.stav = 'off'; _rodPushKresli();   // přepínač zpátky (2026-12-30; dřív zůstal zapnutý a upozornění nechodila)
      showToast(t('err_generic'));
      return;
    }
    _rodPushCi(currentUser.id); _rodPush.sub = sub; _rodPush.stav = 'on'; _rodPushKresli();
  } catch (e) {
    console.error('rod push zapnout:', e);
    _rodPushKresli();   // stav se nezměnil: přepínač ukáže, co platí
    showToast(t('err_generic'));
  }
}
async function rodPushVypni() {
  var sub = _rodPush.sub;
  try {
    if (sub) {
      const { error } = await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint);
      if (error) console.error('push_subscriptions delete:', error.message);   // odběr se zruší i tak; mrtvý řádek smaže rune-day-push (410)
      await sub.unsubscribe();
    }
  } catch (e) { console.error('rod push vypnout:', e); }
  _rodPushCi('');
  _rodPush.sub = null; _rodPush.stav = 'off'; _rodPushKresli();
}
// Admin: pošle upozornění hned na své odběry (funkce ověří admina z JWT, ostatním 401) — zkouška na vlastním telefonu.
async function rodPushTest() {
  if (!_rodAdmin()) return;
  try {
    var s = await sb.auth.getSession();
    var tok = s && s.data && s.data.session ? s.data.session.access_token : '';
    var r = await fetch(SB_URL + '/functions/v1/rune-day-push', { method: 'POST', signal: casovyStrop(45000),
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify({ mode: 'me' }) });
    var d = await r.json().catch(function () { return {}; });
    if (!r.ok || !d.sent) {
      console.error('rune-day-push test:', r.status, JSON.stringify(d).slice(0, 200));
      showToast(t('err_generic'));
      return;
    }
    showToast(t('rod_push_sent'));
  } catch (e) {
    console.error('rune-day-push test:', e);
    showToast(t('err_generic'));
  }
}
// Ťuknutí na upozornění otevře appku s ?rod=1: kdo dnes ještě netáhl, dostane rovnou tah runy dne; kdo už táhl, svůj text.
var _rodZNotif = (function () { try { return new URLSearchParams(location.search).get('rod') === '1'; } catch (e) { return false; } })();
// Totéž, když appka už běží (zpráva ze sw.js): nic se nenačítá znovu, rozepsané a přečtené zůstane. false = tenhle člověk runu dne nevidí.
function rodZBezici() {
  if (!_rodVidet()) return false;
  if (document.querySelector('.side-panel.open')) closeSidePanel();
  nabidka(false);
  rodOtevri();   // otevřené okno s rozepsaným textem zůstane, runa dne čeká pod ním
  return true;
}
function _rodZUpozorneni(ma) {
  if (!_rodZNotif) return;
  _rodZNotif = false;
  try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  if (!ma) { rodOtevri(); return; }
  showAppTab('runeday');
}
