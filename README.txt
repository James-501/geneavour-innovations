GENEAVOUR INNOVATIONS — WEBSITE
Engineering Tomorrow, Today.
=================================================

HOW TO OPEN
  Double-click index.html to view the site in your browser.

FOLDER STRUCTURE
  index.html              Main page (header, sidebar, footer, page container)
  css/style.css           All styles: light theme, night mode, animations, mobile layout
  js/theme-init.js        Applies saved settings (night mode etc.) before the page shows
  js/icons.js             The SVG icon set used across the site
  js/data.js              ALL TEXT CONTENT: contacts, divisions, services, tools, FAQs, slides
  js/demos.js             The 3 live templates (ShopNova store, Kings Cut barbershop, business card)
  js/app.js               Pages, sidebar, settings, slider, forms and security helpers
  assets/images/          Your logo (logo-full.png, logo-mark.png), favicons and banner images
  templates/endeavour-stores/  Full online-store template (shop, cart, wishlist, checkout with MoMo & Visa)
                          Products are edited in templates/endeavour-stores/scripts/data/products.js
  .htaccess               Security headers for Apache/cPanel hosting
  _headers                Security headers for Netlify / Cloudflare Pages hosting

EDITING CONTENT
  Open js/data.js in any text editor (VS Code, Notepad++).
  - Tools descriptions, quote-page FAQ and feature options are also in js/data.js.
  - To make a division ACTIVE, change  active: false  to  active: true
  - Change text, services, tools or FAQs in the same file.

PUTTING IT ONLINE
  Upload the whole folder (keep the structure) to your host, e.g.
  cPanel public_html, Netlify (drag & drop the folder) or GitHub Pages.
  Use HTTPS. The .htaccess / _headers files add extra security automatically.

SECURITY FEATURES
  - Content-Security-Policy: only the site's own files can run (blocks injected scripts).
  - All visitor input is validated and escaped before being shown or sent.
  - Forms send through WhatsApp / email only; nothing is stored on the website.
  - Spam-bot trap (hidden field) and a short cooldown between submissions.
  - Saved settings are checked against an allowed list before use.
  - External links open with rel="noopener noreferrer".
  - Email & phone are assembled by script, not written in the HTML, to deter scraping bots.
  NOTE: This is a static website with no passwords, logins, API keys or database,
  so there are no secret credentials in the code that could leak.

CONTACT
  James Appiah · +233 59 425 1418 · Esikafoambantem No. 1, Takoradi
