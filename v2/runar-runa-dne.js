// runar-runa-dne.js — Runa dne (Rún dagsins). Jen reader, načítá se za runar-helper.js.
// KUKY 2026-11-14 (DECISIONS 2026-11-14 (6)): tlačítko pod nápisem RÚNAR; klik → okno se dvěma volbami „I draw the rune“ (mřížka 25 run
// jako v tahu) a „Let the runes decide“ (runa hned, bez mřížky); text se pak objeví místo tlačítka. Jen text, zdarma, jednou za islandský
// den (= UTC) na účet, při znovuotevření týž text; jen přihlášení; do deníku ani do stromu ne. KUKY 2026-11-15: „postav to, ať to můžu
// dát i testerům na zkoušku“ → komu je otevřená, říká RUNE_OF_DAY.open_to (runar-config.js); bránu drží server (claude-proxy, rune_day).
// Prompt: buildDayRunePrompt (runar-character.js) — páky a výjimky run tam. Text dne drží tabulka rune_day (sql/2026-11-15_rune_day.sql):
// appka ho jen čte (RLS: své řádky), zapisuje claude-proxy.

function _rodDnes() { return new Date().toISOString().slice(0, 10); }   // islandský den = UTC, týž klíč jako claude-proxy (denDnes)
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

// Tlačítko na Rúnarově obrazovce je jen do vytažení (hlášení 68d0ea5b, DECISIONS 2026-12-26 (2)); pak k runě dne vede posun a nabídka. Dokud se
// dnešní text hledá v databázi, drží místo neviditelně, ať se kvůli odpovědi nic neposune a tlačítko jen neproblikne.
var _rodHleda = false;
function _rodTlacitko() {
  _rodVid('rod', !_rodMa);
  var el = document.getElementById('rod'); if (el) el.style.visibility = _rodHleda ? 'hidden' : '';
}
// Ukáže/skryje tlačítko podle přihlášení a přístupu; jednou za den a uživatele zkusí najít dnešní text.
function _rodPaint() {
  var box = document.getElementById('rod');
  if (!box) return;
  if (!_rodVidet()) {
    _rodVid('rod', false); _rodVid('jtab', false); _rodVid('atab-runeday', false); rodDenikPrepni('readings'); _rodNacteno = ''; _rodMa = false;
    if (typeof activeAppTab !== 'undefined' && activeAppTab === 'runeday') showAppTab('runar');   // odhlášení na záložce runy dne
    if (typeof navKresli === 'function') navKresli();   // nabídka a kruh bez runy dne
    return;
  }
  _rodVid('jtab', true); _rodVid('atab-runeday', true); _rodTlacitko();
  if (typeof navKresli === 'function') navKresli();
  if (!_rodSmi()) return;   // relace se obnovuje; _rodPaint přijde znovu s updateAuthUI
  var klic = currentUser.id + '|' + _rodDnes();
  if (_rodNacteno === klic) return;
  _rodNacteno = klic;
  _rodMa = false; _rodHleda = true; _rodTlacitko();
  setTimeout(function () { if (_rodHleda) { _rodHleda = false; _rodTlacitko(); } }, 5000);   // databáze neodpovídá → tlačítko i tak
  _rodVid('rod-result', false);
  _rodVid('rod-pane-btn', true);
  _rodPushNacti();
  sb.from('rune_day').select('rune, text, lang').eq('user_id', currentUser.id).eq('den', _rodDnes()).maybeSingle()
    .then(function (r) { var ma = !!(r && r.data && r.data.text); _rodHleda = false; if (ma) { _rodUkaz(r.data.rune, r.data.text, r.data.lang); _rodJazyk(); } _rodTlacitko(); _rodZUpozorneni(ma); })
    .catch(function () { _rodHleda = false; _rodTlacitko(); });   // bez tabulky (než owner pustí SQL) zůstane tlačítko; server pak runu dne odmítne
}

// Kámen = glyf s popupem významu (runar-rune-popup.js: .rlbl-glyph + data-rune/data-kw, jako ve čtení). Hlas (zatím jen admin, owner
// 2026-11-18 „zatím jen pro admina na vyzkoušení. svislá svíčka jako přehrávač“): nota v pravém okraji textu, pod ní svislá svíčka
// (runar-svicka.js, týž přehrávač jako papír návodu); nahrávka se dělá až na ťuknutí na notu (_rodHlasNapoj).
var _rodText = { runa: null, text: '', lang: '' };
function _rodUkaz(runa, text, jazyk) {
  var r = RUNES.find(function (x) { return x.n === runa; });
  if (!r || !text) return;
  var odst = String(text).split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
  var hlas = _rodAdmin();
  if (typeof _SVICKY !== 'undefined' && _SVICKY.rdv) svickaStop('rdv');
  _rodText = { runa: r, text: odst.join('\n\n'), lang: jazyk || lang };
  document.getElementById('rod-result').innerHTML =
    '<span class="rlbl-glyph" data-rune="' + escapeHtml(rn(r)) + '" data-kw="' + escapeHtml(rk(r)) + '">' + runeSvg(r, { frame: true, cls: 'tree-stone' }) + '</span>'
    + '<div class="flbl">' + escapeHtml(rn(r)) + '</div>'
    + '<div id="rod-cteni"' + (hlas ? ' data-voice="1"' : '') + '>'
    + (hlas ? '<span id="rod-voice"></span><svg class="svp-svisla" id="rdv-sv" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"></svg>' : '')
    + odst.map(function (p) { return '<p class="tree-reading-text">' + escapeHtml(p) + '</p>'; }).join('')   // jako text životní runy
    + '</div>'
    + (hlas ? '<button type="button" class="tree-tester-btn" onclick="rodZnovu()">' + escapeHtml(t('rod_reset')) + '</button>' : '');
  if (hlas) _rodHlasNapoj();
  _rodMa = true; _rodTlacitko();
  _rodVid('rod-pane-btn', false);
  _rodVid('rod-result', true);
}
function _rodHlasNapoj() {
  var host = document.getElementById('rod-voice');
  if (!host || typeof svickaHtml !== 'function') return;
  host.innerHTML = svickaHtml('rdv', '', { svisla: true }); svickaNapoj('rdv');
  svickaNazev('rdv', function () { return t('rod_btn') + (_rodText.runa ? ' · ' + rn(_rodText.runa) : ''); }, function () { return _rodText.runa ? [_rodText.runa] : []; });
  // první ťuknutí na notu: napřed nahrávka (svíčka se mezitím tvoří), pak hrát — zachyceno dřív, než notu uslyší přehrávač
  host.addEventListener('click', function (e) {
    var a = document.getElementById('rdv-a');
    if (!e.target.closest('#rdv-pb') || !a || a.getAttribute('src')) return;
    e.stopPropagation(); e.preventDefault();
    _rodHlas();
  }, true);
}
var _rodHlasBezi = false;
async function _rodHlas() {
  if (_rodHlasBezi || !_rodAdmin() || !_rodText.text) return;
  _rodHlasBezi = true;
  svickaTvor('rdv');
  try {
    var s = await sb.auth.getSession();
    var tok = s && s.data && s.data.session ? s.data.session.access_token : '';
    // admin text bez čtení (elevenlabs-proxy, větev „admin“ — jako Teach ve shrine); nikomu jinému server text nevezme
    var res = await fetch(EL_PROXY, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
      body: JSON.stringify({ text: _rodText.text, lang: lang }) });
    var d = await res.json().catch(function () { return {}; });
    if (!res.ok || !d.audio_url) throw new Error('voice ' + res.status + ' ' + ((d && d.error) || ''));
    var blob = await fetch(d.audio_url).then(function (r) { return r.blob(); });
    var a = document.getElementById('rdv-a');
    if (!a) return;
    a.src = URL.createObjectURL(blob);
    svickaHotovo('rdv');
    svickaPrepni('rdv');
  } catch (e) {
    console.error('rod voice:', e && e.message);
    svickaStop('rdv');
    showToast(t('err_generic'));
  } finally { _rodHlasBezi = false; }
}

// 2026-12-05 (hlášení 12967a15, owner „platí pro všechno stejné pravidlo … nic nebude v jiném jazyce než zbytek“): text dne v jiném jazyce,
// než ve kterém appka teď běží → server vrátí TUTÉŽ runu z knihovny v jazyce appky a řádek dne přepíše (claude-proxy, rune_day).
// Volá se po přepnutí jazyka (setLang, confirmLangSwitch v runar-app.js) a když se dnešní text načte v jiném jazyce.
var _rodJazykBezi = false;
async function _rodJazyk() {
  if (!_rodMa || !_rodText.runa || !_rodText.lang || _rodText.lang === lang || _rodJazykBezi || !_rodSmi()) return;
  _rodJazykBezi = true;
  var L = lang, r = _rodText.runa;
  try {
    var res = await callProxy(buildSysPrompt(activeChar, L), buildDayRunePrompt(r, L, corrections), RUNAR_MODES.rune_day.max_tokens, false, 0, null, 'rune_day', null, null);
    if (res && !res.error && res.text && L === lang) _rodUkaz(res.rune || r.n, res.text, L);
  } catch (e) { console.error('rune day language switch:', e && e.message); }
  finally { _rodJazykBezi = false; }
}
function rodOtevri(_pokus) {
  var p = typeof _pokus === 'number' ? _pokus : 0;
  if (_rodVidet() && !_rodSmi()) {   // ťuknuto dřív, než server obnovil relaci: otevře se, jakmile to jde (nejdéle 10 s)
    if (p < 40) setTimeout(function () { rodOtevri(p + 1); }, 250); else showToast(t('err_generic'));
    return;
  }
  if (!_rodSmi()) return;
  if (_rodMa && !_rodZnovu) { showAppTab('runeday'); return; }   // dnes už taženo → tlačítko pod RÚNAR vede do záložky
  _rodVid('rod-choices', true);
  _rodVid('rod-grid', false);
  document.getElementById('rod-state').innerHTML = '';
  document.getElementById('rod-modal').classList.add('open');
}
function rodZnovu() {
  if (!_rodAdmin()) return;
  _rodZnovu = true;
  rodOtevri();
}
function rodZavri() { document.getElementById('rod-modal').classList.remove('open'); }

// „I draw the rune“ — mřížka 25 run jako v tahu (kámen = runeSvg frame:true, §5)
function rodMrizka() {
  var g = document.getElementById('rod-grid');
  g.innerHTML = '';
  RUNES.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rb';
    var sp = rnSplit(r);
    b.innerHTML = runeSvg(r, { frame: true, cls: 'rb-svg' }) + '<span class="rb-n">' + escapeHtml(sp.name) + '</span>'
      + (sp.tr ? '<span class="rb-t">(' + escapeHtml(sp.tr) + ')</span>' : '');
    b.onclick = function () { _rodCti(r); };
    g.appendChild(b);
  });
  _rodVid('rod-choices', false);
  _rodVid('rod-grid', true);
}
// „Let the runes decide“ — runa hned, bez mřížky
function rodNahoda() { _rodCti(RUNES[Math.floor(Math.random() * RUNES.length)]); }

var _rodBezi = false;
async function _rodCti(r) {
  if (_rodBezi) return;
  _rodBezi = true;
  try {   // celé uvnitř try: výjimka kdekoli níž nesmí nechat _rodBezi zamčené (pak by runa dne do obnovení stránky nereagovala)
  _rodVid('rod-choices', false);
  _rodVid('rod-grid', false);
  var stav = document.getElementById('rod-state');
  stav.innerHTML = runeSvg(r, { frame: true, cls: 'tree-stone' }) + '<div class="flbl">' + escapeHtml(rn(r)) + '</div>'
    + _cekaniHtml();   // komponenta čekání jako u čtení (hlášení 64005ae3; runar-utils.js)
    var mode = RUNAR_MODES.rune_day;
    var prompt = buildDayRunePrompt(r, lang, corrections);
    var sys = buildSysPrompt(activeChar, lang);
    // Zdarma rozhoduje PROXY podle mode='rune_day' (claude-proxy, isRuneDay), ne tahle čísla.
    var res = await callProxy(sys, prompt, mode.max_tokens, false, 0, null, 'rune_day', null, _rodZnovu ? { rod_znovu: true } : null);
    if (res.error || !res.text) { stav.innerHTML = '<p class="note">' + escapeHtml(t('err_generic')) + '</p>'; return; }
    // Server mohl vrátit dnešní text z jiného zařízení — pak platí jeho runa, ne ta, kterou člověk právě zvolil.
    _rodZnovu = false;
    _rodUkaz(res.rune || r.n, res.text, lang);
    rodZavri();
    showAppTab('runeday');
  } finally { _rodBezi = false; }
}

// ─── Deník runy dne (2026-11-17) ─────────────────────────────────────────────
// Owner 2026-11-17: „umožníme zápis do deníku … jiný deník než runový, ale s tím, že vidí, jakou runu ten den vytáhl, a může si
// zapsat, co se mu líbilo“; k první verzi (rešerše, RUNAR_BACKLOG „Deník runy dne“) „souhlasím“: runa dne + jedno volné pole,
// volitelné ohlédnutí později, seznam bez počítadla, výběr podle runy. Zápis jen do rune_day.note / note_later
// (sql/2026-11-17_rune_day_poznamky.sql; klientskou stranu hlídá verify_write_surface). Neuložený text zůstává v poli — nikdy tiše neztratit.
var _rodJ = { rows: [], runa: '' };
function rodDenikPrepni(co) {
  var rod = co === 'rod';
  _rodVid('rod-journal', rod);
  _rodVid('jread', !rod);
  var a = document.getElementById('jtab-readings'), b = document.getElementById('jtab-rod');
  if (a) a.classList.toggle('active', !rod);
  if (b) b.classList.toggle('active', rod);
  if (rod) rodDenikNacti();
}
async function rodDenikNacti() {
  var box = document.getElementById('rod-journal');
  if (!box || !currentUser) return;
  const { data, error } = await sb.from('rune_day').select('den, rune, text, note, note_later')
    .eq('user_id', currentUser.id).order('den', { ascending: false }).limit(400);
  if (error) {
    console.error('rune day journal read failed:', error.message);
    box.innerHTML = '<p class="note">' + escapeHtml(t('err_generic')) + '</p>';
    return;
  }
  _rodJ.rows = data || [];
  _rodDenikKresli();
}
function rodDenikRuna(n) { _rodJ.runa = n || ''; _rodDenikKresli(); }
function _rodDenikKresli() {
  var box = document.getElementById('rod-journal');
  if (!box) return;
  var rows = _rodJ.rows;
  if (!rows.length) { box.innerHTML = '<p class="note">' + escapeHtml(t('rod_j_empty')) + '</p>'; return; }
  var runy = [];
  rows.forEach(function (r) { if (runy.indexOf(r.rune) === -1) runy.push(r.rune); });
  var najdi = function (n) { return RUNES.find(function (x) { return x.n === n; }); };
  var vyber = runy.length < 2 ? '' : '<div style="display:flex;margin-bottom:12px;"><select class="journal-filter-select" onchange="rodDenikRuna(this.value)">'
    + '<option value="">' + escapeHtml(t('jf_all_runes')) + '</option>'
    + runy.map(function (n) { var r = najdi(n); return '<option value="' + escapeHtml(n) + '"' + (n === _rodJ.runa ? ' selected' : '') + '>'
      + escapeHtml(r ? rn(r) : n) + '</option>'; }).join('') + '</select></div>';
  var dnes = _rodDnes();
  var karty = rows.filter(function (r) { return !_rodJ.runa || r.rune === _rodJ.runa; }).map(function (r) {
    var ru = najdi(r.rune), d = escapeHtml(String(r.den));
    var odst = String(r.text || '').split(/\n\s*\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    return '<div class="jcard"><div class="jcard-header" role="button" aria-expanded="false" onclick="rodDenikOtevri(this, \'' + d + '\')">'
      + '<div class="jcard-left">' + (ru ? runeSvg(ru, { frame: true, cls: 'jcard-stone' }) : '')
      + '<div class="jcard-info"><div class="jcard-name">' + escapeHtml(ru ? rn(ru) : r.rune) + '</div>'
      + '<div class="jcard-date">' + escapeHtml(datumUI(r.den, lang)) + '</div>'
      + '<div class="jcard-excerpt">' + escapeHtml(r.note || odst[0] || '') + '</div></div></div><span class="xp-plus" aria-hidden="true">+</span></div>'
      + '<div class="jcard-body" id="rodj-' + d + '" hidden>'
      + odst.map(function (p) { return '<p class="jcard-text">' + escapeHtml(p) + '</p>'; }).join('')
      + '<div class="jcard-layer-lbl">' + escapeHtml(t('rod_j_note_lbl')) + '</div>'
      + '<textarea class="txt" rows="3" maxlength="2000" id="rodn-' + d + '" placeholder="' + escapeHtml(t('rod_j_note_ph')) + '">'
      + escapeHtml(r.note || '') + '</textarea>'
      + (String(r.den) < dnes ? '<div class="jcard-layer-lbl">' + escapeHtml(t('rod_j_later_lbl')) + '</div>'
        + '<textarea class="txt" rows="3" maxlength="2000" id="rodl-' + d + '">' + escapeHtml(r.note_later || '') + '</textarea>' : '')
      + '<button type="button" class="btn-half" onclick="rodDenikUloz(\'' + d + '\')">' + escapeHtml(t('save_btn')) + '</button>'
      + '</div></div>';
  }).join('');
  box.innerHTML = vyber + karty;
}
function rodDenikOtevri(hlava, den) {
  var b = document.getElementById('rodj-' + den);
  if (!b) return;
  var otevrit = b.hidden;
  b.hidden = !otevrit;
  if (hlava) hlava.setAttribute('aria-expanded', otevrit ? 'true' : 'false');
}
async function rodDenikUloz(den) {
  if (!currentUser) return;
  var n = document.getElementById('rodn-' + den), l = document.getElementById('rodl-' + den);
  var row = _rodJ.rows.find(function (r) { return String(r.den) === den; });
  var note = n ? n.value.trim().slice(0, 2000) : '', later = l ? l.value.trim().slice(0, 2000) : '';
  const { error } = await sb.from('rune_day').update({ note: note || null, note_later: l ? (later || null) : (row ? row.note_later : null) })
    .eq('user_id', currentUser.id).eq('den', den);
  if (error) {   // text zůstává v poli
    console.error('rune day note save failed:', error.message);
    showToast(t('err_generic'));
    return;
  }
  if (row) { row.note = note || null; if (l) row.note_later = later || null; }
  showToast(t('st_saved'));
}

// ─── Upozornění na runu dne (2026-11-18) ─────────────────────────────────────
// Owner 2026-11-17 „11. ok udělej pro android, apple backlog“ (RUNAR_BACKLOG „Upozornění na runu dne“). Ráno v 09:00 UTC pošle funkce
// rune-day-push upozornění každému odběru, jehož člověk dnes runu ještě netáhl. Server posílá upozornění BEZ textu: text v jazyce
// uživatele (UI_TEXT) uloží appka sem do Cache Storage a sw.js ho při push ukáže (_shared/web_push.ts proč). Odběr = řádek v
// push_subscriptions (sql/2026-11-18_push_odbery.sql; appka smí vložit / smazat jen svůj). iPhone a iPad zatím ne — BACKLOG.
var _RODN_CACHE = 'runar-notif';   // týž název v sw.js (activate ji nesmí smazat s ostatními cache)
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
  return true;
}
// 2026-11-18 (hlášení db02d0e0): přepínač bydlí v menu (#sp-notif), ne u runy dne — skupina je vidět jen s přepínačem.
function _rodPushSkupina(ukaz) { var g = document.getElementById('sp-notif'); if (g) g.style.display = ukaz ? '' : 'none'; }
async function _rodPushNacti() {
  var box = document.getElementById('rod-push');
  if (!box) return;
  if (!_rodPushUmi() || !_rodSmi()) { box.innerHTML = ''; _rodPushSkupina(false); return; }
  var sub = null;
  try { var reg = await navigator.serviceWorker.ready; sub = await reg.pushManager.getSubscription(); } catch (e) { return; }
  _rodPush.sub = sub;
  _rodPush.stav = Notification.permission === 'denied' ? 'blocked' : (sub && Notification.permission === 'granted' ? 'on' : 'off');
  if (_rodPush.stav === 'on') _rodPushUloz(sub);   // odběr z prohlížeče do DB i po přihlášení na jiný účet nebo smazaném řádku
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
function rodPushPrepni(el) { if (el.checked) rodPushZapni(); else rodPushVypni(); }
async function rodPushZapni() {
  try {
    var p = await Notification.requestPermission();
    if (p !== 'granted') { _rodPush.stav = p === 'denied' ? 'blocked' : 'off'; _rodPushKresli(); return; }
    var reg = await navigator.serviceWorker.ready;
    var sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: _rodB64(VAPID_PUBLIC_KEY) });
    await _rodPushTexty();
    if (!(await _rodPushUloz(sub))) {
      try { await sub.unsubscribe(); } catch (e) {}
      showToast(t('err_generic'));
      return;
    }
    _rodPush.sub = sub; _rodPush.stav = 'on'; _rodPushKresli();
  } catch (e) {
    console.error('rod push zapnout:', e);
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
  _rodPush.sub = null; _rodPush.stav = 'off'; _rodPushKresli();
}
// Admin: pošle upozornění hned na své odběry (funkce ověří admina z JWT, ostatním 401) — zkouška na vlastním telefonu.
async function rodPushTest() {
  if (!_rodAdmin()) return;
  try {
    var s = await sb.auth.getSession();
    var tok = s && s.data && s.data.session ? s.data.session.access_token : '';
    var r = await fetch(SB_URL + '/functions/v1/rune-day-push', { method: 'POST',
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
// Ťuknutí na upozornění otevře appku s ?rod=1: kdo dnes ještě netáhl, dostane rovnou okno runy dne; kdo už táhl, svůj text.
var _rodZNotif = (function () { try { return new URLSearchParams(location.search).get('rod') === '1'; } catch (e) { return false; } })();
function _rodZUpozorneni(ma) {
  if (!_rodZNotif) return;
  _rodZNotif = false;
  try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  if (!ma) { rodOtevri(); return; }
  showAppTab('runeday');
}
