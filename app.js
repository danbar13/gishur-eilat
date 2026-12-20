/* ==========================================================================
   קהילת המגשרים באילת וחבל אילות — Interactive Behavior
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_THEME = 'gishur_theme';
  const STORAGE_A11Y = 'gishur_a11y';

  const usefulLinks = [
    {
      title: 'מחלקת הגישור במשרד המשפטים',
      domain: 'gov.il',
      url: 'https://www.gov.il/he/departments/topics/mediation_in_courts/govil-landing-page',
      category: 'gov',
      label: 'גוף ממשלתי'
    },
    {
      title: 'משא״ם – חיפוש גישור',
      domain: 'masham.org.il',
      url: 'https://www.masham.org.il/',
      category: 'org',
      label: 'מאגר מגשרים'
    },
    {
      title: 'משרד הרווחה – גישור וקהילה',
      domain: 'clickrevaha.molsa.gov.il',
      url: 'https://clickrevaha.molsa.gov.il/',
      category: 'gov',
      label: 'גוף ממשלתי'
    },
    {
      title: 'כל זכות – מרכזי הגישור והדיאלוג בקהילה',
      domain: 'kolzchut.org.il',
      url: 'https://www.kolzchut.org.il/',
      category: 'gov',
      label: 'מידע וזכויות'
    },
    {
      title: 'IC-M – המרכז ליישוב סכסוכים',
      domain: 'ic-m.org.il',
      url: 'https://www.ic-m.org.il/',
      category: 'org',
      label: 'ארגון גישור'
    },
    {
      title: 'מגשרים – פורטל הגישור',
      domain: 'megashrim.co.il',
      url: 'https://www.megashrim.co.il/',
      category: 'org',
      label: 'פורטל מידע'
    },
    {
      title: 'גישורים – מידע וכלים בגישור',
      domain: 'gishurim.org',
      url: 'https://www.gishurim.org/',
      category: 'org',
      label: 'מאגר מידע'
    },
    {
      title: 'ארגון המגשרים בישראל',
      domain: 'israelmediators.org',
      url: 'https://www.israelmediators.org/',
      category: 'org',
      label: 'ארגון מקצועי'
    },
    {
      title: 'אתיקת מגשרים',
      domain: 'mediatorethics.com',
      url: 'https://www.mediatorethics.com/',
      category: 'org',
      label: 'אתיקה מקצועית'
    }
  ];

  // Safe localStorage helpers
  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  // =========================================================================
  // 1. Light / Dark Theme Toggle
  // =========================================================================
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.getElementById('themeIconSun');
  const moonIcon = document.getElementById('themeIconMoon');

  function syncThemeUI() {
    const isDark = document.documentElement.classList.contains('dark');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'מעבר למצב תצוגה בהיר' : 'מעבר למצב תצוגה כהה');
    }
    if (sunIcon && moonIcon) {
      sunIcon.hidden = !isDark;
      moonIcon.hidden = isDark;
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextDark = !document.documentElement.classList.contains('dark');
      document.documentElement.classList.toggle('dark', nextDark);
      safeSet(STORAGE_THEME, nextDark ? 'dark' : 'light');
      syncThemeUI();
      showToast(nextDark ? 'מצב תצוגה כהה הופעל' : 'מצב תצוגה בהיר הופעל');
    });
  }
  syncThemeUI();

  // =========================================================================
  // 2. Mobile Navigation Drawer
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט');
    if (menuIconOpen && menuIconClose) {
      menuIconOpen.hidden = open;
      menuIconClose.hidden = !open;
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      setMobileMenu(!isOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // =========================================================================
  // 3. Useful Links Rendering & Category Filtering
  // =========================================================================
  const linksGrid = document.getElementById('linksGrid');

  function renderLinks(filter) {
    if (!linksGrid) return;
    const items = filter === 'all' ? usefulLinks : usefulLinks.filter((item) => item.category === filter);
    linksGrid.innerHTML = items
      .map(
        (item) => `
        <a
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="link-card"
        >
          <div>
            <div class="link-card-top">
              <span class="link-category">${item.label}</span>
              <svg class="link-ext-icon rtl-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </div>
            <h3 class="link-card-title">${item.title}</h3>
          </div>
          <div class="link-domain" dir="ltr">${item.domain}</div>
        </a>
      `
      )
      .join('');
  }

  const filterButtons = document.querySelectorAll('.filter-chip');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderLinks(filter);
    });
  });

  renderLinks('all');

  // =========================================================================
  // 4. Copy to Clipboard Buttons
  // =========================================================================
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('הועתק ללוח: ' + text);
    } catch (e) {
      showToast('לא ניתן להעתיק אוטומטית');
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast('הועתק ללוח: ' + text))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
  });

  // =========================================================================
  // 5. Contact Form Validation & Submission Flow
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullNameEl = document.getElementById('fullName');
      const emailEl = document.getElementById('email');
      const phoneEl = document.getElementById('phone');
      const subjectEl = document.getElementById('subject');
      const messageEl = document.getElementById('message');

      const fullName = fullNameEl.value.trim();
      const email = emailEl.value.trim();
      const phone = phoneEl.value.trim();
      const subject = subjectEl.value;
      const message = messageEl.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!fullName || !emailValid) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'נא למלא שם מלא וכתובת אימייל תקינה לפני השליחה.';
        if (!fullName) {
          fullNameEl.focus();
        } else {
          emailEl.focus();
        }
        return;
      }

      const bodyLines = [
        'שלום קהילת המגשרים באילת וחבל אילות,',
        '',
        'שם מלא: ' + fullName,
        'אימייל: ' + email,
        phone ? 'טלפון: ' + phone : '',
        'נושא: ' + subject,
        '',
        message ? 'פירוט הפנייה:\n' + message : ''
      ]
        .filter(Boolean)
        .join('\n');

      const mailtoUrl =
        'mailto:gishureilat@gmail.com?subject=' +
        encodeURIComponent('פנייה מאתר הקהילה: ' + subject) +
        '&body=' +
        encodeURIComponent(bodyLines);

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback is-success';
      formFeedback.innerHTML =
        'הפנייה מוכנה לשליחה! <a href="' +
        mailtoUrl +
        '">לחצו כאן לפתיחת ההודעה באפליקציית המייל</a>.';

      showToast('הפנייה מוכנה לשליחה באימייל');
    });
  }

  // =========================================================================
  // 6. Floating Accessibility Widget
  // =========================================================================
  const defaultA11y = {
    scale: 1,
    contrast: false,
    grayscale: false,
    underline: false,
    readableFont: false,
    pauseMotion: false
  };

  let a11yState = Object.assign({}, defaultA11y);
  try {
    const saved = safeGet(STORAGE_A11Y);
    if (saved) {
      a11yState = Object.assign({}, defaultA11y, JSON.parse(saved));
    }
  } catch (e) {}

  const a11yFab = document.getElementById('a11yFab');
  const a11yPanel = document.getElementById('a11yPanel');
  const a11yBackdrop = document.getElementById('a11yBackdrop');
  const a11yCloseBtn = document.getElementById('a11yCloseBtn');
  const a11yTextInc = document.getElementById('a11yTextInc');
  const a11yTextDec = document.getElementById('a11yTextDec');
  const a11ySizeReadout = document.getElementById('a11ySizeReadout');
  const a11yResetBtn = document.getElementById('a11yResetBtn');
  const a11yToggleBtns = document.querySelectorAll('[data-a11y-toggle]');

  function applyA11yState() {
    const root = document.documentElement;
    root.style.setProperty('--a11y-scale', String(a11yState.scale));
    root.classList.toggle('a11y-high-contrast', Boolean(a11yState.contrast));
    root.classList.toggle('a11y-grayscale', Boolean(a11yState.grayscale));
    root.classList.toggle('a11y-underline-links', Boolean(a11yState.underline));
    root.classList.toggle('a11y-readable-font', Boolean(a11yState.readableFont));
    root.classList.toggle('a11y-pause-animations', Boolean(a11yState.pauseMotion));

    if (a11ySizeReadout) {
      a11ySizeReadout.textContent = Math.round(a11yState.scale * 100) + '%';
    }

    a11yToggleBtns.forEach((btn) => {
      const key = btn.getAttribute('data-a11y-toggle');
      const active = Boolean(a11yState[key]);
      btn.setAttribute('aria-pressed', String(active));
      const dot = btn.querySelector('.a11y-state-dot');
      if (dot) dot.textContent = active ? 'פעיל' : 'כבוי';
    });

    safeSet(STORAGE_A11Y, JSON.stringify(a11yState));
  }

  function setA11yOpen(open) {
    if (!a11yPanel || !a11yBackdrop || !a11yFab) return;
    a11yPanel.hidden = !open;
    a11yBackdrop.hidden = !open;
    a11yFab.setAttribute('aria-expanded', String(open));
    if (open) {
      if (a11yCloseBtn) a11yCloseBtn.focus();
    } else {
      a11yFab.focus();
    }
  }

  if (a11yFab) {
    a11yFab.addEventListener('click', () => {
      setA11yOpen(a11yPanel.hidden);
    });
  }
  if (a11yCloseBtn) a11yCloseBtn.addEventListener('click', () => setA11yOpen(false));
  if (a11yBackdrop) a11yBackdrop.addEventListener('click', () => setA11yOpen(false));

  if (a11yTextInc) {
    a11yTextInc.addEventListener('click', () => {
      a11yState.scale = Math.min(1.3, Number((a11yState.scale + 0.1).toFixed(2)));
      applyA11yState();
    });
  }
  if (a11yTextDec) {
    a11yTextDec.addEventListener('click', () => {
      a11yState.scale = Math.max(0.9, Number((a11yState.scale - 0.1).toFixed(2)));
      applyA11yState();
    });
  }
  if (a11ySizeReadout) {
    a11ySizeReadout.addEventListener('click', () => {
      a11yState.scale = 1;
      applyA11yState();
    });
  }

  a11yToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-a11y-toggle');
      a11yState[key] = !a11yState[key];
      applyA11yState();
    });
  });

  if (a11yResetBtn) {
    a11yResetBtn.addEventListener('click', () => {
      a11yState = Object.assign({}, defaultA11y);
      applyA11yState();
      showToast('הגדרות הנגישות אופסו');
    });
  }

  applyA11yState();

  // =========================================================================
  // 7. Legal Modals (Privacy Policy & Accessibility Statement)
  // =========================================================================
  let activeModal = null;
  let lastTrigger = null;

  function openModal(modalId, triggerEl) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastTrigger = triggerEl || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.style.overflow = '';
    activeModal = null;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-open-modal'), btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  });

  // Global Escape Key Handler
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (activeModal) {
      closeModal();
      return;
    }
    if (a11yPanel && !a11yPanel.hidden) {
      setA11yOpen(false);
      return;
    }
    if (mobileDrawer && !mobileDrawer.hidden) {
      setMobileMenu(false);
      if (mobileMenuBtn) mobileMenuBtn.focus();
    }
  });
})();
