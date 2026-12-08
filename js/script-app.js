/* ==========================================================================
   Toán 11 GDPT 2018 — Teacher Speaker Script Engine (iPhone 14 Ready)
   Syncs 1-to-1 with window.SLIDES_DATA + window.SPEAKER_SCRIPTS
   ========================================================================== */

(function () {
  const slides = window.SLIDES_DATA || [];
  const scripts = window.SPEAKER_SCRIPTS || [];
  if (!slides.length || !scripts.length) return;

  const scriptById = new Map(scripts.map((s) => [s.id, s]));
  const THEORY_COUNT = slides.filter((s) => s.kind === 'theory').length;
  const PRACTICE_COUNT = slides.filter((s) => s.kind === 'practice').length;

  const FONT_STEPS = [14, 15.5, 17, 18.5];

  const STORAGE_KEYS = {
    slide: 'toan11_hk1_script_idx_v3',
    theme: 'toan11_hk1_theme',
    view: 'toan11_hk1_desktop_view',
    fontIdx: 'toan11_hk1_script_font_idx_v2'
  };

  /* DOM References */
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const appShell = document.getElementById('appShell');
  const gvBadge = document.getElementById('gvBadge');
  const slideStage = document.getElementById('slideStage');
  const scriptContent = document.getElementById('scriptContent');
  const progressFill = document.getElementById('progressFill');
  const footerChapter = document.getElementById('footerChapter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const footerCenterBtn = document.getElementById('footerCenterBtn');

  const fontDecBtn = document.getElementById('fontDecBtn');
  const fontIncBtn = document.getElementById('fontIncBtn');
  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  const desktopThemeBtn = document.getElementById('desktopThemeBtn');
  const viewModeBtn = document.getElementById('viewModeBtn');
  const viewModeText = document.getElementById('viewModeText');
  const deviceLabel = document.getElementById('deviceLabel');

  const timerReadout = document.getElementById('timerReadout');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');
  const openSlideLink = document.getElementById('openSlideLink');
  const desktopStudentLink = document.getElementById('desktopStudentLink');
  const tocStudentLink = document.getElementById('tocStudentLink');

  const tocBtn = document.getElementById('tocBtn');
  const tocCloseBtn = document.getElementById('tocCloseBtn');
  const tocOverlay = document.getElementById('tocOverlay');
  const tocDrawer = document.getElementById('tocDrawer');
  const tocList = document.getElementById('tocList');
  const tocSubtitle = document.getElementById('tocSubtitle');
  const tocTabBtns = document.querySelectorAll('.toc-tab[data-toc-filter]');

  /* State */
  let currentIndex = 0;
  let isTocOpen = false;
  let tocFilter = 'all';
  let fontIdx = 1; // Default 15.5px
  let elapsedSeconds = 0;
  let timerHandle = null;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function safeGet(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* Ignore storage errors in private mode */
    }
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  const KATEX_OPTIONS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false },
      { left: '\\(', right: '\\)', display: false },
      { left: '\\[', right: '\\]', display: true }
    ],
    throwOnError: false,
    strict: 'ignore'
  };

  function renderMath(targetEl) {
    if (!targetEl) return;
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(targetEl, KATEX_OPTIONS);
    }
  }

  /* ------------------------------------------------------------------------
     Theme, Desktop Frame & Font Size (A- / A+)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isDark ? '#0B1120' : '#F8FAFC');
    }
    if (desktopThemeBtn) {
      const icon = desktopThemeBtn.querySelector('.theme-icon');
      const label = desktopThemeBtn.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
    }
    safeSet(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function applyDesktopView(mode) {
    const isFull = mode === 'full';
    appShell.classList.toggle('fullscreen-mode', isFull);
    if (viewModeText) {
      viewModeText.textContent = isFull ? 'Khung iPhone 14' : 'Toàn màn hình';
    }
    if (deviceLabel) {
      deviceLabel.textContent = isFull ? 'Kịch bản GV · Toàn màn hình' : 'Kịch bản Giáo viên · iPhone 14';
    }
    safeSet(STORAGE_KEYS.view, isFull ? 'full' : 'frame');
  }

  function toggleDesktopView() {
    const isFull = appShell.classList.contains('fullscreen-mode');
    applyDesktopView(isFull ? 'frame' : 'full');
  }

  function applyFontIndex(nextIdx) {
    fontIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, nextIdx));
    htmlEl.style.setProperty('--script-font-size', `${FONT_STEPS[fontIdx]}px`);
    if (fontDecBtn) fontDecBtn.disabled = fontIdx === 0;
    if (fontIncBtn) fontIncBtn.disabled = fontIdx === FONT_STEPS.length - 1;
    safeSet(STORAGE_KEYS.fontIdx, String(fontIdx));
  }

  /* ------------------------------------------------------------------------
     Stopwatch (Teacher Pacing Tool)
     ------------------------------------------------------------------------ */
  function updateTimerUi() {
    const mins = Math.floor(elapsedSeconds / 60);
    const secs = elapsedSeconds % 60;
    if (timerReadout) {
      timerReadout.textContent = `${pad2(mins)}:${pad2(secs)}`;
      timerReadout.classList.toggle('running', Boolean(timerHandle));
    }
    if (timerToggleBtn) {
      timerToggleBtn.textContent = timerHandle ? 'Dừng' : 'Bắt đầu';
    }
  }

  function toggleTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    } else {
      timerHandle = setInterval(() => {
        elapsedSeconds += 1;
        updateTimerUi();
      }, 1000);
    }
    updateTimerUi();
  }

  function resetTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    elapsedSeconds = 0;
    updateTimerUi();
  }

  /* ------------------------------------------------------------------------
     Table of Contents Drawer (3 Filter Tabs)
     ------------------------------------------------------------------------ */
  function syncDynamicTocMeta() {
    if (tocSubtitle) {
      tocSubtitle.textContent = `${slides.length} slide · ${THEORY_COUNT} I Do · ${PRACTICE_COUNT} Thực hành`;
    }
    tocTabBtns.forEach((btn) => {
      const f = btn.dataset.tocFilter;
      if (f === 'all') btn.textContent = `Tất cả (${slides.length})`;
      else if (f === 'theory') btn.textContent = `I Do · Giảng bài (${THEORY_COUNT})`;
      else if (f === 'practice') btn.textContent = `Thực hành (${PRACTICE_COUNT})`;
    });
  }

  function setTocFilter(filter) {
    tocFilter = filter;
    tocTabBtns.forEach((btn) => {
      const active = btn.dataset.tocFilter === filter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    buildToc();
    updateTocActive();
  }

  function buildToc() {
    const groups = [];
    const map = new Map();

    slides.forEach((slide, index) => {
      if (tocFilter === 'theory' && slide.kind !== 'theory') return;
      if (tocFilter === 'practice' && slide.kind !== 'practice') return;

      if (!map.has(slide.group)) {
        const entry = { name: slide.group, items: [] };
        map.set(slide.group, entry);
        groups.push(entry);
      }
      map.get(slide.group).items.push({ slide, index });
    });

    tocList.innerHTML = groups
      .map(
        (group) => `
        <section class="toc-group">
          <div class="toc-group-label">${group.name}</div>
          <div class="toc-group-items">
            ${group.items
              .map(({ slide, index }) => {
                const sp = scriptById.get(slide.id);
                const dur = sp && sp.duration ? ` · ${sp.duration}` : '';
                return `
              <button type="button" class="toc-item" data-slide-index="${index}">
                <span class="toc-num">${pad2(slide.id)}</span>
                <span class="toc-text-wrap">
                  ${
                    slide.kind === 'practice'
                      ? `<span class="toc-practice-pill">Thực hành${dur}</span>`
                      : `<span class="toc-ido-pill">I Do${dur}</span>`
                  }
                  <span class="toc-text">${slide.tocTitle}</span>
                </span>
              </button>`;
              })
              .join('')}
          </div>
        </section>`
      )
      .join('');
  }

  function updateTocActive() {
    const items = tocList.querySelectorAll('.toc-item');
    items.forEach((item) => {
      const idx = Number(item.dataset.slideIndex);
      item.classList.toggle('active', idx === currentIndex);
    });
  }

  function openToc() {
    isTocOpen = true;
    tocOverlay.hidden = false;
    requestAnimationFrame(() => {
      tocOverlay.classList.add('open');
      tocDrawer.classList.add('open');
    });
    tocDrawer.setAttribute('aria-hidden', 'false');
    tocBtn.setAttribute('aria-expanded', 'true');

    const activeItem = tocList.querySelector('.toc-item.active');
    if (activeItem) {
      activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function closeToc() {
    if (!isTocOpen) return;
    isTocOpen = false;
    tocOverlay.classList.remove('open');
    tocDrawer.classList.remove('open');
    tocDrawer.setAttribute('aria-hidden', 'true');
    tocBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!isTocOpen) tocOverlay.hidden = true;
    }, 220);
  }

  /* ------------------------------------------------------------------------
     Render Script Slide
     ------------------------------------------------------------------------ */
  function buildAnswerKeyHtml(answerKey) {
    if (!Array.isArray(answerKey) || !answerKey.length) return '';
    const rows = answerKey
      .map(
        (row) => `
        <div class="sp-key-item">
          <div class="sp-key-top">
            <span class="sp-key-label">${row.label}</span>
            <span class="sp-key-ans">${row.answer}</span>
          </div>
          ${row.watch ? `<div class="sp-key-watch"><strong>Lưu ý lỗi HS:</strong> ${row.watch}</div>` : ''}
        </div>`
      )
      .join('');

    return `
      <section class="sp-card sp-key-card">
        <div class="sp-card-head">✅ Chốt đáp án nhanh (chỉ Giáo viên xem)</div>
        <div class="sp-key-list">${rows}</div>
      </section>`;
  }

  function renderScriptSlide(index, options = {}) {
    const safeIdx = Math.max(0, Math.min(slides.length - 1, index));
    currentIndex = safeIdx;
    const slide = slides[safeIdx];
    const sp = scriptById.get(slide.id);
    if (!sp) return;

    const isPractice = slide.kind === 'practice';

    /* Update chrome */
    if (gvBadge) {
      gvBadge.textContent = `GV · ${pad2(slide.id)}/${pad2(slides.length)}`;
      gvBadge.classList.toggle('is-practice', isPractice);
    }
    if (footerChapter) {
      footerChapter.textContent = slide.shortChapter;
    }
    if (progressFill) {
      progressFill.style.width = `${((safeIdx + 1) / slides.length) * 100}%`;
    }
    prevBtn.disabled = safeIdx === 0;
    nextBtn.disabled = safeIdx === slides.length - 1;

    /* Sync links to exact student slide */
    const studentHref = `index.html#slide-${slide.id}`;
    if (openSlideLink) openSlideLink.setAttribute('href', studentHref);
    if (desktopStudentLink) desktopStudentLink.setAttribute('href', studentHref);
    if (tocStudentLink) tocStudentLink.setAttribute('href', studentHref);

    /* Build 5 scannable speaker cards */
    const sayHtml = (sp.say || []).map((para) => `<p>${para}</p>`).join('');

    const html = `
      <div class="sp-title-block">
        <div class="slide-kicker">${slide.group} · Slide ${pad2(slide.id)}/${pad2(slides.length)}</div>
        <h2 class="slide-title">${slide.tocTitle}</h2>
        <div class="sp-meta-row">
          <span class="sp-duration-pill">⏱ ${sp.duration}</span>
          <span class="sp-kind-pill ${isPractice ? 'practice' : ''}">${sp.phase}</span>
        </div>
      </div>

      <section class="sp-card sp-goal-card">
        <div class="sp-card-head">🎯 Mục tiêu học sinh đạt được</div>
        <p>${sp.goal}</p>
      </section>

      <section class="sp-card sp-voice-card">
        <div class="sp-card-head">🎙️ Lời giảng mẫu (Văn nói tự nhiên)</div>
        <div class="sp-voice-paragraphs">${sayHtml}</div>
      </section>

      <section class="sp-card sp-cue-card">
        <div class="sp-card-head">👉 Thao tác bảng / slide</div>
        <p>${sp.action}</p>
      </section>

      <section class="sp-card sp-ask-card">
        <div class="sp-card-head">💬 Hỏi lớp (CFU 30 giây)</div>
        <p>${sp.cfu}</p>
      </section>

      ${buildAnswerKeyHtml(sp.answerKey)}
    `;

    scriptContent.style.animation = 'none';
    scriptContent.innerHTML = html;
    void scriptContent.offsetWidth;
    scriptContent.style.animation = '';

    slideStage.scrollTop = 0;
    renderMath(scriptContent);
    updateTocActive();
    safeSet(STORAGE_KEYS.slide, String(safeIdx));

    if (!options.skipHash) {
      const targetHash = `#slide-${slide.id}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.replaceState(null, '', targetHash);
        } catch (_) {
          /* Ignore file:// history restrictions */
        }
      }
    }
  }

  function goNext() {
    if (currentIndex < slides.length - 1) renderScriptSlide(currentIndex + 1);
  }

  function goPrev() {
    if (currentIndex > 0) renderScriptSlide(currentIndex - 1);
  }

  /* ------------------------------------------------------------------------
     Touch Swipe Navigation (with horizontal scroll guard)
     ------------------------------------------------------------------------ */
  let touchStartX = 0;
  let touchStartY = 0;
  let ignoreSwipe = false;

  function isInsideScrollableBox(target) {
    let el = target;
    while (el && el !== slideStage) {
      if (el.matches && el.matches('.sp-card, .sp-key-item, .katex-display')) {
        if (el.scrollWidth > el.clientWidth + 2) return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  slideStage.addEventListener(
    'touchstart',
    (e) => {
      if (isTocOpen || e.touches.length !== 1) {
        ignoreSwipe = true;
        return;
      }
      ignoreSwipe = isInsideScrollableBox(e.target);
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  slideStage.addEventListener(
    'touchend',
    (e) => {
      if (ignoreSwipe || isTocOpen || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0) goNext();
        else goPrev();
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  if (fontDecBtn) fontDecBtn.addEventListener('click', () => applyFontIndex(fontIdx - 1));
  if (fontIncBtn) fontIncBtn.addEventListener('click', () => applyFontIndex(fontIdx + 1));

  mobileThemeBtn.addEventListener('click', toggleTheme);
  if (desktopThemeBtn) desktopThemeBtn.addEventListener('click', toggleTheme);
  if (viewModeBtn) viewModeBtn.addEventListener('click', toggleDesktopView);

  if (timerToggleBtn) timerToggleBtn.addEventListener('click', toggleTimer);
  if (timerResetBtn) timerResetBtn.addEventListener('click', resetTimer);

  tocBtn.addEventListener('click', () => {
    if (isTocOpen) closeToc();
    else openToc();
  });
  footerCenterBtn.addEventListener('click', openToc);
  tocCloseBtn.addEventListener('click', closeToc);
  tocOverlay.addEventListener('click', closeToc);

  tocTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTocFilter(btn.dataset.tocFilter || 'all');
    });
  });

  tocList.addEventListener('click', (e) => {
    const item = e.target.closest('.toc-item');
    if (!item) return;
    const idx = Number(item.dataset.slideIndex);
    if (!Number.isNaN(idx)) {
      renderScriptSlide(idx);
      closeToc();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isTocOpen) {
      closeToc();
      return;
    }
    if (isTocOpen) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      renderScriptSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      renderScriptSlide(slides.length - 1);
    }
  });

  /* ------------------------------------------------------------------------
     Initial Boot & Deep-link Support (#slide-N)
     ------------------------------------------------------------------------ */
  function getInitialSlideIndex() {
    const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
    if (hashMatch) {
      const id = Number(hashMatch[1]);
      if (id >= 1 && id <= slides.length) return id - 1;
    }
    const saved = Number(safeGet(STORAGE_KEYS.slide, '0'));
    if (!Number.isNaN(saved) && saved >= 0 && saved < slides.length) return saved;
    return 0;
  }

  applyTheme(safeGet(STORAGE_KEYS.theme, 'light'));
  applyDesktopView(safeGet(STORAGE_KEYS.view, 'frame'));
  applyFontIndex(Number(safeGet(STORAGE_KEYS.fontIdx, '1')));
  updateTimerUi();
  syncDynamicTocMeta();
  buildToc();
  renderScriptSlide(getInitialSlideIndex(), { skipHash: true });

  window.addEventListener('load', () => {
    renderMath(scriptContent);
  });

  window.addEventListener('hashchange', () => {
    const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
    if (hashMatch) {
      const id = Number(hashMatch[1]);
      if (id >= 1 && id <= slides.length && id - 1 !== currentIndex) {
        renderScriptSlide(id - 1, { skipHash: true });
      }
    }
  });
})();
