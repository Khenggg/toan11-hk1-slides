/* ==========================================================================
   Toán 11 GDPT 2018 — 36 Slide Học Lý Thuyết (24) + Thực Hành Bài Tập (12)
   Sử dụng String.raw cho mọi chuỗi LaTeX để bảo toàn 100% ký hiệu KaTeX.
   ========================================================================== */

(function () {
  const GRADED_IDS = [];

  function registerGraded(id, type) {
    GRADED_IDS.push({ id, type });
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /* ------------------------------------------------------------------------
     WIDGET BUILDERS
     ------------------------------------------------------------------------ */

  function buildExampleBox(id, label, promptHtml, steps, hintHtml) {
    const stepsHtml = steps
      .map(
        (step, idx) => `
      <div class="step-item is-hidden" data-step-index="${idx}">
        <div class="step-title">Bước ${idx + 1}: ${step.title}</div>
        <div class="step-math">${step.math}</div>
        ${step.why ? `<div class="step-why"><strong>Vì sao làm vậy?</strong> ${step.why}</div>` : ''}
      </div>`
      )
      .join('');

    const hintBtn = hintHtml
      ? `<button type="button" class="step-btn" data-action="toggle-hint">Gợi ý nhanh</button>`
      : '';
    const hintBlock = hintHtml
      ? `<div class="hint-box" data-role="hint-box"><strong>Gợi ý:</strong> ${hintHtml}</div>`
      : '';

    return `
    <div class="example-box" data-example-id="${id}" data-total-steps="${steps.length}" data-revealed="0">
      <div class="example-head">
        <span class="example-badge">${label}</span>
        <span class="example-progress" data-role="progress">0 / ${steps.length} bước</span>
      </div>
      <div class="example-prompt">${promptHtml}</div>
      ${hintBlock}
      <div class="example-controls">
        ${hintBtn}
        <button type="button" class="step-btn primary" data-action="next-step">Xem bước 1/${steps.length}</button>
        <button type="button" class="step-btn" data-action="toggle-all">Hiện tất cả</button>
      </div>
      <div class="steps-list">${stepsHtml}</div>
    </div>`;
  }

  function buildMcqCard({ id, tag, question, options, correctIndex, explain }) {
    registerGraded(id, 'mcq');
    const letters = ['A', 'B', 'C', 'D'];
    const optsHtml = options
      .map(
        (opt, idx) => `
        <button type="button" class="mcq-opt" data-mcq-choice="${idx}">
          <span class="mcq-letter">${letters[idx]}</span>
          <span class="mcq-text">${opt}</span>
        </button>`
      )
      .join('');

    return `
    <div class="practice-card mcq-card" data-qid="${id}" data-qtype="mcq" data-answer="${correctIndex}">
      <div class="practice-head">
        <span class="practice-tag">${tag}</span>
        <span class="practice-status" data-role="status">Chọn 1 đáp án</span>
      </div>
      <div class="practice-question">${question}</div>
      <div class="mcq-options">${optsHtml}</div>
      <div class="practice-explain" data-role="explain"><strong>Lời giải:</strong> ${explain}</div>
      <div class="practice-actions">
        <button type="button" class="mini-action-btn" data-action="reset-mcq" hidden>Làm lại câu này</button>
      </div>
    </div>`;
  }

  function buildTfCard({ id, tag, intro, items }) {
    registerGraded(id, 'tf');
    const answersStr = items.map((it) => (it.answer ? 'T' : 'F')).join(',');
    const rowsHtml = items
      .map(
        (it, idx) => `
        <div class="tf-row" data-tf-idx="${idx}" data-tf-ans="${it.answer ? 'T' : 'F'}">
          <div class="tf-stmt"><strong>${it.letter})</strong> ${it.statement}</div>
          <div class="tf-btns">
            <button type="button" class="tf-btn" data-tf-pick="T">Đúng</button>
            <button type="button" class="tf-btn" data-tf-pick="F">Sai</button>
          </div>
          <div class="tf-note" data-role="tf-note"><strong>Đáp án ${it.answer ? 'ĐÚNG' : 'SAI'}:</strong> ${it.explain}</div>
        </div>`
      )
      .join('');

    return `
    <div class="practice-card tf-card" data-qid="${id}" data-qtype="tf" data-answers="${answersStr}">
      <div class="practice-head">
        <span class="practice-tag warn">${tag}</span>
        <span class="practice-status" data-role="status">Chọn Đúng/Sai 4 ý</span>
      </div>
      <div class="practice-question">${intro}</div>
      <div class="tf-list">${rowsHtml}</div>
      <div class="tf-score-pill" data-role="tf-score"></div>
      <div class="practice-actions">
        <button type="button" class="step-btn primary" data-action="grade-tf">Chấm điểm 4 ý</button>
        <button type="button" class="mini-action-btn" data-action="reset-tf">Làm lại</button>
      </div>
    </div>`;
  }

  function buildShortAnswerCard({ id, tag, question, answer, displayAnswer, placeholder, hint, explain }) {
    registerGraded(id, 'sa');
    return `
    <div class="practice-card sa-card" data-qid="${id}" data-qtype="sa" data-answer="${escapeAttr(answer)}" data-display-answer="${escapeAttr(displayAnswer)}">
      <div class="practice-head">
        <span class="practice-tag warn">${tag}</span>
        <span class="practice-status" data-role="status">Điền số</span>
      </div>
      <div class="practice-question">${question}</div>
      <div class="sa-input-row">
        <input type="text" class="sa-input" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="${escapeAttr(placeholder || 'Nhập số (VD: 3,5 hoặc 7/2)')}" aria-label="Ô nhập đáp án số">
        <button type="button" class="sa-check-btn" data-action="check-sa">Kiểm tra</button>
      </div>
      ${hint ? `<div class="sa-hint">${hint}</div>` : ''}
      <div class="practice-explain" data-role="explain"><strong>Đáp án đúng: ${displayAnswer}.</strong><br>${explain}</div>
      <div class="practice-actions">
        <button type="button" class="mini-action-btn" data-action="show-sa-explain">Xem lời giải</button>
        <button type="button" class="mini-action-btn" data-action="reset-sa">Xóa nhập lại</button>
      </div>
    </div>`;
  }

  /* ------------------------------------------------------------------------
     SVG DIAGRAMS (Responsive viewBox, theme-aware via CSS custom properties)
     ------------------------------------------------------------------------ */

  const SVG_UNIT_CIRCLE = `
  <div class="svg-card">
    <svg viewBox="0 0 340 210" role="img" aria-label="Đường tròn lượng giác với trục cos ngang, trục sin đứng và các góc đặc biệt">
      <defs>
        <marker id="arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-muted)" />
        </marker>
        <marker id="arr-arc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--svg-accent)" />
        </marker>
      </defs>

      <!-- Quadrant subtle labels (placed safely in outer corners, zero overlap) -->
      <text x="284" y="24" font-size="11" font-weight="700" fill="var(--svg-ok)">I (+, +)</text>
      <text x="18" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">II (−, +)</text>
      <text x="18" y="196" font-size="11" font-weight="700" fill="var(--svg-muted)">III (−, −)</text>
      <text x="276" y="196" font-size="11" font-weight="700" fill="var(--svg-muted)">IV (+, −)</text>

      <!-- Axes -->
      <line x1="36" y1="108" x2="306" y2="108" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#arr-axis)" />
      <line x1="170" y1="196" x2="170" y2="16" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#arr-axis)" />
      <text x="298" y="124" font-size="12" font-weight="800" fill="var(--svg-accent)" text-anchor="end">cos α</text>
      <text x="178" y="25" font-size="12" font-weight="800" fill="var(--svg-warn)">sin α</text>

      <!-- Unit circle R = 74 centered at (170, 108) -->
      <circle cx="170" cy="108" r="74" fill="none" stroke="var(--svg-ink)" stroke-width="1.8" />

      <!-- Rays for pi/6 (30), pi/4 (45), pi/3 (60) -->
      <line x1="170" y1="108" x2="234" y2="71" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="3 3" />
      <line x1="170" y1="108" x2="222" y2="56" stroke="var(--svg-accent)" stroke-width="1.4" stroke-dasharray="4 3" />
      <line x1="170" y1="108" x2="207" y2="44" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="3 3" />

      <!-- Positive direction arc -->
      <path d="M 200 108 A 30 30 0 0 0 191 87" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-arc)" />
      <text x="204" y="96" font-size="11" font-weight="700" fill="var(--svg-accent)">+</text>

      <!-- Special points -->
      <circle cx="244" cy="108" r="4" fill="var(--svg-accent)" />
      <text x="252" y="104" font-size="11.5" font-weight="700" fill="var(--svg-ink)">0 (1; 0)</text>

      <circle cx="234" cy="71" r="3.5" fill="var(--svg-accent)" />
      <text x="242" y="74" font-size="11" font-weight="700" fill="var(--svg-ink)">π/6 (30°)</text>

      <circle cx="222" cy="56" r="3.5" fill="var(--svg-accent)" />
      <text x="229" y="54" font-size="11" font-weight="700" fill="var(--svg-accent)">π/4 (45°)</text>

      <circle cx="207" cy="44" r="3.5" fill="var(--svg-accent)" />
      <text x="210" y="36" font-size="11" font-weight="700" fill="var(--svg-ink)">π/3 (60°)</text>

      <circle cx="170" cy="34" r="4" fill="var(--svg-warn)" />
      <text x="163" y="29" font-size="11.5" font-weight="700" fill="var(--svg-warn)" text-anchor="end">π/2 (90°)</text>

      <circle cx="96" cy="108" r="4" fill="var(--svg-ink)" />
      <text x="89" y="103" font-size="11.5" font-weight="700" fill="var(--svg-ink)" text-anchor="end">π (180°)</text>

      <circle cx="170" cy="182" r="3.5" fill="var(--svg-muted)" />
      <text x="178" y="194" font-size="11" font-weight="600" fill="var(--svg-muted)">−π/2</text>

      <circle cx="170" cy="108" r="2.8" fill="var(--svg-ink)" />
      <text x="160" y="121" font-size="11" font-weight="700" fill="var(--svg-muted)">O</text>
    </svg>
    <div class="svg-caption">Trục <strong>ngang = cos</strong> (trục đứng = <strong>sin</strong>). Chiều dương ngược chiều kim đồng hồ.</div>
  </div>`;

  const SVG_SIN_COS_WAVE = `
  <div class="svg-card">
    <svg viewBox="0 0 340 158" role="img" aria-label="Đồ thị hàm số y = sin x và y = cos x với chu kì 2 pi">
      <line x1="28" y1="34" x2="326" y2="34" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3" />
      <line x1="28" y1="122" x2="326" y2="122" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3" />
      <line x1="22" y1="78" x2="328" y2="78" stroke="var(--svg-muted)" stroke-width="1.3" />
      <line x1="84" y1="142" x2="84" y2="16" stroke="var(--svg-muted)" stroke-width="1.3" />

      <text x="77" y="38" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="end">1</text>
      <text x="77" y="126" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="end">−1</text>
      <text x="77" y="91" font-size="11" font-weight="700" fill="var(--svg-muted)" text-anchor="end">0</text>
      <text x="138" y="94" font-size="10.5" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">π/2</text>
      <text x="192" y="94" font-size="10.5" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">π</text>
      <text x="246" y="94" font-size="10.5" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">3π/2</text>
      <text x="300" y="94" font-size="10.5" font-weight="700" fill="var(--svg-accent)" text-anchor="middle">2π</text>

      <line x1="84" y1="138" x2="300" y2="138" stroke="var(--svg-accent)" stroke-width="1.4" />
      <line x1="84" y1="134" x2="84" y2="142" stroke="var(--svg-accent)" stroke-width="1.4" />
      <line x1="300" y1="134" x2="300" y2="142" stroke="var(--svg-accent)" stroke-width="1.4" />
      <text x="192" y="151" font-size="11" font-weight="700" fill="var(--svg-accent)" text-anchor="middle">1 chu kì T = 2π</text>

      <path d="M 30 122 C 49 122, 65 78, 84 78 C 103 78, 119 34, 138 34 C 157 34, 173 78, 192 78 C 211 78, 227 122, 246 122 C 265 122, 281 78, 300 78"
            fill="none" stroke="var(--svg-accent)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 30 78 C 49 78, 65 34, 84 34 C 103 34, 119 78, 138 78 C 157 78, 173 122, 192 122 C 211 122, 227 78, 246 78 C 265 78, 281 34, 300 34"
            fill="none" stroke="var(--svg-warn)" stroke-width="2.1" stroke-dasharray="6 4" stroke-linecap="round" />

      <line x1="186" y1="16" x2="206" y2="16" stroke="var(--svg-accent)" stroke-width="2.6" />
      <text x="210" y="20" font-size="11" font-weight="700" fill="var(--svg-accent)">y = sin x</text>
      <line x1="264" y1="16" x2="284" y2="16" stroke="var(--svg-warn)" stroke-width="2.2" stroke-dasharray="5 3" />
      <text x="288" y="20" font-size="11" font-weight="700" fill="var(--svg-warn)">y = cos x</text>
    </svg>
    <div class="svg-caption">Cả $\\sin x$ và $\\cos x$ đều dao động trong $[-1; 1]$ với chu kì $T = 2\\pi$.</div>
  </div>`;

  const SVG_HISTOGRAM_MODE = `
  <div class="svg-card">
    <svg viewBox="0 0 340 162" role="img" aria-label="Biểu đồ cột nhóm tần số minh họa cách tìm Mốt Mo">
      <line x1="36" y1="130" x2="320" y2="130" stroke="var(--svg-muted)" stroke-width="1.4" />
      <line x1="36" y1="130" x2="36" y2="18" stroke="var(--svg-muted)" stroke-width="1.4" />
      <text x="28" y="22" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="end">n</text>

      <rect x="52" y="96" width="52" height="34" rx="3" fill="var(--svg-grid)" opacity="0.55" stroke="var(--svg-muted)" stroke-width="1" />
      <rect x="104" y="68" width="52" height="62" rx="3" fill="var(--svg-grid)" opacity="0.8" stroke="var(--svg-muted)" stroke-width="1.2" />
      <text x="130" y="62" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">nₘ₋₁</text>

      <rect x="156" y="28" width="60" height="102" rx="3" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="2" />
      <text x="186" y="21" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">nₘ (Cao nhất)</text>

      <rect x="216" y="80" width="52" height="50" rx="3" fill="var(--svg-grid)" opacity="0.8" stroke="var(--svg-muted)" stroke-width="1.2" />
      <text x="242" y="74" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">nₘ₊₁</text>

      <rect x="268" y="106" width="42" height="24" rx="3" fill="var(--svg-grid)" opacity="0.55" stroke="var(--svg-muted)" stroke-width="1" />

      <line x1="156" y1="68" x2="216" y2="28" stroke="var(--svg-warn)" stroke-width="1.5" stroke-dasharray="4 3" />
      <line x1="156" y1="28" x2="216" y2="80" stroke="var(--svg-warn)" stroke-width="1.5" stroke-dasharray="4 3" />
      <circle cx="182" cy="51" r="3.6" fill="var(--svg-warn)" />
      <line x1="182" y1="51" x2="182" y2="130" stroke="var(--svg-warn)" stroke-width="1.8" />
      <circle cx="182" cy="130" r="3.5" fill="var(--svg-warn)" />

      <text x="156" y="145" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">uₘ</text>
      <text x="182" y="154" font-size="12" font-weight="800" fill="var(--svg-warn)" text-anchor="middle">Mₒ</text>
      <text x="216" y="145" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">uₘ₊₁</text>
    </svg>
    <div class="svg-caption">Mốt $M_o$ luôn nằm trong cột cao nhất $[u_m; u_{m+1})$ và bị kéo nghiêng về phía cột kề cao hơn.</div>
  </div>`;

  const SVG_PYRAMID_INTERSECTION = `
  <div class="svg-card">
    <svg viewBox="0 0 340 165" role="img" aria-label="Hình chóp S.ABCD minh họa giao tuyến SO của hai mặt phẳng (SAC) và (SBD)">
      <line x1="78" y1="114" x2="220" y2="96" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="220" y1="96" x2="278" y2="128" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="168" y1="20" x2="220" y2="96" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="78" y1="114" x2="278" y2="128" stroke="var(--svg-grid)" stroke-width="1.3" stroke-dasharray="4 3" />
      <line x1="126" y1="146" x2="220" y2="96" stroke="var(--svg-grid)" stroke-width="1.3" stroke-dasharray="4 3" />

      <line x1="168" y1="20" x2="78" y2="114" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="168" y1="20" x2="126" y2="146" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="168" y1="20" x2="278" y2="128" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="78" y1="114" x2="126" y2="146" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="126" y1="146" x2="278" y2="128" stroke="var(--svg-ink)" stroke-width="1.8" />

      <line x1="168" y1="20" x2="174" y2="121" stroke="var(--svg-accent)" stroke-width="2.2" stroke-dasharray="5 3" />

      <circle cx="168" cy="20" r="3.5" fill="var(--svg-accent)" />
      <text x="168" y="13" font-size="12" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">S</text>
      <circle cx="78" cy="114" r="3" fill="var(--svg-ink)" />
      <text x="66" y="118" font-size="12" font-weight="700" fill="var(--svg-ink)">A</text>
      <circle cx="126" cy="146" r="3" fill="var(--svg-ink)" />
      <text x="118" y="159" font-size="12" font-weight="700" fill="var(--svg-ink)">B</text>
      <circle cx="278" cy="128" r="3" fill="var(--svg-ink)" />
      <text x="285" y="132" font-size="12" font-weight="700" fill="var(--svg-ink)">C</text>
      <circle cx="220" cy="96" r="3" fill="var(--svg-muted)" />
      <text x="226" y="92" font-size="12" font-weight="700" fill="var(--svg-muted)">D</text>
      <circle cx="174" cy="121" r="3.8" fill="var(--svg-warn)" />
      <text x="178" y="135" font-size="12" font-weight="800" fill="var(--svg-warn)">O</text>
    </svg>
    <div class="svg-caption">Điểm chung thứ nhất là $S$, điểm chung thứ hai là $O = AC \\cap BD \\Rightarrow (SAC) \\cap (SBD) = SO$.</div>
  </div>`;

  const SVG_THREE_INTERSECTIONS = `
  <div class="svg-card">
    <svg viewBox="0 0 340 132" role="img" aria-label="Định lí 3 đường giao tuyến: đồng quy hoặc đôi một song song">
      <line x1="170" y1="10" x2="170" y2="122" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3" />

      <text x="85" y="16" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">TH 1: Đồng quy tại I</text>
      <polygon points="85,32 32,110 85,118" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.2" />
      <polygon points="85,32 85,118 140,104" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.2" />
      <line x1="85" y1="32" x2="32" y2="110" stroke="var(--svg-accent)" stroke-width="2" />
      <line x1="85" y1="32" x2="85" y2="118" stroke="var(--svg-ink)" stroke-width="2" />
      <line x1="85" y1="32" x2="140" y2="104" stroke="var(--svg-warn)" stroke-width="2" />
      <circle cx="85" cy="32" r="4" fill="var(--svg-danger)" />
      <text x="95" y="34" font-size="12" font-weight="800" fill="var(--svg-danger)">I</text>
      <text x="42" y="90" font-size="11" font-weight="700" fill="var(--svg-accent)">a</text>
      <text x="90" y="96" font-size="11" font-weight="700" fill="var(--svg-ink)">b</text>
      <text x="128" y="88" font-size="11" font-weight="700" fill="var(--svg-warn)">c</text>

      <text x="255" y="16" font-size="11.5" font-weight="800" fill="var(--svg-ok)" text-anchor="middle">TH 2: Đôi một song song</text>
      <polygon points="208,36 254,50 254,116 208,102" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.2" />
      <polygon points="254,50 302,36 302,102 254,116" fill="var(--svg-warn-soft)" stroke="var(--svg-warn)" stroke-width="1.2" />
      <line x1="208" y1="28" x2="208" y2="112" stroke="var(--svg-accent)" stroke-width="2.1" />
      <line x1="254" y1="42" x2="254" y2="122" stroke="var(--svg-ink)" stroke-width="2.1" />
      <line x1="302" y1="28" x2="302" y2="112" stroke="var(--svg-warn)" stroke-width="2.1" />
      <text x="197" y="75" font-size="11.5" font-weight="700" fill="var(--svg-accent)">a</text>
      <text x="260" y="88" font-size="11.5" font-weight="700" fill="var(--svg-ink)">b</text>
      <text x="309" y="75" font-size="11.5" font-weight="700" fill="var(--svg-warn)">c</text>
    </svg>
    <div class="svg-caption">Nếu 2 trong 3 giao tuyến cắt nhau tại $I$ thì đường thứ 3 cũng đi qua $I$; nếu song song thì cả 3 cùng song song.</div>
  </div>`;

  const SVG_LINE_PARALLEL_PLANE = `
  <div class="svg-card">
    <svg viewBox="0 0 340 156" role="img" aria-label="Hình chóp S.ABCD đáy hình bình hành với MN song song mặt phẳng (SBC)">
      <polygon points="168,18 124,138 282,124" fill="var(--svg-accent-soft)" />
      <line x1="74" y1="108" x2="232" y2="94" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="232" y1="94" x2="282" y2="124" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />
      <line x1="168" y1="18" x2="232" y2="94" stroke="var(--svg-muted)" stroke-width="1.4" stroke-dasharray="5 4" />

      <line x1="168" y1="18" x2="74" y2="108" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="168" y1="18" x2="124" y2="138" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="168" y1="18" x2="282" y2="124" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="74" y1="108" x2="124" y2="138" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="124" y1="138" x2="282" y2="124" stroke="var(--svg-accent)" stroke-width="2.5" />

      <line x1="121" y1="63" x2="200" y2="56" stroke="var(--svg-ok)" stroke-width="2.6" />
      <circle cx="121" cy="63" r="3.8" fill="var(--svg-ok)" />
      <text x="108" y="60" font-size="12" font-weight="800" fill="var(--svg-ok)">M</text>
      <circle cx="200" cy="56" r="3.8" fill="var(--svg-ok)" />
      <text x="208" y="54" font-size="12" font-weight="800" fill="var(--svg-ok)">N</text>

      <text x="168" y="12" font-size="12" font-weight="800" fill="var(--svg-ink)" text-anchor="middle">S</text>
      <text x="61" y="112" font-size="12" font-weight="700" fill="var(--svg-ink)">A</text>
      <text x="115" y="151" font-size="12" font-weight="700" fill="var(--svg-accent)">B</text>
      <text x="288" y="128" font-size="12" font-weight="700" fill="var(--svg-accent)">C</text>
      <text x="238" y="92" font-size="12" font-weight="700" fill="var(--svg-muted)">D</text>
      <text x="204" y="122" font-size="11" font-weight="700" fill="var(--svg-accent)">(SBC)</text>
    </svg>
    <div class="svg-caption">$MN \\parallel AD$ và $AD \\parallel BC \\Rightarrow MN \\parallel BC \\subset (SBC) \\Rightarrow MN \\parallel (SBC)$.</div>
  </div>`;

  const SVG_THALES_SPACE = `
  <div class="svg-card">
    <svg viewBox="0 0 340 164" role="img" aria-label="Ba mặt phẳng song song (P), (Q), (R) chắn hai cát tuyến theo Định lí Thales trong không gian">
      <polygon points="56,36 274,36 306,16 88,16" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.3" />
      <polygon points="56,90 274,90 306,70 88,70" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.3" />
      <polygon points="56,144 274,144 306,124 88,124" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.3" />

      <text x="46" y="34" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="end">(P)</text>
      <text x="46" y="88" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="end">(Q)</text>
      <text x="46" y="142" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="end">(R)</text>

      <line x1="138" y1="6" x2="108" y2="156" stroke="var(--svg-ink)" stroke-width="2" />
      <circle cx="134" cy="26" r="3.6" fill="var(--svg-ink)" />
      <text x="122" y="25" font-size="11.5" font-weight="800" fill="var(--svg-ink)">A</text>
      <circle cx="123" cy="80" r="3.6" fill="var(--svg-ink)" />
      <text x="111" y="79" font-size="11.5" font-weight="800" fill="var(--svg-ink)">B</text>
      <circle cx="112" cy="134" r="3.6" fill="var(--svg-ink)" />
      <text x="100" y="133" font-size="11.5" font-weight="800" fill="var(--svg-ink)">C</text>

      <line x1="212" y1="6" x2="254" y2="156" stroke="var(--svg-warn)" stroke-width="2" />
      <circle cx="218" cy="26" r="3.6" fill="var(--svg-warn)" />
      <text x="226" y="26" font-size="11.5" font-weight="800" fill="var(--svg-warn)">A'</text>
      <circle cx="233" cy="80" r="3.6" fill="var(--svg-warn)" />
      <text x="242" y="80" font-size="11.5" font-weight="800" fill="var(--svg-warn)">B'</text>
      <circle cx="248" cy="134" r="3.6" fill="var(--svg-warn)" />
      <text x="257" y="134" font-size="11.5" font-weight="800" fill="var(--svg-warn)">C'</text>
    </svg>
    <div class="svg-caption">3 mặt phẳng song song chắn trên 2 cát tuyến các đoạn tỉ lệ: $\\dfrac{AB}{BC} = \\dfrac{A'B'}{B'C'}$.</div>
  </div>`;

  const SVG_PRISM = `
  <div class="svg-card">
    <svg viewBox="0 0 340 132" role="img" aria-label="Hình lăng trụ tam giác ABC.A'B'C' với hai đáy song song và các cạnh bên song song bằng nhau">
      <polygon points="78,34 224,34 138,14" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8" />
      <line x1="54" y1="112" x2="114" y2="92" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="5 4" />
      <line x1="114" y1="92" x2="200" y2="112" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="5 4" />
      <line x1="54" y1="112" x2="200" y2="112" stroke="var(--svg-ink)" stroke-width="1.8" />

      <line x1="78" y1="34" x2="54" y2="112" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="224" y1="34" x2="200" y2="112" stroke="var(--svg-ink)" stroke-width="1.8" />
      <line x1="138" y1="14" x2="114" y2="92" stroke="var(--svg-muted)" stroke-width="1.5" stroke-dasharray="5 4" />

      <text x="64" y="36" font-size="11.5" font-weight="700" fill="var(--svg-accent)">A'</text>
      <text x="230" y="37" font-size="11.5" font-weight="700" fill="var(--svg-accent)">B'</text>
      <text x="138" y="10" font-size="11.5" font-weight="700" fill="var(--svg-accent)" text-anchor="middle">C'</text>

      <text x="41" y="116" font-size="11.5" font-weight="700" fill="var(--svg-ink)">A</text>
      <text x="206" y="116" font-size="11.5" font-weight="700" fill="var(--svg-ink)">B</text>
      <text x="120" y="88" font-size="11.5" font-weight="700" fill="var(--svg-muted)">C</text>

      <text x="234" y="76" font-size="10.5" font-weight="700" fill="var(--svg-ok)">AA' ∥ BB' ∥ CC'</text>
    </svg>
    <div class="svg-caption">Lăng trụ có 2 đáy bằng nhau trên 2 mp song song; các mặt bên đều là <strong>hình bình hành</strong>.</div>
  </div>`;

  /* ------------------------------------------------------------------------
     36 SLIDES DATA (24 Theory + 12 Interactive Practice)
     ------------------------------------------------------------------------ */

  window.SLIDES_DATA = [
    /* ===================== SLIDE 1 (THEORY) ===================== */
    {
      id: 1,
      kind: 'theory',
      group: 'Mở đầu & Chiến lược',
      badge: 'Tổng quan HK1',
      shortChapter: 'Bản đồ ôn tập',
      tocTitle: 'Trang bìa & Bản đồ 5 chuyên đề',
      html: String.raw`
        <div class="cover-hero">
          <div class="cover-edition">GDPT 2018 · KNTT · CTST · Cánh Diều</div>
          <h1 class="cover-title">Ôn Tập & Luyện Đề Toán 11 — Cuối Học Kỳ 1</h1>
          <p class="cover-sub"><strong>24 slide Lý thuyết</strong> tinh gọn kèm <strong>12 slide Bài tập tương tác</strong> chấm điểm ngay (Trắc nghiệm, Đúng/Sai 4 ý, Điền số, Tự luận).</p>
          <div class="hero-cta-row">
            <button type="button" class="cta-btn primary" data-jump="1">Bắt đầu học (36)</button>
            <button type="button" class="cta-btn practice" data-open-toc="practice">Kho Bài tập (12)</button>
          </div>
        </div>

        <div class="section-label">Bản đồ 5 chuyên đề + Mini-Test (chạm để đi nhanh)</div>
        <div class="roadmap-list">
          <button type="button" class="roadmap-item" data-jump="2">
            <span class="roadmap-num">01</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Hàm số & Phương trình Lượng giác</div>
              <div class="roadmap-slides">Slide 3 – 9 · 5 lý thuyết + 2 slide bài tập</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="9">
            <span class="roadmap-num">02</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Dãy số, Cấp số cộng & Cấp số nhân</div>
              <div class="roadmap-slides">Slide 10 – 15 · 4 lý thuyết + 2 slide bài tập</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="15">
            <span class="roadmap-num">03</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Mẫu số liệu ghép nhóm (Thống kê mới)</div>
              <div class="roadmap-slides">Slide 16 – 20 · 3 lý thuyết + 2 slide bài tập</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="20">
            <span class="roadmap-num">04</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Quan hệ Song song trong Không gian</div>
              <div class="roadmap-slides">Slide 21 – 27 · 5 lý thuyết + 2 slide bài tập</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="27">
            <span class="roadmap-num">05</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Giới hạn & Hàm số Liên tục</div>
              <div class="roadmap-slides">Slide 28 – 34 · 5 lý thuyết + 2 slide bài tập</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="34">
            <span class="roadmap-num">★</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Mini-Test Tổng Hợp & Bảng Điểm</div>
              <div class="roadmap-slides">Slide 35 – 36 · Trộn 5 chuyên đề + Checklist soát bài</div>
            </div>
          </button>
        </div>
      `
    },

    /* ===================== SLIDE 2 (THEORY) ===================== */
    {
      id: 2,
      kind: 'theory',
      group: 'Mở đầu & Chiến lược',
      badge: 'Chiến lược thi',
      shortChapter: 'Cấu trúc đề 90 phút',
      tocTitle: 'Cấu trúc đề thi & Phân bổ 90 phút',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chiến lược phòng thi · Form mới GDPT 2018</div>
          <h2 class="slide-title">Cấu trúc Đề thi Cuối HK1 & Chia thời gian 90 phút</h2>
        </div>

        <div class="exam-grid">
          <div class="exam-card">
            <div class="exam-part">Phần I · TN 4 chọn 1</div>
            <div class="exam-score">3,0 điểm</div>
            <div class="exam-desc">12 câu (0,25đ/câu). Chủ yếu Nhận biết & Thông hiểu.</div>
            <span class="exam-time">~ 20 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần II · Đúng / Sai</div>
            <div class="exam-score">2,0 điểm</div>
            <div class="exam-desc">2–4 câu (mỗi câu 4 ý a, b, c, d). Xoáy sâu bẫy lý thuyết.</div>
            <span class="exam-time">~ 20 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần III · Trả lời ngắn</div>
            <div class="exam-score">2,0 điểm</div>
            <div class="exam-desc">4 câu điền số: giới hạn, CSC/CSN, thống kê, thực tế.</div>
            <span class="exam-time">~ 20 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần IV · Tự luận</div>
            <div class="exam-score">3,0 điểm</div>
            <div class="exam-desc">2–3 bài: tìm $m$ liên tục, tính $\lim$, chứng minh song song.</div>
            <span class="exam-time">~ 25 phút</span>
          </div>
        </div>

        <div class="tip-box">
          <div class="callout-head">Quy tắc 5 phút vàng cuối giờ</div>
          Luôn chừa <strong>5 phút cuối</strong> soát 3 lỗi hay mất điểm oan nhất: <strong>(1)</strong> Làm tròn đúng yêu cầu ở Phần III, <strong>(2)</strong> Dấu trừ của $\sqrt{x^2}=-x$ khi $x\to-\infty$, <strong>(3)</strong> Quên điều kiện $d \not\subset (P)$ khi chứng minh hình không gian.
        </div>

        <div class="card">
          <div class="card-title">3 thay đổi lớn của GDPT 2018 cần nhớ</div>
          <ul class="clean-list">
            <li><strong>Giới hạn & Liên tục</strong> chuyển lên ngay HK1 — chiếm tỷ trọng tự luận cao nhất.</li>
            <li><strong>Thống kê ghép nhóm</strong> hoàn toàn mới — dễ ăn trọn điểm nếu thuộc công thức.</li>
            <li><strong>Lượng giác</strong> bỏ phương trình đánh đố, ưu tiên bản chất & bài toán thực tế.</li>
          </ul>
        </div>
      `
    },

    /* ===================== SLIDE 3 (THEORY - CĐ 1) ===================== */
    {
      id: 3,
      kind: 'theory',
      group: 'CĐ 1 · Lượng giác',
      badge: 'CĐ 1 · Lượng giác',
      shortChapter: 'Đường tròn & Radian',
      tocTitle: 'Đường tròn lượng giác & Độ ↔ Radian',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 1 · Nền tảng</div>
          <h2 class="slide-title">Đường tròn lượng giác & Quy đổi Độ $\leftrightarrow$ Radian</h2>
        </div>

        ${SVG_UNIT_CIRCLE}

        <div class="formula-card">
          <div class="formula-label">Quy đổi đơn vị & Độ dài cung tròn</div>
          $$\alpha^\circ = \alpha \cdot \frac{\pi}{180}\text{ (rad)}$$
          $$a\text{ rad} = \left(a \cdot \frac{180}{\pi}\right)^\circ \quad;\quad l = R \cdot \alpha$$
          <div class="formula-note">Trong công thức độ dài cung tròn $l = R \cdot \alpha$, góc $\alpha$ bắt buộc tính bằng <strong>radian</strong>.</div>
        </div>

        <div class="tip-box">
          <div class="callout-head">Mẹo nhớ nhanh trong 3 giây</div>
          Chỉ cần nhớ mốc gốc <strong>$180^\circ = \pi$ rad</strong>: chia 2 ra $\frac{\pi}{2} = 90^\circ$, chia 3 ra $\frac{\pi}{3} = 60^\circ$, chia 4 ra $\frac{\pi}{4} = 45^\circ$, chia 6 ra $\frac{\pi}{6} = 30^\circ$.
        </div>
      `
    },

    /* ===================== SLIDE 4 (THEORY - CĐ 1) ===================== */
    {
      id: 4,
      kind: 'theory',
      group: 'CĐ 1 · Lượng giác',
      badge: 'CĐ 1 · Lượng giác',
      shortChapter: 'Hệ thức & Cung liên kết',
      tocTitle: '4 Hệ thức cơ bản & Khẩu quyết cung liên kết',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 1 · Biến đổi cơ bản</div>
          <h2 class="slide-title">4 Hệ thức cơ bản & Khẩu quyết cung liên kết</h2>
        </div>

        <div class="formula-card">
          <div class="formula-label">4 Hệ thức lượng giác cốt lõi</div>
          $$\sin^2\alpha + \cos^2\alpha = 1 \quad;\quad \tan\alpha \cdot \cot\alpha = 1$$
          $$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha} \quad;\quad 1 + \cot^2\alpha = \frac{1}{\sin^2\alpha}$$
        </div>

        <div class="info-box">
          <div class="callout-head">Khẩu quyết bất bại</div>
          <strong>"Cos đối – Sin bù – Phụ chéo – Khác $\pi$ tang, cotang"</strong><br>
          Tên nào được nhắc thì <strong>giữ nguyên dấu</strong>, các hàm còn lại <strong>đổi dấu</strong>!
        </div>

        <div class="quad-grid">
          <div class="quad-card">
            <span class="quad-tag">1. Cos đối ($-\alpha$)</span>
            <p>$\cos(-\alpha) = \cos\alpha$<br>$\sin(-\alpha) = -\sin\alpha$<br>$\tan(-\alpha) = -\tan\alpha$</p>
          </div>
          <div class="quad-card">
            <span class="quad-tag">2. Sin bù ($\pi - \alpha$)</span>
            <p>$\sin(\pi - \alpha) = \sin\alpha$<br>$\cos(\pi - \alpha) = -\cos\alpha$<br>$\tan(\pi - \alpha) = -\tan\alpha$</p>
          </div>
          <div class="quad-card">
            <span class="quad-tag">3. Phụ chéo ($\frac{\pi}{2}-\alpha$)</span>
            <p>$\sin(\frac{\pi}{2}-\alpha) = \cos\alpha$<br>$\cos(\frac{\pi}{2}-\alpha) = \sin\alpha$<br>$\tan(\frac{\pi}{2}-\alpha) = \cot\alpha$</p>
          </div>
          <div class="quad-card">
            <span class="quad-tag">4. Khác $\pi$ ($\pi + \alpha$)</span>
            <p>$\tan(\pi + \alpha) = \tan\alpha$<br>$\cot(\pi + \alpha) = \cot\alpha$<br>$\sin, \cos$ đều đổi dấu</p>
          </div>
        </div>
      `
    },

    /* ===================== SLIDE 5 (THEORY - CĐ 1) ===================== */
    {
      id: 5,
      kind: 'theory',
      group: 'CĐ 1 · Lượng giác',
      badge: 'CĐ 1 · Lượng giác',
      shortChapter: 'Bộ công thức lượng giác',
      tocTitle: 'Công thức Cộng, Nhân đôi, Hạ bậc, Tích ↔ Tổng',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 1 · Bảng vàng công thức</div>
          <h2 class="slide-title">Bộ Công thức Lượng giác cốt lõi</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">1. Công thức Cộng (Cos đảo dấu · Sin giữ dấu)</div>
          $$\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$$
          $$\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$$
          $$\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a\tan b}$$
        </div>

        <div class="formula-card compact">
          <div class="formula-label">2. Nhân đôi & Hạ bậc (dùng nhiều nhất!)</div>
          $$\sin 2a = 2\sin a\cos a \quad;\quad \tan 2a = \frac{2\tan a}{1 - \tan^2 a}$$
          $$\begin{aligned}\cos 2a &= \cos^2 a - \sin^2 a \\ &= 2\cos^2 a - 1 = 1 - 2\sin^2 a\end{aligned}$$
          $$\cos^2 a = \frac{1 + \cos 2a}{2} \quad;\quad \sin^2 a = \frac{1 - \cos 2a}{2}$$
        </div>

        <div class="formula-card compact">
          <div class="formula-label">3. Tích $\to$ Tổng (đều có $\frac{1}{2}$, hiệu trước tổng sau)</div>
          $$\cos a\cos b = \tfrac{1}{2}[\cos(a-b) + \cos(a+b)]$$
          $$\sin a\sin b = \tfrac{1}{2}[\cos(a-b) - \cos(a+b)]$$
          $$\sin a\cos b = \tfrac{1}{2}[\sin(a-b) + \sin(a+b)]$$
        </div>

        <div class="formula-card compact">
          <div class="formula-label">4. Tổng $\to$ Tích (Nhớ: $\cos - \cos = -2\sin\sin$!)</div>
          $$\cos u + \cos v = 2\cos\tfrac{u+v}{2}\cos\tfrac{u-v}{2}$$
          $$\cos u - \cos v = -2\sin\tfrac{u+v}{2}\sin\tfrac{u-v}{2}$$
          $$\sin u \pm \sin v = 2\sin\tfrac{u\pm v}{2}\cos\tfrac{u\mp v}{2}$$
        </div>
      `
    },

    /* ===================== SLIDE 6 (THEORY - CĐ 1) ===================== */
    {
      id: 6,
      kind: 'theory',
      group: 'CĐ 1 · Lượng giác',
      badge: 'CĐ 1 · Lượng giác',
      shortChapter: '4 Hàm số lượng giác',
      tocTitle: '4 Hàm số lượng giác & Đồ thị sóng',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 1 · Hàm số</div>
          <h2 class="slide-title">4 Hàm số lượng giác & Đồ thị sóng</h2>
        </div>

        ${SVG_SIN_COS_WAVE}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Hàm số</th>
                <th>Tập XĐ $D$</th>
                <th>Tập GT</th>
                <th>Chẵn/Lẻ</th>
                <th>Chu kì</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>$\sin x$</strong></td>
                <td>$\mathbb{R}$</td>
                <td>$[-1;1]$</td>
                <td>Lẻ</td>
                <td>$2\pi$</td>
              </tr>
              <tr>
                <td><strong>$\cos x$</strong></td>
                <td>$\mathbb{R}$</td>
                <td>$[-1;1]$</td>
                <td><strong>Chẵn</strong></td>
                <td>$2\pi$</td>
              </tr>
              <tr>
                <td><strong>$\tan x$</strong></td>
                <td>$\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\}$</td>
                <td>$\mathbb{R}$</td>
                <td>Lẻ</td>
                <td>$\pi$</td>
              </tr>
              <tr>
                <td><strong>$\cot x$</strong></td>
                <td>$\mathbb{R}\setminus\{k\pi\}$</td>
                <td>$\mathbb{R}$</td>
                <td>Lẻ</td>
                <td>$\pi$</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Chu kì hàm hợp (câu trắc nghiệm hay hỏi)</div>
          $$y = \sin(ax+b),\ \cos(ax+b) \Rightarrow T = \frac{2\pi}{|a|}$$
          $$y = \tan(ax+b),\ \cot(ax+b) \Rightarrow T = \frac{\pi}{|a|}$$
        </div>

        <div class="tip-box">
          <div class="callout-head">Mẹo nhớ tính Chẵn / Lẻ</div>
          Trong 4 hàm cơ bản, <strong>chỉ duy nhất $y = \cos x$ là hàm CHẴN</strong> (đồ thị đối xứng trục $Oy$); 3 hàm còn lại đều là hàm LẺ (đối xứng gốc $O$).
        </div>
      `
    },

    /* ===================== SLIDE 7 (THEORY - CĐ 1) ===================== */
    {
      id: 7,
      kind: 'theory',
      group: 'CĐ 1 · Lượng giác',
      badge: 'CĐ 1 · Lượng giác',
      shortChapter: 'Phương trình lượng giác',
      tocTitle: 'PTLG cơ bản, Ví dụ mẫu & Bẫy hay sai',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 1 · Thực chiến giải PT</div>
          <h2 class="slide-title">Phương trình lượng giác cơ bản & Nghiệm đặc biệt</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">4 Phương trình cơ bản ($k \in \mathbb{Z}$)</div>
          $$\sin x = \sin\alpha \Leftrightarrow \begin{cases} x = \alpha + k2\pi \\ x = \pi - \alpha + k2\pi \end{cases}$$
          $$\cos x = \cos\alpha \Leftrightarrow x = \pm\alpha + k2\pi$$
          $$\tan x = \tan\alpha \Leftrightarrow x = \alpha + k\pi \quad (\cos x \ne 0)$$
          $$\cot x = \cot\alpha \Leftrightarrow x = \alpha + k\pi \quad (\sin x \ne 0)$$
          <div class="formula-note"><strong>Đặc biệt:</strong> $\sin x = 0 \Leftrightarrow x = k\pi$ · $\cos x = 0 \Leftrightarrow x = \frac{\pi}{2}+k\pi$ · $\sin x = \pm 1 \Leftrightarrow x = \pm\frac{\pi}{2}+k2\pi$ · $\cos x = 1 \Leftrightarrow k2\pi$ · $\cos x = -1 \Leftrightarrow \pi + k2\pi$.</div>
        </div>

        ${buildExampleBox(
          'ex-slide-7',
          'Ví dụ mẫu · Giải từng bước',
          String.raw`Giải phương trình: $\sin\left(2x - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.`,
          [
            {
              title: 'Đưa vế phải về $\\sin\\alpha$',
              math: String.raw`Ta có $\dfrac{1}{2} = \sin\dfrac{\pi}{6}$ nên phương trình trở thành: $$\sin\left(2x - \frac{\pi}{6}\right) = \sin\frac{\pi}{6}$$`,
              why: String.raw`Kiểm tra $\left|\frac{1}{2}\right| \le 1$ nên PT có nghiệm; dùng radian thống nhất với $-\frac{\pi}{6}$.`
            },
            {
              title: 'Áp dụng công thức nghiệm của $\\sin$',
              math: String.raw`$$\begin{cases} 2x - \dfrac{\pi}{6} = \dfrac{\pi}{6} + k2\pi \\ 2x - \dfrac{\pi}{6} = \pi - \dfrac{\pi}{6} + k2\pi \end{cases} \ (k \in \mathbb{Z})$$`,
              why: String.raw`Hai góc có cùng giá trị $\sin$ thì hoặc bằng nhau, hoặc bù nhau (cộng chu kì $k2\pi$).`
            },
            {
              title: 'Chuyển vế và chia 2 để tìm $x$',
              math: String.raw`$$\begin{cases} 2x = \dfrac{\pi}{3} + k2\pi \\ 2x = \pi + k2\pi \end{cases} \Leftrightarrow \begin{cases} x = \dfrac{\pi}{6} + k\pi \\ x = \dfrac{\pi}{2} + k\pi \end{cases} \ (k \in \mathbb{Z})$$`,
              why: String.raw`Nhớ chia <strong>cả phần đuôi $k2\pi$</strong> cho $2$ để được $k\pi$!`
            }
          ]
        )}

        <div class="trap-box danger">
          <div class="callout-head">Bẫy hay mất điểm nhất trong đề thi</div>
          1. Viết lẫn độ & radian như $30^\circ + k2\pi$ là <strong>SAI</strong> (phải là $30^\circ + k360^\circ$ hoặc $\frac{\pi}{6} + k2\pi$).<br>
          2. Quên điều kiện $|m| \le 1$ cho $\sin x = m, \cos x = m$.<br>
          3. Quên đối chiếu ĐKXĐ với $\tan, \cot$ hoặc khi chia 2 quên chia $k2\pi$.
        </div>
      `
    },

    /* ===================== SLIDE 8 (PRACTICE - CĐ 1 P1) ===================== */
    {
      id: 8,
      kind: 'practice',
      group: 'CĐ 1 · Lượng giác',
      badge: 'BÀI TẬP · CĐ 1 (1/2)',
      shortChapter: 'Bài tập Lượng giác (1)',
      tocTitle: 'Bài tập CĐ 1 (P1): 3 câu Trắc nghiệm Lượng giác',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành ngay · Chuyên đề 1</div>
          <h2 class="slide-title">Bài tập CĐ 1 (Phần 1): Trắc nghiệm Lượng giác</h2>
          <p class="slide-lead">Chạm chọn đáp án để chấm điểm ngay và xem giải thích chi tiết.</p>
        </div>

        ${buildMcqCard({
          id: 'q-cd1-1',
          tag: 'Câu 1 · Hệ thức cơ bản',
          question: String.raw`Cho $\sin\alpha = \dfrac{3}{5}$ và $\dfrac{\pi}{2} < \alpha < \pi$. Giá trị của $\cos\alpha$ bằng:`,
          options: [
            String.raw`$\dfrac{4}{5}$`,
            String.raw`$-\dfrac{4}{5}$`,
            String.raw`$-\dfrac{3}{4}$`,
            String.raw`$\dfrac{16}{25}$`
          ],
          correctIndex: 1,
          explain: String.raw`$\cos^2\alpha = 1 - \left(\frac{3}{5}\right)^2 = \frac{16}{25} \Rightarrow \cos\alpha = \pm\frac{4}{5}$. Vì $\alpha \in \left(\frac{\pi}{2}; \pi\right)$ (góc phần tư II) nên $\cos\alpha < 0 \Rightarrow \cos\alpha = -\dfrac{4}{5}$.`
        })}

        ${buildMcqCard({
          id: 'q-cd1-2',
          tag: 'Câu 2 · Chu kì hàm hợp',
          question: String.raw`Chu kì tuần hoàn $T$ của hàm số $y = \sin\left(3x - \dfrac{\pi}{4}\right)$ là:`,
          options: [
            String.raw`$2\pi$`,
            String.raw`$\dfrac{\pi}{3}$`,
            String.raw`$\dfrac{2\pi}{3}$`,
            String.raw`$6\pi$`
          ],
          correctIndex: 2,
          explain: String.raw`Hàm $y = \sin(ax + b)$ có chu kì $T = \dfrac{2\pi}{|a|}$. Với $a = 3 \Rightarrow T = \dfrac{2\pi}{3}$.`
        })}

        ${buildMcqCard({
          id: 'q-cd1-3',
          tag: 'Câu 3 · Đếm nghiệm PTLG',
          question: String.raw`Số nghiệm của phương trình $\cos x = -\dfrac{1}{2}$ trên đoạn $[0; 2\pi]$ là:`,
          options: [
            String.raw`$1$ nghiệm`,
            String.raw`$2$ nghiệm`,
            String.raw`$3$ nghiệm`,
            String.raw`$4$ nghiệm`
          ],
          correctIndex: 1,
          explain: String.raw`$\cos x = -\frac{1}{2} \Leftrightarrow x = \pm\frac{2\pi}{3} + k2\pi$. Trên $[0; 2\pi]$ có đúng <strong>2 nghiệm</strong>: $x = \dfrac{2\pi}{3}$ ($k=0$) và $x = \dfrac{4\pi}{3}$ ($k=1$).`
        })}
      `
    },

    /* ===================== SLIDE 9 (PRACTICE - CĐ 1 P2) ===================== */
    {
      id: 9,
      kind: 'practice',
      group: 'CĐ 1 · Lượng giác',
      badge: 'BÀI TẬP · CĐ 1 (2/2)',
      shortChapter: 'Bài tập Lượng giác (2)',
      tocTitle: 'Bài tập CĐ 1 (P2): Đúng/Sai 4 ý & Tự luận PTLG',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành nâng cao · Chuyên đề 1</div>
          <h2 class="slide-title">Bài tập CĐ 1 (Phần 2): Đúng/Sai & Tự luận</h2>
        </div>

        ${buildTfCard({
          id: 'tf-cd1-1',
          tag: 'Đúng / Sai 4 ý · Chuẩn Bộ GD',
          intro: String.raw`Xét hàm số $y = 2\cos 2x + 1$ và các phương trình lượng giác cơ bản:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Tập giá trị của hàm số $y = 2\cos 2x + 1$ là $[-1; 3]$.`,
              answer: true,
              explain: String.raw`Vì $-1 \le \cos 2x \le 1 \Rightarrow -2 + 1 \le 2\cos 2x + 1 \le 2 + 1$, tức $y \in [-1; 3]$.`
            },
            {
              letter: 'b',
              statement: String.raw`Hàm số $y = 2\cos 2x + 1$ là hàm số lẻ.`,
              answer: false,
              explain: String.raw`$f(-x) = 2\cos(-2x) + 1 = 2\cos 2x + 1 = f(x) \Rightarrow$ đây là <strong>hàm số chẵn</strong>.`
            },
            {
              letter: 'c',
              statement: String.raw`Chu kì tuần hoàn của hàm số $y = 2\cos 2x + 1$ là $T = \pi$.`,
              answer: true,
              explain: String.raw`Áp dụng $T = \dfrac{2\pi}{|a|} = \dfrac{2\pi}{2} = \pi$.`
            },
            {
              letter: 'd',
              statement: String.raw`Phương trình $\sin x = \dfrac{3}{2}$ có vô số nghiệm thực.`,
              answer: false,
              explain: String.raw`Vì $\dfrac{3}{2} = 1{,}5 > 1$ vi phạm $|\sin x| \le 1$ nên phương trình <strong>vô nghiệm</strong>.`
            }
          ]
        })}

        ${buildExampleBox(
          'essay-cd1-1',
          'Tự luận tự luyện · PTLG',
          String.raw`Giải phương trình: $\cos 2x + 3\sin x - 2 = 0$.`,
          [
            {
              title: 'Đổi $\\cos 2x$ theo $\\sin x$ bằng công thức nhân đôi',
              math: String.raw`$$\begin{aligned}(1 - 2\sin^2 x) + 3\sin x - 2 &= 0 \\ \Leftrightarrow 2\sin^2 x - 3\sin x + 1 &= 0\end{aligned}$$`,
              why: String.raw`Chọn dạng $\cos 2x = 1 - 2\sin^2 x$ để toàn bộ phương trình chỉ còn 1 hàm duy nhất là $\sin x$.`
            },
            {
              title: 'Giải phương trình bậc hai theo ẩn $\\sin x$',
              math: String.raw`$$\sin x = 1 \quad \text{hoặc} \quad \sin x = \frac{1}{2}$$`,
              why: String.raw`Cả hai nghiệm đều thỏa $|\sin x| \le 1$ nên đều nhận.`
            },
            {
              title: 'Chốt đủ các họ nghiệm ($k \\in \\mathbb{Z}$)',
              math: String.raw`$$\begin{cases} x = \dfrac{\pi}{2} + k2\pi \\ x = \dfrac{\pi}{6} + k2\pi \\ x = \dfrac{5\pi}{6} + k2\pi \end{cases} \quad (k \in \mathbb{Z})$$`,
              why: String.raw`Nhớ viết gọn nghiệm đặc biệt $\sin x = 1 \Leftrightarrow x = \frac{\pi}{2} + k2\pi$ và đủ 2 họ nghiệm cho $\sin x = \frac{1}{2}$.`
            }
          ],
          String.raw`Thay $\cos 2x = 1 - 2\sin^2 x$ để đưa về phương trình bậc hai ẩn $t = \sin x$.`
        )}
      `
    },

    /* ===================== SLIDE 10 (THEORY - CĐ 2) ===================== */
    {
      id: 10,
      kind: 'theory',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'CĐ 2 · Dãy số',
      shortChapter: 'Tăng, giảm & Bị chặn',
      tocTitle: 'Dãy số tăng, giảm & bị chặn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 2 · Dãy số</div>
          <h2 class="slide-title">Dãy số tăng, giảm & bị chặn</h2>
        </div>

        <div class="quad-grid">
          <div class="quad-card">
            <span class="quad-tag">Cách 1 · Xét hiệu</span>
            <p>Tính $H = u_{n+1} - u_n$:<br>• $H > 0 \Rightarrow$ <strong>Tăng</strong><br>• $H < 0 \Rightarrow$ <strong>Giảm</strong><br><em>Dùng cho phân thức, đa thức.</em></p>
          </div>
          <div class="quad-card">
            <span class="quad-tag">Cách 2 · Xét tỉ số</span>
            <p>Khi <strong>$u_n > 0\ \forall n$</strong>, xét $\frac{u_{n+1}}{u_n}$:<br>• $> 1 \Rightarrow$ <strong>Tăng</strong><br>• $< 1 \Rightarrow$ <strong>Giảm</strong><br><em>Dùng cho lũy thừa $a^n$, giai thừa.</em></p>
          </div>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Tính bị chặn của dãy $(u_n)$</div>
          <p>• <strong>Bị chặn trên:</strong> $u_n \le M$ &nbsp;·&nbsp; <strong>Bị chặn dưới:</strong> $u_n \ge m$</p>
          $$m \le u_n \le M \quad (\forall n \in \mathbb{N}^*)$$
        </div>

        ${buildExampleBox(
          'ex-slide-10',
          'Ví dụ mẫu · Xét tính tăng & bị chặn',
          String.raw`Xét tính tăng, giảm và bị chặn của dãy số $u_n = \dfrac{2n+1}{n+1}$ ($n \in \mathbb{N}^*$).`,
          [
            {
              title: 'Tách phần nguyên (chiêu siêu nhanh)',
              math: String.raw`$$u_n = \frac{2(n+1) - 1}{n+1} = 2 - \frac{1}{n+1}$$`,
              why: String.raw`Biến phân thức phức tạp thành hằng số trừ phân số đơn giản, nhìn thấy ngay cả đơn điệu lẫn bị chặn!`
            },
            {
              title: 'Xét hiệu $u_{n+1} - u_n$',
              math: String.raw`$$\begin{aligned}u_{n+1} - u_n &= \left(2 - \frac{1}{n+2}\right) - \left(2 - \frac{1}{n+1}\right) \\ &= \frac{1}{n+1} - \frac{1}{n+2} > 0\end{aligned}$$`,
              why: String.raw`Vì $n+1 < n+2$ nên $\frac{1}{n+1} > \frac{1}{n+2} \Rightarrow$ Dãy $(u_n)$ là <strong>dãy tăng</strong>.`
            },
            {
              title: 'Chốt tính bị chặn',
              math: String.raw`Với $\forall n \ge 1$: $0 < \dfrac{1}{n+1} \le \dfrac{1}{2} \implies \dfrac{3}{2} \le u_n < 2$.`,
              why: String.raw`Dãy vừa bị chặn dưới bởi $\frac{3}{2}$ vừa bị chặn trên bởi $2 \Rightarrow$ Dãy <strong>bị chặn</strong>.`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 11 (THEORY - CĐ 2) ===================== */
    {
      id: 11,
      kind: 'theory',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'CĐ 2 · Cấp số cộng',
      shortChapter: 'Cấp số cộng (CSC)',
      tocTitle: 'Cấp số cộng (CSC) & Ví dụ mẫu',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 2 · Bước nhảy đều $d$</div>
          <h2 class="slide-title">Cấp số cộng (CSC)</h2>
          <p class="slide-lead">Mỗi số hạng sau bằng số hạng ngay trước <strong>cộng thêm</strong> cùng một hằng số $d$ (công sai).</p>
        </div>

        <div class="formula-card">
          <div class="formula-label">Bộ 4 công thức vàng của CSC</div>
          $$u_{n+1} = u_n + d \qquad;\qquad u_n = u_1 + (n-1)d$$
          $$u_{k-1} + u_{k+1} = 2u_k \quad (\text{tính chất 3 số liên tiếp})$$
          $$S_n = \frac{n(u_1 + u_n)}{2} = \frac{n\big[2u_1 + (n-1)d\big]}{2}$$
        </div>

        ${buildExampleBox(
          'ex-slide-11',
          'Ví dụ mẫu · Tìm $u_1, d, S_{15}$',
          String.raw`Cho cấp số cộng $(u_n)$ biết $u_3 = 7$ và $u_7 = 19$. Tìm $u_1, d$ và tổng $15$ số hạng đầu $S_{15}$.`,
          [
            {
              title: 'Đưa về hệ 2 ẩn $u_1$ và $d$',
              math: String.raw`$$\begin{cases} u_3 = u_1 + 2d = 7 \\ u_7 = u_1 + 6d = 19 \end{cases}$$`,
              why: String.raw`Mọi số hạng của CSC đều biểu diễn gọn qua $u_1$ và $d$ bằng $u_n = u_1 + (n-1)d$.`
            },
            {
              title: 'Lấy phương trình dưới trừ trên',
              math: String.raw`$$4d = 19 - 7 = 12 \Rightarrow d = 3 \Rightarrow u_1 = 7 - 2(3) = 1$$`,
              why: String.raw`Mẹo nhanh: $u_m - u_k = (m - k)d \Rightarrow d = \dfrac{u_7 - u_3}{7 - 3} = \dfrac{12}{4} = 3$.`
            },
            {
              title: 'Tính tổng $S_{15}$',
              math: String.raw`$$S_{15} = \frac{15\big[2 \cdot 1 + (15 - 1)\cdot 3\big]}{2} = \frac{15 \cdot 44}{2} = 330$$`,
              why: String.raw`Dùng công thức theo $u_1, d$ tránh phải tính thêm $u_{15}$, giảm rủi ro bấm máy sai.`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 12 (THEORY - CĐ 2) ===================== */
    {
      id: 12,
      kind: 'theory',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'CĐ 2 · Cấp số nhân',
      shortChapter: 'CSN & Lùi vô hạn',
      tocTitle: 'Cấp số nhân (CSN) & Tổng lùi vô hạn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 2 · Nhân lặp công bội $q$</div>
          <h2 class="slide-title">Cấp số nhân (CSN) & CSN lùi vô hạn</h2>
        </div>

        <div class="formula-card">
          <div class="formula-label">Bộ công thức vàng của CSN</div>
          $$u_{n+1} = u_n \cdot q \qquad;\qquad u_n = u_1 \cdot q^{n-1}$$
          $$u_{k-1} \cdot u_{k+1} = u_k^2 \quad (\text{tính chất 3 số liên tiếp})$$
          $$S_n = \frac{u_1(1 - q^n)}{1 - q}\ (q \ne 1)$$
          $$S_\infty = \frac{u_1}{1 - q} \quad (|q| < 1\text{: CSN lùi vô hạn})$$
          <div class="formula-note">Trường hợp đặc biệt: nếu $q = 1$ thì $S_n = n \cdot u_1$.</div>
        </div>

        ${buildExampleBox(
          'ex-slide-12',
          'Ví dụ mẫu · Tổng CSN lùi vô hạn',
          String.raw`Viết số thập phân vô hạn tuần hoàn $A = 0,(36) = 0,363636\dots$ dưới dạng phân số tối giản.`,
          [
            {
              title: 'Tách thành tổng một CSN lùi vô hạn',
              math: String.raw`$$A = \frac{36}{100} + \frac{36}{100^2} + \frac{36}{100^3} + \dots$$`,
              why: String.raw`Chu kì gồm 2 chữ số "36" lặp lại nên mỗi phần sau nhỏ hơn phần trước đúng $100$ lần.`
            },
            {
              title: 'Xác định $u_1$ và công bội $q$',
              math: String.raw`$$u_1 = \frac{36}{100} \quad;\quad q = \frac{1}{100} \quad \left(\text{thỏa } |q| < 1\right)$$`,
              why: String.raw`Bắt buộc kiểm tra $|q| < 1$ trước khi áp dụng công thức tổng vô hạn.`
            },
            {
              title: 'Áp dụng $S = \\dfrac{u_1}{1 - q}$ và rút gọn',
              math: String.raw`$$A = \frac{\frac{36}{100}}{1 - \frac{1}{100}} = \frac{36}{99} = \frac{4}{11}$$`,
              why: String.raw`Kết quả $\frac{4}{11} = 0,363636\dots$ — bấm máy tính kiểm tra lại khớp tuyệt đối!`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 13 (THEORY - CĐ 2) ===================== */
    {
      id: 13,
      kind: 'theory',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'CĐ 2 · Tổng hợp',
      shortChapter: 'So sánh & Thực tế',
      tocTitle: 'So sánh CSC vs CSN & Bài toán thực tế',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 2 · So sánh & Vận dụng GDPT 2018</div>
          <h2 class="slide-title">So sánh CSC vs CSN & Bài toán thực tế</h2>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tiêu chí</th>
                <th>Cấp số cộng</th>
                <th>Cấp số nhân</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Quy luật</strong></td>
                <td>$+d$ (cộng đều)</td>
                <td>$\times q$ (nhân đều)</td>
              </tr>
              <tr>
                <td><strong>Số hạng $u_n$</strong></td>
                <td>$u_1 + (n-1)d$</td>
                <td>$u_1 \cdot q^{n-1}$</td>
              </tr>
              <tr>
                <td><strong>3 số liên tiếp</strong></td>
                <td>$u_{k-1}+u_{k+1}=2u_k$</td>
                <td>$u_{k-1}\cdot u_{k+1}=u_k^2$</td>
              </tr>
              <tr>
                <td><strong>Thực tế hay thi</strong></td>
                <td>Xếp ghế, tăng lương cố định</td>
                <td>Lãi kép, dân số, bóng nảy</td>
              </tr>
            </tbody>
          </table>
        </div>

        ${buildExampleBox(
          'ex-slide-13',
          'Bài toán thực tế · Trả lời ngắn',
          String.raw`Một rạp hát có $12$ hàng ghế. Hàng đầu có $18$ ghế, mỗi hàng sau nhiều hơn hàng ngay trước $3$ ghế. Hỏi rạp có tất cả bao nhiêu ghế?`,
          [
            {
              title: 'Nhận dạng mô hình toán học',
              math: String.raw`Số ghế mỗi hàng lập thành <strong>CSC</strong> với $u_1 = 18$, $d = 3$, $n = 12$.`,
              why: String.raw`Từ khóa "mỗi hàng sau <em>nhiều hơn cố định 3 ghế</em>" chính là dấu hiệu cộng đều $d = 3$.`
            },
            {
              title: 'Tính tổng số ghế $S_{12}$',
              math: String.raw`$$\begin{aligned}S_{12} &= \frac{12\big[2\cdot 18 + (12 - 1)\cdot 3\big]}{2} \\ &= 6 \cdot (36 + 33) = 414\text{ (ghế)}\end{aligned}$$`,
              why: String.raw`Nếu đề hỏi tổng tất cả các hàng thì tính $S_n$; nếu chỉ hỏi hàng thứ 12 thì tính $u_{12}$.`
            }
          ]
        )}

        <div class="tip-box">
          <div class="callout-head">Ghi nhớ nhanh công thức Lãi kép (CSN)</div>
          Gửi gốc $A$ với lãi suất $r$/kì sau $n$ kì thu được: <strong>$T_n = A(1 + r)^n$</strong> (ví dụ $r = 6\% = 0,06 \Rightarrow q = 1,06$).
        </div>
      `
    },

    /* ===================== SLIDE 14 (PRACTICE - CĐ 2 P1) ===================== */
    {
      id: 14,
      kind: 'practice',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'BÀI TẬP · CĐ 2 (1/2)',
      shortChapter: 'Bài tập Dãy số (1)',
      tocTitle: 'Bài tập CĐ 2 (P1): 3 câu Trắc nghiệm CSC & CSN',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành ngay · Chuyên đề 2</div>
          <h2 class="slide-title">Bài tập CĐ 2 (Phần 1): Trắc nghiệm Dãy số, CSC & CSN</h2>
        </div>

        ${buildMcqCard({
          id: 'q-cd2-1',
          tag: 'Câu 1 · Tính đơn điệu dãy số',
          question: String.raw`Trong các dãy số $(u_n)$ sau ($n \in \mathbb{N}^*$), dãy nào là <strong>dãy số giảm</strong>?`,
          options: [
            String.raw`$u_n = 2n + 3$`,
            String.raw`$u_n = (-1)^n$`,
            String.raw`$u_n = \dfrac{1}{n + 1}$`,
            String.raw`$u_n = 2^n$`
          ],
          correctIndex: 2,
          explain: String.raw`Xét $u_{n+1} - u_n = \dfrac{1}{n+2} - \dfrac{1}{n+1} < 0\ (\forall n \in \mathbb{N}^*)$, nên dãy $u_n = \dfrac{1}{n+1}$ là dãy số giảm.`
        })}

        ${buildMcqCard({
          id: 'q-cd2-2',
          tag: 'Câu 2 · Tổng Cấp số cộng',
          question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 3$. Tổng $20$ số hạng đầu $S_{20}$ bằng:`,
          options: [
            String.raw`$590$`,
            String.raw`$610$`,
            String.raw`$630$`,
            String.raw`$580$`
          ],
          correctIndex: 1,
          explain: String.raw`Áp dụng $S_{20} = \dfrac{20\big[2\cdot 2 + (20-1)\cdot 3\big]}{2} = 10 \cdot (4 + 57) = 610$.`
        })}

        ${buildMcqCard({
          id: 'q-cd2-3',
          tag: 'Câu 3 · Tổng CSN lùi vô hạn',
          question: String.raw`Tổng của cấp số nhân lùi vô hạn $S = 1 + \dfrac{1}{3} + \dfrac{1}{9} + \dfrac{1}{27} + \dots$ bằng:`,
          options: [
            String.raw`$\dfrac{4}{3}$`,
            String.raw`$2$`,
            String.raw`$\dfrac{3}{2}$`,
            String.raw`$3$`
          ],
          correctIndex: 2,
          explain: String.raw`Đây là CSN lùi vô hạn có $u_1 = 1$, $q = \dfrac{1}{3}$ ($|q| < 1$) $\Rightarrow S = \dfrac{u_1}{1 - q} = \dfrac{1}{1 - \frac{1}{3}} = \dfrac{3}{2}$.`
        })}
      `
    },

    /* ===================== SLIDE 15 (PRACTICE - CĐ 2 P2) ===================== */
    {
      id: 15,
      kind: 'practice',
      group: 'CĐ 2 · Dãy số, CSC & CSN',
      badge: 'BÀI TẬP · CĐ 2 (2/2)',
      shortChapter: 'Bài tập Dãy số (2)',
      tocTitle: 'Bài tập CĐ 2 (P2): 2 bài Điền số Thực tế',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành Trả lời ngắn · Chuyên đề 2</div>
          <h2 class="slide-title">Bài tập CĐ 2 (Phần 2): Bài toán thực tế điền số</h2>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-cd2-1',
          tag: 'Bài 1 · CSC Thực tế',
          question: String.raw`Bạn An bỏ ống heo trong $10$ tháng: tháng đầu bỏ $200$ nghìn đồng, mỗi tháng sau bỏ nhiều hơn tháng ngay trước $50$ nghìn đồng. Sau $10$ tháng An tiết kiệm được tổng cộng bao nhiêu <strong>nghìn đồng</strong>?`,
          answer: '4250',
          displayAnswer: '4250 (nghìn đồng)',
          placeholder: 'Nhập đáp án (VD: 4250)',
          hint: 'Nhận dạng CSC với u₁ = 200, d = 50, n = 10 rồi tính S₁₀.',
          explain: String.raw`Số tiền mỗi tháng lập thành CSC với $u_1 = 200,\ d = 50,\ n = 10$.<br>$$S_{10} = \frac{10\big[2\cdot 200 + 9\cdot 50\big]}{2} = 5\cdot 850 = 4250$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-cd2-2',
          tag: 'Bài 2 · CSN Bóng nảy đàn hồi',
          question: String.raw`Thả một quả bóng từ độ cao $12\text{ m}$ xuống sàn phẳng. Mỗi lần chạm sàn, bóng nảy lên độ cao bằng $\dfrac{1}{2}$ độ cao ngay trước đó. Tính <strong>tổng quãng đường (mét)</strong> bóng đi được cho đến khi dừng hẳn.`,
          answer: '36',
          displayAnswer: '36 (mét)',
          placeholder: 'Nhập đáp án (VD: 36)',
          hint: 'Cẩn thận bẫy: từ lần nảy thứ nhất trở đi, mỗi độ cao có CẢ lượt bay lên và lượt rơi xuống!',
          explain: String.raw`Lượt rơi đầu là $12\text{ m}$. Các lượt nảy lên + rơi xuống sau đó là $2\cdot 6 + 2\cdot 3 + \dots = 12 + 6 + 3 + \dots$ (CSN lùi vô hạn $u_1 = 12, q = \frac{1}{2}$ có tổng $\frac{12}{1-0,5} = 24$).<br>Tổng quãng đường: $S = 12 + 24 = 36\text{ m}$.`
        })}
      `
    },

    /* ===================== SLIDE 16 (THEORY - CĐ 3) ===================== */
    {
      id: 16,
      kind: 'theory',
      group: 'CĐ 3 · Thống kê ghép nhóm',
      badge: 'CĐ 3 · Thống kê',
      shortChapter: 'Số trung bình ghép nhóm',
      tocTitle: 'Số trung bình cộng (x̄) ghép nhóm',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 3 · Mới trong GDPT 2018</div>
          <h2 class="slide-title">Số trung bình cộng ($\bar{x}$) mẫu ghép nhóm</h2>
        </div>

        <div class="formula-card">
          <div class="formula-label">Công thức Số trung bình cộng</div>
          $$x_i = \frac{u_i + u_{i+1}}{2} \quad \text{(giá trị đại diện)}$$
          $$\bar{x} = \frac{n_1 x_1 + n_2 x_2 + \dots + n_k x_k}{n}$$
          <div class="formula-note">Với cỡ mẫu $n = n_1 + n_2 + \dots + n_k$ và nhóm thứ $i$ là $[u_i; u_{i+1})$.</div>
        </div>

        <div class="section-label">Quy trình 3 bước tính nhanh không sai</div>
        <div class="flow-steps">
          <div class="flow-step">
            <span class="step-dot">1</span>
            <div>Tính <strong>giá trị đại diện $x_i$</strong> (trung bình cộng hai đầu mút mỗi nhóm).</div>
          </div>
          <div class="flow-step">
            <span class="step-dot">2</span>
            <div>Cộng toàn bộ tần số để lấy <strong>cỡ mẫu $n$</strong> (nhớ kiểm tra khớp đề bài).</div>
          </div>
          <div class="flow-step">
            <span class="step-dot">3</span>
            <div>Lấy tổng các tích $n_i x_i$ rồi chia cho $n$ (có thể dùng chế độ <strong>STAT / Menu 6</strong> trên máy tính Casio để đối chiếu).</div>
          </div>
        </div>

        <div class="trap-box danger">
          <div class="callout-head">Cảnh báo bẫy: Hiệu chỉnh nhóm rời rạc!</div>
          Nếu đề cho nhóm số nguyên dạng <strong>$[10; 19],\ [20; 29]$</strong> (giữa $19$ và $20$ bị hở), phải <strong>hiệu chỉnh thành khoảng liên tục</strong> trước khi tính:<br>
          $$[10; 19] \to [9,5; 19,5) \quad;\quad [20; 29] \to [19,5; 29,5)$$
          Đặc biệt ảnh hưởng cực lớn khi tính Mốt $M_o$ và Trung vị $M_e$ (đầu mút trái $u_m$ và độ dài nhóm $h$ đều đổi!).
        </div>
      `
    },

    /* ===================== SLIDE 17 (THEORY - CĐ 3) ===================== */
    {
      id: 17,
      kind: 'theory',
      group: 'CĐ 3 · Thống kê ghép nhóm',
      badge: 'CĐ 3 · Thống kê',
      shortChapter: 'Mốt của mẫu ghép nhóm',
      tocTitle: 'Mốt (Mₒ) & Biểu đồ cột trực quan',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 3 · Giá trị phổ biến nhất</div>
          <h2 class="slide-title">Mốt ($M_o$) của mẫu số liệu ghép nhóm</h2>
        </div>

        ${SVG_HISTOGRAM_MODE}

        <div class="formula-card">
          <div class="formula-label">Công thức tính Mốt ($M_o$)</div>
          $$M_o = u_m + \frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \cdot h$$
          <div class="formula-note">Trong đó $[u_m; u_{m+1})$ là <strong>nhóm chứa mốt</strong> (tần số $n_m$ lớn nhất) và độ dài nhóm $h = u_{m+1} - u_m$.</div>
        </div>

        <div class="tip-box">
          <div class="callout-head">Mẹo nhớ công thức $M_o$ chỉ trong 5 giây</div>
          Đặt $\Delta_1 = n_m - n_{m-1}$ (độ chênh với cột <strong>trái</strong>) và $\Delta_2 = n_m - n_{m+1}$ (độ chênh với cột <strong>phải</strong>):
          $$M_o = u_m + \frac{\Delta_1}{\Delta_1 + \Delta_2} \cdot h$$
        </div>

        <div class="trap-box">
          <div class="callout-head">Lưu ý quy ước biên</div>
          Nếu nhóm cao nhất là <strong>nhóm đầu tiên</strong> thì quy ước $n_0 = 0$; nếu là <strong>nhóm cuối cùng</strong> thì quy ước $n_{k+1} = 0$. Kết quả $M_o$ tính ra <strong>bắt buộc phải nằm trong $[u_m; u_{m+1})$</strong>!
        </div>
      `
    },

    /* ===================== SLIDE 18 (THEORY - CĐ 3) ===================== */
    {
      id: 18,
      kind: 'theory',
      group: 'CĐ 3 · Thống kê ghép nhóm',
      badge: 'CĐ 3 · Thống kê',
      shortChapter: 'Trung vị & Tứ phân vị',
      tocTitle: 'Trung vị (Mₑ) & Tứ phân vị Q₁, Q₂, Q₃',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 3 · 1 Công thức cân cả 3 tứ phân vị</div>
          <h2 class="slide-title">Trung vị ($M_e = Q_2$) & Tứ phân vị ($Q_1, Q_2, Q_3$)</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Công thức vàng dùng chung cho $Q_1, Q_2 (=M_e), Q_3$</div>
          $$Q_r = u_m + \frac{\dfrac{rn}{4} - C}{n_m} \cdot h \quad (r \in \{1, 2, 3\})$$
          <div class="formula-note">• Độ dài nhóm $h = u_{m+1} - u_m$.<br>• Ngưỡng vị trí: $Q_1 \to \frac{n}{4}$ · $M_e = Q_2 \to \frac{n}{2}$ · $Q_3 \to \frac{3n}{4}$.<br>• $C = n_1 + \dots + n_{m-1}$: tổng tần số <strong>các nhóm đứng trước</strong> nhóm chứa $Q_r$.</div>
        </div>

        <div class="tip-box">
          <div class="callout-head">Khẩu quyết 1 dòng</div>
          <strong>Đầu mút trái + (Phần còn thiếu / Tần số nhóm đó) × Độ dài nhóm</strong>.
        </div>

        ${buildExampleBox(
          'ex-slide-18',
          'Ví dụ thực chiến · Tính Trung vị Mₑ',
          String.raw`
            <div style="margin-bottom:6px">Cho bảng điểm Toán của $40$ học sinh. Tính trung vị $M_e$:</div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Nhóm điểm</th><th>$[4;5{,}5)$</th><th>$[5{,}5;7)$</th><th>$[7;8{,}5)$</th><th>$[8{,}5;10)$</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Số HS ($n_i$)</strong></td><td class="center">4</td><td class="center">12</td><td class="center">16</td><td class="center">8</td></tr>
                </tbody>
              </table>
            </div>
          `,
          [
            {
              title: 'Tính ngưỡng vị trí $\\frac{n}{2}$ và tần số tích lũy',
              math: String.raw`Cỡ mẫu $n = 4+12+16+8 = 40 \Rightarrow \dfrac{n}{2} = 20$.<br>Tích lũy lần lượt: $4 \to 16 \to \mathbf{32} \ (\ge 20)$.`,
              why: String.raw`Nhóm <strong>đầu tiên</strong> có tần số tích lũy $\ge 20$ là nhóm thứ 3: $[7; 8{,}5)$.`
            },
            {
              title: 'Xác định các đại lượng của nhóm $[7; 8{,}5)$',
              math: String.raw`$$u_m = 7 \quad;\quad C = 4 + 12 = 16$$ $$n_m = 16 \quad;\quad h = 8{,}5 - 7 = 1{,}5$$`,
              why: String.raw`Chỉ cộng tần số của 2 nhóm đứng <em>trước</em> nhóm $[7;8{,}5)$, không cộng chính nó vào $C$.`
            },
            {
              title: 'Thay vào công thức chốt $M_e$',
              math: String.raw`$$M_e = 7 + \frac{20 - 16}{16} \cdot 1{,}5 = 7 + 0{,}375 = 7{,}375$$`,
              why: String.raw`Kiểm tra nhanh: $7{,}375 \in [7; 8{,}5)$ nên hoàn toàn hợp lý!`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 19 (PRACTICE - CĐ 3 P1) ===================== */
    {
      id: 19,
      kind: 'practice',
      group: 'CĐ 3 · Thống kê ghép nhóm',
      badge: 'BÀI TẬP · CĐ 3 (1/2)',
      shortChapter: 'Bài tập Thống kê (1)',
      tocTitle: 'Bài tập CĐ 3 (P1): 2 câu Trắc nghiệm Thống kê',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành ngay · Chuyên đề 3</div>
          <h2 class="slide-title">Bài tập CĐ 3 (Phần 1): Trắc nghiệm Thống kê ghép nhóm</h2>
        </div>

        <div class="card">
          <div class="card-title">Bảng số liệu dùng cho Câu 1 & Câu 2 ($n = 40$ HS)</div>
          <p style="margin-bottom:6px;font-size:13px">Thời gian tự học Toán mỗi ngày (phút) của $40$ học sinh lớp 11A:</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Thời gian</th><th>$[30;45)$</th><th>$[45;60)$</th><th>$[60;75)$</th><th>$[75;90)$</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Số HS ($n_i$)</strong></td><td class="center">6</td><td class="center">12</td><td class="center">16</td><td class="center">6</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        ${buildMcqCard({
          id: 'q-cd3-1',
          tag: 'Câu 1 · Số trung bình cộng',
          question: String.raw`Thời gian tự học trung bình $\bar{x}$ (phút) của $40$ học sinh trên bằng:`,
          options: [
            String.raw`$58{,}5$ phút`,
            String.raw`$60{,}75$ phút`,
            String.raw`$62{,}25$ phút`,
            String.raw`$60{,}0$ phút`
          ],
          correctIndex: 1,
          explain: String.raw`Giá trị đại diện lần lượt là $37{,}5;\ 52{,}5;\ 67{,}5;\ 82{,}5$.<br>$$\bar{x} = \frac{6\cdot 37{,}5 + 12\cdot 52{,}5 + 16\cdot 67{,}5 + 6\cdot 82{,}5}{40} = \frac{2430}{40} = 60{,}75$$`
        })}

        ${buildMcqCard({
          id: 'q-cd3-2',
          tag: 'Câu 2 · Xác định nhóm chứa Trung vị',
          question: String.raw`Nhóm chứa <strong>trung vị $M_e$</strong> của mẫu số liệu trên là:`,
          options: [
            String.raw`$[30; 45)$`,
            String.raw`$[45; 60)$`,
            String.raw`$[60; 75)$`,
            String.raw`$[75; 90)$`
          ],
          correctIndex: 2,
          explain: String.raw`Ta có $\dfrac{n}{2} = \dfrac{40}{2} = 20$. Tần số tích lũy lần lượt là $6 \to 18 \to \mathbf{34} \ (\ge 20)$, nên nhóm đầu tiên đạt ngưỡng là $[60; 75)$.`
        })}
      `
    },

    /* ===================== SLIDE 20 (PRACTICE - CĐ 3 P2) ===================== */
    {
      id: 20,
      kind: 'practice',
      group: 'CĐ 3 · Thống kê ghép nhóm',
      badge: 'BÀI TẬP · CĐ 3 (2/2)',
      shortChapter: 'Bài tập Thống kê (2)',
      tocTitle: 'Bài tập CĐ 3 (P2): Điền số Mốt Mₒ & Tứ phân vị Q₃',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành Trả lời ngắn · Chuyên đề 3</div>
          <h2 class="slide-title">Bài tập CĐ 3 (Phần 2): Tính Mốt $M_o$ & Tứ phân vị $Q_3$</h2>
        </div>

        <div class="card">
          <div class="card-title">Bảng điểm kiểm tra của $40$ học sinh (dùng cho Bài 1 & 2)</div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Điểm số</th><th>$[2;4)$</th><th>$[4;6)$</th><th>$[6;8)$</th><th>$[8;10)$</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Số HS ($n_i$)</strong></td><td class="center">5</td><td class="center">10</td><td class="center">20</td><td class="center">5</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-cd3-1',
          tag: 'Bài 1 · Tính Mốt Mₒ',
          question: String.raw`Tính <strong>Mốt $M_o$</strong> của mẫu số liệu trên (nhập kết quả đúng, dùng dấu phẩy hoặc chấm).`,
          answer: '6.8',
          displayAnswer: '6,8',
          placeholder: 'Nhập Mₒ (VD: 6,8)',
          hint: 'Nhóm cao nhất là [6; 8) với nₘ = 20, nₘ₋₁ = 10, nₘ₊₁ = 5, h = 2.',
          explain: String.raw`Ta có $\Delta_1 = 20 - 10 = 10$, $\Delta_2 = 20 - 5 = 15$, $u_m = 6$, $h = 2$.<br>$$M_o = 6 + \frac{10}{10 + 15}\cdot 2 = 6 + 0{,}8 = 6{,}8$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-cd3-2',
          tag: 'Bài 2 · Tính Tứ phân vị Q₃',
          question: String.raw`Tính <strong>tứ phân vị thứ ba $Q_3$</strong> của mẫu số liệu trên.`,
          answer: '7.5',
          displayAnswer: '7,5',
          placeholder: 'Nhập Q₃ (VD: 7,5)',
          hint: 'Tính ngưỡng 3n/4 = 30 rồi tìm nhóm có tần số tích lũy ≥ 30.',
          explain: String.raw`Ngưỡng $\dfrac{3n}{4} = 30$. Tích lũy: $5 \to 15 \to \mathbf{35} \ (\ge 30) \Rightarrow$ nhóm $[6; 8)$ với $u_m = 6, C = 15, n_m = 20, h = 2$.<br>$$Q_3 = 6 + \frac{30 - 15}{20}\cdot 2 = 6 + 1{,}5 = 7{,}5$$`
        })}
      `
    },

    /* ===================== SLIDE 21 (THEORY - CĐ 4) ===================== */
    {
      id: 21,
      kind: 'theory',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'CĐ 4 · Hình học KG',
      shortChapter: 'Giao tuyến & Giao điểm',
      tocTitle: 'Xác định mp, Tìm giao tuyến & giao điểm',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 4 · Nền tảng Hình không gian</div>
          <h2 class="slide-title">Mặt phẳng, Giao tuyến & Giao điểm $d \cap (P)$</h2>
        </div>

        ${SVG_PYRAMID_INTERSECTION}

        <div class="card">
          <div class="card-title"><span class="badge-num">1</span> 3 cách xác định một mặt phẳng</div>
          <p><strong>(a)</strong> 3 điểm không thẳng hàng · <strong>(b)</strong> 1 đường thẳng & 1 điểm ngoài nó · <strong>(c)</strong> 2 đường thẳng cắt nhau (hoặc song song).</p>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">2</span> 2 cách tìm giao tuyến $(P) \cap (Q)$</div>
          <ul class="clean-list">
            <li><strong>Cách 1 (2 điểm chung):</strong> Tìm 2 điểm chung phân biệt $M, N \Rightarrow (P) \cap (Q) = MN$.</li>
            <li><strong>Cách 2 (Song song):</strong> Tìm 1 điểm chung $M$ và có $a \subset (P), b \subset (Q)$ với $a \parallel b \Rightarrow$ giao tuyến qua $M$ và song song $a, b$.</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">3</span> Quy trình 3 bước tìm giao điểm $I = d \cap (P)$</div>
          <p><strong>B1:</strong> Chọn mặt phẳng phụ $(Q) \supset d$ → <strong>B2:</strong> Tìm giao tuyến $\Delta = (P) \cap (Q)$ → <strong>B3:</strong> Trong $(Q)$, chốt $I = d \cap \Delta$.</p>
        </div>
      `
    },

    /* ===================== SLIDE 22 (THEORY - CĐ 4) ===================== */
    {
      id: 22,
      kind: 'theory',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'CĐ 4 · Hình học KG',
      shortChapter: 'Đường ∥ Đường & 3 giao tuyến',
      tocTitle: 'Hai đường thẳng song song & ĐL 3 giao tuyến',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 4 · Bậc 1 của Quan hệ song song</div>
          <h2 class="slide-title">Hai đường thẳng song song & Định lí 3 giao tuyến</h2>
        </div>

        ${SVG_THREE_INTERSECTIONS}

        <div class="card">
          <div class="card-title">4 vị trí tương đối của $a, b$ trong không gian</div>
          <div class="pill-row">
            <span class="mini-pill">Trùng nhau</span>
            <span class="mini-pill">Cắt nhau (đồng phẳng)</span>
            <span class="mini-pill">Song song (đồng phẳng)</span>
            <span class="mini-pill"><strong>Chéo nhau (không đồng phẳng)</strong></span>
          </div>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Định lí 3 đường giao tuyến & Bắc cầu</div>
          $$\begin{cases} (P)\cap(Q)=a \\ (Q)\cap(R)=b \\ (R)\cap(P)=c \end{cases} \implies \begin{bmatrix} a, b, c \text{ đồng quy} \\ a \parallel b \parallel c \end{bmatrix}$$
          <div class="formula-note"><strong>Tính chất bắc cầu:</strong> Nếu $a \parallel c$ và $b \parallel c$ thì $a \parallel b$.</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">Bẫy trắc nghiệm Đúng / Sai</div>
          "Hai đường thẳng không có điểm chung thì song song" là <strong>SAI</strong>! Trong không gian, chúng còn có thể <strong>chéo nhau</strong>. Phải có thêm điều kiện <strong>đồng phẳng</strong> mới được kết luận song song.
        </div>
      `
    },

    /* ===================== SLIDE 23 (THEORY - CĐ 4) ===================== */
    {
      id: 23,
      kind: 'theory',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'CĐ 4 · Hình học KG',
      shortChapter: 'Đường ∥ Mặt phẳng',
      tocTitle: 'Đường thẳng song song mặt phẳng & Ví dụ',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 4 · Bậc 2 của Quan hệ song song</div>
          <h2 class="slide-title">Đường thẳng song song mặt phẳng ($d \parallel (P)$)</h2>
        </div>

        ${SVG_LINE_PARALLEL_PLANE}

        <div class="formula-card compact">
          <div class="formula-label">Định lí nhận biết (phải ghi ĐỦ 3 dòng khi làm tự luận!)</div>
          $$\begin{cases} d \not\subset (P) \\ a \subset (P) \\ d \parallel a \end{cases} \implies d \parallel (P)$$
          <div class="formula-note"><strong>Hệ quả dựng giao tuyến:</strong> Nếu $d \parallel (P)$ và $(Q) \supset d$ cắt $(P)$ theo giao tuyến $\Delta$ thì $\Delta \parallel d$.</div>
        </div>

        ${buildExampleBox(
          'ex-slide-23',
          'Ví dụ mẫu · Chuẩn trình bày tự luận',
          String.raw`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N$ là trung điểm $SA, SD$. Chứng minh $MN \parallel (SBC)$.`,
          [
            {
              title: 'Dùng đường trung bình trong $\\triangle SAD$',
              math: String.raw`$M, N$ lần lượt là trung điểm $SA, SD \Rightarrow MN$ là đường trung bình $\triangle SAD \Rightarrow MN \parallel AD$.`,
              why: String.raw`Trong bài chứng minh song song, bộ công cụ hay dùng nhất là: đường trung bình, hình bình hành và định lí Thales.`
            },
            {
              title: 'Bắc cầu sang cạnh nằm trong $(SBC)$',
              math: String.raw`Vì $ABCD$ là hình bình hành nên $AD \parallel BC$.<br>Suy ra $MN \parallel BC$ (cùng song song với $AD$).`,
              why: String.raw`Ta cần một đường thẳng nằm hẳn trong $(SBC)$ để áp dụng định lí, và $BC$ là lựa chọn đẹp nhất.`
            },
            {
              title: 'Chốt đủ 3 điều kiện lấy trọn điểm',
              math: String.raw`$$\begin{cases} MN \not\subset (SBC) \\ BC \subset (SBC) \\ MN \parallel BC \end{cases} \implies MN \parallel (SBC) \quad (\text{đpcm})$$`,
              why: String.raw`Thiếu dòng $MN \not\subset (SBC)$ thường bị trừ $0{,}25$ điểm trình bày tự luận!`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 24 (THEORY - CĐ 4) ===================== */
    {
      id: 24,
      kind: 'theory',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'CĐ 4 · Hình học KG',
      shortChapter: 'Mặt ∥ Mặt & Thales KG',
      tocTitle: 'Hai mặt phẳng song song & ĐL Thales KG',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 4 · Bậc 3 của Quan hệ song song</div>
          <h2 class="slide-title">Hai mặt phẳng song song & Định lí Thales KG</h2>
        </div>

        ${SVG_THALES_SPACE}

        <div class="formula-card compact">
          <div class="formula-label">Điều kiện $(P) \parallel (Q)$ & Hệ quả giao tuyến</div>
          $$\begin{cases} a, b \subset (P) \text{ và } \mathbf{a \cap b = I} \\ a \parallel (Q),\ b \parallel (Q) \end{cases} \implies (P) \parallel (Q)$$
          <div class="formula-note"><strong>Hệ quả:</strong> Mặt phẳng $(R)$ cắt hai mp song song $(P), (Q)$ theo hai giao tuyến $a, b \Rightarrow a \parallel b$.</div>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Định lí Thales trong không gian</div>
          $$\text{Nếu } (P) \parallel (Q) \parallel (R) \implies$$
          $$\frac{AB}{BC} = \frac{A'B'}{B'C'} \quad;\quad \frac{AB}{A'B'} = \frac{BC}{B'C'} = \frac{AC}{A'C'}$$
        </div>

        <div class="trap-box danger">
          <div class="callout-head">Bẫy kinh điển câu Đúng / Sai</div>
          "Nếu $(P)$ chứa 2 đường thẳng cùng song song với $(Q)$ thì $(P) \parallel (Q)$" → <strong>SAI!</strong> Phải là 2 đường thẳng <strong>CẮT NHAU</strong> (nếu 2 đường đó song song nhau thì $(P)$ vẫn có thể cắt $(Q)$).
        </div>
      `
    },

    /* ===================== SLIDE 25 (THEORY - CĐ 4) ===================== */
    {
      id: 25,
      kind: 'theory',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'CĐ 4 · Hình học KG',
      shortChapter: 'Lăng trụ & Chiếu song song',
      tocTitle: 'Hình lăng trụ, Hình hộp & Phép chiếu song song',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 4 · Chuyên trị câu Đúng / Sai</div>
          <h2 class="slide-title">Hình lăng trụ, Hình hộp & Phép chiếu song song</h2>
        </div>

        ${SVG_PRISM}

        <div class="card">
          <div class="card-title">Lăng trụ vs Hình hộp</div>
          <p>• <strong>Hình hộp</strong> là lăng trụ có đáy là <strong>hình bình hành</strong> → cả 6 mặt là hình bình hành, 4 đường chéo đồng quy tại trung điểm mỗi đường.</p>
        </div>

        <div class="section-label">Phép chiếu song song: Bảo toàn vs KHÔNG bảo toàn</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Tính chất hình học</th>
                <th class="center">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tính <strong>thẳng hàng</strong> & <strong>thứ tự</strong> 3 điểm</td>
                <td class="center"><span class="tag-yes">Bảo toàn ✓</span></td>
              </tr>
              <tr>
                <td>Tính <strong>song song</strong> (2 đường $\parallel$ không trùng phương chiếu)</td>
                <td class="center"><span class="tag-yes">Bảo toàn ✓</span></td>
              </tr>
              <tr>
                <td><strong>Tỉ số độ dài</strong> 2 đoạn $\parallel$ hoặc thẳng hàng (trung điểm!)</td>
                <td class="center"><span class="tag-yes">Bảo toàn ✓</span></td>
              </tr>
              <tr>
                <td><strong>Độ dài</strong> đoạn thẳng & <strong>Góc vuông</strong> (vuông góc)</td>
                <td class="center"><span class="tag-no">KHÔNG ✗</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="tip-box">
          <div class="callout-head">Hình biểu diễn chuẩn cần nhớ</div>
          Hình vuông / chữ nhật / hình thoi $\to$ biểu diễn bằng <strong>hình bình hành</strong>; Hình tròn $\to$ <strong>hình elip</strong>; Tam giác đều/vuông $\to$ <strong>tam giác bất kì</strong>.
        </div>
      `
    },

    /* ===================== SLIDE 26 (PRACTICE - CĐ 4 P1) ===================== */
    {
      id: 26,
      kind: 'practice',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'BÀI TẬP · CĐ 4 (1/2)',
      shortChapter: 'Bài tập Hình KG (1)',
      tocTitle: 'Bài tập CĐ 4 (P1): Đúng/Sai Bẫy Hình KG & TN',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành ngay · Chuyên đề 4</div>
          <h2 class="slide-title">Bài tập CĐ 4 (Phần 1): Trị bẫy Hình học Không gian</h2>
        </div>

        ${buildTfCard({
          id: 'tf-cd4-1',
          tag: 'Đúng / Sai 4 ý · Bẫy kinh điển HHKG',
          intro: String.raw`Xét tính Đúng / Sai của 4 mệnh đề sau trong không gian:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Hai đường thẳng không có điểm chung thì song song với nhau.`,
              answer: false,
              explain: String.raw`Trong không gian, hai đường không có điểm chung còn có thể <strong>chéo nhau</strong> (thiếu điều kiện đồng phẳng).`
            },
            {
              letter: 'b',
              statement: String.raw`Nếu mặt phẳng $(P)$ chứa hai đường thẳng phân biệt cùng song song với $(Q)$ thì $(P) \parallel (Q)$.`,
              answer: false,
              explain: String.raw`Hai đường thẳng đó bắt buộc phải <strong>cắt nhau</strong>; nếu chúng song song nhau thì $(P)$ vẫn có thể cắt $(Q)$.`
            },
            {
              letter: 'c',
              statement: String.raw`Phép chiếu song song biến trung điểm của đoạn thẳng $AB$ (không song song phương chiếu) thành trung điểm của $A'B'$.`,
              answer: true,
              explain: String.raw`Phép chiếu song song bảo toàn tỉ số độ dài hai đoạn thẳng hàng, nên trung điểm biến thành trung điểm.`
            },
            {
              letter: 'd',
              statement: String.raw`Hai mặt phẳng phân biệt cùng song song với một đường thẳng thì song song với nhau.`,
              answer: false,
              explain: String.raw`Chúng có thể <strong>cắt nhau</strong> theo giao tuyến song song với đường thẳng đó (như 2 mái nhà song song nóc nhà).`
            }
          ]
        })}

        ${buildMcqCard({
          id: 'q-cd4-1',
          tag: 'Câu 2 · Tìm giao tuyến nhanh',
          question: String.raw`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \parallel CD$). Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng:`,
          options: [
            String.raw`$SO$ với $O = AC \cap BD$`,
            String.raw`Đi qua $S$ và song song với $AB, CD$`,
            String.raw`$SI$ với $I = AD \cap BC$`,
            String.raw`Đường thẳng $SC$`
          ],
          correctIndex: 1,
          explain: String.raw`Hai mp $(SAB), (SCD)$ có điểm chung $S$ và lần lượt chứa $AB \parallel CD \Rightarrow$ giao tuyến đi qua $S$ và song song với $AB, CD$.`
        })}
      `
    },

    /* ===================== SLIDE 27 (PRACTICE - CĐ 4 P2) ===================== */
    {
      id: 27,
      kind: 'practice',
      group: 'CĐ 4 · Quan hệ song song',
      badge: 'BÀI TẬP · CĐ 4 (2/2)',
      shortChapter: 'Bài tập Hình KG (2)',
      tocTitle: 'Bài tập CĐ 4 (P2): Điền số Thales & Tự luận Chóp',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành nâng cao · Chuyên đề 4</div>
          <h2 class="slide-title">Bài tập CĐ 4 (Phần 2): Thales KG & Tự luận Hình chóp</h2>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-cd4-1',
          tag: 'Bài 1 · Điền số Thales Không gian',
          question: String.raw`Ba mặt phẳng song song $(P) \parallel (Q) \parallel (R)$ chắn trên hai cát tuyến các điểm $A, B, C$ và $A', B', C'$. Biết $AB = 4$, $BC = 6$, $A'B' = 6$. Tính độ dài đoạn $B'C'$.`,
          answer: '9',
          displayAnswer: '9',
          placeholder: 'Nhập độ dài B\'C\' (VD: 9)',
          hint: 'Dùng tỉ lệ thức AB / BC = A\'B\' / B\'C\'.',
          explain: String.raw`Theo Định lí Thales trong không gian: $$\frac{AB}{BC} = \frac{A'B'}{B'C'} \Leftrightarrow \frac{4}{6} = \frac{6}{B'C'} \Leftrightarrow B'C' = \frac{36}{4} = 9$$`
        })}

        ${buildExampleBox(
          'essay-cd4-1',
          'Bài 2 · Tự luận Chứng minh (P) ∥ (Q)',
          String.raw`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm $SA, SD$. Chứng minh $(OMN) \parallel (SBC)$.`,
          [
            {
              title: 'Chứng minh đường thứ nhất $OM \\parallel (SBC)$',
              math: String.raw`Vì $O, M$ là trung điểm $AC, SA$ nên $OM$ là đường trung bình $\triangle SAC \Rightarrow OM \parallel SC$.<br>Mà $SC \subset (SBC)$ và $OM \not\subset (SBC) \Rightarrow OM \parallel (SBC)$.`,
              why: String.raw`Muốn chứng minh 2 mặt phẳng song song, ta cần chọn <strong>2 đường thẳng cắt nhau</strong> trong $(OMN)$ rồi chứng minh từng đường song song với $(SBC)$.`
            },
            {
              title: 'Chứng minh đường thứ hai $MN \\parallel (SBC)$',
              math: String.raw`$MN$ là đường trung bình $\triangle SAD \Rightarrow MN \parallel AD$.<br>Lại có $AD \parallel BC$ (hbh $ABCD$) $\Rightarrow MN \parallel BC$.<br>Vì $BC \subset (SBC)$ và $MN \not\subset (SBC) \Rightarrow MN \parallel (SBC)$.`,
              why: String.raw`Kết hợp đường trung bình và cạnh đối hình bình hành để bắc cầu sang cạnh $BC \subset (SBC)$.`
            },
            {
              title: 'Chốt đủ điều kiện 2 đường CẮT NHAU',
              math: String.raw`$$\begin{cases} OM, MN \subset (OMN) \\ OM \cap MN = M \\ OM \parallel (SBC),\ MN \parallel (SBC) \end{cases}$$ $$\implies (OMN) \parallel (SBC)$$`,
              why: String.raw`Không bao giờ được quên dòng <strong>$OM \cap MN = M$</strong> trong bài thi tự luận!`
            }
          ],
          String.raw`Chứng minh 2 đường cắt nhau tại $M$ là $OM$ và $MN$ lần lượt song song với $SC$ và $BC$ nằm trong $(SBC)$.`
        )}
      `
    },

    /* ===================== SLIDE 28 (THEORY - CĐ 5) ===================== */
    {
      id: 28,
      kind: 'theory',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'CĐ 5 · Giới hạn',
      shortChapter: 'Giới hạn dãy số',
      tocTitle: 'Giới hạn dãy số — 3 chiêu xử lý gọn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 5 · Trọng tâm Tự luận & Trả lời ngắn</div>
          <h2 class="slide-title">Giới hạn dãy số ($\lim u_n$) — 3 chiêu xử lý gọn</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Giới hạn gốc cần thuộc</div>
          $$\lim \frac{c}{n^k} = 0\ (k > 0)$$
          $$\lim q^n = 0 \quad (\text{khi } |q| < 1)$$
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">1</span> Phân thức $\dfrac{P(n)}{Q(n)}$ (chia bậc lớn nhất $n^k$)</div>
          <ul class="clean-list">
            <li>Bậc tử <strong>&lt;</strong> Bậc mẫu $\Rightarrow 0$</li>
            <li>Bậc tử <strong>=</strong> Bậc mẫu $\Rightarrow$ <strong>Tỉ số hệ số bậc cao nhất</strong></li>
            <li>Bậc tử <strong>&gt;</strong> Bậc mẫu $\Rightarrow \pm\infty$ (xét dấu hệ số)</li>
          </ul>
          <p class="formula-note">VD nhanh: $\lim \dfrac{3n^2 - 5n}{2n^2 + 1} = \dfrac{3}{2}$.</p>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">2</span> Chứa lũy thừa $a^n, b^n$ (chia cơ số lớn nhất)</div>
          <p>Chia cả tử và mẫu cho lũy thừa có <strong>$|\text{cơ số}|$ lớn nhất</strong> để các số hạng nhỏ hơn triệt tiêu về $0$.</p>
          <p class="formula-note">VD: $\lim \dfrac{3\cdot 5^n - 2^n}{5^n + 4^n} = \lim \dfrac{3 - (\frac{2}{5})^n}{1 + (\frac{4}{5})^n} = 3$.</p>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">3</span> Dạng căn $\infty - \infty$ (nhân lượng liên hợp)</div>
          <p>Dùng $A - B = \dfrac{A^2 - B^2}{A + B}$ (căn bậc 2) để khử mất hạng tử bậc cao nhất gây vô định.</p>
          <p class="formula-note">VD: $\lim(\sqrt{n^2 + 2n} - n) = \lim\dfrac{2n}{\sqrt{n^2+2n}+n} = \dfrac{2}{1+1} = 1$.</p>
        </div>
      `
    },

    /* ===================== SLIDE 29 (THEORY - CĐ 5) ===================== */
    {
      id: 29,
      kind: 'theory',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'CĐ 5 · Giới hạn',
      shortChapter: 'Giới hạn tại x₀ & 1 bên',
      tocTitle: 'Giới hạn hàm số tại x₀ & Giới hạn 1 bên',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 5 · Khử dạng vô định 0/0</div>
          <h2 class="slide-title">Giới hạn tại $x_0$ & Giới hạn một bên</h2>
        </div>

        <div class="quad-grid">
          <div class="quad-card">
            <span class="quad-tag">Khử dạng $\frac{0}{0}$</span>
            <p>• <strong>Đa thức:</strong> Phân tích nhân tử $(x-x_0)$ rồi rút gọn.<br>• <strong>Chứa căn:</strong> Nhân lượng liên hợp tạo $(x-x_0)$.</p>
          </div>
          <div class="quad-card">
            <span class="quad-tag">Giới hạn 1 bên</span>
            <p>Tồn tại $\lim\limits_{x\to x_0} f(x) = L \iff$ $\lim\limits_{x\to x_0^+} = \lim\limits_{x\to x_0^-} = L$.<br>Dạng $\frac{L}{0}$ ($L\ne 0$) $\to \pm\infty$ (xét dấu tử & mẫu).</p>
          </div>
        </div>

        ${buildExampleBox(
          'ex-slide-29',
          'Ví dụ mẫu · Khử 0/0 chứa căn',
          String.raw`Tính giới hạn: $I = \lim\limits_{x \to 2} \dfrac{\sqrt{x + 2} - 2}{x - 2}$.`,
          [
            {
              title: 'Nhận dạng vô định bằng cách thay thử $x = 2$',
              math: String.raw`Tử: $\sqrt{2+2} - 2 = 0$; Mẫu: $2 - 2 = 0 \Rightarrow$ Dạng $\dfrac{0}{0}$ chứa căn bậc 2.`,
              why: String.raw`Luôn thay thử $x_0$ trước! Nếu mẫu $\ne 0$ thì ra luôn kết quả, không cần biến đổi.`
            },
            {
              title: 'Nhân cả tử và mẫu với lượng liên hợp $(\\sqrt{x+2} + 2)$',
              math: String.raw`$$\begin{aligned}I &= \lim_{x \to 2} \frac{(x + 2) - 4}{(x - 2)(\sqrt{x + 2} + 2)} \\ &= \lim_{x \to 2} \frac{x - 2}{(x - 2)(\sqrt{x + 2} + 2)}\end{aligned}$$`,
              why: String.raw`Dùng hằng đẳng thức $(A-B)(A+B)=A^2-B^2$ để phá căn và làm lộ nhân tử chung $(x-2)$.`
            },
            {
              title: 'Rút gọn $(x - 2)$ rồi thay $x = 2$',
              math: String.raw`$$I = \lim_{x \to 2} \frac{1}{\sqrt{x + 2} + 2} = \frac{1}{\sqrt{4} + 2} = \frac{1}{4}$$`,
              why: String.raw`Sau khi khử nhân tử gây $0$, chỉ việc thế $x = 2$ là xong!`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 30 (THEORY - CĐ 5) ===================== */
    {
      id: 30,
      kind: 'theory',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'CĐ 5 · Bẫy số 1!',
      shortChapter: 'Giới hạn vô cực & Bẫy √x²',
      tocTitle: 'Giới hạn tại ±∞ — Bẫy chết người √x² = |x|',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 5 · Cảnh báo đỏ đề thi HK1</div>
          <h2 class="slide-title">Giới hạn tại $\pm\infty$ — Bẫy chết người số 1</h2>
        </div>

        <div class="formula-card">
          <div class="formula-label">Quy tắc sống còn khi đưa $x^2$ ra khỏi căn bậc 2</div>
          $$\sqrt{x^2} = |x| = \begin{cases} +x & \text{khi } x \to +\infty \ (x > 0) \\ \mathbf{-x} & \text{khi } x \to -\infty \ (x < 0) \end{cases}$$
        </div>

        <div class="section-label">Ví dụ kinh điển: Tính $L = \lim\limits_{x \to -\infty} \dfrac{\sqrt{4x^2 + x} + 1}{2x - 3}$</div>

        <div class="compare-stack">
          <div class="compare-card wrong">
            <div class="compare-head">❌ CÁCH SAI (Học sinh mất điểm nhiều nhất!)</div>
            <p>Quên $x < 0$, vội viết $\sqrt{4x^2 + x} = x\sqrt{4 + \frac{1}{x}}$:</p>
            $$L = \lim_{x\to-\infty}\frac{\sqrt{4+\frac{1}{x}} + \frac{1}{x}}{2 - \frac{3}{x}} = \frac{2}{2} = +1 \quad (\text{SAI!})$$
          </div>

          <div class="compare-card right">
            <div class="compare-head">✅ CÁCH ĐÚNG (Chuẩn tuyệt đối)</div>
            <p>Vì $x \to -\infty$ nên $x < 0 \Rightarrow \sqrt{x^2} = |x| = \mathbf{-x}$:</p>
            $$\sqrt{4x^2+x} = -x\sqrt{4 + \frac{1}{x}}$$
            $$L = \lim_{x\to-\infty}\frac{\mathbf{-}\sqrt{4+\frac{1}{x}} + \frac{1}{x}}{2 - \frac{3}{x}} = \frac{-2}{2} = \mathbf{-1}$$
          </div>
        </div>

        <div class="tip-box">
          <div class="callout-head">Mẹo tự kiểm tra bằng máy tính Casio trong 5 giây</div>
          Bấm biểu thức rồi dùng <code>CALC</code> với <strong>$x = -10^6$</strong> (khi $x \to -\infty$). Máy hiện <code>-0.999999...</code> $\Rightarrow$ chắc chắn kết quả là <strong>$-1$</strong>!
        </div>
      `
    },

    /* ===================== SLIDE 31 (THEORY - CĐ 5) ===================== */
    {
      id: 31,
      kind: 'theory',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'CĐ 5 · Liên tục',
      shortChapter: 'Tìm m để hàm liên tục',
      tocTitle: 'Hàm số liên tục & Bài tự luận "quốc dân"',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 5 · Bài Tự luận chắc chắn có mặt</div>
          <h2 class="slide-title">Hàm số liên tục & Bài toán tìm $m$</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Điều kiện liên tục tại $x_0$</div>
          $$f(x) \text{ liên tục tại } x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)$$
          <div class="formula-note">Nếu đề chia 2 nhánh $x > x_0$ và $x \le x_0$ thì dùng: $\lim\limits_{x\to x_0^+} f(x) = \lim\limits_{x\to x_0^-} f(x) = f(x_0)$.</div>
        </div>

        ${buildExampleBox(
          'ex-slide-31',
          'Bài mẫu Tự luận · 3 bước ăn trọn điểm',
          String.raw`Tìm tham số $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 4}{x - 2} & \text{khi } x \ne 2 \\ 2m - 1 & \text{khi } x = 2 \end{cases}$ liên tục tại $x_0 = 2$.`,
          [
            {
              title: 'Tính giá trị hàm số tại $x_0 = 2$',
              math: String.raw`Tại $x = 2$, thay vào nhánh dưới: $$f(2) = 2m - 1$$`,
              why: String.raw`Luôn tách rõ bước tính $f(x_0)$ đầu tiên — đây là ý chấm điểm bắt buộc trong biểu điểm tự luận.`
            },
            {
              title: 'Tính giới hạn $\\lim\\limits_{x \\to 2} f(x)$',
              math: String.raw`$$\begin{aligned}\lim_{x \to 2} f(x) &= \lim_{x \to 2} \frac{x^2 - 4}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = 4\end{aligned}$$`,
              why: String.raw`Khi $x \to 2$ nghĩa là $x \ne 2$ nên ta lấy công thức nhánh trên và khử dạng $\frac{0}{0}$.`
            },
            {
              title: 'Cho hai giá trị bằng nhau để giải $m$',
              math: String.raw`Hàm số liên tục tại $x_0 = 2 \iff \lim\limits_{x \to 2} f(x) = f(2)$<br>$$\iff 2m - 1 = 4 \iff m = \frac{5}{2}$$`,
              why: String.raw`Nhớ kết luận rõ ràng: "Vậy $m = \frac{5}{2}$ là giá trị cần tìm."`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 32 (THEORY - CĐ 5) ===================== */
    {
      id: 32,
      kind: 'theory',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'CĐ 5 · PT có nghiệm',
      shortChapter: 'ĐL Giá trị trung gian',
      tocTitle: 'Chứng minh phương trình có nghiệm (ĐL GTTG)',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chuyên đề 5 · Ứng dụng hàm số liên tục</div>
          <h2 class="slide-title">Chứng minh PT $f(x)=0$ có nghiệm trên $(a; b)$</h2>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">Định lí Giá trị trung gian (phải đủ CẢ 2 Ý!)</div>
          $$\begin{cases} 1.\ f(x)\text{ liên tục trên đoạn } [a; b] \\ 2.\ f(a) \cdot f(b) < 0 \end{cases}$$
          $$\implies \exists c \in (a; b):\ f(c) = 0$$
        </div>

        ${buildExampleBox(
          'ex-slide-32',
          'Ví dụ mẫu · Chuẩn trình bày 3 bước',
          String.raw`Chứng minh phương trình $x^3 - 3x + 1 = 0$ có ít nhất một nghiệm thuộc khoảng $(0; 1)$.`,
          [
            {
              title: 'Đặt $f(x)$ và khẳng định tính liên tục',
              math: String.raw`Xét $f(x) = x^3 - 3x + 1$. Vì $f(x)$ là hàm đa thức nên liên tục trên $\mathbb{R}$, suy ra $f(x)$ liên tục trên đoạn $[0; 1]$.`,
              why: String.raw`Nếu quên câu khẳng định liên tục trên $[0; 1]$, bài tự luận sẽ bị trừ ngay $0{,}25$ điểm!`
            },
            {
              title: 'Tính $f(0), f(1)$ và kiểm tra tích trái dấu',
              math: String.raw`$$f(0) = 1 \quad;\quad f(1) = 1 - 3 + 1 = -1$$ $$f(0) \cdot f(1) = 1 \cdot (-1) = -1 < 0$$`,
              why: String.raw`Hai đầu mút trái dấu chứng tỏ đồ thị liên tục bắt buộc phải cắt trục hoành $Ox$ ít nhất 1 lần.`
            },
            {
              title: 'Kết luận theo Định lí Giá trị trung gian',
              math: String.raw`Vậy tồn tại ít nhất một số $c \in (0; 1)$ sao cho $f(c) = 0$, tức phương trình đã cho có ít nhất $1$ nghiệm thuộc $(0; 1)$.`,
              why: String.raw`Ghi đúng ngoặc tròn $(0; 1)$ cho khoảng chứa nghiệm và ngoặc vuông $[0; 1]$ cho đoạn liên tục.`
            }
          ]
        )}

        <div class="tip-box">
          <div class="callout-head">Mẹo tìm nhanh khoảng $(a; b)$ khi đề không cho sẵn</div>
          Dùng chức năng <code>TABLE (Menu 8)</code> trên máy tính Casio quét $x$ từ $-3$ đến $3$ với <code>Step = 1</code>; chỗ nào $f(x)$ đổi dấu là có ngay 1 nghiệm!
        </div>
      `
    },

    /* ===================== SLIDE 33 (PRACTICE - CĐ 5 P1) ===================== */
    {
      id: 33,
      kind: 'practice',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'BÀI TẬP · CĐ 5 (1/2)',
      shortChapter: 'Bài tập Giới hạn (1)',
      tocTitle: 'Bài tập CĐ 5 (P1): 3 câu TN Giới hạn & Bẫy √x²',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành ngay · Chuyên đề 5</div>
          <h2 class="slide-title">Bài tập CĐ 5 (Phần 1): Giới hạn & Bẫy $\sqrt{x^2}$</h2>
        </div>

        ${buildMcqCard({
          id: 'q-cd5-1',
          tag: 'Câu 1 · Giới hạn lũy thừa dãy số',
          question: String.raw`Giới hạn $L = \lim \dfrac{2 \cdot 3^n + 1}{3^{n+1} - 2^n}$ bằng:`,
          options: [
            String.raw`$2$`,
            String.raw`$\dfrac{2}{3}$`,
            String.raw`$\dfrac{1}{3}$`,
            String.raw`$0$`
          ],
          correctIndex: 1,
          explain: String.raw`Viết $3^{n+1} = 3\cdot 3^n$ rồi chia cả tử và mẫu cho $3^n$: $$L = \lim \frac{2 + (\frac{1}{3})^n}{3 - (\frac{2}{3})^n} = \frac{2 + 0}{3 - 0} = \frac{2}{3}$$`
        })}

        ${buildMcqCard({
          id: 'q-cd5-2',
          tag: 'Câu 2 · Khử dạng 0/0',
          question: String.raw`Giới hạn $\lim\limits_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ bằng:`,
          options: [
            String.raw`$0$`,
            String.raw`$3$`,
            String.raw`$6$`,
            String.raw`$+\infty$`
          ],
          correctIndex: 2,
          explain: String.raw`Phân tích tử thức: $\lim\limits_{x \to 3} \dfrac{(x - 3)(x + 3)}{x - 3} = \lim\limits_{x \to 3}(x + 3) = 6$.`
        })}

        ${buildMcqCard({
          id: 'q-cd5-3',
          tag: 'Câu 3 · CÂU BẪY √x² = -x!',
          question: String.raw`Tính $K = \lim\limits_{x \to -\infty} \dfrac{\sqrt{9x^2 + 2x} - x}{2x + 1}$:`,
          options: [
            String.raw`$1$`,
            String.raw`$-2$`,
            String.raw`$2$`,
            String.raw`$-1$`
          ],
          correctIndex: 1,
          explain: String.raw`Vì $x \to -\infty \ (x < 0)$ nên $\sqrt{9x^2 + 2x} = \mathbf{-x}\sqrt{9 + \frac{2}{x}}$. Chia tử và mẫu cho $x$: $$K = \lim_{x\to-\infty}\frac{-\sqrt{9+\frac{2}{x}} - 1}{2 + \frac{1}{x}} = \frac{-3 - 1}{2} = -2$$`
        })}
      `
    },

    /* ===================== SLIDE 34 (PRACTICE - CĐ 5 P2) ===================== */
    {
      id: 34,
      kind: 'practice',
      group: 'CĐ 5 · Giới hạn & Liên tục',
      badge: 'BÀI TẬP · CĐ 5 (2/2)',
      shortChapter: 'Bài tập Giới hạn (2)',
      tocTitle: 'Bài tập CĐ 5 (P2): Điền số Liên hợp & Tìm m',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thực hành Trả lời ngắn & Tự luận · Chuyên đề 5</div>
          <h2 class="slide-title">Bài tập CĐ 5 (Phần 2): Liên hợp & Tìm $m$ liên tục</h2>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-cd5-1',
          tag: 'Bài 1 · Điền số Giới hạn căn',
          question: String.raw`Tính giới hạn dãy số $A = \lim\left(\sqrt{n^2 + 6n} - n\right)$.`,
          answer: '3',
          displayAnswer: '3',
          placeholder: 'Nhập đáp án (VD: 3)',
          hint: 'Nhân lượng liên hợp (√(n²+6n) + n) cho cả tử và mẫu.',
          explain: String.raw`$$\begin{aligned}A &= \lim \frac{(n^2 + 6n) - n^2}{\sqrt{n^2 + 6n} + n} \\ &= \lim \frac{6}{\sqrt{1 + \frac{6}{n}} + 1} = \frac{6}{1 + 1} = 3\end{aligned}$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-cd5-2',
          tag: 'Bài 2 · Điền số Tìm m liên tục',
          question: String.raw`Tìm $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 1}{x - 1} & \text{khi } x \ne 1 \\ 2m - 4 & \text{khi } x = 1 \end{cases}$ liên tục tại $x_0 = 1$.`,
          answer: '3',
          displayAnswer: 'm = 3',
          placeholder: 'Nhập giá trị m (VD: 3)',
          hint: 'Tính giới hạn nhánh trên khi x → 1 rồi cho bằng f(1) = 2m − 4.',
          explain: String.raw`Ta có $f(1) = 2m - 4$ và $\lim\limits_{x\to 1} f(x) = \lim\limits_{x\to 1}(x+1) = 2$. Liên tục $\Leftrightarrow 2m - 4 = 2 \Leftrightarrow m = 3$.`
        })}

        ${buildExampleBox(
          'essay-cd5-2',
          'Xem cách trình bày Tự luận Bài 2',
          String.raw`Trình bày 3 bước chuẩn biểu điểm tự luận cho bài tìm $m$ ở trên:`,
          [
            {
              title: 'Tính $f(1)$',
              math: String.raw`Tại $x = 1$, ta có $f(1) = 2m - 4$.`,
              why: String.raw`Bước 1 giúp ăn chắc $0{,}25$ điểm đầu tiên.`
            },
            {
              title: 'Tính $\\lim\\limits_{x \\to 1} f(x)$',
              math: String.raw`$$\lim_{x\to 1} f(x) = \lim_{x\to 1}\frac{(x-1)(x+1)}{x-1} = \lim_{x\to 1}(x+1) = 2$$`,
              why: String.raw`Khử nhân tử chung $(x-1)$ trước khi thay $x = 1$.`
            },
            {
              title: 'Lập phương trình & Kết luận',
              math: String.raw`Hàm số liên tục tại $x_0 = 1 \iff \lim\limits_{x\to 1} f(x) = f(1) \iff 2m - 4 = 2 \iff m = 3$.`,
              why: String.raw`Viết câu kết luận: "Vậy $m = 3$ thỏa yêu cầu bài toán."`
            }
          ]
        )}
      `
    },

    /* ===================== SLIDE 35 (PRACTICE - MINI-TEST P1) ===================== */
    {
      id: 35,
      kind: 'practice',
      group: 'Mini-Test Tổng Hợp HK1',
      badge: 'MINI-TEST · PHẦN 1/2',
      shortChapter: 'Mini-Test Tổng hợp (1)',
      tocTitle: 'Mini-Test (P1): 3 câu TN trộn + 1 Đúng/Sai 4 ý',
      html: String.raw`
        <div>
          <div class="slide-kicker">Thi thử phản xạ phòng thi · Trộn cả 5 chuyên đề</div>
          <h2 class="slide-title">Mini-Test Tổng Hợp HK1 (Phần 1)</h2>
          <p class="slide-lead">Các câu hỏi được trộn ngẫu nhiên 5 chương — tự nhận dạng nhanh phương pháp!</p>
        </div>

        ${buildMcqCard({
          id: 'q-mt-1',
          tag: 'Mini-Test · Câu 1',
          question: String.raw`Biết $\sin a = \dfrac{1}{3}$, giá trị của $\cos 2a$ bằng:`,
          options: [
            String.raw`$\dfrac{8}{9}$`,
            String.raw`$\dfrac{7}{9}$`,
            String.raw`$-\dfrac{7}{9}$`,
            String.raw`$\dfrac{2}{3}$`
          ],
          correctIndex: 1,
          explain: String.raw`Dùng công thức nhân đôi: $\cos 2a = 1 - 2\sin^2 a = 1 - 2\cdot\dfrac{1}{9} = \dfrac{7}{9}$.`
        })}

        ${buildMcqCard({
          id: 'q-mt-2',
          tag: 'Mini-Test · Câu 2',
          question: String.raw`Ba số $2;\ x;\ 18$ theo thứ tự lập thành một cấp số nhân với $x > 0$. Giá trị của $x$ bằng:`,
          options: [
            String.raw`$10$`,
            String.raw`$6$`,
            String.raw`$9$`,
            String.raw`$12$`
          ],
          correctIndex: 1,
          explain: String.raw`Tính chất 3 số liên tiếp của CSN: $x^2 = 2 \cdot 18 = 36$. Vì $x > 0 \Rightarrow x = 6$.`
        })}

        ${buildMcqCard({
          id: 'q-mt-3',
          tag: 'Mini-Test · Câu 3',
          question: String.raw`Giới hạn $\lim\limits_{x \to 1^+} \dfrac{2x + 1}{x - 1}$ bằng:`,
          options: [
            String.raw`$+\infty$`,
            String.raw`$-\infty$`,
            String.raw`$2$`,
            String.raw`$3$`
          ],
          correctIndex: 0,
          explain: String.raw`Khi $x \to 1^+$, tử $\to 3 > 0$, mẫu $x - 1 \to 0$ và $x - 1 > 0 \Rightarrow$ kết quả là $+\infty$.`
        })}

        ${buildTfCard({
          id: 'tf-mt-1',
          tag: 'Mini-Test · Đúng/Sai 4 ý tổng hợp',
          intro: String.raw`Đánh giá tính Đúng / Sai của 4 nhận định tổng hợp kiến thức HK1:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Tập xác định của hàm số $y = \tan x$ là $\mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi,\ k \in \mathbb{Z}\right\}$.`,
              answer: true,
              explain: String.raw`$\tan x = \dfrac{\sin x}{\cos x}$ xác định khi $\cos x \ne 0 \Leftrightarrow x \ne \dfrac{\pi}{2} + k\pi$.`
            },
            {
              letter: 'b',
              statement: String.raw`Mọi hình hộp đều có 6 mặt là hình bình hành.`,
              answer: true,
              explain: String.raw`Hình hộp là lăng trụ có 2 đáy là hình bình hành và 4 mặt bên là hình bình hành.`
            },
            {
              letter: 'c',
              statement: String.raw`Với mẫu số liệu ghép nhóm rời rạc $[10; 19],\ [20; 29]$, độ dài mỗi nhóm sau hiệu chỉnh là $h = 9$.`,
              answer: false,
              explain: String.raw`Sau hiệu chỉnh thành $[9{,}5; 19{,}5)$ và $[19{,}5; 29{,}5)$ nên độ dài nhóm là $h = 19{,}5 - 9{,}5 = \mathbf{10}$.`
            },
            {
              letter: 'd',
              statement: String.raw`Nếu hàm đa thức $f(x)$ thỏa $f(0) = -2$ và $f(2) = 5$ thì PT $f(x) = 0$ có ít nhất $1$ nghiệm thuộc $(0; 2)$.`,
              answer: true,
              explain: String.raw`Hàm đa thức liên tục trên $[0; 2]$ và $f(0)\cdot f(2) = -10 < 0 \Rightarrow$ có ít nhất 1 nghiệm thuộc $(0; 2)$.`
            }
          ]
        })}
      `
    },

    /* ===================== SLIDE 36 (PRACTICE - MINI-TEST P2 + SUMMARY) ===================== */
    {
      id: 36,
      kind: 'practice',
      group: 'Mini-Test Tổng Hợp HK1',
      badge: 'TỔNG KẾT & BẢNG ĐIỂM',
      shortChapter: 'Tổng kết & Soát bài',
      tocTitle: 'Mini-Test (P2) + Bảng điểm & Checklist 6 việc',
      html: String.raw`
        <div>
          <div class="slide-kicker">Slide cuối · Chốt điểm thực hành & Checklist 9+</div>
          <h2 class="slide-title">Mini-Test (Phần 2) & Tổng kết Điểm Thực hành</h2>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-mt-1',
          tag: 'Mini-Test · Điền số Thống kê',
          question: String.raw`Một lớp $40$ học sinh có số sách đọc trong kì: $[0;2)$: $8$ HS; $[2;4)$: $20$ HS; $[4;6)$: $12$ HS. Tính <strong>trung vị $M_e$</strong> của mẫu số liệu.`,
          answer: '3.2',
          displayAnswer: '3,2',
          placeholder: 'Nhập Mₑ (VD: 3,2)',
          hint: 'n/2 = 20 rơi vào nhóm [2; 4) có C = 8, nₘ = 20, h = 2.',
          explain: String.raw`Tích lũy: $8 \to 28 \ge 20 \Rightarrow$ nhóm $[2; 4)$.<br>$$M_e = 2 + \frac{20 - 8}{20}\cdot 2 = 2 + 1{,}2 = 3{,}2$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-mt-2',
          tag: 'Mini-Test · Điền số Giới hạn',
          question: String.raw`Tính giới hạn dãy số $B = \lim \dfrac{5n^2 - 3n + 7}{2n^2 + n - 1}$.`,
          answer: '2.5',
          displayAnswer: '2,5 (hoặc 5/2)',
          placeholder: 'Nhập số (VD: 2,5 hoặc 5/2)',
          hint: 'So sánh bậc tử và bậc mẫu rồi lấy tỉ số hệ số bậc cao nhất.',
          explain: String.raw`Bậc tử = bậc mẫu = $2$, chia cả tử và mẫu cho $n^2$: $$B = \frac{5}{2} = 2{,}5$$`
        })}

        <div class="score-summary-card" id="scoreSummaryCard">
          <div class="score-summary-top">
            <div>
              <div class="section-label" style="margin:0">Tổng kết điểm thực hành (12 slide bài tập)</div>
              <div class="score-big" id="summaryScoreText">0 / 27 câu đúng</div>
            </div>
            <button type="button" class="mini-action-btn" id="summaryResetPracticeBtn">Làm lại tất cả</button>
          </div>
          <div class="score-bar-track" aria-hidden="true">
            <div class="score-bar-fill" id="summaryBarFill"></div>
          </div>
          <div class="score-sub" id="summaryScoreSub">Chạm các nút đáp án ở 12 slide bài tập để tích lũy điểm thực hành của bạn!</div>
        </div>

        <div class="checklist-card" id="finalChecklist">
          <div class="checklist-top">
            <span class="checklist-stat" id="checklistStat">Checklist soát bài: 0 / 6</span>
            <button type="button" class="checklist-reset" id="checklistResetBtn">Làm mới</button>
          </div>

          <label class="check-item">
            <input type="checkbox" data-check-id="0">
            <span class="check-text"><strong>Lượng giác:</strong> Không viết lẫn độ & radian; đã kiểm tra ĐKXĐ và $|m| \le 1$.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="1">
            <span class="check-text"><strong>CSC & CSN:</strong> Không nhầm $u_n$ với $S_n$; kiểm tra $|q|<1$ cho tổng vô hạn.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="2">
            <span class="check-text"><strong>Thống kê:</strong> Đã hiệu chỉnh nhóm rời rạc (nếu có); $M_o, M_e$ nằm đúng trong nhóm.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="3">
            <span class="check-text"><strong>Hình không gian:</strong> Ghi đủ 3 dòng khi CM $d \parallel (P)$ (đặc biệt $d \not\subset (P)$!).</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="4">
            <span class="check-text"><strong>Giới hạn:</strong> Cẩn thận dấu trừ $\sqrt{x^2} = -x$ khi $x \to -\infty$; bấm Casio <code>CALC</code> thử lại.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="5">
            <span class="check-text"><strong>Trả lời ngắn & Liên tục:</strong> Làm tròn đúng hàng; ghi đủ 2 ý liên tục + trái dấu.</span>
          </label>

          <div class="checklist-done-banner" id="checklistDoneBanner">
            Xuất sắc! Bạn đã sẵn sàng chinh phục điểm 9–10 Toán 11 Cuối HK1!
          </div>
        </div>
      `
    }
  ];

  window.PRACTICE_META = {
    gradedIds: GRADED_IDS,
    totalGraded: GRADED_IDS.length
  };
})();
