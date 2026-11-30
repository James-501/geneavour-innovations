/* =========================================================
   Endeavour Stores — main.js
   Starts the site: draws the shared parts (header, footer,
   cart drawer), wires up clicks that work on every page,
   then runs the script for the current page.
   Load this file LAST.
   ========================================================= */
(function (ES) {
  "use strict";

  /** Clicks shared by every page: add to cart, wishlist, quick view, quantities. */
  function handleGlobalClicks(e) {
    const t = e.target;

    const add = t.closest("[data-add]");
    if (add) {
      e.preventDefault();
      ES.cart.add(add.dataset.add);
      ES.flashAdded(add);
      return;
    }

    const wish = t.closest("[data-wish]");
    if (wish) {
      e.preventDefault();
      ES.wishlist.toggle(wish.dataset.wish);
      return;
    }

    const quick = t.closest("[data-quick]");
    if (quick) {
      e.preventDefault();
      ES.quickView(quick.dataset.quick);
      return;
    }

    const qty = t.closest("[data-qty]");
    if (qty) {
      ES.cart.changeQty(Number(qty.dataset.qty), Number(qty.dataset.delta));
      return;
    }

    const remove = t.closest("[data-remove]");
    if (remove) {
      ES.cart.remove(Number(remove.dataset.remove));
    }
  }

  function start() {
    ES.theme.init();
    ES.header.render();
    ES.footer.render();
    ES.overlays.init();
    ES.cartDrawer.init();
    ES.hydrateIcons();

    document.addEventListener("click", handleGlobalClicks);
    ES.on("wishlist", ES.syncHearts);
    ES.theme.apply();

    const runPage = ES.pages && ES.pages[ES.page];
    if (runPage) runPage();
  }

  start();
})(window.ES);
