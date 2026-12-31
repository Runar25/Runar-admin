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
const PO=new Function('window','document',g('runar-config.js')+';return SPREAD_CONFIG')({},{});
console.log(JSON.stringify({po:['norns','cross','horseshoe','yggdrasil'].map(x=>PO[x].positions.en),sv:SV,r:R.map(r=>({n:r.n,k:r.k,s:U.coll_shape[r.n],t:U.coll_rune[r.n]})),g:U.guide_lines,ri:U.ritual_text,ct:[o,V.v2[0],V.v3,V.v4],my:V.mysl}));
"""
D = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
assert len(D['r']) == 25 and len(D['g']) == 10
HESLO = subprocess.run(['git', 'show', 'HEAD:docs/runy/kenaz.md'], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout
D['m'] = [re.search(r'\| %s \| \*\*(.+?)\*\*' % m, HESLO).group(1) for m in ('M2', 'M5', 'M6')]
def rub_puvodni(n):
    """Rub ze čtvrtého kola (záloha): celá kresba kamene i s vnitřním rámečkem, jen bez znaku runy."""
    vse = re.findall(r'<path[^>]*>', D['sv'][n]['paths'])
    zl = [p for p in vse if '#1e2535' not in p]
    znak = zl[:2 if n == 'Jera' else 1] if n != 'Blank' else []
    return ''.join(p for p in vse if p not in znak)


def rub(n):
    """Jen vnější obrys kamene. První cesta kresby je prstenec z více uzavřených čar; vnější = ta s největším rozsahem."""
    d = re.search(r' d="([^"]*)"', re.search(r'<path[^>]*>', D['sv'][n]['paths']).group(0)).group(1)
    x = y = 0.0
    casti = []
    for cast in re.findall(r'[mM][^mM]*', d):
        t = re.findall(r'[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?', cast)
        a, b = float(t[1]), float(t[2])
        x, y = (a, b) if t[0] == 'M' or not casti else (x + a, y + b)
        zac, xs, ys, pr, c = (x, y), [x], [y], 'l', []
        for z in t[3:]:
            if z.isalpha():
                assert z in 'clhv', (n, z)
                pr = z; continue
            c.append(float(z))
            if len(c) == {'c': 6, 'l': 2, 'h': 1, 'v': 1}[pr]:
                x, y = x + (0 if pr == 'v' else c[-1] if pr == 'h' else c[-2]), y + (0 if pr == 'h' else c[-1])
                xs.append(x); ys.append(y); c = []
        zbytek = cast[re.match(r'[mM]\s*[-\d.e]+[\s,]+[-\d.e]+', cast).end():].strip()
        if zbytek[:1] not in 'clhv': zbytek = 'l ' + zbytek
        casti.append(((max(xs) - min(xs)) * (max(ys) - min(ys)), 'M %.3f,%.3f %s z' % (zac + (zbytek,))))
    return '<path d="%s" fill="none" stroke="#D6A85C" stroke-width=".075" stroke-linejoin="round"/>' % max(casti)[1]


SYM = ''.join('<symbol id="z-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], rub(r['n'])) for r in D['r'])
SYM += ''.join('<symbol id="y-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], rub_puvodni(r['n'])) for r in D['r'])
SYM += ''.join('<symbol id="r-%s" viewBox="%s">%s</symbol>' % (r['n'], D['sv'][r['n']]['vb'], D['sv'][r['n']]['paths']) for r in D['r'])
VB = {r['n']: [float(x) for x in D['sv'][r['n']]['vb'].split()] for r in D['r']}


def font(n):
    b = subprocess.run(['git', 'show', 'HEAD:v2/fonts/' + n], cwd=REPO, capture_output=True, check=True).stdout
    return 'data:font/woff2;base64,' + base64.b64encode(b).decode()


def slozit(jmeno, html):
    for x, y in (('__ZAKLAD__', ZAKLAD), ('__LISTA__', LISTA), ('__C1__', font('cinzel-latin.woff2')), ('__L1__', font('literata-latin.woff2')),
                 ('__L2__', font('literata-italic-latin.woff2')), ('__SYM__', SYM), ('__VB__', json.dumps(VB)),
                 ('__D__', json.dumps({k: D[k] for k in ('r', 'g', 'ri', 'ct', 'my', 'm', 'po')}, ensure_ascii=False).replace('</', '<\\/'))):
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
.te .tx{text-align:center;text-wrap:pretty}.cara{display:block;width:264px;height:1px;margin:22px auto;background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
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
  d.innerHTML=lista('RUNES COLLECTION',1,1)+'<div class="te"><div class="st">'+s(-1,-118)+s(1,118)+'<div class="hl">'+k(r.n,100)+'</div></div><div class="tl"><p class="na">'+r.n+'</p><p class="kw">'+r.k+'</p><p class="tx">'+r.s+'</p><i class="cara"></i>'+r.t.slice(0,2).map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'}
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
.ct{position:relative;min-height:200px}
/* Hlas = světlo na zlatém proužku nad textem (owner 2026-12-31 „svetlo 1. jako hlas“, W-46; svíčka v záloze). Ťuknutí pustí a zastaví, 24 s bez zvuku.
   Po odrolování zůstane proužek nahoře pod lištou (.drz), aby šel hlas u dlouhého textu zastavit. */
.ap .hs{display:block;position:sticky;top:0;z-index:3;width:264px;max-width:100%;height:50px;margin:0 auto 8px;padding:0;background:none;border:0;color:#FFBF00;cursor:pointer}.ap .hs.drz::before{content:'';position:absolute;left:-60px;right:-60px;top:0;bottom:-6px;z-index:-1;background:linear-gradient(#0a0c12 82%,transparent)}
.hs .no{position:absolute;left:50%;top:14px;width:26px;height:26px;margin-left:-13px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transition:left .6s cubic-bezier(.3,0,.15,1)}
.hs s,.hs u{position:absolute;top:27px;height:1px;left:0;right:0;transition:opacity .4s}.hs s{background:linear-gradient(to right,transparent,rgba(255,191,0,.75) 42%,transparent 42.1%,transparent 57.9%,rgba(255,191,0,.75) 58%,transparent)}
.hs u{left:44px;right:8px;opacity:0;background:rgba(255,191,0,.24)}.hs u::before{content:'';position:absolute;inset:0;background:linear-gradient(to right,rgba(255,191,0,.3),rgba(255,191,0,.95));transform-origin:0 50%;transform:scaleX(0)}
.hs u::after{content:'';position:absolute;left:-30px;top:-9px;width:60px;height:19px;background:radial-gradient(closest-side,rgba(255,240,184,.95),rgba(255,191,0,.4) 35%,transparent)}
.hs.jede .no{left:18px}.hs.jede s{opacity:0}.hs.jede u{opacity:1}.hs.jede u::before{animation:hsc 24s linear forwards}.hs.jede u::after{animation:hsb 24s linear forwards}.hs.stoji u::before,.hs.stoji u::after{animation-play-state:paused}
@keyframes hsc{to{transform:scaleX(1)}}@keyframes hsb{to{left:calc(100% - 30px)}}
/* Text pod vystředěnou runou nebo nadpisem je na střed (owner 2026-12-30). Vlevo zůstává, co má i nadpis vlevo: poznámka, řádky deníku, panel návodu.
   */
.te .tx,.te .pvd{text-align:center;text-wrap:pretty}.te .sd{margin-left:auto;margin-right:auto}
/* Proužek jako dělítko: se slovem (měsíc, The Reflection, The Lantern, runa ve výkladu) nebo bez něj (Kolekce). Bez záře, 264 px. (W-44) */
.jm,.fl_,.ct .nd{display:flex;align-items:center;gap:14px;width:264px;max-width:100%;margin:26px auto 10px;font:11.5px Cinzel,serif;letter-spacing:2px;color:#FFBF00;white-space:nowrap}.jm{margin:14px auto 2px;letter-spacing:3px}
.jm::before,.jm::after,.fl_::before,.fl_::after,.ct .nd::before,.ct .nd::after{content:'';flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75))}.jm::after,.fl_::after,.ct .nd::after{background:linear-gradient(to left,transparent,rgba(255,191,0,.75))}
.cara{display:block;width:264px;height:1px;margin:22px auto;background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
.pn{margin-top:20px;border-bottom:1px solid #3a5a85;padding-bottom:8px;color:#8ba5c0;font-size:15.5px}
/* návod z boku */
.ta{position:absolute;inset:0;background:rgba(3,5,9,.62);z-index:6}.pa{position:absolute;top:0;bottom:0;right:0;width:86%;z-index:7;background:radial-gradient(ellipse 120% 55% at 50% 0%,rgba(46,74,112,.4) 0%,transparent 55%),#0a0c12;border-left:1px solid #D6A85C;box-shadow:-18px 0 40px rgba(0,0,0,.6);padding:14px 20px 20px;display:flex;flex-direction:column;touch-action:pan-y;user-select:none}
.pa .zl{display:flex;gap:18px;border-bottom:1px solid #1d2a40;margin-bottom:22px}.pa .zl button{font:11px Cinzel,serif;letter-spacing:1px;height:44px;color:#8ba5c0;border-bottom:1px solid transparent}.pa .zl button.on{color:#FFBF00;border-color:#FFBF00}.pa .zl .x{margin-left:auto;font:24px Literata,serif;color:#D6A85C}
.pa .st{flex:1}.pa .li2{display:flex;align-items:center;justify-content:space-between;color:#D6A85C;font:12px Cinzel,serif}.pa .li2 button{height:44px;min-width:44px;font-size:20px}
/* cesty runy a co runa znamená */
.vz{position:relative;height:var(--h);margin:10px -16px 0;transition:height .45s cubic-bezier(.3,0,.15,1)}.vz.oz{height:var(--ho)}
.ap .vz .kn{position:absolute;left:var(--x);top:var(--y);width:var(--w);margin-left:calc(var(--w)/-2);transform:translateY(-50%);transform-origin:50% 50%;transition:transform .45s cubic-bezier(.3,0,.15,1),opacity .35s,top .45s cubic-bezier(.3,0,.15,1),left .45s cubic-bezier(.3,0,.15,1);padding:0}.ap .vz .kn::before{content:'';position:absolute;inset:-4px}.vz .kn svg{display:block;transition:filter .5s}
.vz.oz .kn{opacity:0;pointer-events:none}.ap .vz.oz .kn.on{opacity:1;pointer-events:auto;left:var(--ox);top:50%;transform:translateY(-50%) scale(var(--os))}.vz.oz .kn.on svg{filter:drop-shadow(0 0 7px rgba(255,191,0,.55))}
.ap button.na{display:block;width:100%;min-height:44px;font:23px/1.2 Cinzel,serif;color:#FFBF00;margin:0;letter-spacing:6px;text-indent:6px}.na span{position:relative;display:inline-block}.na i{position:absolute;left:100%;top:3px;font:19px Cinzel,serif;letter-spacing:0;text-indent:0;margin-left:4px}.nm{min-height:58px;text-align:center}.nm.oz{min-height:98px}.nm .kw{margin:0}.ap .nm .zv{display:block;width:100%;min-height:32px;font:13.5px Literata,serif;color:#8ba5c0}.vz.oz{cursor:pointer}
.vz .vt{pointer-events:none;position:absolute;left:var(--tx);top:50%;transform:translateY(-50%);width:max-content;max-width:216px;font:500 16.5px/1.36 Literata,serif;color:#F2E9D0;}.vz .vt b{display:block;font:inherit;white-space:nowrap}.vz .vt span{opacity:0;transition:opacity .15s}.vz.oz .vt span{opacity:1;transition:opacity .4s calc(var(--i)*170ms + 380ms)}
.ap .sf{display:block;width:100%;text-align:left;padding:15px 0;border-bottom:1px solid #1d2a40}.sf b{display:block;font:15px Cinzel,serif;letter-spacing:1.2px;color:#FFBF00;font-weight:500}.sf em{font:12.5px Literata,serif;color:#8ba5c0;float:right;margin-top:3px}
.sf i{display:block;font:15px/1.5 Literata,serif;color:#a9bdd1;margin-top:5px}
/* Zrcadlo */
.dole{padding-top:2px}.zj{text-align:center;font:19px Cinzel,serif;letter-spacing:5px;color:#FFBF00;text-transform:uppercase;margin:6px -5px 14px 0}.zt span{animation:nab .7s calc(var(--i)*.55s + var(--od,.9s)) both}@keyframes nab{0%{opacity:0}}
.vo{position:relative;margin:0 -16px;overflow:hidden;animation:vos .62s var(--T) cubic-bezier(.3,0,.15,1) both}@keyframes vos{0%{height:var(--H)}100%{height:34px}}
.vi{position:absolute;left:0;right:0;top:0;height:var(--H);animation:vis .62s var(--T) cubic-bezier(.3,0,.15,1) both}@keyframes vis{0%{transform:none}100%{transform:translateY(calc(12px - var(--L)))}}
.vm{animation:zmi .5s calc(var(--T) + .1s) both}@keyframes zmi{100%{opacity:0}}
.vo .h{position:absolute;left:0;right:0;top:var(--L);height:1px;background:linear-gradient(90deg,transparent,#D6A85C 30%,#ffdf8a 50%,#D6A85C 70%,transparent)}
.vo .p,.vo .q{position:absolute;overflow:hidden}.vo .p{top:0}.vo .q{height:92px;-webkit-mask-image:linear-gradient(rgba(0,0,0,.6),transparent);mask-image:linear-gradient(rgba(0,0,0,.6),transparent)}
.vo .p svg,.vo .q svg{position:absolute;left:0;top:0;animation:pad .85s var(--t) cubic-bezier(.5,0,.88,.62) both}.vo .q svg{animation-name:odr}
@keyframes pad{0%{transform:translateY(var(--z))}100%{transform:translateY(var(--k))}}@keyframes odr{0%{transform:translateY(var(--g)) scaleY(-1)}100%{transform:translateY(var(--m)) scaleY(-1)}}
.vo .k{position:absolute;border:1.4px solid rgba(240,200,120,.95);border-radius:50%;animation:kru 1.25s var(--t) cubic-bezier(.1,.5,.3,1) both}@keyframes kru{0%{transform:scale(.12);opacity:0}8%{opacity:1}55%{opacity:.7}100%{transform:scale(1);opacity:0}}
.rb_{position:relative;margin:10px -12px 0;perspective:1200px}.rb_ .o{position:relative;transform-style:preserve-3d;transform-origin:50% 0;animation:oto 2.1s .3s both}
@keyframes oto{0%{transform:translate(var(--sx),var(--sy)) scale(var(--ss)) rotateY(0);animation-timing-function:cubic-bezier(.45,0,.7,.6)}18%{transform:translate(calc(var(--sx)*.6),calc(var(--sy)*.6)) scale(calc(var(--ss)*1.8)) rotateY(0);animation-timing-function:cubic-bezier(.3,.3,.2,1)}60%,66%{transform:translate(0,14%) scale(.72) rotateY(-180deg);animation-timing-function:cubic-bezier(.45,0,.15,1)}100%{transform:translate(0,0) scale(1) rotateY(-180deg)}}
.rb_ .f,.rb_ .b{backface-visibility:hidden;-webkit-backface-visibility:hidden}.rb_ .f svg,.rb_ .b>svg{display:block}.rb_ .b{position:absolute;inset:0;transform:rotateY(180deg)}.rb_ .b>svg{transform:scaleX(-1)}
.rb_ .i{position:absolute;inset:0;padding:0 57px;display:flex;flex-direction:column;justify-content:center;text-align:center}.rb_ .i .sd{background:#34476a}.rb_ .i .tx{font-size:17.5px;line-height:1.55;color:#F2EEE4}
.rb_.pu{width:326px;margin:14px auto 0;perspective:1100px}.rb_.pu .o{animation:otp 1.25s .3s cubic-bezier(.45,0,.15,1) both}@keyframes otp{0%{transform:translate(var(--sx),var(--sy)) scale(var(--ss)) rotateY(0)}30%{transform:translate(calc(var(--sx)*.6),calc(var(--sy)*.6)) scale(calc(var(--ss)*1.8)) rotateY(0)}100%{transform:rotateY(-180deg)}}
.rb_.pu .b>svg{filter:url(#tenci);opacity:.8}.rb_.pu .b::before{content:'';position:absolute;inset:10% 12%;background:radial-gradient(closest-side at 46% 42%,rgba(120,150,190,.2),rgba(10,12,18,0))}.rb_.pu .i{padding:0 62px}.rb_.pu .i .tx{font-size:16px;color:#E6E2D8}
.ok_{position:absolute;left:0;right:0;top:6px;height:0;animation:zmi .45s .25s both}.ok_ svg{position:absolute;margin-left:-20px}
/* Lucerna */
.lu_{display:flex;flex-direction:column;align-items:center;padding-top:4px}.lu_ svg{display:block;color:#D6A85C;transition:filter .5s}.lu_ .fl{fill:#FFBF00;stroke:none;transform-box:fill-box;transform-origin:50% 100%;animation:pla 2.6s ease-in-out infinite}@keyframes pla{0%,100%{transform:none}30%{transform:scale(.93,1.08) skewX(2deg)}65%{transform:scale(1.05,.95) skewX(-2deg)}}
.lu_ svg{filter:drop-shadow(0 0 6px rgba(255,191,0,.35))}.sviti .lu_ svg{filter:drop-shadow(0 0 13px rgba(255,191,0,.75))}
.lh{text-align:center;font-size:17px;color:#E6E2D8;margin:6px 0 10px;transition:opacity .4s}.sviti .lh{opacity:.45}
.ko_{position:relative;height:318px;margin:0 -16px}.ap .ko_ button{position:absolute;transform:translate(-50%,-50%);min-height:48px;width:104px;font:15.5px/1.3 Literata,serif;color:#a9bdd1;transition:color .5s,opacity .5s,text-shadow .5s}.ap .ko_ button.on{color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.7)}.ko_.vy button:not(.on):not(.st4){opacity:.62}
.ap .ko_ .st4{left:180px;top:159px;width:104px;height:130px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:14px}.ko_ .sp{position:absolute;left:180px;top:159px;width:230px;height:130px;margin:-65px 0 0 -115px;background:radial-gradient(closest-side,rgba(255,191,0,.34),rgba(255,191,0,.14) 48%,transparent);transition:transform .75s cubic-bezier(.3,0,.15,1),opacity .5s;transform:scale(.62);opacity:.55;pointer-events:none}
.ap .lc{display:flex;align-items:center;gap:8px;min-height:44px;color:#FFD35A;font:15.5px Literata,serif;text-shadow:0 0 12px rgba(255,191,0,.5)}.lc .lu_{padding:0}
.l3{position:relative;margin:0 -16px;overflow:hidden;height:230px;touch-action:none;cursor:grab;-webkit-mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent);mask-image:linear-gradient(transparent,#000 26%,#000 74%,transparent)}.l3::before{content:'';position:absolute;left:0;right:0;top:50%;height:62px;margin-top:-31px;background:radial-gradient(ellipse 46% 50% at 50% 50%,rgba(255,191,0,.3),transparent)}.ap .l3 button{position:absolute;left:0;right:0;top:50%;height:46px;margin-top:-23px;font:20px Literata,serif;color:#a9bdd1;transition:color .2s}.ap .l3 button.on{color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.8)}
.l3t{min-height:92px;padding:4px 6px 0;text-align:center;font-size:17.5px;line-height:1.6;color:#FFF1D2;text-wrap:balance}.l3t .sd{margin:12px auto 0;background:#8a6f3a}.lj{position:relative;margin:16px 0 6px;text-align:center;font:19px/1.3 Literata,serif;color:#FFD35A;text-shadow:0 0 14px rgba(255,191,0,.7)}.lj::before{content:"";position:absolute;inset:-34px 30px;background:radial-gradient(closest-side,rgba(255,191,0,.3),rgba(255,191,0,.12) 48%,transparent)}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before{animation:none!important;transition:none!important}}
table{border-collapse:collapse;max-width:900px;font-size:14.5px}td,th{border-bottom:1px solid #22304a;padding:8px 14px 8px 0;text-align:left;vertical-align:top}th{color:#9db0c3;font-weight:500}
.np{min-height:52px;padding-top:16px;text-align:center}.np p{font:14px Literata,serif;color:#8ba5c0}.np .sd,.l3t .np .sd{width:78%;margin:8px auto 0;background:#2a3a58}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__<filter id="tenci"><feMorphology operator="erode" radius="1.5"/></filter></svg>
<h1>Prostředí pro V4: jedna runa a výklady</h1>
<p class="uv">Všechny telefony jsou živé. Šedé pruhy jsou texty, které V4 ještě nemá napsané.</p>
<div class="ov"><button id="pomalu">Pustit všechno čtyřikrát pomaleji</button></div>
<h2>1. Zrcadlo: hladina (rub kamene v záloze)</h2>
<p class="uv">Vyber, kolik run se táhlo, a všechny tři podoby se přehrají znovu.</p><div class="ov" id="o0"></div>
<div class="telefony" id="t3"></div>
<h2>2. Význam runy: stejně u jedné runy i u výkladu</h2>
<p class="uv">Ťukni na kámen. Vystoupí doprostřed a slova se objeví vedle něj; nikdy nejsou vyšší než kámen. Že jde ťuknout, ukazuje světlo na kameni a řádek pod jménem, jen do prvního ťuknutí. Zpátky vede další ťuknutí nebo ‹ BACK.</p><div class="ov" id="o6"></div>
<div class="telefony" id="t2"></div>
<h2>3. Lucerna: kruh, před tahem výkladu i po čtení</h2>
<p class="uv">Ťukni, kam má svítit. Oblasti se v appce ukážou, až budou mít texty; do té doby svítí Lucerna na celý obraz. Pod textem je místo pro pár slov, co všechno do oblasti patří; jsou jen ke čtení a ještě nejsou napsaná. Lucerna uprostřed znamená celý výklad nebo celý obraz. U výkladu se vybírá jednou před tahem a po Zrcadle pak svítí rovnou tam.</p>
<div class="telefony" id="t6"></div>
<h2>4. Celá cesta od tahu po deník</h2>
<p class="uv">Přepni, co táhneš, který účet máš a které podoby chceš vidět.</p>
<div class="ov" id="o1"></div><div class="ov" id="o2"></div><div class="ov" id="o3"></div><div class="ov" id="o4"></div>
<div class="telefony" id="t5"></div>
<h2>Co z dnešní obrazovky ve V4 nebude</h2>
<table><tr><th>dnes</th><th>ve V4</th></tr>
<tr><td>formulář před čtením (oblast, co hledáš, na kdy) a tlačítko BEGIN THE READING</td><td>u jedné runy pryč, začíná se rovnou tahem; u výkladů zůstane jen oblast, jednou a dobrovolně</td></tr>
<tr><td>význam runy vybírá los, člověk o něm neví</td><td>po tahu si člověk vybere jednu ze tří cest runy, nebo to nechá na runách (LET THE RUNES DECIDE)</td></tr>
<tr><td>věta ✦ pod čtením u placených účtů</td><td>místo ní Zrcadlo; Rune Seeker má dál ✦ a v hladině místo Zrcadla pozvánku</td></tr>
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
var DO_ZR='SEE THE REFLECTION';/* co člověk uvidí, ne čím to uvidí (owner 2026-12-31 „see the reflexion? … on ma chtit videt odraz“, W-48, návrh; dřív LOOK INTO THE MIRROR, W-43) */
var L1='One sign is which of the two keeps coming back to mind after it has been set aside.';
function pruhy(n,p){var o='';for(var i=0;i<n;i++)o+='<span class="sd" style="width:'+[100,94,97,62][i%4]+'%"></span>';return o+(p?'<p class="pz">'+p+'</p>':'')}
function svicka(){return '<button class="hs" type="button" aria-label="Listen to Rúnar"><s></s><u></u><svg class="no" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.6l10.5-2v12.2M9 9.1l10.5-2"/><circle cx="6.4" cy="18" r="2.6"/><circle cx="16.9" cy="15.8" r="2.6"/></svg></button>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hs');if(!b)return;if(b.classList.contains('jede')){b.classList.toggle('stoji');return}[].forEach.call(document.querySelectorAll('.hs.jede'),function(x){x.classList.remove('jede','stoji')});b.classList.add('jede')});
document.addEventListener('animationend',function(e){if(e.animationName==='hsb')e.target.classList.contains('hs')||e.target.parentNode.classList.remove('jede','stoji')});
document.addEventListener('scroll',function(e){var t=e.target;if(!t.querySelector)return;var b=t.querySelector('.hs');if(b)b.classList.toggle('drz',t.scrollTop>4&&b.getBoundingClientRect().top-t.getBoundingClientRect().top<1)},true);
function plam(w){return '<svg class="pl_" width="'+w+'" height="'+w*1.45+'" viewBox="0 0 16 23" aria-hidden="true"><path d="M8 0c1 5 7 8 7 14a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3C8 7 7 4 8 0z" fill="#FFBF00"/><path d="M8 11c1 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6z" fill="#FFF0B8"/></svg>'}
function jmeno(l){return l===10?'The whole spread':l===9?CELE:STAGES[l]}
/* Zrcadlo: 1 hladina (vybraná, owner 2026-12-30), 2 rub kamene, 3 původní rub (obojí záloha). m = tvary výkladů (.vt-* v runar-reader.css: [sloupec, řada]); skup = co padá zároveň, poslední nese výklad (nej = _THOUGHT_SOURCE v runar-character.js).
   Hladina: kameny stojí od začátku v jedné řadě (w šířka, dx rozestup) a padají rovně dolů, krok = ms mezi skupinami (owner 2026-12-29: kolem 2 s, delší výklad o trochu víc). */
var TVARY=[{r:['Kenaz'],m:[[0,0]],w:78,dx:0,krok:0,skup:[[0]],nej:0},
 {n:'Norns',r:['Fehu','Gebo','Isa'],m:[[-1,0],[0,0],[1,0]],w:62,dx:98,krok:260,skup:[[0],[1],[2]],nej:2},
 {n:'The Cross',r:['Kenaz','Ansuz','Laguz','Wunjo','Othila'],m:[[0,1],[0,0],[0,2],[-1,1],[1,1]],w:48,dx:66,krok:210,skup:[[1],[3,4],[2],[0]],nej:0},
 {n:'Horseshoe',r:['Fehu','Uruz','Raidho','Gebo','Hagalaz','Isa','Dagaz'],m:[[-1,0],[-1.5,1],[-1,2],[0,2.25],[1,2],[1.5,1],[1,0]],w:38,dx:47.5,krok:155,skup:[[0],[1],[2],[3],[4],[5],[6]],nej:6},
 {n:'Yggdrasil',r:['Sowilo','Tiwaz','Berkana','Ehwaz','Mannaz','Laguz','Ingwaz','Dagaz','Othila'],m:[[0,0],[-.5,1],[.5,1],[-.5,2],[.5,2],[-1,3],[0,3],[1,3],[0,4]],w:30,dx:37.5,krok:200,skup:[[0],[1,2],[5,6,7],[8],[4],[3]],nej:3}];
function rubS(n,w,p){return k(n,w).replace('#r-',p?'#y-':'#z-')}
function zrcadlo(s){var t=TVARY[s.tvar||0],jedna=!s.tvar,L=190;
 function text(od){return jedna?'<p class="tx zt" style="--od:'+od+'s">'+MIRROR.map(function(v,i){return '<span style="--i:'+i+'">'+v+' </span>'}).join('')+'</p>':'<div class="zt"><span style="--i:0;--od:'+od+'s;display:block">'+pruhy(4)+'</span></div>'}
 if(s.zr>1){var st=t.r[t.nej],pu=s.zr===3,W=pu?326:352;return '<div class="rb_'+(pu?' pu':'')+'">'+(jedna?'':'<div class="ok_">'+t.r.map(function(n,i){return i===t.nej?'':'<span>'+k(n,40).replace('<svg ','<svg style="left:calc(50% + '+t.m[i][0]*64+'px);top:'+t.m[i][1]*62+'px" ')+'</span>'}).join('')+'</div>')
   +'<div class="o" style="--sx:'+(jedna?0:t.m[t.nej][0]*64)+'px;--sy:'+(6+(jedna?0:t.m[t.nej][1]*62))+'px;--ss:'+((jedna?64:40)/W).toFixed(3)+'"><div class="f">'+k(st,W)+'</div><div class="b">'+rubS(st,W,pu)+'<div class="i"><p class="zj" style="font-size:'+(pu?16:17)+'px;margin-bottom:12px">The Reflection</p>'+text(pu?1.35:1.75)+'</div></div></div></div>'}
 var o='',kruhy='',posl=0,sire=function(i){return t.w*(i===t.nej&&!jedna?1.12:1)},nejv=Math.max.apply(null,t.r.map(function(n,i){return vk(n,sire(i))}));
 t.skup.forEach(function(sk,g){sk.forEach(function(i,j){var hl=i===t.nej,w=sire(i),h=vk(t.r[i],w),y=L,x=180+(i-(t.r.length-1)/2)*t.dx,z=10+(nejv-h)/2,od=.3+(g*t.krok+j*45)/1000,dop=od+.7,r=Math.min(170,w*(hl?2.8:2.1));
  posl=Math.max(posl,dop);var X='left:'+(x-w/2).toFixed(1)+'px;width:'+w.toFixed(1)+'px;--t:'+od.toFixed(3)+'s;';
  o+='<div class="p" style="'+X+'height:'+y+'px;--z:'+z.toFixed(1)+'px;--k:'+(y+3)+'px">'+k(t.r[i],w)+'</div><div class="q" style="'+X+'top:'+y+'px;--g:'+(y-z-h).toFixed(1)+'px;--m:'+(-h-3).toFixed(1)+'px">'+k(t.r[i],w)+'</div>';
  for(var c=0;c<(hl?3:2);c++)kruhy+='<i class="k" style="left:'+(x-r/2).toFixed(1)+'px;top:'+(y-r*.09).toFixed(1)+'px;width:'+r.toFixed(1)+'px;height:'+(r*.18).toFixed(1)+'px;--t:'+(dop+c*.17).toFixed(3)+'s"></i>'})});
 var T=posl+.5,H=L+92;
 return '<div class="vo" data-dopad="'+posl.toFixed(2)+'" style="--T:'+T.toFixed(2)+'s;--H:'+H+'px;--L:'+L+'px"><div class="vi"><div class="vm">'+o+kruhy+'</div><i class="h"></i></div></div><p class="zj">The Reflection</p>'+text((T+.45).toFixed(2))}
/* Lucerna: kruh s lucernou uprostřed (owner 2026-12-29), v záloze kolečko. Střed = celý obraz / celý výklad. Tatáž podoba před tahem výkladu i po čtení. */
var MISTA4=[[180,34],[284,112],[252,266],[108,266],[76,112]];
function kresbaL(w){return '<div class="lu_"><svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.4a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"/><path d="M9 4.4h6l1.4 2.2H7.6z"/><path d="M8.2 6.6h7.6v10.6H8.2z"/><path d="M8.2 9h7.6M8.2 14.8h7.6" stroke-width=".7"/><path d="M7.2 17.2h9.6l-1 2.6H8.2z"/><path class="fl" d="M12 9.8c1 1.2 1.4 2 1.4 2.8a1.4 1.4 0 0 1-2.8 0c0-.8.4-1.6 1.4-2.8z"/></svg></div>'}
/* schválená Lucerna i Zrcadlo patří ke čtení konvice (cesta 2); ostatní cesty mají pruhy */
function maText(s){return !s.vyklad&&(s.sf==null||s.sf===2)}
function svit(l,s){return l===9&&maText(s)?L1:pruhy(2)}
function napln(l){return '<div class="np">'+(l>8?'':'<p>'+jmeno(l)+' can be</p><span class="sd"></span>')+'</div>'}
function kruh(st){return '<div class="ko_"><i class="sp"></i><button class="st4" data-l="'+st+'">'+kresbaL(74)+jmeno(st)+'</button>'+STAGES.map(function(a,i){return '<button data-l="'+i+'" style="left:'+MISTA4[i][0]+'px;top:'+MISTA4[i][1]+'px">'+a+'</button>'}).join('')+'</div>'}
function kamSviti(s,st){return (s.ob===1?'':kresbaL(58))+'<p class="zj" style="margin:2px -5px 0 0">The Lantern</p><p class="lh">Where should it shine?</p>'+(s.ob===1?kruh(st):'<div class="l3" data-kolo>'+[0,1,st,2,3,4].map(function(l,i){return '<button data-l="'+l+'" data-r="'+i+'">'+jmeno(l)+'</button>'}).join('')+'</div>')}
/* Zrcadlo a Lucerna se ukládají samy (W-37), tlačítko na uložení tu není; Lucernu 2 kreslí druha() */
function dole(s){if(s.lampa==null&&!s.vyklad)return '';
 return s.ucet===2?'<button class="bt" data-x="vys">HOLD THE LANTERN HIGHER</button>':pozn(0)+'<button class="bt ti" data-j="znovu">DRAW AGAIN</button>'}
function lucerna(s){
 if(s.vyklad){var l=s.oblast==null?10:s.oblast;return kresbaL(58)+'<p class="zj" style="margin:2px -5px 0 0">The Lantern</p><p class="lj">'+jmeno(l)+'</p><div class="l3t">'+svit(l,s)+napln(l)+'</div><div class="dole">'+dole(s)+'</div>'}
 return '<div data-lu>'+kamSviti(s,9)+'</div><div class="l3t" data-kt aria-live="polite"></div><div class="dole">'+dole(s)+'</div>'}
function oblast(s){return '<div data-lu>'+kamSviti(s,10)+'</div><div class="dole">'+(s.oblast===undefined?'':napln(s.oblast==null?10:s.oblast)+TAHNI)+'</div>'}
var TAHNI='<button class="bt" data-j="tahat">DRAW YOUR RUNES</button>';
function volby(s){return '<div class="rd"><button data-j="druh">'+(s.vyklad?'NORNS':'SINGLE RUNE')+' ⌄</button><button>FOR ME ⌄</button><button class="hw" data-j="panel">HOW IT WORKS ›</button></div>'}
/* Význam runy (pole k z runar-runes.js). Kameny leží ve tvaru výkladu; ťuknutý vystoupí doprostřed, slova stojí vedle něj a nejsou vyšší než on.
   Kámen + slova = jedna skupina na střed obrazovky. Táž scéna pro jednu runu. */
var KV=92,MEZ=18;
function vk(n,w){return w*VB[n][3]/VB[n][2]}
function slova(n){var i=0;return R.filter(function(r){return r.n===n})[0].k.split(', ').map(function(v){return '<b>'+v.split(' ').map(function(x){return '<span style="--i:'+(i++)+'">'+x+'</span>'}).join(' ')+'</b>'}).join('')}
function scena(runy,m,w,dx,dy){var max=Math.max.apply(null,m.map(function(p){return p[1]})),v0=Math.max.apply(null,runy.map(function(n){return vk(n,w)})),h=max*dy+v0+16;
 return '<div class="vz" style="--h:'+h.toFixed(0)+'px;--ho:'+Math.max(runy.length>1?h-40:h,138).toFixed(0)+'px">'+runy.map(function(n,i){return '<button class="kn" data-j="vyznam" data-i="'+i+'" data-n="'+n+'" aria-expanded="false" aria-label="What '+n+' means" style="--w:'+w+'px;--x:'+(180+m[i][0]*dx)+'px;--y:'+(8+v0/2+m[i][1]*dy).toFixed(1)+'px">'+k(n,w)+'</button>'}).join('')+'<div class="vt" aria-live="polite"></div></div>'}
var LEZI=[null,[46,92,0],[44,78,66],[42,82,60],[42,78,60]];
function leziVyklad(s){var t=TVARY[s.tvar],q=LEZI[s.tvar];return scena(t.r,t.m,q[0],q[1],q[2])+'<div class="nm"><p class="kw">Tap a rune for its meaning</p></div>'}
/* s = {vyklad, ucet, krok, oblast (undefined = nevybráno, null = celý výklad), tazeno, panel, str, zr, tvar, ob, lampa, sf (cesta runy 0–2), id} */
function obraz(s){var N=['Fehu','Gebo','Isa'],h;
 if(s.krok==='oblast')h=lista('RUNE READING')+'<div class="te">'+volby(s)+oblast(s)+'</div>';
 if(s.krok==='tah'){h=lista('RUNE READING',s.vyklad)+'<div class="te">'+(s.vyklad?'<button class="lc" data-j="zpet" aria-label="'+jmeno(s.oblast==null?10:s.oblast)+', change">'+kresbaL(30)+jmeno(s.oblast==null?10:s.oblast)+' ⌄</button>':volby(s))
   +'<p class="nd" style="text-align:center">'+(s.vyklad?'Draw your runes · '+(s.tazeno||0)+' of 3':'Draw your rune')+'</p><div class="mr">'+R.map(function(r,i){return '<button data-j="runa" data-i="'+i+'" class="'+(s.vyklad&&N.slice(0,s.tazeno||0).indexOf(r.n)>=0?'on':'')+'">'+k(r.n,s.vyklad?36:42)+r.n+'</button>'}).join('')+'</div><button class="bt ti" data-j="los">LET THE RUNES DECIDE</button></div>'}
 /* Cesty, čtení, konec a Zrcadlo skládají funkce z ../2026-12-30-vyznam-runy a ../2026-12-30-sfery-a-lucerna2 (hlava, nap, sfery, pozn, pozvanka,
    zrcadloS, druha), ať vybraná podoba žije jednou. Proto se tahle větev kreslí jen na stroji ze sfery-a-lucerna2. */
 if(s.krok==='sfera'){U.ucet=s.ucet;h=sfery({t:'A'})}
 if(s.krok==='cteni'){var ci=s.sf==null?2:s.sf;h=lista('RUNE READING',1,1)+'<div class="te kon">'+(s.vyklad?leziVyklad(s).replace(/<div class="nm">[\s\S]*$/,'<div class="nm">'+nap(1,1)+'</div>')+'<div class="ct">'+svicka()+TVARY[s.tvar].r.map(function(n){return '<p class="nd">'+n+'</p>'+pruhy(3)}).join('')+'</div>'
     :hlava(s,64)+'<p class="kw" style="margin:2px 0 4px">'+CESTY[ci]+'</p>'+nap(1)+'<div class="ct">'+svicka()+(CT[ci]?'<p class="tx">'+CT[ci].join(' ')+'</p>':pruhy(7))+'</div>')
   +(s.ucet===0?(!s.vyklad&&MYSL[ci]?'<p class="ot">✦ '+MYSL[ci]+'</p>':'<p class="ot">✦</p>'+pruhy(1)):'')+'<button class="bt" data-j="zrcadlo">'+DO_ZR+'</button>'+pozn(0)+'<button class="bt ti" data-j="znovu">DRAW AGAIN</button></div>'}
 if(s.krok==='zrcadlo')h=lista('RUNE READING',1,1)+'<div class="te">'+(s.ucet===0?pozvanka(s.vyklad?s.tvar:0,s.zr):zrcadloS(s)+(s.jenZr?'':'<button class="bt" data-j="lucerna" style="margin-top:28px">LIGHT THE LANTERN</button>'))+'</div>';
 if(s.krok==='lucerna')h=lista('RUNE READING',1,1)+'<div class="te">'+lucerna(s)+'</div>';
 if(s.panel){var ST=s.panel==='jak'?[[D.g[4],D.g[5]],[D.g[6],D.g[7]],[D.g[8],D.g[9]]]:[[D.ri]],n=Math.min(s.str||0,ST.length-1);
  h+='<div class="ta" data-j="zavri"></div><div class="pa" role="dialog" aria-label="How it works"><div class="zl"><button data-p="jak" class="'+(s.panel==='jak'?'on':'')+'">HOW IT WORKS</button><button data-p="nez" class="'+(s.panel==='nez'?'on':'')+'">BEFORE WE BEGIN</button><button class="x" data-j="zavri" aria-label="Close">×</button></div><div class="st"><div class="ct">'+svicka()+ST[n].map(function(q){return '<p class="tx">'+q+'</p>'}).join('')+'</div></div>'+(ST.length>1?'<div class="li2"><button data-s="-1" aria-label="Previous">‹</button><span>'+(n+1)+' / '+ST.length+'</span><button data-s="1" aria-label="Next">›</button></div>':'')+'</div>'}
 return h}
var POCET=0;
function tel(kam,nazev,popis,zac,stoj){
 var x=document.createElement('div');x.className='sl';x.innerHTML=(nazev?'<b>'+nazev+'</b>':'')+(popis?'<i>'+popis+'</i>':'')+'<div class="ap"></div>';document.getElementById(kam).appendChild(x);
 var z=x.lastChild,s=Object.assign({vyklad:false,ucet:2,krok:'tah',zr:1,tvar:0,ob:1,id:++POCET},zac),bezi=false,otoc=0;
 function anim(el,kf,ms,e){return el.animate(kf,{duration:KLID?1:ms*POMALU,easing:e||'cubic-bezier(.2,0,.1,1)',fill:'both'}).finished}
 function kresli(drz){var te=z.querySelector('.te'),y=drz&&te?te.scrollTop:0;s.oz=null;z.innerHTML=obraz(s);z.querySelector('.te').scrollTop=y;
  if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU});
  if(drz==='bez')z.getAnimations({subtree:true}).forEach(function(a){if(a.effect.getTiming().iterations!==Infinity)a.finish()});
  var kl=z.querySelector('[data-kolo]');if(kl)kolo(kl,posvit)}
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
 function posvit(l){var lu=z.querySelector('[data-lu]'),ob=s.krok==='oblast',nove=!lu.classList.contains('sviti'),d=z.querySelector('.dole');lu.classList.add('sviti');
  if(ob)s.oblast=l===10?null:l;else s.lampa=l;
  var m=lu.querySelector('.ko_');if(m){var st=l>8,q=st?[180,159]:MISTA4[l],sp=m.querySelector('.sp');m.classList.add('vy');[].forEach.call(m.querySelectorAll('button'),function(b){b.classList.toggle('on',+b.dataset.l===l)});sp.style.transform='translate('+(q[0]-180)+'px,'+(q[1]-159)+'px) scale('+(st?1.5:.66)+')';sp.style.opacity=1}
  if(!ob){var kt=z.querySelector('[data-kt]');kt.innerHTML=svit(l,s)+napln(l);anim(kt,[{opacity:0,filter:'blur(3px)'},{opacity:1,filter:'none'}],700)}
  {d.innerHTML=ob?napln(l)+TAHNI:dole(s);if(nove)anim(d,[{opacity:0},{opacity:0},{opacity:1}],800)}}
 /* kámen i vystoupí, slova vedle něj; druhé ťuknutí ho vrátí */
 function vyznam(i){var v=z.querySelector('.vz'),b=v.querySelectorAll('.kn')[i],vt=v.querySelector('.vt'),on=!v.classList.contains('oz'),n=b.dataset.n,nm=z.querySelector('.nm'),x=z.querySelector('.na i');
  if(on){var w=parseFloat(b.style.getPropertyValue('--w'));vt.innerHTML=slova(n);vt.style.lineHeight=Math.min(23,(vk(n,KV)-1)/vt.children.length).toFixed(1)+'px';
   var tw=Math.ceil(vt.getBoundingClientRect().width),l=(360-KV-MEZ-tw)/2;b.style.setProperty('--ox',(l+KV/2)+'px');b.style.setProperty('--os',KV/w);v.style.setProperty('--tx',(l+KV+MEZ)+'px');vt.offsetWidth}
  v.classList.toggle('oz',on);[].forEach.call(v.querySelectorAll('.kn'),function(q,j){q.classList.toggle('on',on&&j===i);q.setAttribute('aria-expanded',on&&j===i)});
  if(x){x.textContent=on?'×':'';z.querySelector('.na').setAttribute('aria-expanded',on)}
  s.oz=on?i:null;if(nm){nm.classList.toggle('oz',on);nm.innerHTML=on?'<button class="na" data-j="vyznam" data-i="'+i+'" aria-expanded="true"><span>'+n+'<i>×</i></span></button><p class="kw">'+D.po[s.tvar-1][i]+'</p><button class="zv" data-j="vyznam" data-i="'+i+'">Tap to see all the runes</button>':'<p class="kw">Tap a rune for its meaning</p>';anim(nm,[{opacity:0},{opacity:1}],400)}
  if(POMALU>1)z.getAnimations({subtree:true}).forEach(function(a){a.playbackRate=1/POMALU})}
 z.addEventListener('click',function(e){var b=e.target.closest('[data-j],[data-l],[data-p],[data-s]');if(!b&&s.oz!=null&&e.target.closest('.vz')){vyznam(s.oz);return}if(!b||bezi||performance.now()-otoc<120)return;var q=b.dataset,drz=false;
  if(q.l){if(s.ob===1)posvit(+q.l);else if(e.detail===0)b.parentNode._zvol(+q.r);return}
  else if(q.p){s.panel=q.p;s.str=0;drz='bez'}else if(q.s){s.str=Math.max(0,Math.min(2,(s.str||0)+ +q.s));drz='bez'}
  else switch(q.j){case 'druh':Object.assign(s,{vyklad:!s.vyklad,krok:s.vyklad?'tah':'oblast',tvar:s.vyklad?0:1,tazeno:0,oblast:undefined});break;case 'tahat':s.krok='tah';s.tazeno=0;break;case 'panel':panel('jak');return;case 'zavri':zavri();return;
   case 'vyznam':vyznam(+q.i);return;
   case 'los':case 'runa':if(!s.vyklad)s.krok='sfera';else{s.tazeno=q.j==='los'?3:(s.tazeno||0)+1;drz='bez';if(s.tazeno>=3){s.krok='cteni';drz=false}}break;
   case 'cteni':s.krok='cteni';break;case 'zrcadlo':s.krok='zrcadlo';break;case 'lucerna':s.krok='lucerna';s.lampa=null;break;
   case 'zpet':if(s.oz!=null){vyznam(s.oz);return}if(s.krok==='tah')s.oblast=undefined;if(stoj){s.lampa=null;s.krok=zac.krok;break}s.krok=s.krok==='tah'?'oblast':s.krok==='lucerna'?'zrcadlo':s.krok==='zrcadlo'?'cteni':s.krok==='cteni'&&!s.vyklad?'sfera':'tah';s.tazeno=0;break;case 'znovu':Object.assign(s,{krok:stoj?zac.krok:s.vyklad?'oblast':'tah',tazeno:0,lampa:null,sf:null,oblast:undefined});break}
  kresli(drz)});
 kresli(stoj?'bez':false);
 return {s:s,z:z,kresli:kresli,panel:panel,zavri:zavri}}
var VY=telS('t2','Jedna runa','Po tahu, nad třemi cestami runy.',{krok:'sfera',cesta:1}),VV=telS('t2','Výklad','U čtení, nad texty jednotlivých run.',{krok:'cteni',cesta:1,vyklad:true,tvar:1}),TE=[];
(function(){var el=document.getElementById('o6');el.innerHTML=['Norny (3)','Kříž (5)','Podkova (7)','Yggdrasil (9)'].map(function(n,i){return '<button data-v="'+(i+1)+'" class="'+(i?'':'on')+'">'+n+'</button>'}).join('');
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(el.children,function(x){x.classList.toggle('on',x===b)});VV.s.tvar=+b.dataset.v;VV.kresli(false)}})();
[['Hladina (vybráno)','Kameny jsou od začátku vidět v řadě a do vody dopadnou ve tvaru výkladu. Zlatý proužek je na stejném místě jako v Lucerně 2.',1],['Rub kamene (v záloze)','Kámen vyroste, otočí se a přiblíží, až vyplní šířku obrazovky. U výkladu se otočí kámen, který výklad nese.',2],['Původní rub (v záloze)','Kámen i s vnitřním rámečkem, bez závěrečného přiblížení.',3]].forEach(function(q,i){
 TE.push(telS('t3',q[0],q[1],{krok:'zrcadlo',cesta:1,zr:q[2],jenZr:1}))});
(function(){var el=document.getElementById('o0');el.innerHTML=['Jedna runa','Norny (3)','Kříž (5)','Podkova (7)','Yggdrasil (9)'].map(function(n,i){return '<button data-v="'+i+'" class="'+(i?'':'on')+'">'+n+'</button>'}).join('');
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;[].forEach.call(el.children,function(x){x.classList.toggle('on',x===b)});TE.forEach(function(a){a.s.tvar=+b.dataset.v;a.s.vyklad=a.s.tvar>0;a.kresli(false)})}})();
var OB=[['Výklad, před tahem (vybráno)','Pět oblastí kolem lucerny. Světlo přejede k té, kterou vybereš.',{krok:'oblast',vyklad:true,tvar:1}],['Jedna runa, po Zrcadle (vybráno)','Tentýž kruh, jen se pod ním rozsvítí text.',{krok:'lucerna'}],['Kolečko (v záloze)','Jména se otáčejí prstem, prostřední je ve světle.',{krok:'lucerna',ob:2}]].map(function(q){return telS('t6',q[0],q[1],Object.assign({cesta:1,dal:2},q[2]))});
var C=telS('t5','','',{cesta:1,volne:1,dal:2});
document.getElementById('pomalu').onclick=function(){POMALU=POMALU===1?4:1;this.classList.toggle('on',POMALU>1)};
[['o1',['Jedna runa','Výklad (Norny)'],'vyklad'],['o2',UCTY,'ucet'],['o3',['Zrcadlo: hladina','rub kamene (v záloze)','původní rub (v záloze)'],'zr'],['o4',['Lucerna: kruh','kolečko (v záloze)'],'ob']].forEach(function(o){var el=document.getElementById(o[0]);
 el.innerHTML=o[1].map(function(n,i){return '<button data-v="'+i+'">'+n+'</button>'}).join('');
 function on(){[].forEach.call(el.children,function(b,i){b.classList.toggle('on',o[2]==='vyklad'?!!i===C.s.vyklad:o[2]==='ucet'?i===C.s.ucet:i+1===C.s[o[2]])})}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;var i=+b.dataset.v;if(o[2]==='vyklad')Object.assign(C.s,{vyklad:!!i,tvar:i,krok:i?'oblast':'tah',tazeno:0,sf:null,misto:null,oblast:undefined});else if(o[2]==='ucet')Object.assign(C.s,{ucet:i,krok:C.s.vyklad?'oblast':'tah',tazeno:0,sf:null,misto:null,oblast:undefined});else C.s[o[2]]=i+1;C.kresli(false);[].forEach.call(document.querySelectorAll('#o1,#o2,#o3,#o4'),function(q){q._on()})};el._on=on;on()});
window._n={C:C,TE:TE,OB:OB,VY:VY,VV:VV};
</script></body></html>'''
slozit('2026-12-28-kolekce-otevreni.html', KOLEKCE)
# Hlavní náhled běží na stroji z ../2026-12-30-sfery-a-lucerna2/stranka.py (ta čte jen část tohohle souboru nad KOLEKCE), takže každá
# vybraná podoba je v něm sama a nemá druhou kopii (owner 2026-12-30: „kde jeste mame nejake nesrovnalosti?“).
VZOR = os.path.join(S, '..', '2026-12-30-sfery-a-lucerna2', 'stranka.py')
zs = io.open(VZOR, encoding='utf-8').read()
m = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zs[:zs.index("n['g']['slozit'](")], VZOR, 'exec'), m)
CELE = m['html']
HLAVA = re.sub('<title>.*?</title>', '<title>Prostředí pro V4: jedna runa a výklady</title>', CELE[:CELE.index('</style></head>')])
STROJ_C = CELE[CELE.index('<script>'):CELE.index('var SF=[')]
slozit('2026-12-28-prostredi-v4.html', HLAVA + V4[V4.index('</style></head>'):V4.index('<script>')] + STROJ_C + V4[V4.index('var VY=telS('):])
