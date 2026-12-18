// Shared behaviour: mobile menu, "Book a call" contact form, client filter.
{
  // ---- Mobile menu ----
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
  }

  // ---- Contact form ("Book a call") ----
  // The form is the same on every page. To make it deliver email once the site
  // is hosted, set FORM_ENDPOINT to a form service URL (for example Formspree,
  // Basin or Netlify Forms). Until then, submissions are only shown on screen.
  const FORM_ENDPOINT = 'https://formspree.io/f/mwlbnwae';

  const dialog = document.getElementById('contact');
  const form = dialog && dialog.querySelector('form');
  const thanks = dialog && dialog.querySelector('.thanks');
  const plan = dialog && dialog.querySelector('#c-plan');

  const openForm = (preset) => {
    if (!dialog) return;
    form.hidden = false;
    thanks.hidden = true;
    if (preset && plan) plan.value = preset;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    const first = dialog.querySelector('#c-name');
    if (first) first.focus();
  };
  const closeForm = () => {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-book]');
    if (t) { e.preventDefault(); openForm(t.dataset.book || ''); }
  });
  if (dialog) {
    dialog.querySelector('.x').addEventListener('click', closeForm);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeForm(); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"], button:not([type])');
      let err = form.querySelector('.form-error');
      if (err) err.remove();
      if (FORM_ENDPOINT) {
        if (btn) btn.disabled = true;
        let ok = false;
        try {
          const data = new FormData(form);
          data.append('_subject', 'New "Book a call" request from benjaminfeldman.org');
          const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          ok = res.ok;
        } catch (e2) { ok = false; }
        if (btn) btn.disabled = false;
        if (!ok) {
          err = document.createElement('p');
          err.className = 'form-error';
          err.setAttribute('role', 'alert');
          err.textContent = 'Sorry, your message didn\u2019t send. Please try again in a moment.';
          form.appendChild(err);
          return;
        }
      }
      form.reset();
      form.hidden = true;
      thanks.hidden = false;
    });
  }
  // Open the form straight away when a page is reached with #book-a-call.
  if (location.hash === '#book-a-call') openForm('');

  // ---- Client filter (My Clients page) ----
  const filter = document.querySelector('.filter');
  if (filter) {
    const cards = [...document.querySelectorAll('.client')];
    filter.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      filter.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      const f = b.dataset.filter;
      cards.forEach((c) => { c.hidden = f !== 'all' && !c.dataset.tags.split(' ').includes(f); });
    });
  }
}
