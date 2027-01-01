# Živý náhled: 1. nota u hlasu (jeden efekt všude), 2. stavba textu runy dne, 3. kdo z něj co uvidí, 4. otázka runy v Kolekci.
# Owner 2027-01-01: „vsude ma jit stejny efekt … muze mirne pulsoval. zvetsit se a zmensit se“ · „druha muze byt zlate. mezi nema zlata cara.
# mela by dostat nejaky nazev?“ · „pro neregitronave by to chtelo udelat teaser“ · „muze byt nel stylove jinak a mozna i jina slova“.
#   python -X utf8 docs/nahledy/2027-01-01-runa-dne-a-nota/stranka.py
# Telefon, písma a runy z ../2026-12-28-prostredi-v4/stranky.py, nota z v2/runar-svicka.js, texty runy dne z knihovny appky, otázka runy
# z coll_rune (vše git HEAD). Nové (návrh): zkrácené zlaté věty, nadpisy a věty pozvánek. Zvuk v náhledu není, běží jen hodiny. UI v EN.
import io, json, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-28-prostredi-v4', 'stranky.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
n = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("KOLEKCE = r'''")], VZOR, 'exec'), n)


def git(f):
    return subprocess.run(['git', 'show', 'HEAD:' + f], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout


# od cffe2e9 má nota v appce i dráhu světla na druhém řádku; náhledy si ji přidávají samy, proto jen první řádek (holá nota)
NOTA = re.search(r"var _SVICKA_NOTA = '(.*?)'", git('v2/runar-svicka.js')).group(1).replace('</svg>', '') + '</svg>'
KNIH = git('supabase/functions/_shared/runa_dne_knihovna.mjs')
# [první část, druhá část] = dnešní text · kratka = první část bez výplňové věty · zl = zlatá věta jako otázka · jm = zlatá věta se jménem runy
DNY = {
    'Othila': {'d': ['You may overlook the places where you already feel at ease, or you may still be unsure where you belong. Othila leaves room for either.',
                     'On a day like this, the rune draws your attention to what makes a place or a bond feel like yours.'],
               'kr': 'You may overlook the places where you already feel at ease, or you may still be unsure where you belong.',
               'zl': 'What makes a place or a bond feel like yours?',
               'jm': 'Othila turns to what makes a place or a bond feel like yours.'},
    'Algiz': {'d': ['You may not notice how often you weigh safety against closeness. That may be present even in small choices.',
                    'For today, you can notice where a boundary gives you shelter and where it leaves you alone.'],
              'kr': 'You may not notice how often you weigh safety against closeness.',
              'zl': 'Where does a boundary give you shelter, and where does it leave you alone?',
              'jm': 'Algiz asks where a boundary gives you shelter, and where it leaves you alone.'},
    'Jera': {'d': ['You may be counting only what is finished, while some quieter change goes unnoticed.',
                   'This is a day for noticing what repeats, and how each return differs from the last.'],
             'kr': 'You may be counting only what is finished, while some quieter change goes unnoticed.',
             'zl': 'What comes around again, and how is it different this time?',
             'jm': 'Jera stays with what comes around again, and how it differs from the last time.'},
}
for r in DNY.values():
    for v in r['d']:
        assert v in KNIH, v

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Runa dne a nota</title><style>
__ZAKLAD__
.ap{touch-action:manipulation}.te .tx{text-align:center;text-wrap:pretty}.sl>i{min-height:60px}.dop{color:#FFBF00}
.niz .ap{height:390px}.str .ap{height:610px}.kol .ap{height:530px}#t3 .ap{height:700px}
.hl{display:flex;flex-direction:column;align-items:center;margin:16px 0 4px}.hl .na{margin-top:12px}.hl .kw{margin:8px 0 0}
.cara{display:block;width:264px;max-width:100%;height:1px;margin:24px auto 18px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75),transparent)}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px}
.ap .bt{display:block;width:100%;border:1px solid #D6A85C;color:#FFBF00;font:12.5px Cinzel,serif;letter-spacing:1.5px;padding:14px;margin-top:18px}
/* nota: místo pod runou a pruh z lišty */
.ap .mi{position:relative;display:block;width:264px;max-width:100%;height:62px;margin:8px auto 10px;color:#FFBF00;text-align:center}
.mi .c{position:absolute;left:0;right:0;top:22px;height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75) 42%,transparent 42.1%,transparent 57.9%,rgba(255,191,0,.75) 58%,transparent)}
.mi .sv{position:absolute;left:0;right:0;top:40px;font:10.5px/18px Cinzel,serif;letter-spacing:2px;color:#D6A85C;white-space:nowrap}
.nt{position:absolute;width:26px;height:26px;color:#FFBF00}.nt svg{display:block;width:26px;height:26px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transform-origin:50% 50%}
.mi .nt{left:50%;top:9px;margin-left:-13px}
.pr{position:absolute;left:0;right:0;top:74px;height:0;overflow:hidden;z-index:4;background:#080b12;transition:height .34s cubic-bezier(.2,.7,.2,1)}.ap.ven .pr{height:48px;border-bottom:1px solid rgba(255,191,0,.16)}
.te{transition:top .34s cubic-bezier(.2,.7,.2,1)}.ap.ven .te{top:122px}
.ap .pr .pn{position:absolute;left:7px;top:2px;width:44px;height:44px}.pr .nt{left:9px;top:9px}.pr .dr{position:absolute;left:54px;right:88px;top:24px;height:1px;background:rgba(255,191,0,.24)}.pr .dr b{position:absolute;left:0;top:0;height:1px;width:calc(var(--p,0)*100%);background:linear-gradient(to right,rgba(255,191,0,.3),#FFBF00)}.pr .dr b::after{content:'';position:absolute;right:-30px;top:-9px;width:60px;height:19px;background:radial-gradient(closest-side,#FFF0B8,rgba(255,191,0,.4) 35%,transparent)}.ceka .pr .dr b{opacity:0}
.pr .zb{position:absolute;right:46px;top:15px;font:500 11.5px/18px Cinzel,serif;color:#D6A85C}.ap .pr .kx{position:absolute;right:0;top:0;width:46px;height:47px;color:#D6A85C;font-size:19px}
/* A dnes */
@keyframes blik{0%,100%{color:#FFBF00;filter:none}25%{color:#FFF0B8;filter:drop-shadow(0 0 3px #FFBF00) drop-shadow(0 0 9px rgba(255,191,0,.9))}}
.v0 .tuk{animation:blik .8s ease-out}
.v0.ceka .pr .nt::before{content:'';position:absolute;left:-35px;top:-5px;width:96px;height:36px;background:radial-gradient(closest-side,#FFF0B8,rgba(255,191,0,.4) 35%,transparent);animation:zad 2.4s ease-in-out infinite}@keyframes zad{0%,100%{opacity:.08}50%{opacity:.6}}
/* B dech */
@keyframes tukB{0%{transform:scale(1);color:#FFBF00;filter:none}18%{transform:scale(.86)}48%{transform:scale(1.34);color:#FFF0B8;filter:drop-shadow(0 0 7px rgba(255,191,0,.9))}100%{transform:scale(1);color:#FFBF00;filter:none}}
@keyframes dech{0%,100%{transform:scale(1);filter:none}50%{transform:scale(1.15);color:#FFD45A;filter:drop-shadow(0 0 5px rgba(255,191,0,.6))}}
@keyframes dechC{0%,100%{transform:scale(.94);opacity:.45}50%{transform:scale(1.06);opacity:1}}
.hraje.v1 .nt svg{animation:dech 2.8s ease-in-out infinite}.ceka.v1 .nt svg{animation:dechC 1.5s ease-in-out infinite}.ap.v1 .nt svg.tuk{animation:tukB .7s ease-out}
/* C zvonek */
@keyframes tukC{0%,100%{transform:rotate(0);color:#FFBF00}20%{transform:rotate(-16deg);color:#FFF0B8}45%{transform:rotate(12deg);color:#FFE08A}70%{transform:rotate(-6deg)}}
@keyframes houp{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
.v2 .nt svg{transform-origin:60% 0}.hraje.v2 .nt svg{animation:houp 2.6s ease-in-out infinite}.ceka.v2 .nt svg{animation:houp 1.1s ease-in-out infinite;opacity:.6}.ap.v2 .nt svg.tuk{animation:tukC .8s ease-out}
/* D kruh */
.nt .kr2{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px;border:1px solid #FFBF00;border-radius:50%;opacity:0;pointer-events:none}
@keyframes kruh{0%{transform:scale(.5);opacity:.95}100%{transform:scale(2);opacity:0}}
.v3 .tuk+.kr2{animation:kruh .9s ease-out}.v3 .tuk{animation:blik .8s ease-out}.hraje.v3 .nt svg:not(.tuk)+.kr2{animation:kruh 2.8s ease-out infinite}.ceka.v3 .nt svg:not(.tuk)+.kr2{animation:kruh 1.4s ease-out infinite}
/* E světlo obkreslí notu */
.v4 .nt svg .ob{stroke:#FFF3C4;stroke-width:2.1;stroke-dasharray:22 100;stroke-dashoffset:22;opacity:0;filter:drop-shadow(0 0 2px #FFBF00)}
@keyframes obk{0%{stroke-dashoffset:22;opacity:1}100%{stroke-dashoffset:-100;opacity:1}}
.v4 .tuk .ob{animation:obk .8s ease-in-out}.hraje.v4 .nt svg:not(.tuk) .ob{animation:obk 2.8s linear infinite}.ceka.v4 .nt svg:not(.tuk) .ob{animation:obk 1.3s linear infinite}
body.dycha .ap:not(.hraje):not(.ceka) .mi .nt svg:not(.tuk){animation:dech 3.6s ease-in-out infinite}
/* runa dne */
/* nadpis v čáře jako měsíc v deníku, .j-month (owner 2027-01-01) */
.mes{display:flex;align-items:center;gap:14px;width:264px;max-width:100%;margin:22px auto 12px;font:11.5px/18px Cinzel,serif;letter-spacing:3px;color:#FFBF00;text-transform:uppercase;white-space:nowrap}
.mes::before,.mes::after{content:'';flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(255,191,0,.75))}.mes::after{background:linear-gradient(to left,transparent,rgba(255,191,0,.75))}
.zl{text-align:center;font:19px/1.55 Literata,serif;color:#FFBF00;text-wrap:balance;padding:0 6px}
.zl.fa{-webkit-mask-image:linear-gradient(to right,#000 20%,transparent 88%);mask-image:linear-gradient(to right,#000 20%,transparent 88%);white-space:nowrap;overflow:hidden;text-align:left}
.pz{text-align:center;font-size:15px;line-height:1.5;color:#a9bdd1;text-wrap:balance;margin:16px 6px 0}.uk{text-align:center;font-size:14px;line-height:1.45;color:#a9bdd1;margin:12px 6px 0;text-wrap:balance}
.po{text-align:center;font-size:14px;color:#8ba5c0;margin-top:8px}
.kol .te{padding-top:18px}.ot2{text-align:center;font:17.5px/1.6 Literata,serif;color:#F6F1E4;text-wrap:balance;padding:0 6px}
table{border-collapse:collapse;max-width:60em;margin-top:6px}td,th{text-align:left;vertical-align:top;border:1px solid #24344d;padding:8px 12px;font-size:14.5px}th{color:#b7c5d3;font-weight:600}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Runa dne a nota</h1>
<p class="uv">Telefony jsou živé. Doporučená podoba má zlatý název. Zvuk tu není, běží jen čas.</p>
<h2>1. Nota: jeden efekt na všech místech</h2>
<p class="uv">Ťukni na notu pod runou. Z lišty vyjede pruh a nota v něm dělá totéž. Druhé ťuknutí hlas zastaví.</p>
<div class="ov"><button data-u="tuk">Ťuknout na všechny</button><button data-u="cek">Ukázat čekání na hlas</button><button data-u="stop">Zastavit</button><button data-u="dych">Dýchat i v klidu</button></div>
<div class="telefony niz" id="t1"></div>
<h2>2. Runa dne: jak je text poskládaný</h2>
<p class="uv">První část je možnost, ve které se člověk může poznat. Druhá je zlatá a nese si ji dnem. Přepni runu nebo nadpis.</p>
<div class="ov" id="v1"></div><div class="ov" id="v2"></div>
<div class="telefony str" id="t2"></div>
<h2>3. Kdo z runy dne co uvidí</h2>
<p class="uv">U Rune Seekera přepni, jak vypadá první den a jak každý další.</p>
<div class="ov" id="v3"></div>
<div class="telefony str" id="t3"></div>
<h2>4. Otázka runy v Kolekci</h2>
<p class="uv">Otázka zůstává slovo od slova dnešní. Mění se jen, co stojí před ní a jak vypadá.</p>
<div class="ov" id="v4"></div>
<div class="telefony kol" id="t4"></div>
<script>
var D=__D__,VB=__VB__,DNY=__DNY__;__LISTA__
var R={};D.r.forEach(function(r){R[r.n]=r});
function e(i){return document.getElementById(i)}
function pruhy(a){return a.map(function(w){return '<span class="sd" style="width:'+w+'%"></span>'}).join('')}
var NS='__NOTA__',NV=NS.replace('</svg>',NS.replace(/^<svg[^>]*>/,'').replace('</svg>','').replace(/<(path|circle) /g,'<$1 class="ob" pathLength="100" ')+'</svg>');
function nota(v){return '<span class="nt">'+(v===4?NV:NS)+'<span class="kr2"></span></span>'}
function misto(v){return '<button class="mi" aria-label="Hear Rúnar speak"><span class="c"></span>'+nota(v)+'<span class="sv">HEAR RÚNAR SPEAK</span></button>'}
function hlava(r,bez){return '<div class="hl">'+k(r,bez||92)+'<p class="na">'+r+'</p></div>'}
function tel(nazev,popis,obsah,tr,dop){return '<div class="sl"><b'+(dop?' class="dop"':'')+'>'+nazev+'</b><i>'+popis+'</i><div class="ap '+(tr||'')+'">'+obsah+'</div></div>'}
/* ---- 1. nota ---- */
var N=[['A. Dnes v kódu','Ťuknutí: nota blikne. Za hlasu stojí. Při čekání dýchá světlo za ní, to je to, co bylo vidět vzadu.'],
 ['B. Dech (doporučuju)','Ťuknutí: stáhne se, zvětší a rozsvítí. Za hlasu klidně dýchá, při čekání rychleji a tlumeně. Vždy sama nota, nic za ní.'],
 ['C. Zvonek','Ťuknutí ji rozhoupe. Za hlasu se zlehka kývá.'],
 ['D. Kruh na vodě','Ťuknutí pustí od noty zlatý kruh, za hlasu jde kruh za kruhem. Navazuje na hladinu u The Reflection.'],
 ['E. Světlo ji obkreslí','Po obrysu noty přejede světlo, za hlasu obíhá pořád. Stejné světlo jako na čáře.']];
e('t1').innerHTML=N.map(function(q,i){return tel(q[0],q[1],lista('RUNE OF THE DAY',0,1)+'<div class="pr"><button class="pn" aria-label="Pause">'+nota(i)+'</button><span class="dr"><b></b></span><span class="zb"></span><button class="kx" aria-label="Close">×</button></div><div class="te">'+hlava('Othila')+misto(i)+pruhy([96,88,54])+'</div>','v'+i,i===1)}).join('');
var DEL=14,H=[].map.call(document.querySelectorAll('#t1 .ap'),function(a){var s={a:a,st:'klid',t:0,cas:0};
 function tuk(){[].forEach.call(a.querySelectorAll('.nt svg'),function(g){clearTimeout(g._t);g.classList.remove('tuk');g.getBoundingClientRect();g.classList.add('tuk');g._t=setTimeout(function(){g.classList.remove('tuk')},850)})}
 s.stav=function(x){s.st=x;a.classList.toggle('hraje',x==='hraje');a.classList.toggle('ceka',x==='ceka');a.classList.toggle('ven',x!=='klid');a.querySelector('.sv').textContent=x==='ceka'?'RÚNAR GATHERS HIS VOICE…':'HEAR RÚNAR SPEAK';if(x==='klid')s.t=0};
 s.hraj=function(){if(s.st==='hraje'||s.st==='ceka'){tuk();s.stav('stoji')}else{tuk();s.stav('hraje')}};
 s.cekej=function(){tuk();s.stav('ceka');s.cas=5};
 a.querySelector('.mi').onclick=a.querySelector('.pn').onclick=s.hraj;a.querySelector('.kx').onclick=function(){s.stav('klid')};return s});
var posl=performance.now();(function f(t){var dt=Math.min(.1,(t-posl)/1000)||0;posl=t;H.forEach(function(s){
 if(s.st==='ceka'&&(s.cas-=dt)<=0)s.stav('hraje');if(s.st==='hraje'&&(s.t+=dt)>=DEL)s.stav('klid');
 s.a.querySelector('.pr').style.setProperty('--p',s.t/DEL);var z='0:'+('0'+Math.ceil(DEL-s.t)).slice(-2),q=s.a.querySelector('.zb');if(s.st==='ceka')z='';if(q.textContent!==z)q.textContent=z});requestAnimationFrame(f)})(posl);
document.addEventListener('click',function(x){var b=x.target.closest('[data-u]');if(!b)return;var u=b.dataset.u;
 if(u==='dych'){b.classList.toggle('on',document.body.classList.toggle('dycha'));return}
 H.forEach(function(s){if(u==='stop')s.stav('klid');if(u==='cek')s.cekej();if(u==='tuk')s.hraj()})});
/* ---- 2. a 3. runa dne ---- */
var S={r:'Othila',n:0,p:0,o:'Tiwaz'},NAD=['FOR TODAY','TO CARRY TODAY','THOUGHT OF THE DAY',''];
function odst(t){return '<p class="tx" style="margin-top:10px">'+t+'</p>'}
function zlata(t,fa){var q=NAD[S.n];return (q?'<div class="mes">'+q+'</div>':'<span class="cara"></span>')+'<p class="zl'+(fa?' fa':'')+'">'+t+'</p>'}
function ram(o,bn){var li=lista('RUNE OF THE DAY',0,1);if(bn)li=li.replace('KUKY ▾','SIGN IN').replace('<span class="kr">10</span>','');return li+'<div class="te">'+hlava(S.r)+(bn?'':'<p class="po">Tap the rune for its meaning.</p>')+o+'</div>'}
function kresli(){var d=DNY[S.r],L=d.d;
 e('v1').innerHTML=Object.keys(DNY).map(function(x){return '<button data-k="r" data-h="'+x+'"'+(S.r===x?' class="on"':'')+'>'+x+'</button>'}).join('');
 e('v2').innerHTML=NAD.map(function(x,i){return '<button data-k="n" data-h="'+i+'"'+(+S.n===i?' class="on"':'')+'>'+(x||'bez nadpisu')+'</button>'}).join('');
 e('v3').innerHTML=['Rune Seeker: první den','Rune Seeker: každý další den'].map(function(x,i){return '<button data-k="p" data-h="'+i+'"'+(+S.p===i?' class="on"':'')+'>'+x+'</button>'}).join('');
 e('v4').innerHTML=['Tiwaz','Kenaz','Jera','Othila'].map(function(x){return '<button data-k="o" data-h="'+x+'"'+(S.o===x?' class="on"':'')+'>'+x+'</button>'}).join('');
 e('t2').innerHTML=tel('1. Dnes','Dva stejné odstavce pod sebou.',ram(odst(L[0])+'<p class="tx" style="margin-top:24px">'+L[1]+'</p>'))
  +tel('2. Tvůj popis, slova beze změny','Zlatá čára, nadpis a druhá část zlatě. Nadpis a začátek věty říkají dvakrát, že jde o dnešek.',ram(odst(L[0])+zlata(L[1])))
  +tel('3. Zkrácené se jménem runy (doporučuju)','Začátek převzal nadpis. Jméno zůstává, takže je vidět, co runa dělá, a člověk ji pak pozná ve čtení.',ram(odst(d.kr)+zlata(d.jm)),'',1)
  +tel('4. Zkrácené jako otázka','Nejkratší, ale jméno runy je už jen nahoře u kamene.',ram(odst(d.kr)+zlata(d.zl)));
 var o=DNY.Othila,pred=S.r;S.r='Othila';
 var zavoj='<p class="pz">The rest of this sentence opens with Rune Walker.</p><button class="bt">BECOME A RUNE WALKER →</button>';
 e('t3').innerHTML=tel('Visitor: bez registrace','Celá ukázka, stejná pro všechny, a řekne, že je z jiného dne. Táhnout si vlastní jde až po registraci.',ram('<p class="uk">A rune of the day from another morning, so you can see how it comes.</p>'+odst(o.kr)+zlata(o.jm)+'<p class="pz">Your own waits each morning when you become a Rune Seeker.</p><button class="bt">BECOME A RUNE SEEKER →</button>',1))
  +(+S.p?tel('Rune Seeker: každý další den','Vlastní runa a celá první část. Ze zlaté věty jen začátek a pozvánka.',ram(odst(o.kr)+zlata(o.jm,1)+zavoj))
   :tel('Rune Seeker: první den','Vlastní runa celá, jako v ukázce. Hned se dozví, co bude zítra.',ram(odst(o.kr)+zlata(o.jm)+'<p class="pz">From tomorrow the golden sentence opens with Rune Walker.</p>')))
  +tel('Rune Walker a Rune Wanderer','Celá runa dne každý den.',ram(odst(o.kr)+zlata(o.jm)));
 S.r=pred;kolekce()}
/* ---- 4. otázka runy ---- */
function kolekce(){var t=R[S.o].t,m=t[3].match(/^(.*?:\s*)(.*)$/),q=m?m[2]:t[3],Q=q.charAt(0).toUpperCase()+q.slice(1),z=lista('RUNES COLLECTION',1,1)+'<div class="te"><p class="tx">'+t[1]+'</p><p class="tx">'+t[2]+'</p>',J=S.o.toUpperCase();
 e('t4').innerHTML=tel('1. Dnes','Stejná zlatá kurzíva jako myšlenka pod čtením, proto vypadá jako ona.',z+'<p class="ot">'+t[3]+'</p></div>')
  +tel('2. Runa se ptá (doporučuju)','Malý nadpis se jménem runy, otázka světlá a rovná. Zlatá zůstane jen tomu, co si člověk odnáší.',z+'<div class="mes">'+J+' ASKS</div><p class="ot2">'+Q+'</p></div>','',1)
  +tel('3. Jen čára','Bez úvodu i nadpisu. Nejklidnější, ale není řečeno, kdo se ptá.',z+'<span class="cara"></span><p class="ot2">'+Q+'</p></div>')
  +tel('4. Otázka k odnesení','Jiná slova a zlatá zůstává. Od myšlenky ji odliší jen nadpis.',z+'<div class="mes">A QUESTION TO KEEP</div><p class="ot" style="margin-top:0">'+Q+'</p></div>')
 ;[].forEach.call(document.querySelectorAll('#t4 .te'),function(x){x.scrollTop=9999})}
document.addEventListener('click',function(x){var b=x.target.closest('[data-k]');if(!b)return;S[b.dataset.k]=b.dataset.h;if(b.dataset.k==='o'){kresli()}else kresli()});
kresli();
</script></body></html>'''
STRANKA = STRANKA.replace('__NOTA__', NOTA).replace('__DNY__', json.dumps(DNY, ensure_ascii=False))
n['slozit']('2027-01-01-runa-dne-a-nota.html', STRANKA)
