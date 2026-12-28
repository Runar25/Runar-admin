# -*- coding: utf-8 -*-
# Co proběhlo BEZ KONTROLY: hook, který nestihl limit nebo spadl, Claude Code přeskočí a krok pustí dál.
#
# Proč (CODE-tune 2026-12-28, owner „obvjevili jsme spoustu der a chtel bcyh aby jsi se koukal po dalsi a opravil je“): za 14–28. 12. to
# bylo 294× (174× kontrola zprávy ownerovi, 43× pasti v příkazech, 41× hlídač placeného API) a nikdo to nevěděl, dokud owner neposlal
# snímek obrazovky. Claude Code to zapíše jen do přepisu (attachment hook_cancelled / hook_non_blocking_error).
# Jak: runar-oznameni.py to při každé ownerově zprávě přečte z konce přepisu a session řekne, co má zkontrolovat sama. Pád schovaný uvnitř
# hooku (tree-guard.sh i pravidla_pri_dotyku.py končí vždy kódem 0) hook zapíše do ~/.claude/runar-lane/<session>.chyby.
# Hranice: kroky podagentů mají vlastní přepis, ty tu nejsou.
import datetime, io, json, os, re

KONEC_B = 8 * 1024 * 1024   # přepis mívá stovky MB; 8 MB z konce = desítky kroků, čtení pod 0,1 s
OKNO_H = 2                  # session, která tu ještě žádný stav nemá, hlásí jen poslední 2 hodiny


def _radky(tp):
    with open(tp, 'rb') as f:
        f.seek(0, 2); n = f.tell(); f.seek(max(0, n - KONEC_B))
        r = f.read().split(b'\n')
    return r if n <= KONEC_B else r[1:]


def _jmeno(prikaz):
    m = re.search(r'([\w-]+)\.(?:py|sh)', prikaz or '')
    return m.group(1) if m else '?'


def provoz(hook, slozka):
    """Hlídání provozu mlčí (soubor píše a maže noční scripts/utils/zaloha_db.js). Každá session to uslyší jednou za každé zjištění."""
    sid = str(hook.get('session_id') or '').replace('/', '_').replace('\\', '_')
    p = os.path.join(slozka, '_provoz.txt')
    if not sid or not os.path.isfile(p): return ''
    t = io.open(p, encoding='utf-8', errors='replace').read().strip()
    v = os.path.join(slozka, sid + '.provoz')
    if not t or (os.path.isfile(v) and io.open(v, encoding='utf-8').read() == t): return ''
    io.open(v, 'w', encoding='utf-8').write(t)
    return ('HLÍDÁNÍ PROVOZU MLČÍ — ' + t + '. Upozornění na výpadky teď nemusí chodit: CODE-tune zjistí proč (edge funkce ops-watch, pg_cron, Brevo) '
            'a řekne to ownerovi; ostatní jen vědí.')


def nove(hook, slozka):
    """Text pro session, nebo ''. Každé selhání ohlásí jednou."""
    sid = str(hook.get('session_id') or '').replace('/', '_').replace('\\', '_')
    if not sid: return ''
    casti = []
    ch = os.path.join(slozka, sid + '.chyby')
    if os.path.isfile(ch):
        r = [x for x in io.open(ch, encoding='utf-8', errors='replace').read().split('\n') if x.strip()]
        os.remove(ch)
        if r: casti.append('spadlo %d×: %s' % (len(r), ' | '.join(x[:160] for x in r[-3:])))
    tp = hook.get('transcript_path') or ''
    if os.path.isfile(tp):
        stav = os.path.join(slozka, sid + '.bezkontroly')
        od = io.open(stav, encoding='utf-8').read().strip() if os.path.isfile(stav) else \
            (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=OKNO_H)).strftime('%Y-%m-%dT%H:%M:%S')
        radky = _radky(tp); nal = []
        for l in radky:
            if b'"hook_cancelled"' not in l and b'"hook_non_blocking_error"' not in l: continue
            try: d = json.loads(l)
            except ValueError: continue
            a = d.get('attachment') if isinstance(d, dict) else None
            # Jen skutečný záznam: tatáž slova stojí i ve výpisech nástrojů, když se o hoocích mluví.
            if isinstance(a, dict) and a.get('type') in ('hook_cancelled', 'hook_non_blocking_error') and str(d.get('timestamp') or '') > od:
                nal.append((d['timestamp'], a))
        if nal:
            pocty = {}
            for _, a in nal: pocty[_jmeno(a.get('command'))] = pocty.get(_jmeno(a.get('command')), 0) + 1
            t = ', '.join('%s %d×' % x for x in sorted(pocty.items(), key=lambda x: -x[1]))
            ids = [i for i in dict.fromkeys(str(a.get('toolUseID') or '') for _, a in nal if a.get('hookEvent') == 'PreToolUse') if i]
            kroky = []
            for i in ids[-5:]:
                for l in radky:
                    if b'"tool_use"' not in l or i.encode() not in l: continue
                    try: bl = json.loads(l)['message']['content']
                    except (ValueError, KeyError, TypeError): continue
                    kroky += [x.get('name', '?') + ': ' + str((x.get('input') or {}).get('command') or (x.get('input') or {}).get('file_path') or '')[:110].replace('\n', ' ')
                              for x in bl if isinstance(x, dict) and x.get('id') == i]
                    break
            casti.append('neodpověděl včas %d× (%s)' % (len(nal), t) + ('; kroky, které proběhly bez kontroly: ' + ' ‖ '.join(kroky) if kroky else ''))
            os.makedirs(slozka, exist_ok=True)
            io.open(stav, 'w', encoding='utf-8').write(max(x for x, _ in nal))
    if not casti: return ''
    return ('HLÍDAČ SELHAL od minulé zprávy — ' + ' · '.join(casti) + '. Ty kroky (a svou minulou zprávu, je-li mezi nimi tree-guard) zkontroluj '
            'teď sám: placené API, pasti v příkazech, cizí soubory. Opakuje-li se to, je počítač přetížený: najdi čím (paměť, souběh kontrol).')
