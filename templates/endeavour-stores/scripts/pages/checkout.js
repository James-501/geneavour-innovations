/* =========================================================
   Endeavour Stores — pages/checkout.js
   Delivery details and order summary. Payment is on delivery,
   so there is no online payment step.
   Demo only: placing an order just shows a confirmation.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  /** Products and totals in the right-hand summary box. */
  function renderSummary() {
    ES.$("#coLines").innerHTML = ES.cart.lines().map(function (l) {
      const p = ES.byId[l.id];
      return `<div class="mini-line"><img src="${ES.cart.lineImg(l)}" alt=""><span>${ES.esc(p.name)} × ${l.qty}<br><small style="color:var(--muted)">${ES.esc(ES.cart.lineMeta(l))}</small></span><b>${ES.money0(p.price * l.qty)}</b></div>`;
    }).join("");
    ES.$("#coTotals").innerHTML = ES.totalsHTML();
  }

  /** Short random order reference like END-7KQ2ZD. */
  function orderReference() {
    return "END-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  /** Replace the form with a thank-you message. */
  function showSuccess(firstName, total) {
    ES.$("#checkoutArea").innerHTML = `
      <div class="panel success">
        <div class="success__icon">${ES.icon("check")}</div>
        <h2>Thank you, ${ES.esc(firstName)}!</h2>
        <p>Your order <b>${orderReference()}</b> (${ES.esc(total)}) has been received. You’ll pay when it’s delivered — usually within 24–48 hours.</p>
        <p class="tiny" style="margin-bottom:22px">Demo store — no real order was placed.</p>
        <a class="btn btn--primary" href="${ES.shopLink()}">Continue shopping</a>
      </div>`;
    ES.$$(".steps span").forEach(function (s) { s.className = "is-done"; });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onSubmit(e) {
    e.preventDefault();
    const firstName = ES.$("#coName").value.trim().split(" ")[0] || "there";
    const total = ES.money(ES.cart.total());
    ES.cart.clear();
    showSuccess(firstName, total);
  }

  ES.pages.checkout = function () {
    if (!ES.cart.count()) {
      ES.$("#checkoutArea").innerHTML = `<div class="panel">${ES.emptyCartHTML()}</div>`;
      return;
    }
    renderSummary();
    ES.$("#coForm").addEventListener("submit", onSubmit);
  };
})(window.ES);
