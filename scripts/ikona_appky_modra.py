# -*- coding: utf-8 -*-
# ⚠️ Od 2026-12-24 je ikonou appky zase Rúnar (scripts/ikona_appky_runar.py); spuštění tohohle skriptu by ji přepsalo.
# ikona_appky_modra.py — ikony appky (v2/icons) z modré runy ᚱ v kameni (v2/assets/runar-icon-blue-rune.jpg).
#
# Proč: owner 2026-11-02 *„nové ikony pro Rúnara. ulož je. modrou použijeme pro appku.“* (DECISIONS 2026-11-02 (10)); 2026-11-03 si je
# prohlížel na ploše telefonu přes zkušební stránky therunekeeper.com/icon-test/ (scripts/web_test_ikon.py); 2026-12-05 na otázku
# „Mám modrou runu převést na ikonu appky a nasadit ji?“ *„2. ano“*. Výřez a maskovatelnou verzi bere z web_test_ikon.py (vyrez,
# maskovatelna) — táž kresba, kterou owner viděl na telefonu, žádná druhá kopie postupu.
# Výstup (GENEROVANÉ — needitovat ručně): favicon-96x96.png, favicon.ico (16/32/48), apple-touch-icon.png (180, iPhone zaoblí rohy sám),
# web-app-manifest-192x192.png a -512x512.png (purpose any), web-app-manifest-512x512-maskable.png a -192x192-maskable.png (Android
# ořízne do tvaru — runa zmenšená doprostřed, okraj doplněný zrcadlením). Manifest a precache v sw.js na ně ukazují.
#   python -X utf8 scripts/ikona_appky_modra.py
import os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from web_test_ikon import vyrez, maskovatelna

ZDROJ = os.path.join(ROOT, 'v2', 'assets', 'runar-icon-blue-rune.jpg')
CIL = os.path.join(ROOT, 'v2', 'icons')

def main():
    ctverec = vyrez(Image.open(ZDROJ), 'uvnitr')
    vel = lambda n: ctverec.resize((n, n), Image.LANCZOS)
    vel(96).save(os.path.join(CIL, 'favicon-96x96.png'), optimize=True)
    vel(180).save(os.path.join(CIL, 'apple-touch-icon.png'), optimize=True)
    vel(192).save(os.path.join(CIL, 'web-app-manifest-192x192.png'), optimize=True)
    vel(512).save(os.path.join(CIL, 'web-app-manifest-512x512.png'), optimize=True)
    maska = maskovatelna(ctverec, 512)
    maska.save(os.path.join(CIL, 'web-app-manifest-512x512-maskable.png'), optimize=True)
    maska.resize((192, 192), Image.LANCZOS).save(os.path.join(CIL, 'web-app-manifest-192x192-maskable.png'), optimize=True)
    vel(48).save(os.path.join(CIL, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
    print('ikony appky z modré runy →', os.path.relpath(CIL, ROOT), '· výřez', ctverec.size)

if __name__ == '__main__':
    main()
