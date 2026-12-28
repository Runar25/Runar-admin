# -*- coding: utf-8 -*-
# UserPromptSubmit: OZNÁMENÍ ZMĚN SYSTÉMU od jiných session.
#
# PROČ (owner 2026-11-26 po stavbě karty a knihy selhání: „ostatní session o tom vždy také musí vědět, pokud dochází k těmto úpravám“):
#   Session pracují souběžně nad JEDNÍM pracovním stromem. Když jedna změní pravidla, hooky nebo paměť, ostatní se to dozvěděly jen při
#   startu nebo compactu (karta ukazuje nadpisy DECISIONS) — běžící session jela dál podle starého. Zpráva přes SendMessage závisí na
#   tom, jestli si na ni session vzpomene a jestli příjemce běží (2026-11-25 Runar-tune nedosažitelná).
#   Proto to dělá stroj: při každé zprávě ownera hook porovná HEAD s tím, co session už viděla, a vypíše commity cizích lane do
#   systémových cest + nové nadpisy v RUNAR_DECISIONS.md. Zdroj je `git log` (stav vlastní git, §20) — žádný zvláštní seznam oznámení.
#
# Viděno: ~/.claude/runar-lane/<session>.videno (hash HEAD). Bez něj (session běží od dřív) se bere čas startu session (vznik přepisu).
# Vlastní lane (z ~/.claude/runar-lane/<session>.txt, píše karta runar-context.py) se vynechá — své změny session zná.
# Hook nesmí spadnout ani zdržet: cokoli selže → prázdný výstup.
import io, json, os, subprocess, sys, datetime, time

REPO = os.environ.get('RUNAR_ROOT') or r'C:\Users\zkuku\Downloads\Runar-admin'
LANE_DIR = os.environ.get('RUNAR_LANE_DIR') or os.path.join(os.path.expanduser('~'), '.claude', 'runar-lane')
STROP = 3000
# Co je „systém“: pravidla, hooky, paměť, mapa pravidel, nástroje commitu, slovník slov a zdrojů pro model, rozhodnutí.
SYSTEM = ['CLAUDE.md', 'hooks', 'memory', 'RUNAR_DECISIONS.md', 'scripts/utils/pravidla_mapa.json', 'scripts/utils/pravidla_pri_dotyku.py',
          'scripts/utils/commit_vlastni.py', 'docs/kostra/slova.json', 'docs/kostra/kostra.json', 'docs/projekt-mapa.md']


from _mene_textu import mene_textu   # vypínač „týden s méně textem“ (owner 2026-12-25)


def git(*a):
    r = subprocess.run(['git'] + list(a), cwd=REPO, capture_output=True, text=True, encoding='utf-8', timeout=6)
    return r.stdout if r.returncode == 0 else ''


def cti(p):
    try:
        return io.open(p, encoding='utf-8').read().strip() or None
    except Exception:
        return None


def zapis(p, t):
    try:
        os.makedirs(os.path.dirname(p), exist_ok=True)
        io.open(p, 'w', encoding='utf-8').write(t)
    except Exception:
        pass


def oznameni(hook):
    sid = str(hook.get('session_id') or '').replace('/', '_').replace('\\', '_')
    if not sid:
        return ''
    head = git('rev-parse', 'HEAD').strip()
    if not head:
        return ''
    videno_p = os.path.join(LANE_DIR, sid + '.videno')
    videno = cti(videno_p)
    if videno == head:
        return ''
    if videno and git('cat-file', '-t', videno).strip() == 'commit':
        rozsah = [videno + '..' + head]
    else:
        # Bez „viděno“ (session běží z doby před kartou, která ho píše) se bere start session, ale nejvýš 6 h zpět: obnovená session má
        # přepis starý týdny a 2026-11-26 tak dostala 840 commitů (všechno od vzniku přepisu) místo oznámení.
        tp = hook.get('transcript_path')
        try:
            t0 = os.path.getctime(tp) if tp and os.path.isfile(tp) else None
            start = datetime.datetime.fromtimestamp(max(t0, time.time() - 6 * 3600)).isoformat(timespec='seconds') if t0 else None
        except Exception:
            start = None
        if not start:
            zapis(videno_p, head)
            return ''
        rozsah = ['--since=' + start, head]
    lane = cti(os.path.join(LANE_DIR, sid + '.txt'))
    radky = []
    for l in git('log', '--no-merges', '--format=%h\t%an\t%ad\t%s', '--date=short', *rozsah, '--', *SYSTEM).splitlines():
        h, an, ad, s = (l.split('\t') + ['', '', '', ''])[:4]
        if lane and an == lane:
            continue
        radky.append('  ' + ad + ' ' + h + ' ' + an + ': ' + (s if len(s) <= 150 else s[:147] + '…'))
    roz = []
    if radky:
        diff = git('log', '--no-merges', '-p', '--format=', *rozsah, '--', 'RUNAR_DECISIONS.md')
        roz = [x[4:].strip() for x in diff.splitlines() if x.startswith('+## ')]
    zapis(videno_p, head)
    if not radky:
        return ''
    if mene_textu():   # jeden řádek: nejnovější změna, počet ostatních a kde je najít
        dalsi = len(radky) - 1
        return ('⚠️ ZMĚNA SYSTÉMU od jiné session: ' + radky[0].strip()[:170]
                + (' · a dalších ' + str(dalsi) + ': git log ' + ' '.join(rozsah) + ' -- ' + 'CLAUDE.md hooks memory RUNAR_DECISIONS.md' if dalsi else ''))
    t = ('⚠️ ZMĚNA SYSTÉMU od jiné session (od tvého posledního pohledu) — platí i pro tebe:\n' + '\n'.join(radky[:15])
         + ('\n  …a dalších ' + str(len(radky) - 15) if len(radky) > 15 else ''))
    if roz:
        t += '\nNOVÁ ROZHODNUTÍ v RUNAR_DECISIONS.md:\n' + '\n'.join('  - ' + (x if len(x) <= 160 else x[:157] + '…') for x in roz[:8])
    t += ('\nNež budeš pokračovat: přečti, co se tě týká (`git show --stat <hash>`, záznam v DECISIONS). Mění-li to tvou rozdělanou práci'
          ' nebo to, co jsi ownerovi slíbil, řekni mu to.')
    return t if len(t) <= STROP else t[:STROP - 20] + '\n…(zkráceno)'


# CO UŽ K TÉHLE ZPRÁVĚ MÁME (2026-12-01, CODE-tune, owner „jde to udělat ještě lépe?“ k systému dokumentů; předtím 2026-11-28: „já to hledat
# nebudu, vy to hledáte na můj dotaz … vy si nic nepamatujete“). uz_vime vynucoval Stop hook jen PŘED NÁVRHEM — na ownerovu otázku
# („co jsme řekli o …“) mohla session odpovědět z hlavy. Teď se ke každé zprávě ownera hledá samo: slova = kmeny() z hooku pravidel
# (vzácná slova ≥ 5 písmen bez běžných, jedna funkce pro oba hooky), uz_vime --strucne = 8 nejlepších míst napříč kánonem, laby, zdroji
# a jeho dřívějšími slovy. Krátké zprávy („ano“, „pokračuj“, „7. ano“) se nehledají. Selže-li cokoli, zpráva projde bez toho (hook nesmí zdržet).
def souvislosti(hook):
    from _zprava import vlastni_slova
    prompt = vlastni_slova(hook.get('prompt'))  # P11 (docs/audit/2026-12-15-pravidla-pro-texty): dřív startswith('<') přeskočil i ownerovu zprávu začínající vloženým textem
    if not prompt:
        return ''
    try:
        sys.path.insert(0, os.path.join(REPO, 'scripts', 'utils'))
        from pravidla_pri_dotyku import kmeny
        km = kmeny(prompt)
    except Exception:
        return ''
    if len(km) < 3:
        return ''
    try:
        r = subprocess.run(['node', os.path.join(REPO, 'scripts', 'utils', 'uz_vime.js')] + km[:7] + ['--strucne', '--bez-db'],
                           cwd=REPO, capture_output=True, text=True, encoding='utf-8', timeout=25)
    except Exception:
        return ''
    out = (r.stdout or '').strip()
    if '## NEJLEPŠÍ NÁLEZY' not in out:
        return ''
    out = out[out.index('## NEJLEPŠÍ NÁLEZY'):]
    out = out if len(out) <= 2600 else out[:2580] + '\n…'
    return ('CO UŽ K TÉHLE ZPRÁVĚ OWNERA MÁME (hledáno samo: uz_vime ' + ' '.join(km[:7]) + ') — než odpovíš nebo navrhneš, podívej se na to; '
            'víc: node scripts/utils/uz_vime.js <pojmy>\n' + out)


def spouste_zpravy(hook):
    # 2026-12-03 (CODE-tune, plán docs/audit/2026-12-03-pravidla-jeden-domov/PLAN.md): paměť s `spoust_zprava: <regex>` v hlavičce se
    # přidá do kontextu, když na regex sedí příchozí zpráva — ownerova i od jiné session (<cross-session-message …>). Neblokuje.
    import re as _re
    txt = str(hook.get('prompt') or '')
    if not txt.strip():
        return ''
    d = os.path.join(REPO, 'memory')
    out = []
    for f in sorted(os.listdir(d)):
        if not f.endswith('.md'):
            continue
        try:
            t = open(os.path.join(d, f), encoding='utf-8').read().replace('\r', '')
        except Exception:
            continue
        hl = _re.match(r'^---\n([\s\S]*?)\n---\n', t)
        sz = _re.search(r'^spoust_zprava:\s*(.+)$', hl.group(1), _re.M) if hl else None
        if not sz:
            continue
        try:
            if not _re.search(sz.group(1).strip().strip("'\""), txt):
                continue
        except _re.error:
            continue
        telo = t[hl.end():].strip()
        out.append('── paměť ' + f[:-3] + ' (spoušť: zpráva)\n' + (telo if len(telo) <= 1500 else telo[:1480] + '\n…'))
    return ('PRAVIDLA Z PAMĚTI K TÉHLE ZPRÁVĚ (spouště v hlavičkách pamětí):\n\n' + '\n\n'.join(out)) if out else ''


# KOSTRA V4 K TOMU, O ČEM OWNER PÍŠE (2026-12-06, CODE-read, kniha selhání 2026-12-06-211743: „pokud to nevíš, tak je asi chyba, že tě nic nenutí si to
# přečíst, když je potřeba“). souvislosti() hledá podle vzácných slov a u zprávy bez diakritiky našla staré texty, ne platný řádek. Tady se k pojmu
# vypíše ŽIVÝ řádek kostry (nic se neopisuje, §20); řádek, který v kostře není, se ohlásí. Lane CODE-read (V4) vždy, ostatní jen když zpráva jmenuje
# sféru, V4 nebo kostru (CODE-tune 2026-12-08, kniha selhání 2026-12-08-210043: owner se ptal na runu dne V4 session CODE-tune, hook mlčel a odpověď
# zaměnila sféru za její obraz). Obraz, Ask a deník samy o sobě u ostatních lane znamenají dnešní appku, ne V4.
KOSTRA = 'docs/eval/2026-11-26-v4-sfery/kostra-v4.md'
KARTY = 'docs/eval/2026-11-26-v4-sfery/kostra-v4/'
# 2026-12-13 (CODE-tune): kostra je rozcestník + karty pojmů. Hook k pojmu vypíše STAV a „co to je“ jeho karty a pošle ji přečíst celou —
# karta je úplná (v appce dnes, platí ve V4, hluchá místa). Výklady tu do 2026-12-13 chyběly: owner o nich mluvil s CODE-read dva dny
# a nic nepřipomnělo, že patří do kostry (kostra-stavba-navrh.md oddíl 1).
KOSTRA_POJMY = [
    (r'denn\w* run|run\w* dne|rune of the day', ['runa-dne.md']),
    (r'myslenk|✦', ['myslenka.md']),
    (r'\bsfer|napeti', ['sfery-a-obrazy.md', 'single.md']),
    (r'\bobraz(y|u|e|em|ech|um)?\b|lidsk\w* situac|vrstv|rchetyp|\bkenaz', ['sfery-a-obrazy.md']),
    (r'\b[1-4]\.? ?vet|druh\w* vet|treti vet|ctvrt\w* vet|vet\w* [1-4]|posun|\bsingl', ['single.md']),
    (r'zrcadl', ['zrcadlo.md']),
    (r'lucern|\bask\w*', ['lucerna.md']),
    (r'denik|souhrn|tyden|tydne', ['navrat.md']),
    (r'emoc|nalad|stav\w* mysl', ['emoce.md']),
    (r'vyklad|spread|kompas|\bnorn|\bkriz|podkov|yggdrasil', ['vyklady.md']),
    (r'slep\w* ctena|meritk|soudc', ['mereni.md']),
    # 2026-12-14 (owner „v kostře nám chybí životní runa!“): karta vznikla až teď; rozbor jména je u ní jako otevřená otázka
    (r'zivotn\w* run|life ?rune|lifsrun|rozbor\w* jmen', ['zivotni-runa.md']),
]


def _karta(soubor):
    t = (cti(os.path.join(REPO, KARTY + soubor)) or '').replace('\r', '')
    if not t:
        return '⚠️ karta ' + KARTY + soubor + ' neexistuje — oprav KOSTRA_POJMY v hooks/claude/runar-oznameni.py'
    radky = t.split('\n')
    nadpis = radky[0].lstrip('# ').strip()
    vyber = [r for r in radky if r.startswith('**State:**') or r.startswith('**What it is:**')]
    return '▸ ' + nadpis + ' — přečti celou: ' + KARTY + soubor + '\n  ' + '\n  '.join(vyber)


def kostra_v4(hook):
    import re as _re, unicodedata
    txt = str(hook.get('prompt') or '')
    if not txt.strip() or _re.match(r'\s*<(?!pasted_content)', txt):
        return ''
    lane = cti(os.path.join(LANE_DIR, str(hook.get('session_id') or '') + '.txt'))
    ploche = ''.join(c for c in unicodedata.normalize('NFD', txt.lower()) if not unicodedata.combining(c))
    if lane != 'CODE-read' and not _re.search(r'\bsfer|\bv4\b|\bkostr', ploche):
        return ''
    chci = []
    for vzor, karty in KOSTRA_POJMY:
        if _re.search(vzor, ploche):
            chci += [k for k in karty if k not in chci]
    radky = (cti(os.path.join(REPO, KOSTRA)) or '').replace('\r', '').split('\n')
    if not chci and not _re.search(r'kostr|nezarazen|na stole', ploche):
        return ''
    out = []
    for z in ['- **Circle**', '- **Tested on Kenaz**']:   # 2026-12-16: rozcestník je EN (H169)
        i = next((k for k, r in enumerate(radky) if r.startswith(z)), None)
        if i is None:
            out.append('⚠️ řádek „' + z + '“ v rozcestníku kostry není — oprav hooks/claude/runar-oznameni.py')
            continue
        blok = [radky[i]]
        while i + len(blok) < len(radky) and radky[i + len(blok)].startswith('  '):
            blok.append(radky[i + len(blok)])
        out.append(' '.join(x.strip() for x in blok))
    out += [_karta(k) for k in chci]
    stul = [r for r in radky if r.startswith('| ') and not r.startswith('| what |') and not r.startswith('| — |')]
    i = next((k for k, r in enumerate(radky) if r.startswith('## On the table')), None)
    if i is not None:
        j = next((k for k in range(i + 1, len(radky)) if radky[k].startswith('## ')), len(radky))
        stul = [r for r in radky[i:j] if r.startswith('| ') and not r.startswith('| what |') and not r.startswith('| — |')]
        if stul:
            out.append('NA STOLE (rozcestník): ' + ' · '.join(stul))
    return ('KOSTRA V4 K TOMU, O ČEM OWNER PÍŠE (rozcestník ' + KOSTRA + ' + karty ' + KARTY + ') — odpověz a navrhuj podle karty; '
            'když jí ownerova zpráva odporuje, řekni to a oprav řádek KARTY, nestav vedle ní nic nového. Pracuješ-li na pojmu, dej kartě '
            '**State:** MOVING → odkaz na lab; nový pojem bez karty = řádek „On the table“. Než z ownerovy zprávy cokoli zapíšeš: '
            'python -X utf8 scripts/utils/citace_ownera.py --ukaz "<jeho slova>" (celá zpráva, na co odpovídal, jestli to nebyla otázka nebo '
            'text Gemini); co není jasné, se napřed zeptej:\n' + '\n'.join(out))


# RUNA VE ZPRÁVĚ (2026-12-20, owner: „vsechno musi byt zapsane tak ze ho ostatni session automaticky najdou kdy se jen dotknout JERA!“).
# Zpráva (ownerova i od jiné session), která jmenuje runu se záznamem pokusů docs/runy/<runa>.zkouseno.md, dostane odkaz na záznam a heslo
# s počtem řádků. Při zápisu textu o runě záznam ukáže pravidla_pri_dotyku.py (oblasti_run) — tady jen, ať session ví dřív, než odpoví.
def runy_ve_zprave(hook):
    import re as _re
    txt = str(hook.get('prompt') or '')
    if not txt.strip():
        return ''
    d = os.path.join(REPO, 'docs', 'runy')
    try: soubory = sorted(os.listdir(d))
    except Exception: return ''
    sys.path.insert(0, os.path.join(REPO, 'scripts', 'utils'))
    from pravidla_pri_dotyku import vzor_runy, souhrn_runy   # jeden vzor jména a jeden souhrn runy pro oba hooky
    out = []
    for f in soubory:
        m = _re.match(r'^([a-z]+)\.zkouseno\.md$', f)
        if not m or not _re.search(vzor_runy(m.group(1)), txt):
            continue
        if len(out) >= 3:   # víc run v jedné zprávě: souhrn jen u prvních tří, ať kontext nezaplaví
            out.append('▸ ' + m.group(1).capitalize() + ': souhrn vynechán (víc run ve zprávě) — docs/runy/' + f)
            continue
        out.append('▸ ' + m.group(1).capitalize() + '\n' + souhrn_runy(m.group(1)))
    if not out:
        return ''
    return ('RUNA VE ZPRÁVĚ — stav a co owner už schválil; než o runě odpovíš nebo něco navrhneš, přečti celý záznam (co v něm je, není nové):\n'
            + '\n\n'.join(out))


# VADA PODOBY Z MINULÉ ZPRÁVY (2026-12-25, krok 1 nápravy): kontrola zpráv při méně textu zprávu nevrací (owner ji už vidí), jen vadu uloží
# do ~/.claude/runar-lane/<session>.vady. Tady se jednou připomene a smaže.
def vady_minule(hook):
    sid = str(hook.get('session_id') or '').replace('/', '_').replace('\\', '_')
    p = os.path.join(LANE_DIR, sid + '.vady')
    v = cti(p) if sid else None
    if not v:
        return ''
    try:
        os.remove(p)
    except Exception:
        pass
    return 'VADA V MÉ MINULÉ ZPRÁVĚ (neposílej ji znovu, v téhle se jí vyhni; chybí-li ownerovi otázka nebo cesta, doplň ji): ' + v[:600]


def bez_kontroly(hook):
    try:
        from _bez_kontroly import nove, provoz
        return '\n'.join(x for x in (nove(hook, LANE_DIR), provoz(hook, LANE_DIR)) if x)
    except Exception as e:
        return 'HLÍDAČ SELHAL — nejde přečíst, co proběhlo bez kontroly (' + repr(e)[:120] + '): oprav hooks/claude/_bez_kontroly.py'


def main():
    try:
        raw = sys.stdin.read() if not sys.stdin.isatty() else ''
        hook = json.loads(raw) if raw.strip() else {}
        t = oznameni(hook)
    except Exception:
        t, hook = '', {}
    t = '\n'.join(x for x in (bez_kontroly(hook), t) if x)
    if mene_textu():   # paměť podle spouště, runy, „co už víme“ a kostra V4 se nepřidávají
        try:
            vm = vady_minule(hook)
        except Exception:
            vm = ''
        t = '\n'.join(x for x in (t, vm) if x)
        if t:
            sys.stdout.write(json.dumps({'hookSpecificOutput': {'hookEventName': 'UserPromptSubmit', 'additionalContext': t}}, ensure_ascii=False))
        return
    try:
        sv = souvislosti(hook)
    except Exception:
        sv = ''
    if sv:
        t = (t + '\n\n' + sv) if t else sv
    try:
        sp = spouste_zpravy(hook)
    except Exception:
        sp = ''
    if sp:
        t = (t + '\n\n' + sp) if t else sp
    try:
        rv = runy_ve_zprave(hook)
    except Exception:
        rv = ''
    if rv:
        t = (t + '\n\n' + rv) if t else rv
    try:
        kv = kostra_v4(hook)
    except Exception:
        kv = ''
    if kv:
        t = (kv + '\n\n' + t) if t else kv
    if t:
        sys.stdout.write(json.dumps({'hookSpecificOutput': {'hookEventName': 'UserPromptSubmit', 'additionalContext': t}}, ensure_ascii=False))


if __name__ == '__main__':
    main()
