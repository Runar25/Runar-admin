# Napětí Kenazu: slepé přiřazení k runě (2026-12-17, CODE-tune)

**Proč:** Gemini tvrdí, že tři napětí z oddílu 3 hesla (`docs/runy/kenaz.md`) utíkají k sousedním runám: 3.1b → Ansuz, 3.2b → Tiwaz,
3.3d → Fehu/Gebo. Owner se ptá, jestli to jde ještě lépe. Měřím obě verze: v2 (dnes v hesle) a v3 (návrh podle vzoru 3.3c bez rekvizit obrazu, H89).
**Kontrola:** 3.3c (owner ✅ H182) — schválené napětí Kenazu.

**Jak:** jeden slepý soudce (podagent, bez souborů). Dostal 25 run s klíčovými slovy z produkce (`k` v `v2/runar-runes.js`)
a 15 dvojic v náhodném pořadí s náhodně prohozenými stranami. Úkol: tři nejbližší runy a jistota 1–5. Klíč měl soudce skrytý.

| dvojice | verze | 1. runa (jistota) | 2. | 3. |
|---|---|---|---|---|
| going on while it can still be borne × stopping, and seeing how big it really is | v2 3.1a | Nauthiz (3) | Isa | Eihwaz |
| saying what was seen × keeping quiet, and seeing it every time | v2 3.1b | Ansuz (3) | Tiwaz | Perth |
| one more cut that could make it × one more cut that could spoil it | v2 3.2a | Jera (1) | Hagalaz | Kenaz |
| keeping every way open × choosing one, and losing the rest | v2 3.2b | Blank (2) | Raidho | Ingwaz |
| the evening it costs to go back to it × the warmth it loses while it waits | v2 3.3a | Isa (2) | Jera | Nauthiz |
| keeping one's seat by the fire × getting up so the fire stays | v2 3.3b | Kenaz (3) | Othila | Wunjo |
| giving what one knows to another × keeping it, so it stays one's own | v2 3.3d | Gebo (3) | Ansuz | Kenaz |
| a day that still runs smoothly × a doubt that will not settle until it is looked at | v3 3.1a | Perth (2) | Thurisaz | Laguz |
| a flaw that can no longer be unseen × all that is still good around it | v3 3.1b | Perth (2) | Dagaz | Tiwaz |
| one more touch that could finish it × one more touch that could spoil it | v3 3.2a | Jera (2) | Kenaz | Perth |
| the shape that was planned × the shape the thing itself will allow | v3 3.2b | Laguz (1) | Raidho | Ingwaz |
| the strength it takes to go back to it × what fades while it waits | v3 3.3a | Isa (2) | Uruz | Jera |
| enjoying what is going well × the care that keeps it going | v3 3.3b | Wunjo (2) | Berkana | Jera |
| one's own thing that still needs care × someone else's that has gone quiet | v3 3.3d | Gebo (2) | Berkana | Othila |
| a thought that would be lost × a call that will not wait | kontrola 3.3c | Ansuz (2) | Nauthiz | Kenaz |

**Co z toho plyne (a hranice):**
1. **Nástroj neumí poznat Kenaz podle našeho významu.** Kontrola 3.3c šla k Ansuzu. Kenaz trefil jen u v2 3.3b, a to podle slova „fire“.
   Produkční klíčová slova (`torch, inner light, creativity, knowledge, fire`) nenesou význam z hesla (M1–M7: pozornost, co tu bylo celou dobu,
   co se nedá odvidět). Proto měření nedokazuje, že kterákoli verze „je Kenaz“ (§25B, nulová transformace u kontroly selhala).
2. **Co měření umí:** silný tah k jiné runě (jistota 3). Ten mají jen v2 3.1b (Ansuz), v2 3.3d (Gebo) a v2 3.1a (Nauthiz).
   Gemini tedy měl pravdu u 3.1b a 3.3d. U 3.2b (Tiwaz) ne, soudce ho dal k Blank a Raidho s jistotou 2.
   Žádná dvojice v3 jistotu 3 nemá. Nejsilnější tah v3: 3.3d zůstává u Gebo (2), přepis tedy od Gebo neutekl.
3. **Perth u v3 3.1a a 3.1b:** Perthovo klíčové slovo „the hidden coming to light“ se kryje s M2 Kenazu („co tu bylo celou dobu“).
   Je to průnik klíčových slov, ne nutně vada napětí. Patří do oddílu 9 hesla („Beside other runes“).
4. **Hranice:** jeden soudce, n = 1 na dvojici, bez opakování. Test sousední runy pořádně udělat nejde, dokud sousední runy nemají
   oddíl 2 hesla (dnes ho mají jen Kenaz, Isa a Tiwaz).
