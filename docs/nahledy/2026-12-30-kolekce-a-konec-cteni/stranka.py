# Živý náhled: Runes Collection s cestami runy a konec čtení pro Rune Seeker (owner 2026-12-30: „4. pojdme na to.“).
#   python -X utf8 docs/nahledy/2026-12-30-kolekce-a-konec-cteni/stranka.py
# Nic se tu nekreslí podruhé: telefon, cesty, poznámka a rub kamene jsou z ../2026-12-30-sfery-a-lucerna2/stranka.py, otáčení kamenů
# z ../2026-12-27-stojan/stojan_stranka.py, texty run, věta pozvánky a její tlačítko z v2/ (git HEAD). UI v EN.
# Nové (návrh) jsou jen: nadpis THE WAYS OF THIS RUNE, záložky THE RUNE · ITS WAYS, řádky „The other ways of Kenaz“ a „The Mirror opens with …“.
import io, json, os, subprocess
TADY = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(TADY, '..', '..', '..'))


def cti(*c):
    return io.open(os.path.join(TADY, '..', *c), encoding='utf-8').read()


def mezi(s, a, b):
    i = s.index(a)
    return s[i:s.index(b, i)]


VZOR = os.path.join(TADY, '..', '2026-12-30-sfery-a-lucerna2', 'stranka.py')
zdroj = cti('2026-12-30-sfery-a-lucerna2', 'stranka.py')
z = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("n['g']['slozit'](")], VZOR, 'exec'), z)
CELE = z['html']
HLAVA = CELE[:CELE.index('</style></head>')].replace('<title>Výběr sféry a Lucerna 2</title>', '<title>Kolekce s cestami a konec čtení</title>')
SYM = mezi(CELE, '</style></head>', '<h1>')
STROJ = mezi(CELE, '<script>', 'var SF=[')

ST = cti('2026-12-27-stojan', 'stojan_stranka.py')
OTOC = mezi(ST, 'function po(d,a)', '\nfunction tel(')
for a, b in (('text(R[i])', 'el.txt(R[i])'), ('text(R[start])', 'el.txt(R[start])'), ('.st,.kh', '.st')):
    assert OTOC.count(a) == 1, a
    OTOC = OTOC.replace(a, b)
STOJ = mezi(ST, "(function(){var st=a.querySelector('.st')", '\n/* 2 celý kruh */')
assert STOJ.endswith('})();')
STOJ = 'return function(a,START)' + STOJ[len('(function()'):-len(')();')]
CSS_ST = mezi(ST, '.st{position:relative', '/* 2 celý kruh */').replace(',.kh.tah', '').replace(',.kh:focus-visible', '')

JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const U=new Function(g('runar-translations.js')+';return UI_TEXT')().en,R=new Function(g('runar-runes.js')+';return RUNES')();
const c=g('runar-config.js'),i=c.indexOf('const TIERS = {'),T=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return TIERS')().standard.label;if(!T)throw 'jmeno uctu nenalezeno';
console.log(JSON.stringify({r:R.map(r=>({n:r.n,k:r.k,s:U.coll_shape[r.n],t:U.coll_rune[r.n]})),tier:T,krok:U.journey_walk_on.replace('{tier}',T.toUpperCase())+' →'}));
"""
K = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)
assert len(K['r']) == 25

CSS = r'''
.kol{--p:16px}.kol .st{margin:0 -16px;height:172px}.kol .st div{top:84px}.kol p.na{margin:4px 0 0;text-indent:6px;text-align:center;font:23px/1.2 Cinzel,serif;letter-spacing:6px;color:#FFBF00;text-transform:uppercase}.kol .kw{margin:8px 0 0;min-height:42px;font-size:14px;line-height:1.5;text-align:center;color:#8ba5c0;text-wrap:balance}
.kol .cl{margin-top:14px;padding:0;transition:opacity .16s}.kol .cl.me{opacity:0}.ca{width:34px;height:1px;background:linear-gradient(to right,#FFBF00,transparent);margin:20px 0}
.kol .sA{margin-top:4px}.kol .ra{padding:12px 4px}.kol .sA b{text-align:center}.nadc{margin:34px 0 8px;text-align:center;font:11.5px Cinzel,serif;letter-spacing:2px;color:#8ba5c0}.kol .sd{margin-left:auto;margin-right:auto;width:70%!important}
.zal{display:flex;justify-content:center;gap:30px;margin-top:6px}.ap .zal .jt{min-height:44px;letter-spacing:1.4px;font-size:11.5px}
.kon .pozn:not(.pise) .bV{display:none}.kon .pozn{margin-top:26px}.dalsi{margin-top:12px}.krok{margin-top:10px}.ap .krok .dl{color:#D6A85C}.ap .dl{display:block;width:100%;min-height:44px;text-align:center;font:15.5px Literata,serif;color:#a9bdd1}.dl .sip{transform:rotate(-90deg);width:10px;height:10px}.dl[aria-expanded=true] .sip{transform:none}
.zavoj{border:1px solid rgba(255,191,0,.45);box-shadow:0 0 18px rgba(255,170,40,.22);padding:14px 16px 16px;margin:4px 0 6px;text-align:center;animation:nab .5s both}.zavoj p{font:15px/1.6 Literata,serif;color:#a9bdd1;margin-bottom:12px}.ap .tnb{border:1px solid rgba(255,191,0,.7);color:#FFBF00;font:12px Cinzel,serif;letter-spacing:1.5px;padding:0 14px;min-height:44px}
.rb_ .zamc .tnb{letter-spacing:1px;padding:0 8px;white-space:nowrap}.rb_ .zamc{animation:nab .8s 1.35s both}.rb_ .zamc p{font:17px/1.6 Literata,serif;color:#E6E2D8;margin-bottom:20px;text-wrap:balance}
'''

TELO = r'''<h1>Runes Collection s cestami runy a konec čtení</h1>
<p class="uv">Telefony jsou živé. Text runy, otáčení kamenů, cesty, poznámka i pozvánka k vyššímu účtu jsou převzaté z appky a z už vybraných obrazovek. Šedé pruhy jsou cesty run, které ještě nejsou napsané.</p>
<h2>1. Otevřená runa v Runes Collection</h2>
<p class="uv">Cesty vypadají stejně jako po tahu. Nové čtení se odtud neotevírá, runa přichází jen tahem. Přetoč kameny na jinou runu a zpátky.</p>
<div class="ov" id="o1"></div>
<div class="telefony" id="p1"></div>
<h2>2. Konec čtení pro Rune Seeker</h2>
<p class="uv">Pod čtením je myšlenka ✦ a pod ní nově poznámka. Liší se to, jak se člověk dozví, že je tu ještě Zrcadlo.</p>
<div class="telefony" id="p2"></div>
'''

SKRIPT = r'''
var KOL=__KOL__,stareS=obraz,TIER=KOL.tier;
var stojan=(function(){var R=KOL.r,N=25;function m(i){return ((i%N)+N)%N}
__OTOC__
__STOJ__})();
function sipD(){return SIP}
function cestyK(r){return '<div class="sA">'+[0,1,2].map(function(i){return r.n==='Kenaz'?'<div class="ra" data-i="'+i+'"><b>'+CESTY[i]+'</b><i>'+VETY[i]+'</i>'+byl(i)+'</div>':'<div class="ra">'+pruhy(2)+'</div>'}).join('')+'</div>'}
function textK(r){return '<p class="tx">'+r.s+'</p><div class="ca"></div>'+r.t.slice(0,3).map(function(x){return '<p class="tx">'+x+'</p>'}).join('')+'<p class="ot">'+r.t[3]+'</p><button class="bt ti">HEAR RÚNAR SPEAK</button>'}
function hlavaC(i){return lista('RUNE READING',1,1)+'<div class="te kon">'+hlava({},64)+'<p class="kw" style="margin:2px 0 14px">'+CESTY[i]+'</p>'}
obraz=function(s){
 if(s.misto==='kolekce')return lista('RUNES COLLECTION',1,1)+'<div class="te kol"><div class="st" tabindex="0" aria-label="Runes"></div><p class="na"></p><div class="kw"></div>'+(s.zal?'<div class="zal"><button class="jt'+(s.cast?'':' on')+'" data-c="0">THE RUNE</button><button class="jt'+(s.cast?' on':'')+'" data-c="1">ITS WAYS</button></div>':'')+'<div class="cl"></div></div>';
 if(s.misto==='konec')return hlavaC(0)+'<div class="ct">'+svicka()+'<p class="tx">'+CT[0].join(' ')+'</p></div><p class="ot">✦ '+D.my+'</p>'+(s.kamen?'':'<div class="krok"><button class="dl" data-c="zavoj" aria-expanded="false">The Mirror opens with '+TIER+sipD()+'</button></div>')+pozn(0)
  +(s.kamen?'<button class="bt" data-c="otoc">TURN THE STONE OVER</button><button class="bt ti" style="margin-top:10px">DRAW AGAIN</button>'
   :'<button class="bt ti">DRAW AGAIN</button><div class="dalsi"><button class="dl" data-c="kolekce">The other ways of Kenaz'+sipD()+'</button></div>')+'</div>';
 if(s.misto==='zamek'){var o=zrcadlo({zr:2,tvar:0}),i=o.indexOf('<p class="tx zt"'),j=o.indexOf('</p>',i)+4;if(i<0)throw 'text Zrcadla nenalezen';
  return lista('RUNE READING',1,1)+'<div class="te">'+o.slice(0,i)+'<div class="zamc"><p>This side of the stone opens with '+TIER+'.</p><button class="tnb">'+KOL.krok+'</button></div>'+o.slice(j)+'</div>'}
 return stareS(s)};
/* Kolekce: po každém vykreslení se znovu postaví stojan; runa a záložka zůstávají */
function telK(kam,nazev,popis,zac){var a=telS(kam,nazev,popis,zac),z=a.z,s=a.s;s.runa=5;
 function kresli(misto){a.na(misto);if(misto==='kolekce')postav()}
 function postav(){var te=z.querySelector('.te');te.txt=function(r){s.runa=KOL.r.indexOf(r);var bl=r.n==='Blank',zl=te.querySelector('.zal');if(zl)zl.style.visibility=bl?'hidden':'';if(bl)return textK(r);return s.zal?(s.cast?cestyK(r):textK(r)):textK(r)+'<p class="nadc">THE WAYS OF THIS RUNE</p>'+cestyK(r)};stojan(te,s.runa)}
 z.parentNode.addEventListener('click',function(e){var b=e.target.closest('[data-c]'),zp=e.target.closest('[data-j=zpet]');
  if(zp){if(s.misto==='sfery'||s.byl==='stare')kresli('kolekce');else if(s.byl==='zamek'||(s.konec&&s.misto==='kolekce'))kresli('konec');s.byl=s.misto;return}
  if(e.target.closest('[data-x=stare]')){s.byl='stare';return}
  if(!b)return;e.stopPropagation();var c=b.dataset.c;
  if(c==='0'||c==='1'){s.cast=+c;var te=z.querySelector('.te');[].forEach.call(te.querySelectorAll('.zal .jt'),function(q){q.classList.toggle('on',q===b)});te.querySelector('.cl').innerHTML=te.txt(KOL.r[s.runa])}
  if(c==='otoc'){kresli('zamek');s.byl='zamek';if(!KLID)z.querySelector('.te').getAnimations({subtree:true}).forEach(function(q){q.currentTime=0;q.play()})}
  if(c==='kolekce'){s.zal=1;s.cast=1;s.runa=5;kresli('kolekce');s.byl='kolekce'}
  if(c==='zavoj'){var v=b.nextSibling;if(v){v.remove();b.setAttribute('aria-expanded',false)}else{b.setAttribute('aria-expanded',true);b.insertAdjacentHTML('afterend','<div class="zavoj"><p>Turn the stone over, and the thought of the reading becomes a mirror.</p><button class="tnb">'+KOL.krok+'</button></div>');b.nextSibling.scrollIntoView({block:'nearest',behavior:KLID?'auto':'smooth'})}}},true);
 a.kresliK=kresli;kresli(s.misto);return a}
if(KOL.r[5].n!=='Kenaz')throw 'Kenaz neni na sestem miste';
var KO=[telK('p1','1. Cesty pod textem runy','Všechno na jedné stránce, cesty až dole za textem a hlasem.',{misto:'kolekce'}),telK('p1','2. Dvě záložky','Text runy a cesty jsou od sebe na jedno ťuknutí. Runa se otevře na THE RUNE, tady jsou rovnou vidět cesty. Při otáčení záložka zůstává.',{misto:'kolekce',zal:1,cast:1})];
var KN=[telK('p2','1. Tichý řádek','O Zrcadle řekne zlatý řádek hned pod myšlenkou. Po ťuknutí se rozbalí pozvánka jako dnes v appce. Dole je cesta k ostatním cestám runy.',{misto:'konec',konec:1}),telK('p2','2. Kámen se otočí','Stejné tlačítko jako u vyšších účtů. Kámen se otočí, ale místo Zrcadla je na rubu pozvánka.',{misto:'konec',konec:1,kamen:1})];
(function(){var el=document.getElementById('o1'),J=[['Rune Seeker a Rune Walker',1],['Rune Wanderer (přesné datum)',2]];
 function kr(){el.innerHTML=J.map(function(q){return '<button data-v="'+q[1]+'" class="'+(U.ucet===q[1]?'on':'')+'">'+q[0]+'</button>'}).join('')}
 el.onclick=function(e){var b=e.target.closest('button');if(!b)return;U.ucet=+b.dataset.v;kr();KO.forEach(function(a){a.kresliK('kolekce')})};kr()})();
window._n={KO:KO,KN:KN,U:U};
</script></body></html>'''
SKRIPT = SKRIPT.replace('__KOL__', json.dumps(K, ensure_ascii=False).replace('</', '<\\/')).replace('__OTOC__', OTOC).replace('__STOJ__', STOJ)
z['n']['g']['slozit']('2026-12-30-kolekce-a-konec-cteni.html', HLAVA + CSS_ST + CSS + SYM + TELO + STROJ + SKRIPT)
