/* Block copy (block-gen.py kit_for_block): acts inside Blocko blocks only; pictures never move on scroll. */
/* Lather motion kit. GENERATED from components/ui/kits/lather.ts by kits/liquid.mjs; do not edit.
   Runs only under html.blko-kit-lather (added by blko-lather-motion.js when motion is allowed). */
(() => {
  if (window.blkoKitOn_lather) return;
  window.blkoKitOn_lather = true;
  try { if (!(!new URLSearchParams(location.search).has('static') && !navigator.webdriver && !matchMedia('(prefers-reduced-motion: reduce)').matches)) return; } catch (e) { return; }
  document.documentElement.classList.add("blko-kit-lather");
  function kitIndex(s     , sel        ) {
    kitWatch(() => {
      const seen = new Map                 ();
      document.querySelectorAll             (sel).forEach((el) => {
        const box = el.closest("[data-reveal-group], section") || document.body;
        const i = seen.get(box) || 0;
        seen.set(box, i + 1);
        el.style.setProperty("--" + s.k + "-i", String(Math.min(i, 7)));
      });
    });
  }
  function kitWatch(scan            ) {
    scan();
    let raf = 0;
    const again = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); };
    new MutationObserver(again).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("shopify:section:load", again);
  }
  const S = {"on":"html.blko-kit-lather:root","k":"lather","scope":":is([data-tokens], .blko-theme)","onClass":"blko-kit-lather","btn":".blko-ui-button:not(.blko-ui-button--link)","arrow":".blko-ui-arrow-link","arrowIcon":".blko-ui-arrow-link__icon","shown":"[data-reveal-group][data-shown]","heading":":is(h1, h2)","img":":is(img, svg[data-placeholder])","card":".blko-ui-product-card","link":":is(nav, footer, p) a:not(.blko-ui-button):not(.blko-ui-arrow-link):not(:has(img, svg))","load":":is([data-reveal-group], section:not(:has([data-reveal-group], section))):not([data-pending], [data-shown], [data-reveal], :has(nav))","tile":":is(:is(ul, ol, [class*=\"grid\"]) > :has(img, svg[data-placeholder]), .blko-ui-product-card:not(:is(ul, ol, [class*=\"grid\"]) > * .blko-ui-product-card))"};
  (function init(s     ) {
  const w = window                                      ;
  const key = "blkoKit_" + s.k;
  if (w[key] || !document.documentElement.classList.contains(s.onClass)) return;
  w[key] = true;
  kitIndex(s, s.tile);
})(S);
})();
