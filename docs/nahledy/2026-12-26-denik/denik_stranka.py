# Návrh nového vzhledu deníku (W-13): živý model, data jsou ukázková, kresby run a písma z v2/.
import base64, io, json, os, re, shutil, subprocess
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(S, 'mer')
REPO = 'C:/Users/zkuku/Downloads/Runar-admin/'
OUT = REPO + 'docs/nahledy/2026-12-26-denik.html'


def b64(im, q=88):
    f = io.BytesIO()
    im.save(f, 'WEBP', quality=q, method=4)
    return 'data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode()


def font(n):
    return 'data:font/woff2;base64,' + base64.b64encode(io.open(REPO + 'v2/fonts/' + n, 'rb').read()).decode()


tel = Image.open(os.path.join(M, 'denik_posun_en_360x640.png')).convert('RGB')
I = {'telLista': b64(tel.crop((0, 0, 720, 96)), 92),
     'pcLista': b64(Image.open(os.path.join(M, 'runarpo_posun_en_1280x720.png')).convert('RGB').crop((0, 0, 1280, 50)), 92),
     'dnes': b64(tel.crop((0, 96, 720, 1280)))}
js = "const fs=require('fs');const s=fs.readFileSync(process.argv[1],'utf8');console.log(JSON.stringify(new Function(s+';return RUNE_SVGS')()))"
SV = {k: v for k, v in json.loads(subprocess.run(['node', '-e', js, REPO + 'v2/runar-svgs.js'], capture_output=True, encoding='utf-8', check=True).stdout).items() if k != 'Unknown'}   # Unknown = kámen neznámé životní runy, do 25 run nepatří
SYM = ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (k, v['vb'], v['paths']) for k, v in SV.items())
VB = {k: [float(x) for x in v['vb'].split()] for k, v in SV.items()}

HTML = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Journal: nový vzhled</title><style>
@font-face{font-family:Cinzel;src:url(__C1__) format('woff2');font-weight:400 900}
@font-face{font-family:Literata;src:url(__L1__) format('woff2');font-weight:200 900}
@font-face{font-family:Literata;font-style:italic;src:url(__L2__) format('woff2');font-weight:200 900}
*{box-sizing:border-box;margin:0;padding:0}body{background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h2{font-size:17px;font-weight:600;margin:34px 0 4px}.uv{margin:0 0 14px;color:#b7c5d3;max-width:56em}
.telefony{display:flex;flex-wrap:wrap;gap:22px}.sl{width:362px}.sl b{display:block;font-size:14.5px;font-weight:600}.sl i{display:block;font-style:normal;font-size:13.5px;line-height:1.45;color:#9db0c3;min-height:40px;margin-bottom:8px}
/* ---- appka ---- */
.ap{position:relative;width:360px;height:640px;overflow:hidden;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),radial-gradient(ellipse 60% 40% at 85% 100%,rgba(126,217,181,.04) 0%,transparent 50%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;outline:1px solid #2a3650;font-variant-numeric:lining-nums}
.ap .li{display:block;width:100%}.ap button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;text-align:left}
.ap button:focus-visible{outline:1px solid #FFBF00;outline-offset:2px}
.c{font-family:Cinzel,serif}.nv{position:relative;height:28px;display:flex;align-items:center;justify-content:center;gap:18px;font:11.5px Cinzel,serif;letter-spacing:1.8px;color:#FFBF00}
.nv svg{width:12px;height:6px;margin-left:8px;fill:none;stroke:currentColor;stroke-width:1.5}.nv .aa{position:absolute;right:16px;font-size:13px}.nv .st{font-size:22px;line-height:1}
.ap:not(.pc) .te{scrollbar-width:none}.te{height:564px;overflow-y:auto;padding:12px 18px 40px;scrollbar-width:thin;scrollbar-color:#2a3650 transparent}
.fl{display:flex;align-items:center;gap:17px;margin-bottom:6px}.fl button{font:10.5px Cinzel,serif;letter-spacing:1.1px;color:#8ba5c0;padding:8px 0 6px;border-bottom:1px solid transparent;white-space:nowrap}
.fl button.on{color:#FFBF00;border-color:#FFBF00}.fl .ru{margin-left:auto;padding:3px 0 3px 8px;opacity:.8}.fl .ru svg{display:block}.fl .ru.on{opacity:1;filter:drop-shadow(0 0 5px rgba(255,191,0,.6));border-color:transparent}
.pan{display:none;padding:12px 0 6px}.pan.ote{display:block}.mr{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.mr button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:7px 0 5px;border:1px solid rgba(46,74,112,.75);background:rgba(13,18,32,.6);font:9.5px Cinzel,serif;color:#8ba5c0}
.mr button[disabled]{opacity:.22;cursor:default}.mr button.on{border-color:#FFBF00;color:#FFBF00}
.obl{display:flex;flex-wrap:wrap;gap:6px 8px;margin-top:12px}.obl button{font:italic 14px Literata,serif;color:#8ba5c0;border:1px solid #2E4A70;padding:4px 10px}.obl button.on{color:#FFBF00;border-color:#FFBF00}
.ms{position:relative;display:flex;align-items:center;gap:14px;margin:20px 0 4px;font:11.5px Cinzel,serif;letter-spacing:3px;color:#FFBF00}
.ms::before,.ms::after{content:'';flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.55))}.ms::after{background:linear-gradient(to left,transparent,rgba(255,191,0,.55))}
.ms.pis::after{transform-origin:0 50%;animation:cara 1.7s .3s ease-in-out both}.ms .pe{position:absolute;width:22px;height:22px;right:0;top:-12px;fill:none;stroke:#FFBF00;stroke-width:1.3;stroke-linecap:round;opacity:0;animation:pero 2.3s .1s ease-in-out both}
@keyframes cara{from{transform:scaleX(0)}to{transform:none}}@keyframes pero{0%{right:33%;opacity:0}12%{right:33%;opacity:1}80%{right:-4px;opacity:1}100%{right:-4px;opacity:0}}
@media(prefers-reduced-motion:reduce){.ms.pis::after,.ms .pe{animation:none}}
.ap .za{display:grid;grid-template-columns:48px 1fr;gap:0 16px;width:100%;padding:16px 0;border-bottom:1px solid rgba(46,74,112,.38);align-items:center}
.za:last-child{border-bottom:0}.za .hl{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}.za .jm{font:14px Cinzel,serif;letter-spacing:2px;color:#FFBF00}
.za .da{margin-left:auto;font:10.5px Cinzel,serif;letter-spacing:.8px;color:#8ba5c0;white-space:nowrap}.za .da svg{width:13px;height:13px;vertical-align:-2px;margin-right:6px;fill:none;stroke:#D6A85C;stroke-width:1.4;stroke-linecap:round}
.za .ve{font:italic 15.5px/1.45 Literata,serif;color:#E6E2D8;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;text-wrap:pretty}.za .ve.mo{font-style:normal}
.za:hover .jm{color:#ffd65c}.za.vy{background:linear-gradient(to right,rgba(255,191,0,.09),transparent 80%);position:relative}.za.vy::before{content:'';position:absolute;left:-10px;top:0;bottom:0;width:2px;background:#FFBF00}
.ob{position:relative;width:48px;height:60px;display:flex;align-items:center;justify-content:center}.ob svg{position:absolute}.ob svg:only-child{position:static}
.zv{position:relative;margin-top:-6px}.zv .za{opacity:.16;pointer-events:none}.zv .za .ve{height:14px;width:80%;background:rgba(230,226,216,.35)}.zv .slo{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;font-size:14px;color:#8ba5c0}
.ap .bz{background:#FFBF00;color:#0a0c12;font:600 12.5px Cinzel,serif;letter-spacing:1.5px;padding:12px 20px}
.pr{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;font-size:16px;line-height:1.7;color:#8ba5c0;padding-bottom:60px}
/* otevřený záznam = obrazovka čtení */
.zp{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px;font:10.5px Cinzel,serif;letter-spacing:1.1px;color:#8ba5c0}.zp button{font:11.5px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00;padding:6px 12px 6px 0}
.bl{background:#0a0e18;padding:18px 14px 22px;margin:0 -4px 14px}.bl .jr{display:flex;align-items:center;gap:12px;margin-bottom:12px;font:20px Cinzel,serif;letter-spacing:3px;color:#FFBF00}
.bl .tx{font-size:17px;line-height:1.7;color:#E6E2D8}.bl .tx+.tx{margin-top:12px}.bl .my{margin:18px 8px 0;text-align:center;font:italic 16.3px/1.55 Literata,serif;color:#FFBF00;text-wrap:balance}.my svg{width:17px;height:17px;vertical-align:-2px;margin-right:8px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round}
.kr{display:flex;justify-content:center;gap:12px;margin:2px 0 18px}.kr span{display:flex;flex-direction:column;align-items:center;gap:6px;font:10.5px Cinzel,serif;letter-spacing:.6px;color:#D6A85C}
.ap .bv{display:block;width:100%;text-align:center;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:13px}
.pp{margin:22px 0 6px;font:11.5px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00}.pt{font-size:15.5px;line-height:1.6;color:#8ba5c0;font-style:italic;margin-bottom:8px}.po{font-size:17px;line-height:1.7;color:#E6E2D8}
.ap textarea{display:block;width:100%;background:none;border:0;border-bottom:1px solid #2E4A70;color:#F2F5F7;font:16px/1.5 Literata,serif;padding:6px 0;resize:none;outline:0}.ap textarea:focus{border-color:#FFBF00}.ap textarea::placeholder{color:#5f7690}
.so{display:flex;justify-content:space-between;margin-top:26px;padding-top:16px;border-top:1px solid rgba(255,191,0,.18)}.so button{display:flex;align-items:center;gap:10px;font:10.5px Cinzel,serif;letter-spacing:1.2px;color:#8ba5c0}
/* varianta B */
.mrb{display:grid;grid-template-columns:repeat(4,1fr);gap:16px 4px;padding:12px 0 6px}.mrb button{display:flex;flex-direction:column;align-items:center;gap:5px;font:9.5px Cinzel,serif;color:#D6A85C}.mrb small{font-size:10px;color:#8ba5c0}
/* počítač */
.obal{width:100%;max-width:1280px;overflow:hidden}.ap.pc{width:1280px;height:720px;transform-origin:0 0}.pc .dv{display:grid;grid-template-columns:410px 620px;gap:58px;justify-content:center;height:642px}
.pc .te{height:642px;padding:14px 16px 40px 12px}.pc .bl{padding:26px 28px 28px;margin:0 0 16px}.pc .bl .tx,.pc .po{font-size:18px}.pc .zp button{visibility:hidden}.pc .bv{width:auto;padding:12px 34px}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Journal: nový vzhled</h1>
<p class="uv">Všechno je živé: ťukni na záznam, na kámen vpravo nahoře, piš si poznámku. Texty čtení jsou jen ukázkové, jde o vzhled.</p>
<div class="telefony" id="t1"></div>
<h2>Na počítači: seznam vlevo, čtení vpravo</h2><p class="uv">Ťukni na záznam vlevo, otevře se vpravo.</p><div class="obal" id="pc"></div>
<h2>Ostatní stavy, druhá možnost a dnešek</h2><p class="uv"></p><div class="telefony" id="t2"></div>
<script>
var I=__I__,VB=__VB__,RUNY=Object.keys(VB);
var PERO='<svg class="PE" viewBox="0 0 24 24"><path d="M4.5 20.5L18.5 4.5M18.5 4.5C20.2 9.5 16.5 15.2 9.6 17.3M18.5 4.5C13.6 5.4 9.3 9.5 7.6 15.6M15.2 11.6L17.6 12.4M12.6 14.4L14.6 15.6M12.4 8.7L11.6 6.9"/></svg>';
var SLUN='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>';
function k(n,w,st){var v=VB[n];return '<svg width="'+w+'" height="'+(w*v[3]/v[2]).toFixed(1)+'" style="'+(st||'')+'"><use href="#r-'+n+'"/></svg>'}
var D=[
{m:'DECEMBER',d:'26 Dec',t:'den',r:['Fehu'],x:['Fehu is what can be counted, and what only grows when it moves. Something handed on today is not lost.'],p:'Paid back the old debt. Lighter.'},
{m:'DECEMBER',d:'25 Dec',t:'cteni',r:['Kenaz'],a:'Career & Creativity',x:['The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?'],v:'What waits until later still takes up room in the day.',q:'What does the half sentence stand for?',o:'It stands for what was already moving when something louder called. The kettle needs an answer at once. The page does not, and that is why it is the one left open.'},
{m:'DECEMBER',d:'23 Dec',t:'lagn',j:'NORNS',r:['Kenaz','Jera','Gebo'],x:['Kenaz is a small light. It reaches only a little way, but what it shows can be made, mended or changed. It lasts only while it is fed.','Jera gives it time. What was begun in that light ripens slowly.','Then Gebo opens the hand. Given, the light may go on burning, but in someone else’s way.'],v:'Keeping something alive and keeping it are not the same.'},
{m:'DECEMBER',d:'22 Dec',t:'den',r:['Isa'],x:['Isa holds things where they are. Under the ice the water has not stopped being water.'],p:''},
{m:'DECEMBER',d:'20 Dec',t:'cteni',r:['Ansuz'],a:'Love & Relationships',x:['Two people carry a table through a narrow door. Neither says which way to turn, and the table stops against the frame. One short word would do, but each of them is waiting to hear it from the other end. Who speaks first when both hands are full?'],v:'What stays unsaid because everyone already sees it?'},
{m:'DECEMBER',d:'12 Dec',t:'lagn',j:'COMPASS',r:['Ehwaz','Berkana','Algiz','Eihwaz','Nauthiz'],x:['Ehwaz at the centre: two who move well only while each answers the other. Behind it stands Berkana, something small that was given room to grow.','Above is Algiz, which sees where a line should be drawn. Below is Eihwaz, which holds on, even to an old way that no longer serves. Ahead is Nauthiz: the lack shows what was needed and what was only wished for.'],v:'What moves with you, and what do you only carry?'},
{m:'NOVEMBER',d:'28 Nov',t:'cteni',r:['Raidho'],a:'Career & Creativity',x:['The cart has a new wheel and the old one leans against the wall. The road is the same road, with the same stone in the same bend. The new wheel runs smoothly until it meets the stone. What changes when only one of four wheels is new?'],v:'A smoother ride does not move the stone.'},
{m:'NOVEMBER',d:'21 Nov',t:'den',r:['Laguz'],x:['Laguz moves before it can explain itself. The surface shows the wind, not the depth.'],p:'Called my sister without a reason.',z:'She had been about to call me.'},
{m:'NOVEMBER',d:'14 Nov',t:'cteni',r:['Hagalaz'],a:'Healing & Wellbeing',x:['Hail beats the garden flat and then stops as suddenly as it came. The beds are white, the stems are broken, and the fence still stands. Under the melting ice the ground is wet and open. What stands in the garden that was not planted there?'],v:'What the hail could not break was never the garden.'}];
function jm(e){return e.j||e.r[0].toUpperCase()}
function obr(e,w){if(!e.j)return '<span class="ob">'+k(e.r[0],w||42)+'</span>';
 var P=e.r.length===3?[[0,20],[17,20],[34,20]]:[[17,20],[0,20],[17,0],[17,40],[34,20]];
 return '<span class="ob">'+e.r.map(function(r,i){return k(r,14,'left:'+P[i][0]+'px;top:'+P[i][1]+'px')}).join('')+'</span>'}
function Den(el,o){o=o||{};var s={f:'all',r:'',a:'',pan:!!o.pan,ote:o.ote==null?-1:o.ote,y:0},zac=true;
 el.className='ap'+(o.pc?' pc':'');
 function vid(){return D.map(function(e,i){return i}).filter(function(i){var e=D[i];return(s.f==='all'||(s.f==='den')===(e.t==='den'))&&(!s.r||e.r.indexOf(s.r)>=0)&&(!s.a||(s.a==='Spreads'?!!e.j:e.a===s.a))})}
 function seznam(){if(o.prazdny)return '<div class="pr">'+k('Blank',74)+'<div>No rune readings recorded yet.<br>Draw your first rune.</div><button class="bz">RUNE READING</button></div>';
  var V=vid();if(o.free)V=V.slice(0,3);var h='<div class="fl">'+[['all','ALL'],['cteni','READINGS'],['den','RUNE OF THE DAY']].map(function(f){return '<button data-f="'+f[0]+'" class="'+(s.f===f[0]?'on':'')+'">'+f[1]+'</button>'}).join('')+'<button class="ru'+(s.pan||s.r||s.a?' on':'')+'" title="Runes">'+k(s.r||'Blank',19)+'</button></div>';
  var mam={};D.forEach(function(e){e.r.forEach(function(r){mam[r]=1})});
  h+='<div class="pan'+(s.pan?' ote':'')+'"><div class="mr">'+RUNY.map(function(r){return '<button data-r="'+r+'"'+(mam[r]?'':' disabled')+' class="'+(s.r===r?'on':'')+'">'+k(r,28)+r+'</button>'}).join('')+'</div><div class="obl">'+["Spreads", "Love & Relationships", "Purpose & Path", "Career & Creativity", "Healing & Wellbeing", "The Unseen", "Family & Home", "Inner Growth", "Crossroads & Decisions"].map(function(a){return '<button data-a="'+a+'" class="'+(s.a===a?'on':'')+'">'+a+'</button>'}).join('')+'</div></div>';
  var m='';V.forEach(function(i){var e=D[i];if(e.m!==m){if(o.b&&m)h+='</div>';h+='<div class="ms'+(m||!zac?'':' pis')+'">'+e.m+(m||!zac?'':PERO.replace('PE','pe'))+'</div>'+(o.b?'<div class="mrb">':'');m=e.m}
   if(o.b){h+='<button data-i="'+i+'">'+obr(e,44)+jm(e)+'<small>'+e.d+'</small></button>';return}
   var vl=e.t==='den'&&e.p;h+='<button class="za'+(o.pc&&s.ote===i?' vy':'')+'" data-i="'+i+'">'+obr(e)+'<span><span class="hl"><span class="jm">'+jm(e)+'</span><span class="da">'+(e.t==='den'?SLUN:'')+e.d+'</span></span><span class="ve'+(vl?' mo':'')+'">'+(vl?'“'+e.p+'”':e.v||e.x[0])+'</span></span></button>'});
  if(o.b)h+='</div>';if(o.free)h+='<div class="zv">'+[4,5,6].map(function(i){return '<div class="za">'+obr(D[i])+'<span><span class="ve"></span></span></div>'}).join('')+'<div class="slo">Your full journal opens with Rune Walker.<button class="bz">WALK ON AS RUNE WALKER</button></div></div>';
  if(!V.length)h+='<p style="text-align:center;color:#8ba5c0;margin-top:40px">Nothing here yet.</p>';return h}
 function zaznam(){var e=D[s.ote],V=vid(),p=V.indexOf(s.ote),h='<div class="zp"><button class="zpet">‹ BACK</button><span>'+(e.t==='den'?'RUNE OF THE DAY · ':'')+e.d.toUpperCase()+(e.a?' · '+e.a.toUpperCase():'')+'</span></div><div class="bl">';
  h+=e.j?'<div class="jr">'+e.j+'</div><div class="kr">'+e.r.map(function(r){return '<span>'+k(r,34)+r+'</span>'}).join('')+'</div>':'<div class="jr">'+k(e.r[0],24)+jm(e)+'</div>';
  h+=e.x.map(function(x){return '<p class="tx">'+x+'</p>'}).join('')+(e.v?'<p class="my">'+PERO.replace('class="PE" ','')+e.v+'</p>':'')+'</div>';
  if(e.t==='den')h+='<div class="pp">WHAT STAYED WITH YOU</div><textarea rows="2" placeholder="One line is enough.">'+(e.p||'')+'</textarea>'+(s.ote?'<div class="pp">LOOKING BACK</div><textarea rows="2">'+(e.z||'')+'</textarea>':'')+'<button class="bv" style="margin-top:18px">SAVE</button>';
  else h+='<button class="bv">HEAR THE READING</button>';
  if(e.q)h+='<div class="pp">YOU ASKED RÚNAR</div><p class="pt">'+e.q+'</p><p class="po">'+e.o+'</p>';
  var a=V[p+1],b=V[p-1];h+='<div class="so">'+(a!=null&&p>=0?'<button data-i="'+a+'">‹ '+k(D[a].r[0],20)+D[a].d.toUpperCase()+'</button>':'<span></span>')+(b!=null&&p>=0?'<button data-i="'+b+'">'+D[b].d.toUpperCase()+k(D[b].r[0],20)+' ›</button>':'<span></span>')+'</div>';return h}
 function kresli(){var t=el.querySelector('.te');if(t&&(o.pc||!t.dataset.z))s.y=t.scrollTop;var z=s.ote>=0;
  var nv='<div class="nv">'+(o.pc?'<span class="st">‹</span>':'')+'<span>JOURNAL<svg viewBox="0 0 12 6"><path d="M1 1l5 4 5-4"/></svg></span>'+(o.pc?'<span class="st">›</span>':'')+(z?'<span class="aa" style="'+(o.pc?'right:112px':'')+'">Aa</span>':'')+'</div>';
  el.innerHTML='<img class="li" alt="" src="'+(o.pc?I.pcLista:I.telLista)+'">'+nv+(o.pc?'<div class="dv"><div class="te">'+seznam()+'</div><div class="te" data-z="1">'+(z?zaznam():'')+'</div></div>':'<div class="te"'+(z?' data-z="1"':'')+'>'+(z?zaznam():seznam())+'</div>');
  if(o.pc||!z)el.querySelector('.te').scrollTop=s.y;zac=false}
 el.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.i!=null)s.ote=+d.i;else if(d.f){s.f=d.f;s.y=0}else if(b.classList.contains('ru'))s.pan=!s.pan;else if(d.r){s.r=s.r===d.r?'':d.r}else if(d.a){s.a=s.a===d.a?'':d.a}else if(b.classList.contains('zpet'))s.ote=-1;else return;kresli()});
 el.addEventListener('input',function(ev){if(ev.target===el.querySelector('textarea'))D[s.ote].p=ev.target.value;else if(ev.target.tagName==='TEXTAREA')D[s.ote].z=ev.target.value});kresli()}
function tel(kam,b,i,o){var x=document.createElement('div');x.className='sl';x.innerHTML='<b>'+b+'</b><i>'+i+'</i><div></div>';document.getElementById(kam).appendChild(x);if(o)Den(x.lastChild,o);else x.lastChild.outerHTML='<div class="ap"><img class="li" src="'+I.telLista+'"><img style="width:360px" src="'+I.dnes+'"></div>'}
tel('t1','1. Deník','Cesta z kamenů. U každého věta, kterou čtení zanechalo.',{});
tel('t1','2. Výběr runy','Kámen vpravo nahoře otevře Kolekci: svítí runy, které už přišly.',{pan:1});
tel('t1','3. Otevřené čtení','Stejná podoba jako čtení samo. Dole předchozí a další.',{ote:1});
tel('t1','4. Otevřená runa dne','Totéž, navíc tvoje poznámka a ohlédnutí.',{ote:7});
var P=document.createElement('div');document.getElementById('pc').appendChild(P);Den(P,{pc:1,ote:1});
tel('t2','5. Účet zdarma','Poslední čtení, starší jen tuší pod závojem.',{free:1});
tel('t2','6. Prázdný deník','Prázdný kámen čeká na první runu.',{prazdny:1});
tel('t2','7. Druhá možnost: jen kameny','Víc záznamů najednou, ale nevíš, o čem byly.',{b:1});
tel('t2','Dnes','Rámečky, tři rozbalovací pole a uťaté začátky čtení.');
function vel(){var o=P.parentNode,z=Math.min(1,o.clientWidth/1280);P.style.transform='scale('+z+')';o.style.height=720*z+'px'}onresize=vel;vel();
</script></body></html>'''
for a, b in (('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')), ('__L2__', font('literata-italic-latin.woff2')),
             ('__SYM__', SYM), ('__VB__', json.dumps(VB)), ('__I__', json.dumps(I))):
    HTML = HTML.replace(a, b)
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(HTML)
os.makedirs(REPO + 'docs/nahledy/2026-12-26-denik', exist_ok=True)
shutil.copy(__file__, REPO + 'docs/nahledy/2026-12-26-denik/denik_stranka.py')
print(round(len(HTML) / 1024), 'kB', list(VB)[:30])
