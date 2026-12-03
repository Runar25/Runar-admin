# Kostra Rúnar V4 — návrh systému (přestavěno 2026-12-03)

**Vlastní jen:** co v systému V4 platí **teď** — podle částí systému, ne podle data. Proč přestavěno: owner 2026-12-03 *„tohle je jako kostra,
která nás má provázet celým systémem, jo? Já chtěl robustní návrh a dostanu co?“* — do té doby tu stálo 55 výroků chronologicky a novější
rušil starší bez škrtu (rozbor P6: [system-obrazu.md](system-obrazu.md)).

**Jak číst a jak psát:**
- Řádek = co platí. ✅ rozhodl owner · 🔶 návrh labu, owner neschválil · ❓ otevřené (seznam v oddílu 8).
- Zdroj v závorce: **H<n>** = bod oddílu 2 v [kostra-v4-historie.md](kostra-v4-historie.md) (ownerova slova doslova, do 2026-12-03, H50–H55
  ze 3. 12.) · **D** = `RUNAR_DECISIONS.md`. Historie se nepřepisuje.
- Nový ownerův výrok **přepíše řádek tady** (a doslovná citace jde do historie jako další H); nepřidává se další bod na konec.
- **Všechno, co přijde — od ownera, jiné session, Gemini — se napřed ověří** proti jádru, novějším bodům a měření (owner 2026-12-03: *„všechno,
  co dostaneš od někoho, musíš zkontrolovat. I ode mě.“*). Každý bod historie má v [kostra-v4-zdroje.json](kostra-v4-zdroje.json) typ a co
  bylo ověřeno; `node scripts/verify_kostra_v4.js` (pre-commit) nepustí platný řádek, který stojí na otázce, pochybnosti nebo přebitém bodu.
- **Do kostry jde jen rozhodnutí a směr.** Ownerova otázka, pochybnost („nevím, co má dělat“), přemýšlení nahlas a příklad zůstávají jen
  v historii — nikdy jako pravidlo ani jako citace v řádku (owner 2026-12-03: *„moje poznámky, které nejsou cesta pro systém, jsi uvedl jako
  kostru“*). Před zápisem zkontrolovat proti jádru (oddíl 3) a proti novějšímu zdroji; rozbor [system-obrazu.md](system-obrazu.md) oddíl 6.
- Otevřené věci jen v oddílu 8. Soubory labu a co je platné: [README.md](README.md).

## 1. Cíl
- V4 je **nový ekosystém** výkladu, ne další verze promptu v2; Rúnar zůstává (H1, H11). Základ je **runa dne**, která v člověku vyvolá něco,
  co chce ten den prozkoumat v **single** čtení; pak Ask. Hledáme, jak člověka u appky udržet (H11).
- Obraz je forma, jak čtení udělat zajímavým a dostat do něj **islandskou přírodu** (owner 2026-12-02, [system-obrazu.md](system-obrazu.md) P3).
- Staví se **v labu z kusů v2**, do kódu jde jako **druhá cesta vedle v2** po schválení (H33). **Všechno tady, žádné volání API** (H35, H41).
- **Fakta musí být pravdivá** — co člověk zná, musí sedět (H42); jednotky metrické (owner 2026-12-03).

## 2. Tok pro člověka
| část | co platí | stav |
|---|---|---|
| runa dne | jedna kratší věta, obraz i význam v ní, třetí osoba, z knihovny bez modelu, neopakuje se (H7); vede do single (H11) | ✅ směr, věty neschválené ([runa-dne.md](runa-dne.md)) |
| single | emoce (volitelná) → tah → volba **sféry** (nebo nechá Rúnara) → obraz sféry → čtení → Ask → uložit | 🔶 tok; sféra ≠ obraz ✅ (H13) |
| volba sféry | sféra má zaujmout jménem, jen jedna na čtení, příště další; vidět, co už člověk otevřel (H10, H12); podoba jména ve výběru = test T8 (H37) | ✅ směr |
| Ask | Standard 1, Premium 2 na čtení (H10); hledání (seeking) jde do Asku (H19); otázky k sebepoznání — vyzkoušet tři cesty (H16) | ✅ |
| spready | až bude single (H6, H26); Norny = nápad Gemini (pozice vybírá sféru) | ✅ odloženo |
| Kolekce run | sféry jako hlubší vrstva — napřed ukázka (H9) | ✅ směr |

## 3. Jádro (platí pro všechno ve V4)
| id | zásada |
|---|---|
| 4J1 | zrcadlo, ne orákulum: nic nepředpovídá |
| 4J2 | žádné tvrzení o člověku (co cítí, ví, prožívá) |
| 4J3 | žádná rada ani rozkaz |
| 4J4 | každý text nese hmotný obraz runy — i odpověď v Asku |
| 4J5 | těžká runa nikdy útěchu (Hagalaz, Nauthiz, Isa, Thurisaz, Perth, Tiwaz) |
| 4J6 | Rúnarův hlas: věcný, klidný, bez klišé |
| 4J7 | islandština psaná islandsky a ověřená nástroji (Greynir, korpus) |
| 4J8 | runa se nevysvětluje slovníkem: věta 2 je vnitřní kompas, ne definice (oddíl 5); člověk se v obrazu pozná sám |
| 4J9 | žádný terapeutický slovník |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |
Zábrany modelu z v2 zůstávají (NO COLD READING, slova se známým účinkem S01–S15 v `docs/kostra/KOSTRA.md`) (H18).

## 4. Obsah runy: vrstvy, sféry, obrazy — systém v [system-obrazu.md](system-obrazu.md)
- **Pojmy** (owner 2026-12-02: *„vrstvy, které se dají vyložit zvlášť, a sféry, které jsou interakce mezi vrstvami“*): **vrstva** = síla runy
  s lidským významem a víc fyzickými podobami · **sféra** = děj mezi vrstvami · **slovo** = podoba vrstvy ve scéně · **jeviště** = zážitek,
  který zná skoro každý, z pěti domén (D 2026-12-02 (5)) · **obraz** = jeviště + slova + děj sféry (H55). Pořadí: sféra → co dělá → slova → obraz, nebo obráceně (H50, H56). Data: [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json), [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json);
  hlídá `scripts/verify_obrazy_navrh.js`.
- **Sféry:** runa jich má, kolik dovolí (H3); sféra je směr z napětí runy a podnět k zvědavosti (H12); zdroj = ownerův popis runy; záměna
  s jinou runou není vada (H32, D 2026-11-28 (1)); Kenaz bez vředu (H8).
- **Ownerovy vzory — dva druhy** (H58, H59): dva druhy ownerových vzorů měří dvě různé věci: **vzor citu** (kluk posune poslední sušenku sestře — malý čin, který něco stojí;
  člověk tu chvíli zná ze svého života a něco v něm pohne) říká, jakou váhu má obraz mít; **vzory prostředí** (chůze po pláži, výšlap,
  cesta lesem, oheň v krbu) jsou místa, která zná skoro každý a ve kterých se člověk snadno cítí být — samy o runě nic neříkají. Obraz
  pro sféru vznikne, až se do takového prostředí dostanou vrstvy runy a mezi nimi se odehraje děj sféry s citovou vahou jako u sušenky. Kde se prostředí k runě hodí, obraz vznikne v něm.
- **Obraz:** úplně nový, rozmanitý (H2); dodáváme ho my, model ho jen upravuje (H14, H23); typický zážitek, ve kterém se člověk pozná, ne
  pohlednice (H51, H54); **1–3 nejsilnější obrazy na sféru** jako základ (H51); každé slovo má význam (owner 2026-12-02); pět domén, moderní
  zatím ne (D 2026-12-02 (5)); roční období stranou (H38); atmosféra = lidský prožitek (postup-obraz 5.9).
- **Známky u zdroje**, jen owner dává A (H39; [knihovna/README.md](knihovna/README.md)).

| runa | vrstvy a sféry | obrazy | stav |
|---|---|---|---|
| Kenaz | 3 sféry (Odhalení, Tvoření, Péče o oheň), starý model bez vrstev | 3 sféry + 3 atmosférické v produkci v2 (P22, D 2026-12-02 (6)–(8)) | ✅ test na produkci |
| Hagalaz | 6 vrstev, 3 sféry | 3 — ukázka systému (vlna na pláži, pobřeží po bouři, skriða na výstupu) | 🔶 čeká na ownera |
| Isa, Raidho, Gebo | vrstvy a sféry | žádné — 12 obrazů owner odmítl 2026-12-03 (`knihovna/stare/`) | 🔶 |

## 5. Single čtení (věty) — dramaturgie čtyř vět
Zdroj: metodika Gemini, kterou owner předal 2026-12-02 ([../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-02-gemini-metodika-vrstev.md));
owner 2026-12-03 k opravě od Gemini: *„Gemini verze je poslední správná“*. Věty 2–4 píše model ze vstupů (H23); obraz dodáváme my (H14).
| věta | co dělá | stav |
|---|---|---|
| 1 vstupní brána | hotový obraz z knihovny se všemi vrstvami sféry; model ho jen upravuje; úhel otevření zkusit bez něj (H29) | ✅ |
| 2 vnitřní kompas | přeloží vrstvy z věty 1 do obecného lidského principu, ve třetí osobě, **bez slovníkové definice runy** — aby čtenář věděl, na co se v obrazu dívá (H57) | ✅ směr; test zatím ne |
| definice runy | slovníková definice runy jako **samostatná věta pod čtením**, stejně jako myšlenka ✦ — mimo čtyři věty i mimo Ask (H58) | ✅ směr; podoba a místo v UI zatím ne |
| 3 třecí bod | zapojí další vrstvu obrazu (vedlejší účinek, přílišná síla, špatná chvíle) a ukáže, kde v lidském jednání vzniká chyba nebo slepé místo; neopakuje kulisy věty 1 | 🔶 neověřeno — jak to dopadne, ukáže test |
| 4 závěrečný hrot | otevřená, neosobní otázka postavená na napětí mezi vrstvami; otevírá dveře do Asku; emoce smí měnit jen tady (oddíl 6) | 🔶 neověřeno — jak to dopadne, ukáže test |
| osoba | třetí osoba bez „you“ (H27); „you“ jako pozorovatel až po T4 (H46) | ✅ zkouší se |
Testy T2–T4b měřily dřívější podobu vět (los druhu pokračování ve větě 3, definice ve větě 2, tvary konce) — jejich data platí jako údaj
o modelu, ne jako rozhodnutí o dramaturgii. Co víme z v2 o modelu: bere vstup doslova — obraz v knihovně musí být napsaný, jak má zaznít;
co v zadání stojí jako slovo, model vysloví (S08, S12) — emoci mu nepojmenovávat (H21).

## 6. Emoce
- **Obraz a věty 1–3 se podle emoce nemění** — obraz je ověřený (vrstvy, islandština z knihovny, 4J7) a „nevšimne si, protože je rozrušený“
  by bylo tvrzení o člověku (4J2). Emoce smí měnit jen **větu 4** (tvar konce, směr pohledu) nebo **jednu větu mimo čtení**, když ji člověk
  zvolí (oprava Gemini 2026-12-03, owner *„Gemini verze je poslední správná“*). Vzor věty mimo čtení, který owner schválil: *„Někdy to, co teď
  přikládáš, není suché poleno, ale mokré dřevo – potřebuje čas vyschnout, než začne hřát.“*
  ([../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md))
- Platí dál: emoce se modelu nepojmenuje (H21); řádek tónu pryč, T4 0 účinku (H47); počet emocí je náčrt (H15).

## 7. Měření a testy
| test | otázka | výsledek |
|---|---|---|
| [T0](t0/README.md) | zadání V4, třídění obrazů v2, kalibrace soudce | hotovo 2026-11-28 |
| [T1](t1/README.md) | drží zadání hotový obraz, zůstane 3. osoba? | 2026-11-28 |
| [T2](t2/README.md) | víc pokračování jednoho obrazu (věta 3) | 2026-12-01 |
| [T3](t3/README.md) | jak má znít věta 2 (tehdy definice D1; dnes kompas a definice pod čtením — H57, H58) | 2026-12-01 |
| [T4](t4/README.md), [T4b](t4b/README.md) | emoce jako tón → tón 0 účinku; konce s formulí | 2026-12-01/02 |
| T5 | islandsky | čeká na opravu konců (H48) |
Měřítka čtení 4M1–4M7: [kostra-v4-historie.md](kostra-v4-historie.md) oddíl 7 (4M1: soudce runu zná, záměna není vada). Měřítka obrazu:
[system-obrazu.md](system-obrazu.md) oddíl 3 bod 5 — hádání runy z 25 jednořádků už není brána.

## 8. Otevřené (jediné místo; dřív oddíl 8a historie, čísla zůstávají)
Když owner odpoví, řádek se přepíše do oddílů 1–7 a tady se smaže. Uzavřeno při přestavbě 2026-12-03: 1 (→ H52), 6 a 7 (→ H43, H44),
10 (owner 2026-12-02: *„myšlenka ✦ má svoje pravidla … tu vůbec neřešíme“*), 19 (obrazy v2 nahrazuje systém), 20 (svíčka místo zápalky, P22),
25, 26, 32 (návrh přepracování neplatí, oddíl 4). Večer 2026-12-03 po opravě Gemini: 27, 30, 31 (konce a věta směru nahrazuje
dramaturgie, oddíly 5 a 6), 33–36 (dřívější „věta 3, věta 4, emoce obě cesty, jeviště“ — byly to ownerovy pochybnosti a otázky zapsané
jako úkol; vyřešeno v oddílech 5, 6 a v system-obrazu.md).
| # | otevřené | odkud |
|---|---|---|
| 2 | „Lonely“ mezi emocemi? | lab 2026-11-27 |
| 3 | devítka emocí — schválit, změnit? | H15 |
| 4, 5 | třídění podkladů V4 do `docs/v4/` a šablona pro vstupy zvenku | konzultace/sfery-2026-11-27-rozbor.md |
| 8 | obecná osoba (*someone who…*) proti postavě ve větě 3 | pokracovani-obrazu.md |
| 11, 12 | čas („pro kdy“) a jméno člověka ve V4 | v2-v4-rozbor.md |
| 13 | co smí model změnit v hotovém islandském obraze a jak se to ověří | oddíl 5 |
| 14 | oblast ve V4 — čipy v Asku? | H19 |
| 15 | sféry runy dne = jediný zdroj jejích významů? kdo navrhne sféry 25 run? | historie 4R6, 4R8 |
| 16 | otázky k sebepoznání — pořadí testů tří cest | H16 |
| 17 | volné čtení bez sféry | plan-testu.md T7 |
| 24 | „you“ jako pozorovatel — po T4 | H46 |
| 28 | slepé řazení T4 ownerem (list k dispozici) | t4/slepe-razeni.md |
| 29 | Hagalaz „co po tom zůstane“ ve čtení (sol): útěcha, nebo kánon? Obraz hotový bez slova o smyslu (H55) | t1/README.md |
| 37 | **sféry a vrstvy Isa, Raidho, Gebo, Hagalaz** — schválit; pak obrazy podle systému | oddíl 4 |

## 9. Jak lab pracuje
- Bez API; soudci = subagenti bez kontextu (paměť naklady-testovani). Před návrhem `node scripts/utils/uz_vime.js`; ownerova slova
  `node scripts/utils/najdi_v_konverzacich.js`.
- Obraz: [system-obrazu.md](system-obrazu.md) + [docs/postup-obraz.md](../../postup-obraz.md); stroj `scripts/verify_obrazy_navrh.js`.
- Vady v2 nalezené v labu jdou do Runar-tune (owner 2026-12-01), ne sem.

## 10. Vztah ke kostře v2
Kostra v2 (`docs/kostra/`) je napojená na produkční kód; V4 v kódu není, proto **zůstávají oddělené**. Až V4 půjde do produkce, stane se
z ní nová verze kostry.
