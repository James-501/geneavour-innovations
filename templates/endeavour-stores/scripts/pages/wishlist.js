/* =========================================================
   Endeavour Stores — pages/wishlist.js
   Grid of saved products.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  function render() {
    const products = ES.wishlist.ids().map(function (id) { return ES.byId[id]; });
    ES.renderGrid(ES.$("#wishGrid"), products);
    ES.$("#wishEmpty").hidden = products.length > 0;
    ES.$("#wishCountText").textContent = products.length
      ? `${products.length} saved item${products.length === 1 ? "" : "s"}`
      : "Nothing saved yet";
  }

  ES.pages.wishlist = function () {
    render();
    ES.on("wishlist", render);
  };
})(window.ES);
