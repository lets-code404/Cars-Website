/* ===== MODAL.JS — Quick View modal with image, specs, compare, test drive ===== */
var CarrsModal = (function () {
  "use strict";

  const carModal = document.getElementById("carModal");
  const modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("modalTitle");

  if (!carModal || !modalBody) return {};

  function openQuickView(carId) {
    if (typeof CarrsInventory === "undefined") return;
    const car = CarrsInventory.getCarById(carId);
    if (!car) return;

    /* Track recently viewed */
    CarrsInventory.addRecentlyViewed(carId);

    if (modalTitle) modalTitle.textContent = car.name;

    const inWish = CarrsInventory.isInWishlist(carId);
    const isCompared = typeof CarrsCompare !== "undefined" && CarrsCompare.isSelected(carId);

    modalBody.innerHTML = `
      <img class="modal-hero-img" src="${car.image}" alt="${car.name}" width="680" height="383">
      <p class="modal-car-price">$${car.price.toLocaleString()}</p>
      <p class="muted">${car.desc}</p>
      <div class="modal-specs">
        <article><h4>Body</h4><p>${car.body}</p></article>
        <article><h4>Fuel</h4><p>${car.fuel}</p></article>
        <article><h4>Range</h4><p>${car.range} mi</p></article>
        <article><h4>Power</h4><p>${car.power} hp</p></article>
        <article><h4>Seats</h4><p>${car.seats}</p></article>
        <article><h4>Year</h4><p>${car.year}</p></article>
      </div>
      <div class="modal-actions">
        <a class="btn btn-sm btn-details" href="car-details.html?id=${car.id}">
          Full Details
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <button class="btn btn-sm btn-ghost modal-compare-btn ${isCompared ? 'is-selected' : ''}" data-compare-id="${car.id}" type="button">
          ${isCompared ? '✓ Compared' : 'Compare'}
        </button>
        <button class="btn btn-sm btn-ghost modal-wishlist-btn ${inWish ? 'active' : ''}" data-wish-id="${car.id}" type="button">
          ${inWish ? '♥ Wishlisted' : '♡ Wishlist'}
        </button>
        <a class="btn btn-sm" href="contact.html#test-drive">Book Test Drive</a>
      </div>
    `;

    carModal.classList.add("open");
    carModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    /* Focus trap - focus close button */
    const closeBtn = carModal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    carModal.classList.remove("open");
    carModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    CarrsInventory.renderRecentlyViewed();
  }

  /* Close on backdrop / close button */
  carModal.addEventListener("click", (e) => {
    if (e.target.dataset.close === "modal" || e.target.closest("[data-close='modal']")) {
      close();
    }
    /* Compare button in modal */
    const compBtn = e.target.closest(".modal-compare-btn");
    if (compBtn && typeof CarrsCompare !== "undefined") {
      const cid = compBtn.dataset.compareId;
      const added = CarrsCompare.toggle(cid);
      compBtn.classList.toggle("is-selected", added);
      compBtn.textContent = added ? "✓ Compared" : "Compare";
    }
    /* Wishlist button in modal */
    const wishBtn = e.target.closest(".modal-wishlist-btn");
    if (wishBtn && typeof CarrsInventory !== "undefined") {
      const wid = wishBtn.dataset.wishId;
      const isNow = CarrsInventory.toggleWishlist(wid);
      wishBtn.classList.toggle("active", isNow);
      wishBtn.textContent = isNow ? "♥ Wishlisted" : "♡ Wishlist";
    }
  });

  /* Escape key */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  return {
    openQuickView: openQuickView,
    close: close
  };
})();
