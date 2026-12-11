# Jak model pracuje se vstupy (GENEROVANÉ `node scripts/kostra_vstupy.js --zapis`, needitovat)

Čtení jedné runy ze solu, EN: **84**. Slovo = kmen plnovýznamového slova. „Převzal“ = aspoň jedno slovo vstupu ve větě; „doslova“ = úsek ≥ 3 slov. Shoda neříká příčinu (§25); vstupy podle dnešních builderů. Kostra: `docs/kostra/KOSTRA.md` (vstupy V1–V12).

## 1. Každý vstup: jak často ho model převezme a do které věty

| vstup | čtení s ním | převzal | věta 1 | věta 2 | věta 3 | věta 4+ | doslova ≥ 3 slova |
|---|---|---|---|---|---|---|---|
| obraz | 84 | 100 % | 100 % | 44 % | 43 % | 26 % | 70 % |
| slovo významu | 84 | 82 % | 10 % | 44 % | 33 % | 14 % | 1 % |
| úhel | 73 | 67 % | 47 % | 19 % | 15 % | 18 % | 14 % |
| podoba oblasti | 24 | 96 % | 17 % | 13 % | 38 % | 79 % | 17 % |
| tvar konce | 73 | 95 % | 40 % | 27 % | 38 % | 77 % | 25 % |
| otázka runy | 67 | 88 % | 18 % | 34 % | 30 % | 75 % | 19 % |
| klíčová slova runy | 84 | 75 % | 19 % | 38 % | 42 % | 19 % | 0 % |

## 2. Co si model v obraze (věta 1) přidal sám — podle úhlu otevření

Slova věty 1, která nestojí v žádném vstupu čtení. Opakuje-li se slovo u téhož úhlu, je to zvyk úhlu (u úhlu [3] tak vznikl pant).

- **úhel [0]** (9 čtení) — „Open with one quick glance at the whole image, then let everything fal…“ · průměr vlastních slov ve větě 1: 6.7 · opakují se: see 7, only 5, moment 3, while 2, faint 2, place 2, reaches 2, eye 2, yet 2, hearth 2
- **úhel [1]** (10 čtení) — „Open on the smallest detail in the image, the part someone would walk …“ · průměr vlastních slov ve větě 1: 7.4 · opakují se: thin 3, beneath 3, where 3, beside 2, rests 2, dark 2, remains 2, while 2, rim 2, catches 2
- **úhel [2]** (19 čtení) — „Open with the motion already underway in the image. If nothing moves, …“ · průměr vlastních slov ve větě 1: 6.5 · opakují se: against 3, runs 3, ground 3, branches 3, beneath 3, red 3, edge 3, hand 2, wall 2, white 2, thread 2, down 2, wind 2, torn 2, past 2
- **úhel [3]** (7 čtení) — „Open with the one thing in the image that stays fixed while the rest g…“ · průměr vlastních slov ve větě 1: 5.4 · opakují se: hand 2, fence 2, post 2, loose 2, against 2
- **úhel [4]** (13 čtení) — „Open with the part of the image that is out of sight — under it, behin…“ · průměr vlastních slov ve větě 1: 6.8 · opakují se: beneath 9, cannot 5, see 4, beyond 3, still 3, roots 2, holds 2, grass 2, far 2, frost 2, stays 2, shadow 2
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
| The reindeer lifts its head, on guard | 2 | 5, 0 | 8.5: clearing, grass, gives, way, trees, ear, toward, sound, see, standing, still, ears |
| When the scree starts to slide the root takes the strain and the ground above it goes nowh | 2 | 4, 5 | 8.0: beneath, holds, fast, loose, stones, begin, shift, grit, pressed, bark, meets, firm |
| At the meeting you stand up for the one who is not in the room | 1 | 4 | 8.0: closed, door, person, being, discussed, cannot, hear, name |
| In the low sun a whole trail of footprints comes to light across the field, for a moment,  | 1 | 4 | 8.0: beneath, grass, old, lie, until, catches, shallow, hollow |
| One voice starts the song and the room finds it line by line | 1 | 2 | 8.0: others, join, last, note, carries, past, empty, chair |
| The card lies face down and no one has turned it over | 1 | 3 | 8.0: corner, pressed, against, table, loose, edge, lifts, but |
| The log you add is still wet, and the fire hisses and smokes before it catches | 1 | 2 | 8.0: where, meets, thin, grey, smoke, curls, dark, bark |
| After the storm, only the tree with deep roots is still standing | 3 | 2, 4 | 7.7: wind, can, see, among, fallen, branches, torn, earth, beneath, ground, though, cannot |
| On the windowsill the seedlings stretch toward the light | 2 | 4, 5 | 7.5: beneath, soil, fine, roots, spread, where, cannot, see, bend, stems, still, thin |
| Four families have sat at the same table in the farmhouse, and the table has stayed where  | 1 | 1 | 7.0: shallow, groove, marks, chairs, rubbed, floor, beside |
| You wake, and dawn has already changed the light in the room | 1 | 5 | 7.0: reaches, chairs, around, family, table, lose, shadows |
| The ptarmigan turns white for the snow and brown again for the heath, on a clock older tha | 1 | 1 | 7.0: dark, feather, remains, ankle, while, rest, coat |
| The horse finds the ford across the glacial river though you cannot see it | 1 | 2 | 7.0: testing, stones, beneath, cloudy, water, before, crossing |
| The rowan by the farmhouse bends flat in the gust and rights itself the moment it drops | 2 | 2 | 7.0: red, berries, trembling, against, wall, almost, ground, rises, falls, away, still, branches |
