// runa_dne_cast.mjs — oddělí popis runy od zbytku textu runy dne (CODE-v4 2026-12-31).
// Proč (owner 2026-12-31, H351): z denní runy má pryč první část, kde je popis runy; popis je ale dobrý, má se schovat a použít jinde.
// Knihovna má popis ve vlastním poli `popis` a člověk dostane jen `text`. Tahle funkce je pro texty, které přijdou v celku:
// model píše, když člověk viděl všechny varianty (claude-proxy), a skript knihovny (scripts/runa_dne_knihovna.js).
// Vrací { popis, text }. Když se popis bezpečně oddělit nedá, vrátí text celý a popis prázdný: lepší text s popisem než useknutý.
const OSLOVENI = /(^|[^\p{L}])(you|your|þú|þig|þér|þín|þinn|þitt|þíns|þínum|þinni|þína|kannski|ef til vill)(?![\p{L}])/iu;

export function rozdelRunuDne(cely) {
  const t = String(cely || "").trim();
  const odst = t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  if (odst.length >= 3) return { popis: odst[0], text: odst.slice(1).join("\n\n") };
  // Méně odstavců: popis končí před první větou, která mluví k člověku.
  const vety = odst.flatMap((p, i) => (p.match(/[^.!?]+[.!?]+["“”»]?|[^.!?]+$/g) || []).map((v) => ({ v: v.trim(), i }))).filter((x) => x.v);
  const od = vety.findIndex((x) => OSLOVENI.test(x.v));
  if (od < 1) return { popis: "", text: t };
  const spoj = (a) => a.reduce((s, x, i) => s + (i ? (x.i === a[i - 1].i ? " " : "\n\n") : "") + x.v, "");
  return { popis: spoj(vety.slice(0, od)), text: spoj(vety.slice(od)) };
}
