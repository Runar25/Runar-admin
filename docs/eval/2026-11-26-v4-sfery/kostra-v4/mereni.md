# Karta V4: měření a testy

**Stav:** STABILNÍ — testy T0–T4b hotové; další podle [../plan-testu.md](../plan-testu.md).
**Co to je:** jak se V4 ověřuje: testy, měřítka čtení a obrazu, slepé čtení. Návrhy a první testy dělá lab bez volání API (H35, H41).
**Postup pro agenty, kteří posuzují text:** `docs/postup-agenti.md`; slepý čtenář vět: `docs/slepy-ctenar.md`.

## Testy
| test | otázka | výsledek |
|---|---|---|
| [T0](../t0/README.md) | zadání V4, třídění obrazů v2, kalibrace soudce | hotovo 2026-11-28 |
| [T1](../t1/README.md) | drží zadání hotový obraz, zůstane 3. osoba? | 2026-11-28 |
| [T2](../t2/README.md) | víc pokračování jednoho obrazu (věta 3) | 2026-12-01 |
| [T3](../t3/README.md) | jak má znít věta 2 (tehdy definice; dnes runa v ději — H57, H58) | 2026-12-01 |
| [T4](../t4/README.md), [T4b](../t4b/README.md) | emoce jako tón → tón 0 účinku; konce s formulí | 2026-12-01/02 |
| T5 | islandsky | čeká na opravu konců (H48) |

## Měřítka
Měřítka čtení 4M1–4M7: [../kostra-v4-historie.md](../kostra-v4-historie.md) oddíl 7 (4M1: soudce runu zná, záměna není vada). Měřítka obrazu:
[../system-obrazu.md](../system-obrazu.md) oddíl 3 bod 5 — hádání runy z 25 jednořádků už není brána, protože táhlo obrazy k symbolu runy.

## Hluchá místa a otevřené
| # | otevřené | odkud |
|---|---|---|
| 28 | slepé řazení T4 ownerem (list k dispozici) | [../t4/slepe-razeni.md](../t4/slepe-razeni.md) |
| 41 | **měřítka 4M1–4M6 dnes nespouští žádný stroj** — jen tabulka v historii (4M7 má bránu v `verify_obrazy_navrh.js`). Buď brána, nebo pryč: 4M5 a 4M6 jako brána při commitu knihovny, soudci 4M1–4M4 při změně varianty | CODE-tune 2026-12-05, D 2026-12-05 (9) |
| 60 | zkoušky pro Zrcadlo a Lucernu nejsou | karta [zrcadlo.md](zrcadlo.md) |

## Podklady
[../plan-testu.md](../plan-testu.md) (pořadí testů a co který rozhodne) · [../test-zameny/README.md](../test-zameny/README.md)
