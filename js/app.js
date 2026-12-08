/* ==========================================================================
   Toán 11 GDPT 2018 — Interactive Slide & Practice Engine (iPhone 14 Ready)
   ========================================================================== */

(function () {
  const slides = window.SLIDES_DATA || [];
  if (!slides.length) return;

  function collectGradedFromSlides(slideList) {
    const found = [];
    const seen = new Set();
    const regex = /class="[^"]*\b(mcq-card|tf-card|sa-card)\b[^"]*"[^>]*data-qid="([^"]+)"/g;
    slideList.forEach((s) => {
      const html = s && s.html ? s.html : '';
      let m;
      while ((m = regex.exec(html)) !== null) {
        const cls = m[1];
        const qid = m[2];
        if (!seen.has(qid)) {
          seen.add(qid);
          const type = cls === 'mcq-card' ? 'mcq' : cls === 'tf-card' ? 'tf' : 'sa';
          found.push({ id: qid, type });
        }
      }
    });
    return found;
  }

  const scannedGraded = collectGradedFromSlides(slides);
  const practiceMeta = (window.PRACTICE_META && Array.isArray(window.PRACTICE_META.gradedIds) && window.PRACTICE_META.gradedIds.length === scannedGraded.length)
    ? window.PRACTICE_META
    : { gradedIds: scannedGraded, totalGraded: scannedGraded.length };
  const TOTAL_GRADED = practiceMeta.gradedIds.length;
  const THEORY_COUNT = slides.filter((s) => s.kind === 'theory').length;
  const PRACTICE_COUNT = slides.filter((s) => s.kind === 'practice').length;

  const STORAGE_KEYS = {
    slide: 'toan11_hk1_slide_idx_v3',
    theme: 'toan11_hk1_theme',
    view: 'toan11_hk1_desktop_view',
    checklist: 'toan11_hk1_checklist_v2',
    practice: 'toan11_hk1_practice_v3'
  };

  /* DOM References */
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const appShell = document.getElementById('appShell');
  const topicBadge = document.getElementById('topicBadge');
  const slideCounter = document.getElementById('slideCounter');
  const slideStage = document.getElementById('slideStage');
  const slideContent = document.getElementById('slideContent');
  const progressFill = document.getElementById('progressFill');
  const footerChapter = document.getElementById('footerChapter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const footerCenterBtn = document.getElementById('footerCenterBtn');

  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  const desktopThemeBtn = document.getElementById('desktopThemeBtn');
  const viewModeBtn = document.getElementById('viewModeBtn');
  const viewModeText = document.getElementById('viewModeText');
  const deviceLabel = document.getElementById('deviceLabel');

  const tocBtn = document.getElementById('tocBtn');
  const tocCloseBtn = document.getElementById('tocCloseBtn');
  const tocOverlay = document.getElementById('tocOverlay');
  const tocDrawer = document.getElementById('tocDrawer');
  const tocList = document.getElementById('tocList');
  const tocSubtitle = document.getElementById('tocSubtitle');
  const tocTabBtns = document.querySelectorAll('.toc-tab[data-toc-filter]');
  const tocScoreVal = document.getElementById('tocScoreVal');
  const tocResetPracticeBtn = document.getElementById('tocResetPracticeBtn');

  function syncDynamicTocMeta() {
    if (tocSubtitle) {
      tocSubtitle.textContent = `${slides.length} slide · ${THEORY_COUNT} Giảng bài · ${PRACTICE_COUNT} Thực hành`;
    }
    tocTabBtns.forEach((btn) => {
      const f = btn.dataset.tocFilter;
      if (f === 'all') btn.textContent = `Tất cả (${slides.length})`;
      else if (f === 'theory') btn.textContent = `Giảng bài · I Do (${THEORY_COUNT})`;
      else if (f === 'practice') btn.textContent = `Thực hành · Làm ngay (${PRACTICE_COUNT})`;
    });
  }

  /* State */
  let currentIndex = 0;
  let isTocOpen = false;
  let tocFilter = 'all';
  let checklistState = loadChecklist();
  let practiceState = loadPracticeState();

  /* ------------------------------------------------------------------------
     Helpers: Storage, Formatting & Numeric Answer Parser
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
      /* Ignore private-mode storage errors */
    }
  }

  function loadChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.checklist);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 6) return parsed.map(Boolean);
      }
    } catch (_) {
      /* Fallback */
    }
    return [false, false, false, false, false, false];
  }

  function saveChecklist() {
    safeSet(STORAGE_KEYS.checklist, JSON.stringify(checklistState));
  }

  function loadPracticeState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.practice);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {
      /* Fallback */
    }
    return {};
  }

  function savePracticeState() {
    safeSet(STORAGE_KEYS.practice, JSON.stringify(practiceState));
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function parseNumericAnswer(raw) {
    if (typeof raw !== 'string') return NaN;
    const cleaned = raw
      .trim()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/[−–—]/g, '-');
    if (!cleaned) return NaN;

    if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(cleaned)) {
      const [numStr, denStr] = cleaned.split('/');
      const num = Number(numStr);
      const den = Number(denStr);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return NaN;
      return num / den;
    }

    if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(cleaned)) return NaN;
    const val = Number(cleaned);
    return Number.isFinite(val) ? val : NaN;
  }

  function getTfOfficialScore(rightCount) {
    const map = { 0: '0,00', 1: '0,10', 2: '0,25', 3: '0,50', 4: '1,00' };
    return map[rightCount] || '0,00';
  }

  /* ------------------------------------------------------------------------
     KaTeX Rendering (Resilient to deferred script loading)
     ------------------------------------------------------------------------ */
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
     Theme (Light / Dark) & Desktop View Mode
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
      deviceLabel.textContent = isFull ? 'Mở rộng · Toàn màn hình' : 'iPhone 14 · 390×844';
    }
    safeSet(STORAGE_KEYS.view, isFull ? 'full' : 'frame');
  }

  function toggleDesktopView() {
    const isFull = appShell.classList.contains('fullscreen-mode');
    applyDesktopView(isFull ? 'frame' : 'full');
  }

  /* ------------------------------------------------------------------------
     Practice Score Summary (Synced between TOC Bar & Slide 36 Dashboard)
     ------------------------------------------------------------------------ */
  function computePracticeStats() {
    const total = TOTAL_GRADED;
    let correct = 0;
    let attempted = 0;

    practiceMeta.gradedIds.forEach(({ id }) => {
      const entry = practiceState[id];
      if (!entry) return;
      if (entry.type === 'mcq' && typeof entry.choice === 'number') {
        attempted += 1;
        if (entry.correct) correct += 1;
      } else if (entry.type === 'sa' && entry.graded) {
        attempted += 1;
        if (entry.correct) correct += 1;
      } else if (entry.type === 'tf' && entry.graded) {
        attempted += 1;
        if (entry.correct) correct += 1;
      }
    });

    return { total, correct, attempted };
  }

  function updateScoreDisplays() {
    const { total, correct, attempted } = computePracticeStats();
    if (tocScoreVal) {
      tocScoreVal.textContent = `${correct} / ${total} câu đúng`;
    }

    const summaryText = document.getElementById('summaryScoreText');
    const summaryBar = document.getElementById('summaryBarFill');
    const summarySub = document.getElementById('summaryScoreSub');
    if (summaryText) {
      summaryText.textContent = `${correct} / ${total} câu đúng`;
    }
    if (summaryBar) {
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      summaryBar.style.width = `${pct}%`;
    }
    if (summarySub) {
      if (attempted === 0) {
        summarySub.textContent = `Chạm đáp án ở ${PRACTICE_COUNT} slide Thực hành để tích lũy điểm từng bước nhỏ!`;
      } else if (correct === total) {
        summarySub.textContent = `Tuyệt đối ${correct}/${total} câu! Bạn đã đi trọn hành trình từ số 0 đến làm chủ Toán 11 HK1!`;
      } else {
        const pct = Math.round((correct / total) * 100);
        summarySub.textContent = `Đã làm ${attempted}/${total} câu · Tỉ lệ đúng: ${pct}% (câu Đúng/Sai tính trọn vẹn khi đúng đủ 4/4 ý).`;
      }
    }
  }

  function resetAllPractice() {
    practiceState = {};
    savePracticeState();
    updateScoreDisplays();
    hydratePracticeWidgets();
  }

  /* ------------------------------------------------------------------------
     Table of Contents Drawer (3 Filter Tabs: All / Theory / Practice)
     ------------------------------------------------------------------------ */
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
              .map(
                ({ slide, index }) => `
              <button type="button" class="toc-item" data-slide-index="${index}">
                <span class="toc-num">${pad2(slide.id)}</span>
                <span class="toc-text-wrap">
                  ${slide.kind === 'practice' ? '<span class="toc-practice-pill">We Do → You Do</span>' : '<span class="toc-ido-pill">I Do · Học 1 ý</span>'}
                  <span class="toc-text">${slide.tocTitle}</span>
                </span>
              </button>`
              )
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

  function openToc(preferredFilter) {
    if (preferredFilter && preferredFilter !== tocFilter) {
      setTocFilter(preferredFilter);
    }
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
     Step-by-Step Example & Essay Boxes
     ------------------------------------------------------------------------ */
  function syncExampleBox(box) {
    const total = Number(box.dataset.totalSteps || 0);
    const revealed = Number(box.dataset.revealed || 0);
    const items = box.querySelectorAll('.step-item');
    const progressEl = box.querySelector('[data-role="progress"]');
    const nextStepBtn = box.querySelector('[data-action="next-step"]');
    const toggleAllBtn = box.querySelector('[data-action="toggle-all"]');

    items.forEach((item, idx) => {
      item.classList.toggle('is-hidden', idx >= revealed);
    });

    if (progressEl) {
      progressEl.textContent = `${revealed} / ${total} bước`;
    }

    if (nextStepBtn) {
      if (revealed >= total) {
        nextStepBtn.textContent = 'Đã hiện đủ bước ✓';
        nextStepBtn.disabled = true;
      } else {
        nextStepBtn.textContent = `Xem bước ${revealed + 1}/${total}`;
        nextStepBtn.disabled = false;
      }
    }

    if (toggleAllBtn) {
      toggleAllBtn.textContent = revealed >= total ? 'Thu gọn' : 'Hiện tất cả';
    }
  }

  /* ------------------------------------------------------------------------
     Hydrate Interactive Practice Widgets on Current Slide
     ------------------------------------------------------------------------ */
  function applyMcqCardUi(card, saved) {
    const answerIdx = Number(card.dataset.answer);
    const opts = card.querySelectorAll('.mcq-opt');
    const statusEl = card.querySelector('[data-role="status"]');
    const explainEl = card.querySelector('[data-role="explain"]');
    const resetBtn = card.querySelector('[data-action="reset-mcq"]');

    card.classList.remove('is-correct', 'is-wrong');
    opts.forEach((opt) => {
      opt.classList.remove('opt-correct', 'opt-wrong');
      opt.disabled = false;
    });
    if (explainEl) {
      explainEl.classList.remove('show', 'ok', 'err');
    }
    if (statusEl) {
      statusEl.classList.remove('ok', 'err');
      statusEl.textContent = 'Chọn 1 đáp án';
    }
    if (resetBtn) resetBtn.hidden = true;

    if (!saved || typeof saved.choice !== 'number') return;

    const isRight = saved.choice === answerIdx;
    card.classList.add(isRight ? 'is-correct' : 'is-wrong');

    opts.forEach((opt, idx) => {
      opt.disabled = true;
      if (idx === answerIdx) {
        opt.classList.add('opt-correct');
      } else if (idx === saved.choice && !isRight) {
        opt.classList.add('opt-wrong');
      }
    });

    if (statusEl) {
      statusEl.classList.add(isRight ? 'ok' : 'err');
      statusEl.textContent = isRight ? 'Chính xác ✓' : 'Chưa đúng ✗';
    }
    if (explainEl) {
      explainEl.classList.add('show', isRight ? 'ok' : 'err');
      renderMath(explainEl);
    }
    if (resetBtn) resetBtn.hidden = false;
  }

  function applyTfCardUi(card, saved) {
    const rows = card.querySelectorAll('.tf-row');
    const statusEl = card.querySelector('[data-role="status"]');
    const scorePill = card.querySelector('[data-role="tf-score"]');
    const picks = (saved && Array.isArray(saved.picks)) ? saved.picks : [null, null, null, null];
    const graded = Boolean(saved && saved.graded);

    card.classList.remove('is-correct', 'is-wrong');
    if (statusEl) statusEl.classList.remove('ok', 'err');

    let rightCount = 0;

    rows.forEach((row, idx) => {
      const correctAns = row.dataset.tfAns;
      const picked = picks[idx];
      const btns = row.querySelectorAll('.tf-btn');
      const noteEl = row.querySelector('[data-role="tf-note"]');

      row.classList.remove('row-ok', 'row-err');
      btns.forEach((b) => {
        b.classList.remove('selected', 'tf-right', 'tf-wrong');
        if (!graded && picked === b.dataset.tfPick) {
          b.classList.add('selected');
        }
      });

      if (graded) {
        const isRowRight = picked === correctAns;
        if (isRowRight) rightCount += 1;
        row.classList.add(isRowRight ? 'row-ok' : 'row-err');
        btns.forEach((b) => {
          const val = b.dataset.tfPick;
          if (val === correctAns) b.classList.add('tf-right');
          else if (val === picked && !isRowRight) b.classList.add('tf-wrong');
        });
        if (noteEl) {
          noteEl.classList.add('show');
          renderMath(noteEl);
        }
      } else if (noteEl) {
        noteEl.classList.remove('show');
      }
    });

    if (graded) {
      const scoreText = getTfOfficialScore(rightCount);
      const fullRight = rightCount === rows.length;
      card.classList.add(fullRight ? 'is-correct' : 'is-wrong');
      if (statusEl) {
        statusEl.classList.add(fullRight ? 'ok' : 'err');
        statusEl.textContent = `${rightCount}/4 ý · ${scoreText}đ`;
      }
      if (scorePill) {
        scorePill.classList.add('show');
        scorePill.textContent = `Kết quả chuẩn Bộ GD: Đúng ${rightCount}/4 ý → ${scoreText} / 1,00 điểm (1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · 4 ý: 1,0đ).`;
      }
    } else {
      const selectedCount = picks.filter(Boolean).length;
      if (statusEl) {
        statusEl.textContent = selectedCount > 0 ? `Đã chọn ${selectedCount}/4 ý` : 'Chọn Đúng/Sai 4 ý';
      }
      if (scorePill) scorePill.classList.remove('show');
    }
  }

  function applySaCardUi(card, saved) {
    const inputEl = card.querySelector('.sa-input');
    const statusEl = card.querySelector('[data-role="status"]');
    const explainEl = card.querySelector('[data-role="explain"]');

    card.classList.remove('is-correct', 'is-wrong');
    if (statusEl) {
      statusEl.classList.remove('ok', 'err');
      statusEl.textContent = 'Điền số';
    }
    if (explainEl) {
      explainEl.classList.remove('show', 'ok', 'err');
    }
    if (inputEl) {
      inputEl.value = saved && typeof saved.raw === 'string' ? saved.raw : '';
    }

    if (!saved || !saved.graded) return;

    const isRight = Boolean(saved.correct);
    card.classList.add(isRight ? 'is-correct' : 'is-wrong');
    if (statusEl) {
      statusEl.classList.add(isRight ? 'ok' : 'err');
      statusEl.textContent = isRight ? 'Chính xác ✓' : 'Chưa đúng ✗';
    }
    if (explainEl) {
      explainEl.classList.add('show', isRight ? 'ok' : 'err');
      renderMath(explainEl);
    }
  }

  function hydratePracticeWidgets() {
    slideContent.querySelectorAll('.mcq-card').forEach((card) => {
      applyMcqCardUi(card, practiceState[card.dataset.qid]);
    });
    slideContent.querySelectorAll('.tf-card').forEach((card) => {
      applyTfCardUi(card, practiceState[card.dataset.qid]);
    });
    slideContent.querySelectorAll('.sa-card').forEach((card) => {
      applySaCardUi(card, practiceState[card.dataset.qid]);
    });

    const summaryResetBtn = document.getElementById('summaryResetPracticeBtn');
    if (summaryResetBtn && !summaryResetBtn.dataset.bound) {
      summaryResetBtn.dataset.bound = '1';
      summaryResetBtn.addEventListener('click', resetAllPractice);
    }

    updateScoreDisplays();
  }

  function handleCheckShortAnswer(card) {
    const qid = card.dataset.qid;
    const expected = parseNumericAnswer(card.dataset.answer || '');
    const inputEl = card.querySelector('.sa-input');
    const statusEl = card.querySelector('[data-role="status"]');
    const raw = inputEl ? inputEl.value : '';
    const userVal = parseNumericAnswer(raw);

    if (Number.isNaN(userVal)) {
      if (statusEl) {
        statusEl.classList.remove('ok');
        statusEl.classList.add('err');
        statusEl.textContent = 'Nhập số hợp lệ!';
      }
      if (inputEl) inputEl.focus();
      return;
    }

    const isRight = Math.abs(userVal - expected) < 0.005;
    practiceState[qid] = {
      type: 'sa',
      raw: raw.trim(),
      graded: true,
      correct: isRight
    };
    savePracticeState();
    applySaCardUi(card, practiceState[qid]);
    updateScoreDisplays();
  }

  /* ------------------------------------------------------------------------
     Interactive Checklist (Slide 36)
     ------------------------------------------------------------------------ */
  function hydrateChecklist() {
    const container = document.getElementById('finalChecklist');
    if (!container) return;

    const checkboxes = container.querySelectorAll('input[type="checkbox"][data-check-id]');
    const statEl = document.getElementById('checklistStat');
    const doneBanner = document.getElementById('checklistDoneBanner');
    const resetBtn = document.getElementById('checklistResetBtn');

    function updateUi() {
      let done = 0;
      checkboxes.forEach((cb) => {
        const id = Number(cb.dataset.checkId);
        const checked = Boolean(checklistState[id]);
        cb.checked = checked;
        if (checked) done += 1;
        const label = cb.closest('.check-item');
        if (label) label.classList.toggle('checked', checked);
      });

      if (statEl) statEl.textContent = `Checklist soát bài: ${done} / ${checkboxes.length}`;
      if (doneBanner) doneBanner.classList.toggle('show', done === checkboxes.length);
    }

    checkboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = Number(cb.dataset.checkId);
        checklistState[id] = cb.checked;
        saveChecklist();
        updateUi();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checklistState = [false, false, false, false, false, false];
        saveChecklist();
        updateUi();
      });
    }

    updateUi();
  }

  /* ------------------------------------------------------------------------
     Slide Rendering & Navigation
     ------------------------------------------------------------------------ */
  function renderSlide(index, options = {}) {
    const safeIdx = Math.max(0, Math.min(slides.length - 1, index));
    currentIndex = safeIdx;
    const slide = slides[safeIdx];

    /* Update header & footer chrome */
    topicBadge.textContent = slide.badge;
    topicBadge.classList.toggle('is-practice', slide.kind === 'practice');
    slideCounter.textContent = `${pad2(slide.id)} / ${pad2(slides.length)}`;
    footerChapter.textContent = slide.shortChapter;
    progressFill.style.width = `${((safeIdx + 1) / slides.length) * 100}%`;

    prevBtn.disabled = safeIdx === 0;
    nextBtn.disabled = safeIdx === slides.length - 1;

    /* Unmount previous slide animations (cancel rAF / timers cleanly) */
    if (window.SlideAnimations && typeof window.SlideAnimations.unmount === 'function') {
      window.SlideAnimations.unmount();
    }

    /* Replace content with smooth animation */
    slideContent.style.animation = 'none';
    slideContent.innerHTML = slide.html;
    void slideContent.offsetWidth;
    slideContent.style.animation = '';

    /* Reset scroll to top cleanly */
    slideStage.scrollTop = 0;

    /* Render KaTeX formulas */
    renderMath(slideContent);

    /* Mount interactive SVG simulations if present on this slide */
    if (window.SlideAnimations && typeof window.SlideAnimations.mount === 'function') {
      window.SlideAnimations.mount(slideContent);
    }

    /* Hydrate interactive widgets */
    hydratePracticeWidgets();
    hydrateChecklist();

    /* Sync TOC, storage, and URL hash */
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
    if (currentIndex < slides.length - 1) {
      renderSlide(currentIndex + 1);
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      renderSlide(currentIndex - 1);
    }
  }

  /* ------------------------------------------------------------------------
     Event Delegation inside Slide Content
     ------------------------------------------------------------------------ */
  slideContent.addEventListener('click', (event) => {
    /* Open TOC pre-filtered (supports both data-open-toc and data-action="open-practice-toc") */
    const openTocBtn = event.target.closest('[data-open-toc]');
    if (openTocBtn) {
      openToc(openTocBtn.dataset.openToc || 'all');
      return;
    }

    const openPracticeBtn = event.target.closest('[data-action="open-practice-toc"]');
    if (openPracticeBtn) {
      openToc('practice');
      return;
    }

    /* Roadmap jump buttons */
    const jumpBtn = event.target.closest('[data-jump]');
    if (jumpBtn) {
      const targetIdx = Number(jumpBtn.dataset.jump);
      if (!Number.isNaN(targetIdx)) {
        renderSlide(targetIdx);
      }
      return;
    }

    /* 1. MCQ choice click */
    const mcqChoiceBtn = event.target.closest('[data-mcq-choice]');
    if (mcqChoiceBtn) {
      const card = mcqChoiceBtn.closest('.mcq-card');
      if (!card) return;
      const qid = card.dataset.qid;
      const choice = Number(mcqChoiceBtn.dataset.mcqChoice);
      const answerIdx = Number(card.dataset.answer);
      practiceState[qid] = {
        type: 'mcq',
        choice,
        correct: choice === answerIdx
      };
      savePracticeState();
      applyMcqCardUi(card, practiceState[qid]);
      updateScoreDisplays();
      return;
    }

    /* 2. True/False statement button click */
    const tfPickBtn = event.target.closest('[data-tf-pick]');
    if (tfPickBtn) {
      const card = tfPickBtn.closest('.tf-card');
      const row = tfPickBtn.closest('.tf-row');
      if (!card || !row) return;
      const qid = card.dataset.qid;
      const rowIdx = Number(row.dataset.tfIdx);
      const existing = practiceState[qid] || {
        type: 'tf',
        picks: [null, null, null, null],
        graded: false,
        rightCount: 0,
        correct: false
      };
      const nextPicks = Array.isArray(existing.picks) ? existing.picks.slice(0, 4) : [null, null, null, null];
      nextPicks[rowIdx] = tfPickBtn.dataset.tfPick;
      practiceState[qid] = {
        type: 'tf',
        picks: nextPicks,
        graded: false,
        rightCount: 0,
        correct: false
      };
      savePracticeState();
      applyTfCardUi(card, practiceState[qid]);
      updateScoreDisplays();
      return;
    }

    /* Action buttons (Step-by-step, Hint, MCQ reset, TF grade/reset, SA check/explain/reset) */
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;

    if (action === 'reset-mcq') {
      const card = actionBtn.closest('.mcq-card');
      if (!card) return;
      delete practiceState[card.dataset.qid];
      savePracticeState();
      applyMcqCardUi(card, null);
      updateScoreDisplays();
      return;
    }

    if (action === 'grade-tf') {
      const card = actionBtn.closest('.tf-card');
      if (!card) return;
      const qid = card.dataset.qid;
      const answers = (card.dataset.answers || '').split(',');
      const existing = practiceState[qid] || { type: 'tf', picks: [null, null, null, null] };
      const picks = Array.isArray(existing.picks) ? existing.picks : [null, null, null, null];

      let rightCount = 0;
      answers.forEach((ans, idx) => {
        if (picks[idx] === ans) rightCount += 1;
      });

      practiceState[qid] = {
        type: 'tf',
        picks,
        graded: true,
        rightCount,
        correct: rightCount === answers.length
      };
      savePracticeState();
      applyTfCardUi(card, practiceState[qid]);
      updateScoreDisplays();
      return;
    }

    if (action === 'reset-tf') {
      const card = actionBtn.closest('.tf-card');
      if (!card) return;
      delete practiceState[card.dataset.qid];
      savePracticeState();
      applyTfCardUi(card, null);
      updateScoreDisplays();
      return;
    }

    if (action === 'check-sa') {
      const card = actionBtn.closest('.sa-card');
      if (card) handleCheckShortAnswer(card);
      return;
    }

    if (action === 'show-sa-explain') {
      const card = actionBtn.closest('.sa-card');
      if (!card) return;
      const explainEl = card.querySelector('[data-role="explain"]');
      if (explainEl) {
        explainEl.classList.toggle('show');
        if (explainEl.classList.contains('show')) {
          renderMath(explainEl);
        }
      }
      return;
    }

    if (action === 'reset-sa') {
      const card = actionBtn.closest('.sa-card');
      if (!card) return;
      delete practiceState[card.dataset.qid];
      savePracticeState();
      applySaCardUi(card, null);
      updateScoreDisplays();
      return;
    }

    /* Example / Essay box controls */
    const box = actionBtn.closest('.example-box');
    if (!box) return;

    if (action === 'toggle-hint') {
      const hintBox = box.querySelector('[data-role="hint-box"]');
      if (hintBox) {
        hintBox.classList.toggle('show');
        if (hintBox.classList.contains('show')) {
          renderMath(hintBox);
        }
      }
      return;
    }

    const total = Number(box.dataset.totalSteps || 0);
    let revealed = Number(box.dataset.revealed || 0);

    if (action === 'next-step' && revealed < total) {
      revealed += 1;
      box.dataset.revealed = String(revealed);
      syncExampleBox(box);
      const newlyShown = box.querySelector(`[data-step-index="${revealed - 1}"]`);
      if (newlyShown) {
        renderMath(newlyShown);
        newlyShown.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } else if (action === 'toggle-all') {
      const nextVal = revealed >= total ? 0 : total;
      box.dataset.revealed = String(nextVal);
      syncExampleBox(box);
      if (nextVal > 0) {
        renderMath(box);
      }
    }
  });

  /* Enter key inside short-answer numeric input triggers instant grading */
  slideContent.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.classList && event.target.classList.contains('sa-input')) {
      event.preventDefault();
      const card = event.target.closest('.sa-card');
      if (card) handleCheckShortAnswer(card);
    }
  });

  /* ------------------------------------------------------------------------
     Touch Swipe Navigation with Formula/Table/Input Guard
     ------------------------------------------------------------------------ */
  let touchStartX = 0;
  let touchStartY = 0;
  let ignoreSwipe = false;

  function isInsideProtectedTouchZone(target) {
    if (!target) return false;
    if (target.closest && target.closest('.anim-lab, input, textarea, select')) return true;

    let el = target;
    while (el && el !== slideStage) {
      if (
        el.matches &&
        el.matches(
          '.formula-card, .math-block, .table-wrap, .katex-display, .quad-card, .compare-card, .step-item, .practice-question, .practice-explain, .ref-collapse-body'
        )
      ) {
        if (el.scrollWidth > el.clientWidth + 2) {
          return true;
        }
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
      ignoreSwipe = isInsideProtectedTouchZone(e.target);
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
     Buttons, TOC Filters & Keyboard Bindings
     ------------------------------------------------------------------------ */
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);

  mobileThemeBtn.addEventListener('click', toggleTheme);
  if (desktopThemeBtn) desktopThemeBtn.addEventListener('click', toggleTheme);
  if (viewModeBtn) viewModeBtn.addEventListener('click', toggleDesktopView);

  tocBtn.addEventListener('click', () => {
    if (isTocOpen) closeToc();
    else openToc();
  });
  footerCenterBtn.addEventListener('click', () => openToc());
  tocCloseBtn.addEventListener('click', closeToc);
  tocOverlay.addEventListener('click', closeToc);

  tocTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTocFilter(btn.dataset.tocFilter || 'all');
    });
  });

  if (tocResetPracticeBtn) {
    tocResetPracticeBtn.addEventListener('click', resetAllPractice);
  }

  tocList.addEventListener('click', (e) => {
    const item = e.target.closest('.toc-item');
    if (!item) return;
    const idx = Number(item.dataset.slideIndex);
    if (!Number.isNaN(idx)) {
      renderSlide(idx);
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
      renderSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      renderSlide(slides.length - 1);
    }
  });

  /* ------------------------------------------------------------------------
     Initial Boot & Deep-link Support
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

  /* Re-render KaTeX cleanly when a beginner opens collapsible reference formulas */
  slideContent.addEventListener(
    'toggle',
    (event) => {
      if (event.target && event.target.matches && event.target.matches('details.ref-collapse') && event.target.open) {
        renderMath(event.target);
      }
    },
    true
  );

  applyTheme(safeGet(STORAGE_KEYS.theme, 'light'));
  applyDesktopView(safeGet(STORAGE_KEYS.view, 'frame'));
  syncDynamicTocMeta();
  buildToc();
  updateScoreDisplays();
  renderSlide(getInitialSlideIndex(), { skipHash: true });

  window.addEventListener('load', () => {
    renderMath(slideContent);
  });

  window.addEventListener('hashchange', () => {
    const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
    if (hashMatch) {
      const id = Number(hashMatch[1]);
      if (id >= 1 && id <= slides.length && id - 1 !== currentIndex) {
        renderSlide(id - 1, { skipHash: true });
      }
    }
  });
})();
