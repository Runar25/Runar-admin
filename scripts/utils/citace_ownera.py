# -*- coding: utf-8 -*-
# citace_ownera.py — je to, co kostra V4 vydává za ownerova slova, opravdu jeho, a neřekl to jako otázku?
#
# Proč (owner 2026-12-08: „takže jsi věci špatně přečetl a zapsal … máš si v tom udělat takový systém, že se to dít nebude!“): lab zapsal
# otázku „no a co?“ k jedné větě jako zkoušku všech obrazů, a tu zkoušku navíc vymyslel Gemini. Stejná třída už potřetí (H53 2026-12-03,
# H70 2026-12-05). Pole „overeno“ v kostra-v4-zdroje.json přitom říkalo jen „neodporuje jádru“ — nikdo neporovnával zápis s původní zprávou.
#
# Co dělá: pro každý bod historie (H<n>) vezme citace *„…“*, najde původní zprávu (přepisy session + ownerova slova ke Gemini) a zapíše k bodu
# pole `puvod`: kde, shoda, otisk textu bodu a příznaky:
#   cizí     = slova jsou jen ve VLOŽENÉM textu (Gemini, GPT, Claude), ne v ownerových → nesmí být jeho pravidlem
#   otázka   = věta v originálu končí otazníkem, i když ji zápis otazník ztratil
#   nejistota= „nevím, asi, možná, přemýšlím nahlas, vymýšlím si, hypotéza, jen nápad, přeháním“ v téže větě nebo hned vedle
#   nenalezeno = citace v žádné zprávě není (parafráze nebo výmysl)
# Bod s příznakem smí být pravidlem (rozhodnutí, pokyn, směr) jen s polem `otazka`: proč to přesto pravidlo je. To hlídá scripts/verify_kostra_v4.js
# (běží v pre-commitu i v čisté kopii — čte jen JSON, přepisy nepotřebuje); změna textu bodu bez nového běhu = jiný otisk = FAIL.
# Hranice: stroj pozná, kdo a jak to řekl, ne co tím myslel. Proto --ukaz vypíše CELOU zprávu i to, na co odpovídala — čte se před zápisem.
#
#   python -X utf8 scripts/utils/citace_ownera.py --ukaz "<text nebo H95>"   celá původní zpráva a předchozí zpráva session, na kterou odpovídal
#   python -X utf8 scripts/utils/citace_ownera.py                            kontrola všech bodů, nic nezapíše
#   python -X utf8 scripts/utils/citace_ownera.py --zapis                    doplní `puvod` do kostra-v4-zdroje.json
#   python -X utf8 scripts/utils/citace_ownera.py --test                     samotest na ukázkách
import glob, hashlib, json, os, re, sys, unicodedata

ROOT = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/')
DIR = ROOT + '/docs/eval/2026-11-26-v4-sfery/'
GEMINI = DIR + 'konzultace/owner-slova-gemini.json'
OD = '2026-11-26'
PRAH = 0.72
NEJISTOTA = re.compile(r'\b(nevim|nevym|asi|mozna|premyslim nahlas|vymyslim|prehanim|hypotez\w*|jen napad|tezko rict|spis jen)\b')


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return re.sub(r'[^a-z0-9?]+', ' ', ''.join(c for c in s if not unicodedata.combining(c))).strip()


def gramy(s):
    s = norm(s).replace('?', '').replace(' ', '')
    return {s[i:i + 4] for i in range(len(s) - 3)}


def otisk(t):
    return hashlib.sha1(re.sub(r'\s+', ' ', t).strip().encode('utf8')).hexdigest()[:12]


def body(hist):
    i = hist.index('## 2.'); j = hist.index('\n## 3.', i)
    out = {}
    for m in re.split(r'\n(?=\d+\. )', hist[i:j].replace('\r', '')):
        k = re.match(r'(\d+)\. ', m)
        if k:
            out['H' + k.group(1)] = re.split(r'\n\n', m)[0].strip()
    return out


def citace(text):
    out = []
    for c in re.findall(r'\*„(.+?)“\*', re.sub(r'\s+', ' ', text)):
        for kus in re.split(r'…|\.\.\.', c):
            if len(norm(kus).split()) >= 3:
                out.append(kus.strip())
    return out


def vety(t):
    return [x.strip() for x in re.split(r'(?<=[.?!])\s+|\n+', t) if x.strip()]


def posud(kus, zpravy):
    """zpravy: [{kde, vlastni, cizi}] → nejlepší shoda a příznaky"""
    g = gramy(kus)
    if not g:
        return None
    def nej(klic):
        b = (0, None)
        for z in zpravy:
            t = z['_g_' + klic]
            if t:
                s = len(g & t) / len(g)
                if s > b[0]:
                    b = (s, z)
        return b
    sv, zv = nej('vlastni'); sc, zc = nej('cizi')
    if sv < PRAH:
        return {'kus': kus, 'shoda': round(max(sv, sc), 2), 'kde': (zc or zv or {}).get('kde', ''), 'priznak': 'cizí' if sc >= PRAH else 'nenalezeno'}
    v = vety(zv['vlastni'])
    sk = [len(g & gramy(x)) / len(g) for x in v]
    i = max(range(len(v)), key=lambda n: sk[n]) if v else 0
    p = []
    if v and v[i].rstrip().endswith('?'):
        p.append('otázka')
    if v and NEJISTOTA.search(norm(v[i])):
        p.append('nejistota')
    return {'kus': kus, 'shoda': round(sv, 2), 'kde': zv['kde'], 'priznak': ' + '.join(p), 'veta': v[i][:240] if v else ''}


def priprav(zpravy):
    for z in zpravy:
        z['_g_vlastni'] = gramy(z['vlastni']); z['_g_cizi'] = gramy(z.get('cizi', ''))
    return zpravy


def nacti():
    zpravy, videne = [], {}
    for f in glob.glob(os.path.expanduser('~/.claude/projects/*/*.jsonl').replace('\\', '/')):
        posledni = ''
        with open(f, encoding='utf8', errors='ignore') as fh:
            for l in fh:
                if len(l) > 3000000 or not any(x in l for x in ('"type":"user"', '"type":"assistant"', '"queued_command"')):
                    continue
                try:
                    d = json.loads(l)
                except ValueError:
                    continue
                if d.get('isSidechain') or d.get('isMeta') or d.get('isCompactSummary') or d.get('timestamp', '')[:10] < OD:
                    continue
                # zpráva psaná během práce session se ukládá jako příloha queued_command, ne jako user (stejně ji čte najdi_v_konverzacich.js)
                att = d.get('attachment') or {}
                fronta = d.get('type') == 'attachment' and att.get('type') == 'queued_command' and (att.get('origin') or {}).get('kind') == 'human'
                c = att.get('prompt') if fronta else (d.get('message') or {}).get('content')
                if d.get('type') not in ('user', 'assistant') and not fronta:
                    continue
                if isinstance(c, list):
                    if any(isinstance(b, dict) and b.get('type') == 'tool_result' for b in c):
                        continue
                    c = '\n'.join(b.get('text', '') for b in c if isinstance(b, dict) and b.get('type') == 'text')
                if not c or not c.strip():
                    continue
                if d.get('type') == 'assistant':
                    if len(c) > 200 or not posledni:
                        posledni = c
                    continue
                c = re.sub(r'<system-reminder>.*?</system-reminder>', '', c, flags=re.S).strip()
                if not c or c.startswith(('<', 'Stop hook', 'This session is being continued')):
                    if not c.startswith('<pasted_content'):
                        continue
                k = norm(c)[:200]
                if k in videne:
                    continue
                videne[k] = 1
                cizi = '\n'.join(re.findall(r'<pasted_content[^>]*>(.*?)</pasted_content[^>]*>', c, flags=re.S))
                vl = re.sub(r'<pasted_content[^>]*>.*?</pasted_content[^>]*>', '\n', c, flags=re.S).strip()
                zpravy.append({'kde': d['timestamp'][:16].replace('T', ' ') + ' session ' + os.path.basename(f)[:8], 'vlastni': vl, 'cizi': cizi, 'pred': posledni})
    if os.path.exists(GEMINI):
        for x in json.load(open(GEMINI, encoding='utf8'))['vymeny']:
            zpravy.append({'kde': x.get('kde') or 'Gemini výměna %d' % x['n'], 'vlastni': x['owner'], 'cizi': x.get('vlozeno', ''), 'pred': ''})
    return priprav(zpravy)


def kratke(text, zpravy):
    """2026-12-24 (H245): „platí jen to, na co owner řekl ano“ — jeho „Ano, platí“ má dvě slova a citace() je přeskočí. Krátká citace se
    uzná jen tehdy, když je to CELÁ ownerova zpráva; úryvek delší zprávy („ano“ uprostřed věty) dál nic nedokládá."""
    out = []
    for c in re.findall(r'\*„(.+?)“\*', re.sub(r'\s+', ' ', text)):
        kde = sorted({z['kde'] for z in zpravy if norm(c) and norm(z['vlastni']).strip(' .!') == norm(c).strip(' .!')})
        if kde:
            out += [{'kus': c, 'shoda': 1.0, 'kde': k, 'priznak': 'otázka' if c.rstrip().endswith('?') else '', 'veta': c} for k in kde]
    return out


def puvod(text, zpravy):
    r = [x for x in (posud(k, zpravy) for k in citace(text)) if x]
    if not r:
        r = kratke(text, zpravy)
    if not r:
        return None
    if re.search(r'hlášení [0-9a-f]{8}', text):   # originál je hlášení z appky (DB), v přepisech řeči není
        for x in r:
            if x['priznak'] == 'nenalezeno':
                x['priznak'] = ''; x['kde'] = 'hlášení z appky'
    pr = sorted({p for x in r for p in x['priznak'].split(' + ') if p})
    return {'otisk': otisk(text), 'kde': sorted({x['kde'] for x in r if x['kde']}), 'nejnizsi_shoda': min(x['shoda'] for x in r), 'priznaky': pr}, r


def nezhorsi(stary, novy):
    """Týž text bodu (týž otisk) smí dostat jen LEPŠÍ nález: starší přepisy session časem zmizí a nový běh pak najde horší shodu jinde,
    ztratí příznak „cizí“, nebo nenajde nic. Do 2026-12-15 to --zapis přepisoval a ~40 bodů kostry spadlo (2026-12-14, Rúnar V4).
    Změněný text bodu má jiný otisk a hledá se znovu.
    2026-12-17 (CODE-tune): i LEPŠÍ nález nesmí zahodit dřív nalezená místa — H155 dostal shodu 0.37 místo 0.36 a přišel o tři přepisy
    (dvakrát za den, pokaždé jiná session). Míst je sjednocení starých a nových."""
    if stary and stary.get('otisk') == novy['otisk']:
        if novy['nejnizsi_shoda'] <= stary.get('nejnizsi_shoda', 0):
            return stary
        if stary.get('kde'):
            return dict(novy, kde=sorted(set(stary['kde']) | set(novy.get('kde') or [])))
    return novy


def test():
    z = priprav([{'kde': 'A', 'vlastni': 'Ja nechapu co ta prvni veta nabizi. Drevo je nasekane a sekera ve spalku. No a co se tam deje dal?', 'cizi': 'Test projde, kdyz obraz drzi napeti v prvni vterine.'},
                 {'kde': 'B', 'vlastni': 'pocty do obrazu necpat, model je zbytecne pouzije. nevim jestli je tohle dobry smer pro vsechny runy.', 'cizi': ''}])
    P = [('otázka bez otazníku v zápisu', 'no a co se tam děje dál', 'otázka'), ('slova Gemini vydaná za ownera', 'když obraz drží napětí v první vteřině', 'cizí'),
         ('výmysl', 'každá runa musí mít přesně čtyři sféry a tři obrazy', 'nenalezeno'), ('pokyn s diakritikou navíc', 'počty do obrazu necpat, model je zbytečně použije', ''),
         ('pochybnost', 'jestli je tohle dobrý směr pro všechny runy', 'nejistota')]
    sel = [j for j, k, c in P if posud(k, z)['priznak'] != c]
    b = body('## 2. X\n1. **a** *„jedna dvě tři čtyři“*\n    dál\n\nJiný odstavec\n2. b\n\n## 3. Y')
    if list(b) != ['H1', 'H2'] or 'Jiný' in b['H1']:
        sel.append('dělení bodů')
    st = {'otisk': 'a', 'nejnizsi_shoda': 1.0, 'priznaky': ['cizí']}; ho = {'otisk': 'a', 'nejnizsi_shoda': 0.75, 'priznaky': []}
    if nezhorsi(st, ho) is not st or nezhorsi(ho, st) is not st or nezhorsi(dict(st, otisk='b'), ho) is not ho or nezhorsi(None, ho) is not ho:
        sel.append('nalezený původ přepsán')
    lepsi = nezhorsi({'otisk': 'a', 'kde': ['A', 'B'], 'nejnizsi_shoda': 0.36}, {'otisk': 'a', 'kde': ['B', 'C'], 'nejnizsi_shoda': 0.37})
    if lepsi['kde'] != ['A', 'B', 'C'] or lepsi['nejnizsi_shoda'] != 0.37:
        sel.append('lepší shoda zahodila dřív nalezená místa')
    zk = priprav([{'kde': 'C', 'vlastni': 'Ano, platí', 'cizi': ''}, {'kde': 'D', 'vlastni': 'ano platí to ale jen pro jednu runu', 'cizi': ''}])
    k = puvod('1. **x** *„Ano, platí“*', zk)
    if not k or k[0]['kde'] != ['C'] or puvod('1. **x** *„jen pro“*', zk) is not None:
        sel.append('krátká odpověď: uzná se jen celá zpráva')
    if sel:
        print('FAIL  citace_ownera --test: ' + ' · '.join(sel)); sys.exit(1)
    print('OK    citace_ownera --test: %d případů' % (len(P) + 4))


def main():
    if '--test' in sys.argv:
        return test()
    hist = open(DIR + 'kostra-v4-historie.md', encoding='utf8').read(); B = body(hist)
    zpravy = nacti()
    if '--ukaz' in sys.argv:
        q = sys.argv[sys.argv.index('--ukaz') + 1]
        kusy = citace(B[q]) if q in B else [q]
        ukazano = set()
        for k in kusy:
            r = posud(k, zpravy)
            z = next((x for x in zpravy if x['kde'] == r['kde']), None)
            print('\n„%s“ → shoda %s · %s · příznak: %s' % (k, r['shoda'], r['kde'], r['priznak'] or 'žádný'))
            if z and z['kde'] not in ukazano:
                ukazano.add(z['kde'])
                if z['pred']:
                    print('--- na co odpovídal (poslední zpráva session):\n' + z['pred'][-5000:])
                print('--- celá ownerova zpráva:\n' + z['vlastni'])
        return
    p = DIR + 'kostra-v4-zdroje.json'; s = open(p, encoding='utf8', newline='').read(); d = json.loads(s)
    RULE = ('rozhodnutí', 'pokyn', 'směr'); vad = 0
    for h in sorted(B, key=lambda x: int(x[1:])):
        x = puvod(B[h], zpravy); z = d['zdroje'].get(h)
        if not x or z is None:
            continue
        z['puvod'] = nezhorsi(z.get('puvod'), x[0])
        if z['puvod'] is x[0] and x[0]['priznaky'] and z['typ'] in RULE and not str(z.get('otazka', '')).strip():
            vad += 1
            print(h, z['typ'], x[0]['priznaky'])
            for r in x[1]:
                if r['priznak']:
                    print('    [%s] „%s“ (%s, %s)%s' % (r['priznak'], r['kus'][:110], r['shoda'], r['kde'], '\n        v originále: ' + r['veta'] if r.get('veta') else ''))
    print('%d bodů s citací, %d pravidel s příznakem bez vysvětlení' % (sum(1 for h in B if citace(B[h])), vad))
    if '--zapis' in sys.argv:
        m = re.match(r'\{\r?\n( +)', s)
        o = json.dumps(d, ensure_ascii=False, indent=len(m.group(1)) if m else None) + ('\n' if s.endswith('\n') else '')
        open(p, 'w', encoding='utf8', newline='').write(o.replace('\n', '\r\n') if '\r\n' in s else o)
        print('zapsáno: ' + p)


if __name__ == '__main__':
    main()
