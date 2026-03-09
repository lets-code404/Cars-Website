/* ===== THEME.JS — Dark/light theme toggle with localStorage ===== */
(function () {
  "use strict";

  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  const STORAGE_KEY = "carrs-theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");
    themeToggle.setAttribute(
      "aria-label",
      theme === "light" ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  applyTheme(getPreferredTheme());

  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("light-theme") ? "dark" : "light";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  });
})();
