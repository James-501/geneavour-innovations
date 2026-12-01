/* =========================================================================
   Geneavour Innovations — js/demos.js
   -------------------------------------------------------------------------
   Two small demo websites that open inside the main site:
     #/demo/barber  → Kings Cut barbershop (services, gallery, booking)
     #/demo/card    → Digital business card (flip card, save contact, share)
   The online store demo is a separate full site in templates/endeavour-stores/.

   Each demo has:
     html.<id>()           → returns the demo's HTML
     init(<id>, helpers)   → wires up its buttons after the HTML is shown
   ========================================================================= */
(function () {
  "use strict";
  const GI = window.GI;
  const C = GI.CONTACT;

  /* ---------- Demo data (edit freely) ---------- */
  const BARBER_SERVICES = [["Classic Haircut", "GH₵ 40", "30 min"], ["Skin Fade", "GH₵ 60", "45 min"], ["Beard Trim & Shape", "GH₵ 30", "20 min"], ["Haircut + Beard", "GH₵ 80", "60 min"], ["Kids Cut", "GH₵ 30", "25 min"], ["Hot Towel Shave", "GH₵ 50", "30 min"]];
  const BARBER_TIMES = ["9:00", "10:30", "12:00", "1:30", "3:00", "4:30", "6:00"];
  const CARD_COLOURS = [["#0f172a", "#1e3a8a"], ["#064e3b", "#059669"], ["#4c0519", "#be123c"], ["#1c1917", "#a16207"]];

  /* ---------- Demo HTML ---------- */
  const html = {
    /* Kings Cut barbershop */
    barber: () => `<div class="barber">
      <div class="b-nav"><span class="brand">KINGS<span>CUT</span></span><div><button type="button" data-bscroll="bsvc">Services</button><button type="button" data-bscroll="bgal">Gallery</button><button type="button" data-bscroll="bbook">Book</button></div></div>
      <div class="b-hero"><h2>Sharp Cuts.<br>Clean Fades.</h2><p>Premium grooming in the heart of Takoradi. Walk in a gentleman, walk out a king.</p><button class="b-btn" type="button" data-bscroll="bbook">Book Appointment</button></div>
      <div class="b-sec" id="bsvc"><h3>Services & Prices</h3><div class="svc-grid">${BARBER_SERVICES.map((s, i) => `<div class="svc" role="button" tabindex="0" data-svcpick="${i}"><b>${s[0]}</b><div class="p">${s[1]}</div><small>${s[2]}</small></div>`).join("")}</div></div>
      <div class="b-sec" id="bgal" style="background:#111"><h3>Gallery</h3><div class="gallery">${["💈", "✂️", "🪒", "💇‍♂️", "🧔", "💈", "✂️", "🪮"].map(e => `<button type="button">${e}</button>`).join("")}</div></div>
      <div class="b-sec" id="bbook"><h3>Book Your Seat</h3><div class="book-box">
        <p style="color:#a8a29e;margin-bottom:12px">Selected service: <b id="bsel" style="color:#d4a24c">tap a service above</b></p>
        <input id="bname" placeholder="Your name" maxlength="50" autocomplete="name"><input id="bdate" type="date">
        <div class="times">${BARBER_TIMES.map(t => `<button type="button" data-time="${t}">${t}</button>`).join("")}</div>
        <button class="b-btn" style="width:100%" id="bconfirm" type="button">Confirm Booking</button>
        <div class="b-ok" id="bok" role="status"></div></div></div></div>`,

    /* Digital business card */
    card: () => `<div class="bc"><div class="bc-wrap">
      <div><span style="color:#0891b2;font-weight:700;letter-spacing:.12em;font-size:.8rem">DIGITAL BUSINESS CARD</span>
        <h2>Hi, I'm ${C.name}.</h2><p>Founder of Geneavour Innovations — building websites and digital solutions from ${C.loc}.</p>
        <div class="bc-actions"><button type="button" id="flipBtn">🔄 Flip Card</button><button type="button" id="saveVcf">💾 Save Contact</button><button type="button" id="shareBtn">🔗 Share</button><a href="https://wa.me/${C.wa}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a></div>
        <p style="margin-top:18px;font-size:.85rem">Card colour:</p>
        <div class="swatches">${CARD_COLOURS.map((c, i) => `<button type="button" aria-label="Colour ${i + 1}" class="${i ? "" : "on"}" data-sw="${i}" style="background:linear-gradient(135deg,${c[0]},${c[1]})"></button>`).join("")}</div></div>
      <div class="flip" id="flip" role="button" tabindex="0" aria-label="Flip business card"><div class="flip-in">
        <div class="face front" id="ffront"><div><h3>${C.name}</h3><div class="role">Founder · Geneavour Innovations</div></div><div style="opacity:.8;font-weight:600">${GI.ABOUT.motto}</div><small style="opacity:.6">Tap to flip ↻</small></div>
        <div class="face back"><b style="font-size:1.1rem">Contact</b><div class="ln">📞 ${C.phonePretty}</div><div class="ln">✉️ ${C.email}</div><div class="ln">📍 ${C.loc}</div></div>
      </div></div></div>
      <div class="bc-feat"><div><h4>⚡ Instant sharing</h4><p>Share one link instead of paper cards — works on any phone.</p></div><div><h4>📇 Save to contacts</h4><p>Visitors add you to their phone in one tap.</p></div><div><h4>🎨 Your brand</h4><p>Custom colours, logo and links to match your business.</p></div></div></div>`
  };

  /* ---------- Demo behaviour ---------- */
  function init(id, h) {
    const { $, $$, toast, esc } = h;

    if (id === "barber") {
      let svc = null, time = null;
      // Smooth-scroll menu buttons
      $$("[data-bscroll]").forEach(a => a.addEventListener("click", () => document.getElementById(a.dataset.bscroll).scrollIntoView({ behavior: "smooth", block: "center" })));
      // Pick a service (click or keyboard)
      $$("[data-svcpick]").forEach(s => {
        const pick = () => { $$("[data-svcpick]").forEach(x => x.classList.remove("on")); s.classList.add("on"); svc = BARBER_SERVICES[Number(s.dataset.svcpick)]; $("#bsel").textContent = svc[0] + " — " + svc[1]; };
        s.addEventListener("click", pick); s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
      // Pick a time
      $$("[data-time]").forEach(b => b.addEventListener("click", () => { $$("[data-time]").forEach(x => x.classList.remove("on")); b.classList.add("on"); time = b.dataset.time; }));
      $$(".gallery button").forEach(g => g.addEventListener("click", () => toast("📸 Gallery photo — your real work photos go here")));
      $("#bdate").min = new Date().toISOString().slice(0, 10);   // no past dates
      // Confirm booking (demo only — nothing is sent)
      $("#bconfirm").addEventListener("click", () => {
        const n = $("#bname").value.trim().slice(0, 50), d = $("#bdate").value;
        if (!svc) return toast("✂️ Please pick a service first");
        if (!/^[\p{L}][\p{L} .'-]{1,49}$/u.test(n)) return toast("Please enter a valid name");
        if (!d) return toast("📅 Please choose a date");
        if (!time) return toast("⏰ Please choose a time");
        const ok = $("#bok"); ok.style.display = "block";
        ok.innerHTML = `✅ Thanks ${esc(n)}! Your <b>${esc(svc[0])}</b> is booked for <b>${esc(new Date(d + "T00:00").toDateString())}</b> at <b>${esc(time)}</b>.<br><small>(Demo — a real site would send an SMS/WhatsApp confirmation.)</small>`;
      });
    }

    if (id === "card") {
      const f = $("#flip"), flip = () => f.classList.toggle("on");
      f.addEventListener("click", flip);
      f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      $("#flipBtn").addEventListener("click", flip);
      // Download a .vcf contact file
      $("#saveVcf").addEventListener("click", () => {
        const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${C.name}`, `ORG:${C.company}`, `TEL;TYPE=CELL:${C.phone}`, `EMAIL:${C.email}`, "ADR:;;;Takoradi;;;Ghana", "END:VCARD"].join("\n");
        const url = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
        const a = document.createElement("a"); a.href = url; a.download = "James-Appiah.vcf"; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000); toast("📇 Contact file downloaded");
      });
      // Share the page (phone share sheet, or copy link)
      $("#shareBtn").addEventListener("click", async () => {
        const url = location.href;
        try { if (navigator.share) await navigator.share({ title: `${C.name} — ${C.company}`, url }); else { await navigator.clipboard.writeText(url); toast("🔗 Link copied to clipboard"); } }
        catch (err) { toast("🔗 Share cancelled"); }
      });
      // Change card colour
      $$("[data-sw]").forEach(b => b.addEventListener("click", () => {
        $$("[data-sw]").forEach(x => x.classList.remove("on")); b.classList.add("on");
        const c = CARD_COLOURS[Number(b.dataset.sw)]; if (c) $("#ffront").style.background = `linear-gradient(135deg,${c[0]},${c[1]})`;
      }));
    }
  }

  GI.Demos = Object.freeze({ html, init });
})();
