/* ===== FILTERS.JS — Advanced filtering with debounce ===== */
(function () {
  "use strict";

  const searchInput = document.getElementById("carSearch");
  const brandFilter = document.getElementById("brandFilter");
  const bodyFilter = document.getElementById("bodyFilter");
  const fuelFilter = document.getElementById("fuelFilter");
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceRangeValue");
  const sortPrice = document.getElementById("sortPrice");
  const resetBtn = document.getElementById("resetFilters");

  if (!searchInput && !bodyFilter) return; /* Not on inventory page */

  /* Debounce utility */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /* Update price label */
  function updatePriceLabel() {
    if (priceRange && priceValue) {
      const val = Number(priceRange.value);
      priceValue.textContent = val >= 100000 ? "Any" : "$" + val.toLocaleString();
    }
  }

  /* Main filter function */
  function applyFilters() {
    if (typeof CarrsInventory === "undefined") return;

    const allCars = CarrsInventory.getAllCars();
    const keyword = (searchInput?.value || "").trim().toLowerCase();
    const brand = brandFilter?.value || "all";
    const body = bodyFilter?.value || "all";
    const fuel = fuelFilter?.value || "all";
    const maxPrice = priceRange ? Number(priceRange.value) : 100000;
    const sort = sortPrice?.value || "default";

    let result = allCars.filter((car) => {
      if (keyword && !car.name.toLowerCase().includes(keyword) && !car.brand.toLowerCase().includes(keyword)) return false;
      if (brand !== "all" && car.brand !== brand) return false;
      if (body !== "all" && car.body !== body) return false;
      if (fuel !== "all" && car.fuel !== fuel) return false;
      if (maxPrice < 100000 && car.price > maxPrice) return false;
      return true;
    });

    if (sort === "asc") result.sort((a, b) => a.price - b.price);
    else if (sort === "desc") result.sort((a, b) => b.price - a.price);
    else if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));

    CarrsInventory.setFilteredCars(result);
    CarrsInventory.renderGrid();
  }

  const debouncedFilter = debounce(applyFilters, 280);

  /* Bind events */
  if (searchInput) searchInput.addEventListener("input", debouncedFilter);
  [brandFilter, bodyFilter, fuelFilter, sortPrice].forEach((el) => {
    if (el) el.addEventListener("change", applyFilters);
  });

  if (priceRange) {
    priceRange.addEventListener("input", () => {
      updatePriceLabel();
      debouncedFilter();
    });
    updatePriceLabel();
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (brandFilter) brandFilter.value = "all";
      if (bodyFilter) bodyFilter.value = "all";
      if (fuelFilter) fuelFilter.value = "all";
      if (priceRange) priceRange.value = priceRange.max || "100000";
      if (sortPrice) sortPrice.value = "default";
      updatePriceLabel();
      applyFilters();
    });
  }
})();
