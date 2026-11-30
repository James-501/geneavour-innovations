/* =========================================================
   Endeavour Stores — components/footer.js
   Site footer. Rendered into <div id="site-footer"></div>.
   ========================================================= */
(function (ES) {
  "use strict";

  function footerHTML() {
    const shopLinks = ES.CATEGORIES.map(function (c) {
      return `<li><a href="${ES.shopLink(c.id)}">${ES.esc(c.id)}</a></li>`;
    }).join("");
    const help = ES.url("pages/contact.html");

    return `
      <footer class="footer">
        <div class="container footer__grid">
          <div class="footer__brand">
            ${ES.logoHTML("light")}
            <p>Your trusted marketplace for quality everyday goods. Proudly serving homes and businesses across Ghana.</p>
            <a class="whatsapp" href="${help}"><img src="${ES.url("icons/whatsapp.svg")}" alt="" width="22" height="22"> Chat with us on WhatsApp</a>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>${shopLinks}</ul>
          </div>
          <div>
            <h4>Customer care</h4>
            <ul>
              <li><a href="${ES.url("pages/cart.html")}">Your cart</a></li>
              <li><a href="${ES.url("pages/wishlist.html")}">Wishlist</a></li>
              <li><a href="${help}#faq">Delivery information</a></li>
              <li><a href="${help}#faq">Returns &amp; refunds</a></li>
              <li><a href="${help}">Contact us</a></li>
            </ul>
          </div>
          <div>
            <h4>Visit us</h4>
            <ul class="contact-list">
              <li>${ES.icon("pin")} 14 Liberation Road, Accra</li>
              <li>${ES.icon("phone")} 0800 ENDEAVOUR</li>
              <li>${ES.icon("mail")} hello@endeavourstores.com</li>
              <li>${ES.icon("clock")} Mon–Sat, 8:00am – 8:00pm</li>
            </ul>
          </div>
        </div>
        <div class="container footer__bottom">
          <span>© ${new Date().getFullYear()} Endeavour Stores. All rights reserved.</span>
          <span class="pay-methods"><span>MTN MoMo</span><span>Telecel Cash</span><span>Visa</span><span>Mastercard</span><span>Cash on delivery</span></span>
        </div>
      </footer>`;
  }

  ES.footer = {
    render: function () {
      const mount = ES.$("#site-footer");
      if (mount) mount.outerHTML = footerHTML();
    }
  };
})(window.ES);
