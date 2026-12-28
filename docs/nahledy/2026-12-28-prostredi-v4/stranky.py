# Dva živé náhledy k hlášením ownera 2026-12-28 (66bb9175, 6944b32b, 50122d0b). Kresby, písma a texty z v2/ (git HEAD), EN.
#   python -X utf8 docs/nahledy/2026-12-28-prostredi-v4/stranky.py
# Čtení Kenazu = SFERY_VETY.konvice z appky; Zrcadlo #171 a Lucerna 2 #179 = schválené texty z docs/runy/kenaz.md 8.4. Co V4 ještě nemá
# napsané, je v náhledu šedý pruh, ne vymyšlená věta. Věty pod velkým kamenem = M2, M5, M6 z oddílu 2 téhož hesla (schválený, H182).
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
SYM = ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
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
.vz{position:relative;height:156px;margin-top:10px}.ap .vz .kn{position:absolute;left:50%;top:18px;transform:translateX(-50%);transition:left .45s cubic-bezier(.3,0,.15,1);padding:4px}.vz .kn svg{display:block;transition:filter .5s}.vz .kn em{position:absolute;right:-13px;top:-4px;font:15px Literata,serif;color:#D6A85C;transition:opacity .2s}
.oz .vz .kn{left:48px}.oz .vz .kn svg{filter:drop-shadow(0 0 9px rgba(255,191,0,.6))}.oz .vz .kn em{opacity:0}
.vz .vt{position:absolute;left:112px;right:0;top:4px;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:7px;font-size:15px;line-height:1.42;color:#E6E2D8}.vz .vt span{opacity:0;transition:opacity .15s}.oz .vz .vt span{opacity:1;transition:opacity .4s calc(var(--i)*95ms + 380ms)}
.ap .sf{display:block;width:100%;text-align:left;padding:15px 0;border-bottom:1px solid #1d2a40}.sf b{display:block;font:15px Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;font-weight:500}.sf em{font:12.5px Literata,serif;color:#8ba5c0;float:right;margin-top:3px}
.oz .sf b{animation:roz 1.5s calc(var(--k)*95ms + 420ms) both}@keyframes roz{0%{text-shadow:none}35%{text-shadow:0 0 16px rgba(255,191,0,1),0 0 5px rgba(255,191,0,.8)}100%{text-shadow:0 0 9px rgba(255,191,0,.35)}}
/* Zrcadlo */
.zj{text-align:center;font:19px Cinzel,serif;letter-spacing:5px;color:#FFBF00;text-transform:uppercase;margin:6px -5px 14px 0}.zt span{animation:nab .7s calc(var(--i)*.55s + var(--od,.9s)) both}@keyframes nab{0%{opacity:0}}
.vo{position:relative;height:216px;margin:12px -16px 0;overflow:hidden}.vo .a,.vo .b{position:absolute;left:50%;transform:translateX(-50%)}.vo .a{bottom:118px}.vo .b{top:104px;-webkit-mask-image:linear-gradient(#000,transparent 94%);mask-image:linear-gradient(#000,transparent 94%);animation:nab 1.3s .25s both}.vo .b svg{display:block;transform:scaleY(-1);opacity:.62}.vo .a svg{display:block}
.vo .h{position:absolute;left:0;right:0;top:101px;height:1px;background:linear-gradient(90deg,transparent,#D6A85C 30%,#ffdf8a 50%,#D6A85C 70%,transparent);animation:hla .8s cubic-bezier(.2,0,.1,1) both}@keyframes hla{0%{transform:scaleX(0)}}
.vo .k{position:absolute;left:50%;top:101px;width:120px;height:18px;margin:-9px 0 0 -60px;border:1px solid rgba(214,168,92,.8);border-radius:50%;animation:kru 2s cubic-bezier(.1,.5,.3,1) both}.vo .k+.k{animation-delay:.35s}@keyframes kru{0%{transform:scale(.2);opacity:.9}100%{transform:scale(2.7);opacity:0}}
.rb_{position:relative;width:326px;margin:14px auto 0;perspective:900px}.rb_ .o{animation:oto .95s cubic-bezier(.2,0,.1,1) both;position:relative}@keyframes oto{0%{transform:rotateY(180deg) scale(.24)}100%{transform:none}}.rb_ .o>svg{display:block;opacity:.6}.rb_ .o::before{content:'';position:absolute;inset:9% 9%;background:radial-gradient(ellipse at 35% 22%,rgba(120,150,190,.2),rgba(10,12,18,0) 62%);border-radius:30px}
.rb_ .i{position:absolute;inset:0;padding:0 50px;display:flex;flex-direction:column;justify-content:center;text-align:center}.rb_ .i .tx{font-size:16px;line-height:1.55}
.dv{position:relative;height:128px;margin:16px -16px 0;overflow:hidden}.dv svg{position:absolute;left:50%;top:8px;margin-left:-38px}.dv .p{transform:translateX(-52px);animation:pl .7s cubic-bezier(.3,0,.15,1) both}.dv .q{transform:translateX(52px) scaleX(-1);opacity:.55;animation:pr .7s cubic-bezier(.3,0,.15,1) both}@keyframes pl{0%{transform:none}}@keyframes pr{0%{transform:scaleX(0);opacity:0}}.dv i{position:absolute;left:50%;top:0;bottom:0;width:1px;background:linear-gradient(transparent,#ffdf8a,transparent);box-shadow:0 0 12px rgba(255,191,0,.8);animation:nab .6s both}
/* Lucerna */
.lh{text-align:center;font-size:17px;color:#E6E2D8;margin:2px 0 4px}.lm{position:relative;margin:0 -16px;overflow:hidden}.ap .lm button{color:#a9bdd1;font:15.5px/1.3 Literata,serif;transition:color .35s,opacity .35s,text-shadow .35s}.ap .lm button.on{color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.8)}.lm.vy button:not(.on){opacity:.32}
.pl_{filter:drop-shadow(0 0 7px rgba(255,191,0,.9))}
.l1{height:262px}.l1 .pl_{position:absolute;left:50%;top:8px;margin-left:-8px;z-index:2}.l1 .kz{position:absolute;left:50%;top:26px;width:0;height:0;transform:rotate(var(--u,0deg));transition:transform .7s cubic-bezier(.3,0,.15,1)}.l1 .kz::before{content:'';position:absolute;left:-52px;top:0;width:104px;height:250px;opacity:.55;transform:scale(.42,.5);transform-origin:50% 0;transition:transform .7s cubic-bezier(.3,0,.15,1),opacity .7s;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(rgba(255,191,0,.42),rgba(255,191,0,.12) 62%,transparent);filter:blur(5px)}.l1.vy .kz::before{transform:none;opacity:1}.l1 button{position:absolute;width:150px;min-height:44px}
.l2{height:296px}.l2 svg.kr2{position:absolute;left:0;top:0;width:100%;height:100%}.l2 .vy2{opacity:0;transition:opacity .5s}.l2 .vy2.on{opacity:1}.l2 button{position:absolute;min-height:44px;transform:translate(-50%,-50%)}.l2 .st2{width:112px;height:112px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:14.5px!important;color:#E6E2D8!important}
.l3{height:250px;touch-action:none;cursor:grab;-webkit-mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent);mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent)}.l3::before{content:'';position:absolute;left:0;right:0;top:50%;height:58px;margin-top:-29px;background:radial-gradient(ellipse 46% 50% at 50% 50%,rgba(255,191,0,.3),transparent)}.ap .l3 button{position:absolute;left:0;right:0;top:50%;height:46px;margin-top:-23px;font-size:20px;transition:color .2s}
.zv{position:relative;display:flex;flex-direction:column;align-items:center;margin:2px -16px 6px;padding-top:2px}.ap .zv button{position:relative;font:16.5px Literata,serif;color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.6);min-height:44px;padding:0 16px}.zv small{font:12px Literata,serif;color:#8ba5c0;text-shadow:none;margin-left:8px}
.zv.v1::before{content:'';width:190px;height:58px;margin:-3px 0 -34px;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(rgba(255,191,0,.4),transparent);filter:blur(4px)}.zv.v2{flex-direction:row;justify-content:center}.zv.v2 button{padding:0 0 0 10px}.zv.v3::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 40% 60% at 50% 50%,rgba(255,191,0,.24),transparent)}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before{animation:none!important;transition:none!important}}
table{border-collapse:collapse;max-width:900px;font-size:14.5px}td,th{border-bottom:1px solid #22304a;padding:8px 14px 8px 0;text-align:left;vertical-align:top}th{color:#9db0c3;font-weight:500}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Prostředí pro V4: jedna runa a výklady</h1>
<p class="uv">Všechny telefony jsou živé. Šedé pruhy jsou texty, které V4 ještě nemá napsané.</p>
<div class="ov"><button id="pomalu">Pustit všechno čtyřikrát pomaleji</button></div>
<h2>1. Návod z boku: jak vyjíždí a zajíždí</h2>
<p class="uv">Vyjede zprava za třetinu vteřiny. Zavře se křížkem, ťuknutím vedle, tlačítkem zpět v telefonu, nebo ho prstem odsuneš doprava a jede s ním; pustíš-li ho brzy, vrátí se.</p>
<div class="telefony" id="t1"></div>
<h2>2. Cesty runy: ťukni na velký kámen</h2>
<p class="uv">Kámen uhne doleva a věty o runě se píšou po slovech. S každou větou se rozsvítí cesta, která z ní vychází. Druhé ťuknutí kámen vrátí.</p>
<div class="telefony" id="t2"></div>
<h2>3. Zrcadlo: tři podoby</h2><div class="telefony" id="t3"></div>
<h2>4. Lucerna: tři podoby bez rámečků</h2>
<p class="uv">Ťukni, kam má svítit. Vybrané jméno pak zůstane nad textem ve světle a ťuknutím na něj vybíráš znovu.</p><div class="telefony" id="t4"></div>
<h2>5. Celá cesta od tahu po deník</h2>
<p class="uv">Přepni, co táhneš, který účet máš a které podoby chceš vidět.</p>
<div class="ov" id="o1"></div><div class="ov" id="o2"></div><div class="ov" id="o3"></div><div class="ov" id="o4"></div>
<div class="telefony" id="t5"></div>
<h2>Co z dnešní obrazovky ve V4 nebude</h2>
<table><tr><th>dnes</th><th>ve V4</th></tr>
<tr><td>formulář před čtením (oblast, co hledáš, na kdy) a tlačítko BEGIN THE READING</td><td>u jedné runy pryč, začíná se rovnou tahem; u výkladů zůstane jen oblast, jednou a dobrovolně</td></tr>
<tr><td>význam runy vybírá los, člověk o něm neví</td><td>po tahu si člověk vybere jednu ze tří cest runy, nebo to nechá na Rúnarovi</td></tr>
<tr><td>věta ✦ pod čtením u placených účtů</td><td>místo ní Zrcadlo; Rune Seeker má dál ✦</td></tr>
<tr><td>Ask s vlastní otázkou</td><td>Lucerna: první svítí do vybrané části života (Rune Walker a výš), druhá dává odstup (Rune Wanderer)</td></tr>
<tr><td>dva rozbalovací papíry HOW A READING WORKS a BEFORE WE BEGIN</td><td>jeden panel z boku, stránky místo posouvání</td></tr>
<tr><td>čtyři z deseti vět návodu (mluví o formuláři)</td><td>pryč spolu s formulářem</td></tr></table>
<script>
var D=__D__,VB=__VB__,R=D.r,POMALU=1;__LISTA__
var KLID=matchMedia('(prefers-reduced-motion:reduce)').matches;
var MIRROR=['Staying with one thing is how a thought gets all the way to its end.','Meanwhile other things press in, and some of them cannot wait.','A thought set down halfway does not always come back the same.'];
var L2='What hurries and what matters often arrive in the same voice. What is pulling at you right now, before anything is done about it?';
var STAGES=['Relationships','Work & creating','Direction & decisions','Me & my habits','Body & energy'],CELE='The whole image';
var CESTY=['What the Light Shows','Taking Shape','Keeping the Flame'];
var UCTY=['Rune Seeker','Rune Walker','Rune Wanderer'];
var ZR=['TURN THE STONE OVER','LOOK INTO THE WATER','TURN THE STONE OVER','HOLD UP THE MIRROR'];
function pruhy(n,p){var o='';for(var i=0;i<n;i++)o+='<span class="sd" style="width:'+[100,94,97,62][i%4]+'%"></span>';return o+(p?'<p class="pz">'+p+'</p>':'')}
function svicka(){return '<div class="sv" aria-hidden="true"><i></i><u></u></div>'}
function plam(w){return '<svg class="pl_" width="'+w+'" height="'+w*1.45+'" viewBox="0 0 16 23" aria-hidden="true"><path d="M8 0c1 5 7 8 7 14a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3C8 7 7 4 8 0z" fill="#FFBF00"/><path d="M8 11c1 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6z" fill="#FFF0B8"/></svg>'}
function jmeno(l){return l===9?CELE:STAGES[l]}
/* Zrcadlo: 1 hladina, 2 rub kamene, 3 dvojice */
function zrcadlo(s,N){var runy=s.vyklad?N:['Kenaz'],w=s.vyklad?46:64,rada=function(a){return '<div style="display:flex;gap:18px">'+a.map(function(n){return k(n,w)}).join('')+'</div>'};
 var tx=s.vyklad?pruhy(4):'<p class="tx zt" style="--od:'+(s.zr===2?'.8s':'1s')+'">'+MIRROR.map(function(v,i){return '<span style="--i:'+i+'">'+v+' </span>'}).join('')+'</p>',nad='<p class="zj">The Mirror</p>';
 if(s.zr===1)return '<div class="vo"><div class="a">'+rada(runy)+'</div><div class="b" style="filter:url(#vl'+s.id+')">'+rada(runy).replace(/<svg /g,'<svg ')+'</div><i class="k"></i><i class="k"></i><i class="h"></i></div>'+nad+tx;
 if(s.zr===2)return '<div class="rb_"><div class="o">'+k('Blank',326)+'<div class="i"><p class="zj" style="font-size:16px;margin-bottom:12px">The Mirror</p>'+tx+'</div></div></div>';
 return (s.vyklad?'<div class="km">'+runy.slice().reverse().map(function(n){return '<span style="transform:scaleX(-1);opacity:.55">'+k(n,46)+'</span>'}).join('')+'</div>':'<div class="dv"><div class="p">'+k('Kenaz',76)+'</div><div class="q">'+k('Kenaz',76)+'</div><i></i></div>')+nad+tx}
/* Lucerna: 1 kužel, 2 kruh, 3 kolečko */
var MISTA1=[[14,52],[196,52],[14,122],[196,122],[14,192],[196,192]],PORADI1=[0,1,2,3,4,9];
function bod(i,r){var a=(-90+72*i)*Math.PI/180;return [180+r*Math.cos(a),150+r*Math.sin(a)]}
function vysec(i){var a=(-90+72*i)*Math.PI/180,d=.36,r=132,p=function(u,q){return (180+q*Math.cos(u)).toFixed(1)+' '+(150+q*Math.sin(u)).toFixed(1)};return 'M'+p(a-d,56)+'L'+p(a-d,r)+'A'+r+' '+r+' 0 0 1 '+p(a+d,r)+'L'+p(a+d,56)+'A56 56 0 0 0 '+p(a-d,56)+'Z'}
function lucerna(s){
 if(s.lu===1)return '<div class="lm l1">'+plam(16)+'<div class="kz"></div>'+PORADI1.map(function(l,i){return '<button data-l="'+l+'" style="left:'+MISTA1[i][0]+'px;top:'+MISTA1[i][1]+'px">'+jmeno(l)+'</button>'}).join('')+'</div>';
 if(s.lu===2)return '<div class="lm l2"><svg class="kr2" viewBox="0 0 360 296" aria-hidden="true"><defs><radialGradient id="rg'+s.id+'" gradientUnits="userSpaceOnUse" cx="180" cy="150" r="134"><stop offset=".36" stop-color="#FFBF00" stop-opacity=".6"/><stop offset="1" stop-color="#FFBF00" stop-opacity="0"/></radialGradient></defs><circle cx="180" cy="150" r="56" fill="none" stroke="#D6A85C" stroke-opacity=".75"/><circle class="vy2" data-w="9" cx="180" cy="150" r="134" fill="url(#rg'+s.id+')"/>'
   +STAGES.map(function(a,i){var b=bod(i,56);return '<path class="vy2" data-w="'+i+'" d="'+vysec(i)+'" fill="url(#rg'+s.id+')"/><circle cx="'+b[0].toFixed(1)+'" cy="'+b[1].toFixed(1)+'" r="3.5" fill="#D6A85C"/>'}).join('')+'</svg>'
   +'<button class="st2" data-l="9" style="left:180px;top:150px">'+plam(12)+'The whole<br>image</button>'+STAGES.map(function(a,i){var p=[[180,60],[292,122],[258,238],[102,238],[68,122]][i];return '<button data-l="'+i+'" style="left:'+p[0]+'px;top:'+p[1]+'px;width:'+(i===0?150:108)+'px">'+(i===0?a:a.replace(' & ',' &<br>'))+'</button>'}).join('')+'</div>';
 return '<div class="lm l3" data-kolo>'+[0,1,9,2,3,4].map(function(l,i){return '<button data-l="'+l+'" data-r="'+i+'">'+jmeno(l)+'</button>'}).join('')+'</div>'}
function zvolene(s){var b='<button data-l="-1" aria-label="'+jmeno(s.lampa)+', choose again">'+jmeno(s.lampa)+'<small>⌄</small></button>',m='';
 if(s.lu===2)m='<svg class="pl_" width="40" height="40" viewBox="40 10 280 280" aria-hidden="true"><circle cx="180" cy="150" r="56" fill="'+(s.lampa===9?'#FFD35A':'none')+'" stroke="#D6A85C" stroke-width="8"/>'+(s.lampa===9?'<circle cx="180" cy="150" r="96" fill="none" stroke="#D6A85C" stroke-width="5" stroke-opacity=".5"/>':'<path d="'+vysec(s.lampa)+'" fill="#FFD35A"/>')+'</svg>';
 return '<div class="zv v'+s.lu+'">'+m+b+'</div>'}
/* s = {vyklad, ucet, krok, oblast, tazeno, panel, str, zr, lu, lampa, dal, id} */
function obraz(s){var N=['Fehu','Gebo','Isa'],h;
 if(s.krok==='tah'){h=lista('RUNE READING')+'<div class="te"><div class="rd"><button data-j="druh">'+(s.vyklad?'NORNS':'SINGLE RUNE')+' ⌄</button><button>FOR ME ⌄</button><button class="hw" data-j="panel">HOW IT WORKS ›</button></div>'
   +(s.vyklad?'<p class="nd" style="margin-top:4px">Area of life <span style="color:#8ba5c0;letter-spacing:0;text-transform:none;font-family:Literata">(optional)</span></p><div class="ob">'+STAGES.map(function(a,i){return '<button data-o="'+i+'" class="'+(s.oblast===i?'on':'')+'">'+a+'</button>'}).join('')+'</div>':'')
   +'<p class="nd" style="text-align:center">'+(s.vyklad?'Draw your runes · '+(s.tazeno||0)+' of 3':'Draw your rune')+'</p><div class="mr">'+R.map(function(r,i){return '<button data-j="runa" data-i="'+i+'" class="'+(s.vyklad&&N.slice(0,s.tazeno||0).indexOf(r.n)>=0?'on':'')+'">'+k(r.n,s.vyklad?36:42)+r.n+'</button>'}).join('')+'</div><button class="bt ti" data-j="los">LET THE RUNES DECIDE</button></div>'}
 if(s.krok==='sfera'){var i=0,konec=[],vety=D.m.map(function(v){var o='<p>'+v.split(' ').map(function(x){return '<span style="--i:'+(i++)+'">'+x+' </span>'}).join('')+'</p>';konec.push(i);i+=4;return o}).join('');
  h=lista('RUNE READING',1)+'<div class="te"><div class="vz"><button class="kn" data-j="vyznam" aria-expanded="false" aria-label="What Kenaz means">'+k('Kenaz',84)+'<em>?</em></button><div class="vt" aria-live="polite">'+vety+'</div></div><p class="na">Kenaz</p><p class="kw" style="margin-bottom:8px">Three ways this rune can go. Choose one.</p>'
   +CESTY.map(function(n,i){return '<button class="sf" data-j="cteni" style="--k:'+konec[i]+'">'+(i===1?'<em>read before</em>':'')+'<b>'+n+'</b>'+pruhy(1)+'</button>'}).join('')+'<button class="bt" data-j="cteni">LET RÚNAR CHOOSE</button></div>'}
 if(s.krok==='cteni')h=lista('RUNE READING',1,1)+'<div class="te">'+(s.vyklad?'<div class="km">'+N.map(function(n){return k(n,46)}).join('')+'</div><div class="ct">'+svicka()+N.map(function(n){return '<p class="nd">'+n+'</p>'+pruhy(3)}).join('')+'</div><p class="pz">Jméno runy stojí nad svou částí, ne ve větě. Texty výkladů zatím stojí.</p>'
     :'<div class="km">'+k('Kenaz',64)+'</div><p class="na">Kenaz</p><p class="kw">Keeping the Flame</p><div class="ct">'+svicka()+'<p class="tx">'+D.ct.join(' ')+'</p></div>')
   +(s.ucet===0?(s.vyklad?'<p class="ot">✦</p>'+pruhy(1):'<p class="ot">'+D.my+'</p>')+'<button class="bt ti" data-j="znovu">DRAW AGAIN</button>':'<button class="bt" data-j="zrcadlo">'+ZR[s.zr]+'</button>')+'</div>';
 if(s.krok==='zrcadlo'){h=lista('RUNE READING',1,1)+'<div class="te">'+zrcadlo(s,N)+'<p class="nd" style="margin-top:34px;text-align:center">The Lantern</p>'
   +(s.vyklad?'<div class="zv v'+s.lu+'"><button>'+(s.oblast==null?'The whole spread':STAGES[s.oblast])+'</button></div>'+pruhy(2)
     :s.lampa==null?'<p class="lh">Where should it shine?</p>'+lucerna(s):zvolene(s)+pruhy(2));
   var hotovo=s.vyklad||s.lampa!=null;
   if(hotovo&&s.ucet===2)h+=s.dal?(s.vyklad?'<div style="height:14px"></div>'+pruhy(2):'<p class="tx" style="margin-top:22px">'+L2+'</p>'):'<button class="bt" data-j="dal">HOLD THE LANTERN HIGHER</button>';
   if(hotovo&&(s.ucet===1||s.dal))h+='<p class="pn">What stayed with you</p><button class="bt ti" data-j="znovu">KEEP IT IN THE JOURNAL</button>';
   h+='</div>'}
 if(s.panel){var ST=s.panel==='jak'?[[D.g[4],D.g[5]],[D.g[6],D.g[7]],[D.g[8],D.g[9]]]:[[D.ri]],n=Math.min(s.str||0,ST.length-1);
  h+='<div class="ta" data-j="zavri"></div><div class="pa" role="dialog" aria-label="How it works"><div class="zl"><button data-p="jak" class="'+(s.panel==='jak'?'on':'')+'">HOW IT WORKS</button><button data-p="nez" class="'+(s.panel==='nez'?'on':'')+'">BEFORE WE BEGIN</button><button class="x" data-j="zavri" aria-label="Close">×</button></div><div class="st"><div class="ct">'+svicka()+ST[n].map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'+(ST.length>1?'<div class="li2"><button data-s="-1" aria-label="Previous">‹</button><span>'+(n+1)+' / '+ST.length+'</span><button data-s="1" aria-label="Next">›</button></div>':'')+'</div>'}
 return h+'<svg width="0" height="0" style="position:absolute"><filter id="vl'+s.id+'" x="-30%" y="-10%" width="160%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.011 0.075" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></svg>'}
var POCET=0;
function tel(kam,nazev,popis,zac,stoj){
 var x=document.createElement('div');x.className='sl';x.innerHTML=(nazev?'<b>'+nazev+'</b>':'')+(popis?'<i>'+popis+'</i>':'')+'<div class="ap"></div>';document.getElementById(kam).appendChild(x);
 var z=x.lastChild,s=Object.assign({vyklad:false,ucet:2,krok:'tah',zr:1,lu:2,id:++POCET},zac),bezi=false,otoc=0;
 function anim(el,kf,ms,e){return el.animate(kf,{duration:KLID?1:ms*POMALU,easing:e||'cubic-bezier(.2,0,.1,1)',fill:'both'}).finished}
 function vlna(){var d=z.querySelector('feDisplacementMap'),t0=performance.now();if(!d||KLID)return;(function krok(t){var q=Math.min(1,(t-t0)/(2600*POMALU));d.setAttribute('scale',(4+30*Math.pow(1-q,2.2)).toFixed(1));if(q<1&&d.isConnected)requestAnimationFrame(krok)})(t0)}
 function kresli(drz){var te=z.querySelector('.te'),y=drz&&te?te.scrollTop:0;z.innerHTML=obraz(s);z.querySelector('.te').scrollTop=y;
  if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU});
  if(drz==='bez')z.getAnimations({subtree:true}).forEach(function(a){a.finish()});else if(s.krok==='zrcadlo'&&s.zr===1)vlna();
  var kl=z.querySelector('[data-kolo]');if(kl)kolo(kl)}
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
 function kolo(el){var bs=[].slice.call(el.children),n=bs.length,p=2,h=null,raf=0;
  function kr(){bs.forEach(function(b){var o=+b.dataset.r-p,a=Math.abs(o);b.style.transform='translateY('+(Math.sign(o)*(1-Math.pow(.8,a))*195).toFixed(1)+'px) scale('+Math.max(.55,1-.17*a).toFixed(3)+')';b.style.opacity=Math.max(.34,1-.3*a);b.classList.toggle('on',a<.5)})}
  function jed(c,po){cancelAnimationFrame(raf);var od=p,t0=performance.now();(function f(q){var u=KLID?1:Math.min(1,Math.max(0,(q-t0)/(300*POMALU)));p=od+(c-od)*(1-Math.pow(1-u,3));kr();if(u<1)raf=requestAnimationFrame(f);else if(po)po()})(t0)}
  el.addEventListener('pointerdown',function(e){h={y:e.clientY,p:p,m:false};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',function(e){if(!h)return;var d=e.clientY-h.y;if(Math.abs(d)>5)h.m=true;if(h.m){p=Math.max(0,Math.min(n-1,h.p-d/46));kr()}});
  el.addEventListener('pointerup',function(e){if(!h)return;var q=h;h=null;if(q.m){jed(Math.round(p));return}
   var o=(e.clientY-el.getBoundingClientRect().top-el.clientHeight/2),c=Math.max(0,Math.min(n-1,Math.round(p)+(Math.abs(o)<26?0:Math.sign(o)*(Math.abs(o)<72?1:2))));jed(c,function(){posvit(+bs[c].dataset.l,1)})});
  el._zvol=function(r){jed(r,function(){posvit(+bs[r].dataset.l,1)})};kr()}
 function posvit(l,hned){var m=z.querySelector('.lm');if(bezi||!m)return;bezi=true;m.classList.add('vy');[].forEach.call(m.querySelectorAll('button'),function(b){b.classList.toggle('on',+b.dataset.l===l)});
  if(s.lu===1){var i=PORADI1.indexOf(l),bx=MISTA1[i][0]+75-180,by=MISTA1[i][1]+22-26;m.querySelector('.kz').style.setProperty('--u',(-Math.atan2(bx,by)*180/Math.PI).toFixed(1)+'deg')}
  if(s.lu===2)[].forEach.call(m.querySelectorAll('.vy2'),function(v){v.classList.toggle('on',+v.dataset.w===l)});
  setTimeout(function(){bezi=false;s.lampa=l;s.dal=false;kresli('bez');var q=z.querySelector('.zv');if(q){var te=z.querySelector('.te');for(var e=q;e;e=e.nextElementSibling)anim(e,[{opacity:0},{opacity:1}],420)}},(hned?380:1050)*(KLID?.3:POMALU))}
 z.addEventListener('click',function(e){var b=e.target.closest('[data-j],[data-o],[data-l],[data-p],[data-s]');if(!b||bezi||performance.now()-otoc<120)return;var q=b.dataset,drz=false;
  if(q.o){s.oblast=s.oblast===+q.o?null:+q.o;drz='bez'}
  else if(q.l){if(q.l==='-1'){s.lampa=null;s.dal=false;kresli('bez')}else if(s.lu!==3)posvit(+q.l);else if(e.detail===0)b.parentNode._zvol(+q.r);return}
  else if(q.p){s.panel=q.p;s.str=0;drz='bez'}else if(q.s){s.str=Math.max(0,Math.min(2,(s.str||0)+ +q.s));drz='bez'}
  else switch(q.j){case 'druh':Object.assign(s,{vyklad:!s.vyklad,krok:'tah',tazeno:0,oblast:null});break;case 'panel':panel('jak');return;case 'zavri':zavri();return;
   case 'vyznam':var on=z.querySelector('.te').classList.toggle('oz');b.setAttribute('aria-expanded',on);if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU});return;
   case 'los':case 'runa':if(!s.vyklad)s.krok='sfera';else{s.tazeno=q.j==='los'?3:(s.tazeno||0)+1;drz='bez';if(s.tazeno>=3){s.krok='cteni';drz=false}}break;
   case 'cteni':s.krok='cteni';break;case 'zrcadlo':s.krok='zrcadlo';s.lampa=null;s.dal=false;break;case 'dal':s.dal=true;drz='bez';break;
   case 'zpet':if(stoj){s.lampa=null;s.dal=false;s.krok=zac.krok;break}s.krok=s.krok==='zrcadlo'?'cteni':s.krok==='cteni'&&!s.vyklad?'sfera':'tah';s.tazeno=0;break;case 'znovu':Object.assign(s,{krok:stoj?zac.krok:'tah',tazeno:0,lampa:null,dal:false});break}
  kresli(drz)});
 kresli(stoj?'bez':false);
 return {s:s,z:z,kresli:kresli,panel:panel,zavri:zavri}}
var P=tel('t1','','',{krok:'tah'},1),VY=tel('t2','','',{krok:'sfera'},1),TE=[];
[['1. Hladina (doporučuju)','Kámen stojí nad klidnou vodou a pod ním je jeho odraz. Voda se nejdřív rozvlní a pak uklidní, teprve potom přijde text. Funguje u všech 25 run, protože odraz je vzhůru nohama.'],['2. Rub kamene','Kámen se otočí a jeho hladká zadní strana vyroste přes celou šířku. Zrcadlo je napsané na ní. Delší text se ale do kamene nemusí vejít.'],['3. Dvojice','Z runy vystoupí její zrcadlový obraz a mezi nimi je proužek světla. U souměrných run (Isa, Gebo, Dagaz) ale vypadají oba kameny stejně.']].forEach(function(q,i){
 var a=tel('t3',q[0],q[1],{krok:'zrcadlo',zr:i+1,lampa:9},1);a.s.jenZr=1;TE.push(a);var b=document.createElement('div');b.className='ov';b.style.margin='10px 0 0';b.innerHTML='<button>Přehrát znovu</button>';b.firstChild.onclick=function(){a.kresli(false)};a.z.parentNode.appendChild(b)});
[['1. Kužel','Plamen je nahoře a svítí dolů. Ťukneš na jméno, kužel se k němu otočí a ostatní pohasnou.'],['2. Kruh (doporučuju)','Uprostřed je plamen a celý obraz, kolem něj pět částí života. Světlo vyjde ze středu tím směrem, který vybereš.'],['3. Kolečko','Jména se otáčejí prstem nahoru a dolů jako runy na stojanu v Kolekci. Prostřední je ve světle, ťuknutím ho potvrdíš.']].forEach(function(q,i){
 var a=tel('t4',q[0],q[1],{krok:'zrcadlo',zr:1,lu:i+1},1);TE.push(a)});
function kLucerne(){TE.slice(3).forEach(function(a){var te=a.z.querySelector('.te'),n=a.z.querySelector('.nd');te.scrollTop=n.offsetTop-14})}
var C=tel('t5','','',{});
var b1=document.createElement('div');b1.className='ov';b1.style.margin='10px 0 0';b1.innerHTML='<button>Přehrát vyjetí a zajetí</button>';P.z.parentNode.appendChild(b1);
b1.firstChild.onclick=async function(){if(P.s.panel)return P.zavri();await P.panel('jak');setTimeout(function(){P.zavri()},1100*POMALU)};
document.getElementById('pomalu').onclick=function(){POMALU=POMALU===1?4:1;this.classList.toggle('on',POMALU>1)};
[['o1',['Jedna runa','Výklad (Norny)'],'vyklad'],['o2',UCTY,'ucet'],['o3',['Zrcadlo: hladina','rub kamene','dvojice'],'zr'],['o4',['Lucerna: kužel','kruh','kolečko'],'lu']].forEach(function(o){var el=document.getElementById(o[0]);
 el.innerHTML=o[1].map(function(n,i){return '<button data-v="'+i+'">'+n+'</button>'}).join('');
 function on(){[].forEach.call(el.children,function(b,i){b.classList.toggle('on',o[2]==='vyklad'?!!i===C.s.vyklad:o[2]==='ucet'?i===C.s.ucet:i+1===C.s[o[2]])})}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.v;if(o[2]==='vyklad')Object.assign(C.s,{vyklad:!!i,krok:'tah',tazeno:0});else if(o[2]==='ucet')Object.assign(C.s,{ucet:i,krok:'tah',tazeno:0});else C.s[o[2]]=i+1;C.kresli(false);[].forEach.call(document.querySelectorAll('#o1,#o2,#o3,#o4'),function(q){q._on()})};el._on=on;on()});
kLucerne();
</script></body></html>'''
slozit('2026-12-28-kolekce-otevreni.html', KOLEKCE)
slozit('2026-12-28-prostredi-v4.html', V4)
