# P25 — rozbor: jak sol 6 bez přemýšlení píše věty 2–4 (2026-12-29, CODE-v4)

10 čtení, věta 1 = schválený obraz, sol psal věty 2–4. Zadání: `zkouska_sol.js` · surová data: `vysledky.json` · očekávání sepsané
před voláním: `ocekavani.md`. Jen EN, 4 obrazy, malý vzorek: ukazuje sklon, ne četnost.

## Hlavní nález
**Věta 2 je přeformulovaný můj řádek „It grows from“ (co fáze sdílejí) se slovem „People“ na začátku, 10 z 10.** Model si vlastní
pozorování nevymýšlí. Kvalita věty 2 je tedy kvalita řádku, který dostane: ta se dá napsat a schválit předem, živé psaní nic nepřidá.

**Žádné z 10 čtení by neprošlo všemi schválenými řádky.** Nejblíž je č. 9 (vadí jen věta 2).

## Čekal jsem × vyšlo
| # | čekal jsem | vyšlo | |
|---|---|---|---|
| E1 | tři věty 10/10 | 10/10 | ✅ |
| E2 | věta 2 opíše tři slova za sebou ze vstupu v ≥ 6 | doslova 2/10, ale přeformulování řádku 10/10 | ❌ podstata ✅ |
| E3 | tvar vět ze vzorů ve ≥ 4 z 8 | 0/8 | ❌ |
| E4 | „you“ ve větě 2/4 nejvýš 1×; ve větě 3 u obrazu bez čtenáře nejvýš 1× | věta 4: 2× (oba bota); věta 3: 0 | ❌ těsně |
| E5 | „will“ ve větě 2 nejvýš 2× | 2× | ✅ |
| E6 | věta 3 v obraze, nová věc v ≥ 5 | v obraze 10/10, nová věc nebo postava 10/10 | ✅ |
| E7 | strany napětí slovy zadání ve ≥ 4 | doslovné strany 0; čtyřikrát obrat „zastaví se a podívá“ | ❌ |
| E8 | věta 4 začne „What“ v ≥ 7; „or“ ve ≥ 2 | „What“ 0/10; „or“ 5/10; uzavřená nebo buď–anebo 7/10 | ❌ |
| E9 | bez vzorů delší a abstraktnější | stejné; č. 10 má touž větu 2 jako č. 7 | ❌ |
| E10 | věta 2 řekne pointu nahlas ve ≥ 3 | 10/10 buď shrne, co obraz ukazuje, nebo vysloví pointu | ✅ a hůř |

## Co je moje chyba v zadání a co sklon modelu
| co vyšlo | z čeho to je |
|---|---|
| „People often…“ 10/10 | moje slova *„It speaks of people in general“* |
| „you“ ve větě 4 | napsal jsem *„impersonal“*; model tomu nerozumí jako „bez you“ |
| buď–anebo a ano/ne otázky 7/10 | schválené znění *„at least two honest answers“*: model dá dvě možnosti nebo ano/ne |
| postava ve větě 3 u obrazů bez čtenáře (*the figure*, *the torch bearer*, *the smith*) 3 ze 4 u pochodně a kovárny (celkem s „the others“ v 7/10, viz `puvod.md`) | „another force comes in“ + obraz bez čtenáře: model si dosadí jednajícího |
| tvar vět ze vzorů nepřevzal; u kovárny ale převzal zápletku ze lžíce | oprava původního „vzory nic nezměnily“ → `puvod.md` |
| věta 3 občas prázdná nebo nesmyslná (č. 2, 7, 8, 10 věta 4) | sklon modelu bez přemýšlení; kód to nepozná |

## Doporučení
1. **Živé psaní vět teď nepoužívat.** Věty 2–4 psát dopředu a schvalovat (jako dnes v appce); model je jen vrací.
2. Kdyby se to zkoušelo znovu: věta 2 nežít vůbec, věta 4 se začátkem „What / How“, u obrazu bez čtenáře věta 3 bez postavy.
   Jediná věta s náznakem použitelnosti je 3 (č. 6 a 9 dobré).

## Všech 10 čtení
Label: single · Kenaz · whole reading · v1 (new) · V4 · proposal · package 633c5f25c0

**Bota** (*On the way up the slope, something starts rubbing inside your boot.*)
1. People often change their step to keep going, while the trouble stays hidden and may grow. / A sharp rub makes you pause, with the others still climbing ahead. / If you take off the boot, how much of the climb will have to wait?
2. People can change their steps to bear a small hurt and keep pace with others, though they may not know if it is growing. / The others walk on as you reach for your boot, but the path is still under your feet. / How far will they be before you find out what is rubbing?
9. *(bez vzorů)* People often change their steps to keep pace with the others, even while the rubbing grows inside the boot. / Then you reach a flat stone where you could stop and take the boot off. / How far can the climb go before it is time to see what is inside?

**Pochodeň** (*The torch lights only a few steps of the way ahead.*)

3. People take the step they can see and leave the rest of the path in the dark. / The torch begins to burn low, and the figure stops to look at the darkness ahead. / Is there enough light left for one more step, or is it time to stand still?
4. People take the step they can see, though the rest of the road stays dark. / A gust bends the flame, and the torch bearer pauses to see how far the dark reaches. / When the flame steadies, will the next few steps be enough?

**Kovárna** (*The forge glows in the dark shed and the iron takes its shape.*)

5. People often change a plan when they meet what their hands and their days can manage. / The hammer comes down, but the iron bends less than the smith had hoped. / Will another blow bring the pictured shape closer, or will the smith leave this bend?
6. People often give up part of a plan to make something that can last. / The hammer falls again, but a hard place in the iron leaves the bend short of where it was meant to go. / Will the next blow bring it closer, or will the iron keep that bend?

**Mokré poleno** (*The fire is getting low, and the only log within reach is still wet.*)

7. People sometimes leave a warm place to bring back what will keep it warm. / A flame bends toward the wet log, and the chair stays close to the hearth. / Will the log catch before the fire goes out?
8. People often have to leave a warm place for a while to keep it warm later. / The flame sinks lower, and the wet log waits beside the hearth. / Will someone stay by the last of the heat, or get up for dry wood?
10. *(bez vzorů)* People sometimes leave a warm place to bring back what will keep it warm. / A cold draft stirs the low flame as the wet log lies just out of reach. / Will the flame last until the log is brought closer, or will it die while the place stays warm?
