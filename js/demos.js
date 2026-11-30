/* Geneavour Innovations — live template demos (ShopNova, Kings Cut, Business Card) */
(function () {
  "use strict";
  const GI = window.GI;
  const C = GI.CONTACT;

  const PRODUCTS = Object.freeze([
    ["🎧", "Wireless Headphones", "electronics", 349, 4.5], ["📱", "Smartphone X12", "electronics", 2899, 4.7],
    ["⌚", "Smart Watch Pro", "electronics", 799, 4.3], ["👟", "Running Sneakers", "fashion", 459, 4.6],
    ["👜", "Leather Handbag", "fashion", 520, 4.4], ["🕶️", "Classic Sunglasses", "fashion", 180, 4.1],
    ["🍳", "Non-stick Pan Set", "home", 310, 4.5], ["🛋️", "Cushion Pack (4)", "home", 150, 4.0],
    ["💡", "Smart LED Bulb", "home", 95, 4.2], ["⚽", "Pro Football", "sports", 120, 4.8],
    ["🏀", "Basketball", "sports", 140, 4.6], ["🎒", "Travel Backpack", "fashion", 260, 4.7]
  ]);
  const BARBER_SERVICES = [["Classic Haircut", "GH₵ 40", "30 min"], ["Skin Fade", "GH₵ 60", "45 min"], ["Beard Trim & Shape", "GH₵ 30", "20 min"], ["Haircut + Beard", "GH₵ 80", "60 min"], ["Kids Cut", "GH₵ 30", "25 min"], ["Hot Towel Shave", "GH₵ 50", "30 min"]];
  const SWATCHES = [["#0f172a", "#1e3a8a"], ["#064e3b", "#059669"], ["#4c0519", "#be123c"], ["#1c1917", "#a16207"]];

  const SP = "templates/endeavour-stores/images/products/";
  const thumbs = {
    store: `<div class="mini" style="background:#f7f4ee;display:flex;flex-direction:column"><div style="background:#0e2233;height:28px;display:flex;align-items:center;padding:0 10px;gap:8px"><b style="color:#fff;font-size:11px;font-family:Georgia,serif">Endeavour <span style="color:#d9a441;font-size:8px;letter-spacing:.2em">STORES</span></b><div style="flex:1;height:12px;background:#fff;border-radius:99px"></div><span style="width:14px;height:12px;background:#d9a441;border-radius:3px"></span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px;flex:1">${["hightop-sneakers.jpg", "smartwatch.jpg", "black-dress.jpg", "jollof-bowl.jpg", "fruit-basket.jpg", "backpack.jpg"].map(f => `<div style="background:#fff;border:1px solid #e7e1d6;border-radius:6px;overflow:hidden;display:grid;place-items:center"><img src="${SP}${f}" alt="" loading="lazy" style="width:100%;height:56px;object-fit:contain;padding:3px"></div>`).join("")}</div></div>`,
    shop: `<div class="mini" style="background:#f8fafc"><div style="background:#131921;height:28px;display:flex;align-items:center;padding:0 10px;gap:8px"><b style="color:#fff;font-size:11px">Shop<span style="color:#fb923c">Nova</span></b><div style="flex:1;height:12px;background:#fff;border-radius:3px"></div></div><div style="background:linear-gradient(120deg,#fde68a,#fdba74,#f9a8d4);height:52px"></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px">${["🎧", "📱", "⌚", "👟"].map(e => `<div style="background:#fff;border:1px solid #e2e8f0;border-radius:5px;height:62px;display:grid;place-items:center;font-size:20px">${e}</div>`).join("")}</div></div>`,
    barber: `<div class="mini" style="background:#0d0d0d;color:#fff;display:flex;flex-direction:column"><div style="padding:8px 10px;font-size:10px;letter-spacing:.12em;font-weight:800">KINGS<span style="color:#d4a24c">CUT</span></div><div style="flex:1;display:grid;place-items:center;background:radial-gradient(circle at 70% 30%,rgba(212,162,76,.35),transparent 60%);text-align:center"><div><div style="font-size:18px;font-weight:800;line-height:1.2">Sharp Cuts.<br>Clean Fades.</div><div style="margin-top:8px;background:#d4a24c;color:#111;font-size:9px;padding:4px 10px;display:inline-block;font-weight:700">BOOK NOW</div></div></div></div>`,
    card: `<div class="mini" style="background:linear-gradient(135deg,#eef2ff,#ecfeff);display:grid;place-items:center"><div style="width:72%;aspect-ratio:1.75;border-radius:8px;background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;padding:12px;font-size:10px;box-shadow:0 10px 20px rgba(15,23,42,.3)"><b style="font-size:13px">${C.name}</b><div style="color:#67e8f9">Founder · Geneavour</div></div></div>`
  };

  const html = {
    shop: () => `<div class="shop">
      <div class="shop-nav"><span class="brand">Shop<em>Nova</em></span>
        <div class="shop-search"><input id="sq" placeholder="Search products..." maxlength="40" aria-label="Search products"><button id="sbtn" type="button" aria-label="Search">🔍</button></div>
        <button class="cart-btn" id="cartBtn" type="button">🛒 Cart <b id="cc">0</b></button></div>
      <div class="shop-cats" id="scats">${["all", "electronics", "fashion", "home", "sports"].map((c, i) => `<button type="button" class="${i ? "" : "on"}" data-cat="${c}">${c[0].toUpperCase() + c.slice(1)}</button>`).join("")}</div>
      <div class="shop-banner"><div><h2>Mega Holiday Sale</h2><p style="color:#334155">Up to 40% off top brands. Free delivery in Takoradi.</p></div><button class="btn" style="background:#131921;color:#fff" id="shopNow" type="button">Shop Deals</button></div>
      <div class="shop-grid" id="sgrid"></div></div>
      <div class="drawer" id="drawer" aria-label="Shopping cart"><div class="dh"><b>Your Cart</b><button class="xbtn" id="dclose" type="button" aria-label="Close cart">×</button></div><div class="items" id="ditems"></div>
      <div class="df"><div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:12px"><span>Total</span><span id="dtot">GH₵ 0</span></div>
      <button class="btn btn-block" style="background:#fb923c;color:#111" id="checkout" type="button">Proceed to Checkout</button></div></div>`,
    barber: () => `<div class="barber">
      <div class="b-nav"><span class="brand">KINGS<span>CUT</span></span><div><button type="button" data-bscroll="bsvc">Services</button><button type="button" data-bscroll="bgal">Gallery</button><button type="button" data-bscroll="bbook">Book</button></div></div>
      <div class="b-hero"><h2>Sharp Cuts.<br>Clean Fades.</h2><p>Premium grooming in the heart of Takoradi. Walk in a gentleman, walk out a king.</p><button class="b-btn" type="button" data-bscroll="bbook">Book Appointment</button></div>
      <div class="b-sec" id="bsvc"><h3>Services & Prices</h3><div class="svc-grid">${BARBER_SERVICES.map((s, i) => `<div class="svc" role="button" tabindex="0" data-svcpick="${i}"><b>${s[0]}</b><div class="p">${s[1]}</div><small>${s[2]}</small></div>`).join("")}</div></div>
      <div class="b-sec" id="bgal" style="background:#111"><h3>Gallery</h3><div class="gallery">${["💈", "✂️", "🪒", "💇‍♂️", "🧔", "💈", "✂️", "🪮"].map(e => `<button type="button">${e}</button>`).join("")}</div></div>
      <div class="b-sec" id="bbook"><h3>Book Your Seat</h3><div class="book-box">
        <p style="color:#a8a29e;margin-bottom:12px">Selected service: <b id="bsel" style="color:#d4a24c">tap a service above</b></p>
        <input id="bname" placeholder="Your name" maxlength="50" autocomplete="name"><input id="bdate" type="date">
        <div class="times">${["9:00", "10:30", "12:00", "1:30", "3:00", "4:30", "6:00"].map(t => `<button type="button" data-time="${t}">${t}</button>`).join("")}</div>
        <button class="b-btn" style="width:100%" id="bconfirm" type="button">Confirm Booking</button>
        <div class="b-ok" id="bok" role="status"></div></div></div></div>`,
    card: () => `<div class="bc"><div class="bc-wrap">
      <div><span style="color:#0891b2;font-weight:700;letter-spacing:.12em;font-size:.8rem">DIGITAL BUSINESS CARD</span>
        <h2>Hi, I'm ${C.name}.</h2><p>Founder of Geneavour Innovations — building digital solutions and engineering the future from Takoradi, Ghana.</p>
        <div class="bc-actions"><button type="button" id="flipBtn">🔄 Flip Card</button><button type="button" id="saveVcf">💾 Save Contact</button><button type="button" id="shareBtn">🔗 Share</button><a href="https://wa.me/${C.wa}" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a></div>
        <p style="margin-top:18px;font-size:.85rem">Card colour:</p>
        <div class="swatches">${SWATCHES.map((c, i) => `<button type="button" aria-label="Colour ${i + 1}" class="${i ? "" : "on"}" data-sw="${i}" style="background:linear-gradient(135deg,${c[0]},${c[1]})"></button>`).join("")}</div></div>
      <div class="flip" id="flip" role="button" tabindex="0" aria-label="Flip business card"><div class="flip-in">
        <div class="face front" id="ffront"><div><h3>${C.name}</h3><div class="role">Founder · Geneavour Innovations</div></div><div style="opacity:.8;font-weight:600">Engineering Tomorrow, Today.</div><small style="opacity:.6">Tap to flip ↻</small></div>
        <div class="face back"><b style="font-size:1.1rem">Contact</b><div class="ln">📞 ${C.phonePretty}</div><div class="ln">✉️ ${C.email}</div><div class="ln">📍 Esikafoambantem No. 1, Takoradi</div></div>
      </div></div></div>
      <div class="bc-feat"><div><h4>⚡ Instant sharing</h4><p>Share one link instead of paper cards — works on any phone.</p></div><div><h4>📇 Save to contacts</h4><p>Visitors add you to their phone in one tap.</p></div><div><h4>🎨 Your brand</h4><p>Custom colours, logo and links to match your business.</p></div></div></div>`
  };

  function init(id, h) {
    const { $, $$, toast, openModal, esc } = h;
    if (id === "shop") {
      let cat = "all", q = "", cart = {};
      const draw = () => {
        const list = PRODUCTS.map((p, i) => [p, i]).filter(([p]) => (cat === "all" || p[2] === cat) && p[1].toLowerCase().includes(q));
        $("#sgrid").innerHTML = list.length ? list.map(([p, i]) => { const r = Math.round(p[4]); return `<div class="prod"><div class="pic">${p[0]}</div><h4>${p[1]}</h4><div class="stars">${"★".repeat(r)}${"☆".repeat(5 - r)} <span style="color:#64748b">${p[4]}</span></div><div class="price">GH₵ ${p[3].toLocaleString()}</div><button type="button" data-add="${i}">Add to Cart</button></div>`; }).join("")
          : `<p style="padding:20px;color:#64748b">No products match “${esc(q)}”.</p>`;
      };
      const upd = () => {
        const n = Object.values(cart).reduce((a, b) => a + b, 0), cc = $("#cc");
        cc.textContent = n; cc.classList.add("bump"); setTimeout(() => cc.classList.remove("bump"), 200);
        const ids = Object.keys(cart);
        $("#ditems").innerHTML = ids.length ? ids.map(i => { const p = PRODUCTS[i]; return `<div class="ci"><span class="e">${p[0]}</span><div><b style="font-size:.9rem">${p[1]}</b><div style="color:#64748b;font-size:.85rem">GH₵ ${p[3]}</div></div><div class="q"><button type="button" data-dec="${i}" aria-label="Decrease">−</button>${cart[i]}<button type="button" data-inc="${i}" aria-label="Increase">+</button></div></div>`; }).join("")
          : `<p style="color:#64748b;text-align:center;margin-top:40px">Your cart is empty 🛒</p>`;
        $("#dtot").textContent = "GH₵ " + ids.reduce((s, i) => s + PRODUCTS[i][3] * cart[i], 0).toLocaleString();
      };
      draw(); upd();
      $("#scats").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (!b) return; cat = b.dataset.cat; $$("#scats button").forEach(x => x.classList.toggle("on", x === b)); draw(); });
      $("#sq").addEventListener("input", e => { q = e.target.value.toLowerCase().trim().slice(0, 40); draw(); });
      $("#sbtn").addEventListener("click", () => { q = $("#sq").value.toLowerCase().trim().slice(0, 40); draw(); });
      $("#shopNow").addEventListener("click", () => $("#sgrid").scrollIntoView({ behavior: "smooth" }));
      $("#sgrid").addEventListener("click", e => {
        const b = e.target.closest("[data-add]"); if (!b) return;
        const i = Number(b.dataset.add); if (!PRODUCTS[i]) return;
        cart[i] = Math.min((cart[i] || 0) + 1, 99);
        b.textContent = "✓ Added"; b.classList.add("added");
        setTimeout(() => { b.textContent = "Add to Cart"; b.classList.remove("added"); }, 1100);
        upd(); toast(`🛒 ${PRODUCTS[i][1]} added to cart`);
      });
      $("#cartBtn").addEventListener("click", () => $("#drawer").classList.add("open"));
      $("#dclose").addEventListener("click", () => $("#drawer").classList.remove("open"));
      $("#ditems").addEventListener("click", e => {
        const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
        if (inc && cart[inc]) cart[inc] = Math.min(cart[inc] + 1, 99);
        if (dec && cart[dec]) { cart[dec]--; if (cart[dec] <= 0) delete cart[dec]; }
        if (inc || dec) upd();
      });
      $("#checkout").addEventListener("click", () => {
        if (!Object.keys(cart).length) return toast("Your cart is empty — add a product first.");
        const total = $("#dtot").textContent;
        $("#drawer").classList.remove("open");
        openModal(`<div class="m-ico ok">${h.ic("check")}</div><h3>Demo checkout complete</h3><p>In your real store, customers would pay here with Mobile Money or card (e.g. via Paystack). Total: <b>${esc(total)}</b></p><div class="hero-actions" style="margin-top:22px"><button class="btn btn-primary" data-quote="Template: ShopNova — E-commerce Store">Order a store like this</button><button class="btn btn-outline" data-close>Keep browsing</button></div>`);
        cart = {}; upd();
      });
    }
    if (id === "barber") {
      let svc = null, time = null;
      $$("[data-bscroll]").forEach(a => a.addEventListener("click", () => document.getElementById(a.dataset.bscroll).scrollIntoView({ behavior: "smooth", block: "center" })));
      $$("[data-svcpick]").forEach(s => {
        const pick = () => { $$("[data-svcpick]").forEach(x => x.classList.remove("on")); s.classList.add("on"); svc = BARBER_SERVICES[Number(s.dataset.svcpick)]; $("#bsel").textContent = svc[0] + " — " + svc[1]; };
        s.addEventListener("click", pick); s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
      $$("[data-time]").forEach(b => b.addEventListener("click", () => { $$("[data-time]").forEach(x => x.classList.remove("on")); b.classList.add("on"); time = b.dataset.time; }));
      $$(".gallery button").forEach(g => g.addEventListener("click", () => toast("📸 Gallery photo — your real work photos go here")));
      $("#bdate").min = new Date().toISOString().slice(0, 10);
      $("#bconfirm").addEventListener("click", () => {
        const n = $("#bname").value.trim().slice(0, 50), d = $("#bdate").value;
        if (!svc) return toast("✂️ Please pick a service first");
        if (!/^[\p{L}][\p{L} .'-]{1,49}$/u.test(n)) return toast("Please enter a valid name");
        if (!d) return toast("📅 Please choose a date");
        if (!time) return toast("⏰ Please choose a time");
        const ok = $("#bok"); ok.style.display = "block";
        ok.innerHTML = `✅ Thanks ${esc(n)}! Your <b>${esc(svc[0])}</b> is booked for <b>${esc(new Date(d + "T00:00").toDateString())}</b> at <b>${esc(time)}</b>.<br><small>(Demo — real bookings would send an SMS/WhatsApp confirmation.)</small>`;
      });
    }
    if (id === "card") {
      const f = $("#flip"), flip = () => f.classList.toggle("on");
      f.addEventListener("click", flip);
      f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      $("#flipBtn").addEventListener("click", flip);
      $("#saveVcf").addEventListener("click", () => {
        const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${C.name}`, "ORG:Geneavour Innovations", `TEL;TYPE=CELL:${C.phone}`, `EMAIL:${C.email}`, "ADR:;;Esikafoambantem No. 1;Takoradi;;;Ghana", "END:VCARD"].join("\n");
        const url = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
        const a = document.createElement("a"); a.href = url; a.download = "James-Appiah.vcf"; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000); toast("📇 Contact file downloaded");
      });
      $("#shareBtn").addEventListener("click", async () => {
        const url = location.href;
        try { if (navigator.share) await navigator.share({ title: "James Appiah — Geneavour Innovations", url }); else { await navigator.clipboard.writeText(url); toast("🔗 Link copied to clipboard"); } }
        catch (err) { toast("🔗 Share cancelled"); }
      });
      $$("[data-sw]").forEach(b => b.addEventListener("click", () => {
        $$("[data-sw]").forEach(x => x.classList.remove("on")); b.classList.add("on");
        const c = SWATCHES[Number(b.dataset.sw)]; if (c) $("#ffront").style.background = `linear-gradient(135deg,${c[0]},${c[1]})`;
      }));
    }
  }

  GI.Demos = Object.freeze({ thumbs, html, init });
})();
