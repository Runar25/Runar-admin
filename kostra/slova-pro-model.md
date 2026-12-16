# Card: words we give the model — how prompt wording works

**State:** STABLE · **Owner of the topic:** the owner; card kept by CODE-tune · **Loaded:** when working on the topic (KOSTRA.md row).
**Data lives:** prompt builders and packs in `v2/runar-character.js` (`buildSysPrompt`, `buildReadingPromptSingle`, `RP_*`, `getCorrPrompt`) and
`v2/runar-utils.js` (draws, endings); the server bundle `supabase/functions/_shared/prompt_skladani.mjs` · the model in
`supabase/functions/claude-proxy/index.ts` (`SOL_MODEL`, `SOL_EFFORTS`, `MODELS`, `callSol`) · rules for every text in `kostra/pravidla-textu.json`.
Icelandic version of this card: `kostra/slova-pro-model.is.md` (filled after the owner approves EN). Icelandic checking tools: `CLAUDE.md` §2.

Weights: 🔒 fixed (breaking it is a defect) · ✅ decision · ➜ direction (how to decide, not exact wording) · 💡 example (shows, does not limit) · ❓ open.
Source: DESIGN = `RUNAR_DESIGN.md`, section in backticks · **D date (n)** = `RUNAR_DECISIONS.md` or its archive · EVAL = `RUNAR_EVAL_LOG.md` or its archive ·
**code:** file. The rows of "Directions" are directions, not laws: each holds until a measurement refutes it; a new finding is added as a row with
its evidence and limit (model, n). Numbers in the source column are the reason a row stands.

## Rúnar's sentences and the prompt
| what | definition: what it means and what it does not | weight | source |
|---|---|---|---|
| a sentence is not an instruction | A sentence Rúnar says is visible and belongs to a card or `UI_TEXT`. The prompt is the invisible layer: how he speaks. A quote placed among instructions is copied by the model. The prompt carries behaviour, never a sentence to say. | 🔒 | DESIGN `Hlas a styl` · measured 2026-08-15: a "use this text" directive raised verbatim copying 12 % → 56 % (p = 0.002), EVAL 2026-08-15 |
| "remember" carries a premise | "remember" / `muna` presumes "you already know it", whose cheapest English form is "already" (a claim about the person). It does not go into a prompt. | ✅ | same section · EVAL 2026-08-15 |
| the question for every word | Would it bother me if this word appeared in the output verbatim, every time? Sol takes its input as material to rewrite, Opus more as an instruction. | ➜ | DESIGN `Slova, která dáváme modelu` (owner 2026-10-06) |

## Directions
| # | direction | weight | source |
|---|---|---|---|
| 1 | What sol is given appears in the output. Write input for sol so that it is fine verbatim. | ➜ | meaning header verbatim in the reading: sol 17/33, Opus 0/13 · `docs/monitor/ozveny.md` |
| 2 | The verb for a slot comes from the wording of the instruction (an essence frame with "names" → "Hagalaz names…"). So the instruction holds a verb attested in English writing about runes: since v5.01 drawn from a corpus. "In a verb of your own" gave verbs English does not use for runes (marks, exposes: 0 in the corpus). | ✅ | D 2026-10-06 (7), (10) · drawn verb taken over 56/56 · EN, sol |
| 3 | A word from an instruction or label is spoken. "Runes drawn: X" → "Algiz is the rune drawn here… Isa was not drawn". A label is text too. | ➜ | D 2026-10-06 (8) · echo 11/18 → 3/18 after "of this reading" |
| 4 | The words of an Ask hint return as the start of the answer; each wording has its own fixed start. Other words move the formula, they do not remove it; "start with the answer, not the question's words" did not help. Choose wording whose return does no harm and watch starts in the monitor. | ➜ | EVAL 2026-10-06 (4) |
| 5 | A hint that asks for what the rules forbid starts with a refusal ("Why is this showing up now?" asks for a cause, a sign → 9/9 "[rune] does not say why…"). Hidden form: asking what the reading means for something or how a rune affects it asks for a verdict, and sol puts in a safeguard (4–5/6). Asking where it may show in one's days, or where it gets hard, can be answered within the rules (safeguard 1/6). A relation of two runes is fine. Check before writing a hint that Rúnar may answer it. | ✅ | EVAL 2026-10-06 (4), 2026-10-07 (2) · owner 2026-10-07: hardness and the everyday sound best |
| 6 | The safeguard ("does not say", "leaves open", "leaves room for", "not a promise") is the shape of the input × the bans, not one sentence. No lever removes it; a removed form comes back in another word. The bans on verdicts are canon and stay; the levers are in what the model receives and in the "rune as carrier" framing ("THE RUNE does not say": without that frame 8/30 → 1/30). | ➜ | EVAL 2026-10-06 (6)–(8), 2026-10-09 (1) · detector `scripts/utils/pojistka.js` (production 28/30) |
| 7 | An extra list does not help: life rune keys "as background" added nothing measurable. | ➜ | `docs/eval/2026-10-06-ask-zivotni-runa/README.md` table 1 (valid only within that round) |
| 8 | Opus does not do directions 1–3 (0/13 · 0/11 · 0/16) and does the safeguard of 6, less. A wording is tested on the model it will run on. | ✅ | DESIGN `Slova` point 8 · `docs/monitor/ozveny.md` |
| 9 | English is checked like Icelandic: by source, not feeling. Before calling an English wording good, find how it is really written (a corpus of texts about runes, Google Books Ngram). Spread of verbs is not correctness. | ✅ | `docs/eval/2026-10-06-sloveso-korpus/README.md` (owner 2026-10-06) |
| 10 | An example sentence goes into a prompt only when it is verified how it is written; otherwise not at all. A finished sentence is copied, not taken as a model: the rune's question under "end with a question" came back almost verbatim (4/14). | ✅ | D 2026-10-07 (4) (owner 2026-10-07) |
| 11 | "Use this text" → the model copies it verbatim; frame inserted material as a SOURCE. The verb around the inserted text decides: write a source verb ("let it come from", `koma héðan`), not a command ("use this", `notaðu`). After each change of such a sentence, measure verbatim copying (`scripts/utils/measure_readings.js`); golden and lint do not see model behaviour. Prompt length was not the cause. | ✅ | D 2026-08-14 · whole-image copying 12 % → 56 % (IS, 25 runes, Fisher p = 0.002) · reverse lever, `docs/pravidla-duvody.md` §25 |
| 12 | Remove the defect from the prompt; do not add a requirement. Every added requirement shows in the text as a formula in the same syntactic slot ("the X you carried" 3×). If a judge reports "inventory" or "repeated construction", look for what you added. What holds on four arms may not hold on eight. | ✅ | DESIGN `Slova` point 12 (tests 43–50, 2026-08-25) |
| 13 | Do not name in the prompt what you then forbid it to say. If the name is not needed, delete the label (and its guard). If it is needed, measure the guard. The same value is often named in several builders: build the prompt by every path (`CLAUDE.md` §13) and count occurrences; after removing a label, check "the …" sentences left without antecedent (the model invents one = cold reading). The area (`_domainContext`) is not this defect: it may show. | ✅ | D 2026-09-08 · seeking block 45 → 12 words, label echo 0/20 in both versions |

## How a wording is verified
| what | definition | weight | source |
|---|---|---|---|
| production path, production input | A test of a wording runs through the production path with input as in production: print one finished prompt (`DRY=1`) and compare it with what production sends (`prompt_draws`, golden). The test has a guard in code (a prompt with `[object Object]` or `undefined` throws; pattern `docs/eval/2026-10-06-ask-otazky/ask_slova.js`). Arguments in production shape (in Ask the rune name via `rnPrompt(dr)`, reading text without ✦). App state is faked where production writes it (cache), not in the drawing function. | 🔒 | DESIGN `Slova` "How it is verified" · three false conclusions without it: D 2026-10-06 (8), 2026-10-11 (71) |
| an error found after deployment | An input error found after deployment means fixing the announced conclusion too. | 🔒 | same section |
| reverse lever first | Before adding anything, take the thing away: it must make it worse (`CLAUDE.md` §25). | 🔒 | same section |
| monitor after deployment | `scripts/monitor_ozveny.js --nove --zapis` watches what returns verbatim and how answers to the same hint start. | ✅ | same section |
| trying words | First the data we have (`scripts/utils/najdi_cteni.js`). Then a small trial: several wordings from entirely different angles at once (e.g. 5 questions × 3 readings × 2), input as in production; count safeguards, repeated words of the question and starts of answers, and read the texts. What sounds good the owner decides from the texts, not from counts. English wording verified by source (direction 9). | ✅ | same section (owner 2026-10-07) |

## Icelandic generation
| what | definition | weight | source |
|---|---|---|---|
| three layers | Every place that generates Icelandic has: (1) a system prompt in the Icelandic character, language always a parameter, never a global; (2) a user prompt written directly in Icelandic, never "Respond in Icelandic" at the end of an English prompt; (3) the corrections block inside the prompt (`getCorrPrompt`), so the model bends case and gender. No fourth layer: no post-processor on the output. The rule lives in `CLAUDE.md` §2. | 🔒 | DESIGN `IS generování` · `CLAUDE.md` §2 · code: `buildSysPrompt`, `getCorrPrompt` |
| in production | One builder per kind with the language as parameter and Icelandic packs (`RP_*`); every builder (single, spreads, life rune, Ask) appends `getCorrPrompt`. A new generation (for example a new Gathering prompt) must have the corrections layer too. | ✅ | code: `v2/runar-character.js` |
| the world | Every new prompt lives in the mythological world. Rúnar is not an assistant; he is a guide on the Rune Seeker's path. | ✅ | DESIGN `IS generování` |

## Reading model: sol and Opus 5
| what | definition | weight | source |
|---|---|---|---|
| where it lives | `SOL_MODEL` (gpt-6-sol) reads for everyone since 2026-10-09; Opus 5 (`MODELS`) is the admin's switch (engine `opus`) and the fallback. Sol runs without thinking (`SOL_EFFORTS` none, minimal); thinking models only in a lab. Explicit cache (price only, no change in behaviour). | ✅ | code: `supabase/functions/claude-proxy/index.ts` (`callSol` comment) · D 2026-10-09 (13), 2026-10-04 (3), 2026-10-05 (3) |
| why sol | Fewer hard Icelandic errors, cheaper and faster; judges leaned to Opus on style. | ✅ | EVAL 2026-09-22 (2) |
| sol takes input verbatim | What it receives appears in the output (image, meaning header, area face, the rune's question). Common root: fixed text per rune or area returns. Write input that is fine verbatim (direction 1). | ➜ | EVAL 2026-10-07 (1) · directions 1 and 8 |
| rune name without gloss | Sol copied the Icelandic gloss of the rune name; the prompt gives the name without it. | ✅ | code: `rnPrompt` · D 2026-09-24 (18) · EVAL 2026-09-24 (4) |
| one unnamed detail | Sol retold the image in its own words; for sol only, the image sentence adds "down to one detail the sentence does not name". Opus does not get it (no effect, +7 % length). | ✅ | code: `IMAGE_SEEING` · D 2026-09-24 (17) · EVAL 2026-09-23 (9) |
| keyword lists stay | Without the rune's keyword list sol loses the rune's identity. | ✅ | EVAL 2026-09-23 (3) |
| verb of the defining sentence | Sol takes the verb from the instruction; a verb attested in English texts about runes is drawn (direction 2). | ✅ | D 2026-10-06 (7), (10) |
| system or user prompt | Sol keeps rules from the system prompt as well as from the user prompt; standing rules may go into the system prompt. | ➜ | EVAL 2026-10-16 (1) |
| Opus writes long | Opus 5 writes longer than asked: a length reminder with the number goes at the very end of the single prompt. | ✅ | code: `_lengthReminder` · D 2026-10-04 (6) |
| the Ask safeguard | Both models, Opus less. Carried by the reading's bridge × the bans on verdicts; an instruction does not remove it (direction 6). | ➜ | EVAL 2026-10-06 (8) |
| flat first sentence | Sol writes the situation flatter, the same effect as an image without its own seeing. A candidate lever to verify, not a rule. | ❓ | DESIGN `Model čtení` (EVAL 2026-09-23 (6)) |

## Open and waiting
| # | question | where |
|---|---|---|
| — | nothing open; where DESIGN and the code disagree, production holds (`CLAUDE.md` §20) and the row above says what is valid | — |
