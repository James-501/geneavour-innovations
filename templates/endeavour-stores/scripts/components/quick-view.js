/* =========================================================
   Endeavour Stores — components/quick-view.js
   Product pop-up with colour, size and quantity options.
   ========================================================= */
(function (ES) {
  "use strict";

  function swatchesHTML(p) {
    if (!p.variants) return "";
    const buttons = p.variants.map(function (v, i) {
      return `<button class="swatch${i === 0 ? " is-active" : ""}" style="background:${v.hex}" data-swatch="${i}" aria-label="${ES.esc(v.c)}"></button>`;
    }).join("");
    return `<div><div class="opt-label">Colour: <span id="qvColor">${ES.esc(p.variants[0].c)}</span></div><div class="swatches">${buttons}</div></div>`;
  }

  function sizesHTML(p, selected) {
    if (!p.sizes) return "";
    const buttons = p.sizes.map(function (s) {
      return `<button class="size${s === selected ? " is-active" : ""}" data-size="${ES.esc(s)}">${ES.esc(s)}</button>`;
    }).join("");
    return `<div><div class="opt-label">Size: <span id="qvSize">${ES.esc(selected)}</span></div><div class="sizes">${buttons}</div></div>`;
  }

  function quickViewHTML(p, sel) {
    return `
      <div class="qv">
        <div class="qv__media"><img id="qvImg" src="${ES.productImg(p.img)}" alt="${ES.esc(p.name)}"></div>
        <div class="qv__body">
          <span class="card__cat">${ES.esc(p.cat)}</span>
          <h3>${ES.esc(p.name)}</h3>
          ${ES.ratingHTML(p, true)}
          <div class="price"><strong>${ES.money0(p.price)}</strong>${p.old ? `<s>${ES.money0(p.old)}</s><span class="pill pill--gold">Save ${ES.money0(p.old - p.price)}</span>` : ""}</div>
          <p>${ES.esc(p.desc)}</p>
          ${swatchesHTML(p)}
          ${sizesHTML(p, sel.size)}
          <div class="qv__actions">
            <div class="qty"><button data-step="-1" aria-label="Decrease">−</button><span id="qvQty">1</span><button data-step="1" aria-label="Increase">+</button></div>
            <button class="btn btn--primary" id="qvAdd">Add to cart · ${ES.money0(p.price)}</button>
            ${ES.wishButtonHTML(p, "icon-btn")}
          </div>
          <ul class="qv__perks">
            <li><span data-icon="track"></span> Delivered in 24–48h · Free over GH₵ 500</li>
            <li><span data-icon="orders"></span> 7-day easy returns</li>
            <li><span data-icon="admin"></span> Genuine product, quality checked</li>
          </ul>
        </div>
      </div>`;
  }

  /** Open the quick view for one product. */
  ES.quickView = function (id) {
    const p = ES.byId[id];
    if (!p) return;
    const sel = { variant: ES.cart.defaultVariant(p), size: ES.cart.defaultSize(p), qty: 1 };
    const panel = ES.modal.open(quickViewHTML(p, sel));

    panel.onclick = function (e) {
      const swatch = e.target.closest("[data-swatch]");
      const size = e.target.closest("[data-size]");
      const step = e.target.closest("[data-step]");

      if (swatch) {
        const v = p.variants[Number(swatch.dataset.swatch)];
        sel.variant = v.c;
        ES.$("#qvImg").src = ES.productImg(v.img);
        ES.$("#qvColor").textContent = v.c;
        ES.$$(".swatch", panel).forEach(function (b) { b.classList.toggle("is-active", b === swatch); });
      }
      if (size) {
        sel.size = size.dataset.size;
        ES.$("#qvSize").textContent = sel.size;
        ES.$$(".size", panel).forEach(function (b) { b.classList.toggle("is-active", b === size); });
      }
      if (step) {
        sel.qty = Math.max(1, sel.qty + Number(step.dataset.step));
        ES.$("#qvQty").textContent = sel.qty;
        ES.$("#qvAdd").textContent = "Add to cart · " + ES.money0(p.price * sel.qty);
      }
      if (e.target.closest("#qvAdd")) {
        ES.cart.add(p.id, sel);
        ES.drawer.open("#cartDrawer");
      }
    };
  };
})(window.ES);
