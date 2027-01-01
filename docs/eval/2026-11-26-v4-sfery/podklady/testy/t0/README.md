# T0 — podklady pro testy V4 (2026-11-28)

**Vlastní jen:** výsledek kroku T0 z [../plan-testu.md](../../plan-testu.md) — zadání V4 pro T1, třídění obrazů v2 pro prvních 5 run a kalibrace
soudce „nese význam“. Owner 2026-11-28: *„6. ano“* (spustit T0). Nic se nevolalo přes API; soudci jsou subagenti naslepo.

## T0a — zadání V4 pro T1
- `zadani_v4.js` → `zadani/` (18 zadání: Raidho, Gebo, Hagalaz × 2 obrazy × 3 ramena) + `slova-kontrola.txt`.
- Postavené produkční cestou v2; změněno jen: bez úhlu · obraz zazní doslova jako první věta · charakter: řádka o osobě pryč (A) / třetí
  osoba (B) / v2 (C, obrácená páka) · bez oblasti, hledání, času a jména.
- **Hlídač slov S01–S15 nad novými kusy: bez zásahu.**
- Nález: banka v2 má i **útržky**, které nejsou celou větou (*„a sheep-track winding of its own accord“*) — obraz V4 je jedna věta (2.28), útržky
  se do testů neberou.

## T0b — třídění obrazů v2 (Raidho, Gebo, Hagalaz, Kenaz, Isa)
1. **Strojové síto** (`sito_obrazu.js` → `sito.md`): 36 obrazů, **9 zastaveno** — útržky (2), „you“ v obraze (5; V4 je ve 3. osobě — přepsat,
   nebo vyřadit), delší než 20 slov (1), obraz neunese úhel (0 navíc). Čísla ze skutečných čtení (73 EN čtení s obrazem) jsou v síti jen jako
   čísla — **texty čtení lidí do repa nejdou**.
2. **Dva slepí soudci** nad 27 obrazy (`obrazy_soudci.json`): nese význam · režim · napětí v ději · síla. **Shoda 27/27 u významu i režimu.**
3. **Výsledek** (`vyber.md`): **dobrý 23 · nedostačující 4** — Gebo *„The sea gives and takes…“* a *„The shore returns one thing…“* (moře dává
   a bere jako jedna síla, ne dar mezi dvěma), Kenaz *„The embers stay alive…“* a *„The shavings curl…“* (bez světla, které odhalí).
4. **Režim:** Land 15 · Craft 7 · jiné 5 (moderní: zápalka při výpadku proudu, výpadek proudu, okno a svíčky, hodiny, dvě ruce).
5. **Gebo má jen jeden silný dobrý obraz bez „you“** (sousedé si po bouři odhrabou dveře); ostatní silné obrazy Gebo jsou s „you“.

### T0b oprava — podle postupu pro obrazy (2026-11-28, po konfrontaci s Gemini)
Gemini ([../konzultace/zdroj-gemini-odpoved-8.md](../../../konzultace/zdroj-gemini-odpoved-8.md)) upozornil, že soudce značí „napětí v ději: ne“
u tichých obrazů s plnou silou (Isa loď, Raidho mohyly). Měl pravdu v příčině: **otázku „napětí v ději = akce“ jsem si vymyslel** místo
postupu v `docs/postup-obraz.md` — ten říká *„U Isy je tím dějem zastavení“* (2.2) a předepisuje strojovou kontrolu tvaru (3.1) a slepou
kontrolu „kdo koná a co se stane“ (3.4a); obojí jsem v prvním třídění vynechal, stejně jako kontrolu útěchy u těžkých run (J5).
Doplněno: kontrola tvaru · krok A (`krokA_soudce.json`) · krok B — mechanismus runy a útěcha (`krokB_soudce.json`) → nové `vyber.md`:
**10 obrazů s vadou, 17 bez vady.** Nově s vadou: Hagalaz strom s kořeny, poryv, kroupy na střeše (útěcha), Hagalaz „in June“ (přesný čas),
Isa rybník (personifikace), Isa potok pod ledem (útěcha — sporné, tvůj popis Isy má „pod ledem může voda stále existovat“).
Rozbor Geminiho hodnocení: [../konzultace/odpoved-8-rozbor.md](../../../konzultace/odpoved-8-rozbor.md).

## T0c — kalibrace soudce „nese význam“
Sada se známou odpovědí (`kalibrace_build.js` → `kalibrace/`): 9 čtení z labu, 3 chiméry (věta o významu z jiné runy), 4 „prázdné metafory“ ze
září 2026. Dva soudci naslepo, dvě kola:
- **Kolo 1** (jedna otázka na celé čtení, `kolo1_soudci.json`): pravá 9/9 ✔; chiméry 0/3 — soudci cizí větu poznali, ale celek přesto nese runu.
- **Kolo 2** (celek + věta o významu zvlášť, `kolo2_soudci.json`): **shoda soudců 32/32**; pravá 9/9 ✔; **chiméry 3/3** ve větě o významu ✔;
  prázdné 2/4 — u Fehu a Eihwaz soudci vidí význam v obraze (stádo jako hodnota; kořeny drží, koruna povolí); klíč z klíčových slov je tam slabý.
- **Závěr:** soudce je použitelný pro T1–T4 ve dvou otázkách (celek · věta o významu); vada = shoda obou. **Poučení:** měřák „klíčové slovo
  runy“ (EVAL_LOG 2026-09-09) je přísnější než soudce — význam nesený obrazem nepočítá.

## Co čeká na ownera
- **Výborné obrazy:** z `vyber.md` vybere owner (výborný = jen ownerův výběr, v2-v4-rozbor.md oddíl 5).
- Kalibrace soudce scény (M1, „scéna představitelná, bez předmětu navíc“) se v T0 nedělala — v T1 se měří strojem (vlastní slova, nové předměty).
