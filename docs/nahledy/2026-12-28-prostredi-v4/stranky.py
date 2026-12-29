# Dva živé náhledy k hlášením ownera 2026-12-28 (66bb9175, 6944b32b, 50122d0b). Kresby, písma a texty z v2/ (git HEAD), EN.
#   python -X utf8 docs/nahledy/2026-12-28-prostredi-v4/stranky.py
# Čtení Kenazu = SFERY_VETY.konvice z appky; Zrcadlo #171 a Lucerna 2 #179 = schválené texty z docs/runy/kenaz.md 8.4. Co V4 ještě nemá
# napsané, je v náhledu šedý pruh, ne vymyšlená věta. Lucerna 1 pro celý obraz = obecná Lucerna čtení konvice, #165 (H218). Věty pod velkým kamenem = M2, M5, M6 z oddílu 2 téhož hesla (schválený, H182).
import base64, io, json, os, re, subprocess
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
HESLO = subprocess.run(['git', 'show', 'HEAD:docs/runy/kenaz.md'], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout
D['m'] = [re.search(r'\| %s \| \*\*(.+?)\*\*' % m, HESLO).group(1) for m in ('M2', 'M5', 'M6')]
def rub(n):
    zl = [p for p in re.findall(r'<path[^>]*>', D['sv'][n]['paths']) if '#1e2535' not in p]
    znak = zl[:2 if n == 'Jera' else 1] if n != 'Blank' else []
    return ''.join(p for p in re.findall(r'<path[^>]*>', D['sv'][n]['paths']) if p not in znak)


SYM = ''.join('<symbol id="z-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], rub(r['n'])) for r in D['r'])
SYM += ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
VB = {r['n']: [float(x) for x in D['sv'][r['n']]['vb'].split()] for r in D['r']}


def font(n):
    b = subprocess.run(['git', 'show', 'HEAD:v2/fonts/' + n], cwd=REPO, capture_output=True, check=True).stdout
    return 'data:font/woff2;base64,' + base64.b64encode(b).decode()


def slozit(jmeno, html):
    for x, y in (('__ZAKLAD__', ZAKLAD), ('__LISTA__', LISTA), ('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')),
                 ('__L2__', font('literata-italic-latin.woff2')), ('__SYM__', SYM), ('__VB__', json.dumps(VB)),
                 ('__D__', json.dumps({k: D[k] for k in ('r', 'g', 'ri', 'ct', 'my', 'm')}, ensure_ascii=False).replace('</', '<\\/'))):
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
.sd{display:block;height:9px;background:#1a2538;margin-top:10px;border-radius:2px}.pz{font:italic 12.5px/1.45 system-ui;color:#7f93a8;margin-top:8px}
.ob{display:flex;flex-wrap:wrap;gap:2px 20px}.ap .ob button{color:#a9bdd1;font:15px Literata,serif;min-height:40px}.ap .ob button.on{color:#FFBF00;text-shadow:0 0 12px rgba(255,191,0,.7)}
.km{display:flex;justify-content:center;gap:18px;margin:20px 0 12px}.km svg{display:block}
.ct{position:relative;padding-right:44px;min-height:200px}.sv{position:absolute;right:4px;top:6px;width:26px}.sv i{display:block;width:4px;height:12px;margin:0 auto 3px;background:#FFBF00;border-radius:50% 50% 45% 45%;box-shadow:0 0 10px #FFBF00}.sv u{display:block;height:130px;border:1px solid #D6A85C;margin:0 5px}
.pn{margin-top:20px;border-bottom:1px solid #3a5a85;padding-bottom:8px;color:#8ba5c0;font-size:15.5px}
/* návod z boku */
.ta{position:absolute;inset:0;background:rgba(3,5,9,.62);z-index:6}.pa{position:absolute;top:0;bottom:0;right:0;width:86%;z-index:7;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;border-left:1px solid #D6A85C;box-shadow:-18px 0 40px rgba(0,0,0,.6);padding:14px 20px 20px;display:flex;flex-direction:column;touch-action:pan-y;user-select:none}
.pa .zl{display:flex;gap:18px;border-bottom:1px solid #1d2a40;margin-bottom:22px}.pa .zl button{font:11px Cinzel,serif;letter-spacing:1px;height:44px;color:#8ba5c0;border-bottom:1px solid transparent}.pa .zl button.on{color:#FFBF00;border-color:#FFBF00}.pa .zl .x{margin-left:auto;font:24px Literata,serif;color:#D6A85C}
.pa .st{flex:1}.pa .li2{display:flex;align-items:center;justify-content:space-between;color:#D6A85C;font:12px Cinzel,serif}.pa .li2 button{height:44px;min-width:44px;font-size:20px}
/* cesty runy a co runa znamená */
.vz{position:relative;height:156px;margin-top:10px}.ap .vz .kn{position:absolute;left:50%;top:18px;transform:translateX(-50%);transition:left .45s cubic-bezier(.3,0,.15,1);padding:4px}.vz .kn svg{display:block;transition:filter .5s}.ap button.na{display:block;width:100%;min-height:44px;font:23px/1.2 Cinzel,serif;color:#FFBF00}.na i{display:inline-block;font:19px Cinzel,serif;letter-spacing:0;margin-left:4px;width:16px}
.oz .vz .kn{left:48px}.oz .vz .kn svg{filter:drop-shadow(0 0 9px rgba(255,191,0,.6))}
.vz .vt{pointer-events:none;position:absolute;left:112px;right:0;top:4px;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:7px;font-size:15px;line-height:1.42;color:#E6E2D8}.vz .vt b{display:block;font:500 17px/1.3 Literata,serif;color:#F2E9D0}.vz .vt span{opacity:0;transition:opacity .15s}.oz .vz .vt span{opacity:1;transition:opacity .4s calc(var(--i)*170ms + 380ms)}
.ap .sf{display:block;width:100%;text-align:left;padding:15px 0;border-bottom:1px solid #1d2a40}.sf b{display:block;font:15px Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;font-weight:500}.sf em{font:12.5px Literata,serif;color:#8ba5c0;float:right;margin-top:3px}
.sf i{display:block;font:15px/1.5 Literata,serif;color:#a9bdd1;margin-top:5px}
/* Zrcadlo */
.dole{padding-top:2px}.zj{text-align:center;font:19px Cinzel,serif;letter-spacing:5px;color:#FFBF00;text-transform:uppercase;margin:6px -5px 14px 0}.zt span{animation:nab .7s calc(var(--i)*.55s + var(--od,.9s)) both}@keyframes nab{0%{opacity:0}}
.vo{position:relative;margin:0 -16px;overflow:hidden;animation:vos .62s var(--T) cubic-bezier(.3,0,.15,1) both}@keyframes vos{0%{height:var(--H)}100%{height:34px}}
.vi{position:absolute;left:0;right:0;top:0;height:var(--H);animation:vis .62s var(--T) cubic-bezier(.3,0,.15,1) both}@keyframes vis{0%{transform:none}100%{transform:translateY(-92px)}}
.vm{animation:zmi .5s calc(var(--T) + .1s) both}@keyframes zmi{100%{opacity:0}}
.vo .h{position:absolute;left:0;right:0;top:104px;height:1px;background:linear-gradient(90deg,transparent,#D6A85C 30%,#ffdf8a 50%,#D6A85C 70%,transparent)}
.vo .p,.vo .q{position:absolute;overflow:hidden}.vo .p{top:0}.vo .q{height:92px;-webkit-mask-image:linear-gradient(rgba(0,0,0,.6),transparent);mask-image:linear-gradient(rgba(0,0,0,.6),transparent)}
.vo .p svg,.vo .q svg{position:absolute;left:0;top:0;animation:pad .5s var(--t) cubic-bezier(.55,0,.9,.5) both}.vo .q svg{animation-name:odr}
@keyframes pad{0%{transform:translateY(var(--z))}100%{transform:translateY(var(--k))}}@keyframes odr{0%{transform:translateY(var(--g)) scaleY(-1)}100%{transform:translateY(var(--m)) scaleY(-1)}}
.vo .k{position:absolute;border:1.4px solid rgba(240,200,120,.95);border-radius:50%;animation:kru 1.25s var(--t) cubic-bezier(.1,.5,.3,1) both}@keyframes kru{0%{transform:scale(.12);opacity:0}8%{opacity:1}55%{opacity:.7}100%{transform:scale(1);opacity:0}}
.rb_{position:relative;width:326px;margin:14px auto 0;perspective:1100px}.rb_ .o{position:relative;transform-style:preserve-3d;transform-origin:50% 0;animation:oto 1.25s .3s cubic-bezier(.45,0,.15,1) both}@keyframes oto{0%{transform:translate(var(--sx),var(--sy)) scale(var(--ss)) rotateY(0)}30%{transform:translate(calc(var(--sx)*.6),calc(var(--sy)*.6)) scale(calc(var(--ss)*1.8)) rotateY(0)}100%{transform:rotateY(-180deg)}}
.rb_ .f,.rb_ .b{backface-visibility:hidden;-webkit-backface-visibility:hidden}.rb_ .f svg,.rb_ .b>svg{display:block}.rb_ .b{position:absolute;inset:0;transform:rotateY(180deg)}.rb_ .b>svg{transform:scaleX(-1);filter:url(#tenci);opacity:.8}
.rb_ .b::before{content:'';position:absolute;inset:10% 12%;background:radial-gradient(closest-side at 46% 42%,rgba(120,150,190,.2),rgba(10,12,18,0))}
.rb_ .i{position:absolute;inset:0;padding:0 56px;display:flex;flex-direction:column;justify-content:center;text-align:center}.rb_ .i .tx{font-size:16px;line-height:1.55}
.ok_{position:absolute;left:0;right:0;top:6px;height:0;animation:zmi .45s .25s both}.ok_ svg{position:absolute;margin-left:-20px}
/* Lucerna */
.lu_{display:flex;flex-direction:column;align-items:center;padding-top:4px}.lu_ svg{display:block;color:#D6A85C;transition:filter .5s}.lu_ .fl{fill:#FFBF00;stroke:none;transform-box:fill-box;transform-origin:50% 100%;animation:pla 2.6s ease-in-out infinite}@keyframes pla{0%,100%{transform:none}30%{transform:scale(.93,1.08) skewX(2deg)}65%{transform:scale(1.05,.95) skewX(-2deg)}}
.lu_ svg{filter:drop-shadow(0 0 6px rgba(255,191,0,.35))}.sviti .lu_ svg{filter:drop-shadow(0 0 13px rgba(255,191,0,.75))}
.lh{text-align:center;font-size:17px;color:#E6E2D8;margin:6px 0 10px;transition:opacity .4s}.sviti .lh{opacity:.45}
.lz{position:relative;margin:0 -16px;user-select:none}.lr,.ap button.lr{position:relative;display:block;width:100%;min-height:56px;padding:9px 16px 9px;text-align:left;color:#8ba5c0;transition:color .5s,opacity .5s}
.lr b{position:relative;display:block;font:12.5px/1.5 Cinzel,serif;letter-spacing:1.4px;text-transform:uppercase;font-weight:500;transition:text-shadow .5s}
.lr .lt{position:relative;display:block;margin-top:3px;font:16.5px/1.58 Literata,serif;color:#cfd8e2;opacity:.2;filter:blur(3.2px);transition:opacity .7s .1s,filter .7s .1s,color .7s}.lr .lt .sd{height:8px;margin-top:9px;background:#5d7087}
.lr::before{content:'';position:absolute;inset:-30px 0;background:radial-gradient(ellipse 50% 50% at 50% 50%,rgba(255,191,0,.3),rgba(255,191,0,.13) 48%,rgba(255,191,0,.04) 78%,transparent);transform-origin:var(--x,50%) calc(var(--y,50%) + 30px);transform:scale(.05);opacity:0;transition:transform .8s cubic-bezier(.2,0,.1,1),opacity .45s;pointer-events:none}
.lr.on::before{transform:none;opacity:1}.lr.on,.ap button.lr.on{color:#FFD35A}.lr.on b{text-shadow:0 0 14px rgba(255,191,0,.7)}.lr.on .lt{opacity:1;filter:none;color:#FFF1D2}.lr.on .lt .sd{background:#8a6f3a}
.sviti .lr:not(.on){opacity:.74}
.l1 .lt{max-height:25px;overflow:hidden;transition:max-height .55s cubic-bezier(.2,0,.1,1),opacity .7s .1s,filter .7s .1s,color .7s}.l1 .lr.on .lt{max-height:210px}
.l4 .lr{min-height:48px;padding:13px 16px}.l4 .lr::before{inset:-16px 0}
.ko_{position:relative;height:318px;margin:0 -16px}.ap .ko_ button{position:absolute;transform:translate(-50%,-50%);min-height:48px;width:104px;font:15.5px/1.3 Literata,serif;color:#a9bdd1;transition:color .5s,opacity .5s,text-shadow .5s}.ap .ko_ button.on{color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.7)}.ko_.vy button:not(.on):not(.st4){opacity:.62}
.ap .ko_ .st4{left:180px;top:159px;width:104px;height:130px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:14px}.ko_ .sp{position:absolute;left:180px;top:159px;width:230px;height:130px;margin:-65px 0 0 -115px;background:radial-gradient(closest-side,rgba(255,191,0,.34),rgba(255,191,0,.14) 48%,transparent);transition:transform .75s cubic-bezier(.3,0,.15,1),opacity .5s;transform:scale(.62);opacity:.55;pointer-events:none}
.ap .lc{display:flex;align-items:center;gap:8px;min-height:44px;color:#FFD35A;font:15.5px Literata,serif;text-shadow:0 0 12px rgba(255,191,0,.5)}.lc .lu_{padding:0}
.l3{position:relative;margin:0 -16px;overflow:hidden;height:230px;touch-action:none;cursor:grab;-webkit-mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent);mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent)}.l3::before{content:'';position:absolute;left:0;right:0;top:50%;height:62px;margin-top:-31px;background:radial-gradient(ellipse 46% 50% at 50% 50%,rgba(255,191,0,.3),transparent)}.ap .l3 button{position:absolute;left:0;right:0;top:50%;height:46px;margin-top:-23px;font:20px Literata,serif;color:#a9bdd1;transition:color .2s}.ap .l3 button.on{color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.8)}
.l3t{min-height:92px;padding:4px 6px 0;text-align:center;font-size:17.5px;line-height:1.6;color:#FFF1D2}.l3t .sd{margin:12px auto 0;background:#8a6f3a}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before{animation:none!important;transition:none!important}}
table{border-collapse:collapse;max-width:900px;font-size:14.5px}td,th{border-bottom:1px solid #22304a;padding:8px 14px 8px 0;text-align:left;vertical-align:top}th{color:#9db0c3;font-weight:500}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__<filter id="tenci"><feMorphology operator="erode" radius="1.5"/></filter></svg>
<h1>Prostředí pro V4: jedna runa a výklady</h1>
<p class="uv">Všechny telefony jsou živé. Šedé pruhy jsou texty, které V4 ještě nemá napsané.</p>
<div class="ov"><button id="pomalu">Pustit všechno čtyřikrát pomaleji</button></div>
<h2>1. Zrcadlo: obě podoby vedle sebe</h2>
<p class="uv">Vyber, kolik run se táhlo, a obě se přehrají znovu.</p><div class="ov" id="o0"></div>
<div class="telefony" id="t3"></div>
<h2>2. Cesty runy: obecný význam po ťuknutí na kámen</h2>
<p class="uv">Slova jsou ta, která u runy ukazuje dnešní appka. Věty, které tu stály minule, jsou teď tam, kam patří: každá pod svou cestou.</p>
<div class="telefony" id="t2"></div>
<h2>3. Výklady: oblast života se vybírá lucernou před tahem</h2>
<p class="uv">Ťukni, kam má svítit. Lucerna uprostřed znamená celý výklad, takže nic není potřeba přeskakovat. Po Zrcadle pak lucerna svítí rovnou na totéž místo a znovu se neptá.</p>
<div class="telefony" id="t6"></div>
<h2>4. Celá cesta od tahu po deník</h2>
<p class="uv">Přepni, co táhneš, který účet máš a které podoby chceš vidět.</p>
<div class="ov" id="o1"></div><div class="ov" id="o2"></div><div class="ov" id="o3"></div><div class="ov" id="o4"></div>
<div class="telefony" id="t5"></div>
<h2>Co z dnešní obrazovky ve V4 nebude</h2>
<table><tr><th>dnes</th><th>ve V4</th></tr>
<tr><td>formulář před čtením (oblast, co hledáš, na kdy) a tlačítko BEGIN THE READING</td><td>u jedné runy pryč, začíná se rovnou tahem; u výkladů zůstane jen oblast, jednou a dobrovolně</td></tr>
<tr><td>význam runy vybírá los, člověk o něm neví</td><td>po tahu si člověk vybere jednu ze tří cest runy, nebo to nechá na Rúnarovi</td></tr>
<tr><td>věta ✦ pod čtením u placených účtů</td><td>místo ní Zrcadlo; Rune Seeker má dál ✦</td></tr>
<tr><td>Ask s vlastní otázkou</td><td>Lucerna: první svítí do vybrané části života (Rune Walker a výš), druhá dává odstup (Rune Wanderer)</td></tr>
<tr><td>dva rozbalovací papíry HOW A READING WORKS a BEFORE WE BEGIN</td><td>jeden panel z boku, stránky místo posouvání (v appce od 2026-12-29)</td></tr>
<tr><td>čtyři z deseti vět návodu (mluví o formuláři)</td><td>pryč spolu s formulářem</td></tr></table>
<script>
var D=__D__,VB=__VB__,R=D.r,POMALU=1;__LISTA__
var KLID=matchMedia('(prefers-reduced-motion:reduce)').matches;
var MIRROR=['Staying with one thing is how a thought gets all the way to its end.','Meanwhile other things press in, and some of them cannot wait.','A thought set down halfway does not always come back the same.'];
var L2='What hurries and what matters often arrive in the same voice. What is pulling at you right now, before anything is done about it?';
var STAGES=['Relationships','Work & creating','Direction & decisions','Me & my habits','Body & energy'],CELE='The whole image';
var CESTY=['What the Light Shows','Taking Shape','Keeping the Flame'];
var UCTY=['Rune Seeker','Rune Walker','Rune Wanderer'];
var ZR=['','LOOK INTO THE WATER','TURN THE STONE OVER'];
var L1='One sign is which of the two keeps coming back to mind after it has been set aside.';
function pruhy(n,p){var o='';for(var i=0;i<n;i++)o+='<span class="sd" style="width:'+[100,94,97,62][i%4]+'%"></span>';return o+(p?'<p class="pz">'+p+'</p>':'')}
function svicka(){return '<div class="sv" aria-hidden="true"><i></i><u></u></div>'}
function plam(w){return '<svg class="pl_" width="'+w+'" height="'+w*1.45+'" viewBox="0 0 16 23" aria-hidden="true"><path d="M8 0c1 5 7 8 7 14a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3C8 7 7 4 8 0z" fill="#FFBF00"/><path d="M8 11c1 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6z" fill="#FFF0B8"/></svg>'}
function jmeno(l){return l===10?'The whole spread':l===9?CELE:STAGES[l]}
/* Zrcadlo: 1 hladina, 2 rub kamene. Tvary výkladů = .vt-* v runar-reader.css: [sloupec, řada]; skup = co dopadá zároveň, poslední nese výklad (nej = _THOUGHT_SOURCE v runar-character.js) */
var TVARY=[{r:['Kenaz'],m:[[0,0]],w:64,d:0,dx:0,skup:[[0]],nej:0},
 {n:'Norns',r:['Fehu','Gebo','Isa'],m:[[-1,0],[0,0],[1,0]],w:54,d:0,dx:98,krok:150,skup:[[0],[1],[2]],nej:2},
 {n:'The Cross',r:['Kenaz','Ansuz','Laguz','Wunjo','Othila'],m:[[0,1],[0,0],[0,2],[-1,1],[1,1]],w:44,d:66,dx:92,krok:130,skup:[[1],[3,4],[2],[0]],nej:0},
 {n:'Horseshoe',r:['Fehu','Uruz','Raidho','Gebo','Hagalaz','Isa','Dagaz'],m:[[-1,0],[-1.5,1],[-1,2],[0,2.25],[1,2],[1.5,1],[1,0]],w:38,d:72,dx:82,krok:85,skup:[[0],[1],[2],[3],[4],[5],[6]],nej:6},
 {n:'Yggdrasil',r:['Sowilo','Tiwaz','Berkana','Ehwaz','Mannaz','Laguz','Ingwaz','Dagaz','Othila'],m:[[0,0],[-.5,1],[.5,1],[-.5,2],[.5,2],[-1,3],[0,3],[1,3],[0,4]],w:34,d:92,dx:96,krok:110,skup:[[0],[1,2],[5,6,7],[8],[4],[3]],nej:3}];
function rubS(n,w){return k(n,w).replace('#r-','#z-')}
function zrcadlo(s){var t=TVARY[s.tvar||0],jedna=!s.tvar,L=104,max=Math.max.apply(null,t.m.map(function(p){return p[1]}))||1;
 function text(od){return jedna?'<p class="tx zt" style="--od:'+od+'s">'+MIRROR.map(function(v,i){return '<span style="--i:'+i+'">'+v+' </span>'}).join('')+'</p>':'<div class="zt"><span style="--i:0;--od:'+od+'s;display:block">'+pruhy(4)+'</span></div>'}
 if(s.zr===2){var st=t.r[t.nej];return '<div class="rb_">'+(jedna?'':'<div class="ok_">'+t.r.map(function(n,i){return i===t.nej?'':'<span>'+k(n,40).replace('<svg ','<svg style="left:calc(50% + '+t.m[i][0]*64+'px);top:'+t.m[i][1]*62+'px" ')+'</span>'}).join('')+'</div>')
   +'<div class="o" style="--sx:'+(jedna?0:t.m[t.nej][0]*64)+'px;--sy:'+(6+(jedna?0:t.m[t.nej][1]*62))+'px;--ss:'+(jedna?.196:.123)+'"><div class="f">'+k(st,326)+'</div><div class="b">'+rubS(st,326)+'<div class="i"><p class="zj" style="font-size:16px;margin-bottom:12px">The Mirror</p>'+text(1.35)+'</div></div></div></div>'}
 var o='',kruhy='',posl=0;
 t.skup.forEach(function(sk,g){sk.forEach(function(i,j){var hl=i===t.nej&&!jedna,q=t.d?t.m[i][1]/max:0,w=t.w*(hl?1.22:1)*(t.d?.84+.3*q:1),v=VB[t.r[i]],h=w*v[3]/v[2],y=Math.round(L+q*t.d),x=180+t.m[i][0]*t.dx*(t.d?.86+.2*q:1),z=jedna?10:-h-12,od=(jedna?.4:.05)+(g*(t.krok||0)+j*35+(hl?70:0))/1000,dop=od+.44,r=w*(hl||jedna?3.4:2.5);
  posl=Math.max(posl,dop);var X='left:'+(x-w/2).toFixed(1)+'px;width:'+w.toFixed(1)+'px;--t:'+od.toFixed(3)+'s;';
  o+='<div class="p" style="'+X+'height:'+y+'px;--z:'+z.toFixed(1)+'px;--k:'+(y+3)+'px">'+k(t.r[i],w)+'</div><div class="q" style="'+X+'top:'+y+'px;--g:'+(y-z-h).toFixed(1)+'px;--m:'+(-h-3).toFixed(1)+'px">'+k(t.r[i],w)+'</div>';
  for(var c=0;c<(hl||jedna?3:2);c++)kruhy+='<i class="k" style="left:'+(x-r/2).toFixed(1)+'px;top:'+(y-r*.09).toFixed(1)+'px;width:'+r.toFixed(1)+'px;height:'+(r*.18).toFixed(1)+'px;--t:'+(dop+c*.17).toFixed(3)+'s"></i>'})});
 var T=posl+.5,H=L+t.d+92;
 return '<div class="vo" style="--T:'+T.toFixed(2)+'s;--H:'+H+'px"><div class="vi"><div class="vm">'+o+kruhy+'</div><i class="h"></i></div></div><p class="zj">The Mirror</p>'+text((T+.45).toFixed(2))}
/* Lucerna: texty ve tmě, rozsvítí se dotykem */
var PORADI=[9,0,1,2,3,4];
function kresbaL(w){return '<div class="lu_"><svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.4a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"/><path d="M9 4.4h6l1.4 2.2H7.6z"/><path d="M8.2 6.6h7.6v10.6H8.2z"/><path d="M8.2 9h7.6M8.2 14.8h7.6" stroke-width=".7"/><path d="M7.2 17.2h9.6l-1 2.6H8.2z"/><path class="fl" d="M12 9.8c1 1.2 1.4 2 1.4 2.8a1.4 1.4 0 0 1-2.8 0c0-.8.4-1.6 1.4-2.8z"/></svg></div>'}
function svit(l){return l===9?L1:pruhy(2)}
function radek(l,on,tl){return '<'+(tl?'button':'div')+' class="lr'+(on?' on':'')+'" data-l="'+l+'"'+(tl?' aria-expanded="'+!!on+'"':'')+'><b>'+jmeno(l)+'</b>'+(tl===2?'':'<span class="lt">'+svit(l)+'</span>')+'</'+(tl?'button':'div')+'>'}
function dole(s){if(s.lampa==null&&!s.vyklad)return '';var h='';
 if(s.ucet===2)h+=s.dal?(s.vyklad?'<div style="height:14px"></div>'+pruhy(2):'<p class="tx" style="margin-top:20px">'+L2+'</p>'):'<button class="bt" data-j="dal">HOLD THE LANTERN HIGHER</button>';
 if(s.ucet===1||s.dal)h+='<p class="pn">What stayed with you</p><button class="bt ti" data-j="znovu">KEEP IT IN THE JOURNAL</button>';
 return h}
function lucerna(s){var h=kresbaL(58)+'<p class="zj" style="margin:2px -5px 0 0">The Lantern</p>';
 if(s.vyklad)return '<div class="sviti">'+h+'<div class="lz" style="margin-top:14px">'+radek(s.oblast==null?10:s.oblast,1)+'</div></div><div class="dole">'+dole(s)+'</div>';
 h+='<p class="lh">Where should it shine?</p>';
 h+='<div class="lz l1">'+PORADI.map(function(l){return radek(l,s.lampa===l,1)}).join('')+'</div>';
 return '<div class="'+(s.lampa==null?'':'sviti')+'" data-lu>'+h+'</div><div class="dole">'+dole(s)+'</div>'}
/* Oblast života před tahem výkladu: táž lucerna. 1 kruh, 2 kolečko, 3 dotyk. Střed (nebo první řádek) = celý výklad, tedy bez oblasti */
var MISTA4=[[180,34],[284,112],[252,266],[108,266],[76,112]];
function oblast(s){var v=s.oblast===undefined?null:s.oblast===null?10:s.oblast,h='<p class="zj" style="margin:2px -5px 0 0">The Lantern</p><p class="lh">Where should it shine?</p>';
 if(s.ob!==1)h=kresbaL(58)+h;
 if(s.ob===1)h+='<div class="ko_"><i class="sp"></i><button class="st4" data-l="10">'+kresbaL(74)+'The whole spread</button>'+STAGES.map(function(a,i){return '<button data-l="'+i+'" style="left:'+MISTA4[i][0]+'px;top:'+MISTA4[i][1]+'px">'+a+'</button>'}).join('')+'</div>';
 else if(s.ob===2)h+='<div class="l3" data-kolo>'+[0,1,10,2,3,4].map(function(l,i){return '<button data-l="'+l+'" data-r="'+i+'">'+jmeno(l)+'</button>'}).join('')+'</div>';
 else h+='<div class="lz l4">'+[10,0,1,2,3,4].map(function(l){return radek(l,0,2)}).join('')+'</div>';
 return '<div data-lu>'+h+'</div><div class="dole">'+(v===null?'':TAHNI)+'</div>'}
var TAHNI='<button class="bt" data-j="tahat">DRAW YOUR RUNES</button>';
function volby(s){return '<div class="rd"><button data-j="druh">'+(s.vyklad?'NORNS':'SINGLE RUNE')+' ⌄</button><button>FOR ME ⌄</button><button class="hw" data-j="panel">HOW IT WORKS ›</button></div>'}
/* s = {vyklad, ucet, krok, oblast (undefined = nevybráno, null = celý výklad), tazeno, panel, str, zr, tvar, ob, lampa, dal, id} */
function obraz(s){var N=['Fehu','Gebo','Isa'],h;
 if(s.krok==='oblast')h=lista('RUNE READING')+'<div class="te">'+volby(s)+oblast(s)+'</div>';
 if(s.krok==='tah'){h=lista('RUNE READING',s.vyklad)+'<div class="te">'+(s.vyklad?'<button class="lc" data-j="zpet" aria-label="'+jmeno(s.oblast==null?10:s.oblast)+', change">'+kresbaL(30)+jmeno(s.oblast==null?10:s.oblast)+' ⌄</button>':volby(s))
   +'<p class="nd" style="text-align:center">'+(s.vyklad?'Draw your runes · '+(s.tazeno||0)+' of 3':'Draw your rune')+'</p><div class="mr">'+R.map(function(r,i){return '<button data-j="runa" data-i="'+i+'" class="'+(s.vyklad&&N.slice(0,s.tazeno||0).indexOf(r.n)>=0?'on':'')+'">'+k(r.n,s.vyklad?36:42)+r.n+'</button>'}).join('')+'</div><button class="bt ti" data-j="los">LET THE RUNES DECIDE</button></div>'}
 if(s.krok==='sfera'){var i=0,vety=R.filter(function(r){return r.n==='Kenaz'})[0].k.split(', ').map(function(v){return '<b>'+v.split(' ').map(function(x){return '<span style="--i:'+(i++)+'">'+x+' </span>'}).join('')+'</b>'}).join('');
  h=lista('RUNE READING',1)+'<div class="te"><div class="vz"><button class="kn" data-j="vyznam" aria-expanded="false" aria-label="What Kenaz means">'+k('Kenaz',84)+'</button><div class="vt" aria-live="polite">'+vety+'</div></div><button class="na" data-j="vyznam" aria-expanded="false">Kenaz <i>?</i></button><p class="kw" style="margin-bottom:8px">Three ways this rune can go. Choose one.</p>'
   +CESTY.map(function(n,i){return '<button class="sf" data-j="cteni">'+(i===1?'<em>read before</em>':'')+'<b>'+n+'</b><i>'+D.m[i]+'</i></button>'}).join('')+'<button class="bt" data-j="cteni">LET RÚNAR CHOOSE</button></div>'}
 if(s.krok==='cteni')h=lista('RUNE READING',1,1)+'<div class="te">'+(s.vyklad?'<div class="km">'+N.map(function(n){return k(n,46)}).join('')+'</div><div class="ct">'+svicka()+N.map(function(n){return '<p class="nd">'+n+'</p>'+pruhy(3)}).join('')+'</div><p class="pz">Jméno runy stojí nad svou částí, ne ve větě. Texty výkladů zatím stojí.</p>'
     :'<div class="km">'+k('Kenaz',64)+'</div><p class="na">Kenaz</p><p class="kw">Keeping the Flame</p><div class="ct">'+svicka()+'<p class="tx">'+D.ct.join(' ')+'</p></div>')
   +(s.ucet===0?(s.vyklad?'<p class="ot">✦</p>'+pruhy(1):'<p class="ot">'+D.my+'</p>')+'<button class="bt ti" data-j="znovu">DRAW AGAIN</button>':'<button class="bt" data-j="zrcadlo">'+ZR[s.zr]+'</button>')+'</div>';
 if(s.krok==='zrcadlo')h=lista('RUNE READING',1,1)+'<div class="te">'+zrcadlo(s)+(s.jenZr?'':'<button class="bt" data-j="lucerna" style="margin-top:28px">LIGHT THE LANTERN</button>')+'</div>';
 if(s.krok==='lucerna')h=lista('RUNE READING',1,1)+'<div class="te">'+lucerna(s)+'</div>';
 if(s.panel){var ST=s.panel==='jak'?[[D.g[4],D.g[5]],[D.g[6],D.g[7]],[D.g[8],D.g[9]]]:[[D.ri]],n=Math.min(s.str||0,ST.length-1);
  h+='<div class="ta" data-j="zavri"></div><div class="pa" role="dialog" aria-label="How it works"><div class="zl"><button data-p="jak" class="'+(s.panel==='jak'?'on':'')+'">HOW IT WORKS</button><button data-p="nez" class="'+(s.panel==='nez'?'on':'')+'">BEFORE WE BEGIN</button><button class="x" data-j="zavri" aria-label="Close">×</button></div><div class="st"><div class="ct">'+svicka()+ST[n].map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'+(ST.length>1?'<div class="li2"><button data-s="-1" aria-label="Previous">‹</button><span>'+(n+1)+' / '+ST.length+'</span><button data-s="1" aria-label="Next">›</button></div>':'')+'</div>'}
 return h}
var POCET=0;
function tel(kam,nazev,popis,zac,stoj){
 var x=document.createElement('div');x.className='sl';x.innerHTML=(nazev?'<b>'+nazev+'</b>':'')+(popis?'<i>'+popis+'</i>':'')+'<div class="ap"></div>';document.getElementById(kam).appendChild(x);
 var z=x.lastChild,s=Object.assign({vyklad:false,ucet:2,krok:'tah',zr:1,tvar:0,ob:1,id:++POCET},zac),bezi=false,otoc=0;
 function anim(el,kf,ms,e){return el.animate(kf,{duration:KLID?1:ms*POMALU,easing:e||'cubic-bezier(.2,0,.1,1)',fill:'both'}).finished}
 function kresli(drz){var te=z.querySelector('.te'),y=drz&&te?te.scrollTop:0;z.innerHTML=obraz(s);z.querySelector('.te').scrollTop=y;
  if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU});
  if(drz==='bez')z.getAnimations({subtree:true}).forEach(function(a){if(a.effect.getTiming().iterations!==Infinity)a.finish()});
  var kl=z.querySelector('[data-kolo]');if(kl)kolo(kl,posvitOb)}
 async function panel(p){s.panel=p;s.str=0;kresli('bez');bezi=true;anim(z.querySelector('.ta'),[{opacity:0},{opacity:1}],340);await anim(z.querySelector('.pa'),[{transform:'translateX(104%)'},{transform:'none'}],340);bezi=false}
 async function zavri(){var pa=z.querySelector('.pa'),ta=z.querySelector('.ta');if(!pa||bezi)return;bezi=true;var od=getComputedStyle(pa).transform,op=getComputedStyle(ta).opacity;
  anim(ta,[{opacity:op},{opacity:0}],260);await anim(pa,[{transform:od==='none'?'translateX(0)':od},{transform:'translateX(104%)'}],260,'cubic-bezier(.4,0,.9,.6)');bezi=false;s.panel=null;kresli('bez')}
 /* prst odsouvá panel doprava */
 var t=null;
 z.addEventListener('pointerdown',function(e){var pa=e.target.closest('.pa');if(pa&&!bezi)t={x:e.clientX,y:e.clientY,t:performance.now(),pa:pa,d:0,hnul:false,id:e.pointerId}});
 z.addEventListener('pointermove',function(e){if(!t||e.pointerId!==t.id)return;var d=e.clientX-t.x;if(!t.hnul){if(Math.abs(d)<8||Math.abs(e.clientY-t.y)>Math.abs(d))return;t.hnul=true;t.pa.setPointerCapture(e.pointerId);t.pa.getAnimations().concat(z.querySelector('.ta').getAnimations()).forEach(function(a){a.cancel()})}
  t.d=Math.max(0,d);t.pa.style.transform='translateX('+t.d+'px)';z.querySelector('.ta').style.opacity=1-t.d/t.pa.offsetWidth});
 function pust(){var q=t;t=null;if(!q||!q.hnul)return;otoc=performance.now();if(q.d>q.pa.offsetWidth*.32||q.d/(performance.now()-q.t)>.5)zavri();else{var ta=z.querySelector('.ta');anim(q.pa,[{transform:'translateX('+q.d+'px)'},{transform:'none'}],200);anim(ta,[{opacity:ta.style.opacity},{opacity:1}],200);q.pa.style.transform='';ta.style.opacity=''}}
 z.addEventListener('pointerup',pust);z.addEventListener('pointercancel',pust);
 /* Lucerna 3: jména se otáčejí svisle, prostřední je ve světle */
 function kolo(el,posviti){var bs=[].slice.call(el.children),n=bs.length,p=2,h=null,raf=0;
  function kr(){bs.forEach(function(b){var o=+b.dataset.r-p,a=Math.abs(o);b.style.transform='translateY('+(Math.sign(o)*(1-Math.pow(.8,a))*195).toFixed(1)+'px) scale('+Math.max(.55,1-.17*a).toFixed(3)+')';b.style.opacity=Math.max(.34,1-.3*a);b.classList.toggle('on',a<.5)})}
  function jed(c,po){cancelAnimationFrame(raf);var od=p,t0=performance.now();(function f(q){var u=KLID?1:Math.min(1,Math.max(0,(q-t0)/(300*POMALU)));p=od+(c-od)*(1-Math.pow(1-u,3));kr();if(u<1)raf=requestAnimationFrame(f);else if(po)po()})(t0)}
  el.addEventListener('pointerdown',function(e){h={y:e.clientY,p:p,m:false};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',function(e){if(!h)return;var d=e.clientY-h.y;if(Math.abs(d)>5)h.m=true;if(h.m){p=Math.max(0,Math.min(n-1,h.p-d/46));kr()}});
  el.addEventListener('pointerup',function(e){if(!h)return;var q=h;h=null;if(q.m){var cil=Math.round(p);jed(cil,function(){posviti(+bs[cil].dataset.l)});return}
   var o=(e.clientY-el.getBoundingClientRect().top-el.clientHeight/2),c=Math.max(0,Math.min(n-1,Math.round(p)+(Math.abs(o)<26?0:Math.sign(o)*(Math.abs(o)<72?1:2))));jed(c,function(){posviti(+bs[c].dataset.l)})});
  el._zvol=function(r){jed(r,function(){posviti(+bs[r].dataset.l)})};kr()}
 /* světlo dopadne na místo dotyku a rozlije se po textu; ostatní pohasnou */
 function posvit(l,x,y){var lu=z.querySelector('[data-lu]'),nove=s.lampa==null;if(!lu)return;s.lampa=l;s.dal=false;lu.classList.add('sviti');
  rozlij(lu,l,x,y);
  var d=z.querySelector('.dole');d.innerHTML=dole(s);if(nove)anim(d,[{opacity:0},{opacity:0},{opacity:1}],900)}
 function rozlij(lu,l,x,y){[].forEach.call(lu.querySelectorAll('.lr'),function(r){var on=+r.dataset.l===l;if(on&&!r.classList.contains('on')){r.style.setProperty('--x',x+'px');r.style.setProperty('--y',y+'px');r.offsetWidth}r.classList.toggle('on',on);r.setAttribute('aria-expanded',on)})}
 function posvitOb(l,x,y){var lu=z.querySelector('[data-lu]'),nove=!lu.classList.contains('sviti');lu.classList.add('sviti');s.oblast=l===10?null:l;
  if(s.ob===3)rozlij(lu,l,x,y);
  if(s.ob===1){var m=lu.querySelector('.ko_'),q=l===10?[180,159]:MISTA4[l];m.classList.add('vy');[].forEach.call(m.querySelectorAll('button'),function(b){b.classList.toggle('on',+b.dataset.l===l)});var sp=m.querySelector('.sp');sp.style.transform='translate('+(q[0]-180)+'px,'+(q[1]-159)+'px) scale('+(l===10?1.5:.66)+')';sp.style.opacity=1}
  var d=z.querySelector('.dole');if(nove){d.innerHTML=TAHNI;anim(d,[{opacity:0},{opacity:0},{opacity:1}],800)}}
 function vys(){var d=z.querySelector('.dole'),te=z.querySelector('.te');d.innerHTML=dole(s);anim(d,[{opacity:0},{opacity:1}],600);te.scrollTo({top:te.scrollHeight,behavior:KLID?'auto':'smooth'})}
 z.addEventListener('click',function(e){var b=e.target.closest('[data-j],[data-l],[data-p],[data-s]');if(!b||bezi||performance.now()-otoc<120)return;var q=b.dataset,drz=false;
  if(q.l){var rb=b.getBoundingClientRect(),x=e.detail?e.clientX-rb.left:60,y=e.detail?e.clientY-rb.top:24;if(s.krok==='oblast'){if(s.ob!==2)posvitOb(+q.l,x,y);else if(e.detail===0)b.parentNode._zvol(+q.r)}else if(!s.vyklad)posvit(+q.l,x,y);return}
  else if(q.p){s.panel=q.p;s.str=0;drz='bez'}else if(q.s){s.str=Math.max(0,Math.min(2,(s.str||0)+ +q.s));drz='bez'}
  else switch(q.j){case 'druh':Object.assign(s,{vyklad:!s.vyklad,krok:s.vyklad?'tah':'oblast',tvar:s.vyklad?0:1,tazeno:0,oblast:undefined});break;case 'tahat':s.krok='tah';s.tazeno=0;break;case 'panel':panel('jak');return;case 'zavri':zavri();return;
   case 'vyznam':var on=z.querySelector('.te').classList.toggle('oz');[].forEach.call(z.querySelectorAll('[data-j=vyznam]'),function(q){q.setAttribute('aria-expanded',on)});z.querySelector('.na i').textContent=on?'×':'?';if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU});return;
   case 'los':case 'runa':if(!s.vyklad)s.krok='sfera';else{s.tazeno=q.j==='los'?3:(s.tazeno||0)+1;drz='bez';if(s.tazeno>=3){s.krok='cteni';drz=false}}break;
   case 'cteni':s.krok='cteni';break;case 'zrcadlo':s.krok='zrcadlo';break;case 'lucerna':s.krok='lucerna';s.lampa=null;s.dal=false;break;case 'dal':s.dal=true;vys();return;
   case 'zpet':if(s.krok==='tah')s.oblast=undefined;if(stoj){s.lampa=null;s.dal=false;s.krok=zac.krok;break}s.krok=s.krok==='tah'?'oblast':s.krok==='lucerna'?'zrcadlo':s.krok==='zrcadlo'?'cteni':s.krok==='cteni'&&!s.vyklad?'sfera':'tah';s.tazeno=0;break;case 'znovu':Object.assign(s,{krok:stoj?zac.krok:s.vyklad?'oblast':'tah',tazeno:0,lampa:null,dal:false,oblast:undefined});break}
  kresli(drz)});
 kresli(stoj?'bez':false);
 return {s:s,z:z,kresli:kresli,panel:panel,zavri:zavri}}
var VY=tel('t2','','',{krok:'sfera'},1),TE=[];
[['1. Hladina','Kameny spadnou do vody, na okamžik je vidět jejich odraz a kruhy. Pak The Mirror vyjede nahoru a všechno překryje; zůstane jen čára hladiny.'],['2. Rub kamene','Malý kámen s runou vyroste a otočí se. Rub má tentýž obrys, jen zrcadlově, a znak na něm není. U výkladu se otočí kámen, který výklad nese.']].forEach(function(q,i){
 var a=tel('t3',q[0],q[1],{krok:'zrcadlo',zr:i+1},1);a.s.jenZr=1;TE.push(a)});
(function(){var el=document.getElementById('o0');el.innerHTML=['Jedna runa','Norny (3)','Kříž (5)','Podkova (7)','Yggdrasil (9)'].map(function(n,i){return '<button data-v="'+i+'" class="'+(i?'':'on')+'">'+n+'</button>'}).join('');
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(el.children,function(x){x.classList.toggle('on',x===b)});TE.forEach(function(a){a.s.tvar=+b.dataset.v;a.s.vyklad=a.s.tvar>0;a.kresli(false)})}})();
var OB=[['1. Kruh s lucernou uprostřed (doporučuju)','Pět míst kolem lucerny. Světlo přejede k tomu, které vybereš.'],['2. Kolečko','Jména se otáčejí prstem, prostřední je ve světle.'],['3. Dotyk','Totéž co Lucerna po čtení, jen beze slov: texty před tahem ještě nejsou.']].map(function(q,i){return tel('t6',q[0],q[1],{krok:'oblast',vyklad:true,tvar:1,ob:i+1},1)});
var C=tel('t5','','',{});
document.getElementById('pomalu').onclick=function(){POMALU=POMALU===1?4:1;this.classList.toggle('on',POMALU>1)};
[['o1',['Jedna runa','Výklad (Norny)'],'vyklad'],['o2',UCTY,'ucet'],['o3',['Zrcadlo: hladina','rub kamene'],'zr'],['o4',['Oblast u výkladu: kruh','kolečko','dotyk'],'ob']].forEach(function(o){var el=document.getElementById(o[0]);
 el.innerHTML=o[1].map(function(n,i){return '<button data-v="'+i+'">'+n+'</button>'}).join('');
 function on(){[].forEach.call(el.children,function(b,i){b.classList.toggle('on',o[2]==='vyklad'?!!i===C.s.vyklad:o[2]==='ucet'?i===C.s.ucet:i+1===C.s[o[2]])})}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.v;if(o[2]==='vyklad')Object.assign(C.s,{vyklad:!!i,tvar:i,krok:i?'oblast':'tah',tazeno:0,oblast:undefined});else if(o[2]==='ucet')Object.assign(C.s,{ucet:i,krok:C.s.vyklad?'oblast':'tah',tazeno:0,oblast:undefined});else C.s[o[2]]=i+1;C.kresli(false);[].forEach.call(document.querySelectorAll('#o1,#o2,#o3,#o4'),function(q){q._on()})};el._on=on;on()});
</script></body></html>'''
slozit('2026-12-28-kolekce-otevreni.html', KOLEKCE)
slozit('2026-12-28-prostredi-v4.html', V4)
