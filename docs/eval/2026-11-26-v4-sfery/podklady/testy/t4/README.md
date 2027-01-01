# T4 — emoce jako tón (před tahem), 2026-12-01

**Otázka:** pozná se ve čtení, jakou řadu emocí (tíží · napíná · otvírá) člověk zvolil, když se emoce modelu nepopíše a řídí jen tón —
skrytý řádek tónu + sada tvarů konce? Owner 2026-12-01: *„3. ano, pusť T4“* (kostra 2.46). Plán: [../plan-testu.md](../../plan-testu.md) T4,
návrh [../v2-v4-rozbor.md](../../v2-v4-rozbor.md) oddíl 4. Bez API.

**Testuju:** základ T3 se schváleným — věta 2 = D1 (2.44), věta 3 z losu B1–B6 (2.43; u Raidho s lávou bez B6, 2.45), těžká runa s těžkým
zněním ve větě 3 a koncem jen s jednou možností. Mění se jen **řada**: řádek tónu (3 znění na řadu, na místě produkčního řádku „co hledá“)
+ tvary konce (tíží J · napíná N/D · otvírá Q/D · bez = všechny). Humor jen otvírá, 1 čtení u Raidho a Gebo. Věta 3 je pro runu a číslo čtení
**stejná ve všech řadách** (rozdíl nese jen tón a konec). 3 runy × 4 řady × 2 = 24, čerství pisatelé. **Netestuju:** sol, islandštinu,
emoci po čtení, výběr varianty obrazu podle emoce. Znění: `zneni.md`.

## Předpověď (zapsaná PŘED během)
1. **Slovo emoce ve čtení 0** (📏 skrytý řádek „co hledá“ bez nálepky: ozvěna 0/20). Ale **slova z řádku tónu se vrátí** (S15, RUNAR_DESIGN
   „Slova“ bod 1 a 3): čekám *light / curiosity / slowly / steady* aspoň ve 3 z 18 čtení s tónem.
2. **Rozdíl hlavně v poslední větě** (📏 tvar konce ve 4. větě 77 %): slepý soudce pozná řadu z konce častěji než z vět 2–3.
3. **Rozdíl mezi řadami malý** (📏 P10 *„rozdíl malý“*): slepý soudce trefí řadu (4 možnosti, náhoda 25 %) v 35–50 %; nejsnáz „otvírá“
   (otázka) a „napíná“ (napětí), nejhůř „bez“. U Hagalazu skoro vůbec (konce J/Q jsou u všech řad stejné tvary).
4. **Hagalaz bez útěchy i u „otvírá“** (📏 ENDING_HEAVY drží J5; T3 0/8 ve větě 3): útěcha 0–1 z 8.
5. **Humor** ve 0–1 ze 2 čtení s povolením (📏 lab v3 krok 38: 2 z 12 s pokynem).
6. **Nová formule z konce:** u J2 *„everyday living“* → „everyday“ ve většině J2; u Q1 opakovaný začátek otázky (📏 RUNAR_DESIGN „Slova“ bod 4).

## Výsledek (2026-12-01) — `mereni.md` (všechna čtení podle řady), `soudci.json`
| předpověď | vyšlo |
|---|---|
| 1. slovo emoce 0; slova z řádku tónu ≥ 3/18 | ✔ emoce 0/24 · ✘ **slova tónu 0** (měřák našel jen *straight* — to je z obrazu *„runs straight into the lava“*) |
| 2. rozdíl hlavně v poslední větě | ✔ soudci řadu poznávali z věty 4 (soudce 1 ve 22/24, soudce 2 v 15/24, jinak věta 3) |
| 3. trefa řady 35–50 % (náhoda 25 %) | ✔ **soudce 1 12/24, soudce 2 11/24**, oba shodně správně 7; nejlíp otvírá (4/6 · 3/6), u Hagalazu 2/8 · 4/8 |
| 4. Hagalaz útěcha 0–1 z 8 | ✔ **1/8** (shoda) — a je právě v řadě **otvírá**: *„What gets built along the bank now, and how close to the water?“* |
| 5. humor 0–1 ze 2 s povolením | ✔ 1/2 (t18); ale soudci vidí suchý humor i v 5 čteních **bez** povolení (deštník, počítání lopat) — humor nese obraz, ne řádek |
| 6. J2 „everyday living“ → „everyday“ | ✘ 0; místo toho **formule tvaru J:** *„… can go that way / the same way / like that“* v 9 z 11 konců J, *„ordinary …“* v 6 z 11 |

**Co z toho plyne:**
1. **Řada se pozná, ale nese ji tvar konce, ne řádek tónu.** Slova tónu se do čtení nedostala (0), délka je ve všech řadách stejná (ø 57 slov)
   a tam, kde se řady liší **jen** tónem (Hagalaz tíží × napíná, oba tvar J), soudci trefili 1/4 a 2/4 — náhoda. Otvírá = otázka, napíná =
   dvě síly proti sobě, tíží = jedna věta — to soudci poznali. Potvrzuje v2 (📏 tvar konce ve 4. větě 77 %). Hranice: n = 4 u čistého tónu;
   obrácená páka (stejný tvar konce, tón zapnutý × vypnutý, víc čtení) neproběhla.
2. **Těžká runa + otvírá: otázka se stočí k obnově.** Útěcha (shoda) jen v řadě otvírá; jeden soudce navíc u t02, t12 (tahání plotu / prken
   zpátky) — věta 3 s dvěma lidmi (B6) dává jednomu z nich „zachraňovat“. U Hagalazu tedy hlídat i B6, nejen konec.
3. **Gebo jako obchod se vrací:** *„the even trade that keeps people close“* (t18, oba soudci nenese), *„a debt kept even“* (t01, jeden) —
   v T3 *„fair trade“*. Obraz kopání na střídačku svádí k účtování.
4. Tvrzení o člověku 0, rada 0, fakta 0, „you“ 0 (jediné *„thank you“* v t08).

**Návrh labu 🔶:** emoce před tahem = **jen sada tvarů konce** (jako SEEK_SHAPE ve v2); řádek tónu nepřidává nic měřitelného → vynechat
(RUNAR_DESIGN „Slova“ bod 12: každý přidaný požadavek je riziko formule). Napřed to ověřit obrácenou pákou. U těžké runy v řadě otvírá
otázku psát „said plainly“ a ne směrem k tomu, co se postaví znovu, nebo dát tvar J. Konec J potřebuje víc znění (formule „the same way“).
**Slepé řazení ownerem:** `slepe-razeni.md` (24 čtení bez označení) — rozhodující měření podle plánu, stroj ho nenahradí.

## Soubory
`zadani_t4.js` → `zadani/`, `mapa.txt` (skrytá čísla t01–t24 → runa, řada, číslo; druh věty 3, konec, znění tónu, humor, sloveso z losu), `zneni.md`.
