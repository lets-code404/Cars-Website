/* ===== COMPARE.JS — Compare up to 4 cars, localStorage persistence ===== */
var CarrsCompare = (function () {
  "use strict";

  const STORAGE_KEY = "carrs-compare";
  const MAX_COMPARE = 4;

  function getList() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }

  function saveList(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function isSelected(carId) {
    return getList().includes(carId);
  }

  function toggle(carId) {
    const list = getList();
    const idx = list.indexOf(carId);
    if (idx > -1) {
      list.splice(idx, 1);
      saveList(list);
      renderInlineTable();
      return false;
    } else {
      if (list.length >= MAX_COMPARE) return false; /* Full */
      list.push(carId);
      saveList(list);
      renderInlineTable();
      return true;
    }
  }

  /* Sync compare buttons in car grid */
  function syncButtons() {
    const list = getList();
    document.querySelectorAll(".compare-btn").forEach((btn) => {
      const card = btn.closest(".car-card");
      if (!card) return;
      const id = card.dataset.id;
      const sel = list.includes(id);
      btn.classList.toggle("is-selected", sel);
      btn.textContent = sel ? "✓ Added" : "Compare";
    });
  }

  /* Event delegation for compare buttons in card grid */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".compare-btn");
    if (!btn || btn.closest(".modal-content")) return; /* Modal buttons handled by modal.js */
    const card = btn.closest(".car-card");
    if (!card) return;
    const id = card.dataset.id;
    const added = toggle(id);
    btn.classList.toggle("is-selected", added);
    btn.textContent = added ? "✓ Added" : "Compare";
  });

  /* ---------- Inline compare table (for index page) ---------- */
  function renderInlineTable() {
    const wrap = document.getElementById("compareTableWrap");
    if (!wrap || typeof CarrsInventory === "undefined") return;

    const list = getList();
    const cars = list.map((id) => CarrsInventory.getCarById(id)).filter(Boolean);

    if (!cars.length) {
      wrap.innerHTML = '<p class="compare-placeholder">Select cars from inventory to start comparison.</p>';
      return;
    }

    const rows = [
      { label: "Model", key: "name" },
      { label: "Brand", key: "brand" },
      { label: "Body Type", key: "body" },
      { label: "Fuel", key: "fuel" },
      { label: "Price", fn: (c) => "$" + c.price.toLocaleString() },
      { label: "Range", fn: (c) => c.range + " mi" },
      { label: "Power", fn: (c) => c.power + " hp" },
      { label: "Seats", key: "seats" },
      { label: "Year", key: "year" },
    ];

    const headerCells = cars.map((c) => `<th>${c.name}</th>`).join("");
    const bodyRows = rows.map((r) => {
      const cells = cars.map((c) => `<td>${r.fn ? r.fn(c) : c[r.key]}</td>`).join("");
      return `<tr><th>${r.label}</th>${cells}</tr>`;
    }).join("");

    wrap.innerHTML = `
      <table class="compare-table">
        <thead><tr><th>Spec</th>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
      <div style="margin-top:0.8rem;text-align:center;">
        <a class="btn btn-sm" href="compare.html">Open Full Comparison</a>
      </div>`;
  }

  /* ---------- Dedicated compare page ---------- */
  function initComparePage() {
    const container = document.getElementById("comparePageContainer");
    if (!container || typeof CarrsInventory === "undefined") return;

    function render() {
      const list = getList();
      const allCars = CarrsInventory.getAllCars();

      /* Slots */
      let slotsHTML = "";
      for (let i = 0; i < MAX_COMPARE; i++) {
        const carId = list[i] || "";
        const car = carId ? CarrsInventory.getCarById(carId) : null;

        if (car) {
          slotsHTML += `
            <div class="compare-car-slot filled">
              <img src="${car.image}" alt="${car.name}" style="width:100%;border-radius:10px;margin-bottom:0.5rem;" loading="lazy">
              <h3 style="font-size:1rem;">${car.name}</h3>
              <p class="muted" style="font-size:0.85rem;">$${car.price.toLocaleString()}</p>
              <button class="btn btn-sm btn-ghost" style="margin-top:0.4rem;" data-remove-compare="${car.id}">Remove</button>
            </div>`;
        } else {
          const options = allCars
            .filter((c) => !list.includes(c.id))
            .map((c) => `<option value="${c.id}">${c.name} — $${c.price.toLocaleString()}</option>`)
            .join("");
          slotsHTML += `
            <div class="compare-car-slot">
              <p class="muted">Select a car</p>
              <select class="compare-add-select" data-slot="${i}" aria-label="Select car to compare">
                <option value="">Choose...</option>
                ${options}
              </select>
            </div>`;
        }
      }

      /* Full comparison table */
      const cars = list.map((id) => CarrsInventory.getCarById(id)).filter(Boolean);
      let tableHTML = "";
      if (cars.length >= 2) {
        const rows = [
          { label: "Brand", key: "brand" },
          { label: "Body Type", key: "body" },
          { label: "Fuel", key: "fuel" },
          { label: "Price", fn: (c) => "$" + c.price.toLocaleString() },
          { label: "Range", fn: (c) => c.range + " mi" },
          { label: "Power", fn: (c) => c.power + " hp" },
          { label: "Seats", key: "seats" },
          { label: "Year", key: "year" },
          { label: "Engine", fn: (c) => c.specs.engine },
          { label: "Acceleration", fn: (c) => c.specs.acceleration },
          { label: "Top Speed", fn: (c) => c.specs.topSpeed },
          { label: "Drivetrain", fn: (c) => c.specs.drivetrain },
          { label: "Transmission", fn: (c) => c.specs.transmission },
        ];
        const headerCells = cars.map((c) => `<th>${c.name}</th>`).join("");
        const bodyRows = rows.map((r) => {
          const cells = cars.map((c) => `<td>${r.fn ? r.fn(c) : c[r.key]}</td>`).join("");
          return `<tr><th>${r.label}</th>${cells}</tr>`;
        }).join("");
        tableHTML = `
          <div class="compare-wrap" style="margin-top:2rem;">
            <table class="compare-table">
              <thead><tr><th>Spec</th>${headerCells}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>`;
      } else if (cars.length === 1) {
        tableHTML = '<p class="muted" style="margin-top:1.5rem;text-align:center;">Select at least 2 cars to compare.</p>';
      }

      container.innerHTML = `
        <div class="compare-page-grid">${slotsHTML}</div>
        ${tableHTML}`;
    }

    container.addEventListener("change", (e) => {
      const select = e.target.closest(".compare-add-select");
      if (!select || !select.value) return;
      const list = getList();
      if (list.length < MAX_COMPARE && !list.includes(select.value)) {
        list.push(select.value);
        saveList(list);
      }
      render();
    });

    container.addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-remove-compare]");
      if (!rmBtn) return;
      const list = getList().filter((id) => id !== rmBtn.dataset.removeCompare);
      saveList(list);
      render();
    });

    render();
  }

  /* Init */
  renderInlineTable();
  initComparePage();

  return {
    toggle: toggle,
    isSelected: isSelected,
    syncButtons: syncButtons,
    getList: getList,
    renderInlineTable: renderInlineTable
  };
})();
