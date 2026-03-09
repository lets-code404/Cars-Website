/* ===== MAIN.JS — Orchestrator: scroll reveal, stat counters, back-to-top, year, forms ===== */
(function () {
  "use strict";

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* ---------- Stat counters ---------- */
  const counters = document.querySelectorAll(".stat-number");
  if (counters.length) {
    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          const target = Number(node.dataset.target || "0");
          const decimal = Number(node.dataset.decimal || "0");
          const duration = 1200;
          const start = performance.now();
          const tick = (time) => {
            const progress = Math.min((time - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
            const value = target * ease;
            node.textContent = decimal ? value.toFixed(decimal) : Math.round(value).toLocaleString();
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          statObs.unobserve(node);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => statObs.observe(c));
  }

  /* ---------- Back to top button ---------- */
  const backBtn = document.getElementById("backToTop");
  if (backBtn) {
    window.addEventListener("scroll", () => {
      backBtn.classList.toggle("visible", window.scrollY > 400);
    }, { passive: true });
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Copyright year ---------- */
  document.querySelectorAll("#year").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.textContent = "Thanks! An advisor will contact you shortly.";
      contactForm.reset();
    });
  }

  /* ---------- Test Drive form ---------- */
  const testDriveForm = document.getElementById("testDriveForm");
  const testDriveStatus = document.getElementById("testDriveStatus");
  if (testDriveForm && testDriveStatus) {
    testDriveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      testDriveStatus.textContent = "Test drive confirmed! Our team will call you to finalize.";
      testDriveForm.reset();
    });
  }

  /* ---------- Appointment form ---------- */
  const appointmentForm = document.getElementById("appointmentForm");
  const appointmentStatus = document.getElementById("appointmentStatus");
  if (appointmentForm && appointmentStatus) {
    appointmentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      appointmentStatus.textContent = "Appointment booked! We'll send you a confirmation shortly.";
      appointmentForm.reset();
    });
  }

  /* ---------- Newsletter form ---------- */
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input");
      if (input && input.value.trim()) {
        input.value = "";
        const btn = newsletterForm.querySelector("button");
        if (btn) {
          const orig = btn.textContent;
          btn.textContent = "Subscribed ✓";
          btn.disabled = true;
          setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500);
        }
      }
    });
  }

  /* ---------- Car details page ---------- */
  const detailsContainer = document.getElementById("carDetailContent");
  if (detailsContainer && typeof CarrsInventory !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const carId = params.get("id");
    const car = carId ? CarrsInventory.getCarById(carId) : null;

    if (car) {
      CarrsInventory.addRecentlyViewed(car.id);
      document.title = `${car.name} | Carrs Display`;

      const allCars = CarrsInventory.getAllCars().filter((c) => c.id !== car.id);
      const related = allCars.slice(0, 3);

      detailsContainer.innerHTML = `
        <section class="car-hero-section container">
          <div class="car-hero-grid">
            <div>
              <div class="gallery-main" id="galleryMain">
                <img src="${car.image}" alt="${car.name}" id="galleryMainImg" width="800" height="500">
              </div>
              <div class="gallery-thumbs">
                <div class="gallery-thumb active" data-img="${car.image}"><img src="${car.image}" alt="${car.name} view 1"></div>
                <div class="gallery-thumb" data-img="${car.image}"><img src="${car.image}" alt="${car.name} view 2"></div>
                <div class="gallery-thumb" data-img="${car.image}"><img src="${car.image}" alt="${car.name} view 3"></div>
              </div>
            </div>
            <div class="car-info-panel">
              ${car.year >= 2026 ? '<span class="featured-badge" style="position:static;margin-bottom:0.5rem;display:inline-block;">New 2026</span>' : ''}
              <h1 class="car-detail-name">${car.name}</h1>
              <p class="car-detail-price">$${car.price.toLocaleString()}</p>
              <p class="muted">${car.desc}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem;">
                <a class="btn" href="contact.html#test-drive">Book Test Drive</a>
                <button class="btn btn-ghost" id="detailWishlistBtn" type="button">${CarrsInventory.isInWishlist(car.id) ? '♥ Wishlisted' : '♡ Add to Wishlist'}</button>
                <button class="btn btn-ghost" id="detailCompareBtn" type="button">${typeof CarrsCompare !== 'undefined' && CarrsCompare.isSelected(car.id) ? '✓ In Compare' : '+ Compare'}</button>
              </div>
              <div class="dealer-card" style="margin-top:1rem;">
                <h4>Dealer Information</h4>
                <p class="muted">Carrs Display — San Francisco</p>
                <p class="muted">450 Market Street, SF, CA 94105</p>
                <p class="muted">📞 +1 (415) 555-0148</p>
                <p class="muted">✉ support@carrsdisplay.com</p>
              </div>
            </div>
          </div>
        </section>

        <section class="section container reveal">
          <div class="section-heading"><h2>Specifications</h2></div>
          <div class="compare-wrap">
            <table class="specs-table">
              <tbody>
                <tr><th>Engine</th><td>${car.specs.engine}</td></tr>
                <tr><th>Acceleration</th><td>${car.specs.acceleration}</td></tr>
                <tr><th>Top Speed</th><td>${car.specs.topSpeed}</td></tr>
                <tr><th>Range</th><td>${car.range} mi</td></tr>
                <tr><th>Power</th><td>${car.power} hp</td></tr>
                <tr><th>Battery / Fuel</th><td>${car.specs.battery}</td></tr>
                <tr><th>Drivetrain</th><td>${car.specs.drivetrain}</td></tr>
                <tr><th>Transmission</th><td>${car.specs.transmission}</td></tr>
                <tr><th>Seats</th><td>${car.seats}</td></tr>
                <tr><th>Body Type</th><td>${car.body}</td></tr>
                <tr><th>Fuel Type</th><td>${car.fuel}</td></tr>
                <tr><th>Year</th><td>${car.year}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="section section-alt reveal">
          <div class="container">
            <div class="section-heading"><h2>Features</h2></div>
            <div class="features-grid">
              ${car.features.map((f) => `
                <div class="feature-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#4dc47d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
                  ${f}
                </div>`).join("")}
            </div>
          </div>
        </section>

        <section class="section container reveal" id="financing">
          <div class="section-heading">
            <h2>Finance This Car</h2>
            <p>Estimate your monthly payment for the ${car.name}.</p>
          </div>
          <form class="finance-grid" id="emiForm">
            <label>Vehicle Price ($)<input type="number" id="loanAmount" value="${car.price}" min="1000" required></label>
            <label>Down Payment ($)<input type="number" id="downPayment" value="${Math.round(car.price * 0.15)}" min="0" required></label>
            <label>Interest Rate (%)<input type="number" id="interestRate" value="7.5" min="0" step="0.1" required></label>
            <label>Tenure (months)<input type="number" id="loanMonths" value="60" min="6" required></label>
            <button class="btn" type="submit">Calculate EMI</button>
          </form>
          <div class="emi-result" id="emiResult" aria-live="polite">Monthly EMI: $0</div>
        </section>

        <section class="section section-alt reveal">
          <div class="container">
            <div class="section-heading"><h2>Related Cars</h2></div>
            <div class="related-cars-grid">
              ${related.map((r) => CarrsInventory.buildCardHTML(r)).join("")}
            </div>
          </div>
        </section>
      `;

      /* Re-init emi for this dynamically added form */
      const newEmiForm = document.getElementById("emiForm");
      const newEmiResult = document.getElementById("emiResult");
      if (newEmiForm && newEmiResult) {
        newEmiForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const vp = Number(document.getElementById("loanAmount").value || 0);
          const dp = Number(document.getElementById("downPayment").value || 0);
          const ar = Number(document.getElementById("interestRate").value || 0);
          const mo = Number(document.getElementById("loanMonths").value || 1);
          const pr = Math.max(vp - dp, 0);
          const mr = ar / 12 / 100;
          let emi = 0;
          if (mr === 0) emi = pr / mo;
          else { const f = Math.pow(1 + mr, mo); emi = (pr * mr * f) / (f - 1); }
          const tot = emi * mo, ti = tot - pr;
          const pp = tot > 0 ? (pr / tot) * 100 : 100;
          newEmiResult.innerHTML = `
            <div style="font-size:1.25rem;font-weight:800;margin-bottom:0.2rem;">Monthly EMI: $${emi.toFixed(2)}</div>
            <p class="muted" style="margin-bottom:1rem;">Loan: $${pr.toLocaleString()} | Total: $${Math.round(tot).toLocaleString()} | Interest: $${Math.round(ti).toLocaleString()}</p>
            <div class="emi-visual">
              <div class="emi-chart" style="background:conic-gradient(#38a2ff 0% ${pp}%, #ff3a52 ${pp}% 100%);"></div>
              <div class="emi-breakdown">
                <div class="emi-breakdown-item"><span class="emi-breakdown-dot" style="background:#38a2ff;"></span>Principal: $${pr.toLocaleString()} (${pp.toFixed(1)}%)</div>
                <div class="emi-breakdown-item"><span class="emi-breakdown-dot" style="background:#ff3a52;"></span>Interest: $${Math.round(ti).toLocaleString()} (${(100 - pp).toFixed(1)}%)</div>
              </div>
            </div>`;
        });
      }

      /* Detail page wishlist button */
      const wishBtn = document.getElementById("detailWishlistBtn");
      if (wishBtn) {
        wishBtn.addEventListener("click", () => {
          const isNow = CarrsInventory.toggleWishlist(car.id);
          wishBtn.textContent = isNow ? "♥ Wishlisted" : "♡ Add to Wishlist";
        });
      }

      /* Detail page compare button */
      const compBtn = document.getElementById("detailCompareBtn");
      if (compBtn && typeof CarrsCompare !== "undefined") {
        compBtn.addEventListener("click", () => {
          const added = CarrsCompare.toggle(car.id);
          compBtn.textContent = added ? "✓ In Compare" : "+ Compare";
        });
      }

      /* Gallery thumb clicks */
      document.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          document.querySelectorAll(".gallery-thumb").forEach((t) => t.classList.remove("active"));
          thumb.classList.add("active");
          const mainImg = document.getElementById("galleryMainImg");
          if (mainImg) mainImg.src = thumb.dataset.img;
        });
      });

      /* Re-observe reveal elements */
      document.querySelectorAll(".reveal:not(.show)").forEach((el) => {
        const obs = new IntersectionObserver(
          (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("show"); obs.unobserve(entry.target); } }); },
          { threshold: 0.12 }
        );
        obs.observe(el);
      });

    } else {
      detailsContainer.innerHTML = `
        <div class="section container" style="text-align:center;padding:4rem 0;">
          <h2>Car Not Found</h2>
          <p class="muted">The requested vehicle could not be found.</p>
          <a class="btn" href="index.html" style="margin-top:1rem;display:inline-block;">Browse Inventory</a>
        </div>`;
    }
  }
})();