/* ===== NAVBAR.JS — Sticky nav, mobile menu, search toggle, progress bar ===== */
(function () {
  "use strict";

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const searchToggle = document.getElementById("searchToggle");
  const navSearch = document.getElementById("navSearch");
  const navSearchForm = document.getElementById("navSearchForm");
  const navSearchInput = document.getElementById("navSearchInput");
  const progressBar = document.getElementById("scrollProgress");

  /* Mobile menu */
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open");
    });
  }

  /* Search bar toggle */
  if (searchToggle && navSearch && navSearchInput) {
    searchToggle.addEventListener("click", () => {
      const expanded = searchToggle.getAttribute("aria-expanded") === "true";
      searchToggle.setAttribute("aria-expanded", String(!expanded));
      navSearch.classList.toggle("open");
      if (!expanded) navSearchInput.focus();
    });
  }

  /* Nav search redirect */
  if (navSearchForm && navSearchInput) {
    navSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = navSearchInput.value.trim().toLowerCase();
      if (!query) return;
      const redirects = [
        { keywords: ["about", "team", "mission", "vision"], path: "about.html" },
        { keywords: ["contact", "advisor", "support", "test drive", "book"], path: "contact.html#test-drive" },
        { keywords: ["emi", "loan", "finance"], path: "index.html#financing" },
        { keywords: ["compare", "spec", "model", "car", "inventory"], path: "index.html#inventory" },
      ];
      const match = redirects.find((item) => item.keywords.some((kw) => query.includes(kw)));
      globalThis.location.href = match ? match.path : "index.html";
    });
  }

  /* Scroll progress bar */
  function updateProgress() {
    if (!progressBar) return;
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    progressBar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();
