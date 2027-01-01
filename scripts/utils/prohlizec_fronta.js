// prohlizec_fronta.js — nejvýš STROP kontrol s prohlížečem naráz na celém počítači (CODE-tune 2026-12-28).
//
// Proč (owner 2026-12-27: „omez ty prohlizece hned, necekej na zitra“): smoke pouštěl až 15 kontrol, každou s vlastním Chrome, skoro
// zároveň, a k tomu běžely sady jiných session. Notebook byl vytížený, ESET přidal ke každému Chrome okno bez názvu a hooky Claude Code
// nestíhaly odpovědět (příkaz pak proběhl bez kontroly).
// Jak: smoke.py ho předá každému node přes NODE_OPTIONS=--require. Skript, který si pouští prohlížeč (má v textu PRIZNAK), počká na volné
// místo ještě PŘED svým prvním řádkem, takže čekání neubírá z jeho vlastních časových limitů. Ostatní skripty projdou hned.
// Místa a fronta = soubory ve společné dočasné složce, platí tedy napříč session i čistými kopiemi z pre-push. Kdo skončil nebo byl
// zabit, místo nedrží (pid nežije). Pořadí je podle příchodu. Po CEKEJ_S kontrola běží i bez místa a napíše to: fronta nesmí zastavit push.
// Co dál dělá s prohlížečem kontroly (2026-12-28, owner „koukal po dalších dírách a opravil je“):
//   úklid — kontrola dostane vlastní dočasnou složku a ta se smaže, až Chrome opravdu skončí. Kontroly mažou profil hned po kill(), kdy ho
//     Chrome ještě asi 1 s drží, chybu zahodí a profil zůstal: od října se jich v %TEMP% nasbíralo přes 100 GB.
//   bez stahování — Chrome si do prázdného profilu při každém běhu stahoval rozšíření a modely Googlu (~60 MB).
//   bez výstupu zvuku (2026-12-31) — každé přehrání nechalo ve zvukovém programu Windows (audiodg.exe) asi 41 otevřených položek, které už
//     neuvolní: za 3 h od startu počítače 271 tisíc a 1,1 GB. Bez výstupu 12 na celý prohlížeč, zvuk na stránce běží stejně.
//   nedokončená kontrola = FAIL — kontrola svůj prohlížeč na konci sama ukončí; skončí-li s kódem 0 a neukončila ho, na konec nedošla
//     (Chrome spadl a čekání se nikdy nesplnilo → node skončí tiše s kódem 0).
// Kontrola se pozná i přes společný soubor (2026-12-31): od 2026-12-30 pouští 7 kontrol prohlížeč přes appka_situace.js, PRIZNAK v jejich textu
// není, fronta je proto neviděla a útoky na ně jich pustily pět naráz (243 procesů Chrome, 17 GB, volný 1 GB). Hledá se i v souborech, které
// kontrola načítá, a co projde i tak, na místo počká při spuštění prohlížeče.
// RUNAR_PRVNI_FAIL=1 (jen útoky, protipriklady.py): kontrola skončí s kódem 1 hned po prvním řádku FAIL, zbytek už by nic nezměnil.
// Hranice: kontrola puštěná ručně mimo smoke (node scripts/verify_x.js) frontou neprochází; ručně:
//   node --require ./scripts/utils/prohlizec_fronta.js scripts/verify_x.js
//   node scripts/utils/prohlizec_fronta.js --test
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const STROP = Math.max(1, parseInt(process.env.RUNAR_PROHLIZECU, 10) || 2);
// Málo volné paměti → jen jeden (změřeno 2026-12-28: při 0,5 GB volných Chrome nenaběhl do 10 s a 6 z 15 kontrol padlo i se stropem 2).
const VOLNO_GB = process.env.RUNAR_PROHLIZEC_VOLNO_GB ? Number(process.env.RUNAR_PROHLIZEC_VOLNO_GB) : 4;
const strop = () => (os.freemem() / 1e9 < VOLNO_GB ? 1 : STROP);
const CEKEJ_S = Number(process.env.RUNAR_PROHLIZEC_CEKEJ_S) || 600;
const SLOZKA = process.env.RUNAR_PROHLIZEC_FRONTA || path.join(os.tmpdir(), 'runar-prohlizece');
const STARE_MS = 15 * 60 * 1000;   // pid může dostat jiný program; žádná kontrola neběží déle než 4 min
// Tep (2026-12-29): kdo čeká nebo drží místo, sahá na svůj soubor; kdo přestal, o něj přijde, i když jeho pid žije. Zabitý pre-push nechal
// lístek, jeho pid dostal protipriklady.py a ten pak s celou frontou čekal 10 min sám na sebe (žádný prohlížeč přitom neběžel).
const TEP_MS = (Number(process.env.RUNAR_PROHLIZEC_TEP_S) || 30) * 1000;
const PRIZNAK = '--head' + 'less=new';

function pousti(soubor, hloubka) {
  let text = '';
  try { text = fs.readFileSync(soubor, 'utf8'); } catch (e) { return false; }
  if (text.includes(PRIZNAK)) return true;
  return hloubka > 0 && [...text.matchAll(/require\(\s*['"](\.[^'"]+)['"]\s*\)/g)].some((m) => {
    const f = path.resolve(path.dirname(soubor), m[1]); return pousti(/\.\w+$/.test(f) ? f : f + '.js', hloubka - 1); });
}
function prvniFail() {
  const puv = process.stdout.write; let konec = false;
  process.stdout.write = function (kus) {
    if (konec) return true;
    if (!/^\s*FAIL\b/m.test(String(kus))) return puv.apply(process.stdout, arguments);
    konec = true; return puv.call(process.stdout, kus, () => process.exit(1));
  };
}
const spi = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function zije(soubor, pid, mez) {
  try { if (Date.now() - fs.statSync(soubor).mtimeMs > (mez || STARE_MS)) return false; } catch (e) { return false; }
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; }
}
// Animace vždy zapnuté (2027-01-01): stroje GitHubu je mají ve Windows vypnuté, appka pak správně nic nehýbe a zkoušky pohybu padaly. Omezený pohyb si
// zkouška zapíná sama (Emulation.setEmulatedMedia), to má přednost.
const PREPINACE = ['--force-prefers-no-reduced-motion', '--disable-audio-output', '--disable-extensions', '--disable-component-update', '--disable-background-networking', '--disable-default-apps', '--disable-sync',
  '--disable-component-extensions-with-background-pages', '--disable-features=OptimizationHints,OptimizationGuideModelDownloading,Translate,MediaRouter'];
// Opakování vlastní: rmSync s maxRetries skončil po prvním zamčeném souboru a 3 profily z 15 zůstaly (pre-push 2026-12-28).
function uklid(d, pokusu) {
  for (let i = 0; i <= pokusu; i++) {
    try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) {}
    if (!fs.existsSync(d)) return;
    if (i < pokusu) spi(200);
  }
}

// Vlastní dočasná složka, přepínače a dohled nad prohlížeči, které kontrola pustí.
function dohled() {
  const tmp = path.join(SLOZKA, 't-' + process.pid), cp = require('child_process'), puvodni = cp.spawn, bezi = [];
  fs.mkdirSync(tmp, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.TMPDIR = tmp;
  cp.spawn = function (exe, args, o) {
    if (!Array.isArray(args) || !args.includes(PRIZNAK)) return puvodni.apply(this, arguments);
    const p = puvodni.call(this, exe, args.flatMap((a) => (a === PRIZNAK ? [a].concat(PREPINACE) : [a])), o); bezi.push(p); return p;
  };
  process.on('exit', (kod) => {
    if (!kod && bezi.some((p) => !p.killed)) {
      console.log('FAIL  ' + path.basename(process.argv[1]) + ': kontrola skončila dřív, než došla na konec (prohlížeč neukončila) — nic neověřila');
      process.exitCode = 1;
    }
    bezi.forEach((p) => { try { p.kill(); } catch (e) {} });
    uklid(tmp, 40);   // nejvýš 8 s; běžně Chrome skončí do 1–2 s
    pustMisto();   // až po Chrome, jinak by další naběhl vedle dobíhajícího
  });
}
const smaz = (f) => { try { fs.unlinkSync(f); } catch (e) {} };

// Místo drží vlákno, ne časovač: kontrola umí hlavní vlákno na minuty zablokovat (execFileSync). Po STARE_MS přestane, zaseknutá místo pustí.
function tep(soubor) {
  const { Worker } = require('worker_threads');
  new Worker('const fs=require("fs"),{workerData:w}=require("worker_threads"),k=Date.now()+w.dost;const t=setInterval(()=>{if(Date.now()>k)return clearInterval(t);' +
    'try{const d=new Date();fs.utimesSync(w.soubor,d,d)}catch(e){}},w.po);',
    { eval: true, execArgv: [], env: Object.assign({}, process.env, { RUNAR_PROHLIZEC_MAM: '1', NODE_OPTIONS: '' }), workerData: { soubor, po: TEP_MS / 6, dost: STARE_MS } }).unref();
}

let pustMisto = () => {};
// Vrátí true = má místo, false = čekání vypršelo a běží bez něj.
function pockej() {
  fs.mkdirSync(SLOZKA, { recursive: true });
  const zacatek = Date.now();
  const listek = path.join(SLOZKA, 'ceka-' + String(zacatek).padStart(15, '0') + '-' + process.pid);
  fs.writeFileSync(listek, '');
  let misto = null, tepl = Date.now();
  process.on('exit', () => { smaz(listek); });
  pustMisto = () => { if (misto) smaz(misto); };
  while (Date.now() - zacatek < CEKEJ_S * 1000) {
    // zápis, ne jen čas: po probuzení počítače jsou staré všechny lístky a kdo přijde první, smaže i ten můj (jméno a pořadí zůstává)
    if (Date.now() - tepl > TEP_MS / 6) { tepl = Date.now(); try { fs.writeFileSync(listek, ''); } catch (e) {} }
    const prvni = fs.readdirSync(SLOZKA).filter((n) => /^ceka-\d+-\d+$/.test(n)).sort().find((n) => {
      const f = path.join(SLOZKA, n), ok = zije(f, Number(n.split('-')[2]), TEP_MS);
      if (!ok) smaz(f);
      return ok;
    });
    // místa bere jen první ve frontě → dva naráz neuklidí ani neobsadí totéž místo
    if (prvni === path.basename(listek)) {
      const mista = fs.readdirSync(SLOZKA).filter((n) => /^misto-\d+$/.test(n)).map((n) => path.join(SLOZKA, n));
      const plna = mista.filter((f) => { const ok = zije(f, Number(f.split('-').pop()), TEP_MS); if (!ok) smaz(f); return ok; });
      if (plna.length < strop()) { misto = path.join(SLOZKA, 'misto-' + process.pid); fs.writeFileSync(misto, ''); tep(misto); }
      if (misto) {
        smaz(listek);
        for (const n of fs.readdirSync(SLOZKA)) if (/^t-\d+$/.test(n) && !zije(path.join(SLOZKA, n), Number(n.slice(2)))) uklid(path.join(SLOZKA, n), 0);
        return true;
      }
    }
    spi(200);
  }
  smaz(listek);
  process.stderr.write('[prohlizec_fronta] místo se neuvolnilo do ' + CEKEJ_S + ' s, kontrola běží bez něj\n');
  return false;
}

// Načtený předem zůstane v paměti node a `node prohlizec_fronta.js --test` by pak neudělal nic (pre-push 2026-12-28: samotest bez výpisu).
if (require.main !== module) delete require.cache[__filename];
if (require.main !== module && !process.env.RUNAR_PROHLIZEC_MAM) {
  const prevezmi = () => {
    try { pockej(); } catch (e) { process.stderr.write('[prohlizec_fronta] fronta nejde použít (' + e.message + '), kontrola běží bez ní\n'); }
    try { dohled(); } catch (e) { process.stderr.write('[prohlizec_fronta] dohled nejde zapnout (' + e.message + ')\n'); }
    process.env.RUNAR_PROHLIZEC_MAM = '1';   // node spuštěný z kontroly, která místo má, by čekal na ni samu
    if (process.env.RUNAR_PRVNI_FAIL) prvniFail();
  };
  if (pousti(process.argv[1], 3)) prevezmi();
  else {
    const cp = require('child_process'), puvodni = cp.spawn;
    cp.spawn = function (exe, args) {
      if (!Array.isArray(args) || !args.includes(PRIZNAK)) return puvodni.apply(this, arguments);
      cp.spawn = puvodni; prevezmi(); return cp.spawn.apply(this, arguments);
    };
  }
}

if (require.main === module && process.argv.includes('--test')) (async () => {
  // Skutečné procesy přes NODE_OPTIONS jako ve smoke; místo Chrome jen spánek a zápis začátku a konce.
  const cp = require('child_process');
  const D = fs.mkdtempSync(path.join(os.tmpdir(), 'fronta-test-'));
  let zle = 0; const rekni = (ok, co) => { console.log((ok ? 'OK    ' : 'FAIL  ') + co); if (!ok) zle++; };
  const skript = (jmeno, telo) => { const f = path.join(D, jmeno); fs.writeFileSync(f, telo); return f; };
  const kont = skript('kontrola.js', '// ' + PRIZNAK + '\nconst t=Date.now();setTimeout(()=>console.log(process.argv[2]+" "+t+" "+Date.now()),+process.argv[3]);');
  const lehka = skript('lehka.js', 'console.log("hned");');
  const vnorena = skript('vnorena.js', '// ' + PRIZNAK + '\nconsole.log(require("child_process").execFileSync(process.execPath,[' + JSON.stringify(kont) + ',"v","10"],{encoding:"utf8",timeout:8000}));');
  let n = 0;
  const pust = (f, args, env, fronta) => new Promise((hotovo) => {
    const e = Object.assign({}, process.env, { NODE_OPTIONS: '--require "' + __filename.replace(/\\/g, '/') + '"', RUNAR_PROHLIZECU: '2', RUNAR_PROHLIZEC_VOLNO_GB: '0', RUNAR_PROHLIZEC_FRONTA: path.join(D, fronta || 'f' + (++n)) }, env || {});
    delete e.RUNAR_PROHLIZEC_MAM;
    const p = cp.spawn(process.execPath, [f].concat(args || []), { env: e });
    let out = '', err = ''; p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { err += d; });
    p.on('close', (kod) => hotovo({ kod, out: out.trim(), err: err.trim() }));
    if (args && args[2] === 'zabij') setTimeout(() => p.kill(), 700);
  });
  const naraz = (r) => { const b = r.map((x) => x.out.split(' ').map(Number)); return Math.max(...b.map((x) => b.filter((y) => y[1] <= x[1] && y[2] > x[1]).length)); };
  const vic = await Promise.all([...Array(7)].map((_, i) => pust(kont, [String(i), '400'], null, 'a')));
  rekni(vic.every((r) => r.kod === 0 && /^\d \d+ \d+$/.test(r.out)) && naraz(vic) === 2, 'ze 7 kontrol běžely nejvýš 2 naráz a doběhly všechny (naráz ' + naraz(vic) + ')');
  const malo = await Promise.all([...Array(4)].map((_, i) => pust(kont, [String(i), '300'], { RUNAR_PROHLIZEC_VOLNO_GB: '99999' }, 'g')));
  rekni(malo.every((r) => r.kod === 0) && naraz(malo) === 1, 'při nedostatku paměti běží jen jedna (naráz ' + naraz(malo) + ')');
  const bez = await Promise.all([...Array(7)].map((_, i) => pust(kont, [String(i), '1500'], { NODE_OPTIONS: '' }, 'b')));
  rekni(naraz(bez) > 2, 'bez fronty jich běží víc (měřidlo souběh vidí: ' + naraz(bez) + ')');
  // kontrola, která prohlížeč pouští přes společný soubor (o dva kroky dál), a kontrola, na které to z textu poznat nejde
  skript('spolecny2.js', '// ' + PRIZNAK + '\nmodule.exports=1;'); skript('spolecny.js', 'require("./spolecny2");');
  const pres = skript('pres.js', 'require("./spolecny.js");const t=Date.now();setTimeout(()=>console.log(process.argv[2]+" "+t+" "+Date.now()),+process.argv[3]);');
  const sp = await Promise.all([...Array(6)].map((_, i) => pust(pres, [String(i), '400'], null, 'm')));
  rekni(sp.every((r) => r.kod === 0) && naraz(sp) === 2, 'kontrola s prohlížečem ve společném souboru čeká na místo taky (naráz ' + naraz(sp) + ')');
  const skryta = skript('skryta.js', 'const cp=require("child_process"),H="--head"+"less=new";const p=cp.spawn(process.execPath,["-e","setTimeout(()=>{},9000)","--",H]);const t=Date.now();setTimeout(()=>{console.log(process.argv[2]+" "+t+" "+Date.now());p.kill();process.exit(0);},+process.argv[3]);');
  const sk = await Promise.all([...Array(5)].map((_, i) => pust(skryta, [String(i), '400'], null, 'n')));
  rekni(sk.every((r) => r.kod === 0) && naraz(sk) === 2, 'i kontrola, na které prohlížeč z textu poznat nejde (naráz ' + naraz(sk) + ')');
  const dva2 = skript('dva.js', '// ' + PRIZNAK + '\nconsole.log("OK a");console.log("FAIL b");console.log("FAIL c");setTimeout(()=>{console.log("OK d");process.exit(0);},3000);');
  const pf = await pust(dva2, [], { RUNAR_PRVNI_FAIL: '1' }, 'o'), bezPf = await pust(dva2, [], null, 'o');
  rekni(pf.kod === 1 && pf.out.replace(/\s+/g, ' ') === 'OK a FAIL b' && /OK d/.test(bezPf.out), 'útok skončí prvním FAIL, běžná kontrola doběhne celá');
  const zab = pust(kont, ['x', '60000', 'zabij'], { RUNAR_PROHLIZECU: '1' }, 'c');
  await new Promise((r) => setTimeout(r, 300));
  const po = await pust(kont, ['1', '10'], { RUNAR_PROHLIZECU: '1', RUNAR_PROHLIZEC_CEKEJ_S: '8' }, 'c'); await zab;
  rekni(po.kod === 0 && !po.err, 'po zabité kontrole se místo uvolní');
  const drzi = pust(kont, ['1', '3000'], { RUNAR_PROHLIZECU: '1' }, 'd');
  await new Promise((r) => setTimeout(r, 700));
  const [l, dlouho] = await Promise.all([pust(lehka, [], { RUNAR_PROHLIZECU: '1' }, 'd'), pust(kont, ['1', '10'], { RUNAR_PROHLIZECU: '1', RUNAR_PROHLIZEC_CEKEJ_S: '1' }, 'd')]);
  rekni(l.kod === 0 && l.out === 'hned' && !l.err, 'skript bez prohlížeče na nic nečeká');
  rekni(dlouho.kod === 0 && /neuvolnilo/.test(dlouho.err), 'po vypršení čekání kontrola běží a řekne to');
  await drzi;
  // Lístek i místo po zabité kontrole, jejichž pid už patří živému programu (tady testu samému).
  for (const [d, jm] of [['j', 'ceka-000000000000001-' + process.pid], ['k', 'misto-' + process.pid]]) {
    fs.mkdirSync(path.join(D, d)); const f = path.join(D, d, jm); fs.writeFileSync(f, ''); const stare = new Date(Date.now() - 60000); fs.utimesSync(f, stare, stare);
    const po2 = await pust(kont, ['1', '10'], { RUNAR_PROHLIZECU: '1', RUNAR_PROHLIZEC_CEKEJ_S: '8' }, d);
    rekni(po2.kod === 0 && !po2.err, 'opuštěný soubor ' + jm.split('-')[0] + ' s cizím živým pid frontu nedrží');
  }
  const blok = skript('blok.js', '// ' + PRIZNAK + '\nconst t=Date.now();Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,3500);console.log("0 "+t+" "+Date.now());');
  const T = { RUNAR_PROHLIZECU: '1', RUNAR_PROHLIZEC_TEP_S: '1.2' }, b1 = pust(blok, [], T, 'l');
  await new Promise((r) => setTimeout(r, 700));
  const dva = await Promise.all([b1, pust(kont, ['1', '300'], T, 'l'), pust(kont, ['2', '300'], T, 'l')]);
  rekni(dva.every((r) => r.kod === 0 && !r.err) && naraz(dva) === 1, 'zablokovaná kontrola i čekající svá místa udrží (naráz ' + naraz(dva) + ')');
  const vn = await pust(vnorena, [], { RUNAR_PROHLIZECU: '1' }, 'e');
  rekni(vn.kod === 0 && /^v /.test(vn.out), 'kontrola spuštěná z kontroly nečeká sama na sebe');
  // Místo Chrome dětský node, který drží otevřený soubor v profilu a po kill ještě chvíli žije vnuk (jako Chrome).
  const pseudo = skript('pseudo.js', 'const fs=require("fs"),path=require("path");const d=process.argv.find((a)=>a.startsWith("--user-data-dir=")).slice(16);fs.writeFileSync(path.join(d,"arg"),process.argv.join(" "));fs.openSync(path.join(d,"drzim"),"w");' +
    'if(!process.env.VNUK)require("child_process").spawn(process.execPath,[__filename].concat(process.argv.slice(2)),{env:Object.assign({},process.env,{VNUK:"1"}),stdio:"ignore"});setTimeout(()=>{},process.env.VNUK?1500:9000);');
  const prohl = (konec) => 'const cp=require("child_process"),fs=require("fs"),os=require("os"),path=require("path");const d=fs.mkdtempSync(path.join(os.tmpdir(),"x-"));' +
    'const p=cp.spawn(process.execPath,[' + JSON.stringify(pseudo) + ',"' + PRIZNAK + '","--user-data-dir="+d],{stdio:"ignore"});setTimeout(()=>{console.log("OK "+/disable-audio-output.*disable-component-update/.test(fs.readFileSync(path.join(d,"arg"),"utf8"))+" "+d);' + konec + '},900);';
  const cely = await pust(skript('cely.js', prohl('p.kill();process.exit(0);')), [], null, 'h');
  rekni(cely.kod === 0 && /^OK true /.test(cely.out) && cely.out.includes(path.join('h', 't-')), 'prohlížeč kontroly dostane přepínače a profil v její vlastní složce');
  const pul = await pust(skript('pul.js', prohl('process.exit(0);')), [], null, 'h');
  rekni(pul.kod === 1 && /FAIL {2}pul\.js: kontrola skončila dřív/.test(pul.out), 'kontrola, která prohlížeč neukončila a skončila bez chyby, padá');
  const D2 = path.join(D, 'i', 't-999999'); fs.mkdirSync(D2, { recursive: true }); fs.writeFileSync(path.join(D2, 'zbytek'), 'x');
  await pust(kont, ['1', '10'], null, 'i');
  rekni(!fs.existsSync(D2), 'zbytek po zabité kontrole uklidí další');
  rekni(['a', 'c', 'd', 'e', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o'].every((f) => fs.readdirSync(path.join(D, f)).length === 0), 'po doběhnutí nezůstal lístek, obsazené místo ani profil prohlížeče');
  try { fs.rmSync(D, { recursive: true, force: true }); } catch (e) {}
  process.exit(zle ? 1 : 0);
})();
