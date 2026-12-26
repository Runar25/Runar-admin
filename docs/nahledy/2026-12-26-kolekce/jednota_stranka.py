# Návrh W-15: BACK stále vidět a jednotný vzhled celé appky. Stránka z dvojic fotek „dnes“ / „po úpravě“.
# Fotky jsou skutečná appka z git HEAD (2026-12-26, c1a54d6), „po“ = tatáž obrazovka s po.css. Použití: python -X utf8 jednota_stranka.py <složka s fotkami>
import base64, io, os, sys
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__))
F = sys.argv[1]
OUT = os.path.join(S, '..', '2026-12-26-jednotny-vzhled.html')


def obr(n, popis):
    im = Image.open(os.path.join(F, n + '.png')).convert('RGB')
    b = io.BytesIO()
    im.save(b, 'WEBP', quality=80, method=6)
    return '<img alt="%s" width="%d" height="%d" src="data:image/webp;base64,%s">' % (popis, im.width, im.height, base64.b64encode(b.getvalue()).decode())


def par(n, jm, rozm='en_390x844', tr=''):
    return ('<figure class="par %s"><figcaption>%s</figcaption><div><span>Dnes</span>%s</div><div><span class="po">Po úpravě</span>%s</div></figure>'
            % (tr, jm, obr('%s_%s_dnes' % (n, rozm), jm + ', dnes'), obr('%s_%s_po' % (n, rozm), jm + ', po úpravě')))


def jen(n, jm, rozm, tr=''):
    return '<figure class="jen %s"><figcaption>%s</figcaption><div>%s</div></figure>' % (tr, jm, obr('%s_%s_po' % (n, rozm), jm))


CASTI = [
    ('1. ‹ BACK vlevo vedle názvu', 'Řádek s názvem drží nahoře i po sjetí dolů, takže ‹ BACK je vidět pořád. Dnes je při tahu až pod runami, u čtení není a v deníku odjede s textem.',
     par('tah', 'Tah runy') + par('kompas', 'Čtení po sjetí dolů') + par('denikVyklad', 'Záznam v deníku')),
    ('2. Runa jako hlavní věc: velký kámen, pod ním jméno', 'Schválený vzhled z Runes Collection. Dnes je v Life Rune jméno nad malým kamenem a v Rune of the Day pod ním.',
     par('lrCeka', 'Life Rune') + par('denText', 'Rune of the Day')),
    ('3. Malý kámen vedle jména má jednu velikost', 'Čtení má dnes 27 bodů, deník 26, Life Rune je navíc ztlumená. Drobná runa uvnitř tlačítek měří 6 × 10 bodů a nejde poznat, proto zmizí.',
     par('cteni', 'Čtení') + par('denikRuna', 'Záznam v deníku')),
    ('4. Jedna mřížka run', 'Pět v řadě, bez rámečků, všude stejná. Rune of the Day se táhne na celé obrazovce s ‹ BACK, ne v okně.',
     par('denMrizka', 'Tah Rune of the Day') + par('denikVyber', 'Výběr v deníku')),
    ('5. Tlačítka: hlavní plné, vedlejší obrys', 'Life Rune má dnes dvě plná tlačítka s nejmenším písmem v appce.',
     par('lrDatum', 'Life Rune před zadáním data')),
    ('6. „?“ do řádku nahoře', 'Dnes leží přes runy a volby. Bude na místě, kde je u textů Aa; obojí naráz nikdy není.',
     par('formular', 'Před čtením')),
    ('7. Křížek v okně zůstává vidět', 'V delším okně dnes odjede nahoru s textem.', par('ucty', 'Walk with Rúnar po sjetí dolů')),
    ('8. Nápověda a Privacy Policy', 'Stejný ‹ BACK a stejný text ke čtení jako ve čtení. Dnes je modrý a tlačítko má jiný tvar.', par('pomoc', 'Guide & FAQ')),
    ('9. Islandsky na úzkém telefonu a na počítači', 'Význam pod jménem je bez závorek, aby se dlouhá slova nelámala uprostřed. Na počítači stojí ‹ BACK hned u názvu.',
     jen('tah', 'Tah runy, islandsky', 'is_360x640') + jen('lrText', 'Life Rune, islandsky', 'is_360x640') + jen('cteni', 'Čtení na počítači', 'en_1280x800', 'pc')),
]
HTML = '''<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BACK a jednotný vzhled</title><style>
*{box-sizing:border-box;margin:0;padding:0}body{background:#05070b;color:#dfe6ee;font:16px/1.55 system-ui,sans-serif;padding:20px 20px 60px}
h1{font-size:21px;font-weight:600;margin:0 0 6px}h2{font-size:17px;font-weight:600;margin:42px 0 4px}p{margin:0 0 14px;color:#b7c5d3;max-width:58em}
.rada{display:flex;flex-wrap:wrap;gap:26px 40px}figure{max-width:100%}figcaption{font-size:14.5px;font-weight:600;margin-bottom:6px}
.par{display:grid;grid-template-columns:repeat(2,minmax(0,300px));gap:0 12px}.par figcaption{grid-column:1/3}
.par span{display:block;font-size:13.5px;color:#9db0c3;margin-bottom:4px}.par .po{color:#FFBF00}
img{display:block;width:100%;height:auto;outline:1px solid #2a3650}.jen{width:300px}.jen.pc{width:min(720px,100%)}
</style></head><body><h1>‹ BACK a jednotný vzhled celé appky</h1>
<p>Vlevo skutečná appka dnes, vpravo tatáž obrazovka po úpravě. Texty čtení jsou jen ukázka. Velikost textu ke čtení, obě písma a zlatá barva run jsou v appce stejné už dnes, výjimkou je jen nápověda (bod 8).</p>''' + \
    ''.join('<h2>%s</h2><p>%s</p><div class="rada">%s</div>' % c for c in CASTI) + '</body></html>'
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(HTML)
print(round(len(HTML) / 1024), 'kB')
