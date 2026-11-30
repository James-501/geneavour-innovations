/* =========================================================
   Endeavour Stores — components/toast.js
   Small notification at the bottom of the screen.
   ========================================================= */
(function (ES) {
  "use strict";

  let timer;

  /** Create the toast element once. */
  function ensureToast() {
    let el = ES.$("#toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  /** Show a message (may contain simple HTML such as <b>). */
  ES.toast = function (html) {
    const el = ensureToast();
    el.innerHTML = ES.icon("check") + "<span>" + html + "</span>";
    el.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () { el.classList.remove("show"); }, 2400);
  };
})(window.ES);
