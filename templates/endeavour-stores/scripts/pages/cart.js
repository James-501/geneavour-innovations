/* =========================================================
   Endeavour Stores — pages/cart.js
   Full cart page with order summary.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  function render() {
    const lines = ES.cart.lines();
    const hasItems = lines.length > 0;

    ES.$("#cartPage").hidden = !hasItems;
    ES.$("#cartEmpty").hidden = hasItems;
    if (!hasItems) {
      ES.$("#cartEmpty").innerHTML = ES.emptyCartHTML();
      return;
    }

    ES.$("#cartItems").innerHTML = lines.map(ES.cartLineHTML).join("");
    ES.$("#cartItemCount").textContent = `(${ES.cart.count()} item${ES.cart.count() === 1 ? "" : "s"})`;
    ES.$("#cartMeter").innerHTML = ES.shipMeterHTML();
    ES.$("#cartTotals").innerHTML = ES.totalsHTML();
  }

  function initPromoCode() {
    ES.$("#promoForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const code = ES.$("#promoInput").value.trim();
      ES.toast(code ? `Code “${ES.esc(code)}” isn’t active yet` : "Enter a promo code first");
    });
  }

  ES.pages.cart = function () {
    ES.$("#clearCart").addEventListener("click", function () {
      ES.cart.clear();
      ES.toast("Your cart has been emptied");
    });
    initPromoCode();
    render();
    ES.on("cart", render);
  };
})(window.ES);
