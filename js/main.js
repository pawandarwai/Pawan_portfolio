(function () {
  'use strict';

  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
  const projectsGrid = document.getElementById('projects-grid');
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

  /* --------------------------------------------------------
     Theme Toggle
     -------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('pd-theme', next); } catch (e) {}
    });
  }

  /* --------------------------------------------------------
     Subtle Rotating Role Line
     -------------------------------------------------------- */
  const roleEl = document.getElementById('rotating-role');
  if (roleEl && !reducedMotion) {
    const roles = ['full-stack web apps', 'serverless data pipelines', 'AI/ML prototypes', 'clean admin dashboards'];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % roles.length;
      roleEl.style.opacity = '0';
      setTimeout(() => {
        roleEl.textContent = roles[idx];
        roleEl.style.opacity = '1';
      }, 240);
    }, 2800);
  }

  /* --------------------------------------------------------
     Lightweight Ambient Constellation Canvas
     -------------------------------------------------------- */
  const canvas = document.getElementById('ambient-canvas');
  if (canvas && canvas.getContext && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let nodes = [];
    let W = 0;
    let H = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor(W / 42), 36);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22
      }));
    }

    function draw() {
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue('--dot-color').trim() || 'rgba(165,185,255,.22)';
      const isDark = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';

      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 130) {
            const alpha = (isDark ? 0.07 : 0.05) * (1 - d / 130);
            ctx.strokeStyle = isDark
              ? `rgba(255, 255, 255, ${alpha})`
              : `rgba(0, 0, 0, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(nodes[i].x, nodes[i].y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  /* --------------------------------------------------------
     Mobile Menu
     -------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenuOpen(false)));
  }

  /* --------------------------------------------------------
     Toast & Copy Email
     -------------------------------------------------------- */
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2500);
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

  /* --------------------------------------------------------
     Minimal Architectural Project Covers (until real screenshots)
     -------------------------------------------------------- */
  const coverConfig = {
    hub: {
      domain: 'Web Portal',
      meta: '21 teams · live sync',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>`
    },
    events: {
      domain: 'Event Platform',
      meta: 'Seat locking · API',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`
    },
    erp: {
      domain: 'Campus ERP',
      meta: 'Flask · MongoDB · RBAC',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`
    },
    bhoomi: {
      domain: 'Agri-Tech ML',
      meta: 'CNN · Leaf scan',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
    },
    alumni: {
      domain: 'Mentorship App',
      meta: 'Python · MongoDB',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    }
  };

  /* --------------------------------------------------------
     Render Project Cards
     -------------------------------------------------------- */
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = filtered
      .map((p, idx) => {
        const isFeatured = filter === 'all' && p.featured;
        const c = coverConfig[p.mockType] || coverConfig.hub;
        const num = String(idx + 1).padStart(2, '0');
        const visual = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy">`
          : `<div class="pro-cover" aria-hidden="true">
              <div class="pro-cover-top">
                <span class="pro-index">${num}</span>
                <span class="pro-icon">${c.icon}</span>
              </div>
              <div class="pro-cover-bottom">
                <span class="pro-domain">${escapeHtml(c.domain)}</span>
                <span class="pro-meta-mini">${escapeHtml(c.meta)}</span>
              </div>
            </div>`;

        const chips = p.tech.slice(0, isFeatured ? 4 : 3).map((t) => `<span>${escapeHtml(t)}</span>`).join('');
        const live = p.liveUrl ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : '';
        const repo = p.repoUrl ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : '';

        return `
          <article class="project-card${isFeatured ? ' is-featured' : ''}">
            <div class="project-visual">${visual}</div>
            <div class="project-body">
              <div class="project-meta">
                <span class="badge-pill ${escapeHtml(p.statusType)}">${escapeHtml(p.status)}</span>
                <span class="mono-date">${escapeHtml(p.date)}</span>
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              <p class="card-desc">${escapeHtml(p.summary)}</p>
              <div class="chip-row">${chips}</div>
              <div class="project-actions">
                <button class="card-cta open-case-btn" type="button" data-project-id="${escapeHtml(p.id)}">Case study →</button>
                <div class="ext-links">${live}${repo}</div>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  renderProjects('all');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderProjects(f);
    });
  });

  /* --------------------------------------------------------
     Case-Study Modal
     -------------------------------------------------------- */
  function openCaseStudy(id) {
    const p = projects.find((item) => item.id === id);
    if (!p || !modalBackdrop || !modalContent) return;
    lastFocusedEl = document.activeElement;
    const cs = p.caseStudy || {};

    const liveBtn = p.liveUrl ? `<a class="btn btn-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Site ↗</a>` : '';
    const repoBtn = p.repoUrl ? `<a class="btn btn-glass" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View Code ↗</a>` : '';

    modalContent.innerHTML = `
      <div class="modal-header">
        <span class="badge-pill ${escapeHtml(p.statusType)}">${escapeHtml(p.status)} · ${escapeHtml(p.date)}</span>
        <h2 id="modal-title">${escapeHtml(p.title)}</h2>
        <p>${escapeHtml(p.role)}</p>
      </div>
      <div class="modal-section"><h3>Problem</h3><p>${escapeHtml(cs.problem || p.summary)}</p></div>
      <div class="modal-section"><h3>Approach</h3><p>${escapeHtml(cs.solution || '')}</p></div>
      <div class="modal-section"><h3>Highlights</h3><ul>${(cs.highlights || p.impact).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div>
      <div class="modal-section"><h3>Outcome</h3><p>${escapeHtml(cs.outcome || '')}</p></div>
      <div class="modal-section"><h3>Stack</h3><div class="chip-row">${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div></div>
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

  /* --------------------------------------------------------
     Active Nav & Scroll Reveal
     -------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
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
    }, { threshold: 0.1 });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------
     Formspree Contact Form
     -------------------------------------------------------- */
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
          formStatus.textContent = 'Something went wrong. Please email me directly.';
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
