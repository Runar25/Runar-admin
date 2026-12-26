# Návrh nového vzhledu Runes Collection (W-14): živý model. Texty, kresby run a písma jsou z v2/ (git HEAD),
# mluvené texty z produkce (hlas.json: co appka v Kolekci opravdu přehrává, EN, 2026-12-26).
import base64, io, json, os, subprocess
S = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(S, '..', '..', '..'))
OUT = os.path.join(REPO, 'docs', 'nahledy', '2026-12-26-kolekce.html')

JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const SV=new Function(g('runar-svgs.js')+';return RUNE_SVGS')(), U=new Function(g('runar-translations.js')+';return UI_TEXT')().en;
const R=new Function(g('runar-runes.js')+';return RUNES')();
console.log(JSON.stringify({sv:SV,r:R.map(r=>({n:r.n,k:r.k,s:U.coll_shape[r.n],t:U.coll_rune[r.n]}))}));
"""
D = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
HLAS = json.load(io.open(os.path.join(S, 'hlas.json'), encoding='utf-8'))
for r in D['r']:
    r['h'] = HLAS[r['n']]
    assert len(r['t']) == 4 and r['s'] and r['h'], r['n']
assert len(D['r']) == 25
SYM = ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
VB = {r['n']: [float(x) for x in D['sv'][r['n']]['vb'].split()] for r in D['r']}


def font(n):
    b = subprocess.run(['git', 'show', 'HEAD:v2/fonts/' + n], cwd=REPO, capture_output=True, check=True).stdout
    return 'data:font/woff2;base64,' + base64.b64encode(b).decode()


HTML = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Runes Collection: nový vzhled</title><style>
@font-face{font-family:Cinzel;src:url(__C1__) format('woff2');font-weight:400 900}
@font-face{font-family:Literata;src:url(__L1__) format('woff2');font-weight:200 900}
@font-face{font-family:Literata;font-style:italic;src:url(__L2__) format('woff2');font-weight:200 900}
*{box-sizing:border-box;margin:0;padding:0}body{background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h2{font-size:17px;font-weight:600;margin:38px 0 4px}.uv{margin:0 0 14px;color:#b7c5d3;max-width:58em}
.telefony{display:flex;flex-wrap:wrap;gap:24px}.sl{width:390px;max-width:100%}.sl b{display:block;font-size:14.5px;font-weight:600}.sl i{display:block;font-style:normal;font-size:13.5px;line-height:1.45;color:#9db0c3;min-height:40px;margin-bottom:8px}
/* ---- appka ---- */
.ap{position:relative;width:390px;max-width:100%;height:760px;overflow:hidden;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),radial-gradient(ellipse 60% 40% at 85% 100%,rgba(126,217,181,.04) 0%,transparent 50%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;outline:1px solid #2a3650;font-variant-numeric:lining-nums}
.ap button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}.ap button:focus-visible{outline:1px solid #FFBF00;outline-offset:2px}
.li{height:46px;display:flex;align-items:center;gap:16px;padding:0 16px;font:11.5px Cinzel,serif;letter-spacing:2.5px;color:#D6A85C;background:#080b12}.li span:first-child{margin-right:auto}.li .kr{width:21px;height:21px;border:1px solid #FFBF00;border-radius:50%;font-size:10px;letter-spacing:0;display:flex;align-items:center;justify-content:center;color:#FFBF00}
.li .ha{width:22px;height:13px;border-top:1.5px solid #D6A85C;border-bottom:1.5px solid #D6A85C;position:relative}.li .ha::after{content:'';position:absolute;left:0;right:0;top:4.5px;height:1.5px;background:#D6A85C}
.nv{position:relative;height:28px;display:flex;align-items:center;justify-content:center;gap:22px;font:11.5px Cinzel,serif;letter-spacing:1.8px;color:#FFBF00;background:#080b12}
.nv svg{width:12px;height:6px;margin-left:8px;fill:none;stroke:currentColor;stroke-width:1.5}.nv .aa{position:absolute;right:16px;font-size:13px;letter-spacing:0}.nv .st{font-size:20px;line-height:1}
.te{height:686px;overflow-y:auto;padding:16px 18px 48px;scrollbar-width:none}
/* mřížka: kameny bez rámečků */
.mr{display:grid;grid-template-columns:repeat(5,1fr);gap:20px 4px;padding-top:6px}
.mr button{display:flex;flex-direction:column;align-items:center;gap:7px;font:10.5px Cinzel,serif;letter-spacing:.2px;color:#8ba5c0;padding:2px 0;-webkit-tap-highlight-color:transparent}
.mr svg{display:block;opacity:.86;transition:opacity .2s,filter .2s}.mr button:hover svg{opacity:1;filter:drop-shadow(0 0 5px rgba(255,191,0,.35))}.mr button:hover{color:#F2F5F7}
.mr button.on svg{opacity:1;filter:drop-shadow(0 0 7px rgba(255,191,0,.65))}.mr button.on{color:#FFBF00}.mr button.za{opacity:.28}
/* hlavička runy: všude, kde je tématem runa sama */
.hr{display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 0 24px}.hr .na{margin-top:16px;font:24px/1.2 Cinzel,serif;letter-spacing:6px;margin-right:-6px;color:#FFBF00;text-transform:uppercase}
.hr .kw{margin-top:8px;font-size:14px;line-height:1.5;color:#8ba5c0;text-wrap:balance}.hr .nad{margin-bottom:16px;font:11.5px Cinzel,serif;letter-spacing:2px;color:#8ba5c0}
.tx{font-size:18px;line-height:1.7;color:#E6E2D8}.tx+.tx{margin-top:14px}.ca{width:34px;height:1px;background:linear-gradient(to right,#FFBF00,transparent);margin:20px 0}
.ot{margin:22px 8px 0;text-align:center;font:italic 17.3px/1.55 Literata,serif;color:#FFBF00;text-wrap:balance}
.nv .zpet{position:absolute;left:4px;top:-8px;height:44px;padding:0 12px;font:11.5px Cinzel,serif;letter-spacing:1.5px;color:#FFBF00}.nv .zpet svg{width:6px;height:11px;margin:0 9px 0 0;vertical-align:-1px;stroke-linecap:round;stroke-linejoin:round}
.ap .bv{display:block;width:100%;text-align:center;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:14px;margin-top:28px}.ap .bv:hover{border-color:#FFBF00;color:#FFBF00}
.hl{margin-top:28px}.pl{display:flex;align-items:center;gap:14px;font:12px Cinzel,serif;color:#D6A85C;margin-bottom:14px}.pl svg{width:20px;height:20px;fill:none;stroke:#FFBF00;stroke-width:1.4}.pl i{flex:1;height:9px;border:1px solid #D6A85C;position:relative}.pl i::before{content:'';position:absolute;left:0;top:0;bottom:0;width:8%;background:rgba(255,191,0,.4)}
.so{display:flex;justify-content:space-between;margin-top:28px;padding-top:12px;border-top:1px solid rgba(255,191,0,.18)}.so button{display:flex;align-items:center;gap:10px;padding:8px 0;font:10.5px Cinzel,serif;letter-spacing:1.2px;color:#8ba5c0;text-transform:uppercase}.so button:hover{color:#FFBF00}
/* tah */
.rz{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.rz span{flex:1 0 28%;text-align:center;border:1px solid #2E4A70;color:#8ba5c0;font:11.5px Cinzel,serif;letter-spacing:1.5px;padding:10px 4px}.rz span.on{border-color:#FFBF00;color:#FFBF00}
.po{text-align:center;font-size:14px;color:#FFBF00;margin-bottom:14px}.ap .bt{display:block;width:100%;border:1px solid #FFBF00;color:#FFBF00;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:13px;margin-top:24px}
.vy{font-size:14px;line-height:1.55;color:#8ba5c0;text-align:center;margin:30px 14px 0;text-wrap:balance}
/* dnes */
.dn .mr{gap:6px;padding:0}.dn .mr button{border:1px solid #2E4A70;background:#0d1220;padding:9px 0 7px;gap:5px}.dn .mr svg{filter:none!important}.dn .mr button.on{border-color:#FFBF00;background:rgba(255,191,0,.1)}
.dn .ra{margin-top:12px;background:#12161f;border:1px solid #FFBF00;padding:16px 14px}.dn .ra h4{font:20px Cinzel,serif;letter-spacing:3px;color:#FFBF00}.dn .ra em{display:block;font-size:14px;color:#d9a30a;margin-bottom:12px}.dn .ra svg{float:left;margin:4px 14px 4px 0}.dn .lb{font:11.5px Cinzel,serif;letter-spacing:2px;color:#FFBF00;margin:0 0 10px}
/* počítač */
.obal{width:100%;max-width:1280px;overflow:hidden}.ap.pc{width:1280px;max-width:none;height:760px;transform-origin:0 0}.pc .li,.pc .nv{padding:0 96px}.pc .nv .aa{right:110px}
.pc .dv{display:grid;grid-template-columns:430px 600px;gap:64px;justify-content:center}.pc .te{padding:24px 14px 48px}.pc .te.v{scrollbar-width:thin;scrollbar-color:#2a3650 transparent}.pc .mr{gap:24px 6px}.pc .bv{width:auto;padding:13px 36px;margin-left:auto;margin-right:auto}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Runes Collection: nový vzhled</h1>
<p class="uv">Je to živé: ťukni na runu, na ‹ BACK, na HEAR RÚNAR SPEAK (ukáže text, hlas tu nehraje) i na předchozí a další runu dole. Texty jsou ty, které má appka dnes.</p>
<div class="telefony" id="t1"></div>
<h2>Na počítači: runy vlevo, runa vpravo</h2><p class="uv">Ťukni na runu vlevo.</p><div class="obal" id="pc"></div>
<h2>Kde se runa ukazuje ještě</h2><p class="uv">Stejný kámen, stejné jméno, stejné místo. Text u obou obrazovek je jen ukázka.</p><div class="telefony" id="t2"></div>
<script>
var R=__R__,VB=__VB__,X={};R.forEach(function(r,i){X[r.n]=i});
var SIP='<svg viewBox="0 0 12 6"><path d="M1 1l5 4 5-4"/></svg>';
function k(n,w,st){var v=VB[n];/* st: v mřížce stejná výška, ať jména stojí v řádce */return '<svg width="'+w+'" height="'+(st?w*88/72:w*v[3]/v[2]).toFixed(1)+'"><use href="#r-'+n+'"/></svg>'}
function lista(n,pc,aa,zp){return '<div class="li"><span>RÚNAR</span><span>KUKY ▾</span><span class="kr">75</span><span class="ha"></span></div><div class="nv">'+(zp?'<button class="zpet"><svg viewBox="0 0 6 11"><path d="M5 1L1 5.5L5 10"/></svg>BACK</button>':'')+(pc?'<span class="st">‹</span>':'')+'<span>'+n+SIP+'</span>'+(pc?'<span class="st">›</span>':'')+(aa?'<span class="aa">Aa</span>':'')+'</div>'}
function mriz(on,w,zam){return '<div class="mr">'+R.map(function(r,i){return '<button data-i="'+i+'" class="'+(on===i?'on':'')+(zam&&zam.indexOf(r.n)<0?' za':'')+'">'+k(r.n,w,1)+r.n+'</button>'}).join('')+'</div>'}
function hlavicka(r,nad,bezkw){return '<div class="hr">'+(nad?'<div class="nad">'+nad+'</div>':'')+k(r.n,104)+'<div class="na">'+r.n+'</div>'+(bezkw?'':'<div class="kw">'+r.k+'</div>')+'</div>'}
function runa(i,h){var r=R[i],a=(i+24)%25,b=(i+1)%25;
 return hlavicka(r)+'<p class="tx">'+r.s+'</p><div class="ca"></div>'+r.t.slice(0,3).map(function(x){return '<p class="tx">'+x+'</p>'}).join('')+'<p class="ot">'+r.t[3]+'</p>'
 +(h?'<div class="hl"><div class="pl"><svg viewBox="0 0 24 24"><path d="M9 18V5l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>0:01<i></i>0:20</div><p class="tx">'+r.h+'</p></div>':'<button class="bv">HEAR RÚNAR SPEAK</button>')
 +'<div class="so"><button data-i="'+a+'">‹ '+k(R[a].n,20)+R[a].n+'</button><button data-i="'+b+'">'+R[b].n+k(R[b].n,20)+' ›</button></div>'}
function Kol(el,o){var s={i:o.i==null?-1:o.i,h:false,y:0};el.className='ap'+(o.pc?' pc':'');
 function kresli(nahoru){
  if(o.pc){var v=el.querySelector('.v'),y=v&&!nahoru?v.scrollTop:0;el.innerHTML=lista('RUNES COLLECTION',1,1)+'<div class="dv"><div class="te">'+mriz(s.i,56)+'</div><div class="te v">'+runa(s.i,s.h)+'</div></div>';el.querySelector('.v').scrollTop=y;return}
  var t=el.querySelector('.te'),z=t?t.scrollTop:0,byla=t&&t.dataset.r;if(t&&!byla)s.y=z;
  el.innerHTML=lista('RUNES COLLECTION',0,s.i>=0,s.i>=0)+'<div class="te"'+(s.i>=0?' data-r="1"':'')+'>'+(s.i>=0?runa(s.i,s.h):mriz(s.zvol,50))+'</div>';
  el.querySelector('.te').scrollTop=s.i<0?s.y:(nahoru?0:z)}
 el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.i!=null){s.i=s.zvol=+b.dataset.i;s.h=false;kresli(true)}else if(b.classList.contains('zpet')){s.i=-1;kresli(true)}else if(b.classList.contains('bv')){s.h=true;kresli()}});kresli(true)}
function tel(kam,b,i,f){var x=document.createElement('div');x.className='sl';x.innerHTML='<b>'+b+'</b><i>'+i+'</i><div class="ap"></div>';document.getElementById(kam).appendChild(x);var e=x.lastChild;if(typeof f==='string')e.innerHTML=f;else Kol(e,f);return e}
var dg=R[X.Dagaz];
tel('t1','1. Kolekce','Kameny bez rámečků, větší. Vybraný se rozzáří.',{});
tel('t1','2. Otevřená runa','Celá obrazovka místo okna pod mřížkou. ‹ BACK zůstává nahoře i po sjetí dolů.',{i:X.Dagaz});
tel('t1','Dnes','Runa v rámečku, okno v rámečku, tři nadpisy a kámen dvakrát.',lista('RUNES COLLECTION',0,1)+'<div class="te dn">'+mriz(X.Dagaz,40)+'<div class="ra"><h4>Dagaz</h4><em>'+dg.k+'</em>'+k('Dagaz',56)+'<p class="tx">'+dg.s+'</p><div class="ca" style="clear:both"></div><p class="lb">♪ RUNE READING</p><p class="tx">'+dg.h+'</p><div class="ca"></div><p class="lb">✦ HOW RÚNAR SEES THE RUNE</p>'+dg.t.map(function(x){return '<p class="tx">'+x+'</p>'}).join('')+'</div></div>');
var P=document.createElement('div');document.getElementById('pc').appendChild(P);Kol(P,{pc:1,i:X.Dagaz});
tel('t2','3. Tah runy','Tatáž mřížka jako v Kolekci.',lista('RUNE READING',0,0,1)+'<div class="te"><div class="rz"><span class="on">SINGLE RUNE</span><span>NORNS</span><span>COMPASS</span><span>HORSESHOE</span><span>YGGDRASIL</span></div><p class="po">This reading costs 1 rune reading.</p>'+mriz(-1,46)+'<button class="bt">LET THE RUNES DECIDE</button></div>');
var kn=R[X.Kenaz],telo=kn.t.map(function(x){return '<p class="tx">'+x+'</p>'}).join('');
tel('t2','4. Life Rune','Dnes je jméno nad malým kamenem.',lista('LIFE RUNE',0,1)+'<div class="te">'+hlavicka(kn,'YOUR LIFE RUNE',1)+telo+'<p class="vy">The runic year turns through twenty-four half-months, one rune to each. Your life rune is the one the sun stood in on the day you came.</p></div>');
tel('t2','5. Rune of the Day','Dnes je malý kámen a pod ním jméno jiným písmem.',lista('RUNE OF THE DAY',0,1)+'<div class="te">'+hlavicka(kn,'',1)+telo+'</div>');
function vel(){var o=P.parentNode,z=Math.min(1,o.clientWidth/1280);P.style.transform='scale('+z+')';o.style.height=760*z+'px'}onresize=vel;vel();
</script></body></html>'''
for a, b in (('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')), ('__L2__', font('literata-italic-latin.woff2')),
             ('__SYM__', SYM), ('__VB__', json.dumps(VB)), ('__R__', json.dumps(D['r'], ensure_ascii=False).replace('</', '<\\/'))):
    HTML = HTML.replace(a, b)
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(HTML)
print(round(len(HTML) / 1024), 'kB')
