# -*- coding: utf-8 -*-
# verify_lane.py — smoke ㊡ (CODE-read 2026-12-20, DECISIONS 2026-12-20 (5)): mapa vlastníků souborů a soubory stavu lane.
# Padá: cesta v scripts/utils/lane_mapa.json neexistuje nebo je tam dvakrát, neznámá lane, soubor docs/stav/<lane>.md bez povinného
# oddílu, přes strop, s cizí předponou otázky, s číslem otázky dvakrát nebo nad „Posledním číslem“. Žluté (nepadá): lane commitovala
# a soubor stavu nemá, nebo je stav starší než její poslední commit. Logika i samotest: scripts/utils/lane.py.
#   python -X utf8 scripts/verify_lane.py
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'utils'))
import lane

lane.samotest()
sys.exit(lane.main(['--kontrola']))
