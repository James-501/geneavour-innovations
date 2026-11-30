/* =========================================================
   Endeavour Stores — components/product-card.js
   Builds product cards and product grids.
   ========================================================= */
(function (ES) {
  "use strict";

  const BADGES = {
    sale: { label: "Sale", cls: "card__badge--sale" },
    deal: { label: "Deal", cls: "card__badge--sale" },
    new: { label: "New", cls: "card__badge--new" },
    hot: { label: "Bestseller", cls: "" }
  };

  /** Percentage saved, e.g. 21 for 240 → 189. */
  function percentOff(p) {
    return p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  }

  function badgeHTML(p) {
    const b = p.badge && BADGES[p.badge];
    if (!b) return "";
    const off = percentOff(p);
    const label = off && p.badge !== "hot" ? "−" + off + "%" : b.label;
    return `<span class="card__badge ${b.cls}">${label}</span>`;
  }

  /** Price with optional crossed-out old price. */
  ES.priceHTML = function (p) {
    return `<div class="price"><strong>${ES.money0(p.price)}</strong>${p.old ? `<s>${ES.money0(p.old)}</s>` : ""}</div>`;
  };

  /** Star image plus review count. */
  ES.ratingHTML = function (p, long) {
    const text = long ? `${p.r.toFixed(1)} · ${p.n} reviews` : `(${p.n})`;
    return `<div class="rating"><img class="rating-img" src="${ES.ratingImg(p.r)}" alt="${p.r} out of 5 stars"><span>${text}</span></div>`;
  };

  /** Heart button; `extraClass` lets the quick view reuse it. */
  ES.wishButtonHTML = function (p, extraClass) {
    const on = ES.wishlist.has(p.id);
    return `<button class="card__wish${on ? " is-on" : ""}${extraClass ? " " + extraClass : ""}" data-wish="${p.id}" aria-label="Save ${ES.esc(p.name)}" aria-pressed="${on}">${ES.icon("heart")}</button>`;
  };

  /** One product card. */
  ES.productCard = function (p, index) {
    return `
      <article class="card" style="animation-delay:${Math.min(index || 0, 12) * 35}ms">
        <div class="card__media" data-quick="${p.id}">
          <img src="${ES.productImg(p.img)}" alt="${ES.esc(p.name)}" loading="lazy">
          ${badgeHTML(p)}
          <button class="card__quick" data-quick="${p.id}">Quick view</button>
        </div>
        ${ES.wishButtonHTML(p)}
        <div class="card__body">
          <span class="card__cat">${ES.esc(p.cat)}</span>
          <h3 class="card__title"><a href="#" data-quick="${p.id}">${ES.esc(p.name)}</a></h3>
          ${ES.ratingHTML(p)}
          <div class="card__foot">
            ${ES.priceHTML(p)}
            <button class="add-btn" data-add="${p.id}" aria-label="Add ${ES.esc(p.name)} to cart">${ES.icon("plus")}</button>
          </div>
        </div>
      </article>`;
  };

  /** Render a list of products into a grid element. */
  ES.renderGrid = function (gridEl, products) {
    gridEl.innerHTML = products.map(ES.productCard).join("");
  };

  /** Keep every heart on the page in sync with the wishlist. */
  ES.syncHearts = function () {
    ES.$$("[data-wish]").forEach(function (btn) {
      if (!btn.classList.contains("card__wish")) return;
      const on = ES.wishlist.has(btn.dataset.wish);
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  };

  /** Show a tick on an add button for a moment after it is pressed. */
  ES.flashAdded = function (btn) {
    if (!btn.classList.contains("add-btn")) return;
    btn.classList.add("added");
    btn.innerHTML = ES.icon("check");
    setTimeout(function () {
      btn.classList.remove("added");
      btn.innerHTML = ES.icon("plus");
    }, 1200);
  };
})(window.ES);
