/* =========================================================
   Endeavour Stores — core/icons.js
   Inline versions of the SVG icons in /icons, drawn with
   `currentColor` so they follow the light/dark theme.
   ========================================================= */
(function (ES) {
  "use strict";

  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

  ES.ICONS = {
    shop: `<svg ${S}><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>`,
    heart: `<svg ${S}><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 5 6.6 5c2 0 3.5 1.1 5.4 3 1.9-1.9 3.4-3 5.4-3 3.3 0 5.6 3.3 4.1 6.8C19.5 16.4 12 21 12 21z"/></svg>`,
    user: `<svg ${S}><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`,
    menu: `<svg ${S} stroke-width="2.2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    moon: `<svg ${S}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`,
    sun: `<svg ${S}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>`,
    track: `<svg ${S}><rect x="1.5" y="6" width="13" height="10" rx="1.5"/><path d="M14.5 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
    lock: `<svg ${S}><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
    admin: `<svg ${S}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
    orders: `<svg ${S}><path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>`,
    check: `<svg ${S} stroke-width="2.2"><path d="M5 13l4 4L19 7"/></svg>`,
    help: `<svg ${S}><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5"/><circle cx="12" cy="17.7" r=".6" fill="currentColor"/></svg>`,
    search: `<svg ${S} stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    pin: `<svg ${S}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
    phone: `<svg ${S}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`,
    mail: `<svg ${S}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>`,
    clock: `<svg ${S}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    plus: `<svg ${S} stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>`,
    close: `<svg ${S} stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>`
  };

  /** Return the HTML for one icon. */
  ES.icon = function (name, extraClass) {
    return `<span class="ico${extraClass ? " " + extraClass : ""}">${ES.ICONS[name] || ""}</span>`;
  };

  /** Replace every <span data-icon="name"> placeholder with its icon. */
  ES.hydrateIcons = function (root) {
    ES.$$("[data-icon]", root).forEach(function (el) {
      el.outerHTML = ES.icon(el.getAttribute("data-icon"), el.className);
    });
  };
})(window.ES);
