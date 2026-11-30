/* =========================================================
   Endeavour Stores — services/wishlist.js
   Saved ("hearted") products. Announces changes with
   ES.emit("wishlist").
   ========================================================= */
(function (ES) {
  "use strict";

  let ids = ES.store.get("wish", []).filter(function (id) { return ES.byId[id]; });

  function save() {
    ES.store.set("wish", ids);
    ES.emit("wishlist", ids);
  }

  ES.wishlist = {
    ids: function () { return ids; },
    count: function () { return ids.length; },
    has: function (id) { return ids.includes(id); },

    /** Add the product if it isn't saved, remove it if it is. */
    toggle: function (id) {
      const p = ES.byId[id];
      if (!p) return;
      const wasSaved = ids.includes(id);
      ids = wasSaved ? ids.filter(function (x) { return x !== id; }) : ids.concat(id);
      save();
      if (!wasSaved) ES.bump("#wishCount");
      ES.toast(wasSaved ? "Removed from wishlist" : "Saved <b>" + ES.esc(p.name) + "</b>");
    }
  };
})(window.ES);
