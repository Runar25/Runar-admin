# RUNAR_DECISIONS — archiv 2026-11
# Záznamy přesunuté z RUNAR_DECISIONS.md (scripts/utils/rozhodnuti.py). Neměnit — oprava = nový záznam v RUNAR_DECISIONS.md.
# Co platí dnes, říká kostra (kostra/KOSTRA.md); tady je jen doklad, proč.

## 2026-11-01 (1) — Nasazeno, zásady slibují jen to, co děláme; Wanderer zůstává 75 čtení a 2 Asky; test klišé ne; nový tester

- **Rozhodl:** owner 2026-11-01 k otázkám z 2026-10-31: *„10. nasaď. 11. jen to co děláme. 12. necháme. 13. ne.“* a *„nový tester. přidej ho.
  a pošli mu email v EN“*.
- **Co:** (1) Nasazeny edge funkce `elevenlabs-static` (shrine Teach uloží hlas z náhledu, DECISIONS 2026-10-31 (7)) a `claude-proxy`
  (Ask u čtení pro někoho jiného + osy Kříže v5.21, 2026-10-31 (6), (8)). (2) Zásady soukromí, oddíl „If things change“: slib upozornění
  v appce před změnou (mechanismus nikdy nebyl) nahrazen tím, co děláme — změnu zveřejníme na stránce a datum aktualizace je dole (EN + IS,
  IS ověřena GreynirCorrect + korpus). (3) Wanderer dál 75 čtení a 2 Asky — rozbor 2026-10-31: rozdíl nákladů 50 × 75 ≤ ~$1 měsíčně,
  nikdo v říjnu nepřesáhl 36 čtení; páka pro roční Wanderer = vysvětlit Ask, ne ubrat čtení. (4) Test obrácené páky pro seznam klišé
  (RUNAR_BACKLOG „IS/EN parita zákazů“) se nepouští. (5) Tester č. 8 v `allowed_emails` (role tester) + uvítací e-mail EN z runar@,
  podle ownerem schváleného konceptu z 2026-10-10, popisky ověřené proti dnešní appce (pořadí: otázka → BEGIN THE READING → výběr
  spreadu; okno Where to start; souhlas s otázkou; hlas 15 za měsíc).
- Affected doc(s): RUNAR_BACKLOG.md (zásady, klišé).

## 2026-11-01 (2) — Zpět z karty tahu na formulář; uplatnění kódu nesníží předplatitele; zastaralé komentáře

- **Rozhodl:** owner 2026-11-01 *„když kliknu na begin the reading a zmáčkl jsem to omylem, tak se nemůžu vrátit k předchozímu oknu. Jedině
  refresh nebo Rúnar home. Back musí být někde, kde se nedá kliknout na nic jiného. … hear rúnar speak? pod ním?“* a *„18. ano“* (vady z backlogu).
- **Co:** (1) Pod HEAR RÚNAR SPEAK tlačítko „← BACK“ / „← TIL BAKA“ (`.btn-voice`, odstup 22 px): karta tahu zmizí, formulář se vrátí
  s vyplněným jménem, otázkou a volbami; vybraná runa a runy výkladu se zahodí (`zpetNaFormular`, runar-reading.js). Tlačítko zpět
  telefonu zůstává v BACKLOGu. (2) Po uplatnění kódu nastavovala appka `userTier = 'rune_seeker'` každému — předplatitel do obnovení
  stránky vypadal jako Rune Seeker (jen zobrazení; server bere tier z DB). Teď se mění jen legacy aliasy `credits` / `free`.
  (3) Komentáře, které tvrdily neplatné: testeři „v DB rune_seeker“ (jsou premium), „jen admin smí Yggdrasil“, Ask brána „tier != premium“.
- **Ověřeno:** v prohlížeči (pracovní strom, návštěvník EN): BEGIN → karta → výběr runy → ← BACK → formulář, jméno zůstalo, runa null,
  HEAR RÚNAR SPEAK zamčené; znovu BEGIN → čistá mřížka.
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-11-01 (3) — Opuštěné účty: po 3 letech bez přihlášení smazání, napřed dva e-maily; jedna cesta mazání s delete-account

- **Rozhodl:** owner 2026-10-19 (3), (6) (pravidla) a 2026-11-01 *„připravit. udělat.“*.
- **Co:** edge funkce `inactive-accounts` (pg_cron denně 03:40 UTC, `sql/2026-11-01_necinne_ucty.sql`, tajná hlavička jako ops-watch).
  Pravidla a texty v `_shared/necinne_ucty.ts`: poslední aktivita = poslední přihlášení (jinak vznik účtu); 30 a 7 dní před 3. výročím
  e-mail (Brevo, noreply@; jazyk z účtu, neznámý → IS i EN); smazání nejdřív v termínu A zároveň 30 dní po prvním a 7 po druhém
  upozornění — pozdě spuštěná úloha ani nedoručený e-mail nikoho nepřipraví o lhůtu (bez odeslání se nic nezapíše). Přihlášení v lhůtě
  záznam zruší. Nemaže se admin, účet s kredity, předplatné (standard / premium mimo testery). Smazání tutéž cestou jako na žádost:
  postup přesunut z `delete-account` do `_shared/smaz_ucet.ts` (jedna kopie, §18). Běh hlásí `ops_events` purge `inactive_accounts`
  (registr MAZANI → ops-watch). Zásady (EN + IS, IS Greynir + korpus) to říkají v oddílu o smazání účtu.
- **Ověřeno:** `scripts/verify_necinne_ucty.js` (smoke) — 26 případů na produkčních funkcích + 3 podvržené vady spadly; samotest při stavbě
  našel slepé místo (lhůta od prvního upozornění) a přibyl případ. Naostro: zkušební běh `{"mode":"dry"}` po nasazení (viz zpráva ownerovi).
- Affected doc(s): RUNAR_PRIVACY.md, RUNAR_BACKLOG.md.

## 2026-11-01 (4) — Nápověda u „What are you seeking“ říká, co volba dělá; souhlas s otázkou jmenuje i Anthropic

- **Rozhodl:** owner 2026-11-01 *„this sets the tone je nic neříkající. přeformulovat. musí to více vystihovat a krátce co to dělá“*; souhlas =
  vada z revize textů (BACKLOG „qconsent_lbl“), owner k bodu 13 *„má to vliv i na ASK?“* — ano, týž souhlas platí pro vlastní otázku v Asku.
- **Co:** (1) `seek_hint` EN „This shapes how the reading ends.“ / IS „Þetta ræður því hvernig lestrinum lýkur.“ — volba hledání určuje tvar
  poslední věty čtení (`SEEK_SHAPE`, runar-utils.js); nic jiného nemění. (2) `qconsent_lbl` + věta „If OpenAI is down, they go to Anthropic
  in the USA.“ / „Ef OpenAI liggur niðri fara þær til Anthropic í Bandaríkjunum.“ — záloha modelu (claude-proxy `MODELS`) stojí v zásadách,
  v souhlasu chyběla. IS ověřeno Greynir + korpus (Greynir „lýkur → líkur“ = falešný poplach, sloveso ljúka; korpus „lestrinum lýkur“ 9×).
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-11-01 (5) — v5.22: v Nornách každá runa vstoupí do společného obrazu detailem scény

- **Rozhodl:** owner 2026-11-01 *„17. ano“* na otázku, zda dát větu z labu do produkce (lab `RUNAR_EVAL_LOG.md` 2026-10-27 (1); hlášení
  Norny a3692c86, owner tehdy *„jak udělat, aby lépe volil významy run pro určité čtení?“*).
- **Co:** `RP_NORNS.imageDetail` (EN = věta z labu doslova; IS myšlená islandsky, Greynir + korpus) jako kus `IMAGE-DETAIL` hned za obrazem
  v `buildNornsPromptFate`. Golden: změnily se jen `norns_en/is` a `norns_lens_en/is`, o ten jeden řádek. Prompt v5.22.
- **Hranice:** lab měřil jen Norny, EN, jeden vstup, n = 5 + 5, jeden soudce. Kříž, Podkova a Yggdrasil mají týž blok obrazu, ale bez
  měření se nemění. IS bez měření účinku (jen jazykově ověřená). Sledovat v čteních: formule ve stejném slotu (memory
  `oprava-promptu-odebira-vadu`), u solu doslovné „a sound, a light…“ (RUNAR_DESIGN „Slova, která dáváme modelu“ bod 1).
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-11-01 (6) — Obchodní podmínky (skilmálar) EN + IS: skrytá stránka webu, bez právníka

- **Rozhodl:** owner 2026-11-01 k právní kontrole (přes CODE-tune): *„právníka mít nebudeme, musíš udělat nejlépe, jak dovedeš!“*; na otázku
  CODE-web, zda podmínky psát hned, nebo až s platbami: *„8. hned“*.
- **Co:** https://therunekeeper.com/skilmalar/ (`web/site/skilmalar/index.html`, noindex, nic na ni neodkazuje) — prodávající, služba
  (`ai_note`), nákup jen na webu (2026-10-19 (7)), 18 let nebo souhlas rodiče, předplatné (automatická obnova, zrušení a nižší účet od konce
  období, čtení se do dalšího měsíce nepřevádějí), Rúnakort (kód jednou, čtení zůstávají na účtu), ceny v ISK s DPH, odstoupení do 14 dní,
  vzorový formulář, stížnosti (Kærunefnd vöru- og þjónustukaupa), odpovědnost, změny, islandské právo, odkaz na zásady soukromí.
  Jména účtů, název karty a štítky appky živě z configu a UI_TEXT.
- **Proč takhle:** zákon 16/2016 chce údaje před uzavřením smlouvy islandsky (5. gr.) a bez poučení o odstoupení prodlouží lhůtu o 12 měsíců
  (17. gr.). Bez právníka je nejbezpečnější úřední znění: oddíl 7 a 8 islandsky doslova podle nařízení 435/2016 (příloha I poučení, příloha II
  formulář), anglicky podle přílohy I směrnice 2011/83/EU; pod tím, co to znamená u karty a předplatného (2026-10-21 (9), 2026-10-22 (1)).
  Zákon 30/2002 (6. gr.) chce kennitala, číslo DPH a rejstřík — z fyrirtækjaskrá Skattsins (VSK-númer 110736).
- **Slibuje navíc** (postavit s platbami): potvrzení nákupu e-mailem (14. gr. ho chce tak jako tak), zrušení předplatného v appce, e-mail
  před zdražením předplatného.
- **Neověřeno / otevřené:** telefon prodávajícího (návrh změny zákona, þingskjal 317 z 29. 10. 2026, ho chce v 5. gr. b) · zda kredity
  z karty propadají (dnes ne, rozhodnutí chybí) · název platební brány. Islandština: vlastní věty Greynir bez nálezu a vazby doložené
  korpusem; nálezy zbyly jen v úředním znění (dlouhé věty) a falešné („Rúnakort“).
- Affected doc(s): RUNAR_BACKLOG.md (Před spuštěním plateb).

## 2026-11-01 (7) — Čtení z Rúnakortu nepropadají

- **Rozhodl:** owner 2026-11-01 na otázku CODE-web, zda mají kredity z Rúnakortu platit bez časového omezení: *„ano bez omezení“*.
- **Co:** čtení z karty zůstávají na účtu, dokud je člověk nepoužije; obchodní podmínky to říkají výslovně (IS *„Lestrarnir renna ekki út
  og verða áfram á reikningnum þínum þar til þú notar þá“*, Greynir bez nálezu, *„renna ekki út“* 102× v korpusu; EN *„do not expire“*).
  Sedí s 2026-11-01 (3): účet s kredity se po třech letech nečinnosti nemaže.
- **Hranice:** jen čtení z karty (`credits_balance`); měsíční čtení předplatného se do dalšího měsíce dál nepřevádějí (strop na měsíc
  v `claude-proxy`).
- Affected doc(s): RUNAR_BACKLOG.md (Před spuštěním plateb).

## 2026-11-01 (8) — Telefon v obchodních podmínkách: ownerovo číslo

- **Rozhodl:** owner 2026-11-01 na otázku CODE-web (číslo z kontaktů agndofa.is, nebo samostatné pro Rúnara?): *„bude moje číslo“*.
- **Co:** číslo stojí v podmínkách (`web/site/skilmalar/index.html`) jen tam — v údajích prodávajícího a v poučení o odstoupení, kam ho vzor
  (nařízení 435/2016, příloha I, [2]) dává; vzorový formulář (příloha II) telefon nemá. Jinde se neopisuje (§20).
- **Proč:** zákon 16/2016 5. gr. b dnes chce telefon „eftir því sem við á“, návrh změny (þingskjal 317) vždy; podmínky jsou veřejné, owner to ví.
- Affected doc(s): RUNAR_BACKLOG.md (Před spuštěním plateb).

## 2026-11-01 (9) — Klíče Supabase, krok 1: edge funkce berou serverový klíč z jednoho místa (nový secret, záloha starý); shrine maže hlas přes server

- **Rozhodl:** owner 2026-11-01 *„20. ano“* (výměnu klíčů oddělit od F3/F4), *„supabase hotovo“* (secret klíč `default` založen), *„6. nasaď“*.
- **Co:** (1) `_shared/klic.ts` — `SERVER_KLIC` = `SUPABASE_SECRET_KEYS.default`, dokud staré klíče běží záloha `SUPABASE_SERVICE_ROLE_KEY`
  (chyba v logu, zdroj `klicZdroj`; zkušební běh inactive-accounts ho vrací jako `key`). Všech 14 funkcí ho bere odtud. (2) Podpis hlasu
  (HMAC) podepisuje novým klíčem a ověřuje novým i starým (`podepisServer` / `overServer`) — podpisy vydané před nasazením neprospadnou.
  (3) Shrine ✕ DELETE maže verzi statického hlasu přes `elevenlabs-static` (`delete_id`, jen admin): soubor i řádek. Z klienta soubor
  smazat nešlo (úložiště nemá politiku) a chyba se tiše spolkla — u Dagazu zůstaly dva soubory bez řádku (owner je smazal ručně).
- **Plán dál:** RUNAR_BACKLOG „Plán infrastruktury“ krok 9 (appka na publishable, ~25. 11. owner vypne staré klíče, pak zálohy pryč).
- **Nasazeno (git nevidí) a ověřeno 2026-11-01 ~19:25 UTC:** všech 14 funkcí z 2e0bf85. Zkušební běh inactive-accounts vrátil `key: secret`
  a vypsal 6 účtů — nový klíč do funkcí dorazil a `auth.admin` s ním funguje (v plánu dosud neověřené). Všech 14 bez přihlášení odmítá
  (401 / 400), žádná nepadá. Cesta s přihlášením (čtení, hlas, Ask, shrine) čeká na první skutečné použití.
- Affected doc(s): RUNAR_BACKLOG.md.

## 2026-11-01 (10) — Ikona appky zůstává; značku ᚱ bude appka kreslit, ne psát písmem

- **Rozhodl:** owner 2026-11-01 k náhledům E / E2 / L (R ze značky appky): *„5. žádnou. necháváme jak je. návrhy si ulož do budoucna.“*
  K tomu, že značku ᚱ appka píše písmem systému: *„3. předělat na kresbu“*; na otázku, zda to předat CODE-tune: *„6. ano“*.
- **Co:** ikony ve `v2/icons/` zůstávají (Rúnar s kamenem), hlášení e98e5e68 se uzavírá bez změny; náhledy A–L s verdikty a příkazy
  generátoru v `docs/archive/2026-11-01-ikona-navrhy/`. Značku ᚱ bude appka kreslit kresbou podle R z ownerova snímku (CODE-tune,
  `znackaSvg()` v `runar-utils.js`; §5 se změní v témže commitu).
- **Proč:** písmo systému dává ᚱ na každém zařízení jiný tvar (Windows Segoe UI Historic, jinde jiný nebo prázdný čtvereček) — týž
  důvod jako přechod run na SVG 2026-07-13.
- Affected doc(s): RUNAR_BACKLOG.md (Nové logo appky; Značka ᚱ v appce).

## 2026-11-01 (11) — Jednotné teasery: závoj — co jde ovládat, jde ovládat do chvíle hodnoty, pak jedna věta a jedno tlačítko

- **Rozhodl:** owner 2026-11-01 *„19. ano, ale první mě ukaž, které chceš měnit a pak na co“* → náhled `docs/nahledy/2026-11-01-teasery.html`
  → *„6. všechny“*. Podnět: *„ASK má být pro Rune Seeker teaser … musí vidět navrhované ASK otázky … teasery mít lépe sjednocené“*.
- **Co:** jedna funkce `zavoj()` (runar-utils.js) a jedna třída `.zavoj` (svíčka `rozsvit`); věta šablonou „… opens with {tier}“ a jedno
  tlačítko (WALK ON AS {TIER} → okno cesty · BECOME A {TIER} → přihlášení · YOUR {CARD} → okno cesty na kartě).
  (1) Ask Rune Seekera: tipy, pole i ASK živé; po ASK se model nevolá, rozzáří se závoj. Otázka čeká v sessionStorage u čtení; po přechodu
  na vyšší účet se vrátí do pole a ASK se rozsvítí — **sama se neodešle** (souhlas s otázkou, DECISIONS 2026-10-12 (7); náhled sliboval
  „pošle se sama“, tohle je vědomá odchylka). (2) Rune Walker po poslední otázce: pole zůstane, po ASK závoj. (3)+(4) Zamčené volby
  (návštěvník; Rune Seeker bez volného čtení) — klepnutí = závoj u voleb; štítky zámku u popisků (`lock_*`) pryč. IS u voleb jedna věta
  pro všechny tři skupiny („Valið er þitt þegar þú gerist {tier}.“) — „val á sviði“ / „val opnast“ korpus 0×. (5) Životní runa návštěvníka:
  panel `.tier-notice` jako ostatní pozvánky. (6) Deník Rune Seekera: závoj pod větou o počtu, filtry vidět ztlumené. (7) Mrtvý
  `q_teaser` pryč (mění DECISIONS 2026-10-31 (5)); jména účtů ve `visitor_desc`, `visitor_join_note(_pl)`, `rs_banner_desc`, `become_rs_btn`
  z configu; `visitor_join_note` „is for Rune Seekers“ → „opens with {tier}“ (config nemá množné číslo účtu).
- **Ověřeno:** smoke (verify_ask_teaser, verify_liferune_states upravené + 2 útoky v protipříkladech), sonda v prohlížeči 420 px EN + IS,
  šest toků, 0 volání modelu, 0 chyb JS; IS Greynir + korpus (čísla v `runar-translations.js` u klíčů).
- **Známá mezera:** otevřený závoj ve formuláři nebo v Asku po přepnutí jazyka zůstane ve starém jazyce (§14 ho z updateUIText drží venku);
  závoj deníku se překreslí.
- Affected doc(s): RUNAR_BACKLOG.md (Jednotný vzhled (d), Rune Seeker a Ask).

## 2026-11-02 (1) — Značka ᚱ v appce kresbou: `runar-znacka.js`

- **Rozhodl:** owner 2026-11-01 *„3. předělat na kresbu“*, *„6. ano“* (předáno CODE-tune) — DECISIONS 2026-11-01 (10).
- **Co:** kresba `znackaSvg()` z geometrie `R_ZNACKA` (CODE-web, `scripts/ikona_appky.py`), barva textu, 0,72 em vysoká na účaří —
  změřeno: ᚱ písmem má inkoust 0,71 em, řádek i okolí zůstávají stejné (nápověda: rámeček 48 px před i po). Místa: nápověda, soukromí,
  okno instalace, okno se jménem, čekání na čtení a v Asku (dál dýchá), `setRuneText` pro popisek začínající ᚱ.
  **Odchylka od (10):** kresba nebydlí v `runar-utils.js`, ale ve vlastním `runar-znacka.js` — nápověda a soukromí `runar-utils.js`
  nenačítají a generátor ikony i web potřebují jen kresbu. §5 v CLAUDE.md změněn v témže commitu.
- **Kontrola ㉻:** ᚱ písmem už neprojde a runa zapsaná HTML entitou (`&#x16b1;`) se počítá jako runa písmem — čekání na čtení a v Asku
  ji tak mělo a kontrola, která hledala jen znak, ho neviděla. Útoky: 3 v protipříkladech (písmo v nápovědě, entita v readeru a v Asku).
- **Zbývá CODE-web:** generátor ikony a web čtou kresbu z `v2/runar-znacka.js`, `R_ZNACKA` v `ikona_appky.py` zmizí (§18).
- Affected doc(s): CLAUDE.md (§5, soubory, pořadí načítání), RUNAR_BACKLOG.md (Značka ᚱ v appce).

## 2026-11-02 (2) — Klíče Supabase, krok 2: appka na veřejný klíč nového typu

- **Rozhodl:** plán kroku 9 v RUNAR_BACKLOG („Plán infrastruktury“), owner 2026-11-01 *„20. ano“*; navazuje na 2026-11-01 (9).
- **Co:** `SB_KEY` v `v2/runar-config.js` (appka i shrine) a `show_corrections.py` = `sb_publishable_…` místo starého anon JWT.
- **Ověřeno před commitem (2026-11-02):** `/auth/v1/settings` 200; obnova tokenu s novým klíčem dojde až ke kontrole tokenu (400
  „Refresh token is not valid“, ne 401 za klíč); čtení z DB s Bearer publishable i bez 200 (spor docs × zkouška z rešerše tím rozhodnut
  pro REST); funkce 204; špatný klíč 401 (test rozliší). Appka lokálně jako návštěvník: klient, relace, čtení z DB bez chyby.
- **Neověřeno:** přihlášený člověk — přihlásit se za ownera nesmím; ověří se po nasazení v datech (obnova relace ownera po aktualizaci
  appky). Nainstalované appky drží starý config, dokud se neaktualizují — proto krok 3 (1–2 týdny) před vypnutím starých klíčů.
- **Návrat:** revert tohoto commitu (starý klíč dál platí, dokud ho owner nevypne).
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury, krok 9.2).

## 2026-11-02 (3) — Registrace na webu nese štítek kanálu (`?z=ig`) — bez cookies a bez osobních údajů

- **Rozhodl:** owner 2026-11-02 na otázku CODE-web „Mám přidat štítek kanálu do registrace?“ (podnět Cowork HANDOFF69, bod 4): *„5. ano“*.
- **Co:** odkaz na landing nese krátký štítek kanálu (`therunekeeper.com/?z=ig`, dál `fb`, `tt`, `yt`). Formulář ho pošle spolu s registrací;
  `waitlist-join` ho pustí jen ze seznamu `KANALY` a zapíše do `ops_events.detail.z` u `waitlist_signup` a do oznámení na runar@
  („Channel: ig.“). Bez štítku se nic nemění.
- **Proč takhle:** analytiku na webu zatím nechceme (cookie lišta, zásady — BACKLOG „Sociální sítě“, bod 4). Štítek se čte z adresy jen při
  odeslání formuláře, do zařízení se nic neukládá. Do Brevo ne: štítek u adresy by z kanálu udělal osobní údaj, který zásady nejmenují.
- **Hranice:** jen registrace na landingu (před spuštěním); po spuštění se registruje v appce → štítek musí převzít appka (CODE-tune).
  Ranní souhrn ukazuje dál jen součet (rozpad podle štítku = `ops-watch`, CODE-tune). Kdo se zaregistruje později nebo z jiného zařízení,
  štítek nemá — bez cookies to jinak nejde.
- **Ověřeno:** výběr štítku z adresy na 10 vzorcích (`?z=ig`, `?a=1&z=yt` projde; `?z=IG`, `?zz=ig`, prázdný a příliš dlouhý ne); syntaxe
  funkce `node --check`. **Neověřeno:** běh naostro — nasazení funkce i webu zastavilo automatické schvalování Claude Code (zásah do
  produkce), pouští ho owner; po něm jedna zkušební registrace s `?z=ig` (řádek v `ops_events`, oznámení s „Channel: ig.“).
- **NASAZENO 2026-11-02** (owner *„3. nasazeno“*): `waitlist-join` verze 12 a landing, který štítek pošle. Naostro 2026-11-03: `/yt/`
  → `/?z=yt` a landing štítek převezme. Registrace se štítkem zatím žádná (bia mají odkaz bez štítku) — první ukáže oznámení na runar@.
- Affected doc(s): RUNAR_BACKLOG.md (Veřejné stránky run (e), Sociální sítě bod 14).

## 2026-11-02 (4) — F3a: prompt skládá server ze zápisu appky, cena a strop odpovědi od serveru

- **Rozhodl:** owner 2026-10-21 *„ok začni“* (plán „prompt na server“, RUNAR_BACKLOG „Plán infrastruktury“ krok 1), 2026-11-02 *„ok,
  pokračuj s F3a“*. Rozdělení F3 na F3a (server skládá ze zápisu, který appka posílá od F2) a F3b (náhoda a sáček obrazů na server) je
  postup CODE-tune — každý krok jde ověřit zvlášť.
- **Co:** `claude-proxy` složí systém i prompt sám (`_shared/prompt_server.mjs`, balíček `prompt_skladani.mjs` = týž kód jako appka) a text
  od prohlížeče nepoužije. Od prohlížeče nebere: postavu (null jako v appce), korekce slov (čte `runar_corrections` sám), engine a výběr
  obrazu (jen admin), myšlenku ✦ (tarif z JWT), cenu (`SPREAD_COSTS` podle builderu — Yggdrasil už nejde zaplatit jako jednu runu), strop
  odpovědi (config) a runy do deníku. Builder musí patřit k `mode` (Ask jen `buildAskPrompt` atd.). Bez zápisu čte jen admin (shrine,
  nástroje); zápis, ze kterého prompt nejde složit, se odmítne. Konec promptu (✦ + připomínka délky) je jedna funkce `_promptKonec`
  v `runar-character.js` pro appku i server (krok 1, 5158db9).
- **Ověřeno:** smoke ㊍ — 32 vzorků z appky v prohlížeči (EN+IS, jedna runa, čtyři výklady, založení, Ask, životní runa, rozbor jména,
  Opus, myšlenka ✦): server složil systém i celý prompt bajt po bajtu, cena = config; útoky (podstrčené korekce, postava, cizí builder pro
  mode, Opus ne-adminovi, ✦ bez tarifu) neprojdou a každý bez ochrany prokazatelně zabírá. Zápis chodí ke každému čtení: 48 zápisů na 29
  uložených čtení 10/21–11/01, každý den aspoň tolik zápisů jako čtení.
- **Zbývá:** F3b — náhoda, sáček obrazů, poslední obraz a místní čas zatím od prohlížeče (cizí text do promptu nevpustí, cenu nemění);
  Ask — text čtení a předchozí výměna od prohlížeče (ověřit proti uloženému čtení); pole čtení (otázka, oblast…) jsou volný text bez
  serverového stropu kromě 8000 znaků promptu — odpověď stropuje a platí server; brána životní runy (#3) samostatně.
  `SOL_EFFORTS` (c) beze změny: `minimal` se použije jen po 400 na `none`, které gpt-6-sol přijímá — že `minimal` neexistuje, je neověřené.
- **NASAZENO 2026-11-02** (owner *„5. ano“*): `supabase functions deploy claude-proxy --project-ref pmitxjvkeovijreepror --no-verify-jwt`
  (9758ed9 — F3a i (d) z 2026-11-02 (6)). Sonda: bez přihlášení 401, OPTIONS 204. Skládání u přihlášeného čtení se ověří v datech
  (`ops_events` „prompt_stin“ se `server: true` — shoda serveru s textem appky).
- **Návrat:** revert commitu a nasadit předchozí `claude-proxy`.
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury, krok 1 — F3).

## 2026-11-02 (5) — Landing do vyhledávačů hned: robots.txt a sitemap.xml

- **Rozhodl:** owner 2026-11-02 na otázku CODE-web „Mají stránky jít do vyhledávačů hned, nebo až se spuštěním?“: *„landing by už mohla
  ne? pokud je zabezpečená proti napadnutí“*. Bezpečnost ověřena téhož dne (níž).
- **Co:** `web/site/robots.txt` (vše povoleno, odkaz na sitemapu) a `web/site/sitemap.xml` jen s kořenem webu. Skryté stránky (/heim/,
  /ferdin/, /kort/, /skilmalar/) zůstávají noindex a v sitemapě nejsou; robots.txt je schválně nezakazuje — zákaz by vyhledávači schoval
  i jejich noindex. Sitemapu v Google Search Console (doména ověřená TXT záznamem) odešle owner — je to jeho účet Google.
- **Bezpečnost (2026-11-02):** web je statický (GitHub Pages); jediný vstup je formulář → `waitlist-join` (limity na IP, na adresu a celkem
  za hodinu, honeypot, odpověď neprozradí, kdo je registrovaný) — prošel kolem 4 (2026-10-14) i útokem zvenku (2026-10-18), BACKLOG.
  HTTP → HTTPS 301, HSTS na rok (`curl -I`). Indexace nepřidává nový vstup — adresa je veřejná od spuštění landingu. Zbývá: zaplavení boty
  může na hodinu vyčerpat hodinový strop (skutečný člověk pak uvidí „zkus to za chvíli“); poznáme to v ranním souhrnu. Neověřeno (vidí
  jen owner): ověřená doména v nastavení GitHubu (ochrana proti převzetí domény) a dvoufázové přihlášení účtů GitHub a registrátora.
- **Návrat:** smazat oba soubory a nasadit.
- Affected doc(s): RUNAR_BACKLOG.md (Domovská stránka webu po spuštění).

## 2026-11-02 (6) — Životní runa: zapíše ji server a trigger neměnnosti konečně platí (F3a (d), audit 2026-08-03 #3)

- **Rozhodl:** F3a (d) z plánu F3 (owner 2026-10-21 *„ok začni“*, 2026-11-02 *„ok, pokračuj s F3a“*); oprava triggeru = důsledek nálezu níž,
  SQL spouští owner.
- **Nález:** `guard_life_rune_immutable()` (2026-07-19 (Fáze 1), *„neměnné pro roli authenticated“*) je `SECURITY DEFINER` s vlastníkem
  postgres — uvnitř je `current_user` vlastník, takže první podmínka pustí každý zápis a brána **nikdy nezabrala**. Doklad bez zápisu:
  sesterský `ledger_user_profiles` (také DEFINER) píše `current_user` do `credit_ledger.actor` → všech 106 záznamů `postgres`, i čtení
  odečtená z claude-proxy. Prohlížeč má UPDATE na `life_rune_*` a `dob_*` → mohl si runu přepsat, vymazat a čtení životní runy (zdarma,
  „jen jednou“) opakovat. Červencové „neměnné“ stálo na záměru SQL, pokusem ověřené nebylo; pokus teď neděláme (zápis do produkce).
- **Co:** (a) `claude-proxy` po úspěšném čtení životní runy zapíše runu sám — CAS `is null`, runa a jazyk ze serverového skládání, text =
  co dostane prohlížeč; appka pak zapíše tytéž hodnoty a trigger je pustí. (b) `sql/2026-11-02_life_rune_guard_invoker.sql`:
  funkce jako `SECURITY INVOKER` (tělo beze změny) — server a SQL editor projdou, prohlížeč nastavenou runu ani datum nezmění.
- **Ověřeno:** smoke ㊍ — server vrací číslo a jazyk životní runy ze skládání (EN i IS), jinde nic; syntaxe proxy (Node bez typů, kontrola
  umí spadnout). Trigger po SQL neověřen pokusem — ověří ho první prohlížečový zápis do nastavené runy (chyba 42501).
- **Zbývá:** `credit_ledger.actor` je kvůli témuž vždy `postgres` (BACKLOG).
- **SQL PUŠTĚNO OWNEREM 2026-11-02:** `sql/2026-11-02_life_rune_guard_invoker.sql` → `prosecdef = false` (snímek ownera). Proxy se zápisem
  životní runy nasazena týž den (2026-11-02 (4)).
- **Návrat:** revert commitu; SQL `alter function public.guard_life_rune_immutable() security definer;`.
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury krok 1 — F3b, Zjištěno při auditu).

## 2026-11-02 (7) — Stránky run na webu veřejně: rejstřík Safn rúna a 25 run (IS + EN), runa půlměsíce, do vyhledávačů

- **Rozhodl:** owner 2026-11-02 k náhledu: *„design je dobrý. zkusíme to. určitě to budeme upravovat. ale zatím dobrý s tím, ať to
  vidím a můžu dělat změny“*; dřív *„zatím bych to udělal jako runu půlměsíce. pro začátek“* a *„chci maximalizovat viditelnost na
  google!!“* (podnět Cowork HANDOFF69).
- **Co:** `scripts/web_runy.py` generuje z dat appky (`scripts/utils/web_runy_data.js`: `UI_TEXT.coll_rune` / `coll_shape`, `runeSvg`,
  `lifeRuneSpan`, `rnSplit`) statické stránky `web/site/runir/` a `web/site/en/runes/` — rejstřík a 25 run, hreflang, canonical, obrázek
  pro sdílení `img/runir/<runa>.jpg` — a `sitemap.xml` se všemi. Na stránce runy popis tvaru, první a poslední odstavec Kolekce;
  prostřední dva odstavce a hlas jen v appce (návštěvník appky dál vidí 5 run celých). V rejstříku runa půlměsíce (`calcLifeRune`
  s dnešním datem, počítá prohlížeč) a životní runa z data narození (jen v prohlížeči, nic se neposílá). Landing: odkaz SAFN RÚNA
  v patičce a `canonical` (odkazy se štítkem `?z=` jsou pro vyhledávač tatáž stránka).
- **Proč staticky:** náhled při sdílení i vyhledávače čtou HTML bez JavaScriptu.
- **Hlídá:** smoke ㊙ (`verify_web_runy.py`): ruční úprava stránky nebo šablona bez přegenerování = FAIL, změněný text v appce = ⚠;
  `web_nasad.py` stránky před každým nasazením přegeneruje sám. Útoky v protipříkladech (2× chyti, 1× nesmi).
- **Ověřeno:** náhled v prohlížeči (telefon i počítač, IS i EN, 0 chyb v konzoli); životní runa 4. 7. → Fehu, 29. 2. → Tiwaz, 31. 4. →
  hláška o neplatném datu; runa půlměsíce 2. 11. → Hagalaz; ㊙ na čistém výstupu projde, ruční úprava FAIL, jiný otisk zdroje ⚠;
  ㊑, ㊖, ㉽, ㉹ bez nálezu (58 stránek webu). **Neověřeno naostro:** nasazení — automatické schvalování Claude Code nasazení do
  produkce nepustilo ani s ownerovým *„udělej to“*; čeká na ownera.
- **NASAZENO 2026-11-02** (owner *„3. nasazeno“*): naostro všech 53 adres ze sitemapy, landing s canonical a odkazem SAFN RÚNA.
- **Návrat:** smazat `web/site/runir/`, `web/site/en/`, `web/site/img/runir/`, sitemapu vrátit na kořen, odkaz z landingu pryč, nasadit.
- Affected doc(s): RUNAR_BACKLOG.md (Veřejné stránky run na webu).

## 2026-11-02 (8) — Sociální sítě: obsah dělá Sigrún, CODE-web monitoring a technika

- **Rozhodl:** owner 2026-11-02: *„Instagram, youtube, tiktok obsah dělá Sigrún. takže na nás je monitoring a sledovat všechny pohyby.
  když se něco nového přidá. jak nám roste dosah a jak ho zlepšit. dělat technické věci.“*; k návrhu, že CODE-web připraví bia: *„ne, tohle
  řeší Sigrún“*; k AI: *„musí být AI v bio pro tiktok, insta a youtube“*.
- **Co:** CODE-web texty na sítě nepíše. Sleduje veřejná čísla profilů, registrace podle kanálu a vyhledávače, zapisuje je do
  `docs/monitor/site-a-web.md` a navrhuje technické kroky (odkazy se štítky `?z=`, stránky run, vyhledávače). Ownerův požadavek „AI
  v biu všech tří“ hlídá při monitoringu a nesplnění hlásí ownerovi.
- **Hranice:** dosah a zobrazení příspěvků jsou jen ve statistikách účtů — bez nich monitoring vidí sledující, příspěvky, reakce
  a registrace podle kanálu. Jak často se měří, zatím nerozhodnuto (otázka ownerovi 2026-11-02).
- **Oprava k 2026-11-02 (5):** „doména ověřená TXT záznamem“ pro Search Console ownera neplatí — jeho účet vlastnost therunekeeper.com
  nemá (screenshot ownera 2026-11-02); záznam `google-site-verification` v DNS je nejspíš z ověření pošty u Googlu, neověřeno.
- Affected doc(s): RUNAR_BACKLOG.md (Sociální sítě Rúnara), docs/monitor/site-a-web.md.

## 2026-11-02 (9) — F3b: prompt losuje server — sáček obrazů v DB (`prompt_state`), poslední obraz z deníku

- **Rozhodl:** owner 2026-11-02 *„1. ano“* (F3b), navazuje na 2026-11-02 (4) (F3a).
- **Co:** `claude-proxy` skládá s vlastní náhodou; sáček obrazů, poslední motiv a obraz runy (dosud localStorage prohlížeče, každé zařízení
  zvlášť) drží tabulka `prompt_state` (jeden řádek na uživatele, jen service_role, maže se s účtem) — uloží se po úspěšném čtení, selhaný
  model sáček nečerpá. Poslední obraz téže runy čte server z deníku sám. Co si prompt vylosoval (`prompt_draws` i s kusy promptu) zapíše do
  deníku ze svého losu a vrátí appce (`draws`) — Ask bere význam runy z něj; admin dostane i serverový prompt (složení čtení v reportu).
  Od prohlížeče zůstává jen místní čas (sezóna obrazů; mimo ±36 h od serveru se nepoužije). Appka bez `draws` (stará proxy) jede na svém.
- **Mění chování (vědomě):** sáček je jeden pro všechna zařízení účtu, ne pro každé zvlášť — obraz runy se tak neopakuje ani mezi
  telefonem a počítačem. Text appky se od serverového liší losem, proto se `prompt_stin` už neporovnává (zapisuje se jen, co server složil).
- **Ověřeno:** smoke ㊍ — se stavem sáčku, jaký měla appka v localStorage, a s její náhodou dá server tentýž prompt, tentýž sáček po čtení
  a tentýž zápis do deníku (32 vzorků); sáček ze zápisu appky se v tomto režimu nepoužije; se skutečnou náhodou se složí. Útoky v kopii:
  server nezapíše sáček · vezme sáček od prohlížeče · vynechá kusy promptu v deníku — všechny chyceny.
- **Pořadí:** SQL `sql/2026-11-02_prompt_state.sql` (owner) → nasadit `claude-proxy`. Bez tabulky proxy čte prázdný stav (los jako na novém
  zařízení) a čtení nezastaví.
- **SQL PUŠTĚNO OWNEREM a NASAZENO 2026-11-02** (owner *„5. hotovo, SQL spuštěno 6. nasaď“*): `prompt_state` RLS zapnuté, 0 pravidel, appka bez
  práv (ověřeno dotazem); `claude-proxy` z 129e0bd. Ověřeno ownerovým čtením Berkana + Ask 22:22: server losoval sám (8 losů), stav sáčku
  uložen po čtení, `prompt_draws` ze serveru i s 13 kusy promptu, Ask složen serverem a uložen. Neověřeno: že Ask dostal význam runy ze
  serverového losu (prompt Asku se neukládá).
- **Zbývá (F4):** appka dál skládá prompt i se svým sáčkem (jen kvůli zápisu vstupů) — buildery, RUNE_IMAGES a localStorage sáček z appky
  pryč v F4. Ask: text čtení a předchozí výměna od prohlížeče; pole čtení bez serverového stropu délky.
- **Návrat:** revert commitu a nasadit předchozí `claude-proxy`; tabulka může zůstat.
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury krok 1 — F3b), RUNAR_PRIVACY.md (prompt_state).

## 2026-11-02 (10) — Ikona appky: modrá runa ᚱ v kameni

- **Rozhodl:** owner 2026-11-02 (poslal dvě ikony, modrou a zlatou): *„nové ikony pro Rúnara. ulož je. modrou použijeme pro appku.“*
  Mění 2026-11-01 (10) („ikona appky zůstává“).
- **Co:** originály ve `v2/assets/` (`runar-ikona-modra.jpg`, `runar-ikona-zlata.jpg`, README). Do appky (`v2/icons/`, manifest) zatím
  nejdou: náhled 2026-11-02 — ve výřezu bez bílého okraje sahá runa od ~8 do ~90 % výšky; iPhone (zaoblený čtverec) i kruh ji ukážou
  celou, maskovatelná ikona Androidu (vnitřních 80 %) by ji uřízla nahoře i dole → při převodu runu zmenšit a kámen kolem doplnit
  (zrcadlením textury), ne ořezat. Kdy do appky, čeká na ownera.
- Affected doc(s): v2/assets/README.md, RUNAR_BACKLOG.md (Web — ikona appky).

## 2026-11-02 (11) — Krátké adresy kanálů (therunekeeper.com/ig …) a pondělní přehled sítí a webu

- **Rozhodl:** owner 2026-11-02 na otázky CODE-web „Mám udělat krátké adresy therunekeeper.com/ig, /tt, /yt a /fb?“ → *„ano“*
  a „Mám nastavit pravidelný přehled sítí a webu každé pondělí ráno?“ → *„můžeš“*.
- **Co:** (1) `scripts/web_kratke_odkazy.py` píše `web/site/<kanál>/index.html` pro každý štítek z `KANALY` ve `waitlist-join` (jediný
  seznam); stránka hned přesměruje na `/?z=<kanál>` (meta refresh i JS), je noindex a canonical míří na kořen; `web_nasad.py` ji
  generuje před nasazením. Do bia patří `therunekeeper.com/ig` (`/tt`, `/yt`, `/fb`). (2) Naplánovaná úloha `runar-prehled-site-a-web`
  (desktopová appka, pondělí 8:30 místního času, před úlohou `runar-zpravy-gmail` v 9:00): veřejná čísla profilů, registrace podle
  kanálu z oznámení na runar@, hlášení Search Console z runar@, web naostro → krátký přehled ownerovi. Úloha jen čte (verzi se zápisem
  a pushem do repa automatické schvalování zamítlo); čísla do `docs/monitor/site-a-web.md` zapíše CODE-web. Nikam se nepřihlašuje,
  nic nepublikuje, nic neodesílá. Běží, jen když je appka otevřená (jinak při dalším spuštění); uložená v režimu Auto.
- **Ověřeno:** /ig/ v náhledu přesměruje na `/?z=ig` a landing štítek převezme; ㊖, ㊑, ㊙ projdou (62 stránek). Naostro po nasazení.
- **NASAZENO 2026-11-03** (owner *„6. nasazeno“*): `/ig/`, `/tt/`, `/yt/`, `/fb/` vrací 200 a shodují se s repem, `/ig` bez lomítka
  přesměruje na `/ig/`; v prohlížeči `/yt/` → `/?z=yt` a landing štítek převezme.
- Affected doc(s): RUNAR_BACKLOG.md (Sociální sítě bod 14), docs/monitor/site-a-web.md.

## 2026-11-02 (12) — Soubory, které ukládám, mají anglické názvy

- **Rozhodl:** owner 2026-11-02 po uložení obrázků do `v2/assets/`: *„ukládej je anglicky. všechno.“*
- **Co:** přejmenováno (9873260): `v2/assets/runar-ikona-modra.jpg` → `runar-icon-blue-rune.jpg`, `runar-ikona-zlata.jpg` →
  `runar-icon-gold-rune.jpg`, `runar-ikona-hul-zlaty-ramecek.jpg` → `runar-icon-staff-gold-frame.jpg`, `runar-profil-kruh-hul.jpg` →
  `runar-profile-circle-staff.jpg`, `runar-ikona-portret-modra.jpg` → `runar-icon-portrait-blue.jpg` · `web/socialni/` → `web/social/`
  (`fb-cover.jpg`, `profile-icon.jpg`, `profile-r.jpg`) · `docs/archive/2026-11-01-ikona-navrhy/` → `docs/archive/2026-11-01-icon-proposals/`.
  Starší záznamy tady (2026-11-01 (10), 2026-11-02 (10)) nesou staré názvy — DECISIONS se nepřepisuje, platí tahle mapa.
- **Hranice:** obsah dokumentů zůstává česky (CLAUDE.md §31); jména skriptů a docs podle zvyklostí repa (česky) — owner nepotvrdil,
  že „všechno“ znamená i je (otázka 2026-11-02).
- Affected doc(s): RUNAR_BACKLOG.md (Sociální sítě body 8, 9; logo appky), memory/nazvy-souboru-anglicky.md.

## 2026-11-02 (13) — Ask bere text čtení ze serveru, vstupy mají serverový strop; F4 až s přechodem hostingu

- **Rozhodl:** owner 2026-11-02 *„3. ano“* na návrh: dokončit F3 (Ask, strop vstupů) a F4 (schovat buildery z appky) odložit.
- **Proč F4 později:** schovat obsah promptu z veřejných souborů appky nic neschová, dokud je veřejné celé repo — a soukromé repo přijde
  s přechodem na Cloudflare + Supabase Pro, který owner odložil, *„dokud se neprodává“* (2026-10-15 (2)). Navazuje na 2026-11-02 (4), (9).
- **Co:** (a) Ask — text čtení ověří server proti deníku (uložené čtení, jen vlastní) nebo podpisu hlasu (neuložené čtení), týmiž funkcemi
  jako podpis hlasu (`textKHlasu`, `normalizuj`); nesedí-li, dosadí svůj. Shoda změřena na 60/60 uložených čteních (46 s řádkem ✦), takže
  legitimní Ask se nezmění. (b) Strop vstupů od prohlížeče (`STROP` v `_shared/prompt_server.mjs`): volné texty 300, jméno 120, ostatní
  řetězce 3 000, neověřený text čtení v Asku 6 000, nejvýš 4 předchozí výměny — pojistka nad appkou (otázka a Ask 160 znaků), ne nárok;
  nad stropem se čtení odmítne, ne ořízne.
- **Ověřeno:** smoke ㊍ — týž text (i s ✦ a jinými mezerami) prompt nezmění, jiný se nahradí, bez serverového textu zůstane text appky;
  strop na hranici projde, nad ní ne. Útoky v kopii: nenahradí · strop vypnutý · bez řezu u ✦ · bez stropu otázky — všechny chyceny.
- **Zbývá:** předchozí výměny v Asku se neověřují (jen strop počtu a délky) — u neuloženého čtení nejsou nikde uložené.
- **NASAZENO 2026-11-03** (owner *„5. nasaď“*): `claude-proxy` z db2433f; sonda bez přihlášení vrací 401. Ověřeno ownerovým čtením Raidho
  s Askem 07:41: `ask_overeno` true, `ask_nahrazeno` false.
- **Oprava měření 2026-11-03:** shoda „60/60“ výš výklady neprověřila — znak ✦ v podmínce `rune_glyph='✦'` se při předání příkazu do psql
  na Windows poškodil, takže se u výkladů srovnávala hlavička se seznamem run místo `deep_text`. Přeměřeno s `chr(10022)`: 60/60, z toho
  10 výkladů. Kód serveru (literál ✦ v TypeScriptu) tím dotčený nebyl.
- **Návrat:** revert commitu a nasadit předchozí `claude-proxy`.
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury krok 1 — F3b, F4).

## 2026-11-03 (1) — Ikony na zkoušku na ploše telefonu místo denního střídání ikony appky

- **Rozhodl:** owner 2026-11-03: *„můžeme ty ikony střídat? každý den jinou? ať vidím, jak na mobilu vypadají?“* — cíl: vidět ikony na
  vlastním telefonu. K 2026-11-02 (12), zda anglicky i názvy skriptů a docs: *„nene“* (jen obrázky a podklady).
- **Co:** místo střídání ikony appky zkušební „appky“ `therunekeeper.com/icon-test/<varianta>/` (`scripts/web_test_ikon.py`): pro
  modrou runu, zlatou runu, Rúnara s holí, Rúnara na modrém a dnešní ikonu vlastní ikona pro iPhone, Android (maskovatelná, obsah na
  72 %) a manifest; owner si je přidá na plochu všechny naráz. Noindex, mimo sitemapu; po výběru ikony složku smazat.
- **Proč ne denní střídání:** iPhone si ikonu uloží jednou při přidání na plochu a už ji nemění; Android ji obnovuje nepravidelně;
  ikona appky by se střídala i testerům.
- **NASAZENO 2026-11-03** (owner *„6. nasazeno“*): všech 31 souborů rozcestníku a 5 variant je naostro shodných s repem; manifest
  každé varianty míří na ikony 192, 512 i maskovatelnou 512 (všechny 200); na šířce telefonu bez vodorovného posunu.
- Affected doc(s): RUNAR_BACKLOG.md (Web — ikona appky), memory/nazvy-souboru-anglicky.md.

## 2026-11-03 (2) — Do bia zatím odkaz se štítkem `?z=`; krátké adresy zůstávají

- **Rozhodl:** owner 2026-11-03 na návrh CODE-web dát do bia krátké adresy (`therunekeeper.com/ig` …): *„zatím používej ty, co jsou.
  tedy s ?“* — odkazy se štítkem už v biích stojí (dala je tam Sigrún).
- **Co:** do bia zatím `therunekeeper.com/?z=ig` (`tt`, `yt`; na Facebooku `fb`). Krátké adresy `/ig`, `/tt`, `/yt`, `/fb` zůstávají
  nasazené — vedou na totéž; pondělní přehled bere obojí jako odkaz se štítkem. Mění 2026-11-02 (11) v tom, co patří do bia.
- **Zjištěno (veřejné profily 2026-11-03):** Instagram `therunekeeper.com/?z=ig` (klikací), YouTube `https://therunekeeper.com/?z=yt`
  na konci popisu, TikTok `https://therunekeeper.com/?z=tt` jen jako text v biu — klikací odkaz v profilu dává TikTok až od 1 000
  sledujících nebo registrovanému firemnímu účtu (nápověda TikToku „Link a website or social media account“); TikTok má 1 sledujícího.
  Firemní účet má podle zdrojů o hudebních licencích (ne nápovědy TikToku) jen komerční knihovnu hudby, bez populárních písní — volba
  je na Sigrún a ownerovi. Bio TikToku je uložené se 139 znaky, i když editor 2026-11-02 ukazoval limit 80. AI v biu dál ani jedno.
- Affected doc(s): RUNAR_BACKLOG.md (Sociální sítě bod 14 a stav), docs/monitor/site-a-web.md.

## 2026-11-03 (3) — Proužek se šipkou v ostatních záložkách vrací na začátek té záložky, ne do čtení

- **Rozhodl:** owner 2026-11-03 *„5. a“* k hlášení be8d2237 (2026-10-30: *„Měla by udělat to stejné co dělá v případě rune reading. Skočí na
  úvodní stránku runara.“*), z nabídky (a) přilepený pod lištou a vrací na začátek dané stránky · (b) v těch záložkách zmizí. Mění 2026-10-28 (1)
  v tom, kam ťuknutí vede; že proužek po sjetí ve čtení zůstane i v jiné záložce, platí dál.
- **Co:** v Lífsrúnin, deníku a Safn rúna stojí proužek přilepený pod horní lištou (`#hero-down-mimo` sticky) se šipkou nahoru; ťuknutí vrátí
  na začátek TÉ záložky (`scrollToReading` v `runar-utils.js`), do čtení už nepřepne. Vidět je, když zůstal ze čtení (drží místo nad záložkami
  jako dřív), nebo když člověk stránku sjede o víc než 120 px — tehdy leží přes obsah a nic neposune. Popisek pro čtečku nový `hero_top_aria`
  (EN *Back to the top of the page*, IS *Aftur efst á síðuna* — korpus „efst á síðuna“ 91, Greynir OK). Ve čtení beze změny.
- **Ověřeno:** náhled 390 px a desktop, oba průchody (ze začátku čtení i po sjetí): po sjetí stojí pod lištou (bod pod lištou = proužek),
  záložky se o nic neposunou, ťuknutí → začátek záložky, záložka zůstane; návrat do čtení → šipka podle polohy; IS popisek. Skrytý panel
  nepouští `requestAnimationFrame` ani plynulý posun, proto test volal `_heroDownStav` ručně a posun bez animace.
- **NASAZENO 2026-11-04** (owner *„1. nasaď“*): `claude-proxy` v99 z 08b3e2f — commit 091e8a2 přegeneroval balíček `prompt_skladani.mjs`
  (změna utils a překladů), výstup promptu stejný. Sonda bez přihlášení 401, `nasazene_vs_repo.py`: nasazené = HEAD u všech 14 funkcí.
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-10-30 / 11-03).

## 2026-11-04 (1) — AI v biu povinné není (oprava k 2026-11-02 (8)); hlídají se štítky AI; TikTok zatím bez firemního účtu

- **Rozhodl:** owner 2026-11-04 na otázku, zda Sigrún doplní AI do bií: *„pořád stejná otázka. musí to tam být?“* — jeho *„musí být AI
  v bio pro tiktok, insta a youtube“* z 2026-11-02 byla otázka, 2026-11-02 (8) ji zapsal jako požadavek (chyba CODE-web). K volbě
  TikToku z 2026-11-03 (2): *„zatím počkáme“* — firemní účet ne.
- **Zjištěno (primární zdroje 2026-11-04):** bio nezmiňuje AI Act ani pravidla Instagramu, TikToku a YouTube.
  - AI Act čl. 50 platí od 2. 8. 2026 (Digital Omnibus odst. 1 a 4 neposunul, Cooley 2026-08-03): kdo mluví s AI, musí to vědět —
    splňuje appka (`ai_note` pod BEGIN THE READING, 2026-10-19 (1), 2026-10-22 (2)). Deep fake (čl. 3 bod 60) musí připomínat
    existující osoby, místa nebo události. Island: AI Act zatím není v Dohodě o EHP (EFTA EEA-Lex „under scrutiny“); Rúnara se týká,
    když jeho výstup používají lidé v EU (čl. 2 odst. 1 písm. c)).
  - Štítek u příspěvku: Instagram (pravidlo Mety) ho vyžaduje u fotorealistického videa a realisticky znějícího zvuku, výslovně
    i u reelu s realistickým AI hlasem, u obrázků a kresleného videa ne. TikTok u realistického obrazu, zvuku a videa (u ostatního AI
    obsahu doporučuje); stačí přepínač „AI-generated content“, nebo text, nálepka s hashtagem či poznámka v popisu. YouTube u obsahu,
    který vypadá realisticky (Studio, AI use); animace ne, AI hlas výslovně nejmenuje.
  - Štítek profilu (Instagram od 2026-08-31): „AI-generated profile“ (Upravit profil → přepínač) pro účty, které pravidelně ukazují
    AI postavu místo člověka. Dosahu nepomůže ani neuškodí; účet, který ho podle Instagramu potřebuje a nemá, může vypadnout z doporučování.
    Animovanou postavu (Rúnar na profilovce) nápověda výslovně nezmiňuje. Přepínač TikToku ani zveřejnění na YouTube dosah nesnižují.
- **Co:** CODE-web v monitoringu hlídá místo „AI v biu“ štítek profilu Instagramu a štítky u příspěvků s Rúnarovým AI hlasem nebo
  realistickým AI obrazem; co stojí v biu, je na Sigrún. Návrh pro Sigrún (přes ownera): na Instagramu zapnout „AI-generated profile“.
  Mimo bio: čl. 50 odst. 2 (strojově čitelné označení výstupů AI) → BACKLOG, otázka pro právníka.
- Affected doc(s): RUNAR_BACKLOG.md (Sociální sítě Rúnara; Krize v otázce — pro právníka).

## 2026-11-09 (1) — V3 k ledu; co V3 chtěla ve výkladu run, jde po jednom do v2

- **Rozhodl:** owner 2026-11-09: *„V3 dáváme teď k ledu. Zapiš, co je potřeba, ať se to neztratí, až se k tomu vrátíme. Co teď chci: implementovat
  do v2 to, co jsme se snažili dostat do V3. Což bylo shadow rune, co jsme měli dál, co nemá v2, ale mělo mít V3, výslovně co se týče výkladu run.“*
- **Proč:** lab V3 (2026-10-23 až 11-06) ukázal, že nový prompt bez losů v2 dělá na solu šablonu a jednu scénu (`docs/eval/2026-10-23-v3-charakter/prompt-v3-navrh.md`
  oddíly I, N), kdežto v2 pestrost nese. Co V3 chtěla ve výkladu run (druhá strana významu, moderní významy, otázka z významu, oblast jako úhel
  významu, humor, fáze), ve v2 chybí.
- **Co:** V3 se nemaže; vstupní bod pro návrat `docs/eval/2026-10-23-v3-charakter/v3-k-ledu.md`. Do v2 jde po jedné věci: CODE-read měří na produkční
  cestě (sol), CODE-tune převádí do produkce. Seznam, pořadí a výsledky `docs/eval/2026-11-09-v2-vyklad-z-v3/README.md`; první je druhá strana významu.
- Affected doc(s): RUNAR_BACKLOG.md (Čtení a islandština — co zbývá).

## 2026-11-14 (1) — Strom: jednoduché čtení jen z políčka runy, staré THE GATHERING ven; sloupec `spread_data` se ruší

- **Rozhodl:** owner 2026-11-14 na otázky CODE-tree: *„stará čtení gathering se můžou smazat nebo úplně vynechat. nejsou vůbec důležitá“* ·
  *„6. ano“* (vyřadit „váha větve = počet vyplněných polí“) · *„7. ano“* (zrušit nepoužívaný sloupec `spread_data`).
- **Proč:** jednoduché čtení smí do stromu dát jen runu, kterou člověk táhl — text píše model a glyf v próze by přidal falešnou větev.
  Výjimku pro dvě staré THE GATHERING (runy jen v textu) owner nechce. Zvoleno „vynechat“, ne smazat řádky: méně destruktivní, strom je nevidí.
  `spread_data` nikdo nečte; plné jsou 3 prototypová SPREAD_3 z května (runy jen tam), owner stará pokusná čtení nepotřebuje.
- **Co:** `readingsToTreeLog` (`v2/runar-tree.js`) bere u jednoduchého čtení jen `rune_glyph`. Ověřeno na 633 čteních z produkce: log přišel
  přesně o dvě THE GATHERING (ani jedna není ownerova), zbytek beze změny. Kontrola `verify_tree_signals.js` (smoke ⑬) + útok v `protipriklady.py`.
  SQL `sql/2026-11-14_drop_readings_spread_data.sql` spouští owner; skripty CODE-read (`stats.js`, `archive_batches.js`) poznají spread
  podle `area='spread'`, fungují před i po.
- Affected doc(s): RUNAR_BACKLOG.md (Strom — `spread_data`, váha větve).

## 2026-11-14 (2) — Obraz Fehu „vlna za kávu a cukr“ z banky pryč

- **Rozhodl:** owner 2026-11-14 *„11. další věc. odstranit.“* k nálezu CODE-read (BACKLOG); obraz odmítl už 2026-11-04 (*„jak moc se někomu
  stane, že vymění vlnu za cukr a kávu?“*).
- **Co:** řádek Fehu „Ullin er lögð inn og fyrir hana kemur kaffi og sykur.“ z `RUNE_IMAGES` (`v2/runar-character.js`) pryč, na jeho místě
  komentář s důvodem. Wealth / auður u Fehu nesou dál dva obrazy (stádo z hor, loď plná ryb). Sáček obrazů hledá obraz podle textu
  a chybějící vyřadí sám (`_seasonBagPick`), uložené sáčky se nerozbijí. Kontroly `verify_image_*` zelené.
- **Platí v produkci až po nasazení `claude-proxy`** — prompt skládá server z balíčku `prompt_skladani.mjs`.
- Affected doc(s): RUNAR_BACKLOG.md (Zjištěno při auditu).

## 2026-11-14 (3) — Pre-push: jeden smoke naráz a výpis toho, co spadlo; podklady od Coworku mimo kontrolu živých doků

- **Rozhodl:** owner 2026-11-14 *„tak ty problémy vyřešte! udělej to tak, aby k nim už nemohlo dojít“* (push CODE-read zastavený dvěma
  problémy, které se nedaly dohledat) a *„jak to, že se tohle pořád děje? ty jsi to neověřoval…“* (kdo commity odeslal).
- **Co se stalo (ověřeno v přepisech session a v reflogu):** 12:35 pushoval CODE-read, 12:37 CODE-tree — dva smoke naráz. CODE-tree spadl
  na `TimeoutExpired` v kontrole hooků, CODE-read na dvou problémech, jejichž jména se ztratila (výstup zkrácený na konec). Týž commit
  fa55742 prošel o 20 min později sám za 3 min (CODE-tree, 12:57–13:00) a nesl na server i commity CODE-read — sdílená větev.
- **Co:** `hooks/pre-push.py` (1) zámek ve společném `.git`: druhý push počká; když mu první mezitím commity odnese nebo týž commit
  otestuje, skončí bez dalšího smoke; zámek po mrtvém procesu nebo starší 30 min se přebírá; (2) celý výpis smoke do
  `.git/runar-prepush-posledni.log` a řádky s ❌ znovu úplně na konci. Zkoušeno ve stavech: žádný zámek, živý cizí, po mrtvém procesu,
  starý, rozbitý, cizí se nepouští. `check-docs.py`: složka `Claude outputs/` (podklady od Coworku, mimo git) se nečte jako živý doc,
  stejně jako `docs/inbox/`.
- **Hranice:** že oba pády způsobil souběh, je doloženo u CODE-tree (timeout); u CODE-read jen tím, že týž commit pak prošel.
- Affected doc(s): memory/handoff-text-in-code-block.md (týž den, jiné pravidlo: předání mezi CODE session jde přes BACKLOG).

## 2026-11-14 (4) — Vyřazený obraz se hned nahradí: Fehu dostal dva nové, dva obrazy Othily přepsány

- **Rozhodl:** owner 2026-11-14 *„pokud se posouvá vzorec, což jsem nevěděl, tak špatné obrazy budeme hned nahrazovat jinými!“* (k odebrání
  Fehu 2026-11-14 (2)) a *„3. tak to udělej“* (obrazy Othily, nález CODE-read 2026-11-03 v BACKLOGu). **Platí dál:** obraz, který z banky
  odchází, se v tomtéž kroku nahradí novým, který projde bránou — runa o obraz nepřijde.
- **Co „posun“ byl:** zkušební vzorky (`scripts/golden/golden_baseline.json`) losují obraz pevnou náhodou; s jiným počtem obrazů padne
  jiný, proto se 18 ze 40 vzorků změnilo jen v tom, který obraz padl. Uživatel to nevidí — losuje se pořád ze stejné banky.
- **Fehu (auður / wealth):** *„Því meira sem er tekið upp af rabarbaranum, því meira kemur upp aftur.“* / *The more rhubarb is pulled, the more
  comes up again.* (P, bez oblasti) · *„Peningarnir hafa legið í skúffu allan veturinn, og í vor fæst minna fyrir þá en í haust.“* / *The money
  has lain in a drawer all winter, and in spring it buys less than it did in autumn.* (D, oblasti c f). Obojí o tom, co máš a co se s tím děje
  (`RUNAR_POPISY_RUN.md` Fehu „To, co živíš, roste. To, co necháš stát, může ztratit svou sílu.“), ne o předání — dávání se čte jako Gebo
  (lab `docs/eval/2026-11-09-v2-vyklad-z-v3/README.md` 7.10). Kvásek, který owner chválil, vyřazen: krmení kvásku v korpusu 0×.
- **Othila:** „You come back to the farm you grew up on…“ → *„Systkinin koma aftur á bæinn þar sem þau ólust upp, og eldhúsið er minna en
  í minningunni.“* / *The siblings come back…* (bez tvrzení, kde čtenář vyrůstal) · „Your mother's knitting needles…“ → *„Hálfprjónuð peysa
  liggur á prjónunum, og einhver tekur upp þráðinn þar sem aðrar hendur hættu.“* / *A half-knitted sweater lies on the needles, and someone
  picks up where other hands stopped.* (bez jmenované role). Pravidlo `docs/eval/2026-10-23-v3-charakter/krok44-zdroj-gpt.md` oddíl 4.
- **Ověřeno:** brána s popisy run (`docs/eval/2026-09-26-obrazy/`, kolo k5, tři slepí soudci): všechny čtyři 3/3. IS: Greynir čisté, vazby
  z korpusu (čísla v komentáři u řádků v `runar-character.js`), `check-is.py` čisté. `verify_image_*` zelené, golden: 18/40 jen jiný obraz.
- **Hranice:** brána ověřuje, že obraz nese runu, ne že je dobrý ve čtení; čtení se s novými obrazy negenerovala. Platí po nasazení `claude-proxy`.
- Affected doc(s): RUNAR_BACKLOG.md (Zjištěno při auditu — Othila).

## 2026-11-14 (5) — Fehu: kvásek místo peněz · Othila: obrazy bez lidí

- **Rozhodl:** owner 2026-11-14 k obrazům z 2026-11-14 (4): *„líbil by se mi spíš kvásek než peníze“* a k Othile *„nechci tam úplně jiné
  osoby. pokud je to zvíře, tak dobrý, ale ne osoby. žádné třetí osoby, co někam přijdou.“* Mění (4) — sourozenci a „cizí ruce“ pryč.
- **Fehu:** peníze v šuplíku → *„Súrdeigsgrunnurinn lifir svo lengi sem hann fær næringu, og gleymist hann, deyr hann.“* / *The sourdough
  starter lives as long as it is fed, and if it is forgotten, it dies.* (D, bez oblasti). Krmení kvásku řečeno „fær næringu“ — „gefa/fóðra/
  mata súrdeigið“ má v korpusu 0×, proto byl kvásek v (4) vyřazen. Nese obě půlky popisu Fehu (živíš → žije, necháš stát → ztratí sílu).
- **Othila (heimili):** *„Á gamla bænum stendur nýtt hús á gömlum grunni.“* / *On the old farm a new house stands on old foundations.*
  **(arfur):** *„Kindurnar rata heim af fjalli sömu leið og ærnar á undan þeim.“* / *The sheep find their way home from the mountain by the
  same path as the ewes before them.* Oblasti beze změny (f g · f h).
- **Ověřeno:** brána s popisy run, kolo k6 (`docs/eval/2026-09-26-obrazy/`): všech pět kandidátů 3/3, včetně druhého kvásku („lyftir sér
  í krukkunni í hvert sinn sem hann fær næringu“) a kajky („Æðarkollurnar verpa þar sem þær klöktust sjálfar“) — obě v záloze, do banky
  nešly. IS: Greynir čisté, vazby z korpusu (čísla v komentáři u řádků v `runar-character.js`), `check-is.py` čisté. Golden: 3 řádky, jen obraz.
- **Hranice:** platí pro Othilu, jak owner řekl; jestli „žádné cizí osoby“ platí pro celou banku, je otevřená otázka ownerovi — nezobecněno.
  Brána ověřuje, že obraz nese runu, ne že je dobrý ve čtení. Platí po nasazení `claude-proxy`.
- Affected doc(s): žádný jiný (stav obrazů vlastní kód).

## 2026-11-14 (6) — Osoba v obraze si místo musí zasloužit; Fehu kvásek bez „dies“; Rune of the Day — rozhodnutí ownera

- **Osoby v bance obrazů (KUKY):** *„ta osoba si musí zasloužit být v obraze. pokud se obraz obejde bez té osoby, tak je tam zbytečná“*
  — platí pro **celou banku** (zpřesňuje „žádné cizí osoby“ z 2026-11-14 (5); zvíře smí). Kontrola: cizí osoba (mimo „ty“ a „nikdo“)
  je v 37 ze 190 obrazů; nezávislý soudce (subagent, jen kritérium a seznam) označil za zbytečné 3, já ve shodě. Přepsány bez osoby:
  Berkana porodní bába → *„Nýfædda barnið liggur í fyrsta sinn í fangi móður sinnar.“* / *The newborn lies in its mother's arms for the
  first time.* · Algiz „celá skupina ztichne“ → *„… og þú stendur kyrr til að hlusta.“* / *… and you stand still to listen.* · Blank děti
  → *„Á auða veggnum sérðu nýja mynd í hvert sinn sem þú lítur á hann.“* / *On the bare wall you see a new picture each time you look at it.*
  Brána k8 3/3 všechny, Greynir čisté, vazby z korpusu. Ponecháno 34: u Gebo, Ehwaz, Mannaz, Wunjo, Ansuz je vztah nebo hlas člověka
  podstata runy. **Hranice:** soud „zaslouží si“ je úsudek (jeden soudce + já), ne měření.
- **Fehu kvásek (KUKY):** *„vyřadit z toho dies. je to zbytečně agresivní. chci, aby to bylo něco, co říká Rúnar: na to nezapomeň!“* →
  *„Súrdeigsgrunnurinn lifir svo lengi sem hann fær næringu.“* / *The sourdough starter lives as long as it is fed.* (brána k7 3/3).
- **Rune of the Day (KUKY, odpovědi na plán):** tlačítko pod nápisem RÚNAR na hlavní stránce; klik → okno se dvěma volbami: „I draw the
  rune“ (mřížka 25 run jako v tahu) a „Let the runes decide“ (runa se zvolí hned, bez mřížky); text se pak objeví místo tlačítka. Jen text,
  bez hlasu, zdarma, **jednou denně na účet** (při znovuotevření týž text), den končí o půlnoci **islandského** času, **jen přihlášení**.
  Do deníku ani do stromu ne. Žádný strop počtu slov; stavba tři části (BACKLOG). Vzorky: napřed **jeden**, pak úpravy (*„žádných 25“*).
  Web: náhodná runa dne jako text, zkusit; aktivuje se, až owner řekne. Do budoucna směr: automaticky každé ráno, upozornění, widget.
- **NASAZENO 2026-11-14:** `claude-proxy` z b4cacdf (owner *„1. ano nasaď“*) — obrazy z (4), (5) a (6) platí ve čtení.
- Affected doc(s): RUNAR_BACKLOG.md (Rune of the Day).

## 2026-11-15 (1) — Rune of the Day postavena pro zkoušku s testery

- **Rozhodl:** owner 2026-11-14/15 k plánu pestrosti: *„1. není potřeba tvar runy · 2. ano“* (začátek 3. části losem) *· 3. ano“* (výjimky
  pro runy, kterým páka nesedí) a *„postav to, ať to můžu dát i testerům na zkoušku“*. Navazuje na 2026-11-14 (6) (umístění, zdarma, jednou
  denně, islandský den, jen přihlášení, bez deníku a stromu).
- **Co vzniklo:** builder `buildDayRunePrompt` (`v2/runar-character.js`) — tři části; páky význam · vstup do popisu (jméno / co runa dělá /
  druhá strana; Prázdná runa vlastní dva) · první sloveso · čočka 2. části · zaměření a začátek 3. části, každá ze sáčku na runu
  (`prompt_state`, takže táž runa zítra jinak). Výjimky: Perth bez vstupu přes jméno, Hagalaz a Nauthiz bez „co ti chybí“, Hagalaz bez
  „pečovat“, Prázdná runa bez „kde je toho moc“. Server: `claude-proxy` mode `rune_day` — zdarma, jednou za UTC den, při znovuotevření
  uložený text bez volání modelu, **fail closed** (bez tabulky odmítne); komu je otevřená, říká `RUNE_OF_DAY.open_to` v configu
  (`'testers'` = testeři a admin; `'all'` = všichni přihlášení — přepíná owner). Tabulka `rune_day` (`sql/2026-11-15_rune_day.sql`, spouští
  owner): appka jen čte své řádky, zapisuje server. Appka: tlačítko „RUNE OF THE DAY“ / „RÚN DAGSINS“ pod nápisem RÚNAR, okno se dvěma
  volbami („I DRAW THE RUNE“ → mřížka 25 run; „LET THE RUNES DECIDE“ → runa hned), text pak místo tlačítka (`v2/runar-runa-dne.js`).
  Prompt v5.23 (registr ㉜ skenuje šablonu a všechny polohy pák).
- **Ověřeno:** IS instrukce — korpus u každé vazby, Greynir 143/143 vět čistých (věty s uvozeným začátkem dávaly E001 → začátky přesunuty
  do řádků UPPHAF / NIÐURLAG). Vzhled v prohlížeči (telefon i počítač) se simulovaným testerem: tlačítko pod RÚNAR, okno, mřížka 25 run,
  text dne. Kontrola komponent a registr promptu zelené.
- **Neověřeno:** celé volání přes appku a server — čeká na SQL a nasazení `claude-proxy`. Ze solu zatím jen 5 anglických vzorků Berkany
  (lab `docs/eval/2026-11-14-runa-dne/`); islandský text runy dne ani jiné runy model ještě nepsal.
- **Web** (owner 2026-11-14: „náhodná runa jako text, aktivujeme, až řeknu“): vlastník CODE-web; builder je připravený i pro něj.
- Affected doc(s): RUNAR_BACKLOG.md (Rune of the Day; zásady soukromí), CLAUDE.md (soubory a pořadí načtení).

## 2026-11-15 (2) — Runa dne nasazena; admin smí táhnout znovu týž den
- **NASAZENO** `claude-proxy` z 5eb8c3e (mode `rune_day`), po ownerově spuštění `sql/2026-11-15_rune_day.sql` a jeho „nasaď“.
- Owner téhož dne: „jako admin potřebuju reset tlačítko pro opakování vícekrát za den“. Pod textem dne vidí admin tlačítko
  „DRAW AGAIN (ADMIN)“ / „DRAGA AFTUR (ADMIN)“; otevře znovu okno s volbami a požadavek nese `rod_znovu`. Uzná ho jen server (admin
  z JWT): uložený text dne nevrátí a nový ho přepíše (upsert). Příznak od ne-admina nic nemění — „jednou denně“ pro ostatní platí dál.
  **NASAZENO** 2026-11-16 z ef84334 (owner „nasaď“).
- Vzhled: owner chtěl zkusit zlaté písmo místo bílého, pak „tak žádná zlatá, necháváme“ → vzhled beze změny.
- Affected doc(s): žádný jiný (chování vlastní `v2/runar-runa-dne.js` a `supabase/functions/claude-proxy/index.ts`, text `v2/runar-translations.js`).

## 2026-11-16 (1) — Účet plateb za model: každé volání do `model_usage`
- **Owner:** *„jak to, že se neukládá? platíme, tak se to má ukládat!“* (k ceně runy dne, hlášení b38f37e7) a na otázku po SQL *„ano“*.
- **Nález:** tokeny se ukládaly jen do `readings.usage`, tedy jen u čtení a Asků v deníku. Bez záznamu zůstala čtení pro někoho jiného,
  životní runa, rozbor jména a runa dne — zaplacená volání, která z dat nešla spočítat.
- **Co:** tabulka `model_usage` (`sql/2026-11-16_model_usage.sql`, spouští owner): řádek na každé úspěšné volání modelu — režim, model,
  usage od poskytovatele + ms a pokusy, u čtení v deníku `reading_id`; žádný text. Zapisuje `claude-proxy` (service_role), klient nic.
  `readings.usage` zůstává jako údaj čtení (který model ho napsal); úplný účet je `model_usage`. Vzor: `voice_usage` u hlasu.
- **NASAZENO** 2026-11-16 z 5ec75d6 po ownerově SQL (owner „1. hotovo 2. nasaď“). Skript plýtvání (`scripts/utils/plytvani.js`) zatím čte jen
  `readings.usage`; převést na `model_usage`, až v ní budou řádky.
- Affected doc(s): RUNAR_PRIVACY.md (evidence nákladů na model).

## 2026-11-16 (2) — Runa dne si ukládá verzi promptu a co si vylosovala
- **Owner:** *„3. ano“* na otázku, zda u runy dne ukládat verzi promptu a losy jako u čtení — bez nich nepoznáme, která páka dělá rozdíl,
  když táž runa přijde znovu.
- **Co:** `rune_day.prompt_version` + `rune_day.draws` (`sql/2026-11-16_rune_day_draws.sql`, spouští owner); losy = význam, vstup, sloveso,
  čočka, zaměření, začátek 3. části. Builder (`buildDayRunePrompt`) si je zapamatuje (`_dayLosy`), skládání na serveru je předá, `claude-proxy`
  zapíše. Prompt beze změny. Bez sloupců (před SQL) proxy zapíše řádek bez nich, ať „jednou denně“ drží dál.
- **Ověřeno:** serverové skládání (node, Berkana EN 4× + Hagalaz IS) vrací losy i verzi. SQL spuštěno (sloupce ověřeny dotazem),
  **NASAZENO** 2026-11-16 z c61cc37 (owner „1. hotovo 2. nasaď“); zápis naostro zatím neviděn.
- Affected doc(s): žádný jiný (chování vlastní `v2/runar-character.js`, `supabase/functions/_shared/prompt_server.mjs`, `claude-proxy`).

## 2026-11-16 (3) — Ask na tip „Where does this get hard?“ dál mluví přes obraz
- **Podnět:** hlášení 037966b4 (Algiz) — odpověď přes obraz, owner pak *„Tell me the hard part without the image!“*; owner *„5. zkus“*.
- **Pokus** (`docs/eval/2026-11-16-ask-tezkost/`, sol, 24 volání): bez půlvěty *„speak from what the picture holds“* v prvním pravidle Asku
  scéna z obrazu 5/12 → 0/12, pojistka 7/12 → 10/12. Texty owner viděl.
- **Owner:** *„3. obraz lepší“* → pravidlo beze změny; na rovnou odpověď stačí, když si o ni člověk řekne (pravidlo „answer in plain words“
  v RP_ASK, u Algiz to napodruhé fungovalo).
- Affected doc(s): žádný jiný (prompt beze změny; nález v labu).

## 2026-11-17 (1) — Runa dne z knihovny textů, ne z modelu pro každého
- **Owner:** *„nebudeme je dělat pořád dokola voláním … vyrobíme jich několik a budeme je střídat … čtení jedné runy se nesmí opakovat,
  takže pojede počítadlo … až dostane všech 5 variant, můžeme vygenerovat dalších 5, přečíst a upravit … teď třeba jen 3“*; k živému
  dogenerování, když varianty dojdou: *„ok, zatím to tak uděláme“*; *„při dalším generování … ať se negenerují zase stejné“*; *„1. ano“*.
- **Proč:** text runy dne nezávisí na člověku (jen runa, losy, v islandštině rod oslovení). Cena změřená v `model_usage`: $0,004 za text;
  živě by 1 000 lidí denně stálo ~$120 měsíčně, knihovna stojí jednou. Islandštinu jde zkontrolovat dřív, než ji kdo uvidí.
- **Co:** `supabase/functions/_shared/runa_dne_knihovna.mjs` (jediné místo, oprava textu = diff v gitu), generátor
  `scripts/runa_dne_knihovna.js` (sáček runy se napřed zbaví poloh pák, které knihovna už má; islandská varianta je táž ve třech rodech).
  Zkouška: 25 run × 3 varianty, en + is ve 3 rodech + 4 texty z produkce = 296, sol $1,25. `claude-proxy` dá schválený text téže runy,
  jazyka a rodu, jehož variantu člověk u té runy ještě neviděl (`rune_day.text_id`, `sql/2026-11-17_rune_day_text_id.sql`); když dojdou,
  píše model jako dosud a text se převezme ke kontrole (`--z-produkce`).
- **Kontrola:** 281 schváleno. Islandština Greynirem: nálezy roztříděné (jména run, „vanta“ s tvarem shodným v obou pádech, „gefa gaum að“,
  „gefa og þiggja“ = známá slepá místa); rod oslovení sedí ve všech textech. 15 islandských textů s E001 mimo známá slepá místa zůstává
  ke kontrole (`ok: false`, server je nedá). Angličtinu owner číst nechce — schválena po kontrole tvaru (bez vykřičníků, délka).
- **NASAZENO** 2026-11-17 z 1bf681d po ownerově SQL (`text_id` ověřen dotazem; owner „1. hotovo 2. nasaď“) — server se s knihovnou
  sestavil; text z knihovny naostro zatím neviděn.
- Affected doc(s): RUNAR_BACKLOG.md (Rune of the Day).

## 2026-11-17 (2) — Deník runy dne, první verze
- **Owner:** *„umožníme zápis do deníku. měl by to být asi jiný deník než runový, ale s tím, že vidí, jakou runu ten den vytáhl, ale může
  si do deníku zapsat, co se mu líbilo“*; k návrhu první verze z rešerše *„souhlasím“*.
- **Co:** v záložce deníku přepínač READINGS | RUNE OF THE DAY (komponenta přepínač; jen komu je runa dne otevřená). Deník runy dne = dny
  z `rune_day`: kámen, jméno, datum, text dne a pole *„What stayed with you“* / *„Það sem sat eftir“*; u starších dnů i *„Looking back“* /
  *„Litið um öxl“*. Seznam bez počítadla, výběr podle runy (od dvou run). Neuložený text zůstane v poli. Zápis jen `rune_day.note` a
  `note_later` (`sql/2026-11-17_rune_day_poznamky.sql`, sloupcový grant + RLS „upravit své“); `verify_write_surface` hlídá i `rune_day`
  (appka nesmí psát jiný sloupec).
- **Ověřeno:** náhled se vzorovými daty (karty, rozbalení, ohlédnutí jen u starších dnů, výběr runy); kontroly zápisové plochy, ověření
  výsledku zápisu, komponent, jazyka, angličtiny natvrdo. SQL spuštěno 2026-11-17 (ověřeno: zapisovatelné jen `note`, `note_later`;
  pravidla 2). Uložení naostro zatím neviděno.
- Affected doc(s): RUNAR_BACKLOG.md (Deník runy dne; soukromí `rune_day`).

## 2026-11-18 (1) — Ranní upozornění na runu dne (Android a počítač; iPhone později)
- **Owner:** 2026-11-17 *„ok udělej pro android, apple backlog“*; 2026-11-18 ke klíčům *„3. pusť ten skript sám“* — `scripts/vapid_klice.js`
  uložil `VAPID_*` do Supabase secrets (soukromý klíč se nikde nevypsal; v seznamu secretů jen otisk).
- **Co:** pod tlačítkem runy dne přepínač *„Remind me each morning“* / *„Ég vil fá tilkynningu á morgnana“* (zapíná člověk sám; zablokované
  povolení = věta, kde ho zapnout). Odběr = řádek v `push_subscriptions` (`sql/2026-11-18_push_odbery.sql`: appka vloží / smaže / čte jen svůj,
  smazání účtu ho vezme s sebou). Funkce `rune-day-push` v 09:00 UTC pošle upozornění každému odběru, jehož člověk dnes runu ještě netáhl;
  ťuknutí otevře appku s `?rod=1` → okno runy dne, nebo dnešní text. Admin má *„Send a test now“* na své odběry.
- **Proč bez obsahu:** server posílá push bez těla; text v jazyce uživatele (UI_TEXT) drží telefon v Cache Storage a ukáže ho `sw.js`.
  Odpadá šifrování těla (RFC 8291), které tu bez Deno nejde vyzkoušet, a server nenese žádný text. Podpis VAPID je jen WebCrypto,
  ověřený v Node veřejným klíčem (`scripts/verify_web_push.js`).
- **Obrana:** endpoint posílá klient a funkce na něj volá s naším podpisem → jen známé push služby, v kódu i v CHECK tabulky (kontrola
  ověřuje, že obě vrstvy přijmou a odmítnou tytéž adresy). Mrtvé odběry (404/410) funkce maže a každý běh hlásí jako `purge` job
  `push_subs` (registr MAZANI) — i nulu, takže ranní souhrn pozná i běh, který se nekonal. iPhone a iPad přepínač nevidí (BACKLOG).
- **Ověřeno:** náhled — tři stavy přepínače v EN i IS, uložený text upozornění, obsluha `push` s textem i bez (pak značka RÚNAR, §6),
  ťuknutí, `?rod=1` otevře okno, výměna verze SW cache s textem nesmaže. IS: Greynir OK, vazby z korpusu.
- **NASAZENO** 2026-11-18: SQL spustil owner (ověřeno: vložit = `auth,endpoint,lang,p256dh,user_id` · pravidla 3 · úloha `0 9 * * *` aktivní);
  funkce `rune-day-push` z ee9b779 po ownerově „nasaď, ok“ (čas 9:00 UTC potvrzen) — naběhla, bez tajemství i bez přihlášení 401.
  **Doručení ověřeno** 2026-11-18 na Androidu (admin *„Send a test now“*, owner *„funguje, upozornění přišlo“*). **Neověřeno:** první ranní běh.
- Affected doc(s): RUNAR_BACKLOG.md (Upozornění na runu dne; Blockery prodeje — zásady), RUNAR_PRIVACY.md (odběry upozornění).

## 2026-11-18 (2) — Nápověda za „+“ ve formuláři se rozvine jako papír přes formulář
- **Owner:** hlášení fe7a3143 *„Nápověda v area, seeking, intention, situation po kliku na plus rozbalit stejně jako how a reading works,
  ať se nemusí posouvat celý text pod ním“*; k návrhu *„ano“*.
- **Co:** věta za „+“ (AREA OF LIFE, WHAT ARE YOU SEEKING?, THIS READING IS FOR, THE SITUATION) leží v obalu nulové výšky
  (`.hint-papir`), list se rozvine dolů přes formulář, boky natržené jako papír návodu, otevřená nejvýš jedna, ťuknutí vedle ji stáhne
  (`toggleFormHint`, `_hintVedle` v runar-app.js). Do té doby věta odsunula formulář pod sebou. Bez noty — věty hlas nemají.
- **Ověřeno:** náhled — pilulky pod otevřenou nápovědou se neposunou (0 px), druhá nápověda zavře první, ťuknutí vedle zavře.
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-11-18).

## 2026-11-18 (3) — Upozornění na runu dne v menu, skupina NOTIFICATIONS
- **Owner:** hlášení db02d0e0 *„Nastavení upozornění pro rune of the day budeme muset přesunout do menu asi pod nastavení. Nemůže to být
  na hlavní stránce.“*; k návrhu *„ano“* a k pojmenování *„budeme mít více notifications? … doporuč“*.
- **Co:** přepínač (vzhled přepínačů soukromí, `.sp-toggle`) *Remind me of the rune of the day each morning* / *Minntu mig á rún dagsins
  á morgnana* v menu pod štítkem NOTIFICATIONS / TILKYNNINGAR; zablokované = přepínač nejde zaškrtnout a pod ním proč; admin test
  pod zapnutým. Skupinu vidí jen ten, komu je runa dne otevřená a jehož prohlížeč push umí. U runy dne na hlavní stránce nic.
  Tlačítka REMIND ME EACH MORNING / TURN OFF MORNING REMINDER pryč (klíče `rod_push_on/off` z UI_TEXT pryč).
- **Proč NOTIFICATIONS, ne SETTINGS:** menu samo je nastavení — jazyk a soukromí v něm mají vlastní štítky; obecný štítek by je
  rozdělil napůl. Další upozornění (týdenní zrcadlo z BACKLOGu) přibude jako další řádek pod týž štítek. Samostatná obrazovka nastavení
  dává smysl, až přepínačů bude tolik, že menu přestane být přehledné.
- **IS:** Greynir OK; *„minntu mig á“* v korpusu 380×.
- **Ověřeno:** náhled — tři stavy (vypnuto, zapnuto + admin test, zablokováno) v EN i IS, skupina skrytá bez přístupu.
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-11-18).

## 2026-11-18 (4) — Runa dne ve vlastní záložce RUNE OF THE DAY; hlas zatím jen admin
- **Owner:** hlášení d9df437e (popis runy dne, kámen o 2/3, význam po ťuknutí, hlas za kredit, rozbalování); k návrhu *„nechat tlačítko
  rune of the day, kde je, a samotné čtení a text runy přesunout po kliknutí vlevo od life rune, takže bude v seznamu jako první … budeme
  mít víc místa zkoušet další věci s day rune“*, *„popis toho, co rune of the day je, dáme do toho nového okna“*, k hlasu *„chci to hlavně
  zkusit, nevím, jestli to zůstane. zatím jen pro admina … svislá svíčka jako přehrávač“*, *„ok, zatím jen hlas pro admina“*.
- **Co:** záložka RUNE OF THE DAY / RÚN DAGSINS první v horní řadě (ikona slunce), vidí ji, komu je runa dne otevřená (`_rodSmi`).
  Nahoře popis runy dne (`rod_about`), před tahem tlačítko do okna tahu, po tahu kámen (`.tree-stone` o 2/3: 43 px místo 64 px)
  s popupem významu (`runar-rune-popup.js`, jako glyf ve čtení), jméno a text. Tlačítko pod RÚNAR zůstává: před tahem otevře okno,
  po tahu přepne do záložky; po tahu i ťuknutí na upozornění (`?rod=1`) appka do záložky přepne sama. Text pod RÚNAR už nestojí.
  Papír z návrhu (rozbalování jako „How a reading works“) odpadl — záložka místo nahradila.
- **Hlas (jen admin):** nota v pravém okraji textu, pod ní svislá svíčka (`runar-svicka.js`, týž přehrávač jako papír návodu). Nahrávka
  až na první ťuknutí, přes `elevenlabs-proxy` větví „admin text“ (bez změny serveru) — každé nové otevření appky = nová nahrávka
  (~430 znaků). Nahrávka jednou za text z knihovny pro všechny a cena pro ostatní = rozhodnutí, až se ukáže, že hlas zůstane.
- **IS:** `rod_about` Greynir OK (větu s E001 *„Það sem situr eftir geturðu skrifað niður“* jsem přestavěl), vazby z korpusu (*bíður þín*
  704, *út daginn* 1 304, *situr eftir* 4 364, *skrifað niður* 994, *kostar ekkert* 4 303, *á hverjum morgni* 6 017).
- **Ověřeno:** náhled — záložka před tahem i po tahu, kámen 43 px, popup *Algiz · protection…*, tlačítko pod RÚNAR po tahu přepne
  do záložky, na 375 px se záložky vejdou v EN i IS (stránka bez vodorovného posunu); `verify_zaklad_produkce.js` OK.
  **Hlas ověřen** 2026-11-18 v produkci (owner *„funguje, hlas hraje a svíčka hoří“*).
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-11-18).

## 2026-11-19 (1) — Obraz: nic navíc bez funkce; úhel [3] „stays fixed“ mimo los; Dagaz chlév → horská chata (v5.24-image)
- **Owner:** hlášení 852ccc73 nad čtením 49697887 (Dagaz: *„its hinges hold … the worn edge of the manger“*); *„obraz chléva se mi nelíbí …
  scéna má být taková, že si ji člověk jednoduše představí … stačí, když to budou dveře do chaty, klidně horské chaty. další věc je to, že
  model si nemá domýšlet víc předmětů, které ale obraz nepotřebuje, jelikož nemají žádnou funkci. jen prodlouží čtení nebo zabírají místo
  pro něco důležitějšího. v promptu to určitě změň, ať se to nestane jiným obrazům“*; *„3 volání“*.
- **Co:** (1) THE IMAGE (EN + IS, všechny výklady): *„Keep to what the image shows. Add a new object, person or event only when the reading
  needs it; anything else just lengthens the reading and takes room from what matters.“* · (2) úhel [3] *„Open with the one thing in the image
  that stays fixed…“* **mimo los** (`READING_ANGLES_MIMO_LOS`, text v poli zůstává kvůli indexům v uložených čteních) · (3) obraz Dagaz
  *„You open the door of the mountain hut, and the morning light floods into the darkness all at once.“* místo chléva · verze v5.24-image.
- **Proč [3] ven, ne výjimka:** pant vyrobil los úhlu [3] u obrazu bez pevné věci (`prompt_draws.angle = 3`). Výjimka *„If nothing in the
  image stays fixed, open with what is changing“* v pokusu nestačila — u *„At midnight all goes quiet…“* model vyrobil dům a okno. Kánon
  RUNAR_DESIGN „Úhel musí sednout KAŽDÉ runě“: nesedí-li, nesmí se použít. Lab `docs/eval/2026-11-19-obraz-predmety/` (sol, n = 3, jen EN).
- **Netvrdí se:** že samotné pravidlo vymýšlení snižuje (bez srovnávacího ramene); sledovat v produkci. Solova věta *„down to one detail
  the sentence does not name“* (2026-09-24) zůstává — detail smí přijít, má-li funkci.
- **IS:** Greynir 0 nálezů; korpus *opnar dyrnar* 413, *fjallakofanum* 95, *inn í myrkrið* 264, *myndin sýnir* 996, *bættu aðeins við* 17,
  *nýjum hlut* 59, *lengir bara* 44, *tekur pláss frá* 23.
- **Ověřeno:** golden — rozdíl jen nová věta THE IMAGE a jiný úhel tam, kde vzor losoval [3]; [3] v 7 000 losech 0× (EN i IS); skládání
  na serveru = prohlížeč 40/40; registr pravidel zapsán.
- Affected doc(s): RUNAR_DESIGN.md („Úhel musí sednout KAŽDÉ runě“), RUNAR_BACKLOG.md (Hlášení z appky 2026-11-19).

## 2026-11-19 (2) — Schránku runar@ má na starosti CODE-web: denní úloha runar-schranka, štítek DMARC, probouzení zkušebního projektu

- **Rozhodl:** owner 2026-11-19: *„budeš se starat o email“* + snímek schránky runar@; k návrhu denní úlohy a filtru *„8. ano“*;
  k probuzení zkušebního projektu *„7. udělej to ty“*; přihlášení k runar@ z iPhonu 12 Pro 2. 11. = *„sigrun“*.
- **Proč:** ranní souhrn Ops hlásil od 11. 11. „Database backup missing or failed“ a nikdo ho nečetl (46 nepřečtených souhrnů): Drive
  pro počítač neměl připojený účet runar@ (disk H:), záloha vznikala 9 dní jen na PC. Měsíční zkouška obnovy 16. 11. padla na uspaném
  Free projektu Runar Testing (INACTIVE). Gmail odložil 4 souhrny Ops do spamu (owner); konektor spam nevidí a filtry zakládat neumí.
- **Co:** denní plánovaná úloha `runar-schranka` (7:00 UTC, po souhrnu v 6:00), postup `scripts/ulohy/schranka.md`: souhrn Ops projde
  a opraví, co jde (chybějící zálohy na Drive + `zaloha_db.js`; uspaný zkušební projekt probudí `scripts/utils/probud_zkusebni_projekt.ps1`
  přes Management API a pustí `obnova_db.js --mesicni`), hlášení DMARC přečte `scripts/utils/dmarc_cti.py` a dá je do štítku DMARC
  mimo doručenou poštu, vyřízené Ops archivuje (štítek zůstává), poštu od lidí roztřídí a nechá ownerovi nepřečtenou. Nic neposílá ani
  nemaže. Gmailový filtr jen tam, kde úloha nestačí: „Never send it to Spam“ pro noreply@therunekeeper.com zakládá owner v Gmailu.
- **Ověřeno 2026-11-19:** 9 chybějících záloh (11.–19. 11.) na Drive, `zaloha_db.js` exit 0 a „RESOLVED · Database backup OK again“
  (22:15 UTC); projekt probuzen (API 200, INACTIVE → ACTIVE_HEALTHY), zkouška obnovy 9/9; 4 hlášení DMARC (21. 10. – 18. 11.) bez
  selhání; `dmarc_cti.py` na podvrženém hlášení vypíše POZOR, na rozbitém souboru exit 1; schránka: 54 Ops, 29 DMARC a 15 dalších vláken
  mimo doručenou poštu, nic smazáno.
- Affected doc(s): memory/schranka-runar-gmail.md (kdo se stará, štítek DMARC), RUNAR_BACKLOG.md (Zkouška obnovy jednou měsíčně).

## 2026-11-19 (3) — Dlouhé docy zkráceny přesunem celých témat: Vegvísir a fyzické produkty do vlastních doců, měření 08-18→09-30 do archivu
- **Owner:** odklady délky (smoke ㉝) z 2026-10-20 vypršely a zastavily push všem lanům; k otázce, jak s DESIGN, EVAL_LOG, PRICING a working-style:
  *„5. udělej, co je potřeba“*, *„7. najdi nejlepší řešení!“*. Pravidlo odkladu: obnova jen se zkrácením.
- **Co (přesuny doslova, na původním místě ukazatel):** `RUNAR_DESIGN.md` „Vegvísir — záměr“ → **`RUNAR_VEGVISIR.md`** (1012 → 902) ·
  `RUNAR_PRICING.md` fyzické produkty (Bundle Strategy … Ekosystém) → **`RUNAR_PRODUKTY.md`** (575 → 458) · `RUNAR_EVAL_LOG.md` měření
  2026-08-18 → 09-30 → `docs/archive/RUNAR_EVAL_LOG-2026-08-18_09-30.md` (6584 → 1283; precedent 2026-08-21) · `memory/working-style.md`
  sedm samostatných sekcí do vlastních pamětí + duplikát CLAUDE.md „Testování“ pryč (364 → 247, odklad už netřeba) · BACKLOG
  `backlog_uklid.py` (1343 → 1145). Odklady DESIGN, PRICING, EVAL_LOG a BACKLOG obnoveny 2026-11-19 s důvodem a zkrácením.
- **Proč takhle:** stejný vzor jako spready a mytologie (2026-10-24) — nový doc vlastní celé téma, které jinde nebydlí (§20). Nic se
  nepřepisovalo. Zůstaly sekce, na které míří odkazy (working-style „Compact“ ze skillu /zabal, „Explore → Plan → Implement“ z §16,
  „Ownerovi se neposílají příkazy“ z hooku). `uz_vime.js` prohledává i archivy EVAL_LOGu; skripty čtou z EVAL_LOGu jen Rejstřík pák,
  ten zůstal.
- **Ověřeno:** `verify_doc_length.js` OK (nic bez výjimky nad 250); `uz_vime.js` najde měření z archivu.
- Affected doc(s): RUNAR_DESIGN.md, RUNAR_PRICING.md, RUNAR_EVAL_LOG.md, memory/working-style.md, memory/MEMORY.md (rozcestník),
  RUNAR_BACKLOG.md („Délka živých doců“).

## 2026-11-19 (4) — Čtyři obrazy, které si člověk těžko představí, vyměněny za běžné scény (Ingwaz, Algiz, 2× Jera)
- **Owner** nad seznamem těžko představitelných obrazů: *„ingwaz staré, změnit za normální. algiz změnit. othila ok. jera změnit.
  ostatní nevím“* (k Dagaz chatě viz (1): *„scéna má být taková, že si ji člověk jednoduše představí“*).
- **Co** (`RUNE_IMAGES`, EN + IS, stránka runy a registr v řádku): Ingwaz skyr ze starého → *„The dough rises under the cloth while no
  one is watching.“* (možnost) · Algiz drnová zeď → *„The wind howls across the heath, but in the shelter of the big boulder you catch
  your breath.“* (úkryt) · Jera seno k obracení → *„The strawberries by the wall ripen slowly, and you wait until they are ready.“*
  (trpělivost) · Jera obracení sena → *„You take the bread out of the oven at just the right moment, and the crust is golden.“* (správná
  chvíle, registr domácí, sezóna kdykoli). Motiv „hay“ zbyl na jednom řádku → značka pryč (motiv = střídání víc obrazů).
- **Identitní brána** (slepí soudci, 25 run s klíči, cíl neprozrazen): chléb, jahody, těsto 3/3; balvan v 1. znění 2/3 (Isa — „vítr
  utichne“ čteno jako klid) → dodán vítr, před kterým kryje: 3/3 (jeden agent, tři průchody — slabší než tři nezávislí).
- **IS:** Greynir 0 nálezů; korpus po kouscích v komentáři u řádků (`runar-character.js`).
- **Ověřeno:** kontroly obrazů (motivy, oblast, stránka runy, registr, připnutí) OK; golden beze změny.
- Affected doc(s): — (obrazy bydlí jen v kódu, §20).

## 2026-11-19 (5) — Nápověda „?“ ukazuje větu u místa; nově i nota přehrávače
- **Owner** (hlášení fa9cb3e2 *„vysvětlit, jak přehrávač funguje, asi po kliknutí na helper“*; 2026-11-19): *„jak to udělat, abychom
  vysvětlili, co to znamená. nemělo by to zabírat místo a jasně říkat tady. jinak ten helper můžeme udělat, jak potřebujeme. spousta
  věcí se změnila. takže může klidně zobrazit text“*.
- **Co:** ťuknutí na „?“ dál rozsvítí místa (svíčka, 2026-10-19 (7)) a u každého ukáže jeho větu jako popisek PŘES obsah (pod místem,
  nad ním, je-li dole) — nic neposune; zmizí dalším ťuknutím kamkoli. Barvy panelu appky, ne žlutá bublina z 2026-10-19. Nové místo:
  nota přehrávače (`helper_player`: *„Tap the note to listen. The candle burns down as Rúnar speaks. Tap the candle to move back or
  forward.“*). Víc not naráz = věta jen u první; popisek, který by se překryl, jde pod předchozí.
- **IS:** Greynir OK; *til að hlusta* 11 164, *kertið brennur* 38, *brennur niður* 40, *fara aftur á* 2 578, *bak eða áfram* 38.
- **Ověřeno (náhled):** počítač — dva popisky vedle sebe bez překryvu, dalším ťuknutím pryč; telefon 375 px — popisek celý, stránka
  bez vodorovného posunu.
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-11-19).

## 2026-11-19 (6) — Menu přeskládané: skupiny se štítky, jazyk na řádku, pata; UPGRADE YOUR JOURNEY jen pod jménem
- **Owner** (hlášení 065a5205 *„menu se mi už skoro nevejde na obrazovku … lépe uspořádat, i vizuálně opravit, jak jsou jednotlivé sekce
  oddělené“*; nad ukázkou `docs/nahledy/2026-11-19-menu-navrh.html`): *„upgrade your journey je u účtu, tak to asi necháme jen tam. a v menu
  nebude“*. Mění 2026-10-27 (*„chci upgrade your journey zpět do menu … bude na dvou místech“*).
- **Co:** přihlášený nemá v menu sekci cesty dál (je pod jménem); návštěvník ji má dál (účet nemá). Pořadí: kód karty · LANGUAGE se
  štítkem a EN | IS na jednom řádku · NOTIFICATIONS · PRIVACY (přepínače) · HELP · FOLLOW (Instagram a WEB / VEFUR vedle sebe; celá
  skupina skrytá v Google Play) · ADMIN · pata: zásady soukromí a smazání účtu na jednom řádku. Každá skupina má štítek a stejnou čáru.
  Obsah ani odkazy beze změny; web dřív s popiskem THERUNEKEEPER.COM (vedle Instagramu se nevešel).
- **Měřeno (náhled):** přihlášený admin 814 px (dřív ~910), přihlášený bez ADMIN ~680 px. `verify_zaklad_produkce.js` (11 stavů)
  a `verify_citelnost.js` (8 stavů) OK; soupis komponent OK (nové kusy přes id, ne třídy).
- **IS:** *hjálp* 112 314, *fylgstu með* 749, *vefur* 11 811.
- Affected doc(s): RUNAR_BACKLOG.md (Hlášení z appky 2026-11-19).

## 2026-11-23 (1) — Klíče Supabase, krok 4 a 5: staré klíče anon / service_role vypnuté, záloha z kódu pryč
- **Owner:** *„vyměň klíče“*; přihlásil se do Supabase v panelu prohlížeče. Vypnul CODE-tune (Settings → API Keys → Disable JWT-based
  API keys) — plán počítal s ownerem, owner 2026-11-23 *„vždy to nasazuješ sám“*. Navazuje na 2026-11-01 (9) a 2026-11-02 (2).
- **Ověřeno před vypnutím:** zkušební běh `inactive-accounts` (z DB jako cron) `"key":"secret"`; 15 funkcí bez `verify_jwt`; starý JWT
  nikde v repu (kód, web, skripty), v lokálních úlohách ani v cronu; zálohy a skripty jdou do DB heslem.
- **Ověřeno po vypnutí:** starý anon v hlavičce `apikey` → 401 (REST i auth), publishable → auth 200, REST přijme klíč (dál rozhoduje
  RLS); `inactive-accounts` dry 200 `secret`; `ops-watch` check 200, všechno ok kromě `runs` = deploy_drift `ops-watch` — nesouvisí s klíči:
  `ee9b779` (2026-11-18) změnil `_shared/ops_souhrn.ts` bez nasazení `ops-watch`; srovná ho nasazení všech funkcí v kroku 5.
- **Krok 5:** `_shared/klic.ts` bez zálohy `SUPABASE_SERVICE_ROLE_KEY` (chybí-li nový klíč, `klicZdroj` = none + chyba v logu); podpis
  hlasu se ověřuje jen novým klíčem (starým se nepodepisuje od 2026-11-01); `KLICE_SUPABASE.vymeneno = true` (souhrn přestal odpočítávat).
- **Přihlášený s hlasem (podpis hlasu jen novým klíčem):** owner po nasazení *„zvuk funguje“*.
- **Návrat:** Settings → API Keys → *Re-enable JWT-based API keys* (vratné) + revert commitu a nasazení.
- Affected doc(s): RUNAR_BACKLOG.md (Plán infrastruktury, krok 9).

## 2026-11-23 (2) — Ask: dva tipy ke konci čtení („Tell me more about the two sides.“ / „Why that question?“)
- **Owner** k návrhu CODE-read 2026-11-18: *„3. dej to tam“*; 2026-11-23 (přes CODE-read): *„to už tam mělo dávno být“*. BACKLOG 14.
- **Co:** tip podle toho, jak čtení OPRAVDU končí — los serveru `prompt_draws.ending` (`_lastGen.draws`): dvě možnosti nebo dvě věci
  v napětí → *„Tell me more about the two sides.“* / *„Segðu mér meira um báðar hliðar.“*; otázka → *„Why that question?“* / *„Hvers vegna
  þessi spurning?“*. Jen single (spready konec nelosují); u čtení z deníku a u cizího `_lastGen` nic. Stojí za osobním slotem.
  Strop 7 drží bez vytlačení: single měl nejvýš 6. Konec „v napětí“ (los 3) přidán k „dvěma možnostem“ — drží taky dvě strany.
- **IS:** korpus — *mér meira um* 399, *um báðar hliðar* 54, *hvers vegna þessi* 1 538, *þessi spurning* 3 077. Greynir 0 nálezů (týž den: Smart App
  Control blokoval parser reynir 3.10 → prostředí povýšeno na reynir 4.1 / islenska 2.1, samotest 12/12; záloha prostředí
  `~/runar-eval/greynir-venv-zaloha-2026-11-23`).
- **Ověřeno:** `verify_ask_hints.js` 7b (EN i IS: oba tvary, jiný konec, cizí `_lastGen`, spread, strop 7) + útok v `protipriklady.py`.
  **Neměřeno:** odpovědi modelu na nové tipy (ozvěna, odmítnutí jako 2026-10-06) — chce API; Ask má NO-COLD-READING, za člověka neodpoví.
- Affected doc(s): RUNAR_BACKLOG.md (bod 14).

## 2026-11-23 (3) — Údržba: selhání z provozu za 30 dní, jejich příčiny a co je od teď hlídá
- **Owner:** *„potřebuju udělat základní údržbu všeho … vyřešit duplikáty, zjistit proč se jaký problém stal a napravit ho“*.
- **Zdroj:** `ops_events` za 30 dní (upozornění, `client_error`, `backup_fail`, `purge`), naplánované úlohy Windows, `bug_reports`.
- **1. „X is not defined“ u uživatelů 3× za měsíc** (`tlacitkoNavstevnika` 11-01, `_loadingMotto` 11-16, `loadEl` 11-17 a 11-19).
  Poslední byla živá: `c61cc37` zrušil proměnné čekání ve stromu a dva řádky za `callProxy` zůstaly → životní runa se po odpovědi
  serveru nezobrazila (dva testeři, IS; text uložil server, po obnovení stránky ho mají). Opraveno. **Příčina třídy:** žádná kontrola
  neviděla jméno bez deklarace, prohlížečové kontroly tu cestu neprojdou → **nová `scripts/verify_nedefinovane.js`** (parser acorn
  z Node, deklarace ze všech v2/*.js a HTML včetně `onclick`), ve smoke ㊚ i v rychlých kontrolách při commitu, 2 útoky. Hned našla
  čtvrtý případ: shrine `buildGrid` volala `_clearSingleSlot` / `_updateSpread3Slots` — mrtvá větev čtečky V2 LAB od `c6eb89c`
  (2026-07-10), odstraněna.
- **2. Záloha DB:** 2026-11-11 až 19 nebyl připojený Google Drive → 9 nocí jen lokální archiv (data v bezpečí, na Disku chyběla kopie;
  doplněna). 2026-11-20 až 22 neběžela vůbec — počítač vypnutý, úloha se dohnala 23. 11. po zapnutí. **Teď:** `zaloha_db.js` při
  odpojeném Disku zkusí spustit Drive pro počítač a počká až 3 min (neověřeno naostro — Disk nešlo odpojit); po kopii dokopíruje
  archivy, které na Disku chybí (ověřeno na dočasných složkách). Záloha závislá na zapnutém počítači zůstává — otázka pro ownera.
- **3. GreynirCorrect** byl 2026-11-23 rozbitý (Smart App Control zablokoval parser reynir 3.10) a týdenní úloha přesto hlásila
  „aktuální“ — v týdnu bez nové verze samotest nepouštěla. Prostředí povýšeno (DECISIONS 2026-11-23 (2)); **teď samotest každý týden**,
  neprojde-li → `greynir_update` ok:false → e-mail z hlídání provozu.
- **4. `ops-watch` nenasazený** po změně `_shared/ops_souhrn.ts` (`ee9b779`, 11-18) → deploy_drift; srovnáno nasazením všech funkcí
  (2026-11-23 (1)). Paměť `nasazeni-delam-sam` platí i pro funkce, které sdílený soubor jen načítají.
- **5. `inactive-accounts` 2026-11-20 neodpověděl** (cron ho spustil, záznam chybí); příčina se nedá zjistit — logy funkcí drží Free
  plán den. Jednorázové, další noc v pořádku.
- **6. Zkouška obnovy** 11-16 „cleanup failed“ a 11-19 první pokus pád v `roles.sql`, druhý za 4 min prošel bez změny kódu — neověřená
  nestabilita, další běh 12-14.
- Affected doc(s): — (kód, kontroly a úlohy; pravidla beze změny).

## 2026-11-23 (4) — Měsíční údržba: postup `RUNAR_UDRZBA.md`, skript `udrzba.py`, připomínka v hlídání provozu
- **Owner:** *„údržbu jsi neudělal pořádně … kontroloval jsi claude.md, memory a další? … vypracuj metodiku, jak to budeme dělat, abychom
  udržovali systém čistý. třeba 1 za měsíc. minule jsme dělali snad 4 kola dlouhých kontrol, teď jsi to odbyl“*; *„čtení neměň … s code
  read děláme na čteních … zapiš, co jsi neudělal“*.
- **Co:** `RUNAR_UDRZBA.md` vlastní postup — oblasti A–J s otázkami (provoz, CLAUDE.md, paměť, docy, kontroly, kód, server, sliby,
  peníze, čtení jen předat), zásady (napřed změněné od minula, `uz_vime` před každou změnou, ke každé vadě proč, neprošlé jmenovitě),
  pořadí a uzavření. `scripts/utils/udrzba.py` dělá automatickou část a kostru zprávy do složky `docs/udrzba/`; `--hotovo` / `--neuplna`
  zapíše do `ops_events`. `BEHY.udrzba` (32 dní) → hlídání provozu připomene e-mailem; neúplná = problém v ranním souhrnu.
- **Čtení:** údržba ho nemění — nálezy jdou CODE-read (BACKLOG bod 15). Vráceno c13c60a (výměna obrazů bez chleba, 581a8dd).
- **Stav 2026-11:** prošel jen provoz (2026-11-23 (3)); co neprošlo, stojí v BACKLOGu „Údržba 2026-11“ a v `ops_events` jako neúplná.
- Affected doc(s): RUNAR_UDRZBA.md (nový), memory/MEMORY.md (rozcestník), RUNAR_BACKLOG.md.

## 2026-11-23 (5) — Údržba 2026-11, kolo B–I: co našla, proč to vzniklo, co to od teď hlídá
- **Owner:** *„údržbu jsi neudělal pořádně … vypracuj metodiku“* → `RUNAR_UDRZBA.md` (2026-11-23 (4)); *„8. ano“*, bez oblasti J (čtení).
  Pět agentů jen četlo (B CLAUDE.md, C paměť, D docy, F appka, G+H+I server, sliby, peníze), každý nález ověřen, pak opraven.
- **Vážné:** (1) zásady soukromí neuváděly runu dne ani odběr upozornění (ukládá se od 15.–18. 11.) a push služby mezi příjemci →
  doplněno EN i IS; **příčina:** nová tabulka vznikla a doc soukromí se nepohnul → nová kontrola `verify_privacy_tabulky.js` (smoke ㊛
  i při commitu): tabulka ze `sql/` musí být v `RUNAR_PRIVACY.md`, nebo mít důvod; našla hned i `inactive_notices` a `reading_locks`.
  (2) Nápověda slibovala „Everything is erased at once“ — kreditní účetnictví, hlášení testerů a odpojené záznamy zůstávají → sladěno
  se zásadami. (3) Placená režie hlasu běžela před zámkem „jednou“: dvojí ťuknutí ji platilo dvakrát a nikam se nepočítala → zámek
  napřed, brzda ho pouští, `model_usage` mode `voice_direction`. (4) Počítadlo čtení na nule nezčervenalo (třída `warn` bez stylu).
  (5) Identita commitu „read“ prošla zeleně (§19.2) → `commit_vlastni.py` lane bez `CODE-` odmítne.
- **Docy a pravidla:** CLAUDE.md (§1 Edit jen nesdílené, §13 buildery, §18.6 server, past stromu, 'someone' u testerů, PRIVILEGED,
  chybějící soubory); paměť (mrtvé odkazy, přebitá pravidla, duplikáty s CLAUDE.md); PRICING (zakládací Norny zdarma od 2026-07-19,
  slunovrat ve stromu jen záměr, zastaralá čísla), SPREADY (Ásgarður, treeVisibleFor, tree_state), projekt-mapa bez kopií pravidel.
- **Kód:** mrtvé funkce (jsAttr, _capPlay, _capReset, openJournalFromPanel) a soubor `site.webmanifest`; esc/uuid na sdílené pomocníky;
  shrine kreslí runy přes `runeSvg` a text bez `--dim`; `.gitignore` `scripts/_patch*.py`; schéma 7 tabulek z editoru do `sql/`.
- **Kontroly:** smoke 112/112, útoky 255/255 na 95 kontrol. Nové stroje: ㊚ nedefinovaná jména (2026-11-23 (3)), ㊛ tabulky v zásadách.
- **Nechané záměrně:** tabulka cen výkladů v PRICING (hlídá `verify_spread_prices.js`, čte ji kalkulačka PAYBACK); „1 free credit“ v
  PRODUKTY (popis fyzického produktu); `runar-project.md` (prázdný záměrně, nese poučení); záměrná zrcadla limitů v edge funkcích.
- **SQL** (owner *„pusť to SQL“*): `sql/2026-11-23_udrzba_db.sql` spuštěno — ověřeno: `purge_ops_data` maže `client_error` po 90 dnech,
  politika nehotového audia `je_admin()`, 0 grantů TRUNCATE/TRIGGER/REFERENCES pro anon a authenticated (SELECT/INSERT/UPDATE beze
  změny), Kolekce dál čte hotové audio (REST 200).
- **Čeká:** refaktory duplicit, přepočet PRICING, měkké smazání → BACKLOG „Údržba 2026-11“.
- Affected doc(s): CLAUDE.md, memory/, RUNAR_PRICING.md, RUNAR_SPREADY.md, RUNAR_PRODUKTY.md, RUNAR_PRIVACY.md, RUNAR_BACKLOG.md,
  docs/projekt-mapa.md, docs/pravidla-duvody.md (všechny v commitech téhož dne).

## 2026-11-23 (6) — Měkké smazání účtu: „Delete Account“ účet zavře, smaže ho až za 30 dní; přihlášení v lhůtě smazání zruší
- **Owner:** 2026-10-11 *„1. souhlas“* k návrhu (2026-10-11 (53): *„účet je 30 dní skrytý, když se uživatel v té době přihlásí, smazání se
  zruší, a teprve potom se data skutečně vymažou“*); stavba 2026-11-23 *„11-13 udělej“* (BACKLOG „Údržba 2026-11“).
- **Co:** tabulka `deletion_requests` (id + čas žádosti; `sql/2026-11-23_mekke_smazani.sql`). `delete-account` zapíše žádost a odhlásí
  účet na všech zařízeních. Noční `inactive-accounts` žádost zruší, když se člověk po ní přihlásil, a po 30 dnech účet smaže přes
  `_shared/smaz_ucet.ts` (jediná cesta smazání; kredity ani předplatné nehlídá — o smazání požádal sám). Appka po novém přihlášení
  zruší vlastní žádost hned a řekne to (`dam_cancelled`). Pravidlo `rozhodniZadost` v `_shared/necinne_ucty.ts` (smoke: 6 případů + 2 podvrhy).
- **Texty (EN i IS, IS Greynir + korpus):** potvrzovací dialog, zásady soukromí (oddíl 7), nápověda a FAQ — „za 30 dní, přihlášení to ruší“.
- **Mimo:** e-mail při žádosti ani volba „smazat hned“ (nebyly v zadání); ruční obnova ze zálohy dál platí, jen po skutečném smazání.
- Affected doc(s): RUNAR_PRIVACY.md (retence, obnova), RUNAR_BACKLOG.md.

## 2026-11-24 (1) — Kostra čtení jako data, rejstřík pokusů s čísly; volání modelu jen s číslem pokusu

- **Rozhodl:** owner 2026-11-23 *„jakmile sáhneš na kostru, tak to musíš zjistit, ať tam nezapisuješ znovu“* · *„zkouška by měla mít jméno
  nebo verzi či číslo pro lepší orientaci a s lepší možností zachovat nebo vyřadit“* · 2026-11-24 *„5. ok udělej · 7. ano“* (k návrhu: hlídat kusy
  zadání proti kódu, mapa příčin z rozhodnutí, povinné číslo pokusu) · *„v kostře bych chtěl také vidět, kdy která část vznikla“*. **Provedl:** CODE-read.
- **Co:** `docs/kostra/kostra.json` (jádro J, části K1–K6 s prací, pravidly se zdrojem a datem, měřítky, variantami, vadami s příčinou; vstupy V;
  závislosti Z; otevřené R; odkud se berou významy run) a `docs/kostra/pokusy.json` (P01–P18: stav, datum, části, verze promptu, výsledek, ownerovo slovo).
  Přehled `docs/kostra/KOSTRA.md` se generuje. `scripts/verify_kostra.js` (rychlé kontroly při commitu, útoky v `protipriklady.py`):
  každý kus produkčního zadání má v kostře místo a datum vzniku z gitu · pokus na starší verzi promptu se hlásí, jen když se od té doby změnily
  kusy, kterých se týká (owner 2026-11-24: *„občas se jen něco doplní a to nemá žádný vliv na to, co zrovna testujeme“*) · `--hledej` najde
  opakovaný nápad. Hlídač API (`hooks/claude/runar-api-guard.py`) navíc chce `RUNAR_POKUS=<Pxx>` z rejstříku, mimo čtení `"mimo: <proč>"`.
- **Ověřeno:** útoky `--test` 14/14 · `protipriklady.py verify_kostra.js` 2/2 · `verify_hooky_claude.py` 16 případů (nové: bez čísla a s neznámým
  číslem zastaví) · kontrola hned našla kus `NO-FILLER` (islandské zadání), který v kostře chyběl.
- **Platí pro všechny session:** volání modelu bez čísla pokusu hlídač nepustí; CODE-tune a CODE-web dostanou zprávu.
- Affected doc(s): CLAUDE.md §30 (řádek „Pokus přes API“).

## 2026-11-26 (1) — Paměť a pravidla: karta session, pravidla podle činnosti, záznam běhů strojem, kniha selhání, úklid nositelů

- **Rozhodl:** owner 2026-11-25 *„velká chyba… já to mám zapsané, ale pak mi to nic neřekne, tak to ignoruješ. pořád dokola… mas v tom velky
  bordel, takže než začneme něco dělat dál, tak pořádný hluboký audit“* · *„14. ano 15. ano, napřed mi to ukaž“* · *„18. ano 19. ano 20. ano jde to
  ještě lépe? tak to udělej“*. **Provedl:** CODE-read.
- **Audit (měřeno, `docs/audit/2026-11-25-pamet-a-pravidla/`):** 116 ownerových stížností „máš to zapsané“ z přepisů: zapsáno, ale ve chvíli práce
  neukázáno 52 · nezapsáno 24 · ukázáno a přejito 14 · utopeno 10 · nejasné 16; opakovalo se 48 ze 72 (do 10-20). Pojistky vznikaly po složkách,
  každý nový lab chybu zopakoval. Text pravidel v kontextu chování neměnil (DECISIONS 2026-08-17), měnil ho stroj, který práci zastaví.
  SessionStart dával 16–23 tis. znaků, Claude Code pouští 10 000 a zbytek ukáže jen jako náhled 2 000 (code.claude.com/docs/en/hooks.md);
  42 % byla červnová práce stromu (`rozdelane()` řadilo nedatované snapshoty nad datované). 81 z 91 pamětí se dostalo do kontextu, jen když
  je session sama otevřela; u žádné doklad, že něco zachytila.
- **Co (stavba, commity de1aaa7 … 9ee24b7 a další ze dne):**
  1. **Karta session** (`hooks/claude/runar-context.py`): pod 8 500 znaků, lane z přepisu (`~/.claude/runar-lane/`), ownerovy poslední zprávy
     a moje otevřené otázky, úkoly a commity lane; PreCompact (`compact-backup.py`) dává shrnutí pokyn, co zachovat.
  2. **Pravidla podle činnosti** (`pravidla_mapa.json` klíč `obsah`, oblast „text pro model“): zápis do kteréhokoli labu, kostry nebo skriptu ve
     scratchpadu, který skládá prompt nebo volá model, ukáže RUNAR_DESIGN „Slova, která dáváme modelu“; smoke hlídá, že na ně dosáhne i nový lab.
  3. **Pokusy:** hlídač API zapíše každý puštěný běh do `docs/kostra/behy/`, nepustí víc pokusů jedním příkazem, pokus se zdrojem „neověřeno“
     (`kostra.json` `zdroje_stav`) jen s `RUNAR_ZDROJ_OK`, slova se známým účinkem (`docs/kostra/slova.json`) ukáže před voláním
     (`RUNAR_SLOVA_OK`). Minulé běhy zpětně: `docs/kostra/behy-zpetne.json` (85 běhů 10-07 až 11-24).
  4. **Kostra** (`KOSTRA.md`) ve třech oddílech: A platí · B rozpracované · C starší verze a poučení.
  5. **Kniha selhání** (`hooks/claude/runar-stiznost.py`, zapojeno v `~/.claude/settings.json`): stížnost ownera se zapíše sama do
     `docs/audit/selhani/`, session ji zařadí (třída jako v auditu, co tomu zabrání), jinak ji Stop hook nepustí.
  6. **Úklid nositelů** podle `nositele.json` (owner „19. ano“, 220ed63 + 122c2e1): paměti 91 → 55; „Slova“ body 11–13; paměti k místu práce v mapě pravidel; doklady do `docs/pravidla-duvody.md`.
- **Pravidlo pro další mechanismy:** nový nosič musí něco nahradit, ne přidat; účinnost se měří knihou selhání (stejná třída se nesmí vracet).
- **Ověřeno:** `verify_hooky_claude.py` 28 případů + samotest · `pravidla_pri_dotyku.py --test` 62 · `verify_kostra.js --test` 17 ·
  protipříklady 263/96 · karta na skutečném přepisu (300 MB) 6 880 znaků, 1,6 s, lane CODE-read poznána.
- **Platí pro všechny session:** karta, pravidla podle činnosti, hlídač API a kniha selhání běží v každé session (CODE-tune, tree, web).
- Affected doc(s): CLAUDE.md §30 (v tomtéž commitu). Docy úklidu (index paměti, working-style, „Slova“, důvody pravidel) změnil už
  220ed63 o den dřív, v rámci téhož auditu.

## 2026-11-26 (2) — CLAUDE.md nejvýš 200 řádků: mapa souborů do projekt-mapy, sloučená § jen v indexu, stav systémů jen jako pasti

- **Rozhodl:** owner 2026-11-25 *„20. ano jde to ještě lépe? tak to udělej“* (k návrhu zkrátit CLAUDE.md pod 200 řádků). **Provedl:** CODE-read (2dd93aa).
- **Proč:** oficiální doporučení Claude Code (code.claude.com/docs/en/memory.md): CLAUDE.md pod 200 řádků — delší se méně dodržuje a import
  velikost nesnižuje. CLAUDE.md měl 337 řádků; audit 2026-11-25 ukázal, že text pravidel v kontextu sám chování nemění (DECISIONS 2026-11-26 (1)).
- **Co:** 337 → 189 řádků. Tabulka souborů a load order → `docs/projekt-mapa.md` (smoke ㊉ ji hlídá tam; hook ji ukáže při úpravě JS ve v2).
  Sloučená § (§3 §8 §9 §15 §22 §26 §27) bez vlastních nadpisů — žijí jen v řádku „Sloučené:“ (kontrola nosičů to ověřuje). Tier, čtení,
  spready a strom → sekce „Pasti systémů“ (jen příkazy a pasti; popis stavu v projekt-mapě). Paralelní session zhuštěny na 20 řádků,
  pravidla beze změny. Strop `verify_doc_length.js`: CLAUDE.md nejvýš 200 řádků (dřív z řádkového limitu vyňatý).
- **Platí pro všechny session:** nové pravidlo do CLAUDE.md jen za něco, co z něj odejde, nebo na místo práce (mapa pravidel, hook).
- Affected doc(s): žádný další — projekt-mapa a kontroly změnil tentýž úkol v 2dd93aa.

## 2026-11-26 (3) — Změny systému se ostatním session oznamují samy (hook při každé zprávě ownera)

- **Rozhodl:** owner 2026-11-26 *„ostatní session o tom vždy také musí vědět, pokud dochází k těmto úpravám“*. **Provedl:** CODE-read.
- **Proč:** session běží souběžně nad jedním stromem; o změně pravidel, hooků nebo paměti se jiná session dozvěděla jen při startu
  nebo compactu (karta ukazuje nadpisy DECISIONS). Zpráva přes SendMessage visí na paměti autora a na tom, jestli příjemce běží
  (2026-11-25 Runar-tune nedosažitelná) — to je přesně „pravidlo na paměti session“ (§30).
- **Co:** `hooks/claude/runar-oznameni.py` (UserPromptSubmit, zapojeno v `~/.claude/settings.json`): při každé zprávě ownera porovná HEAD
  s tím, co session už viděla (`~/.claude/runar-lane/<session>.videno`; bez něj čas startu session), a vypíše commity cizích lane do
  systémových cest (CLAUDE.md, hooks, memory, DECISIONS, mapa pravidel, commit_vlastni, slova a kostra.json, projekt-mapa) + nové nadpisy
  DECISIONS. Zdroj je `git log`, žádný zvláštní seznam oznámení (§20). Vlastní lane se vynechá. Cowork hooky nemá → krok v protokolu MEMORY.md.
- **Nález při stavbě:** zkrácení CLAUDE.md (2dd93aa) vzniklo nad starším základem a tiše vrátilo 220ed63 (6 odkazů na zrušené paměti,
  „postup v cizí aplikaci“ v §23) a řádky §30 z 5ba675e. Vráceno; `verify_doc_links.js` nově kontroluje i `[[paměť]]` (mimo DECISIONS).
- **Ověřeno:** `verify_hooky_claude.py` 31 případů (cizí změna se ukáže · podruhé mlčí · vlastní lane mlčí) + útoky v protipříkladech.
- **Platí pro všechny session** (CODE-tune, tree, web; Cowork přes protokol MEMORY.md).
- Affected doc(s): CLAUDE.md §30, memory/MEMORY.md (Session Start Protocol).

## 2026-11-26 (4) — Rúnar V4: nový lab výkladu (sféry runy, pevná kotva, emoce, dveře Asku); V3 zůstává k ledu

- **Rozhodl:** owner 2026-11-26: *„dostaneš projekt, na kterém pracujeme s Gemini. Úplně nový pohled na výklad od Rúnara. S V3 toho nebude
  mít možná až tak společného. Tak pokud usoudíš, budeš jiná vyšší verze“* · *„ano, ulož a začni“* · lane: *„může spadat pod read, ale jeho
  úkol bude pracovat na Rúnar V4“* (předal CODE-read).
- **Proč V4, ne V3:** V3 přestavovala prompt, ale model psal celé čtení pokaždé znovu; návrh Gemini mění, KDO text píše — pevný obraz pro
  runu a sféru, model jen zasahuje (věty 1 a 3 podle emoce). Je to jiný princip, ne další verze téhož promptu.
- **Co:** složka `docs/eval/2026-11-26-v4-sfery/` (zdroj od ownera doslova jako PDF + text, README = vstupní bod, krok 1 inventura aspektů
  `RUNE_IMAGES` × sféry). Produkce beze změny. V3 se nemaže a nepřebírá.
- **Owner k rizikům (2026-11-26):** opakování a pevné 4 věty → *„budeme zkoušet to udělat pestřejší“*; islandština → *„musí se to testovat“*;
  spready → *„zkusit na single; ze spreadu jsme se bavili o Nornách“*; vstup → *„budou to emoce“* (= P10).
- ⚠️ **VAROVÁNÍ, otevřené:** čtení bez „you“ jde proti registru `direct` a mostu k člověku; puštění AREA a SEEKING ruší most
  (RUNAR_DESIGN „Stavba Single čtení“, 2026-09-20). Rozhodne owner, než se napíše prompt V4.
- Affected doc(s): žádný další — vstupní bod je README složky.

## 2026-11-26 (5) — Session Rúnar V4 pod lane read; commit_vlastni drží záznam per session, ne per lane

- **Rozhodl:** owner 2026-11-26 *„může spadat pod read, ale jeho úkol bude pracovat na Rúnar V4“*. **Provedl:** CODE-read.
- **Co:** V4 commituje jako `CODE-read` (prefix `[read]`, předmět zmíní V4); lab žije v `docs/eval/2026-11-26-v4-sfery/` (DECISIONS (4)).
- **Nález:** dvě session pod jednou lane sdílely záznam `commit_vlastni` (`.git/runar-vlastni/CODE-read/`) → commit jedné vzal zápisy
  druhé (cef2446 nese i práci V4). Oprava: záznam je `.git/runar-vlastni/<lane>/<session>` podle `CLAUDE_CODE_SESSION_ID` (bez něj jen lane).
  Samotest `commit_vlastni.py --test` (nově případ „dvě session v jedné lane“) do té doby nepouštělo nic → smoke ㊜.
- **Platí pro všechny session:** víc session v jedné lane už se v commit_vlastni nepletou; pathspec commit dál úzce (CLAUDE.md „Git“).
- Affected doc(s): žádný — CLAUDE.md lanes beze změny (V4 je lane read), postup commit_vlastni v jeho hlavičce.

## 2026-11-26 (6) — Režimy obrazu V4: Land a Craft, Current zatím ne; obsah runy dne se řeší v labu V4

- **Rozhodl:** owner 2026-11-26 (přes CODE-tune): *„vidím to tak, že Land a Craft by pro nás měly být směry, kudy se vydat“* · *„předej to pdf
  Code V4, ať ho má, když s ním má stejně pracovat. Zatím ti sem budu vkládat, co řešíme kolem denní runy s Gemini. Budeš to předávat Code V4“*.
- **Co:** varianty obrazu = sféra × režim; **Land** = islandská příroda, **Craft** = práce rukou a tradiční materiál (výheň, dřevo, vlna, nůž,
  loď, provaz — Gemini Craft předefinoval proti PDF, kde byl ocel a beton). **Current** (město, technologie) zatím ne. Obsah runy dne
  (sféry, varianty) navrhuje a kontroluje lab V4 (`docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md`), CODE-tune ho nasadí do knihovny
  (`runa_dne_knihovna.mjs`, DECISIONS 2026-11-17 (1) platí dál).
- **Neodsouhlaseno:** sféry V4 jako jediný zdroj významů runy dne — řekl Gemini, owner vlastním slovem ne.
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/` (README, kostra-v4 4V7 a 4R7, runa-dne.md) — v témže commitu.

## 2026-11-26 (7) — Věta runy dne nese obraz i význam v jedné kratší větě (ne čistý obraz)

- **Rozhodl:** owner 2026-11-26 (přes CODE-tune, odpověď na otázku 13): *„obraz i význam v jedné větě“*.
- **Proč:** věta runy dne stojí sama, nic pod ní význam nevysvětlí; owner u Sowilo (hlášení af3970a4, 2026-11-24): *„obraz je v pohodě, ale čtení
  je takové, že se hůř chápe, co má znázorňovat“*. Vzor ownera d1dce7ef (2026-11-21) je kratší věta s významem; BACKLOG čtení bod 18.
- **Co:** návrhy Gemini pro Kenaz Land (čistý obraz, 19–20 slov) v té podobě neprojdou; přepisují se na obraz + význam, kratší.
  Lab: `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md`. Otevřené: kdo věty píše a kontroluje (V4, nebo CODE-tune).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md` — v témže commitu.

## 2026-11-26 (8) — Věty runy dne píše a kontroluje CODE-tune; lab V4 drží kostru V4

- **Rozhodl:** owner 2026-11-26, odpověď na otázku CODE-tune 5 („mám věty runy dne dotáhnout já, nebo V4?“): *„no já chci mít hlavně hotovou
  srozumitelnou kostru V4. Test čtení se tam počítá, ale žádný chaos ve V4.“*
- **Co:** mění dělbu z (6) a uzavírá otevřenou otázku z (7). Věty runy dne (návrhy, zkouška překryvu s jinými runami, IS od základu, fakta)
  dělá CODE-tune ve svém labu runy dne (`docs/eval/2026-11-14-runa-dne/`) a nasadí je do `runa_dne_knihovna.mjs`. Rozhovor ownera s Gemini
  o runě dne už se do V4 nepřeposílá. Lab V4 dělá kostru a test čtení; z runy dne dostane jen to, co se kostry týká (sféry runy, které
  owner určí, a rozhodnutí o podobě věty). Platí dál: Land + Craft, Current zatím ne (6); obraz i význam v jedné kratší větě (7).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md` — upraví lab V4 (předáno zprávou; jeho doména, aktivně v něm pracuje).

## 2026-11-26 (9) — Runa dne celá v labu V4; (8) neplatí

- **Rozhodl:** owner 2026-11-26, chvíli po (8): *„sorry. změna. bude to řešit V4. všechno.“*
- **Co:** ruší (8), platí dělba z (6). Obsah runy dne (věty, překryv s jinými runami, IS od základu, fakta) navrhuje a kontroluje lab V4
  (`docs/eval/2026-11-26-v4-sfery/podklady/runa-dne.md`); rozhovor ownera s Gemini o runě dne přeposílá CODE-tune do V4; CODE-tune hotové věty
  nasadí do `runa_dne_knihovna.mjs`. Ukázku Kenaz podle (7) a poznámku k *kaun* (neověřeno) dostal lab V4 zprávou.
- Affected doc(s): žádný další — runa-dne.md v labu V4 podle (8) neměl být měněn; byl-li, vrátí ho V4 (předáno zprávou).

## 2026-11-26 (10) — V4: runa dne začíná třetí osobou; Kenaz bez sféry vředu / horečky; sféry v Kolekci až podle ukázky

- **Rozhodl:** owner 2026-11-26 k otázkám labu V4: *„1. ano, začneme 3. osobou. 2. koukneme na to, jak to bude vypadat. 3. vředu nebo horečky —
  obojí mi zní divně. Máš to správně.“*
- **Co:** (1) věty runy dne V4 se píšou ve třetí osobě (start; varianty s „you/today“ zatím ne); (2) Kolekce run jako hlubší vrstva se sférami —
  napřed ukázka, pak rozhodnutí; (3) Kenaz nedostane sféru *kaun* (vřed, horečka; návrh Gemini Fever & Exposure) — o sféře rozhoduje owner,
  ne historický zdroj (paměť `vyznamy-run-historie-jen-zdroj`).
- Affected doc(s): `docs/eval/2026-11-26-v4-sfery/kostra-v4.md`, `runa-dne.md` — v témže commitu.

## 2026-11-28 (1) — Záměna s jinou runou není vada; soudce měří, jestli text nese význam téhle runy

- **Rozhodl:** owner 2026-11-28 (k rozboru v2 × V4, bod 14): *„to, jestli jde poznat runa, není tak důležité … člověk ví, o jakou runu
  jde, nehádá na základě čtení, pro jakou runu to může být. Je potřeba k tomu přihlédnout, co má soudce doopravdy dělat … ta runa vyjadřuje
  svým významem něco, co se může dotýkat i jiné runy. Rád bych měl tohle už rozsouzené.“* Navazuje na owner 2026-11-27 k názvům sfér
  (*„pokud si některé sféry jiných run budou podobné, to je v pořádku“*).
- **Co:** (1) Že čtení, obraz nebo sféra může sedět i na jinou runu, **není vada** — ve v2 ani ve V4. (2) Měřítko vady je, jestli text
  **nese význam téhle runy** podle ownerova popisu a není prázdný; soudce runu **zná** a dostane její popis. (3) Slepé poznávání runy
  (v2 M3, V4 4M1, test záměny 2026-11-27) se jako měřítko vady nepoužívá; smí zůstat jako údaj. (4) Platí dál: dvě sféry **téže** runy
  se mají lišit (4M3) — jde o pestrost, ne o záměnu.
- **Proč:** slepý soudce dělal úkol, který čtenář nikdy nedělá (hádat runu z textu). Trestal tím oprávněný překryv run a tlačil k přehnaným
  rozdílům. Vadu, kterou měl chytat — text bez obsahu runy (EVAL_LOG 2026-09-09: 17 % čtení neslo význam) — změří přímo soudce, který
  runu zná, a stroj „nese prostý význam“. Test záměny přišel do labu z podkladů Gemini a GPT (2026-11-23, 2026-11-26), ne od ownera.
- Affected doc(s): `docs/kostra/KOSTRA.md` (M3, K2; generuje se z dat kostry), `docs/eval/2026-11-26-v4-sfery/kostra-v4.md` (4.2, 4M1, 4M3),
  `test-zameny/README.md`, `v2-v4-rozbor.md`, `pokracovani-obrazu.md`, `README.md` — v témže commitu.

## 2026-11-28 (2) — Stop hook: „neověřeno“ o kódu nebo datech projde jen s důvodem, proč ověřit nejde

- **Rozhodl:** owner 2026-11-28: *„asi se to nauč, že to máš napřed ověřit, když můžeš, ale tohle se děje opakovaně“* · *„pokud to nemáš
  vynucené, nic tě nedonutí to číst“* (k zápisu do paměti, že co jde ověřit, ověřím sám).
- **Co:** kontrola zprávy ownerovi (`hooks/claude/runar-zprava-check.py`) dostala pravidlo 7: věta s *neověřeno / nevím, jestli /
  nekontroloval*, která mluví o kódu, souboru nebo datech, zastaví konec tahu, dokud v ní není důvod, proč ověřit nejde (nemám přístup,
  až po nasazení, chování modelu, rozhodne owner …). Pravidlo 4 už „neověřeno“ nenabízí jako únik. Test: `scripts/verify_hooky_claude.py`
  (doslova věta, kterou owner vrátil), útok: `scripts/protipriklady.py`.
- **Proč:** pravidlo stálo jen v paměti (`ask-owner-for-checks-you-cannot-run`) a porušilo se opakovaně; podle CLAUDE.md §30 ho dělá stroj.
  Hranice: stroj chytí jen to, co session sama nazve neověřeným; sebejisté nepravdivé tvrzení nechytí.
- Affected doc(s): `CLAUDE.md` §30 (řádek „Zpráva ownerovi“), `memory/ask-owner-for-checks-you-cannot-run.md` — v témže commitu.

## 2026-11-28 (3) — Nasazeno: claude-proxy v112 (jen komentáře v balíku promptu)

- **Proč:** `udrzba.py` (kontrola `nasazene_vs_repo.py`) hlásil ROZDÍL v `_shared/prompt_skladani.mjs`: commit 3055197 (2026-11-26, komentáře
  s odkazem na smazanou paměť) přegeneroval balík, ale nenasadil se. Rozdíl proti v111 = dva komentáře, chování ani prompt beze změny.
- **Provedl:** CODE-tune, `supabase functions deploy claude-proxy` → v112; `nasazene_vs_repo.py claude-proxy` = HEAD.
- Affected doc(s): žádný.

## 2026-11-28 (4) — Pre-push: posun větve nebo serveru během smoke už nevede k druhému kolu; hook pošle otestovaný commit sám

- **Proč:** owner 2026-11-28 „zjisti, proč commit a push trvají neskutečně dlouho“, k rozboru CODE-tune „8. ano“. Když během ~2 min
  smoke jiná session commitla do sdílené větve main nebo pushla, brána push zastavila („pusť push znovu“) a druhý push pustil celý smoke
  znovu — navíc nad cizím commitem, který s pushem nesouvisí. CODE-tune toho dne: 2 ze 4 pushů dvě kola; V4 čekal minuty.
- **Co:** `hooks/pre-push.py` při posunu pošle na server přesně otestovaný commit (`git push <remote> <sha>:<větev>`, sha místo jména,
  takže HTTPS nepodstrčí novější commit); vnořený push projde bránou a smoke přeskočí (commit je zapsaný jako prošlý). Hlášení
  „✅ HOTOVO … Push NEOPAKUJ“ a seznam commitů, které přibyly — odejdou pushem toho, kdo je udělal. Druhé kolo zůstává jen u
  non-fast-forward (server má práci, kterou lokálně nemáš). Při pádu smoke hook vypíše commity v pushi s autory (cizí vada se pozná hned).
- **Ověřeno:** `scripts/utils/test_prepush.py` (zkušební repo, 6 případů) 6/6; stará verze hooku v témže testu 3/6. Přenos lokální,
  ne HTTPS.
- **Zbývá:** vadný commit jiné lane ve sdílené větvi dál zastaví push všem, kdo commitnou nad ním (lineární historie) — hook teď jen řekne čí.
- Affected doc(s): žádný — popis brány je v hlavičce `hooks/pre-push.py`.

## 2026-11-28 (5) — Dokumenty: jedno hledání na všechno (i ownerova slova), jedno místo pro každý druh, hlídá stroj

- **Rozhodl:** owner 2026-11-28: *„samotné prohledávání dokumentů a jejich ukládání. Všechna data, která ti píšu, nebo GPT a Gemini. Všechno,
  aby bylo sladěné tak, že se v tom vyznáte … projít a smazat, co už není potřeba, archivovat“* · *„najdi nejlepší řešení, jak to udělat! Já to
  hledat nebudu. Vy to hledáte na můj dotaz. Pokud je něco někde schované, dlouhé, že to celé ani nečtete, tak na to vytvoř systém. Všeho bude
  jen přibývat. Vy si nic nepamatujete.“* — podobu vybral CODE-tune (owner: „nevím, co je nejlepší“).
- **Proč takhle:** (1) ownerova slova šla najít jen nástrojem, který čte ~3 700 přepisů (34 s) — nikdo ho nepouštěl; `uz_vime` (hooky ho
  vynucují) neviděl laby, zdroje ani inbox. (2) Texty GPT/Gemini/Coworku neměly místo (inbox, konzultace, „Claude outputs“ mimo git). (3) 49 z 94
  labů bez README, inbox 59 souborů (nejstarší 104 dní), výjimka „není živý doc“ opsaná v pěti kontrolách. (4) Repo je VEŘEJNÉ → soukromé zvlášť.
- **Co:**
  - **Hledání:** `uz_vime.js` = jedno hledání na všechno: kánon, DECISIONS, BACKLOG, paměť, laby, zdroje (i konzultace, inbox, soukrome/,
    „Claude outputs/“), archiv, hlášení v DB a **tvoje slova** — rejstřík `scripts/utils/rejstrik_ownera.js` (`~/runar-eval/rejstrik/`, mimo repo;
    4 535 zpráv, první stavba 7 s, pak se dočítá jen nové, hledání ~1 s; obsahuje i vše, co owner vložil). Řazení: víc různých pojmů napřed.
  - **Klasifikace přepisů** v jedné funkci (`najdi_v_konverzacich.js` `zpravaZRadku`): hlášení session a agentů, souhrny po compactu, skilly,
    naplánované úlohy a zadání subagentů se dřív počítaly za ownera (444 zpráv z 4 979).
  - **Místa:** `docs/zdroje/` (doslovné vstupy, hlavička Zdroj/Datum/Využito) · `konzultace/` labu · `soukrome/` (gitignore) · `docs/nahledy/` ·
    lab = README s Otázka a Výsledek/Stav. Výjimka z kontrol živých docs v jednom seznamu `scripts/utils/mimo_doc_kontrol.json`.
  - **Úklid (nic smazáno):** inbox → 35 náhledů do `docs/nahledy/`, 11 vstupů do `docs/zdroje/`, 12 sond do `docs/eval/2026-08-09-sondy-uhly/`;
    odkazy přepsány ve 43 souborech. V inboxu zůstalo jen `rune-cards/` (karty run ke stažení s generátorem —
    udržuje CODE-web, odkazuje na ně i `dverg-tarot/`, kam Rúnarovy session nesahají; zůstávají podle DECISIONS 2026-10-21). 49 labům README vygenerované z gitu a kánonu (označené jako vygenerované). „Claude outputs/“ (Cowork: konkurence, handoffy)
    zůstává, kde je — jen do `.gitignore` (obchodní, repo je veřejné) a do hledání.
  - **Hlídá:** `scripts/verify_ulozeni.js` (smoke ㊝, útoky v `protipriklady.py`): nový zdroj bez hlavičky, nový lab bez README, soukromá
    složka mimo `.gitignore`, nový soubor v inboxu → FAIL; k tomu samotest rejstříku.
- **Mimo:** `~/runar-eval` (6,5 GB) jsou data (čtení, hlasy, zálohy), ne dokumenty — zůstává; nic se odtud nemaže.
- **Nasazeno:** claude-proxy v113 — balík `_shared/prompt_skladani.mjs` se změnil jen ve dvou komentářích (cesta `docs/inbox/` → `docs/zdroje/`,
  `docs/nahledy/`); `nasazene_vs_repo.py claude-proxy` = HEAD. Hook pravidla_pri_dotyku bez dvou planých poplachů (kotva, dočasná kopie) — 5f66135.
- Affected doc(s): memory/working-style.md · memory/protokol-externi-dokumenty.md · memory/MEMORY.md · docs/zdroje/README.md · docs/nahledy/README.md.

