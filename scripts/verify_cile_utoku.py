# -*- coding: utf-8 -*-
# Míří každý útok z scripts/protipriklady.py na text, který v souboru opravdu je? Rychlá kontrola při commitu (scripts/utils/rychle_kontroly.py).
#
# Proč (CODE-tune 2026-12-30): 6ae377c přepsal řádek v v2/runar-runa-dne.js, na který mířil útok. Poznal to až pre-push po 21 minutách a zastavil
# všem session push. Tohle je ta samá podmínka (podstrc: přesný text právě jednou, regex aspoň jednou) bez spuštění útoku, za zlomek vteřiny.
# Vypíše cílový soubor (zastaví commit toho, kdo ho změnil); chybí-li text i v HEAD cíle, je vada v seznamu útoků, vypíše se i ten.
# Neumí: říct, zda útok svou kontrolu opravdu shodí — to dál pouští pre-push.
#   python -X utf8 scripts/verify_cile_utoku.py
import io, os, re, subprocess, sys
R = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')).replace('\\', '/')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import protipriklady

SEZNAM = 'scripts/protipriklady.py'


def sedi(text, mode, a):
    return text.count(a.replace('\r\n', '\n')) == 1 if mode == 'replace' else bool(re.search(a, text))


def cti(rel):
    try:
        return io.open(R + '/' + rel, encoding='utf-8', newline='').read().replace('\r\n', '\n')
    except OSError:
        return None


def head(rel):
    r = subprocess.run(['git', '-C', R, 'show', 'HEAD:' + rel], capture_output=True)
    return r.stdout.decode('utf-8', 'replace').replace('\r\n', '\n') if r.returncode == 0 else ''


mereno, vady, soubory = 0, 0, {}
for _typ, kontrola, rel, mode, a, _b in protipriklady.PRIPADY:
    if mode not in ('replace', 'regex'):
        continue
    mereno += 1
    if rel not in soubory:
        soubory[rel] = cti(rel)
    if soubory[rel] is not None and sedi(soubory[rel], mode, a):
        continue
    vady += 1
    popis = ': útok na ' + kontrola + ' míří na text, který tu není právě jednou: ' + a.strip()[:90].replace('\n', '⏎') + ' → uprav případ v seznamu útoků'
    print('FAIL  ' + rel + popis)
    if not sedi(head(rel), mode, a):
        print('FAIL  ' + SEZNAM + popis)
if mereno < 300:   # prázdný nebo nenačtený seznam nesmí projít jako v pořádku
    vady += 1
    print('FAIL  ' + SEZNAM + ': přečteno jen ' + str(mereno) + ' útoků s cílem')
if not vady:
    print('OK    cíle útoků: ' + str(mereno) + ' útoků míří na text, který v souboru je')
sys.exit(1 if vady else 0)
