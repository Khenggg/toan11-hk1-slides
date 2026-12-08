/* ==========================================================================
   Toán 11 GDPT 2018 — Formula Active Retrieval Engine (formulas.html)
   3 Modes: 1) Flashcard Re-queue · 2) Cloze Speed Drill · 3) Blur Cheat Sheet
   Supports ?ch=1..5 query param · Saves mastery in localStorage
   ========================================================================== */

(function () {
  const formulas = window.FORMULAS_DATA || [];
  const chapters = window.FORMULAS_CHAPTERS || [];
  if (!formulas.length) return;

  const STORAGE_KEYS = {
    theme: 'toan11_hk1_theme',
    view: 'toan11_hk1_desktop_view',
    mastered: 'toan11_hk1_formulas_mastered_v1'
  };

  /* DOM References */
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const appShell = document.getElementById('appShell');
  const formulaBadge = document.getElementById('formulaBadge');
  const chFilterRail = document.getElementById('chFilterRail');
  const modeTabBtns = document.querySelectorAll('.mode-tab[data-mode]');
  const formulaStage = document.getElementById('formulaStage');
  const formulaContent = document.getElementById('formulaContent');
  const masteryFill = document.getElementById('masteryFill');
  const masteryText = document.getElementById('masteryText');

  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  const desktopThemeBtn = document.getElementById('desktopThemeBtn');
  const viewModeBtn = document.getElementById('viewModeBtn');
  const viewModeText = document.getElementById('viewModeText');
  const deviceLabel = document.getElementById('deviceLabel');

  /* State */
  let activeCh = 0; // 0 = All, 1..5 = Chapter
  let activeMode = 'flashcard'; // 'flashcard' | 'cloze' | 'cheat'
  let masteredSet = loadMastered();

  /* Mode 1 (Flashcard) state */
  let fcQueue = [];
  let fcFlipped = false;

  /* Mode 2 (Cloze Drill) state */
  let clozeDeck = [];
  let clozeIdx = 0;
  let clozeCorrectCount = 0;
  let clozeStreak = 0;
  let clozeBestStreak = 0;
  let clozeAnswered = false;
  let clozePickedOpt = -1;
  let clozeShuffledOpts = [];

  /* Mode 3 (Cheat Sheet) state */
  let cheatMaskOn = true;
  let cheatRevealedIds = new Set();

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
      /* Ignore private-mode storage errors */
    }
  }

  function loadMastered() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.mastered);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return new Set(arr.map(Number));
      }
    } catch (_) {
      /* Fallback */
    }
    return new Set();
  }

  function saveMastered() {
    safeSet(STORAGE_KEYS.mastered, JSON.stringify([...masteredSet]));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getFilteredFormulas() {
    if (activeCh === 0) return formulas.slice();
    return formulas.filter((f) => f.ch === activeCh);
  }

  const KATEX_OPTIONS = {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false,
    strict: 'ignore'
  };

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, KATEX_OPTIONS);
  }

  /* ------------------------------------------------------------------------
     Theme & Desktop View
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (metaThemeColor) metaThemeColor.setAttribute('content', isDark ? '#0B1120' : '#F8FAFC');
    if (desktopThemeBtn) {
      const icon = desktopThemeBtn.querySelector('.theme-icon');
      const label = desktopThemeBtn.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
    }
    safeSet(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
  }

  function toggleTheme() {
    applyTheme(htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }

  function applyDesktopView(mode) {
    const isFull = mode === 'full';
    appShell.classList.toggle('fullscreen-mode', isFull);
    if (viewModeText) viewModeText.textContent = isFull ? 'Khung iPhone 14' : 'Toàn màn hình';
    if (deviceLabel) deviceLabel.textContent = isFull ? 'Luyện Công Thức · Toàn màn hình' : 'Luyện Công Thức · iPhone 14';
    safeSet(STORAGE_KEYS.view, isFull ? 'full' : 'frame');
  }

  function toggleDesktopView() {
    applyDesktopView(appShell.classList.contains('fullscreen-mode') ? 'frame' : 'full');
  }

  /* ------------------------------------------------------------------------
     Chapter Filter Rail & Mastery Progress Footer
     ------------------------------------------------------------------------ */
  function renderChapterRail() {
    chFilterRail.innerHTML = chapters
      .map((c) => {
        const count = c.ch === 0 ? formulas.length : formulas.filter((f) => f.ch === c.ch).length;
        const active = c.ch === activeCh ? 'is-active' : '';
        return `<button type="button" class="ch-pill ${active}" data-ch="${c.ch}">${c.short} (${count})</button>`;
      })
      .join('');
  }

  function updateMasteryFooter() {
    const pool = getFilteredFormulas();
    const known = pool.filter((f) => masteredSet.has(f.id)).length;
    const total = pool.length;
    const pct = total > 0 ? Math.round((known / total) * 100) : 0;

    if (masteryFill) masteryFill.style.width = `${pct}%`;
    if (masteryText) masteryText.textContent = `Đã thuộc: ${known} / ${total} thẻ (${pct}%)`;
    if (formulaBadge) {
      const chObj = chapters.find((c) => c.ch === activeCh);
      formulaBadge.textContent = activeCh === 0 ? `Công thức · ${total} thẻ` : `${chObj.short} · ${total} thẻ`;
    }
  }

  /* ------------------------------------------------------------------------
     MODE 1: FLASHCARD ACTIVE RECALL (Re-queue "Chưa nhớ" to end of queue)
     ------------------------------------------------------------------------ */
  function initFlashcardQueue(shuffle = false) {
    const pool = getFilteredFormulas();
    const unmastered = pool.filter((f) => !masteredSet.has(f.id));
    fcQueue = shuffle ? shuffleArray(unmastered) : unmastered;
    fcFlipped = false;
  }

  function renderFlashcardView() {
    const pool = getFilteredFormulas();
    const known = pool.filter((f) => masteredSet.has(f.id)).length;
    const total = pool.length;

    if (!fcQueue.length) {
      formulaContent.innerHTML = `
        <div class="fc-done-card">
          <div style="font-size:32px;line-height:1">🎉</div>
          <h2 class="fc-done-title">Xuất sắc! Bạn đã thuộc ${known}/${total} công thức!</h2>
          <p style="color:inherit;font-size:13.5px">Hãy chuyển sang tab <strong>🧩 Điền mảnh</strong> để kiểm tra tốc độ phản xạ phòng thi, hoặc ôn lại một vòng mới.</p>
          <div class="practice-actions" style="justify-content:center">
            <button type="button" class="step-btn primary" data-fc-action="restart-all">Ôn lại vòng mới</button>
            <button type="button" class="step-btn" data-switch-mode="cloze">Thử Điền mảnh →</button>
          </div>
        </div>`;
      return;
    }

    const card = fcQueue[0];
    const remaining = fcQueue.length;

    const cardBody = !fcFlipped
      ? `
        <div class="fc-card-top">
          <span class="fc-side-tag">Mặt trước · Nhớ lại</span>
          <span class="fc-card-num">Còn ${remaining} thẻ</span>
        </div>
        <div>
          <div class="slide-kicker" style="margin-bottom:4px">${card.chName} · Thẻ #${card.id}</div>
          <h2 class="fc-front-title">${card.title}</h2>
          <p class="fc-front-prompt" style="margin-top:8px">${card.prompt}</p>
        </div>
        <div class="fc-tap-hint">Chạm vào thẻ để lật xem công thức ↻</div>`
      : `
        <div class="fc-card-top">
          <span class="fc-side-tag">Mặt sau · Công thức chuẩn</span>
          <a href="index.html#slide-${card.slideRef}" class="cheat-slide-link" data-stop-flip="1">Slide ${card.slideRef} ↗</a>
        </div>
        <div>
          <div class="card-title" style="margin-bottom:6px">${card.title}</div>
          <div class="fc-back-formula">${card.formula}</div>
        </div>
        <div class="fc-back-tip"><strong>💡 Mẹo nhớ:</strong> ${card.memoryTip}</div>`;

    formulaContent.innerHTML = `
      <div class="fc-meta-bar">
        <span class="fc-progress-pill">Đã thuộc: ${known} / ${total}</span>
        <div class="fc-actions-mini">
          <button type="button" class="fc-mini-btn" data-fc-action="shuffle">Xáo thẻ</button>
          <button type="button" class="fc-mini-btn" data-fc-action="reset-ch">Đặt lại</button>
        </div>
      </div>

      <div class="fc-card ${fcFlipped ? 'is-flipped' : ''}" role="button" tabindex="0" data-fc-action="flip" aria-label="Chạm để lật thẻ công thức">
        ${cardBody}
      </div>

      ${
        fcFlipped
          ? `<div class="fc-rate-row">
               <button type="button" class="fc-rate-btn again" data-fc-action="again">↺ Chưa nhớ (ôn lại)</button>
               <button type="button" class="fc-rate-btn know" data-fc-action="know">✓ Đã thuộc</button>
             </div>`
          : `<p class="slide-lead" style="text-align:center;font-size:12.5px">Hãy tự nhẩm công thức trong đầu 3 giây trước khi chạm lật thẻ nhé!</p>`
      }
    `;
  }

  /* ------------------------------------------------------------------------
     MODE 2: CLOZE SPEED DRILL (Shuffled 4-piece fill-in + Streak counter)
     ------------------------------------------------------------------------ */
  function prepareClozeOptions(item) {
    const indexed = item.clozeOptions.map((text, origIdx) => ({
      text,
      isRight: origIdx === item.clozeCorrect
    }));
    clozeShuffledOpts = shuffleArray(indexed);
  }

  function initClozeDrill() {
    clozeDeck = shuffleArray(getFilteredFormulas());
    clozeIdx = 0;
    clozeCorrectCount = 0;
    clozeStreak = 0;
    clozeBestStreak = 0;
    clozeAnswered = false;
    clozePickedOpt = -1;
    if (clozeDeck.length) prepareClozeOptions(clozeDeck[0]);
  }

  function renderClozeView() {
    const total = clozeDeck.length;
    if (!total) return;

    if (clozeIdx >= total) {
      const pct = Math.round((clozeCorrectCount / total) * 100);
      formulaContent.innerHTML = `
        <div class="fc-done-card">
          <div style="font-size:32px;line-height:1">🏆</div>
          <h2 class="fc-done-title">Hoàn thành vòng Điền mảnh!</h2>
          <p style="color:inherit;font-size:14px"><strong>Đúng ${clozeCorrectCount} / ${total} câu (${pct}%)</strong> · Chuỗi đúng dài nhất: <strong>🔥 ${clozeBestStreak}</strong></p>
          <div class="practice-actions" style="justify-content:center">
            <button type="button" class="step-btn primary" data-cloze-action="restart">Chơi vòng mới (Xáo đề)</button>
            <button type="button" class="step-btn" data-switch-mode="cheat">Xem bảng Tự dò →</button>
          </div>
        </div>`;
      return;
    }

    const item = clozeDeck[clozeIdx];
    const letters = ['A', 'B', 'C', 'D'];
    const optsHtml = clozeShuffledOpts
      .map((opt, idx) => {
        let cls = 'mcq-opt';
        if (clozeAnswered) {
          if (opt.isRight) cls += ' opt-correct';
          else if (idx === clozePickedOpt) cls += ' opt-wrong';
        }
        return `
          <button type="button" class="${cls}" data-cloze-pick="${idx}" ${clozeAnswered ? 'disabled' : ''}>
            <span class="mcq-letter">${letters[idx]}</span>
            <span class="mcq-text">${opt.text}</span>
          </button>`;
      })
      .join('');

    const pickedRight = clozeAnswered && clozeShuffledOpts[clozePickedOpt] && clozeShuffledOpts[clozePickedOpt].isRight;
    const cardStateCls = clozeAnswered ? (pickedRight ? 'is-correct' : 'is-wrong') : '';
    const statusCls = clozeAnswered ? (pickedRight ? 'ok' : 'err') : '';
    const statusText = clozeAnswered ? (pickedRight ? 'Chính xác ✓' : 'Chưa đúng ✗') : 'Chọn mảnh khớp ô ?';

    formulaContent.innerHTML = `
      <div class="cloze-stats-bar">
        <div class="cloze-stat-pills">
          <span class="fc-progress-pill">Câu ${clozeIdx + 1}/${total} · Đúng ${clozeCorrectCount}</span>
          <span class="streak-pill">🔥 ${clozeStreak}</span>
        </div>
        <button type="button" class="fc-mini-btn" data-cloze-action="restart">Làm lại</button>
      </div>

      <div class="practice-card ${cardStateCls}">
        <div class="practice-head">
          <span class="practice-tag">${item.chName}</span>
          <span class="practice-status ${statusCls}">${statusText}</span>
        </div>
        <div class="practice-question">${item.clozeQuestion}</div>
        <div class="mcq-options">${optsHtml}</div>
        <div class="practice-explain ${clozeAnswered ? 'show ' + (pickedRight ? 'ok' : 'err') : ''}">
          <strong>Giải thích:</strong> ${item.clozeExplain}
        </div>
      </div>

      ${
        clozeAnswered
          ? `<div class="cloze-next-row">
               <button type="button" class="step-btn primary" data-cloze-action="next">
                 ${clozeIdx + 1 < total ? 'Câu tiếp theo →' : 'Xem kết quả vòng →'}
               </button>
             </div>`
          : ''
      }
    `;
  }

  /* ------------------------------------------------------------------------
     MODE 3: CHEAT SHEET WITH SELF-TEST MASK TOGGLE
     ------------------------------------------------------------------------ */
  function renderCheatView() {
    const pool = getFilteredFormulas();
    const listHtml = pool
      .map((item) => {
        const masked = cheatMaskOn && !cheatRevealedIds.has(item.id);
        return `
          <article class="cheat-item">
            <div class="cheat-item-head">
              <span class="cheat-item-title">#${item.id} · ${item.title}</span>
              <a href="index.html#slide-${item.slideRef}" class="cheat-slide-link">S${item.slideRef} ↗</a>
            </div>
            <div class="cheat-formula-wrap ${masked ? 'is-masked' : ''}" data-cheat-toggle="${item.id}" role="button" tabindex="0" aria-label="Chạm để hé mở hoặc che công thức">
              <div class="cheat-formula-inner">${item.formula}</div>
              <div class="cheat-mask-badge">👁 Chạm để hé xem công thức</div>
            </div>
            <div class="cheat-tip"><strong>Mẹo:</strong> ${item.memoryTip}</div>
          </article>`;
      })
      .join('');

    formulaContent.innerHTML = `
      <div class="cheat-toggle-bar">
        <span class="cheat-toggle-label">🙈 Chế độ Tự dò (Che công thức)</span>
        <button type="button" class="cheat-switch ${cheatMaskOn ? 'is-on' : ''}" data-cheat-action="toggle-mask">
          ${cheatMaskOn ? 'Đang che' : 'Đang hiện'}
        </button>
      </div>
      <div class="cheat-list">${listHtml}</div>
    `;
  }

  /* ------------------------------------------------------------------------
     Main Render Dispatcher
     ------------------------------------------------------------------------ */
  function renderCurrentMode() {
    modeTabBtns.forEach((btn) => {
      const isAct = btn.dataset.mode === activeMode;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    updateMasteryFooter();

    if (activeMode === 'flashcard') renderFlashcardView();
    else if (activeMode === 'cloze') renderClozeView();
    else renderCheatView();

    formulaStage.scrollTop = 0;
    renderMath(formulaContent);
  }

  function selectChapter(ch) {
    activeCh = ch;
    renderChapterRail();
    initFlashcardQueue(false);
    initClozeDrill();
    cheatRevealedIds.clear();
    renderCurrentMode();
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  chFilterRail.addEventListener('click', (e) => {
    const pill = e.target.closest('.ch-pill[data-ch]');
    if (!pill) return;
    selectChapter(Number(pill.dataset.ch));
  });

  modeTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = btn.dataset.mode || 'flashcard';
      if (activeMode === 'cloze' && !clozeDeck.length) initClozeDrill();
      renderCurrentMode();
    });
  });

  formulaContent.addEventListener('click', (e) => {
    if (e.target.closest('[data-stop-flip]')) return;

    const switchBtn = e.target.closest('[data-switch-mode]');
    if (switchBtn) {
      activeMode = switchBtn.dataset.switchMode;
      renderCurrentMode();
      return;
    }

    /* Mode 1: Flashcard actions */
    const fcBtn = e.target.closest('[data-fc-action]');
    if (fcBtn) {
      const act = fcBtn.dataset.fcAction;
      if (act === 'flip') {
        fcFlipped = !fcFlipped;
        renderFlashcardView();
        renderMath(formulaContent);
      } else if (act === 'again') {
        if (fcQueue.length > 1) {
          const cur = fcQueue.shift();
          fcQueue.push(cur);
        }
        fcFlipped = false;
        renderFlashcardView();
        renderMath(formulaContent);
      } else if (act === 'know') {
        if (fcQueue.length) {
          const cur = fcQueue.shift();
          masteredSet.add(cur.id);
          saveMastered();
        }
        fcFlipped = false;
        updateMasteryFooter();
        renderFlashcardView();
        renderMath(formulaContent);
      } else if (act === 'shuffle') {
        fcQueue = shuffleArray(fcQueue);
        fcFlipped = false;
        renderFlashcardView();
        renderMath(formulaContent);
      } else if (act === 'reset-ch' || act === 'restart-all') {
        getFilteredFormulas().forEach((f) => masteredSet.delete(f.id));
        saveMastered();
        initFlashcardQueue(act === 'restart-all');
        updateMasteryFooter();
        renderFlashcardView();
        renderMath(formulaContent);
      }
      return;
    }

    /* Mode 2: Cloze Speed Drill actions */
    const clozePick = e.target.closest('[data-cloze-pick]');
    if (clozePick && !clozeAnswered) {
      const idx = Number(clozePick.dataset.clozePick);
      clozePickedOpt = idx;
      clozeAnswered = true;
      const right = Boolean(clozeShuffledOpts[idx] && clozeShuffledOpts[idx].isRight);
      if (right) {
        clozeCorrectCount += 1;
        clozeStreak += 1;
        if (clozeStreak > clozeBestStreak) clozeBestStreak = clozeStreak;
      } else {
        clozeStreak = 0;
      }
      renderClozeView();
      renderMath(formulaContent);
      return;
    }

    const clozeAct = e.target.closest('[data-cloze-action]');
    if (clozeAct) {
      const act = clozeAct.dataset.clozeAction;
      if (act === 'next') {
        clozeIdx += 1;
        clozeAnswered = false;
        clozePickedOpt = -1;
        if (clozeIdx < clozeDeck.length) prepareClozeOptions(clozeDeck[clozeIdx]);
        renderClozeView();
        formulaStage.scrollTop = 0;
        renderMath(formulaContent);
      } else if (act === 'restart') {
        initClozeDrill();
        renderClozeView();
        formulaStage.scrollTop = 0;
        renderMath(formulaContent);
      }
      return;
    }

    /* Mode 3: Cheat Sheet toggle */
    const cheatAct = e.target.closest('[data-cheat-action="toggle-mask"]');
    if (cheatAct) {
      cheatMaskOn = !cheatMaskOn;
      cheatRevealedIds.clear();
      renderCheatView();
      renderMath(formulaContent);
      return;
    }

    const cheatWrap = e.target.closest('[data-cheat-toggle]');
    if (cheatWrap && cheatMaskOn) {
      const id = Number(cheatWrap.dataset.cheatToggle);
      if (cheatRevealedIds.has(id)) cheatRevealedIds.delete(id);
      else cheatRevealedIds.add(id);
      cheatWrap.classList.toggle('is-masked', !cheatRevealedIds.has(id));
    }
  });

  mobileThemeBtn.addEventListener('click', toggleTheme);
  if (desktopThemeBtn) desktopThemeBtn.addEventListener('click', toggleTheme);
  if (viewModeBtn) viewModeBtn.addEventListener('click', toggleDesktopView);

  /* ------------------------------------------------------------------------
     Boot: Read ?ch=1..5 query param if present
     ------------------------------------------------------------------------ */
  function readInitialChapter() {
    try {
      const params = new URLSearchParams(window.location.search);
      const ch = Number(params.get('ch'));
      if (Number.isInteger(ch) && ch >= 1 && ch <= 5) return ch;
    } catch (_) {
      /* Ignore URL parsing errors */
    }
    return 0;
  }

  applyTheme(safeGet(STORAGE_KEYS.theme, 'light'));
  applyDesktopView(safeGet(STORAGE_KEYS.view, 'frame'));
  activeCh = readInitialChapter();
  renderChapterRail();
  initFlashcardQueue(false);
  initClozeDrill();
  renderCurrentMode();

  window.addEventListener('load', () => {
    renderMath(formulaContent);
  });
})();
