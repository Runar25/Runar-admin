# -*- coding: utf-8 -*-
# pamet_ctenost.py — ČTE NĚKDO PRAVIDLA V PAMĚTI? (CODE-tune 2026-12-03; owner: „proč mají pravidla 52 a jsou k něčemu. čte je někdo?“)
# Projde přepisy všech session v tomhle projektu od zadaného data a u každé feedback paměti spočítá, kolikrát se dostala do kontextu:
#   read  = session soubor sama otevřela (Read na memory/<jméno>.md, v repu i přes junction ~/.claude/...)
#   hook  = hook ji vypsal („── paměť <jméno>“ v pravidlech při dotyku)
# Index MEMORY.md (jen jednořádkové popisy) dostane každá session na začátku — ten se nepočítá, nese jen název, ne pravidlo.
# Výstup jen počty, žádný text přepisů.
#   python -X utf8 scripts/utils/pamet_ctenost.py [od-datum, výchozí 2026-11-01] [--tsv = po pamětech: jméno, řádků, read, hook]
import json, glob, os, re, sys, collections
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.expanduser(r'~\.claude\projects\C--Users-zkuku')
od = next((a for a in sys.argv[1:] if not a.startswith('--')), '2026-11-01')
fb = {}
for f in glob.glob(os.path.join(R, 'memory', '*.md')):
    t = open(f, encoding='utf-8', errors='ignore').read()
    if re.search(r'^\s*type:\s*feedback', t, re.M):
        fb[os.path.basename(f)[:-3]] = len(t.splitlines())
read = collections.Counter(); hook = collections.Counter(); sess_read = collections.defaultdict(set); sessions = 0
for f in glob.glob(os.path.join(D, '*.jsonl')):
    sid = os.path.basename(f)[:8]; aktivni = False
    try:
        for l in open(f, encoding='utf-8', errors='ignore'):
            if '"timestamp":"' + od[:4] not in l and '"timestamp": "' + od[:4] not in l: continue
            try: d = json.loads(l)
            except Exception: continue
            if d.get('timestamp', '') < od: continue
            aktivni = True
            m = d.get('message') if isinstance(d.get('message'), dict) else {}
            c = m.get('content')
            if not isinstance(c, list): continue
            for x in c:
                if not isinstance(x, dict): continue
                if x.get('type') == 'tool_use' and x.get('name') == 'Read':
                    fp = str((x.get('input') or {}).get('file_path', '')).replace('\\', '/')
                    mm = re.search(r'memory/([\w-]+)\.md$', fp)
                    if mm and mm.group(1) in fb: read[mm.group(1)] += 1; sess_read[mm.group(1)].add(sid)
                elif x.get('type') == 'tool_result':
                    t = json.dumps(x.get('content'), ensure_ascii=False)
                    for nm in re.findall(r'── paměť ([\w-]+)', t):
                        if nm in fb: hook[nm] += 1
    except Exception:
        continue
    sessions += aktivni
nikdy = [n for n in fb if not read[n] and not hook[n]]
if '--tsv' in sys.argv:
    for n in sorted(fb): print('%s\t%d\t%d\t%d' % (n, fb[n], read[n], hook[n]))
    sys.exit(0)
print('od %s · session s aktivitou: %d · feedback pamětí: %d (%d ř.)' % (od, sessions, len(fb), sum(fb.values())))
print('do kontextu se dostalo: %d · nikdy (ani Read, ani hook): %d' % (len(fb) - len(nikdy), len(nikdy)))
print('Read celkem %d (v %d session-pamětech) · hook ukázal %d' % (sum(read.values()), sum(len(v) for v in sess_read.values()), sum(hook.values())))
print('nejčastěji:', ', '.join('%s %d+%d' % (n, read[n], hook[n]) for n in sorted(fb, key=lambda n: -(read[n] + hook[n]))[:8]))
print('délka: průměr %d ř., nad 40 ř.: %d' % (sum(fb.values()) / max(1, len(fb)), sum(1 for v in fb.values() if v > 40)))
print('nikdy:', ', '.join(sorted(nikdy)))
