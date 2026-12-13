# Karta V4: myšlenka ✦

**Stav:** STABILNÍ — směr platí; principy sfér zapsané nejsou a test není.
**Co to je:** jedna věta pod čtením, kterou si člověk odnese (H66). Hlubší význam čtení bez obrazu.
**Před ní:** single čtení ([single.md](single.md)) · **po ní:** v appce dnes Ask a deník; ve V4 u Rune Seeker zatím nic dalšího (otevřené 62) · **protějšek:** runa dne ([runa-dne.md](runa-dne.md)).

## V appce dnes (z kódu — píše stroj, ručně needitovat)
<!-- kod:myslenka -->
| tarif | ✦ pod čtením (`TIERS.*.reading_thought`) | Asků po čtení (`asks_per_reading`) |
|---|---|---|
| Visitor (`free_trial`) | ne | 0 |
| Rune Seeker (`rune_seeker`) | ano | 0 |
| Rune Walker (`standard`) | ano | 1 |
| Rune Wanderer (`premium`) | ano | 2 |

Zdrojová runa ✦ ve výkladech (`_THOUGHT_SOURCE`, pořadí runy ve výkladu od 0): SINGLE 0 · KRIZ 0 · NORNS 2 · HORSESHOE 6 · YGGDRASIL 3. Zadání ✦ výkladu: `THOUGHT_LINE_VYKLAD` · Kříž anglicky: `THOUGHT_LINE_KRIZ_EN`.
<!-- /kod -->
Slovy (ověřeno v kódu 2026-12-13): u single bere model zdroj ✦ z myšlenky sféry, jinak z odstavce runy v Kolekci, z obrazu nikdy (`_thoughtLine`);
u výkladů je ✦ pointa celku bez obrazu a bez jména runy. Uživatel ji vidí jako zlatý řádek pod čtením i v deníku; do hlasu nejde (smoke ㉱).
Co ✦ ve výkladech dnes je, definuje `RUNAR_SPREADY.md` (blok `myslenka-ve-vykladech`).

## Platí ve V4
| co | pravidlo a proč | stav |
|---|---|---|
| kdo ji má | **Rune Seeker; od Standardu ji nahrazuje Zrcadlo**, aby pod sebou nestály dvě obecné věty (H126) | ✅ |
| zdroj | každá sféra dostane zapsaný **princip** — jak se na věc dívat o krok dál, než ukazuje děj obrazu (u zrnka v botě: dívat se o krok dopředu, ne jen na bolest pod patou). Z principu se dopředu píše runa dne a model z něj skládá ✦. Zdroj je princip sféry, ne Kolekce (H66) | ✅ směr |
| obsah | nesmí shrnout obraz ani zopakovat větu 4 — je to **hlubší význam bez obrazu**, žádné věci ze scény; přidá směr, který v obraze není (H78, H104) | ✅ |
| tvar | otázka nebo postřeh do 12 slov, bez příkazu (4J3); bez přilepeného dovětku na čtenáře („…including you“), závěr si udělá sám (H93) | ✅ |
| nálada | ✦ se podle nálady nemění (H119) | ✅ |
| výklady | V4 pro výklady až po single; platí tam totéž rozdělení podle tarifu (H126, karta [vyklady.md](vyklady.md)) | ✅ odloženo |

## Hluchá místa a otevřené
| # | otevřené | odkud |
|---|---|---|
| — | **principy sfér nejsou zapsané** a test ✦ z principu není | tato karta |
| — | vada VD33 otevřená: ✦ nevychází z runy ani čtení (7 hlášení) | `docs/kostra/kostra.json`, `node scripts/verify_kostra.js --vady` |
| 62 | **co Rune Seeker dostane po ✦ ve V4** — Lucerna 1 je až od Standardu | Runar-read 2026-12-13 |
| 58 | co se uloží do deníku (✦ ano, Zrcadlo a Lucerna nikde) | karta [navrat.md](navrat.md) |

## Podklady
[../kruh-rozbor.md](../kruh-rozbor.md) oddíly 10 a 15 (zdroj ✦, „o krok dál“) · [lab výkladů](../../2026-12-06-vyklady-myslenka/README.md) (✦ ve výkladech v2)
