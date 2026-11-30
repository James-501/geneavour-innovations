/* =========================================================
   Endeavour Stores — components/demo-bar.js
   Thin bar at the very top saying this store is a live demo
   template by Geneavour Innovations, with a link back.
   Remove this file (and its <script> tag) for a real client.
   ========================================================= */
(function () {
  "use strict";
  var root = document.body.getAttribute("data-root") || "./";
  var home = root + "../../index.html";
  var bar = document.createElement("div");
  bar.className = "demo-bar";
  bar.innerHTML =
    '<div class="container demo-bar__inner">' +
      '<span class="demo-bar__tag">Live demo</span>' +
      '<span class="demo-bar__text">Online store template by <b>Geneavour Innovations</b> — products, prices and reviews are samples.</span>' +
      '<span class="demo-bar__links">' +
        '<a href="' + home + '#/service/digital">← Back to Geneavour</a>' +
        '<a class="demo-bar__cta" href="' + home + '#/quote/' + encodeURIComponent("Template: Endeavour Stores — Online Store") + '">Get a store like this</a>' +
      '</span>' +
    '</div>';
  document.body.insertBefore(bar, document.body.firstChild);
})();
