# Zásobník — dobré věci, které zatím nemají místo

**Tenhle soubor vlastní jen:** věc (hlas, text, obraz, nápad, postup, cokoli), která se nehodila tam, kam vznikla, ale je dobrá a může
sedět jinde. Owner 2026-12-15: *„nevim jak resite to co se pro nejakou cast nehodi, ale mozna bude pro jinou tak aby session o tom vedeli
a pokud tomu najdou vyuziti tak to pouziji. nejde jen o to jak treba ted runar mluvi. muze jit o jakoukoliv vec.“*
*Changelog: 2026-12-15 založeno (Rúnar V4).*

## Jak se s tím pracuje
1. **Kdo sem píše:** každá session, když owner něco odmítne pro dané místo, ale řekne, že by se to hodilo jinam (nebo to zjevně platí).
   Jeden řádek: co to je, kam to nešlo a proč, kam by mohlo, kde je celé znění.
2. **Kdo odsud bere:** každá session, než začne psát nový text nebo vymýšlet nový tvar. Najde ho i `node scripts/utils/uz_vime.js <pojmy>`.
3. **Kdo věc použije,** napíše do sloupce „použito“ kam a kdy; řádek zůstane. Použití musí projít pravidly nového místa a ownerem.
4. **Co sem nepatří:** co owner odmítl celé (to je v labu), úkoly (`RUNAR_BACKLOG.md`) a látka k jedné runě (heslo v `docs/runy/`).

## Věci
Nápad, který má téma, bydlí v jeho kartě, oddíl „Nápady, které čekají“ (H166): č. 1 = N7 (Zrcadlo), č. 2 = N8 (životní runa).
| # | co | kam to nešlo a proč | kam by mohlo | celé znění | použito |
|---|---|---|---|---|---|
| 1 | **hlas „plynulé vyprávění“** — třetí osoba, věta navazuje na větu, děj v čase, odstavec na jeden dech | životní runa; owner 2026-12-15: *„hlas 2 je lepsi. pro zivotni runu to urcite nepouzijem ale treba nekde jo“* | statická runa v Kolekci, Zrcadlo, web | `docs/eval/2026-12-14-encyklopedie-run/zivotni-runa.md` oddíl 18.4 | — |
| 2 | **otevřený vějíř** (dřív skryté pojmy; owner 2026-12-15: *„otevreny vejir! to je ono“*, pracovní list životní runy oddíl 20) — označené slovo v textu, pod kterým je krátká předem napsaná definice ve 2–3 podobách, bez volání modelu | ownerův nápad 2026-12-15, *„trochu mimo zivotni runu … chci to jen mit zapsane jako myslenku“* | životní runa, Zrcadlo, výklady | tamtéž, oddíl 18.5 (dvě ukázky) | — |
| 3 | **Jera, dvě věty z runy dne v2** (owner 2026-12-19, H199: *„druha a treti veta se mi libi … pokud zjistime ze jsou pouzitelne pro nase runy muze to byt pomoc“*): *„You may be short of patience when you cannot yet see what your effort has brought.“* · *„Today, you might think over the difference between waiting for something to mature and waiting for it to happen on its own.“* | runa dne v2 je obsahuje, V4 je ještě nemá: Jera nemá heslo ani sféry; v podobě runy dne V4 neobstojí (věta 3 radí „Today, you might think…“, věta 2 tvrdí, co člověk cítí) | heslo Jery: semínka napětí sfér — *waiting that tends × waiting that only hopes* (z věty 3) · *the effort already given × the result not yet visible* (z věty 2); ověří se slepým přiřazením napětí k runě a kontrolou runy dne z karty, až budou sféry; při založení hesla se řádek přesune do záznamu pokusů Jery (jera.zkouseno, zatím neexistuje) | `supabase/functions/_shared/runa_dne_knihovna.mjs` řádek 148 (Jera, en, varianta 2, v5.23-runa-dne) | — |
