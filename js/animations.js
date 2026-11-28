/* ---------- Reveal при скролле ---------- */
(function revealOnScroll() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
  );

  els.forEach((el) => io.observe(el));
})();

/* ---------- Hero: запуск анимации (строки + подчёркивание) ---------- */
(function heroAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    hero.classList.add('is-revealed');
    return;
  }

  window.addEventListener('load', () => {
    requestAnimationFrame(() => hero.classList.add('is-revealed'));
  });
  setTimeout(() => hero.classList.add('is-revealed'), 900);
})();
