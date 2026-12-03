# Paměť runar-trunk-incremental-rule — doklady a historie (přesunuto doslova 2026-12-03)

Pravidlo samo bydlí v `memory/runar-trunk-incremental-rule.md` (zkrácené na pravidlo a jak, ať ho hook ukazuje celé). Tady je původní text paměti
beze změny — důvody, ownerovy citace a doklady; měnit se nemá, nová historie patří k pravidlu nebo do DECISIONS.

---

U Rúnar tree composerů (zvlášť Trunk Composer): když KUKY schválí podobu
("to vypadá moc dobře"), další požadavky jako "přidej twist" znamenají
**přírůstkovou změnu NA TÉ verzi** — NE přepis celého layoutu. 2026-06-12 jsem
na "přidej twist" přepsal celý kmen na radiální layout → KUKY rozzlobený
("ty jsi úplně předělal ten kmen?? vrať to zpět!!!").

**Why:** Iterujeme k jedné konkrétní podobě, kterou hledáme po mnoha prototypech.
Přepis zahodí to, co už sedělo. KUKY: "z té předešlé verze máš vycházet."

**How to apply:** (1) Před každou větší změnou composeru udělej SNAPSHOT
(kopie do v2/tree-snapshots/<name>/ včetně build_*.py) — neměl jsem ho a
zachránila to jen historie konverzace. (2) Nové featury (twist apod.) přidávej
jako opt-in slider default 0/nízko, aby base zůstala identická se schválenou
verzí. (3) Když si nejsem jistý rozsahem, zeptej se "přidat na tuto verzi, nebo
přestavět?" než sáhnu na hotový layout. Schválená verze kmene (lane-based one-body
+ per-element věk) je zálohovaná v v2/tree-snapshots/trunk-good/. Viz [[runar-tree-engine-lab]].

**Platí pro celý strom, ne jen kmen** (sloučeno sem 2026-10-11 — stálo to i v [[runar-tree-living-movement]] a [[tree-roots-rebuild]]):
engine kreslení (growBranch, spojitá limba, fraktál, paint) se nepředělává, nové chování se do něj přidává přírůstkově a před „hotovo“
se ověří, že engine drží (spojité limby + fraktál, ne chumáč tenkých větví). Kořeny: natočit, ohnout, prodloužit — nikdy předělat
(KUKY 2026-10-10, `RUNAR_TREE.md` §2). „Vezmi, co funguje, a přidej nové. Nic víc, nic míň.“
