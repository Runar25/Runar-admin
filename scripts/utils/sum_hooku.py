# -*- coding: utf-8 -*-
# sum_hooku.py — ÚČINNOST ZARÁŽEK HOOKŮ (CODE-tune 2026-12-03, owner „14. ano“: ztišit šum, co nezabírá, zpřísnit nebo zrušit).
# U každé zarážky hooku v přepisech session (tool_result is_error s textem hooku) najde do 10 dalších volání týž vstup (opakování).
# Mezi zarážkou a opakováním zápis do souboru, který vstup jmenuje = „změněno“; Read = „přečetl a opakoval“; nic = „beze změny“
# (zarážka nic nezměnila); bez opakování = „jinak“. Výstup jen počty, žádný text přepisů. Stav 2026-12-03 → DECISIONS 2026-12-03 (5).
#   python -X utf8 scripts/utils/sum_hooku.py [od-datum, výchozí 2026-11-01]
#   nic → „beze změny“ (zarážka nic nezměnila). Bez opakování → „jinak“ (session udělala něco jiného — nejasné, počítá se zvlášť).
import json, glob, os, collections, sys
D = os.path.expanduser(r'~\.claude\projects\C--Users-zkuku')
DRUHY = [('podobná místa', 'MÁ PODOBNÁ MÍSTA V KÁNONU'), ('zpráva ownera v kánonu', 'KE TVÉ POSLEDNÍ ZPRÁVĚ OD OWNERA'),
         ('uz_vime před zápisem', 'zápis projde, až PO poslední zprávě ownera'), ('přečti doc (Read)', 'napřed si přečti (Read)'),
         ('pravidla oblasti', 'PRAVIDLA PRO OBLAST'), ('past v příkazu', 'PAST:'), ('hlídač API', 'Pokus přes API')]
stat = collections.defaultdict(collections.Counter)
od = sys.argv[1] if len(sys.argv) > 1 else '2026-11-01'
for f in glob.glob(os.path.join(D, '*.jsonl')):
    uses = []; idx = {}; zar = []
    try:
        for l in open(f, encoding='utf-8', errors='ignore'):
            try: d = json.loads(l)
            except Exception: continue
            ts = d.get('timestamp', '')
            m = d.get('message') if isinstance(d.get('message'), dict) else {}
            c = m.get('content')
            if not isinstance(c, list): continue
            for x in c:
                if not isinstance(x, dict): continue
                if x.get('type') == 'tool_use':
                    idx[x.get('id')] = len(uses)
                    uses.append((x.get('name'), json.dumps(x.get('input'), sort_keys=True, ensure_ascii=False), (x.get('input') or {}).get('file_path', '')))
                elif x.get('type') == 'tool_result' and x.get('is_error') and ts >= od:
                    t = json.dumps(x.get('content'), ensure_ascii=False)
                    for jm, zn in DRUHY:
                        if zn in t: zar.append((x.get('tool_use_id'), jm)); break
    except Exception:
        continue
    for uid, jm in zar:
        if uid not in idx: continue
        i = idx[uid]; name, inp, fp = uses[i]
        s = stat[jm]; s['zarazek'] += 1
        vysl = 'jinak'
        for j in range(i + 1, min(i + 11, len(uses))):
            n2, inp2, fp2 = uses[j]
            if n2 in ('Edit', 'Write') and fp2 and (os.path.basename(fp2) in inp or fp2 == fp):
                vysl = 'zmeneno'; break
            if n2 == name and inp2 == inp:
                vysl = 'beze_zmeny'
                if any(uses[q][0] == 'Read' for q in range(i + 1, j)): vysl = 'precteno'
                break
        s[vysl] += 1
print('od', od, '(všechny session v tomhle projektu)')
for jm, _ in DRUHY:
    s = stat.get(jm)
    if not s: continue
    z = s['zarazek']
    print('%-24s zarážek %4d · beze změny %4d (%2d %%) · přečetl a opakoval %3d · změněno %3d · jinak %3d' % (jm, z, s['beze_zmeny'], round(100 * s['beze_zmeny'] / z), s['precteno'], s['zmeneno'], s['jinak']))
