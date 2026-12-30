// runar-helper.js — rozzáření rámečku tlačítka a rada u runy ve čtení.
// Do 2026-12-27 tu byla i nápověda „?“ v horním řádku s okny přes obsah a svíčka, která rozsvěcela text. Owner: okna „nezapadají do designu“,
// „text asi už nemusí zlatě blikat“ (DECISIONS 2026-12-27 (4)). „?“ teď stojí přímo u nadpisu, který vysvětluje (toggleFormHint v runar-app.js).
(function () {
  // Rámeček tlačítka se třikrát nadechne a pak doutná, dokud na něj člověk neťukne: odpověď na ťuknutí na zamčenou věc (závoj, pozvánka v Kolekci)
  // a tlačítko ASK po návratu z odemčení. Jen rámeček, nikdy text; znovu rozsvícený začíná od začátku (reflow mezi odebráním a přidáním třídy).
  function rozsvit(el) {
    if (!el) return;
    el.classList.remove("svice");
    void el.offsetWidth;
    el.classList.add("svice");
    el.addEventListener("click", function () { el.classList.remove("svice"); }, { once: true });
  }
  window.rozsvit = rozsvit;

  // Rada pod jménem runy (.runa-rada) a světlo po kameni (.lesk) jen do prvního ťuknutí na runu; ťuknutí zapíše runar-rune-popup.js
  function knowsRune() { try { if (localStorage.getItem("runar_rune_tapped") === "1") document.body.classList.add("knows-rune"); } catch (e) {} }
  if (document.body) knowsRune(); else document.addEventListener("DOMContentLoaded", knowsRune);
})();
