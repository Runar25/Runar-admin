// supabase/functions/_shared/voice_casy.ts
// Časy hlasu: kdy hlas začíná číst které slovo čtení (2026-12-19, owner „ano, zapni ukládání časů“; lab docs/eval/2026-12-19-casy-hlasu/).
// Do té doby appka u výkladu (varianta D, runar-reading.js _vtZacatky) ODHADOVALA, kde hlas je, z délky textu — měřeno o 0,4–1,0 s napřed.
// ElevenLabs /with-timestamps vrací ke zvuku čas každého ZNAKU vstupu (úvodní značka + pauzy „ … “ + značky režie + čtení), za stejnou cenu
// jako /stream (hlavička character-cost, lab). Sem patří jen převod: znaky vstupu hlasu → začátek každého slova ČTENÍ.
// Čistý modul bez Deno importů — scripts/verify_casy_hlasu.js ho načte přímo v Node a protlačí skutečnou odpovědí ElevenLabs.

export type Zarovnani = {
  characters?: string[];
  character_start_times_seconds?: number[];
};

// Slova se porovnávají bez interpunkce a bez „…“ (pauzy je přidávají, režie dává značky i těsně k interpunkci, overZnacky
// v voice_direction.ts hlídá jen slova a pořadí) — klíč slova = písmena a číslice, malými.
function klic(w: string): string {
  return String(w ?? "").replace(/[\p{P}\p{S}]/gu, "").toLowerCase();
}

// Začátek každého slova čtení v sekundách (na setiny), slovo = úsek mezi mezerami v `text` (týž text, jaký appka čte z obrazovky,
// normalizovaný). Slovo bez písmen (samotná pomlčka, „…“) dostane čas dalšího slova. Nesedí-li slova hlasu na slova čtení (jiný počet,
// jiné slovo), vrátí null: appka pak odhaduje jako dřív — radši odhad než zlato u špatné runy (CLAUDE.md §19.2).
export function casySlov(text: string, z: Zarovnani | null | undefined): number[] | null {
  const ch = z?.characters, st = z?.character_start_times_seconds;
  if (!Array.isArray(ch) || !Array.isArray(st) || !ch.length || ch.length !== st.length) return null;

  // slova vstupu hlasu s časem prvního znaku; obsah [ … ] (značky) se přeskočí a slovo ukončí
  const hlas: { k: string; t: number }[] = [];
  let cur = "", t0 = 0, vZnacce = false;
  const zavri = () => { const k = klic(cur); if (k) hlas.push({ k, t: t0 }); cur = ""; };
  for (let i = 0; i < ch.length; i++) {
    const c = String(ch[i] ?? "");
    if (vZnacce) { if (c === "]") vZnacce = false; continue; }
    if (c === "[") { zavri(); vZnacce = true; continue; }
    if (!c.trim()) { zavri(); continue; }
    if (!cur) t0 = Number(st[i]);
    cur += c;
  }
  zavri();

  const slova = String(text ?? "").split(/\s+/).filter(Boolean);
  const out: (number | null)[] = [];
  let h = 0;
  for (const w of slova) {
    const k = klic(w);
    if (!k) { out.push(null); continue; }
    if (h >= hlas.length || hlas[h].k !== k || !isFinite(hlas[h].t)) return null;
    out.push(Math.round(hlas[h].t * 100) / 100);
    h++;
  }
  if (h !== hlas.length) return null;   // hlas řekl víc slov, než má čtení
  // slovo bez písmen → čas dalšího slova (na konci čtení předchozího)
  let dalsi: number | null = null;
  for (let i = out.length - 1; i >= 0; i--) { if (out[i] === null) out[i] = dalsi; else dalsi = out[i]; }
  let pred: number | null = null;
  for (let i = 0; i < out.length; i++) { if (out[i] === null) out[i] = pred; else pred = out[i]; }
  if (out.some((x) => x === null)) return null;
  return out as number[];
}

// base64 → bajty (odpověď /with-timestamps nese zvuk jako audio_base64; úložiště chce bajty)
export function bajtyZBase64(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
