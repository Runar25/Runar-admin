# Dva živé náhledy k hlášením ownera 2026-12-28 (66bb9175, 6944b32b, 50122d0b). Kresby, písma a texty z v2/ (git HEAD), EN.
#   python -X utf8 docs/nahledy/2026-12-28-prostredi-v4/stranky.py
# Čtení Kenazu = SFERY_VETY.konvice z appky; Zrcadlo #171 a Lucerna 2 #179 = schválené texty z docs/runy/kenaz.md 8.4. Co V4 ještě nemá
# napsané, je v náhledu šedý pruh, ne vymyšlená věta.
import base64, io, json, os, subprocess
S = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(S, '..', '..', '..'))
JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const SV=new Function(g('runar-svgs.js')+';return RUNE_SVGS')(), U=new Function(g('runar-translations.js')+';return UI_TEXT')().en;
const R=new Function(g('runar-runes.js')+';return RUNES')(), c=g('runar-character.js');
const i=c.indexOf('var SFERY_VETY = {'), V=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return SFERY_VETY')().Kenaz.konvice;
const o=(c.match(/The kettle whistles, but the page on the table is only half written\./)||[])[0]; if(!o) throw 'obraz K72 v kodu neni';
console.log(JSON.stringify({sv:SV,r:R.map(r=>({n:r.n,k:r.k,s:U.coll_shape[r.n],t:U.coll_rune[r.n]})),g:U.guide_lines,ri:U.ritual_text,ct:[o,V.v2[0],V.v3,V.v4],my:V.mysl}));
"""
D = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
assert len(D['r']) == 25 and len(D['g']) == 10
SYM = ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
VB = {r['n']: [float(x) for x in D['sv'][r['n']]['vb'].split()] for r in D['r']}


def font(n):
    b = subprocess.run(['git', 'show', 'HEAD:v2/fonts/' + n], cwd=REPO, capture_output=True, check=True).stdout
    return 'data:font/woff2;base64,' + base64.b64encode(b).decode()


def slozit(jmeno, html):
    for x, y in (('__ZAKLAD__', ZAKLAD), ('__LISTA__', LISTA), ('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')),
                 ('__L2__', font('literata-italic-latin.woff2')), ('__SYM__', SYM), ('__VB__', json.dumps(VB)),
                 ('__D__', json.dumps({k: D[k] for k in ('r', 'g', 'ri', 'ct', 'my')}, ensure_ascii=False).replace('</', '<\\/'))):
        html = html.replace(x, y)
    io.open(os.path.join(S, '..', jmeno), 'w', encoding='utf-8', newline='\n').write(html)
    print(jmeno, round(len(html) / 1024), 'kB')


ZAKLAD = r'''@font-face{font-family:Cinzel;src:url(__C1__) format('woff2');font-weight:400 900}
@font-face{font-family:Literata;src:url(__L1__) format('woff2');font-weight:200 900}
@font-face{font-family:Literata;font-style:italic;src:url(__L2__) format('woff2');font-weight:200 900}
*{box-sizing:border-box;margin:0;padding:0}body{background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 16px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h2{font-size:17px;font-weight:600;margin:34px 0 8px}.uv{margin:0 0 16px;color:#b7c5d3;max-width:58em}
.telefony{display:flex;flex-wrap:wrap;gap:28px}.sl{width:360px;max-width:100%}.sl b{display:block;font-size:14.5px;font-weight:600}.sl i{display:block;font-style:normal;font-size:13.5px;line-height:1.45;color:#9db0c3;margin-bottom:8px}
.ov{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.ov button{background:#111a28;border:1px solid #2f435f;color:#dfe6ee;font:14px system-ui;padding:9px 14px;cursor:pointer}.ov button.on{border-color:#FFBF00;color:#FFBF00}
.ap{position:relative;width:360px;max-width:100%;height:720px;overflow:hidden;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;font-family:Literata,serif;color:#F2F5F7;outline:1px solid #2a3650;font-variant-numeric:lining-nums}
.ap button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.ap button:focus-visible{outline:1px solid #FFBF00;outline-offset:2px}
.li{height:46px;display:flex;align-items:center;gap:16px;padding:0 16px;font:11.5px Cinzel,serif;letter-spacing:2.5px;color:#D6A85C;background:#080b12}.li span:first-child{margin-right:auto}.li .kr{width:21px;height:21px;border:1px solid #FFBF00;border-radius:50%;font-size:10px;letter-spacing:0;display:flex;align-items:center;justify-content:center;color:#FFBF00}
.li .ha{width:22px;height:13px;border-top:1.5px solid #D6A85C;border-bottom:1.5px solid #D6A85C;position:relative}.li .ha::after{content:'';position:absolute;left:0;right:0;top:4.5px;height:1.5px;background:#D6A85C}
.nv{position:relative;height:28px;display:flex;align-items:center;justify-content:center;font:10.5px Cinzel,serif;letter-spacing:1.6px;color:#FFBF00;background:#080b12}.nv .zp{position:absolute;left:4px;top:-8px;height:44px;padding:0 12px;letter-spacing:1.6px;font:10.5px Cinzel,serif}.nv .aa{position:absolute;right:16px;font-size:13px;letter-spacing:0}
.te{position:absolute;left:0;right:0;top:74px;bottom:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;padding:0 16px 40px}
.mr{display:grid;grid-template-columns:repeat(5,1fr);gap:16px 4px;margin:14px 0 10px}.mr button{display:flex;flex-direction:column;align-items:center;gap:6px;font:9.5px Cinzel,serif;color:#8ba5c0;transition:opacity .2s}.mr svg{display:block;transition:transform .2s,filter .2s}
.mr button.on{color:#FFBF00;position:relative;z-index:1}.mr button.on svg{transform:scale(1.32);filter:drop-shadow(0 0 7px rgba(255,191,0,.65))}.mr.vy button:not(.on){opacity:.4}
.tx{font-size:17.5px;line-height:1.68;color:#E6E2D8}.tx+.tx{margin-top:12px}
.na{text-align:center;font:23px/1.2 Cinzel,serif;letter-spacing:6px;margin-right:-6px;color:#FFBF00;text-transform:uppercase}
.kw{margin:8px 8px 20px;font-size:14px;line-height:1.5;color:#8ba5c0;text-align:center;text-wrap:balance}
.ot{margin:22px 8px 0;text-align:center;font:italic 17px/1.55 Literata,serif;color:#FFBF00;text-wrap:balance}
'''
LISTA = r'''function k(n,w){var v=VB[n];return '<svg width="'+w+'" height="'+(w*v[3]/v[2]).toFixed(1)+'"><use href="#r-'+n+'"/></svg>'}
function lista(kde,zpet,aa){return '<div class="li"><span>RÚNAR</span><span>KUKY ▾</span><span class="kr">10</span><span class="ha"></span></div><div class="nv">'+(zpet?'<button class="zp" data-j="zpet">‹ BACK</button>':'')+'<span>'+kde+' ⌄</span>'+(aa?'<span class="aa">Aa</span>':'')+'</div>'}
'''

KOLEKCE = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kolekce: jak se otevře runa</title><style>
__ZAKLAD__
.vr{position:absolute;inset:0}.vr.pryc{visibility:hidden}.st{position:relative;height:172px}.st div{position:absolute;left:50%;top:84px}.st svg{position:absolute;transform:translate(-50%,-50%)}.st button{position:absolute;top:84px}.st button svg{opacity:.55}
.let{position:absolute;left:0;top:0;z-index:5;transform-origin:0 0;pointer-events:none}.mr svg.doma{animation:doma .7s ease-out}@keyframes doma{0%{filter:drop-shadow(0 0 12px rgba(255,191,0,.95))}100%{filter:drop-shadow(0 0 0 rgba(255,191,0,0))}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Runes Collection: jak se runa otevře a zavře</h1>
<p class="uv">Je to živé: ťukni na runu, potom na ‹ BACK. V otevřené runě můžeš ťuknout i na sousední kámen, zpátky se pak vrátí ten, u kterého jsi skončil.</p>
<div class="ov"><button id="pomalu">Pustit čtyřikrát pomaleji</button></div>
<div class="telefony" id="t"></div>
<script>
var D=__D__,VB=__VB__,R=D.r,POMALU=1;__LISTA__
document.getElementById('pomalu').onclick=function(){POMALU=POMALU===1?4:1;this.classList.toggle('on',POMALU>1)};
var KLID=matchMedia('(prefers-reduced-motion:reduce)').matches;
function cekej(ms){return new Promise(function(o){setTimeout(o,ms*POMALU)})}
function anim(el,kf,ms,e){return el.animate(kf,{duration:KLID?1:ms*POMALU,easing:e||'cubic-bezier(.3,0,.15,1)',fill:'both'}).finished}
function tel(nazev,popis,druh){
 var x=document.createElement('div');x.className='sl';x.innerHTML='<b>'+nazev+'</b><i>'+popis+'</i><div class="ap"><div class="vr m"></div><div class="vr d pryc"></div></div>';document.getElementById('t').appendChild(x);
 var ap=x.lastChild,m=ap.firstChild,d=ap.lastChild,i=0,bezi=false;
 m.innerHTML=lista('RUNES COLLECTION')+'<div class="te"><p class="kw" style="margin:14px 0 6px">Twenty-five runes, each with a meaning of its own. Tap one to open it.</p><div class="mr">'+R.map(function(r,j){return '<button data-i="'+j+'">'+k(r.n,44)+r.n+'</button>'}).join('')+'</div></div>';
 function popisRuny(){var r=R[i],s=function(o,x0){var q=R[(i+o+25)%25];return '<button data-o="'+o+'" style="left:calc(50% + '+x0+'px)" aria-label="'+q.n+'">'+k(q.n,52)+'</button>'};
  d.innerHTML=lista('RUNES COLLECTION',1,1)+'<div class="te"><div class="st">'+s(-1,-118)+s(1,118)+'<div class="hl">'+k(r.n,100)+'</div></div><div class="tl"><p class="na">'+r.n+'</p><p class="kw">'+r.k+'</p><p class="tx">'+r.s+'</p>'+r.t.slice(0,2).map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'}
 function misto(el){var a=el.getBoundingClientRect(),b=ap.getBoundingClientRect();return {x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}}
 function tr(p,z){return 'translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px) scale('+(p.w/z).toFixed(4)+')'}
 function let_(z,do_,ms,zar){var f=document.createElement('div');f.className='let';f.innerHTML=k(R[i].n,100);ap.appendChild(f);
  var g=function(a){return zar?'drop-shadow(0 0 '+a+'px rgba(255,191,0,.8))':'none'};
  return anim(f,[{transform:tr(z,100),filter:g(9)},{transform:tr(do_,100),filter:g(0)}],ms).then(function(){return f})}
 async function otevri(j){if(bezi)return;bezi=true;i=j;var c=m.querySelectorAll('.mr button')[j],mr=m.querySelector('.mr'),sv=c.firstChild;popisRuny();var hl=d.querySelector('.hl svg');
  if(druh!=='b'){c.classList.add('on');mr.classList.add('vy');await cekej(druh==='a'?420:200)}
  if(druh==='a'){await anim(m,[{opacity:1},{opacity:0}],170);d.classList.remove('pryc');await anim(d,[{opacity:0},{opacity:1}],240)}
  else{var z=misto(sv),kam;d.classList.remove('pryc');kam=misto(hl);hl.style.visibility='hidden';sv.style.visibility='hidden';
   anim(m,[{opacity:1},{opacity:0}],240);anim(d,[{opacity:0},{opacity:0,offset:.4},{opacity:1}],520);
   var f=await let_(z,kam,460,druh==='c');hl.style.visibility='';f.remove();sv.style.visibility=''}
  m.classList.add('pryc');c.classList.remove('on');mr.classList.remove('vy');bezi=false}
 async function zavri(){if(bezi)return;bezi=true;m.classList.remove('pryc');var sv=m.querySelectorAll('.mr button')[i].firstChild,hl=d.querySelector('.hl svg');
  if(druh==='a'){anim(m,[{opacity:0},{opacity:0}],1);await anim(d,[{opacity:1},{opacity:0}],150);await anim(m,[{opacity:0},{opacity:1}],220)}
  else{var z=misto(hl),kam=misto(sv);hl.style.visibility='hidden';sv.style.visibility='hidden';anim(d,[{opacity:1},{opacity:0}],180);anim(m,[{opacity:0},{opacity:1}],380);
   var f=await let_(z,kam,380,false);sv.style.visibility='';f.remove();if(druh==='c'){sv.classList.add('doma');setTimeout(function(){sv.classList.remove('doma')},700*POMALU)}}
  d.classList.add('pryc');bezi=false}
 ap.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.j==='zpet')zavri();else if(b.dataset.i)otevri(+b.dataset.i);else if(b.dataset.o&&!bezi){i=(i+ +b.dataset.o+25)%25;popisRuny()}});
}
tel('1. Rozzáří se a přejde','Stejný efekt jako při tahu ve čtení, pak se obrazovka prolne do otevřené runy. Zavření je jen prolnutí.','a');
tel('2. Vystoupí a vrátí se','Kámen vyletí ze svého místa nahoru a zvětší se. Při zavření se zmenší a zařadí mezi ostatní. Bez záře.','b');
tel('3. Obojí dohromady (doporučuju)','Runa se rozzáří, vystoupí nahoru a otevře se. Při zavření se vrátí na své místo a na okamžik zasvítí, takže je vidět, kde v mřížce bydlí.','c');
</script></body></html>'''

V4 = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prostředí pro V4: jedna runa a výklady</title><style>
__ZAKLAD__
.rd{display:flex;align-items:center;gap:18px;height:46px;font:11px Cinzel,serif;letter-spacing:1.2px;color:#8ba5c0}.rd button{letter-spacing:1.2px;font:11px Cinzel,serif;height:44px}.rd .hw{margin-left:auto;color:#D6A85C}
.nd{font:11.5px Cinzel,serif;letter-spacing:1.8px;color:#FFBF00;text-transform:uppercase;margin:18px 0 8px}
.ap .bt{display:block;width:100%;border:1px solid #D6A85C;color:#FFBF00;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:14px;margin-top:22px}.ap .bt.ti{border-color:#3a5a85;color:#8ba5c0}
.sf{display:block;width:100%;text-align:left;padding:15px 0!important;border-bottom:1px solid #1d2a40!important}.sf b{display:block;font:15px Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;font-weight:500}.sf em{font:12.5px Literata,serif;color:#8ba5c0;float:right;margin-top:3px}
.sd{display:block;height:9px;background:#1a2538;margin-top:10px;border-radius:2px}.pz{font:italic 12.5px/1.45 system-ui;color:#7f93a8;margin-top:8px}
.ci{display:flex;flex-wrap:wrap;gap:8px}.ap .ci button{border:1px solid #2c3f5c;color:#a9bdd1;font:14.5px Literata,serif;padding:9px 12px}.ap .ci button.on{border-color:#FFBF00;color:#FFBF00}
.km{display:flex;justify-content:center;gap:18px;margin:20px 0 12px;perspective:700px}.km svg{display:block}.km.rub svg{transform:scaleX(-1);opacity:.42}.km.ob{animation:ob .6s ease-out}@keyframes ob{0%{transform:rotateY(0)}49%{transform:rotateY(90deg)}51%{transform:rotateY(-90deg)}100%{transform:rotateY(0)}}
.ct{position:relative;padding-right:44px;min-height:200px}.sv{position:absolute;right:4px;top:6px;width:26px}.sv i{display:block;width:4px;height:12px;margin:0 auto 3px;background:#FFBF00;border-radius:50% 50% 45% 45%;box-shadow:0 0 10px #FFBF00}.sv u{display:block;height:130px;border:1px solid #D6A85C;margin:0 5px}
.pn{margin-top:20px;border-bottom:1px solid #3a5a85;padding-bottom:8px;color:#8ba5c0;font-size:15.5px}
.ta{position:absolute;inset:0;background:rgba(3,5,9,.62);z-index:6;animation:ta .3s}.pa{position:absolute;top:0;bottom:0;right:0;width:86%;z-index:7;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;border-left:1px solid #D6A85C;padding:14px 20px 20px;display:flex;flex-direction:column;animation:pa .34s cubic-bezier(.2,0,.1,1)}
@keyframes pa{from{transform:translateX(100%)}}@keyframes ta{from{opacity:0}}@media(prefers-reduced-motion:reduce){.pa,.ta,.km.ob{animation:none}}
.pa .zl{display:flex;gap:18px;border-bottom:1px solid #1d2a40;margin-bottom:22px}.pa .zl button{font:11px Cinzel,serif;letter-spacing:1px;height:44px;color:#8ba5c0;border-bottom:1px solid transparent}.pa .zl button.on{color:#FFBF00;border-color:#FFBF00}.pa .zl .x{margin-left:auto;font:24px Literata,serif;color:#D6A85C}
.pa .st{flex:1}.pa .li2{display:flex;align-items:center;justify-content:space-between;color:#D6A85C;font:12px Cinzel,serif}.pa .li2 button{height:44px;min-width:44px;font-size:20px}
table{border-collapse:collapse;max-width:900px;font-size:14.5px}td,th{border-bottom:1px solid #22304a;padding:8px 14px 8px 0;text-align:left;vertical-align:top}th{color:#9db0c3;font-weight:500}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Prostředí pro V4: jedna runa a výklady</h1>
<p class="uv">První telefon je živý, dá se proklikat celý. Nahoře přepni, co táhneš a který účet máš. Pod ním jsou tytéž obrazovky vedle sebe. Šedé pruhy jsou texty, které V4 ještě nemá napsané.</p>
<div class="ov" id="o1"></div><div class="ov" id="o2"></div>
<div class="telefony"><div class="sl"><div class="ap" id="z"></div></div></div>
<h2>Tytéž obrazovky vedle sebe</h2><div class="telefony" id="t"></div>
<h2>Co z dnešní obrazovky ve V4 nebude</h2>
<table><tr><th>dnes</th><th>ve V4</th></tr>
<tr><td>formulář před čtením (oblast, co hledáš, na kdy) a tlačítko BEGIN THE READING</td><td>u jedné runy pryč, začíná se rovnou tahem; u výkladů zůstane jen oblast, jednou a dobrovolně</td></tr>
<tr><td>význam runy vybírá los, člověk o něm neví</td><td>po tahu si člověk vybere jednu ze tří cest runy, nebo to nechá na Rúnarovi</td></tr>
<tr><td>věta ✦ pod čtením u placených účtů</td><td>místo ní Zrcadlo; Rune Seeker má dál ✦</td></tr>
<tr><td>Ask s vlastní otázkou</td><td>Lucerna: první svítí do vybrané části života (Rune Walker a výš), druhá dává odstup (Rune Wanderer)</td></tr>
<tr><td>dva rozbalovací papíry HOW A READING WORKS a BEFORE WE BEGIN</td><td>jeden panel z boku, stránky místo posouvání</td></tr>
<tr><td>čtyři z deseti vět návodu (mluví o formuláři)</td><td>pryč spolu s formulářem</td></tr></table>
<script>
var D=__D__,VB=__VB__,R=D.r;__LISTA__
var MIRROR='Staying with one thing is how a thought gets all the way to its end. Meanwhile other things press in, and some of them cannot wait. A thought set down halfway does not always come back the same.';
var L2='What hurries and what matters often arrive in the same voice. What is pulling at you right now, before anything is done about it?';
var STAGES=['Relationships','Work & creating','Direction & decisions','Me & my habits','Body & energy'];
var UCTY=['Rune Seeker','Rune Walker','Rune Wanderer'];
function pruhy(n,p){var o='';for(var i=0;i<n;i++)o+='<span class="sd" style="width:'+[100,94,97,62][i%4]+'%"></span>';return o+(p?'<p class="pz">'+p+'</p>':'')}
function svicka(){return '<div class="sv" aria-hidden="true"><i></i><u></u></div>'}
/* s = {vyklad, ucet, krok, oblast, tazeno, panel, str} */
function obraz(s){var N=['Fehu','Gebo','Isa'],h;
 if(s.krok==='tah'){h=lista('RUNE READING')+'<div class="te"><div class="rd"><button data-j="druh">'+(s.vyklad?'NORNS':'SINGLE RUNE')+' ⌄</button><button>FOR ME ⌄</button><button class="hw" data-j="panel">HOW IT WORKS ›</button></div>'
   +(s.vyklad?'<p class="nd" style="margin-top:4px">Area of life <span style="color:#8ba5c0;letter-spacing:0;text-transform:none;font-family:Literata">(optional)</span></p><div class="ci">'+STAGES.map(function(a,i){return '<button data-o="'+i+'" class="'+(s.oblast===i?'on':'')+'">'+a+'</button>'}).join('')+'</div>':'')
   +'<p class="nd" style="text-align:center">'+(s.vyklad?'Draw your runes · '+(s.tazeno||0)+' of 3':'Draw your rune')+'</p><div class="mr">'+R.map(function(r,i){return '<button data-j="runa" data-i="'+i+'" class="'+(s.vyklad&&N.slice(0,s.tazeno||0).indexOf(r.n)>=0?'on':'')+'">'+k(r.n,s.vyklad?36:42)+r.n+'</button>'}).join('')+'</div><button class="bt ti" data-j="los">LET THE RUNES DECIDE</button></div>'}
 if(s.krok==='sfera')h=lista('RUNE READING',1)+'<div class="te"><div class="km">'+k('Kenaz',76)+'</div><p class="na">Kenaz</p><p class="kw">Three ways this rune can go. Choose one.</p>'
   +['What the Light Shows','Taking Shape','Keeping the Flame'].map(function(n,i){return '<button class="sf" data-j="cteni">'+(i===1?'<em>read before</em>':'')+'<b>'+n+'</b>'+pruhy(1)+'</button>'}).join('')+'<button class="bt" data-j="cteni">LET RÚNAR CHOOSE</button></div>';
 if(s.krok==='cteni')h=lista('RUNE READING',1,1)+'<div class="te">'+(s.vyklad?'<div class="km">'+N.map(function(n){return k(n,46)}).join('')+'</div><div class="ct">'+svicka()+N.map(function(n){return '<p class="nd">'+n+'</p>'+pruhy(3)}).join('')+'</div><p class="pz">Jméno runy stojí nad svou částí, ne ve větě. Texty výkladů zatím stojí.</p>'
     :'<div class="km">'+k('Kenaz',64)+'</div><p class="na">Kenaz</p><p class="kw">Keeping the Flame</p><div class="ct">'+svicka()+'<p class="tx">'+D.ct.join(' ')+'</p></div>')
   +(s.ucet===0?(s.vyklad?'<p class="ot">✦</p>'+pruhy(1):'<p class="ot">'+D.my+'</p>')+'<button class="bt ti" data-j="znovu">DRAW AGAIN</button>':'<button class="bt" data-j="zrcadlo">TURN THE STONE OVER</button>')+'</div>';
 if(s.krok==='zrcadlo'){h=lista('RUNE READING',1,1)+'<div class="te"><div class="km rub ob">'+(s.vyklad?N.slice().reverse().map(function(n){return k(n,46)}).join(''):k('Kenaz',64))+'</div><p class="na" style="font-size:19px">The Mirror</p><div style="height:14px"></div>'+(s.vyklad?pruhy(4):'<p class="tx">'+MIRROR+'</p>')
   +'<p class="nd" style="margin-top:28px">The Lantern</p>'
   +(s.vyklad?(s.oblast==null?'<p class="tx" style="font-size:15.5px">It shines on the whole spread.</p>':'<p class="tx" style="font-size:15.5px">It shines on what you chose: '+STAGES[s.oblast]+'.</p>')+pruhy(2)
     :s.lampa==null?'<p class="tx" style="font-size:15.5px;margin-bottom:12px">Where should it shine?</p><div class="ci"><button data-l="9">The whole image</button>'+STAGES.map(function(a,i){return '<button data-l="'+i+'">'+a+'</button>'}).join('')+'</div>'
     :'<div class="ci" style="margin-bottom:4px"><button class="on" data-l="-1">'+(s.lampa===9?'The whole image':STAGES[s.lampa])+' ×</button></div>'+pruhy(2));
   var hotovo=s.vyklad||s.lampa!=null;
   if(hotovo&&s.ucet===2)h+=s.dal?(s.vyklad?'<div style="height:14px"></div>'+pruhy(2):'<p class="tx" style="margin-top:22px">'+L2+'</p>'):'<button class="bt" data-j="dal">HOLD THE LANTERN HIGHER</button>';
   if(hotovo&&(s.ucet===1||s.dal))h+='<p class="pn">What stayed with you</p><button class="bt ti" data-j="znovu">KEEP IT IN THE JOURNAL</button>';
   h+='</div>'}
 if(s.panel){var ST=s.panel==='jak'?[[D.g[4],D.g[5]],[D.g[6],D.g[7]],[D.g[8],D.g[9]]]:[[D.ri]],n=Math.min(s.str||0,ST.length-1);
  h+='<div class="ta" data-j="zavri"></div><div class="pa"><div class="zl"><button data-p="jak" class="'+(s.panel==='jak'?'on':'')+'">HOW IT WORKS</button><button data-p="nez" class="'+(s.panel==='nez'?'on':'')+'">BEFORE WE BEGIN</button><button class="x" data-j="zavri" aria-label="Close">×</button></div><div class="st"><div class="ct">'+svicka()+ST[n].map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'+(ST.length>1?'<div class="li2"><button data-s="-1" aria-label="Previous">‹</button><span>'+(n+1)+' / '+ST.length+'</span><button data-s="1" aria-label="Next">›</button></div>':'')+'</div>'}
 return h}
var s={vyklad:false,ucet:2,krok:'tah'},z=document.getElementById('z');
function kresli(drz){var te=z.querySelector('.te'),y=drz&&te?te.scrollTop:0;z.innerHTML=obraz(s);te=z.querySelector('.te');te.scrollTop=y;if(drz==='bez')[].forEach.call(z.querySelectorAll('.km'),function(q){q.classList.remove('ob')});
 [].forEach.call(document.querySelectorAll('.ov button'),function(b){b.classList.toggle('on',b.dataset.v?(b.dataset.v==='1')===s.vyklad:+b.dataset.u===s.ucet)});rada()}
document.getElementById('o1').innerHTML='<button data-v="0">Jedna runa</button><button data-v="1">Výklad (Norny)</button>';
document.getElementById('o2').innerHTML=UCTY.map(function(u,i){return '<button data-u="'+i+'">'+u+'</button>'}).join('');
document.addEventListener('click',function(e){var b=e.target.closest('.ov button');if(!b)return;if(b.dataset.v)s={vyklad:b.dataset.v==='1',ucet:s.ucet,krok:'tah'};else s={vyklad:s.vyklad,ucet:+b.dataset.u,krok:'tah'};kresli()});
z.addEventListener('click',function(e){var b=e.target.closest('[data-j],[data-o],[data-l],[data-p],[data-s]');if(!b)return;var q=b.dataset,drz=false;
 if(q.o){s.oblast=s.oblast===+q.o?null:+q.o;drz=1}else if(q.l){s.lampa=q.l==='-1'?null:+q.l;s.dal=false;drz='bez'}else if(q.p){s.panel=q.p;s.str=0}else if(q.s)s.str=Math.max(0,Math.min(2,(s.str||0)+ +q.s));
 else switch(q.j){case 'druh':s={vyklad:!s.vyklad,ucet:s.ucet,krok:'tah'};break;case 'panel':s.panel='jak';s.str=0;break;case 'zavri':s.panel=null;break;
  case 'los':case 'runa':if(!s.vyklad)s.krok='sfera';else{s.tazeno=q.j==='los'?3:(s.tazeno||0)+1;drz=1;if(s.tazeno>=3)s.krok='cteni'}break;
  case 'cteni':s.krok='cteni';break;case 'zrcadlo':s.krok='zrcadlo';s.lampa=null;s.dal=false;break;case 'dal':s.dal=true;drz='bez';break;
  case 'zpet':s.krok=s.krok==='zrcadlo'?'cteni':s.krok==='cteni'&&!s.vyklad?'sfera':'tah';s.tazeno=0;break;case 'znovu':s={vyklad:s.vyklad,ucet:s.ucet,krok:'tah'};break}
 kresli(drz)});
var posl='';
function rada(){var u=s.ucet,v=s.vyklad,kl=u+'|'+v;if(kl===posl)return;posl=kl;var o=[['Tah',v?'Oblast života je tu jednou a dá se přeskočit. Pak se táhne.':'Žádný formulář. Vlevo se přepíná, co a pro koho táhneš, vpravo je návod.',{krok:'tah',oblast:v?1:null}]];
 o.push(['Návod z boku','Panel vyjede zprava, nechá vidět kus obrazovky a má stejné pozadí. Nic se neposouvá, listuje se.',{krok:'tah',panel:'jak'}]);
 if(!v)o.push(['Výběr cesty runy','Tři jména a pod každým jedna věta. Kdo nechce vybírat, nechá to na Rúnarovi.',{krok:'sfera'}]);
 o.push(['Čtení',u===0?'Rune Seeker končí větou ✦.':'Pod čtením jedno tlačítko: kámen se otočí na druhou stranu.',{krok:'cteni'}]);
 if(u>0)o.push(['Zrcadlo a Lucerna',v?'Lucerna se neptá, svítí do oblasti zvolené před tahem.':'Kámen je vidět zezadu. Pod Zrcadlem si člověk vybere, kam Lucerna posvítí.',{krok:'zrcadlo',oblast:v?1:null}]);
 if(u>0&&!v)o.push(['Konec',u===2?'Druhá Lucerna, pak vlastní poznámka a deník.':'Vlastní poznámka a deník.',{krok:'zrcadlo',lampa:9,dal:u===2}]);
 document.getElementById('t').innerHTML=o.map(function(q,i){q[2].ucet=u;q[2].vyklad=v;return '<div class="sl"><b>'+(i+1)+'. '+q[0]+'</b><i>'+q[1]+'</i><div class="ap" inert>'+obraz(q[2]).replace('km rub ob','km rub')+'</div></div>'}).join('');if(u>0&&!v){var p=document.querySelector('#t .sl:last-child .te');p.scrollTop=p.scrollHeight}}
kresli();
</script></body></html>'''
slozit('2026-12-28-kolekce-otevreni.html', KOLEKCE)
slozit('2026-12-28-prostredi-v4.html', V4)
