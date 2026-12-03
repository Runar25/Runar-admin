# -*- coding: utf-8 -*-
# commit-msg: zpráva commitu nesmí být doslova první řádek některého z posledních 30 commitů.
#
# Proč (CODE-tune 2026-12-03, 2× týž den: a465748 nese zprávu b4a606e, f932b91 zprávu 77eeb0e): zpráva se píše do souboru
# (`scripts/_msg_tune.txt`) a commit ji bere přes -F. Když hook zablokuje celý složený příkaz („printf … > zpráva; git commit …“),
# soubor se nepřepíše a opakovaný commit odejde se zprávou minulého commitu — git log pak lže o tom, co commit nese.
# Výjimka vědomě: RUNAR_ZPRAVA_OPAKUJ="<proč>" (zapíše se do .git/runar-zprava-opakuj.log).
#   python -X utf8 hooks/commit-msg.py <soubor-se-zprávou>      (volá git)
#   python -X utf8 hooks/commit-msg.py --test
import os, subprocess, sys, tempfile


def prvni_radek(text):
    for l in text.splitlines():
        l = l.strip()
        if l and not l.startswith('#'):
            return l
    return ''


def posledni(n=30):
    r = subprocess.run(['git', 'log', '-%d' % n, '--format=%s'], capture_output=True, text=True, encoding='utf-8')
    return [l.strip() for l in r.stdout.splitlines() if l.strip()] if r.returncode == 0 else []


def kontrola(zprava, minule):
    p = prvni_radek(zprava)
    return p if p and p in minule else ''


def main(cesta):
    try:
        zprava = open(cesta, encoding='utf-8', errors='replace').read()
    except Exception:
        return 0
    stejna = kontrola(zprava, posledni())
    if not stejna:
        return 0
    duvod = os.environ.get('RUNAR_ZPRAVA_OPAKUJ', '').strip()
    if duvod:
        try:
            g = subprocess.run(['git', 'rev-parse', '--git-dir'], capture_output=True, text=True).stdout.strip()
            open(os.path.join(g, 'runar-zprava-opakuj.log'), 'a', encoding='utf-8').write(stejna[:80] + ' | ' + duvod + '\n')
        except Exception:
            pass
        return 0
    print('[hook] commit-msg: zpráva „' + stejna[:90] + '“ je doslova zpráva některého z posledních 30 commitů —')
    print('       nejspíš se nepřepsal soubor se zprávou (zablokovaný příkaz). Napiš zprávu znovu (nástrojem Write), pak commit.')
    print('       Vědomě stejná: RUNAR_ZPRAVA_OPAKUJ="<proč>" git commit …')
    return 1


def samotest():
    minule = ['[tune] A', '[docsync] B']
    P = [('stejná jako minulá', '[tune] A\n\nCo-Authored-By: x', True), ('nová', '[tune] C\n\ntělo', False),
         ('komentáře a prázdné řádky před zprávou', '\n# komentář\n[docsync] B\n', True), ('prázdná', '\n# jen komentář\n', False)]
    zle = 0
    for jm, z, ma in P:
        ok = bool(kontrola(z, minule)) == ma
        zle += not ok
        print(('OK    ' if ok else 'FAIL  ') + jm)
    print(('FAIL  commit-msg: %d z %d' % (zle, len(P))) if zle else 'OK    commit-msg: %d stavů' % len(P))
    return 1 if zle else 0


if __name__ == '__main__':
    if '--test' in sys.argv:
        sys.exit(samotest())
    sys.exit(main(sys.argv[1]) if len(sys.argv) > 1 else 0)
