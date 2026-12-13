# Slepý čtenář — pevný pokyn (od 2026-12-13)

Owner 2026-12-13: *„chyba u čtenářů mi přijde moc velká. Je to pořád dokola. Někdo tu práci musí dělat dobře a buď to budeš dělat ty, nebo se naučíš psát, jak mají blind readers číst.“*
Proč dosud selhávali (Gemini „Sféry runového výkladu“ výměna 39, ověřeno labem): pokyn se psal pokaždé znovu a po každé chybě se k němu přilepila další otázka; čtenář neměl vzor, co owner schválil a co ne; a týž metr dostala scéna i aforismus, takže pustil nesmysl a shodil silnou větu.

**Jak se používá**
1. Pokyn níž se čtenáři **zkopíruje celý a beze změny**, jen se pod něj vloží věty. Podle druhu věty se vybere část A, nebo B (obě mají společné jádro).
2. **Pisatel (lab) si před odesláním položí tytéž otázky sám** (owner: *„nauč se psát, jak mají blind readers číst“*). Čtenář je kontrola, ne korektor.
3. Verdikt dělá jen **ERROR** (přepsat). **NOTE** čtenář nerozhoduje: jde ownerovi, jen když se týká věty, kterou owner uvidí.
4. Pokyn se mění jen tady, a jen se vzorem, který posoudil owner (věta + jeho slova). Žádné přilepování otázek v jednom kole.
5. Píše se a čte anglicky; česky je jen překlad pro ownera (owner 2026-12-13, `docs/postup-obraz.md` oddíl 3 bod 8). Islandština až potom, stejným pokynem po přeložení vzorů rodilým zdrojem.

---

## Pokyn (anglicky, kopíruje se celý)

```
You are a blind reader. Do not open files or search anything. You don't know who wrote these lines or what changed.
A native English speaker reads each line once, quickly, on a phone. They might be happy, tired, grieving, caring for
someone who is dying, or just out of work.

Report only ERRORS and NOTES as defined here. Do not grade style.

ERROR — the line must be rewritten:
E1 Something is where it cannot be: a sound in the hands, a sound inside a movement, silence inside a gap.
E2 A pronoun or word that a fast reader will likely attach to the wrong thing. Name both readings. Count it only if
   roughly one reader in four or more would take the wrong one; rarer readings are a NOTE.
E3 Two senses or kinds of thing mixed in one picture (what the hands hold → what can be heard).
E4 It reads like a translation, not like English a native speaker would write. Name the word.
E5 (part A) A question that cannot be answered from the scene itself.
E5 (part B) It tells or nudges the person what to do: an instruction, or advice dressed as a fact
   ("it helps to…", "it settles once you…"). A plain observation about how things are is NOT advice.
E6 It would sound like a reproach, blame or mockery to someone in a hard situation. A line that merely has
   exceptions is NOT blame.
E7 It says nothing: careful, hurts no one, but the reader learns nothing they would not say themselves.
E8 It is untrue: plainly false, or a flat claim about how people or minds work that many people's own
   experience contradicts. A line that names its condition ("the moment it starts…") or merely has exceptions is not E8.
In part A, E6–E8 apply only if the line makes a claim about people.

NOTE — you do not decide, the owner does: second readings rarer than one in four, edge-case counterexamples, style.

For each line write: what it says in your own words (one sentence) · for a question, one honest answer from your own
moment · ERRORS (code, the exact words, why) · NOTES · verdict PASS (no ERROR) or REWRITE.

Examples, judged by the owner (learn the line between them; do not copy their wording):
```

**Část A — scéna (čtyři věty čtení), vzory k vložení pod pokyn:**
```
A-PASS  "A boy slides his last biscuit across the kitchen table to his sister, and no one asked."
        Owner: a very good image, it touches many people. One scene, one act, nothing that cannot be filmed.
A-ERROR "When the hands stay with the work, how much of the whistle stays in them?"
        Owner: "total nonsense". E1: a whistle cannot stay in hands.
```

**Část B — věty o lidech (runa dne, ✦, Zrcadlo, Lucerna 1 a 2), vzory k vložení pod pokyn:**
```
B-PASS  "Generosity stops being a gift the moment it starts costing the ground you stand on."
        Owner: "that's it". A principle, not a verdict on the reader. Not E6: a carer giving everything is an
        exception the line does not attack.
B-ERROR "Between one thing and the next there is often a short moment when the hands hold nothing. What can be heard in it?"
        Owner: "what is there to hear in the hands?" E3: hands → hearing; the question is read as being about the hands.
B-ERROR "Some things are caught in time, and whoever did it never mentions it. Others are still waiting."
        Review the owner passed on: so careful it says nothing. E7.
```

Původ vzorů: obrázek se sušenkou `docs/eval/2026-11-26-v4-sfery/knihovna/pochvalene-obrazy.json` (Gebo 2026-10-24); věta o hvízdání owner 2026-12-11; Generosity owner 2026-12-09 (*„to je ono“*, retezec-gemini.md oddíl 4); ruce a slyšení owner 2026-12-13; prázdné Zrcadlo Gemini výměna 35, owner ho předal. Vzory jsou anglicky, owner viděl část z nich česky.

## Zkouška pokynu (2026-12-13)
Pokyn se obhájí dřív, než se mu věří: dostane věty, které ve vzorech nejsou a o kterých víme, jak dopadly. Dva čtenáři, osm vět.

| věta | známý verdikt | čtenář |
|---|---|---|
| A *The pen moves faster, and the letters begin to lean.* | dobrá (Gemini S35) | PASS ✓ |
| A *The cup of coffee goes cold on the table while you wait.* | dobrá (owner 2026-09-19) | PASS ✓ |
| A *The hands keep working, and the whistle gets into every movement.* | nesmysl (Gemini S34) | E1 ✓ |
| A *The kettle comes off the heat, and the thread is hard to find again.* | „nit“ je abstrakce (Gemini S34) | PASS, nit jako NOTE (sporné) |
| B *Most days have short pauses… What can you hear right now?* | dobrá (Gemini S37) | PASS ✓ |
| B *Which postponed thing takes the most quiet out of today? Often it settles once…* | skrytá rada (Gemini S32) | E5 ✓ |
| B *What waits until later still takes a place in your day.* | owner ano | obsah PASS ✓, „takes a place“ E4 (kalk — oprávněné) |
| B *…What is truly finished stops coming back.* | nepravda (Gemini S32) | PASS ✗ |

**Výsledek:** 7 z 8 (nit je sporná i u nás). Chybu u nepravdy lab opravil **definicí E8** (holé tvrzení o mysli, které zkušenost mnoha lidí vyvrací), ne další otázkou; nové kolo se stejným pokynem ji chytilo a *„What waits until later still takes up room in the day“* i Lucernu 1 pustilo.
**Hranice:** osm vět, z toho jen dvě s ownerovým verdiktem; ostatní soudil Gemini. Vzory pro islandštinu nejsou.
