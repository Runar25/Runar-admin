// Význam runy po ťuknutí na kámen: jedna scéna na všech místech, kde je runa tématem (čtení, výklad, životní runa, runa dne, otevřený záznam
// deníku). Kámen vystoupí a jeho slova stojí vedle něj; nic nezakryjí, text pod nimi se posune. Zavře ho druhé ťuknutí, ‹ BACK a zpět telefonu.
// Do 2026-12-30 měl týž význam tři podoby (okno, řádek pod jménem, řádek pod tvarem) a nápovědu jen u čtení jedné runy (owner: „at to mame
// vsude stejne“, DECISIONS 2026-12-30 (5)). Za hlasu výkladu ťuknutí posune hlas, význam se neotvírá.
// Kámen je tlačítko .rlbl-glyph s data-rune (jméno) a data-kw (významy), staví ho runaKamenHtml v runar-utils.js. Classic script.
//
// Meaning-tap (2026-09-14, KUKY 2026-09-13): kámen s data-lore="<id prvku se čtením>" má slova jako tlačítka: ťuknutí rozsvítí místo ve čtení.
// Dnes jen životní runa (runar-tree.js).
(function () {
  // ── Meaning-tap ───────────────────────────────────────────────────────────
  var _hl = null; // { el, html } — puvodni obsah prvku pred zvyraznenim

  // Kandidatni tvary hledani, od nejpresnejsiho: cela fraze → fraze s oriznutym koncem
  // (islandske ohybani: kyrrstaða → kyrrstöðu) → jednotliva plnovyznamova slova, delsi
  // napred, tez s orezy (ze „skýrleiki í kulda" se hleda skýrleiki, ne predlozka).
  // Orez max o 3 znaky a kmen aspon 3 znaky, aby se nechytalo kdeco.
  var _STOP = { and: 1, the: 1, of: 1, to: 1, through: 1, og: 1, 'i': 1, 'ad': 1, 'an': 1, 'a': 1 };
  // Skladani ZNAK ZA ZNAK (1:1, delka se nemeni → indexy zvyrazneni sedi na puvodni text).
  // Duvod: islandske ohybani meni i souhlasky — bíða → rozkaz „bíddu" (ð→dd), podst. „bið"
  // (dlouhe í → kratke i). Bez slozeni je klic „að bíða" v textu nenajitelny (✗ v ㉣ 2026-09-14).
  var _FOLDMAP = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ý': 'y', 'ð': 'd', 'þ': 't', 'ö': 'o', 'æ': 'e' };
  function _fold1(str) {
    var r = '';
    for (var i = 0; i < str.length; i++) { var ch = str[i]; r += _FOLDMAP[ch] || ch; }
    return r;
  }
  function _kwStems(phrase) {
    var p = _fold1(String(phrase || '').trim().toLowerCase());
    if (!p) return [];
    var out = [], seen = {};
    function pridej(s) { if (s && s.length >= 3 && !seen[s]) { seen[s] = 1; out.push(s); } }
    function sOrezy(s) { pridej(s); for (var c = 1; c <= 3 && s.length - c >= 3; c++) pridej(s.slice(0, s.length - c)); }
    sOrezy(p);
    var slova = p.split(/\s+/).filter(function (w) { return !_STOP[w] && w.length >= 3; });
    slova.sort(function (a, b) { return b.length - a.length; });
    slova.forEach(sOrezy);
    return out;
  }
  // Prvni tvar, ktery v textu je → { stem }. null = vyznam v textu nestoji (stara cteni
  // vznikla pred pozadavkem na viditelna klicova slova) — pak se nezvyrazni nic.
  function _kwFindIn(text, phrase) {
    var low = _fold1(String(text || '').toLowerCase());
    var stems = _kwStems(phrase);
    for (var i = 0; i < stems.length; i++) if (low.indexOf(stems[i]) !== -1) return { stem: stems[i] };
    return null;
  }

  // Nalezeny kmen roztahni na cele slovo („bíd" → „bíddu") — zvyraznuje se slovo, ne kmen.
  function _kwExpand(txt, od, kon) {
    var pis = function (ch) { return !!ch && /[\p{L}]/u.test(ch); };
    while (od > 0 && pis(txt[od - 1])) od--;
    while (kon < txt.length && pis(txt[kon])) kon++;
    return [od, kon];
  }

  // Hranice VETY kolem nalezeneho slova: od posledniho [.!?…] pred nim (bez uvodnich mezer)
  // po prvni [.!?…] za nim vcetne. KUKY 2026-09-14: „ma se oznacit to, co reprezentuje ten
  // vyznam ve vete… veta, souveti nebo cast vety" — uzivatel ma videt, KTERA veta vyznam nese.
  function _kwSentence(txt, od, kon) {
    var stopka = /[.!?…]/;
    var zac = 0;
    for (var i = od - 1; i >= 0; i--) if (stopka.test(txt[i])) { zac = i + 1; break; }
    while (zac < od && /\s/.test(txt[zac])) zac++;
    var end = txt.length;
    for (var j = kon; j < txt.length; j++) if (stopka.test(txt[j])) { end = j + 1; break; }
    return [zac, end];
  }

  // Ciste rozlozeni: pro dany kmen vrati vety [{s,e,slova:[[s,e],…]}] — bez DOM, takze ho
  // kontrola ㉣ protlaci primo (mutace „veta = jen slovo" 2026-09-14 prosla, kdyz test miril
  // jen na _kwSentence a ne na tohle slozeni; §19.3).
  function _kwMarkup(txt, stem) {
    var low = _fold1(txt.toLowerCase());
    var slova = [], od = 0, na;
    while ((na = low.indexOf(stem, od)) !== -1) {
      var ex = _kwExpand(txt, na, na + stem.length);
      slova.push(ex);
      od = ex[1];
    }
    var vety = [];
    slova.forEach(function (w) {
      var v = _kwSentence(txt, w[0], w[1]);
      if (vety.length && v[0] <= vety[vety.length - 1].e) {
        vety[vety.length - 1].e = Math.max(vety[vety.length - 1].e, v[1]);
      } else vety.push({ s: v[0], e: v[1] });
    });
    vety.forEach(function (v) { v.slova = slova.filter(function (w) { return w[0] >= v.s && w[1] <= v.e; }); });
    return vety;
  }

  function clearKwHl() {
    // Obnovit jen kdyz zvyrazneni v prvku OPRAVDU je — jinak by stary snapshot prepsal text,
    // ktery mezitim prekreslilo neco jineho (prepnuti jazyka, nove cteni).
    if (_hl && _hl.el && _hl.el.querySelector && _hl.el.querySelector('.kw-hl')) _hl.el.innerHTML = _hl.html;
    _hl = null;
  }
  function applyKwHl(chip) {
    clearKwHl();
    var el = document.getElementById(chip.getAttribute('data-lore') || '');
    if (!el) return;
    var found = _kwFindIn(String(el.textContent || ''), chip.textContent);
    if (!found) return;
    _hl = { el: el, html: el.innerHTML };
    var stem = found.stem;
    // Jen textove uzly prvni urovne — text cteni je „text + <br>", nic hlubsiho tam neni.
    // Zvyraznuje se VETA (kw-hl-sent), nalezene slovo v ni silneji (kw-hl).
    Array.prototype.slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return;
      var txt = n.nodeValue, low = _fold1(txt.toLowerCase());
      if (low.indexOf(stem) === -1) return;
      var vety = _kwMarkup(txt, stem);
      if (!vety.length) return;
      var frag = document.createDocumentFragment(), poz = 0;
      vety.forEach(function (v) {
        frag.appendChild(document.createTextNode(txt.slice(poz, v.s)));
        var sent = document.createElement('span');
        sent.className = 'kw-hl-sent';
        var p2 = v.s;
        v.slova.forEach(function (w) {
          sent.appendChild(document.createTextNode(txt.slice(p2, w[0])));
          var sp = document.createElement('span');
          sp.className = 'kw-hl';
          sp.textContent = txt.slice(w[0], w[1]);
          sent.appendChild(sp);
          p2 = w[1];
        });
        sent.appendChild(document.createTextNode(txt.slice(p2, v.e)));
        frag.appendChild(sent);
        poz = v.e;
      });
      frag.appendChild(document.createTextNode(txt.slice(poz)));
      el.replaceChild(frag, n);
    });
  }

  // Fáze B1: gild the tapped rune's text segment (gold-only, others unchanged).
  function clearSeg() {
    document.querySelectorAll('.rseg.on').forEach(function (s) { s.classList.remove('on'); });
    document.querySelectorAll('.rlbl-glyph.seg-active').forEach(function (x) { x.classList.remove('seg-active'); });
  }
  function toggleSeg(g) {
    var idx = g.getAttribute('data-seg');
    if (idx === null) return;
    // jen části, které jsou vidět: ve stránce zůstávají i skrytá starší čtení a jejich svit by první ťuknutí v novém čtení obrátil (2026-12-30)
    var casti = [].filter.call(document.querySelectorAll('.rseg[data-seg="' + idx + '"]'), function (s) { return s.getClientRects().length; });
    var alreadyOn = casti.some(function (s) { return s.classList.contains('on'); });
    clearSeg();
    if (!alreadyOn) {
      casti.forEach(function (s) { s.classList.add('on'); });
      g.classList.add('seg-active');
    }
  }

  // ── SCÉNA VÝZNAMU (.vyz, staví ji vyzHtml v runar-utils.js) ────────────────
  // Kameny zůstávají ve svém rozmístění; ťuknutý se z něj jen posune a zvětší, ostatní ustoupí a slova stojí vedle něj. Kámen a slova jsou jedna
  // skupina na střed. Rozměry vybral owner na náhledu docs/nahledy/2026-12-30-vyznam-runy/stranka.py.
  var KV = 92, KROST = 1.15, MEZ = 18;   // šířka vystouplého kamene, kolikrát smí povyrůst, mezera ke slovům
  var RAD = 1.4, OBSAH = 1.52, OKRAJ = 8;   // řádkování slov; výška písma Literata i s tahy (první a poslední řádek); místo nad a pod kamenem
  var DOBA = 450;   // délka pohybu, stejná jako .vyz v runar-reader.css

  // Slova nejsou nikdy vyšší než kámen (owner 2026-12-30: „nemelo by to pretekat. automaticky zmenit velikost pisma?“): napřed povyroste kámen,
  // teprve pak se zmenší písmo i s řádkováním. Základ písma je „Aa“ (--read-size), proto se čte ze stylu, ne z čísla. pomer = výška : šířka kamene.
  function vejdi(slova, pomer, sirka) {
    slova.style.fontSize = '';
    var f = parseFloat(getComputedStyle(slova).fontSize), radku = slova.children.length, kv = KV, tw = 0;
    var vyska = function (q) { return ((radku - 1) * RAD + OBSAH) * q; };
    for (var i = 0; i < 12; i++) {
      slova.style.fontSize = f.toFixed(2) + 'px';
      tw = Math.ceil(slova.getBoundingClientRect().width);
      kv = Math.max(KV, Math.min(KV * KROST, vyska(f) / pomer, sirka - MEZ - tw));
      var m = Math.min(1, kv * pomer / vyska(f), (sirka - MEZ - kv) / tw);
      if (m > 0.999) break;
      f *= m * 0.998;
    }
    return { kv: kv, tw: tw };
  }

  function rozloz(v, g) {
    var slova = v.querySelector('.vyz-slova'), vice = v.querySelectorAll('.rlbl-glyph').length > 1;
    v.classList.add('vyz-mer');   // měří se klid: bez posunu a bez rozběhnutého pohybu
    var bylo = v.style.height; v.style.height = '';
    var rv = v.getBoundingClientRect(), rg = g.getBoundingClientRect(), klid = v.offsetHeight, pomer = rg.height / rg.width;
    var r = vejdi(slova, pomer, v.clientWidth), vk = r.kv * pomer, ho = Math.max(vice ? klid - 40 : klid, vk + 2 * OKRAJ);
    v.style.height = bylo || klid + 'px'; void v.offsetHeight;
    v.classList.remove('vyz-mer');
    var l = (v.clientWidth - r.kv - MEZ - r.tw) / 2, s = v.style;
    s.setProperty('--tx', (l + r.kv / 2 - (rg.left - rv.left + rg.width / 2)).toFixed(1) + 'px');
    s.setProperty('--ty', (ho / 2 - (rg.top - rv.top + rg.height / 2)).toFixed(1) + 'px');
    s.setProperty('--ts', (r.kv / rg.width).toFixed(4));
    s.setProperty('--sx', (l + r.kv + MEZ).toFixed(1) + 'px');
    s.height = ho.toFixed(0) + 'px';
    return klid;
  }

  function slovaDo(el, kw, lore) {
    var i = 0;
    el.textContent = '';
    kw.split(',').forEach(function (jeden) {
      jeden = jeden.trim();
      if (!jeden) return;
      var b = document.createElement(lore ? 'button' : 'span');
      b.className = 'vyz-slovo';
      if (lore) { b.type = 'button'; b.setAttribute('data-lore', lore); }
      jeden.split(' ').forEach(function (slovo, k) {
        if (k) b.appendChild(document.createTextNode(' '));
        var s = document.createElement('span');
        s.style.setProperty('--i', i++);
        s.textContent = slovo;
        b.appendChild(s);
      });
      el.appendChild(b);
    });
  }

  // Řádek pod výkladem: u jedné runy stojí jméno pod kamenem pořád, ve výkladu ho řekne až ťuknutí (jméno, místo ve výkladu, jak zpátky).
  function podDo(pod, g) {
    pod.textContent = '';
    [['tema-jmeno', g.getAttribute('data-rune')], ['vyz-misto', g.getAttribute('data-misto')], ['note', t('rune_all_hint')]].forEach(function (p) {
      if (!p[1]) return;
      var e = document.createElement('span'); e.className = p[0]; e.textContent = p[1]; pod.appendChild(e);
    });
    pod.style.height = pod.scrollHeight + 'px';
  }

  function otevrena() {
    var v = document.querySelector('.vyz-ote');
    return v && v.getClientRects().length ? v : null;
  }
  function otevri(g) {
    var v = g.closest('.vyz'), kw = g.getAttribute('data-kw');
    if (!v || !kw) return false;
    zavri();
    clearTimeout(v._uklid);
    v.querySelectorAll('.vyz-on').forEach(function (x) { x.classList.remove('vyz-on'); });
    slovaDo(v.querySelector('.vyz-slova'), kw, g.getAttribute('data-lore'));
    v._klid = rozloz(v, g);
    g.classList.add('vyz-on'); g.setAttribute('aria-expanded', 'true');
    v.classList.add('vyz-ote');
    var pod = v.nextElementSibling;
    if (pod && pod.classList.contains('vyz-pod')) { pod.style.height = pod.offsetHeight + 'px'; void pod.offsetHeight; podDo(pod, g); }
    return true;
  }
  function zavri() {
    document.querySelectorAll('.vyz-ote').forEach(function (v) {
      var pod = v.nextElementSibling;
      if (!pod || !pod.classList.contains('vyz-pod')) pod = null;
      v.classList.remove('vyz-ote');
      v.querySelectorAll('.rlbl-glyph').forEach(function (g) { g.setAttribute('aria-expanded', 'false'); });
      v.style.height = v._klid + 'px';
      if (pod) pod.style.height = '0px';
      clearTimeout(v._uklid);
      v._uklid = setTimeout(function () {   // po dojezdu: rozmístění zase drží jen styl (šířka se mohla mezitím změnit)
        v.style.height = '';
        v.querySelectorAll('.vyz-on').forEach(function (x) { x.classList.remove('vyz-on'); });
        v.querySelector('.vyz-slova').textContent = '';
        if (pod) { pod.textContent = ''; pod.style.height = ''; }
      }, DOBA + 50);
    });
    clearSeg(); clearKwHl();
  }

  document.addEventListener('click', function (e) {
    var cil = e.target && e.target.closest ? e.target : null;
    if (!cil) return;
    // Slovo u životní runy rozsvítí místo v textu; druhé ťuknutí na totéž slovo ho zhasne.
    var slovo = cil.closest('.vyz-ote .vyz-slovo[data-lore]');
    if (slovo) {
      var svitilo = slovo.classList.contains('on');
      document.querySelectorAll('.vyz-slovo.on').forEach(function (x) { x.classList.remove('on'); });
      clearKwHl();
      if (!svitilo) { slovo.classList.add('on'); applyKwHl(slovo); }
      return;
    }
    if (cil.closest('.vyz-ote')) { zavri(); return; }   // kámen nebo kamkoli do scény
    var g = cil.closest('.rlbl-glyph');
    if (!g || !g.getAttribute('data-rune')) { if (!otevrena()) { clearSeg(); clearKwHl(); } return; }
    if (g.closest('.vt-hraje')) { toggleSeg(g); return; }   // hlas běží: ťuknutí ho posune k té runě (runar-reading.js), význam počká
    if (!otevri(g)) return;
    toggleSeg(g);
    if (!document.body.classList.contains('knows-rune')) {   // rada pod jménem a světlo po kameni končí prvním ťuknutím kdekoli
      try { localStorage.setItem('runar_rune_tapped', '1'); } catch (e2) {}
      document.body.classList.add('knows-rune');
    }
  });

  // Otočený telefon, jiná šířka okna nebo „Aa“: otevřená scéna se přepočítá.
  function srovnej() {
    var v = otevrena(), g = v && v.querySelector('.vyz-on');
    if (!g) return;
    v._klid = rozloz(v, g);
  }
  window.addEventListener('resize', srovnej);
  // ‹ BACK a zpět telefonu zavřou napřed význam (_hloubka v runar-pohyb.js); rozběhnutý hlas výkladu také (_vtKrok v runar-reading.js).
  window.vyznamOtevreny = function () { return !!otevrena(); };
  window.vyznamZavri = zavri;
  window.vyznamSrovnej = srovnej;

  // Testovaci prusvit (kontrola ㉣): ciste funkce hledani, bez DOM.
  window._runePopKw = { stems: _kwStems, findIn: _kwFindIn, expand: _kwExpand, sentence: _kwSentence, markup: _kwMarkup };
})();
