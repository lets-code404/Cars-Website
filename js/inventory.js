/* ===== INVENTORY.JS — Car data store, rendering, wishlist, recently viewed, pagination ===== */
var CarrsInventory = (function () {
  "use strict";

  /* ---------- Car Data Store ---------- */
  const CARS = [
    {
      id: "sportline-gt", name: "SportLine GT", brand: "SportLine", body: "Sedan", fuel: "Electric",
      price: 48000, range: 420, power: 320, seats: 5, year: 2025,
      image: "images/car1.png",
      desc: "A performance-tuned electric sedan with premium comfort, verified inspection, and race-inspired handling.",
      features: ["Adaptive Cruise Control", "360° Camera", "Heated Seats", "Panoramic Roof", "Wireless Charging", "Premium Sound System"],
      specs: { engine: "Dual Motor AWD", acceleration: "3.8s 0-60 mph", topSpeed: "155 mph", battery: "82 kWh", drivetrain: "AWD", transmission: "Single-Speed Auto" }
    },
    {
      id: "urbanx-suv", name: "UrbanX SUV", brand: "UrbanX", body: "SUV", fuel: "Electric",
      price: 58000, range: 390, power: 360, seats: 7, year: 2025,
      image: "images/car2.png",
      desc: "A spacious electric SUV with 7-seater comfort, advanced safety suite, and all-terrain capability.",
      features: ["7-Seater Configuration", "Adaptive Air Suspension", "Auto Park", "Head-Up Display", "Lane Keep Assist", "Tow Package"],
      specs: { engine: "Tri Motor AWD", acceleration: "4.2s 0-60 mph", topSpeed: "140 mph", battery: "95 kWh", drivetrain: "AWD", transmission: "Single-Speed Auto" }
    },
    {
      id: "velocity-coupe", name: "Velocity Coupe", brand: "Velocity", body: "Coupe", fuel: "Electric",
      price: 62000, range: 410, power: 410, seats: 4, year: 2025,
      image: "images/car3.png",
      desc: "A sleek electric coupe with track-ready performance, carbon fiber accents, and luxury interior.",
      features: ["Carbon Fiber Spoiler", "Sport Suspension", "Launch Control", "Premium Leather", "Ambient Lighting", "Performance Brakes"],
      specs: { engine: "Dual Motor RWD", acceleration: "3.2s 0-60 mph", topSpeed: "168 mph", battery: "88 kWh", drivetrain: "RWD", transmission: "Single-Speed Auto" }
    },
    {
      id: "aero-lux", name: "Aero Lux", brand: "Aero", body: "Sedan", fuel: "Electric",
      price: 71000, range: 460, power: 450, seats: 5, year: 2026,
      image: "images/car4.png",
      desc: "The flagship luxury sedan with whisper-quiet ride, executive seating, and autonomous driving capability.",
      features: ["Executive Rear Seat", "Massage Seats", "Air Purification", "Autonomous Driving L3", "Night Vision", "Matrix LED Headlights"],
      specs: { engine: "Tri Motor AWD", acceleration: "3.0s 0-60 mph", topSpeed: "162 mph", battery: "100 kWh", drivetrain: "AWD", transmission: "Single-Speed Auto" }
    },
    {
      id: "sportline-gt-plus", name: "SportLine GT Plus", brand: "SportLine", body: "Sedan", fuel: "Hybrid",
      price: 54000, range: 520, power: 380, seats: 5, year: 2026,
      image: "images/car5.png",
      desc: "An enhanced GT with hybrid powertrain, extended range, and upgraded interior appointments.",
      features: ["Hybrid Powertrain", "Active Noise Cancellation", "Ventilated Seats", "Gesture Control", "Augmented Reality HUD", "Harman Kardon Audio"],
      specs: { engine: "Hybrid I4 + Motor", acceleration: "3.5s 0-60 mph", topSpeed: "160 mph", battery: "65 kWh + ICE", drivetrain: "AWD", transmission: "8-Speed DCT" }
    },
    {
      id: "urbanx-signature", name: "UrbanX Signature", brand: "UrbanX", body: "SUV", fuel: "Petrol",
      price: 64000, range: 480, power: 400, seats: 7, year: 2026,
      image: "images/car6.png",
      desc: "The premium signature edition SUV with hand-stitched leather, performance exhaust, and bespoke color options.",
      features: ["Bespoke Paint", "Hand-Stitched Leather", "Quad Exhaust", "Active Roll Stabilization", "Terrain Response", "Premium Audio 18-Speaker"],
      specs: { engine: "V6 Twin-Turbo", acceleration: "4.0s 0-60 mph", topSpeed: "155 mph", battery: "N/A", drivetrain: "AWD", transmission: "9-Speed Auto" }
    },
    {
      id: "velocity-roadster", name: "Velocity Roadster", brand: "Velocity", body: "Coupe", fuel: "Electric",
      price: 78000, range: 380, power: 520, seats: 2, year: 2026,
      image: "images/car3.png",
      desc: "An exhilarating open-top electric roadster with blistering speed and head-turning design.",
      features: ["Retractable Hardtop", "Track Mode", "Carbon Ceramic Brakes", "Racing Seats", "Digital Cockpit", "Torque Vectoring"],
      specs: { engine: "Dual Motor RWD", acceleration: "2.8s 0-60 mph", topSpeed: "175 mph", battery: "78 kWh", drivetrain: "RWD", transmission: "Single-Speed Auto" }
    },
    {
      id: "aero-touring", name: "Aero Touring", brand: "Aero", body: "SUV", fuel: "Hybrid",
      price: 85000, range: 550, power: 480, seats: 5, year: 2026,
      image: "images/car4.png",
      desc: "A grand touring SUV that blends luxury, range, and versatility for cross-country adventures.",
      features: ["Air Suspension", "Adaptive Dampers", "Rear Entertainment", "Executive Seating", "360° Surround View", "Self-Leveling Suspension"],
      specs: { engine: "V6 Hybrid AWD", acceleration: "3.6s 0-60 mph", topSpeed: "150 mph", battery: "72 kWh + ICE", drivetrain: "AWD", transmission: "10-Speed Auto" }
    }
  ];

  const ITEMS_PER_PAGE = 6;
  let currentPage = 1;
  let filteredCars = [...CARS];

  /* ---------- Wishlist (localStorage) ---------- */
  const WISHLIST_KEY = "carrs-wishlist";

  function getWishlist() {
    try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }
    catch { return []; }
  }

  function saveWishlist(list) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    updateWishlistCount();
  }

  function toggleWishlist(carId) {
    const list = getWishlist();
    const idx = list.indexOf(carId);
    if (idx > -1) list.splice(idx, 1);
    else list.push(carId);
    saveWishlist(list);
    return list.includes(carId);
  }

  function isInWishlist(carId) {
    return getWishlist().includes(carId);
  }

  function updateWishlistCount() {
    const badge = document.getElementById("wishlistCount");
    if (badge) {
      const count = getWishlist().length;
      badge.textContent = count || "";
      badge.setAttribute("data-count", count);
    }
  }

  /* ---------- Recently Viewed (localStorage) ---------- */
  const RECENT_KEY = "carrs-recently-viewed";
  const MAX_RECENT = 4;

  function getRecentlyViewed() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY)) || []; }
    catch { return []; }
  }

  function addRecentlyViewed(carId) {
    let list = getRecentlyViewed().filter((id) => id !== carId);
    list.unshift(carId);
    if (list.length > MAX_RECENT) list = list.slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  }

  function renderRecentlyViewed() {
    const container = document.getElementById("recentlyViewedGrid");
    if (!container) return;
    const ids = getRecentlyViewed();
    if (!ids.length) {
      container.innerHTML = '<p class="muted">No recently viewed cars yet.</p>';
      return;
    }
    container.innerHTML = ids.map((id) => {
      const car = getCarById(id);
      if (!car) return "";
      return `
        <article class="recently-viewed-card" data-id="${car.id}" onclick="CarrsInventory.openDetails('${car.id}')">
          <img src="${car.image}" alt="${car.name}" loading="lazy" width="400" height="250">
          <div class="rv-body">
            <h4>${car.name}</h4>
            <p>$${car.price.toLocaleString()}</p>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------- Getters ---------- */
  function getAllCars() { return CARS; }
  function getCarById(id) { return CARS.find((c) => c.id === id) || null; }
  function getFilteredCars() { return filteredCars; }
  function setFilteredCars(cars) { filteredCars = cars; currentPage = 1; }

  /* ---------- Pagination ---------- */
  function getCurrentPage() { return currentPage; }
  function setCurrentPage(p) { currentPage = p; }
  function getTotalPages() { return Math.max(1, Math.ceil(filteredCars.length / ITEMS_PER_PAGE)); }
  function getPagedCars() {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredCars.slice(start, start + ITEMS_PER_PAGE);
  }

  /* ---------- SVG icon helpers ---------- */
  function svgHeart() {
    return '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  }
  function svgRange() {
    return '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>';
  }
  function svgPower() {
    return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';
  }
  function svgSeats() {
    return '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  }
  function svgArrow() {
    return '<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  }

  /* ---------- Card HTML builder ---------- */
  function buildCardHTML(car) {
    const inWish = isInWishlist(car.id);
    return `
      <article class="car-card hover-lift" data-id="${car.id}" data-name="${car.name}" data-brand="${car.brand}"
               data-body="${car.body}" data-fuel="${car.fuel}" data-price="${car.price}"
               data-range="${car.range}" data-power="${car.power}" data-seats="${car.seats}">
        <div class="car-img-wrap">
          <img src="${car.image}" width="600" height="375" loading="lazy" alt="${car.name}">
          <button class="wishlist-btn ${inWish ? 'active' : ''}" type="button" aria-label="${inWish ? 'Remove from' : 'Add to'} wishlist" data-wishlist="${car.id}">
            ${svgHeart()}
          </button>
          ${car.year >= 2026 ? '<span class="featured-badge">New 2026</span>' : ''}
        </div>
        <div class="car-body">
          <h3>${car.name}</h3>
          <p class="price-tag">$${car.price.toLocaleString()}</p>
          <ul class="spec-list-icons">
            <li>${svgRange()} ${car.range} mi</li>
            <li>${svgPower()} ${car.power} hp</li>
            <li>${svgSeats()} ${car.seats} seats</li>
          </ul>
          <div class="card-actions">
            <button class="btn btn-sm btn-details details-btn" type="button">View Details ${svgArrow()}</button>
            <button class="btn btn-sm btn-ghost compare-btn" type="button">Compare</button>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Render inventory grid ---------- */
  function renderGrid() {
    const grid = document.getElementById("carGrid");
    const skeletons = document.getElementById("carSkeletons");
    const emptyState = document.getElementById("emptyState");
    const paginationWrap = document.getElementById("paginationWrap");
    if (!grid) return;

    const paged = getPagedCars();

    if (skeletons) skeletons.classList.add("hidden");
    grid.classList.remove("hidden");

    if (!paged.length) {
      grid.innerHTML = "";
      if (emptyState) emptyState.classList.remove("hidden");
      if (paginationWrap) paginationWrap.innerHTML = "";
      return;
    }

    if (emptyState) emptyState.classList.add("hidden");
    grid.innerHTML = paged.map(buildCardHTML).join("");

    /* Re-bind detail buttons with event delegation below */
    renderPagination();
    syncCompareButtons();
  }

  /* ---------- Render pagination ---------- */
  function renderPagination() {
    const wrap = document.getElementById("paginationWrap");
    if (!wrap) return;
    const total = getTotalPages();
    if (total <= 1) { wrap.innerHTML = ""; return; }

    let html = `<button class="pagination-btn" data-page="prev" ${currentPage <= 1 ? 'disabled' : ''} aria-label="Previous page">&#10094;</button>`;
    for (let i = 1; i <= total; i++) {
      html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    html += `<button class="pagination-btn" data-page="next" ${currentPage >= total ? 'disabled' : ''} aria-label="Next page">&#10095;</button>`;
    wrap.innerHTML = html;
  }

  /* Handle delegation on pagination */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".pagination-btn");
    if (!btn) return;
    const val = btn.dataset.page;
    if (val === "prev") { if (currentPage > 1) { currentPage--; renderGrid(); } }
    else if (val === "next") { if (currentPage < getTotalPages()) { currentPage++; renderGrid(); } }
    else { currentPage = Number(val); renderGrid(); }
    /* Scroll to inventory top */
    const inv = document.getElementById("inventory");
    if (inv) inv.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- Event delegation for car grid ---------- */
  document.addEventListener("click", (e) => {
    /* Wishlist heart */
    const wishBtn = e.target.closest(".wishlist-btn");
    if (wishBtn) {
      e.stopPropagation();
      const carId = wishBtn.dataset.wishlist;
      const isNow = toggleWishlist(carId);
      wishBtn.classList.toggle("active", isNow);
      wishBtn.setAttribute("aria-label", isNow ? "Remove from wishlist" : "Add to wishlist");
      return;
    }

    /* Details button */
    const detailsBtn = e.target.closest(".details-btn");
    if (detailsBtn) {
      const card = detailsBtn.closest(".car-card");
      if (card) openDetails(card.dataset.id);
      return;
    }

    /* Compare button handled by compare.js */
  });

  /* Placeholder for compare sync — will be called by compare.js */
  function syncCompareButtons() {
    if (typeof CarrsCompare !== "undefined" && CarrsCompare.syncButtons) {
      CarrsCompare.syncButtons();
    }
  }

  /* ---------- Open Details (modal or navigate) ---------- */
  function openDetails(carId) {
    addRecentlyViewed(carId);
    if (typeof CarrsModal !== "undefined" && CarrsModal.openQuickView) {
      CarrsModal.openQuickView(carId);
    }
  }

  /* ---------- Init ---------- */
  function init() {
    updateWishlistCount();
    const grid = document.getElementById("carGrid");
    if (grid) {
      /* Show skeletons briefly, then render */
      setTimeout(() => renderGrid(), 500);
    }
    renderRecentlyViewed();
  }

  init();

  /* Public API */
  return {
    getAllCars: getAllCars,
    getCarById: getCarById,
    getFilteredCars: getFilteredCars,
    setFilteredCars: setFilteredCars,
    getCurrentPage: getCurrentPage,
    setCurrentPage: setCurrentPage,
    renderGrid: renderGrid,
    renderRecentlyViewed: renderRecentlyViewed,
    toggleWishlist: toggleWishlist,
    isInWishlist: isInWishlist,
    updateWishlistCount: updateWishlistCount,
    addRecentlyViewed: addRecentlyViewed,
    openDetails: openDetails,
    buildCardHTML: buildCardHTML,
    CARS: CARS
  };
})();
