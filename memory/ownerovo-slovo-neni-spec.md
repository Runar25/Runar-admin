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
- Pochválený obraz ukazuje smysl, ne povrch: jeho postavu ani věc nepřenášej do jiné scény (sušenka → dítě v chatě dává dospělému ponožky, owner 2026-12-04: „pro něco se nadchneš a pak si myslíš, že to můžeš použít stejně všude“). Napřed urči, proč vzor funguje, pak to hledej v materiálu nové scény z víc zdrojů naráz — jinak dělám totéž co model: nejjednodušší cestu a pak ji opakuju. Po výtce neskákej do opačného extrému (ponožky → zase holé „walker/stranger“, owner: „střílíš z extrému do extrému“); když obraz nepohne, hledej, jakým vstupem čtení získá průběh, ne další obraz.
- Verdikt zapiš vlastní větou (věc + ✔/✘ + proč), ne ownerova slova z chatu; ověřená citace ≠ ověřený obsah — ověř proti jádru a novějším bodům.
- Cokoli, co by ubralo islandštinu (§2), se jako rozhodnutí zapíše až po otázce.
Hlídá scripts/verify_decisions_followthrough.js (typ věty v DECISIONS) a scripts/verify_kostra_v4.js (kostra V4). Doklady: docs/archive/pamet-doklady/ownerovo-slovo-neni-spec.md
