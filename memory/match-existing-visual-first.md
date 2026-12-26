---
name: match-existing-visual-first
description: "Before adding any UI, read how the existing UI already looks and copy it — never invent radii, colours, fonts or spacing"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 12b7cce8-c1bb-4d60-afe0-c53fe2a58d0b
spoust_soubor: v2/runar-reader.html, v2/runar-reader.css, v2/runar-shrine.html, v2/runar-journal.js, v2/runar-pohyb.js
---

Before adding ANY new UI to Rúnar, FIRST read how the existing UI does that same job, then match it exactly. Applies to border-radius, colours, shades, fonts, sizes, spacing, hover and disabled states — everything. Never invent a new visual value.

**Why:** Ask Rúnar was added later and I gave it `border-radius:6px`, a filled boxed input, `font-family:inherit`, `letter-spacing:2px` and an off-palette hex `#e9e1d1` — while **nothing** in the app has a border-radius, every prose input is a bare underline, and an exact precedent for an input+button row already existed (`.redeem-row`). KUKY: „tyhle veci jsou jednoduche a maji byt od zacatku spravne" — it cost a round of rework on something that should have been right the first time, and he is right that this knowledge decays unless it is written down.

**How to apply — before writing a single line of new UI CSS/markup:**
1. Find the nearest existing component doing the same job: input+button row → `.redeem-row` · prose input → `.txt` · secondary button → `.btn-half` · primary → `.btn-full` / `.redeem-btn` · tertiary → `.btn-voice`.
2. Read its rules in `v2/runar-reader.css` and copy the structure; vary ONLY what genuinely differs.
3. Verify by comparing **computed styles in the browser** against the precedent (preview_start → javascript_tool → getComputedStyle), not by eye.

**Machine since 2026-10-27:** smoke ㉼ (`scripts/verify_zaklad_produkce.js`) measures every visible expander „+“ (1,35 × its text) and the ▾ under the name (drawn, rotates on its own axis) — after I broke both the same day. It cannot judge removals (icons): never remove existing UI without the owner deciding it (DECISIONS 2026-10-27 (8)).

**The conventions live in `v2/runar-reader.css`, not here** (§20 — a list of radii and hex values in a memory drifts the moment someone restyles). This memory owns the METHOD only: find the nearest existing component, read its rules, copy them. The invariants that are genuinely rules rather than values are in `CLAUDE.md` §5. Related: working-style „Explore → Plan → Implement“.
