/* =========================================================================
   Geneavour Innovations — js/app.js
   -------------------------------------------------------------------------
   Builds the one-page landing site from the content in js/data.js.

   PAGE SECTIONS (in order, each has an id you can link to):
     #home      hero slider
     #about     who we are, mission, vision, values
     #services  the 4 services + technologies
     #projects  portfolio / live demos
     #process   how we work (5 steps)
     #why       why choose us
     #contact   WhatsApp, e-mail, enquiry form, FAQ

   ADDRESSES (hash routes):
     #/home, #/about, #/services, #/projects, #/process, #/contact
         → show the landing page and scroll to that section
     #/contact/<service>  → contact form with that service pre-selected
     #/demo/barber, #/demo/card → small demo sites (see js/demos.js)

   FILE MAP:
     1. Helpers & security      6. Landing page sections
     2. Display settings        7. Hero slider
     3. Toast & pop-up modal    8. Enquiry form (validation + sending)
     4. Side menu               9. Router (which page to show)
     5. Header & footer        10. Global click / keyboard handling
   ========================================================================= */
(function () {
  "use strict";
  const GI = window.GI;
  const { CONTACT: C, SLIDES, SERVICES, PROJECTS, PROCESS, WHY, ABOUT, VALUES, FEATURES, FAQ, ICON, Demos } = GI;

  /* =======================================================================
     1. HELPERS & SECURITY
     ======================================================================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /** Escape text before inserting it into HTML (stops script injection). */
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;", "=": "&#61;", "/": "&#47;" };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"'`=\/]/g, c => ESC[c]);

  /** Strip control characters / angle brackets from visitor input and cap its length. */
  const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u0009\u000B-\u001F\u007F<>]/g, " ").trim().slice(0, max);

  /** Inline SVG icon by name (see js/icons.js). */
  const ic = (name, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ICON.box}</svg>`;

  const IMG = "assets/images/";
  const bgStyle = img => `style="background-image:url('${IMG}${img}')"`;
  const waUrl = text => "https://wa.me/" + C.wa + (text ? "?text=" + encodeURIComponent(text) : "");
  /* E-MAIL LINKS
     Phones:    a mailto: link opens the phone's e-mail app (the Gmail app on most
                Android phones) with the address, subject and message filled in.
                Gmail's website ignores pre-filled messages on phones, so it is not used there.
     Computers: Gmail opens in a new browser tab with everything filled in. */
  const IS_PHONE = /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  const DEFAULT_SUBJECT = "Website enquiry", DEFAULT_BODY = "Hello Geneavour Innovations,\n\n";
  const gmailUrl = (subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) =>
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(C.email) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  const mailtoUrl = (subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) =>
    "mailto:" + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  /** href + target attributes for an e-mail link, right for the visitor's device. */
  const emailLink = () => IS_PHONE ? `href="${mailtoUrl()}"` : `href="${gmailUrl()}" target="_blank" rel="noopener noreferrer"`;
  /** Open a new e-mail with the given subject/body on any device. */
  function openEmail(subject, body) {
    if (IS_PHONE) location.href = mailtoUrl(subject, body);
    else openExternal(gmailUrl(subject, body));
  }
  /** Open an outside link safely in a new tab. */
  const openExternal = url => { const w = window.open(url, "_blank", "noopener,noreferrer"); if (w) w.opener = null; };
  /** Section header (small label, title, optional intro). */
  const sectionHead = (eyebrow, title, lead) => `<div class="center reveal"><span class="eyebrow">${eyebrow}</span><h2 class="section-title">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
  /** Small stagger so cards appear one after another. */
  const delay = i => `style="--d:${(i % 4) * 0.08}s"`;

  /* =======================================================================
     2. DISPLAY SETTINGS (night mode, animations, text size)
     Saved in the visitor's browser only. Values are checked against an
     allowed list before use.
     ======================================================================= */
  const PREF_KEY = "gi-prefs";
  const DEFAULTS = Object.freeze({ theme: "light", motion: "on", size: "m", accent: "brand", contrast: "off", wa: "on" });
  const ALLOWED = Object.freeze({
    theme: ["light", "dark", "auto"],              // auto = follow the phone/computer setting
    motion: ["on", "off"],                         // animations
    size: ["s", "m", "l"],                         // text size
    accent: ["brand", "teal", "indigo", "emerald"],// button & highlight colour
    contrast: ["off", "on"],                       // high-contrast text and borders
    wa: ["on", "off"]                              // floating WhatsApp button
  });
  const ACCENTS = { brand: "#1d4fc4", teal: "#0e7490", indigo: "#4f46e5", emerald: "#047857" };
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  /** The theme actually shown ("auto" resolves to light or dark). */
  const shownTheme = () => prefs.theme === "auto" ? (darkQuery && darkQuery.matches ? "dark" : "light") : prefs.theme;
  function loadPrefs() {
    const p = { ...DEFAULTS };
    if (document.documentElement.classList.contains("no-motion")) p.motion = "off";
    try {
      const raw = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      Object.keys(ALLOWED).forEach(k => { if (ALLOWED[k].includes(raw[k])) p[k] = raw[k]; });
    } catch (e) { /* storage blocked — use defaults */ }
    return p;
  }
  let prefs = loadPrefs();
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ } };
  function applyPrefs() {
    const r = document.documentElement;
    r.dataset.theme = shownTheme(); r.dataset.accent = prefs.accent; r.dataset.size = prefs.size;
    r.dataset.contrast = prefs.contrast; r.dataset.wa = prefs.wa;
    r.classList.toggle("no-motion", prefs.motion === "off");
    const dark = shownTheme() === "dark", tt = $("#sbTheme");
    tt.innerHTML = ic(dark ? "sun" : "moon") + `<span>${dark ? "Light mode" : "Night mode"}</span>`;
    tt.setAttribute("aria-pressed", dark);
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = dark ? "#0a1020" : "#ffffff";
    syncSettingsUI();
  }
  function setPref(key, value) {
    if (!ALLOWED[key] || !ALLOWED[key].includes(value)) return;
    prefs[key] = value; savePrefs(); applyPrefs();
    if (key === "motion") Slider.restart();
  }

  /** Re-apply when the device switches light/dark (only matters for "Auto"). */
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", () => { if (prefs.theme === "auto") applyPrefs(); });

  /** Share the website with the phone's share sheet (or copy the link on computers). */
  async function shareSite() {
    const url = location.origin + location.pathname;
    if (navigator.share) { try { await navigator.share({ title: C.company, text: "Professional websites from Geneavour Innovations", url }); } catch (e) { /* cancelled */ } }
    else copyLink();
  }
  async function copyLink() {
    const url = location.origin + location.pathname;
    try { await navigator.clipboard.writeText(url); toast("🔗 Website link copied"); }
    catch (e) { toast("Link: " + url); }
  }

  /* =======================================================================
     3. TOAST MESSAGE & POP-UP MODAL
     ======================================================================= */
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3000);
  }
  let lastFocus = null;
  function openModal(html, label = "Dialog") {
    lastFocus = document.activeElement;
    const m = $("#modal");
    m.innerHTML = `<button class="icon-btn close" data-close aria-label="Close">${ic("x")}</button>` + html;
    m.setAttribute("aria-label", label); m.classList.remove("modal--wide");
    $("#overlay").classList.add("open"); $("#overlay").setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    setTimeout(() => { const f = m.querySelector(".btn"); (f || m).focus({ preventScroll: true }); }, 90);
  }
  function closeModal() {
    const o = $("#overlay"); if (!o.classList.contains("open")) return;
    o.classList.remove("open"); o.setAttribute("aria-hidden", "true");
    if (!$("#sidebar").classList.contains("open")) document.body.classList.remove("locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  /** Keep keyboard focus inside an open modal / side menu. */
  function trapFocus(e, box) {
    const f = $$('a[href],button:not([disabled]),input:not(.hp),select,textarea,[tabindex="0"]', box).filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* =======================================================================
     4. SIDE MENU (opens from the ☰ button)
     ======================================================================= */
  const NAV = [["home", "home", "Home"], ["about", "users", "About Us"], ["services", "layers", "Services"], ["projects", "box", "Projects"], ["process", "activity", "How We Work"], ["contact", "mail", "Contact"]];

  function buildSidebar() {
    $("#sbMenu").innerHTML = `<nav aria-label="Sidebar navigation">
      ${NAV.map(([id, icon, label]) => `<a class="sb-link" href="#/${id}" data-section="${id}">${ic(icon)}<span>${label}</span></a>`).join("")}</nav>
      <div class="sb-label">Quick actions</div>
      <button class="btn btn-primary btn-block" type="button" data-quote>${ic("file")} Request a Quote</button>
      <a class="btn btn-outline btn-block" style="margin-top:10px" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} Chat on WhatsApp</a>`;
    $("#sbSettings").innerHTML = `
      <button class="sb-back" type="button" data-tab="menu">${ic("chevL")} Back to menu</button>
      <div class="sb-label">Appearance</div>
      <div class="set-block"><div class="lbl"><span class="set-ic">${ic("moon")}</span><div><b>Theme</b><small>Light, dark, or follow your device</small></div></div>
        <div class="seg seg--full" role="group" aria-label="Theme">${[["light", "sun", "Light"], ["dark", "moon", "Dark"], ["auto", "mobile", "Auto"]].map(([v, i, l]) => `<button type="button" data-themeopt="${v}">${ic(i)} ${l}</button>`).join("")}</div></div>
      <div class="set-block"><div class="lbl"><span class="set-ic">${ic("palette")}</span><div><b>Accent colour</b><small>Buttons and highlights</small></div></div>
        <div class="swatches">${Object.entries(ACCENTS).map(([k, c]) => `<button type="button" data-accent="${k}" aria-label="${k} colour" title="${k}" style="background:${c}"></button>`).join("")}</div></div>
      <div class="set-block"><div class="lbl"><span class="set-ic">${ic("type")}</span><div><b>Text size</b><small>Make reading easier</small></div></div>
        <div class="seg seg--full" role="group" aria-label="Text size">${["s", "m", "l"].map(s => `<button type="button" data-size="${s}" aria-label="Text size ${s.toUpperCase()}">${{ s: "A-", m: "A", l: "A+" }[s]}</button>`).join("")}</div></div>
      <div class="sb-label">Accessibility</div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("eye")}</span><div><b>High contrast</b><small>Stronger text and borders</small></div></div>
        <label class="switch"><input type="checkbox" id="setContrast" aria-label="High contrast"><span></span></label></div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("motion")}</span><div><b>Animations</b><small>Motion & slide effects</small></div></div>
        <label class="switch"><input type="checkbox" id="setMotion" aria-label="Animations"><span></span></label></div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("chat")}</span><div><b>WhatsApp button</b><small>Floating chat button</small></div></div>
        <label class="switch"><input type="checkbox" id="setWa" aria-label="Show WhatsApp button"><span></span></label></div>
      <div class="sb-label">Share</div>
      <div class="set-actions"><button class="btn btn-outline btn-sm" type="button" id="shareSite">${ic("share")} Share site</button><button class="btn btn-outline btn-sm" type="button" id="copyLink">${ic("clipboard")} Copy link</button></div>
      <button class="btn btn-outline btn-block" type="button" id="resetPrefs" style="margin-top:14px">${ic("refresh")} Reset to default</button>
      <p class="secure-note" style="margin-top:16px">${ic("lock")} Settings are saved only on this device.</p>`;
    syncSettingsUI();
  }
  function syncSettingsUI() {
    if (!$("#setMotion")) return;
    $("#setMotion").checked = prefs.motion === "on";
    $("#setContrast").checked = prefs.contrast === "on";
    $("#setWa").checked = prefs.wa === "on";
    $$("#sbSettings [data-themeopt]").forEach(b => { const on = b.dataset.themeopt === prefs.theme; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $$("#sbSettings [data-accent]").forEach(b => { const on = b.dataset.accent === prefs.accent; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    $$("#sbSettings button[data-size]").forEach(b => { const on = b.dataset.size === prefs.size; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  }
  /** Show the menu list or the settings panel inside the side menu. */
  function setTab(tab) {
    $("#sbMenu").hidden = tab !== "menu"; $("#sbSettings").hidden = tab !== "settings";
    $("#sbSettingsBtn").setAttribute("aria-pressed", tab === "settings");
  }
  function openSidebar(tab = "menu") {
    setTab(tab);
    const sb = $("#sidebar"); sb.inert = false; sb.classList.add("open"); sb.setAttribute("aria-hidden", "false");
    $("#backdrop").classList.add("open"); $("#openSidebar").setAttribute("aria-expanded", "true");
    document.body.classList.add("locked");
    setTimeout(() => $("#closeSidebar").focus({ preventScroll: true }), 120);
  }
  function closeSidebar() {
    const sb = $("#sidebar"); if (!sb.classList.contains("open")) return;
    sb.classList.remove("open"); sb.setAttribute("aria-hidden", "true"); sb.inert = true;
    $("#backdrop").classList.remove("open"); $("#openSidebar").setAttribute("aria-expanded", "false");
    if (!$("#overlay").classList.contains("open")) document.body.classList.remove("locked");
  }

  /* =======================================================================
     5. HEADER NAVIGATION & FOOTER
     ======================================================================= */
  function buildChrome() {
    $("#mainNav").innerHTML = NAV.map(([id, , label]) => `<li><a class="nl" href="#/${id}" data-section="${id}">${label}</a></li>`).join("");
    $("#footLinks").innerHTML = NAV.map(([id, , label]) => `<li><a href="#/${id}" data-section="${id}">${label}</a></li>`).join("");
    $("#footServices").innerHTML = SERVICES.map(s => `<li><a href="#/services" data-section="services">${s.title}</a></li>`).join("");
    $("#footContact").innerHTML = `
      <li><a href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp ${C.phonePretty}</a></li>
      <li><a ${emailLink()}>${ic("mail")} ${esc(C.email)}</a></li>
      <li><a href="tel:${C.phone}">${ic("phone")} Call ${C.phonePretty}</a></li>
      <li><a href="#/contact" data-section="contact">${ic("pin")} ${C.loc}</a></li>`;
    $("#sbFoot").innerHTML = `<a class="btn btn-outline btn-sm" href="tel:${C.phone}">${ic("phone")} Call</a><a class="btn btn-outline btn-sm" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp</a>`;
    $("#waFloat").href = waUrl("Hello Geneavour Innovations, I'd like to ask about a website.");
    $("#yr").textContent = new Date().getFullYear();
  }

  /* =======================================================================
     6. LANDING PAGE SECTIONS
     Each function returns the HTML for one section. Change the order in
     landingPage() to rearrange the page.
     ======================================================================= */

  /** Numbers strip under the hero. */
  const statsBlock = () => `<div class="container stats-wrap"><div class="stats reveal">
    ${[["layers", SERVICES.length, "", "Core services"], ["box", PROJECTS.length, "", "Live demo projects"], ["activity", PROCESS.length, "", "Step clear process"], ["chat", 24, "/7", "WhatsApp enquiries"]]
      .map(s => `<div class="stat"><span class="set-ic">${ic(s[0])}</span><div><b data-count="${s[1]}" data-suffix="${s[2]}">0</b><span>${s[3]}</span></div></div>`).join("")}</div></div>`;

  /** About Us: intro, mission, vision, motto and values. */
  const aboutBlock = () => `<section id="about"><div class="container about-grid">
    <div class="reveal"><span class="eyebrow">About us</span><h2 class="section-title">About Geneavour Innovations</h2>
      ${ABOUT.intro.slice(0, -1).map(p => `<p>${p}</p>`).join("")}
      <div class="quote">“${ABOUT.intro[ABOUT.intro.length - 1]}”</div>
      <h3 class="values-title">Our Core Values</h3>
      <div class="values-mini">${VALUES.map(v => `<div>${ic(v[0])}<span><b>${v[1]}</b>${v[2]}</span></div>`).join("")}</div></div>
    <div class="mv">
      <div class="card reveal"><h3><span class="set-ic">${ic("target")}</span>Our Mission</h3><p>${ABOUT.mission}</p></div>
      <div class="card reveal" style="--d:.1s"><h3><span class="set-ic">${ic("eye")}</span>Our Vision</h3><p>${ABOUT.vision}</p></div>
      <div class="card motto-card reveal" style="--d:.2s"><h3><span class="set-ic">${ic("bolt")}</span>Our Motto</h3><p style="font-size:1.3rem;font-weight:700">${ABOUT.motto}</p></div>
    </div></div></section>`;

  /* ---------- Services explorer ----------
     Left: a list of services (tabs). Right: details of the selected one.
     On phones the list becomes a row of swipeable buttons above the details. */
  const SVC_COLOURS = ["#1d4fc4", "#f47b20", "#0d9488", "#7c3aed", "#16a34a"];
  /** Which demo project shows each service in action (by service id). */
  const SVC_EXAMPLE = { website: "barber", landing: "card", ecommerce: "store", webapps: "barber" };
  let svxIndex = 0;

  function svxPanel(i) {
    const s = SERVICES[i], col = SVC_COLOURS[i % SVC_COLOURS.length];
    const ex = PROJECTS.find(p => p.id === SVC_EXAMPLE[s.id]);
    const exBtn = ex ? (ex.url.startsWith("#")
      ? `<a class="btn btn-outline" href="${ex.url}" data-go="${ex.url.slice(2)}">${ic("eye")} See an example</a>`
      : `<a class="btn btn-outline" href="${ex.url}">${ic("eye")} See an example</a>`) : "";
    return `<div class="svx-body" style="--c:${col}">
      <div class="svx-top"><span class="svx-big">${ic(s.icon)}</span><span class="svx-num">${String(i + 1).padStart(2, "0")} / ${String(SERVICES.length).padStart(2, "0")}</span></div>
      <h3>${s.title}</h3><p class="svx-lead">${s.short}</p>
      <p class="svx-label">What's included</p>
      <ul class="svx-points">${s.points.map(p => `<li>${ic("check")}<span>${p}</span></li>`).join("")}</ul>
      <div class="svx-actions"><button class="btn btn-primary" type="button" data-quote="${s.title}">Request a quote ${ic("arrowR")}</button>${exBtn}</div>
      <div class="svx-nav"><button type="button" class="icon-btn" data-svxstep="-1" aria-label="Previous service">${ic("chevL")}</button><button type="button" class="icon-btn" data-svxstep="1" aria-label="Next service">${ic("chevR")}</button></div>
    </div>`;
  }
  /** Switch the explorer to service number i. */
  function showService(i, focusTab) {
    svxIndex = (i + SERVICES.length) % SERVICES.length;
    $$(".svx-tab").forEach((b, k) => { const on = k === svxIndex; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    const panel = $("#svxPanel"); panel.innerHTML = svxPanel(svxIndex);
    const tab = $$(".svx-tab")[svxIndex];
    if (tab) { tab.scrollIntoView({ block: "nearest", inline: "center", behavior: prefs.motion === "on" ? "smooth" : "auto" }); if (focusTab) tab.focus({ preventScroll: true }); }
  }

  const servicesBlock = () => `<section id="services" class="section-soft"><div class="container">
    ${sectionHead("Our services", "What we can build for you", "Choose a service to see what's included.")}
    <div class="svx reveal">
      <div class="svx-tabs" role="tablist" aria-label="Services">${SERVICES.map((s, i) => `<button class="svx-tab ${i ? "" : "on"}" type="button" role="tab" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-svx="${i}" style="--c:${SVC_COLOURS[i % SVC_COLOURS.length]}">
        <span class="svx-ic">${ic(s.icon)}</span><span class="svx-txt"><b>${s.title}</b><small>${s.short}</small></span>${ic("chevR", "svx-chev")}</button>`).join("")}</div>
      <div class="svx-panel" id="svxPanel" role="tabpanel" aria-live="polite">${svxPanel(0)}</div>
    </div></div></section>`;

  /** Projects: screenshot, demo label, problem solved, features, technologies, live link. */
  const projectsBlock = () => `<section id="projects"><div class="container">
    ${sectionHead("Our projects", "See our work in action", "Live demonstration projects you can click through. These are demos, not paid client projects.")}
    <div class="grid g3" style="margin-top:30px">${PROJECTS.map((p, i) => {
      const external = !p.url.startsWith("#");
      return `<article class="card project reveal" ${delay(i)}>
        <button class="project__shot" type="button" data-preview="${p.id}" aria-label="Preview ${esc(p.name)}"><img src="${IMG}${p.img}" alt="Screenshot of ${esc(p.name)}" loading="lazy" width="960" height="450"><span class="project__open">${ic("search")} Quick preview</span></button>
        <div class="project__body"><span class="tag tag-soon">${p.type}</span><h3>${p.name}</h3>
          <p><b>Problem it solves:</b> ${p.problem}</p>
          <ul class="project__features">${p.features.map(f => `<li>${ic("check")}${f}</li>`).join("")}</ul>
          <div class="mini-tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
          <div class="row"><a class="btn btn-primary btn-sm" href="${p.url}" ${external ? "" : `data-go="${p.url.slice(2)}"`}>View Live Demo ${ic("external")}</a>
          <button class="btn btn-outline btn-sm" type="button" data-quote="${p.id === "store" ? "E-commerce Websites" : "Website Development"}">Get one like this</button></div></div></article>`;
    }).join("")}</div></div></section>`;

  /** How we work: the 5-step process. */
  const processBlock = () => `<section id="process" class="section-soft"><div class="container">
    ${sectionHead("How we work", "From first chat to launch — and beyond", "A simple, clear process that keeps you informed at every step.")}
    <div class="process" style="margin-top:34px">${PROCESS.map((s, i) => `<div class="step reveal" ${delay(i)}><div class="bubble">${ic(s[0])}<span class="step-n">${i + 1}</span></div><h4>${s[1]}</h4><p>${s[2]}</p></div>`).join("")}</div>
    <div class="process-cta reveal"><div><b>Ready for step 1?</b><span>Book a consultation and tell us about your business.</span></div>
      <a class="btn btn-primary" href="${waUrl("Hello Geneavour Innovations, I'd like to book a consultation about a website.")}" target="_blank" rel="noopener noreferrer">${ic("chat")} Book on WhatsApp</a>
      <a class="btn btn-outline" href="tel:${C.phone}">${ic("phone")} Call us</a></div></div></section>`;

  /** Why choose us. */
  const whyBlock = () => `<section id="why"><div class="container">
    ${sectionHead("Why choose us", "A partner who cares about your results")}
    <div class="grid g4" style="margin-top:30px">${WHY.map((w, i) => `<div class="card reveal" ${delay(i)}><div class="ico">${ic(w[0])}</div><h3>${w[1]}</h3><p>${w[2]}</p></div>`).join("")}</div></div></section>`;

  /** Contact: WhatsApp, e-mail, call, location + short enquiry form + FAQ. */
  const contactBlock = () => `<section id="contact" class="section-soft"><div class="container">
    ${sectionHead("Contact us", "Let's build your website", "WhatsApp us, call us, send an e-mail, or fill in the short form below. We're available 24/7.")}
    <div class="contact-grid" style="margin-top:30px">
      <div class="cinfo">
        <a class="citem citem--wa reveal" href="${waUrl("Hello Geneavour Innovations, I'd like to ask about a website.")}" target="_blank" rel="noopener noreferrer"><span class="set-ic">${ic("chat")}</span><div><small>WhatsApp (fastest)</small><b>${C.phonePretty}</b></div>${ic("arrowR", "go-arrow")}</a>
        <div class="citem citem--split reveal" style="--d:.05s"><a class="citem__link" ${emailLink()}><span class="set-ic">${ic("mail")}</span><div><small>Email</small><b>${esc(C.email)}</b></div></a>
          <button class="copy-btn" type="button" data-copy="${esc(C.email)}" aria-label="Copy email address" title="Copy">${ic("clipboard")}</button></div>
        <div class="citem citem--split reveal" style="--d:.1s"><a class="citem__link" href="tel:${C.phone}"><span class="set-ic">${ic("phone")}</span><div><small>Phone call · 24/7</small><b>${C.phonePretty}</b></div></a>
          <button class="copy-btn" type="button" data-copy="${C.phonePretty}" aria-label="Copy phone number" title="Copy">${ic("clipboard")}</button></div>
        <div class="citem reveal" style="--d:.15s"><span class="set-ic">${ic("pin")}</span><div><small>Location</small><b>${C.loc}</b></div></div>
        <div class="citem reveal" style="--d:.2s"><span class="set-ic">${ic("clock")}</span><div><small>Working hours</small><b>${C.hours}</b></div></div>
      </div>
      <div class="card reveal" id="enquiryCard">${enquiryForm()}</div>
    </div>
    <div class="faq" style="margin-top:40px"><h3 class="center" style="margin-bottom:18px">Frequently asked questions</h3>
      ${FAQ.map(f => `<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">${f[0]}<span class="pm">${ic("plus")}</span></button><div class="faq-a">${f[1]}</div></div>`).join("")}</div>
    </div></section>`;

  /** The whole landing page — reorder these lines to reorder the page. */
  const landingPage = () => sliderHTML() + statsBlock() + aboutBlock() + servicesBlock() + projectsBlock() + processBlock() + whyBlock() + contactBlock();

  /** Demo page wrapper (barbershop / business card). */
  function demoPage(id) {
    const p = PROJECTS.find(x => x.id === id);
    return `<div class="demo-bar"><div class="container"><div class="dots"><i style="background:#ef4444"></i><i style="background:#f59e0b"></i><i style="background:#22c55e"></i>&nbsp; Live demo · ${p.name}</div>
      <div class="hero-actions" style="gap:8px"><a class="btn btn-outline btn-sm" href="#/projects" data-section="projects">${ic("chevL")} Back to projects</a><button class="btn btn-primary btn-sm" type="button" data-quote="Website Development">Get one like this</button></div></div></div>
      <div class="demo-wrap">${Demos.html[id]()}</div>`;
  }

  /* =======================================================================
     7. HERO SLIDER (arrows, dots, swipe, keyboard, auto-play)
     ======================================================================= */
  function sliderHTML() {
    const btn = ([label, type, val, style]) => type === "scroll"
      ? `<a class="btn ${style}" href="#/${val}" data-section="${val}">${label} ${ic("arrowR")}</a>`
      : `<button class="btn ${style}" type="button" data-quote="${val}">${label} ${ic("arrowR")}</button>`;
    const many = SLIDES.length > 1;
    return `<section class="hero-slider" id="home" aria-roledescription="carousel" aria-label="Highlights" tabindex="0">
      <div class="slides">${SLIDES.map((s, k) => `<div class="slide ${k ? "" : "active"}" ${bgStyle(s.img)} role="group" aria-roledescription="slide" aria-label="${k + 1} of ${SLIDES.length}" ${k ? 'aria-hidden="true"' : ""}>
        <div class="container slide-inner"><span class="pill anim"><i class="dotlive"></i>${s.badge}</span>
          ${k ? `<h2 class="anim">${s.title}</h2>` : `<h1 class="anim">${s.title}</h1>`}<p class="anim">${s.text}</p>
          <div class="hero-actions anim">${s.actions.map(btn).join("")}</div></div></div>`).join("")}</div>
      ${many ? `<button class="sl-arrow prev" type="button" aria-label="Previous slide">${ic("chevL")}</button><button class="sl-arrow next" type="button" aria-label="Next slide">${ic("chevR")}</button>
      <div class="sl-dots">${SLIDES.map((_, k) => `<button type="button" aria-label="Go to slide ${k + 1}" class="${k ? "" : "on"}" data-slide="${k}"></button>`).join("")}</div><div class="sl-progress"><i></i></div>` : ""}</section>`;
  }
  const Slider = (() => {
    let i = 0, timer = null, root = null, paused = false;
    const DUR = 7000; // milliseconds per slide
    function show(n) {
      const slides = $$(".slide", root); if (slides.length < 2) return;
      i = (n + slides.length) % slides.length;
      $(".slides", root).style.transform = `translateX(-${i * 100}%)`;
      slides.forEach((s, k) => { s.classList.toggle("active", k === i); s.setAttribute("aria-hidden", k !== i); s.inert = k !== i; });
      $$(".sl-dots button", root).forEach((d, k) => d.classList.toggle("on", k === i));
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (!root || !document.body.contains(root) || !$(".sl-progress", root)) return;
      const bar = $(".sl-progress i", root); bar.classList.remove("run"); void bar.offsetWidth;
      if (prefs.motion === "off" || paused) return;
      bar.style.setProperty("--dur", DUR + "ms"); bar.classList.add("run");
      timer = setTimeout(() => show(i + 1), DUR);
    }
    function init() {
      root = $("#home"); i = 0; paused = false; clearTimeout(timer);
      if (!root || SLIDES.length < 2) return;
      $$(".slide", root).forEach((s, k) => { s.inert = k !== 0; });
      $(".prev", root).addEventListener("click", () => show(i - 1));
      $(".next", root).addEventListener("click", () => show(i + 1));
      $(".sl-dots", root).addEventListener("click", e => { const b = e.target.closest("[data-slide]"); if (b) show(Number(b.dataset.slide)); });
      root.addEventListener("mouseenter", () => { paused = true; restart(); });
      root.addEventListener("mouseleave", () => { paused = false; restart(); });
      root.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); });
      let x0 = null;
      root.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      root.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) show(i + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
      restart();
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else restart(); });
    return { init, restart, stop: () => { clearTimeout(timer); root = null; } };
  })();

  /* =======================================================================
     8. ENQUIRY FORM
     Nothing is stored on the website. "Send" opens WhatsApp (or the
     visitor's e-mail app) with the message already written.
     Protection: input validation, hidden spam-bot trap, 8-second cooldown.
     ======================================================================= */
  const RX = {
    name: /^[\p{L}][\p{L} .'-]{1,59}$/u,
    email: /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,185}\.[A-Za-z]{2,24}$/,
    phone: /^\+?[0-9][0-9 ()-]{6,19}$/,
    req: /\S/
  };
  const MSG = { name: "Please enter your name (letters only).", email: "Please enter a valid email address.", phone: "Please enter a valid phone / WhatsApp number.", req: "Please fill this in." };
  const field = (label, name, rule, { type = "text", req = true, max = 80, ph = "", auto = "" } = {}) =>
    `<div class="f"><label for="f-${name}">${label}${req ? ' <span class="req">*</span>' : ' <span class="opt">(optional)</span>'}</label>
     <input id="f-${name}" name="${name}" type="${type}" data-v="${rule}" ${req ? "required" : ""} maxlength="${max}" placeholder="${ph}" ${auto ? `autocomplete="${auto}"` : ""}>
     <span class="msg">${MSG[rule]}</span></div>`;
  const serviceOptions = () => SERVICES.map(s => s.title).concat(["Not sure yet"]);

  function enquiryForm(preset = "") {
    return `<h3 style="margin-bottom:6px">Send us an enquiry</h3><p style="margin-bottom:20px;font-size:.92rem">Tell us a little about what you need — it takes less than a minute.</p>
      <form class="form" id="enquiryForm" novalidate>
        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><!-- spam-bot trap: humans never see this -->
        <div class="f2">${field("Your name", "name", "name", { auto: "name", ph: "e.g. Kofi Mensah", max: 60 })}${field("Phone / WhatsApp", "phone", "phone", { type: "tel", auto: "tel", ph: "+233 ...", max: 20 })}</div>
        ${field("Email", "email", "email", { type: "email", req: false, auto: "email", ph: "you@example.com", max: 120 })}
        <div class="f"><label for="f-service">What do you need? <span class="req">*</span></label>
          <select id="f-service" name="service" data-v="req" required><option value="">Select a service…</option>
          ${serviceOptions().map(o => `<option ${o === preset ? "selected" : ""}>${esc(o)}</option>`).join("")}</select><span class="msg">${MSG.req}</span></div>
        <div class="f feat-wrap"><span class="flabel">Features you'd like <span class="opt">(optional)</span></span>
          <button class="feat-toggle" type="button" id="featToggle" aria-expanded="false" aria-controls="featPanel">
            <span class="feat-toggle__ic">${ic("layers")}</span><span id="featSummary">Choose features for your website</span>
            <span class="feat-count" id="featCount" hidden>0</span>${ic("chevR", "feat-chev")}</button>
          <div class="feat-panel" id="featPanel" hidden>
            <div class="feat-grid">${FEATURES.map(([icon, label]) => `<label class="fopt"><input type="checkbox" name="features" value="${esc(label)}"><span class="fopt__ic">${ic(icon)}</span><span class="fopt__txt">${label}</span><span class="fopt__ck">${ic("check")}</span></label>`).join("")}</div>
            <div class="feat-actions"><button class="btn btn-outline btn-sm" type="button" id="featClear">Clear all</button><button class="btn btn-primary btn-sm" type="button" id="featDone">${ic("check")} Done</button></div>
          </div>
          <div class="feat-selected" id="featSelected"></div></div>
        <div class="f"><label for="f-msg">Your message <span class="req">*</span></label>
          <textarea id="f-msg" name="msg" rows="4" maxlength="800" data-v="req" required placeholder="e.g. I need a website for my shop in Takoradi with a WhatsApp order button."></textarea><span class="msg">${MSG.req}</span>
          <div class="msg-meta"><span id="draftNote" hidden>${ic("check")} Draft saved on this device · <button type="button" class="link-btn" id="clearDraft">Clear form</button></span><span id="msgCount">0 / 800</span></div></div>
        <div class="hero-actions"><button class="btn btn-primary" type="submit">${ic("chat")} Send via WhatsApp</button><button class="btn btn-outline" type="button" data-email-send>${ic("mail")} Send via Email</button></div>
        <p class="secure-note">${ic("lock")} Your details go straight to us. Nothing is stored on our server — an unsent draft is kept only on your device.</p></form>`;
  }
  /** Check every field; highlight problems and focus the first one. */
  function validate(form) {
    let first = null;
    $$("[data-v]", form).forEach(inp => {
      const v = inp.value.trim(), f = inp.closest(".f");
      const good = v ? RX[inp.dataset.v].test(v) : !inp.required;
      f.classList.remove("err"); void f.offsetWidth; f.classList.toggle("err", !good);
      if (!good && !first) first = inp;
    });
    if (first) { first.focus(); toast("Please check the highlighted fields."); return false; }
    return true;
  }
  let lastSend = 0;
  function sendEnquiry(form, via) {
    if (!form) return;
    if (form.elements.website.value) return;                 // bot filled the hidden field — ignore
    if (!validate(form)) return;
    if (Date.now() - lastSend < 8000) { toast("Please wait a few seconds before sending again."); return; }
    lastSend = Date.now();
    const g = n => clean(form.elements[n].value, n === "msg" ? 800 : 120) || "-";
    const subject = "Website enquiry – " + g("service");
    const feats = $$('input[name="features"]:checked', form).map(x => clean(x.value, 40));
    const body = `Hello Geneavour Innovations,\n\n${g("msg")}\n\nService: ${g("service")}\nFeatures: ${feats.length ? feats.join(", ") : "-"}\nName: ${g("name")}\nPhone/WhatsApp: ${g("phone")}\nEmail: ${g("email")}`;
    if (via === "email") openEmail(subject, body);   // phone: e-mail app · computer: Gmail in the browser
    else openExternal(waUrl(body));
    Draft.clear();
    $("#enquiryCard").innerHTML = `<div class="center" style="padding:30px 10px"><div class="m-ico ok" style="margin:0 auto 18px">${ic("check")}</div>
      <h3>Thank you, ${esc(g("name").split(" ")[0])}!</h3><p style="max-width:420px;margin:10px auto 0">Your message is ready in ${via === "email" ? (IS_PHONE ? "your email app" : "Gmail") : "WhatsApp"} — just press <b>send</b>. If nothing opened, ${via === "email" ? `email us at <b>${esc(C.email)}</b>` : "allow pop-ups for this site and try again"}. We'll reply as soon as possible.</p>
      <button class="btn btn-outline" type="button" id="newEnquiry" style="margin-top:20px">Send another message</button></div>`;
  }

  /* ---------- Feature picker helpers ---------- */
  const Features = {
    /** Open / close the panel (force = true/false to set it). */
    toggle(force) {
      const panel = $("#featPanel"), btn = $("#featToggle"); if (!panel) return;
      const open = force === undefined ? panel.hidden : force;
      panel.hidden = !open; btn.setAttribute("aria-expanded", open); btn.classList.toggle("open", open);
      if (open) { const first = $("input", panel); if (first) first.focus({ preventScroll: true }); }
    },
    /** Update the count, the summary text and the chips of chosen features. */
    refresh() {
      const picked = $$('#enquiryForm input[name="features"]:checked').map(x => x.value);
      const cnt = $("#featCount"); if (!cnt) return;
      cnt.hidden = !picked.length; cnt.textContent = picked.length;
      $("#featSummary").textContent = picked.length ? `${picked.length} feature${picked.length > 1 ? "s" : ""} selected` : "Choose features for your website";
      $("#featSelected").innerHTML = picked.map(v => `<span class="fsel">${esc(v)}<button type="button" data-unfeat="${esc(v)}" aria-label="Remove ${esc(v)}">${ic("x")}</button></span>`).join("");
    },
    untick(value) { const i = $$('#enquiryForm input[name="features"]').find(x => x.value === value); if (i) i.checked = false; this.refresh(); Draft.saveSoon(); },
    clear() { $$('#enquiryForm input[name="features"]').forEach(x => { x.checked = false; }); this.refresh(); Draft.saveSoon(); }
  };

  /** Live "120 / 800" character counter under the message box. */
  function updateCounter() {
    const m = $("#f-msg"), c = $("#msgCount"); if (!m || !c) return;
    c.textContent = `${m.value.length} / 800`; c.classList.toggle("near", m.value.length > 700);
  }

  /* ---------- Draft auto-save ----------
     Keeps an unfinished enquiry in the visitor's own browser so it isn't lost
     if they leave the page. Cleared after sending or with "Clear form". */
  const Draft = (() => {
    const KEY = "gi-draft", FIELDS = ["name", "phone", "email", "service", "msg"];
    let timer;
    function save() {
      const f = $("#enquiryForm"); if (!f) return;
      const d = {}; FIELDS.forEach(n => { d[n] = clean(f.elements[n].value, n === "msg" ? 800 : 120); });
      d.features = $$('input[name="features"]:checked', f).map(x => x.value);
      const empty = !FIELDS.some(n => d[n]) && !d.features.length;
      try { if (empty) localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
      const note = $("#draftNote"); if (note) note.hidden = empty;
    }
    function restore() {
      const f = $("#enquiryForm"); if (!f) return;
      let d = null; try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { d = null; }
      if (d && typeof d === "object") {
        FIELDS.forEach(n => { if (typeof d[n] === "string") f.elements[n].value = clean(d[n], n === "msg" ? 800 : 120); });
        if (!serviceOptions().includes(f.elements.service.value)) f.elements.service.value = "";
        if (Array.isArray(d.features)) $$('input[name="features"]', f).forEach(x => { x.checked = d.features.includes(x.value); });
        const note = $("#draftNote"); if (note) note.hidden = false;
      }
      Features.refresh(); updateCounter();
    }
    function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }
    return { save, restore, clear, saveSoon: () => { clearTimeout(timer); timer = setTimeout(save, 400); } };
  })();

  /** Copy text (e-mail / phone) to the clipboard. */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast("📋 Copied: " + text); }
    catch (e) { toast(text); }
  }

  /** Large screenshot preview of a project with its details. */
  function previewProject(id) {
    const p = PROJECTS.find(x => x.id === id); if (!p) return;
    const open = p.url.startsWith("#") ? `href="${p.url}" data-go="${p.url.slice(2)}"` : `href="${p.url}"`;
    openModal(`<div class="pv"><img src="${IMG}${p.img}" alt="Screenshot of ${esc(p.name)}"></div>
      <span class="tag tag-soon" style="margin-top:16px;display:inline-block">${p.type}</span><h3 style="margin-top:8px">${p.name}</h3><p>${p.problem}</p>
      <ul class="project__features" style="margin-top:12px">${p.features.map(f => `<li>${ic("check")}${f}</li>`).join("")}</ul>
      <div class="hero-actions" style="margin-top:20px"><a class="btn btn-primary" ${open}>${ic("external")} Open live demo</a><button class="btn btn-outline" type="button" data-quote="${p.id === "store" ? "E-commerce Websites" : "Website Development"}">Get one like this</button></div>`, p.name);
    $("#modal").classList.add("modal--wide");
  }

  /* =======================================================================
     9. ROUTER — decides what to show for the current #address
     ======================================================================= */
  const SECTIONS = NAV.map(n => n[0]).concat(["why"]);
  let current = "";  // "landing" or "demo/<id>"

  function parseRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "").slice(0, 200);
    const cut = raw.indexOf("/");
    const p = cut < 0 ? raw : raw.slice(0, cut);
    let a = cut < 0 ? "" : raw.slice(cut + 1);
    try { a = decodeURIComponent(a).slice(0, 80); } catch (e) { a = ""; }
    if (p === "demo" && Demos.html[a]) return { page: "demo/" + a, demo: a };
    if (p === "quote") return { page: "landing", section: "contact", preset: a };   // old links
    return { page: "landing", section: SECTIONS.includes(p) ? p : (p ? "home" : ""), preset: p === "contact" ? a : "" };
  }

  function scrollToSection(id, smooth) {
    const el = id && document.getElementById(id);
    if (!el) { window.scrollTo({ top: 0, behavior: "auto" }); return; }
    const top = el.getBoundingClientRect().top + scrollY - (id === "home" ? 200 : 70);
    window.scrollTo({ top: Math.max(0, top), behavior: smooth && prefs.motion === "on" ? "smooth" : "auto" });
  }

  function render() {
    const r = parseRoute();
    if (r.page !== current) {
      Slider.stop();
      $("#app").innerHTML = `<div class="page">${r.demo ? demoPage(r.demo) : landingPage()}</div>`;
      current = r.page;
      if (r.demo) Demos.init(r.demo, { $, $$, toast, esc });
      else { Slider.init(); watchSections(); Draft.restore(); }
      observeReveal();
      document.title = r.demo ? "Live Demo — Geneavour Innovations" : "Geneavour Innovations — Websites That Help Businesses Grow";
      scrollToSection(r.demo ? "" : r.section, false);
    } else {
      scrollToSection(r.section, true);
    }
    if (r.preset) { const sel = $("#f-service"); if (sel && serviceOptions().includes(r.preset)) { sel.value = r.preset; Draft.save(); } }
  }
  const go = route => { if (location.hash === "#/" + route) render(); else location.hash = "#/" + route; };

  /** Highlight the menu link of the section currently on screen. */
  let navIO;
  function watchSections() {
    if (navIO) navIO.disconnect();
    navIO = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id === "why" ? "process" : e.target.id;
      $$("[data-section]").forEach(a => a.classList.toggle("active", a.dataset.section === id && a.classList.contains("nl") || a.dataset.section === id && a.classList.contains("sb-link")));
    }), { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) navIO.observe(el); });
  }

  /** Fade-in on scroll + animated counters. */
  let io;
  function observeReveal() {
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
      $$("[data-count]", e.target).forEach(countUp);
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(el => io.observe(el));
  }
  function countUp(el) {
    const end = Number(el.dataset.count) || 0, suf = el.dataset.suffix || "";
    if (prefs.motion === "off") { el.textContent = end + suf; return; }
    const t0 = performance.now();
    const step = t => { const k = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* =======================================================================
     10. GLOBAL CLICK / KEYBOARD HANDLING (one listener for the whole page)
     ======================================================================= */
  // Button ripple effect
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b || prefs.motion === "off") return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), sp = document.createElement("span");
    sp.className = "ripple"; sp.style.width = sp.style.height = s + "px";
    sp.style.left = (e.clientX - r.left - s / 2) + "px"; sp.style.top = (e.clientY - r.top - s / 2) + "px";
    b.appendChild(sp); setTimeout(() => sp.remove(), 650);
  });

  document.addEventListener("click", e => {
    const t = e.target;
    // Modal & side menu
    if (t.closest("[data-close]") || t.id === "overlay") { closeModal(); return; }
    if (t.closest("#openSidebar")) { $("#sidebar").classList.contains("open") ? closeSidebar() : openSidebar("menu"); return; }
    if (t.closest("#closeSidebar") || t.id === "backdrop") { closeSidebar(); return; }
    if (t.closest("#sbSettingsBtn")) { setTab($("#sbSettings").hidden ? "settings" : "menu"); return; }
    if (t.closest("#sbTheme")) { setPref("theme", shownTheme() === "dark" ? "light" : "dark"); return; }
    const th = t.closest("[data-themeopt]"); if (th) { setPref("theme", th.dataset.themeopt); return; }
    const ac = t.closest("#sbSettings [data-accent]"); if (ac) { setPref("accent", ac.dataset.accent); return; }
    if (t.closest("#shareSite")) { shareSite(); return; }
    if (t.closest("#copyLink")) { copyLink(); return; }
    if (t.closest("#toTop")) { window.scrollTo({ top: 0, behavior: prefs.motion === "off" ? "auto" : "smooth" }); return; }
    const tab = t.closest("[data-tab]"); if (tab) { setTab(tab.dataset.tab); return; }
    const sz = t.closest("#sbSettings button[data-size]"); if (sz) { setPref("size", sz.dataset.size); return; }
    if (t.closest("#resetPrefs")) { prefs = { ...DEFAULTS }; savePrefs(); applyPrefs(); Slider.restart(); toast("Settings reset"); return; }

    // "Request a Quote" anywhere → contact form (optionally with a service chosen)
    const q = t.closest("[data-quote]");
    if (q) { e.preventDefault(); closeModal(); closeSidebar(); go("contact" + (q.dataset.quote ? "/" + encodeURIComponent(q.dataset.quote) : "")); return; }
    // Menu links → scroll to a section
    const sec = t.closest("[data-section]");
    if (sec) { e.preventDefault(); closeModal(); closeSidebar(); go(sec.dataset.section); return; }
    // Links to demo pages
    const g = t.closest("[data-go]");
    if (g) { e.preventDefault(); closeModal(); closeSidebar(); go(g.dataset.go); return; }

    // Services explorer
    const sx = t.closest("[data-svx]"); if (sx) { showService(Number(sx.dataset.svx)); return; }
    const sxs = t.closest("[data-svxstep]"); if (sxs) { showService(svxIndex + Number(sxs.dataset.svxstep)); return; }
    // Feature picker
    if (t.closest("#featToggle")) { Features.toggle(); return; }
    if (t.closest("#featDone")) { Features.toggle(false); return; }
    if (t.closest("#featClear")) { Features.clear(); return; }
    const uf = t.closest("[data-unfeat]"); if (uf) { Features.untick(uf.dataset.unfeat); return; }
    // Copy e-mail / phone
    const cp = t.closest("[data-copy]"); if (cp) { copyText(cp.dataset.copy); return; }
    // Project screenshot → large preview
    const pv = t.closest("[data-preview]"); if (pv) { previewProject(pv.dataset.preview); return; }
    if (t.closest("#clearDraft")) { Draft.clear(); $("#enquiryCard").innerHTML = enquiryForm(); toast("Form cleared"); return; }
    // Service card → details pop-up
    const sv = t.closest("[data-service]");
    if (sv) {
      const s = SERVICES.find(x => x.id === sv.dataset.service); if (!s) return;
      openModal(`<div class="m-ico info">${ic(s.icon)}</div><h3>${s.title}</h3><p>${s.short}</p>
        <ul class="project__features" style="margin-top:16px">${s.points.map(p => `<li>${ic("check")}${p}</li>`).join("")}</ul>
        <div class="hero-actions" style="margin-top:22px"><button class="btn btn-primary" type="button" data-quote="${s.title}">Request a quote ${ic("arrowR")}</button><a class="btn btn-outline" href="#/projects" data-section="projects">See examples</a></div>`, s.title);
      return;
    }
    // FAQ open / close (only one open at a time)
    const fq = t.closest(".faq-q");
    if (fq) { const it = fq.parentElement, was = it.classList.contains("open"); $$(".faq-item", it.parentElement).forEach(x => { x.classList.remove("open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); }); if (!was) { it.classList.add("open"); fq.setAttribute("aria-expanded", "true"); } return; }
    // Enquiry form buttons
    if (t.closest("[data-email-send]")) { sendEnquiry($("#enquiryForm"), "email"); return; }
    if (t.closest("#newEnquiry")) { $("#enquiryCard").innerHTML = enquiryForm(); Features.refresh(); updateCounter(); return; }
    // Click outside the feature panel closes it
    if (!t.closest(".feat-wrap") && $("#featPanel") && !$("#featPanel").hidden) Features.toggle(false);
  });

  document.addEventListener("submit", e => { e.preventDefault(); if (e.target.id === "enquiryForm") sendEnquiry(e.target, "whatsapp"); });
  document.addEventListener("change", e => {
    if (e.target.name === "features") { Features.refresh(); Draft.saveSoon(); }
    if (e.target.id === "f-service") Draft.saveSoon();
    if (e.target.id === "setContrast") setPref("contrast", e.target.checked ? "on" : "off");
    if (e.target.id === "setWa") setPref("wa", e.target.checked ? "on" : "off");
    if (e.target.id === "setMotion") setPref("motion", e.target.checked ? "on" : "off");
  });
  // Remove the red error style as soon as the visitor edits a field
  document.addEventListener("input", e => {
    const f = e.target.closest && e.target.closest(".f.err"); if (f) f.classList.remove("err");
    if (e.target.id === "f-msg") updateCounter();
    if (e.target.closest && e.target.closest("#enquiryForm")) Draft.saveSoon();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if ($("#overlay").classList.contains("open")) closeModal();
      else if ($("#sidebar").classList.contains("open")) { closeSidebar(); $("#openSidebar").focus(); }
      else if ($("#featPanel") && !$("#featPanel").hidden) { Features.toggle(false); $("#featToggle").focus(); }
      return;
    }
    if (e.key === "Tab") {
      if ($("#overlay").classList.contains("open")) trapFocus(e, $("#modal"));
      else if ($("#sidebar").classList.contains("open")) trapFocus(e, $("#sidebar"));
    }
    // Arrow keys move between service tabs
    if (e.target.classList && e.target.classList.contains("svx-tab") && /^Arrow(Up|Down|Left|Right)$/.test(e.key)) {
      e.preventDefault(); showService(svxIndex + (/Up|Left/.test(e.key) ? -1 : 1), true); return;
    }
    if (e.key === "Escape" && $("#featPanel") && !$("#featPanel").hidden) { Features.toggle(false); $("#featToggle").focus(); return; }
    // Cards act like buttons for keyboard users
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('.card[tabindex="0"]')) { e.preventDefault(); e.target.click(); }
  });

  // Header shadow, scroll progress bar and back-to-top button
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      $("#scrollProgress").style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      $("#siteHeader").classList.toggle("scrolled", y > 8);
      $("#toTop").classList.toggle("show", y > 600);
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener("hashchange", render);

  /* ---------- Start ---------- */
  buildChrome();
  buildSidebar();
  applyPrefs();
  render();
})();
