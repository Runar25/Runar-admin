# Gemini — odpověď na plan-testu.md (2026-11-28), doslova

**Vlastní jen:** doslovný text, který owner přinesl 2026-11-28 (*„od gemini“*). Neupravováno. Rozbor: [odpoved-6-rozbor.md](odpoved-6-rozbor.md).

---

Z hlediska celistvosti ekosystému V4 (proti tomu, co jsme probírali a co stojí ve `vychozi-bod-gpt-gemini.md`) v plánu `plan-testu.md` chybí 4 konkrétní věci — u prvních tří chybí i v řádku „Později“, takže hrozí, že při přechodu z T6 do produkce vypadnou:

1. Volné čtení bez sféry
   * Celý plán počítá jen se čtením přes sféru (v T1–T4 nahrazenou slovem významu z v2).
   * Chybí, kdy a jak se ověří volné čtení celé runy bez sféry, které má mít vlastní logiku a není to jen náhodný výběr sféry.
2. Most: Runa dne → Single čtení
   * Ve výchozím bodě je Runa dne označená jako základ celého V4, který má člověka vtáhnout do single čtení.
   * V plánu se Runa dne ani přechod z ní do výběru sfér vůbec nevyskytuje (ani v sekci Později).
3. Samotné sféry v UI (názvy a srozumitelnost pro nováčka)
   * Plán pro T1–T4 správně používá jako zástupce sféry slovo významu z v2.
   * Nikde ale není krok (ani v Později), kde by se ověřily skutečné názvy sfér — tedy jestli táhnou, jestli jim rozumí člověk bez znalosti run a jestli se sféry jedné runy navzájem nepřekrývají.
4. Přechod ze starých obrazů v2 na Land / Craft (a Blank)
   * T0–T5 běží na stávajících obrazech z v2 a T6 rozhoduje „jde do produkce?“. Chybí zmínka, kdy do procesu vstoupí režim Land / Craft (v2 obrazy jsou sezónní/dnešní, ne čistě Land/Craft) a jak se ošetří Blank, která sféry nemá.

(Věci jako emoce po čtení, otázky k sebepoznání, D2+D7, paměť objevování, Ask v T6 a spready v plánu zapsané jsou — ty nechybí.)

Co jsem převzal z dokumentů (`plan-testu.md`, `vychozi-bod-gpt-gemini.md`, `v4-v2-mapa.md`):

* Celou strukturu kroků T0–T6 i seznam položek v sekci Později.
* Rámec V4 z výchozího bodu (Runa dne jako základ, 3 vstupy včetně volného čtení bez sféry, Land/Craft, Blank bez sfér).

Co navrhuji nového (doplnění do plánu kvůli celistvosti):

* Doplnit do sekce Později (nebo jako samostatnou větev před T6) 4 chybějící body: volné čtení bez sféry, most z Runy dne, ověření názvů sfér pro nováčka a přechod na režim Land/Craft + okrajový případ Blank.
