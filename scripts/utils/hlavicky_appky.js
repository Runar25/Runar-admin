// hlavicky_appky.js — bezpečnostní hlavičky, se kterými appku podává ostrá adresa (hosting/_headers, oddíl „/*“). CODE-tune 2026-12-27.
//
// Proč: hlas v appce od přechodu na Cloudflare (23. 12.) nehrál nikomu. Appka převáděla nahrávku přes fetch() adresy data:, a to hlavička
// Content-Security-Policy (connect-src) zakazuje. Kontroly byly zelené, protože appku pouštěly z místního serveru BEZ hlaviček
// (hlášení 5e52b27a, §19: kontrola na ploše, kde bug žije). Kontrola, která pouští appku v prohlížeči, si je bere odsud:
//   res.writeHead(200, { …, ...require('./utils/hlavicky_appky').hlavicky(ROOT) })
// Porušení si stránka sbírá sama: HLIDEJ_CSP pustit přes Page.addScriptToEvaluateOnNewDocument, výsledek je window.__csp.
'use strict';
const fs = require('fs'), path = require('path');

function hlavicky(root) {
  const radky = fs.readFileSync(path.join(root, 'hosting', '_headers'), 'utf8').split(/\r?\n/);
  const o = {};
  let uvnitr = false;
  for (const r of radky) {
    if (/^\S/.test(r) && r[0] !== '#') uvnitr = r.trim() === '/*';
    const m = uvnitr && r.match(/^\s+([A-Za-z-]+):\s*(.+)$/);
    if (m) o[m[1]] = m[2].trim();
  }
  if (!/connect-src/.test(o['Content-Security-Policy'] || '')) throw new Error('hosting/_headers: oddíl /* nemá Content-Security-Policy s connect-src — kontrola by nic neověřila');
  return o;
}
const HLIDEJ_CSP = "window.__csp = []; document.addEventListener('securitypolicyviolation', function (e) { window.__csp.push(e.effectiveDirective + ' ' + String(e.blockedURI).slice(0, 80)); });";

module.exports = { hlavicky, HLIDEJ_CSP };
