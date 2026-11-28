/* ---------- Лайтбокс галереи ---------- */
(function galleryLightbox() {
  const modal = document.getElementById('lightbox');
  const img = modal?.querySelector('.lightbox__img');
  const closeBtn = modal?.querySelector('.lightbox__close');
  const cards = document.querySelectorAll('.gallery-card');
  if (!modal || !img || !cards.length) return;

  const open = (src, alt) => {
    img.src = src;
    img.alt = alt || '';
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const inner = card.querySelector('img');
      if (inner) open(inner.src, inner.alt);
    });
  });

  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();
