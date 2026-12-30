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
          if (d < 140) {
            const alpha = (isDark ? 0.14 : 0.08) * (1 - d / 140);
            ctx.strokeStyle = isDark
              ? `rgba(125, 160, 255, ${alpha})`
              : `rgba(59, 130, 246, ${alpha})`;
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
     Modern Bespoke SVG Project Artwork
     -------------------------------------------------------- */
  const artConfig = {
    hub: {
      cls: 'art-hub',
      accent: 'rgba(91,140,255,.5)',
      glow: 'rgba(91,140,255,.4)',
      svg: `<svg viewBox="0 0 120 120" fill="none"><rect x="14" y="20" width="92" height="80" rx="14" stroke="#93C5FD" stroke-width="2.2" fill="rgba(255,255,255,0.06)"/><path d="M14 40h92" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="2"/><circle cx="28" cy="30" r="3" fill="#93C5FD"/><circle cx="39" cy="30" r="3" fill="#C4B5FD"/><circle cx="50" cy="30" r="3" fill="#67E8F9"/><rect x="26" y="54" width="30" height="32" rx="6" fill="rgba(91,140,255,0.35)" stroke="#93C5FD" stroke-width="1.5"/><rect x="64" y="54" width="30" height="12" rx="4" fill="rgba(155,107,255,0.45)"/><rect x="64" y="74" width="30" height="12" rx="4" fill="rgba(34,211,238,0.4)"/></svg>`
    },
    events: {
      cls: 'art-events',
      accent: 'rgba(34,211,238,.5)',
      glow: 'rgba(34,211,238,.36)',
      svg: `<svg viewBox="0 0 120 120" fill="none"><rect x="18" y="24" width="84" height="74" rx="14" stroke="#67E8F9" stroke-width="2.2" fill="rgba(255,255,255,0.06)"/><path d="M38 14v18M82 14v18M18 44h84" stroke="#67E8F9" stroke-width="2.2" stroke-linecap="round"/><circle cx="44" cy="64" r="5" fill="#67E8F9"/><circle cx="62" cy="64" r="5" fill="#93C5FD" fill-opacity="0.7"/><circle cx="80" cy="64" r="5" fill="#34D399"/><rect x="34" y="78" width="52" height="8" rx="4" fill="rgba(103,232,249,0.4)"/></svg>`
    },
    erp: {
      cls: 'art-erp',
      accent: 'rgba(251,191,36,.48)',
      glow: 'rgba(245,158,11,.35)',
      svg: `<svg viewBox="0 0 120 120" fill="none"><rect x="20" y="22" width="80" height="20" rx="8" stroke="#FCD34D" stroke-width="2.2" fill="rgba(251,191,36,0.16)"/><rect x="20" y="50" width="80" height="20" rx="8" stroke="#FDBA74" stroke-width="2.2" fill="rgba(249,115,22,0.14)"/><rect x="20" y="78" width="80" height="20" rx="8" stroke="#FCD34D" stroke-width="2.2" fill="rgba(251,191,36,0.12)"/><circle cx="36" cy="32" r="3.5" fill="#FCD34D"/><circle cx="36" cy="60" r="3.5" fill="#FDBA74"/><circle cx="36" cy="88" r="3.5" fill="#FCD34D"/></svg>`
    },
    bhoomi: {
      cls: 'art-bhoomi',
      accent: 'rgba(52,211,153,.5)',
      glow: 'rgba(16,185,129,.38)',
      svg: `<svg viewBox="0 0 120 120" fill="none"><path d="M60 98c0-36 30-56 36-74-30 2-62 20-62 56 0 9 5 15 12 18" stroke="#6EE7B7" stroke-width="2.4" fill="rgba(52,211,153,0.18)" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 94c14-18 32-34 52-46" stroke="#A7F3D0" stroke-width="2" stroke-linecap="round"/><rect x="16" y="16" width="88" height="88" rx="22" stroke="#34D399" stroke-opacity="0.35" stroke-width="1.8" stroke-dasharray="6 6"/></svg>`
    },
    alumni: {
      cls: 'art-alumni',
      accent: 'rgba(155,107,255,.52)',
      glow: 'rgba(155,107,255,.38)',
      svg: `<svg viewBox="0 0 120 120" fill="none"><path d="M36 42l24 18 24-18M36 78l24-18 24 18" stroke="#C4B5FD" stroke-width="2" stroke-opacity="0.65"/><circle cx="60" cy="60" r="11" fill="rgba(167,139,250,0.35)" stroke="#DDD6FE" stroke-width="2.2"/><circle cx="32" cy="40" r="8" fill="rgba(236,72,153,0.35)" stroke="#FBCFE8" stroke-width="2"/><circle cx="88" cy="40" r="8" fill="rgba(103,232,249,0.3)" stroke="#A5F3FC" stroke-width="2"/><circle cx="32" cy="80" r="8" fill="rgba(91,140,255,0.35)" stroke="#BFDBFE" stroke-width="2"/><circle cx="88" cy="80" r="8" fill="rgba(167,139,250,0.35)" stroke="#DDD6FE" stroke-width="2"/></svg>`
    }
  };

  /* --------------------------------------------------------
     Render Project Cards
     -------------------------------------------------------- */
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = filtered
      .map((p) => {
        const isFeatured = filter === 'all' && p.featured;
        const art = artConfig[p.mockType] || artConfig.hub;
        const visual = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy">`
          : `<div class="art-bg ${art.cls}" aria-hidden="true">${art.svg}</div>`;

        const chips = p.tech.slice(0, isFeatured ? 4 : 3).map((t) => `<span>${escapeHtml(t)}</span>`).join('');
        const live = p.liveUrl ? `<a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live ↗</a>` : '';
        const repo = p.repoUrl ? `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : '';

        return `
          <article class="project-card${isFeatured ? ' is-featured' : ''}" style="--card-accent-border:${art.accent};--card-glow:${art.glow}">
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
