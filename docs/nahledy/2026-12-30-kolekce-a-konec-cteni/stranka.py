# Živý náhled: konec čtení pro Rune Seeker, kámen se otočí a na rubu je pozvánka (owner 2026-12-30: „2. kamen se otoci.“).
#   python -X utf8 docs/nahledy/2026-12-30-kolekce-a-konec-cteni/stranka.py
# Nic se tu nekreslí podruhé: je to jedno zastavení celé cesty (../2026-12-28-prostredi-v4/stranky.py, krok čtení, účet Rune Seeker) na stroji
# z ../2026-12-30-sfery-a-lucerna2/stranka.py. UI v EN. Kolekce s cestami runy tu byla a owner ji zamítl (historie 435da85).
import io, os, re
TADY = os.path.dirname(os.path.abspath(__file__))
VZOR = os.path.join(TADY, '..', '2026-12-30-sfery-a-lucerna2', 'stranka.py')
zdroj = io.open(VZOR, encoding='utf-8').read()
z = {'__file__': VZOR, '__name__': 'vzor'}
exec(compile(zdroj[:zdroj.index("n['g']['slozit'](")], VZOR, 'exec'), z)
CELE = z['html']
HLAVA = re.sub('<title>.*?</title>', '<title>Konec čtení pro Rune Seeker</title>', CELE[:CELE.index('<h1>')])
STROJ = CELE[CELE.index('<script>'):CELE.index('var SF=[')]
TELO = r'''<h1>Konec čtení pro Rune Seeker</h1>
<p class="uv">Telefon je živý. Pod čtením je myšlenka ✦ a hned pod ní stejné tlačítko jako u vyšších účtů. Kámen se otočí a na rubu je místo Zrcadla pozvánka. ‹ BACK vrátí na čtení.</p>
<div class="ov"><button id="znovuK">Otočit znovu</button></div>
<div class="telefony" id="p2"></div>
'''
SKRIPT = r'''var KN=telS('p2','Kámen se otočí (vybráno)','Ťukni na LOOK INTO THE MIRROR.',{cesta:1,krok:'cteni',sf:0,ucet:0});
document.getElementById('znovuK').onclick=function(){KN.s.krok='zrcadlo';KN.kresli(false)};
window._n={KN:KN};
</script></body></html>'''
z['n']['g']['slozit']('2026-12-30-kolekce-a-konec-cteni.html', HLAVA + TELO + STROJ + SKRIPT)
