# -*- coding: utf-8 -*-
# _mene_textu.py — jeden vypínač pro „týden s méně textem“ (CODE-tune 2026-12-25).
#
# Proč: k jedné ownerově zprávě přidávaly hooky 18 200 znaků a 63 ze 100 zpráv kontrola vrátila, až když je owner viděl (měření a návrh:
# docs/eval/2026-12-19-kontrola-systemu/naprava.md, krok 1). Owner 2026-12-25: „ano, vypni to na týden, šest vět až potom“.
#
# Stav je v mene-textu.json vedle tohohle souboru: "zapnuto": true = méně textu, false = všechno jako do 2026-12-24. Nic jiného se měnit nemusí.
# Čtou ho čtyři hooky: runar-oznameni.py, runar-context.py, runar-zprava-check.py a scripts/utils/pravidla_pri_dotyku.py.
# Hlídače API, pastí, sdílených souborů a commitů vypínač nečtou — platí pořád.
# RUNAR_MENE_TEXTU=0/1 v prostředí má přednost (zkoušky obou stavů ve verify_hooky_claude.py). Nečitelný soubor = všechno jako dřív.
import datetime, io, json, os

SOUBOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mene-textu.json')


def _data():
    try:
        return json.load(io.open(SOUBOR, encoding='utf-8'))
    except Exception:
        return {}


def mene_textu():
    e = os.environ.get('RUNAR_MENE_TEXTU')
    if e in ('0', '1'):
        return e == '1'
    return _data().get('zapnuto') is True


def po_terminu(dnes=None):
    """Řádek do karty CODE-tune a CODE-v4, když týden skončil a nikdo nerozhodl. Sám se nic nepřepne: co se vrátí, vrací se po jednom."""
    d = _data()
    dnes = dnes or datetime.date.today().isoformat()
    if not mene_textu() or not d.get('do') or dnes < d['do']:
        return ''
    return ('TYDEN S MENE TEXTEM SKONCIL ' + d['do'] + ': zmer `python -X utf8 docs/eval/2026-12-19-kontrola-systemu/mereni_napravy.py '
            + str(d.get('od')) + '`, vysledek a dalsi krok predloz ownerovi (hooks/claude/mene-textu.json).')
