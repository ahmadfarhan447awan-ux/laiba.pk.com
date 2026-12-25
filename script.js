(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !expanded);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  const form = document.querySelector('#booking-form');
  if (!form) return;
  const dateInput = form.querySelector('#date');
  const error = form.querySelector('#form-error');
  const today = new Date();
  const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  dateInput.min = localToday;
  dateInput.addEventListener('input', () => {
    dateInput.setCustomValidity(dateInput.value && dateInput.value < localToday ? 'Please choose today or a future date.' : '');
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    error.textContent = '';
    dateInput.setCustomValidity(dateInput.value && dateInput.value < localToday ? 'Please choose today or a future date.' : '');
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Assalamu alaikum Laiba, I would like to request a bridal consultation.',
      '',
      `Name: ${data.get('name').trim()}`,
      `Phone: ${data.get('phone').trim()}`,
      `Dress of interest: ${data.get('dress')}`,
      `Preferred date: ${data.get('date')}`,
      `Measurements / notes: ${data.get('notes').trim() || 'Not provided'}`
    ].join('\n');
    const url = `https://wa.me/923055312011?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) error.textContent = 'Your browser blocked the WhatsApp window. Please allow pop-ups or use the WhatsApp link above.';
  });
})();
