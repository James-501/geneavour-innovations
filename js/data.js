/* =========================================================================
   Geneavour Innovations — js/data.js
   -------------------------------------------------------------------------
   ALL WEBSITE TEXT LIVES IN THIS FILE.
   To change wording, services, projects, steps or contact details, edit the
   lists below. You do not need to touch app.js for normal content changes.

   Rules when editing:
   - Keep the quotes "..." and the commas between items.
   - Icon names (e.g. "globe", "cart") must exist in js/icons.js.
   - Image files go in assets/images/.
   ========================================================================= */
(function () {
  "use strict";

  /** Makes the data read-only so other scripts can't change it by accident. */
  const deepFreeze = o => { Object.values(o).forEach(v => { if (v && typeof v === "object") deepFreeze(v); }); return Object.freeze(o); };

  /* -------------------------------------------------------------------------
     1. CONTACT DETAILS
     Phone and e-mail are joined at runtime (not written whole in the HTML) so
     simple spam bots cannot copy them from the page source.
     Privacy: only the city is shown publicly, not a home address.
     ------------------------------------------------------------------------- */
  const phoneParts = ["233", "594", "251", "418"];       // WhatsApp / phone number without "+"
  const emailParts = ["jamesappiah501", "gmail.com"];    // e-mail before and after "@"
  const CONTACT = {
    company: "Geneavour Innovations",
    name: "James Appiah",                // founder name (used on the business-card demo)
    wa: phoneParts.join(""),             // used in https://wa.me/ links
    phone: "+" + phoneParts.join(""),    // used in tel: links
    phonePretty: "+233 59 425 1418",     // how the number is displayed
    email: emailParts.join("@"),
    loc: "Takoradi, Ghana",              // public location — city only
    hours: "Open 24/7"
  };

  /* -------------------------------------------------------------------------
     2. HERO SLIDES (top of the home page) — keep to 1 or 2 strong slides.
     action format: [button text, type, value, style class]
       type "scroll" → scrolls to a section id on the page
       type "quote"  → opens the contact form (value = service to pre-select)
     ------------------------------------------------------------------------- */
  const SLIDES = [
    { img: "hero-home.svg", badge: "Engineering Tomorrow, Today",
      title: 'We build websites that help <span class="grad">businesses grow.</span>',
      text: "Professional websites, landing pages, online stores and web applications designed to help businesses establish a strong digital presence.",
      actions: [["Get Started", "scroll", "contact", "btn-primary"], ["Explore Our Work", "scroll", "projects", "btn-ghost-light"]] },
    { img: "hero-digital.svg", badge: "Live demo projects",
      title: "See what we can build for your business.",
      text: "Click through a working online store, a barbershop booking website and a digital business card.",
      actions: [["View Projects", "scroll", "projects", "btn-primary"], ["Request a Quote", "quote", "", "btn-ghost-light"]] }
  ];

  /* -------------------------------------------------------------------------
     3. SERVICES — only what we can deliver today.
     Fields: id, icon, title, short summary, bullet points (what's included)
     ------------------------------------------------------------------------- */
  const SERVICES = [
    { id: "website", icon: "globe", title: "Website Development",
      short: "Business websites, portfolio websites and corporate websites.",
      points: ["Looks great on phones, tablets and laptops", "Fast-loading pages", "WhatsApp, call and e-mail buttons", "Basic search-engine (SEO) setup"] },
    { id: "landing", icon: "target", title: "Landing Pages",
      short: "Focused one-page websites for products, services, events and campaigns.",
      points: ["One page with a clear call to action", "Eye-catching hero and sections", "WhatsApp and contact buttons that turn visitors into customers", "Quick to build and easy to share"] },
    { id: "ecommerce", icon: "cart", title: "E-commerce Websites",
      short: "Online stores, product catalogues and shopping carts.",
      points: ["Product catalogue with categories and search", "Shopping cart and wishlist", "Orders sent to you by WhatsApp", "Easy to add or update products"] },
    { id: "webapps", icon: "layout", title: "Web Applications",
      short: "Booking systems, business management tools and dashboards.",
      points: ["Online booking and request forms", "Simple tools to organise your business", "Clear dashboards and lists", "Works in any modern browser"] },
    { id: "uiux", icon: "pen", title: "UI/UX Design",
      short: "Website layouts, interface design and user experience.",
      points: ["Page layouts and wireframes", "Clean, modern interface design", "Mobile-first design", "Your brand colours and fonts"] }
  ];

  /* -------------------------------------------------------------------------
     4. TECHNOLOGIES WE USE — tap a tool on the site to see this description.
     Format: "Name": [icon, what it is, what we use it for]
     ------------------------------------------------------------------------- */
  const TOOLS = {
    "HTML5": ["file", "The standard language that structures every web page.", "Fast, accessible, search-engine-friendly pages."],
    "CSS3": ["palette", "The styling language for layouts, colours, fonts and animations.", "Designs that adapt perfectly to phones, tablets and laptops."],
    "JavaScript": ["bolt", "The programming language that makes websites interactive.", "Menus, sliders, forms, shopping carts and booking forms."],
    "Responsive Design": ["mobile", "Building pages that fit every screen size.", "Making sure your customers can use your site on any phone."],
    "Git & GitHub": ["layers", "Version control and free website hosting.", "Keeping your project safe and publishing it online."]
  };

  /* -------------------------------------------------------------------------
     5. PROJECTS / PORTFOLIO
     Be honest: label demos as "Demo project" and paid work as "Client project".
     Fields: id, name, type, image (assets/images), problem it solves,
             features, tech used, link to the live version.
     ------------------------------------------------------------------------- */
  const PROJECTS = [
    { id: "store", name: "Endeavour Stores — Online Store", type: "Demo project", img: "project-store.jpg",
      problem: "Lets a shop sell online: customers browse products, save favourites and place orders from their phone.",
      features: ["Departments & search", "Quick view", "Wishlist", "Cart & checkout"],
      tech: ["HTML", "CSS", "JavaScript"], url: "templates/endeavour-stores/index.html" },
    { id: "barber", name: "Kings Cut — Barbershop Website", type: "Demo project", img: "project-barber.jpg",
      problem: "Shows a barbershop's services and prices and lets customers book a time slot without calling.",
      features: ["Services & prices", "Photo gallery", "Appointment booking"],
      tech: ["HTML", "CSS", "JavaScript"], url: "#/demo/barber" },
    { id: "card", name: "Digital Business Card", type: "Demo project", img: "project-card.jpg",
      problem: "Replaces paper business cards with one link that people can open, save to contacts and share.",
      features: ["3D flip card", "Save contact", "Share & WhatsApp", "Colour themes"],
      tech: ["HTML", "CSS", "JavaScript"], url: "#/demo/card" }
  ];

  /* -------------------------------------------------------------------------
     6. HOW WE WORK — the 5-step process. Format: [icon, title, description]
     ------------------------------------------------------------------------- */
  const PROCESS = [
    ["chat", "Consultation", "We talk about your business, your customers and what you want the website to do."],
    ["pen", "Planning & Design", "We plan the pages and design a clean layout for your approval."],
    ["cpu", "Development", "We build the website with care so it works well on every device."],
    ["check", "Testing & Delivery", "We test everything, fix any issues and publish your site online."],
    ["wrench", "Support & Maintenance", "We stay available for updates, changes and help after launch."]
  ];

  /* -------------------------------------------------------------------------
     7. WHY CHOOSE US — format: [icon, title, description]
     ------------------------------------------------------------------------- */
  const WHY = [
    ["mobile", "Mobile-first", "Most of your customers use phones, so every site is designed for small screens first."],
    ["phone", "Direct communication", "Reach us directly on WhatsApp or by phone call — any time, 24/7."],
    ["clipboard", "Clear quotes", "You know the price and the timeline before any work begins."],
    ["heart", "Support after launch", "We help you with updates and questions after your website goes live."]
  ];

  /* -------------------------------------------------------------------------
     8. ABOUT US — mission, vision and core values
     ------------------------------------------------------------------------- */
  const ABOUT = {
    intro: [
      "Geneavour Innovations is a technology company based in Takoradi, Ghana, committed to turning ideas into practical digital solutions.",
      "We design and build professional websites, online stores and web applications that help businesses look credible online, reach more customers and serve them better.",
      "At Geneavour Innovations, we believe the future is not simply something to anticipate; it is something to create."
    ],
    mission: "To harness the power of technology and creativity to develop solutions that help individuals and businesses grow and prepare for the future.",
    vision: "To shape the future of technology and engineering by developing intelligent systems, advanced products and transformative technologies that redefine how the world operates.",
    motto: "Engineering Tomorrow, Today."
  };
  const VALUES = [
    ["bulb", "Innovation", "We challenge conventional thinking and explore new possibilities."],
    ["award", "Excellence", "We pursue quality and precision in every project."],
    ["shield", "Integrity", "We are honest, transparent and accountable."],
    ["heart", "Customer Commitment", "We put our customers' needs first."]
  ];

  /* -------------------------------------------------------------------------
     9. FEATURES a client can tick in the enquiry form. Format: [icon, label]
     ------------------------------------------------------------------------- */
  const FEATURES = [
    ["mail", "Contact form"], ["user", "Login form"], ["lock", "User accounts & authentication"],
    ["cart", "Online payments"], ["clock", "Online booking"], ["box", "Shopping cart"],
    ["layers", "Photo gallery"], ["book", "Blog / news"], ["chart", "Admin dashboard"],
    ["chat", "WhatsApp chat button"], ["share", "Social media links"], ["award", "Customer reviews"],
    ["file", "FAQ section"], ["search", "SEO (Google search)"]
  ];

  /* -------------------------------------------------------------------------
     10. FAQ (shown in the contact section). Format: [question, answer]
     ------------------------------------------------------------------------- */
  const FAQ = [
    ["How much does a website cost?", "It depends on the number of pages and features you need. Send us a message and we'll give you a clear quote."],
    ["How long does it take?", "Most business websites are ready in 1–3 weeks, depending on the size of the site and how quickly content is ready."],
    ["What do I need to provide?", "Your logo, a few photos and some information about your business. We can help you prepare the text."],
    ["Can you update my website later?", "Yes. We offer support and maintenance after your website goes live."],
    ["When can I contact you?", "Any time — we're available 24/7 on WhatsApp and by phone call."]
  ];

  /* Make everything available to app.js and demos.js as window.GI.* */
  window.GI = window.GI || {};
  Object.assign(window.GI, deepFreeze({ CONTACT, SLIDES, SERVICES, TOOLS, PROJECTS, PROCESS, WHY, ABOUT, VALUES, FEATURES, FAQ }));
})();
