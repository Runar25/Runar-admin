// runar-svicka.js — JEDINÝ přehrávač appky: světlo na zlatém proužku. Čtení a výklad, runa dne, Kolekce, deník, návod.
//
// Kde stojí (owner 2026-12-31, T-55 a T-56, náhled docs/nahledy/2026-12-31-nota-pruh-z-listy.html): pod runou je MÍSTO HLASU — zlatá čára, nota
// a slova, k čemu je (svickaMisto). Zůstává na místě pořád (owner „mizejici notu nechat kde je“). Ťuknutím se zpod horní lišty vysune PRUH
// s přehrávačem: nota (pauza), čára, zbývající čas, úplně vpravo křížek; po dohrání se zasune sám. Zvuk i čára žijí v pruhu od startu
// appky (svickaPruhPostav), na obrazovkách jsou jen místa. Jen panel návodu má vlastní křížek a krátký text: přehrávač stojí v něm.
//
// Proč (owner 2026-12-31 „svetlo 1. jako hlas … oistatni v zaloze“ a „ano, SEE THE REFLECTION a světlo i do dnešní appky“; zadání
// docs/nahledy/2026-12-30-prouzek-a-hladina/README.md): v klidu stojí nota uprostřed zlaté čáry; když Rúnar mluví, nota přejede vlevo, po čáře
// jde světlo a za ním zůstává rozsvícená. Vedle textu nic nestojí, takže text má celou šířku a osu runy. Do té doby (2026-10-29 až 2026-12-30)
// svíčka, vodorovná s časem a svislá v okraji textu: je v záloze, celá v gitu: `git show 87594fd:v2/runar-svicka.js` a runar-reader.css tamtéž.
// Jména svicka* zůstala, volá je celá appka i kontroly.
//
// Co platí dál: čára je zároveň posuvník (ťuknutí a tažení přesune hlas, owner 2026-10-29), zvuk řídí <audio> a přehrávač čte jeho události
// (sedí i při autoplay v deníku a cizím pause()), hraje vždy jen jeden, přepnutí záložky hlas ztiší, na zamčené obrazovce je jméno a tažená runa.
// Hlas začne hned při ťuknutí (svíčka se napřed až 1,4 s vytahovala a zapalovala).
//
// API:
//   svickaMisto(prefix)                        → markup místa hlasu (tlačítko <prefix>-misto); ťuknutí = svickaTuk
//   svickaHtml(prefix, src, {slova})           → markup přehrávače: <audio id="<prefix>-a"> a .svp (čára <prefix>-sv, nota <prefix>-pb, čas <prefix>-cas)
//   svickaNapoj(prefix)                        → oživí přehrávač s tím prefixem (po vložení markupu do stránky)
//   svickaPrepni(prefix) · svickaStop(prefix)
//   svickaTvor(prefix) · svickaHotovo(prefix)   čekání na hlas: nota dýchá rychleji a tlumeně; hotovo = zvuk dorazil (src nastavený) a začne hrát,
//                                              pokud člověk pruh nezavřel, je na téže obrazovce a nehraje nic jiného
//   svickaZaznelo(prefix)                      hlas podruhé nejde (neuložené čtení): místo to řekne a neťuká
//   svickaZtis(prefix)                         tiché zastavení (zavřený panel návodu, jiná záložka)
// Stavy (.svp): klid · tvori (čeká na hlas) · jede · jede + stoji (pauza, světlo zůstane na místě).

var _SVICKY = {};   // prefix → instance; hraje nejvýš jedna
// Místa s pruhem: čím se hlas získá, když ho ještě nemáme, a co je u noty napsané
var SVICKA_MISTA = {
  cap:  { slova: 'voice_btn',       vyrob: function () { return generateVoice(); } },      // čtení a výklady
  rdv:  { slova: 'voice_btn',       vyrob: function () { return _rodHlas(); } },           // runa dne
  coll: { slova: 'voice_btn',       vyrob: function () { return poslechKolekce(); } },     // Kolekce
  jv:   { slova: 'jcard_voice_btn', vyrob: function () { return playReadingVoice(); } },   // deník
};
var _SVICKA_NOTA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.6l10.5-2v12.2M9 9.1l10.5-2"/><circle cx="6.4" cy="18" r="2.6"/><circle cx="16.9" cy="15.8" r="2.6"/>'
  + '<path class="ob" pathLength="100" d="M9 18a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0V5.6l10.5-2V15.8a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0"/></svg>';   // .ob = světlo: jedna dráha přes celou notu, tři zvlášť by blikaly

function _svickaEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function _svickaCas(s) { s = Math.max(0, Math.floor(isFinite(s) ? s : 0)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
// Obraz na zamčené obrazovce (owner 2026-10-30 „6. ok“; „u výkladu více run mohou být všechny runy“): tažené runy naší kresbou
// (runeSvg, kámen, §5) místo ikony appky — jedna runa přes celý obraz, výklad všechny v řadách (3 run v řadě, Kříž 3+2, Yggdrasil 3×3).
// Kresba se jednou za sestavu run vykreslí do PNG 512 px na pozadí appky; než je hotová, ikona. Rituál a návod runu nemají → ikona.
// Na skutečném zamčeném iPhonu / Androidu neověřeno — kontrola vidí jen, co appka prohlížeči předala.
var _SVICKA_OBRAZY = {};
function _svickaObrazRuny(runy, hotovo) {
  runy = (Array.isArray(runy) ? runy : [runy]).filter(function (r) { return r && (r.svg || r.n); });
  if (!runy.length || typeof runeSvg !== 'function') return null;
  var k = runy.map(function (r) { return r.svg || r.n; }).join('|');
  if (_SVICKA_OBRAZY[k]) return _SVICKA_OBRAZY[k];
  if (_SVICKA_OBRAZY[k] === false) return null;   // kresba se právě skládá
  var svgy = runy.map(function (r) { return runeSvg(r, { frame: true }); });
  if (svgy.some(function (s) { return s.indexOf('<svg') !== 0; })) return null;   // runa bez kresby (záložní glyf) → ikona
  _SVICKA_OBRAZY[k] = false;
  var n = runy.length, sl = n <= 3 ? n : Math.ceil(Math.sqrt(n)), ra = Math.ceil(n / sl);
  var bunka = Math.min(400, 460 / Math.max(sl, ra)), obrazy = [], nacteno = 0;
  function sloz() {
    try {
      var c = document.createElement('canvas'); c.width = c.height = 512;
      var x = c.getContext('2d');
      x.fillStyle = getComputedStyle(document.body).backgroundColor || 'black'; x.fillRect(0, 0, 512, 512);
      var y0 = (512 - ra * bunka) / 2;
      for (var i = 0; i < n; i++) {
        var radek = Math.floor(i / sl), vRadku = Math.min(sl, n - radek * sl), x0 = (512 - vRadku * bunka) / 2;
        x.drawImage(obrazy[i], x0 + (i % sl) * bunka, y0 + radek * bunka, bunka, bunka);
      }
      _SVICKA_OBRAZY[k] = c.toDataURL('image/png'); hotovo();
    } catch (e) { delete _SVICKA_OBRAZY[k]; }
  }
  svgy.forEach(function (svg, i) {
    var img = new Image();
    img.onload = function () { if (++nacteno === n) sloz(); };
    img.onerror = function () { delete _SVICKA_OBRAZY[k]; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg width="400" height="400" ' + (svg.indexOf('xmlns=') < 0 ? 'xmlns="http://www.w3.org/2000/svg" ' : '')));
    obrazy[i] = img;
  });
  return null;
}

// Nota všude stejně (owner 2027-01-01, W-52 „ano, nota ať všude dýchá a jeste ji svetlo obteka, v klidu stojí“, hlášení c2eccded): ťuknutí při
// zapnutí i vypnutí = stáhne se, zvětší, rozsvítí a světlo ji jednou obteče; za hlasu dýchá a světlo jde dokola; při čekání rychleji a tlumeně.
// Nota pod runou i v pruhu naráz, ať dýchají spolu. Jen kresba, ne celý řádek (to vytkl 2026-10-20). Pohyb je v CSS (.blik, aria-pressed, .tvori);
// třída po chvíli zmizí, jinak by nota blikla i při návratu na záložku.
function _notaBlikni(prefix) {
  var noty = [prefix + '-misto', prefix + '-pb'].map(function (id) { var e = document.getElementById(id); return e && e.querySelector('svg'); }).filter(Boolean);
  noty.forEach(function (n) { clearTimeout(n._blik); n.classList.remove('blik'); n.getBoundingClientRect(); });
  noty.forEach(function (n) { n.classList.add('blik'); n._blik = setTimeout(function () { n.classList.remove('blik'); }, 850); });
}

function svickaHtml(prefix, src, o) {
  // bez src žádný atribut: src="" by prohlížeč načítal stránku jako zvuk
  return '<audio id="' + prefix + '-a"' + (src ? ' src="' + _svickaEsc(src) + '"' : '') + ' preload="metadata"></audio>'
    + '<div class="svp" id="' + prefix + '-svp"><div class="svp-rada"><div class="svp-cara" id="' + prefix + '-sv" role="slider" tabindex="0" aria-label="' + _svickaEsc(t('player_seek'))
    + '" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0" aria-valuetext="0:00"><span class="svp-stopa"></span></div>'
    + '<button type="button" class="svp-nota" id="' + prefix + '-pb" aria-pressed="false" aria-label="' + _svickaEsc(t('player_listen')) + '" title="' + _svickaEsc(t('helper_player')) + '">' + _SVICKA_NOTA + '</button>'
    + '<span class="svp-cas" id="' + prefix + '-cas" aria-hidden="true"></span></div></div>'
    + (o && o.slova ? '<div class="nota-slova svp-slova" data-slova="' + o.slova + '" onclick="document.getElementById(\'' + prefix + '-pb\').click()">' + _svickaEsc(t(o.slova)) + '</div>' : '');
}

function svickaNapoj(prefix) {
  var a = document.getElementById(prefix + '-a'), cara = document.getElementById(prefix + '-sv'), nota = document.getElementById(prefix + '-pb'), box = document.getElementById(prefix + '-svp');
  if (!a || !cara || !nota || !box) return null;
  if (_SVICKY[prefix]) _SVICKY[prefix].zrus();
  var stopa = cara.firstElementChild;
  var S = { p: 0, stav: 'klid', tah: false, bezi: false, casovac: null, nazev: '', runa: null, zavreno: false, zaznelo: false };
  var vPruhu = !!box.closest('.nota-pruh'), cas = document.getElementById(prefix + '-cas');

  // Zamčená obrazovka / notifikace (owner 2026-10-29 „zamčený ok“: dřív tam nebyl název ani pauza). Název dává volající (svickaNazev —
  // jméno runy, výkladu, nadpis rituálu; text i funkce, ať se vezme v chvíli přehrání). Ovládání patří přehrávači, který hrál naposled.
  function zamcena() {
    if (!('mediaSession' in navigator)) return;
    var ms = navigator.mediaSession, n = typeof S.nazev === 'function' ? S.nazev() : S.nazev;
    var runa = typeof S.runa === 'function' ? S.runa() : S.runa;
    var obr = runa ? _svickaObrazRuny(runa, function () { if (!a.paused) zamcena(); }) : null;   // kresba hotová → obraz vyměnit, hraje-li dál
    try {
      if (window.MediaMetadata) ms.metadata = new MediaMetadata({ title: n || 'Rúnar', artist: n ? 'Rúnar' : '',
        artwork: [{ src: obr || 'icons/runar-ikona-512.png', sizes: '512x512', type: 'image/png' }] });
      ms.setActionHandler('play', function () { if (a.paused) hraj(); });
      ms.setActionHandler('pause', function () { if (!a.paused) a.pause(); });
      ms.setActionHandler('seekto', function (d) { if (delka()) posun(d.seekTime / delka()); });
      ms.setActionHandler('seekbackward', function (d) { if (delka()) posun((a.currentTime - (d.seekOffset || 10)) / delka()); });
      ms.setActionHandler('seekforward', function (d) { if (delka()) posun((a.currentTime + (d.seekOffset || 10)) / delka()); });
    } catch (x) {}
  }
  function zamcenaPoloha() {
    try { if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && delka())
      navigator.mediaSession.setPositionState({ duration: delka(), position: Math.min(a.currentTime, delka()), playbackRate: a.playbackRate || 1 }); } catch (x) {}
  }
  function zamcenaStav(hraje) { try { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = hraje ? 'playing' : 'paused'; } catch (x) {} }

  function delka() { return isFinite(a.duration) && a.duration > 0 ? a.duration : 0; }
  function kresli() {
    var dl = delka(), c = S.p * dl;
    stopa.style.setProperty('--p', S.p.toFixed(4));
    cara.setAttribute('aria-valuenow', Math.round(c)); cara.setAttribute('aria-valuemax', Math.round(dl));
    cara.setAttribute('aria-valuetext', _svickaCas(c) + ' / ' + _svickaCas(dl));
    var zb = dl ? _svickaCas(Math.ceil(dl - c)) : '';   // jen kolik zbývá (owner 2026-12-31, T-53)
    if (cas && cas.textContent !== zb) cas.textContent = zb;
  }
  function stav(s) {
    clearTimeout(S.casovac); S.stav = s;
    box.classList.toggle('jede', s === 'jede' || s === 'stoji'); box.classList.toggle('stoji', s === 'stoji');
    box.classList.toggle('tvori', s === 'tvori'); box.classList.remove('hotov');
    nota.setAttribute('aria-pressed', String(s === 'jede'));
    if (s === 'jede' && !S.bezi) { S.bezi = true; requestAnimationFrame(krok); }
    if (s === 'klid' || s === 'tvori') S.p = 0;
    kresli(); drzi();
    if (vPruhu) { if (s !== 'klid') _pruhVezmi(prefix); _pruhSrovnej(); svickaMistoKresli(prefix); }
  }
  function krok() {
    if (S.stav !== 'jede') { S.bezi = false; return; }
    if (!S.tah && delka()) { S.p = Math.min(1, a.currentTime / delka()); kresli(); }
    requestAnimationFrame(krok);
  }
  // Podklad v panelu návodu jen, dokud je čára přilepená nahoře a text pod ní projíždí (stejně jako tvar výkladu, .vt-drzi)
  function drzi() {
    var rodic = box.closest('.navod-text');
    if (rodic) box.classList.toggle('drzi', (S.stav === 'jede' || S.stav === 'stoji') && rodic.scrollTop > 2);
  }
  // Čekání na hlas (owner 2026-10-29 „při všech čekáních na model by mělo jít vidět, že se něco děje“): nota dýchá, protože appka
  // neví, kolik zbývá (server pošle hlas až celý). Po příchodu začne hrát sám. Kdo mezitím pruh zavřel nebo odešel, pustí si ho notou.
  function hotovo() {
    var m = document.getElementById(prefix + '-misto'), jiny = false;
    for (var k in _SVICKY) if (k !== prefix && !_SVICKY[k].a.paused) jiny = true;
    if (S.zavreno || jiny || !m || !m.getClientRects().length || (typeof navodOtevreny === 'function' && navodOtevreny())) stav('klid'); else hraj();
  }
  function blikni() { box.classList.add('hotov'); S.casovac = setTimeout(function () { box.classList.remove('hotov'); }, 1700); }
  function ztisOstatni() { for (var k in _SVICKY) { var o = _SVICKY[k]; if (o !== api) o.ztis(); } }
  function hraj() {
    if (!a.getAttribute('src')) return;
    if (a.error) a.load();   // minule nedorazila: zkusit znovu, prohlížeč si chybu jinak pamatuje i po návratu signálu
    S.zavreno = false; ztisOstatni(); stav('jede');
    // prohlížeč přehrání odmítl (bez gesta, chyba zvuku) → zpátky do klidu
    var pr = a.play(); if (pr && pr.catch) pr.catch(function () {
      if (a.error && a.getAttribute('src') && typeof showToast === 'function') showToast(_voiceErrMsg(null, 0));   // nahrávka nedorazila (2026-12-30: do té doby bez slova)
      if (a.error && !a.paused) a.pause();   // Safari a Firefox po chybě dál tvrdí, že zvuk hraje (viz naChybu)
      // iPhone nepustí hlas, který dorazil až po ťuknutí: pruh zůstane venku a nota dvakrát blikne, že čeká na další
      if (a.paused && S.stav === 'jede') { stav(a.currentTime || (vPruhu && !a.error) ? 'stoji' : 'klid'); if (!a.error) blikni(); }
    });
  }
  function posun(nq) {   // posun na místo čáry: zvuk i světlo tam
    var dl = delka(); if (!dl) return;
    nq = Math.max(0, Math.min(1, nq));
    if (S.stav === 'klid') stav('stoji');   // šipkami z klidu: světlo ukáže, odkud se začne
    S.p = nq; a.currentTime = Math.min(nq * dl, Math.max(0, dl - 0.05));
    kresli();
  }
  function qZBodu(e) { var r = stopa.getBoundingClientRect(); return (e.clientX - r.left) / r.width; }

  function naPlay() { if (a.paused) return; S.zavreno = false; ztisOstatni(); zamcena(); zamcenaStav(true); zamcenaPoloha(); if (S.stav !== 'jede') stav('jede'); }   // i spuštění zvenku (zamčená obrazovka)
  function naPause() { zamcenaStav(false); if (!a.ended && S.stav === 'jede' && a.paused) stav('stoji'); }
  function naCas() { if (!S.tah && S.stav === 'stoji' && delka()) { S.p = Math.min(1, a.currentTime / delka()); kresli(); } }
  function naPrazdno() { if (S.stav !== 'tvori' && a.paused && !box.classList.contains('hotov')) stav('klid'); }   // nový zvuk při čekání
  // Nahrávka nedorazila: Safari a Firefox na rozdíl od Chromu nechají přehrávač „hrát“ potichu (2027-01-02, změřeno v obou).
  // Nota pak svítila jako hrající a první ťuknutí po návratu signálu jen zastavilo ticho.
  function naChybu() {
    if (!a.error || a.paused || !a.getAttribute('src')) return;
    var uprostred = a.currentTime > 0; a.pause();
    if (S.stav === 'jede') stav('klid');
    if (uprostred && typeof showToast === 'function') showToast(_voiceErrMsg(null, 0));   // chybu na začátku řekne hraj()
  }
  function naKonec() { stav('klid'); a.currentTime = 0; }
  function naNotu() { if (!a.paused) a.pause(); else hraj(); }
  var ztlaceno = false;
  function naDolu(e) {
    ztlaceno = S.stav === 'klid';   // v klidu je nota uprostřed čáry a ťuknutí kamkoli na ni pustí hlas
    if (ztlaceno || !delka() || S.stav === 'tvori') return;
    S.tah = true; try { cara.setPointerCapture(e.pointerId); } catch (x) {} posun(qZBodu(e)); e.preventDefault(); }
  function naTuk() { if (ztlaceno && S.stav === 'klid') { _notaBlikni(prefix); hraj(); } ztlaceno = false; }
  function naTah(e) { if (S.tah) posun(qZBodu(e)); }
  function naNahoru() { S.tah = false; }
  function naKlavesu(e) {
    var dl = delka(); if (!dl) return;
    var krokS = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: dl / 10, PageDown: -dl / 10 }[e.key];
    if (krokS !== undefined) posun((a.currentTime + krokS) / dl); else if (e.key === 'Home') posun(0); else if (e.key === 'End') posun(1); else return;
    e.preventDefault();
  }
  var udalosti = [[a, 'play', naPlay], [a, 'pause', naPause], [a, 'timeupdate', naCas], [a, 'seeked', naCas], [a, 'seeked', zamcenaPoloha], [a, 'loadedmetadata', kresli],
    [a, 'durationchange', kresli], [a, 'emptied', naPrazdno], [a, 'error', naChybu], [a, 'ended', naKonec], [nota, 'click', function () { _notaBlikni(prefix); naNotu(); }], [cara, 'pointerdown', naDolu], [cara, 'click', naTuk],
    [cara, 'pointermove', naTah], [cara, 'pointerup', naNahoru], [cara, 'pointercancel', naNahoru], [cara, 'keydown', naKlavesu]];
  udalosti.forEach(function (u) { u[0].addEventListener(u[1], u[2]); });
  window.addEventListener('scroll', drzi, { passive: true, capture: true });

  var api = {
    a: a,
    prepni: naNotu,
    nazev: function (n, runa) { S.nazev = n || ''; S.runa = runa || null; },
    reset: function () { S.zavreno = S.zaznelo = false; stav('klid'); },
    tvor: function () { S.zavreno = S.zaznelo = false; stav('tvori'); },
    hotovo: hotovo,
    zaznelo: function () { stav('klid'); S.zaznelo = true; svickaMistoKresli(prefix); },
    ukaz: function () { S.zavreno = false; _pruhVezmi(prefix); _pruhSrovnej(); },
    // křížek: hlas skončí. Vyžádaný hlas se dál tvoří (je zaplacený), jen sám nezačne hrát.
    zavri: function () { S.zavreno = true; if (S.stav === 'tvori') { _pruhSrovnej(); return; } stav('klid'); a.pause(); if (a.currentTime) a.currentTime = 0; },
    ztis: function () { if (!a.paused) a.pause(); },
    zrus: function () { clearTimeout(S.casovac); if (S.stav === 'jede') S.stav = 'klid'; udalosti.forEach(function (u) { u[0].removeEventListener(u[1], u[2]); });
      window.removeEventListener('scroll', drzi, { capture: true }); if (_SVICKY[prefix] === api) delete _SVICKY[prefix]; },
    _stav: function () { return { p: S.p, stav: S.stav, zavreno: S.zavreno, zaznelo: S.zaznelo }; }
  };
  _SVICKY[prefix] = api;
  kresli();
  return api;
}

// ─── MÍSTO HLASU pod runou ───────────────────────────────
function svickaMisto(prefix) {
  return '<button type="button" class="nota-misto" id="' + prefix + '-misto" aria-pressed="false" onclick="svickaTuk(\'' + prefix + '\')"><span class="nota-cara">' + _SVICKA_NOTA + '</span>'
    + '<span class="nota-slova">' + _svickaEsc(t(SVICKA_MISTA[prefix].slova)) + '</span></button>';
}
// Ťuknutí na notu u textu: hlas máme → hrát / pauza; tvoří se → jen znovu ukázat pruh (podruhé se nežádá); nemáme → získat ho.
function svickaTuk(prefix) {
  var s = _SVICKY[prefix]; if (!s) return;
  _notaBlikni(prefix);
  if (s._stav().stav === 'tvori') s.ukaz(); else if (s.a.getAttribute('src')) s.prepni(); else SVICKA_MISTA[prefix].vyrob();
}
// Čára se nemění; slova při čekání řeknou, na co se čeká, a nota dýchá podle stavu. Místo se může překreslit (deník), proto se hledá podle ID.
function svickaMistoKresli(prefix) {
  var m = document.getElementById(prefix + '-misto'), s = _SVICKY[prefix]; if (!m || !s) return;
  var st = s._stav(), sl = m.querySelector('.nota-slova'), text = t(st.zaznelo ? 'voice_btn_done' : st.stav === 'tvori' ? 'voice_btn_loading' : SVICKA_MISTA[prefix].slova);
  if (sl.textContent !== text) sl.textContent = text;
  m.classList.toggle('tvori', st.stav === 'tvori');
  if (m.getAttribute('aria-pressed') !== String(st.stav === 'jede')) m.setAttribute('aria-pressed', String(st.stav === 'jede'));
  if (m.disabled !== !!st.zaznelo) m.disabled = !!st.zaznelo;
}

// ─── PRUH Z LIŠTY ────────────────────────────────────────
var PRUH_VYSKA = 48;   // = .nota-pruh-in v runar-reader.css
var _pruh = { p: '', ven: false, uklid: null };
function pruhVyska() { return _pruh.ven ? PRUH_VYSKA : 0; }   // součást _podListou() (runar-pohyb.js)
function svickaPruhPostav() {   // jednou při startu; zvuk pak nikdo nepřekresluje, takže neutichne s obrazovkou
  var h = document.getElementById('nota-pruh-hraci'); if (!h) return;
  h.innerHTML = Object.keys(SVICKA_MISTA).map(function (p) { return svickaHtml(p, ''); }).join('');
  Object.keys(SVICKA_MISTA).forEach(svickaNapoj);
}
function _pruhVezmi(prefix) {
  if (_pruh.p === prefix) return;
  _pruh.p = prefix;
  document.querySelectorAll('.nota-pruh .svp').forEach(function (e) { e.classList.toggle('aktiv', e.id === prefix + '-svp'); });
}
// Pruh je venku, dokud hlas hraje, stojí nebo se tvoří, člověk ho nezavřel a místo hlasu je na obrazovce (jiná záložka = schovaný, po návratu
// zase tam, kde hlas stál). Volá ho každá změna stavu, showAppTab a hlídač obrazovky v runar-pohyb.js.
// Obsah stránky se pod pruhem posune, jen když je nota u textu vidět; kdo čte níž, tomu řádek neuskočí (stránka se odroluje o totéž).
function _pruhSrovnej() {
  var l = document.querySelector('.topbar'), s = _SVICKY[_pruh.p]; if (!l || !s) return;
  var m = document.getElementById(_pruh.p + '-misto'), videt = !!m && m.getClientRects().length > 0, st = s._stav();
  svickaMistoKresli(_pruh.p);
  var ven = videt && !st.zavreno && st.stav !== 'klid'; if (ven === _pruh.ven) return;
  var k = document.documentElement, y = window.scrollY, el = document.getElementById('nota-pruh');
  var plynule = videt && (ven ? m.getBoundingClientRect().bottom > _podListou() : y < PRUH_VYSKA);
  if (!ven && videt && el.contains(document.activeElement)) m.focus({ preventScroll: true });
  _pruh.ven = ven;
  k.style.overflowAnchor = 'none'; k.classList.toggle('pruh-plynule', plynule); l.classList.toggle('nota-ven', ven);
  k.style.setProperty('--pruh', pruhVyska() + 'px'); _navVyska();
  if (videt && !plynule) window.scrollTo(0, Math.max(0, y + (ven ? PRUH_VYSKA : -PRUH_VYSKA)));
  clearTimeout(_pruh.uklid); _pruh.uklid = setTimeout(function () { k.style.overflowAnchor = ''; k.classList.remove('pruh-plynule'); }, 420);
}
function pruhZavri() { var s = _SVICKY[_pruh.p]; if (s) s.zavri(); }

function svickaPopisky() {   // aria popisky v jazyce appky (volá updateUIText — statický překlad, §14)
  for (var k in _SVICKY) {
    var n = document.getElementById(k + '-pb'), v = document.getElementById(k + '-sv');
    if (n) { n.setAttribute('aria-label', t('player_listen')); n.title = t('helper_player'); }
    if (v) v.setAttribute('aria-label', t('player_seek'));
    svickaMistoKresli(k);
  }
  document.querySelectorAll('.svp-slova').forEach(function (e) { e.textContent = t(e.getAttribute('data-slova')); });
  var x = document.getElementById('nota-zavri'); if (x) x.setAttribute('aria-label', t('navod_zavrit'));
}
function svickaPrepni(prefix) { var s = _SVICKY[prefix]; if (s) s.prepni(); }
function svickaNazev(prefix, nazev, runa) { var s = _SVICKY[prefix]; if (s) s.nazev(nazev, runa); }   // název (a runa) na zamčené obrazovce — text/objekt nebo funkce
// Přepnutí záložky zastaví hlas (owner 2026-10-29 „má se zastavit“): přehrávač mizí z očí, hlas by mluvil dál bez ovládání.
function svickaZtisVse() { for (var k in _SVICKY) svickaZtis(k); }
function svickaZtis(prefix) { var s = _SVICKY[prefix]; if (s) s.ztis(); }
function svickaTvor(prefix) { var s = _SVICKY[prefix]; if (s) s.tvor(); }
function svickaHotovo(prefix) { var s = _SVICKY[prefix]; if (s) s.hotovo(); }   // hlas dorazil (src nastavený)
function svickaZaznelo(prefix) { var s = _SVICKY[prefix]; if (s) s.zaznelo(); }
function svickaStop(prefix) {   // zastavit a vyprázdnit (nové čtení, jiný jazyk); removeAttribute + load(), ne src='' (viz svickaHtml)
  var a = document.getElementById(prefix + '-a'), s = _SVICKY[prefix];
  if (s && a && !a.paused) s.ztis();
  var src = a ? a.getAttribute('src') || '' : '';
  if (a) { a.removeAttribute('src'); a.load(); }
  if (src.indexOf('blob:') === 0) URL.revokeObjectURL(src);   // jinak každý přehraný hlas drží paměť do obnovení stránky
  if (s) s.reset();
}
