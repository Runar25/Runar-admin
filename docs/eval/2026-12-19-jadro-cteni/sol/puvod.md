# P25 — co solu odešlo a odkud se vzalo, co řekl (2026-12-29, CODE-v4)

Každé čtení má své zadání uložené ve `vysledky.json` (pole `system` a `prompt`); skládá ho `zkouska_sol.js`.
Parametry: `gpt-6-sol`, `reasoning_effort` none, strop 300 tokenů, teplota nenastavená, jedna zpráva uživatele (vzory jsou text
uvnitř ní, ne samostatné tahy), bez cache. Zadání čtení č. 1 mělo 510 tokenů.

## Co odešlo (čtení č. 1; vzory na konci zkráceny, plně ve `vysledky.json`)
```
SYSTEM: You write one short reading in the voice of a calm rune keeper. Write in English, in the third person, in plain everyday words,
one thought per sentence.

A reading is four sentences that stay with one picture. Sentence 1 is already written. Write sentences 2, 3 and 4.
SENTENCE 1 (already written): On the way up the slope, something starts rubbing inside your boot.
The reader is in the picture and is called "you".
WHAT THE READING SAYS: What is not looked at stays whatever size it is feared or hoped to be.
SENTENCE 2: how such a thing goes in a life: what a person does instead, what shows outside and what happens inside, or what it may cost.
It speaks of people in general and leaves the turn to sentence 3.
It grows from: A person goes on while a thing can still be borne, and arranges their steps around it. What it gives: the pace and the
company are kept. What it may cost: the thing may grow while nobody looks.
SENTENCE 3: back in the picture, something shifts and another force comes in. It stays between these two: going on while it can still
be borne / stopping, and seeing how big it really is.
SENTENCE 4: an open, impersonal question inside the picture that grows out of sentence 3. It has at least two honest answers.
Three approved readings. Learn the craft from them and write your own sentences: … (mísa, lžíce, konvice)
Answer with sentences 2, 3 and 4 only, each on its own line.
```

## Odkud se to vzalo
| co sol napsal | z kterého řádku zadání |
|---|---|
| „People“ (10/10) | *„It speaks of people in general“* a každý řádek „It grows from“ začíná *„A person“* |
| „often / sometimes / can“ | *„in general“*, *„may cost“* |
| celá věta 2 (10/10) | přeformulovaný „It grows from“ + „gives / cost“: *arranges their steps* → *change their step*; *may grow while nobody looks* → *stays hidden and may grow* |
| „the others“, „keep pace“ (č. 1, 2, 9) | moje slova *„the pace and the company are kept“* |
| „leave a warm place to bring back…“ (č. 7, 8, 10) | *„going for what it needs“* a slovo *place* ze strany napětí, která patřila **větě 3** (*keeping one's place*) |
| „gust“, „cold draft“, „torch begins to burn low“ | *„something shifts and another force comes in“* |
| „pause“, „stops to see how far“ | strana napětí *„stopping, and seeing how big it really is“* |
| „the figure“, „torch bearer“, „the smith“, „someone“ (č. 3, 4, 5, 8) | *„the picture has no you“* + strany napětí, které dělá člověk → model si ho dosadil; s „the others“ je cizí člověk v 7 z 10 |
| „a hard place in the iron… short of where it was meant to go“ (č. 6, podobně č. 5) | vzor se lžící: *„a knot right where the handle was meant to go“* |
| věta 4 s „or“ nebo ano/ne (7/10) | *„at least two honest answers“* + napětí zadané jako dvojice |
| „you“ ve větě 4 (č. 1, 2) | *„is called you“*; slovo *„impersonal“* model nečte jako „bez you“ |
| „will“ ve větě 4 (8/10) | 🔧 domněnka: čas není zadaný a věta 3 je rozběhnutý děj, na který se ptá „dopadne to?“ |

## Moje chyby ve vstupech
| obraz | napětí, které jsem dal | co je zapsané |
|---|---|---|
| bota K27 | 3.1a | 3.1a (appka, `SFERY_VETY.napeti`) ✅ |
| pochodeň K09 | 3.1a | 3.1b (appka) |
| kovárna K04 | 3.2b | nic zapsaného |
| mokré poleno K61 | 3.3b | 3.3e (heslo, oddíl 3, řádek e); jeho znění je 🔶, tedy zatím neschválené (našel Gemini) |

Balíček pro pisatele u obrazu napětí neuvádí, takže se dá zvolit špatně.

## Proti čtení, které staví appka
| | appka (v2) | zkouška P25 |
|---|---|---|
| Kenaz bez otázky | model jen vrátí hotový text slovo od slova | model psal věty 2–4 |
| systém | 354 slov: kdo je Rúnar, jak mluví, *„Second person, consistent“*, co nikdy | jedna věta, *„third person“* |
| zadání s otázkou | 441 slov: úhel, obraz s pokynem vidět ho po svém, esenční řádek, zákaz čtení z člověka, délka 50–58 slov, konec | vstupy po větách, bez délky |
| výstup | JSON, celé čtení | tři řádky |
| model a parametry | tentýž model bez přemýšlení | totéž |

## Co už o solu víme z ladění v2 (a co jsem nepoužil)
| poznatek | doklad |
|---|---|
| Co dostane, to vrátí: piš vstup tak, aby nevadil doslova | význam z hlavičky v textu 23/52 (EVAL 2026-10-07 (1)) |
| Tvar věty dělá pokyn, ne slovo: „řekni, co runa znamená“ → „<Runa> names …“ 78/80 | EVAL 2026-10-06 (2) |
| Každý přidaný požadavek se ukáže jako formule na témže místě: vadu ze zadání odeber, nepřidávej | `kostra/slova-pro-model.md` směr 12 |
| Opisu obrazu nepomohl zákaz, pomohlo říct, na co se dívat | EVAL 2026-09-23 (6) |
| Otázka v Asku: každé znění má svůj stálý začátek odpovědi; otázka po zakázaném začne odmítnutím | EVAL 2026-10-06 (4) |
| Ladilo se po jedné změně na jednom čtení, 5× po sobě, teprve pak dávka | EVAL 2026-09-22 (2), 2026-09-23 (6) |

P25 změnilo všechno najednou a běželo 1–2× na obraz. Ukazuje sklon, ne příčiny dokázané pákou.
