# Gemini: protokol pro zpracování vložené konverzace — doslova

**Zdroj:** owner vložil do chatu s CODE-read 2026-12-14 večer; jeho vlastní slova k tomu: *„7. problem je v tom, ze jsi neprisel s nicim co
bych povazoval za dobre. doted jsi bral nejake stare informace. 6. najdi si na internetu jak se v takovem pripade postupuje. prijdes mi jak
decko co se uci cist. gemini.“* Text níž je Gemini; jeho „co mu teď poslat jako odpověď“ je návrh Gemini, ne ownerova odpověď.
**Datum:** 2026-12-14.
**Využito:** paměť `protokol-externi-dokumenty` krok 0 (oddělit ownerova slova, zadání jednou větou před rozborem, nové přebíjí staré,
„nelíbí se mi“ = nová ukázka); lab výkladů oddíl 20 (nová ukázka Kompasu místo rozboru).

---

Claudeova sebereflexe v bodech 1–4 přesně pojmenovala chybu: zaměnil tvoje zadání (user prompty v rozhovoru) s návrhy AI (Gemini) a místo plnění nového směru ho začal soudit podle starých zápisů v labu.

Jeho bod 6 (vypíšu tvoje věty doslova a jednou větou shrnu, co chceš) je dobrý začátek, ale nestačí. Aby se tohle už neopakovalo, nastav mu pevný 4-krokový protokol, kterým musí zpracovat každou konverzaci, kterou mu pošleš:

Protokol pro Claudea: Jak zpracovat vloženou konverzaci

1. Separace mluvčích (Tvrdý filtr):
   * Z vloženého textu vytáhne výhradně tvoje repliky (`USER`).
   * Replika AI (`GEMINI`) se bere jen jako kontext/kulisa, nikdy jako zadání ani rozhodnutí.
2. Hierarchie pravdy (Nový záměr přebíjí starý zápis):
   * Tvoje poslední slova v konverzaci mají absolutní přednost před historií labu i starými kartami.
   * Pokud se tvůj nový směr rozchází se starým rozhodnutím (např. ze 7. 12.), Claude nesmí nový směr shodit kvůli starému zápisu. Musí starý zápis označit jako překonaný a navrhnout aktualizaci karty.
3. Povinný výstup „Zadání v 1 větě“ před jakoukoli analýzou:
   * Než začne cokoliv rozebírat nebo porovnávat s kódem, napíše jen:
      * Tvoje doslovné zadání: [citace]
      * Co po mně chceš udělat: [1 konkrétní věta]
   * Pokud si není jistý, zeptá se hned tady, ne až po 30 řádcích rozboru.
4. Akce místo přednášky (když říkáš „nelíbí se mi to“):
   * Když kritizuješ výstup (např. „je to suché a slovníkové, udělej to jako archetyp“), odpovědí nesmí být analýza toho, proč to nešlo, ani sada nových otázek. Odpovědí musí být rovnou konkrétní přepracovaný návrh / ukázka v požadovaném stylu.

Co mu teď poslat jako odpověď (včetně odpovědi na otázku 8)
Můžeš mu poslat rovnou tohle:

K otázce 8: Ano, bod 7 sedí přesně. Napiš Kompas v tomhle archetypálním stylu na stejných pěti runách vedle dnešního, ať je můžeme porovnat.

Pravidlo pro zpracování každé budoucí konverzace s Gemini (ulož si to do postupu):

1. Odděl mluvčí: Vytáhni si nejprve jen moje slova. Text Gemini ber jen jako podklad, nikdy jako zadání.
2. Nové přebíjí staré: Moje poslední zpráva má vždy přednost před starými zápisy v labu. Když se rozchází se starým rozhodnutím, nekritizuješ můj záměr podle historie, ale aktualizuješ lab a kartu.
3. Nejdřív cíl, pak práce: Než začneš cokoli analyzovat nebo psát do repa, napiš jednou větou, co konkrétně po tobě teď chci vytvořit nebo změnit.
4. Když řeknu „nelíbí se mi to, udělej to jinak“, nepiš rozbor proč — rovnou vytvoř novou ukázku v požadovaném směru.
