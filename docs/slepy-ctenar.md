# Slepý čtenář — pevný pokyn (od 2026-12-13)

Owner 2026-12-13: *„chyba u čtenářů mi přijde moc velká. Je to pořád dokola. Někdo tu práci musí dělat dobře a buď to budeš dělat ty, nebo se naučíš psát, jak mají blind readers číst.“*
Proč dosud selhávali (Gemini „Sféry runového výkladu“ výměna 39, ověřeno labem): pokyn se psal pokaždé znovu a po každé chybě se k němu přilepila další otázka; čtenář neměl vzor, co owner schválil a co ne; a týž metr dostala scéna i aforismus, takže pustil nesmysl a shodil silnou větu.

**Jak se používá**
1. Pokyn níž se čtenáři **zkopíruje celý a beze změny**, jen se pod něj vloží věty. Podle druhu věty se vybere část A, nebo B (obě mají společné jádro).
2. **Pisatel (lab) si před odesláním položí tytéž otázky sám** (owner: *„nauč se psát, jak mají blind readers číst“*). Čtenář je kontrola, ne korektor.
3. Verdikt dělá jen **ERROR** (přepsat). **NOTE** čtenář nerozhoduje: jde ownerovi, jen když se týká věty, kterou owner uvidí.
4. Pokyn se mění jen tady, a jen se vzorem, který posoudil owner (věta + jeho slova). Žádné přilepování otázek v jednom kole.
6. **Vzor jen z téže verze a téže vrstvy, s ownerovým důvodem.** Čtení V4 se měří tím, jak V4 definuje každou větu (`docs/eval/2026-11-26-v4-sfery/kostra-v4.md` oddíl 5), ne pochvalou z V2. Do 2026-12-13 tu stál jako vzor dobré věty kluk se sušenkou; to je **vzor citu** (jakou váhu má obraz mít), ne podoba věty V4 (kostra H59, H109; owner 2026-12-13: *„popisuje chování dítěte. Tohle je krok zpět, a ne dopředu“*).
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

**Část A — celé čtení V4 (čtyři věty a ✦, je-li), vkládá se pod pokyn i se vzory:**
```
PART A — a whole reading. Judge each sentence by its job, and the four together:
S1 the picture: a moment that is not yet decided.
   V1 ERROR: it is already resolved, or it gives away what the reading should reveal later.
S2 names the rune inside the action of S1 and says what it does there, impersonally.
   V2 ERROR: it talks about the reader or about people in general, or gives a dictionary definition of the rune.
S3 stays in the same scene: something happens next, or one more detail shows.
   V3 ERROR: it leaves the scene (a reflection, a lesson), repeats the things of S1, or contradicts S2.
S4 one open question inside the picture.
   V4 ERROR: it can be answered yes or no, it is a lesson, it asks what the reader feels, or the scene cannot answer it.
✦  the deeper meaning without the picture: none of the scene's things, an observation or a question, no command.
   V5 ERROR: it retells the picture, repeats S4, or is turned on the reader ("…, including you").
A beautiful picture does not make a good reading: say whether the four sentences go somewhere together.

A-ERROR (V1) "At the top you shake out a grain of sand that felt like a stone."
        Owner: it gives away at once what is in the boot, and "it spoils the whole reading".
A-PASS  (S1) "Something in the boot presses like a stone, and the walk goes on."
        Owner: "it sounds better when it is not decided from the start what is in the boot".
A-ERROR (E1) "When the hands stay with the work, how much of the whistle stays in them?"
        Owner: "total nonsense": a whistle cannot stay in hands.
A-ERROR (V5) a ✦ that ends "…, including you"
        Owner: "that is pretty much an order"; the reader draws the conclusion themselves.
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

Původ vzorů A: úkoly vět = kostra V4 oddíl 5 a „poznáš, že je špatně“ z `docs/eval/2026-12-01-kenaz-sfery/kenaz-vety-navrh.md` oddíl 6 (owner *„mnohem lepší. Všechno.“*); obě zrnka owner k čtením v appce 2026-12-07 (hlášení 85c118c3, tamtéž oddíl 8); *„including you“* hlášení fa8567cd (kostra H93). Vzory B: věta o hvízdání owner 2026-12-11; Generosity owner 2026-12-09 (*„to je ono“*, retezec-gemini.md oddíl 4); ruce a slyšení owner 2026-12-13; prázdné Zrcadlo Gemini výměna 35, owner ho předal. Vzory jsou anglicky, owner viděl část z nich česky.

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

⚠️ **Část A této zkoušky neplatí** (2026-12-13): vzory byly z V2 a čtenář soudil jednotlivé věty, ne čtení V4. Zopakuje se na celých čteních Kenazu V4 z appky, ke kterým owner poslal hlášení.
**Výsledek:** 7 z 8 (nit je sporná i u nás). Chybu u nepravdy lab opravil **definicí E8** (holé tvrzení o mysli, které zkušenost mnoha lidí vyvrací), ne další otázkou; nové kolo se stejným pokynem ji chytilo a *„What waits until later still takes up room in the day“* i Lucernu 1 pustilo.
**Hranice:** osm vět, z toho jen dvě s ownerovým verdiktem; ostatní soudil Gemini. Vzory pro islandštinu nejsou.
