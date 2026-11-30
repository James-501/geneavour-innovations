/* =========================================================
   Geneavour Innovations — Application script
   Router · Sidebar · Settings · Slider · Forms · Security helpers
   ========================================================= */
(function () {
  "use strict";
  const GI = window.GI;
  const { CONTACT: C, DIVISIONS, TEMPLATES, VALUES, SLIDES, PROCESS, INDUSTRIES, POSTS, TOOL_INFO, FEATURES, BUSINESS_TYPES, QUOTE_FAQ, PAYMENT_METHODS, ICON, Demos } = GI;
  /** Live demo button: full template sites open directly, built-in demos use the router. */
  const demoBtn = (t, label) => t.url
    ? `<a class="btn btn-primary btn-sm" href="${t.url}">${label} ${ic("external")}</a>`
    : `<a class="btn btn-primary btn-sm" href="#/demo/${t.id}" data-go="demo/${t.id}">${label} ${ic("external")}</a>`;
  const payLogos = () => `<span class="paylogo paylogo--momo">MoMo</span><span class="paylogo paylogo--visa">VISA</span><span class="paylogo paylogo--mc" aria-label="Mastercard"><i></i><i></i></span>`;

  /* ---------------- Helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;", "=": "&#61;", "/": "&#47;" };
  /** Escape any text before it is placed into HTML (prevents script injection / XSS). */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"'`=\/]/g, c => ESC[c]);
  /** Remove control characters & angle brackets and cap length of user input. */
  const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u0009\u000B-\u001F\u007F<>]/g, " ").trim().slice(0, max);
  const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.box}</svg>`;
  const IMG = "assets/images/";
  const bg = img => `style="background-image:url('${IMG}${img}')"`;
  const divById = id => DIVISIONS.find(d => d.id === id);
  const SERVICE_COUNT = DIVISIONS.reduce((n, d) => n + d.services.length, 0);
  const waUrl = text => "https://wa.me/" + C.wa + (text ? "?text=" + encodeURIComponent(text) : "");
  const openExternal = url => { const w = window.open(url, "_blank", "noopener,noreferrer"); if (w) w.opener = null; };

  /* ---------------- Preferences (settings) ---------------- */
  const PREF_KEY = "gi-prefs";
  const DEFAULTS = Object.freeze({ theme: "light", motion: "on", size: "m", accent: "brand" });
  const ALLOWED = Object.freeze({ theme: ["light", "dark"], motion: ["on", "off"], size: ["s", "m", "l"], accent: ["brand", "teal", "indigo", "emerald"] });
  const ACCENTS = { brand: "#1d4fc4", teal: "#0e7490", indigo: "#4f46e5", emerald: "#047857" };
  function loadPrefs() {
    const p = { ...DEFAULTS };
    if (document.documentElement.classList.contains("no-motion")) p.motion = "off";
    try {
      const raw = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      Object.keys(ALLOWED).forEach(k => { if (ALLOWED[k].includes(raw[k])) p[k] = raw[k]; }); // whitelist only
    } catch (e) { /* ignore */ }
    return p;
  }
  let prefs = loadPrefs();
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ } };
  function applyPrefs() {
    const r = document.documentElement;
    r.dataset.theme = prefs.theme; r.dataset.accent = prefs.accent; r.dataset.size = prefs.size;
    r.classList.toggle("no-motion", prefs.motion === "off");
    const dark = prefs.theme === "dark", tt = $("#sbTheme");
    tt.innerHTML = ic(dark ? "sun" : "moon") + `<span>${dark ? "Light mode" : "Night mode"}</span>`;
    tt.setAttribute("aria-pressed", dark);
    tt.title = dark ? "Switch to light mode" : "Switch to night mode";
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = prefs.theme === "dark" ? "#0a1020" : "#ffffff";
    syncSettingsUI();
  }
  function setPref(k, v) {
    if (!ALLOWED[k] || !ALLOWED[k].includes(v)) return;
    prefs[k] = v; savePrefs(); applyPrefs();
    if (k === "motion") Slider.restart();
  }

  /* ---------------- Toast & modal ---------------- */
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3000);
  }
  let lastFocus = null;
  function openModal(html, label = "Dialog") {
    lastFocus = document.activeElement;
    const m = $("#modal");
    m.innerHTML = `<button class="icon-btn close" data-close aria-label="Close">${ic("x")}</button>` + html;
    m.setAttribute("aria-label", label);
    const o = $("#overlay"); o.classList.add("open"); o.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    setTimeout(() => { const f = m.querySelector("input:not(.hp),select,textarea,.btn"); (f || m).focus({ preventScroll: true }); }, 90);
  }
  function closeModal() {
    const o = $("#overlay"); if (!o.classList.contains("open")) return;
    o.classList.remove("open"); o.setAttribute("aria-hidden", "true");
    if (!$("#sidebar").classList.contains("open")) document.body.classList.remove("locked");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function trapFocus(e, container) {
    const f = $$('a[href],button:not([disabled]),input:not(.hp),select,textarea,[tabindex="0"]', container).filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------------- Sidebar ---------------- */
  function buildSidebar() {
    const link = (go, icon, label) => `<a class="sb-link" href="#/${go}" data-go="${go}" data-nav="${go.split("/")[0]}">${ic(icon)}<span>${label}</span></a>`;
    $("#sbMenu").innerHTML = `<nav aria-label="Sidebar navigation">
      ${link("home", "home", "Home")}${link("about", "users", "About Us")}
      <button class="sb-link" type="button" data-expand="sbServices" aria-expanded="false" data-nav="services">${ic("layers")}<span>Services</span>${ic("chevR", "chev")}</button>
      <div class="sb-sub" id="sbServices">
        <a class="sb-link" href="#/services" data-go="services">${ic("layout")}<span>All divisions</span></a>
        ${DIVISIONS.map(d => `<a class="sb-link" href="#/service/${d.id}" data-go="service/${d.id}">${ic(d.icon)}<span>${d.short}</span><span class="tag ${d.active ? "tag-live" : "tag-soon"}" style="margin-left:auto">${d.active ? "Live" : "Soon"}</span></a>`).join("")}
      </div>
      ${link("projects", "box", "Projects")}${link("industries", "building", "Industries")}${link("insights", "book", "Insights")}${link("contact", "mail", "Contact")}
      </nav>
      <div class="sb-label">Quick actions</div>
      <button class="btn btn-primary btn-block" type="button" data-quote>${ic("file")} Request a Quote</button>
      <button class="btn btn-outline btn-block" type="button" style="margin-top:10px" data-tab="settings">${ic("cog")} Display settings</button>`;

    $("#sbSettings").innerHTML = `
      <div class="sb-label" style="margin-top:4px">Appearance</div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("moon")}</span><div><b>Night mode</b><small>Dark colours, easier at night</small></div></div>
        <label class="switch"><input type="checkbox" id="setTheme" aria-label="Night mode"><span></span></label></div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("motion")}</span><div><b>Animations</b><small>Motion & slide effects</small></div></div>
        <label class="switch"><input type="checkbox" id="setMotion" aria-label="Animations"><span></span></label></div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("type")}</span><div><b>Text size</b><small>Adjust reading size</small></div></div>
        <div class="seg" role="group" aria-label="Text size">${["s", "m", "l"].map(s => `<button type="button" data-size="${s}" aria-label="Text size ${s.toUpperCase()}">${{ s: "A-", m: "A", l: "A+" }[s]}</button>`).join("")}</div></div>
      <div class="set-row"><div class="lbl"><span class="set-ic">${ic("palette")}</span><div><b>Accent colour</b><small>Buttons & highlights</small></div></div>
        <div class="swatches" role="group" aria-label="Accent colour">${Object.entries(ACCENTS).map(([k, c]) => `<button type="button" data-accent="${k}" aria-label="${k}" title="${k}" style="background:${c}"></button>`).join("")}</div></div>
      <button class="btn btn-outline btn-block" type="button" id="resetPrefs" style="margin-top:16px">${ic("refresh")} Reset to default</button>
      <div class="sb-label">Privacy & security</div>
      <p class="secure-note">${ic("lock")} Your settings are saved only on this device. This site has no login and stores no personal data.</p>`;
    syncSettingsUI();
  }
  function syncSettingsUI() {
    const t = $("#setTheme"); if (!t) return;
    t.checked = prefs.theme === "dark"; $("#setMotion").checked = prefs.motion === "on";
    $$("#sbSettings button[data-size]").forEach(b => { b.classList.toggle("on", b.dataset.size === prefs.size); b.setAttribute("aria-pressed", b.dataset.size === prefs.size); });
    $$("#sbSettings [data-accent]").forEach(b => { b.classList.toggle("on", b.dataset.accent === prefs.accent); b.setAttribute("aria-pressed", b.dataset.accent === prefs.accent); });
  }
  function setTab(tab) {
    $$(".sb-tabs button").forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    $("#sbMenu").hidden = tab !== "menu"; $("#sbSettings").hidden = tab !== "settings";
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

  /* ---------------- Header nav & footer ---------------- */
  function buildChrome() {
    $("#mainNav").innerHTML = [["home", "Home"], ["about", "About Us"]].map(([g, l]) => `<li><a class="nl" href="#/${g}" data-go="${g}" data-nav="${g}">${l}</a></li>`).join("")
      + `<li class="has-dd"><a class="nl" href="#/services" data-go="services" data-nav="services">Services <svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><path d="m6 9 6 6 6-6"/></svg></a>
         <div class="dropdown">${DIVISIONS.map(d => `<a class="dd-link" href="#/service/${d.id}" data-go="service/${d.id}"><span class="dd-ic">${ic(d.icon)}</span><span>${d.short}</span><span class="tag ${d.active ? "tag-live" : "tag-soon"}">${d.active ? "Live" : "Soon"}</span></a>`).join("")}</div></li>`
      + [["projects", "Projects"], ["industries", "Industries"], ["insights", "Insights"], ["contact", "Contact"]].map(([g, l]) => `<li><a class="nl" href="#/${g}" data-go="${g}" data-nav="${g}">${l}</a></li>`).join("");
    $("#footServices").innerHTML = DIVISIONS.map(d => `<li><a href="#/service/${d.id}" data-go="service/${d.id}">${d.short}</a></li>`).join("");
    $("#footContact").innerHTML = `
      <li><a href="tel:${C.phone}">${ic("phone")} ${C.phonePretty}</a></li>
      <li><a href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp us</a></li>
      <li><a href="mailto:${C.email}">${ic("mail")} ${esc(C.email)}</a></li>
      <li><a href="#/contact" data-go="contact">${ic("pin")} Esikafoambantem No. 1, Takoradi</a></li>
      <li class="foot-pay"><small>We accept</small><span>${payLogos()}</span></li>`;
    $("#sbFoot").innerHTML = `<a class="btn btn-outline btn-sm" href="tel:${C.phone}">${ic("phone")} Call</a><a class="btn btn-outline btn-sm" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp</a>`;
    $("#waFloat").href = waUrl();
    $("#yr").textContent = new Date().getFullYear();
  }

  /* ---------------- Reusable blocks ---------------- */
  const pageHero = (img, crumbs, eyebrow, title, lead, extra = "") =>
    `<div class="page-hero" ${bg(img)}><div class="container"><div class="crumbs"><a href="#/home" data-go="home">Home</a><span>/</span>${crumbs}</div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p class="lead">${lead}</p>${extra}</div></div>`;
  const ctaBand = () => `<section><div class="container"><div class="cta-band reveal"><div><h2>Have a project in mind?</h2><p>Tell us what you need — we'll respond with ideas and a quote.</p></div>
    <div class="hero-actions"><button class="btn btn-light" type="button" data-quote>Request a Quote ${ic("arrowR")}</button><a class="btn btn-ghost-light" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp Us</a></div></div></div></section>`;
  const sectionHead = (eyebrow, title, lead) => `<div class="center reveal"><span class="eyebrow">${eyebrow}</span><h2 class="section-title">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>`;
  const delay = i => `style="--d:${(i % 4) * 0.08}s"`;
  const divisionCards = () => DIVISIONS.map((d, i) => `<div class="card click reveal ${d.active ? "" : "soon"}" ${delay(i)} data-go="service/${d.id}" role="link" tabindex="0" aria-label="${d.title}">
      <span class="tag ${d.active ? "tag-live" : "tag-soon"}">${d.active ? "Active" : "Coming soon"}</span>
      <div class="ico">${ic(d.icon)}</div><h3>${d.title}</h3><p>${d.intro}</p>
      <span class="more">${d.active ? "Explore services" : "View division"} ${ic("arrowR")}</span></div>`).join("");
  const templateCards = () => TEMPLATES.map((t, i) => `<div class="card tpl-card reveal" ${delay(i)}><div class="tpl-thumb">${Demos.thumbs[t.id]}</div>
      <div class="tpl-body"><span class="tag tag-live" style="align-self:flex-start">Live demo</span><h3 style="margin-top:10px">${t.name}</h3><p>${t.desc}</p>
      <div class="mini-tags">${t.tags.map(x => `<span>${x}</span>`).join("")}</div>
      <div class="row">${demoBtn(t, t.url ? "Open Live Store" : "Live Demo")}<button class="btn btn-outline btn-sm" type="button" data-quote="Template: ${t.name}">Order This</button></div></div></div>`).join("");
  const aboutBlock = () => `<section id="about"><div class="container about-grid">
    <div class="reveal"><span class="eyebrow">About us</span><h2 class="section-title">About Geneavour Innovations</h2>
      <p>Geneavour Innovations is a technology, engineering and innovation company committed to transforming ideas into practical solutions. We bring together creativity, engineering expertise and technological advancement to develop solutions that address real-world challenges and create meaningful value.</p>
      <p>Our areas of focus span digital solutions and software development, electrical and engineering services, computer-aided design and simulation, emerging technologies, research and development, and the creation of innovative technology products.</p>
      <p>Driven by a passion for innovation and a commitment to excellence, we continuously explore new possibilities, embrace emerging technologies and pursue solutions that improve efficiency, empower businesses and contribute to industrial and technological advancement.</p>
      <div class="quote">“At Geneavour Innovations, we believe the future is not simply something to anticipate; it is something to create.”</div></div>
    <div class="mv">
      <div class="card reveal"><h3><span class="set-ic">${ic("target")}</span>Our Mission</h3><p>To harness the power of technology, engineering and creativity to develop transformative solutions that redefine possibilities, accelerate innovation and prepare individuals, businesses and industries for the future.</p></div>
      <div class="card reveal" style="--d:.1s"><h3><span class="set-ic">${ic("eye")}</span>Our Vision</h3><p>To shape the future of technology and engineering by developing intelligent systems, advanced products and transformative technologies that redefine how the world operates.</p></div>
      <div class="card motto-card reveal" style="--d:.2s"><h3><span class="set-ic">${ic("bolt")}</span>Our Motto</h3><p style="font-size:1.3rem;font-weight:700">Engineering Tomorrow, Today.</p></div>
    </div></div></section>`;
  const valuesBlock = () => `<section class="section-soft"><div class="container values">${sectionHead("What drives us", "Our 8 Core Values", "Tap a value to highlight it.")}
    <div class="grid g4" style="margin-top:44px">${VALUES.map((v, i) => `<div class="card click reveal" ${delay(i)} data-select role="button" tabindex="0" aria-pressed="false"><span class="num">0${i + 1}</span><div class="ico">${ic(v[0])}</div><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join("")}</div></div></section>`;
  const processBlock = () => `<section class="section-soft"><div class="container">${sectionHead("How we work", "From idea to launch", "A clear, simple process that keeps you informed at every step.")}
    <div class="process" style="margin-top:48px">${PROCESS.map((s, i) => `<div class="step reveal" ${delay(i)}><div class="bubble">${ic(s[0])}</div><h4>${i + 1}. ${s[1]}</h4><p>${s[2]}</p></div>`).join("")}</div></div></section>`;

  /* ---------------- Pages ---------------- */
  const pages = {
    home() {
      return `${sliderHTML()}
      <div class="container stats-wrap"><div class="stats reveal">
        ${[["layers", 6, "", "Specialised divisions"], ["cog", SERVICE_COUNT, "+", "Service categories"], ["award", 8, "", "Core values"], ["globe", TEMPLATES.length, "", "Live project templates"]].map(s => `<div class="stat"><span class="set-ic">${ic(s[0])}</span><div><b data-count="${s[1]}" data-suffix="${s[2]}">0</b><span>${s[3]}</span></div></div>`).join("")}
      </div></div>
      <section><div class="container">${sectionHead("What we do", "Our Divisions", "Six areas of expertise. Digital Solutions is open for business now — more divisions are launching soon.")}
        <div class="grid g3" style="margin-top:44px">${divisionCards()}</div></div></section>
      ${processBlock()}
      <section><div class="container">${sectionHead("Projects & demonstrations", "Live Project Templates", "Try our ready-made website templates — then order your own customised version.")}
        <div class="grid g3" style="margin-top:44px">${templateCards()}</div></div></section>
      ${valuesBlock()}${aboutBlock()}${ctaBand()}`;
    },
    about() {
      return pageHero("hero-about.svg", `<span>About</span>`, "Who we are", "Innovating Ideas. Engineering Solutions.", "A technology, engineering and innovation company based in Takoradi, Ghana.")
        + aboutBlock() + valuesBlock() + processBlock() + ctaBand();
    },
    services() {
      return pageHero("hero-home.svg", `<span>Services</span>`, "Services", "Where Innovation Meets Engineering.", "Choose a division to explore its services.")
        + `<section><div class="container"><div class="grid g3">${divisionCards()}</div></div></section>` + ctaBand();
    },
    service(id) {
      const d = divById(id);
      const idx = DIVISIONS.indexOf(d) + 1;
      const notice = d.active
        ? `<div class="notice ok">${ic("check")}<div><b>Now active.</b> This division is open and taking projects. Browse the live templates below or request a custom quote.</div></div>`
        : `<div class="notice">${ic("hourglass")}<div><b>Service in progress.</b> This division is not active yet — we're preparing it now. Explore what's coming and tap “Notify Me” to be told when it launches.</div></div>`;
      const actions = `<div class="hero-actions">${d.active
        ? `<button class="btn btn-primary" type="button" data-quote="${d.short}">Request a Quote ${ic("arrowR")}</button><button class="btn btn-ghost-light" type="button" data-scroll="templates">View Project Templates</button>`
        : `<button class="btn btn-accent" type="button" data-notify="${d.id}">${ic("bell")} Notify Me When Live</button><a class="btn btn-ghost-light" href="#/service/digital" data-go="service/digital">See Active Services</a>`}</div>`;
      const svcCards = d.services.map((s, i) => `<div class="card click reveal ${d.active ? "" : "soon"}" ${delay(i)} data-svc="${d.id}:${i}" role="button" tabindex="0">
          ${d.active ? "" : `<span class="tag tag-soon">In progress</span>`}
          <div class="ico">${ic(s[0])}</div><h3>${s[1]}</h3><p>${s[2]}</p>${d.active && s[3] ? `<p style="margin-top:8px;font-size:.87rem">${s[3]}</p>` : ""}
          <span class="more">${d.active ? "Get a quote" : "Check status"} ${ic("arrowR")}</span></div>`).join("");
      return pageHero(d.img, `<a href="#/services" data-go="services">Services</a><span>/</span><span>${d.short}</span>`, `Division ${idx}`, d.title, d.intro, notice + actions)
        + `<section><div class="container"><div class="reveal"><span class="eyebrow">Overview</span><h2 class="section-title">About this division</h2><p class="lead">${d.overview}</p>${d.note ? `<p class="lead" style="margin-top:12px;font-size:.9rem">⚠️ ${d.note}</p>` : ""}</div>
          <div class="grid g4" style="margin-top:40px">${svcCards}</div></div></section>`
        + (d.active ? `<section id="templates" class="section-soft"><div class="container">${sectionHead("Projects & demonstrations", "Project Templates", "Live, clickable demos. Open one to try it — then order your own customised version.")}<div class="grid g3" style="margin-top:44px">${templateCards()}</div></div></section>` : "")
        + `<section ${d.active ? "" : 'class="section-soft"'}><div class="container center">${sectionHead("Technologies & tools", "What we work with", "Tap a tool to check its availability.")}
            <div class="chips reveal" style="justify-content:center;margin-top:28px">${d.tools.map((t, i) => `<button class="tool" type="button" data-tool="${d.id}:${i}"><span class="dot"></span>${t}</button>`).join("")}</div></div></section>`
        + `<section><div class="container">${sectionHead("FAQ", "Frequently asked questions")}
            <div class="faq" style="margin-top:34px">${d.faq.map((f, i) => `<div class="faq-item reveal" ${delay(i)}><button class="faq-q" type="button" aria-expanded="false">${f[0]}<span class="pm">${ic("plus")}</span></button><div class="faq-a">${f[1]}</div></div>`).join("")}</div></div></section>`
        + ctaBand();
    },
    projects() {
      return pageHero("hero-digital.svg", `<span>Projects</span>`, "Our work", "Creating Solutions. Shaping the Future.", "Filter by division. Live templates are available for Digital Solutions today.")
        + `<section><div class="container"><div class="filter-bar" id="pf" role="group" aria-label="Filter projects"><button type="button" class="on" data-f="all">All</button>${DIVISIONS.map(d => `<button type="button" data-f="${d.id}">${d.short}</button>`).join("")}</div>
           <div class="grid g3" id="plist"></div></div></section>` + ctaBand();
    },
    industries() {
      return pageHero("hero-research.svg", `<span>Industries</span>`, "Industries", "Technology That Transforms Tomorrow.", "Sectors we serve and plan to serve.")
        + `<section><div class="container"><div class="grid g4">${INDUSTRIES.map((x, i) => `<div class="card click reveal" ${delay(i)} data-select role="button" tabindex="0" aria-pressed="false"><div class="ico">${ic(x[0])}</div><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join("")}</div></div></section>` + ctaBand();
    },
    insights() {
      return pageHero("hero-emerging.svg", `<span>Insights</span>`, "Insights", "Beyond Possibilities, Into Innovation.", "Ideas and guides from our team.")
        + `<section><div class="container"><div class="grid g3">${POSTS.map((p, i) => `<div class="card click reveal" ${delay(i)} data-post="${i}" role="button" tabindex="0"><span class="tag tag-soon">Coming soon</span><div class="ico">${ic(p[0])}</div><span class="eyebrow">${p[1]}</span><h3>${p[2]}</h3><p>${p[3]}</p><span class="more">Read article ${ic("arrowR")}</span></div>`).join("")}</div></div></section>` + ctaBand();
    },
    contact() {
      return pageHero("hero-about.svg", `<span>Contact</span>`, "Contact", "Let's build something together.", "Call, WhatsApp, email or send us a message below.")
        + `<section><div class="container contact-grid"><div class="cinfo">
            <a class="citem reveal" href="tel:${C.phone}"><span class="set-ic">${ic("phone")}</span><div><small>Call</small><b>${C.phonePretty}</b></div></a>
            <a class="citem reveal" style="--d:.05s" href="${waUrl()}" target="_blank" rel="noopener noreferrer"><span class="set-ic">${ic("chat")}</span><div><small>WhatsApp</small><b>${C.phonePretty}</b></div></a>
            <a class="citem reveal" style="--d:.1s" href="mailto:${C.email}"><span class="set-ic">${ic("mail")}</span><div><small>Email</small><b>${esc(C.email)}</b></div></a>
            <a class="citem reveal" style="--d:.15s" href="https://www.google.com/maps/search/?api=1&query=Esikafoambantem%20Takoradi" target="_blank" rel="noopener noreferrer"><span class="set-ic">${ic("pin")}</span><div><small>Location</small><b>${C.loc}</b></div></a>
            <div class="citem reveal" style="--d:.2s"><span class="set-ic">${ic("user")}</span><div><small>Founder</small><b>${C.name}</b></div></div>
            <div class="citem reveal" style="--d:.25s"><span class="set-ic">${ic("clock")}</span><div><small>Hours</small><b>Mon – Sat · 8:00am – 6:00pm</b></div></div>
          </div><div class="card reveal">${contactForm()}</div></div></section>`;
    },
    quote(preset) { return projectPage(preset); },
    demo(id) {
      const t = TEMPLATES.find(x => x.id === id);
      return `<div class="demo-bar"><div class="container"><div class="dots"><i style="background:#ef4444"></i><i style="background:#f59e0b"></i><i style="background:#22c55e"></i>&nbsp; Live demo · ${t.name}</div>
        <div class="hero-actions" style="gap:8px"><a class="btn btn-outline btn-sm" href="#/service/digital" data-go="service/digital">${ic("chevL")} Back to templates</a><button class="btn btn-primary btn-sm" type="button" data-quote="Template: ${t.name}">Order This Template</button></div></div></div>
        <div class="demo-wrap">${Demos.html[id]()}</div>`;
    }
  };

  /* ---------------- Hero slider ---------------- */
  function sliderHTML() {
    const btn = a => {
      const [label, type, val, style] = a;
      if (type === "go") return `<a class="btn ${style}" href="#/${val}" data-go="${val}">${label} ${ic("arrowR")}</a>`;
      if (type === "quote") return `<button class="btn ${style}" type="button" data-quote="${val}">${label} ${ic("arrowR")}</button>`;
      if (type === "notify") return `<button class="btn ${style}" type="button" data-notify="${val}">${ic("bell")} ${label}</button>`;
      return "";
    };
    return `<section class="hero-slider" id="heroSlider" aria-roledescription="carousel" aria-label="Highlights" tabindex="0">
      <div class="slides">${SLIDES.map((s, k) => `<div class="slide ${k ? "" : "active"}" ${bg(s.img)} role="group" aria-roledescription="slide" aria-label="${k + 1} of ${SLIDES.length}" ${k ? 'aria-hidden="true"' : ""}>
        <div class="container slide-inner">
          <span class="pill anim"><i class="${s.live ? "dotlive" : "dotsoon"}"></i>${s.badge}</span>
          ${k ? `<h2 class="anim">${s.title}</h2>` : `<h1 class="anim">${s.title}</h1>`}
          <p class="anim">${s.text}</p>
          <div class="hero-actions anim">${s.actions.map(btn).join("")}</div>
        </div></div>`).join("")}</div>
      <button class="sl-arrow prev" type="button" aria-label="Previous slide">${ic("chevL")}</button>
      <button class="sl-arrow next" type="button" aria-label="Next slide">${ic("chevR")}</button>
      <div class="sl-dots" role="tablist">${SLIDES.map((_, k) => `<button type="button" role="tab" aria-label="Go to slide ${k + 1}" class="${k ? "" : "on"}" data-slide="${k}"></button>`).join("")}</div>
      <div class="sl-progress"><i></i></div></section>`;
  }
  const Slider = (() => {
    let i = 0, timer = null, root = null, paused = false;
    const DUR = 6500;
    function show(n) {
      if (!root) return;
      const slides = $$(".slide", root);
      i = (n + slides.length) % slides.length;
      $(".slides", root).style.transform = `translateX(-${i * 100}%)`;
      slides.forEach((s, k) => { s.classList.toggle("active", k === i); s.setAttribute("aria-hidden", k !== i); s.inert = k !== i; });
      $$(".sl-dots button", root).forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-selected", k === i); });
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (!root || !document.body.contains(root)) return;
      const bar = $(".sl-progress i", root);
      bar.classList.remove("run"); void bar.offsetWidth;
      if (prefs.motion === "off" || paused) return;
      bar.style.setProperty("--dur", DUR + "ms"); bar.classList.add("run");
      timer = setTimeout(() => show(i + 1), DUR);
    }
    function init() {
      root = $("#heroSlider"); i = 0; paused = false; clearTimeout(timer);
      if (!root) return;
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

  /* ---------------- Forms (validation + safe sending) ---------------- */
  const RX = {
    name: /^[\p{L}][\p{L} .'-]{1,59}$/u,
    email: /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,185}\.[A-Za-z]{2,24}$/,
    phone: /^\+?[0-9][0-9 ()-]{6,19}$/,
    req: /\S/
  };
  const field = (label, name, v, { type = "text", req = true, max = 80, ph = "", auto = "" } = {}) =>
    `<div class="f"><label for="f-${name}">${label}${req ? ' <span class="req">*</span>' : ""}</label>
     <input id="f-${name}" name="${name}" type="${type}" data-v="${v}" ${req ? "required" : ""} maxlength="${max}" placeholder="${ph}" ${auto ? `autocomplete="${auto}"` : ""} spellcheck="false">
     <span class="msg">${{ name: "Please enter your full name (letters only).", email: "Please enter a valid email address.", phone: "Please enter a valid phone / WhatsApp number." }[v] || "This field is required."}</span></div>`;
  const honeypot = `<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">`;

  const area = (label, name, { req = false, max = 600, ph = "", hint = "", rows = 3 } = {}) =>
    `<div class="f"><label for="f-${name}">${label}${req ? ' <span class="req">*</span>' : ""}</label>
     <textarea id="f-${name}" name="${name}" rows="${rows}" maxlength="${max}" placeholder="${ph}" ${req ? 'data-v="req" required' : ""}></textarea>
     ${hint ? `<div class="hint">${hint}</div>` : ""}<span class="msg">Please fill this in.</span></div>`;
  const selectField = (label, name, opts, { req = false, selected = "", first = "" } = {}) =>
    `<div class="f"><label for="f-${name}">${label}${req ? ' <span class="req">*</span>' : ""}</label>
     <select id="f-${name}" name="${name}" ${req ? 'data-v="req" required' : ""}>${first ? `<option value="">${first}</option>` : ""}
     ${opts.map(o => `<option ${o === selected ? "selected" : ""}>${esc(o)}</option>`).join("")}</select><span class="msg">Please choose an option.</span></div>`;
  const quoteOptions = () => DIVISIONS[0].services.map(s => s[1]).concat(TEMPLATES.map(t => "Template: " + t.name), ["Other / Not sure"]);

  /* Simple message form used on the Contact page */
  function contactForm() {
    return `<h3 style="margin-bottom:6px">Send us a message</h3><p style="margin-bottom:20px;font-size:.92rem">Have a question? We'll reply on WhatsApp or email.</p>
      <form class="form" id="cform" novalidate>${honeypot}
        <div class="f2">${field("Full name", "name", "name", { auto: "name", ph: "e.g. Kofi Mensah", max: 60 })}${field("Phone / WhatsApp", "phone", "phone", { type: "tel", auto: "tel", ph: "+233 ...", max: 20 })}</div>
        ${field("Email", "email", "email", { type: "email", req: false, auto: "email", ph: "you@example.com", max: 120 })}
        ${area("Your message", "msg", { req: true, max: 800, rows: 4, ph: "How can we help you?" })}
        <div class="hero-actions"><button class="btn btn-primary" type="submit">${ic("chat")} Send via WhatsApp</button><button class="btn btn-outline" type="button" data-email-send>${ic("mail")} Send via Email</button></div>
        <p class="secure-note">${ic("lock")} Your details go directly to us via WhatsApp or email. Nothing is stored on this website.</p></form>
        <div class="notice ok" style="color:var(--text);max-width:none">${ic("bulb")}<div><b style="color:var(--success)">Planning a website?</b> Use our guided form to tell us exactly what you need. <a href="#/quote" data-quote style="color:var(--link);font-weight:600">Start your project →</a></div></div>`;
  }

  /* ---------- Start Your Project (multi-step quote page) ---------- */
  const STEPS = ["Contact", "Business", "Website needs", "Files & send"];
  function projectPage(preset) {
    const opts = quoteOptions();
    const p = String(preset || "").toLowerCase();
    const selected = opts.find(o => o.toLowerCase() === p) || (p ? opts.find(o => o.toLowerCase().includes(p)) : "") || "";
    return pageHero("hero-digital.svg", `<span>Start Your Project</span>`, "Request a quote", "Start your project",
      "Tell us what you need — the more you share, the better we can plan the perfect website for your business.")
      + `<section><div class="container project-grid">
      <div class="card" id="projectCard" style="padding:30px">
        <div class="stepper" id="stepper">${STEPS.map((s, i) => `<button type="button" data-step="${i}" class="${i ? "" : "on"}" ${i ? "disabled" : ""}><span><span class="num">${i + 1}. </span>${s}</span></button>`).join("")}</div>
        <form class="form" id="pform" novalidate>${honeypot}
          <div class="step-panel" data-panel="0"><h3>Your contact details</h3><p>How can we reach you about your project?</p>
            ${field("Full name", "name", "name", { auto: "name", ph: "e.g. Kofi Mensah", max: 60 })}
            <div class="f2">${field("Phone / WhatsApp", "phone", "phone", { type: "tel", auto: "tel", ph: "+233 ...", max: 20 })}${field("Email", "email", "email", { type: "email", req: false, auto: "email", ph: "you@example.com", max: 120 })}</div>
          </div>
          <div class="step-panel" data-panel="1" hidden><h3>About your business</h3><p>Help us understand your business and customers.</p>
            <div class="f2">${field("Business name", "business", "req", { ph: "e.g. Mensah Enterprise", max: 80 })}${selectField("Type of business", "btype", BUSINESS_TYPES, { req: true, first: "Select…" })}</div>
            ${selectField("Service needed", "service", opts, { req: true, selected, first: "Select a service…" })}
            ${area("Who are your customers?", "customers", { req: true, ph: "e.g. Young professionals in Takoradi, students, companies in the oil & gas sector…" })}
          </div>
          <div class="step-panel" data-panel="2" hidden><h3>What should your website do?</h3><p>Describe your needs, the problems to solve and the features you'd like.</p>
            ${area("What should the website do?", "purpose", { req: true, rows: 4, ph: "e.g. Show our products, let customers order online and contact us on WhatsApp…" })}
            ${area("What problems should we solve?", "problems", { ph: "e.g. Customers can't find us online, we take bookings by phone and miss some…" })}
            <div class="f"><label>Features you'd like</label><div class="feat-grid">${FEATURES.map(([icon, label]) => `<label class="feat"><input type="checkbox" name="features" value="${esc(label)}"><span class="fi">${ic(icon)}</span>${label}<span class="ck">${ic("check")}</span></label>`).join("")}</div></div>
            ${field("Other features (optional)", "otherfeat", "", { req: false, ph: "e.g. Live chat, member login, price list…", max: 160 })}
            <div class="f2">${selectField("Budget (GH₵)", "budget", ["Not sure yet", "Under 1,000", "1,000 – 3,000", "3,000 – 10,000", "10,000+"])}${selectField("When do you need it?", "timeline", ["Flexible", "As soon as possible", "Within 2 weeks", "Within 1 month", "In 2–3 months"])}</div>
            <div class="f"><label>Preferred payment method</label><div class="feat-grid">${PAYMENT_METHODS.map(([v, l, sub, cls, txt], i) => `<label class="feat feat--pay"><input type="radio" name="paymethod" value="${esc(v)}" ${i ? "" : "checked"}><span class="paylogo paylogo--${cls}">${txt}</span><span class="feat__txt">${l}<small>${sub}</small></span><span class="ck">${ic("check")}</span></label>`).join("")}</div></div>
          </div>
          <div class="step-panel" data-panel="3" hidden><h3>Files & final details</h3><p>Upload your logo, photos or documents (optional), then review and send.</p>
            <div class="f"><label>Upload files <span style="color:var(--muted);font-weight:500">(optional — logo, photos, documents)</span></label>
              <label class="dropzone" id="dropzone" for="f-files"><span class="set-ic">${ic("download")}</span><b>Click to choose files or drag them here</b><small>Images, PDF, Word, Excel or PowerPoint · up to 5 files · max 10 MB each</small></label>
              <input id="f-files" type="file" multiple accept="image/png,image/jpeg,image/gif,image/webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt" class="sr-only">
              <div class="file-list" id="fileList"></div></div>
            ${area("Any other details?", "details", { rows: 3, ph: "Colours you like, websites you admire, special requests…" })}
            <div class="f"><label>Review your request</label><dl class="review" id="review"></dl></div>
            <div class="hero-actions"><button class="btn btn-primary" type="submit">${ic("chat")} Send via WhatsApp</button><button class="btn btn-outline" type="button" data-email-send>${ic("mail")} Send via Email</button></div>
            <p class="secure-note">${ic("lock")} Files are not uploaded to this website. On phones they are attached automatically when you share to WhatsApp; otherwise attach them in the chat or email that opens.</p>
          </div>
          <div class="step-nav"><button class="btn btn-outline" type="button" id="stepBack" hidden>${ic("chevL")} Back</button><span></span><button class="btn btn-primary" type="button" id="stepNext">Next ${ic("arrowR")}</button></div>
        </form>
      </div>
      <aside class="project-aside">
        <div class="card"><h3 style="margin-bottom:16px">What happens next?</h3><ol class="next-steps">
          ${[["Send your request", "Through WhatsApp or email in one tap."], ["We review it", "We study your needs and may ask a few questions."], ["Get your quote", "A clear price and timeline, usually within 24 hours."], ["We start building", "Your project begins once you approve."]].map((s, i) => `<li><span class="n">${i + 1}</span><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join("")}</ol></div>
        <div class="card"><h3 style="margin-bottom:14px">Frequently asked questions</h3><div class="faq">
          ${QUOTE_FAQ.map(f => `<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">${f[0]}<span class="pm">${ic("plus")}</span></button><div class="faq-a">${f[1]}</div></div>`).join("")}</div></div>
        <div class="card"><h3 style="margin-bottom:8px">Prefer to talk?</h3><p style="margin-bottom:14px">Call or chat with us directly.</p>
          <div class="hero-actions"><a class="btn btn-outline btn-sm" href="tel:${C.phone}">${ic("phone")} Call</a><a class="btn btn-primary btn-sm" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} WhatsApp</a></div></div>
      </aside></div></section>`;
  }

  /* Project form controller: steps, file uploads, review */
  const Project = (() => {
    const MAX_FILES = 5, MAX_SIZE = 10 * 1024 * 1024;
    const OK_TYPE = /^(image\/(png|jpeg|gif|webp)|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|presentationml\.presentation|spreadsheetml\.sheet)|application\/vnd\.ms-(excel|powerpoint)|text\/plain)$/;
    let step = 0, reached = 0, files = [], urls = [];
    const form = () => $("#pform");
    const panels = () => $$("[data-panel]", form());
    const fmt = n => n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
    function show(n) {
      if (!form() || n < 0 || n > 3) return;
      step = n; reached = Math.max(reached, n);
      panels().forEach(p => { p.hidden = Number(p.dataset.panel) !== n; });
      $$("#stepper button").forEach((b, i) => { b.classList.toggle("on", i === n); b.classList.toggle("done", i < n); b.disabled = i > reached; });
      $("#stepBack").hidden = n === 0; $("#stepNext").hidden = n === 3;
      if (n === 3) review();
      const top = $("#projectCard").getBoundingClientRect().top + scrollY - 90;
      if (scrollY > top) window.scrollTo({ top, behavior: prefs.motion === "off" ? "auto" : "smooth" });
      const f = panels()[n].querySelector("input:not(.hp):not([type=checkbox]):not([type=file]),textarea,select");
      if (f) f.focus({ preventScroll: true });
    }
    function next() { if (validate(panels()[step])) show(step + 1); }
    function addFiles(list) {
      for (const f of Array.from(list)) {
        if (files.length >= MAX_FILES) { toast(`You can attach up to ${MAX_FILES} files.`); break; }
        if (!OK_TYPE.test(f.type)) { toast(`“${clean(f.name, 40)}” is not a supported file type.`); continue; }
        if (f.size > MAX_SIZE) { toast(`“${clean(f.name, 40)}” is larger than 10 MB.`); continue; }
        if (files.some(x => x.name === f.name && x.size === f.size)) continue;
        files.push(f);
      }
      draw();
    }
    function draw() {
      urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
      $("#fileList").innerHTML = files.map((f, i) => {
        let thumb = `<span class="thumb">${ic("file")}</span>`;
        if (f.type.startsWith("image/")) { const u = URL.createObjectURL(f); urls.push(u); thumb = `<img class="thumb" src="${u}" alt="">`; }
        return `<div class="file-item">${thumb}<div class="meta"><b>${esc(f.name)}</b><small>${fmt(f.size)}</small></div><button class="icon-btn" type="button" data-rmfile="${i}" aria-label="Remove ${esc(f.name)}">${ic("x")}</button></div>`;
      }).join("");
      if (step === 3) review();
    }
    function removeFile(i) { files.splice(i, 1); draw(); }
    function review() {
      const v = n => { const el = form().elements[n]; return el ? clean(el.value, 600) : ""; };
      const feats = $$('input[name="features"]:checked', form()).map(x => x.value);
      const rows = [["Name", v("name")], ["Phone / WhatsApp", v("phone")], ["Email", v("email")], ["Business", v("business") + (v("btype") ? " (" + v("btype") + ")" : "")], ["Service", v("service")],
        ["Customers", v("customers")], ["Website should", v("purpose")], ["Problems to solve", v("problems")], ["Features", feats.concat(v("otherfeat") ? [v("otherfeat")] : []).join(", ")],
        ["Budget", v("budget")], ["Timeline", v("timeline")], ["Payment method", v("paymethod")], ["Files", files.map(f => f.name).join(", ")]];
      $("#review").innerHTML = rows.filter(r => r[1]).map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join("");
    }
    function init() {
      step = 0; reached = 0; files = []; urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
      const dz = $("#dropzone"), input = $("#f-files");
      input.addEventListener("change", () => { addFiles(input.files); input.value = ""; });
      ["dragenter", "dragover"].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add("drag"); }));
      ["dragleave", "drop"].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove("drag"); }));
      dz.addEventListener("drop", e => { if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files); });
      form().addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT" && step < 3) { e.preventDefault(); next(); } });
    }
    function success() {
      $("#projectCard").innerHTML = `<div class="center" style="padding:30px 10px"><div class="m-ico ok" style="margin:0 auto 18px">${ic("check")}</div>
        <h3 style="font-size:1.5rem">Thank you! Your request is ready.</h3><p style="max-width:460px;margin:10px auto 0">Please press <b>send</b> in WhatsApp or your email app to deliver it. We'll get back to you with a quote shortly.</p>
        <div class="hero-actions" style="justify-content:center;margin-top:24px"><a class="btn btn-primary" href="#/home" data-go="home">Back to home</a><button class="btn btn-outline" type="button" data-quote>Start another request</button></div></div>`;
      files = []; urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
    }
    return { show, next, init, removeFile, success, step: () => step, files: () => files.slice(), panels };
  })();
  function notifyForm(d) {
    return `<div class="m-ico bell">${ic("bell")}</div><h3>Get notified: ${d.short}</h3>
      <p>Leave your details and we'll contact you the moment this division launches.</p>
      <form class="form" id="nform" data-div="${d.id}" novalidate style="margin-top:18px">${honeypot}
        ${field("Full name", "name", "name", { auto: "name", ph: "e.g. Ama Owusu", max: 60 })}
        ${field("Email address", "email", "email", { type: "email", auto: "email", ph: "you@example.com", max: 120 })}
        ${field("WhatsApp number", "phone", "phone", { type: "tel", auto: "tel", ph: "+233 ...", max: 20 })}
        <div class="hero-actions"><button class="btn btn-accent" type="submit">${ic("bell")} Notify Me</button><button class="btn btn-outline" type="button" data-email-send>${ic("mail")} Send via Email</button></div>
        <p class="secure-note">${ic("lock")} We only use your details to tell you about this launch.</p></form>`;
  }
  function validate(form) {
    let first = null;
    $$("[data-v]", form).forEach(inp => {
      const v = inp.value.trim(), f = inp.closest(".f");
      const rx = RX[inp.dataset.v];
      const good = v ? (rx ? rx.test(v) : true) : !inp.required;
      f.classList.remove("err"); void f.offsetWidth; f.classList.toggle("err", !good);
      if (!good && !first) first = inp;
    });
    if (first) { first.focus(); toast("Please check the highlighted fields."); return false; }
    return true;
  }
  let lastSend = 0;
  function composeMessage(form) {
    const LONG = ["msg", "customers", "purpose", "problems", "details"];
    const g = n => clean(form.elements[n] && form.elements[n].value !== undefined ? form.elements[n].value : "", LONG.includes(n) ? 600 : 120) || "-";
    if (form.id === "nform") {
      const d = divById(form.dataset.div);
      return { subject: `Launch notification request – ${d ? d.short : ""}`,
        body: `Hello Geneavour Innovations,\n\nPlease notify me when ${d ? d.short : "this service"} launches.\n\nName: ${g("name")}\nEmail: ${g("email")}\nWhatsApp: ${g("phone")}` };
    }
    if (form.id === "cform") {
      return { subject: "Website enquiry from " + g("name"),
        body: `Hello Geneavour Innovations,\n\n${g("msg")}\n\nName: ${g("name")}\nPhone/WhatsApp: ${g("phone")}\nEmail: ${g("email")}` };
    }
    const feats = $$('input[name="features"]:checked', form).map(x => clean(x.value, 40));
    const files = Project.files().map(f => clean(f.name, 80));
    return { subject: "New project request – " + g("business"),
      body: [
        "Hello Geneavour Innovations,", "", "*NEW PROJECT REQUEST*", "",
        "*Contact*", `Name: ${g("name")}`, `Phone/WhatsApp: ${g("phone")}`, `Email: ${g("email")}`, "",
        "*Business*", `Business: ${g("business")} (${g("btype")})`, `Service needed: ${g("service")}`, `Customers: ${g("customers")}`, "",
        "*Website needs*", `What the website should do: ${g("purpose")}`, `Problems to solve: ${g("problems")}`,
        `Features: ${feats.length ? feats.join(", ") : "-"}`, `Other features: ${g("otherfeat")}`, `Budget: ${g("budget")}`, `Timeline: ${g("timeline")}`, `Preferred payment: ${g("paymethod")}`, "",
        `Other details: ${g("details")}`,
        files.length ? `\nFiles (${files.length}): ${files.join(", ")}` : ""
      ].join("\n") };
  }
  function sendForm(form, via) {
    if (!form) return;
    if (form.elements.website && form.elements.website.value) { closeModal(); return; } // bot trap
    if (form.id === "pform") {
      const ps = Project.panels();
      for (let i = 0; i < ps.length; i++) { if (!validate(ps[i])) { if (i !== Project.step()) { Project.show(i); validate(ps[i]); } return; } }
    } else if (!validate(form)) return;
    if (Date.now() - lastSend < 8000) { toast("Please wait a few seconds before sending again."); return; }
    lastSend = Date.now();
    const m = composeMessage(form);
    const files = form.id === "pform" ? Project.files() : [];
    if (via === "email") {
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
      if (files.length) toast("📎 Please attach your files to the email before sending.");
    } else if (files.length && navigator.canShare && navigator.canShare({ files })) {
      // Phones: share text + files together, the visitor picks WhatsApp
      navigator.share({ title: m.subject, text: m.body, files }).catch(() => openExternal(waUrl(m.body)));
    } else {
      openExternal(waUrl(m.body));
      if (files.length) toast("📎 Please attach your files in the WhatsApp chat that opened.");
    }
    const kind = form.id;
    if (kind === "pform") { Project.success(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    form.reset();
    if ($("#overlay").classList.contains("open")) closeModal();
    toast(kind === "nform" ? "🔔 Thank you! We'll let you know as soon as it's live." : (via === "email" ? "✉️ Opening your email app…" : "✅ Opening WhatsApp with your message…"));
  }

  /* ---------------- Modals for services, tools, posts ---------------- */
  function soonModal(d, title, sub, extra = "") {
    const pct = 20 + ((title.length * 7 + d.id.length * 11) % 45);
    openModal(`<div class="m-ico">${ic("hourglass")}</div><span class="tag tag-soon">Service not active yet</span>
      <h3 style="margin-top:12px">${esc(title)}</h3><p>${esc(sub)}</p>${extra}
      <p style="margin-top:12px">This service is <b>not active at the moment</b>. Our ${d.short} division is being prepared and will open soon. Tap “Notify Me” and we'll contact you when it goes live.</p>
      <div class="progress"><i id="pbar"></i></div><small style="color:var(--muted)">Launch preparation</small>
      <div class="hero-actions" style="margin-top:22px"><button class="btn btn-accent" type="button" data-notify="${d.id}">${ic("bell")} Notify Me</button><a class="btn btn-outline" href="#/service/digital" data-go="service/digital">Explore Active Services</a></div>`, title);
    setTimeout(() => { const b = $("#pbar"); if (b) b.style.width = pct + "%"; }, 120);
  }

  /* ---------------- Projects page ---------------- */
  function initProjects() {
    const all = TEMPLATES.map(t => ({ div: "digital", t })).concat(DIVISIONS.slice(1).map(d => ({ div: d.id, d })));
    const draw = f => {
      $("#plist").innerHTML = all.filter(x => f === "all" || x.div === f).map((x, i) => x.t
        ? `<div class="card tpl-card reveal in" ${delay(i)}><div class="tpl-thumb">${Demos.thumbs[x.t.id]}</div><div class="tpl-body"><span class="tag tag-live" style="align-self:flex-start">Live demo</span><h3 style="margin-top:10px">${x.t.name}</h3><p>${x.t.desc}</p><div class="row">${demoBtn(x.t, x.t.url ? "Open Live Store" : "Open Demo")}</div></div></div>`
        : `<div class="card click soon reveal in" data-go="service/${x.d.id}" role="link" tabindex="0"><span class="tag tag-soon">In progress</span><div class="ico">${ic(x.d.icon)}</div><h3>${x.d.title}</h3><p>Projects for this division will be showcased once it goes live.</p><span class="more">View division ${ic("arrowR")}</span></div>`).join("");
    };
    draw("all");
    $("#pf").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; $$("#pf button").forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
  }

  /* ---------------- Reveal & counters ---------------- */
  let io;
  function observe() {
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
    const t0 = performance.now(), dur = 1200;
    const step = t => { const k = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------------- Router ---------------- */
  const ROUTES = ["home", "about", "services", "service", "projects", "industries", "insights", "contact", "demo", "quote"];
  function parseRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "").slice(0, 240);
    const cut = raw.indexOf("/");
    const p = cut < 0 ? raw : raw.slice(0, cut);
    let a = cut < 0 ? "" : raw.slice(cut + 1);
    try { a = decodeURIComponent(a).slice(0, 80); } catch (e) { a = ""; }
    if (!ROUTES.includes(p)) return ["home"];
    if (p === "service" && !divById(a)) return ["services"];
    if (p === "demo" && !TEMPLATES.some(t => t.id === a)) return ["service", "digital"];
    return [p, a];
  }
  const go = route => { if (location.hash === "#/" + route) render(); else location.hash = "#/" + route; };
  function render() {
    const [p, arg] = parseRoute();
    Slider.stop();
    $("#app").innerHTML = `<div class="page">${pages[p](arg)}</div>`;
    window.scrollTo({ top: 0, behavior: "auto" });
    const navKey = p === "service" || p === "demo" ? "services" : p;
    $$("[data-nav]").forEach(a => { const on = a.dataset.nav === navKey; a.classList.toggle("active", on); if (on && a.tagName === "A") a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const titles = { home: "Engineering Tomorrow, Today", about: "About Us", services: "Services", projects: "Projects", industries: "Industries", insights: "Insights", contact: "Contact", quote: "Start Your Project" };
    document.title = "Geneavour Innovations — " + (p === "service" ? divById(arg).short : p === "demo" ? "Live Demo" : titles[p]);
    if (p === "home") Slider.init();
    if (p === "demo") Demos.init(arg, { $, $$, toast, openModal, esc, ic });
    if (p === "projects") initProjects();
    if (p === "quote") Project.init();
    observe();
  }

  /* ---------------- Global events ---------------- */
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b || prefs.motion === "off") return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), sp = document.createElement("span");
    sp.className = "ripple"; sp.style.width = sp.style.height = s + "px";
    sp.style.left = (e.clientX - r.left - s / 2) + "px"; sp.style.top = (e.clientY - r.top - s / 2) + "px";
    b.appendChild(sp); setTimeout(() => sp.remove(), 650);
  });

  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("[data-close]") || t.id === "overlay") { closeModal(); return; }
    if (t.closest("#openSidebar")) { $("#sidebar").classList.contains("open") ? closeSidebar() : openSidebar("menu"); return; }
    if (t.closest("#closeSidebar") || t.id === "backdrop") { closeSidebar(); return; }
    if (t.closest("#sbSettingsBtn")) { setTab("settings"); return; }
    if (t.closest("#sbTheme")) { setPref("theme", prefs.theme === "dark" ? "light" : "dark"); toast(prefs.theme === "dark" ? "🌙 Night mode on" : "☀️ Light mode on"); return; }
    if (t.closest("#toTop")) { window.scrollTo({ top: 0, behavior: prefs.motion === "off" ? "auto" : "smooth" }); return; }
    const tab = t.closest("[data-tab]"); if (tab) { setTab(tab.dataset.tab); return; }
    const exp = t.closest("[data-expand]");
    if (exp) { const sub = document.getElementById(exp.dataset.expand); const open = !sub.classList.contains("open"); sub.classList.toggle("open", open); exp.setAttribute("aria-expanded", open); return; }
    const sz = t.closest("button[data-size]"); if (sz && t.closest("#sbSettings")) { setPref("size", sz.dataset.size); return; }
    const ac = t.closest("button[data-accent]"); if (ac && t.closest("#sbSettings")) { setPref("accent", ac.dataset.accent); return; }
    if (t.closest("#resetPrefs")) { prefs = { ...DEFAULTS }; savePrefs(); applyPrefs(); Slider.restart(); toast("Settings reset to default"); return; }

    const q = t.closest("[data-quote]");
    if (q) { e.preventDefault(); closeModal(); closeSidebar(); go("quote" + (q.dataset.quote ? "/" + encodeURIComponent(q.dataset.quote) : "")); return; }
    const rm = t.closest("[data-rmfile]"); if (rm) { Project.removeFile(Number(rm.dataset.rmfile)); return; }
    const stp = t.closest("#stepper [data-step]"); if (stp && !stp.disabled) { Project.show(Number(stp.dataset.step)); return; }
    if (t.closest("#stepNext")) { Project.next(); return; }
    if (t.closest("#stepBack")) { Project.show(Project.step() - 1); return; }
    const nt = t.closest("[data-notify]");
    if (nt) { const d = divById(nt.dataset.notify); if (d) { closeSidebar(); openModal(notifyForm(d), "Get notified"); } return; }
    const g = t.closest("[data-go]");
    if (g) { e.preventDefault(); closeModal(); closeSidebar(); go(g.dataset.go); return; }
    const sc = t.closest("[data-scroll]"); if (sc) { closeModal(); const el = document.getElementById(sc.dataset.scroll); if (el) el.scrollIntoView({ behavior: "smooth" }); return; }

    const svc = t.closest("[data-svc]");
    if (svc) {
      const [did, i] = svc.dataset.svc.split(":"); const d = divById(did), s = d && d.services[Number(i)];
      if (!s) return;
      if (d.active) { closeModal(); go("quote/" + encodeURIComponent(s[1])); }
      else soonModal(d, s[1], s[2] + ".");
      return;
    }
    const tool = t.closest("[data-tool]");
    if (tool) {
      const [did, i] = tool.dataset.tool.split(":"); const d = divById(did), name = d && d.tools[Number(i)];
      if (!name) return;
      tool.classList.add("pressed"); setTimeout(() => tool.classList.remove("pressed"), 400);
      const info = TOOL_INFO[name] || ["cpu", name + ".", "Projects under " + d.short + "."];
      const meta = `<div class="tool-meta"><div>${ic("check")}<div><b>What we use it for</b><span>${esc(info[2])}</span></div></div><div>${ic(d.icon)}<div><b>Division</b><span>${d.title}</span></div></div></div>`;
      if (d.active) {
        openModal(`<div class="m-ico ok">${ic(info[0])}</div><span class="tag tag-live">Available now</span>
          <h3 style="margin-top:12px">${esc(name)}</h3><p>${esc(info[1])}</p>${meta}
          <div class="hero-actions" style="margin-top:22px"><button class="btn btn-primary" type="button" data-quote="${d.short}">Start a project ${ic("arrowR")}</button><button class="btn btn-outline" type="button" data-scroll="templates">See live templates</button></div>`, name);
      } else soonModal(d, name, info[1], meta);
      return;
    }
    const sel = t.closest("[data-select]"); if (sel) { const on = sel.classList.toggle("selected"); sel.setAttribute("aria-pressed", on); return; }
    const fq = t.closest(".faq-q");
    if (fq) { const it = fq.parentElement, was = it.classList.contains("open"); $$(".faq-item", it.parentElement).forEach(x => { x.classList.remove("open"); $(".faq-q", x).setAttribute("aria-expanded", "false"); }); if (!was) { it.classList.add("open"); fq.setAttribute("aria-expanded", "true"); } return; }
    const post = t.closest("[data-post]");
    if (post) { const p = POSTS[Number(post.dataset.post)]; if (p) openModal(`<div class="m-ico info">${ic("file")}</div><h3>${p[2]}</h3><p>This article is being written and will be published soon. Chat with us on WhatsApp for updates.</p><div class="hero-actions" style="margin-top:20px"><a class="btn btn-primary" href="${waUrl()}" target="_blank" rel="noopener noreferrer">${ic("chat")} Chat on WhatsApp</a></div>`, p[2]); return; }
    const em = t.closest("[data-email-send]"); if (em) { sendForm(em.closest("form"), "email"); return; }
  });

  document.addEventListener("change", e => {
    if (e.target.id === "setTheme") setPref("theme", e.target.checked ? "dark" : "light");
    if (e.target.id === "setMotion") setPref("motion", e.target.checked ? "on" : "off");
    const f = e.target.closest && e.target.closest(".f.err"); if (f) f.classList.remove("err");
  });
  document.addEventListener("input", e => { const f = e.target.closest && e.target.closest(".f.err"); if (f) f.classList.remove("err"); });
  document.addEventListener("submit", e => { e.preventDefault(); sendForm(e.target, "whatsapp"); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const dr = $("#drawer");
      if ($("#overlay").classList.contains("open")) closeModal();
      else if ($("#sidebar").classList.contains("open")) { closeSidebar(); $("#openSidebar").focus(); }
      else if (dr && dr.classList.contains("open")) dr.classList.remove("open");
      return;
    }
    if (e.key === "Tab") {
      if ($("#overlay").classList.contains("open")) trapFocus(e, $("#modal"));
      else if ($("#sidebar").classList.contains("open")) trapFocus(e, $("#sidebar"));
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches('.card[tabindex="0"]')) { e.preventDefault(); e.target.click(); }
  });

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

  /* ---------------- Boot ---------------- */
  buildChrome();
  buildSidebar();
  applyPrefs();
  render();
})();
