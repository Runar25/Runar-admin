---
name: runar-trunk-incremental-rule
description: "KUKY chce přírůstkové změny na schválené verzi kmene, ne přepisy; snapshot před každou větší změnou"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 174bab46-0d9e-4850-99aa-cc0917e4046f
spoust_soubor: v2/runar-tree-prod.js, v2/runar-tree.js, v2/tree-lab-*/**, build_*composer.py, build_tree_production.py
---

Na schválené podobě stromu (kmen, větve, kořeny, engine kreslení) se mění přírůstkově — nic se nepředělává, jen přidává.
- Před větší změnou composeru snapshot (kopie do `v2/tree-snapshots/<jméno>/` i s `build_*.py`).
- Nové chování jako opt-in posuvník s výchozí hodnotou, aby základ zůstal shodný se schválenou verzí.
- Nejsi-li si jistý rozsahem, zeptej se: „přidat na tuto verzi, nebo přestavět?“; před „hotovo“ ověř, že engine drží (spojité limby, fraktál).
Doklady a historie: docs/archive/pamet-doklady/runar-trunk-incremental-rule.md
