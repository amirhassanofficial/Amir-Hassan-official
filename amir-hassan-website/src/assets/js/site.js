/* Amir Hassan — site interactions. No dependencies. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky header state */
  const header = document.querySelector('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation */
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('primary-nav');
  const setNav = (open) => {
    root.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setNav(!root.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('nav-open')) { setNav(false); toggle.focus(); } });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (m) => m.matches && setNav(false));
  }

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => {
      // stagger siblings inside grids
      const p = el.parentElement;
      if (p && !el.style.getPropertyValue('--d')) {
        const sibs = [...p.children].filter((c) => c.classList.contains('reveal'));
        if (sibs.length > 1) el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 0.08}s`);
      }
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* Timeline progress + active node */
  const tl = document.querySelector('[data-timeline]');
  if (tl) {
    const items = [...tl.querySelectorAll('.tl-item')];
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = tl.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      tl.style.setProperty('--progress', p.toFixed(3));
      items.forEach((it) => {
        const ir = it.getBoundingClientRect();
        it.classList.toggle('is-active', ir.top + 30 < mid);
      });
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
  }

  /* Copy buttons (share link, media bio) */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const src = btn.getAttribute('data-copy');
      const text = src === 'url' ? window.location.href : (document.querySelector(src)?.innerText || '');
      const status = document.getElementById(btn.getAttribute('data-status'));
      try {
        await navigator.clipboard.writeText(text.trim());
        if (status) status.textContent = 'Copied to clipboard.';
      } catch {
        if (status) status.textContent = 'Copy failed — please select and copy manually.';
      }
      if (status) setTimeout(() => (status.textContent = ''), 3000);
    });
  });

  /* Contact form: posts to the configured endpoint, or composes an email */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.querySelector('.hp input').value) return; // spam trap
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const data = Object.fromEntries(new FormData(form));
      delete data.company_website;
      const endpoint = form.dataset.endpoint;
      const email = form.dataset.email;
      status.className = 'form-status';
      if (endpoint) {
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        status.textContent = 'Sending…';
        try {
          const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          status.classList.add('ok');
          status.textContent = 'Thank you — your message has been sent. Amir will get back to you soon.';
        } catch {
          status.classList.add('err');
          status.textContent = 'Sorry, the message could not be sent. Please try again in a moment.';
        } finally { btn.disabled = false; }
      } else if (email) {
        const subject = `${data.enquiry || 'Enquiry'} — ${data.name}`;
        const body = `${data.message}\n\n— ${data.name}\n${data.email}${data.organisation ? `\n${data.organisation}` : ''}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        status.classList.add('ok');
        status.textContent = 'Your email app should open with the message ready to send.';
      } else {
        status.classList.add('err');
        status.textContent = 'The contact form is not connected yet. Please reach out through the channels listed on this page.';
      }
    });
  }
})();
