# -*- coding: utf-8 -*-
# ano.py — platný řádek kostry potřebuje ownerovo „ano“ k přesné větě, kterou viděl pod číslem (CODE-v4, 2026-12-25).
#
# Proč (owner 2026-12-24 „Ano, platí“ = H245, náprava krok 2; 2026-12-25 „Ano, postav“): značku ✅ si dávala sama session, která řádek psala.
# Kontrola kostry pak pustila všechno, co citovalo výrok, který táž session nazvala rozhodnutím — včetně jeho otázek a nápadů.
#
# Jak to drží: scripts/verify_kostra_v4.js pustí platný řádek jen tehdy, když byl platný už před 2026-12-25 (základ v kostra-v4-ano.json,
# zamčený otiskem) nebo má v témže souboru záznam „ano“. Záznam píše JEN tenhle nástroj: v přepisu najde moji zprávu, kde věta stojí pod číslem,
# a ownerovu nejbližší odpověď, která to číslo potvrzuje. Zpráva jiné session, úloha na pozadí ani vložený text se za ownera nepočítají.
#
#   python -X utf8 scripts/utils/ano.py zapis --otisk <otisk řádku> --cislo 3 --veta "<přesná česká věta, jak ji viděl>"
#   python -X utf8 scripts/utils/ano.py --over      znovu ověří uložené záznamy proti přepisům (commit se změněným souborem to pouští sám)
#   python -X utf8 scripts/utils/ano.py --test      samotest
#
# Hranice: stroj pozná, že věta zazněla pod číslem a owner k číslu řekl „platí“. Nepozná, jestli anglický řádek karty říká totéž co ta česká
# věta, ani jestli jí owner rozuměl. Proto se česká věta ukládá vedle řádku a dá se porovnat.
import glob, io, json, os, re, subprocess, sys, tempfile, unicodedata

ROOT = (os.environ.get('RUNAR_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')).replace('\\', '/')
ANO = ROOT + '/docs/eval/2026-11-26-v4-sfery/kostra-v4-ano.json'
PREPISY = os.path.expanduser('~/.claude/projects').replace('\\', '/')

SOUHLAS = {'plati', 'ano', 'jo'}
NESOUHLAS = {'neplati', 'ne', 'uprav', 'upravit', 'upravim', 'pozdeji', 'pryc', 'zmen', 'zmenit', 'zahod', 'skrtni', 'predelej', 'vyhod'}
PODMINKA = {'ale', 'jen', 'pokud', 'kdyz', 'krome', 'jenom', 'akorat'}
VSE = {'vse', 'vsechno', 'vsechny', 'vsecko', 'vsech'}


def bez_hacku(s):
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if not unicodedata.combining(c))


def norm(s):
    return re.sub(r'[^a-z0-9]+', ' ', bez_hacku(s)).strip()


def zpravy(soubor):
    """('ja' | 'owner', text, čas) v pořadí přepisu. Owner = jen zpráva, kterou napsal člověk (origin human), bez vloženého textu."""
    with io.open(soubor, encoding='utf-8', errors='replace') as fh:
        for radek in fh:
            if '"type":"user"' not in radek and '"type":"assistant"' not in radek and '"queued_command"' not in radek:
                continue
            try:
                d = json.loads(radek)
            except ValueError:
                continue
            if d.get('isSidechain') or d.get('isMeta') or d.get('isCompactSummary'):
                continue
            typ = d.get('type')
            att = d.get('attachment') or {}
            if typ == 'attachment':
                if att.get('type') != 'queued_command' or (att.get('origin') or {}).get('kind') != 'human':
                    continue
                c = att.get('prompt')
            elif typ in ('user', 'assistant'):
                if typ == 'user' and (d.get('origin') or {}).get('kind') != 'human':
                    continue
                c = (d.get('message') or {}).get('content')
            else:
                continue
            if isinstance(c, list):
                if any(isinstance(b, dict) and b.get('type') == 'tool_result' for b in c):
                    continue
                c = '\n'.join(b.get('text', '') for b in c if isinstance(b, dict) and b.get('type') == 'text')
            if not c or not str(c).strip():
                continue
            c = str(c)
            if typ != 'assistant':
                c = re.sub(r'<system-reminder>.*?</system-reminder>', '', c, flags=re.S)
                c = re.sub(r'<pasted_content[^>]*>.*?</pasted_content[^>]*>', ' ', c, flags=re.S).strip()
                if not c:
                    continue
            yield ('ja' if typ == 'assistant' else 'owner'), c, d.get('timestamp', '')


def pod_cisly(text):
    """číslo → text řádku („3. věta“, „3) věta“ nebo řádek tabulky „| 3 | věta |“)."""
    out = {}
    for r in text.split('\n'):
        m = re.match(r'^\s*(?:\*\*)?(\d{1,3})[.)](?:\*\*)?\s+(.*)$', r) or re.match(r'^\s*\|\s*(\d{1,3})\s*\|\s*(.*)$', r)
        if m:
            out.setdefault(int(m.group(1)), []).append(m.group(2))
    return out


def _kusy(veta):
    kusy = []
    for m in re.finditer(r'(\d+)\s*(?:-|–|az\b)\s*(\d+)|(\d+)|([a-z]+)', veta):
        if m.group(1):
            a, b = int(m.group(1)), int(m.group(2))
            kusy += list(range(a, b + 1)) if a <= b <= a + 30 else []
        elif m.group(3):
            kusy.append(int(m.group(3)))
        else:
            kusy.append(m.group(4))
    return kusy


def verdikt(odpoved, cislo):
    """Co owner řekl k číslu: True = „platí“, False = odmítl nebo s podmínkou, None = k číslu nic. Platí jen verdikt HNED u čísla
    („2 platí“, „1, 3 platí“, „platí 1 a 2“) nebo „všechny platí“ — věta „3 není dobré, ostatní platí“ tak trojku neschválí."""
    t = bez_hacku(odpoved)
    out, verdikty = {}, SOUHLAS | NESOUHLAS
    for cast, konec in re.findall(r'([^\n;!?]*?)((?<!\d)\.|[\n;!?]|$)', t):
        k = _kusy(cast)
        if konec == '?':
            continue                                   # otázka není souhlas
        while k and k[0] in ('ano', 'jo', 'ok') and any(isinstance(x, int) for x in k):
            k = k[1:]                                  # „ano, 2 uprav“: úvodní „ano“ není verdikt k dvojce
        prvni = next((x for x in k if isinstance(x, int) or x in verdikty), None)
        smer = -1 if isinstance(prvni, int) else 1     # čísla před verdiktem, nebo za ním
        for i, slovo in enumerate(k):
            if slovo not in verdikty:
                continue
            j, cisla = i + smer, []
            while 0 <= j < len(k) and (isinstance(k[j], int) or k[j] in ('a', 'i')):
                if isinstance(k[j], int):
                    cisla.append(k[j])
                j += smer
            podminka = bool(set(x for x in k[i:] if isinstance(x, str)) & PODMINKA)
            if slovo in ('ano', 'jo') and not podminka:
                # „3. ano to že ji definuje…“ je hovor, ne souhlas se zněním: holé „ano“ se počítá jen na konci odpovědi k číslu
                dalsi = next((x for x in k[(j if smer > 0 else i + 1):] if x not in ('a', 'i')), None)
                if isinstance(dalsi, str) and dalsi not in verdikty:
                    continue
            for n in cisla:
                out[n] = False if out.get(n) is False else (slovo in SOUHLAS and not podminka)
    if cislo in out:
        return out[cislo]
    slova = set(x for x in _kusy(t) if isinstance(x, str))
    if not re.search(r'\d', t) and slova & VSE and slova & SOUHLAS and '?' not in t:
        return not slova & (NESOUHLAS | PODMINKA)
    return None


def vyskyty(veta, cislo, soubory):
    """Každé místo, kde jsem větu ukázal pod číslem, s ownerovou nejbližší odpovědí → [(verdikt, odpověď, kde, čas)] po čase."""
    cil, nalez = norm(veta), []
    for f in soubory:
        ukazano = False
        for kdo, text, cas in zpravy(f):
            if kdo == 'ja':
                if any(cil and cil in norm(r) for r in pod_cisly(text).get(cislo, [])):
                    ukazano = True
            elif ukazano:
                ukazano = False
                nalez.append((verdikt(text, cislo), text.strip()[:500], cas[:16].replace('T', ' ') + ' session ' + os.path.basename(f)[:8], cas))
    return sorted(nalez, key=lambda x: x[3])


def hledej(veta, cislo, soubory):
    """Jeho poslední slovo k té větě pod tím číslem (odpovědi, které se čísla netýkají, se nepočítají) — pozdější „uprav“ ruší dřívější „platí“."""
    v = vyskyty(veta, cislo, soubory)
    k_cislu = [x for x in v if x[0] is not None]
    return (k_cislu or v or [None])[-1]


def radky_kostry():
    p = subprocess.run(['node', ROOT + '/scripts/verify_kostra_v4.js', '--radky'], capture_output=True, text=True, encoding='utf-8', cwd=ROOT)
    return json.loads(p.stdout)


def nacti():
    return json.load(io.open(ANO, encoding='utf-8'))


def over(zaznamy, soubory):
    vady = []
    for otisk, z in zaznamy.items():
        sid = z.get('kde', '').split('session ')[-1].strip()
        mistni = [f for f in soubory if sid and os.path.basename(f).startswith(sid)]
        if not mistni:
            continue                                  # přepis na tomhle stroji není — záznam ověřil nástroj, když vznikl
        # záznam drží, když v tom přepisu to „platí“ opravdu zaznělo (pozdější zopakování věty v účtence ho neruší)
        if not any(x[0] is True for x in vyskyty(z.get('veta', ''), int(z.get('cislo', 0)), mistni)):
            vady.append('%s (%s · %s): v přepisu nenacházím větu pod číslem %s s ownerovým „platí“' % (otisk, z.get('karta'), z.get('radek'), z.get('cislo')))
    return vady


def test():
    d = tempfile.mkdtemp()
    f = os.path.join(d, 'aaaaaaaa-test.jsonl')

    def pis(polozky):
        with io.open(f, 'w', encoding='utf-8') as fh:
            for i, (kdo, text) in enumerate(polozky):
                o = {'type': 'assistant' if kdo == 'ja' else 'user', 'timestamp': '2026-12-25T10:%02d:00Z' % i, 'message': {'content': text}}
                if kdo == 'owner':
                    o['origin'] = {'kind': 'human'}
                if kdo == 'uloha':
                    o['origin'] = {'kind': 'task-notification'}
                fh.write(json.dumps(o, ensure_ascii=False, separators=(',', ':')) + '\n')

    Z = ('ja', '1. Čtení začíná obrazem.\n2. Druhá věta říká, jak to v životě chodí.\n3. Na konci je otázka.')
    V = 'Druhá věta říká, jak to v životě chodí'
    P = [('číslo a platí', [Z, ('owner', '1 platí, 2 platí, 3 uprav')], True), ('verdikt za skupinou', [Z, ('owner', '1, 2 plati')], True),
         ('verdikt před čísly', [Z, ('owner', 'plati 1 a 2')], True), ('rozsah', [Z, ('owner', '1-3 platí')], True), ('všechny platí', [Z, ('owner', 'všechny platí')], True),
         ('holé ano nestačí', [Z, ('owner', 'ano')], False), ('platí, ale', [Z, ('owner', '2 platí, ale zkrať to')], False), ('uprav', [Z, ('owner', '2 uprav')], False),
         ('jen jiné číslo', [Z, ('owner', '1 platí')], False), ('zpráva jiné session', [Z, ('jina', '2 platí')], False), ('úloha na pozadí', [Z, ('uloha', '2 platí')], False),
         ('vložený text', [Z, ('owner', '<pasted_content id="x">2 platí</pasted_content id="x"> co s tim?')], False),
         ('odpověď přišla po jiné zprávě', [Z, ('owner', 'počkej'), ('owner', '2 platí')], False), ('notifikace mezi tím nevadí', [Z, ('ja', 'Na serveru.'), ('owner', '2 platí')], True),
         ('věta pod jiným číslem', [('ja', '5. ' + V + '.'), ('owner', '2 platí')], False), ('tabulka', [('ja', '| 2 | ' + V + ' | karta |'), ('owner', '2 ano')], True),
         ('„není dobré, ostatní platí“', [Z, ('owner', '2 není dobré, ostatní platí')], False), ('otázka', [Z, ('owner', '2 platí?')], False),
         ('číslo s tečkou', [Z, ('owner', '2. platí')], True), ('úvodní ano', [Z, ('owner', 'ano, 2 uprav')], False), ('uprav jiné', [Z, ('owner', 'platí 2, uprav 3')], True),
         ('platí jiné', [Z, ('owner', 'platí 1, uprav 2')], False), ('pozdější uprav ruší', [Z, ('owner', '2 platí'), Z, ('owner', '2 uprav')], False),
         ('účtenka s jinou odpovědí neruší', [Z, ('owner', '2 platí'), Z, ('owner', 'dobře, pokračuj')], True),
         ('„ano“ jako začátek hovoru', [Z, ('owner', '2. ano to že ji definuje tím čím není je nejhorší')], False), ('ano za ano', [Z, ('owner', '1. ano 2. ano 3.ano')], True)]
    sel = []
    for jm, pol, cekano in P:
        pis(pol)
        n = hledej(V, 2, [f])
        if bool(n and n[0]) != cekano:
            sel.append(jm)
    pis([Z, ('owner', '2 platí')])
    z = {'x': {'karta': 'k', 'radek': 'r', 'veta': V, 'cislo': 2, 'kde': '2026-12-25 10:01 session aaaaaaaa'}}
    if over(z, [f]) or not over({'x': dict(z['x'], veta='Věta, kterou nikdo neviděl')}, [f]):
        sel.append('--over: poctivý záznam projde, vymyšlený ne')
    if sel:
        print('FAIL  ano.py --test: ' + ' · '.join(sel)); sys.exit(1)
    print('OK    ano.py --test: %d případů' % (len(P) + 1))


def main():
    a = sys.argv[1:]
    if '--test' in a:
        return test()
    soubory = glob.glob(PREPISY + '/*/*.jsonl')
    if '--over' in a:
        vady = over(nacti().get('ano', {}), soubory)
        for x in vady:
            print('FAIL  ' + x)
        print('OK    ano.py --over: záznamy „ano“ sedí s přepisy' if not vady else '')
        sys.exit(1 if vady else 0)
    if not a or a[0] != 'zapis':
        print('použití: ano.py zapis --otisk <otisk> --cislo N --veta "<věta>" · --over · --test'); sys.exit(1)
    opt = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    otisk, cislo, veta = opt('--otisk'), opt('--cislo'), opt('--veta')
    if not (otisk and cislo and veta):
        print('chybí --otisk, --cislo nebo --veta'); sys.exit(1)
    radek = next((r for r in radky_kostry() if r['otisk'] == otisk), None)
    if not radek:
        print('STOP: řádek s otiskem %s teď mezi platnými není — napřed ho v kartě uprav a odznač 🔶, otisk vypíše node scripts/verify_kostra_v4.js' % otisk); sys.exit(1)
    n = hledej(veta, int(cislo), soubory)
    if not n:
        print('STOP: v žádné mé zprávě nestojí pod číslem %s ta věta s ownerovou odpovědí za ní' % cislo); sys.exit(1)
    if not n[0]:
        print('STOP: owner číslo %s nepotvrdil. Jeho odpověď (%s):\n%s' % (cislo, n[2], n[1])); sys.exit(1)
    d = nacti()
    d.setdefault('ano', {})[otisk] = {'karta': radek['kde'].split('/')[-1], 'radek': radek['radek'], 'veta': veta, 'cislo': int(cislo), 'odpoved': n[1], 'kde': n[2]}
    io.open(ANO, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    print('zapsáno „ano“: %s · %s\n  věta %s: %s\n  owner (%s): %s' % (radek['kde'].split('/')[-1], radek['radek'], cislo, veta, n[2], n[1]))


if __name__ == '__main__':
    main()
