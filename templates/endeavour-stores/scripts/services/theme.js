/* =========================================================
   Endeavour Stores — services/theme.js
   Light / dark mode. Follows the device setting until the
   visitor chooses one with the moon/sun button.
   ========================================================= */
(function (ES) {
  "use strict";

  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function chosenTheme() {
    return ES.store.get("theme", null); // "light", "dark" or null
  }

  function isDark() {
    const t = chosenTheme();
    return t ? t === "dark" : media.matches;
  }

  ES.theme = {
    /** Apply the saved or device theme to the page. */
    apply: function () {
      const t = chosenTheme();
      if (t) document.documentElement.setAttribute("data-theme", t);
      else document.documentElement.removeAttribute("data-theme");
      document.body.classList.toggle("is-dark", isDark());
    },

    /** Switch between light and dark. */
    toggle: function () {
      ES.store.set("theme", isDark() ? "light" : "dark");
      ES.theme.apply();
    },

    init: function () {
      ES.theme.apply();
      if (media.addEventListener) media.addEventListener("change", ES.theme.apply);
    }
  };
})(window.ES);
