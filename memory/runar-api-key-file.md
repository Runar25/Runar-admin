---
name: runar-api-key-file
description: Anthropic API klíč pro generování dávek bydlí v ~/.claude/runar-api-key.txt (mimo repo); gen_direct.js si ho vezme sám — ownera o něj nežádat
metadata:
  type: feedback
spoust_obsah: runar-api-key|ANTHROPIC_API_KEY
---

Klíč k API Anthropicu leží v `C:\Users\zkuku\.claude\runar-api-key.txt`, klíč OpenAI vedle (`runar-openai-key.txt`); `scripts/utils/gen_direct.js` je čte sám — ownera o klíč nežádat.
- Klíč jen mimo repo (repo je veřejné), nikdy do chatu ani commitu.
- Chybí-li soubor, generátor řekne cestu; teprve pak říct ownerovi. Smazat jen na ownerovo přání.
- Jiná věc: eval token Supabase (platí hodinu) → [[read-token-from-clipboard]].
Doklady a historie: docs/archive/pamet-doklady/runar-api-key-file.md
