/* =========================================================
   Endeavour Stores — pages/contact.js
   Contact form (demo) and FAQ.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  ES.pages.contact = function () {
    ES.$("#contactForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const name = ES.$("#ctName").value.trim().split(" ")[0] || "there";
      e.target.reset();
      ES.toast(`Thanks ${ES.esc(name)} — we’ll reply within one working day`);
    });
  };
})(window.ES);
