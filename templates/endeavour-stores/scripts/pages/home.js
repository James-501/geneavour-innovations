/* =========================================================
   Endeavour Stores — pages/home.js
   Home page: departments, featured products and the
   deal-of-the-week countdown.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  /** Department tiles. */
  function renderCategories() {
    const counts = ES.countByCategory();
    ES.$("#catGrid").innerHTML = ES.CATEGORIES.map(function (c) {
      return `
        <a href="${ES.shopLink(c.id)}" class="cat">
          <div class="cat__img"><img src="${ES.productImg(c.img)}" alt="" loading="lazy"></div>
          <strong>${ES.esc(c.id)}</strong><small>${counts[c.id]} items · ${ES.esc(c.blurb)}</small>
        </a>`;
    }).join("");
  }

  /** Eight hand-picked products — badged items first. */
  function renderFeatured() {
    const featured = ES.PRODUCTS.filter(function (p) { return p.badge; }).slice(0, 8);
    ES.renderGrid(ES.$("#featuredGrid"), featured);
  }

  /** Countdown that resets every few days so the deal always looks live. */
  function startCountdown() {
    let end = ES.store.get("dealEnd", 0);
    if (!end || end < Date.now()) {
      end = Date.now() + (2 * 86400 + 14 * 3600 + 37 * 60) * 1000;
      ES.store.set("dealEnd", end);
    }
    const pad = function (n) { return String(n).padStart(2, "0"); };
    function tick() {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      ES.$("#cdD").textContent = pad(Math.floor(s / 86400)); s %= 86400;
      ES.$("#cdH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
      ES.$("#cdM").textContent = pad(Math.floor(s / 60));
      ES.$("#cdS").textContent = pad(s % 60);
    }
    tick();
    setInterval(tick, 1000);
  }

  function initNewsletter() {
    ES.$("#newsForm").addEventListener("submit", function (e) {
      e.preventDefault();
      e.target.reset();
      ES.toast("You’re subscribed — check your inbox for 10% off");
    });
  }

  ES.pages.home = function () {
    renderCategories();
    renderFeatured();
    startCountdown();
    initNewsletter();
  };
})(window.ES);
