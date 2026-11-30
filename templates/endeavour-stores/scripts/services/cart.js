/* =========================================================
   Endeavour Stores — services/cart.js
   Cart state and the functions that change it. Every
   change is saved and announced with ES.emit("cart").
   ========================================================= */
(function (ES) {
  "use strict";

  const FREE_DELIVERY_FROM = 500;
  const DELIVERY_FEE = 25;

  let lines = ES.store.get("cart", []).filter(function (l) { return ES.byId[l.id]; });

  function save() {
    ES.store.set("cart", lines);
    ES.emit("cart", lines);
  }

  function keyOf(line) {
    return line.id + "|" + (line.variant || "") + "|" + (line.size || "");
  }

  function defaultSize(p) {
    return p.sizes ? p.sizes[Math.min(2, p.sizes.length - 1)] : "";
  }

  function defaultVariant(p) {
    return p.variants ? p.variants[0].c : "";
  }

  ES.cart = {
    FREE_DELIVERY_FROM: FREE_DELIVERY_FROM,
    defaultSize: defaultSize,
    defaultVariant: defaultVariant,

    /** All lines currently in the cart. */
    lines: function () { return lines; },

    /** Total number of items. */
    count: function () {
      return lines.reduce(function (sum, l) { return sum + l.qty; }, 0);
    },

    /** Add a product (optionally with colour, size and quantity). */
    add: function (id, options) {
      const p = ES.byId[id];
      if (!p) return;
      const opts = options || {};
      const line = {
        id: id,
        variant: opts.variant || defaultVariant(p),
        size: opts.size || defaultSize(p),
        qty: opts.qty || 1
      };
      const existing = lines.find(function (l) { return keyOf(l) === keyOf(line); });
      if (existing) existing.qty += line.qty; else lines.push(line);
      save();
      ES.bump("#cartCount");
      ES.toast("Added <b>" + ES.esc(p.name) + "</b> to your cart");
    },

    /** Change the quantity of a line by +1 / -1. Removes it at zero. */
    changeQty: function (index, delta) {
      const line = lines[index];
      if (!line) return;
      line.qty += delta;
      if (line.qty < 1) lines.splice(index, 1);
      save();
    },

    remove: function (index) {
      lines.splice(index, 1);
      save();
    },

    clear: function () {
      lines = [];
      save();
    },

    subtotal: function () {
      return lines.reduce(function (sum, l) { return sum + ES.byId[l.id].price * l.qty; }, 0);
    },

    delivery: function (subtotal) {
      const sub = subtotal === undefined ? ES.cart.subtotal() : subtotal;
      return sub === 0 || sub >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
    },

    total: function () {
      const sub = ES.cart.subtotal();
      return sub + ES.cart.delivery(sub);
    },

    /** Image for a line — uses the chosen colour if there is one. */
    lineImg: function (line) {
      const p = ES.byId[line.id];
      const v = p.variants && p.variants.find(function (x) { return x.c === line.variant; });
      return ES.productImg(v ? v.img : p.img);
    },

    /** "Red · Size L" style description of a line. */
    lineMeta: function (line) {
      return [line.variant, line.size && "Size " + line.size].filter(Boolean).join(" · ") || ES.byId[line.id].cat;
    }
  };
})(window.ES);
