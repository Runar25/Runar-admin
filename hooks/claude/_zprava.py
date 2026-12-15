# -*- coding: utf-8 -*-
# _zprava.py — jedno místo pro otázku „co z téhle zprávy napsal owner sám?“ (CODE-tune 2026-12-15).
#
# Proč: tři hooky (runar-stiznost.py, runar-oznameni.py, runar-context.py) každý zvlášť přeskakovaly zprávu, která začíná „<“ — tím
# odfiltrovaly systémové vložky (<system-reminder>, <task-notification>…), ale i ownerovu zprávu, která začíná vloženým textem
# (<pasted_content …>). Stížnost 2026-12-15 se proto nezapsala do knihy selhání (rozbor docs/audit/2026-12-15-pravidla-pro-texty, P11).
# Vložený text (rozhovor s Gemini, e-mail) nejsou ownerova slova: stížnost se v něm nehledá; ownerova vlastní věta kolem něj ano.

import re

_VLOZENO = re.compile(r'<pasted_content\b[^>]*>.*?</pasted_content>', re.S)


def vlastni_slova(txt):
    """Ownerova vlastní slova bez vložených bloků. '' = systémová vložka (začíná značkou) nebo zpráva jen z vloženého textu."""
    t = _VLOZENO.sub(' ', str(txt or '')).strip()
    if not t or t.startswith('<'):
        return ''
    return t
