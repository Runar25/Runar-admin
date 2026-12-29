// Celá tabulka, ne jen její začátek (2026-12-29). Databáze (PostgREST) vydá na jeden dotaz nejvýš 1000 řádků a zbytek potichu zahodí —
// bez chyby. Mazání opuštěných účtů by tak od tisícího účtu nevidělo kredity ani předplatné a smazalo by i toho, kdo platí.
// Dotaz musí mít pevné řazení (order), jinak se stránky překryjí. Končí až prázdnou stránkou: funguje i s nižším stropem databáze.
// Hlídá scripts/verify_server_podvrh.js (falešná databáze má týž strop).
// deno-lint-ignore-file no-explicit-any
const STRANKA = 1000;
export async function vsechny(dotaz: (od: number, po: number) => PromiseLike<{ data: any[] | null; error: any }>): Promise<{ data: any[]; error: any }> {
  const data: any[] = [];
  for (;;) {
    const r = await dotaz(data.length, data.length + STRANKA - 1);
    if (r.error) return { data, error: r.error };
    if (!r.data || !r.data.length) return { data, error: null };
    data.push(...r.data);
  }
}
