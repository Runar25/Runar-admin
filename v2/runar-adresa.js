// ═══════════════════════════════════════════════════════
// RÚNAR · STARÁ ADRESA → app.therunekeeper.com
// ═══════════════════════════════════════════════════════
// Hlavní adresa je od 2026-12-23 app.therunekeeper.com (owner „ano, přepni hlavní adresu“). GitHub Pages podává tytéž soubory dál, protože
// na ně vedou staré odkazy, ikony na ploše a web z nich bere písma a styly; stránku appky ale otevřít nemá. GitHub Pages neumí přesměrovat
// na serveru, proto to dělá první skript každé stránky (reader, nápověda, zásady, shrine).
// Samostatný soubor, ne runar-config.js: z configu se skládá i serverová část čtení (scripts/build_prompt_skladani.js) a načítá ho web.
// Prohlížeč, který ukládat nedovolí (zablokované cookies), hází chybu už při sáhnutí na localStorage: appka se zasekla na úvodní obrazovce
// (2026-12-30). Dostane úložiště v paměti; funguje vše, jen přihlášení, jazyk a písmo vydrží do zavření. Tady, protože je to první skript stránky.
['localStorage', 'sessionStorage'].forEach(function (jm) {
  try { window[jm].getItem('x'); return; } catch (e) {}
  var d = {}, je = function (k) { return Object.prototype.hasOwnProperty.call(d, k); };
  var pamet = {
    getItem: function (k) { return je(String(k)) ? d[String(k)] : null; }, setItem: function (k, v) { d[String(k)] = String(v); },
    removeItem: function (k) { delete d[String(k)]; }, clear: function () { d = {}; }, key: function (i) { return Object.keys(d)[i] || null; },
    get length() { return Object.keys(d).length; }
  };
  try { Object.defineProperty(window, jm, { configurable: true, value: pamet }); } catch (e) {}
});
(function () {
  var STARA = 'runar25.github.io', CESTA = '/Runar-admin/v2/', NOVA = 'https://app.therunekeeper.com/';
  var l = window.location;
  if (l.hostname !== STARA || l.pathname.indexOf(CESTA) !== 0) return;
  // Bez sítě nová adresa neodpoví; nainstalovaná appka se ze staré aspoň otevře.
  if (navigator.onLine === false) return;
  // Úložiště prohlížeče se na novou adresu nepřenáší: čeká-li přihlášenému neuložené čtení, Ask nebo hlášení, nech appku naposled naběhnout —
  // po startu frontu odešle (_flushPending, runar-reporter.js) a příští otevření už přesměruje.
  try {
    var ceka = ['pendingReadings', 'pendingAsks', 'bug_queue'].some(function (k) { return (localStorage.getItem(k) || '[]') !== '[]'; });
    var prihlasen = Object.keys(localStorage).some(function (k) { return /^sb-.+-auth-token$/.test(k); });
    if (ceka && prihlasen) return;
  } catch (e) {}
  // Zachovat #kort=KÓD (karta Rúnakort), ?rod=1 (runa dne), ?src=play. Návrat z přihlášení ne: na jiné adrese ho dokončit nejde.
  var q = /[?&](code|error)=/.test(l.search) ? '' : l.search;
  var h = /(access_token|refresh_token|error)=/.test(l.hash) ? '' : l.hash;
  var cil = NOVA + l.pathname.slice(CESTA.length) + q + h, hotovo = false;
  function jdi() { if (hotovo) return; hotovo = true; l.replace(cil); }
  // Upozornění na runu dne ze staré adresy zrušit: po zapnutí na nové by chodilo dvakrát a tady už ho není kde vypnout. Mrtvý řádek
  // v push_subscriptions smaže rune-day-push (410).
  if (!('serviceWorker' in navigator) || !('Notification' in window) || Notification.permission !== 'granted') return jdi();
  setTimeout(jdi, 1500);
  navigator.serviceWorker.getRegistration()
    .then(function (r) { return r && r.pushManager ? r.pushManager.getSubscription() : null; })
    .then(function (s) { return s ? s.unsubscribe() : null; })
    .then(jdi, jdi);
})();
