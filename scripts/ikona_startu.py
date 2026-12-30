# -*- coding: utf-8 -*-
# ikona_startu.py — obrázek, který Android ukáže při startu nainstalované appky: zlaté ᚱ (značka appky) na pozadí startu.
#
# Proč: owner 2026-12-30 „pri nacitani apky se objevi jeste zmensena ikona runara. to uz bych tam radeji videl zlate runarovo R nez spatnou
# ikonu.“ Start kreslí Android z manifestu dřív, než se appka načte; její kód to neovlivní. Ikona na ploše zůstává Rúnar (ikona_appky_runar.py).
# Jak to Chrome rozliší (Chromium, čteno 2026-12-30: shortcut_info.cc UpdateBestSplashIcon, installable_icon_fetcher.cc, manifest_icon_selector.cc):
# z „maskable“ obrázků bere na plochu ten nejblíž nad 83 dp (166–332 px podle displeje), na start nejblíž nad 192 dp (384–768 px).
# Proto Rúnar 192 a 336 px a značka 512 px. Přidat Rúnara nad 336 px nebo značku pod 512 px = na startu zase zmenšený Rúnar.
# Hlídá verify_sw_shell.js. Android 12+ z obrázku ukáže jen vnitřní kruh přes 2/3 šířky: značka se do něj vejde a barva pozadí je táž
# jako background_color v manifestu, takže kruh není vidět.
#   python -X utf8 scripts/ikona_startu.py [cílová složka]
import json, os, re, sys
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIL = os.path.join(ROOT, 'v2', 'icons')
V, S = 512, 4            # velikost a převzorkování
VYSKA = 0.40             # výška značky ku straně obrázku
ZLATA = '#FFBF00'


def znacka():
    # tvar jen z v2/runar-znacka.js (jediná kresba značky)
    s = open(os.path.join(ROOT, 'v2', 'runar-znacka.js'), encoding='utf-8').read()
    orez = re.search(r"orez:\s*'([^']+)'", s).group(1)
    tahy = [(d, float(w)) for d, w in re.findall(r"\['(M[^']+)',\s*([\d.]+)\]", s)]
    assert len(tahy) == 2, 'značka má jiný počet tahů'
    return orez, tahy


def body(d):
    x = y = 0.0
    ven = []
    for p, cisla in re.findall(r'([MLHVZ])([^MLHVZ]*)', d):
        c = [float(n) for n in re.findall(r'-?[\d.]+', cisla)]
        if p in 'ML':
            x, y = c
        elif p == 'H':
            x = c[0]
        elif p == 'V':
            y = c[0]
        else:
            continue
        ven.append((x, y))
    return ven


def tah(kr, b, sirka, k, posun):
    # lomená čára s ostrými rohy (miter), jako stroke-linejoin v SVG
    leva, prava = [], []
    n = len(b)
    smer = []
    for (x0, y0), (x1, y1) in zip(b, b[1:]):
        dl = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5
        smer.append((-(y1 - y0) / dl, (x1 - x0) / dl))
    for i in range(n):
        if i in (0, n - 1):
            nx, ny = smer[0 if i == 0 else -1]
        else:
            (ax, ay), (bx, by) = smer[i - 1], smer[i]
            j = 1 + ax * bx + ay * by
            nx, ny = (ax + bx) / j, (ay + by) / j
        x, y = b[i]
        leva.append((x + nx * sirka / 2, y + ny * sirka / 2))
        prava.append((x - nx * sirka / 2, y - ny * sirka / 2))
    kr.polygon([((x * k) + posun[0], (y * k) + posun[1]) for x, y in leva + prava[::-1]], fill=255)


def main(cil=CIL):
    pozadi = json.load(open(os.path.join(ROOT, 'v2', 'manifest.json'), encoding='utf-8'))['background_color']
    orez, tahy = znacka()
    n = V * S
    k = n * VYSKA / 100
    posun = ((n - 58.6 * k) / 2, (n - 100 * k) / 2)
    kresba, maska = Image.new('L', (n, n), 0), Image.new('L', (n, n), 0)
    for d, w in tahy:
        tah(ImageDraw.Draw(kresba), body(d), w, k, posun)
    ImageDraw.Draw(maska).polygon([(x * k + posun[0], y * k + posun[1]) for x, y in body(orez)], fill=255)
    prazdno = Image.new('L', (n, n), 0)
    prazdno.paste(kresba, (0, 0), maska)
    im = Image.new('RGB', (n, n), pozadi)
    im.paste(Image.new('RGB', (n, n), ZLATA), (0, 0), prazdno)
    ven = os.path.join(cil, 'runar-start-%d-maskable.png' % V)
    im.resize((V, V), Image.LANCZOS).save(ven, optimize=True)
    print('obrázek startu (zlaté ᚱ) →', ven)


if __name__ == '__main__':
    main(*sys.argv[1:2])
