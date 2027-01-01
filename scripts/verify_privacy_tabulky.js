// verify_privacy_tabulky.js — každá tabulka v databázi (podle sql/) je v RUNAR_PRIVACY.md, nebo má tady důvod, proč osobní údaj nenese.
//
// Proč (2026-11-23, CODE-tune, údržba; owner „zjistit, proč se jaký problém stal, a napravit ho“): runa dne (rune_day, od 2026-11-15)
// a odběr upozornění (push_subscriptions, 2026-11-18) se ukládaly týden, ale veřejné zásady soukromí o nich mlčely (GDPR čl. 13) —
// a inactive_notices (2026-11-01) ani reading_locks nejmenoval ani RUNAR_PRIVACY.md. Nová tabulka vznikla, doc soukromí se nepohnul a
// nic to nehlídalo (§30: podruhé → stroj). Kontrola: tabulka ze `create table` v sql/ (bez těch, které sql/ zase zahodil) musí stát
// v RUNAR_PRIVACY.md jménem; jinak ji sem dej do BEZ_OSOBNICH s důvodem. Veřejné zásady (runar-privacy.html) hlídá owner nad
// RUNAR_PRIVACY.md — tabulky se tam jménem neuvádějí.
//
// Od 2027-01-01 i úložiště prohlížeče: veřejné zásady slibují, že jmenují všechno, co si appka v zařízení pamatuje, a chyběla v nich
// neuložená poznámka z deníku i vytažená runa dne. Klíč, který appka zapisuje, musí být v KLICE s úryvkem, kterým ho zásady popisují,
// nebo s důvodem, proč o člověku nic neříká.
//
//   node scripts/verify_privacy_tabulky.js          kontrola
//   node scripts/verify_privacy_tabulky.js --test   samotest
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = process.env.RUNAR_ROOT || path.join(__dirname, '..');

// Tabulky bez osobních údajů (žádné user_id, e-mail, text od člověka) — důvod povinný.
const BEZ_OSOBNICH = {
  ops_alert_state: 'stav upozornění hlídání provozu (klíč, stav, čas)',
  runar_character: 'nastavení Rúnarovy postavy pro prompt',
  runar_corrections: 'korekce islandštiny (slovo → slovo)',
  runar_corrections_zaloha: 'záloha korekcí islandštiny',
  runar_static_audio: 'statické texty a hlas run v Kolekci',
};

// klíč → úryvek z runar-privacy.html (EN); „—“ na začátku = technický nebo jen pro admina, s důvodem
const KLICE = {
  runar_ucet: 'how many readings you have left', runar_lang: 'your language', runar_pismo: 'the text size you chose', runar_nabidka_pin: 'whether you keep the menu open',
  runar_gender: 'how Rúnar addresses you', runar_rod_den: 'whether you have drawn it today', runar_push_ucet: 'whether you turned on its reminder here',
  runar_wts_seen: 'which introductions and notices you have already seen', runar_nabidka_videl: 'which introductions and notices you have already seen',
  runar_navod_: 'which introductions and notices you have already seen', runar_name_skip_: 'which introductions and notices you have already seen',
  runar_rune_tapped: 'which introductions and notices you have already seen', runar_renew_: 'which introductions and notices you have already seen',
  runar_auth_code: 'your sign-in', runar_rozepsane: 'what you wrote in the journal but have not saved', runar_ask_ceka: 'a question you wrote but have not sent yet',
  runar_kort: 'a gift card code you opened from a link', runar_src: 'whether you opened Rúnar from Google Play',
  seasonmotif_: 'which image Rúnar last used for each rune', seasonlast_: 'which image Rúnar last used for each rune', seasonlast_svatek_: 'which image Rúnar last used for each rune',
  bug_queue: 'it waits here until it has been sent', bug_tester: 'The name you give in reports is kept',
  runar_engine: '— jen admin: model', runar_img_pin: '— jen admin: připnutý obraz', runar_corr: '— jen admin: korekce v shrine',
  runar_chyb: '— počet odeslaných chyb v téhle návštěvě', runar_uvod: '— úvodní obrazovka už proběhla', runar_odhlasen: '— odhlášení bylo vědomé, do dalšího přihlášení',
  runar_trial_count: '— starý klíč, appka ho jen maže', runeTune: '— ladění vzhledu v labu', crownLog: '— strom, v appce není',
};
function klice(texty) {
  const k = new Set();
  for (const t of texty) {
    const bez = t.replace(/^\s*\/\/.*$/gm, '');
    for (const m of bez.matchAll(/(?:local|session)Storage\.setItem\(\s*['"]([\w-]+)['"]/g)) k.add(m[1]);
    for (const m of bez.matchAll(/\b[\w$]+\s*=\s*['"]((?:runar|bug)_[a-z_]+)['"]/g)) k.add(m[1]);
  }
  return [...k].sort();
}
function kliceChyby(texty, zasady, mapa) {
  return klice(texty).filter((k) => !mapa[k] || (mapa[k][0] !== '—' && zasady.some((z) => z.indexOf(mapa[k]) === -1)));
}

function tabulky(sqlTexty) {
  const bezKomentaru = sqlTexty.map((t) => t.replace(/--[^\n]*/g, '')).join('\n');
  const vytvorene = new Set([...bezKomentaru.matchAll(/create table (?:if not exists )?(?:public\.)?"?([a-z_]+)"?/gi)].map((m) => m[1].toLowerCase()));
  const zahozene = new Set([...bezKomentaru.matchAll(/drop table (?:if exists )?(?:public\.)?"?([a-z_]+)"?/gi)].map((m) => m[1].toLowerCase()));
  return [...vytvorene].filter((t) => !zahozene.has(t)).sort();
}

function kontrola(sqlTexty, privacy, bez) {
  return tabulky(sqlTexty).filter((t) => !bez[t] && !new RegExp('`' + t + '`|\\b' + t + '\\b').test(privacy));
}

if (process.argv.includes('--test')) {
  const sql = ['create table public.a (user_id uuid);', 'create table if not exists public.b (x int);', 'create table c (x int);\n-- create table d',
               'create table e (x int);', 'drop table if exists public.e;'];
  const pripady = [
    ['všechno v docu nebo v BEZ', sql, '`a` a b', { c: 'x' }, 0],
    ['nová tabulka bez řádku v docu (rune_day 2026-11-15)', sql, '`a`', { c: 'x' }, 1],
    ['zakomentovaná a zahozená se nepočítají', sql, 'a b c', {}, 0],
  ];
  let spatne = 0;
  for (const [popis, s, doc, bez, cek] of pripady) {
    const n = kontrola(s, doc, bez).length;
    if (n !== cek) { spatne++; console.log('FAIL  samotest: ' + popis + ' — ' + n + ', čekáno ' + cek); }
  }
  const kod = ["localStorage.setItem('runar_lang', l)", "var A_KLIC = 'runar_novy';", "// sessionStorage.setItem('runar_stary', 1)"];
  const kCh = (z, m) => kliceChyby(kod, ['your language', z], m).join();
  for (const [popis, dal, cek] of [['nový klíč bez řádku', kCh('your language', { runar_lang: 'your language' }), 'runar_novy'],
    ['popis klíče ze zásad zmizel', kCh('', { runar_lang: 'your language', runar_novy: '— x' }), 'runar_lang'],
    ['všechny popsané', kCh('your language', { runar_lang: 'your language', runar_novy: '— x' }), '']]) {
    if (dal !== cek) { spatne++; console.log('FAIL  samotest: ' + popis + ' — ' + dal); }
  }
  if (spatne) process.exit(1);
  console.log('OK    samotest tabulek v zásadách: ' + pripady.length + ' případů');
  process.exit(0);
}

const dir = path.join(ROOT, 'sql');
const sqlTexty = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8'));
const privacy = fs.readFileSync(path.join(ROOT, 'RUNAR_PRIVACY.md'), 'utf8');
const vse = tabulky(sqlTexty);
const chybi = kontrola(sqlTexty, privacy, BEZ_OSOBNICH);
const mrtveBez = Object.keys(BEZ_OSOBNICH).filter((t) => vse.indexOf(t) === -1);
const v2 = path.join(ROOT, 'v2');
const appka = fs.readdirSync(v2).filter((f) => /^runar-.*\.js$/.test(f) && !/^runar-tree/.test(f)).concat('runar-reader.html').map((f) => fs.readFileSync(path.join(v2, f), 'utf8'));
// anglický text stojí na stránce dvakrát (záloha v HTML a slovník); popis musí být v obou
const verejne = fs.readFileSync(path.join(v2, 'runar-privacy.html'), 'utf8').split(/\ben: \{/);
const bezPopisu = kliceChyby(appka, verejne, KLICE);
if (bezPopisu.length) {
  console.log('FAIL  appka si v zařízení pamatuje něco, co zásady soukromí (runar-privacy.html, odd. 6) nejmenují: ' + bezPopisu.join(', ') + ' — doplň zásady EN i IS a úryvek do KLICE');
  process.exit(1);
}
if (chybi.length || mrtveBez.length) {
  if (chybi.length) console.log('FAIL  tabulka bez řádku v RUNAR_PRIVACY.md: ' + chybi.join(', ') + ' — napiš, co nese a jak dlouho (a do veřejných zásad), nebo důvod do BEZ_OSOBNICH');
  if (mrtveBez.length) console.log('FAIL  BEZ_OSOBNICH jmenuje tabulku, kterou sql/ nezná: ' + mrtveBez.join(', '));
  process.exit(1);
}
console.log('OK    zásady soukromí znají všechny tabulky: ' + vse.length + ' z sql/, z toho ' + Object.keys(BEZ_OSOBNICH).length + ' bez osobních údajů (s důvodem); a všech ' + klice(appka).length + ' klíčů úložiště prohlížeče');
