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

  let lastFocusedEl = null;
  let toastTimer = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------
     Theme Toggle (Dark default + Light option)
     -------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('pd-theme', next);
      } catch (e) {}
    });
  }

  /* --------------------------------------------------------
     Mobile Navigation Menu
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
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  /* --------------------------------------------------------
     Toast Notification Helper
     -------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* --------------------------------------------------------
     Copy Email Buttons
     -------------------------------------------------------- */
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'pawandarwai59@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch (e) {
        // Fallback for older/restricted clipboard contexts
        const input = document.createElement('input');
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('Email copied: ' + email);
      }
    });
  });

  /* --------------------------------------------------------
     Project Preview Mockups (used when no screenshot image)
     -------------------------------------------------------- */
  function buildMockPreview(type) {
    const mocks = {
      hub: `
        <div class="ui-mock" aria-hidden="true">
          <div class="ui-mock-bar">
            <span class="ui-dots"><span></span><span></span><span></span></span>
            <span>aiml-project-hub</span>
          </div>
          <div class="ui-mock-body">
            <div class="mock-stats">
              <div class="mock-stat"><b>21</b>Teams</div>
              <div class="mock-stat"><b>3</b>Phases</div>
              <div class="mock-stat"><b>Live</b>Sync</div>
            </div>
            <div class="mock-row"><strong>Team #04 · Vision ML</strong><span class="mock-badge green">Reviewed</span></div>
            <div class="mock-row"><strong>Team #11 · NLP Chat</strong><span class="mock-badge blue">Phase 2</span></div>
            <div class="mock-row"><strong>Team #18 · FinTech</strong><span class="mock-badge amber">Pending</span></div>
          </div>
        </div>`,
      events: `
        <div class="ui-mock" aria-hidden="true">
          <div class="ui-mock-bar">
            <span class="ui-dots"><span></span><span></span><span></span></span>
            <span>sistec-event-hub</span>
          </div>
          <div class="ui-mock-body">
            <div class="mock-row"><strong>AI Workshop 2026</strong><span class="mock-badge green">12 seats</span></div>
            <div class="mock-row"><strong>Code Sprint</strong><span class="mock-badge amber">Locking</span></div>
            <div class="mock-stat">
              <b>Server-side Check</b>
              <span>Duplicate &amp; deadline safe</span>
            </div>
          </div>
        </div>`,
      erp: `
        <div class="ui-mock" aria-hidden="true">
          <div class="ui-mock-bar">
            <span class="ui-dots"><span></span><span></span><span></span></span>
            <span>college-erp · rbac</span>
          </div>
          <div class="ui-mock-body">
            <div class="mock-row"><strong>Admin Panel</strong><span class="mock-badge blue">Full Access</span></div>
            <div class="mock-row"><strong>Faculty View</strong><span class="mock-badge green">Attendance</span></div>
            <div class="mock-row"><strong>Student Portal</strong><span class="mock-badge amber">Read-only</span></div>
          </div>
        </div>`,
      bhoomi: `
        <div class="ui-mock" aria-hidden="true">
          <div class="ui-mock-bar">
            <span class="ui-dots"><span></span><span></span><span></span></span>
            <span>bhoomitech · cnn</span>
          </div>
          <div class="ui-mock-body">
            <div class="mock-stat">
              <b>Leaf Scan Complete</b>
              <span>Model: CNN Image Classifier</span>
              <div class="mock-progress"><span style="width:92%"></span></div>
            </div>
            <div class="mock-row"><strong>Recommendation</strong><span class="mock-badge green">Ready</span></div>
          </div>
        </div>`,
      alumni: `
        <div class="ui-mock" aria-hidden="true">
          <div class="ui-mock-bar">
            <span class="ui-dots"><span></span><span></span><span></span></span>
            <span>alumni-connect</span>
          </div>
          <div class="ui-mock-body">
            <div class="mock-row"><strong>Mentor Match</strong><span class="mock-badge blue">Python</span></div>
            <div class="mock-row"><strong>Alumni Profile</strong><span class="mock-badge green">Verified</span></div>
            <div class="mock-stat">
              <b>MongoDB Schema</b>
              <span>Domain &amp; skill matching</span>
            </div>
          </div>
        </div>`
    };
    return mocks[type] || mocks.hub;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------
     Render Project Cards
     -------------------------------------------------------- */
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered =
      filter === 'all'
        ? projects
        : projects.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = filtered
      .map((p) => {
        const isFeatured = filter === 'all' && p.featured;
        const preview = p.image
          ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} screenshot" loading="lazy">`
          : buildMockPreview(p.mockType);

        const impactList =
          isFeatured && p.impact.length
            ? `<ul class="project-impact">${p.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
            : '';

        const chips = p.tech
          .slice(0, isFeatured ? 6 : 4)
          .map((t) => `<span>${escapeHtml(t)}</span>`)
          .join('');

        const liveLink = p.liveUrl
          ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
          : '';
        const repoLink = p.repoUrl
          ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>`
          : '';

        return `
          <article class="project-card${isFeatured ? ' is-featured' : ''}">
            <div class="project-preview">${preview}</div>
            <div class="project-content">
              <div class="project-meta">
                <span class="status-badge ${escapeHtml(p.statusType)}">${escapeHtml(p.status)}</span>
                <span class="mono-tag">${escapeHtml(p.date)}</span>
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              ${impactList}
              <div class="chip-row">${chips}</div>
              <div class="project-actions">
                <button class="btn btn-sm btn-secondary open-case-btn" type="button" data-project-id="${escapeHtml(p.id)}">Case Study</button>
                ${liveLink}
                ${repoLink}
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  renderProjects('all');

  /* Filter Tab Clicks */
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter || 'all';
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderProjects(filter);
    });
  });

  /* --------------------------------------------------------
     Case-Study Modal / Drawer
     -------------------------------------------------------- */
  function openCaseStudy(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project || !modalBackdrop || !modalContent) return;

    lastFocusedEl = document.activeElement;

    const cs = project.caseStudy || {};
    const liveBtn = project.liveUrl
      ? `<a class="btn btn-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Site ↗</a>`
      : '';
    const repoBtn = project.repoUrl
      ? `<a class="btn btn-secondary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source Code ↗</a>`
      : '';

    modalContent.innerHTML = `
      <div class="modal-header">
        <span class="status-badge ${escapeHtml(project.statusType)}">${escapeHtml(project.status)} · ${escapeHtml(project.date)}</span>
        <h2 id="modal-title">${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(project.role)}</p>
      </div>
      <div class="modal-section">
        <h3>Problem</h3>
        <p>${escapeHtml(cs.problem || project.summary)}</p>
      </div>
      <div class="modal-section">
        <h3>Approach &amp; Architecture</h3>
        <p>${escapeHtml(cs.solution || '')}</p>
      </div>
      <div class="modal-section">
        <h3>Key Engineering Highlights</h3>
        <ul>${(cs.highlights || project.impact).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      </div>
      <div class="modal-section">
        <h3>Outcome</h3>
        <p>${escapeHtml(cs.outcome || '')}</p>
      </div>
      <div class="modal-section">
        <h3>Tech Stack</h3>
        <div class="chip-row">${project.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>
      </div>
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
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.open-case-btn');
    if (trigger) {
      openCaseStudy(trigger.dataset.projectId);
    }
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCaseStudy);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeCaseStudy();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCaseStudy();
      setMenuOpen(false);
    }
  });

  /* --------------------------------------------------------
     Active Nav Link on Scroll
     -------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* --------------------------------------------------------
     Scroll Reveal (graceful fallback if unavailable)
     -------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------
     Contact Form (Formspree AJAX Handler)
     -------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (form && formStatus && submitBtn) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const action = form.getAttribute('action') || '';
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      // Friendly notice if Formspree endpoint ID hasn't been added yet
      if (action.includes('YOUR_FORM_ID')) {
        formStatus.className = 'form-status is-info';
        formStatus.textContent =
          'Formspree endpoint not connected yet. Add your Formspree ID in index.html, or email pawandarwai59@gmail.com directly.';
        return;
      }

      submitBtn.disabled = true;
      formStatus.className = 'form-status';
      formStatus.textContent = 'Sending message...';

      try {
        const response = await fetch(action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });

        if (response.ok) {
          form.reset();
          formStatus.className = 'form-status is-success';
          formStatus.textContent = 'Thanks! Your message has been sent. I will reply soon.';
          showToast('Message sent successfully!');
        } else {
          const data = await response.json().catch(() => ({}));
          formStatus.className = 'form-status is-error';
          formStatus.textContent =
            (data.errors && data.errors.map((e) => e.message).join(', ')) ||
            'Could not send message. Please email pawandarwai59@gmail.com directly.';
        }
      } catch (e) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent =
          'Network error. Please try again or email pawandarwai59@gmail.com directly.';
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
