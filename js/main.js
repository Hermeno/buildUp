// Mobile menu
const toggle = document.querySelector('.nav-toggle');
toggle?.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', document.body.classList.toggle('nav-open'));
});

// Hero slider (home only)
const slides = [...document.querySelectorAll('.slide')];
if (slides.length > 1) {
  let current = 0;
  let timer;
  const show = n => {
    slides[current].classList.remove('is-active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  };
  const autoplay = () => {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(current + 1), 6000);
  };
  document.querySelector('.hero-prev')?.addEventListener('click', () => { show(current - 1); autoplay(); });
  document.querySelector('.hero-next')?.addEventListener('click', () => { show(current + 1); autoplay(); });
  autoplay();
}

// Header search: open the first page that contains the term, highlighted via a text fragment
const search = document.querySelector('.search');
search?.addEventListener('submit', async e => {
  e.preventDefault();
  const q = search.q.value.trim();
  if (!q) return;
  for (const page of ['index.html', 'services.html', 'about.html', 'contact.html']) {
    const html = await fetch(page).then(r => r.text());
    const text = new DOMParser().parseFromString(html, 'text/html').body.textContent.toLowerCase();
    if (text.includes(q.toLowerCase())) {
      location.href = `${page}#:~:text=${encodeURIComponent(q)}`;
      return;
    }
  }
  search.q.value = '';
  search.q.placeholder = 'No results';
});

// Quote form
const form = document.querySelector('.quote-form');
if (form) {
  const service = new URLSearchParams(location.search).get('service');
  if (service) form.service.value = service;
  form.addEventListener('submit', e => {
    e.preventDefault();
    // shortcut: no backend yet, the request is not delivered anywhere; point the form at an email/form service once the company email exists.
    form.hidden = true;
    const done = document.querySelector('.form-done');
    done.hidden = false;
    done.focus();
  });
}

// Footer year
for (const el of document.querySelectorAll('[data-year]')) el.textContent = new Date().getFullYear();
