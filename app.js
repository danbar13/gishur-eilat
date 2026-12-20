/* ==========================================================================
   קהילת המגשרים באילת וחבל אילות — Interactive Behavior
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_THEME = 'gishur_theme';
  const STORAGE_A11Y = 'gishur_a11y';

  const usefulLinks = [
    {
      title: 'מחלקת הגישור – הנהלת בתי המשפט ומשרד המשפטים',
      domain: 'gov.il',
      url: 'https://www.gov.il/he/pages/mediation_department',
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
      url: 'https://www.kolzchut.org.il/he/%D7%9E%D7%A8%D7%9B%D7%96%D7%99_%D7%94%D7%92%D7%99%D7%A9%D7%95%D7%A8_%D7%95%D7%94%D7%93%D7%99%D7%90%D7%9C%D7%95%D7%92_%D7%91%D7%A7%D7%94%D7%99%D7%9C%D7%94',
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
  // 3. Useful Links & Professional Articles Table
  // =========================================================================
  const professionalArticles = [
    // גישור בעידן הבינה המלאכותית — עברית
    {
      title: 'גם בחדר הגישור: כשהבינה המלאכותית נכנסת לתחום האנושי ביותר',
      summary: 'ממצאים ממחקר בקרב 165 מגשרים בישראל על אימוץ AI, פערי כוחות, סודיות והצורך בהסדרה ובקרה אנושית.',
      source: 'פרופ׳ אורנה רבינוביץ׳-עיני / אוניברסיטת חיפה',
      date: 'נובמבר 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://www.haifa.ac.il/2026/11/10/%D7%92%D7%9D-%D7%91%D7%97%D7%93%D7%A8-%D7%94%D7%92%D7%99%D7%A9%D7%95%D7%A8-%D7%9B%D7%A9%D7%94%D7%91%D7%99%D7%A0%D7%94-%D7%94%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%D7%99%D7%AA-%D7%A0%D7%9B%D7%A0%D7%A1/'
    },
    {
      title: 'שימוש בבינה מלאכותית בגישור – עקרונות, גבולות והסכמה מדעת ביישוב סכסוכים מקוון והיברידי',
      summary: 'מסמך עקרונות של ועדת ODR בארגון מגשרי ישראל המגדיר גבולות לשימוש בכלי AI יוצרת, תמלול ותרגום בגישור.',
      source: 'ועדת ODR, ארגון מגשרי ישראל (עו״ד בשמת רוה פרינץ וד״ר רחלי אשוול יקר)',
      date: 'יוני 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://b-gishur.co.il/%D7%A9%D7%99%D7%9E%D7%95%D7%A9-%D7%91%D7%91%D7%99%D7%A0%D7%94-%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%D7%99%D7%AA-%D7%91%D7%92%D7%99%D7%A9%D7%95%D7%A8-%D7%A2%D7%A7%D7%A8%D7%95%D7%A0%D7%95%D7%AA-%D7%92/'
    },
    {
      title: 'הזכות להכרעה אנושית בעידן הבינה המלאכותית כחלק מהזכות החוקתית להליך הוגן',
      summary: 'בחינת גבולות ה-AI במערכות המשפט וביישוב סכסוכים והצורך לשמר שיקול דעת ואחריותיות אנושית.',
      source: 'עו״ד ברק לייזר / MediatiOnline',
      date: 'אוגוסט 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://www.mediationline.co.il/post/%D7%94%D7%96%D7%9B%D7%95%D7%AA-%D7%9C%D7%94%D7%9B%D7%A8%D7%A2%D7%94-%D7%90%D7%A0%D7%95%D7%A9%D7%99%D7%AA-%D7%91%D7%A2%D7%99%D7%93%D7%9F-%D7%94%D7%91%D7%99%D7%A0%D7%94-%D7%94%D7%9E%D7%9C%D7%90%D7%9B%D7%95%D7%AA%D7%99%D7%AA-%D7%9B%D7%97%D7%9C%D7%A7-%D7%9E%D7%94%D7%96%D7%9B%D7%95%D7%AA-%D7%94%D7%97%D7%95%D7%A7%D7%AA%D7%99%D7%AA-%D7%9C%D7%94%D7%9C%D7%99%D7%9A-%D7%94%D7%95%D7%92%D7%9F'
    },
    {
      title: 'כלים למגשר לגישור מוצלח: AI, שפת גוף וניסיון שדה',
      summary: 'סקירה מעשית של שילוב AI בשלב ההכנה לגישור (מיפוי סוגיות, ניתוח מסמכים ואנונימיזציה) תוך שמירה על המגע האנושי.',
      source: 'ד״ר עו״ד אברהם ללום / LALUM',
      date: '2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://lalumapp.com/insights/mediator-tools-body-language-field-experience/'
    },
    {
      title: 'שקיפות אלגוריתמית: האתיקה של הבינה המלאכותית במרחב המשפטי-כלכלי החדש',
      summary: 'ניתוח חובת השקיפות האלגוריתמית בעת שילוב מערכות חיזוי משפטי במודלים של גישור מכוון הכרעה.',
      source: 'ד״ר עו״ד אברהם ללום / LALUM',
      date: '2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://lalumapp.com/insights/algorithmic-transparency/'
    },
    // גישור בעידן הבינה המלאכותית — אנגלית
    {
      title: 'Using AI Ethically in Mediation Practice – A Guide for Mediators',
      summary: 'מדריך מעשי של מייסד ה-AI Mediation Institute ליישום אחראי של בינה מלאכותית בגישור באמצעות חמישה שערי בקרה אתיים.',
      source: 'Anthony Matthews / Mediate.com',
      date: 'ספטמבר 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://mediate.com/using-ai-ethically-in-mediation-practice-a-guide-for-mediators/'
    },
    {
      title: 'AI in Mediation: Confidentiality & Disclosure Rules (2026)',
      summary: 'ניתוח משפטי-מעשי של חובות הסודיות, החיסיון והגילוי הנדרשות בעת הכנסת כלי בינה מלאכותית יוצרת לחדר הגישור.',
      source: 'DC Mediation Institute',
      date: 'ספטמבר 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://www.dcmediationinstitute.com/alternative-dispute-resolution-adr/ai-in-mediation-confidentiality-amp-disclosure-rules-2026'
    },
    {
      title: 'Where is AI Heading? Julia Burns on First-Hand Experience and the CMC AI Survey',
      summary: 'תיאור מקרה מהשטח של שימוש לא מתואם של צד ב-AI במהלך גישור היברידי, לצד יוזמת הסקר וההנחיות של מועצת הגישור בבריטניה (CMC).',
      source: 'Julia Burns / Civil Mediation Council (UK)',
      date: 'יולי 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://civilmediation.org/ai-in-mediation-julia-burns-cmc-survey/'
    },
    {
      title: 'AI in Mediation: Opportunities, Challenges and the Importance of the Human Touch',
      summary: 'סקירה עדכנית של ההזדמנויות והסיכונים בשילוב AI בהליכי גישור מסחריים והחשיבות המכרעת של הנוכחות האנושית.',
      source: 'Lux Mediation',
      date: 'נובמבר 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://lux-mediation.com/ai-in-mediation-opportunities-challenges-and-the-importance-of-the-human-touch/'
    },
    {
      title: 'Using AI in Mediation: A Guide for Parties',
      summary: 'מדריך נגיש לצדדים בגישור כיצד להיעזר ב-AI לחידוד חשיבה והכנה להליך מבלי לוותר על שיקול דעת עצמאי או לפגוע בסודיות.',
      source: 'Mediate.com / SSRN',
      date: 'יוני 2026',
      topic: 'ai',
      topicLabel: 'בינה מלאכותית',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://mediate.com/RPS-Coach/publications/practical-guides.html'
    },
    // אתיקה בגישור — עברית
    {
      title: 'חוות דעת אתיות לשנת 2026 (מקרים 1/2026 ו-2/2026)',
      summary: 'חוות דעת מנומקות של פורום האתיקה (מרכז הגישור קרית אונו והקריה האקדמית אונו) בסוגיות „כובע כפול”, ניגוד עניינים והגנה על צדדים שלישיים פגיעים.',
      source: 'פורום האתיקה (ד״ר עומר שפירא) / אתיקה של גישור',
      date: '2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://mediatorethics.com/%D7%97%D7%95%D7%95%D7%AA-%D7%93%D7%A2%D7%AA-%D7%90%D7%AA%D7%99%D7%95%D7%AA-2026/'
    },
    {
      title: 'שאלות ותשובות באתיקה של גישור – יוני 2026',
      summary: 'ריכוז שאלות ותשובות עדכניות מהשטח בדילמות אתיות של מגשרים בישראל.',
      source: 'פורום האתיקה (ד״ר עומר שפירא) / אתיקה של גישור',
      date: 'יוני 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://mediatorethics.com/%D7%A9%D7%90%D7%9C%D7%95%D7%AA-%D7%95%D7%AA%D7%A9%D7%95%D7%91%D7%95%D7%AA/'
    },
    {
      title: 'פרסום מידע מתוך הליך גישור בדלתיים סגורות (אתיקה מקצועית גיליון 79)',
      summary: 'החלטת ועדת האתיקה הארצית של לשכת עורכי הדין המבהירה את היקף חובת הסודיות והאיסור על פרסום פרטים מהליך גישור ללא הסכמת כל הצדדים.',
      source: 'ועדת האתיקה הארצית / לשכת עורכי הדין',
      date: 'אוגוסט 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://newsadv.co.il/wp-content/uploads/2026/08/%D7%92%D7%99%D7%9C%D7%99%D7%95%D7%9F-%D7%90%D7%AA%D7%99%D7%A7%D7%94-%D7%9E%D7%A7%D7%A6%D7%95%D7%A2%D7%99%D7%AA-79.pdf'
    },
    {
      title: 'סודיות בגישור: מה באמת חסוי, ומה זה שווה לכם',
      summary: 'מדריך מקיף המבחין בין חיסיון ראייתי לבין חובת הסודיות של המגשר והצדדים בדין הישראלי.',
      source: 'לימור נוף גולן ומריאטה פנחסי / נוף & פנחסי',
      date: 'יולי 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://www.gishur-plus.co.il/guides/mediation-confidentiality'
    },
    {
      title: 'אתיקה מקצועית ו-AI: גילוי דעת את/60/24 (סודיות וחיסיון)',
      summary: 'עדכון לגילוי הדעת של ועדת האתיקה הארצית בדבר חובות סודיות, חיסיון ואחריות מקצועית בשימוש בכלים דיגיטליים ו-AI.',
      source: 'ועדת האתיקה הארצית (סקירה: ד״ר אברהם ללום)',
      date: 'ספטמבר 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'עברית',
      langDir: 'rtl',
      url: 'https://lalumapp.com/ethics/'
    },
    // אתיקה בגישור — אנגלית
    {
      title: "Mediator Ethical Navigation: Integrating Ethical Principles, Riskin's Grid and Drift Management in Practice",
      summary: 'מאמר אקדמי-יישומי המציע מודל „מצפן אתי” לניהול דילמות בזמן אמת ומניעת „סחיפה אתית” (Ethical Drift) בגישור.',
      source: 'Phang Kien Yip / Asian Journal on Mediation (SAL)',
      date: 'נובמבר–דצמבר 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://laws.sg/legislation/commentary-2026-2026-12-10-ajm-mediator-ethical-navigation'
    },
    {
      title: 'ABA Formal Opinion 518 and the attack on evaluative "lawyer-mediator" proposals',
      summary: 'ניתוח ביקורתי של השלכות חוות דעת ABA 518 על הצעות מגשר הערכתיות (Evaluative Proposals) ועל גבולות התפקיד של עורך דין-מגשר.',
      source: 'Advocate Magazine',
      date: 'ספטמבר 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://www.advocatemagazine.com/issues/2026-september/aba-formal-opinion-518-and-the-attack-on-evaluative-lawyer-mediator-proposals'
    },
    {
      title: 'Mediation Ethics at the Frontier (IMI Draft Code of Conduct)',
      summary: 'סקירת ההתייעצות הגלובלית של מכון הגישור הבינלאומי (IMI) על טיוטת הקוד האתי החדש בעידן של AI וגישור היברידי.',
      source: 'International Mediation Institute (IMI)',
      date: 'יולי 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://imimediation.org/2026/07/21/save-the-date-mediation-ethics-at-the-frontier/'
    },
    {
      title: 'Lawyer-Mediators and ABA Opinion 518: Ethics in Evolution',
      summary: 'מאמר מעמיק של פרופ׳ אלן ולדמן על חובות הגילוי, ההימנעות מהטעיה והגבול בין מידע משפטי לייעוץ משפטי בעקבות חוות דעת ABA 518.',
      source: 'Prof. Ellen Waldman / New York State Bar Association',
      date: 'ינואר 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://nysba.org/lawyer-mediators-and-aba-opinion-518-ethics-in-evolution/'
    },
    {
      title: 'Conflicts of Interest in Mediation',
      summary: 'סקירה מעשית של חובת הגילוי המתמשכת של מגשרים ביחס לניגודי עניינים והשלכות אי-הגילוי על תוקף ההסכם.',
      source: 'Lux Mediation',
      date: 'מרץ 2026',
      topic: 'ethics',
      topicLabel: 'אתיקה בגישור',
      lang: 'English',
      langDir: 'ltr',
      url: 'https://lux-mediation.com/conflicts-of-interest/'
    }
  ];

  const linksGrid = document.getElementById('linksGrid');
  const articlesContainer = document.getElementById('articlesContainer');
  const articlesTableBody = document.getElementById('articlesTableBody');
  let activeArticleTopic = 'all';

  function renderArticles(topic) {
    if (!articlesTableBody) return;
    activeArticleTopic = topic || 'all';
    const items =
      activeArticleTopic === 'all'
        ? professionalArticles
        : professionalArticles.filter((a) => a.topic === activeArticleTopic);

    articlesTableBody.innerHTML = items
      .map(
        (article) => `
        <tr data-article-url="${article.url}">
          <td>
            <a
              href="${article.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="article-title-link"
              dir="${article.langDir}"
            >${article.title}</a>
            <p class="article-summary">${article.summary}</p>
          </td>
          <td>
            <div class="article-badges">
              <span class="article-pill article-pill-topic">${article.topicLabel}</span>
              <span class="article-pill article-pill-lang">${article.lang}</span>
            </div>
          </td>
          <td><span class="article-source-text">${article.source}</span></td>
          <td><span class="article-date-text">${article.date}</span></td>
          <td>
            <a
              href="${article.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="article-open-cta"
              aria-label="פתיחת המאמר ${article.title} בחלון חדש"
            >
              <span>למאמר</span>
              <svg class="rtl-flip" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </td>
        </tr>
      `
      )
      .join('');
  }

  if (articlesTableBody) {
    articlesTableBody.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const row = e.target.closest('tr[data-article-url]');
      if (!row) return;
      const url = row.getAttribute('data-article-url');
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  }

  function renderLinks(filter) {
    if (!linksGrid || !articlesContainer) return;
    if (filter === 'articles') {
      linksGrid.hidden = true;
      articlesContainer.hidden = false;
      renderArticles(activeArticleTopic);
      return;
    }

    articlesContainer.hidden = true;
    linksGrid.hidden = false;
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
  function activateLinkFilter(filter) {
    filterButtons.forEach((b) => {
      const isMatch = (b.getAttribute('data-filter') || 'all') === filter;
      b.setAttribute('aria-pressed', String(isMatch));
    });
    renderLinks(filter);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateLinkFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  const subfilterButtons = document.querySelectorAll('.subfilter-chip');
  subfilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-article-topic') || 'all';
      subfilterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderArticles(topic);
    });
  });

  const jumpToArticlesLink = document.getElementById('jumpToArticlesLink');
  if (jumpToArticlesLink) {
    jumpToArticlesLink.addEventListener('click', () => {
      activateLinkFilter('articles');
    });
  }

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
