(function () {
  'use strict';

  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
  const featuredSlot = document.getElementById('featured-slot');
  const projectList = document.getElementById('project-list');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const modalBackdrop = document.getElementById('case-modal');
  const modalContent = document.getElementById('modal-content');
  const modalCloseBtn = document.getElementById('modal-close');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lastFocusedEl = null;
  let toastTimer = null;

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Theme Toggle */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('pd-theme', next); } catch (e) {}
    });
  }

  /* Mobile Menu */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true'));
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenuOpen(false)));
  }

  /* Toast & Copy Email */
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'pawandarwai59@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const inp = document.createElement('input');
        inp.value = email;
        document.body.appendChild(inp);
        inp.select();
        document.execCommand('copy');
        document.body.removeChild(inp);
      }
      showToast('Copied: ' + email);
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Render Featured Spotlight + Clean Project Rows */
  function renderWork(filter = 'all') {
    if (!featuredSlot || !projectList) return;

    const filtered = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter));
    const featured = filter === 'all' ? filtered.find((p) => p.featured) : null;
    const rows = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

    if (featured) {
      const rightPanel = featured.image
        ? `<div class="spotlight-img"><img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)} screenshot" loading="lazy"></div>`
        : `<div class="spotlight-facts">
            <div><strong>Solo &amp; Team</strong><span>Dynamic event &amp; hackathon registration</span></div>
            <div><strong>LockService</strong><span>Duplicate blocking &amp; safe seat limits</span></div>
            <div><strong>Admin Portal</strong><span>WebP uploads, passes, certificates &amp; CSV</span></div>
          </div>`;

      featuredSlot.innerHTML = `
        <article class="spotlight">
          <div>
            <span class="spotlight-badge">Live · Featured Project</span>
            <h3>${escapeHtml(featured.title)}</h3>
            <p>${escapeHtml(featured.summary)}</p>
            <div class="spotlight-actions">
              ${featured.liveUrl ? `<a class="btn btn-sm btn-accent" href="${escapeHtml(featured.liveUrl)}" target="_blank" rel="noopener noreferrer">Live site ↗</a>` : ''}
              ${featured.repoUrl ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(featured.repoUrl)}" target="_blank" rel="noopener noreferrer">Source code</a>` : ''}
              <button class="btn btn-sm btn-outline open-case-btn" type="button" data-project-id="${escapeHtml(featured.id)}">Case study</button>
            </div>
          </div>
          ${rightPanel}
        </article>`;
    } else {
      featuredSlot.innerHTML = '';
    }

    projectList.innerHTML = rows
      .map((p, i) => {
        const idx = String(featured ? i + 2 : i + 1).padStart(2, '0');
        const tags = p.tech.slice(0, 2).map((t) => `<span>${escapeHtml(t)}</span>`).join('');
        return `
          <article class="project-row">
            <span class="row-idx">${idx}</span>
            <div class="row-main">
              <div class="row-title-line">
                <h3>${escapeHtml(p.title)}</h3>
                <span class="status-tag ${escapeHtml(p.statusType)}">${escapeHtml(p.status)}</span>
              </div>
              <p class="row-desc">${escapeHtml(p.summary)}</p>
            </div>
            <div class="row-right">
              <div class="row-tags">${tags}</div>
              <button class="row-btn open-case-btn" type="button" data-project-id="${escapeHtml(p.id)}">Details →</button>
            </div>
          </article>`;
      })
      .join('');
  }

  renderWork('all');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderWork(f);
    });
  });

  /* Case-Study Modal */
  function openCaseStudy(id) {
    const p = projects.find((item) => item.id === id);
    if (!p || !modalBackdrop || !modalContent) return;
    lastFocusedEl = document.activeElement;
    const cs = p.caseStudy || {};

    const liveBtn = p.liveUrl ? `<a class="btn btn-accent" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open live site ↗</a>` : '';
    const repoBtn = p.repoUrl ? `<a class="btn btn-outline" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View code ↗</a>` : '';

    modalContent.innerHTML = `
      <div class="modal-header">
        <span class="status-tag ${escapeHtml(p.statusType)}">${escapeHtml(p.status)} · ${escapeHtml(p.date)}</span>
        <h2 id="modal-title">${escapeHtml(p.title)}</h2>
        <p>${escapeHtml(p.role)}</p>
      </div>
      <div class="modal-section"><h3>Problem</h3><p>${escapeHtml(cs.problem || p.summary)}</p></div>
      <div class="modal-section"><h3>Approach</h3><p>${escapeHtml(cs.solution || '')}</p></div>
      <div class="modal-section"><h3>Highlights</h3><ul>${(cs.highlights || p.impact).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div>
      <div class="modal-section"><h3>Outcome</h3><p>${escapeHtml(cs.outcome || '')}</p></div>
      <div class="modal-section"><h3>Stack</h3><div class="tag-group">${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div></div>
      ${liveBtn || repoBtn ? `<div class="modal-actions">${liveBtn}${repoBtn}</div>` : ''}
    `;

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeCaseStudy() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-case-btn');
    if (trigger) openCaseStudy(trigger.dataset.projectId);
  });
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCaseStudy);
  if (modalBackdrop) modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeCaseStudy(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCaseStudy(); setMenuOpen(false); } });

  /* Active Nav & Scroll Reveal */
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((s) => navObs.observe(s));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* Formspree Contact Form */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (form && formStatus && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const action = form.getAttribute('action') || '';
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please fill in all fields.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }
      if (action.includes('YOUR_FORM_ID')) {
        formStatus.className = 'form-status is-info';
        formStatus.textContent = 'Connect your Formspree ID in index.html, or email pawandarwai59@gmail.com directly.';
        return;
      }

      submitBtn.disabled = true;
      formStatus.className = 'form-status';
      formStatus.textContent = 'Sending...';
      try {
        const res = await fetch(action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        if (res.ok) {
          form.reset();
          formStatus.className = 'form-status is-success';
          formStatus.textContent = 'Message sent! I will reply soon.';
          showToast('Message sent!');
        } else {
          formStatus.className = 'form-status is-error';
          formStatus.textContent = 'Could not send message. Please email me directly.';
        }
      } catch (err) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Network error. Please try again.';
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
