#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# hooks/install-hooks.py — nainstaluje git hooks pro tento repozitář
# Použití: python hooks/install-hooks.py
# Spustit po každém git clone nebo pokud hook přestane fungovat.

import os, sys, stat, shutil

REPO      = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOOKS_DIR = os.path.join(REPO, '.git', 'hooks')
# pre-commit = rychlé (IS lint + SW bump) · pre-push = smoke brána (~14 s)
# post-commit = srovná index u sw.js, aby po pathspec commitu nezůstala mina
# commit-msg (2026-12-03) = zpráva nesmí být kopií minulého commitu (zablokovaný příkaz nepřepsal soubor se zprávou)
HOOKS = ['pre-commit', 'pre-push', 'post-commit', 'commit-msg']

if not os.path.isdir(HOOKS_DIR):
    print('ERROR: .git/hooks/ nenalezeno — jsi v kořeni repozitáře?')
    sys.exit(1)

for name in HOOKS:
    SRC  = os.path.join(REPO, 'hooks', name + '.py')
    DEST = os.path.join(HOOKS_DIR, name)   # git vyžaduje přesné jméno, bez přípony
    if not os.path.isfile(SRC):
        print(f'[install] PŘESKOČENO (chybí): hooks/{name}.py')
        continue

    if sys.platform == 'win32':
        # Git for Windows (bash) zavolá python přes PATH
        wrapper = (
            '#!/bin/sh\n'
            f'python -X utf8 "$(git rev-parse --show-toplevel)/hooks/{name}.py" "$@"\n'
        )
        if name == 'commit-msg':
            # 2026-12-03: kopie repa na starším commitu (protipříklady, worktree) hook ještě nemá → projít, ne spadnout
            wrapper = ('#!/bin/sh\n'
                       f'f="$(git rev-parse --show-toplevel)/hooks/{name}.py"; [ -f "$f" ] || exit 0\n'
                       'python -X utf8 "$f" "$@"\n')
        with open(DEST, 'w', encoding='utf-8', newline='\n') as f:
            f.write(wrapper)
        print(f'[install] Vytvořen: {DEST}  (→ hooks/{name}.py)')
    else:
        if os.path.exists(DEST):
            os.remove(DEST)
        os.symlink(SRC, DEST)
        os.chmod(SRC, os.stat(SRC).st_mode | stat.S_IEXEC | stat.S_IXGRP | stat.S_IXOTH)
        print(f'[install] Symlink: {DEST} → {SRC}')

print('[install] Hooky nainstalovány ✅')
print('[install] pre-commit: IS lint + SW bump · pre-push: smoke musí projít'
      ' · post-commit: srovná index u sw.js, runar-verze.js a balíku promptu · commit-msg: zpráva není kopií minulé')
print('[install] Obejít vědomě: git push --no-verify')
