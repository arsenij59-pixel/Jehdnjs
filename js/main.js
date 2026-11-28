/* ---------- Шапка: фон + скрытие при скролле вниз ---------- */
(function headerScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  let lastY = window.scrollY;
  const hideAfter = 120;

  function onScroll() {
    const y = window.scrollY;

    if (y > 20) header.classList.add('header--scrolled');
    else header.classList.remove('header--scrolled');

    if (y > hideAfter && y > lastY + 4) {
      header.classList.add('header--hidden');
    } else if (y < lastY - 4 || y <= hideAfter) {
      header.classList.remove('header--hidden');
    }

    lastY = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ---------- Липкая кнопка «Заказать» ---------- */
(function stickyCta() {
  const cta = document.getElementById('sticky-cta');
  const hero = document.querySelector('.hero');
  if (!cta || !hero) return;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) cta.classList.remove('is-visible');
      else cta.classList.add('is-visible');
    },
    { threshold: 0, rootMargin: '-40% 0px 0px 0px' }
  );
  io.observe(hero);
})();

/* ---------- Плавный скролл с учётом шапки ---------- */
(function smoothAnchors() {
  const header = document.getElementById('header');
  const offset = header ? header.offsetHeight + 12 : 88;

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ---------- Бургер-меню ---------- */
(function mobileMenu() {
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('mobile-menu');
  if (!burger || !menu) return;

  const open = () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', open);
  menu.querySelectorAll('[data-menu-close]').forEach((el) =>
    el.addEventListener('click', close)
  );
  menu.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', close)
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) close();
  });
})();

/* ---------- Год в футере ---------- */
(function year() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
