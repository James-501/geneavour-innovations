/* =========================================================
   Endeavour Stores — components/cart-drawer.js
   The mini cart that slides in from the right, plus the
   shared cart-line and summary builders (also used by the
   cart page).
   ========================================================= */
(function (ES) {
  "use strict";

  /** One cart line with quantity stepper and remove link. */
  ES.cartLineHTML = function (line, index) {
    const p = ES.byId[line.id];
    return `
      <div class="line">
        <img src="${ES.cart.lineImg(line)}" alt="">
        <div>
          <div class="line__title">${ES.esc(p.name)}</div>
          <div class="line__meta">${ES.esc(ES.cart.lineMeta(line))}</div>
          <div class="qty">
            <button data-qty="${index}" data-delta="-1" aria-label="Decrease quantity">−</button>
            <span>${line.qty}</span>
            <button data-qty="${index}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="line__right">${ES.money0(p.price * line.qty)}<button class="line__remove" data-remove="${index}">Remove</button></div>
      </div>`;
  };

  /** Free-delivery progress bar. */
  ES.shipMeterHTML = function () {
    const sub = ES.cart.subtotal();
    const goal = ES.cart.FREE_DELIVERY_FROM;
    if (sub >= goal) {
      return `🎉 You’ve unlocked <b>free delivery</b>!<div class="ship-meter__bar"><i style="width:100%"></i></div>`;
    }
    const pct = Math.min(100, (sub / goal) * 100);
    return `Add <b>${ES.money(goal - sub)}</b> more for free delivery<div class="ship-meter__bar"><i style="width:${pct}%"></i></div>`;
  };

  /** Subtotal / delivery / total rows. */
  ES.totalsHTML = function () {
    const sub = ES.cart.subtotal();
    const del = ES.cart.delivery(sub);
    return `
      <div class="sumrow"><span>Subtotal</span><strong>${ES.money(sub)}</strong></div>
      <div class="sumrow sumrow--muted"><span>Delivery</span><span>${del ? ES.money(del) : "Free"}</span></div>
      <div class="sumrow sumrow--total"><span>Total</span><strong>${ES.money(sub + del)}</strong></div>`;
  };

  ES.emptyCartHTML = function () {
    return `<div class="empty-state">${ES.icon("shop")}<p><strong>Your cart is empty</strong><br>Discover something you’ll love.</p>
      <a class="btn btn--primary btn--sm" href="${ES.shopLink()}">Start shopping</a></div>`;
  };

  function render() {
    const count = ES.cart.count();
    ES.$("#cartHeadCount").textContent = count ? `(${count} item${count === 1 ? "" : "s"})` : "";
    ES.$("#cartDrawerBody").innerHTML = count ? ES.cart.lines().map(ES.cartLineHTML).join("") : ES.emptyCartHTML();
    ES.$("#cartDrawerFoot").hidden = count === 0;
    ES.$("#cartDrawerMeter").innerHTML = ES.shipMeterHTML();
    ES.$("#cartDrawerTotals").innerHTML = ES.totalsHTML();
  }

  ES.cartDrawer = {
    init: function () {
      document.body.insertAdjacentHTML("beforeend", `
        <aside class="drawer" id="cartDrawer" aria-label="Shopping cart" aria-hidden="true">
          <div class="drawer__head"><strong>Your cart <span id="cartHeadCount"></span></strong><button class="icon-btn" data-close aria-label="Close cart">${ES.icon("close")}</button></div>
          <div class="drawer__body" id="cartDrawerBody"></div>
          <div class="drawer__foot" id="cartDrawerFoot">
            <div class="ship-meter" id="cartDrawerMeter"></div>
            <div id="cartDrawerTotals"></div>
            <div class="drawer__btns">
              <a class="btn btn--ghost" href="${ES.url("pages/cart.html")}">View cart</a>
              <a class="btn btn--primary" href="${ES.url("pages/checkout.html")}"><img src="${ES.url("icons/checkout-lock-icon.png")}" alt="" class="lock-img"> Checkout</a>
            </div>
            <p class="tiny">Pay with Mobile Money, card or cash on delivery.</p>
          </div>
        </aside>`);
      render();
      ES.on("cart", render);
    }
  };
})(window.ES);
