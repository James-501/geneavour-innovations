/* =========================================================
   Endeavour Stores — pages/checkout.js
   Delivery details, payment choice (Mobile Money, Visa /
   Mastercard, cash on delivery) and order summary.
   Demo only: no payment is taken and card details are
   never sent or saved anywhere.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  const METHODS = {
    momo: "Mobile Money",
    card: "Visa / Mastercard",
    cod: "Cash on delivery"
  };

  function renderSummary() {
    ES.$("#coLines").innerHTML = ES.cart.lines().map(function (l) {
      const p = ES.byId[l.id];
      return `<div class="mini-line"><img src="${ES.cart.lineImg(l)}" alt=""><span>${ES.esc(p.name)} × ${l.qty}<br><small style="color:var(--muted)">${ES.esc(ES.cart.lineMeta(l))}</small></span><b>${ES.money0(p.price * l.qty)}</b></div>`;
    }).join("");
    ES.$("#coTotals").innerHTML = ES.totalsHTML();
  }

  /** Short random reference like END-7KQ2ZD. */
  function orderReference() {
    return "END-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }

  function method() {
    const checked = ES.$('input[name="pay"]:checked');
    return checked ? checked.value : "momo";
  }

  /* ---------- Payment method switching ---------- */
  function updatePaymentUI() {
    const m = method();
    ES.$("#payMomo").hidden = m !== "momo";
    ES.$("#payCard").hidden = m !== "card";
    ES.$("#payErr").hidden = true;
    const total = ES.money(ES.cart.total());
    const label = m === "momo" ? "Pay " + total + " with MoMo" : m === "card" ? "Pay " + total + " by card" : "Place order · pay on delivery";
    ES.$("#placeLabel").textContent = label;
    const detail = m === "momo" ? ES.$("#momoNet").value : m === "card" ? (cardBrand(digits(ES.$("#cardNum").value)) || "Visa / Mastercard") : "Cash to the rider";
    ES.$("#payingWith").innerHTML = `<span>Paying with</span><b>${ES.esc(METHODS[m])}</b><small>${ES.esc(detail)}</small>`;
  }

  /* ---------- Formatting & validation helpers ---------- */
  function digits(v) { return String(v || "").replace(/\D/g, ""); }

  function cardBrand(num) {
    if (/^4/.test(num)) return "Visa";
    if (/^(5[1-5]|2[2-7])/.test(num)) return "Mastercard";
    if (/^506(0|1)|^507(8|9)|^6500/.test(num)) return "Verve";
    return "";
  }

  /** Standard card-number checksum (Luhn). */
  function luhn(num) {
    let sum = 0, alt = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let n = Number(num[i]);
      if (alt) { n *= 2; if (n > 9) n -= 9; }
      sum += n; alt = !alt;
    }
    return num.length >= 13 && sum % 10 === 0;
  }

  function validExpiry(v) {
    const m = /^(\d{2})\/(\d{2})$/.exec(v);
    if (!m) return false;
    const month = Number(m[1]), year = 2000 + Number(m[2]);
    if (month < 1 || month > 12) return false;
    const now = new Date();
    return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
  }

  /** Ghana mobile number: 10 digits starting 02x or 05x (or +233 / 233 prefix). */
  function normaliseGhPhone(v) {
    let d = digits(v);
    if (d.startsWith("233")) d = "0" + d.slice(3);
    return /^0(2[0-9]|5[0-9])\d{7}$/.test(d) ? d : "";
  }

  function wireFormatting() {
    const num = ES.$("#cardNum"), exp = ES.$("#cardExp"), cvv = ES.$("#cardCvv"), momo = ES.$("#momoNum");
    num.addEventListener("input", function () {
      const d = digits(num.value).slice(0, 19);
      num.value = d.replace(/(.{4})/g, "$1 ").trim();
      const b = cardBrand(d);
      const badge = ES.$("#cardBrand");
      badge.textContent = b;
      badge.className = "cardbrand" + (b ? " cardbrand--" + b.toLowerCase() : "");
      updatePaymentUI();
    });
    exp.addEventListener("input", function () {
      const d = digits(exp.value).slice(0, 4);
      exp.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
    });
    cvv.addEventListener("input", function () { cvv.value = digits(cvv.value).slice(0, 4); });
    momo.addEventListener("input", function () { momo.value = momo.value.replace(/[^\d+ ]/g, "").slice(0, 16); });
    ES.$("#momoNet").addEventListener("change", updatePaymentUI);
  }

  function showError(msg, field) {
    const box = ES.$("#payErr");
    box.textContent = msg;
    box.hidden = false;
    if (field) { field.focus(); field.classList.add("is-invalid"); setTimeout(function () { field.classList.remove("is-invalid"); }, 1600); }
  }

  /** Returns a short payment description, or "" if something is wrong. */
  function checkPayment() {
    const m = method();
    if (m === "momo") {
      const phone = normaliseGhPhone(ES.$("#momoNum").value);
      if (!phone) { showError("Please enter a valid Ghana Mobile Money number, e.g. 024 123 4567.", ES.$("#momoNum")); return ""; }
      return ES.$("#momoNet").value + " · " + phone.slice(0, 3) + " ••• " + phone.slice(-4);
    }
    if (m === "card") {
      const name = ES.$("#cardName").value.trim();
      const num = digits(ES.$("#cardNum").value);
      if (name.length < 3) { showError("Please enter the name on the card.", ES.$("#cardName")); return ""; }
      if (!luhn(num)) { showError("That card number doesn’t look right. Please check it.", ES.$("#cardNum")); return ""; }
      if (!validExpiry(ES.$("#cardExp").value)) { showError("Please enter a valid expiry date (MM/YY) that hasn’t passed.", ES.$("#cardExp")); return ""; }
      if (!/^\d{3,4}$/.test(ES.$("#cardCvv").value)) { showError("Please enter the 3 or 4-digit CVV on the back of the card.", ES.$("#cardCvv")); return ""; }
      return (cardBrand(num) || "Card") + " ending " + num.slice(-4);
    }
    return "Cash on delivery";
  }

  /** Wipe card fields so nothing lingers in the page. */
  function clearCardFields() {
    ["#cardName", "#cardNum", "#cardExp", "#cardCvv"].forEach(function (s) { const el = ES.$(s); if (el) el.value = ""; });
  }

  function showSuccess(firstName, payDesc, m, total) {
    const ref = orderReference();
    const next = m === "momo" ? "Approve the MoMo prompt on your phone to complete payment."
      : m === "card" ? "Your card payment was approved."
      : "Please have the exact amount ready for the rider.";
    ES.$("#checkoutArea").innerHTML = `
      <div class="panel success">
        <div class="success__icon">${ES.icon("check")}</div>
        <h2>Thank you, ${ES.esc(firstName)}!</h2>
        <p>Your order <b>${ref}</b> has been received. We’ll text you when it’s on the way — usually within 24 hours.</p>
        <div class="receipt">
          <div><span>Order total</span><b>${ES.esc(total)}</b></div>
          <div><span>Payment</span><b>${ES.esc(METHODS[m])}</b></div>
          <div><span>Details</span><b>${ES.esc(payDesc)}</b></div>
        </div>
        <p class="tiny" style="margin-bottom:22px">${ES.esc(next)} (Demo — no real payment was taken.)</p>
        <a class="btn btn--primary" href="${ES.shopLink()}">Continue shopping</a>
      </div>`;
    ES.$$(".steps span").forEach(function (s) { s.className = "is-done"; });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onSubmit(e) {
    e.preventDefault();
    ES.$("#payErr").hidden = true;
    const payDesc = checkPayment();
    if (!payDesc) return;
    const m = method();
    const total = ES.money(ES.cart.total());
    const firstName = ES.$("#coName").value.trim().split(" ")[0] || "there";
    clearCardFields();

    // Simulate the payment provider for a moment
    const btn = ES.$("#placeBtn");
    btn.disabled = true;
    btn.classList.add("is-loading");
    ES.$("#placeLabel").textContent = m === "momo" ? "Sending MoMo prompt…" : m === "card" ? "Processing card…" : "Placing order…";
    setTimeout(function () {
      ES.cart.clear();
      showSuccess(firstName, payDesc, m, total);
    }, 1400);
  }

  ES.pages.checkout = function () {
    if (!ES.cart.count()) {
      ES.$("#checkoutArea").innerHTML = `<div class="panel">${ES.emptyCartHTML()}</div>`;
      return;
    }
    renderSummary();
    wireFormatting();
    ES.$("#payGroup").addEventListener("change", updatePaymentUI);
    updatePaymentUI();
    ES.on("cart", function () { if (ES.cart.count()) { renderSummary(); updatePaymentUI(); } });
    ES.$("#coForm").addEventListener("submit", onSubmit);
  };
})(window.ES);
