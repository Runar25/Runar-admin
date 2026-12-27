# Gemini: hlavním zdrojem není sféra, ale jádro runy (vloženo ownerem 2026-12-27, H262)

Doslovný text, jak ho owner vložil do session. Není to zdroj pro psaní; porovnání se zapsaným: [`../../2026-12-19-jadro-cteni/README.md`](../../2026-12-19-jadro-cteni/README.md) §41.

**Ne úplně — hlavním zdrojem nejsou sféry, ale podstata (jádro) runy.** Sféra sama o sobě nic nevytváří; slouží jen jako **filtr**, který z celé podstaty vybere jedno napětí, aby čtení neříkalo všechno najednou. Navíc ne každá vrstva vzniká přímo ze sféry (třeba Zrcadlo vychází ze samotného hotového čtení).

### 1. Čtyři věci, na kterých Rúnar a jeho výklady skutečně stojí

1. **Podstata (jádro) runy + její hranice:** Skutečný základ celého systému. Patří sem, co runa v základu je a dělá, co je její dar, co je její stín (druhá strana) a hlavně **čím není** (pojistky typu *Kenaz ≠ Berkana*, *Kenaz S1 ≠ Ansuz*). Bez přesného jádra se vrstvy slévají do obecných pouček.
2. **Sféra jako úhel, ne jako zdroj ani název:** Sféra vybírá jedno konkrétní napětí uvnitř podstaty. Její chytlavý název (*What the Light Shows*, *Keeping the Flame*) patří jen do rozhraní — do zadání pro text ani model nepatří, protože model jinak vezme doslovné slovo z názvu místo významu runy.
3. **Přísná dělba práce mezi vrstvami:** Žádná vrstva nemá opakovat předchozí. Síla systému je v tom, že se na jednu věc pokaždé dívá z jiného patra — od obrazu přes obecný lidský mechanismus až po konkrétní oblast a zklidnění.
4. **Hlas Rúnara a jeho zábrany:** Společné pravidlo napříč všemi texty:
* civilní, prostý, přímý jazyk (bez ezoterické vaty a abstraktní psychologie),
* žádné hádání života čtenáře (*cold reading*) a žádný předpoklad, že čtenář zrovna trpí,
* žádná falešná útěcha u těžkých run a žádné soudy ani životní verdikty,
* v zadání pro model nedávat příkladová podstatná jména, která by opsal jako téma (jako dříve *agreement*).

---

### 2. Z čeho jednotlivé vrstvy vznikají (a co ještě není uzavřené)

| Vrstva | Z čeho vzniká | Co dělá | Co zůstává otevřené |
| --- | --- | --- | --- |
| **Denní runa** | Přesnou kartu V4 v tomto vlákně nemáme | Rychlý denní vstup / kotva na jeden den | Bez karty nejde s jistotou říct, jak přesně pracuje se sférami |
| **Single čtení** | **Podstata runy + jedna sféra** | Hmotný všední obraz bez vysvětlování a bez „ty“ (návrh 4 vět: otevřená chvíle → princip → pohyb/obrat → otevřená otázka) | Návrh 4 vět čeká na konečné „platí“; stín ve větě 3 pravděpodobně jen tam, kde se přirozeně hodí |
| **Vícerunový výklad** | **Vazba více run** (bez obrazu) | Jeden děj ve 3. osobě o interakci sil / lidských situací; bez šablony *points to* a s různými konci | Zda sféru dostane jen středová runa, nebo žádná; jak psát měkké trojice bez úderné runy (*Kenaz · Jera · Gebo*); jméno runy nad odstavcem vs. v UI |
| **✦ Myšlenka** | **Z celého čtení** | Jedna ostrá věta (pointa, u spreadu drží středovou runu), bez poučky a bez útěchy | Hlídat, ať jen neopakuje předchozí text |
| **Zrcadlo** | **Přímo ze čtení** *(ověřený slepý test: 4/5 patřilo ke čtení vs. 0/5 psané jen z napětí)* | Obecný lidský mechanismus bez postav a kulis; stejný pohyb čtení + tichá cena (stín) uvnitř toho, co funguje, bez čisté prohry | Finální znění bodu 5 na kartě a 22 volání API pro Kenaz; u spreadů generované vs. knihovna |
| **Lucerna 1** | **Výklad / Zrcadlo + zvolená oblast** | Přenos dynamiky do konkrétní oblasti (práce, vztahy…), ukáže obě strany hrany bez předpokladu potíže | Tarif (Standard vs. Premium) a jestli ji přeskočit, když oblast padla už předem |
| **Lucerna 2** | **Runa (bez stínu a bez analýzy)** | Mindfulness — zpomalení a návrat k přítomnosti | Návrh využít tělesnou/smyslovou kvalitu runy je zatím jen k vyzkoušení |

---

### 3. Kde je teď největší skutečné riziko

Nejslabší bod momentálně není ani definice sfér, ani definice Zrcadla — ale **přenos pravidel do produkčního modelu přes API**. Skoro všechno, co zatím dobře sedí (jako *Tužka v3* nebo nový *Písek v botě*), vzniklo ručně nebo v menších zkouškách. Současný model z appky má podle zjištění z Asku tendenci sklouzávat k opatrnému vyhýbání, abstraktnějším slovům a opisování slov ze zadání, takže skutečnou prověrkou všech pravidel bude teprve opakovaný test přímo na něm.
