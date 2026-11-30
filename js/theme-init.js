/* Applies saved display settings before the page paints (prevents a white flash in night mode). */
(function () {
  "use strict";
  var ALLOWED = { theme: ["light", "dark"], motion: ["on", "off"], size: ["s", "m", "l"], accent: ["brand", "teal", "indigo", "emerald"] };
  var p = { theme: "light", motion: "on", size: "m", accent: "brand" };
  try {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) p.motion = "off";
    var raw = JSON.parse(localStorage.getItem("gi-prefs") || "{}");
    for (var k in ALLOWED) { if (ALLOWED[k].indexOf(raw[k]) !== -1) p[k] = raw[k]; }
  } catch (e) { /* storage blocked – use defaults */ }
  var r = document.documentElement;
  r.setAttribute("data-theme", p.theme);
  r.setAttribute("data-accent", p.accent);
  r.setAttribute("data-size", p.size);
  if (p.motion === "off") r.classList.add("no-motion");
})();
