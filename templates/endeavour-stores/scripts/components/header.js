/* =========================================================
   Endeavour Stores — components/header.js
   Announcement bar, header (logo, search, actions),
   department navigation and the mobile menu drawer.
   Rendered into <div id="site-header"></div> on every page.
   ========================================================= */
(function (ES) {
  "use strict";

  /** The sail logo, used in the header and footer. */
  ES.logoHTML = function (variant) {
    const light = variant === "light";
    const bg = light ? "var(--gold)" : "var(--ink)";
    const fg = light ? "#0e2233" : "var(--gold)";
    return `
      <a href="${ES.url("index.html")}" class="logo${light ? " logo--light" : ""}" aria-label="Endeavour Stores home">
        <svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
          <rect width="40" height="40" rx="11" fill="${bg}"/>
          <path d="M20 7v24M20 8.5l10 17.5H20M20 12.5l-7.5 13.5H20" fill="none" stroke="${fg}" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M9 31.5c3.6 2 18.4 2 22 0" fill="none" stroke="${fg}" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span class="logo__text">Endeavour<small>STORES</small></span>
      </a>`;
  };

  function shopLink(cat) {
    return ES.url("pages/shop.html") + (cat ? "?cat=" + encodeURIComponent(cat) : "");
  }
  ES.shopLink = shopLink;

  function announceHTML() {
    return `
      <div class="announce">
        <div class="container announce__inner">
          <span>${ES.icon("track")} Free delivery in Accra &amp; Kumasi on orders over GH₵ 500</span>
          <span class="announce__right">
            <a href="${ES.url("pages/contact.html")}">Help centre</a>
            <a href="${ES.url("pages/contact.html")}#faq">Track order</a>
            <a href="tel:+233000000000">Call 0800 ENDEAVOUR</a>
          </span>
        </div>
      </div>`;
  }

  function searchHTML() {
    const currentCat = ES.param("cat") || "";
    const q = ES.param("q") || "";
    const options = ES.CATEGORIES.map(function (c) {
      return `<option value="${ES.esc(c.id)}"${c.id === currentCat ? " selected" : ""}>${ES.esc(c.id)}</option>`;
    }).join("");
    return `
      <form class="search" role="search" action="${ES.url("pages/shop.html")}" method="get" id="searchForm">
        <select name="cat" aria-label="Search department"><option value="">All departments</option>${options}</select>
        <input name="q" type="search" value="${ES.esc(q)}" placeholder="Search for sneakers, kettles, rice…" autocomplete="off" aria-label="Search products">
        <button type="submit" aria-label="Search">${ES.icon("search")}</button>
      </form>`;
  }

  function actionsHTML() {
    return `
      <nav class="header__actions" aria-label="Account and cart">
        <button class="icon-btn hide-sm" id="themeBtn" aria-label="Toggle dark mode">${ES.icon("moon", "only-light")}${ES.icon("sun", "only-dark")}</button>
        <a class="action hide-sm" href="${ES.url("pages/contact.html")}">${ES.icon("user")}<span class="action__label"><small>Need help?</small>Contact</span></a>
        <a class="action" href="${ES.url("pages/wishlist.html")}" aria-label="Wishlist">${ES.icon("heart")}<span class="badge-count" id="wishCount">0</span><span class="action__label"><small>Saved</small>Wishlist</span></a>
        <button class="action" id="cartBtn" aria-label="Open cart">${ES.icon("shop")}<span class="badge-count" id="cartCount">0</span><span class="action__label"><small id="cartTotalMini">GH₵ 0.00</small>Cart</span></button>
      </nav>`;
  }

  function catnavHTML() {
    const cat = ES.param("cat");
    const link = function (href, label, active, extra) {
      return `<a href="${href}" class="catnav__link${active ? " is-active" : ""}${extra || ""}">${label}</a>`;
    };
    return `
      <nav class="catnav" aria-label="Departments">
        <div class="container catnav__inner">
          ${link(ES.url("index.html"), "Home", ES.page === "home")}
          ${link(shopLink(), "All products", ES.page === "shop" && !cat)}
          <span class="catnav__sep"></span>
          ${ES.CATEGORIES.map(function (c) { return link(shopLink(c.id), ES.esc(c.id), ES.page === "shop" && cat === c.id); }).join("")}
          <span class="catnav__sep"></span>
          ${link(ES.url("index.html") + "#deals", "🔥 Deal of the week", false, " catnav__link--deal")}
          ${link(ES.url("pages/contact.html"), "Contact", ES.page === "contact")}
        </div>
      </nav>`;
  }

  function menuDrawerHTML() {
    const items = [
      [ES.url("index.html"), "Home"],
      [shopLink(), "All products"]
    ].concat(ES.CATEGORIES.map(function (c) { return [shopLink(c.id), c.id]; }))
     .concat([[ES.url("pages/wishlist.html"), "Wishlist"], [ES.url("pages/cart.html"), "Cart"], [ES.url("pages/contact.html"), "Contact & help"]]);
    return `
      <aside class="drawer drawer--left" id="menuDrawer" aria-label="Menu" aria-hidden="true">
        <div class="drawer__head"><strong>Menu</strong><button class="icon-btn" data-close aria-label="Close menu">${ES.icon("close")}</button></div>
        <div class="drawer__body">
          <ul class="menu-list">${items.map(function (i) { return `<li><a href="${i[0]}">${ES.esc(i[1])} <span>›</span></a></li>`; }).join("")}</ul>
          <button class="btn btn--ghost btn--block" id="themeBtnMobile" style="margin-top:20px">${ES.icon("moon", "only-light")}${ES.icon("sun", "only-dark")} Switch theme</button>
        </div>
      </aside>`;
  }

  /** Keep the cart / wishlist badges in the header up to date. */
  function updateBadges() {
    const cartCount = ES.cart.count();
    const cc = ES.$("#cartCount");
    cc.textContent = cartCount;
    cc.dataset.zero = cartCount === 0;
    ES.$("#cartTotalMini").textContent = ES.money(ES.cart.subtotal());

    const wc = ES.$("#wishCount");
    wc.textContent = ES.wishlist.count();
    wc.dataset.zero = ES.wishlist.count() === 0;
  }

  ES.header = {
    render: function () {
      const mount = ES.$("#site-header");
      if (!mount) return;
      mount.outerHTML = announceHTML() + `
        <header class="header" id="top">
          <div class="container header__inner">
            <button class="icon-btn header__menu" id="menuBtn" aria-label="Open menu">${ES.icon("menu")}</button>
            ${ES.logoHTML()}
            ${searchHTML()}
            ${actionsHTML()}
          </div>
          ${catnavHTML()}
        </header>` ;
      document.body.insertAdjacentHTML("beforeend", menuDrawerHTML());

      ES.$("#menuBtn").addEventListener("click", function () { ES.drawer.open("#menuDrawer"); });
      ES.$("#cartBtn").addEventListener("click", function () { ES.drawer.open("#cartDrawer"); });
      ES.$("#themeBtn").addEventListener("click", ES.theme.toggle);
      ES.$("#themeBtnMobile").addEventListener("click", ES.theme.toggle);

      // Drop empty fields so the address stays tidy (shop.html?q=rice)
      ES.$("#searchForm").addEventListener("submit", function (e) {
        ES.$$("select, input", e.target).forEach(function (f) { if (!f.value) f.disabled = true; });
      });

      updateBadges();
      ES.on("cart", updateBadges);
      ES.on("wishlist", updateBadges);
    }
  };
})(window.ES);
