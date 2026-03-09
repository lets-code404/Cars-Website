/* ===== CAROUSEL.JS — Hero carousel with auto-play, touch, keyboard support ===== */
(function () {
  "use strict";

  const carousel = document.getElementById("homeCarousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
  const dots = Array.from(carousel.querySelectorAll(".dot"));
  const prevBtn = carousel.querySelector('[data-action="prev"]');
  const nextBtn = carousel.querySelector('[data-action="next"]');

  let index = 0;
  let timer;
  let touchStartX = 0;

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, si) => s.classList.toggle("is-active", si === index));
    dots.forEach((d, di) => {
      d.classList.toggle("is-active", di === index);
      d.setAttribute("aria-selected", String(di === index));
    });
  }

  function startAuto() {
    timer = setInterval(() => goTo(index + 1), 4000);
  }
  function stopAuto() {
    clearInterval(timer);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { stopAuto(); goTo(index - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { stopAuto(); goTo(index + 1); startAuto(); });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => { stopAuto(); goTo(Number(dot.dataset.slide)); startAuto(); });
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);
  carousel.addEventListener("focusin", stopAuto);
  carousel.addEventListener("focusout", startAuto);

  /* Touch */
  carousel.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  carousel.addEventListener("touchend", (e) => {
    const dist = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dist) > 40) { stopAuto(); goTo(dist > 0 ? index - 1 : index + 1); startAuto(); }
  });

  /* Keyboard */
  carousel.setAttribute("tabindex", "0");
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { stopAuto(); goTo(index - 1); startAuto(); }
    if (e.key === "ArrowRight") { stopAuto(); goTo(index + 1); startAuto(); }
  });

  goTo(0);
  startAuto();
})();
