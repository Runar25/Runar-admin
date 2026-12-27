# Návrh W-16: sousední runy nahoře vedle vybrané, otáčení prstem. Živý model; texty, kresby a písma z v2/ (git HEAD), EN.
import base64, io, json, os, subprocess
S = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(S, '..', '..', '..'))
OUT = os.path.join(S, '..', '2026-12-27-stojan.html')
JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const SV=new Function(g('runar-svgs.js')+';return RUNE_SVGS')(), U=new Function(g('runar-translations.js')+';return UI_TEXT')().en;
const R=new Function(g('runar-runes.js')+';return RUNES')();
console.log(JSON.stringify({sv:SV,r:R.map(r=>({n:r.n,k:r.k,s:U.coll_shape[r.n],t:U.coll_rune[r.n]}))}));
"""
D = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
assert len(D['r']) == 25 and all(len(r['t']) == 4 and r['s'] for r in D['r'])
SYM = ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
VB = {r['n']: [float(x) for x in D['sv'][r['n']]['vb'].split()] for r in D['r']}


def font(n):
    b = subprocess.run(['git', 'show', 'HEAD:v2/fonts/' + n], cwd=REPO, capture_output=True, check=True).stdout
    return 'data:font/woff2;base64,' + base64.b64encode(b).decode()


HTML = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Otáčení run v Runes Collection</title><style>
@font-face{font-family:Cinzel;src:url(__C1__) format('woff2');font-weight:400 900}
@font-face{font-family:Literata;src:url(__L1__) format('woff2');font-weight:200 900}
@font-face{font-family:Literata;font-style:italic;src:url(__L2__) format('woff2');font-weight:200 900}
*{box-sizing:border-box;margin:0;padding:0}body{background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}.uv{margin:0 0 18px;color:#b7c5d3;max-width:58em}
.telefony{display:flex;flex-wrap:wrap;gap:28px}.sl{width:390px;max-width:100%}.sl b{display:block;font-size:14.5px;font-weight:600}.sl i{display:block;font-style:normal;font-size:13.5px;line-height:1.45;color:#9db0c3;min-height:60px;margin-bottom:8px}
.ap{position:relative;width:390px;max-width:100%;height:760px;overflow:hidden;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;outline:1px solid #2a3650;font-variant-numeric:lining-nums}
.ap button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.li{height:46px;display:flex;align-items:center;gap:16px;padding:0 16px;font:11.5px Cinzel,serif;letter-spacing:2.5px;color:#D6A85C;background:#080b12}.li span:first-child{margin-right:auto}.li .kr{width:21px;height:21px;border:1px solid #FFBF00;border-radius:50%;font-size:10px;letter-spacing:0;display:flex;align-items:center;justify-content:center;color:#FFBF00}
.li .ha{width:22px;height:13px;border-top:1.5px solid #D6A85C;border-bottom:1.5px solid #D6A85C;position:relative}.li .ha::after{content:'';position:absolute;left:0;right:0;top:4.5px;height:1.5px;background:#D6A85C}
.nv{position:relative;height:28px;display:flex;align-items:center;justify-content:center;font:10.5px Cinzel,serif;letter-spacing:1.6px;color:#FFBF00;background:#080b12}.nv svg{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.nv .si{width:12px;height:6px;margin-left:8px}.nv .aa{position:absolute;right:16px;font-size:13px;letter-spacing:0}.nv .zp{position:absolute;left:16px;font-size:11.5px;letter-spacing:1.5px}.nv .zp svg{width:6px;height:11px;margin-right:9px;vertical-align:-1px}
.te{height:686px;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;padding-bottom:56px}
.cl{padding:0 18px;transition:opacity .16s}.cl.me{opacity:0}
.tx{font-size:18px;line-height:1.7;color:#E6E2D8}.tx+.tx{margin-top:14px}.ca{width:34px;height:1px;background:linear-gradient(to right,#FFBF00,transparent);margin:20px 0}
.ot{margin:22px 8px 0;text-align:center;font:italic 17.3px/1.55 Literata,serif;color:#FFBF00;text-wrap:balance}
.ap .bv{display:block;width:100%;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:14px;margin-top:28px}
.na{text-align:center;font:24px/1.2 Cinzel,serif;letter-spacing:6px;margin-right:-6px;color:#FFBF00;text-transform:uppercase}
.kw{margin:8px 18px 24px;font-size:14px;line-height:1.5;color:#8ba5c0;text-align:center;text-wrap:balance;min-height:42px}
/* 1 stojan */
.st{position:relative;height:190px;touch-action:pan-y;cursor:grab;user-select:none;outline:0}.st.tah,.kh.tah{cursor:grabbing}
.st:focus-visible,.kh:focus-visible{box-shadow:inset 0 0 0 1px rgba(255,191,0,.5)}
.st div{position:absolute;left:50%;top:94px;width:0;height:0;will-change:transform}.st svg{position:absolute;transform:translate(-50%,-50%)}
.st span{position:absolute;top:0;left:0;transform:translateX(-50%);font:10.5px Cinzel,serif;letter-spacing:.8px;color:#8ba5c0;text-transform:uppercase;white-space:nowrap}
/* 2 celý kruh */
.kh{position:relative;height:372px;touch-action:none;cursor:grab;user-select:none;outline:0}.kh>div{position:absolute;left:50%;top:186px;width:0;height:0}.kh svg{position:absolute;transform:translate(-50%,-50%)}
.kh .str{top:166px}.kh .na{position:absolute;left:0;right:0;top:238px;font-size:20px;letter-spacing:4px;margin-right:-4px}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Runes Collection: otáčení run nahoře</h1>
<p class="uv">Je to živé, zkus to prstem nebo myší. Táhni po kamenech do strany, nebo ťukni na kámen vedle. Text se vymění, až se runa ustálí.</p>
<div class="telefony" id="t"></div>
<script>
var R=__R__,VB=__VB__,N=25;
function k(n,w){var v=VB[n];return '<svg width="'+w+'" height="'+(w*v[3]/v[2]).toFixed(1)+'"><use href="#r-'+n+'"/></svg>'}
function m(i){return ((i%N)+N)%N}
function lista(){return '<div class="li"><span>RÚNAR</span><span>KUKY ▾</span><span class="kr">10</span><span class="ha"></span></div><div class="nv"><span class="zp"><svg viewBox="0 0 6 11"><path d="M5 1L1 5.5L5 10"/></svg>BACK</span><span>RUNES COLLECTION<svg class="si" viewBox="0 0 12 6"><path d="M1 1l5 4 5-4"/></svg></span><span class="aa">Aa</span></div>'}
function text(r){return '<p class="tx">'+r.s+'</p><div class="ca"></div>'+r.t.slice(0,3).map(function(x){return '<p class="tx">'+x+'</p>'}).join('')+'<p class="ot">'+r.t[3]+'</p><button class="bv">HEAR RÚNAR SPEAK</button>'}
function po(d,a){d=Math.min(Math.abs(d),a.length-1);var i=Math.floor(d),f=d-i;return a[i]+(i+1<a.length?(a[i+1]-a[i])*f:0)}
/* společné: poloha p (desetinné číslo runy) sleduje prst, po puštění dojede na celou runu */
function Otoc(el,start,kresli){
 var plocha=el.querySelector('.st,.kh'),na=el.querySelector('.na'),kw=el.querySelector('.kw'),cl=el.querySelector('.cl'),p=start,jm=-1,tx=start,an=0,jede=null;
 function ukaz(){var i=m(Math.round(p));if(i!==jm){jm=i;na.textContent=R[i].n;kw.textContent=R[i].k}kresli(p)}
 function usad(){jede=null;var i=m(Math.round(p));p=i;ukaz();if(i===tx)return;tx=i;cl.classList.add('me');setTimeout(function(){cl.innerHTML=text(R[i]);cl.classList.remove('me')},160)}
 function jed(cil){cancelAnimationFrame(an);jede=cil;var z=p,t0=performance.now(),d=Math.min(620,260+90*Math.abs(cil-z));(function krok(t){var x=Math.min(1,Math.max(0,(t-t0)/d)),e=1-Math.pow(1-x,3);p=z+(cil-z)*e;ukaz();if(x<1)an=requestAnimationFrame(krok);else usad()})(t0)}
 var s=null;
 plocha.addEventListener('pointerdown',function(e){cancelAnimationFrame(an);jede=null;s={x:e.clientX,y:e.clientY,p:p,l:p,t:performance.now(),v:0,h:false,o:plocha.uhel?plocha.uhel(e):0};plocha.setPointerCapture(e.pointerId)});
 plocha.addEventListener('pointermove',function(e){if(!s)return;if(!s.h&&Math.hypot(e.clientX-s.x,e.clientY-s.y)<6)return;if(!s.h){s.h=true;plocha.classList.add('tah')}
  if(plocha.uhel){var u=plocha.uhel(e),du=u-s.o;if(du>Math.PI)du-=2*Math.PI;if(du<-Math.PI)du+=2*Math.PI;s.o=u;p-=du/(2*Math.PI)*N}else p=s.p-(e.clientX-s.x)/112;
  var t=performance.now(),dt=t-s.t;if(dt>8){s.v=.6*s.v+.4*(p-s.l)/dt;s.l=p;s.t=t}ukaz()});
 function konec(e){if(!s)return;var q=s;s=null;plocha.classList.remove('tah');if(q.h){var v=performance.now()-q.t>90?0:q.v,c=Math.round(p+Math.max(-6,Math.min(6,v*170)));jed(c)}else if(e.type==='pointerup'){var kam=plocha.ktera(e,p);jed(kam)}}
 plocha.addEventListener('pointerup',konec);plocha.addEventListener('pointercancel',konec);
 plocha.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();jed((jede===null?Math.round(p):jede)+d)}});
 cl.innerHTML=text(R[start]);ukaz()}
function tel(b,i,vnitrek){var x=document.createElement('div');x.className='sl';x.innerHTML='<b>'+b+'</b><i>'+i+'</i><div class="ap">'+lista()+'<div class="te">'+vnitrek+'</div></div>';document.getElementById('t').appendChild(x);return x.lastChild}
var START=R.findIndex(function(r){return r.n==='Eihwaz'});
/* 1 stojan: vybraná velká uprostřed, sousedé menší, další mizí za okrajem */
var a=tel('1. Stojan (doporučuju)','Vybraná runa velká uprostřed, sousedé vedle ní. Rychlejší švih přeskočí několik run, za poslední je zase první.','<div class="st" tabindex="0" aria-label="Runes"></div><div class="na"></div><div class="kw"></div><div class="cl"></div>');
(function(){var st=a.querySelector('.st'),X=[0,122,190,236],Z=[1,.5,.34,.26],O=[1,.62,.26,0],kusy=R.map(function(r){var d=document.createElement('div');d.innerHTML=k(r.n,104)+'<span>'+r.n+'</span>';st.appendChild(d);return {d:d,s:d.firstChild,j:d.lastChild,v:104*VB[r.n][3]/VB[r.n][2]}});
 st.ktera=function(e,p){var x=e.clientX-st.getBoundingClientRect().left-st.clientWidth/2;return Math.round(p)+(Math.abs(x)<62?0:Math.abs(x)<158?Math.sign(x):2*Math.sign(x))};
 Otoc(a,START,function(p){kusy.forEach(function(q,i){var o=i-p;o=((o+N/2)%N+N)%N-N/2;var d=Math.abs(o);if(d>=3){q.d.style.display='none';return}q.d.style.display='';var z=po(d,Z);
  q.d.style.transform='translateX('+(Math.sign(o)*po(d,X)).toFixed(1)+'px)';q.s.style.transform='translate(-50%,-50%) scale('+z.toFixed(3)+')';q.s.style.opacity=po(d,O);
  q.j.style.top=(q.v*z/2+9).toFixed(1)+'px';q.j.style.opacity=Math.max(0,1-Math.abs(d-1)*2.2)})})})();
/* 2 celý kruh */
var b=tel('2. Celý kruh 25 run','Všechny runy naráz. Kameny jsou malé, kruh zabere půl obrazovky a text začíná až pod ním.','<div class="kh" tabindex="0" aria-label="Runes"><div class="str"></div><p class="na"></p></div><div class="kw"></div><div class="cl"></div>');
(function(){var kh=b.querySelector('.kh'),str=b.querySelector('.str'),V=154,byla=-1,kusy=R.map(function(r){var d=document.createElement('div');d.innerHTML=k(r.n,25);kh.appendChild(d);return {d:d,s:d.firstChild}});
 function bod(e){var q=kh.getBoundingClientRect();return [e.clientX-q.left-q.width/2,e.clientY-q.top-186]}
 kh.uhel=function(e){var q=bod(e);return Math.atan2(q[1],q[0])};
 kh.ktera=function(e,p){var q=bod(e);if(Math.hypot(q[0],q[1])<110)return Math.round(p);var u=Math.atan2(q[0],-q[1])/(2*Math.PI)*N;return Math.round(p+u)};
 Otoc(b,START,function(p){var i0=m(Math.round(p));if(i0!==byla){byla=i0;str.innerHTML=k(R[i0].n,84)}kusy.forEach(function(q,i){var o=i-p;o=((o+N/2)%N+N)%N-N/2;var u=o/N*2*Math.PI,d=Math.abs(o);q.d.style.transform='translate('+(V*Math.sin(u)).toFixed(1)+'px,'+(-V*Math.cos(u)).toFixed(1)+'px)';q.s.style.transform='translate(-50%,-50%) scale('+po(d,[1.3,1,1]).toFixed(3)+')';q.s.style.opacity=po(d,[1,.75,.6]);q.s.style.filter=d<.5?'drop-shadow(0 0 6px rgba(255,191,0,.7))':''})})})();
</script></body></html>'''
for x, y in (('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')), ('__L2__', font('literata-italic-latin.woff2')),
             ('__SYM__', SYM), ('__VB__', json.dumps(VB)), ('__R__', json.dumps(D['r'], ensure_ascii=False).replace('</', '<\\/'))):
    HTML = HTML.replace(x, y)
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(HTML)
print(round(len(HTML) / 1024), 'kB')
