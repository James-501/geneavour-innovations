GENEAVOUR INNOVATIONS — WEBSITE
Websites that help businesses grow · Engineering Tomorrow, Today.
=====================================================================

A one-page business website built with plain HTML, CSS and JavaScript.
No frameworks, no build step, no database. It runs anywhere that can serve
static files (GitHub Pages, Netlify, cPanel, etc.).

---------------------------------------------------------------------
HOW TO OPEN
---------------------------------------------------------------------
  Double-click index.html, or upload the whole folder to a web host.

---------------------------------------------------------------------
PAGE SECTIONS (top to bottom)
---------------------------------------------------------------------
  Home (hero)  ·  About Us  ·  Services  ·  Projects  ·  How We Work
  ·  Why Choose Us  ·  Contact (WhatsApp, email, enquiry form, FAQ)

  Link straight to a section with #/<name>, e.g. index.html#/contact
  Pre-select a service in the form: index.html#/contact/Website%20Development

---------------------------------------------------------------------
FOLDER STRUCTURE
---------------------------------------------------------------------
  index.html            Page shell: header, side menu, footer
  css/style.css         All styles (colours at the top; night mode included)
  js/data.js            ALL TEXT: contacts, services, projects, process, FAQ
  js/app.js             Builds the page, menu, slider, form, settings
  js/demos.js           Barbershop & business-card demo sites
  js/icons.js           Line icons used across the site
  js/theme-init.js      Applies night mode before the page appears
  assets/images/        Logo, favicons, hero backgrounds, project screenshots
  templates/endeavour-stores/   Online-store demo (separate mini site)
  .htaccess / _headers  Extra security headers for Apache or Netlify hosting

---------------------------------------------------------------------
COMMON CHANGES
---------------------------------------------------------------------
  Change any text ............ js/data.js (each part is labelled 1–9)
  Add a service .............. js/data.js → SERVICES (copy an entry)
  Add a portfolio project .... put a screenshot (about 960×450) in
                               assets/images/, then add an entry to
                               PROJECTS in js/data.js
  Change contact details ..... js/data.js → CONTACT
  Change colours ............. css/style.css → :root (--primary, --accent)
  Reorder page sections ...... js/app.js → landingPage()

  After editing CSS or JS, raise the ?v=7 number in index.html (e.g. ?v=8)
  so visitors' browsers load the new version.

---------------------------------------------------------------------
HOW THE ENQUIRY FORM WORKS
---------------------------------------------------------------------
  Nothing is stored on the website. When a visitor presses
  "Send via WhatsApp" (or "Send via Email"), their WhatsApp / email app
  (Gmail app on most phones, Gmail website on computers) opens with the message already written, addressed to the number and
  email in js/data.js. The form checks every field, has a hidden spam-bot
  trap and a short wait between sends.

---------------------------------------------------------------------
SECURITY & PRIVACY
---------------------------------------------------------------------
  - Content-Security-Policy: only this site's own files can run.
  - Visitor input is validated and escaped before being shown or sent.
  - Only the city (Takoradi, Ghana) is shown publicly — no home address.
  - Phone and email are joined by script, so simple bots can't scrape them.
  - No passwords, keys or database: nothing secret is stored in the code.

---------------------------------------------------------------------
CONTACT
---------------------------------------------------------------------
  Geneavour Innovations · Takoradi, Ghana · WhatsApp +233 59 425 1418
