/* ==========================================================================
   Toán 11 GDPT 2018 — Exam Archive Engine (exams.html)
   Chapter switcher · 3 Exams · 45:00 Countdown · Quick Key · Self-Grading · A4 Print
   ========================================================================== */

(function () {
  const archive = window.EXAMS_ARCHIVE || [];
  if (!archive.length) return;

  const STORAGE_KEYS = {
    theme: 'toan11_hk1_theme',
    view: 'toan11_hk1_desktop_view',
    grades: 'toan11_hk1_exam_grades_v1'
  };

  /* DOM References */
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById('metaThemeColor');
  const appShell = document.getElementById('appShell');
  const examHeaderBadge = document.getElementById('examHeaderBadge');
  const chapterRail = document.getElementById('chapterRail');
  const examTabs = document.getElementById('examTabs');
  const examStage = document.getElementById('examStage');
  const examContent = document.getElementById('examContent');
  const examScoreFill = document.getElementById('examScoreFill');
  const examScoreText = document.getElementById('examScoreText');
  const resetExamGradeBtn = document.getElementById('resetExamGradeBtn');

  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  const desktopThemeBtn = document.getElementById('desktopThemeBtn');
  const viewModeBtn = document.getElementById('viewModeBtn');
  const viewModeText = document.getElementById('viewModeText');
  const deviceLabel = document.getElementById('deviceLabel');

  /* State */
  let activeCh = 2; // Default Chapter 2 (Cấp số cộng — 3 ready exams)
  let activeExamIdx = 0;
  let gradesState = loadGrades();
  let quickKeyOpen = false;
  let remainSec = 45 * 60;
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
      /* Ignore storage errors */
    }
  }

  function loadGrades() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.grades);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {
      /* Fallback */
    }
    return {};
  }

  function saveGrades() {
    safeSet(STORAGE_KEYS.grades, JSON.stringify(gradesState));
  }

  function fmtPts(val) {
    return Number(val).toFixed(2).replace('.', ',');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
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

  function getActiveChapter() {
    return archive.find((c) => c.ch === activeCh) || archive[1] || archive[0];
  }

  function getActiveExam() {
    const chObj = getActiveChapter();
    if (!chObj || chObj.status !== 'ready' || !Array.isArray(chObj.exams) || !chObj.exams.length) return null;
    const safeIdx = Math.max(0, Math.min(chObj.exams.length - 1, activeExamIdx));
    return chObj.exams[safeIdx];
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
    if (deviceLabel) deviceLabel.textContent = isFull ? 'Kho Đề · Toàn màn hình' : 'Kho Đề · iPhone 14';
    safeSet(STORAGE_KEYS.view, isFull ? 'full' : 'frame');
  }

  function toggleDesktopView() {
    applyDesktopView(appShell.classList.contains('fullscreen-mode') ? 'frame' : 'full');
  }

  /* ------------------------------------------------------------------------
     Countdown Timer (45:00 per exam)
     ------------------------------------------------------------------------ */
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function syncTimerUi() {
    const valEl = document.getElementById('examTimerVal');
    const toggleBtn = document.getElementById('examTimerToggle');
    if (valEl) {
      const m = Math.floor(remainSec / 60);
      const s = remainSec % 60;
      valEl.textContent = `${pad2(m)}:${pad2(s)}`;
      valEl.classList.toggle('running', Boolean(timerHandle));
      valEl.classList.toggle('low-time', remainSec <= 300);
    }
    if (toggleBtn) {
      toggleBtn.textContent = timerHandle ? 'Dừng' : remainSec === 0 ? 'Hết giờ' : 'Bắt đầu';
    }
  }

  function resetTimerForExam(exam) {
    stopTimer();
    remainSec = (exam && exam.durationMin ? exam.durationMin : 45) * 60;
    syncTimerUi();
  }

  function toggleTimer() {
    if (timerHandle) {
      stopTimer();
      syncTimerUi();
      return;
    }
    if (remainSec <= 0) {
      const ex = getActiveExam();
      remainSec = (ex ? ex.durationMin : 45) * 60;
    }
    timerHandle = setInterval(() => {
      if (remainSec > 0) {
        remainSec -= 1;
        syncTimerUi();
      } else {
        stopTimer();
        syncTimerUi();
      }
    }, 1000);
    syncTimerUi();
  }

  /* ------------------------------------------------------------------------
     Self-Grading Score Sync
     ------------------------------------------------------------------------ */
  function updateExamScoreFooter() {
    const exam = getActiveExam();
    if (!exam) {
      if (examScoreFill) examScoreFill.style.width = '0%';
      if (examScoreText) examScoreText.textContent = 'Chặng chưa mở đề';
      if (resetExamGradeBtn) resetExamGradeBtn.hidden = true;
      return;
    }

    if (resetExamGradeBtn) resetExamGradeBtn.hidden = false;
    const saved = gradesState[exam.id] || {};
    let earned = 0;
    let gradedCount = 0;

    exam.questions.forEach((q) => {
      const mult = saved[q.num];
      if (typeof mult === 'number') {
        gradedCount += 1;
        earned += q.points * mult;
      }
    });

    const pct = Math.min(100, Math.round((earned / exam.totalPoints) * 100));
    if (examScoreFill) examScoreFill.style.width = `${pct}%`;
    if (examScoreText) {
      examScoreText.textContent = `Tự chấm: ${fmtPts(earned)} / 10,00đ (${gradedCount}/10 câu)`;
    }
  }

  /* ------------------------------------------------------------------------
     Render Rails & Active Exam
     ------------------------------------------------------------------------ */
  function renderChapterRail() {
    chapterRail.innerHTML = archive
      .map((c) => {
        const active = c.ch === activeCh ? 'is-active' : '';
        const badge =
          c.status === 'ready'
            ? `<span class="ch-pill-tag">${c.exams.length} đề</span>`
            : '';
        return `<button type="button" class="ch-pill ${active}" data-ch="${c.ch}">${c.short}${badge}</button>`;
      })
      .join('');
  }

  function renderExamTabs() {
    const chObj = getActiveChapter();
    if (!chObj || chObj.status !== 'ready') {
      examTabs.hidden = true;
      examTabs.innerHTML = '';
      return;
    }
    examTabs.hidden = false;
    examTabs.innerHTML = chObj.exams
      .map((ex, idx) => {
        const active = idx === activeExamIdx ? 'is-active' : '';
        return `<button type="button" class="exam-tab ${active}" role="tab" aria-selected="${idx === activeExamIdx ? 'true' : 'false'}" data-exam-idx="${idx}">${ex.code}</button>`;
      })
      .join('');
  }

  function renderStage() {
    const chObj = getActiveChapter();
    if (examHeaderBadge) {
      examHeaderBadge.textContent = chObj.status === 'ready' ? `Kho Đề · ${chObj.short}` : 'Kho Đề · Theo Chặng';
    }

    if (chObj.status !== 'ready') {
      stopTimer();
      examContent.innerHTML = `
        <div class="coming-soon-card">
          <div style="font-size:32px;line-height:1">📚</div>
          <h2 class="coming-soon-title">${chObj.name}</h2>
          <p class="slide-lead">${chObj.description}</p>
          <div class="practice-actions" style="justify-content:center;margin-top:4px">
            <a href="index.html#slide-${chObj.slideStart}" class="step-btn primary" style="text-decoration:none">Học Slide Chặng ${chObj.ch} →</a>
            <a href="formulas.html?ch=${chObj.formulaCh}" class="step-btn" style="text-decoration:none">🃏 Luyện Công thức</a>
          </div>
        </div>`;
      updateExamScoreFooter();
      return;
    }

    const exam = getActiveExam();
    if (!exam) return;

    const saved = gradesState[exam.id] || {};
    const quickRows = exam.questions
      .map(
        (q) => `
        <tr>
          <td style="white-space:nowrap"><strong>Câu ${q.num}</strong> (${fmtPts(q.points)}đ)</td>
          <td>${q.answer}</td>
        </tr>`
      )
      .join('');

    /* Group questions by level 1..4 */
    const levels = [
      { lvl: 1, title: 'Mức 1 · Nhận biết (Câu 1 – 4)', pts: '4 × 0,75đ = 3,00đ' },
      { lvl: 2, title: 'Mức 2 · Thông hiểu (Câu 5 – 7)', pts: '3 × 1,00đ = 3,00đ' },
      { lvl: 3, title: 'Mức 3 · Vận dụng (Câu 8 – 9)', pts: '2 × 1,25đ = 2,50đ' },
      { lvl: 4, title: 'Mức 4 · Vận dụng cao — Thuần CSC (Câu 10)', pts: '1 × 1,50đ = 1,50đ' }
    ];

    let questionsHtml = '';
    levels.forEach((lv) => {
      const qs = exam.questions.filter((q) => q.level === lv.lvl);
      if (!qs.length) return;
      questionsHtml += `
        <div class="level-banner" data-lvl="${lv.lvl}">
          <span>${lv.title}</span>
          <span class="level-pts">${lv.pts}</span>
        </div>`;

      qs.forEach((q) => {
        const g = saved[q.num];
        const cardCls = g === 1 ? 'grade-full' : g === 0.5 ? 'grade-half' : '';
        questionsHtml += `
          <article class="ex-q-card ${cardCls}" data-qnum="${q.num}">
            <div class="ex-q-head">
              <span class="ex-q-badge">Câu ${q.num} · ${fmtPts(q.points)}đ</span>
              <span class="ex-q-tag">${q.topicTag}</span>
            </div>
            <div class="ex-q-body">${q.question}</div>
            <div class="ex-q-actions">
              <button type="button" class="mini-action-btn" data-toggle-hint="${q.num}">💡 Gợi ý</button>
              <button type="button" class="mini-action-btn" data-toggle-sol="${q.num}">✅ Lời giải & Biểu điểm</button>
            </div>
            <div class="hint-box" data-hint-box="${q.num}"><strong>Gợi ý:</strong> ${q.hint}</div>
            <div class="ex-sol-box" data-sol-box="${q.num}">
              <div style="font-weight:800;margin-bottom:5px">Đáp số: ${q.answer}</div>
              ${q.solution}
            </div>
            <div class="self-grade-row" role="group" aria-label="Tự chấm điểm Câu ${q.num}">
              <button type="button" class="sg-btn ${g === 1 ? 'is-full' : ''}" data-grade-q="${q.num}" data-mult="1">Đúng hết (+${fmtPts(q.points)}đ)</button>
              <button type="button" class="sg-btn ${g === 0.5 ? 'is-half' : ''}" data-grade-q="${q.num}" data-mult="0.5">Một phần (+50%)</button>
              <button type="button" class="sg-btn ${g === 0 ? 'is-zero' : ''}" data-grade-q="${q.num}" data-mult="0">Chưa làm (0đ)</button>
            </div>
          </article>`;
      });
    });

    examContent.innerHTML = `
      <section class="exam-meta-card">
        <div>
          <div class="slide-kicker">${chObj.name}</div>
          <h1 class="exam-meta-title">${exam.title}</h1>
          <div class="exam-meta-sub">10 câu tự luận · 10,00 điểm · Thời gian làm bài: ${exam.durationMin} phút · 100% thuần Cấp số cộng</div>
        </div>
        <div class="matrix-chips">
          <span class="matrix-chip">M1 Nhận biết: 3,00đ</span>
          <span class="matrix-chip">M2 Thông hiểu: 3,00đ</span>
          <span class="matrix-chip">M3 Vận dụng: 2,50đ</span>
          <span class="matrix-chip">M4 VDC thuần CSC: 1,50đ</span>
        </div>
        <div class="exam-tools-row">
          <div class="exam-timer-group">
            <span class="exam-timer-val" id="examTimerVal">45:00</span>
            <button type="button" class="exam-tool-btn" id="examTimerToggle">Bắt đầu</button>
            <button type="button" class="exam-tool-btn" id="examTimerReset" title="Đặt lại 45:00">↺</button>
          </div>
          <div style="display:inline-flex;gap:5px">
            <button type="button" class="exam-tool-btn ${quickKeyOpen ? 'is-active' : ''}" id="toggleQuickKeyBtn">📋 Đáp án nhanh</button>
            <button type="button" class="exam-tool-btn" id="printExamBtn">🖨️ In A4</button>
          </div>
        </div>
      </section>

      <section class="quick-key-panel ${quickKeyOpen ? 'show' : ''}" id="quickKeyPanel">
        <div class="quick-key-head">📋 Bảng đối chiếu đáp án nhanh — ${exam.code}</div>
        <table class="quick-key-table">
          <tbody>${quickRows}</tbody>
        </table>
      </section>

      ${questionsHtml}
    `;

    resetTimerForExam(exam);
    updateExamScoreFooter();
    examStage.scrollTop = 0;
    renderMath(examContent);
  }

  /* ------------------------------------------------------------------------
     Event Delegation
     ------------------------------------------------------------------------ */
  chapterRail.addEventListener('click', (e) => {
    const btn = e.target.closest('.ch-pill[data-ch]');
    if (!btn) return;
    activeCh = Number(btn.dataset.ch);
    activeExamIdx = 0;
    quickKeyOpen = false;
    renderChapterRail();
    renderExamTabs();
    renderStage();
  });

  examTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.exam-tab[data-exam-idx]');
    if (!btn) return;
    activeExamIdx = Number(btn.dataset.examIdx);
    quickKeyOpen = false;
    renderExamTabs();
    renderStage();
  });

  examContent.addEventListener('click', (e) => {
    if (e.target.closest('#examTimerToggle')) {
      toggleTimer();
      return;
    }
    if (e.target.closest('#examTimerReset')) {
      resetTimerForExam(getActiveExam());
      return;
    }
    if (e.target.closest('#printExamBtn')) {
      window.print();
      return;
    }
    const qkBtn = e.target.closest('#toggleQuickKeyBtn');
    if (qkBtn) {
      quickKeyOpen = !quickKeyOpen;
      qkBtn.classList.toggle('is-active', quickKeyOpen);
      const panel = document.getElementById('quickKeyPanel');
      if (panel) {
        panel.classList.toggle('show', quickKeyOpen);
        if (quickKeyOpen) renderMath(panel);
      }
      return;
    }

    const hintBtn = e.target.closest('[data-toggle-hint]');
    if (hintBtn) {
      const box = examContent.querySelector(`[data-hint-box="${hintBtn.dataset.toggleHint}"]`);
      if (box) {
        box.classList.toggle('show');
        if (box.classList.contains('show')) renderMath(box);
      }
      return;
    }

    const solBtn = e.target.closest('[data-toggle-sol]');
    if (solBtn) {
      const box = examContent.querySelector(`[data-sol-box="${solBtn.dataset.toggleSol}"]`);
      if (box) {
        box.classList.toggle('show');
        if (box.classList.contains('show')) renderMath(box);
      }
      return;
    }

    const gradeBtn = e.target.closest('[data-grade-q]');
    if (gradeBtn) {
      const exam = getActiveExam();
      if (!exam) return;
      const qnum = Number(gradeBtn.dataset.gradeQ);
      const mult = Number(gradeBtn.dataset.mult);
      if (!gradesState[exam.id]) gradesState[exam.id] = {};
      if (gradesState[exam.id][qnum] === mult) {
        delete gradesState[exam.id][qnum];
      } else {
        gradesState[exam.id][qnum] = mult;
      }
      saveGrades();

      const card = gradeBtn.closest('.ex-q-card');
      const cur = gradesState[exam.id][qnum];
      if (card) {
        card.classList.toggle('grade-full', cur === 1);
        card.classList.toggle('grade-half', cur === 0.5);
        card.querySelectorAll('.sg-btn').forEach((b) => {
          const bm = Number(b.dataset.mult);
          b.classList.toggle('is-full', cur === 1 && bm === 1);
          b.classList.toggle('is-half', cur === 0.5 && bm === 0.5);
          b.classList.toggle('is-zero', cur === 0 && bm === 0);
        });
      }
      updateExamScoreFooter();
    }
  });

  if (resetExamGradeBtn) {
    resetExamGradeBtn.addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      delete gradesState[exam.id];
      saveGrades();
      renderStage();
    });
  }

  mobileThemeBtn.addEventListener('click', toggleTheme);
  if (desktopThemeBtn) desktopThemeBtn.addEventListener('click', toggleTheme);
  if (viewModeBtn) viewModeBtn.addEventListener('click', toggleDesktopView);

  /* ------------------------------------------------------------------------
     Boot: Support ?ch=1..5&exam=1..3
     ------------------------------------------------------------------------ */
  function readUrlParams() {
    try {
      const params = new URLSearchParams(window.location.search);
      const ch = Number(params.get('ch'));
      if (Number.isInteger(ch) && ch >= 1 && ch <= 5) activeCh = ch;
      const ex = Number(params.get('exam'));
      if (Number.isInteger(ex) && ex >= 1) activeExamIdx = ex - 1;
    } catch (_) {
      /* Ignore URL parsing issues */
    }
  }

  applyTheme(safeGet(STORAGE_KEYS.theme, 'light'));
  applyDesktopView(safeGet(STORAGE_KEYS.view, 'frame'));
  readUrlParams();
  renderChapterRail();
  renderExamTabs();
  renderStage();

  window.addEventListener('load', () => {
    renderMath(examContent);
  });
})();
