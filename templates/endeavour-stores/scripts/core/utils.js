/* =========================================================
   Endeavour Stores — core/utils.js
   Creates the shared `ES` namespace and small helper
   functions used by every other script.
   ========================================================= */
window.ES = window.ES || {};

(function (ES) {
  "use strict";

  /** Path from the current page back to the site root ("./" or "../"). */
  ES.root = document.body.getAttribute("data-root") || "./";

  /** Name of the current page, e.g. "home", "shop", "cart". */
  ES.page = document.body.getAttribute("data-page") || "home";

  /** Build a link that works from any page: ES.url("pages/shop.html"). */
  ES.url = function (path) {
    return ES.root + path;
  };

  /** Query helpers. */
  ES.$ = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  ES.$$ = function (selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  };

  /** Format a number as Ghana cedis. */
  ES.money = function (amount, decimals) {
    const d = decimals === undefined ? 2 : decimals;
    return "GH₵ " + amount.toLocaleString("en-GH", { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  ES.money0 = function (amount) {
    return ES.money(amount, 0);
  };

  /** Escape text before putting it into HTML. */
  ES.esc = function (value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /** Read a value from the address bar, e.g. ES.param("cat"). */
  ES.param = function (name) {
    return new URLSearchParams(location.search).get(name);
  };

  /** Path to the star-rating image for a score like 4.5. */
  ES.ratingImg = function (rating) {
    const file = String(Math.round(rating * 2) * 5).padStart(2, "0");
    return ES.url("images/ratings/rating-" + file + ".png");
  };

  /** Safe localStorage wrapper (works even when storage is blocked). */
  ES.store = {
    get: function (key, fallback) {
      try {
        const raw = localStorage.getItem("endeavour:" + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem("endeavour:" + key, JSON.stringify(value));
      } catch (e) {
        /* storage unavailable — keep working in memory */
      }
    },
    remove: function (key) {
      try { localStorage.removeItem("endeavour:" + key); } catch (e) { /* ignore */ }
    }
  };

  /** Tiny event bus so components can react to cart / wishlist changes. */
  ES.on = function (eventName, handler) {
    document.addEventListener("es:" + eventName, function (e) { handler(e.detail); });
  };
  ES.emit = function (eventName, detail) {
    document.dispatchEvent(new CustomEvent("es:" + eventName, { detail: detail }));
  };

  /** Briefly enlarge a badge to draw attention to a change. */
  ES.bump = function (selector) {
    const el = ES.$(selector);
    if (!el) return;
    el.classList.remove("bump");
    void el.offsetWidth; // restart the transition
    el.classList.add("bump");
    setTimeout(function () { el.classList.remove("bump"); }, 220);
  };
})(window.ES);
