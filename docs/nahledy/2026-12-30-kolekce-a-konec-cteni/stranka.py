# Živý náhled: konec čtení pro Rune Seeker, kámen se otočí a na rubu je pozvánka (owner 2026-12-30: „2. kamen se otoci.“).
#   python -X utf8 docs/nahledy/2026-12-30-kolekce-a-konec-cteni/stranka.py
# Nic se tu nekreslí podruhé: telefon, poznámka a rub kamene jsou z ../2026-12-30-sfery-a-lucerna2/stranka.py, jméno účtu a tlačítko
# pozvánky z v2/ (git HEAD). UI v EN. Kolekce s cestami runy tu byla a owner ji zamítl (historie 435da85).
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
HLAVA = CELE[:CELE.index('</style></head>')].replace('<title>Výběr sféry a Lucerna 2</title>', '<title>Konec čtení pro Rune Seeker</title>')
SYM = mezi(CELE, '</style></head>', '<h1>')
STROJ = mezi(CELE, '<script>', 'var SF=[')

JS = r"""
const cp=require('child_process');const g=f=>cp.execFileSync('git',['show','HEAD:v2/'+f],{encoding:'utf8',maxBuffer:1<<27});
const U=new Function(g('runar-translations.js')+';return UI_TEXT')().en;
const c=g('runar-config.js'),i=c.indexOf('const TIERS = {'),T=new Function(c.slice(i,c.indexOf('\n};',i)+3)+';return TIERS')().standard.label;if(!T)throw 'jmeno uctu nenalezeno';
console.log(JSON.stringify({tier:T,krok:U.journey_walk_on.replace('{tier}',T.toUpperCase())+' →'}));
"""
K = json.loads(subprocess.run(['node', '-e', JS], cwd=REPO, capture_output=True, encoding='utf-8', check=True).stdout)

CSS = r'''
.kon .pozn:not(.pise) .bV{display:none}.kon .pozn{margin-top:26px}.ap .tnb{border:1px solid rgba(255,191,0,.7);color:#FFBF00;font:12px Cinzel,serif;letter-spacing:1.5px;padding:0 14px;min-height:44px}
.rb_ .zamc .tnb{letter-spacing:1px;padding:0 8px;white-space:nowrap}.rb_ .zamc{animation:nab .8s 1.35s both}.rb_ .zamc p{font:17px/1.6 Literata,serif;color:#E6E2D8;margin-bottom:20px;text-wrap:balance}
'''

TELO = r'''<h1>Konec čtení pro Rune Seeker</h1>
<p class="uv">Telefon je živý. Pod čtením je myšlenka ✦ a hned pod ní stejné tlačítko jako u vyšších účtů. Kámen se otočí a na rubu je místo Zrcadla pozvánka. ‹ BACK vrátí na čtení.</p>
<div class="ov"><button id="znovuK">Otočit znovu</button></div>
<div class="telefony" id="p2"></div>
'''

SKRIPT = r'''
var KOL=__KOL__,stareS=obraz,TIER=KOL.tier;
obraz=function(s){
 if(s.misto==='konec')return lista('RUNE READING',1,1)+'<div class="te kon">'+hlava({},64)+'<p class="kw" style="margin:2px 0 14px">'+CESTY[0]+'</p><div class="ct">'+svicka()+'<p class="tx">'+CT[0].join(' ')+'</p></div><p class="ot">✦ '+D.my+'</p><button class="bt" data-c="otoc">TURN THE STONE OVER</button>'+pozn(0)+'<button class="bt ti">DRAW AGAIN</button></div>';
 if(s.misto==='zamek'){var o=zrcadlo({zr:2,tvar:0}),i=o.indexOf('<p class="tx zt"'),j=o.indexOf('</p>',i)+4;if(i<0)throw 'text Zrcadla nenalezen';
  return lista('RUNE READING',1,1)+'<div class="te">'+o.slice(0,i)+'<div class="zamc"><p>This side of the stone opens with '+TIER+'.</p><button class="tnb">'+KOL.krok+'</button></div>'+o.slice(j)+'</div>'}
 return stareS(s)};
var KN=telS('p2','Kámen se otočí (vybráno)','Ťukni na TURN THE STONE OVER.',{misto:'konec'});
function otoc(){KN.na('zamek');if(!KLID)KN.z.querySelector('.te').getAnimations({subtree:true}).forEach(function(q){q.currentTime=0;q.play()})}
KN.z.parentNode.addEventListener('click',function(e){if(e.target.closest('[data-j=zpet]')){if(KN.s.misto==='zamek')KN.na('konec');return}if(e.target.closest('[data-c=otoc]')){e.stopPropagation();otoc()}},true);
document.getElementById('znovuK').onclick=otoc;
window._n={KN:KN};
</script></body></html>'''
SKRIPT = SKRIPT.replace('__KOL__', json.dumps(K, ensure_ascii=False).replace('</', '<\\/'))
z['n']['g']['slozit']('2026-12-30-kolekce-a-konec-cteni.html', HLAVA + CSS + SYM + TELO + STROJ + SKRIPT)
