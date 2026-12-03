# Paměť runar-api-key-file — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/runar-api-key-file.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

Klíč k `api.anthropic.com` leží v `C:\Users\zkuku\.claude\runar-api-key.txt`.
`scripts/utils/gen_direct.js` ho čte sám, když není `ANTHROPIC_API_KEY` v env — takže
generování dávky **nevyžaduje žádnou akci ownera**. Klíč pro GPT modely (produkce čte GPT-6 sol) leží vedle,
`C:\Users\zkuku\.claude\runar-openai-key.txt`; `gen_direct.js` ho čte stejně (doplněno 2026-10-11).

**Why:** KUKY 2026-08-20: *„proč jsi ho neuložil? teď se mě na to budeš pořád ptát?"*
Klíč jsem po doběhnutí dávky smazal ze scratchpadu jako hygienu — a za dvacet minut ho
potřeboval znovu, takže jsem o něj musel žádat. Úklid, který si owner nevyžádal, mu udělal
práci navíc. Souvisí: [[read-token-from-clipboard]] (to je JINÁ věc — Supabase JWT s hodinovou
platností, ten se opravdu obnovuje ze schránky).

**How to apply:**
- Klíč **mimo repo**, nikdy dovnitř. Repo je veřejné a gitignore není pojistka — jedno
  `git add -f` a je venku. Proto `~/.claude/`, ne `scripts/`.
- Do chatu ani do commitu se nevypisuje.
- Když soubor chybí, generátor to řekne cestou k souboru; teprve pak si říct ownerovi.
- Smazat ho jen tehdy, když o to owner požádá.
