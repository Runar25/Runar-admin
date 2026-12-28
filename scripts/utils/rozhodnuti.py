# -*- coding: utf-8 -*-
# rozhodnuti.py — RUNAR_DECISIONS.md drží jen poslední dny; starší záznamy bydlí v docs/archive/RUNAR_DECISIONS-RRRR-MM.md (CODE-tune 2026-12-16).  doc-links:ok 2026-12-16 záměrně: vzor jména archivu, ne soubor
#
# Proč: owner 2026-12-15: „decision přece nemůže mít 15 000!!“ — soubor měl 844 záznamů a 14 892 řádků; platné se z něj nedalo vyčíst
# a session ho nečetly. Co platí, říkají od přestavby karty kostry (kostra/KOSTRA.md); DECISIONS je doklad, proč. Archiv má stejný tvar
# jako archiv měření (docs/archive/RUNAR_EVAL_LOG-*.md) a hledá v něm uz_vime.js; čísla záznamů se nemění, odkazy „DECISIONS 2026-10-21 (4)“
# tedy dál najdou svůj záznam (uz_vime, grep v docs/archive).
# Pořadí: archiv se plní ve stejném pořadí, v jakém záznamy stály; spojení „archiv po měsících + RUNAR_DECISIONS.md“ dá přesně původní
# soubor (bez hlavičky). Záznam s datem mimo pořadí (červen 2026) zůstane v souboru měsíce, ve kterém stál — jinak by se pořadí pohnulo.
#
#   python -X utf8 scripts/utils/rozhodnuti.py --archivuj [--dni 7]   přesune záznamy starší než N dní (zápis přes commit_vlastni)
#   python -X utf8 scripts/utils/rozhodnuti.py --test                  dočasný soubor: přesun a zpětné spojení dají původní text
import datetime, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HLAVNI = 'RUNAR_DECISIONS.md'
ARCHIV = 'docs/archive'
JMENO = re.compile(r'^RUNAR_DECISIONS-(\d{4}-\d{2})\.md$')
ZAZNAM = re.compile(r'^## (\d{4})-(\d{2})-(\d{2})\b')
OKNO_DNI = 7
# 250 řádků (verify_doc_length.js) a 7 dní se v rušném týdnu vylučují: 2026-12-28 měl soubor 248 řádků, nic staršího 7 dní, a nové
# rozhodnutí nemělo kam. Nevejde-li se 7 dní do CIL_RADKU, přesune se i mladší, nejmíň zůstane včerejšek a dnešek.
CIL_RADKU = 210
HLAVA_ARCHIVU = ('# RUNAR_DECISIONS — archiv {mesic}\n'
                 '# Záznamy přesunuté z RUNAR_DECISIONS.md (scripts/utils/rozhodnuti.py). Neměnit — oprava = nový záznam v RUNAR_DECISIONS.md.\n'
                 '# Co platí dnes, říká kostra (kostra/KOSTRA.md); tady je jen doklad, proč.\n\n')


def rozdel(text):
    """(hlavička, [(datum, blok)]) — blok začíná řádkem „## RRRR-MM-DD“ a končí před dalším takovým."""  # doc-links:ok 2026-12-16 záměrně: vzor jména archivu, ne soubor
    radky = text.split('\n')
    i = next((k for k, r in enumerate(radky) if ZAZNAM.match(r)), len(radky))
    hlava = '\n'.join(radky[:i])
    bloky, akt, dat = [], [], None
    for r in radky[i:]:
        m = ZAZNAM.match(r)
        if m:
            if akt:
                bloky.append((dat, '\n'.join(akt)))
            akt, dat = [r], datetime.date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        else:
            akt.append(r)
    if akt:
        bloky.append((dat, '\n'.join(akt)))
    return hlava, bloky


def archivuj(text, archivy, dnes, dni=OKNO_DNI):
    """Vrátí (nový hlavní text, {měsíc: nový text archivu}). archivy = {měsíc: dosavadní text}. Přesouvá jen souvislý začátek."""
    hlava, bloky = rozdel(text)
    hranice = dnes - datetime.timedelta(days=dni)
    n = 0
    while n < len(bloky) and bloky[n][0] < hranice:
        n += 1
    if not n:
        return text, {}
    nove = dict(archivy)
    zmenene = {}
    mesic = None
    for dat, blok in bloky[:n]:
        m = dat.strftime('%Y-%m')
        mesic = m if (mesic is None or m > mesic) else mesic   # mimo pořadí zůstane v měsíci, ve kterém stál
        zaklad = nove.get(mesic) or HLAVA_ARCHIVU.format(mesic=mesic)
        if not zaklad.endswith('\n'):
            zaklad += '\n'
        nove[mesic] = zaklad + blok.rstrip('\n') + '\n\n'
        zmenene[mesic] = nove[mesic]
    zbytek = '\n'.join(b for _, b in bloky[n:])
    return hlava.rstrip('\n') + '\n\n' + zbytek, zmenene


def archivuj_do_stropu(text, archivy, dnes, dni=OKNO_DNI, cil=CIL_RADKU):
    while True:
        novy, zmenene = archivuj(text, archivy, dnes, dni)
        if novy.count('\n') <= cil or dni <= 1: return novy, zmenene, dni
        dni -= 1


def text_vse(root=ROOT):
    """Celá historie: archiv po měsících (bez hlaviček) + hlavní soubor. Jediné místo, kde se skládá."""
    d = os.path.join(root, ARCHIV)
    kusy = []
    for f in sorted(x for x in (os.listdir(d) if os.path.isdir(d) else []) if JMENO.match(x)):
        kusy.append(rozdel(io.open(os.path.join(d, f), encoding='utf-8').read())[1])
    out = []
    for bl in kusy:
        out.extend(b for _, b in bl)
    out.append(io.open(os.path.join(root, HLAVNI), encoding='utf-8').read())
    return '\n'.join(out)


def _test():
    import random
    hlava = '# RUNAR_DECISIONS.md\n# hlavička\n\n---\n'
    data = ['2026-06-07', '2026-06-12', '2026-06-01', '2026-07-03', '2026-07-03', '2026-08-01', '2026-12-10', '2026-12-15']
    bloky = ['## %s (%d) — z%d\n\n- **Co:** x%d\n\n---' % (d, i, i, i) for i, d in enumerate(data)]
    text = hlava + '\n' + '\n'.join(bloky) + '\n'
    novy, arch = archivuj(text, {}, datetime.date(2026, 12, 16), 7)
    ok = []
    ok.append(sorted(arch) == ['2026-06', '2026-07', '2026-08'])
    ok.append('(6)' in novy and '(7)' in novy and '(5)' not in novy)
    ok.append('2026-06-01' in arch['2026-06'])                       # mimo pořadí zůstal v červnu
    puvodni = [b.split('\n')[0] for b in bloky]
    spojeno = [l for t in [arch[m] for m in sorted(arch)] + [novy] for l in t.split('\n') if ZAZNAM.match(l)]
    ok.append(spojeno == puvodni)                                     # pořadí záznamů beze změny
    novy2, arch2 = archivuj(novy, arch, datetime.date(2026, 12, 16), 7)
    ok.append(novy2 == novy and arch2 == {})                          # druhé spuštění nic nemění
    n3, a3, d3 = archivuj_do_stropu(novy, arch, datetime.date(2026, 12, 16), 7, 9)   # nevejde se → jde i záznam mladší 7 dní
    ok.append(d3 < 7 and '(7)' in n3 and '(6)' not in n3 and '(6)' in a3.get('2026-12', ''))
    ok.append(archivuj_do_stropu(novy, arch, datetime.date(2026, 12, 16), 7, 999)[2] == 7)   # vejde se → 7 dní platí
    print(('OK    ' if all(ok) else 'FAIL  ') + 'samotest archivace rozhodnutí: ' + ''.join('✓' if x else '✗' for x in ok))
    return all(ok)


if __name__ == '__main__':
    if '--test' in sys.argv:
        sys.exit(0 if _test() else 1)
    if '--archivuj' in sys.argv:
        dni = int(sys.argv[sys.argv.index('--dni') + 1]) if '--dni' in sys.argv else OKNO_DNI
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import commit_vlastni as cv
        lane = os.environ.get('RUNAR_LANE', 'CODE-tune')
        text = cv.cti(HLAVNI)
        d = os.path.join(ROOT, ARCHIV)
        archivy = {JMENO.match(f).group(1): io.open(os.path.join(d, f), encoding='utf-8').read()
                   for f in os.listdir(d) if JMENO.match(f)}
        novy, zmenene, dni = archivuj_do_stropu(text, archivy, datetime.date.today(), dni)
        if not zmenene:
            print('nic k přesunu (všechny záznamy jsou mladší než %d dní)' % dni)
            sys.exit(0)
        for m, t in zmenene.items():
            p = os.path.join(ARCHIV, 'RUNAR_DECISIONS-%s.md' % m).replace('\\', '/')
            # Přes commit_vlastni, ať jde do téhož commitu jako zkrácený hlavní soubor: 2026-12-28 odešel bez archivu a záznamy v gitu chyběly.
            if os.path.isfile(os.path.join(ROOT, p)): cv.zapis(p, t, lane)
            else:
                io.open(os.path.join(ROOT, p), 'w', encoding='utf-8', newline='\n').write(t); cv.pridej(p, lane)
        cv.zapis(HLAVNI, novy, lane)
        print('přesunuto do archivu: ' + ', '.join(sorted(zmenene)) + ' · RUNAR_DECISIONS.md má %d řádků a drží %d dní' % (novy.count('\n'), dni))
        print('teď: python -X utf8 scripts/utils/commit_vlastni.py commit %s <zprava.txt> (vezme archiv i RUNAR_DECISIONS.md)' % lane)
