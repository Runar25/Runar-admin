# -*- coding: utf-8 -*-
# post-commit: uklidi po sobe MINU, kterou vyrabi pre-commit hook.
#
# PROC: pre-commit bumpne `v2/sw.js` a nastaguje ho (`git add`). Kdyz se pak commituje
# s pathspec (`git commit -- <cesty>` bez sw.js — a tak se v tomhle repu commituje vzdy,
# protoze strom sdili tri session), zustane v INDEXU jina verze nez v HEAD. Presne z tohohle
# stavu vznikl 2026-08-02 produkcni downgrade v249->v248: holy commit jine session ten stary
# blob sebral a klientum se servirovala stara cache.
#
# Uklid je bezpecny: `git restore --staged` meni JEN index, obsah souboru v pracovnim strome
# se nedotkne. Hlida to ㉞ (verify_shared_tree.js) — tenhle hook je oprava priciny, kontrola
# je pojistka pro pripad, ze hook nekdo nema nainstalovany.
import os
import subprocess

REPO = subprocess.run(['git', 'rev-parse', '--show-toplevel'],
                      capture_output=True, text=True).stdout.strip()
if not REPO:
    raise SystemExit(0)

SW = 'v2/sw.js'
# 2026-10-15 (CODE-read, kolo 4 — souběh): i v2/runar-verze.js. Pre-commit ho od 2026-10-11 generuje a git-adduje stejně jako sw.js,
# takže po každém pathspec commitu s JS zůstal v indexu pozadu (nalezeno: index v686, HEAD i strom v688 — `MM` v git status, který
# vypadá jako cizí staged práce). Pokusem v čistém repu ověřeno: soubor, který hook přidá při pathspec commitu, hlavní index nedostane.
GENEROVANE = [SW, 'v2/runar-verze.js']
# 2026-12-02 (CODE-tune): i balík promptu pro server. Pre-commit ho od 2026-10-21 přegeneruje a git-adduje, kdykoli commit nese zdroj
# promptu — a po pathspec commitu zůstal v hlavním indexu starý (3× za 2026-12-01/02: `MM prompt_skladani.mjs`, staged diff vracel změnu;
# holý commit by na server poslal starý prompt). Číslo verze nenese → srovnává se OBSAH: index ≠ HEAD a soubor ve stromě = HEAD
# znamená zastaralý index, ne cizí rozdělanou práci (ta by měla strom jiný než HEAD) — jen pak se index srovná.
GENEROVANE_OBSAH = ['supabase/functions/_shared/prompt_skladani.mjs',
                    # 2026-12-20 (CODE-tune): stav run a blok schválených textů v hesle — pre-commit je skládá z indexu (stav_runy.js), zkouška
                    # ve worktree: po pathspec commitu `MM docs/kostra/stav-run.md`. Hesla, která commit změnil, se přidají níž.
                    'docs/kostra/stav-run.md',
                    # 2026-12-20 (CODE-tune): přehled BACKLOGu, skládá ho pre-commit z indexu (backlog_prehled.js)
                    'docs/stav/backlog-prehled.md']


def verze(text):
    import re
    m = re.search(r'v(\d+)', text or '')
    return int(m.group(1)) if m else None


def git(args):
    r = subprocess.run(['git'] + args, cwd=REPO, capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def blob(args):
    out = git(args)
    return out.strip() if out else None


_v_commitu = (git(['diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD']) or '').split()
for soubor in GENEROVANE_OBSAH + [z for z in _v_commitu if z.startswith('docs/runy/') and z.endswith('.md') and not z.endswith('.zkouseno.md')]:
    head, index = blob(['rev-parse', 'HEAD:' + soubor]), blob(['rev-parse', ':' + soubor])
    strom = blob(['hash-object', '--', soubor]) if os.path.exists(os.path.join(REPO, soubor)) else None
    if head and index and strom and index != head and strom == head:
        subprocess.run(['git', 'restore', '--staged', soubor], cwd=REPO, capture_output=True, text=True)
        print('[hook] %s: index mel starsi obsah nez HEAD — index srovnan (obsah souboru nedotcen)' % soubor)

# 2026-12-03 (CODE-tune, owner „14. proveď podle návrhu“; memory nasazuj-claude-proxy-sam): commit, který mění prompt na serveru, potřebuje
# nasazení claude-proxy — owner dal trvalé zmocnění (DECISIONS 2026-12-03 (1)) a pravidlo se do session samo nedostane, proto připomínka tady.
_zmeny = (git(['diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD']) or '').split()
if any(z == 'supabase/functions/_shared/prompt_skladani.mjs' or z.startswith('supabase/functions/claude-proxy/') for z in _zmeny):
    print('[hook] commit mění prompt / claude-proxy → po pushi nasaď: supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror '
          '--no-verify-jwt, pak python -X utf8 scripts/utils/nasazene_vs_repo.py claude-proxy a ownerovi verzi promptu a SW (memory nasazuj-claude-proxy-sam)')

for soubor in GENEROVANE:
    head = verze(git(['show', 'HEAD:' + soubor]))
    index = verze(git(['show', ':' + soubor]))
    if head and index and head != index:
        subprocess.run(['git', 'restore', '--staged', soubor], cwd=REPO,
                       capture_output=True, text=True)
        print('[hook] %s: index mel v%s proti HEAD v%s — index srovnan '
              '(obsah souboru nedotcen)' % (soubor, index, head))
