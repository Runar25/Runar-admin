# docs/zdroje/ — doslovné vstupy zvenku

**Vlastní jen:** texty, které přišly od někoho jiného než od session, která je zpracovává — odpovědi GPT a Gemini, podklady a handoffy
Coworku, ownerovy vložené dokumenty, výpisy z webu. **Doslova**, beze změn. Nejsou pravda: rozhodnutí z nich bydlí v kánonu
(`RUNAR_DECISIONS.md`, `RUNAR_*.md`), zdroj je jen doklad, odkud přišlo. Mimo kontroly živých docs (`scripts/utils/mimo_doc_kontrol.json`).

**Kam co (jedno místo, owner 2026-11-28):**
- vstup patří k jednomu labu → `docs/eval/<lab>/konzultace/`; jinak sem;
- nesmí ven (repo je VEŘEJNÉ — obchod, konkurence, osobní údaje) → `soukrome/` v kořeni repa (v `.gitignore`); Cowork má svou
  `Claude outputs/` (taky v `.gitignore`);
- náhled k rozhodnutí (HTML) → `docs/nahledy/`.

**Jméno a hlavička** (soubor od 2026-11-28 bez nich zastaví smoke, `scripts/verify_ulozeni.js`):
`RRRR-MM-DD-<od>-<tema>.md` (od = gpt · gemini · cowork · owner · web) a na prvních řádcích:

```
# <o čem to je>
Zdroj: Gemini (vložil owner do CODE-tune)
Datum: 2026-11-28
Využito: RUNAR_DECISIONS.md 2026-11-28 (N) | zatím nic
```

**Najít:** `node scripts/utils/uz_vime.js <pojmy>` (vrstva „zdroje“). Co owner vložil do chatu, je navíc v jeho slovech v přepisech
(vrstva „tvoje slova“) — i když to nikdo neuložil. Uložit sem se to má, když se z toho rozhoduje nebo se na to bude odkazovat.

Do 2026-11-28 tu nebylo nic; soubory s dřívějším datem přišly z `docs/inbox/` (úklid) a hlavičku nemají.
