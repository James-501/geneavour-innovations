/* =========================================================
   Endeavour Stores — pages/shop.js
   Full catalogue with department filters, search and sort.
   Reads ?cat= and ?q= from the address bar.
   ========================================================= */
(function (ES) {
  "use strict";
  ES.pages = ES.pages || {};

  const state = { cat: "all", q: "", sort: "featured" };

  const SORTERS = {
    featured: function (a, b) { return a.order - b.order; },
    "price-asc": function (a, b) { return a.price - b.price; },
    "price-desc": function (a, b) { return b.price - a.price; },
    rating: function (a, b) { return b.r - a.r || b.n - a.n; }
  };

  /** Products matching the current department, search and sort. */
  function filteredProducts() {
    const q = state.q.trim().toLowerCase();
    return ES.PRODUCTS.filter(function (p) {
      const inCat = state.cat === "all" || p.cat === state.cat;
      const matches = !q || (p.name + " " + p.cat + " " + p.desc).toLowerCase().includes(q);
      return inCat && matches;
    }).sort(SORTERS[state.sort]);
  }

  /** Keep the address bar in step so the page can be shared or refreshed. */
  function updateUrl() {
    const params = new URLSearchParams();
    if (state.cat !== "all") params.set("cat", state.cat);
    if (state.q) params.set("q", state.q);
    const qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }

  function renderChips() {
    const all = [{ id: "all", label: "All" }].concat(ES.CATEGORIES.map(function (c) { return { id: c.id, label: c.id }; }));
    ES.$("#chips").innerHTML = all.map(function (c) {
      return `<button class="chip${c.id === state.cat ? " is-active" : ""}" data-filter="${ES.esc(c.id)}">${ES.esc(c.label)}</button>`;
    }).join("");
  }

  function renderHeading() {
    const title = state.q ? `Results for “${state.q}”` : state.cat === "all" ? "All products" : state.cat;
    ES.$("#shopTitle").textContent = title;
    ES.$("#crumbCurrent").textContent = state.cat === "all" ? "Shop" : state.cat;
    document.title = title + " · Endeavour Stores";
  }

  function render() {
    const list = filteredProducts();
    ES.renderGrid(ES.$("#productGrid"), list);
    ES.$("#emptyState").hidden = list.length > 0;
    ES.$("#resultCount").textContent = list.length + " product" + (list.length === 1 ? "" : "s");
    renderChips();
    renderHeading();
    updateUrl();
  }

  function setCategory(cat) {
    state.cat = cat;
    state.q = "";
    const input = ES.$("#searchForm input[name=q]");
    if (input) input.value = "";
    render();
  }

  ES.pages.shop = function () {
    const cat = ES.param("cat");
    state.cat = ES.CATEGORIES.some(function (c) { return c.id === cat; }) ? cat : "all";
    state.q = ES.param("q") || "";

    ES.$("#chips").addEventListener("click", function (e) {
      const chip = e.target.closest("[data-filter]");
      if (chip) setCategory(chip.dataset.filter);
    });
    ES.$("#sortSelect").addEventListener("change", function (e) {
      state.sort = e.target.value;
      render();
    });
    ES.$("#clearFilters").addEventListener("click", function () { setCategory("all"); });

    // Live search while typing in the header box
    let timer;
    const input = ES.$("#searchForm input[name=q]");
    if (input) {
      input.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () { state.q = input.value; render(); }, 180);
      });
    }

    render();
  };
})(window.ES);
