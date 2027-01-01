# -*- coding: utf-8 -*-
# ano.py — platný řádek kostry potřebuje ownerovo „ano“ k přesnému anglickému textu, který viděl pod číslem (CODE-v4, 2026-12-25).
#
# Proč (owner 2026-12-24 „Ano, platí“ = H245, náprava krok 2; 2026-12-25 „Ano, postav“): značku ✅ si dávala sama session, která řádek psala.
# Kontrola kostry pak pustila všechno, co citovalo výrok, který táž session nazvala rozhodnutím — včetně jeho otázek a nápadů.
# Owner 2026-12-25 („navrhy se delaji jen anglicky!“): ukazuje se mu přímo text karty, ne český překlad — stroj ho porovná se souborem.
#
# Jak to drží: scripts/verify_kostra_v4.js pustí platný řádek jen tehdy, když byl platný už před 2026-12-25 (základ v kostra-v4-ano.json,
# zamčený otiskem) nebo má v témže souboru záznam „ano“. Záznam píše JEN tenhle nástroj: v přepisu najde moji zprávu, kde anglický text řádku
# stojí pod číslem, a ownerovu nejbližší odpověď, která to číslo potvrzuje. Jiná session, úloha na pozadí ani vložený text se za ownera nepočítají.
#
# Ukázka (owner 2026-12-30 H341, znovu 2027-01-01 H369: „pokud mi das zneni definice mas vedet jaky zni bude vystup. to ze mi das schvalit text je proste malo“):
# pod týmž číslem musí stát i to, co ze znění vyjde, a protipříklad, který ho porušuje — řádky „Vyjde:“ a „Neprojde:“. Bez nich se „ano“ nezapíše.
# Pravidlo samo (paměť v4-jak-pracujeme) nestačilo: 1. 1. 2027 šla čtyři znění ke schválení, z toho dvě úplně bez ukázky.
#
#   python -X utf8 scripts/utils/ano.py zapis --otisk <otisk řádku> --cislo 3
#   python -X utf8 scripts/utils/ano.py --over      znovu ověří uložené záznamy proti přepisům (kontrola kostry to pouští sama)
#   python -X utf8 scripts/utils/ano.py --test      samotest
#
# Hranice: stroj pozná, že text řádku zazněl pod číslem a owner k číslu řekl „platí“. Nepozná, jestli tomu textu rozuměl, ani co jsem k němu
# napsal okolo (český výklad vedle textu nehlídá).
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
    """číslo → text pod tím číslem („3. …“ i s pokračovacími řádky, nebo řádek tabulky „| 3 | … |“)."""
    out, cislo, blok = {}, None, []

    def zavri():
        if cislo is not None:
            out.setdefault(cislo, []).append('\n'.join(blok))

    for r in text.split('\n'):
        m = re.match(r'^\s*(?:\*\*)?(\d{1,3})[.)](?:\*\*)?\s+(.*)$', r) or re.match(r'^\s*\|\s*(\d{1,3})\s*\|\s*(.*)$', r)
        if m:
            zavri()
            cislo, blok = int(m.group(1)), [m.group(2)]
        elif cislo is not None and (not r.strip() or blok[-1].strip() or r.startswith('   ')):
            blok.append(r.strip())
        else:
            zavri()
            cislo, blok = None, []
    zavri()
    return out


ZNACKY = ('✅', '🔒', '➜', '💡', '❓', '🔶')
ODKAZY = re.compile(r'\((?:\s*(?:H\d+|T\d+|R-\d+|4J\d+|D \d{4}-\d\d-\d\d(?: \(\d+\))?|earlier|[,;·])\s*)+\)')


def cisty(s):
    """Porovnává se obsah: bez odkazů na soubory a bez závorek, ve kterých jsou jen čísla výroků („(H208, R-6)“)."""
    return norm(ODKAZY.sub(' ', re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)))


def casti(text):
    """Anglický text řádku karty, který owner musí vidět celý: buňky tabulky bez čísla řádku a krátké značky stavu; jinak celý řádek."""
    if text.startswith('|'):
        bunky = text.split('|')
    elif re.match(r'^T\d+ \|', text):
        bunky = text.split('|')[1:]
    else:
        bunky = [text]
    out = []
    for b in (x.strip() for x in bunky):
        if not b or re.fullmatch(r'(4J|T)\d+', b) or (b.startswith(ZNACKY) and len(b.split()) <= 3):
            continue                                   # delší „✅ …“ je obsah — jinak by se do buňky stavu dalo schovat nové pravidlo
        out.append(b)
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


def jedina_otazka(text):
    """Moje zpráva se ptá právě jednou a ta otázka začíná „Platí“ — pak jeho samotné „platí“ nemá jiný možný cíl.
    2026-12-29 (owner „ano, uprav kontrolu“; „plati bylo na vsechny protoze jsme je ladili zaroven“). Citované otázky se nepočítají."""
    holy = re.sub(r'„[^“”]*[“”]|"[^"\n]*"|\*[^*\n]+\*', ' ', text)
    if len(re.findall(r'\?', holy)) != 1:
        return False
    veta = re.split(r'[.!\n]', holy.split('?')[0])[-1]
    return norm(veta).lstrip('0123456789 ').startswith('plati')


def hole_plati(t):
    """Odpověď má samostatnou větu „platí“ („plati.“, „ano, platí“, „vše platí“) a mimo otázky žádné odmítnutí."""
    hole, slova = False, set()
    for cast, konec in re.findall(r'([^\n;!?]*?)((?<!\d)\.|[\n;!?]|$)', t):
        if konec == '?':
            continue
        k = [x for x in _kusy(cast)]
        slova |= set(x for x in k if isinstance(x, str))
        if 'plati' in k and all(x in SOUHLAS or x in VSE for x in k):
            hole = True
    return hole and not slova & NESOUHLAS


def verdikt(odpoved, cislo, jedina=False):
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
    if jedina and not out and hole_plati(t):
        return True
    slova = set(x for x in _kusy(t) if isinstance(x, str))
    if not re.search(r'\d', t) and slova & VSE and slova & SOUHLAS and '?' not in t:
        return not slova & (NESOUHLAS | PODMINKA)
    return None


def vyskyty(dily, cislo, soubory):
    """Každé místo, kde jsem všechny díly řádku ukázal pod číslem, s ownerovou nejbližší odpovědí → [(verdikt, odpověď, kde, čas)] po čase."""
    cile, nalez = [cisty(x) for x in dily if cisty(x)], []
    if not cile:
        return nalez
    for f in soubory:
        ukazano = jedina = False
        for kdo, text, cas in zpravy(f):
            if kdo == 'ja':
                if any(all(c in cisty(blok) for c in cile) for blok in pod_cisly(text).get(cislo, [])):
                    ukazano, jedina = True, jedina_otazka(text)
            elif ukazano:
                ukazano = False
                nalez.append((verdikt(text, cislo, jedina), text.strip()[:500], cas[:16].replace('T', ' ') + ' session ' + os.path.basename(f)[:8], cas))
    return sorted(nalez, key=lambda x: x[3])


def usek(text, cislo):
    """Všechno, co v mé zprávě patří k číslu: od jeho řádku po další číslo nebo nadpis (i přes prázdné řádky)."""
    out, bere = [], False
    for r in text.split('\n'):
        m = re.match(r'^\s*(?:\*\*)?(\d{1,3})[.)](?:\*\*)?\s', r) or re.match(r'^\s*\|\s*(\d{1,3})\s*\|', r)
        if m or r.startswith('#'):
            bere = bool(m) and int(m.group(1)) == cislo
        if bere:
            out.append(r)
    return '\n'.join(out)


def ukazka(text, cislo):
    """Chybějící části ukázky: „Vyjde:“ (co ze znění vznikne) a „Neprojde:“ (co ho porušuje), obojí s textem na témž nebo dalším řádku."""
    u = bez_hacku(usek(text, cislo)).replace('*', '')
    return [jm for jm, slova in (('Vyjde:', 'vyjde'), ('Neprojde:', 'neprojde')) if not re.search(r'(?m)^[\s>-]*' + slova + r'\b[^\n:]*:(?:[ \t]*\n){0,2}[ \t>-]*(?!vyjde|neprojde|podle|label)[^\s>-]', u)]


def bez_ukazky(dily, cislo, soubory):
    """Co chybí v mé poslední zprávě, kde to znění pod číslem stojí."""
    cile, posl = [cisty(x) for x in dily if cisty(x)], None
    for f in soubory:
        for kdo, text, cas in zpravy(f):
            if kdo == 'ja' and any(all(c in cisty(b) for c in cile) for b in pod_cisly(text).get(cislo, [])) and (not posl or cas >= posl[0]):
                posl = (cas, text)
    return ukazka(posl[1], cislo) if posl else ['Vyjde:', 'Neprojde:']


def hledej(dily, cislo, soubory):
    """Jeho poslední slovo k tomu textu pod tím číslem (odpovědi, které se čísla netýkají, se nepočítají) — pozdější „uprav“ ruší dřívější „platí“."""
    v = vyskyty(dily, cislo, soubory)
    k_cislu = [x for x in v if x[0] is not None]
    return (k_cislu or v or [None])[-1]


def radky_kostry():
    p = subprocess.run(['node', ROOT + '/scripts/verify_kostra_v4.js', '--radky'], capture_output=True, text=True, encoding='utf-8', cwd=ROOT)
    return json.loads(p.stdout)


def nacti():
    return json.load(io.open(ANO, encoding='utf-8'))


def over(zaznamy, soubory, radky):
    """Text se bere ze SOUBORU karty (podle otisku), ne ze záznamu — ručně napsaný záznam nepřenese cizí „platí“ na jiný řádek."""
    podle = {r['otisk']: r for r in radky}
    vady = []
    for otisk, z in zaznamy.items():
        sid = z.get('kde', '').split('session ')[-1].strip()
        mistni = [f for f in soubory if sid and os.path.basename(f).startswith(sid)]
        if not mistni or otisk not in podle:
            continue                                  # přepis tu není (ověřil nástroj při zápisu), nebo řádek už takhle v kartě nestojí
        # záznam drží, když v tom přepisu to „platí“ opravdu zaznělo (pozdější zopakování v účtence ho neruší)
        if not any(x[0] is True for x in vyskyty(casti(podle[otisk]['text']), int(z.get('cislo', 0)), mistni)):
            vady.append('%s (%s · %s): v přepisu nenacházím text řádku pod číslem %s s ownerovým „platí“' % (otisk, z.get('karta'), z.get('radek'), z.get('cislo')))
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

    R = '| person | The reading says "you" only where the image gave the reader a role (H208, R-6) | ✅ |'
    V = casti(R)
    A, B = '1. **reading** — One reading of one rune, four sentences in an image.', '3. **closing** — The last sentence is a point.'
    T = 'The reading says "you" only where the image gave the reader a role.'
    Z = ('ja', A + '\n2. **person** — ' + T + '\n' + B)
    P = [('číslo a platí', [Z, ('owner', '1 platí, 2 platí, 3 uprav')], True), ('verdikt za skupinou', [Z, ('owner', '1, 2 plati')], True),
         ('verdikt před čísly', [Z, ('owner', 'plati 1 a 2')], True), ('rozsah', [Z, ('owner', '1-3 platí')], True), ('všechny platí', [Z, ('owner', 'všechny platí')], True),
         ('holé ano nestačí', [Z, ('owner', 'ano')], False), ('platí, ale', [Z, ('owner', '2 platí, ale zkrať to')], False), ('uprav', [Z, ('owner', '2 uprav')], False),
         ('jen jiné číslo', [Z, ('owner', '1 platí')], False), ('zpráva jiné session', [Z, ('jina', '2 platí')], False), ('úloha na pozadí', [Z, ('uloha', '2 platí')], False),
         ('vložený text', [Z, ('owner', '<pasted_content id="x">2 platí</pasted_content id="x"> co s tim?')], False),
         ('odpověď přišla po jiné zprávě', [Z, ('owner', 'počkej'), ('owner', '2 platí')], False), ('notifikace mezi tím nevadí', [Z, ('ja', 'Na serveru.'), ('owner', '2 platí')], True),
         ('věta pod jiným číslem', [('ja', '5. person — ' + T), ('owner', '2 platí')], False), ('tabulka', [('ja', '| 2 | person | ' + T + ' |'), ('owner', '2 ano')], True),
         ('český překlad místo textu karty', [('ja', '2. **osoba** — Čtení říká „ty“ jen tam, kde obraz dal čtenáři roli.'), ('owner', '2 platí')], False),
         ('jen část řádku', [('ja', '2. ' + T), ('owner', '2 platí')], False), ('o slovo jiný text', [('ja', '2. **person** — ' + T.replace('only', 'mostly')), ('owner', '2 platí')], False),
         ('text přes víc řádků', [('ja', '2. **person**\n   The reading says "you" only where\n   the image gave the reader a role.'), ('owner', '2 platí')], True),
         ('text mimo číslo se nepočítá', [('ja', '2. **person**\n\n' + T), ('owner', '2 platí')], False),
         ('„není dobré, ostatní platí“', [Z, ('owner', '2 není dobré, ostatní platí')], False), ('otázka', [Z, ('owner', '2 platí?')], False),
         ('číslo s tečkou', [Z, ('owner', '2. platí')], True), ('úvodní ano', [Z, ('owner', 'ano, 2 uprav')], False), ('uprav jiné', [Z, ('owner', 'platí 2, uprav 3')], True),
         ('platí jiné', [Z, ('owner', 'platí 1, uprav 2')], False), ('pozdější uprav ruší', [Z, ('owner', '2 platí'), Z, ('owner', '2 uprav')], False),
         ('účtenka s jinou odpovědí neruší', [Z, ('owner', '2 platí'), Z, ('owner', 'dobře, pokračuj')], True),
         ('„ano“ jako začátek hovoru', [Z, ('owner', '2. ano to že ji definuje tím čím není je nejhorší')], False), ('ano za ano', [Z, ('owner', '1. ano 2. ano 3.ano')], True)]
    J = ('ja', A + '\n2. **person** — ' + T + '\n' + B + '\n\nPlatí všech osm? Stačí napsat „vše platí“.')
    D = ('ja', J[1] + '\n4. Mám postavit kontrolu?')
    P += [('jediná otázka: holé platí', [J, ('owner', 'jak to ze? plati. bude to fungovat na sol 6?')], True),
          ('jediná otázka: ano, platí', [J, ('owner', 'ano. platí.')], True), ('dvě otázky: holé platí nestačí', [D, ('owner', 'platí.')], False),
          ('bez mé otázky holé platí nestačí', [Z, ('owner', 'platí.')], False), ('jediná otázka: neplatí', [J, ('owner', 'neplati. plati.')], False),
          ('jediná otázka: platí jako otázka', [J, ('owner', 'platí?')], False), ('jediná otázka: platí, ale', [J, ('owner', 'platí, ale zkrať to.')], False),
          ('jediná otázka: platí jen k jinému číslu', [J, ('owner', '1 platí')], False), ('jediná otázka: „platí“ uvnitř věty', [J, ('owner', 'nevim jestli to plati u vseho.')], False)]
    sel = []
    for jm, pol, cekano in P:
        pis(pol)
        n = hledej(V, 2, [f])
        if bool(n and n[0]) != cekano:
            sel.append(jm)
    pis([Z, ('owner', '2 platí')])
    z = {'x': {'karta': 'k', 'radek': 'r', 'veta': T, 'cislo': 2, 'kde': '2026-12-25 10:01 session aaaaaaaa'}}
    if over(z, [f], [{'otisk': 'x', 'text': R}]) or not over(z, [f], [{'otisk': 'x', 'text': '| person | A rule nobody saw | ✅ |'}]):
        sel.append('--over: poctivý záznam projde, cizí text pod jeho záznamem ne')
    if casti('| person | x | ✅ also never ask twice |') != ['person', 'x', '✅ also never ask twice']:
        sel.append('pravidlo schované v buňce stavu')
    X = '2. **person** — ' + T + '\n\n   **Vyjde:** *You hold the log.*\n\n   **Neprojde:** *You are tired.*\n\n3. jiné'
    U = [('ukázka celá', X, []), ('bez ukázky', '2. ' + T, ['Vyjde:', 'Neprojde:']), ('bez protipříkladu', X.replace('**Neprojde:** *You are tired.*', ''), ['Neprojde:']),
         ('prázdné „Vyjde:“', X.replace(' *You hold the log.*', ''), ['Vyjde:']), ('ukázka u jiného čísla', '2. ' + T + '\n3. x\n\n   Vyjde: a\n   Neprojde: b', ['Vyjde:', 'Neprojde:'])]
    for jm, tx, cekano in U:
        if ukazka(tx, 2) != cekano:
            sel.append(jm + ' → ' + str(ukazka(tx, 2)))
    pis([('ja', X), ('owner', '2 platí')])
    if bez_ukazky(casti('| person | ' + T + ' | ✅ |'), 2, [f]):
        sel.append('ukázka v přepisu nenalezena')
    if sel:
        print('FAIL  ano.py --test: ' + ' · '.join(sel)); sys.exit(1)
    print('OK    ano.py --test: %d případů' % (len(P) + 3 + len(U)))


def main():
    a = sys.argv[1:]
    if '--test' in a:
        return test()
    soubory = glob.glob(PREPISY + '/*/*.jsonl')
    if '--over' in a:
        vady = over(nacti().get('ano', {}), soubory, radky_kostry())
        for x in vady:
            print('FAIL  ' + x)
        print('OK    ano.py --over: záznamy „ano“ sedí s přepisy' if not vady else '')
        sys.exit(1 if vady else 0)
    if not a or a[0] != 'zapis':
        print('použití: ano.py zapis --otisk <otisk> --cislo N · --over · --test'); sys.exit(1)
    opt = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else None
    otisk, cislo = opt('--otisk'), opt('--cislo')
    if not (otisk and cislo):
        print('chybí --otisk nebo --cislo'); sys.exit(1)
    radek = next((r for r in radky_kostry() if r['otisk'] == otisk), None)
    if not radek:
        print('STOP: řádek s otiskem %s teď mezi platnými není — napřed ho v kartě uprav a odznač 🔶, otisk vypíše node scripts/verify_kostra_v4.js' % otisk); sys.exit(1)
    veta = ' — '.join(casti(radek['text']))
    n = hledej(casti(radek['text']), int(cislo), soubory)
    if not n:
        print('STOP: v žádné mé zprávě nestojí pod číslem %s anglický text řádku (s ownerovou odpovědí za ním):\n%s' % (cislo, veta)); sys.exit(1)
    if not n[0]:
        print('STOP: owner číslo %s nepotvrdil. Jeho odpověď (%s):\n%s' % (cislo, n[2], n[1])); sys.exit(1)
    chybi = bez_ukazky(casti(radek['text']), int(cislo), soubory)
    if chybi:
        print('STOP: u čísla %s chybí ukázka (%s). Znění bez výstupu se ownerovi ke schválení nedává (H341, H369): ukaž pod číslem „Vyjde:“ a „Neprojde:“ a zeptej se znovu.' % (cislo, ' a '.join(chybi))); sys.exit(1)
    # H370: definice, podle které se píše text, napřed potřebuje zkoušku téhož znění (pravidlo i důvod v zkousky_v4.js)
    # H371: a každý řádek, i v pravidla-textu.json, napřed porovnat s ostatními pravidly
    karta = radek['kde'].split('/')[-1].split('#')[0]
    if karta.endswith(('.md', '.json')):
        z = subprocess.run(['node', os.path.join(ROOT, 'scripts', 'utils', 'zkousky_v4.js'), '--pro', karta, radek['radek']], capture_output=True, text=True, encoding='utf-8')
        if z.returncode:
            print('STOP: ' + ((z.stdout or z.stderr).strip() or 'zkousky_v4.js spadl bez hlášky')); sys.exit(1)
    d = nacti()
    d.setdefault('ano', {})[otisk] = {'karta': radek['kde'].split('/')[-1], 'radek': radek['radek'], 'veta': veta, 'cislo': int(cislo), 'odpoved': n[1], 'kde': n[2]}
    io.open(ANO, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
    print('zapsáno „ano“: %s · %s\n  text %s: %s\n  owner (%s): %s' % (radek['kde'].split('/')[-1], radek['radek'], cislo, veta, n[2], n[1]))


if __name__ == '__main__':
    main()
