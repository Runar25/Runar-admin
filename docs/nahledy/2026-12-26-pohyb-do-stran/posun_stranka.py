import base64, io, json, os, re, shutil
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(S, 'mer')
REPO = 'C:/Users/zkuku/Downloads/Runar-admin/'
R = REPO + 'docs/nahledy/'


def b64(im, q=78):
    f = io.BytesIO()
    im.save(f, 'WEBP', quality=q, method=4)
    return 'data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode()


def tel(k):   # snímek telefonu bez horní lišty (47 px)
    a = Image.open(os.path.join(M, f'{k}_posun_en_360x640.png')).convert('RGB')
    return a.crop((0, 94, a.width, a.height))


def lista(k):
    return Image.open(os.path.join(M, f'{k}_posun_en_360x640.png')).convert('RGB').crop((0, 0, 720, 94))


I = {k: b64(tel(k)) for k in ('runarpred', 'runarpo', 'rodpred', 'runadne', 'zivotni', 'formular', 'cteni', 'denik', 'kolekce')}
I['lista'] = b64(lista('runarpo'), 90)
I['pozdrav'] = b64(lista('pozdrav'), 90)
for k in ('runarpo', 'formular'):
    a = Image.open(os.path.join(M, f'{k}_posun_en_1000x640.png')).convert('RGB')
    I['pc_' + k] = b64(a.crop((0, 0, 1000, 640)))
F = {n: 'data:font/woff2;base64,' + base64.b64encode(io.open(REPO + 'v2/fonts/' + n, 'rb').read()).decode() for n in ('cinzel-latin.woff2', 'cinzel-latin-ext.woff2')}
app = io.open(REPO + 'v2/runar-app.js', encoding='utf-8').read()
blok = app[app.index('var TAB_IKONY = {'):]
blok = blok[:blok.index('};')]
IK = dict(re.findall(r"(\w+):\s+'(<[^\n]+?)'(?:,|\s|$)", blok))
assert {'reading', 'journal', 'collection', 'runeday', 'liferune'} <= set(IK), IK.keys()
ZN = io.open(os.path.join(S, 'znacka.svg'), encoding='utf-8').read()

CSS = '''
@font-face{font-family:Cinzel;src:url(%s) format('woff2');font-weight:400 900;unicode-range:U+0100-02FF,U+1E00-1EFF}
@font-face{font-family:Cinzel;src:url(%s) format('woff2');font-weight:400 900;unicode-range:U+0000-00FF,U+2000-206F}
*{box-sizing:border-box}
body{margin:0;background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:22px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h2{font-size:18px;font-weight:600;margin:34px 0 6px}p,li{color:#b7c5d3;max-width:46em}p{margin:0 0 12px}b{color:#fff;font-weight:600}
.hore{display:flex;gap:34px;flex-wrap:wrap;align-items:flex-start}.vedle{flex:1 1 320px;max-width:560px}.vedle ul{margin:0 0 14px;padding-left:20px}.vedle li{margin:5px 0}
.ov{display:flex;flex-wrap:wrap;gap:8px}.ov button{font:inherit;font-size:14.5px;background:#10151f;color:#dfe6ee;border:1px solid #33415a;padding:7px 12px;cursor:pointer}.ov button:hover{border-color:#FFBF00}
.tel{position:relative;width:360px;height:640px;overflow:hidden;background:#0a0b10;border:1px solid #2a3650;user-select:none;-webkit-user-select:none;flex:none}
.tel img{display:block;width:360px;-webkit-user-drag:none;pointer-events:none}
.lst{position:absolute;left:0;top:0;height:47px;z-index:6}
.okna{position:absolute;left:0;right:0;top:47px;bottom:0;touch-action:pan-y;cursor:grab}
.okno{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;touch-action:pan-y;background:#0a0b10}.okno::-webkit-scrollbar{display:none}
.okno.jede{transition:transform .3s cubic-bezier(.25,.8,.3,1)}
.rada{position:absolute;left:0;right:0;top:47px;height:26px;z-index:5;display:flex;align-items:center;justify-content:center;background:#0a0b10}
.rada.ciste{background:none}
.sip{font-family:Cinzel,serif;font-size:10.5px;letter-spacing:1.6px;color:#FFBF00;background:none;border:0;padding:9px 18px;margin:-9px 0;cursor:pointer;display:flex;align-items:center;gap:7px;white-space:nowrap}
.sip svg{width:12px;height:6px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s}.ciste .sip svg{width:15px;height:8px;filter:drop-shadow(0 1px 4px #000)}
.sip.ote svg{transform:rotate(180deg)}
.aa{position:absolute;right:16px;top:3px;font-family:Cinzel,serif;font-size:13px;color:#FFBF00}
.nab{position:absolute;left:0;right:0;top:73px;z-index:4;background:#0d1220;border-bottom:1px solid rgba(255,191,0,.55);box-shadow:0 14px 34px rgba(0,0,0,.75);display:grid;grid-template-columns:1fr 1fr;padding:6px 8px 10px;transform:translateY(-105%%);visibility:hidden;transition:transform .28s ease,visibility 0s .28s}
.nab.ote{transform:none;visibility:visible;transition:transform .28s ease}
.nab button{font-family:Cinzel,serif;font-size:12.5px;letter-spacing:.8px;color:#9fb2c6;background:none;border:0;height:44px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;padding:0 4px}
.nab .cele{grid-column:1/3}.nab button.on{color:#FFBF00}.nab svg.i{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.gal{display:flex;flex-wrap:wrap;gap:22px 18px}.kus{width:234px}.kus h3{font-size:15px;font-weight:600;margin:0 0 5px}.kus p{font-size:14px;line-height:1.4;margin:6px 0 0}
.mal{width:234px;height:416px;overflow:hidden}.mal .tel{transform:scale(.65);transform-origin:0 0}.mal .okna{cursor:default}.mal .okno{overflow:hidden}
.pc{position:relative;width:1000px;height:640px;overflow:hidden}.pc img{display:block}.pcobal{width:560px;max-width:100%%;height:359px;overflow:hidden;border:1px solid #2a3650}.pcobal .pc{transform:scale(.56);transform-origin:0 0}
.pc .rada{top:50px;gap:26px}.pc .str{color:#FFBF00;font-size:22px;line-height:1;opacity:.85}
''' % (F['cinzel-latin-ext.woff2'], F['cinzel-latin.woff2'])

JS = '''
var I=%s,IK=%s,ZN=%s;
var P=[{k:'runar',t:'RÚNAR'},{k:'reading',t:'RUNE READING'},{k:'journal',t:'JOURNAL'},{k:'collection',t:'RUNES COLLECTION'},{k:'liferune',t:'LIFE RUNE'},{k:'runeday',t:'RUNE OF THE DAY'}],N=P.length;
var _zn=0,SIP='<svg viewBox="0 0 12 6"><path d="M1 1l5 4 5-4"/></svg>';
function ik(k){return k==='runar'?'<span style="font-size:19px;line-height:1">'+ZN.replace(/znacka-orez-1/g,'zo'+(++_zn))+'</span>':'<svg class="i" viewBox="0 0 24 24">'+IK[k]+'</svg>'}
function obr(k,s){return k==='runar'?(s.den?'runarpo':'runarpred'):k==='reading'?(s.cteni?'cteni':'formular'):k==='journal'?'denik':k==='collection'?'kolekce':k==='liferune'?'zivotni':(s.den?'runadne':'rodpred')}
function maAa(k,s){return k==='liferune'||(k==='reading'&&s.cteni)||(k==='runeday'&&s.den)}
function rada(k,s,o){return '<button class="sip'+(o?' ote':'')+'" aria-label="Menu">'+(k==='runar'?'':P.find(function(p){return p.k===k}).t)+SIP+'</button>'+(maAa(k,s)?'<span class="aa">Aa</span>':'')}
function nabidka(k){var por=[['runar',1],['runeday'],['reading'],['liferune'],['journal'],['collection',1]];return por.map(function(x){var p=P.find(function(q){return q.k===x[0]});return '<button data-k="'+x[0]+'" class="'+(x[1]?'cele ':'')+(k===x[0]?'on':'')+'">'+ik(x[0])+p.t+'</button>'}).join('')}
function kostra(){return '<img class="lst" alt="" src="'+I.lista+'"><div class="okna"></div><div class="rada"></div><div class="nab"></div>'}
/* ── klikací telefon ── */
(function(){
var T=document.getElementById('tel'),s={den:false,cteni:false},i=0,ote=false;T.innerHTML=kostra();
var O=T.querySelector('.okna'),RA=T.querySelector('.rada'),NA=T.querySelector('.nab'),LI=T.querySelector('.lst');
var okna=P.map(function(p,n){var d=document.createElement('div');d.className='okno';d.innerHTML='<img alt="">';O.appendChild(d);d.addEventListener('scroll',function(){if(ote&&n===i)zavri()});return d});
function off(n){return ((n-i+2+N)%%N)-2}
function obrazky(){okna.forEach(function(d,n){var u=I[obr(P[n].k,s)],im=d.firstChild;if(im.src!==u)im.src=u})}
function poloz(dx,jede,zmena){okna.forEach(function(d,n){var o=off(n),st=d._o==null?o:d._o;d.classList.toggle('jede',!!jede&&Math.abs(o)<=1&&Math.abs(st)<=1);d.style.transform='translateX('+(o*360+dx)+'px)';if(zmena)d._o=o})}
function kresli(){var k=P[i].k;RA.className='rada'+(k==='runar'?' ciste':'');RA.innerHTML=rada(k,s,ote);NA.innerHTML=nabidka(k);NA.classList.toggle('ote',ote)}
function zavri(){ote=false;NA.classList.remove('ote');var b=RA.querySelector('.sip');if(b)b.classList.remove('ote')}
function jdi(n,naraz){n=(n+N)%%N;if(n!==i)okna[n].scrollTop=0;i=n;ote=false;if(naraz){okna.forEach(function(d){d._o=null});}poloz(0,!naraz,true);kresli()}
window.__krok=function(d){jdi(i+d)};window.__stav=function(z){for(var x in z)s[x]=z[x];obrazky();kresli()};
window.__prvni=function(){s.den=false;s.cteni=false;obrazky();jdi(0,true);setTimeout(function(){ote=true;kresli()},350)};
window.__pozdrav=function(){jdi(0,true);LI.src=I.pozdrav;setTimeout(function(){LI.src=I.lista},4500)};
window.__kde=function(){return P[i].k+(ote?'+':'')};
RA.addEventListener('click',function(e){if(e.target.closest('.sip')){ote=!ote;kresli()}});
NA.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var n=P.findIndex(function(p){return p.k===b.dataset.k});if(n===i){zavri();return}var d=off(n);jdi(n,Math.abs(d)>1)});
var x0=null,y0,osa,t0;
O.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY;osa='';t0=Date.now()});
window.addEventListener('pointermove',function(e){if(x0===null)return;var dx=e.clientX-x0,dy=e.clientY-y0;if(!osa&&Math.abs(dx)+Math.abs(dy)>9){osa=Math.abs(dx)>Math.abs(dy)*1.2?'x':'y';if(ote)zavri()}if(osa==='x')poloz(dx,false)});
function konec(e){if(x0===null)return;var dx=e.clientX-x0,r=T.getBoundingClientRect(),y=(y0-r.top)*640/r.height;x0=null;
 if(osa==='x'){if(e.type!=='pointercancel'&&(Math.abs(dx)>80||(Math.abs(dx)>30&&Date.now()-t0<250)))jdi(i+(dx<0?1:-1));else poloz(0,true);return}
 if(osa||e.type==='pointercancel')return;if(ote){zavri();return}
 var k=P[i].k,yy=y+okna[i].scrollTop,v=function(a,b){return yy>=a&&yy<=b};
 if(k==='runar'&&!s.den&&v(485,550))jdi(5);
 else if(k==='runeday'&&!s.den&&v(245,308)){s.den=true;obrazky();kresli()}
 else if(k==='reading'&&!s.cteni&&v(780,845)){s.cteni=true;obrazky();okna[i].scrollTop=0;kresli()}
 else if(k==='reading'&&s.cteni&&v(715,772)){s.cteni=false;obrazky();okna[i].scrollTop=0;kresli()}}
window.addEventListener('pointerup',konec);window.addEventListener('pointercancel',konec);
window.addEventListener('keydown',function(e){if(e.key==='ArrowRight')jdi(i+1);if(e.key==='ArrowLeft')jdi(i-1)});
obrazky();jdi(0,true);
})();
/* ── všechny obrazovky ── */
[['runar',{},0,'Rúnar','Ráno, než je runa dne vytažená. Šipka je malá pod horní lištou, dole nic není.'],['runar',{den:1},0,'Rúnar, runa dne vytažená','Tlačítko zmizelo, do runy dne se jde posunem nebo přes šipku.'],['runar',{den:1},1,'Rozbalená nabídka','Šest míst v kruhu. Vlevo je to, co leží vlevo od Rúnara, vpravo to, co leží vpravo.'],['reading',{},0,'Rune Reading','První obrazovka vpravo od Rúnara. Místo dvou řad záložek jen název a šipka.'],['reading',{cteni:1},0,'Rune Reading: hotové čtení','„Aa“ je vpravo vedle šipky, jen tam, kde je co číst.'],['journal',{},0,'Journal',''],['collection',{},0,'Runes Collection','Všech 25 run se vejde bez posouvání.'],['liferune',{},0,'Life Rune',''],['runeday',{},0,'Rune of the Day','Před vytažením. První obrazovka vlevo od Rúnara.'],['runeday',{den:1},0,'Rune of the Day, vytažená','']].forEach(function(g){
 var d=document.createElement('div');d.className='kus';d.innerHTML='<h3>'+g[3]+'</h3><div class="mal"><div class="tel">'+kostra()+'</div></div><p>'+g[4]+'</p>';document.getElementById('gal').appendChild(d);
 var T=d.querySelector('.tel');T.querySelector('.okna').innerHTML='<div class="okno"><img alt="" src="'+I[obr(g[0],g[1])]+'"></div>';var r=T.querySelector('.rada');r.className='rada'+(g[0]==='runar'?' ciste':'');r.innerHTML=rada(g[0],g[1],g[2]);var n=T.querySelector('.nab');n.innerHTML=nabidka(g[0]);if(g[2])n.classList.add('ote');T.style.pointerEvents='none'});
[['runarpo','runar'],['formular','reading']].forEach(function(g){var d=document.createElement('div');d.className='pcobal';d.innerHTML='<div class="pc"><img alt="" src="'+I['pc_'+g[0]]+'"><div class="rada'+(g[1]==='runar'?' ciste':'')+'"><span class="str">‹</span>'+rada(g[1],{},0)+'<span class="str">›</span></div></div>';document.getElementById('pc').appendChild(d)});
''' % (json.dumps(I), json.dumps(IK), json.dumps(ZN))

HTML = '''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rúnar: pohyb do stran</title><style>%s</style></head><body>
<h1>Rúnar: pohyb do stran místo dolů</h1>
<p>Klikací model na malém telefonu (360 × 640). Táhni po obrazovce prstem nebo myší doleva a doprava, nebo ťukni na malou šipku nahoře.</p>
<div class="hore"><div class="tel" id="tel"></div>
<div class="vedle"><ul>
<li><b>Kruh:</b> Rúnar → Rune Reading → Journal → Runes Collection → Life Rune → Rune of the Day → zase Rúnar. Jde se oběma směry a nikde nekončí. Nejdál je to tři posuny.</li>
<li><b>Šipka</b> je na každé obrazovce na stejném místě. Ťuknutím se rozbalí nabídka.</li>
<li><b>Nabídka se sroluje</b> výběrem, ťuknutím vedle nebo posunem kterýmkoli směrem.</li>
<li><b>Posun nahoru a dolů</b> v obrazovce funguje dál. Směr se pozná hned na začátku pohybu.</li>
<li><b>Runa dne:</b> ťukni na RUNE OF THE DAY, vytáhni ji a vrať se k Rúnarovi. Tlačítko už tam není.</li>
<li><b>Hotové čtení zůstane:</b> ťukni dole na BEGIN THE READING, odejdi posunem pryč a vrať se.</li></ul>
<div class="ov"><button onclick="__krok(-1)">‹ posun</button><button onclick="__krok(1)">posun ›</button><button onclick="__prvni()">první spuštění appky</button><button onclick="__pozdrav()">uvítací zpráva</button><button onclick="__stav({den:false,cteni:false})">začít znovu</button></div>
<p style="margin-top:14px"><b>První spuštění:</b> nabídka se jednou rozbalí sama, aby nový člověk věděl, kam může jít. Přijde až po okně Where to start, které appka ukazuje už dnes. Pak už jen na ťuknutí.</p></div></div>
<h2>Všechny obrazovky</h2><div class="gal" id="gal"></div>
<h2>Na počítači</h2><p>Myší se do stran netáhne, vybíral by se tím text. Vedle šipky proto stojí ‹ a › a fungují i klávesy se šipkami.</p><div class="gal" id="pc"></div>
<script>%s</script></body></html>''' % (CSS, JS)
io.open(R + '2026-12-26-pohyb-do-stran.html', 'w', encoding='utf-8', newline='\n').write(HTML)
os.makedirs(R + '2026-12-26-pohyb-do-stran', exist_ok=True)
for n in ('posun_stranka.py', 'posun_zaklad.css'):
    shutil.copy(os.path.join(S, n), R + '2026-12-26-pohyb-do-stran/' + n)
print(round(len(HTML) / 1024), 'kB')
