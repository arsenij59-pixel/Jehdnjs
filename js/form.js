/* ---------- Форма бронирования ---------- */
(function bookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const submit = form.querySelector('button[type="submit"]');
  const success = form.querySelector('.booking-form__success');
  const originalHTML = submit.innerHTML;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = ['name', 'phone', 'date', 'time', 'guests'].map((id) =>
      form.querySelector(`#${id}`)
    );

    let valid = true;
    fields.forEach((el) => {
      if (!el.value.trim()) {
        valid = false;
        el.style.borderColor = '#A23B2A';
        setTimeout(() => (el.style.borderColor = ''), 1600);
      }
    });
    if (!valid) return;

    // Загрузка: спиннер + текст «Отправляем…»
    submit.disabled = true;
    submit.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2"
           style="animation: spin 0.9s linear infinite">
        <path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/>
      </svg>
      Отправляем…
    `;

    // Имитация отправки. Замените на реальный fetch / Formspree / Telegram Bot API
    setTimeout(() => {
      submit.innerHTML = originalHTML;
      submit.disabled = false;
      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1200);
  });
})();

/* Keyframes для спиннера вставляем в document */
(function spinnerStyle() {
  if (document.getElementById('spin-style')) return;
  const style = document.createElement('style');
  style.id = 'spin-style';
  style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(style);
})();
