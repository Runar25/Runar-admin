---
name: ownerovo-slovo-neni-spec
description: "Kukyho konverzační přídavné jméno není zadání — než ho zapíšeš do docu, převeď na číslo, nebo se zeptej"
metadata:
  node_type: memory
  type: feedback
nosic: scripts/verify_decisions_followthrough.js — typ ownerovy věty v DECISIONS (od 2026-12-04)
spoust_soubor: docs/kostra/**, memory/*.md
---

Ownerovo hodnotící slovo („delší“, „vyčerpávající“), věta o pracovním postupu, příklad ani otázka nahlas nejsou zadání.
- U každé převzaté věty (owner, jiná session, Gemini) napřed urči typ: rozhodnutí · pokyn · směr · otázka · pochybnost · přemýšlení · příklad · hodnocení; do pravidel jde jen rozhodnutí, pokyn a směr.
- Hodnotící slovo převeď na číslo nebo pozorovatelný jev, nebo se jednou zeptej na číslo; do docu patří číslo.
- Příklad ukazuje směr, ne úplný seznam ani konečné kritérium — doplň obecný rys a další doklady z kánonu.
- Před zápisem do kostry V4 přečti CELOU původní zprávu i to, na co odpovídala: `python -X utf8 scripts/utils/citace_ownera.py --ukaz "<text>"`; po zápisu `--zapis` (pozná otázku, pochybnost a text Gemini). Nejasné → zeptat se (owner 2026-12-08).
- Rozhovor s Gemini čti celý jako materiál: každý návrh, i ten, který owner nekomentoval nebo jen klikl na nabídku Gemini, posuď pro Rúnara (teď · později · ne, s důvodem); ownerova reakce je další rozvíjení nápadu, ne štítek „od koho“. Owner 2026-12-09: *„ty to máš celé přečíst, a ne že to napsal Gemini sám od sebe, tak mě to nezajímá … potřeba je tam něco dobré, co teď můžeme použít, nebo něco, co můžeme použít později“*.
- Verdikt zapiš vlastní větou (věc + ✔/✘ + proč), ne ownerova slova z chatu; ověřená citace ≠ ověřený obsah — ověř proti jádru a novějším bodům.
- Cokoli, co by ubralo islandštinu (§2), se jako rozhodnutí zapíše až po otázce.
Hlídá scripts/verify_decisions_followthrough.js (typ věty v DECISIONS) a scripts/verify_kostra_v4.js (kostra V4). Doklady: docs/archive/pamet-doklady/ownerovo-slovo-neni-spec.md
