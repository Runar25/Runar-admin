# Kostra Rúnar V4 — návrh systému (přestavěno 2026-12-03)

**Vlastní jen:** co v systému V4 platí **teď** — podle částí systému, ne podle data. Proč přestavěno: owner 2026-12-03 *„tohle je jako kostra,
která nás má provázet celým systémem, jo? Já chtěl robustní návrh a dostanu co?“* — do té doby tu stálo 55 výroků chronologicky a novější
rušil starší bez škrtu (rozbor P6: [system-obrazu.md](system-obrazu.md)).

**Jak číst a jak psát:**
- Řádek = co platí. ✅ rozhodl owner · 🔶 návrh labu, owner neschválil · ❓ otevřené (seznam v oddílu 8).
- Zdroj v závorce: **H<n>** = bod oddílu 2 v [kostra-v4-historie.md](kostra-v4-historie.md) (ownerova slova doslova, do 2026-12-03, H50–H55
  ze 3. 12.) · **D** = `RUNAR_DECISIONS.md`. Historie se nepřepisuje.
- Nový ownerův výrok **přepíše řádek tady** (a doslovná citace jde do historie jako další H); nepřidává se další bod na konec.
- Otevřené věci jen v oddílu 8. Soubory labu a co je platné: [README.md](README.md).

## 1. Cíl
- V4 je **nový ekosystém** výkladu, ne další verze promptu v2; Rúnar zůstává (H1, H11). Základ je **runa dne**, která v člověku vyvolá něco,
  co chce ten den prozkoumat v **single** čtení; pak Ask. Hledáme, jak člověka u appky udržet a aby se vracel — *„musí si od nás něco
  odnést“* (H11, owner 2026-12-03 v H52).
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
| 4J8 | definice runy ve větě 2 jako ve v2 (H44); člověk se v obrazu pozná sám |
| 4J9 | žádný terapeutický slovník |
| 4J10 | nikdy všechno naráz: co člověk neotevřel, zůstává vidět jako možnost |
Zábrany modelu z v2 zůstávají (NO COLD READING, slova se známým účinkem S01–S15 v `docs/kostra/KOSTRA.md`) (H18).

## 4. Obsah runy: vrstvy, sféry, obrazy — systém v [system-obrazu.md](system-obrazu.md)
- **Pojmy** (owner 2026-12-02: *„vrstvy, které se dají vyložit zvlášť, a sféry, které jsou interakce mezi vrstvami“*): **vrstva** = síla runy
  s lidským významem a víc fyzickými podobami · **sféra** = děj mezi vrstvami · **slovo** = podoba vrstvy ve scéně · **jeviště** = zážitek
  z ownerových vzorů · **obraz** = jeviště + slova + děj sféry (H55). Pořadí: sféra → co dělá → slova → obraz, nebo obráceně (H50, owner
  2026-12-03). Data: [knihovna/sfery-vrstvy.json](knihovna/sfery-vrstvy.json), [knihovna/obrazy-navrh.json](knihovna/obrazy-navrh.json);
  hlídá `scripts/verify_obrazy_navrh.js`.
- **Sféry:** runa jich má, kolik dovolí (H3); sféra je směr z napětí runy a podnět k zvědavosti (H12); zdroj = ownerův popis runy; záměna
  s jinou runou není vada (H32, D 2026-11-28 (1)); Kenaz bez vředu (H8).
- **Obraz:** úplně nový, rozmanitý (H2); dodáváme ho my, model ho jen upravuje (H14, H23); typický zážitek, ve kterém se člověk pozná, ne
  pohlednice (H51, H54); **1–3 nejsilnější obrazy na sféru** jako základ (H51); každé slovo má význam (owner 2026-12-02); pět domén, moderní
  zatím ne (D 2026-12-02 (5)); roční období stranou (H38); atmosféra = lidský prožitek (postup-obraz 5.9).
- **Známky u zdroje**, jen owner dává A (H39; [knihovna/README.md](knihovna/README.md)).

| runa | vrstvy a sféry | obrazy | stav |
|---|---|---|---|
| Kenaz | 3 sféry (Odhalení, Tvoření, Péče o oheň), starý model bez vrstev | 3 sféry + 3 atmosférické v produkci v2 (P22, D 2026-12-02 (6)–(8)) | ✅ test na produkci |
| Hagalaz | 6 vrstev, 3 sféry | 3 — ukázka systému (vlna na pláži, pobřeží po bouři, skriða na výstupu) | 🔶 čeká na ownera |
| Isa, Raidho, Gebo | vrstvy a sféry | žádné — 12 obrazů owner odmítl 2026-12-03 (`knihovna/stare/`) | 🔶 |

## 5. Single čtení (věty)
| věta | co platí | stav |
|---|---|---|
| 1 obraz | hotový obraz z knihovny; model ho jen upravuje; úhel otevření zkusit bez něj (H14, H29) | ✅ |
| 2 | definice runy jako ve v2, sloveso z losu korpusu (H44); owneru se líbí, že *„vysvětlí, co se skrývá v obrazu“* (H53) | ✅ |
| 3 | los druhu pokračování B1–B6, Raidho láva bez B6 (H43, H45); owner: *„3. věta teď už nevím, co má dělat“* (H53) | ❓ 8.33 |
| 4 / konec | tvar konce místo řádku tónu (H47), napřed opravit konce, pak T5 (H48); owner: *„4. věta nedělá dobrotu, chce to lepší formu“* (H53) | ❓ 8.27, 8.30, 8.34 |
| celkem | píšeme jen obraz, ostatní věty ze vstupů (H23); věty 2–3 se mají měnit (H28); každá věta má vstup (H20) | ✅ |
| osoba | třetí osoba bez „you“ (H27); „you“ jako pozorovatel až po T4 (H46) | ✅ zkouší se |
Co víme z v2 o modelu: bere vstup doslova — obraz v knihovně musí být napsaný, jak má zaznít; co v zadání stojí jako slovo, model vysloví
(S08, S12) — emoci mu nepojmenovávat (H21).

## 6. Emoce
- **Teď platí:** zkoušet **obě cesty zároveň** a srovnat (H52): (a) jedna věta navíc mimo čtení, jen když člověk emoci zvolí; (b) skrytá ve
  čtení jako **událost v obraze**, o které člověk neví — emoce mění předmět i čin podle role seekera (*„prasklinu si nevšimne, protože je
  rozrušený“*). Vzor věty schválený ownerem: *„Někdy to, co teď přikládáš, není suché poleno, ale mokré dřevo – potřebuje čas vyschnout, než
  začne hřát.“* ([../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md](../2026-12-01-kenaz-sfery/konzultace/2026-12-03-gemini-emoce-mimo-cteni.md))
- Platí dál: emoce se modelu nepojmenuje (H21); řádek tónu pryč, T4 0 účinku (H47); počet emocí je náčrt (H15).

## 7. Měření a testy
| test | otázka | výsledek |
|---|---|---|
| [T0](t0/README.md) | zadání V4, třídění obrazů v2, kalibrace soudce | hotovo 2026-11-28 |
| [T1](t1/README.md) | drží zadání hotový obraz, zůstane 3. osoba? | 2026-11-28 |
| [T2](t2/README.md) | víc pokračování jednoho obrazu (věta 3) | 2026-12-01 |
| [T3](t3/README.md) | jak má znít věta 2 → D1 (H44) | 2026-12-01 |
| [T4](t4/README.md), [T4b](t4b/README.md) | emoce jako tón → tón 0 účinku; konce s formulí | 2026-12-01/02 |
| T5 | islandsky | čeká na opravu konců (H48) |
Měřítka čtení 4M1–4M7: [kostra-v4-historie.md](kostra-v4-historie.md) oddíl 7 (4M1: soudce runu zná, záměna není vada). Měřítka obrazu:
[system-obrazu.md](system-obrazu.md) oddíl 3 bod 5 — hádání runy z 25 jednořádků už není brána.

## 8. Otevřené (jediné místo; dřív oddíl 8a historie, čísla zůstávají)
Když owner odpoví, řádek se přepíše do oddílů 1–7 a tady se smaže. Uzavřeno při přestavbě 2026-12-03: 1 (→ H52), 6 a 7 (→ H43, H44),
10 (owner 2026-12-02: *„myšlenka ✦ má svoje pravidla … tu vůbec neřešíme“*), 19 (obrazy v2 nahrazuje systém), 20 (svíčka místo zápalky, P22),
25, 26, 32 (návrh přepracování neplatí, oddíl 4).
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
| 27, 30 | konce s jednou možností: nechat dvě znění bez formule, dvě přepsat? Hagalaz bez losu dvou lidí ve větě 3? | t4b/README.md |
| 28 | slepé řazení T4 ownerem (list k dispozici) | t4/slepe-razeni.md |
| 29 | Hagalaz „co po tom zůstane“ ve čtení (sol): útěcha, nebo kánon? Obraz hotový bez slova o smyslu (H55) | t1/README.md |
| 31 | věta směru podle emoce ke tvaru konce — změřit radu a tvrzení | konzultace/zdroj-gemini-odpoved-14.md |
| 33 | **věta 3: co má dělat** | H53 |
| 34 | **věta 4: lepší forma** | H53 |
| 35 | **emoce obě cesty: návrh testu** (věta mimo čtení × událost v obraze) | H52 |
| 36 | **jeviště:** seznam má jen ownerovy vzory — kdo a jak ho rozšíří | system-obrazu.md |
| 37 | **sféry a vrstvy Isa, Raidho, Gebo, Hagalaz** — schválit; pak obrazy podle systému | oddíl 4 |

## 9. Jak lab pracuje
- Bez API; soudci = subagenti bez kontextu (paměť naklady-testovani). Před návrhem `node scripts/utils/uz_vime.js`; ownerova slova
  `node scripts/utils/najdi_v_konverzacich.js`.
- Obraz: [system-obrazu.md](system-obrazu.md) + [docs/postup-obraz.md](../../postup-obraz.md); stroj `scripts/verify_obrazy_navrh.js`.
- Vady v2 nalezené v labu jdou do Runar-tune (owner 2026-12-01), ne sem.

## 10. Vztah ke kostře v2
Kostra v2 (`docs/kostra/`) je napojená na produkční kód; V4 v kódu není, proto **zůstávají oddělené**. Až V4 půjde do produkce, stane se
z ní nová verze kostry.
