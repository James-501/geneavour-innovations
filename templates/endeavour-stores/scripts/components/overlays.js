/* =========================================================
   Endeavour Stores — components/overlays.js
   Side drawers (cart, mobile menu) and the pop-up modal.
   ========================================================= */
(function (ES) {
  "use strict";

  /** Add the overlay + modal containers to the page once. */
  function mount() {
    if (ES.$("#overlay")) return;
    document.body.insertAdjacentHTML("beforeend",
      '<div class="overlay" id="overlay" hidden></div>' +
      '<div class="modal" id="modal" role="dialog" aria-modal="true" hidden><div class="modal__panel" id="modalPanel"></div></div>');
  }

  function lockScroll(lock) {
    document.body.style.overflow = lock ? "hidden" : "";
  }

  /* ---------- Drawers ---------- */
  ES.drawer = {
    open: function (selector) {
      ES.closeAll();
      const d = ES.$(selector);
      if (!d) return;
      d.classList.add("is-open");
      d.setAttribute("aria-hidden", "false");
      ES.$("#overlay").hidden = false;
      lockScroll(true);
    }
  };

  /* ---------- Modal ---------- */
  ES.modal = {
    /** Open the modal with the given HTML. Returns the panel element. */
    open: function (html) {
      ES.closeAll();
      const panel = ES.$("#modalPanel");
      panel.innerHTML = '<button class="modal__close" data-close aria-label="Close">' + ES.icon("close") + "</button>" + html;
      ES.$("#modal").hidden = false;
      lockScroll(true);
      ES.hydrateIcons(panel);
      const first = panel.querySelector("button:not(.modal__close), input");
      if (first) first.focus({ preventScroll: true });
      return panel;
    }
  };

  /** Close every drawer and the modal. */
  ES.closeAll = function () {
    ES.$$(".drawer.is-open").forEach(function (d) {
      d.classList.remove("is-open");
      d.setAttribute("aria-hidden", "true");
    });
    const overlay = ES.$("#overlay");
    const modal = ES.$("#modal");
    if (overlay) overlay.hidden = true;
    if (modal) modal.hidden = true;
    lockScroll(false);
  };

  ES.overlays = {
    init: function () {
      mount();
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") ES.closeAll();
      });
      document.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) { ES.closeAll(); return; }
        if (e.target === ES.$("#overlay") || e.target === ES.$("#modal")) ES.closeAll();
      });
    }
  };
})(window.ES);
