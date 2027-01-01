# -*- coding: utf-8 -*-
# pady.py — co v konverzacích spadlo nebo se nedokončilo: úlohy na pozadí a příkazy, které zastavil hook nebo strop času. Jen čte a vypíše.
#
# Proč (CODE-tune 2027-01-01, owner „projdi ty ukoly ktere ti spadly, nedokoncili se nebo meli jiny problem … jak to? co zmenit? dodelat?“):
# každý pád se řešil jednotlivě a nikdo neviděl, že se opakuje. Z výpisu za tři dny vyšlo, že pět z 16 „spadlých“ nahrání nahrálo a že jeden
# hook zastavil 38 příkazů, z toho 15 neprávem. Pouští se v týdenním úklidu (RUNAR_UDRZBA.md „Týdenní úklid“).
# Neumí říct, proč úloha spadla: to stojí v jejím výpisu. Texty zpráv netiskne, jen popisy úloh a první slova chyby.
#   python -X utf8 scripts/utils/pady.py [dní = 7]
import collections, glob, json, os, re, sys, time

DNI = float(sys.argv[1]) if len(sys.argv) > 1 else 7
SLOZKA = os.path.expanduser('~/.claude/projects/C--Users-zkuku').replace('\\', '/')
od = time.strftime('%Y-%m-%dT%H:%M', time.gmtime(time.time() - DNI * 86400))


def text(c):
    return c if isinstance(c, str) else '\n'.join(x.get('text', '') for x in c or [] if isinstance(x, dict))


ulohy, hooky, strop, celkem = {}, collections.Counter(), 0, collections.Counter()
soubory = [f for f in glob.glob(SLOZKA + '/*.jsonl') if os.path.getmtime(f) > time.time() - DNI * 86400]
for f in soubory:
    lane = '?'
    for radek in open(f, encoding='utf-8', errors='replace'):
        m = re.search(r'MOJE LANE: (CODE-\w+)', radek) if lane == '?' else None
        if m: lane = m.group(1)
        if 'task-notification' not in radek and 'tool_result' not in radek: continue
        try: z = json.loads(radek)
        except ValueError: continue
        ts = z.get('timestamp') or ''
        if ts < od: continue
        obsah = (z.get('message') or {}).get('content') if isinstance(z.get('message'), dict) else None
        # oznámení stojí podle okolností ve zprávě, v příloze i ve frontě → hledá se v celém záznamu, ne jen v textu zprávy
        for n in re.findall(r'<task-notification>.*?</task-notification>', json.dumps(z, ensure_ascii=False), re.S):
            i, s, u = (re.search('<%s>(.*?)</%s>' % (t, t), n, re.S) for t in ('task-id', 'status', 'summary'))
            if not (i and s): continue
            if i.group(1) not in ulohy: celkem[s.group(1)] += 1
            ulohy[i.group(1)] = (ts, lane, s.group(1), (u.group(1) if u else '')[:130].replace('\\n', ' ').replace('\\"', '"'))
        for c in obsah if isinstance(obsah, list) else []:
            if c.get('type') != 'tool_result': continue
            t = text(c.get('content'))[:600]
            if c.get('is_error') and 'hook error' in t:
                h = re.search(r'⛔\s*([^\n]{5,70})', t)
                hooky[(h.group(1) if h else t[:70]).strip()] += 1
            elif 'did not complete within its' in t: strop += 1

spadle = sorted(v for v in ulohy.values() if v[2] != 'completed')
print('Za %g dní, %d konverzací: úloh na pozadí %d, nedoběhlo v pořádku %d' % (DNI, len(soubory), len(ulohy), len(spadle)))
for v in spadle: print('  ' + v[0][5:16].replace('T', ' '), *v[1:], sep=' · ')
print('Příkazy přes strop času: %d' % strop)
print('Zastavil hook: %d' % sum(hooky.values()))
for k, n in hooky.most_common(12): print('  %d× %s' % (n, k))
print('Dál: u úlohy přečti konec jejího výpisu. Podruhé stejná příčina = oprav nástroj nebo hook, ne jen ten jeden případ (§30).')
