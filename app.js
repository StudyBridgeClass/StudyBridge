document.addEventListener('DOMContentLoaded', () => {
  // ============ DOM ELEMENTS ============
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const main = document.getElementById('main');
  const breadcrumbNav = document.getElementById('breadcrumb');
  const breadcrumbList = breadcrumbNav.querySelector('.breadcrumb-list');
  const pageTitleEl = document.getElementById('page-title');
  const content = document.getElementById('content');

  const settingsBtn = document.getElementById('settings-btn');
  const settingsDrawer = document.getElementById('settings-drawer');
  const closeDrawer = document.getElementById('close-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');

  const tabButtons = document.querySelectorAll('.tab-btn');
  const themeButtons = document.querySelectorAll('.theme-btn');
  const fontButtons = document.querySelectorAll('.font-btn');
  const resetAllBtn = document.getElementById('reset-all-btn');
  const themeToggle = document.getElementById('theme-toggle');

  let data = {};

  // Normalize unit data (unit-1 or unit-2) into the camelCase field names the
  // rest of app.js expects (mcqs, fillInTheBlanks, trueFalse, summary, …).
  // Unit 1 uses lowercase keys (mcqs, fillInTheBlanks, trueFalse, summary…);
  // Unit 2 uses PascalCase/spaced keys (MCQs, "Fill in the Blanks", TrueFalse, Summary…).
  // MCQ item fields also differ (q/correct vs question/answer), so normalize those too.
  function normalizeUnitData(raw) {
    if (!raw) return {};
    const mcqs = (raw.mcqs || raw.MCQs || []).map(m => ({
      q: m.q !== undefined ? m.q : m.question,
      options: m.options || [],
      correct: m.correct !== undefined ? m.correct : m.answer,
      explanation: m.explanation || ''
    }));
    const fillInTheBlanks = (raw.fillInTheBlanks || raw['Fill in the Blanks'] || []).map(f => ({
      q: f.q !== undefined ? f.q : f.question,
      answer: f.answer || ''
    }));
    const trueFalse = (raw.trueFalse || raw.TrueFalse || []).map(t => ({
      q: t.q !== undefined ? t.q : t.statement,
      // Accept answer/answer_text: a boolean, or a boolean stored as the
      // string "true"/"false" (or "yes"/"no") from data files or localStorage.
      answer: (() => {
        const rawAnswer = t.answer;
        if (typeof rawAnswer === 'string') {
          const v = rawAnswer.trim().toLowerCase();
          if (v === 'true' || v === 'yes') return true;
          if (v === 'false' || v === 'no') return false;
        }
        return rawAnswer === true || rawAnswer === 1;
      })()
    }));
    const importantQuestions = (raw.importantQuestions || raw['Important Questions'] || []).map(i => ({
      q: i.q !== undefined ? i.q : i.question,
      a: i.a !== undefined ? i.a : i.answer
    }));
    return {
      summary: raw.summary || raw.Summary || {},
      characters: raw.characters || raw.Characters || [],
      mcqs,
      fillInTheBlanks,
      trueFalse,
      importantQuestions,
      wordMeanings: raw.wordMeanings || raw['Word Meanings'] || [],
      vocabulary: raw.vocabulary || raw['Vocabulary'] || [],
      quickRevision: raw.quickRevision || raw['Quick Revision'] || [],
      // Math fields
      examples: raw.examples || [],
      visual: raw.visual || [],
      learn: raw.learn || null,
      practice: raw.practice || [],
      quiz: raw.quiz || [],
      revision: raw.revision || [],
      // Class 10 diagnostic fields
      understand: raw.understand || [], startFromZero: raw.startFromZero || null
    };
  }

  const CLASS10_TABS = [
    { id: 'understand', label: 'Understand' },
    { id: 'examples', label: 'Examples' },
    { id: 'practice', label: 'Practice', badge: 'practice' },
    { id: 'pyqs', label: 'Exam-Style Qs' },
    { id: 'revision', label: 'Revision' },
    { id: 'mocktest', label: 'Mock Test' }
  ];

  function isClass10Chapter() {
    if (!currentUnitId) return false;
    return currentUnitId.startsWith('class10-science-')
      || currentUnitId.startsWith('class10-maths-')
      || currentUnitId.startsWith('class11-physics-')
      || currentUnitId.startsWith('class11-chemistry-')
      || currentUnitId.startsWith('class11-maths-')
      || currentUnitId.startsWith('class11-biology-');
  }
  const DEFAULT_TABS = [
    { id: 'summary', label: '📖 Summary' },
    { id: 'characters', label: '🎭 Characters' },
    { id: 'mcqs', label: '✅ MCQs', badge: 'mcqs' },
    { id: 'fillblanks', label: '✍️ Fill in the Blanks', badge: 'fillblanks' },
    { id: 'truefalse', label: '✔️ True/False', badge: 'truefalse' },
    { id: 'important', label: '❓ Important Questions' },
    { id: 'wordmeanings', label: '📚 Word Meanings' },
    { id: 'quickrevision', label: '⚡ Quick Revision' },
    { id: 'mymistakes', label: '🎯 My Mistakes' }
  ];

  // Plain-string tab IDs used by Maths, mapped to human-friendly labels.
  const MATH_TAB_LABELS = {
    learn: 'Learn',
    examples: 'Examples',
    visual: 'Visual',
    practice: 'Practice',
    quiz: 'Quiz',
    revision: 'Revision',
    mymistakes: 'My Mistakes'
  };

  // Build the tab-bar HTML from a subject's tabs config (defaults to the 9 English tabs).
  // Maths tabs are plain string IDs (e.g. 'learn'); English tabs are {id,label,badge} objects.
  function buildTabNav(subject) {
    const tabs = (subject && subject.id === 'maths10' && subject.tabs && subject.tabs.length) ? subject.tabs : (isClass10Chapter() ? CLASS10_TABS : ((subject && subject.tabs) || DEFAULT_TABS));
    const active = currentTab || 'summary';
    const isMathNoPractice = (currentUnitId === 'math-ch9' || currentUnitId === 'math-1-ch9' || currentUnitId === 'math-1-ch10' || currentUnitId === 'math-ch10' || currentUnitId === 'math-1-ch11' || currentUnitId === 'math-ch11' || currentUnitId === 'math-1-ch12' || currentUnitId === 'math-ch12' || (subject && subject.id === 'maths' && TAB_TOTALS.practice === 0));
    const items = tabs.map(tab => {
      const tabId = typeof tab === 'string' ? tab : tab.id;
      // Hide Practice tab if current chapter is Math Ch 9 or Ch 10 (or empty practice data)
      if (tabId === 'practice' && isMathNoPractice) return '';
      const label = typeof tab === 'string' ? (MATH_TAB_LABELS[tabId] || tabId) : tab.label;
      const badgeName = typeof tab === 'string' ? ((tab === 'quiz' || tab === 'practice') ? tab : null) : tab.badge;
      const badgeEl = badgeName ? ` <span class="tab-badge">0/${TAB_TOTALS[badgeName] || 0}</span>` : '';
      const isActive = tabId === active;
      return `<button role="tab" data-tab="${escapeHtml(tabId)}" aria-selected="${isActive}" class="tab-btn${isActive ? ' active' : ''}">${escapeHtml(label)}${badgeEl}</button>`;
    }).filter(s => s !== '').join('');
    return `
      <nav class="tab-bar" role="tablist" aria-label="Study sections">
        ${items}
      </nav>
      <div class="tab-disclaimer">*Note: Diagrams shown in this chapter are for concept reference only. Please refer to your textbook for exact figures.</div>
      <div class="container">
        <main id="study-content" role="tabpanel"></main>
      </div>
    `;
  }

  // Tab IDs declared by the current subject (English: 9 {id,label} tabs; Maths: string IDs).
  function getTabIds(sub) {
    if (sub && sub.id === 'maths10' && sub.tabs && sub.tabs.length) return sub.tabs.map(t => (typeof t === 'string' ? t : t.id)); if (isClass10Chapter()) return CLASS10_TABS.map(t => t.id);
    const tabs = (sub && sub.tabs) || DEFAULT_TABS;
    return tabs.map(t => (typeof t === 'string' ? t : t.id));
  }

  // Resolve a unit's data object from its config dataRef. Math files attach the
  // data to window, while English data files only declare a top-level const
  // (global lexical scope, not a window property), so fall back to an indirect
  // eval lookup. Returns {} when nothing is found so views load safely.
  function getUnitRawData(unit) {
    if (!unit || !unit.dataRef) return {};
    if (window[unit.dataRef]) return window[unit.dataRef];
    try {
      const resolved = (0, eval)(unit.dataRef);
      if (resolved) return resolved;
    } catch (e) {
      // Data not defined in this scope; fall through to the empty object.
    }
    return {};
  }

  // Load unit data based on current unit ID using the unit config's dataRef.
  // Falls back to an empty object so subjects with no data (e.g. Maths) load safely.
  function loadUnitData(unitId) {
    const unit = curriculum.getUnit(currentClassId, currentSubjectId, unitId);
    const raw = getUnitRawData(unit);

    data = normalizeUnitData(raw);
    TAB_TOTALS = {
      mcqs: data.mcqs.length,
      fillblanks: data.fillInTheBlanks.length,
      truefalse: data.trueFalse.length,
      quiz: data.quiz && data.quiz.length ? data.quiz.length : (data.mcqs ? data.mcqs.length : 0),
      practice: (data.practice && data.practice.length) ? data.practice.length : (data.fillInTheBlanks ? data.fillInTheBlanks.length : 0)
    };
  }

  // Unit tag infix for per-unit localStorage keys (mistakes + per-tab resets).
  function unitTag() {
    return '_' + currentUnitId;
  }

  // Build a per-unit localStorage key
  function lsKey(type, idx) {
    return 'sb_' + type + '_' + currentUnitId + '_' + idx;
  }

  // ============ STATE ============
  // Tab-specific question totals for progress badges (filled when a unit loads)
  let TAB_TOTALS = {
    mcqs: 0,
    fillblanks: 0,
    truefalse: 0,
    quiz: 0,
    practice: 0
  };

  let currentLevel = 'home'; // 'home' | 'class' | 'subject' | 'unit' | 'study'
  let currentClassId = null;
  let currentSubjectId = null;
  let currentUnitId = null;
  let currentTab = 'summary';

  let mcqAnswers = {};
  let fillAnswers = {};
  let tfAnswers = {};
  let mistakes = [];
  let mcqOrder = [];
  let fillOrder = [];
  let tfOrder = [];
  let lastActiveTab = 'summary';

  // Load State
  function loadState(unitId) {
    mcqAnswers = {};
    fillAnswers = {};
    tfAnswers = {};
    mistakes = [];

    // Use unit-specific localStorage keys
    const tag = '_' + unitId;
    const mcqPrefix = 'sb_mcq' + tag + '_';
    const fbPrefix = 'sb_fb' + tag + '_';
    const tfPrefix = 'sb_tf' + tag + '_';
    const mistakePrefix = 'sb_mistake' + tag + '_';

    // Math support
    const isMath = unitId.startsWith('math-');
    const ch = isMath ? unitId.replace('math-', '') : null;
    const mathQuizPrefix = isMath ? `sb_math_${ch}_quiz_` : null;
    const mathPracticePrefix = isMath ? `sb_math_${ch}_practice_` : null;
    const mathMistakePrefix = isMath ? `sb_math_${ch}_mistakes_` : null;
    // Legacy math prefixes (for backward compatibility during transition)
    const legacyMathQuizPrefix = isMath ? `sb_math_quiz_${unitId}_` : null;
    const legacyMathPracticePrefix = isMath ? `sb_math_practice_${unitId}_` : null;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const val = localStorage.getItem(key);
      if (key.startsWith(mcqPrefix)) {
        mcqAnswers[parseInt(key.slice(mcqPrefix.length), 10)] = parseInt(val, 10);
      } else if (mathQuizPrefix && (key.startsWith(mathQuizPrefix) || key.startsWith(legacyMathQuizPrefix))) {
        const prefix = key.startsWith(mathQuizPrefix) ? mathQuizPrefix : legacyMathQuizPrefix;
        mcqAnswers[parseInt(key.slice(prefix.length), 10)] = parseInt(val, 10);
      } else if (key.startsWith(fbPrefix)) {
        fillAnswers[parseInt(key.slice(fbPrefix.length), 10)] = val;
      } else if (mathPracticePrefix && (key.startsWith(mathPracticePrefix) || key.startsWith(legacyMathPracticePrefix))) {
        const prefix = key.startsWith(mathPracticePrefix) ? mathPracticePrefix : legacyMathPracticePrefix;
        fillAnswers[parseInt(key.slice(prefix.length), 10)] = val;
      } else if (key.startsWith(tfPrefix)) {
        tfAnswers[parseInt(key.slice(tfPrefix.length), 10)] = val;
      } else if (key.startsWith(mistakePrefix) || (mathMistakePrefix && key.startsWith(mathMistakePrefix))) {
        mistakes.push(JSON.parse(val));
      }
    }

    // Load last active tab (shared across units)
    lastActiveTab = localStorage.getItem('sb_last_tab') || 'summary';

    // Load theme/font settings
    const theme = localStorage.getItem('sb_theme') || 'light';
    const font = localStorage.getItem('sb_font') || 'medium';

    document.body.className = `${theme} font-${font}`;

    themeButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.theme === theme);
    });
    fontButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.font === font);
    });
  }

  // Save last active tab to localStorage
  function saveLastTab(tabName) {
    lastActiveTab = tabName;
    localStorage.setItem('sb_last_tab', tabName);
  }

  function saveTheme(theme) {
    localStorage.setItem('sb_theme', theme);
    document.body.classList.remove('light', 'dark', 'sepia');
    document.body.classList.add(theme);
  }

  function saveFont(font) {
    localStorage.setItem('sb_font', font);
    document.body.classList.remove('font-small', 'font-medium', 'font-large');
    document.body.classList.add(`font-${font}`);
  }

  // ============ UTILITIES ============
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function toast(message, duration = 2500) {
    let toastEl = document.getElementById('sb-toast');
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'sb-toast';
      toastEl.className = 'toast-notification';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, duration);
  }

  function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function initializeQuestionOrders() {
    mcqOrder = shuffleArray(data.mcqs.map((_, i) => i));
    fillOrder = shuffleArray(data.fillInTheBlanks.map((_, i) => i));
    tfOrder = shuffleArray(data.trueFalse.map((_, i) => i));
  }

  function resetQuestionOrders() {
    mcqOrder = shuffleArray(data.mcqs.map((_, i) => i));
    fillOrder = shuffleArray(data.fillInTheBlanks.map((_, i) => i));
    tfOrder = shuffleArray(data.trueFalse.map((_, i) => i));
  }

  // ============ LEVEL NAVIGATION ============
  function getClassLabel(id) {
    const cls = curriculum.getClass(id);
    return cls ? cls.name : id;
  }

  function getSubjectLabel(classId, subjectId) {
    const sub = curriculum.getSubject(classId, subjectId);
    return sub ? sub.name : subjectId;
  }

  function getUnitLabel(classId, subjectId, unitId) {
    const unit = curriculum.getUnit(classId, subjectId, unitId);
    return unit ? unit.name : unitId;
  }

  function updateBreadcrumb() {
    breadcrumbList.innerHTML = '';

    const crumbs = [
      { label: 'Home', nav: 'home' }
    ];

    if (currentClassId) {
      crumbs.push({ label: getClassLabel(currentClassId), nav: `class:${currentClassId}` });
    }
    if (currentSubjectId) {
      crumbs.push({ label: getSubjectLabel(currentClassId, currentSubjectId), nav: `subject:${currentSubjectId}` });
    }
    if (currentUnitId) {
      crumbs.push({ label: getUnitLabel(currentClassId, currentSubjectId, currentUnitId), nav: `unit:${currentUnitId}` });
    }
    if (currentLevel === 'study') {
      crumbs.push({ label: 'Study', nav: 'study' });
    }

    crumbs.forEach((crumb, idx) => {
      const li = document.createElement('li');
      const isLast = idx === crumbs.length - 1;
      li.innerHTML = isLast
        ? `<span>${escapeHtml(crumb.label)}</span>`
        : `<button type="button" class="breadcrumb-link" data-nav="${crumb.nav}">${escapeHtml(crumb.label)}</button>`;
      breadcrumbList.appendChild(li);
    });

    breadcrumbNav.hidden = currentLevel === 'home';

    // Wire up breadcrumb clicks
    breadcrumbList.querySelectorAll('.breadcrumb-link').forEach(btn => {
      btn.addEventListener('click', () => {
        const nav = btn.dataset.nav;
        if (nav === 'home') {
          switchLevel('home');
        } else if (nav.startsWith('class:')) {
          switchLevel('class', nav.split(':')[1]);
        } else if (nav.startsWith('subject:')) {
          switchLevel('subject', currentClassId, nav.split(':')[1]);
        } else if (nav.startsWith('unit:')) {
          switchLevel('unit', currentClassId, currentSubjectId, nav.split(':')[1]);
        }
      });
    });
  }

  function updatePageTitle() {
    const pageHeader = document.getElementById('page-header');
    if (currentLevel === 'home') {
      pageHeader.style.display = '';
      pageTitleEl.innerHTML = `
        <div class="dashboard-hero-row">
          <div class="dashboard-hero-quote">
            <em>"No login. No fees. No fear — just practice. Learn from zero, master every chapter, and walk into your CBSE exam ready."</em>
          </div>
          <aside class="dashboard-hero-progress" aria-label="My progress placeholder">
            <h3>My Progress</h3>
            <p>Personal study record, test scores and history will appear here soon.</p>
          </aside>
        </div>
      `;
    } else {
      // Non-home levels render their single heading (with the back button) inside
      // .level-header. Clear the page-title area here to avoid a duplicate heading
      // (the green-outlined box) appearing above the Back button.
      pageHeader.style.display = 'none';
      pageTitleEl.innerHTML = '';
    }
  }

  function getTitleForLevel() {
    if (currentLevel === 'class') return getClassLabel(currentClassId);
    if (currentLevel === 'subject') return `${getClassLabel(currentClassId)} · ${getSubjectLabel(currentClassId, currentSubjectId)}`;
    if (currentLevel === 'unit') return `${getClassLabel(currentClassId)} · ${getSubjectLabel(currentClassId, currentSubjectId)} · ${getUnitLabel(currentClassId, currentSubjectId, currentUnitId)}`;
    if (currentLevel === 'study') return 'Studying · Unit 1';
    return '';
  }

  function buildHash(level, classId, subjectId, unitId) {
    if (level === 'home') return '#home';
    const p = [];
    if (classId) p.push('class=' + encodeURIComponent(classId));
    if (subjectId) p.push('subject=' + encodeURIComponent(subjectId));
    if ((level === 'unit' || level === 'study') && unitId) p.push('unit=' + encodeURIComponent(unitId));
    return '#' + p.join('&');
  }

  function parseHash() {
    const h = (location.hash || '').replace(/^#/, '');
    if (!h || h === 'home') return { level: 'home' };
    const params = {};
    h.split('&').forEach(kv => {
      const i = kv.indexOf('=');
      if (i > 0) params[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1));
    });
    if (params.board) return { level: 'board', file: params.board, key: params.boardKey || '' };
    if (params.mock) return { level: 'mock', file: params.mock, key: params.mockKey || '' };
    if (params.unit) return { level: 'unit', classId: params.class, subjectId: params.subject, unitId: params.unit };
    if (params.subject) return { level: 'subject', classId: params.class, subjectId: params.subject };
    if (params.class) return { level: 'class', classId: params.class };
    return { level: 'home' };
  }

  function switchLevel(level, classId, subjectId, unitId, skipPush) {
    currentLevel = level;
    currentClassId = classId || null;
    currentSubjectId = subjectId || null;
    currentUnitId = unitId || null;

    if (level === 'unit' || level === 'study') {
      loadUnitData(currentUnitId || 'unit-1');
      loadState(currentUnitId || 'unit-1');
    }

    updateBreadcrumb();
    updatePageTitle();
    renderCurrentLevel();

    if (!skipPush) {
      const h = buildHash(level, classId, subjectId, unitId);
      if (location.hash !== h) {
        try { history.pushState({ level, classId, subjectId, unitId }, '', h); } catch (e) { try { location.hash = h; } catch (e2) {} }
        try { localStorage.setItem('sb_last_hash', h); } catch (e) {}
      }
    }
  }

  function applyHashState(st) {
    if (!st || !st.level) st = parseHash();
    if (st.level === 'home') {
      switchLevel('home', null, null, null, true);
    } else if (st.level === 'class') {
      switchLevel('class', st.classId, null, null, true);
    } else if (st.level === 'subject') {
      switchLevel('subject', st.classId, st.subjectId, null, true);
    } else if (st.level === 'unit' || st.level === 'study') {
      switchLevel('unit', st.classId, st.subjectId, st.unitId, true);
    } else if (st.level === 'board' && st.file && st.key) {
      if (typeof window.openBoardExamInPage === 'function') {
        const origPush = history.pushState;
        history.pushState = function () {};
        window.openBoardExamInPage(st.file, st.key);
        history.pushState = origPush;
      }
    } else if (st.level === 'mock' && st.file && st.key) {
      if (typeof window.openFullMockInPage === 'function') {
        const origPush = history.pushState;
        history.pushState = function () {};
        window.openFullMockInPage(st.file, st.key);
        history.pushState = origPush;
      }
    }
  }

  window.addEventListener('popstate', function (e) {
    applyHashState(e.state || parseHash());
  });

  // Restore view from hash on initial load (after initial home render)
  // Restore view from hash on initial load (robust, retries)
  let _restoredOnce = false;
  function _restoreFromHash() {
    if (_restoredOnce) return;
    let h = location.hash;
    if (!h || h === '#home') {
      try { h = localStorage.getItem('sb_last_hash') || ''; } catch (e) { h = ''; }
    }
    if (!h || h === '#home') return;
    try { history.replaceState(null, '', h); } catch (e) {}
    const m = h.replace(/^#/, '').split('&').reduce((acc, kv) => {
      const parts = kv.split('=');
      acc[parts[0]] = decodeURIComponent(parts[1] || '');
      return acc;
    }, {});
    const st = {};
    if (m.board) { st.level = 'board'; st.file = m.board; st.key = m.boardKey || ''; }
    else if (m.mock) { st.level = 'mock'; st.file = m.mock; st.key = m.mockKey || ''; }
    else if (m.unit && m.subject && m.class) st.level = 'unit';
    else if (m.subject && m.class) st.level = 'subject';
    else if (m.class) st.level = 'class';
    else st.level = 'home';
    st.classId = m.class; st.subjectId = m.subject; st.unitId = m.unit;
    if (st.level !== 'home') { _restoredOnce = true; applyHashState(st); }
  }


  function goBack() {
    if (currentLevel === 'study') {
      switchLevel('unit', currentClassId, currentSubjectId, currentUnitId);
    } else if (currentLevel === 'unit') {
      switchLevel('subject', currentClassId, currentSubjectId);
    } else if (currentLevel === 'subject') {
      switchLevel('class', currentClassId);
    } else {
      switchLevel('home');
    }
  }

  // ============ RENDERERS ============
  function renderCurrentLevel() {
    switch (currentLevel) {
      case 'home': renderHome(); break;
      case 'class': renderClassView(); break;
      case 'subject': renderSubjectView(); break;
      case 'unit': renderUnitView(); break;
      case 'study': renderStudyView(); break;
    }
  }

  // ---- Home / Dashboard ----
  function getProgressStats() {
    const mcqCount = Object.keys(mcqAnswers).length;
    const fillCount = Object.keys(fillAnswers).length;
    const tfCount = Object.keys(tfAnswers).length;
    const mistakesCount = mistakes.length;
    return { mcqCount, fillCount, tfCount, mistakesCount };
  }

  function hasProgress() {
    return Object.keys(mcqAnswers).length > 0 ||
           Object.keys(fillAnswers).length > 0 ||
           Object.keys(tfAnswers).length > 0 ||
           mistakes.length > 0;
  }

  function renderHome() {
    const { mcqCount, fillCount, tfCount, mistakesCount } = getProgressStats();

    content.innerHTML = `
      <!-- Hero / Search banner -->
      <div class="dashboard-hero">
        <div class="search-wrapper">
          <input type="search" id="search-input" placeholder="Search classes, subjects, units..." aria-label="Search curriculum">
          <div class="search-results" id="search-results"></div>
        </div>
        ${hasProgress() ? `
          <button type="button" id="continue-btn" class="continue-btn">
            <span>▶</span> Continue Studying
          </button>
        ` : ''}
        <div class="progress-summary">
          <div class="progress-item">
            <div class="label">MCQs answered</div>
            <div class="value">${mcqCount}</div>
          </div>
          <div class="progress-item">
            <div class="label">Fill-in-the-blanks</div>
            <div class="value">${fillCount}</div>
          </div>
          <div class="progress-item">
            <div class="label">True / False</div>
            <div class="value">${tfCount}</div>
          </div>
          <div class="progress-item">
            <div class="label">Mistakes</div>
            <div class="value">${mistakesCount}</div>
          </div>
        </div>
      </div>

      <!-- Class cards -->
      <div class="sections-title">📚 Classes</div>
      <div class="class-grid" id="class-grid">
        <!-- injected by JS -->
      </div>
    `;

    // Render class cards
    const classGrid = document.getElementById('class-grid');
    classGrid.innerHTML = curriculum.classes.map(cls => `
      <div class="class-card ${cls.available ? 'available' : 'coming-soon'}"
        data-class="${cls.id}"
        ${cls.available ? '' : 'disabled'}
      >
        <span class="card-emoji">${cls.emoji}</span>
        <div class="card-info">
          <div class="card-name">${escapeHtml(cls.name)}</div>
          <div class="card-status">${cls.available ? 'Available' : 'Coming Soon'}</div>
        </div>
        <span class="card-arrow">▶</span>
      </div>
    `).join('');

    classGrid.querySelectorAll('.class-card').forEach(card => {
      card.addEventListener('click', () => {
        const clsId = card.dataset.class;
        const cls = curriculum.getClass(clsId);
        if (!cls.available) {
          toast(`${cls.name} content is coming soon!`);
          return;
        }
        switchLevel('class', clsId);
      });
    });

    // Continue button — resumes at the last active tab
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        switchLevel('unit', 'class-1', 'english', 'ch1');
        setTimeout(() => {
          currentTab = lastActiveTab;
          renderStudyView();
        }, 0);
      });
    }

    // Search
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    function performSearch(query) {
      const q = query.toLowerCase().trim();
      searchResults.innerHTML = '';

      if (!q) {
        searchResults.classList.remove('show');
        return;
      }

      const results = [];

      // Search classes
      curriculum.classes.forEach(cls => {
        if (cls.name.toLowerCase().includes(q)) {
          results.push({ type: 'class', id: cls.id, label: cls.name, emoji: cls.emoji, available: cls.available });
        }
      });

      // Search subjects
      curriculum.classes.forEach(cls => {
        cls.subjects.forEach(sub => {
          if (sub.name.toLowerCase().includes(q)) {
            results.push({ type: 'subject', classId: cls.id, subjectId: sub.id, label: `${cls.name} · ${sub.name}`, emoji: sub.emoji, available: sub.available });
          }
        });
      });

      // Search units
      curriculum.classes.forEach(cls => {
        cls.subjects.forEach(sub => {
          sub.units.forEach(unit => {
            if (unit.name.toLowerCase().includes(q)) {
              results.push({ type: 'unit', classId: cls.id, subjectId: sub.id, unitId: unit.id, label: `${cls.name} · ${sub.name} · ${unit.name}`, emoji: '📖', available: unit.available });
            }
          });
        });
      });

      // Search keywords (happy, pigs, wolf, etc.)
      const keywords = ['hands', 'poem', 'body', 'child', 'greetings', 'picture', 'monkeys', 'farm', 'food', 'seasons', 'rainbow'];
      keywords.forEach(kw => {
        if (q.includes(kw)) {
          results.push({ type: 'unit', classId: 'class-1', subjectId: 'english', unitId: 'ch1', label: `Ch 1: Two Little Hands`, emoji: '📖', available: true });
        }
      });

      // Deduplicate
      const seen = new Set();
      const unique = results.filter(r => {
        const key = `${r.type}:${r.classId || ''}:${r.subjectId || ''}:${r.unitId || ''}:${r.id || ''}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      if (unique.length === 0) {
        searchResults.innerHTML = '<div class="search-empty">No results found — try "Class 1 English"</div>';
        searchResults.classList.add('show');
        return;
      }

      unique.forEach(r => {
        const item = document.createElement('div');
        item.className = 'search-item';
        item.innerHTML = `
          <span>${r.emoji}</span>
          <div>
            <div class="search-item-label">${escapeHtml(r.label)}</div>
            ${r.available ? '<div class="search-item-status" style="color:var(--correct-color);font-size:0.72rem;text-transform:uppercase;">Available</div>' : '<div class="search-item-status" style="color:var(--wrong-color);font-size:0.72rem;text-transform:uppercase;">Coming Soon</div>'}
          </div>
        `;
        item.addEventListener('click', () => {
          searchResults.classList.remove('show');
          searchInput.value = '';
          if (r.type === 'class' && r.available) {
            switchLevel('class', r.id);
          } else if (r.type === 'subject' && r.available) {
            switchLevel('subject', r.classId, r.subjectId);
          } else if (r.type === 'unit' && r.available) {
            switchLevel('unit', r.classId, r.subjectId, r.unitId);
            setTimeout(() => {
              currentTab = 'summary';
              renderStudyView();
            }, 0);
          } else {
            toast('This content is coming soon!');
          }
        });
        searchResults.appendChild(item);
      });

      searchResults.classList.add('show');
    }

    searchInput.addEventListener('input', (e) => {
      performSearch(e.target.value);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim()) performSearch(searchInput.value);
    });

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('show');
      }
    });
  }

  // ---- Class View ----
  function renderClassView() {
  const cls = curriculum.getClass(currentClassId);
  if (!cls) return;

  content.innerHTML = 
    '<div class="level-view">' +
    '  <div class="level-header">' +
    '    <button type="button" class="back-btn" id="back-from-class"><span class="back-icon">◀</span> Back</button>' +
    '    <div><h1>' + escapeHtml(cls.name) + '</h1><div class="level-subtitle">Choose a subject</div></div>' +
    '  </div>' +
    '  <div class="sections-title">📘 Subjects</div>' +
    '  <div class="entity-grid" id="subject-grid"></div>' +
    '  <div class="sections-title" id="mock-title" style="display:none;margin-top:24px;">📝 Mock Tests</div>' +
    '  <div class="entity-grid" id="mock-grid" style="display:none;"></div>' +
    '  <div class="sections-title" id="board-title" style="display:none;margin-top:28px;">🏆 Board Exam (500 Marks — CBSE-Style Practice)</div>' +
    '  <div class="entity-grid" id="board-grid" style="display:none;"></div>' +
    '  <div id="board-report-card" style="display:none;margin-top:18px;"></div>' +
    '</div>';

  document.getElementById('back-from-class').addEventListener('click', () => goBack());

  const grid = document.getElementById('subject-grid');
  const hiddenMockSubjects = ['english-fullmocks', 'hindi-fullmocks', 'sst-fullmocks'];
  const visibleSubjects = currentClassId === 'class10' ? cls.subjects.filter(s => !hiddenMockSubjects.includes(s.id)) : cls.subjects;
  grid.innerHTML = visibleSubjects.map(sub => {
    return '<div class="entity-card ' + (sub.available ? 'available' : 'coming-soon') + '" data-subject="' + sub.id + '" ' + (sub.available ? '' : 'disabled') + '>' +
      '<span class="entity-emoji">' + sub.emoji + '</span>' +
      '<div class="entity-name">' + escapeHtml(sub.name) + '</div>' +
      '<div class="entity-status">' + (sub.available ? 'Available' : 'Coming Soon') + '</div>' +
      (sub.available ? '<button type="button" class="start-btn">Open</button>' : '') +
      '</div>';
  }).join('');

  if (currentClassId === 'class10') {
    const mockGrid = document.getElementById('mock-grid');
    const mockTitle = document.getElementById('mock-title');
    if (mockGrid && mockTitle) {
      const mockList = [
        { href: 'fullmock.html', name: 'Science Full Mock 1 (80 marks)', sub: '3 hours • Sections A/B/C', emoji: '🧪' },
        { href: 'fullmock2.html', name: 'Science Full Mock 2 (80 marks)', sub: '3 hours • Sections A/B/C', emoji: '🧪' },
        { href: 'mathsfullmock.html', name: 'Maths Full Mock 1 (80 marks)', sub: '3 hours • Sections A–E', emoji: '🧮' },
        { href: 'mathsfullmock2.html', name: 'Maths Full Mock 2 (80 marks)', sub: '3 hours • Sections A–E', emoji: '🧮' },
        { href: 'fullmock.html?file=data/class10/english-fullmock1.js&key=class10EnglishFullMock1', name: 'English Full Mock 1 (80 marks)', sub: '3 hours • First Flight + Footprints', emoji: '📘' },
        { href: 'fullmock.html?file=data/class10/english-fullmock2.js&key=class10EnglishFullMock2', name: 'English Full Mock 2 (80 marks)', sub: '3 hours • First Flight + Footprints', emoji: '📘' },
        { href: 'fullmock.html?file=data/class10/hindi-fullmock1.js&key=class10HindiFullMock1', name: 'Hindi Full Mock 1 (80 marks)', sub: '3 hours • Sparsh + Sanchayan', emoji: '📕' },
        { href: 'fullmock.html?file=data/class10/hindi-fullmock2.js&key=class10HindiFullMock2', name: 'Hindi Full Mock 2 (80 marks)', sub: '3 hours • Sparsh + Sanchayan', emoji: '📕' },
        { href: 'fullmock.html?file=data/class10/sst-fullmock1.js&key=class10SstFullMock1', name: 'SST Full Mock 1 (80 marks)', sub: '3 hours • Hist + Geo + Pol + Eco', emoji: '🌍' },
        { href: 'fullmock.html?file=data/class10/sst-fullmock2.js&key=class10SstFullMock2', name: 'SST Full Mock 2 (80 marks)', sub: '3 hours • Hist + Geo + Pol + Eco', emoji: '🌍' },
        { href: 'fullmock.html?file=data/class10/english-grammar-mock.js&key=class10EnglishGrammarMock1', name: 'English Grammar Mock (40 marks)', sub: '90 min • Grammar + Writing', emoji: '✍️' }
      ];
      mockTitle.style.display = 'block';
      mockGrid.style.display = 'grid';
      mockGrid.innerHTML = mockList.map(m => {
        let onclick = '';
        let hrefAttr = '';
        if (m.href.indexOf('boardexam.html?file=') === 0) {
          const u = new URL(m.href, 'http://x/');
          onclick = "openBoardExamInPage('" + u.searchParams.get('file') + "','" + u.searchParams.get('key') + "')";
        } else if (m.href.indexOf('fullmock.html?file=') === 0) {
          const u = new URL(m.href, 'http://x/');
          onclick = "openFullMockInPage('" + u.searchParams.get('file') + "','" + u.searchParams.get('key') + "')";
        } else if (m.href === 'fullmock.html') {
          onclick = "openFullMockInPage('data/class10/science-fullmock1.js','class10ScienceFullMock1')";
        } else if (m.href === 'fullmock2.html') {
          onclick = "openFullMockInPage('data/class10/science-fullmock2.js','class10ScienceFullMock2')";
        } else if (m.href === 'mathsfullmock.html') {
          onclick = "openFullMockInPage('data/class10/maths-fullmock1.js','class10MathsFullMock1')";
        } else if (m.href === 'mathsfullmock2.html') {
          onclick = "openFullMockInPage('data/class10/maths-fullmock2.js','class10MathsFullMock2')";
        } else {
          hrefAttr = ' href="' + m.href + '"';
        }
        return '<a' + hrefAttr + ' class="entity-card" onclick="' + onclick + ';return false;" style="border:2px solid #4fd37a;background:rgba(79,211,122,0.08);text-decoration:none;cursor:pointer;">' +
          '<div class="entity-emoji" style="font-size:42px;">' + m.emoji + '</div>' +
          '<div class="entity-name" style="color:#4fd37a;">' + m.name + '</div>' +
          '<div class="entity-status" style="color:#4fd37a;">' + m.sub + '</div>' +
          '<div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>' +
          '</a>';
      }).join('');
    }

    // === CLASS 10 BOARD EXAM (500 MARKS) SECTION ===
    const boardGrid = document.getElementById('board-grid');
    const boardTitle = document.getElementById('board-title');
    const boardReport = document.getElementById('board-report-card');
    if (boardGrid && boardTitle) {
      const boardList = [
        { href: 'boardexam.html?file=data/class10/board-maths.js&key=class10BoardMaths', name: 'Maths Board Paper 1 (80 marks)', sub: '3 hours • Sections A–E • Theory', emoji: '📐' },
        { href: 'boardexam.html?file=data/class10/board-science.js&key=class10BoardScience', name: 'Science Board Paper 1 (80 marks)', sub: '3 hours • Sections A–E • Theory', emoji: '🧪' },
        { href: 'boardexam.html?file=data/class10/board-english.js&key=class10BoardEnglish', name: 'English Board Paper 1 (80 marks)', sub: '3 hours • Reading + Grammar + Writing + Lit', emoji: '📘' },
        { href: 'boardexam.html?file=data/class10/board-hindi.js&key=class10BoardHindi', name: 'Hindi Board Paper 1 (80 marks)', sub: '3 hours • Sparsh + Sanchayan', emoji: '📕' },
        { href: 'boardexam.html?file=data/class10/board-sst.js&key=class10BoardSst', name: 'SST Board Paper 1 (80 marks)', sub: '3 hours • Hist + Geo + Pol + Eco', emoji: '🌍' },
        { href: 'boardexam.html?file=data/class10/board-internal.js&key=class10BoardInternal', name: 'Internal Assessment Practice (100 marks)', sub: '20 marks × 5 subjects • Self-Assessment', emoji: '📋' }
      ];
      boardTitle.style.display = 'block';
      boardGrid.style.display = 'grid';
      boardGrid.innerHTML = boardList.map(m => {
        const u = new URL(m.href, 'http://x/');
        const file = u.searchParams.get('file');
        const key = u.searchParams.get('key');
        return '<a href="javascript:void(0)" onclick="openBoardExamInPage(\'' + file + '\',\'' + key + '\')" class="entity-card" style="border:2px solid #f5b942;background:rgba(245,185,66,0.08);text-decoration:none;cursor:pointer;">' +
          '<div class="entity-emoji" style="font-size:42px;">' + m.emoji + '</div>' +
          '<div class="entity-name" style="color:#f5b942;">' + m.name + '</div>' +
          '<div class="entity-status" style="color:#f5b942;">' + m.sub + '</div>' +
          '<div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#f5b942;color:#16120a;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Board Paper</span></div>' +
          '</a>';
      }).join('');

      // Report Card summary if any saved scores exist
      let scores = {};
      try { scores = JSON.parse(localStorage.getItem('sb_board_scores') || '{}'); } catch {}
      const keys = Object.keys(scores);
      if (boardReport && keys.length > 0) {
        let theoryTotal = 0, maxTheory = 0, internalScore = 0, internalMax = 100;
        keys.forEach(k => {
          const s = scores[k];
          if (k === 'class10BoardInternal') {
            internalScore = s.earned;
            internalMax = s.max || 100;
          } else {
            theoryTotal += s.earned || 0;
            maxTheory += s.max || 80;
          }
        });
        const grand = theoryTotal + internalScore;
        const grandMax = maxTheory + internalMax;
        boardReport.style.display = 'block';
        boardReport.innerHTML = '<div class="section-card" style="border:1px solid #f5b942;background:#1a160e;padding:16px;border-radius:12px;">' +
          '<h3 style="margin:0 0 8px;color:#f5b942;">📊 My Board Report Card</h3>' +
          '<div style="font-size:1.4rem;font-weight:700;color:#f5b942;margin:6px 0;">' + grand + ' / ' + grandMax + ' Marks</div>' +
          '<div style="color:#a8b8ae;font-size:0.9rem;">Theory saved: ' + theoryTotal + '/' + maxTheory + ' • Internal Practice: ' + internalScore + '/' + internalMax + '</div>' +
          '</div>';
      }
    }
  }

  grid.querySelectorAll('.entity-card').forEach(card => {
    card.addEventListener('click', () => {
      const subjectId = card.dataset.subject;
      const sub = cls.subjects.find(s => s.id === subjectId);
      if (!sub) return;
      if (!sub.available) { toast(sub.name + ' is coming soon!'); return; }
      switchLevel('subject', currentClassId, subjectId);
    });
  });
}
function renderSubjectView() {
    const cls = curriculum.getClass(currentClassId);
    const sub = curriculum.getSubject(currentClassId, currentSubjectId);
    if (!cls || !sub) return;

    content.innerHTML = `
      <div class="level-view">
        <div class="level-header">
          <button type="button" class="back-btn" id="back-from-subject">
            <span class="back-icon">◀</span> Back
          </button>
          <div>
            <h1>${escapeHtml(sub.name)}</h1>
            <div class="level-subtitle">Choose a unit</div>
          </div>
        </div>
        <div class="sections-title">📖 Units</div>
        <div class="entity-grid" id="unit-grid"></div>
      </div>
    
      }
`;

    document.getElementById('back-from-subject').addEventListener('click', () => goBack());

    const grid = document.getElementById('unit-grid');
    grid.innerHTML = sub.units.map(unit => {
      const progress = getUnitProgress(unit.id);
  

      return `
        <div class="entity-card ${unit.available ? 'available' : 'coming-soon'}"
          data-unit="${unit.id}"
          ${unit.available ? '' : 'disabled'}
        >
          <span class="entity-emoji">${unit.id === 'unit-1' ? '📖' : '📕'}</span>
          <div class="entity-name">${escapeHtml(unit.name)}</div>
          <div class="entity-status">${unit.available ? 'Available' : 'Coming Soon'}</div>
          ${unit.available ? `<button type="button" class="start-btn">Start Studying</button>` : ''}
          ${unit.available && progress.percent > 0 ? `<div class="progress-badge">${progress.percent}% complete · ${progress.answered} of ${progress.total} questions answered</div>` : ''}
        </div>
      `;
    }).join('');
  // === CLASS 10 ENGLISH MOCKS ===
  if (currentClassId === 'class10' && (currentSubjectId === 'english10-ff' || currentSubjectId === 'english10-fw')) {
    const eMockList = [];
    if (currentSubjectId === 'english10-ff') {
      eMockList.push({ href: 'fullmock.html?file=data/class10/english-firstflight-test.js&key=class10EnglishFirstFlightTest', name: 'First Flight Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    }
    if (currentSubjectId === 'english10-fw') {
      eMockList.push({ href: 'fullmock.html?file=data/class10/english-footprints-test.js&key=class10EnglishFootprintsTest', name: 'Footprints Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    }

    eMockList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }

  if (currentClassId === 'class10' && currentSubjectId === 'english10-grammar') {
    const gm = document.createElement('a');
    gm.href = 'fullmock.html?file=data/class10/english-grammar-mock.js&key=class10EnglishGrammarMock1';
    gm.className = 'entity-card';
    gm.style.border = '2px solid #4fd37a';
    gm.style.background = 'rgba(79,211,122,0.08)';
    gm.style.textDecoration = 'none';
    gm.innerHTML = '<div class="entity-emoji" style="font-size:42px;">📝</div><div class="entity-name" style="color:#4fd37a;">Grammar & Writing Mock (40 marks)</div><div class="entity-status" style="color:#4fd37a;">90 min • Grammar + Writing</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
    grid.appendChild(gm);
  }
  // === CLASS 10 HINDI MOCKS ===
  if (currentClassId === 'class10' && (currentSubjectId === 'hindi10-sparsh' || currentSubjectId === 'hindi10-sanchayan')) {
    const hMockList = [];
    if (currentSubjectId === 'hindi10-sparsh') {
      hMockList.push({ href: 'fullmock.html?file=data/class10/hindi-sparsh-test.js&key=class10HindiSparshTest', name: 'Sparsh Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    }
    if (currentSubjectId === 'hindi10-sanchayan') {
      hMockList.push({ href: 'fullmock.html?file=data/class10/hindi-sanchayan-test.js&key=class10HindiSanchayanTest', name: 'Sanchayan Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    }

    hMockList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }
  // === CLASS 10 SST MOCKS ===
  if (currentClassId === 'class10' && ['sst-history','sst-geography','sst-political','sst-economics'].includes(currentSubjectId)) {
    const sstList = [];
    if (currentSubjectId === 'sst-history') sstList.push({ href: 'fullmock.html?file=data/class10/sst-history-test.js&key=class10SstHistoryTest', name: 'History Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    if (currentSubjectId === 'sst-geography') sstList.push({ href: 'fullmock.html?file=data/class10/sst-geography-test.js&key=class10SstGeographyTest', name: 'Geography Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    if (currentSubjectId === 'sst-political') sstList.push({ href: 'fullmock.html?file=data/class10/sst-political-test.js&key=class10SstPoliticalTest', name: 'Political Science Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });
    if (currentSubjectId === 'sst-economics') sstList.push({ href: 'fullmock.html?file=data/class10/sst-economics-test.js&key=class10SstEconomicsTest', name: 'Economics Book Test (35 marks)', sub: '60 min • MCQs + Short + Long', emoji: '📝' });

    sstList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }
  // === CLASS 10 SST FULL MOCKS (main dashboard subject) ===
  if (currentClassId === 'class10' && currentSubjectId === 'sst-fullmocks') {
    const sstFullList = [
      { href: 'fullmock.html?file=data/class10/sst-fullmock1.js&key=class10SstFullMock1', name: 'SST Full Mock Paper 1 (80 marks)', sub: '3 hours • History + Geography + Political + Economics', emoji: '📝' },
      { href: 'fullmock.html?file=data/class10/sst-fullmock2.js&key=class10SstFullMock2', name: 'SST Full Mock Paper 2 (80 marks)', sub: '3 hours • History + Geography + Political + Economics', emoji: '📝' }
    ];
    sstFullList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }
  // === CLASS 10 ENGLISH FULL MOCKS ===
  if (currentClassId === 'class10' && currentSubjectId === 'english-fullmocks') {
    const engFullList = [
      { href: 'fullmock.html?file=data/class10/english-fullmock1.js&key=class10EnglishFullMock1', name: 'English Full Mock Paper 1 (80 marks)', sub: '3 hours • First Flight + Footprints', emoji: '📝' },
      { href: 'fullmock.html?file=data/class10/english-fullmock2.js&key=class10EnglishFullMock2', name: 'English Full Mock Paper 2 (80 marks)', sub: '3 hours • First Flight + Footprints', emoji: '📝' }
    ];
    engFullList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }

  // === CLASS 10 HINDI FULL MOCKS ===
  if (currentClassId === 'class10' && currentSubjectId === 'hindi-fullmocks') {
    const hinFullList = [
      { href: 'fullmock.html?file=data/class10/hindi-fullmock1.js&key=class10HindiFullMock1', name: 'Hindi Full Mock Paper 1 (80 marks)', sub: '3 hours • Sparsh + Sanchayan', emoji: '📝' },
      { href: 'fullmock.html?file=data/class10/hindi-fullmock2.js&key=class10HindiFullMock2', name: 'Hindi Full Mock Paper 2 (80 marks)', sub: '3 hours • Sparsh + Sanchayan', emoji: '📝' }
    ];
    hinFullList.forEach(c => {
      const a = document.createElement('a');
      a.href = c.href;
      a.className = 'entity-card';
      a.style.border = '2px solid #4fd37a';
      a.style.background = 'rgba(79,211,122,0.08)';
      a.style.textDecoration = 'none';
      a.innerHTML = '<div class="entity-emoji" style="font-size:42px;">' + c.emoji + '</div><div class="entity-name" style="color:#4fd37a;">' + c.name + '</div><div class="entity-status" style="color:#4fd37a;">' + c.sub + '</div><div style="margin-top:10px;"><span class="start-btn" style="display:inline-block;background:#4fd37a;color:#111;padding:6px 14px;border-radius:6px;font-weight:bold;">Start Test</span></div>';
      grid.appendChild(a);
    });
  }
    grid.querySelectorAll('.entity-card').forEach(card => {
      card.addEventListener('click', () => {
        const unitId = card.dataset.unit;
        const unit = sub.units.find(u => u.id === unitId);
        if (!unit.available) {
          toast(`${unit.name} content is coming soon!`);
          return;
        }
        switchLevel('unit', currentClassId, currentSubjectId, unitId);
      });
    });
  }

  function countLocalStorageKeys(prefix, excludePrefix) {
    let n = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(prefix)) continue;
      if (excludePrefix && key.startsWith(excludePrefix)) continue;
      n++;
    }
    return n;
  }

  function getUnitProgress(unitId) {
    // Load unit data dynamically via the unit config's dataRef (works for any subject).
    // Resolved through getUnitRawData so English data files (top-level consts only) load too.
    const unit = curriculum.getUnit(currentClassId, currentSubjectId, unitId);
    const raw = getUnitRawData(unit);

    const total = (raw.mcqs || []).length
      + (raw.fillInTheBlanks || []).length
      + (raw.trueFalse || []).length;

    // Use unit-specific localStorage keys
    const mcqPrefix = 'sb_mcq_' + unitId + '_';
    const fbPrefix = 'sb_fb_' + unitId + '_';
    const tfPrefix = 'sb_tf_' + unitId + '_';

    const mcqCount = countLocalStorageKeys(mcqPrefix);
    const fillCount = countLocalStorageKeys(fbPrefix);
    const tfCount = countLocalStorageKeys(tfPrefix);
    const answered = mcqCount + fillCount + tfCount;

    return {
      percent: total > 0 ? Math.round((answered / total) * 100) : 0,
      answered,
      total
    };
  }

  function getTabLabel(tabName) {
    const labels = {
      summary: 'Summary',
      characters: 'Characters',
      mcqs: 'MCQs',
      fillblanks: 'Fill in the Blanks',
      truefalse: 'True/False',
      important: 'Important Questions',
      wordmeanings: 'Word Meanings',
      quickrevision: 'Quick Revision',
      mymistakes: 'My Mistakes',
      // Maths tab labels
      learn: 'Learn',
      examples: 'Examples',
      visual: 'Visual',
      practice: 'Practice',
      quiz: 'Quiz',
      revision: 'Revision'
    };
    return labels[tabName] || tabName;
  }

  // ---- Unit View ----
  function renderUnitView() {
    if (currentUnitId) { try { loadUnitData(currentUnitId); } catch(e) {} }
    const cls = curriculum.getClass(currentClassId);
    const sub = curriculum.getSubject(currentClassId, currentSubjectId);
    const unit = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    if (!cls || !sub || !unit) return;

    content.innerHTML = `
      <div class="level-view unit-tabs-container">
        <div class="level-header">
          <button type="button" class="back-btn" id="back-from-unit">
            <span class="back-icon">◀</span> Back
          </button>
          <div>
            <h1>${escapeHtml(unit.name)}</h1>
            <div class="level-subtitle">Pick a study section</div>
          </div>
        </div>
        <button type="button" class="btn btn-start-practice" id="start-practice-btn">▶ Start Practice</button>
        <div class="unit-content" id="unit-tabs"></div>
      </div>
    `;

    document.getElementById('back-from-unit').addEventListener('click', () => goBack());

    const startPracticeBtn = document.getElementById('start-practice-btn');
    // Hide button if current chapter is math-1-ch9 or practice data is empty
    const unitConfig = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    const unitData = getUnitRawData(unitConfig);
    const hasPracticeData = (unitData.practice && unitData.practice.length) || (unitData.fillInTheBlanks && unitData.fillInTheBlanks.length);

    if (currentUnitId === 'math-1-ch9' || currentUnitId === 'math-1-ch10' || currentUnitId === 'math-1-ch11' || currentUnitId === 'math-1-ch12' || !hasPracticeData || isClass10Chapter()) {
      startPracticeBtn.style.display = 'none';
    } else {
      startPracticeBtn.addEventListener('click', () => {
        const sub = curriculum.getSubject(currentClassId, currentSubjectId);
        // Math: Practice tab; English: MCQs tab
        const targetTab = (currentSubjectId === 'maths') ? 'practice' : 'mcqs';
        renderStudyTab(targetTab);
      });
    }

    // Render the existing study tabs inside #unit-tabs
    const unitTabs = document.getElementById('unit-tabs');
    unitTabs.innerHTML = buildTabNav(sub);

    // Default to the first tab of the subject's tab set ('summary' for English,
    // 'learn' for Maths which uses plain string tab IDs).
    currentTab = (sub.tabs && typeof sub.tabs[0] === 'string') ? sub.tabs[0] : 'summary';
    initializeQuestionOrders();
    renderStudyTab(currentTab);
  }

  // ---- Study View (reuses existing tab interface) ----
  function renderStudyView() {
    if (currentUnitId) { try { loadUnitData(currentUnitId); } catch(e) {} }
  const _fu = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
  if (_fu && _fu.isFullMock) {
    const _fc = document.getElementById('study-content') || document.getElementById('content');
    if (_fc) { renderClass10FullMock(_fc); return; }
  }

    const cls = curriculum.getClass(currentClassId);
    const sub = curriculum.getSubject(currentClassId, currentSubjectId);
    const unit = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    if (!cls || !sub || !unit) return;

    content.innerHTML = `
      <div class="level-view unit-tabs-container">
        <div class="level-header">
          <button type="button" class="back-btn" id="back-from-study">
            <span class="back-icon">◀</span> Back to Unit
          </button>
          <div>
            <h1>${escapeHtml(unit.name)}</h1>
            <div class="level-subtitle">Studying ${escapeHtml(unit.name)}</div>
          </div>
        </div>
        <button type="button" class="btn btn-start-practice" id="start-practice-btn">▶ Start Practice</button>
        <div class="unit-content" id="unit-tabs"></div>
      </div>
    `;

    document.getElementById('back-from-study').addEventListener('click', () => goBack());

    const startPracticeBtn = document.getElementById('start-practice-btn');
    // Hide button if current chapter is math-1-ch9 or practice data is empty
    const unitConfig = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    const unitData = getUnitRawData(unitConfig);
    const hasPracticeData = (unitData.practice && unitData.practice.length) || (unitData.fillInTheBlanks && unitData.fillInTheBlanks.length);

    if (currentUnitId === 'math-1-ch9' || currentUnitId === 'math-1-ch10' || currentUnitId === 'math-1-ch11' || currentUnitId === 'math-1-ch12' || !hasPracticeData || isClass10Chapter()) {
      startPracticeBtn.style.display = 'none';
    } else {
      startPracticeBtn.addEventListener('click', () => {
        const sub = curriculum.getSubject(currentClassId, currentSubjectId);
        // Math: Practice tab; English: MCQs tab
        const targetTab = (currentSubjectId === 'maths') ? 'practice' : 'mcqs';
        renderStudyTab(targetTab);
      });
    }

    const unitTabs = document.getElementById('unit-tabs');
    unitTabs.innerHTML = buildTabNav(sub);

    const subTabIds = getTabIds(sub);
    // lastActiveTab is shared across subjects, so only show the banner when the
    // saved tab exists in the current subject.
    const lastTabValid = subTabIds.indexOf(lastActiveTab) !== -1;

    const container = unitTabs.querySelector('.container');
    if (container && hasProgress() && lastTabValid && lastActiveTab !== 'summary') {
      container.insertAdjacentHTML('afterbegin', `
        <div class="continue-banner" role="alert">
          <p>Continue where you left off — <strong>${getTabLabel(lastActiveTab)}</strong></p>
          <button type="button" class="continue-banner-btn" id="continue-last-tab-btn">Jump to ${getTabLabel(lastActiveTab)}</button>
        </div>
      `);
    }

    const continueLastTabBtn = document.getElementById('continue-last-tab-btn');
    if (continueLastTabBtn) {
      continueLastTabBtn.addEventListener('click', () => {
        renderStudyTab(lastActiveTab);
      });
    }

    // Normalize the current tab to this subject's tab list so a stale value from
    // another subject can never render foreign content.
    if (!currentTab || subTabIds.indexOf(currentTab) === -1) {
      currentTab = subTabIds[0] || 'summary';
    }
    initializeQuestionOrders();
    renderStudyTab(currentTab);
  }


  function renderStudyTab(tabName) {
    const sub = curriculum.getSubject(currentClassId, currentSubjectId);
    const tabIds = getTabIds(sub);

    // Only render tabs that belong to the current subject: a stale tab ID from
    // another subject (for example a Maths 'learn' left in lastActiveTab while
    // viewing an English chapter) must never reach the other subject's renderers.
    if (tabIds.indexOf(tabName) === -1) {
      tabName = tabIds[0] || 'summary';
    }
    const isMathNoPractice = (currentUnitId === 'math-ch9' || currentUnitId === 'math-1-ch9' || currentUnitId === 'math-1-ch10' || currentUnitId === 'math-ch10' || currentUnitId === 'math-1-ch11' || currentUnitId === 'math-ch11' || currentUnitId === 'math-1-ch12' || currentUnitId === 'math-ch12' || (sub && sub.id === 'maths' && TAB_TOTALS.practice === 0));
    if (tabName === 'practice' && isMathNoPractice) {
      tabName = 'quiz';
    }
    currentTab = tabName;

    const studyContent = document.getElementById('study-content');
    if (!studyContent) return;

    const tabBtns = document.querySelectorAll('#unit-tabs .tab-btn');
    tabBtns.forEach(btn => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    studyContent.style.animation = 'none';
    studyContent.offsetHeight;
    studyContent.style.animation = '';

    switch (tabName) {
      case 'summary': renderSummary(studyContent); break;
      case 'characters': renderCharacters(studyContent); break;
      case 'mcqs': renderMCQs(studyContent); break;
      case 'fillblanks': renderFillBlanks(studyContent); break;
      case 'truefalse': renderTrueFalse(studyContent); break;
      case 'important': renderImportantQuestions(studyContent); break;
      case 'wordmeanings': renderWordMeanings(studyContent); break;
      case 'quickrevision': renderQuickRevision(studyContent); break;
      case 'mymistakes': renderMyMistakes(studyContent); break;
      // ---- Maths tabs (Class 1, Ch 1: Finding the Furry Cat) ----
      case 'learn': renderMathLearn(studyContent); break;
      case 'examples':
        if (isClass10Chapter()) renderClass10Examples(studyContent);
        else renderMathExamples(studyContent);
        break;
      case 'visual': renderMathVisual(studyContent); break;
      case 'practice':
        if (isClass10Chapter()) renderClass10Practice(studyContent);
        else renderMathPractice(studyContent);
        break;
      case 'quiz': try { renderMathQuiz(studyContent); } catch (e) { console.error(e); studyContent.innerHTML = '<h2>Quiz</h2><div class="section-card"><p>Something went wrong — try again</p></div>'; } break;
      case 'revision':
        if (isClass10Chapter()) renderClass10Revision(studyContent);
        else renderMathRevision(studyContent);
        break;
      // ---- Class 10 diagnostic tabs ----
      case 'startfromzero': renderClass10StartFromZero(studyContent); break;
      case 'understand': renderClass10Understand(studyContent); break;
      case 'exam': renderClass10Pyqs(studyContent); break;
      case 'pyqs': renderClass10Pyqs(studyContent); break;
      case 'mocktest': renderClass10MockTest(studyContent); break;
    }

    tabBtns.forEach(btn => {
      btn.removeEventListener('click', handleTabClick);
      btn.addEventListener('click', handleTabClick);
    });

    updateTabBadges();
  }

  function handleTabClick(e) {
    const btn = e.target.closest('.tab-btn') || e.target;
    const tabName = btn.dataset.tab;
    if (!tabName) return;
    saveLastTab(tabName);
    renderStudyTab(tabName);
  }

  function updateTabBadges() {
    const mcqCount = Object.keys(mcqAnswers).length;
    const fillCount = Object.keys(fillAnswers).length;
    const tfCount = Object.keys(tfAnswers).length;
    document.querySelectorAll('#unit-tabs .tab-btn').forEach(btn => {
      const badge = btn.querySelector('.tab-badge');
      if (!badge) return;
      const tab = btn.dataset.tab;
      if (tab === 'mcqs') badge.textContent = `${mcqCount}/${TAB_TOTALS.mcqs}`;
      else if (tab === 'fillblanks') badge.textContent = `${fillCount}/${TAB_TOTALS.fillblanks}`;
      else if (tab === 'truefalse') badge.textContent = `${tfCount}/${TAB_TOTALS.truefalse}`;
      else if (tab === 'quiz') badge.textContent = `${Object.keys(mcqAnswers).length}/${TAB_TOTALS.quiz}`;
      else if (isClass10Chapter() && tab === 'practice') { const sk = 'sb10_practice_' + currentUnitId; const saved = JSON.parse(localStorage.getItem(sk) || '{}'); badge.textContent = Object.keys(saved).length + '/' + (data.practice || []).length; }
      else if (tab === 'practice') badge.textContent = `${Object.keys(fillAnswers).length}/${TAB_TOTALS.practice}`;
    });
  }

  // ============ EXISTING RENDER FUNCTIONS (adapted to target container) ============
  function renderSummary(container) {
    container.innerHTML = `
      <h2>Summary</h2>
      <div class="section-card">
        <h3>Short Summary</h3>
        <p class="summary-text">${escapeHtml(data.summary?.short || 'Summary not available.')}</p>
      </div>
      <div class="section-card">
        <h3>Detailed Summary</h3>
        <p class="summary-text">${escapeHtml(data.summary?.detailed || 'Detailed summary not available.')}</p>
      </div>
    `;
  }

  function renderCharacters(container) {
    const characters = data.characters || [];
    container.innerHTML = `
      <h2>Characters</h2>
      <div class="characters-grid">
        ${characters.map(c => `
          <div class="character-card">
            <div class="name">${escapeHtml(c.name)}</div>
            <div class="desc">${escapeHtml(c.description)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderMCQs(container) {
    const mcqs = data.mcqs || [];
    const order = mcqOrder.length > 0 ? mcqOrder : mcqs.map((_, i) => i);
    container.innerHTML = `
      <h2>MCQ Quiz</h2>
      ${order.map((originalIndex, displayIndex) => {
        const item = mcqs[originalIndex];
        const userAnswer = mcqAnswers[originalIndex];
        return `
        <div class="quiz-item" id="mcq_${originalIndex}">
          <p class="question">${displayIndex + 1}. ${escapeHtml(item.q)}</p>
          <div class="quiz-options" data-index="${originalIndex}">
            ${item.options.map((opt, optIndex) => `
              <button type="button"
                class="mcq-option${userAnswer === optIndex ? (optIndex === item.correct ? ' correct' : ' wrong') : ''}"
                data-index="${optIndex}"
                ${userAnswer !== undefined ? 'disabled' : ''}
              >${escapeHtml(opt)}</button>
            `).join('')}
          </div>
          ${userAnswer !== undefined ? `
            <div class="feedback ${userAnswer === item.correct ? 'correct' : 'wrong'}">
              ${userAnswer === item.correct ? '✅ Correct!' : '❌ Wrong'}
              <br>Explanation: ${escapeHtml(item.explanation)}
            </div>
          ` : ''}
        </div>
        `;
      }).join('')}
      ${Object.keys(mcqAnswers).length > 0 ? `
        <div class="reset-section">
          <button type="button" id="reset-mcqs-btn" class="reset-btn">Reset My Answers</button>
        </div>
      ` : ''}
    `;

    container.querySelectorAll('.mcq-option:not(.answered)').forEach(btn => {
      btn.addEventListener('click', handleMCQClick);
    });

    const resetMCQsBtn = document.getElementById('reset-mcqs-btn');
    if (resetMCQsBtn) {
      resetMCQsBtn.addEventListener('click', resetMCQs);
    }
  }

  function handleMCQClick(e) {
    const btn = e.target;
    const optionIndex = parseInt(btn.dataset.index, 10);
    const container = btn.closest('.quiz-options');
    const questionIndex = parseInt(container.dataset.index, 10);
    const item = data.mcqs[questionIndex];
    const isCorrect = optionIndex === item.correct;

    container.querySelectorAll('.mcq-option').forEach(b => {
      b.classList.add('answered');
      b.disabled = true;
      const idx = parseInt(b.dataset.index, 10);
      if (idx === item.correct) b.classList.add('correct');
      if (idx === optionIndex && !isCorrect) b.classList.add('wrong');
    });

    mcqAnswers[questionIndex] = optionIndex;
    localStorage.setItem(lsKey('mcq', questionIndex), optionIndex);

    const feedback = document.createElement('div');
    feedback.className = `feedback ${isCorrect ? 'correct' : 'wrong'}`;
    feedback.innerHTML = `${isCorrect ? '✅ Correct!' : '❌ Wrong'}<br>Explanation: ${escapeHtml(item.explanation)}`;
    container.parentElement.appendChild(feedback);

    if (!isCorrect) {
      addMistake('MCQ', item.q, item.options[optionIndex], item.options[item.correct], item.explanation);
    }

    saveLastTab('mcqs');
    updateTabBadges();
    renderMCQs(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function renderFillBlanks(container) {
    const fillBlanks = data.fillInTheBlanks || [];
    const order = fillOrder.length > 0 ? fillOrder : fillBlanks.map((_, i) => i);
    container.innerHTML = `
      <h2>Fill in the Blanks</h2>
      ${order.map((originalIndex, displayIndex) => {
        const item = fillBlanks[originalIndex];
        const userAnswer = fillAnswers[originalIndex];
        const isAnswered = userAnswer !== undefined;
        const isCorrect = isAnswered && userAnswer.toUpperCase() === item.answer.toUpperCase();
        return `
        <div class="fill-item" id="fb_${originalIndex}">
          <p class="question">${displayIndex + 1}. ${escapeHtml(item.q)}</p>
          <input type="text"
            id="fb_input_${originalIndex}"
            placeholder="Type your answer..."
            value="${escapeHtml(userAnswer || '')}"
            class="${isAnswered ? (isCorrect ? 'correct-input' : 'wrong-input') : ''}"
            ${isCorrect ? 'readonly' : ''}
          >
          <div class="fill-actions">
            <button type="button" class="check-btn" data-index="${originalIndex}" ${isCorrect ? 'disabled' : ''}>Check</button>
          </div>
          ${isAnswered ? `
            <div class="fill-result ${isCorrect ? 'correct' : 'wrong'}">
              ${isCorrect ? '✅ Correct' : `❌ Wrong. Correct: ${escapeHtml(item.answer.toUpperCase())}`}
            </div>
          ` : '<div class="fill-result" id="fb_res_' + originalIndex + '"></div>'}
        </div>
        `;
      }).join('')}
      ${Object.keys(fillAnswers).length > 0 ? `
        <div class="reset-section">
          <button type="button" id="reset-fillblanks-btn" class="reset-btn">Reset My Answers</button>
        </div>
      ` : ''}
    `;

    container.querySelectorAll('.check-btn').forEach(btn => {
      btn.addEventListener('click', handleFillBlankCheck);
    });

    container.querySelectorAll('.fill-item input').forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const btn = input.parentElement.querySelector('.check-btn');
          if (btn && !btn.disabled) btn.click();
        }
      });
    });

    const resetFillBlanksBtn = document.getElementById('reset-fillblanks-btn');
    if (resetFillBlanksBtn) {
      resetFillBlanksBtn.addEventListener('click', resetFillBlanks);
    }
  }

  function handleFillBlankCheck(e) {
    const btn = e.target;
    const index = parseInt(btn.dataset.index, 10);
    const input = document.getElementById(`fb_input_${index}`);
    const result = document.getElementById(`fb_res_${index}`);
    const item = data.fillInTheBlanks[index];
    const userAnswer = input.value.trim().toUpperCase();
    const correctAnswer = item.answer.toUpperCase();

    if (!userAnswer) {
      result.className = 'fill-result warning';
      result.textContent = '⚠ Please enter an answer.';
      input.focus();
      return;
    }

    const isCorrect = userAnswer === correctAnswer;

    fillAnswers[index] = input.value.trim();
    localStorage.setItem(lsKey('fb', index), input.value.trim());

    input.classList.remove('correct-input', 'wrong-input');
    input.classList.add(isCorrect ? 'correct-input' : 'wrong-input');
    if (isCorrect) input.readOnly = true;

    btn.disabled = true;

    result.className = `fill-result ${isCorrect ? 'correct' : 'wrong'}`;
    result.textContent = isCorrect ? '✅ Correct' : `❌ Wrong. Correct: ${escapeHtml(correctAnswer)}`;

    if (!isCorrect) {
      addMistake('Fill in the Blanks', item.q, input.value.trim(), item.answer, `The correct answer is "${item.answer}".`);
    }

    saveLastTab('fillblanks');
    updateTabBadges();
    renderFillBlanks(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  const NUMBER_WORDS = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10' };
  function mathAnswerKey(val) {
    let v = (val || '').trim().toLowerCase().replace(/s$/, '');
    if (NUMBER_WORDS[v]) v = NUMBER_WORDS[v];
    return v;
  }

  // Math practice items: new chapters use `practice` ({question, answer}),
  // older chapters use `fillInTheBlanks` ({q, answer}). Normalize to {q, answer}.
  function mathPracticeItems() {
    const raw = data.practice && data.practice.length ? data.practice : data.fillInTheBlanks;
    return (raw || []).map(item => ({
      q: item.q !== undefined ? item.q : item.question,
      answer: item.answer || ''
    }));
  }

  // Math quiz items: new chapters use `quiz` ({question, options, answer as VALUE}),
  // older chapters use `mcqs` ({q, options, correct as OPTION INDEX}). Resolve the
  // correct index from the answer value when the item doesn't carry `correct`.
  function mathQuizItems() {
    const raw = (data.quiz && data.quiz.length) ? data.quiz : ((data.mcqs && data.mcqs.length) ? data.mcqs : []);
    return (raw || []).map(m => {
      if (!m) return { q: '', options: [], correct: -1, explanation: '' };
      const opts = Array.isArray(m.options) ? m.options : [];
      return {
        q: m.q !== undefined ? m.q : (m.question || ''),
        options: opts,
        correct: m.correct !== undefined ? m.correct : opts.indexOf(m.answer),
        explanation: m.explanation || ''
      };
    });
  }

  function handlePracticeCheck(e) {
    const btn = e.target;
    const index = parseInt(btn.dataset.index, 10);
    const input = document.getElementById(`practice_input_${index}`);
    const result = document.getElementById(`practice_res_${index}`);
    const items = mathPracticeItems();
    const item = items[index];
    const userAnswer = mathAnswerKey(input.value);
    const correctAnswer = mathAnswerKey(item.answer);

    if (!userAnswer) {
      result.className = 'practice-result warning';
      result.textContent = '⚠ Please type an answer first.';
      input.focus();
      return;
    }

    const isCorrect = userAnswer === correctAnswer;

    const ch = currentUnitId.replace('math-', '');
    const practiceKey = `sb_math_${ch}_practice_${index}`;
    localStorage.setItem(practiceKey, input.value.trim());
    fillAnswers[index] = input.value.trim();
    updateTabBadges();

    if (isCorrect) {
      input.classList.add('correct-input');
      input.readOnly = true;
      btn.disabled = true;
      result.className = 'practice-result correct';
      result.textContent = '✅ Correct!';
    } else {
      input.classList.add('wrong-input');
      input.readOnly = true;
      btn.disabled = true;
      result.className = 'practice-result wrong';
      result.textContent = `❌ Wrong. Correct answer: ${escapeHtml(item.answer)}`;
    }

    if (!isCorrect) {
      addMistake('Practice', item.q, input.value.trim(), item.answer, `The correct answer is "${item.answer}".`);
    }

    saveLastTab('practice');
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function renderTrueFalse(container) {
    const tf = data.trueFalse || [];
    const order = tfOrder.length > 0 ? tfOrder : tf.map((_, i) => i);
    // A button only ever shows feedback after the student has answered (or after a
    // reload restored that answer). A brand-new session starts with no answer, so
    // no green highlight is ever painted before the first click.
    const tfButtonClass = (originalIndex, value) => {
      const userAnswer = tfAnswers[originalIndex];
      if (userAnswer === undefined) return 'tf-btn';
      const userValue = userAnswer === 'true';
      let cls = 'tf-btn answered';
      if ((value === true) === tf[originalIndex].answer) cls += ' correct';
      if ((value === true) === userValue && tf[originalIndex].answer !== userValue) cls += ' wrong';
      return cls;
    };
    container.innerHTML = `
      <h2>True / False</h2>
      ${order.map((originalIndex, displayIndex) => {
        const item = tf[originalIndex];
        const answered = tfAnswers[originalIndex] !== undefined;
        return `
        <div class="tf-item" id="tf_${originalIndex}">
          <p class="tf-question">${displayIndex + 1}. ${escapeHtml(item.q)}</p>
          <div class="tf-buttons" data-index="${originalIndex}">
            <button type="button"
              class="${tfButtonClass(originalIndex, true)}"
              data-value="true"
              ${answered ? 'disabled' : ''}
            >True</button>
            <button type="button"
              class="${tfButtonClass(originalIndex, false)}"
              data-value="false"
              ${answered ? 'disabled' : ''}
            >False</button>
          </div>
        </div>
        `;
      }).join('')}
      ${Object.keys(tfAnswers).length > 0 ? `
        <div class="reset-section">
          <button type="button" id="reset-truefalse-btn" class="reset-btn">Reset My Answers</button>
        </div>
      ` : ''}
    `;

    container.querySelectorAll('.tf-btn:not(.answered)').forEach(btn => {
      btn.addEventListener('click', handleTFClick);
    });

    const resetTrueFalseBtn = document.getElementById('reset-truefalse-btn');
    if (resetTrueFalseBtn) {
      resetTrueFalseBtn.addEventListener('click', resetTrueFalse);
    }
  }

  function handleTFClick(e) {
    const btn = e.target;
    const value = btn.dataset.value === 'true';
    const container = btn.closest('.tf-buttons');
    const index = parseInt(container.dataset.index, 10);
    const item = data.trueFalse[index];
    const isCorrect = value === item.answer;

    container.querySelectorAll('.tf-btn').forEach(b => {
      b.classList.add('answered');
      b.disabled = true;
      const v = b.dataset.value === 'true';
      if (v === item.answer) b.classList.add('correct');
      if (v === value && !isCorrect) b.classList.add('wrong');
    });

    tfAnswers[index] = value ? 'true' : 'false';
    localStorage.setItem(lsKey('tf', index), value ? 'true' : 'false');

    if (!isCorrect) {
      addMistake('True/False', item.q, value ? 'True' : 'False', item.answer ? 'True' : 'False', `The statement is ${item.answer ? 'true' : 'false'}.`);
    }

    saveLastTab('truefalse');
    updateTabBadges();
    renderTrueFalse(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function renderImportantQuestions(container) {
    const items = data.importantQuestions || [];
    container.innerHTML = `
      <h2>Important Questions</h2>
      <div class="important-list">
        ${items.map(item => `
          <div class="important-item">
            <div class="q">${escapeHtml(item.q)}</div>
            <div class="a">${escapeHtml(item.a)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderWordMeanings(container) {
    const words = data.wordMeanings || [];
    container.innerHTML = `
      <h2>Word Meanings</h2>
      <div class="word-meanings">
        ${words.map(w => `
          <div class="word-card">
            <div class="word">${escapeHtml(w.word)}</div>
            <div class="meaning">${escapeHtml(w.meaning)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderQuickRevision(container) {
    const points = data.quickRevision || [];
    container.innerHTML = `
      <h2>Quick Revision</h2>
      <ul class="revision-list">
        ${points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
      </ul>
    `;
  }

  // ---- Maths renderers (Class 1, Ch 1: Finding the Furry Cat) ----
  // New chapters (Ch 4) use `learn` / `practice` / `quiz` / `revision`; older
  // chapters (Ch 1-3) use `summary` / `fillInTheBlanks` / `mcqs` / `quickRevision`.
  // Renderers below prefer the new keys and fall back to the legacy ones.
  function renderMathLearn(container) {
    const learn = data.learn || null;
    const vocabulary = learn ? (learn.vocabulary || []) : (data.vocabulary || []);
    const recap = learn ? (learn.recap || '') : (data.summary?.recap || '');
    const teaching = learn ? (learn.teaching || 'Summary not available.') : (data.summary?.short || 'Summary not available.');
    const understand = learn ? (learn.understand || 'Detailed summary not available.') : (data.summary?.detailed || 'Detailed summary not available.');
    container.innerHTML = `
      <h2>Learn</h2>
      <div class="section-card">
        <h3>What this chapter teaches</h3>
        <p class="summary-text">${escapeHtml(teaching)}</p>
      </div>
      <div class="section-card">
        <h3>Let's understand</h3>
        <p class="summary-text">${escapeHtml(understand)}</p>
      </div>
      <div class="section-card">
        <h3>Vocabulary</h3>
        <div class="word-meanings">
          ${vocabulary.map(w => `
            <div class="word-card">
              <div class="word">${escapeHtml(w.word)}</div>
              <div class="meaning">${escapeHtml(w.meaning)}</div>
            </div>
          `).join('')}
        </div>
      </div>
      ${recap ? `
        <div class="section-card">
          <h3>Recap</h3>
          <p class="summary-text">${escapeHtml(recap)}</p>
        </div>
      ` : ''}
    `;
  }

  function renderMathExamples(container) {
    const examples = data.examples || [];
    if (examples.length === 0) {
      container.innerHTML = `
        <h2>Examples</h2>
        <div class="empty-state">
          <p>📝 Content coming soon</p>
          <p>Step-by-step examples for this chapter are being prepared.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = `
      <h2>Examples</h2>
      ${examples.map((ex, i) => {
        let exampleContent = `
          <div class="example-card">
            <div class="example-title"><strong>Example ${i + 1}: ${escapeHtml(ex.title)}</strong></div>
        `;

        if (ex.filled !== undefined && ex.empty !== undefined) {
          // Render CSS ten-frame
          const cells = [];
          for (let j = 0; j < ex.filled + ex.empty && j < 20; j++) {
            if (j < ex.filled) {
              cells.push('<div class="cell filled"></div>');
            } else {
              cells.push('<div class="cell"></div>');
            }
          }
          exampleContent += `
            <div class="ten-frame">
              ${cells.join('')}
            </div>
          `;
        } else if (ex.tens !== undefined && ex.ones !== undefined) {
          // Render CSS place-value blocks
          let blocks = '<div class="place-value-blocks">';
          for (let t = 0; t < ex.tens; t++) blocks += '<div class="pv-tens-block"></div>';
          if (ex.tens > 0 && ex.ones > 0) blocks += '<div class="pv-divider"></div>';
          for (let o = 0; o < ex.ones; o++) blocks += '<div class="pv-ones-block"></div>';
          blocks += '</div>';
          exampleContent += blocks;
        } else if (ex.image) {
          // Render image (for Ch 1-3)
          exampleContent += `
            <img src="${escapeHtml(ex.image)}" alt="Example ${i + 1} illustration" class="example-image" loading="lazy" onerror="this.style.display='none'">
          `;
        }

        exampleContent += `
          ${ex.steps && ex.steps.length ? `
            <div class="example-steps-list">
              ${ex.steps.map(step => `<div class="example-step">${escapeHtml(step)}</div>`).join('')}
            </div>
          ` : '<p class="empty-note">Steps coming soon.</p>'}
          ${ex.answer ? `
            <div class="example-answer">
              <span class="answer-label">Answer:</span>
              <span class="answer-value">${escapeHtml(ex.answer)}</span>
            </div>
          ` : ''}
        </div>
        `;

        return exampleContent;
      }).join('')}
    `;
  }

  function renderMathVisual(container) {
    const visual = data.visual || [];
    if (visual.length === 0) {
      container.innerHTML = `
        <h2>Visual</h2>
        <div class="empty-state">
          <p>🖼️ Content coming soon</p>
          <p>Visual explanations for this chapter are being prepared.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = `
      <h2>Visual</h2>
      <div class="visual-grid">
        ${visual.map(v => {
          if (v.filled !== undefined && v.empty !== undefined) {
            // Render CSS ten-frame
            const cells = [];
            for (let i = 0; i < v.filled + v.empty && i < 20; i++) {
              if (i < v.filled) {
                cells.push('<div class="cell filled"></div>');
              } else {
                cells.push('<div class="cell"></div>');
              }
            }
            return `
              <div class="visual-card">
                <div class="ten-frame">
                  ${cells.join('')}
                </div>
                <p class="visual-text">${escapeHtml(v.text).replace(/\*([^*]+)\*/g, '<span class="visual-highlight">$1</span>')}</p>
              </div>
            `;
          } else if (v.tens !== undefined && v.ones !== undefined) {
            let blocks = '<div class="place-value-blocks">';
            for (let t = 0; t < v.tens; t++) blocks += '<div class="pv-tens-block"></div>';
            if (v.tens > 0 && v.ones > 0) blocks += '<div class="pv-divider"></div>';
            for (let o = 0; o < v.ones; o++) blocks += '<div class="pv-ones-block"></div>';
            blocks += '</div>';
            return `
              <div class="visual-card">
                ${blocks}
                <p class="visual-text">${escapeHtml(v.text || '').replace(/\*([^*]+)\*/g, '<span class="visual-highlight">$1</span>')}</p>
              </div>
            `;
          } else if (v.image) {
            return `
              <div class="visual-card">
                <img src="${escapeHtml(v.image)}" alt="" class="visual-image" loading="lazy" onerror="this.style.display='none'">
                <p class="visual-text">${escapeHtml(v.text || '').replace(/\*([^*]+)\*/g, '<span class="visual-highlight">$1</span>')}</p>
              </div>
            `;
          } else if (v.text) {
            // Render text-only flashcard (for Ch 6+ where numbers exceed 10)
            return `
              <div class="visual-card visual-card-flashcard">
                <div class="flashcard-text">${escapeHtml(v.text).replace(/\*([^*]+)\*/g, '<span class="visual-highlight">$1</span>')}</div>
              </div>
            `;
          } else {
            // Render image (for Ch 1-3)
            return `
              <div class="visual-card">
                <img src="${v.image}" alt="Visual Aid" class="visual-image" onerror="this.style.display='none'">
                <p class="visual-text">${escapeHtml(v.text).replace(/\*([^*]+)\*/g, '<span class="visual-highlight">$1</span>')}</p>
              </div>
            `;
          }
        }).join('')}
      </div>
    `;
  }

  function renderMathPractice(container) {
    const items = mathPracticeItems();
    if (items.length === 0) {
      container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
  <h2 style="margin:0;">Practice</h2>
  <button type="button" id="c10_reset_practice_btn" class="btn" style="font-size:13px; padding:6px 12px;">🔄 Reset My Answers</button>
</div>
        <div class="empty-state">
          <p>✏️ Content coming soon</p>
          <p>Practice questions for this chapter are being prepared.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
  <h2 style="margin:0;">Practice</h2>
  <button type="button" id="c10_reset_practice_btn" class="btn" style="font-size:13px; padding:6px 12px;">🔄 Reset My Answers</button>
</div>
      ${items.map((item, i) => {
        const ch = currentUnitId.replace('math-', '');
        const practiceKey = `sb_math_${ch}_practice_${i}`;
        const savedValue = localStorage.getItem(practiceKey) || '';
        const isAnswered = savedValue !== '';
        const isCorrect = isAnswered && (mathAnswerKey(savedValue) === mathAnswerKey(item.answer));

        return `
        <div class="fill-item" id="practice_${i}">
          <p class="question"><span class="q-num">${i + 1}.</span>${escapeHtml(item.q)}</p>
          <input type="text"
            id="practice_input_${i}"
            placeholder="Type your answer..."
            class="practice-input ${isAnswered ? (isCorrect ? 'correct-input' : 'wrong-input') : ''}"
            value="${escapeHtml(savedValue)}"
            ${isCorrect ? 'readonly' : ''}
          >
          <div class="fill-actions">
            <button type="button" class="check-btn" data-index="${i}" ${isCorrect ? 'disabled' : ''}>Check</button>
          </div>
          <div class="fill-result ${isAnswered ? (isCorrect ? 'correct' : 'wrong') : ''}" id="practice_res_${i}">
            ${isAnswered ? (isCorrect ? '✅ Correct!' : `❌ Wrong. Correct answer: ${escapeHtml(item.answer)}`) : ''}
          </div>
        </div>
        `;
      }).join('')}
      <div class="reset-section">
        <button type="button" id="reset-practice-btn" class="reset-btn">Reset My Answers</button>
      </div>
    `;

    container.querySelectorAll('.check-btn').forEach(btn => {
      btn.addEventListener('click', handlePracticeCheck);
    });

    container.querySelectorAll('.practice-input').forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const btn = input.parentElement.querySelector('.check-btn');
          if (btn && !btn.disabled) btn.click();
        }
      });
    });

    const resetPracticeBtn = document.getElementById('reset-practice-btn');
    if (resetPracticeBtn) {
      resetPracticeBtn.addEventListener('click', resetPractice);
    }
  }

  function resetPractice() {
    if (!confirm('Reset all Practice answers? This will also clear related mistakes.')) return;

    const ch = currentUnitId.replace('math-', '');
    const prefix = `sb_math_${ch}_practice_`;
    const legacyPrefix = 'sb_math_practice_' + currentUnitId + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith(prefix) || key.startsWith(legacyPrefix))) {
        localStorage.removeItem(key);
      }
    }

    const mistakeKeysToRemove = [];
    const unitTagValue = unitTag();
    const mistakePrefix = 'sb_mistake' + unitTagValue + '_';
    const mathMistakePrefix = `sb_math_${ch}_mistakes_`;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mistakePrefix) || key.startsWith(mathMistakePrefix)) {
        const mistake = JSON.parse(localStorage.getItem(key));
        if (mistake.type === 'Practice') {
          mistakeKeysToRemove.push(key);
        }
      }
    }
    mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));

    fillAnswers = {}; // Clear memory too
    mcqAnswers = {};
    tfAnswers = {};
    updateTabBadges();
    renderMathPractice(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function shuffleOptionsSeeded(opts, seedStr) {
    if (!Array.isArray(opts) || opts.length <= 1) return opts.map((t, i) => ({ t, i }));
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    const arr = opts.map((t, i) => ({ t, i }));
    for (let i = arr.length - 1; i > 0; i--) {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      const j = (h >>> 0) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function renderMathQuiz(container) {
    try {
      const items = (mathQuizItems && mathQuizItems()) || [];
      if (!items.length) {
        container.innerHTML = `
          <h2>Quiz</h2>
          <div class="section-card">
            <div class="empty-state">
              <p>📝 Content coming soon</p>
              <p>Quiz questions for this chapter are being prepared.</p>
            </div>
          </div>
        `;
        return;
      }
      container.innerHTML = `
        <h2>Quiz</h2>
        <div class="section-card">
          <h3>Multiple Choice</h3>
          ${items.map((item, i) => {
            try {
              const q = item.q || item.question || '';
              const opts = Array.isArray(item.options) ? item.options : [];
              if (opts.length === 0) return '';
              let correctIdx = typeof item.correct === 'number' ? item.correct : opts.indexOf(item.answer); if (typeof shuffleOptionsSeeded === 'function') { const _s = shuffleOptionsSeeded(opts, (item.q || item.question || '') + '::' + correctIdx); for (let _i = 0; _i < opts.length; _i++) opts[_i] = _s[_i].t; correctIdx = _s.findIndex(x => x.i === correctIdx); }
              const explanation = item.explanation || '';
              const userAnswer = mcqAnswers[i];
              const isAnswered = userAnswer !== undefined;
              return `
                <div class="quiz-item" id="math_mcq_${i}">
                  <p class="question">${i + 1}. ${escapeHtml(q)}</p>
                  <div class="quiz-options" data-index="${i}">
                    ${opts.map((opt, optIndex) => `
                      <button type="button"
                        class="mcq-option ${isAnswered ? (optIndex === correctIdx ? 'correct' : (userAnswer === optIndex ? 'wrong' : '')) : ''}"
                        data-index="${optIndex}"
                        ${isAnswered ? 'disabled' : ''}
                      >${escapeHtml(opt)}</button>
                    `).join('')}
                  </div>
                  ${isAnswered ? `
                    <div class="fill-result ${userAnswer === correctIdx ? 'correct' : 'wrong'}">
                      ${userAnswer === correctIdx ? '✅ Correct!' : '❌ Wrong. Correct answer: ' + escapeHtml(opts[correctIdx])}
                      <br>Explanation: ${escapeHtml(explanation)}
                    </div>
                  ` : `<div class="fill-result" id="math_mcq_fb_${i}"></div>`}
                </div>
              `;
            } catch (e) {
              console.error('renderMathQuiz item error:', e);
              return '';
            }
          }).join('')}
        </div>
        <div class="reset-section">
          <button type="button" id="reset-quiz-btn" class="reset-btn">Reset My Answers</button>
        </div>
      `;

      container.querySelectorAll('.mcq-option:not([disabled])').forEach(btn => {
        btn.addEventListener('click', handleMathMCQClick);
      });

      const resetQuizBtn = document.getElementById('reset-quiz-btn');
      if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', resetQuiz);
      }
    } catch (e) {
      console.error('renderMathQuiz error:', e);
      container.innerHTML = '<h2>Quiz</h2><div class="section-card"><p>Something went wrong — try again</p></div>';
    }
  }

  function handleMathMCQClick(e) {
    const btn = e.target;
    const optionIndex = parseInt(btn.dataset.index, 10);
    const container = btn.closest('.quiz-options');
    const questionIndex = parseInt(container.dataset.index, 10);
    const item = mathQuizItems()[questionIndex];

    // Find correct index with fallback to string matching
    let correctIdx = item.correct;
    if (correctIdx === -1 || correctIdx >= item.options.length) {
      correctIdx = item.options.findIndex(o => String(o).trim().toLowerCase() === String(item.answer).trim().toLowerCase());
    }
    const isCorrect = optionIndex === correctIdx;

    mcqAnswers[questionIndex] = optionIndex;
    const ch = currentUnitId.replace('math-', '');
    const mcqKey = `sb_math_${ch}_quiz_${questionIndex}`;
    localStorage.setItem(mcqKey, optionIndex);

    if (!isCorrect) {
      addMistake('Quiz', item.q, item.options[optionIndex], item.options[correctIdx], item.explanation);
    }

    saveLastTab('quiz');
    renderMathQuiz(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function handleMathTFClick(e) {
    const btn = e.target;
    const value = btn.dataset.value === 'true';
    const container = btn.closest('.tf-buttons');
    const index = parseInt(container.dataset.index, 10);
    const item = data.trueFalse[index];
    const isCorrect = value === item.answer;

    mcqAnswers[index] = value ? 'true' : 'false';
    const ch = currentUnitId.replace('math-', '');
    const tfKey = `sb_math_${ch}_quiz_${index}`;
    localStorage.setItem(tfKey, value ? 'true' : 'false');

    container.querySelectorAll('.tf-btn').forEach(b => {
      b.disabled = true;
      const v = b.dataset.value === 'true';
      if (v === item.answer) b.classList.add('correct');
      if (v === value && !isCorrect) b.classList.add('wrong');
    });

    const feedback = document.getElementById(`math_tf_fb_${index}`);
    feedback.innerHTML = `${isCorrect ? '✅ Correct!' : '❌ Wrong'}<br>The statement is ${item.answer ? 'true' : 'false'}.`;
    feedback.className = `fill-result ${isCorrect ? 'correct' : 'wrong'}`;

    if (!isCorrect) {
      addMistake('Quiz', item.q, value ? 'True' : 'False', item.answer ? 'True' : 'False', `The statement is ${item.answer ? 'true' : 'false'}.`);
    }

    saveLastTab('quiz');
    renderMathQuiz(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function resetQuiz() {
    if (!confirm('Reset all Quiz answers? This will also clear related mistakes.')) return;

    // Clear Math Quiz localStorage keys (both MCQ and True/False)
    const ch = currentUnitId.replace('math-', '');
    const quizPrefix = `sb_math_${ch}_quiz_`;
    const legacyQuizPrefix = 'sb_math_quiz_' + currentUnitId + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith(quizPrefix) || key.startsWith(legacyQuizPrefix))) {
        localStorage.removeItem(key);
      }
    }

    // Remove Quiz mistakes
    const mistakeKeysToRemove = [];
    const unitTagValue = unitTag();
    const mistakePrefix = 'sb_mistake' + unitTagValue + '_';
    const mathMistakePrefix = `sb_math_${ch}_mistakes_`;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mistakePrefix) || key.startsWith(mathMistakePrefix)) {
        const mistake = JSON.parse(localStorage.getItem(key));
        if (mistake.type === 'Quiz') {
          mistakeKeysToRemove.push(key);
        }
      }
    }
    mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));

    // Clear the global mcqAnswers object (used by the Math Quiz renderer)
    mcqAnswers = {};
    // Filter out Quiz mistakes from the global mistakes array
    mistakes = mistakes.filter(m => m.type !== 'Quiz');

    // Re-render the Math Quiz view to show questions without feedback
    renderMathQuiz(document.getElementById('study-content'));
    // Update tab badges to show 0/10
    updateTabBadges();
    // If on My Mistakes tab, re-render that too
    if (currentTab === 'mymistakes') {
      renderMyMistakes(document.getElementById('study-content'));
    }
  }

  function renderClass10StartFromZero(container) {
  const d = data.startFromZero || {};
  const intro = d.intro || '';
  const diagnostic = d.diagnostic || [];
  const refreshers = d.refreshers || [];
  container.innerHTML = `<h2>Start From Zero</h2>
    <div class="section-card" style="margin-bottom:12px;"><p>${escapeHtml(intro)}</p></div>
    <h3>Quick Diagnostic — try these 5 questions</h3>
    <div id="sfz-diag"></div>
    <h3 style="margin-top:16px;">Refreshers</h3>
    <div id="sfz-ref"></div>`;
  const diag = document.getElementById('sfz-diag');
  diagnostic.forEach((q, i) => {
    // Shuffle options so the correct answer is not always index 0
    const rawOpts = q.options || [];
    const origCorrect = q.correct;
    const pairs = rawOpts.map((o, oi) => ({ text: o, isCorrect: oi === origCorrect }));
    for (let s = pairs.length - 1; s > 0; s--) {
      const k = Math.floor(Math.random() * (s + 1));
      [pairs[s], pairs[k]] = [pairs[k], pairs[s]];
    }
    const qCorrect = pairs.findIndex(p => p.isCorrect);
    const card = document.createElement('div');
    card.className = 'quiz-item';
    card.innerHTML = `<p class="question">${i + 1}. ${escapeHtml(q.question)}</p>
      <div class="quiz-options" data-index="${i}">
        ${pairs.map((p, oi) => `<button type="button" class="mcq-option" data-index="${oi}">${escapeHtml(p.text)}</button>`).join('')}
      </div>
      <div class="fill-result" id="sfz_fb_${i}"></div>`;
    diag.appendChild(card);
    card.querySelectorAll('.mcq-option').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const oi = parseInt(e.target.dataset.index, 10);
        const ok = oi === qCorrect;
        card.querySelectorAll('.mcq-option').forEach(b => { b.disabled = true; if (parseInt(b.dataset.index, 10) === qCorrect) b.classList.add('correct'); });
        if (!ok) e.target.classList.add('wrong');
        const fb = document.getElementById('sfz_fb_' + i);
        if (fb) { fb.className = 'fill-result ' + (ok ? 'correct' : 'wrong'); fb.innerHTML = (ok ? '✅ Correct! ' : '❌ Wrong. ') + escapeHtml(q.explanation || ''); }
      });
    });
  });
  const ref = document.getElementById('sfz-ref');
  refreshers.forEach(r => {
    const card = document.createElement('div');
    card.className = 'section-card';
    card.style.marginBottom = '10px';
    card.innerHTML = `<h4>${escapeHtml(r.title || '')}</h4><p style="white-space:pre-line;">${escapeHtml(r.content || '')}</p>`;
    ref.appendChild(card);
  });
}
function renderClass10Understand(container) {
    const items = (data.understand || []);
    if (items.length === 0) {
      container.innerHTML = `
        <h2>Understand</h2>
        <div class="section-card">
          <p>Understand content for this chapter is being prepared.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = `
      <h2>Understand</h2>
      ${items.map(u => `
        <div class="section-card">
          <h3>${escapeHtml(u.title)}</h3>
          <p class="summary-text" style="white-space: pre-line;">${escapeHtml(u.content || u.text || '')}</p>
          ${u.svg ? u.svg : ''}
        </div>
      `).join('')}
    `;
  }

  function renderClass10Examples(container) {
    const examples = (data.examples || []);
    container.innerHTML = `
      <h2>Examples</h2>
      ${examples.map((ex, i) => `
        <div class="example-card">
          <div class="example-title"><strong>Example ${i + 1}: ${escapeHtml(ex.title)}</strong></div>
          ${ex.steps && ex.steps.length ? `
            <div class="example-steps-list">
              ${ex.steps.map(step => `<div class="example-step">${escapeHtml(step)}</div>`).join('')}
            </div>
          ` : ''}
          ${ex.svg ? ex.svg : ''}
          ${ex.answer ? `<div class="example-answer"><span class="answer-label">Answer:</span> <span class="answer-value">${escapeHtml(ex.answer)}</span></div>` : ''}
        </div>
      `).join('')}
    `;
  }

let class10PracticeAnswers = (() => { try { return JSON.parse(localStorage.getItem('sb10_practice_' + currentUnitId) || '{}'); } catch(e) { return {}; } 
  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const clean = src.split('?')[0];
      const existing = Array.from(document.scripts).find(s => s.src && s.src.endsWith(clean));
      if (existing) return resolve();
      const s = document.createElement('script');
      s.src = clean + '?v=' + Date.now();
      s.onload = () => resolve();
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  window.openBoardExamInPage = function(file, key) {
    const content = document.getElementById('content');
    if (!content) return;
    content.innerHTML = '<div class="section-card"><p>Loading board paper...</p></div>';
    loadScriptOnce(file).then(() => {
      const paper = window[key];
      if (!paper) { content.innerHTML = '<div class="section-card"><p>Paper data not found: ' + key + '</p></div>'; return; }
      const questions = [];
      (paper.sections || []).forEach((sec, si) => {
        (sec.questions || []).forEach((q, qi) => {
          questions.push(Object.assign({ uid: (si+1)+'_'+(qi+1), secIndex: si, secName: sec.name || ('Section ' + String.fromCharCode(65+si)) }, q));
        });
      });
      const totalMarks = questions.reduce((s, q) => s + (Number(q.marks) || 1), 0);
      const durationMin = Number(paper.durationMinutes) || 180;
      const stateKey = 'sb_board_v2_' + key;
      let state = {};
      try { state = JSON.parse(localStorage.getItem(stateKey) || '{}'); } catch {}
      if (state && state.answers) {
        Object.keys(state.answers).forEach(function(uid) {
          if (state.answers[uid]) delete state.answers[uid].revealed;
        });
      }
      let timeLeft = typeof state.timeLeft === 'number' ? state.timeLeft : durationMin * 60;
      let paused = !!state.paused;
      let activeSec = 0;

      function saveState() { try { localStorage.setItem(stateKey, JSON.stringify(state)); } catch {} }
      function esc(s) { const d = document.createElement('div'); d.textContent = String(s || ''); return d.innerHTML; }

      content.innerHTML =
        '<div class="board-shell" style="display:flex;gap:16px;align-items:flex-start;">' +
          '<aside class="board-sidebar" id="ip-sidebar" style="width:230px;flex:0 0 230px;position:sticky;top:12px;background:var(--card-bg,#141b17);border:1px solid #2b3a31;border-radius:12px;padding:12px;">' +
            '<div class="bx-sb-title">Progress</div>' +
            '<div class="bx-progress-bar"><div class="bx-progress-fill" id="ip-fill"></div></div>' +
            '<div id="ip-prog-text" style="font-size:0.82rem;color:#a8b8ae;">0 answered</div>' +
            '<div class="bx-sb-title">Sections</div><div id="ip-sections"></div>' +
            '<div class="bx-sb-title">Questions</div><div class="bx-qgrid" id="ip-qgrid"></div>' +
          '</aside>' +
          '<div style="flex:1;min-width:0;">' +
            '<div class="board-header">' +
              '<div><h1 class="board-title">' + esc(paper.title || key) + '</h1>' +
              '<div class="board-meta">Total Marks: ' + totalMarks + ' • Time: ' + durationMin + ' min • Sections: ' + (paper.sections || []).length + '</div></div>' +
              '<div style="display:flex;gap:8px;align-items:center;">' +
                '<div class="board-timer" id="ip-timer">03:00:00</div>' +
                '<button type="button" class="board-btn secondary" id="ip-pause">Pause</button>' +
                '<button type="button" class="board-btn secondary" id="ip-exit">Back to Dashboard</button>' +
              '</div>' +
            '</div>' +
            '<div class="board-sec-tabs" id="ip-tabs"></div>' +
            '<div id="ip-questions"></div>' +
            '<div class="board-actions">' +
              '<div id="ip-bottom-prog" class="board-meta">0 answered</div>' +
              '<div style="display:flex;gap:8px;">' +
                '<button type="button" class="board-btn secondary" id="ip-reset">Reset</button>' +
                '<button type="button" class="board-btn" id="ip-submit">Submit Board Paper</button>' +
              '</div>' +
            '</div>' +
            '<div id="ip-result" class="board-result" style="display:none;"></div>' +
          '</div>' +
        '</div>';

      document.getElementById('ip-exit').onclick = () => { switchLevel('class', 'class10'); };

      const tabs = (paper.sections || []).map((sec, i) => ({
        index: i, label: sec.name || ('Section ' + String.fromCharCode(65+i)),
        shortLabel: 'Sec ' + String.fromCharCode(65+i),
        marks: (sec.questions || []).reduce((s, q) => s + (Number(q.marks) || 1), 0)
      }));
      const tabsEl = document.getElementById('ip-tabs');
      tabsEl.innerHTML = tabs.map(t => '<button type="button" class="board-sec-tab" data-sec="' + t.index + '">' + esc(t.label) + ' (' + t.marks + 'M)</button>').join('');

      function renderSidebar() {
        const attempted = questions.filter(q => { const a = (state.answers || {})[q.uid]; return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length)); }).length;
        document.getElementById('ip-prog-text').textContent = attempted + ' / ' + questions.length + ' attempted';
        document.getElementById('ip-bottom-prog').textContent = attempted + ' / ' + questions.length + ' attempted';
        document.getElementById('ip-fill').style.width = questions.length ? (attempted / questions.length * 100) + '%' : '0%';
        document.getElementById('ip-sections').innerHTML = tabs.map(t => {
          const qs = questions.filter(q => q.secIndex === t.index);
          const done = qs.filter(q => { const a = (state.answers || {})[q.uid]; return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length)); }).length;
          return '<button type="button" class="bx-sb-sec' + (t.index === activeSec ? ' active' : '') + '" data-sec="' + t.index + '" style="width:100%;display:flex;justify-content:space-between;margin-bottom:6px;"><span>' + t.shortLabel + ' (' + done + '/' + qs.length + ')</span><span>' + t.marks + 'M</span></button>';
        }).join('');
        document.querySelectorAll('#ip-sections .bx-sb-sec').forEach(b => b.onclick = () => { activeSec = Number(b.dataset.sec); renderQuestions(); });
        document.getElementById('ip-qgrid').innerHTML = questions.filter(q => q.secIndex === activeSec).map(q => {
          const a = (state.answers || {})[q.uid] || {};
          const done = (a.selected !== undefined) || (typeof a.selfMarks === 'number') || (a.text && a.text.trim().length);
          return '<button type="button" class="bx-qbtn' + (done ? ' done' : '') + '" data-uid="' + q.uid + '">' + q.uid.replace('_', '.') + '</button>';
        }).join('');
        document.querySelectorAll('#ip-qgrid .bx-qbtn').forEach(b => b.onclick = () => {
          const card = document.querySelector('.board-qcard[data-uid="' + b.dataset.uid + '"]');
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }

      function renderQuestions() {
        const qEl = document.getElementById('ip-questions');
        qEl.innerHTML = '';
        questions.filter(q => q.secIndex === activeSec).forEach(q => {
          const qState = (state.answers || {})[q.uid] || {};
          const isMCQ = Array.isArray(q.options) && q.options.length;
          const card = document.createElement('div');
          card.className = 'board-qcard';
          card.dataset.uid = q.uid;
          let html = '<div class="board-qhead"><span class="board-qnum">Q ' + q.uid.replace('_', '.') + '</span><span class="board-marks">' + (q.marks || 1) + ' Marks</span></div><div class="board-qtext">' + esc(q.question || '') + '</div>';
          if (isMCQ) {
            const correctIdx = Number(q.answer);
            html += '<div class="board-opts">' + q.options.map((o, oi) => {
              let cls = 'board-opt';
              if (qState.selected !== undefined) { if (oi === correctIdx) cls += ' correct'; else if (oi === qState.selected) cls += ' wrong'; }
              return '<button type="button" class="' + cls + '" data-oi="' + oi + '"' + (qState.selected !== undefined ? ' disabled' : '') + '>' + String.fromCharCode(65+oi) + '. ' + esc(o) + '</button>';
            }).join('') + '</div>';
          } else {
            html += '<div class="board-subj"><textarea placeholder="Write your answer here...">' + esc(qState.text || '') + '</textarea>' +
              '<div style="margin-top:8px;"><button type="button" class="board-btn secondary ip-reveal">Show Model Answer & Rubric</button></div>' +
              '<div class="board-rubric-box" style="display:none;"></div><div class="board-selfeval" style="display:none;"><span style="color:#a8b8ae;font-size:0.88rem;">Self-evaluate marks:</span></div></div>';
          }
          card.innerHTML = html;
          qEl.appendChild(card);

          if (isMCQ) {
            card.querySelectorAll('.board-opt').forEach(btn => btn.onclick = () => {
              if (qState.selected !== undefined) return;
              const oi = Number(btn.dataset.oi);
              card.querySelectorAll('.board-opt').forEach(b => { b.disabled = true; const bi = Number(b.dataset.oi); if (bi === Number(q.answer)) b.classList.add('correct'); else if (bi === oi) b.classList.add('wrong'); });
              state.answers = state.answers || {};
              state.answers[q.uid] = { selected: oi, earned: oi === Number(q.answer) ? (Number(q.marks) || 1) : 0 };
              saveState(); renderSidebar();
            });
          } else {
            const ta = card.querySelector('textarea');
            const revBtn = card.querySelector('.ip-reveal');
            const rBox = card.querySelector('.board-rubric-box');
            const se = card.querySelector('.board-selfeval');
            rBox.style.display = 'none';
            se.style.display = 'none';
            const rubricHtml = (q.modelAnswer ? '✅ Model Answer:\n' + q.modelAnswer : '') + (q.rubric ? '\n\n📋 Rubric:\n' + (Array.isArray(q.rubric) ? q.rubric.join('\n') : q.rubric) : '');
            ta.addEventListener('input', () => { state.answers = state.answers || {}; state.answers[q.uid] = state.answers[q.uid] || {}; state.answers[q.uid].text = ta.value; saveState(); renderSidebar(); });
            revBtn.onclick = () => { rBox.style.display = 'block'; rBox.textContent = rubricHtml; se.style.display = 'flex'; state.answers[q.uid] = Object.assign(state.answers[q.uid] || {}, { revealed: true }); saveState(); };
            const maxM = Number(q.marks) || 1;
            for (let m = 0; m <= maxM; m++) {
              const b = document.createElement('button'); b.type = 'button'; b.textContent = m + '/' + maxM;
              b.onclick = () => { se.querySelectorAll('button').forEach(x => x.classList.remove('chosen')); b.classList.add('chosen'); state.answers[q.uid] = Object.assign(state.answers[q.uid] || {}, { selfMarks: m, earned: m }); saveState(); renderSidebar(); };
              se.appendChild(b);
            }
          }
        });
        tabsEl.querySelectorAll('.board-sec-tab').forEach(tb => { tb.classList.toggle('active', Number(tb.dataset.sec) === activeSec); tb.onclick = () => { activeSec = Number(tb.dataset.sec); renderQuestions(); }; });
        renderSidebar();
      }

      function fmt(t) { const h = Math.floor(t/3600), m = Math.floor((t%3600)/60), s = t%60; return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'); }
      function updateTimer() { const el = document.getElementById('ip-timer'); el.textContent = fmt(Math.max(0, timeLeft)); el.classList.toggle('warn', timeLeft <= 900 && timeLeft > 300); el.classList.toggle('danger', timeLeft <= 300); }
      document.getElementById('ip-pause').onclick = () => { paused = !paused; document.getElementById('ip-pause').textContent = paused ? 'Resume' : 'Pause'; state.paused = paused; saveState(); };
      if (paused) document.getElementById('ip-pause').textContent = 'Resume';
      updateTimer();
      const timerId = setInterval(() => { if (paused) return; if (timeLeft > 0) { timeLeft--; state.timeLeft = timeLeft; if (timeLeft % 10 === 0) saveState(); updateTimer(); } }, 1000);

      document.getElementById('ip-reset').onclick = () => { if (confirm('Reset this board paper?')) { localStorage.removeItem(stateKey); openBoardExamInPage(file, key); } };
      document.getElementById('ip-submit').onclick = () => {
        if (!confirm('Submit board paper now?')) return;
        clearInterval(timerId);
        const resEl = document.getElementById('ip-result');
        let totalEarned = 0;
        const secStats = tabs.map((t, si) => {
          const qs = questions.filter(q => q.secIndex === si);
          let earned = 0; const max = qs.reduce((s, q) => s + (Number(q.marks) || 1), 0);
          qs.forEach(q => { const a = (state.answers || {})[q.uid] || {}; if (Array.isArray(q.options) && q.options.length) { if (a.selected !== undefined && a.selected === Number(q.answer)) earned += Number(q.marks) || 1; } else if (typeof a.selfMarks === 'number') earned += a.selfMarks; });
          totalEarned += earned; return { name: t.label, earned, max };
        });
        const pct = totalMarks ? ((totalEarned / totalMarks) * 100).toFixed(1) : '0.0';
        resEl.style.display = 'block';
        resEl.innerHTML = '<h2 style="margin:0 0 6px;color:#4fd37a;">Board Paper Result</h2><div class="board-score-big">' + totalEarned + ' / ' + totalMarks + ' <span style="font-size:1rem;color:#a8b8ae;">(' + pct + '%)</span></div>' +
          '<table class="board-table"><thead><tr><th>Section</th><th>Marks</th><th>Max</th></tr></thead><tbody>' + secStats.map(s => '<tr><td>' + esc(s.name) + '</td><td>' + s.earned + '</td><td>' + s.max + '</td></tr>').join('') + '</tbody></table>' +
          '<button type="button" class="board-btn" id="ip-save-report" style="margin-top:12px;">Save to Board Report Card</button>';
        resEl.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('ip-save-report').onclick = () => { let sc = {}; try { sc = JSON.parse(localStorage.getItem('sb_board_scores') || '{}'); } catch {} sc[key] = { title: paper.title || key, earned: totalEarned, max: totalMarks, pct: Number(pct), date: new Date().toISOString() }; try { localStorage.setItem('sb_board_scores', JSON.stringify(sc)); } catch {} alert('Saved! ' + totalEarned + '/' + totalMarks); };
      };

      renderQuestions();
    }).catch(err => { content.innerHTML = '<div class="section-card"><p>Error: ' + err.message + '</p></div>'; });
  };

  window.openFullMockInPage = function(file, key) {
    const content = document.getElementById('content');
    if (!content) return;
    content.innerHTML = '<div class="section-card"><p>Loading mock test...</p></div>';
    loadScriptOnce(file).then(() => {
      const paper = window[key];
      if (!paper) { content.innerHTML = '<div class="section-card"><p>Mock data not found: ' + key + '</p></div>'; return; }
      content.innerHTML = '<div class="section-card" style="padding:20px;">' +
        '<button type="button" class="board-btn secondary" id="ip-fm-back" style="margin-bottom:12px;">Back to Dashboard</button>' +
        '<h2>' + (paper.title || key) + '</h2>' +
        '<p><em>' + (paper.disclaimer || '') + '</em></p>' +
        '<p><strong>Total Marks:</strong> ' + (paper.totalMarks || 80) + ' | <strong>Time:</strong> ' + (paper.durationMinutes || 180) + ' minutes</p>' +
        '<button type="button" class="board-btn" id="ip-fm-start">Start Paper</button>' +
        '<div id="ip-fm-timer" style="font-weight:bold;margin:10px 0;"></div><div id="ip-fm-body"></div></div>';
      document.getElementById('ip-fm-back').onclick = () => switchLevel('class', 'class10');
      const startBtn = document.getElementById('ip-fm-start');
      const timerEl = document.getElementById('ip-fm-timer');
      const bodyEl = document.getElementById('ip-fm-body');
      let timeLeft = (paper.durationMinutes || 180) * 60;
      let timerId = null;
      startBtn.onclick = () => {
        startBtn.style.display = 'none';
        timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
        timerId = setInterval(() => { timeLeft--; timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0'); if (timeLeft <= 0) clearInterval(timerId); }, 1000);
        let html = '';
        (paper.sections || []).forEach(sec => {
          html += '<div class="section-card" style="margin-bottom:20px;"><h3>' + sec.name + '</h3>';
          (sec.questions || []).forEach((q, i) => {
            html += '<div class="quiz-item" style="margin-bottom:14px;"><p class="question"><strong>' + (i+1) + '.</strong> ' + (q.question || '') + ' <em>(' + (q.marks || 1) + ' mark)</em></p>';
            if (Array.isArray(q.options) && q.options.length) {
              html += '<div class="quiz-options">' + q.options.map((o, oi) => '<button type="button" class="mcq-option" data-oi="' + oi + '">' + o + '</button>').join('') + '</div><div class="fill-result"></div>';
            } else {
              html += '<div style="margin-top:6px;"><button type="button" class="board-btn secondary ip-fm-showans">Show Model Answer</button><div class="fill-result" style="white-space:pre-line;margin-top:6px;"></div></div>';
            }
            html += '</div>';
          });
          html += '</div>';
        });
        html += '<button type="button" class="board-btn" id="ip-fm-submit">Submit Mock</button>';
        bodyEl.innerHTML = html;
        bodyEl.querySelectorAll('.mcq-option').forEach(b => b.onclick = () => { const item = b.closest('.quiz-item'); item.querySelectorAll('.mcq-option').forEach(x => x.classList.remove('selected')); b.classList.add('selected'); });
        bodyEl.querySelectorAll('.ip-fm-showans').forEach(b => b.onclick = () => { const item = b.closest('.quiz-item'); const qIndex = Array.from(bodyEl.querySelectorAll('.quiz-item')).indexOf(item); const fb = item.querySelector('.fill-result'); const sec = paper.sections[0]; fb.textContent = (sec.questions[qIndex] && sec.questions[qIndex].answer) || 'No model answer.'; });
        document.getElementById('ip-fm-submit').onclick = () => { if (timerId) clearInterval(timerId); let score = 0; bodyEl.querySelectorAll('.quiz-item').forEach((item, idx) => { const sec = paper.sections[0]; const q = sec.questions[idx]; const sel = item.querySelector('.mcq-option.selected'); const fb = item.querySelector('.fill-result'); if (sel && q) { const oi = Number(sel.dataset.oi); if (oi === Number(q.correct)) { score += (q.marks || 1); fb.className = 'fill-result correct'; fb.textContent = '✅ Correct! ' + (q.explanation || ''); } else { fb.className = 'fill-result wrong'; fb.textContent = '❌ Wrong. ' + (q.explanation || ''); } } }); timerEl.textContent = 'Auto-scored MCQ marks: ' + score; };
      };
    }).catch(err => { content.innerHTML = '<div class="section-card"><p>Error: ' + err.message + '</p></div>'; });
  };

  if (typeof window !== 'undefined') {
    window.openBoardExamInPage = window.openBoardExamInPage;
    window.openFullMockInPage = window.openFullMockInPage;
  }
})();
function updateClass10PyqBadge() {
  const unitConfig = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
  const pyqKey = 'sb10_pyq_' + currentUnitId;
  const qSaved = JSON.parse(localStorage.getItem(pyqKey) || '{}');
  const qDone = Object.keys(qSaved).filter(k => k.startsWith('mcq_') || k.startsWith('ar_')).length;
  const pyqData = window[unitConfig.dataRef + 'Exam'] || {};
  const qTotal = ((pyqData.mcqs || []).length) + ((pyqData.assertionReason || []).length);
  document.querySelectorAll('.tab-btn').forEach(tb => {
    if ((tb.textContent || '').includes('PYQ')) {
      let b = tb.querySelector('.tab-badge, .badge, span');
      if (!b) {
        b = document.createElement('span');
        b.className = 'tab-badge';
        tb.appendChild(b);
      }
      b.textContent = qDone + '/' + qTotal;
    }
  });
}

function renderClass10Practice(container) {
  const items = (data.practice || []);
  const storeKey = 'sb10_practice_' + currentUnitId;
  const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
  class10PracticeAnswers = saved;
  function updateClass10PracticeBadge() {
    const total = items.length;
    const done = Object.keys(JSON.parse(localStorage.getItem(storeKey) || '{}')).length;
    const badge = document.querySelector('.tab-btn.active .tab-badge, .tab-btn.active .badge, #practice-badge');
    if (badge) badge.textContent = done + '/' + total;
    // also try any span containing current ratio
    document.querySelectorAll('.tab-btn').forEach(tb => {
      if (tb.textContent.includes('Practice')) {
        const b = tb.querySelector('span, .badge, .tab-badge');
        if (b) b.textContent = done + '/' + total;
      }
    });
  }
  updateClass10PracticeBadge();

  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
  <h2 style="margin:0;">Practice</h2>
  <button type="button" id="c10_reset_practice_btn" class="btn" style="font-size:13px; padding:6px 12px;">🔄 Reset My Answers</button>
</div>
    ${items.map((q, i) => `
      <div class="quiz-item" id="c10p_${i}">
        <p class="question">${i + 1}. ${q.question}</p>
        <div class="quiz-options" data-index="${i}">
          ${(q.options || []).map((opt, oi) => `<button type="button" class="mcq-option" data-index="${oi}">${escapeHtml(opt)}</button>`).join('')}
        </div>
        <div class="hint-ladder" id="c10p_hint_${i}" style="margin-top:8px;">${(q.hints||[]).map((h,hi)=>`<button type="button" class="btn hint-btn" data-idx="${i}" data-level="${hi}" style="margin-right:6px;padding:4px 10px;font-size:12px;">Hint ${hi+1}</button>`).join("")}<div class="hint-box" id="c10p_hint_box_${i}" style="margin-top:8px;padding:8px 10px;background:var(--card-bg);border-left:3px solid var(--accent);border-radius:6px;font-size:0.9rem;display:none;"></div></div><div class="fill-result" id="c10p_fb_${i}"></div>
      </div>
    `).join('')}
  `;

  // Restore saved answers
  items.forEach((q, i) => {
    const ans = saved[i];
    if (ans === undefined) return;
    const optsContainer = container.querySelector(`.quiz-options[data-index="${i}"]`);
    const fb = document.getElementById(`c10p_fb_${i}`);
    if (!optsContainer || !fb) return;
    const isCorrect = ans === q.answer;
    optsContainer.querySelectorAll('.mcq-option').forEach(b => {
      const oi = parseInt(b.dataset.index, 10);
      if (oi === ans) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && oi === q.answer) b.classList.add('correct');
      b.disabled = true;
    });
    if (isCorrect) {
      fb.className = 'fill-result correct';
      fb.textContent = '✅ Correct!';
    } else {
      const diag = (q.diagnosis && q.diagnosis[ans]) || '';
      fb.className = 'fill-result wrong';
      fb.innerHTML = '❌ Wrong' + (diag ? '<br>' + escapeHtml(diag) : '') + (q.improveHint ? '<br><em>' + escapeHtml(q.improveHint) + '</em>' : '');
    }
  });

  const resetBtn = document.getElementById('c10_reset_practice_btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Clear your saved answers for this chapter and retake?')) {
        localStorage.removeItem(storeKey);
        class10PracticeAnswers = {};
        renderClass10Practice(container);
        if (typeof updateClass10PracticeBadge === 'function') updateClass10PracticeBadge();
      }
    });
  }

  container.querySelectorAll('.hint-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const idx = parseInt(e.target.dataset.idx, 10);
    const level = parseInt(e.target.dataset.level, 10);
    const q = items[idx];
    if (!q || !q.hints || !q.hints[level]) return;
    const box = document.getElementById('c10p_hint_box_' + idx);
    if (!box) return;
    box.style.display = 'block';
    box.innerHTML = (box.dataset.shown ? box.innerHTML + '<br>' : '') + '<strong>Hint ' + (level + 1) + ':</strong> ' + escapeHtml(q.hints[level]);
    box.dataset.shown = '1';
    e.target.disabled = true;
  });
});
container.querySelectorAll('.mcq-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const btnEl = e.target;
      const optIndex = parseInt(btnEl.dataset.index, 10);
      const optsContainer = btnEl.closest('.quiz-options');
      const qIndex = parseInt(optsContainer.dataset.index, 10);
      const item = items[qIndex];
      const isCorrect = optIndex === item.answer;
      const fb = document.getElementById(`c10p_fb_${qIndex}`);
      if (isCorrect) {
        fb.className = 'fill-result correct';
        fb.textContent = '✅ Correct!';
      } else {
        const diag = (item.diagnosis && item.diagnosis[optIndex]) || '';
        fb.className = 'fill-result wrong';
        fb.innerHTML = '❌ Wrong' + (diag ? '<br>' + escapeHtml(diag) : '') + (item.improveHint ? '<br><em>' + escapeHtml(item.improveHint) + '</em>' : '');
      }
      optsContainer.querySelectorAll('.mcq-option').forEach(b => { const oi = parseInt(b.dataset.index, 10); b.disabled = true; if (oi === optIndex) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && oi === item.answer) b.classList.add('correct'); });
      btnEl.classList.add(isCorrect ? 'correct' : 'wrong');

      // Save to localStorage
      class10PracticeAnswers[qIndex] = optIndex;
      localStorage.setItem(storeKey, JSON.stringify(class10PracticeAnswers));
      updateClass10PracticeBadge();
      // --- REAL-TIME MY MISTAKES ---
      if (!isCorrect) {
        const mistakeObj = {
          type: 'Practice',
          question: item.question,
          options: item.options || [],
          yourAnswer: optIndex,
          correctAnswer: item.answer,
          diagnosis: (item.diagnosis && item.diagnosis[optIndex]) || '',
          improveHint: item.improveHint || '',
          mistakeType: item.mistakeType || '',
          unitId: currentUnitId,
          timestamp: Date.now()
        };
        const mKey = 'sb10_mistakes_' + currentUnitId;
        let existing = [];
        try { existing = JSON.parse(localStorage.getItem(mKey) || '[]'); } catch(e) {}
        const foundIdx = existing.findIndex(x => x.question === mistakeObj.question);
        if (foundIdx >= 0) existing[foundIdx] = mistakeObj; else existing.unshift(mistakeObj);
        localStorage.setItem(mKey, JSON.stringify(existing));
        mistakes = mistakes.filter(m => m.question !== mistakeObj.question);
        mistakes.unshift(mistakeObj);
        if (currentTab === 'mymistakes') {
          renderMyMistakes(document.getElementById('study-content'));
        }
      }
    });
  });
}
  function renderClass10Revision(container) {
    const points = data.revision || [];
    container.innerHTML = `
      <h2>Revision</h2>
      <ul class="revision-list">
        ${points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
      </ul>
    `;
  }

  function renderClass10Pyqs(container) {
    const unitConfig = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    const pyq = window[unitConfig.dataRef + 'Exam'] || {};
    const exam2 = window[unitConfig.dataRef + 'Exam2'] || {};
    const exam3 = window[unitConfig.dataRef + 'Exam3'] || {};
    const exam4 = window[unitConfig.dataRef + 'Exam4'] || {};
    const pyqStoreKey = 'sb10_pyq_' + currentUnitId;
    const pyqSaved = JSON.parse(localStorage.getItem(pyqStoreKey) || '{}');
    window._c10PyqSaved = pyqSaved;

    const allMcqsRaw = (pyq.mcqs || []).concat(exam2.mcqs || []);
    const allArRaw = (pyq.assertionReason || []).concat(exam3.assertionReason || []);
    const _shuffleExam = (arr, seedPrefix) => arr.map((m, idx) => {
      const rawOpts = Array.isArray(m.options) ? m.options : [];
      const origCorrect = typeof m.correct === 'number' ? m.correct : rawOpts.indexOf(m.answer);
      if (typeof shuffleOptionsSeeded !== 'function' || rawOpts.length <= 1) return Object.assign({}, m, { correct: origCorrect, options: rawOpts.slice() });
      const seed = (seedPrefix + '::' + idx + '::' + (m.question || m.assertion || ''));
      const sh = shuffleOptionsSeeded(rawOpts, seed);
      return Object.assign({}, m, { options: sh.map(x => x.t), correct: sh.findIndex(x => x.i === origCorrect) });
    });
    const allMcqs = _shuffleExam(allMcqsRaw, 'mcq');
    const allAr = _shuffleExam(allArRaw, 'ar');
    const allShort = (pyq.shortAnswers || []).concat(exam4.shortAnswers || []);
    const allLong = (pyq.longAnswers || []).concat(exam4.longAnswers || []);
    const answeredCount = Object.keys(pyqSaved).filter(k => k.startsWith('mcq_') || k.startsWith('ar_')).length;

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h2 style="margin:0;">Exam-Style Questions (Board Pattern) <span class="badge">${answeredCount} / ${allMcqs.length + allAr.length}</span></h2>
        <button type="button" id="c10_reset_pyq_btn" class="btn" style="font-size:13px; padding:6px 12px;">🔄 Reset My Answers</button>
      </div>
      ${pyq.disclaimer ? `<div class="section-card"><p><em>${escapeHtml(pyq.disclaimer)}</em></p></div>` : ''}
      <div class="section-card">
        <h3>Multiple Choice Questions</h3>
        ${allMcqs.map((m, i) => `
          <div class="quiz-item" id="pyq_mcq_${i}">
            <p class="question">${i + 1}. ${escapeHtml(m.question)}</p>
            <div class="quiz-options" data-index="${i}">
              ${(m.options || []).map((opt, oi) => `<button type="button" class="mcq-option" data-index="${oi}">${escapeHtml(opt)}</button>`).join('')}
            </div>
            <div class="fill-result" id="pyq_mcq_res_${i}"></div>
          </div>
        `).join('')}
      </div>
      <div class="section-card">
        <h3>Assertion & Reason</h3>
        ${allAr.map((ar, i) => `
          <div class="quiz-item" style="margin-bottom: 20px;">
            <p class="question"><strong>${i + 1}. Assertion (A):</strong> ${escapeHtml(ar.assertion)}</p>
            <p class="question"><strong>Reason (R):</strong> ${escapeHtml(ar.reason)}</p>
            <div class="quiz-options" data-ar-index="${i}">
              ${(ar.options || []).map((opt, oi) => `<button type="button" class="mcq-option ar-option" data-index="${oi}">${escapeHtml(opt)}</button>`).join('')}
            </div>
            <div class="fill-result" id="pyq_ar_res_${i}"></div>
          </div>
        `).join('')}
      </div>
      <div class="section-card">
        <h3>Short Answer Questions</h3>
        ${allShort.map((sa, i) => `
          <div class="important-item" style="margin-bottom: 16px;">
            <div class="q">${i + 1}. ${escapeHtml(sa.question)}</div>
            <div class="a" style="margin-top: 8px; font-weight: normal; background: var(--bg-color); padding: 10px; border-radius: 6px;"><strong>Answer:</strong> ${escapeHtml(sa.answer)}</div>
          </div>
        `).join('')}
      </div>
<div class="section-card">
  <h3>Long Answer Questions (5 Marks)</h3>
  ${allLong.map((la, i) => `
    <div class="important-item" style="margin-bottom: 16px;">
      <div class="q">${i + 1}. ${escapeHtml(la.question)}</div>
      <div class="a" style="margin-top: 8px; font-weight: normal; background: var(--bg-color); padding: 10px; border-radius: 6px;"><strong>Answer:</strong> <span style="white-space:pre-line">${escapeHtml(la.answer)}</span></div>
      ${la.markingPoints ? `<ul style="margin-top:6px;">${la.markingPoints.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>` : ''}
    </div>
  `).join('')}
</div>
    `;

    const resetPyqBtn = document.getElementById('c10_reset_pyq_btn');
  if (resetPyqBtn) {
    resetPyqBtn.addEventListener('click', () => {
      if (confirm('Clear your saved PYQ answers for this chapter and retake?')) {
        localStorage.removeItem(pyqStoreKey);
        window._c10PyqSaved = {};
        renderClass10Pyqs(container);
        if (typeof updateClass10PracticeBadge === 'function') updateClass10PracticeBadge();
      }
    });
  }

  // Restore saved PYQ answers
  (pyq.mcqs || []).forEach((m, i) => {
    const ans = pyqSaved['mcq_' + i];
    if (ans === undefined) return;
    const opts = container.querySelector('.quiz-options[data-index="' + i + '"]');
    const res = document.getElementById('pyq_mcq_res_' + i);
    if (!opts || !res) return;
    const isCorrect = ans === m.correct;
    opts.querySelectorAll('.mcq-option').forEach(b => {
      if (parseInt(b.dataset.index, 10) === ans) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && parseInt(b.dataset.index, 10) === m.correct) b.classList.add('correct');
      b.disabled = true;
    });
    res.className = 'fill-result ' + (isCorrect ? 'correct' : 'wrong');
    res.textContent = (isCorrect ? '✅ Correct! ' : '❌ Wrong. Correct answer: ' + (m.options && m.options[m.correct] !== undefined ? m.options[m.correct] : '') + '. ') + (m.explanation || '');
  });
  allAr.forEach((ar, i) => {
    const ans = pyqSaved['ar_' + i];
    if (ans === undefined) return;
    const opts = container.querySelector('.quiz-options[data-ar-index="' + i + '"]');
    const res = document.getElementById('pyq_ar_res_' + i);
    if (!opts || !res) return;
    const isCorrect = ans === ar.correct;
    opts.querySelectorAll('.mcq-option').forEach(b => {
      if (parseInt(b.dataset.index, 10) === ans) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && parseInt(b.dataset.index, 10) === ar.correct) b.classList.add('correct');
      b.disabled = true;
    });
    res.className = 'fill-result ' + (isCorrect ? 'correct' : 'wrong');
    res.textContent = (isCorrect ? '✅ Correct! ' : '❌ Wrong. ') + (ar.explanation || '');
  });

  if (typeof updateClass10PyqBadge === 'function') updateClass10PyqBadge();
  // Wire up MCQ options
    container.querySelectorAll('.quiz-options[data-index]').forEach(optsContainer => {
      const qIndex = parseInt(optsContainer.dataset.index, 10);
      const item = allMcqs[qIndex];
      optsContainer.querySelectorAll('.mcq-option').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const btnEl = e.target;
          const optIndex = parseInt(btnEl.dataset.index, 10);
          const isCorrect = optIndex === item.correct;
          const res = document.getElementById(`pyq_mcq_res_${qIndex}`);
          if (isCorrect) {
            res.className = 'fill-result correct';
            res.textContent = '✅ Correct! ' + (item.explanation || '');
          } else {
            res.className = 'fill-result wrong';
            res.textContent = '❌ Wrong. Correct answer: ' + (item.options && item.options[item.correct] !== undefined ? item.options[item.correct] : '') + '. ' + (item.explanation || ''); addMistake('Exam-Style', item.question || item.q || '', item.options[optIndex], item.options[item.correct], item.explanation || '');
          }
          btnEl.classList.add(isCorrect ? 'correct' : 'wrong');
          optsContainer.querySelectorAll('.mcq-option').forEach(b => { const oi = parseInt(b.dataset.index, 10); b.disabled = true; if (oi === optIndex) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && oi === item.correct) b.classList.add('correct'); });
        window._c10PyqSaved['mcq_' + qIndex] = optIndex;
        localStorage.setItem(pyqStoreKey, JSON.stringify(window._c10PyqSaved));
        if (typeof updateClass10PyqBadge === 'function') updateClass10PyqBadge();
        });
      });
    });

    // Wire up Assertion & Reason options
    container.querySelectorAll('.quiz-options[data-ar-index]').forEach(optsContainer => {
      const arIndex = parseInt(optsContainer.dataset.arIndex, 10);
      const item = allAr[arIndex];
      optsContainer.querySelectorAll('.mcq-option').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const btnEl = e.target;
          const optIndex = parseInt(btnEl.dataset.index, 10);
          const isCorrect = optIndex === item.correct;
          const res = document.getElementById(`pyq_ar_res_${arIndex}`);
          if (isCorrect) {
            res.className = 'fill-result correct';
            res.textContent = '✅ Correct! ' + (item.explanation || '');
          } else {
            res.className = 'fill-result wrong';
            res.textContent = '❌ Wrong. Correct answer: ' + (item.options && item.options[item.correct] !== undefined ? item.options[item.correct] : '') + '. ' + (item.explanation || ''); addMistake('Exam-Style', item.question || item.q || '', item.options[optIndex], item.options[item.correct], item.explanation || '');
          }
          btnEl.classList.add(isCorrect ? 'correct' : 'wrong');
          optsContainer.querySelectorAll('.mcq-option').forEach(b => { const oi = parseInt(b.dataset.index, 10); b.disabled = true; if (oi === optIndex) b.classList.add(isCorrect ? 'correct' : 'wrong'); if (!isCorrect && oi === item.correct) b.classList.add('correct'); });
        });
      });
    });
  }

  function renderMyMistakes(container) {
  if (currentUnitId && currentUnitId.startsWith('class10-maths-')) {
    try {
      const saved = JSON.parse(localStorage.getItem('sb10_mistakes_' + currentUnitId) || '[]');
      if (Array.isArray(saved) && saved.length) {
        saved.forEach(sm => {
          if (!mistakes.some(m => m.question === sm.question)) mistakes.push(sm);
        });
      }
    } catch(e) {}
  }
    if (mistakes.length === 0) {
      container.innerHTML = `
        <h2>My Mistakes</h2>
        <div class="mistakes-empty">
          <p>🎉 No mistakes recorded yet!</p>
          <p>Keep practicing — mistakes help you learn.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <h2 style="margin: 0;">My Mistakes (${mistakes.length})</h2>
        <button type="button" id="clear-mistakes-btn" class="btn btn-clear-mistakes" style="background-color: var(--wrong-color); color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 0.9rem; transition: opacity 0.2s;">Clear My Mistakes</button>
      </div>
      <div class="mistakes-list">
        ${mistakes.map((m, i) => `
          <div class="mistake-card">
            <div class="type">${escapeHtml(m.type)}</div>
            <div class="question">${escapeHtml(m.question)}</div>
            <div class="user-answer">Your answer: ${escapeHtml(m.userAnswer)}</div>
            <div class="correct-answer">Correct: ${escapeHtml(m.correctAnswer)}</div>
            <div class="explanation">${escapeHtml(m.explanation)}</div>
          </div>
        `).join('')}
      </div>
    `;

    const clearBtn = document.getElementById('clear-mistakes-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (!confirm('Clear all mistakes? This cannot be undone.')) return;
        const mistakeKeysToRemove = [];
        const unitTagValue = unitTag();
        const mistakePrefix = 'sb_mistake' + unitTagValue + '_';
        const isMath = currentUnitId.startsWith('math-');
        const mathMistakePrefix = isMath ? `sb_math_${currentUnitId.replace('math-', '')}_mistakes_` : null;

        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.startsWith(mistakePrefix) || (mathMistakePrefix && key.startsWith(mathMistakePrefix)))) {
            mistakeKeysToRemove.push(key);
          }
        }
        mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));
        mistakes = [];
        renderMyMistakes(container);
        toast('Mistakes cleared.');
      });
    }
  }

  function addMistake(type, question, userAnswer, correctAnswer, explanation) {
    const mistake = {
      type,
      question,
      userAnswer,
      correctAnswer,
      explanation,
      timestamp: Date.now()
    };
    mistakes.unshift(mistake);
    if (mistakes.length > 50) mistakes.pop();

    let mistakeKey;
    if (currentUnitId.startsWith('math-')) {
      const ch = currentUnitId.replace('math-', '');
      mistakeKey = `sb_math_${ch}_mistakes_${Date.now()}`;
    } else {
      mistakeKey = `sb_mistake${unitTag()}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
    localStorage.setItem(mistakeKey, JSON.stringify(mistake));
  }

  function resetMCQs() {
    if (!confirm('Reset all MCQ answers? This will also clear related mistakes and shuffle questions.')) return;

    const mcqPrefix = 'sb_mcq' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mcqPrefix)) {
        localStorage.removeItem(key);
      }
    }

    const mistakeKeysToRemove = [];
    const mistakePrefix = 'sb_mistake' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mistakePrefix)) {
        const mistake = JSON.parse(localStorage.getItem(key));
        if (mistake.type === 'MCQ') {
          mistakeKeysToRemove.push(key);
        }
      }
    }
    mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));

    mcqAnswers = {};
    mistakes = mistakes.filter(m => m.type !== 'MCQ');
    resetQuestionOrders();
    renderMCQs(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function resetFillBlanks() {
    if (!confirm('Reset all Fill in the Blanks answers? This will also clear related mistakes and shuffle questions.')) return;

    const fbPrefix = 'sb_fb' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(fbPrefix)) {
        localStorage.removeItem(key);
      }
    }

    const mistakeKeysToRemove = [];
    const mistakePrefix = 'sb_mistake' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mistakePrefix)) {
        const mistake = JSON.parse(localStorage.getItem(key));
        if (mistake.type === 'Fill in the Blanks') {
          mistakeKeysToRemove.push(key);
        }
      }
    }
    mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));

    fillAnswers = {};
    mistakes = mistakes.filter(m => m.type !== 'Fill in the Blanks');
    resetQuestionOrders();
    renderFillBlanks(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function resetTrueFalse() {
    if (!confirm('Reset all True/False answers? This will also clear related mistakes and shuffle questions.')) return;

    const tfPrefix = 'sb_tf' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(tfPrefix)) {
        localStorage.removeItem(key);
      }
    }

    const mistakeKeysToRemove = [];
    const mistakePrefix = 'sb_mistake' + unitTag() + '_';
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(mistakePrefix)) {
        const mistake = JSON.parse(localStorage.getItem(key));
        if (mistake.type === 'True/False') {
          mistakeKeysToRemove.push(key);
        }
      }
    }
    mistakeKeysToRemove.forEach(key => localStorage.removeItem(key));

    tfAnswers = {};
    mistakes = mistakes.filter(m => m.type !== 'True/False');
    resetQuestionOrders();
    renderTrueFalse(document.getElementById('study-content'));
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));
  }

  function resetAllAnswers() {
    if (!confirm('Are you sure you want to reset all answers and mistakes across all chapters? This cannot be undone. Theme and font settings will be kept.')) {
      return;
    }

    const keysToRemove = [];
    const settingsKeys = ['sb_theme', 'sb_font', 'sb_sidebar_collapsed', 'sb_last_tab'];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('sb_') && !settingsKeys.includes(key)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));

    mcqAnswers = {};
    fillAnswers = {};
    tfAnswers = {};
    mistakes = [];
    class10PracticeAnswers = JSON.parse(localStorage.getItem('sb10_practice_' + currentUnitId) || '{}');
    resetQuestionOrders();
    renderCurrentLevel();
    if (currentTab === 'mymistakes') renderMyMistakes(document.getElementById('study-content'));

    closeSettingsDrawer();
    toast('All answers and mistakes have been reset.');
  }

  // ============ SETTINGS DRAWER ============
  const settingsBtnImg = settingsBtn.querySelector('img');
  let sidebarWasExpandedBeforeSettings = false;

  settingsBtn.addEventListener('click', () => {
    settingsBtnImg.classList.add('spinning');
    setTimeout(() => {
      settingsBtnImg.classList.remove('spinning');
    }, 300);

    sidebarWasExpandedBeforeSettings = !sidebar.classList.contains('collapsed');
    if (sidebarWasExpandedBeforeSettings) {
      applySidebarCollapsed(true);
    }

    settingsDrawer.classList.remove('hidden');
    settingsDrawer.classList.add('open');
    drawerOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  });

  function closeSettingsDrawer() {
    settingsDrawer.classList.remove('open');
    settingsDrawer.classList.add('hidden');
    drawerOverlay.classList.remove('visible');
    document.body.style.overflow = '';

    if (sidebarWasExpandedBeforeSettings) {
      applySidebarCollapsed(false);
      sidebarWasExpandedBeforeSettings = false;
    }
  }

  closeDrawer.addEventListener('click', closeSettingsDrawer);
  drawerOverlay.addEventListener('click', closeSettingsDrawer);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      themeButtons.forEach(b => b.setAttribute('aria-pressed', b === btn));
      saveTheme(theme);
    });
  });

  fontButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const font = btn.dataset.font;
      fontButtons.forEach(b => b.setAttribute('aria-pressed', b === btn));
      saveFont(font);
    });
  });

  resetAllBtn.addEventListener('click', resetAllAnswers);

  // Sidebar theme toggle - opens theme selector only
  themeToggle.addEventListener('click', () => {
    // Create a simple theme selector popup
    const themeSelector = document.createElement('div');
    themeSelector.id = 'theme-selector';
    themeSelector.className = 'theme-selector-popup';
    themeSelector.innerHTML = `
      <div class="theme-selector-header">
        <h3>Theme</h3>
        <button class="close-selector">&times;</button>
      </div>
      <div class="theme-selector-options">
        <button type="button" class="theme-btn" data-theme="light" aria-pressed="${document.body.classList.contains('light') ? 'true' : 'false'}">Light</button>
        <button type="button" class="theme-btn" data-theme="dark" aria-pressed="${document.body.classList.contains('dark') ? 'true' : 'false'}">Dark</button>
        <button type="button" class="theme-btn" data-theme="sepia" aria-pressed="${document.body.classList.contains('sepia') ? 'true' : 'false'}">Sepia</button>
      </div>
    `;

    // Add styles for theme selector
    if (!document.getElementById('theme-selector-styles')) {
      const style = document.createElement('style');
      style.id = 'theme-selector-styles';
      style.textContent = `
        .theme-selector-popup {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background-color: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          box-shadow: 0 8px 32px var(--shadow-strong);
          z-index: 2000;
          min-width: 200px;
          animation: fadeIn 0.2s ease;
        }
        .theme-selector-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-color);
        }
        .theme-selector-header h3 {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
        }
        .close-selector {
          background: none;
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
          color: var(--text-color);
          padding: 4px;
          border-radius: 4px;
          transition: background-color var(--transition-speed);
        }
        .close-selector:hover {
          background-color: var(--border-color);
        }
        .theme-selector-options {
          padding: 12px;
        }
        .theme-selector-options .theme-btn {
          width: 100%;
          margin-bottom: 8px;
        }
        .theme-selector-options .theme-btn:last-child {
          margin-bottom: 0;
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(themeSelector);
    document.body.style.overflow = 'hidden';

    // Handle theme selection
    themeSelector.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        themeButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === theme));
        saveTheme(theme);
        themeSelector.remove();
        document.body.style.overflow = '';
      });
    });

    // Close button
    themeSelector.querySelector('.close-selector').addEventListener('click', () => {
      themeSelector.remove();
      document.body.style.overflow = '';
    });

    // Close on outside click
    const closeOnOutsideClick = (e) => {
      if (!themeSelector.contains(e.target) && e.target !== themeToggle) {
        themeSelector.remove();
        document.body.style.overflow = '';
        document.removeEventListener('click', closeOnOutsideClick);
      }
    };
    setTimeout(() => {
      document.addEventListener('click', closeOnOutsideClick);
    }, 100);
  });

  // ============ SIDEBAR NAVIGATION ============
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      document.querySelectorAll('.nav-item').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn);
      });
      if (nav === 'home') {
        switchLevel('home');
      } else if (nav === 'search') {
        switchLevel('home');
        setTimeout(() => {
          document.getElementById('search-input').focus();
        }, 100);
      } else if (nav === 'mistakes') {
        switchLevel('unit', 'class-1', 'english', 'unit-1');
        setTimeout(() => {
          currentTab = 'mymistakes';
          renderStudyView();
        }, 0);
      }
      // Note: sidebar stays visible for view navigation;
      // mobile/hamburger menu handles its own close behavior separately
    });
  });

  // Mobile toggle
  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    mobileOverlay.classList.toggle('visible');
  });

  // Collapse / Expand Sidebar
  const sidebarCollapseBtn = document.getElementById('sidebar-collapse-btn');
  const sidebarExpandBtnRail = document.getElementById('sidebar-expand-btn-rail');

  function applySidebarCollapsed(isCollapsed) {
    if (isCollapsed) {
      sidebar.classList.add('collapsed');
      document.body.classList.add('sidebar-collapsed');
      localStorage.setItem('sb_sidebar_collapsed', 'true');
    } else {
      sidebar.classList.remove('collapsed');
      document.body.classList.remove('sidebar-collapsed');
      localStorage.setItem('sb_sidebar_collapsed', 'false');
    }
  }

  // Load saved sidebar state
  const savedCollapsed = localStorage.getItem('sb_sidebar_collapsed') === 'true';
  applySidebarCollapsed(savedCollapsed);

  if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener('click', () => {
      applySidebarCollapsed(true);
    });
  }

  if (sidebarExpandBtnRail) {
    sidebarExpandBtnRail.addEventListener('click', () => {
      applySidebarCollapsed(false);
    });
  }

  mobileOverlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    mobileOverlay.classList.remove('visible');
  });

  // Keyboard nav for tabs (existing study tabs)
  const studyTabButtons = document.querySelectorAll('#unit-tabs .tab-btn');
  studyTabButtons.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIndex = index + (e.key === 'ArrowRight' ? 1 : -1);
        const wrappedIndex = (nextIndex + studyTabButtons.length) % studyTabButtons.length;
        studyTabButtons[wrappedIndex].focus();
        studyTabButtons[wrappedIndex].click();
      }
    });
  });

  // Escape key to close drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settingsDrawer.classList.contains('open')) {
      closeSettingsDrawer();
    }
  });

  function renderClass10MockTest(container) {
    const unitConfig = curriculum.getUnit(currentClassId, currentSubjectId, currentUnitId);
    var mock = window[unitConfig.dataRef + 'Mock'] || {};
    var questions = mock.questions || [];
    var html = '<h2>' + (mock.title || 'Mock Test') + '</h2>';
    html += '<div class="section-card"><p>Total Questions: ' + questions.length + ' | Marks: ' + (mock.totalMarks || questions.length) + ' | Time: ' + (mock.durationMinutes || 30) + ' min</p>';
    html += '<button type="button" id="c10_mock_start_btn" class="btn">Start Test</button>'; html += ' <button type="button" id="c10_mock_reset_btn" class="btn">Reset Test</button>';
    html += '<div id="c10_mock_timer" style="font-weight:bold;margin-top:8px;"></div></div><div id="c10_mock_qs"></div>';
    container.innerHTML = html;
    var qsEl = document.getElementById('c10_mock_qs');
    var timerEl = document.getElementById('c10_mock_timer');
    var startBtn = document.getElementById('c10_mock_start_btn');
    var qhtml = '';
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      qhtml += '<div class="section-card"><p class="question">' + (i + 1) + '. ' + q.question + '</p><div class="quiz-options" data-index="' + i + '">';
      for (var oi = 0; oi < (q.options || []).length; oi++) {
        qhtml += '<button type="button" class="mcq-option" data-index="' + oi + '">' + q.options[oi] + '</button>';
      }
      qhtml += '</div><div class="fill-result" id="c10_mock_fb_' + i + '"></div></div>';
    }
    qhtml += '<button type="button" id="c10_mock_submit_btn" class="btn">Submit Test</button>';
    qsEl.innerHTML = qhtml;
    qsEl.querySelectorAll('.mcq-option').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var opts = btn.closest('.quiz-options');
        opts.querySelectorAll('.mcq-option').forEach(function(b){ b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
    });
    var timeLeft = (mock.durationMinutes || 30) * 60;
    var timerId = null;
    startBtn.addEventListener('click', function() {
      startBtn.style.display = 'none';
      timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
      timerId = setInterval(function(){
        timeLeft--;
        timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
        if (timeLeft <= 0) { clearInterval(timerId); finish(); }
      }, 1000);
    });
    function finish() {
      if (timerId) clearInterval(timerId);
      var score = 0;
      questions.forEach(function(q, i) {
        var opts = qsEl.querySelector('.quiz-options[data-index="' + i + '"]');
        if (!opts) return;
    var selected = -1;
    opts.querySelectorAll('.mcq-option').forEach(function(b) {
      var oi = parseInt(b.dataset.index, 10);
      if (b.classList.contains('selected')) selected = oi;
    });
    opts.querySelectorAll('.mcq-option').forEach(function(b) {
      var oi = parseInt(b.dataset.index, 10);
      b.classList.remove('selected');
      if (oi === q.correct) b.classList.add('correct');
      if (selected !== -1 && selected !== q.correct && oi === selected) b.classList.add('wrong');
      b.disabled = true;
    });
        if (selected === q.correct) score++;
        var fb = document.getElementById('c10_mock_fb_' + i);
        if (fb) {
          fb.className = 'fill-result ' + (selected === q.correct ? 'correct' : 'wrong');
          fb.textContent = (selected === q.correct ? '✅ Correct! ' : '❌ Wrong. ') + (q.explanation || '');
        }
      });
      timerEl.textContent = 'Score: ' + score + '/' + questions.length;
      var sub = document.getElementById('c10_mock_submit_btn');
      if (sub) sub.style.display = 'none';
    }
    document.getElementById('c10_mock_reset_btn').addEventListener('click', function() {
    if (confirm('Clear all answers and restart the test?')) {
      if (timerId) clearInterval(timerId);
      renderClass10MockTest(container);
    }
  });

  document.getElementById('c10_mock_reset_btn').addEventListener('click', function() {
    if (confirm('Clear all answers and restart the test?')) {
      if (timerId) clearInterval(timerId);
      renderClass10MockTest(container);
    }
  });

  document.getElementById('c10_mock_submit_btn').addEventListener('click', finish);
  }

  // ============ INIT ============
  loadUnitData('ch1');
  loadState('ch1');
  // Reveal content once restored (CSS hides it until .sb-ready is added)
  var _contentEl = document.getElementById('content');
  var _reveal = function () {
    if (_contentEl) _contentEl.classList.add('sb-ready');
    document.documentElement.style.visibility = 'visible';
    document.body.style.visibility = 'visible';
  };
  if (!location.hash || location.hash === '#home') {
    switchLevel('home');
    requestAnimationFrame(_reveal);
  } else {
    _restoreFromHash();
    requestAnimationFrame(function () { requestAnimationFrame(_reveal); });
  }
  window.addEventListener('load', function () { _restoreFromHash(); _reveal(); });
});












function renderClass10FullMock(container) {
  const paper = window.class10ScienceFullMock1 || {};
  const sections = paper.sections || [];
  container.innerHTML = '<h2>' + (paper.title || 'Full Mock Paper') + '</h2>'
    + '<div class="section-card"><p><em>' + (paper.disclaimer || '') + '</em></p>'
    + '<p>Total Marks: ' + (paper.totalMarks || 80) + ' | Time: ' + (paper.durationMinutes || 180) + ' min</p>'
    + '<button type="button" id="c10_fullmock_start" class="btn">Start Paper</button>'
    + '<div id="c10_fullmock_timer" style="font-weight:bold;margin-top:8px;"></div></div>'
    + '<div id="c10_fullmock_body"></div>';

  const startBtn = document.getElementById('c10_fullmock_start');
  const timerEl = document.getElementById('c10_fullmock_timer');
  const bodyEl = document.getElementById('c10_fullmock_body');
  let timeLeft = (paper.durationMinutes || 180) * 60;
  let timerId = null;

  function renderPaper() {
    let html = '';
    sections.forEach(function(sec) {
      html += '<div class="section-card"><h3>' + sec.name + '</h3>';
      sec.questions.forEach(function(q, i) {
        const qnum = i + 1;
        if (q.type === 'mcq' || q.type === 'assertionReason') {
          const qText = q.type === 'assertionReason'
            ? ('Assertion (A): ' + q.assertion + '<br><strong>Reason (R):</strong> ' + q.reason)
            : q.question;
          html += '<div class="quiz-item" data-type="' + q.type + '" data-section="' + sec.id + '" data-qi="' + i + '">';
          html += '<p class="question">' + qnum + '. ' + qText + ' <em>(' + q.marks + ' mark)</em></p>';
          html += '<div class="quiz-options">';
          q.options.forEach(function(opt, oi) {
            html += '<button type="button" class="mcq-option" data-index="' + oi + '">' + opt + '</button>';
          });
          html += '</div><div class="fill-result"></div></div>';
        } else if (q.type === 'caseBased') {
          html += '<div class="quiz-item" data-type="caseBased">';
          html += '<p class="question">' + qnum + '. Case Study (' + q.marks + ' marks)</p>';
          html += '<p><strong>Passage:</strong> ' + q.passage + '</p>';
          q.questions.forEach(function(sq, si) {
            html += '<p>' + (si+1) + ') ' + sq + '</p>';
          });
          html += '<button type="button" class="btn show-ans-btn" data-ans="' + (q.answer||'').replace(/"/g,'&quot;') + '">Show Model Answer</button>';
          html += '<div class="fill-result model-ans" style="display:none;white-space:pre-line"></div></div>';
        } else {
          html += '<div class="quiz-item" data-type="' + q.type + '">';
          html += '<p class="question">' + qnum + '. ' + q.question + ' <em>(' + q.marks + ' marks)</em></p>';
          html += '<button type="button" class="btn show-ans-btn" data-ans="' + (q.answer||'').replace(/"/g,'&quot;') + '">Show Model Answer</button>';
          html += '<div class="fill-result model-ans" style="display:none;white-space:pre-line"></div></div>';
        }
      });
      html += '</div>';
    });
    html += '<button type="button" id="c10_fullmock_submit" class="btn">Submit Paper</button>';
    bodyEl.innerHTML = html;

    // show model answer buttons
    bodyEl.querySelectorAll('.show-ans-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        const box = btn.nextElementSibling;
        box.style.display = 'block';
        box.textContent = btn.dataset.ans || '';
      });
    });

    // MCQ selection
    bodyEl.querySelectorAll('.mcq-option').forEach(function(btn) {
      btn.addEventListener('click', function() {
        const item = btn.closest('.quiz-item');
        item.querySelectorAll('.mcq-option').forEach(function(b){ b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
    });

    document.getElementById('c10_fullmock_submit').addEventListener('click', function() {
      if (timerId) clearInterval(timerId);
      let score = 0;
      bodyEl.querySelectorAll('.quiz-item[data-type="mcq"], .quiz-item[data-type="assertionReason"]').forEach(function(item) {
        const secId = item.dataset.section;
        const qi = parseInt(item.dataset.qi, 10);
        const sec = sections.find(function(s){ return s.id === secId; });
        const q = sec.questions[qi];
        const selectedBtn = item.querySelector('.mcq-option.selected');
        const selectedIdx = selectedBtn ? parseInt(selectedBtn.dataset.index, 10) : -1;
        item.querySelectorAll('.mcq-option').forEach(function(b) {
          const oi = parseInt(b.dataset.index, 10);
          if (oi === q.correct) b.classList.add('correct');
          else if (oi === selectedIdx) b.classList.add('wrong');
          b.disabled = true;
        });
        const fb = item.querySelector('.fill-result');
        if (selectedIdx === q.correct) { score += q.marks; fb.className='fill-result correct'; fb.textContent='✅ Correct! ' + (q.explanation||''); }
        else { fb.className='fill-result wrong'; fb.textContent='❌ Wrong. ' + (q.explanation||''); }
      });
      timerEl.textContent = 'Auto-scored MCQ/AR marks: ' + score + ' (check subjective answers manually)';
    });
  }

  startBtn.addEventListener('click', function() {
    startBtn.style.display = 'none';
    timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
    timerId = setInterval(function() {
      timeLeft--;
      timerEl.textContent = 'Time left: ' + Math.floor(timeLeft/60) + ':' + String(timeLeft%60).padStart(2,'0');
      if (timeLeft <= 0) { clearInterval(timerId); }
    }, 1000);
    renderPaper();
  });
}

// === OPEN_BOARD_EXAM_RUNNER_V2 ===
(function () {
  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      const clean = src.split('?')[0];
      const existing = Array.prototype.slice.call(document.scripts).find(function (s) {
        return s.src && s.src.split('?')[0].endsWith(clean);
      });
      if (existing) return resolve();
      const s = document.createElement('script');
      s.src = clean + '?v=' + Date.now();
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }

  function escHtml(s) {
    const d = document.createElement('div');
    d.textContent = String(s == null ? '' : s);
    return d.innerHTML;
  }

  window.openBoardExamInPage = function (file, key) {
    const content = document.getElementById('content') || document.getElementById('study-content');
    if (!content) return;
    try { history.pushState({ level: 'board', file, key }, '', '#board=' + encodeURIComponent(file) + '&boardKey=' + encodeURIComponent(key)); } catch (e) {}
    content.innerHTML = '<div class="section-card"><p>Loading board paper...</p></div>';

    loadScriptOnce(file).then(function () {
      const paper = window[key];
      if (!paper) {
        content.innerHTML = '<div class="section-card"><p>Paper data not found: ' + key + '</p></div>';
        return;
      }
      const questions = [];
      (paper.sections || []).forEach(function (sec, si) {
        (sec.questions || []).forEach(function (q, qi) {
          questions.push(Object.assign({
            uid: (si + 1) + '_' + (qi + 1),
            secIndex: si,
            secName: sec.name || ('Section ' + String.fromCharCode(65 + si))
          }, q));
        });
      });
      const totalMarks = questions.reduce(function (s, q) { return s + (Number(q.marks) || 1); }, 0);
      const durationMin = Number(paper.durationMinutes) || 180;
      const stateKey = 'sb_board_v2_' + key;
      let state = {};
      try { state = JSON.parse(localStorage.getItem(stateKey) || '{}'); } catch (e) {}
      if (state && state.answers) {
        Object.keys(state.answers).forEach(function(uid) {
          if (state.answers[uid]) delete state.answers[uid].revealed;
        });
      }
      let timeLeft = typeof state.timeLeft === 'number' ? state.timeLeft : durationMin * 60;
      let paused = !!state.paused;
      let activeSec = 0;

      function saveState() { try { localStorage.setItem(stateKey, JSON.stringify(state)); } catch (e) {} }

      content.innerHTML =
        '<div class="ip-board-layout" style="display:flex;gap:16px;align-items:flex-start;">' +
          '<aside style="width:230px;flex:0 0 230px;position:sticky;top:12px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:12px;">' +
            '<div style="font-size:0.82rem;text-transform:uppercase;color:var(--accent-color);margin:0 0 8px;font-weight:700;">Progress</div>' +
            '<div style="height:8px;background:var(--btn-secondary-bg);border-radius:6px;overflow:hidden;margin-bottom:6px;"><div id="ip-fill" style="height:100%;background:var(--accent-color);width:0%;"></div></div>' +
            '<div id="ip-prog-text" style="font-size:0.82rem;color:var(--text-color);">0 answered</div>' +
            '<div style="font-size:0.82rem;text-transform:uppercase;color:var(--accent-color);margin:12px 0 8px;font-weight:700;">Sections</div><div id="ip-sections"></div>' +
            '<div style="font-size:0.82rem;text-transform:uppercase;color:var(--accent-color);margin:12px 0 8px;font-weight:700;">Questions</div><div id="ip-qgrid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;"></div>' +
          '</aside>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:16px 20px;margin-bottom:16px;">' +
              '<div><h1 style="font-size:1.25rem;font-weight:700;color:var(--accent-color);margin:0;">' + escHtml(paper.title || key) + '</h1>' +
              '<div style="color:var(--text-color);font-size:0.9rem;">Total Marks: ' + totalMarks + ' • Time: ' + durationMin + ' min • Sections: ' + (paper.sections || []).length + '</div></div>' +
              '<div style="display:flex;gap:8px;align-items:center;">' +
                '<div id="ip-timer" style="font-family:monospace;font-size:1.2rem;font-weight:700;background:var(--input-bg);border:1px solid var(--accent-color);color:var(--accent-color);padding:6px 14px;border-radius:8px;">03:00:00</div>' +
                '<button type="button" id="ip-pause" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Pause</button>' +
                '<button type="button" id="ip-exit" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Back to Dashboard</button>' +
              '</div>' +
            '</div>' +
            '<div id="ip-tabs" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;"></div>' +
            '<div id="ip-questions"></div>' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:22px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:16px 20px;">' +
              '<div id="ip-bottom-prog" style="color:var(--text-color);font-size:0.9rem;">0 answered</div>' +
              '<div style="display:flex;gap:8px;">' +
                '<button type="button" id="ip-reset" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Reset</button>' +
                '<button type="button" id="ip-submit" style="background:var(--accent-color);color:#0b130e;border:none;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Submit Board Paper</button>' +
              '</div>' +
            '</div>' +
            '<div id="ip-result" style="display:none;background:var(--card-bg);border:1px solid var(--accent-color);border-radius:12px;padding:22px;margin-top:20px;"></div>' +
          '</div>' +
        '</div>';

      const exitBtn = document.getElementById('ip-exit');
      if (exitBtn) {
        exitBtn.onclick = function () {
          if (typeof switchLevel === 'function') switchLevel('class', 'class10');
          else if (typeof renderClassView === 'function') renderClassView();
        };
      }

      const tabs = (paper.sections || []).map(function (sec, i) {
        return {
          index: i,
          label: sec.name || ('Section ' + String.fromCharCode(65 + i)),
          shortLabel: 'Sec ' + String.fromCharCode(65 + i),
          marks: (sec.questions || []).reduce(function (s, q) { return s + (Number(q.marks) || 1); }, 0)
        };
      });
      const tabsEl = document.getElementById('ip-tabs');
      tabsEl.innerHTML = tabs.map(function (t) {
        return '<button type="button" data-sec="' + t.index + '" style="background:var(--btn-secondary-bg);border:1px solid var(--border-color);color:var(--text-color);padding:8px 14px;border-radius:8px;cursor:pointer;font-size:0.9rem;">' + escHtml(t.label) + ' (' + t.marks + 'M)</button>';
      }).join('');

      function renderSidebar() {
        const attempted = questions.filter(function (q) {
          const a = (state.answers || {})[q.uid];
          return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length));
        }).length;
        document.getElementById('ip-prog-text').textContent = attempted + ' / ' + questions.length + ' attempted';
        document.getElementById('ip-bottom-prog').textContent = attempted + ' / ' + questions.length + ' attempted';
        document.getElementById('ip-fill').style.width = questions.length ? (attempted / questions.length * 100) + '%' : '0%';
        document.getElementById('ip-sections').innerHTML = tabs.map(function (t) {
          const qs = questions.filter(function (q) { return q.secIndex === t.index; });
          const done = qs.filter(function (q) {
            const a = (state.answers || {})[q.uid];
            return a && (a.selected !== undefined || typeof a.selfMarks === 'number' || (a.text && a.text.trim().length));
          }).length;
          const act = t.index === activeSec ? 'background:var(--accent-color);color:#0b130e;font-weight:700;' : 'background:var(--btn-secondary-bg);color:var(--text-color);';
          return '<button type="button" data-sec="' + t.index + '" style="display:flex;justify-content:space-between;width:100%;border:1px solid var(--border-color);border-radius:8px;padding:8px 10px;cursor:pointer;font-size:0.86rem;margin-bottom:6px;' + act + '"><span>' + t.shortLabel + ' (' + done + '/' + qs.length + ')</span><span>' + t.marks + 'M</span></button>';
        }).join('');
        document.querySelectorAll('#ip-sections button').forEach(function (b) {
          b.onclick = function () { activeSec = Number(b.dataset.sec); renderQuestions(); };
        });
        document.getElementById('ip-qgrid').innerHTML = questions.filter(function (q) { return q.secIndex === activeSec; }).map(function (q) {
          const a = (state.answers || {})[q.uid] || {};
          const done = (a.selected !== undefined) || (typeof a.selfMarks === 'number') || (a.text && a.text.trim().length);
          return '<button type="button" data-uid="' + q.uid + '" style="background:' + (done ? 'var(--accent-color)' : 'var(--btn-secondary-bg)') + ';border:1px solid var(--border-color);color:' + (done ? '#ffffff' : 'var(--text-color)') + ';border-radius:6px;padding:5px 0;font-size:0.75rem;cursor:pointer;text-align:center;">' + q.uid.replace('_', '.') + '</button>';
        }).join('');
        document.querySelectorAll('#ip-qgrid button').forEach(function (b) {
          b.onclick = function () {
            const card = document.querySelector('[data-ip-uid="' + b.dataset.uid + '"]');
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          };
        });
      }

      function renderQuestions() {
        const qEl = document.getElementById('ip-questions');
        qEl.innerHTML = '';
        questions.filter(function (q) { return q.secIndex === activeSec; }).forEach(function (q) {
          const qState = (state.answers || {})[q.uid] || {};
          const isMCQ = Array.isArray(q.options) && q.options.length;
          const card = document.createElement('div');
          card.dataset.ipUid = q.uid;
          card.style.cssText = 'background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:18px;margin-bottom:16px;';
          let html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:700;color:var(--accent-color);">Q ' + q.uid.replace('_', '.') + '</span><span style="background:var(--btn-secondary-bg);color:var(--accent-color);border-radius:6px;padding:2px 8px;font-size:0.8rem;">' + (q.marks || 1) + ' Marks</span></div><div style="white-space:pre-line;font-size:1rem;line-height:1.55;margin-bottom:12px;color:var(--text-color);">' + escHtml(q.question || '') + '</div>';
          if (isMCQ) {
            const correctIdx = Number(q.answer);
            const submitted = !!state.submitted;
            html += '<div style="display:grid;gap:8px;">' + q.options.map(function (o, oi) {
              let st = 'text-align:left;background:var(--btn-secondary-bg);border:1px solid var(--border-color);color:var(--text-color);padding:10px 14px;border-radius:8px;cursor:pointer;font-size:0.95rem;';
              if (submitted) {
                if (oi === correctIdx) st = 'text-align:left;background:#173a24;border:1px solid var(--accent-color);color:var(--accent-color);font-weight:600;padding:10px 14px;border-radius:8px;font-size:0.95rem;';
                else if (oi === qState.selected) st = 'text-align:left;background:#3a1717;border:1px solid #ff5252;color:#ff9b9b;padding:10px 14px;border-radius:8px;font-size:0.95rem;';
                else st = 'text-align:left;background:var(--btn-secondary-bg);border:1px solid var(--border-color);color:var(--text-color);padding:10px 14px;border-radius:8px;font-size:0.95rem;';
              } else if (qState.selected === oi) {
                st = 'text-align:left;background:#173a24;border:1px solid var(--accent-color);color:var(--accent-color);font-weight:600;padding:10px 14px;border-radius:8px;font-size:0.95rem;';
              }
              return '<button type="button" data-oi="' + oi + '"' + (submitted ? ' disabled' : '') + ' style="' + st + '">' + String.fromCharCode(65 + oi) + '. ' + escHtml(o) + '</button>';
            }).join('') + '</div>';
          } else {
            html += '<textarea placeholder="Write your answer here..." style="width:100%;min-height:90px;background:var(--input-bg);border:1px solid var(--border-color);color:var(--text-color);border-radius:8px;padding:10px;font-family:inherit;font-size:0.95rem;box-sizing:border-box;">' + escHtml(qState.text || '') + '</textarea>' +
              '<div style="margin-top:8px;"><button type="button" data-reveal="1" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;">Show Model Answer &amp; Rubric</button></div>' +
              '<div data-rubric="1" style="display:none;margin-top:12px;background:var(--card-bg);border:1px dashed var(--accent-color);border-radius:8px;padding:12px;color:var(--text-color);font-size:0.92rem;white-space:pre-line;"></div>' +
              '<div data-selfeval="1" style="display:none;margin-top:10px;flex-wrap:wrap;gap:6px;align-items:center;"><span style="color:var(--text-color);font-size:0.88rem;">Self-evaluate marks:</span></div>';
          }
          card.innerHTML = html;
          qEl.appendChild(card);

          if (isMCQ) {
            card.querySelectorAll('button[data-oi]').forEach(function (btn) {
              btn.onclick = function () {
                if (state.submitted) return;
                const oi = Number(btn.dataset.oi);
                state.answers = state.answers || {};
                state.answers[q.uid] = Object.assign(state.answers[q.uid] || {}, { selected: oi });
                saveState(); renderQuestions();
              };
            });
          } else {
            const ta = card.querySelector('textarea');
            const revBtn = card.querySelector('button[data-reveal]');
            const rBox = card.querySelector('div[data-rubric]');
            const se = card.querySelector('div[data-selfeval]');
            rBox.style.display = 'none';
            se.style.display = 'none';
            const rubricHtml = (q.modelAnswer ? '✅ Model Answer:\n' + q.modelAnswer : '') + (q.rubric ? '\n\n📋 Marking Rubric:\n' + (Array.isArray(q.rubric) ? q.rubric.join('\n') : q.rubric) : '');
            ta.addEventListener('input', function () {
              state.answers = state.answers || {};
              state.answers[q.uid] = state.answers[q.uid] || {};
              state.answers[q.uid].text = ta.value;
              saveState(); renderSidebar();
            });
            // rubric hidden by default until user clicks Show Model Answer
            revBtn.onclick = function () {
              rBox.style.display = 'block'; rBox.textContent = rubricHtml; se.style.display = 'flex';
              state.answers[q.uid] = Object.assign(state.answers[q.uid] || {}, { revealed: true });
              saveState();
            };
            const maxM = Number(q.marks) || 1;
            const step = maxM >= 5 ? 1 : 0.5;
            for (let m = 0; m <= maxM; m += step) {
              const b = document.createElement('button');
              b.type = 'button';
              b.textContent = m + '/' + maxM;
              b.style.cssText = 'background:var(--btn-secondary-bg);border:1px solid var(--accent-color);color:var(--accent-color);padding:5px 11px;border-radius:6px;cursor:pointer;font-size:0.85rem;';
              if (qState.selfMarks === m) { b.style.background = 'var(--accent-color)'; b.style.color = '#0b130e'; b.style.fontWeight = '700'; }
              b.onclick = function () {
                se.querySelectorAll('button').forEach(function (x) { x.style.background = 'var(--btn-secondary-bg)'; x.style.color = 'var(--accent-color)'; x.style.fontWeight = 'normal'; });
                b.style.background = 'var(--accent-color)'; b.style.color = '#0b130e'; b.style.fontWeight = '700';
                state.answers[q.uid] = Object.assign(state.answers[q.uid] || {}, { selfMarks: m, earned: m });
                saveState(); renderSidebar();
              };
              se.appendChild(b);
            }
          }
        });
        tabsEl.querySelectorAll('button').forEach(function (tb) {
          tb.style.background = Number(tb.dataset.sec) === activeSec ? 'var(--accent-color)' : 'var(--btn-secondary-bg)';
          tb.style.color = Number(tb.dataset.sec) === activeSec ? '#0b130e' : 'var(--text-color)';
          tb.onclick = function () { activeSec = Number(tb.dataset.sec); renderQuestions(); };
        });
        renderSidebar();
      }

      function fmt(t) {
        const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
        return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
      }
      function updateTimer() {
        const el = document.getElementById('ip-timer');
        if (el) el.textContent = fmt(Math.max(0, timeLeft));
      }
      document.getElementById('ip-pause').onclick = function () {
        paused = !paused;
        document.getElementById('ip-pause').textContent = paused ? 'Resume' : 'Pause';
        state.paused = paused; saveState();
      };
      if (paused) document.getElementById('ip-pause').textContent = 'Resume';
      updateTimer();
      const timerId = setInterval(function () {
        if (paused) return;
        if (timeLeft > 0) {
          timeLeft--;
          state.timeLeft = timeLeft;
          if (timeLeft % 10 === 0) saveState();
          updateTimer();
        }
      }, 1000);

      document.getElementById('ip-reset').onclick = function () {
        if (confirm('Reset this board paper?')) {
          localStorage.removeItem(stateKey);
          openBoardExamInPage(file, key);
        }
      };
      document.getElementById('ip-submit').onclick = function () {
        if (!confirm('Submit board paper now?')) return;
        clearInterval(timerId);
        state.submitted = true;
        state.answers = state.answers || {};
        questions.forEach(function (q) {
          const a = state.answers[q.uid] || {};
          if (Array.isArray(q.options) && q.options.length && a.selected !== undefined) {
            a.earned = (a.selected === Number(q.answer)) ? (Number(q.marks) || 1) : 0;
            state.answers[q.uid] = a;
          }
        });
        saveState();
        renderQuestions();
        const resEl = document.getElementById('ip-result');
        let totalEarned = 0;
        const secStats = tabs.map(function (t, si) {
          const qs = questions.filter(function (q) { return q.secIndex === si; });
          let earned = 0;
          const max = qs.reduce(function (s, q) { return s + (Number(q.marks) || 1); }, 0);
          qs.forEach(function (q) {
            const a = (state.answers || {})[q.uid] || {};
            if (Array.isArray(q.options) && q.options.length) {
              if (a.selected !== undefined && a.selected === Number(q.answer)) earned += Number(q.marks) || 1;
            } else if (typeof a.selfMarks === 'number') earned += a.selfMarks;
          });
          totalEarned += earned;
          return { name: t.label, earned: earned, max: max };
        });
        const pct = totalMarks ? ((totalEarned / totalMarks) * 100).toFixed(1) : '0.0';
        resEl.style.display = 'block';
        const weak = secStats.slice().sort(function (a, b) {
          return (a.max ? a.earned / a.max : 0) - (b.max ? b.earned / b.max : 0);
        });
        resEl.innerHTML = '<h2 style="margin:0 0 6px;color:var(--accent-color);">Board Paper Result</h2><div style="font-size:2.2rem;font-weight:800;color:var(--accent-color);margin:6px 0;">' + totalEarned + ' / ' + totalMarks + ' <span style="font-size:1rem;color:var(--text-color);">(' + pct + '%)</span></div>' +
          '<table style="width:100%;border-collapse:collapse;margin-top:12px;"><thead><tr><th style="border-bottom:1px solid var(--border-color);padding:8px 10px;text-align:left;color:var(--accent-color);">Section</th><th style="border-bottom:1px solid var(--border-color);padding:8px 10px;text-align:left;color:var(--accent-color);">Marks</th><th style="border-bottom:1px solid var(--border-color);padding:8px 10px;text-align:left;color:var(--accent-color);">Max</th></tr></thead><tbody>' + secStats.map(function (s) {
            return '<tr><td style="border-bottom:1px solid var(--border-color);padding:8px 10px;">' + escHtml(s.name) + '</td><td style="border-bottom:1px solid var(--border-color);padding:8px 10px;">' + s.earned + '</td><td style="border-bottom:1px solid var(--border-color);padding:8px 10px;">' + s.max + '</td></tr>';
          }).join('') + '</tbody></table>' +
          '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">' +
          '<button type="button" id="ip-save-report" style="background:var(--accent-color);color:#0b130e;border:none;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Save to Board Report Card</button>' +
          '<button type="button" id="ip-review-btn" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">🔍 Review Answers &amp; Weak Areas</button>' +
          '</div>';
        resEl.scrollIntoView({ behavior: 'smooth' });

        document.getElementById('ip-review-btn').onclick = function () {
          const old = document.getElementById('ip-review-box');
          if (old) { old.remove(); return; }
          const box = document.createElement('div');
          box.id = 'ip-review-box';
          box.style.cssText = 'margin-top:18px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:16px;';
          let html = '<h3 style="color:var(--accent-color);margin:0 0 8px;">Weak Section Priority</h3><ul style="color:var(--text-color);margin:0 0 16px;padding-left:20px;">';
          weak.forEach(function (s) {
            const pctSec = s.max ? ((s.earned / s.max) * 100).toFixed(0) : 0;
            html += '<li>' + escHtml(s.name) + ' — ' + s.earned + '/' + s.max + ' (' + pctSec + '%)</li>';
          });
          html += '</ul><h3 style="color:var(--accent-color);margin:0 0 8px;">Question-by-Question Review</h3>';
          questions.forEach(function (q) {
            const st = (state.answers || {})[q.uid] || {};
            const isMCQ = Array.isArray(q.options) && q.options.length;
            const correctIdx = Number(q.answer);
            let status = 'Not attempted';
            if (isMCQ && st.selected !== undefined) {
              status = st.selected === correctIdx ? '✅ Correct' : '❌ Wrong (you chose ' + String.fromCharCode(65 + st.selected) + ', correct ' + String.fromCharCode(65 + correctIdx) + ')';
            } else if (!isMCQ && typeof st.selfMarks === 'number') {
              status = 'Self-evaluated: ' + st.selfMarks + '/' + (q.marks || 1);
            }
            html += '<div style="border-top:1px solid var(--border-color);padding:12px 0;">' +
              '<div style="font-weight:700;color:var(--accent-color);">Q ' + q.uid.replace('_', '.') + ' [' + (q.marks || 1) + 'M] — ' + status + '</div>' +
              '<div style="white-space:pre-line;margin:6px 0;color:var(--text-color);">' + escHtml(q.question || '') + '</div>';
            if (isMCQ) {
              html += '<div style="color:var(--text-color);">Correct answer: <b>' + String.fromCharCode(65 + correctIdx) + '. ' + escHtml(q.options[correctIdx]) + '</b></div>';
              if (q.explanation) html += '<div style="color:var(--text-color);margin-top:4px;">Explanation: ' + escHtml(q.explanation) + '</div>';
            } else {
              if (st.text && st.text.trim()) html += '<div style="color:var(--text-color);margin-top:6px;"><b>Your answer:</b>\n' + escHtml(st.text) + '</div>';
              if (q.modelAnswer) html += '<div style="white-space:pre-line;color:var(--text-color);margin-top:6px;"><b>Model Answer:</b>\n' + escHtml(q.modelAnswer) + '</div>';
              if (q.rubric) html += '<div style="white-space:pre-line;color:var(--text-color);margin-top:4px;"><b>Rubric:</b>\n' + escHtml(Array.isArray(q.rubric) ? q.rubric.join('\n') : q.rubric) + '</div>';
            }
            html += '</div>';
          });
          box.innerHTML = html;
          resEl.appendChild(box);
          box.scrollIntoView({ behavior: 'smooth' });
        };
        document.getElementById('ip-save-report').onclick = function () {
          let sc = {};
          try { sc = JSON.parse(localStorage.getItem('sb_board_scores') || '{}'); } catch (e) {}
          sc[key] = { title: paper.title || key, earned: totalEarned, max: totalMarks, pct: Number(pct), date: new Date().toISOString() };
          try { localStorage.setItem('sb_board_scores', JSON.stringify(sc)); } catch (e) {}
          alert('Saved! ' + totalEarned + '/' + totalMarks);
        };
      };

      renderQuestions();
    }).catch(function (err) {
      content.innerHTML = '<div class="section-card"><p>Error: ' + err.message + '</p></div>';
    });
  };

  window.openFullMockInPage = function (file, key) {
    const content = document.getElementById('content') || document.getElementById('study-content');
    if (!content) return;
    try { history.pushState({ level: 'mock', file, key }, '', '#mock=' + encodeURIComponent(file) + '&mockKey=' + encodeURIComponent(key)); } catch (e) {}
    content.innerHTML = '<div class="section-card"><p>Loading mock test...</p></div>';

    loadScriptOnce(file).then(function () {
      const paper = window[key];
      if (!paper) {
        content.innerHTML = '<div class="section-card"><p>Mock data not found: ' + key + '</p></div>';
        return;
      }
      content.innerHTML = '<div class="section-card" style="padding:20px;">' +
        '<button type="button" id="ip-fm-back" style="margin-bottom:12px;background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Back to Dashboard</button>' +
        '<h2>' + escHtml(paper.title || key) + '</h2>' +
        '<p><em>' + escHtml(paper.disclaimer || '') + '</em></p>' +
        '<p><strong>Total Marks:</strong> ' + (paper.totalMarks || 80) + ' | <strong>Time:</strong> ' + (paper.durationMinutes || 180) + ' minutes</p>' +
        '<button type="button" id="ip-fm-start" style="background:var(--accent-color);color:#0b130e;border:none;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Start Paper</button>' +
        '<div id="ip-fm-timer" style="font-weight:bold;margin:10px 0;"></div><div id="ip-fm-body"></div></div>';
      document.getElementById('ip-fm-back').onclick = function () {
        if (typeof switchLevel === 'function') switchLevel('class', 'class10');
        else if (typeof renderClassView === 'function') renderClassView();
      };
      const startBtn = document.getElementById('ip-fm-start');
      const timerEl = document.getElementById('ip-fm-timer');
      const bodyEl = document.getElementById('ip-fm-body');
      let timeLeft = (paper.durationMinutes || 180) * 60;
      let timerId = null;
      startBtn.onclick = function () {
        startBtn.style.display = 'none';
        timerEl.textContent = 'Time left: ' + Math.floor(timeLeft / 60) + ':' + String(timeLeft % 60).padStart(2, '0');
        timerId = setInterval(function () {
          timeLeft--;
          timerEl.textContent = 'Time left: ' + Math.floor(timeLeft / 60) + ':' + String(timeLeft % 60).padStart(2, '0');
          if (timeLeft <= 0) clearInterval(timerId);
        }, 1000);
        let html = '';
        const allQ = [];
        (paper.sections || []).forEach(function (sec) {
          html += '<div class="section-card" style="margin-bottom:20px;"><h3>' + escHtml(sec.name || '') + '</h3>';
          (sec.questions || []).forEach(function (q, i) {
            allQ.push(q);
            html += '<div class="quiz-item" data-qidx="' + (allQ.length - 1) + '" style="margin-bottom:14px;"><p class="question"><strong>' + (i + 1) + '.</strong> ' + escHtml(q.question || '') + ' <em>(' + (q.marks || 1) + ' mark)</em></p>';
            if (Array.isArray(q.options) && q.options.length) {
              html += '<div class="quiz-options">' + q.options.map(function (o, oi) {
                return '<button type="button" class="mcq-option" data-oi="' + oi + '">' + escHtml(o) + '</button>';
              }).join('') + '</div><div class="fill-result"></div>';
            } else {
              html += '<div style="margin-top:6px;"><button type="button" class="ip-fm-showans" style="background:var(--btn-secondary-bg);color:var(--text-color);border:1px solid var(--border-color);border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;">Show Model Answer</button><div class="fill-result" style="white-space:pre-line;margin-top:6px;"></div></div>';
            }
            html += '</div>';
          });
          html += '</div>';
        });
        html += '<button type="button" id="ip-fm-submit" style="background:var(--accent-color);color:#0b130e;border:none;border-radius:8px;padding:10px 18px;font-weight:700;cursor:pointer;">Submit Mock</button>';
        bodyEl.innerHTML = html;
        bodyEl.querySelectorAll('.mcq-option').forEach(function (b) {
          b.onclick = function () {
            const item = b.closest('.quiz-item');
            item.querySelectorAll('.mcq-option').forEach(function (x) { x.classList.remove('selected'); });
            b.classList.add('selected');
          };
        });
        bodyEl.querySelectorAll('.ip-fm-showans').forEach(function (b) {
          b.onclick = function () {
            const item = b.closest('.quiz-item');
            const idx = Number(item.dataset.qidx);
            const fb = item.querySelector('.fill-result');
            fb.textContent = (allQ[idx] && allQ[idx].answer) || 'No model answer.';
          };
        });
        document.getElementById('ip-fm-submit').onclick = function () {
          if (timerId) clearInterval(timerId);
          let score = 0;
          bodyEl.querySelectorAll('.quiz-item').forEach(function (item) {
            const idx = Number(item.dataset.qidx);
            const q = allQ[idx];
            const sel = item.querySelector('.mcq-option.selected');
            const fb = item.querySelector('.fill-result');
            if (q && Array.isArray(q.options) && q.options.length) {
              if (sel) {
                const oi = Number(sel.dataset.oi);
                if (oi === Number(q.correct)) { score += (q.marks || 1); fb.className = 'fill-result correct'; fb.textContent = '✅ Correct! ' + (q.explanation || ''); }
                else { fb.className = 'fill-result wrong'; fb.textContent = '❌ Wrong. ' + (q.explanation || ''); }
              }
            }
          });
          timerEl.textContent = 'Auto-scored MCQ marks: ' + score;
        };
      };
    }).catch(function (err) {
      content.innerHTML = '<div class="section-card"><p>Error: ' + err.message + '</p></div>';
    });
  };

  console.log('StudyBridge in-page runners READY:', typeof window.openBoardExamInPage, typeof window.openFullMockInPage);
})();









