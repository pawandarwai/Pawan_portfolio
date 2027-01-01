(function () {
  'use strict';

  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];
  const siteCfg = window.SITE_CONFIG && typeof window.SITE_CONFIG === 'object' ? window.SITE_CONFIG : null;
  const projectsGrid = document.getElementById('projects-grid');
  const filterTabs = document.querySelectorAll('.filter-pill');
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
      const next = (document.documentElement.getAttribute('data-theme') || 'light') === 'light' ? 'dark' : 'light';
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

  /* --------------------------------------------------------
     Optional Hydration from js/site-config.js (for admin.html)
     -------------------------------------------------------- */
  if (siteCfg) {
    const h = siteCfg.hero;
    if (h) {
      const nameEl = document.querySelector('.hero-name');
      if (nameEl && h.name) nameEl.textContent = h.name;
      const avatarImg = document.querySelector('.avatar img');
      if (avatarImg && h.avatar) { avatarImg.src = h.avatar; avatarImg.alt = h.name || 'Profile photo'; }
      const bioEl = document.querySelector('.hero-bio');
      if (bioEl && h.bioHtml) bioEl.innerHTML = h.bioHtml;
      const subEl = document.querySelector('.hero-sub');
      if (subEl && h.subtitle) subEl.textContent = h.subtitle;
      const badgesEl = document.querySelector('.hero-badges');
      if (badgesEl && Array.isArray(h.badges)) {
        badgesEl.innerHTML = h.badges.map((b) => `<span>${escapeHtml(b)}</span>`).join('');
      }
      if (h.resumeUrl) {
        document.querySelectorAll('a[download]').forEach((a) => { a.href = h.resumeUrl; });
      }
    }

    if (Array.isArray(siteCfg.experience) && siteCfg.experience.length) {
      const expSec = document.getElementById('experience');
      const expList = document.getElementById('experience-list');
      if (expSec && expList) {
        expSec.hidden = false;
        document.querySelectorAll('[data-nav-sec="experience"]').forEach((a) => { a.hidden = false; });
        expList.innerHTML = siteCfg.experience.map((ex) => {
          const initial = (ex.company || ex.role || 'E').trim().charAt(0).toUpperCase();
          const logo = ex.logo
            ? `<img class="exp-logo" src="${escapeHtml(ex.logo)}" alt="${escapeHtml(ex.company || '')} logo" loading="lazy">`
            : `<span class="exp-logo-fallback" aria-hidden="true">${escapeHtml(initial)}</span>`;
          const bullets = Array.isArray(ex.highlights) && ex.highlights.length
            ? `<ul class="exp-bullets">${ex.highlights.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : '';
          const tags = Array.isArray(ex.tech) && ex.tech.length
            ? `<div class="inline-tags">${ex.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>`
            : '';
          const certBtn = ex.certificateUrl
            ? `<a class="btn-card" href="${escapeHtml(ex.certificateUrl)}" target="_blank" rel="noopener noreferrer">View Certificate ↗</a>`
            : '';
          return `
            <article class="sand-card exp-card">
              <div class="exp-head">
                <div class="exp-brand">
                  ${logo}
                  <div>
                    <h3>${escapeHtml(ex.role || '')}</h3>
                    <p class="exp-company">${escapeHtml(ex.company || '')}${ex.type ? ' · ' + escapeHtml(ex.type) : ''}</p>
                  </div>
                </div>
                <div class="exp-meta">
                  <strong>${escapeHtml(ex.duration || '')}</strong>
                  ${ex.location ? `<span>${escapeHtml(ex.location)}</span>` : ''}
                </div>
              </div>
              ${ex.summary ? `<p class="exp-desc">${escapeHtml(ex.summary)}</p>` : ''}
              ${bullets}
              ${(tags || certBtn) ? `<div class="exp-footer">${tags}${certBtn}</div>` : ''}
            </article>`;
        }).join('');
      }
    }

    if (Array.isArray(siteCfg.certifications) && siteCfg.certifications.length) {
      const certSec = document.getElementById('certifications');
      const certGrid = document.getElementById('certifications-grid');
      const certSub = document.getElementById('certs-sub');
      if (certSec && certGrid) {
        certSec.hidden = false;
        document.querySelectorAll('[data-nav-sec="certifications"]').forEach((a) => { a.hidden = false; });
        if (certSub) {
          const n = siteCfg.certifications.length;
          certSub.textContent = `${n} verified ${n === 1 ? 'credential' : 'credentials'} and certificates.`;
        }
        const badgeSvg = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
        certGrid.innerHTML = siteCfg.certifications.map((ct) => {
          const media = ct.image
            ? `<div class="cert-img-wrap"><img src="${escapeHtml(ct.image)}" alt="${escapeHtml(ct.title || 'Certificate')}" loading="lazy"></div>`
            : `<div class="cert-badge-icon">${badgeSvg}</div>`;
          const inner = `
            ${media}
            <h3>${escapeHtml(ct.title || '')}</h3>
            ${ct.issuer ? `<span class="cert-issuer">${escapeHtml(ct.issuer)}</span>` : ''}
            ${ct.date ? `<span class="cert-date">${escapeHtml(ct.date)}</span>` : ''}
            ${ct.credentialUrl ? `<span class="cert-verify">View Credential ↗</span>` : ''}`;
          return ct.credentialUrl
            ? `<a class="sand-card cert-card" href="${escapeHtml(ct.credentialUrl)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
            : `<article class="sand-card cert-card">${inner}</article>`;
        }).join('');
      }
    }

    if (Array.isArray(siteCfg.skills) && siteCfg.skills.length) {
      const skillsGrid = document.querySelector('.skills-grid');
      if (skillsGrid) {
        const existingIcons = new Map();
        skillsGrid.querySelectorAll('.skill-item').forEach((span) => {
          const svg = span.querySelector('svg');
          const label = span.textContent.trim().toLowerCase();
          if (svg && label) existingIcons.set(label, svg.outerHTML);
        });
        const fallbackIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
        skillsGrid.innerHTML = siteCfg.skills.map((cat) => `
          <div class="sand-card skill-card">
            <h3>${escapeHtml(cat.category || '')}</h3>
            <div class="skill-items">
              ${(cat.items || []).map((item) => {
                const icon = existingIcons.get(String(item).trim().toLowerCase()) || fallbackIcon;
                return `<span class="skill-item">${icon}${escapeHtml(item)}</span>`;
              }).join('')}
            </div>
          </div>`).join('');
      }
    }

    if (Array.isArray(siteCfg.hackathons)) {
      const hackGrid = document.querySelector('.hack-grid');
      if (hackGrid) {
        hackGrid.innerHTML = siteCfg.hackathons.map((hk) => `
          <article class="sand-card hack-card">
            <div class="hack-head">
              <h3>${escapeHtml(hk.title)}</h3>
              <span class="status-amber">${escapeHtml(hk.date)}</span>
            </div>
            <p class="card-text">${escapeHtml(hk.description)}</p>
            <p class="contrib-text"><strong>My Role:</strong> ${escapeHtml(hk.role)}</p>
            <div class="inline-tags">${(hk.tech || []).map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div>
            ${hk.projectId ? `<button class="btn-card open-case-btn" type="button" data-project-id="${escapeHtml(hk.projectId)}">View Details</button>` : ''}
          </article>`).join('');
      }
    }

    if (siteCfg.education) {
      const ed = siteCfg.education;
      const eduCard = document.querySelector('.edu-card');
      if (eduCard) {
        const h3 = eduCard.querySelector('h3');
        const deg = eduCard.querySelector('.edu-degree');
        const meta = eduCard.querySelector('.edu-meta');
        const cgpa = eduCard.querySelector('.edu-cgpa');
        const marks = eduCard.querySelector('.edu-marks');
        const cw = eduCard.querySelectorAll('.edu-coursework')[1];
        if (h3 && ed.college) h3.textContent = ed.college;
        if (deg && ed.degree) deg.textContent = ed.degree;
        if (meta && ed.duration) meta.innerHTML = `<strong>Duration:</strong> ${escapeHtml(ed.duration)}`;
        if (cgpa && ed.cgpa) cgpa.textContent = 'CGPA: ' + ed.cgpa;
        if (marks && Array.isArray(ed.schoolMarks)) {
          marks.innerHTML = ed.schoolMarks.map((m) => `<span>${escapeHtml(m)}</span>`).join('');
        }
        if (cw && Array.isArray(ed.coursework)) {
          cw.innerHTML = ed.coursework.map((c) => `<span>${escapeHtml(c)}</span>`).join('');
        }
      }
    }

    if (siteCfg.about && Array.isArray(siteCfg.about.paragraphs)) {
      const aboutBox = document.querySelector('.about-center');
      if (aboutBox) {
        const ps = aboutBox.querySelectorAll(':scope > p');
        siteCfg.about.paragraphs.forEach((txt, idx) => {
          if (ps[idx]) ps[idx].textContent = txt;
        });
      }
    }

    if (siteCfg.contact) {
      const c = siteCfg.contact;
      const note = document.querySelector('.contact-left .card-text');
      if (note && c.note) note.textContent = c.note;
      const mail = document.querySelector('.contact-email');
      if (mail && c.email) { mail.textContent = c.email; mail.href = 'mailto:' + c.email; }
      if (c.email) {
        document.querySelectorAll('.copy-email-btn').forEach((b) => { b.dataset.email = c.email; });
      }
      const formEl = document.getElementById('contact-form');
      if (formEl && c.formspreeUrl) formEl.action = c.formspreeUrl;
      const footerSpans = document.querySelectorAll('.footer-inner > span');
      if (footerSpans[1] && c.footerRight) footerSpans[1].textContent = c.footerRight;
    }
  }

  const taglines = {
    'sistec-event-hub': 'Zero-cost Campus Event & Registration Portal',
    'aiml-project-hub': 'Serverless Team Project Tracking Portal',
    'college-erp': 'Role-Based Student, Attendance & Fee System',
    bhoomitech: 'Agri-Tech Leaf Disease Detection AI',
    'alumni-connect': 'Student–Alumni Mentorship Platform'
  };

  function categoryMeta(p) {
    if (p.categories.includes('aiml')) {
      return {
        label: 'AI / ML',
        icon: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/></svg>`
      };
    }
    return {
      label: 'Full-Stack',
      icon: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
    };
  }

  /* Render 3-Column Soft Sand Project Cards */
  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = filtered
      .map((p, i) => {
        const cat = categoryMeta(p);
        const tagline = taglines[p.id] || p.role;
        const shownTech = p.tech.slice(0, 3);
        const extra = p.tech.length - shownTech.length;
        const tagsHtml =
          shownTech.map((t) => `<span>${escapeHtml(t)}</span>`).join('') +
          (extra > 0 ? `<span class="more-tag">+${extra} more</span>` : '');

        const liveLink = p.liveUrl
          ? `<a class="proj-link" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" data-stop="true">Live ↗</a>`
          : '';
        const repoLink = p.repoUrl
          ? `<a class="proj-link" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" data-stop="true">Code ↗</a>`
          : '';

        return `
          <article class="sand-card proj-card open-case-btn" style="animation-delay:${i * 55}ms" tabindex="0" role="button" data-project-id="${escapeHtml(p.id)}" aria-label="View details for ${escapeHtml(p.title)}">
            <div class="proj-top">
              <span class="proj-cat">${cat.icon} ${escapeHtml(cat.label)}</span>
              <span class="proj-badge ${escapeHtml(p.statusType)}">${escapeHtml(p.status)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="proj-tagline">${escapeHtml(tagline)}</p>
            <p class="proj-desc">${escapeHtml(p.summary)}</p>
            <span class="proj-date">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
              ${escapeHtml(p.date)}
            </span>
            <div class="proj-tags">${tagsHtml}</div>
            <div class="proj-footer">
              ${liveLink}
              ${repoLink}
              ${!liveLink && !repoLink ? '<span class="proj-link">Details →</span>' : ''}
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

  /* Case-Study Modal */
  function openCaseStudy(id) {
    const p = projects.find((item) => item.id === id);
    if (!p || !modalBackdrop || !modalContent) return;
    lastFocusedEl = document.activeElement;
    const cs = p.caseStudy || {};

    const liveBtn = p.liveUrl ? `<a class="btn-pill btn-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Site ↗</a>` : '';
    const repoBtn = p.repoUrl ? `<a class="btn-pill btn-secondary" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View Code ↗</a>` : '';

    modalContent.innerHTML = `
      <div class="modal-header">
        <span class="proj-badge ${escapeHtml(p.statusType)}">${escapeHtml(p.status)} · ${escapeHtml(p.date)}</span>
        <h2 id="modal-title">${escapeHtml(p.title)}</h2>
        <p>${escapeHtml(p.role)}</p>
      </div>
      <div class="modal-section"><h3>Problem</h3><p>${escapeHtml(cs.problem || p.summary)}</p></div>
      <div class="modal-section"><h3>Approach</h3><p>${escapeHtml(cs.solution || '')}</p></div>
      <div class="modal-section"><h3>Key Highlights</h3><ul>${(cs.highlights || p.impact).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div>
      <div class="modal-section"><h3>Outcome</h3><p>${escapeHtml(cs.outcome || '')}</p></div>
      <div class="modal-section"><h3>Tech Stack</h3><div class="proj-tags">${p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}</div></div>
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
    if (e.target.closest('[data-stop="true"]')) return;
    const trigger = e.target.closest('.open-case-btn');
    if (trigger) openCaseStudy(trigger.dataset.projectId);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCaseStudy(); setMenuOpen(false); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('proj-card')) {
      e.preventDefault();
      openCaseStudy(e.target.dataset.projectId);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCaseStudy);
  if (modalBackdrop) modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeCaseStudy(); });

  /* Active Nav Underline & Scroll Reveal */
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

  /* --------------------------------------------------------
     Scroll Progress Bar
     -------------------------------------------------------- */
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* --------------------------------------------------------
     Live GitHub Activity Snapshot (cached in sessionStorage)
     -------------------------------------------------------- */
  const ghReposEl = document.getElementById('gh-repos');
  const ghFollowersEl = document.getElementById('gh-followers');
  const ghLatestEl = document.getElementById('gh-latest');

  function applyGhData(data) {
    if (ghReposEl) ghReposEl.textContent = String(data.repos);
    if (ghFollowersEl) ghFollowersEl.textContent = String(data.followers);
    if (ghLatestEl) ghLatestEl.textContent = data.latest;
  }

  if (ghReposEl && ghFollowersEl && ghLatestEl) {
    try {
      const cached = sessionStorage.getItem('pd-gh-stats');
      if (cached) {
        applyGhData(JSON.parse(cached));
      } else {
        Promise.all([
          fetch('https://api.github.com/users/pawandarwai').then((r) => (r.ok ? r.json() : null)),
          fetch('https://api.github.com/users/pawandarwai/repos?sort=updated&per_page=1').then((r) => (r.ok ? r.json() : null))
        ])
          .then(([user, repos]) => {
            if (!user) return;
            const info = {
              repos: user.public_repos ?? '—',
              followers: user.followers ?? '—',
              latest: Array.isArray(repos) && repos[0] ? repos[0].name : '—'
            };
            applyGhData(info);
            try { sessionStorage.setItem('pd-gh-stats', JSON.stringify(info)); } catch (e) {}
          })
          .catch(() => {
            applyGhData({ repos: '—', followers: '—', latest: 'sistec_event_hub' });
          });
      }
    } catch (e) {}
  }

  /* --------------------------------------------------------
     Command Palette (Ctrl + K / Cmd + K)
     -------------------------------------------------------- */
  const cmdModal = document.getElementById('cmd-modal');
  const cmdOpenBtn = document.getElementById('cmd-open');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  let cmdIndex = 0;

  const commands = [
    ...(siteCfg && Array.isArray(siteCfg.experience) && siteCfg.experience.length ? [{ label: 'Go to Experience', hint: 'Section', run: () => { location.hash = '#experience'; } }] : []),
    { label: 'Go to Projects', hint: 'Section', run: () => { location.hash = '#projects'; } },
    { label: 'Go to Hackathons', hint: 'Section', run: () => { location.hash = '#hackathons'; } },
    { label: 'Go to Skills', hint: 'Section', run: () => { location.hash = '#skills'; } },
    ...(siteCfg && Array.isArray(siteCfg.certifications) && siteCfg.certifications.length ? [{ label: 'Go to Certifications', hint: 'Section', run: () => { location.hash = '#certifications'; } }] : []),
    { label: 'Go to Education', hint: 'Section', run: () => { location.hash = '#education'; } },
    { label: 'Go to About Me', hint: 'Section', run: () => { location.hash = '#about'; } },
    { label: 'Go to Contact', hint: 'Section', run: () => { location.hash = '#contact'; } },
    ...projects.map((p) => ({ label: p.title, hint: 'Case study', run: () => openCaseStudy(p.id) })),
    { label: 'Copy Email (pawandarwai59@gmail.com)', hint: 'Action', run: () => document.querySelector('.copy-email-btn')?.click() },
    { label: 'Download Resume (PDF)', hint: 'File', run: () => { const a = document.createElement('a'); a.href = 'assets/Pawan_Darwai_Resume.pdf'; a.download = ''; a.click(); } },
    { label: 'Toggle Light / Dark Theme', hint: 'Theme', run: () => themeToggle?.click() },
    { label: 'Open GitHub Profile', hint: 'External', run: () => window.open('https://github.com/pawandarwai', '_blank', 'noopener') },
    { label: 'Open LinkedIn Profile', hint: 'External', run: () => window.open('https://www.linkedin.com/in/pawan-darwai-02821238a', '_blank', 'noopener') }
  ];

  function getFilteredCmds() {
    const q = (cmdInput ? cmdInput.value : '').trim().toLowerCase();
    return q ? commands.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(q)) : commands;
  }

  function renderCmdList() {
    if (!cmdList) return;
    const list = getFilteredCmds();
    if (!list.length) {
      cmdList.innerHTML = '<div class="cmd-empty">No matching commands.</div>';
      return;
    }
    cmdIndex = Math.min(cmdIndex, list.length - 1);
    cmdList.innerHTML = list
      .map((c, i) => `<button type="button" class="cmd-item${i === cmdIndex ? ' is-selected' : ''}" data-cmd-i="${i}" role="option"><span>${escapeHtml(c.label)}</span><small>${escapeHtml(c.hint)}</small></button>`)
      .join('');
  }

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    cmdIndex = 0;
    if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
    renderCmdList();
  }

  function closeCmd() {
    if (!cmdModal || cmdModal.hidden) return;
    cmdModal.hidden = true;
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmd);
  if (cmdModal) cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
  if (cmdInput) {
    cmdInput.addEventListener('input', () => { cmdIndex = 0; renderCmdList(); });
    cmdInput.addEventListener('keydown', (e) => {
      const list = getFilteredCmds();
      if (e.key === 'ArrowDown') { e.preventDefault(); cmdIndex = (cmdIndex + 1) % Math.max(list.length, 1); renderCmdList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); cmdIndex = (cmdIndex - 1 + Math.max(list.length, 1)) % Math.max(list.length, 1); renderCmdList(); }
      else if (e.key === 'Enter' && list[cmdIndex]) { e.preventDefault(); closeCmd(); list[cmdIndex].run(); }
    });
  }
  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const btn = e.target.closest('.cmd-item');
      if (!btn) return;
      const list = getFilteredCmds();
      const chosen = list[Number(btn.dataset.cmdI)];
      if (chosen) { closeCmd(); chosen.run(); }
    });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) closeCmd(); else openCmd();
    } else if (e.key === 'Escape') {
      closeCmd();
    }
  });

  /* Secret 3-tap trigger on footer name with confirmation popup */
  const adminSecret = document.getElementById('admin-secret');
  const adminConfirmModal = document.getElementById('admin-confirm-modal');
  const adminConfirmCancel = document.getElementById('admin-confirm-cancel');

  function closeAdminConfirm() {
    if (!adminConfirmModal || adminConfirmModal.hidden) return;
    adminConfirmModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  if (adminSecret && adminConfirmModal) {
    let taps = 0;
    let tapTimer = null;
    adminSecret.addEventListener('click', () => {
      window.getSelection?.()?.removeAllRanges?.();
      taps += 1;
      clearTimeout(tapTimer);
      if (taps >= 3) {
        taps = 0;
        adminConfirmModal.hidden = false;
        document.body.classList.add('modal-open');
        if (adminConfirmCancel) adminConfirmCancel.focus();
        return;
      }
      tapTimer = setTimeout(() => { taps = 0; }, 1800);
    });
    if (adminConfirmCancel) adminConfirmCancel.addEventListener('click', closeAdminConfirm);
    adminConfirmModal.addEventListener('click', (e) => {
      if (e.target === adminConfirmModal) closeAdminConfirm();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAdminConfirm();
    });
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
