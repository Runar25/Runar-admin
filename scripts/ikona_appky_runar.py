# -*- coding: utf-8 -*-
# ikona_appky_runar.py — ikony appky (v2/icons) z jednoho zdroje: Rúnar s kamenem (v2/assets/runar-app-icon.svg, uvnitř PNG 1254 px).
#
# Proč: owner 2026-12-24 *„chci zmenit ikonu R na obrzek runara co tam byl predtim.“* Od 2026-12-05 do té doby byla ikonou modrá runa
# ᚱ v kameni (scripts/ikona_appky_modra.py); předtím od 2026-05-24 tahle kresba.
# Výstup (GENEROVANÉ — needitovat ručně): favicon-96x96.png, favicon.ico (16/32/48), apple-touch-icon.png (180, nepatrný výřez: iPhone zaoblí
# rohy sám a u celé kresby pod nimi prosvítaly černé rohy),
# runar-ikona-192.png a -512.png (purpose any = celá kresba), 192 a 336 …-maskable.png (Android ořízne do tvaru).
# ⚠️ Nová kresba = NOVÁ jména souborů (a v2/manifest.json, v2/sw.js): Chrome u nainstalované appky změnu pod stejnou adresou nepozná.
# 2026-12-24 šla ikona pod starými jmény a owner dál viděl modré ᚱ. web-app-manifest-512x512.png zůstává jen pro web (logo v JSON-LD).
# Maskovatelná verze = výřez uvnitř zaobleného čtverce, bez černých rohů a bez dokreslovaného okraje: obličej i kámen leží v bezpečné
# zóně (kruh 80 % šířky), takže je neořízne žádný tvar. Zmenšit kresbu na 72 % jako u modré runy netřeba, obličej by byl drobný.
#   python -X utf8 scripts/ikona_appky_runar.py [cílová složka]
import base64, io, os, re, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZDROJ = os.path.join(ROOT, 'v2', 'assets', 'runar-app-icon.svg')
CIL = os.path.join(ROOT, 'v2', 'icons')
IPHONE = 0.035   # iPhone zakryje dalších ~6,6 % v rozích sám
ROHY = 0.07   # o kolik dovnitř, aby ve výřezu nezbyly černé rohy (zaoblení kresby ~18 % strany)


def zdroj():
    m = re.search(r'data:image/png;base64,([A-Za-z0-9+/=\s]+)', open(ZDROJ, encoding='utf-8').read())
    im = Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')
    podklad = Image.new('RGBA', im.size, (0, 0, 0, 255))
    podklad.alpha_composite(im)
    return podklad.convert('RGB')


def main(cil=CIL):
    cela = zdroj()
    n = cela.size[0]
    vyrez = lambda podil: cela.crop((int(n * podil), int(n * podil), n - int(n * podil), n - int(n * podil)))
    vnitrek = vyrez(ROHY)
    uloz = lambda im, v, jm: im.resize((v, v), Image.LANCZOS).save(os.path.join(cil, jm), optimize=True)
    uloz(cela, 96, 'favicon-96x96.png')
    uloz(vyrez(IPHONE), 180, 'apple-touch-icon.png')
    for v in (192, 512):
        uloz(cela, v, 'runar-ikona-%d.png' % v)
    for v in (192, 336):   # větší ne: Android by ji vzal i na start, kde má být zlaté ᚱ (ikona_startu.py, 2026-12-30)
        uloz(vnitrek, v, 'runar-ikona-%d-maskable.png' % v)
    cela.resize((48, 48), Image.LANCZOS).save(os.path.join(cil, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
    print('ikony appky (Rúnar) →', cil, '· zdroj', cela.size)


if __name__ == '__main__':
    main(*sys.argv[1:2])
