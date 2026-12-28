# Jak model pracuje se vstupy (GENEROVANÉ `node scripts/kostra_vstupy.js --zapis`, needitovat)

Čtení jedné runy ze solu, EN: **96**. Slovo = kmen plnovýznamového slova. „Převzal“ = aspoň jedno slovo vstupu ve větě; „doslova“ = úsek ≥ 3 slov. Shoda neříká příčinu (§25); vstupy podle dnešních builderů. Kostra: `docs/kostra/KOSTRA.md` (vstupy V1–V12).

## 1. Každý vstup: jak často ho model převezme a do které věty

| vstup | čtení s ním | převzal | věta 1 | věta 2 | věta 3 | věta 4+ | doslova ≥ 3 slova |
|---|---|---|---|---|---|---|---|
| obraz | 96 | 100 % | 99 % | 47 % | 44 % | 25 % | 74 % |
| slovo významu | 96 | 81 % | 10 % | 42 % | 32 % | 16 % | 1 % |
| úhel | 80 | 69 % | 48 % | 19 % | 14 % | 19 % | 13 % |
| podoba oblasti | 24 | 96 % | 17 % | 13 % | 38 % | 79 % | 17 % |
| tvar konce | 80 | 94 % | 40 % | 29 % | 38 % | 76 % | 26 % |
| otázka runy | 77 | 86 % | 17 % | 34 % | 32 % | 68 % | 18 % |
| klíčová slova runy | 96 | 74 % | 19 % | 35 % | 45 % | 20 % | 0 % |

## 2. Co si model v obraze (věta 1) přidal sám — podle úhlu otevření

Slova věty 1, která nestojí v žádném vstupu čtení. Opakuje-li se slovo u téhož úhlu, je to zvyk úhlu (u úhlu [3] tak vznikl pant).

- **úhel [0]** (9 čtení) — „Open with one quick glance at the whole image, then let everything fal…“ · průměr vlastních slov ve větě 1: 6.7 · opakují se: see 7, only 5, moment 3, while 2, faint 2, place 2, reaches 2, eye 2, yet 2, hearth 2
- **úhel [1]** (12 čtení) — „Open on the smallest detail in the image, the part someone would walk …“ · průměr vlastních slov ve větě 1: 7.5 · opakují se: thin 4, beside 3, beneath 3, where 3, rests 2, though 2, soil 2, dark 2, remains 2, while 2, seam 2, edge 2, rim 2, catches 2, miss 2
- **úhel [2]** (20 čtení) — „Open with the motion already underway in the image. If nothing moves, …“ · průměr vlastních slov ve větě 1: 6.4 · opakují se: against 4, runs 3, ground 3, branches 3, beneath 3, red 3, edge 3, hand 2, wall 2, white 2, thread 2, down 2, wind 2, torn 2, past 2
- **úhel [3]** (7 čtení) — „Open with the one thing in the image that stays fixed while the rest g…“ · průměr vlastních slov ve větě 1: 5.4 · opakují se: hand 2, fence 2, post 2, loose 2, against 2
- **úhel [4]** (17 čtení) — „Open with the part of the image that is out of sight — under it, behin…“ · průměr vlastních slov ve větě 1: 7.0 · opakují se: beneath 10, cannot 6, see 5, beyond 3, roots 3, though 3, still 3, holds 2, person 2, hear 2, grass 2, catches 2, ground 2, far 2, frost 2
- **úhel [5]** (7 čtení) — „Open at the edge of the image, where one thing turns into another.…“ · průměr vlastních slov ve větě 1: 6.4 · opakují se: reaches 2, still 2
- **úhel [6]** (8 čtení) — „Open by setting the seeker inside the image, at the spot where it is h…“ · průměr vlastních slov ve větě 1: 5.9 · opakují se: stand 5, beside 3, wet 2, worn 2, rests 2

## 3. Obrazy, ke kterým model přidává nejvíc vlastního (kandidáti na past obraz × úhel)

| obraz (z banky) | čtení | úhly | vlastní slova ve větě 1 |
|---|---|---|---|
| The bulb readies itself underground long before it shows | 1 | 1 | 12.0: thin, white, root, presses, through, dry, skin, where, scarcely, notice, beneath, soil |
| The old tree in the churchyard has outlived everyone who planted it | 1 | 6 | 11.0: beside, roots, lift, edge, gravestone, branches, reach, over, worn, thin, rain |
| Out on the heath a twig snaps, and the whole party goes quiet to listen | 1 | 4 | 10.0: beyond, bend, something, stays, when, falls, boots, still, wet, grass |
| The lid is still on the pot, but the smell says something is taking shape | 2 | 0 | 9.0: see, kitchen, moment, only, beaded, water, while, faint, rises, beneath, stove, place |
| The midnight sun never quite sets around Midsummer | 1 | 1 | 9.0: thin, strip, light, rests, beneath, door, though, barely, dipped |
| The flour bin scrapes empty three days before the boat is due | 1 | 1 | 9.0: pale, streak, clings, inner, seam, too, little, fill, palm |
| The sofa gets down the narrow stairs once you stop giving each other orders | 1 | 4 | 9.0: corner, catches, stairwell, wall, while, person, keep, calling, directions |
| The reindeer lifts its head, on guard | 2 | 5, 0 | 8.5: clearing, grass, gives, way, trees, ear, toward, sound, see, standing, still, ears |
| When the scree starts to slide the root takes the strain and the ground above it goes nowh | 2 | 4, 5 | 8.0: beneath, holds, fast, loose, stones, begin, shift, grit, pressed, bark, meets, firm |
| At the meeting you stand up for the one who is not in the room | 1 | 4 | 8.0: closed, door, person, being, discussed, cannot, hear, name |
| In the low sun a whole trail of footprints comes to light across the field, for a moment,  | 1 | 4 | 8.0: beneath, grass, old, lie, until, catches, shallow, hollow |
| One voice starts the song and the room finds it line by line | 1 | 2 | 8.0: others, join, last, note, carries, past, empty, chair |
| The log you add is still wet, and the fire hisses and smokes before it catches | 1 | 2 | 8.0: where, meets, thin, grey, smoke, curls, dark, bark |
| The catch is sold at the harbour, and by evening the money has become new nets | 1 | 1 | 8.0: loose, knot, sits, edge, easy, miss, beside, stalls |
| The seed lies in the frozen ground and waits for its time | 1 | 1 | 8.0: thin, seam, ice, soil, around, though, pass, without |
| You use the money you were setting aside, because the roof will not wait for spring | 1 | 4 | 8.0: shingles, water, reached, wood, though, cannot, see, ground |
| After the storm, only the tree with deep roots is still standing | 3 | 2, 4 | 7.7: wind, can, see, among, fallen, branches, torn, earth, beneath, ground, though, cannot |
| On the windowsill the seedlings stretch toward the light | 2 | 4, 5 | 7.5: beneath, soil, fine, roots, spread, where, cannot, see, bend, stems, still, thin |
| On the narrow path the one who walks with you shortens their stride to yours without a wor | 2 | 2, 4 | 7.5: person, beside, loose, stones, stop, shifting, underfoot, footsteps, draw, closer, though, hear |
| Four families have sat at the same table in the farmhouse, and the table has stayed where  | 1 | 1 | 7.0: shallow, groove, marks, chairs, rubbed, floor, beside |
