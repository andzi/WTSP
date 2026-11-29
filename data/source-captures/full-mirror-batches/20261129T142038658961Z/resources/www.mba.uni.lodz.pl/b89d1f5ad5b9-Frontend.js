/**
 * highlights.js
 * Overflow detection on page load.
 * If .content > .container is taller than .content -> adds .overflow to .two-column-highlight.
 * Also re-runs on "ul:font-scale-changed" (dispatched by header.js when the
 * accessibility A-/A/A+ control changes --font-scale), since that changes text
 * height without a real window resize. In that case the class can be removed
 * again too (font size can go back down).
 */

(() => {
  const BLOCK = ".two-column-highlight";
  const CONTENT = ".content";
  const INNER = ".content > .container";

  const ADD_THRESHOLD = 6; // px (tolerancja na subpiksele)

  const getHeight = (el) => el.getBoundingClientRect().height;

  const syncOverflow = (block, { allowRemove }) => {
    const content = block.querySelector(CONTENT);
    const inner = block.querySelector(INNER);
    if (!content || !inner) return;

    const hadOverflow = block.classList.contains("overflow");
    if (hadOverflow && !allowRemove) return;

    // Klasa "overflow" sama zmienia layout (aspect-ratio, układ obrazka), więc żeby
    // uniknąć pętli add/remove przy każdym pomiarze, mierzymy zawsze względem
    // układu bazowego (bez tej klasy), a dopiero potem nakładamy wynik.
    if (hadOverflow) block.classList.remove("overflow");

    const outerH = getHeight(content);
    const innerH = getHeight(inner);

    block.classList.toggle("overflow", innerH - outerH > ADD_THRESHOLD);
  };

  const init = () => {
    const blocks = Array.from(document.querySelectorAll(BLOCK));
    if (!blocks.length) return;

    const run = (options) => blocks.forEach((block) => syncOverflow(block, options));

    // Stabilny pomiar: 2x RAF
    const runStable = (options) => {
      requestAnimationFrame(() => requestAnimationFrame(() => run(options)));
    };

    // Kilka prób po starcie (bo layout potrafi “dosiąść” po fontach/widgetach)
    let tries = 0;
    const MAX_TRIES = 10;   // ~2s
    const INTERVAL = 200;   // ms

    const retry = (options = { allowRemove: false }) => {
      runStable(options);
      tries++;
      if (tries >= MAX_TRIES) return;
      setTimeout(() => retry(options), INTERVAL);
    };

    // DOM ready
    retry();

    // Pełny load (obrazy/CSS)
    window.addEventListener("load", () => {
      tries = 0;
      retry();
    });

    // Fonty (jeśli webfonty zmieniają łamanie)
    if (document.fonts && typeof document.fonts.ready?.then === "function") {
      document.fonts.ready.then(() => {
        tries = 0;
        retry();
      });
    }

    // Obrazki w blockach (na wszelki wypadek)
    blocks.forEach((b) => {
      b.querySelectorAll("img").forEach((img) => {
        if (img.complete) return;
        img.addEventListener("load", () => { tries = 0; retry(); }, { once: true });
        img.addEventListener("error", () => { tries = 0; retry(); }, { once: true });
      });
    });

    // Zmiana skali fontu z menu dostępności: może zarówno dodać, jak i zdjąć overflow.
    // Zmiana jest natychmiastowa (sama zmienna CSS), więc wystarczy jeden stabilny pomiar.
    document.addEventListener("ul:font-scale-changed", () => {
      runStable({ allowRemove: true });
    });
  };

  document.addEventListener("DOMContentLoaded", init);
})();
