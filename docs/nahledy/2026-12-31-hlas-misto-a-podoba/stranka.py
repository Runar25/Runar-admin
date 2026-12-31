# Živý náhled: hlas bez rámečku, jeho místo ve čtení a možnosti k T-51 (rolování), T-52 (čekání), T-53 (čas). Owner 2026-12-31: „nechci nikde
# zvuk v zvlastnim ramecku. ani poziice neni dobre zvola. nevidim poradne pro co to je.“
#   python -X utf8 docs/nahledy/2026-12-31-hlas-misto-a-podoba/stranka.py
# Přehrávač je skutečný: v2/runar-svicka.js a jeho styl z v2/runar-reader.css (git HEAD). Telefon, runy, písma a text čtení z
# ../2026-12-28-prostredi-v4/stranky.py. Zvuk v náhledu není, běží jen hodiny (24 s) a čekání na hlas je zkrácené na 6 s. UI v EN.
import io, os, re, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))
VZOR = os.path.join(TADY, '..', '2026-12-28-prostredi-v4', 'stranky.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
n = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("KOLEKCE = r'''")], VZOR, 'exec'), n)


def git(f):
    return subprocess.run(['git', 'show', 'HEAD:v2/' + f], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout


SVICKA = git('runar-svicka.js')
assert SVICKA.count('ztisOstatni(); ') == 2
SVICKA = SVICKA.replace('ztisOstatni(); ', '')   # v náhledu smí hrát víc telefonů naráz, ať jdou podoby srovnat
_css = git('runar-reader.css')
STYL = _css[_css.index('.svp{position:relative'):_css.index('.audio-player .svp,')]
for _p in ('gold', 'gold-soft', 'flame-core', 'bg'):
    STYL = STYL.replace('var(--%s)' % _p, re.search(r'--%s:(#\w+)' % _p, _css).group(1))

STRANKA = r'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Hlas: kde stojí a jak vypadá</title><style>
__ZAKLAD__
__STYL__
.ap{height:600px}.te{padding-bottom:60px}.te .tx{text-align:center;text-wrap:pretty}.te .kam{display:flex;justify-content:center;margin:14px 0 12px}.te .na{margin-bottom:6px}
.sd{display:block;height:9px;background:#1a2538;margin:10px auto 0;border-radius:2px}.ods{margin-top:26px}
.ap .svp{margin-bottom:0}.ap .svp.jede{position:relative;top:0}.sl>i{min-height:40px}.obal.drz.hr::before{content:'';position:absolute;inset:-8px -16px -6px;z-index:-1;background:linear-gradient(#0a0c12 80%,transparent)}
.ap .svp-nota{padding:9px;color:#FFBF00}
.obal{position:relative;margin:4px 0 16px}.obal.drz{position:sticky;top:-1px;z-index:5}
.sl_{display:block;width:100%;text-align:center;font:10.5px Cinzel,serif!important;letter-spacing:2px;color:#D6A85C!important;height:18px;line-height:18px;transition:opacity .4s}
.obal.hr .sl_{opacity:0;pointer-events:none}.obal.cas.hr .sl_{opacity:1}.obal.cas.hr .sl_{letter-spacing:1px}
.obal .zb{position:absolute;right:6px;top:34px;font:10.5px Cinzel,serif;letter-spacing:.5px;color:#8ba5c0;opacity:0}.obal.hr .zb{opacity:1;z-index:6;color:#D6A85C!important}
/* dnes */
.dn{margin-top:22px}.ap .bt{display:block;width:100%;padding:14px;border:1px solid #3a5a85;color:#8ba5c0;font:12.5px Cinzel,serif;letter-spacing:1.5px;text-align:center}.ap .bt.vy{opacity:.45}.ram{margin-top:14px;border:1px solid rgba(255,191,0,.3);padding:16px 18px}.ram>u{display:block;text-decoration:none;font:10.5px Cinzel,serif;letter-spacing:3px;color:#FFBF00;opacity:.9;margin-bottom:12px}
/* rolování C: tenké světlo pod lištou */
.nit{position:absolute;left:0;right:0;top:74px;height:26px;z-index:7;opacity:0;pointer-events:none;transition:opacity .3s;cursor:pointer}.nit::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;background:rgba(255,191,0,.18)}.nit b{position:absolute;left:0;top:0;height:2px;width:calc(var(--p,0)*100%);background:linear-gradient(to right,rgba(255,191,0,.3),#FFBF00)}.nit b::after{content:'';position:absolute;right:-24px;top:-8px;width:48px;height:18px;background:radial-gradient(closest-side,#fff3c4,rgba(255,191,0,.4) 35%,transparent)}.nit.je{opacity:1;pointer-events:auto}
/* čekání B: světlo chodí po čáře · C: čára se rozsvěcí od noty */
.cb .svp.tvori .svp-rada::after{animation:chodi 3.6s ease-in-out infinite;width:60px;height:19px;top:18px;margin-left:-30px;opacity:.8}@keyframes chodi{0%,100%{left:8%}50%{left:92%}}
.cb .svp.tvori .svp-nota{opacity:.35}.cb .svp.tvori .svp-cara::before{background:rgba(255,191,0,.24)}
.cc .svp.tvori .svp-rada::after{animation:none;opacity:0}.cc .svp.tvori .svp-cara::before{animation:roste 3s ease-in-out infinite;background:linear-gradient(to right,transparent,#FFBF00 42%,transparent 42.1%,transparent 57.9%,#FFBF00 58%,transparent)}@keyframes roste{0%{clip-path:inset(-6px 42% -6px 42%);opacity:1}70%{clip-path:inset(-6px 0 -6px 0);opacity:1}100%{clip-path:inset(-6px 0 -6px 0);opacity:.15}}
.dop{color:#FFBF00;font-weight:600}
@media(prefers-reduced-motion:reduce){.ap *,.ap *::before,.ap *::after{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute">__SYM__</svg>
<h1>Hlas: kde stojí a jak vypadá</h1>
<p class="uv">Zvuk tu není, běží jen čas (24 sekund). V každém telefonu jde ťuknout na notu, ťuknout na čáru a posouvat text. Doporučená podoba je označená zlatě.</p>
<h2>1. Kde hlas stojí</h2>
<p class="uv">Dnes je až pod textem a v rámečku. Nově stojí mezi jménem runy a textem, bez rámečku, a pod čárou je napsáno, k čemu je. Všude v appce stejně: čtení, výklad, runa dne, Kolekce, deník, návod.</p>
<div class="telefony" id="s1"></div>
<h2>2. Když člověk roluje a hlas mluví (T-51)</h2>
<p class="uv">Ťukni na tlačítko a sleduj, co udělá čára. Pak si text posuň i sám.</p>
<div class="ov"><button data-u="rol">Pustit hlas a posunout text</button></div>
<div class="telefony" id="s2"></div>
<h2>3. Než je hlas nahraný (T-52)</h2>
<p class="uv">Hlas se tvoří až po ťuknutí. Appka neví, kolik zbývá, proto žádná z podob neukazuje postup. Tady to trvá 6 sekund, pak se hlas rozběhne. Na iPhonu může být potřeba ještě jedno ťuknutí; to čára ukáže bliknutím.</p>
<div class="ov"><button data-u="cek">Ťuknout na notu ve všech třech</button></div>
<div class="telefony" id="s3"></div>
<h2>4. Čas a délka (T-53)</h2>
<div class="ov"><button data-u="cas">Pustit hlas ve všech třech</button></div>
<div class="telefony" id="s4"></div>
<script>
var D=__D__,VB=__VB__;__LISTA__
function t(q){return {player_listen:'Listen to Rúnar',player_seek:'Recording'}[q]||''}
__SVICKA__
var DEL=24,SLOVA='HEAR RÚNAR SPEAK',CEKA='RÚNAR GATHERS HIS VOICE…';
function zvuk(el){var c=0,b=null,T0=0,ja=function(q){el.dispatchEvent(new Event(q))};
 Object.defineProperties(el,{duration:{value:DEL},ended:{get:function(){return c>=DEL}},paused:{get:function(){return b===null}},playbackRate:{value:1},error:{value:null},autoplay:{value:false},currentTime:{get:function(){return b===null?c:Math.min(DEL,c+(performance.now()-T0)/1000)},set:function(x){c=x;T0=performance.now();ja('seeked')}}});
 el.load=function(){};el.play=function(){if(b!==null)return Promise.resolve();if(c>=DEL)c=0;T0=performance.now();b=setInterval(function(){if(c+(performance.now()-T0)/1000>=DEL){c=DEL;clearInterval(b);b=null;ja('pause');ja('ended')}else ja('timeupdate')},120);ja('play');return Promise.resolve()};
 el.pause=function(){if(b===null)return;c=el.currentTime;clearInterval(b);b=null;ja('pause')};return el}
function hlas(id){return svickaHtml(id,'cas').replace('<audio','<u hidden').replace('</audio>','</u>')}
function pruhy(){return '<div class="ods">'+[1,2,3,4,5].map(function(){return [100,94,97,62].map(function(s){return '<span class="sd" style="width:'+s+'%"></span>'}).join('')}).join('<br>')+'</div>'}
var hlava='<div class="kam">'+k('Kenaz',64)+'</div><p class="na">Kenaz</p>',text='<p class="tx">'+D.ct.join(' ')+'</p>';
function obal(id,tr){return '<div class="obal '+(tr||'')+'" id="'+id+'-o">'+hlas(id)+'<button type="button" class="sl_" id="'+id+'-s">'+SLOVA+'</button><span class="zb" id="'+id+'-z"></span></div>'}
function telefon(id,b,i,dop,vnitrek){return '<div class="sl"><b'+(dop?' class="dop"':'')+'>'+b+(dop?' · doporučuju':'')+'</b><i>'+i+'</i><div class="ap" id="'+id+'-ap">'+lista('RUNE READING',1,1)+'<div class="te">'+vnitrek+'</div></div></div>'}
function novy(id,tr){return hlava+obal(id,tr)+text+pruhy()}
function dej(kam,h){document.getElementById(kam).innerHTML=h}
dej('s1',telefon('dnes','Dnes','Pod textem, v rámečku.',0,hlava+text+'<div class="dn"><button class="bt vy" disabled>♪ RÚNAR HAS SPOKEN</button><div class="ram"><u>RÚNAR SPEAKS</u>'+hlas('dnes')+'</div><button class="bt" style="margin-top:14px">START OVER</button></div>')
 +telefon('nove','Nově','Pod jménem runy, bez rámečku. Ťuknout jde na notu, na čáru i na slova.',1,novy('nove','drz')));
dej('s2',telefon('ra','A. Čára zůstane nahoře','Odkudkoli jde hlas zastavit nebo posunout. Bere 50 px nahoře, jen dokud mluví.',1,novy('ra','drz'))
 +telefon('rb','B. Čára odjede s textem','Text má celou obrazovku. Kdo chce hlas zastavit, musí se vrátit nahoru.',0,novy('rb'))
 +telefon('rc','C. Zůstane jen světlo pod lištou','Čára odjede, pod horní lištou jde dál tenké světlo. Ťuknutí na něj hlas zastaví, ale posunout ho tam nejde.',0,novy('rc')));
document.getElementById('rc-ap').insertAdjacentHTML('beforeend','<div class="nit" id="rc-n"><b></b></div>');
dej('s3',telefon('ca','A. Světlo u noty dýchá','Nejklidnější, stejné jako světlo na kameni. Slova řeknou, co se děje.',1,novy('ca','ca drz'))
 +telefon('cb','B. Světlo chodí po čáře','Nejvíc je vidět, že se něco děje. Může vypadat, že hlas už hraje.',0,novy('cb','cb drz'))
 +telefon('cc','C. Čára se rozsvěcí od noty','Mezi oběma. Rozsvítí se od noty ke krajům a znovu.',0,novy('cc','cc drz')));
dej('s4',telefon('ta','A. Bez času','Jen světlo na čáře. Kde je, tolik už zaznělo.',1,novy('ta','drz'))
 +telefon('tb','B. Čas pod čárou','Na místě slov, takže text se nehne: kolik zaznělo a kolik má celý hlas.',0,novy('tb','cas drz'))
 +telefon('tc','C. Jen kolik zbývá','Malé číslo na konci čáry.',0,novy('tc','drz')));
var VSE=['dnes','nove','ra','rb','rc','ca','cb','cc','ta','tb','tc'],nahrano={};
VSE.forEach(function(id){zvuk(document.getElementById(id+'-a'));svickaNapoj(id);if(/^c/.test(id))document.getElementById(id+'-a').removeAttribute('src')});
function tukni(id){var a=document.getElementById(id+'-a');if(a.getAttribute('src')){svickaPrepni(id);return}if(_SVICKY[id]._stav().stav==='tvori')return;svickaTvor(id);
 setTimeout(function(){a.setAttribute('src','cas');svickaHotovo(id);svickaPrepni(id)},6000)}
VSE.forEach(function(id){var o=document.getElementById(id+'-o');if(!o)return;
 document.getElementById(id+'-s').onclick=function(){tukni(id)};
 o.addEventListener('click',function(e){if(!document.getElementById(id+'-a').getAttribute('src')&&e.target.closest('.svp')){e.stopPropagation();e.preventDefault();tukni(id)}},true)});
function cas(x){return _svickaCas(x)}
(function f(){VSE.forEach(function(id){var o=document.getElementById(id+'-o');if(!o)return;var st=_SVICKY[id]._stav().stav,s=document.getElementById(id+'-s'),a=document.getElementById(id+'-a'),hr=st==='jede'||st==='stoji';
  o.classList.toggle('hr',hr);var w=st==='tvori'?CEKA:hr&&id==='tb'?cas(a.currentTime)+' / '+cas(DEL):SLOVA;if(s.textContent!==w)s.textContent=w;
  if(id==='tc')document.getElementById('tc-z').textContent=hr?'−'+cas(DEL-a.currentTime):'';
  if(id==='rc'){var nn=document.getElementById('rc-n'),te=o.closest('.te');nn.style.setProperty('--p',a.currentTime/DEL);nn.classList.toggle('je',hr&&o.getBoundingClientRect().bottom<te.getBoundingClientRect().top+20)}});requestAnimationFrame(f)})();
document.getElementById('rc-n').onclick=function(){svickaPrepni('rc')};
document.addEventListener('click',function(e){var b=e.target.closest('[data-u]');if(!b)return;var u=b.dataset.u;
 if(u==='rol')['ra','rb','rc'].forEach(function(id){var te=document.querySelector('#'+id+'-ap .te');te.scrollTop=0;var a=document.getElementById(id+'-a');a.pause();a.currentTime=0;svickaPrepni(id);setTimeout(function(){te.scrollTo({top:300,behavior:'smooth'})},1500)});
 if(u==='cek')['ca','cb','cc'].forEach(function(id){var a=document.getElementById(id+'-a');a.pause();a.currentTime=0;a.removeAttribute('src');_SVICKY[id].reset();tukni(id)});
 if(u==='cas')['ta','tb','tc'].forEach(function(id){var a=document.getElementById(id+'-a');a.pause();a.currentTime=0;svickaPrepni(id)})});
</script></body></html>'''
n['slozit']('2026-12-31-hlas-misto-a-podoba.html', STRANKA.replace('__SVICKA__', SVICKA).replace('__STYL__', STYL))
