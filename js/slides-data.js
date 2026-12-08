/* ==========================================================================
   Toán 11 GDPT 2018 — Học Từ Số 0 (36 Slide = 16 Micro-Module Xen Kẽ 1-1)
   18 Slide Giảng bài (I Do) + 18 Slide Thực hành tương tác (We Do -> You Do)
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
      <div class="practice-explain" data-role="explain"><strong>Giải thích:</strong> ${explain}</div>
      <div class="practice-actions">
        <button type="button" class="mini-action-btn" data-action="reset-mcq" hidden>Làm lại câu này</button>
      </div>
    </div>`;
  }

  function buildFormulaRecallCard({ id, question, options, correctIndex, explain }) {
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
    <div class="practice-card mcq-card recall-card" data-qid="${id}" data-qtype="mcq" data-answer="${correctIndex}">
      <div class="practice-head">
        <span class="practice-tag recall">🧠 Bước 0 · Khóa công thức vừa học</span>
        <span class="practice-status" data-role="status">Điền mảnh</span>
      </div>
      <div class="practice-question">${question}</div>
      <div class="mcq-options">${optsHtml}</div>
      <div class="practice-explain" data-role="explain"><strong>Chốt nhớ:</strong> ${explain}</div>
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
     SVG DIAGRAMS (Responsive viewBox, theme-aware, zero label overlap)
     ------------------------------------------------------------------------ */

  const SVG_UNIT_CIRCLE = String.raw`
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

      <text x="284" y="24" font-size="11" font-weight="700" fill="var(--svg-ok)">I (+, +)</text>
      <text x="18" y="24" font-size="11" font-weight="700" fill="var(--svg-muted)">II (−, +)</text>
      <text x="18" y="196" font-size="11" font-weight="700" fill="var(--svg-muted)">III (−, −)</text>
      <text x="276" y="196" font-size="11" font-weight="700" fill="var(--svg-muted)">IV (+, −)</text>

      <line x1="36" y1="108" x2="306" y2="108" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#arr-axis)" />
      <line x1="170" y1="196" x2="170" y2="16" stroke="var(--svg-muted)" stroke-width="1.4" marker-end="url(#arr-axis)" />
      <text x="298" y="124" font-size="12" font-weight="800" fill="var(--svg-accent)" text-anchor="end">cos α</text>
      <text x="178" y="25" font-size="12" font-weight="800" fill="var(--svg-warn)">sin α</text>

      <circle cx="170" cy="108" r="74" fill="none" stroke="var(--svg-ink)" stroke-width="1.8" />

      <line x1="170" y1="108" x2="234" y2="71" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="3 3" />
      <line x1="170" y1="108" x2="222" y2="56" stroke="var(--svg-accent)" stroke-width="1.4" stroke-dasharray="4 3" />
      <line x1="170" y1="108" x2="207" y2="44" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="3 3" />

      <path d="M 200 108 A 30 30 0 0 0 191 87" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" marker-end="url(#arr-arc)" />
      <text x="204" y="96" font-size="11" font-weight="700" fill="var(--svg-accent)">+</text>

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
    <div class="svg-caption">Trục <strong>ngang = cos</strong>, trục <strong>đứng = sin</strong>. Chiều dương ngược chiều kim đồng hồ.</div>
  </div>`;

  const SVG_SIN_COS_WAVE = String.raw`
  <div class="svg-card">
    <svg viewBox="0 0 340 158" role="img" aria-label="Đồ thị sóng hàm số y = sin x và y = cos x với chu kì 2 pi">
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
    <div class="svg-caption">Sóng $\sin x$ và $\cos x$ chỉ dao động trong $[-1; 1]$, lặp lại sau mỗi $T = 2\pi$.</div>
  </div>`;

  const SVG_HISTOGRAM_MODE = String.raw`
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
    <div class="svg-caption">Mốt $M_o$ luôn nằm trong cột cao nhất $[u_m; u_{m+1})$, lệch nhẹ về phía cột kề cao hơn.</div>
  </div>`;

  const SVG_PYRAMID_INTERSECTION = String.raw`
  <div class="svg-card">
    <svg viewBox="0 0 340 165" role="img" aria-label="Hình chóp S.ABCD nét liền nét đứt minh họa giao tuyến SO">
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
    <div class="svg-caption">2 điểm chung $S$ và $O = AC \cap BD$ tạo thành giao tuyến $(SAC) \cap (SBD) = SO$.</div>
  </div>`;

  const SVG_LINE_PARALLEL_PLANE = String.raw`
  <div class="svg-card">
    <svg viewBox="0 0 340 156" role="img" aria-label="Hình chóp S.ABCD minh họa MN song song mặt phẳng (SBC)">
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
    <div class="svg-caption">$MN \parallel AD \parallel BC$, $BC \subset (SBC)$ và $MN \not\subset (SBC) \Rightarrow MN \parallel (SBC)$.</div>
  </div>`;

  const SVG_THALES_SPACE = String.raw`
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
    <div class="svg-caption">3 mặt phẳng song song chắn 2 cát tuyến thành các đoạn tỉ lệ: $\dfrac{AB}{BC} = \dfrac{A'B'}{B'C'}$.</div>
  </div>`;

  const SVG_PRISM = String.raw`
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
    <div class="svg-caption">Hình lăng trụ có 2 đáy bằng nhau trên 2 mặt phẳng song song; các mặt bên là <strong>hình bình hành</strong>.</div>
  </div>`;

  /* ------------------------------------------------------------------------
     36 SLIDES DATA — 16 MICRO-MODULES (XEN KẼ 1-1: I DO <-> WE DO -> YOU DO)
     ------------------------------------------------------------------------ */

  window.SLIDES_DATA = [
    /* ===================== SLIDE 1 (THEORY · COVER) ===================== */
    {
      id: 1,
      kind: 'theory',
      group: 'Mở đầu · Lộ trình từ số 0',
      badge: 'Bắt đầu từ số 0',
      shortChapter: 'Trang bìa',
      tocTitle: 'Trang bìa & Bản đồ 5 chặng',
      html: String.raw`
        <div class="cover-hero">
          <div class="cover-edition">GDPT 2018 · Toán 11 Cuối HK1</div>
          <h1 class="cover-title">Học Toán 11 HK1 Từ Số 0</h1>
          <p class="cover-sub">Thiết kế theo nhịp <strong>"Học 1 ý siêu nhỏ → Làm bài ngay"</strong>. Không nhồi lý thuyết dài dòng — đi hết 16 nấc nhỏ là bạn tự tin làm đề cuối kì!</p>
          <div class="hero-cta-row">
            <button type="button" class="cta-btn primary" data-jump="1">Bắt đầu từ số 0</button>
            <button type="button" class="cta-btn practice" data-action="open-practice-toc">Vào thẳng Thực hành</button>
          </div>
          <div class="hero-cta-sub-row">
            <a href="formulas.html" class="cta-btn formulas">🃏 Luyện nhớ 30 CT</a>
            <a href="script.html" class="cta-btn teacher">🎙️ Kịch bản GV →</a>
          </div>
          <a href="exams.html?ch=2" class="cta-btn exams-cta">📝 Kho Đề Kiểm Tra Theo Chặng (3 đề CSC) →</a>
        </div>

        <div class="section-label">Bản đồ 5 chặng + Mini-Test (chạm để đi nhanh)</div>
        <div class="roadmap-list">
          <button type="button" class="roadmap-item" data-jump="2">
            <span class="roadmap-num">01</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Lượng giác từ gốc</div>
              <div class="roadmap-slides">Slide 3 – 10 · 4 bài nhỏ xen kẽ 1-1</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="10">
            <span class="roadmap-num">02</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Dãy số, Cấp số cộng & Cấp số nhân</div>
              <div class="roadmap-slides">Slide 11 – 16 · 3 bài nhỏ xen kẽ 1-1</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="16">
            <span class="roadmap-num">03</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Thống kê mẫu số liệu ghép nhóm</div>
              <div class="roadmap-slides">Slide 17 – 22 · 3 bài nhỏ xen kẽ 1-1</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="22">
            <span class="roadmap-num">04</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Quan hệ Song song trong Không gian</div>
              <div class="roadmap-slides">Slide 23 – 28 · 3 bài nhỏ xen kẽ 1-1</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="28">
            <span class="roadmap-num">05</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Giới hạn & Hàm số Liên tục</div>
              <div class="roadmap-slides">Slide 29 – 34 · 3 bài nhỏ xen kẽ 1-1</div>
            </div>
          </button>
          <button type="button" class="roadmap-item" data-jump="34">
            <span class="roadmap-num">★</span>
            <div class="roadmap-meta">
              <div class="roadmap-name">Mini-Test Trộn Kiến Thức & Tổng kết</div>
              <div class="roadmap-slides">Slide 35 – 36 · Bảng điểm + Checklist 6 việc</div>
            </div>
          </button>
        </div>
      `
    },

    /* ===================== SLIDE 2 (THEORY · EXAM MAP) ===================== */
    {
      id: 2,
      kind: 'theory',
      group: 'Mở đầu · Lộ trình từ số 0',
      badge: 'I Do · Học 1 ý',
      shortChapter: 'Bản đồ đề thi HK1',
      tocTitle: 'Bản đồ đề thi 90 phút & Nhịp 3 bước',
      html: String.raw`
        <div>
          <div class="slide-kicker">Trước khi bắt đầu · Biết mình sẽ thi gì</div>
          <h2 class="slide-title">Đề Cuối HK1 gồm 4 phần trong 90 phút — bạn chỉ cần bước từng nấc nhỏ</h2>
        </div>

        <div class="exam-grid">
          <div class="exam-card">
            <div class="exam-part">Phần I · Trắc nghiệm</div>
            <div class="exam-score">3,0 điểm</div>
            <div class="exam-desc">12 câu nhận biết & thông hiểu 4 đáp án A–D.</div>
            <span class="exam-time">~20 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần II · Đúng / Sai</div>
            <div class="exam-score">2,0–4,0 điểm</div>
            <div class="exam-desc">2–4 câu (mỗi câu 4 ý) ăn điểm theo số ý đúng.</div>
            <span class="exam-time">~25 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần III · Trả lời ngắn</div>
            <div class="exam-score">2,0 điểm</div>
            <div class="exam-desc">4 câu điền số thập phân hoặc phân số gọn.</div>
            <span class="exam-time">~20 phút</span>
          </div>
          <div class="exam-card">
            <div class="exam-part">Phần IV · Tự luận</div>
            <div class="exam-score">3,0 điểm</div>
            <div class="exam-desc">Giới hạn / Liên tục + Chứng minh HHKG song song.</div>
            <span class="exam-time">~25 phút</span>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">3</span> Lời hứa cho người mới: Nhịp học I Do → We Do → You Do</div>
          <div class="flow-steps">
            <div class="flow-step"><span class="step-dot">1</span><span><strong>I Do (1 slide lẻ):</strong> Chỉ học đúng 1 ý trực giác + 1 công thức cốt lõi + 1 lỗi cần tránh.</span></div>
            <div class="flow-step"><span class="step-dot">2</span><span><strong>Bước 0 + We Do (đầu slide chẵn):</strong> Điền mảnh <strong>khóa công thức vừa học</strong> trong 10 giây, rồi xem ví dụ dẫn dắt.</span></div>
            <div class="flow-step"><span class="step-dot">3</span><span><strong>You Do (ngay sau đó):</strong> Tự bấm đáp án hoặc điền số để chốt kiến thức ngay lập tức!</span></div>
          </div>
        </div>

        <div class="tip-box">
          <div class="callout-head">💡 Yên tâm nhé!</div>
          Nếu chọn nhầm ở slide thực hành, hệ thống sẽ giải thích thật chậm rãi <strong>vì sao đáp án đúng là vậy</strong> để bạn làm lại đến khi hiểu hẳn.
        </div>
      `
    },

    /* ===================== CHẶNG 1 · LƯỢNG GIÁC (SLIDE 3–10) ===================== */

    /* ===================== SLIDE 3 (THEORY · BÀI 1.1) ===================== */
    {
      id: 3,
      kind: 'theory',
      group: 'Chặng 1 · Lượng giác',
      badge: 'I Do · Học 1 ý',
      shortChapter: '1.1 Radian & Độ dài cung',
      tocTitle: 'Bài 1.1: Radian là gì? (Không sợ chữ π!)',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Bài 1.1 · I Do</div>
          <h2 class="slide-title">Nửa vòng tròn $180^\circ$ chính là $\pi$ radian!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🛞 Trực giác đời thường</div>
          Giống như đo chiều dài bằng <strong>cm</strong> hay <strong>inch</strong>, góc cũng có 2 thước đo: <strong>độ ($^\circ$)</strong> và <strong>radian (rad)</strong>. Trên đồng hồ, kim quay nửa vòng ($180^\circ$) thì gọi gọn là <strong>$\pi$ rad</strong>!
        </div>

        <div class="formula-card">
          <div class="formula-label">1 quy tắc đổi & 1 công thức độ dài cung tròn</div>
          $$\text{rad} = \text{độ}\cdot\frac{\pi}{180} \qquad\Big|\qquad l = R\cdot\alpha$$
          <div class="formula-note">Ngược lại: $\text{độ} = \text{rad}\cdot\dfrac{180}{\pi}$. Trong $l = R\alpha$, $R$ là bán kính đường tròn.</div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Độ ($^\circ$)</th>
                <th class="center">$30^\circ$</th>
                <th class="center">$45^\circ$</th>
                <th class="center">$60^\circ$</th>
                <th class="center">$90^\circ$</th>
                <th class="center">$180^\circ$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Radian</strong></td>
                <td class="center">$\dfrac{\pi}{6}$</td>
                <td class="center">$\dfrac{\pi}{4}$</td>
                <td class="center">$\dfrac{\pi}{3}$</td>
                <td class="center">$\dfrac{\pi}{2}$</td>
                <td class="center">$\pi$</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin lỗi sai hay gặp</div>
          Khi tính độ dài cung $l = R\alpha$, góc $\alpha$ <strong>BẮT BUỘC phải ở đơn vị radian</strong>. Nếu đề cho $60^\circ$, hãy đổi thành $\dfrac{\pi}{3}$ trước rồi mới nhân với $R$!
        </div>
      `
    },

    /* ===================== SLIDE 4 (PRACTICE · BÀI 1.1) ===================== */
    {
      id: 4,
      kind: 'practice',
      group: 'Chặng 1 · Lượng giác',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 1.1',
      tocTitle: 'Thực hành 1.1: Đổi góc & Tính cung tròn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Thực hành 1.1</div>
          <h2 class="slide-title">Làm ngay: Khóa công thức, Đổi góc & Tính $l = R\alpha$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-1-1',
          question: String.raw`Điền mảnh công thức đổi góc từ độ sang radian vừa học ở Slide 3: $$\alpha_{\text{rad}} = \alpha^\circ \cdot \boxed{?}$$`,
          options: [
            String.raw`$\dfrac{180}{\pi}$`,
            String.raw`$\dfrac{\pi}{180}$`,
            String.raw`$\dfrac{\pi}{360}$`,
            String.raw`$\dfrac{2\pi}{180}$`
          ],
          correctIndex: 1,
          explain: String.raw`Nửa vòng $180^\circ = \pi$ rad nên đổi độ sang rad luôn nhân với $\dfrac{\pi}{180}$!`
        })}

        ${buildExampleBox(
          'wedo-1-1',
          'We Do · Làm chung',
          String.raw`Đổi góc $120^\circ$ sang đơn vị radian.`,
          [
            {
              title: String.raw`Nhân số đo độ với $\dfrac{\pi}{180}$`,
              math: String.raw`$$120^\circ = 120 \cdot \frac{\pi}{180}\text{ (rad)}$$`,
              why: String.raw`Vì $180^\circ = \pi$ rad nên cứ mỗi $1^\circ$ ứng với $\dfrac{\pi}{180}$ rad.`
            },
            {
              title: String.raw`Rút gọn phân số $\dfrac{120}{180}$`,
              math: String.raw`$$\frac{120}{180}\pi = \frac{2\pi}{3}\text{ (rad)}$$`,
              why: String.raw`Chia cả tử và mẫu cho $60$ là ra ngay kết quả gọn đẹp!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-1-1',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Góc có số đo $60^\circ$ đổi sang đơn vị radian bằng bao nhiêu?`,
          options: [
            String.raw`$\dfrac{\pi}{3}\text{ rad}$`,
            String.raw`$\dfrac{\pi}{4}\text{ rad}$`,
            String.raw`$\dfrac{\pi}{6}\text{ rad}$`,
            String.raw`$\dfrac{2\pi}{3}\text{ rad}$`
          ],
          correctIndex: 0,
          explain: String.raw`Lấy $60 \cdot \dfrac{\pi}{180} = \dfrac{60}{180}\pi = \dfrac{\pi}{3}$ rad. Mẹo nhớ: $180 : 60 = 3$ nên mẫu số là $3$!`
        })}

        ${buildShortAnswerCard({
          id: 'sa-1-1',
          tag: 'You Do 2 · Điền số',
          question: String.raw`Một đường tròn có bán kính $R = 10\text{ cm}$. Tính độ dài $l$ (cm) của cung tròn có số đo $\alpha = 1{,}5\text{ rad}$.`,
          answer: '15',
          displayAnswer: '15',
          placeholder: 'Nhập độ dài l (cm)',
          hint: 'Góc đã ở sẵn đơn vị rad rồi — áp dụng ngay l = R · α.',
          explain: String.raw`Vì $\alpha = 1{,}5$ đã là radian nên thay thẳng vào công thức: $$l = R \cdot \alpha = 10 \cdot 1{,}5 = 15\text{ cm}$$`
        })}
      `
    },

    /* ===================== SLIDE 5 (THEORY · BÀI 1.2) ===================== */
    {
      id: 5,
      kind: 'theory',
      group: 'Chặng 1 · Lượng giác',
      badge: 'I Do · Học 1 ý',
      shortChapter: '1.2 Nguyên lý cos, sin, tan, cot',
      tocTitle: 'Bài 1.2: Vì sao cos ngang, sin đứng, tan & cot ở tiếp tuyến?',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Bài 1.2 · I Do · Mô phỏng trực quan</div>
          <h2 class="slide-title">Vì sao $\cos$ nằm ngang, $\sin$ đứng, $\tan$ & $\cot$ ở tiếp tuyến?</h2>
        </div>

        <div class="anim-lab" data-anim="trig-lab"></div>

        <div class="formula-card compact">
          <div class="formula-label">Hệ thức gốc dùng suốt chương Lượng giác</div>
          $$\sin^2\alpha + \cos^2\alpha = 1$$
          <div class="formula-note">Biết $\sin\alpha \Rightarrow \cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$. Chọn dấu $+$ hay $-$ bằng cách nhìn vị trí điểm $M$ trên đường tròn!</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin dấu cộng / trừ</div>
          Khi $\alpha$ thuộc góc phần tư II ($\frac{\pi}{2} < \alpha < \pi$), điểm $M$ nằm <strong>bên trái</strong> ($\cos\alpha < 0$) và <strong>phía trên</strong> ($\sin\alpha > 0$). Thử bấm nút <strong>135°</strong> ở trên để thấy ngay!
        </div>
      `
    },

    /* ===================== SLIDE 6 (PRACTICE · BÀI 1.2) ===================== */
    {
      id: 6,
      kind: 'practice',
      group: 'Chặng 1 · Lượng giác',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 1.2',
      tocTitle: 'Thực hành 1.2: Xét dấu & Tính sin, cos',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Thực hành 1.2</div>
          <h2 class="slide-title">Làm ngay: Nhìn góc phần tư & Tính $\cos\alpha$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-1-2',
          question: String.raw`Điền mảnh khuyết cho công thức định nghĩa $\tan\alpha$ ($\cos\alpha \ne 0$): $$\tan\alpha = \frac{\boxed{?}}{\cos\alpha}$$`,
          options: [
            String.raw`$1$`,
            String.raw`$\cot\alpha$`,
            String.raw`$\sin\alpha$`,
            String.raw`$\cos\alpha$`
          ],
          correctIndex: 2,
          explain: String.raw`Nhớ nhanh: "Tang là $\sin$ chia $\cos$" ($\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$), còn $\cot\alpha = \dfrac{\cos\alpha}{\sin\alpha}$.`
        })}

        ${buildExampleBox(
          'wedo-1-2',
          'We Do · Làm chung',
          String.raw`Cho $\cos\alpha = \dfrac{3}{5}$ và $0 < \alpha < \dfrac{\pi}{2}$. Tính $\sin\alpha$.`,
          [
            {
              title: String.raw`Tính $\sin^2\alpha$ từ hệ thức gốc`,
              math: String.raw`$$\sin^2\alpha = 1 - \cos^2\alpha = 1 - \left(\frac{3}{5}\right)^2 = \frac{16}{25}$$`,
              why: String.raw`Ta luôn có $\sin^2\alpha + \cos^2\alpha = 1$ với mọi góc $\alpha$.`
            },
            {
              title: 'Khai căn và chọn dấu theo góc phần tư',
              math: String.raw`Vì $\alpha \in \left(0;\frac{\pi}{2}\right)$ (góc phần tư I) nằm phía trên nên $\sin\alpha > 0 \Rightarrow \sin\alpha = \dfrac{4}{5}$.`,
              why: String.raw`Góc phần tư I nằm bên phải & phía trên nên cả $\cos$ và $\sin$ đều dương.`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-1-2a',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Cho góc $\alpha$ nằm ở góc phần tư thứ II ($\dfrac{\pi}{2} < \alpha < \pi$). Khẳng định nào sau đây đúng?`,
          options: [
            String.raw`$\cos\alpha > 0$ và $\sin\alpha > 0$`,
            String.raw`$\cos\alpha < 0$ và $\sin\alpha > 0$`,
            String.raw`$\cos\alpha < 0$ và $\sin\alpha < 0$`,
            String.raw`$\cos\alpha > 0$ và $\sin\alpha < 0$`
          ],
          correctIndex: 1,
          explain: String.raw`Nhớ quy tắc <strong>Ngang là $\cos$, Đứng là $\sin$</strong>: góc phần tư II ở bên <strong>trái</strong> ($\cos\alpha < 0$) và phía <strong>trên</strong> ($\sin\alpha > 0$).`
        })}

        ${buildMcqCard({
          id: 'q-1-2b',
          tag: 'You Do 2 · Trắc nghiệm',
          question: String.raw`Cho $\sin\alpha = \dfrac{3}{5}$ và $\dfrac{\pi}{2} < \alpha < \pi$. Giá trị của $\cos\alpha$ bằng:`,
          options: [
            String.raw`$\cos\alpha = \dfrac{4}{5}$`,
            String.raw`$\cos\alpha = \dfrac{2}{5}$`,
            String.raw`$\cos\alpha = -\dfrac{4}{5}$`,
            String.raw`$\cos\alpha = -\dfrac{2}{5}$`
          ],
          correctIndex: 2,
          explain: String.raw`Ta có $\cos^2\alpha = 1 - \dfrac{9}{25} = \dfrac{16}{25} \Rightarrow \cos\alpha = \pm\dfrac{4}{5}$. Vì $\alpha \in \left(\dfrac{\pi}{2}; \pi\right)$ (góc phần tư II) nên $\cos\alpha < 0$, suy ra $\cos\alpha = -\dfrac{4}{5}$.`
        })}
      `
    },

    /* ===================== SLIDE 7 (THEORY · BÀI 1.3) ===================== */
    {
      id: 7,
      kind: 'theory',
      group: 'Chặng 1 · Lượng giác',
      badge: 'I Do · Học 1 ý',
      shortChapter: '1.3 Cung liên kết & Nhân đôi',
      tocTitle: 'Bài 1.3: Cung liên kết & Công thức Nhân đôi',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Bài 1.3 · I Do</div>
          <h2 class="slide-title">2 vũ khí hay gặp nhất: Khẩu quyết 4 cung & Nhân đôi</h2>
        </div>

        <div class="quad-grid">
          <div class="quad-card">
            <div class="quad-tag">1. Cos đối</div>
            <p>$\cos(-\alpha) = \cos\alpha$<br>$\sin(-\alpha) = -\sin\alpha$</p>
          </div>
          <div class="quad-card">
            <div class="quad-tag">2. Sin bù</div>
            <p>$\sin(\pi-\alpha) = \sin\alpha$<br>$\cos(\pi-\alpha) = -\cos\alpha$</p>
          </div>
          <div class="quad-card">
            <div class="quad-tag">3. Phụ chéo</div>
            <p>$\sin\!\left(\frac{\pi}{2}-\alpha\right) = \cos\alpha$<br>$\cos\!\left(\frac{\pi}{2}-\alpha\right) = \sin\alpha$</p>
          </div>
          <div class="quad-card">
            <div class="quad-tag">4. Khác π tan, cot</div>
            <p>$\tan(\pi+\alpha) = \tan\alpha$<br>$\cot(\pi+\alpha) = \cot\alpha$</p>
          </div>
        </div>

        <div class="formula-card compact">
          <div class="formula-label">2 công thức Nhân đôi đắt giá nhất đề thi</div>
          $$\sin 2a = 2\sin a\cos a$$
          $$\cos 2a = 1 - 2\sin^2 a = 2\cos^2 a - 1$$
          <div class="formula-note">Đề cho $\sin a$ → dùng $1 - 2\sin^2 a$. Đề cho $\cos a$ → dùng $2\cos^2 a - 1$.</div>
        </div>

        <details class="ref-collapse">
          <summary>Tra nhanh công thức mở rộng (khi cần)</summary>
          <div class="ref-collapse-body">
            <div><strong>Cộng:</strong> $\sin(a\pm b) = \sin a\cos b \pm \cos a\sin b$ · $\cos(a\pm b) = \cos a\cos b \mp \sin a\sin b$</div>
            <div><strong>Hạ bậc:</strong> $\sin^2 a = \dfrac{1 - \cos 2a}{2}$ · $\cos^2 a = \dfrac{1 + \cos 2a}{2}$</div>
            <div><strong>Tích → Tổng:</strong> $\cos a\cos b = \dfrac{1}{2}[\cos(a-b)+\cos(a+b)]$ · $\sin a\cos b = \dfrac{1}{2}[\sin(a-b)+\sin(a+b)]$</div>
          </div>
        </details>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin lỗi sai</div>
          Khẩu quyết gọi tên hàm nào thì <strong>chỉ hàm đó giữ nguyên dấu $+$</strong>, các hàm còn lại đổi dấu $-$! Và đừng quên số $2$ trong $1 - \mathbf{2}\sin^2 a$.
        </div>

        <a href="formulas.html?ch=1" class="formula-drill-pill">⚡ Luyện nhớ nhanh công thức Chặng 1 (8 thẻ) →</a>
      `
    },

    /* ===================== SLIDE 8 (PRACTICE · BÀI 1.3) ===================== */
    {
      id: 8,
      kind: 'practice',
      group: 'Chặng 1 · Lượng giác',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 1.3',
      tocTitle: 'Thực hành 1.3: Tính cos 2a & Đúng/Sai cung liên kết',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Thực hành 1.3</div>
          <h2 class="slide-title">Làm ngay: Áp dụng Nhân đôi & Khẩu quyết 4 cung</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-1-3',
          question: String.raw`Điền mảnh công thức nhân đôi $\cos 2a$ theo $\sin a$ vừa học ở Slide 7: $$\cos 2a = 1 - \boxed{?}$$`,
          options: [
            String.raw`$2\sin^2 a$`,
            String.raw`$\sin^2 a$`,
            String.raw`$2\cos^2 a$`,
            String.raw`$2\sin a$`
          ],
          correctIndex: 0,
          explain: String.raw`Công thức chuẩn: $\cos 2a = 1 - 2\sin^2 a$ — tuyệt đối không quên số $2$ và dấu bình phương!`
        })}

        ${buildExampleBox(
          'wedo-1-3',
          'We Do · Làm chung',
          String.raw`Biết $\cos a = \dfrac{1}{2}$, tính $\cos 2a$.`,
          [
            {
              title: String.raw`Chọn đúng công thức chỉ chứa $\cos a$`,
              math: String.raw`$$\cos 2a = 2\cos^2 a - 1$$`,
              why: String.raw`Đề chỉ cho $\cos a$ nên chọn công thức này khỏi cần tìm thêm $\sin a$!`
            },
            {
              title: 'Thay số và rút gọn',
              math: String.raw`$$\cos 2a = 2\cdot\left(\frac{1}{2}\right)^2 - 1 = 2\cdot\frac{1}{4} - 1 = -\frac{1}{2}$$`,
              why: String.raw`Bình phương $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ trước rồi mới nhân $2$.`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-1-3',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Biết $\sin a = \dfrac{1}{3}$, giá trị của $\cos 2a$ bằng bao nhiêu?`,
          options: [
            String.raw`$\dfrac{8}{9}$`,
            String.raw`$-\dfrac{7}{9}$`,
            String.raw`$\dfrac{2}{3}$`,
            String.raw`$\dfrac{7}{9}$`
          ],
          correctIndex: 3,
          explain: String.raw`Đề cho $\sin a$ nên dùng $\cos 2a = 1 - 2\sin^2 a = 1 - 2\cdot\left(\dfrac{1}{3}\right)^2 = 1 - \dfrac{2}{9} = \dfrac{7}{9}$.`
        })}

        ${buildTfCard({
          id: 'tf-1-3',
          tag: 'You Do 2 · Đúng/Sai 4 ý',
          intro: String.raw`Áp dụng khẩu quyết <em>"Cos đối – Sin bù – Phụ chéo – Khác $\pi$ tan, cot"</em>, xét 4 đẳng thức sau (khi có nghĩa):`,
          items: [
            {
              letter: 'a',
              statement: String.raw`$\cos(-\alpha) = \cos\alpha$.`,
              answer: true,
              explain: String.raw`Đúng theo <strong>Cos đối</strong>: góc đối nhau thì $\cos$ bằng nhau.`
            },
            {
              letter: 'b',
              statement: String.raw`$\sin(\pi - \alpha) = -\sin\alpha$.`,
              answer: false,
              explain: String.raw`Sai! Theo <strong>Sin bù</strong>, $\sin(\pi - \alpha) = +\sin\alpha$ (giữ nguyên dấu $+$).`
            },
            {
              letter: 'c',
              statement: String.raw`$\sin\!\left(\dfrac{\pi}{2} - \alpha\right) = \cos\alpha$.`,
              answer: true,
              explain: String.raw`Đúng theo <strong>Phụ chéo</strong>: $\sin$ và $\cos$ đổi chéo cho nhau.`
            },
            {
              letter: 'd',
              statement: String.raw`$\tan(\pi + \alpha) = -\tan\alpha$.`,
              answer: false,
              explain: String.raw`Sai! Theo <strong>Khác $\pi$ tan, cot</strong>, $\tan(\pi + \alpha) = +\tan\alpha$.`
            }
          ]
        })}
      `
    },

    /* ===================== SLIDE 9 (THEORY · BÀI 1.4) ===================== */
    {
      id: 9,
      kind: 'theory',
      group: 'Chặng 1 · Lượng giác',
      badge: 'I Do · Học 1 ý',
      shortChapter: '1.4 Chu kì & PT lượng giác',
      tocTitle: 'Bài 1.4: Chu kì sóng & Giải PT sin x, cos x',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Bài 1.4 · I Do</div>
          <h2 class="slide-title">Chu kì $T = \dfrac{2\pi}{|a|}$ & 2 khuôn giải PT cơ bản</h2>
        </div>

        <div class="anim-lab" data-anim="wave-lab"></div>

        <div class="formula-card compact">
          <div class="formula-label">Chu kì & Nghiệm phương trình cơ bản ($k \in \mathbb{Z}$)</div>
          $$y = \sin(ax+b) \text{ hay } \cos(ax+b) \implies T = \frac{2\pi}{|a|}$$
          $$\sin u = \sin\alpha \iff \left[\begin{aligned}u &= \alpha + k2\pi \\ u &= \pi - \alpha + k2\pi\end{aligned}\right.$$
          $$\cos u = \cos\alpha \iff u = \pm\alpha + k2\pi$$
        </div>

        <div class="trap-box danger">
          <div class="callout-head">🚫 Bẫy mất sạch điểm tự luận</div>
          <strong>1)</strong> Kiểm tra $|m| \le 1$ trước: nếu $\sin x = 2$ thì <strong>vô nghiệm</strong> ngay!<br>
          <strong>2)</strong> Tuyệt đối KHÔNG viết lẫn độ & radian (viết $30^\circ + k2\pi$ là sai hoàn toàn ❌).
        </div>
      `
    },

    /* ===================== SLIDE 10 (PRACTICE · BÀI 1.4) ===================== */
    {
      id: 10,
      kind: 'practice',
      group: 'Chặng 1 · Lượng giác',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 1.4',
      tocTitle: 'Thực hành 1.4: Tìm chu kì & Giải PT lượng giác',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 1 · Thực hành 1.4</div>
          <h2 class="slide-title">Làm ngay: Chu kì hàm số & Đếm nghiệm PT</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-1-4',
          question: String.raw`Điền mảnh công thức chu kì $T$ của hàm số $y = \sin(ax + b)$ ($a \ne 0$): $$T = \frac{\boxed{?}}{|a|}$$`,
          options: [
            String.raw`$\pi$`,
            String.raw`$\dfrac{\pi}{2}$`,
            String.raw`$4\pi$`,
            String.raw`$2\pi$`
          ],
          correctIndex: 3,
          explain: String.raw`Sóng $\sin$ và $\cos$ lặp lại sau mỗi 1 vòng tròn $2\pi$, nên chu kì hàm hợp là $T = \dfrac{2\pi}{|a|}$.`
        })}

        ${buildExampleBox(
          'wedo-1-4',
          'We Do · Làm chung 3 bước',
          String.raw`Giải phương trình $\sin\!\left(2x - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.`,
          [
            {
              title: String.raw`Đưa vế phải $\dfrac{1}{2}$ về dạng $\sin\alpha$`,
              math: String.raw`$$\sin\!\left(2x - \frac{\pi}{6}\right) = \sin\frac{\pi}{6}$$`,
              why: String.raw`Vì $\sin 30^\circ = \sin\frac{\pi}{6} = \frac{1}{2}$ (giữ thống nhất đơn vị radian).`
            },
            {
              title: String.raw`Tách 2 họ nghiệm của $\sin u = \sin\alpha$`,
              math: String.raw`$$\left[\begin{aligned}2x - \frac{\pi}{6} &= \frac{\pi}{6} + k2\pi \\ 2x - \frac{\pi}{6} &= \pi - \frac{\pi}{6} + k2\pi\end{aligned}\right. \quad (k\in\mathbb{Z})$$`,
              why: String.raw`Phương trình $\sin$ luôn có 2 họ: giữ nguyên $\alpha$ và lấy bù $\pi - \alpha$.`
            },
            {
              title: String.raw`Chuyển vế và chia 2 (chia cả đuôi $k2\pi$!)`,
              math: String.raw`$$\left[\begin{aligned}x &= \frac{\pi}{6} + k\pi \\ x &= \frac{\pi}{2} + k\pi\end{aligned}\right. \quad (k\in\mathbb{Z})$$`,
              why: String.raw`Nhớ chia $2$ cho cả $k2\pi$ thành $k\pi$ — đây là chỗ học sinh hay quên nhất!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-1-4a',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Chu kì tuần hoàn $T$ của hàm số $y = \sin\!\left(3x - \dfrac{\pi}{4}\right)$ là:`,
          options: [
            String.raw`$T = \dfrac{2\pi}{3}$`,
            String.raw`$T = \dfrac{\pi}{3}$`,
            String.raw`$T = 6\pi$`,
            String.raw`$T = 2\pi$`
          ],
          correctIndex: 0,
          explain: String.raw`Hệ số đứng trước $x$ là $a = 3$, nên chu kì là $T = \dfrac{2\pi}{|3|} = \dfrac{2\pi}{3}$ (số $-\frac{\pi}{4}$ không làm đổi chu kì!).`
        })}

        ${buildMcqCard({
          id: 'q-1-4b',
          tag: 'You Do 2 · Trắc nghiệm',
          question: String.raw`Phương trình $\cos x = -\dfrac{1}{2}$ có bao nhiêu nghiệm trên đoạn $[0; 2\pi]$?`,
          options: [
            String.raw`$1$ nghiệm`,
            String.raw`$2$ nghiệm`,
            String.raw`$3$ nghiệm`,
            String.raw`$4$ nghiệm`
          ],
          correctIndex: 1,
          explain: String.raw`Trên 1 vòng tròn $[0; 2\pi]$, đường thẳng đứng $\cos x = -\dfrac{1}{2}$ cắt đường tròn tại đúng <strong>$2$ điểm</strong>: $x = \dfrac{2\pi}{3}$ và $x = \dfrac{4\pi}{3}$.`
        })}
      `
    },

    /* ===================== CHẶNG 2 · DÃY SỐ, CSC & CSN (SLIDE 11–16) ===================== */

    /* ===================== SLIDE 11 (THEORY · BÀI 2.1) ===================== */
    {
      id: 11,
      kind: 'theory',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'I Do · Học 1 ý',
      shortChapter: '2.1 Dãy tăng, giảm & Bị chặn',
      tocTitle: 'Bài 2.1: Dãy đang leo dốc hay xuống dốc?',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Bài 2.1 · I Do</div>
          <h2 class="slide-title">Lấy số sau trừ số trước: dương là tăng, âm là giảm!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">⛰️ Trực giác leo dốc</div>
          Dãy số là một hàng số xếp theo thứ tự $u_1, u_2, u_3,\dots$ Muốn biết hàng số đang <strong>leo dốc</strong> hay <strong>xuống dốc</strong>, chỉ cần so số bước sau ($u_{n+1}$) với số bước trước ($u_n$)!
        </div>

        <div class="formula-card">
          <div class="formula-label">Phép thử tăng / giảm & Khung bị chặn ($\forall n \ge 1$)</div>
          $$u_{n+1} - u_n > 0 \implies \text{Dãy tăng}$$
          $$u_{n+1} - u_n < 0 \implies \text{Dãy giảm}$$
          $$m \le u_n \le M \implies \text{Dãy bị chặn}$$
          <div class="formula-note"><strong>Bị chặn</strong> nghĩa là mọi số hạng đều bị "nhốt gọn" giữa sàn $m$ và trần $M$.</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin lỗi sai</div>
          Chỉ thử thấy $u_1 < u_2$ chưa đủ kết luận dãy tăng (VD: $u_n = (-1)^n$ lúc lên lúc xuống!). Phải kiểm tra hiệu $u_{n+1} - u_n$ đúng với <strong>mọi $n \ge 1$</strong>.
        </div>
      `
    },

    /* ===================== SLIDE 12 (PRACTICE · BÀI 2.1) ===================== */
    {
      id: 12,
      kind: 'practice',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 2.1',
      tocTitle: 'Thực hành 2.1: Xét dãy giảm & Bị chặn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Thực hành 2.1</div>
          <h2 class="slide-title">Làm ngay: Xét dãy tăng/giảm & Bị chặn</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-2-1',
          question: String.raw`Điền dấu đúng để $(u_n)$ là <strong>dãy số tăng</strong> với mọi $n \ge 1$: $$u_{n+1} - u_n \ \boxed{?}\ 0$$`,
          options: [
            String.raw`$>$ (lớn hơn $0$)`,
            String.raw`$<$ (nhỏ hơn $0$)`,
            String.raw`$=$ (bằng $0$)`,
            String.raw`$\le$ (nhỏ hơn hoặc bằng $0$)`
          ],
          correctIndex: 0,
          explain: String.raw`Số hạng sau lớn hơn số hạng trước ($u_{n+1} > u_n \iff u_{n+1} - u_n > 0$) thì dãy đang leo dốc (tăng)!`
        })}

        ${buildExampleBox(
          'wedo-2-1',
          'We Do · Làm chung',
          String.raw`Xét tính tăng, giảm của dãy số $u_n = \dfrac{2n + 1}{n + 1}$ ($n \ge 1$).`,
          [
            {
              title: 'Tách phần nguyên để nhìn trực giác ngay',
              math: String.raw`$$u_n = \frac{2(n+1) - 1}{n+1} = 2 - \frac{1}{n+1}$$`,
              why: String.raw`Tách ra ta thấy ngay $n$ càng lớn thì $\frac{1}{n+1}$ càng nhỏ, trừ đi càng ít nên $u_n$ phải tăng!`
            },
            {
              title: 'Kiểm chứng bằng hiệu $u_{n+1} - u_n$',
              math: String.raw`$$u_{n+1} - u_n = \frac{1}{n+1} - \frac{1}{n+2} = \frac{1}{(n+1)(n+2)} > 0$$`,
              why: String.raw`Hiệu luôn dương với mọi $n \ge 1 \Rightarrow$ kết luận chắc chắn dãy số <strong>tăng</strong>.`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-2-1a',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Trong các dãy số cho bởi công thức tổng quát sau, dãy nào là <strong>dãy số giảm</strong>?`,
          options: [
            String.raw`$u_n = 2n + 1$`,
            String.raw`$u_n = n^2 + 3$`,
            String.raw`$u_n = \dfrac{1}{n + 1}$`,
            String.raw`$u_n = (-1)^n$`
          ],
          correctIndex: 2,
          explain: String.raw`Với $u_n = \dfrac{1}{n+1}$, mẫu càng lớn thì phân số càng nhỏ: $\dfrac{1}{2} > \dfrac{1}{3} > \dfrac{1}{4} > \dots$ và $u_{n+1} - u_n = \dfrac{-1}{(n+1)(n+2)} < 0$ nên đây là dãy giảm.`
        })}

        ${buildMcqCard({
          id: 'q-2-1b',
          tag: 'You Do 2 · Trắc nghiệm',
          question: String.raw`Xét tính bị chặn của dãy số $u_n = \dfrac{n}{n + 1}$ với mọi $n \ge 1$:`,
          options: [
            String.raw`Chỉ bị chặn dưới, không bị chặn trên`,
            String.raw`Chỉ bị chặn trên, không bị chặn dưới`,
            String.raw`Không bị chặn trên và không bị chặn dưới`,
            String.raw`Bị chặn (vì $0 < u_n < 1$ với mọi $n \ge 1$)`
          ],
          correctIndex: 3,
          explain: String.raw`Vì $n \ge 1$ nên $u_n = \dfrac{n}{n+1} > 0$ (bị chặn dưới bởi $0$) và tử $n < n+1$ nên $u_n < 1$ (bị chặn trên bởi $1$). Có cả sàn và trần nên dãy <strong>bị chặn</strong>.`
        })}
      `
    },

    /* ===================== SLIDE 13 (THEORY · BÀI 2.2) ===================== */
    {
      id: 13,
      kind: 'theory',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'I Do · Học 1 ý',
      shortChapter: '2.2 Cấp số cộng (CSC)',
      tocTitle: 'Bài 2.2: Cấp số cộng — Bậc cầu thang +d',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Bài 2.2 · I Do</div>
          <h2 class="slide-title">Cấp số cộng: Mỗi bước cộng thêm đúng một số $d$!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🪜 Trực giác bậc cầu thang</div>
          Ví dụ $2,\ 5,\ 8,\ 11,\dots$ mỗi bậc cộng đều $+3$. Muốn lên bậc thứ $n$, xuất phát từ bậc $1$ bạn chỉ cần bước thêm <strong>$(n - 1)$ lần</strong> công sai $d$!
        </div>

        <div class="formula-card">
          <div class="formula-label">Đúng 2 công thức vàng của Cấp số cộng</div>
          $$u_n = u_1 + (n - 1)d$$
          $$S_n = \frac{n\,[2u_1 + (n - 1)d]}{2} = \frac{n(u_1 + u_n)}{2}$$
          <div class="formula-note">Tính chất 3 số liên tiếp: $u_{k-1} + u_{k+1} = 2u_k$ (số ở giữa là trung bình cộng hai số hai bên).</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin lỗi sai kinh điển</div>
          Đừng nhầm $(n-1)d$ thành $nd$! Số hạng thứ $10$ là $u_{10} = u_1 + \mathbf{9}d$ (không phải $+10d$). Và $u_n$ là <strong>1 số hạng</strong>, còn $S_n$ là <strong>tổng $n$ số hạng đầu</strong>!
        </div>
      `
    },

    /* ===================== SLIDE 14 (PRACTICE · BÀI 2.2) ===================== */
    {
      id: 14,
      kind: 'practice',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 2.2',
      tocTitle: 'Thực hành 2.2: Tính tổng CSC & Bài toán rạp hát',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Thực hành 2.2</div>
          <h2 class="slide-title">Làm ngay: Tìm $u_1, d$ & Tính tổng Cấp số cộng</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-2-2',
          question: String.raw`Điền mảnh công thức số hạng tổng quát của Cấp số cộng (công sai $d$): $$u_n = u_1 + \boxed{?}$$`,
          options: [
            String.raw`$nd$`,
            String.raw`$(n - 1)d$`,
            String.raw`$(n + 1)d$`,
            String.raw`$d^{n-1}$`
          ],
          correctIndex: 1,
          explain: String.raw`Từ bậc 1 lên bậc $n$ chỉ bước thêm đúng $(n-1)$ bậc cầu thang: $u_n = u_1 + (n-1)d$!`
        })}

        ${buildExampleBox(
          'wedo-2-2',
          'We Do · Làm chung',
          String.raw`Một cấp số cộng có $u_2 = 5$ và $u_5 = 14$. Tìm công sai $d$ và số hạng đầu $u_1$.`,
          [
            {
              title: 'Lấy $u_5 - u_2$ để tìm nhanh $d$',
              math: String.raw`$$u_5 - u_2 = (5 - 2)d = 3d = 14 - 5 = 9 \implies d = 3$$`,
              why: String.raw`Từ bậc 2 lên bậc 5 đi qua đúng $3$ bước nhảy $d$ — cực nhanh khỏi lập hệ!`
            },
            {
              title: 'Lùi 1 bước từ $u_2$ về $u_1$',
              math: String.raw`$$u_1 = u_2 - d = 5 - 3 = 2$$`,
              why: String.raw`Kiểm tra nhẩm: $2,\ 5,\ 8,\ 11,\ 14$ — khớp $u_2=5, u_5=14$!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-2-2',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 3$. Tổng $20$ số hạng đầu $S_{20}$ bằng:`,
          options: [
            String.raw`$610$`,
            String.raw`$590$`,
            String.raw`$620$`,
            String.raw`$640$`
          ],
          correctIndex: 0,
          explain: String.raw`Thay $n = 20,\ u_1 = 2,\ d = 3$ vào công thức: $$S_{20} = \frac{20\,[2\cdot 2 + 19\cdot 3]}{2} = 10\cdot(4 + 57) = 610$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-2-2',
          tag: 'You Do 2 · Điền số thực tế',
          question: String.raw`Một rạp hát có $12$ hàng ghế. Hàng đầu tiên có $18$ ghế, mỗi hàng sau nhiều hơn hàng liền trước $3$ ghế. Hỏi rạp có tổng cộng bao nhiêu ghế?`,
          answer: '414',
          displayAnswer: '414',
          placeholder: 'Nhập tổng số ghế',
          hint: 'Đây là CSC có u₁ = 18, d = 3, n = 12. Tính S₁₂.',
          explain: String.raw`Số ghế mỗi hàng lập thành CSC với $u_1 = 18,\ d = 3,\ n = 12$.<br>$$S_{12} = \frac{12\,[2\cdot 18 + 11\cdot 3]}{2} = 6\cdot(36 + 33) = 414\text{ ghế}$$`
        })}

        <a href="exams.html?ch=2" class="formula-drill-pill">📝 Làm bộ 3 Đề Kiểm Tra 10 điểm Cấp số cộng →</a>
      `
    },

    /* ===================== SLIDE 15 (THEORY · BÀI 2.3) ===================== */
    {
      id: 15,
      kind: 'theory',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'I Do · Học 1 ý',
      shortChapter: '2.3 Cấp số nhân & Tổng vô hạn',
      tocTitle: 'Bài 2.3: Cấp số nhân ×q & Tổng lùi vô hạn',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Bài 2.3 · I Do</div>
          <h2 class="slide-title">Cấp số nhân: Nhân lặp $\times q$ — nhỏ dần thì cộng vô hạn vẫn ra số đẹp!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🚀 Trực giác đời thường</div>
          Video viral <strong>nhân đôi</strong> lượt xem mỗi giờ ($\times 2$) hay gửi ngân hàng <strong>lãi kép</strong> $T_n = A(1+r)^n$ đều là Cấp số nhân. Còn khi quả bóng nảy <strong>nhỏ dần</strong> ($|q| < 1$), tổng quãng đường vô hạn lần nảy hội tụ về một số hữu hạn!
        </div>

        <div class="anim-lab" data-anim="bounce-lab"></div>

        <div class="formula-card">
          <div class="formula-label">3 công thức cốt lõi của Cấp số nhân</div>
          $$u_n = u_1 \cdot q^{n-1} \qquad\Big|\qquad S_n = u_1 \cdot \frac{1 - q^n}{1 - q}\ (q\ne 1)$$
          $$S = \frac{u_1}{1 - q} \quad \text{(Tổng lùi vô hạn khi } |q| < 1\text{)}$$
          <div class="formula-note">Tính chất 3 số liên tiếp: $u_{k-1}\cdot u_{k+1} = u_k^2$.</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin 2 bẫy lớn</div>
          <strong>1)</strong> Công thức $S = \dfrac{u_1}{1-q}$ <strong>CHỈ dùng khi $|q| < 1$</strong>.<br>
          <strong>2)</strong> Bài toán bóng nảy: sau lần rơi đầu, mỗi nhịp bóng đều <strong>nảy lên rồi lại rơi xuống</strong> ($\times 2$)!
        </div>

        <a href="formulas.html?ch=2" class="formula-drill-pill">⚡ Luyện nhớ nhanh công thức Chặng 2 (6 thẻ) →</a>
      `
    },

    /* ===================== SLIDE 16 (PRACTICE · BÀI 2.3) ===================== */
    {
      id: 16,
      kind: 'practice',
      group: 'Chặng 2 · Dãy số, CSC & CSN',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 2.3',
      tocTitle: 'Thực hành 2.3: Tổng lùi vô hạn & Bóng nảy',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 2 · Thực hành 2.3</div>
          <h2 class="slide-title">Làm ngay: Tổng CSN lùi vô hạn & Bài toán bóng nảy</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-2-3',
          question: String.raw`Điền mẫu số cho tổng Cấp số nhân lùi vô hạn ($|q| < 1$): $$S = \frac{u_1}{\boxed{?}}$$`,
          options: [
            String.raw`$1 + q$`,
            String.raw`$q - 1$`,
            String.raw`$1 - q$`,
            String.raw`$1 - q^2$`
          ],
          correctIndex: 2,
          explain: String.raw`Công thức vàng của CSN lùi vô hạn ($|q|<1$): $S = \dfrac{u_1}{1 - q}$.`
        })}

        ${buildExampleBox(
          'wedo-2-3',
          'We Do · Làm chung',
          String.raw`Viết số thập phân vô hạn tuần hoàn $0,(36)$ dưới dạng phân số tối giản.`,
          [
            {
              title: 'Tách thành tổng CSN lùi vô hạn',
              math: String.raw`$$0,(36) = \frac{36}{100} + \frac{36}{100^2} + \frac{36}{100^3} + \dots$$`,
              why: String.raw`Mỗi cụm "36" lùi sang phải 2 chữ số, tức là nhân thêm công bội $q = \dfrac{1}{100}$ ($|q| < 1$).`
            },
            {
              title: String.raw`Áp dụng $S = \dfrac{u_1}{1 - q}$ và rút gọn`,
              math: String.raw`$$S = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}$$`,
              why: String.raw`Chia tử và mẫu cho $9$ là ra ngay phân số tối giản $\dfrac{4}{11}$!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-2-3',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Tổng của cấp số nhân lùi vô hạn $S = 1 + \dfrac{1}{3} + \dfrac{1}{9} + \dfrac{1}{27} + \dots$ bằng:`,
          options: [
            String.raw`$\dfrac{4}{3}$`,
            String.raw`$\dfrac{3}{2}$`,
            String.raw`$2$`,
            String.raw`$\dfrac{2}{3}$`
          ],
          correctIndex: 1,
          explain: String.raw`Ta có $u_1 = 1$ và công bội $q = \dfrac{1}{3}$ (thỏa $|q| < 1$). Vậy $S = \dfrac{u_1}{1 - q} = \dfrac{1}{1 - 1/3} = \dfrac{3}{2}$.`
        })}

        ${buildShortAnswerCard({
          id: 'sa-2-3',
          tag: 'You Do 2 · Điền số thực tế',
          question: String.raw`Thả một quả bóng từ độ cao $12\text{ m}$. Mỗi lần chạm đất, bóng nảy lên độ cao bằng $\dfrac{1}{2}$ độ cao trước đó. Tính tổng quãng đường bóng đi được đến khi dừng hẳn (mét).`,
          answer: '36',
          displayAnswer: '36',
          placeholder: 'Nhập tổng quãng đường (m)',
          hint: 'Rơi đầu 12 m + 2 lần tổng các đoạn nảy (6 + 3 + 1,5 + ...).',
          explain: String.raw`Lần rơi đầu: $12\text{ m}$. Các lần sau bóng vừa nảy lên vừa rơi xuống: $2\cdot(6 + 3 + 1{,}5 + \dots) = 2\cdot\dfrac{6}{1 - 1/2} = 24\text{ m}$.<br>Tổng quãng đường $= 12 + 24 = 36\text{ m}$.`
        })}
      `
    },

    /* ===================== CHẶNG 3 · THỐNG KÊ GHÉP NHÓM (SLIDE 17–22) ===================== */

    /* ===================== SLIDE 17 (THEORY · BÀI 3.1) ===================== */
    {
      id: 17,
      kind: 'theory',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'I Do · Học 1 ý',
      shortChapter: '3.1 Trung bình & Hiệu chỉnh nhóm',
      tocTitle: 'Bài 3.1: Số trung bình x̄ & Bẫy nhóm rời rạc',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Bài 3.1 · I Do</div>
          <h2 class="slide-title">Lấy "điểm giữa" đại diện cho cả nhóm rồi nhân tần số!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🎯 Trực giác bảng ghép nhóm</div>
          Khi chỉ biết <em>"có 15 bạn học từ 60 đến 70 phút"</em> mà không biết rõ từng bạn, ta lấy ngay <strong>điểm giữa $x_i = 65$</strong> làm giá trị đại diện cho cả nhóm!
        </div>

        <div class="formula-card">
          <div class="formula-label">Giá trị đại diện & Số trung bình cộng</div>
          $$x_i = \frac{u_i + u_{i+1}}{2}$$
          $$\bar{x} = \frac{n_1 x_1 + n_2 x_2 + \dots + n_k x_k}{n}$$
          <div class="formula-note">Với $n = n_1 + n_2 + \dots + n_k$ là tổng cỡ mẫu (tổng số học sinh / phần tử).</div>
        </div>

        <div class="trap-box danger">
          <div class="callout-head">🚫 Bẫy nhóm rời rạc (hay mất điểm nhất!)</div>
          Nếu đề cho nhóm có khe hở như $[10; 19],\ [20; 29]$, <strong>BẮT BUỘC hiệu chỉnh</strong> bằng cách trừ $0{,}5$ đầu trái và cộng $0{,}5$ đầu phải:<br>
          $[10; 19] \to [9{,}5;\ 19{,}5)$ ⇒ độ dài nhóm là $h = 19{,}5 - 9{,}5 = \mathbf{10}$ (KHÔNG phải $9$!).
        </div>
      `
    },

    /* ===================== SLIDE 18 (PRACTICE · BÀI 3.1) ===================== */
    {
      id: 18,
      kind: 'practice',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 3.1',
      tocTitle: 'Thực hành 3.1: Tính x̄ & Hiệu chỉnh nhóm',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Thực hành 3.1</div>
          <h2 class="slide-title">Làm ngay: Tính $\bar{x}$ của 40 HS & Độ dài nhóm hiệu chỉnh</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-3-1',
          question: String.raw`Điền tử số cho công thức giá trị đại diện $x_i$ của nhóm $[u_i; u_{i+1})$: $$x_i = \frac{\boxed{?}}{2}$$`,
          options: [
            String.raw`$u_{i+1} - u_i$`,
            String.raw`$u_i \cdot u_{i+1}$`,
            String.raw`$n_i + u_i$`,
            String.raw`$u_i + u_{i+1}$`
          ],
          correctIndex: 3,
          explain: String.raw`Điểm giữa của nhóm là trung bình cộng hai đầu mút: $x_i = \dfrac{u_i + u_{i+1}}{2}$.`
        })}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Thời gian (phút)</th>
                <th class="center">$[40;50)$</th>
                <th class="center">$[50;60)$</th>
                <th class="center">$[60;70)$</th>
                <th class="center">$[70;80)$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Điểm giữa $x_i$</strong></td>
                <td class="center">$45$</td>
                <td class="center">$55$</td>
                <td class="center">$65$</td>
                <td class="center">$75$</td>
              </tr>
              <tr>
                <td><strong>Số HS ($n_i$)</strong></td>
                <td class="center">$6$</td>
                <td class="center">$12$</td>
                <td class="center">$15$</td>
                <td class="center">$7$</td>
              </tr>
            </tbody>
          </table>
        </div>

        ${buildMcqCard({
          id: 'q-3-1',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Từ bảng thời gian tự học của $40$ học sinh trên, số trung bình cộng $\bar{x}$ (phút) bằng:`,
          options: [
            String.raw`$58{,}75$`,
            String.raw`$59{,}50$`,
            String.raw`$60{,}75$`,
            String.raw`$61{,}25$`
          ],
          correctIndex: 2,
          explain: String.raw`Tổng tích $n_i x_i = 6\cdot 45 + 12\cdot 55 + 15\cdot 65 + 7\cdot 75 = 270 + 660 + 975 + 525 = 2430$.<br>Chia cho $n = 40$: $\bar{x} = \dfrac{2430}{40} = 60{,}75$ phút.`
        })}

        ${buildShortAnswerCard({
          id: 'sa-3-1',
          tag: 'You Do 2 · Điền số',
          question: String.raw`Cho mẫu số liệu ghép nhóm rời rạc gồm các nhóm $[10; 19],\ [20; 29],\ [30; 39]$. Sau khi hiệu chỉnh thành các nửa khoảng liên tiếp, độ dài $h$ của mỗi nhóm bằng bao nhiêu?`,
          answer: '10',
          displayAnswer: '10',
          placeholder: 'Nhập độ dài nhóm h',
          hint: 'Hiệu chỉnh [10; 19] thành [9,5; 19,5) rồi lấy đầu phải trừ đầu trái.',
          explain: String.raw`Sau khi hiệu chỉnh: $[10; 19] \to [9{,}5;\ 19{,}5)$.<br>Độ dài mỗi nhóm là $h = 19{,}5 - 9{,}5 = 10$ (cẩn thận kẻo lấy nhầm $19 - 10 = 9$!).`
        })}
      `
    },

    /* ===================== SLIDE 19 (THEORY · BÀI 3.2) ===================== */
    {
      id: 19,
      kind: 'theory',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'I Do · Học 1 ý',
      shortChapter: '3.2 Mốt (Mo)',
      tocTitle: 'Bài 3.2: Mốt Mo — Cột nào đông nhất, Mốt ở cột đó!',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Bài 3.2 · I Do</div>
          <h2 class="slide-title">Cột nào cao nhất thì Mốt ($M_o$) nằm ngay trong cột đó!</h2>
        </div>

        <div class="anim-lab" data-anim="mode-lab"></div>

        <div class="formula-card">
          <div class="formula-label">1 công thức siêu gọn cho Mốt $M_o$</div>
          $$M_o = u_m + \frac{\Delta_1}{\Delta_1 + \Delta_2}\cdot h$$
          <div class="formula-note">
            Trong đó $[u_m; u_{m+1})$ là <strong>nhóm có tần số lớn nhất $n_m$</strong>, độ dài $h = u_{m+1} - u_m$,<br>
            $\Delta_1 = n_m - n_{m-1}$ (hơn cột trái) và $\Delta_2 = n_m - n_{m+1}$ (hơn cột phải).
          </div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin kiểm tra đáp số 2 giây</div>
          Tính xong luôn liếc lại: <strong>$M_o$ BẮT BUỘC nằm trong $[u_m; u_{m+1})$</strong>! Nếu cột cao nhất đứng đầu tiên thì lấy $n_0 = 0$; đứng cuối cùng thì lấy $n_{k+1} = 0$.
        </div>
      `
    },

    /* ===================== SLIDE 20 (PRACTICE · BÀI 3.2) ===================== */
    {
      id: 20,
      kind: 'practice',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 3.2',
      tocTitle: 'Thực hành 3.2: Tính Mốt Mo của 40 học sinh',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Thực hành 3.2</div>
          <h2 class="slide-title">Làm ngay: Tìm cột cao nhất & Tính Mốt $M_o$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-3-2',
          question: String.raw`Điền mẫu số cho công thức Mốt ($\Delta_1 = n_m - n_{m-1},\ \Delta_2 = n_m - n_{m+1}$): $$M_o = u_m + \frac{\Delta_1}{\boxed{?}}\cdot h$$`,
          options: [
            String.raw`$\Delta_1 + \Delta_2$`,
            String.raw`$\Delta_1 - \Delta_2$`,
            String.raw`$n_m + n_{m-1}$`,
            String.raw`$\Delta_1 \cdot \Delta_2$`
          ],
          correctIndex: 0,
          explain: String.raw`Mẫu số là tổng hai độ chênh lệch $\Delta_1 + \Delta_2$ để phân số luôn nằm trong $[0; 1]$!`
        })}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Điểm kiểm tra</th>
                <th class="center">$[2;4)$</th>
                <th class="center">$[4;6)$</th>
                <th class="center">$[6;8)$</th>
                <th class="center">$[8;10)$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Số HS ($n = 40$)</strong></td>
                <td class="center">$2$</td>
                <td class="center">$12$</td>
                <td class="center"><strong>$16$</strong></td>
                <td class="center">$10$</td>
              </tr>
            </tbody>
          </table>
        </div>

        ${buildExampleBox(
          'wedo-3-2',
          'We Do · Gợi mở 2 bước đầu',
          String.raw`Xác định nhóm chứa Mốt và hai hiệu $\Delta_1, \Delta_2$ từ bảng điểm 40 HS trên:`,
          [
            {
              title: 'Chọn cột cao nhất',
              math: String.raw`Tần số lớn nhất là $n_m = 16$ tại nhóm $[6; 8) \Rightarrow u_m = 6,\ h = 8 - 6 = 2$.`,
              why: String.raw`Mốt luôn nằm ở nhóm có đông học sinh nhất ($16$ bạn).`
            },
            {
              title: 'Tính độ chênh lệch với hai cột kề',
              math: String.raw`$$\Delta_1 = 16 - 12 = 4 \qquad;\qquad \Delta_2 = 16 - 10 = 6$$`,
              why: String.raw`Cột trái là $12$, cột phải là $10$ — giờ bạn tự ráp vào công thức tính $M_o$ nhé!`
            }
          ]
        )}

        ${buildShortAnswerCard({
          id: 'sa-3-2',
          tag: 'You Do · Điền số Tính Mốt',
          question: String.raw`Từ bảng điểm $40$ học sinh ở trên, hãy tính <strong>Mốt $M_o$</strong> của mẫu số liệu (viết số thập phân).`,
          answer: '6.8',
          displayAnswer: '6,8',
          placeholder: 'Nhập Mₒ (VD: 6,8)',
          hint: 'Ráp uₘ = 6, Δ₁ = 4, Δ₂ = 6, h = 2 vào Mₒ = uₘ + [Δ₁ / (Δ₁ + Δ₂)] · h.',
          explain: String.raw`Áp dụng công thức Mốt: $$M_o = 6 + \frac{4}{4 + 6}\cdot 2 = 6 + 0{,}8 = 6{,}8$$ (Thử lại: $6{,}8 \in [6; 8)$ — hoàn toàn hợp lí!).`
        })}
      `
    },

    /* ===================== SLIDE 21 (THEORY · BÀI 3.3) ===================== */
    {
      id: 21,
      kind: 'theory',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'I Do · Học 1 ý',
      shortChapter: '3.3 Trung vị & Tứ phân vị',
      tocTitle: 'Bài 3.3: Trung vị Me & Tứ phân vị Q₁, Q₂, Q₃',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Bài 3.3 · I Do</div>
          <h2 class="slide-title">Chia hàng 40 người thành 4 khúc đều nhau — dùng chung 1 công thức!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">✂️ Trực giác 3 nhát cắt</div>
          Xếp $n$ người từ thấp tới cao rồi cắt làm 4 phần bằng nhau:<br>
          • <strong>$Q_1$</strong> ở mốc $\dfrac{n}{4}$ (25%) &nbsp;·&nbsp; <strong>$M_e = Q_2$</strong> ở mốc $\dfrac{n}{2}$ (50%) &nbsp;·&nbsp; <strong>$Q_3$</strong> ở mốc $\dfrac{3n}{4}$ (75%).
        </div>

        <div class="formula-card">
          <div class="formula-label">1 công thức vàng dùng chung cho $Q_1,\ M_e=Q_2,\ Q_3$</div>
          $$Q = u_p + \frac{k - C}{n_p}\cdot h$$
          <div class="formula-note">
            • $k$ lần lượt là $\dfrac{n}{4}$ (cho $Q_1$), $\dfrac{n}{2}$ (cho $M_e$), $\dfrac{3n}{4}$ (cho $Q_3$).<br>
            • $[u_p; u_{p+1})$ là <strong>nhóm đầu tiên</strong> có tần số tích lũy $\ge k$.<br>
            • $C$ = tổng tần số các nhóm <strong>đứng trước</strong> nhóm đó; $n_p$ = tần số nhóm đó.
          </div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin lỗi hay nhầm nhất</div>
          <strong>$C$ là tổng các nhóm TRƯỚC nhóm chứa $Q$</strong> (nên $k - C \ge 0$). Nếu bạn lấy nhầm tích lũy của chính nhóm đó thì tử số sẽ bị âm ngay!
        </div>

        <a href="formulas.html?ch=3" class="formula-drill-pill">⚡ Luyện nhớ nhanh công thức Chặng 3 (5 thẻ) →</a>
      `
    },

    /* ===================== SLIDE 22 (PRACTICE · BÀI 3.3) ===================== */
    {
      id: 22,
      kind: 'practice',
      group: 'Chặng 3 · Thống kê ghép nhóm',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 3.3',
      tocTitle: 'Thực hành 3.3: Tính Trung vị Me & Tứ phân vị Q₃',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 3 · Thực hành 3.3</div>
          <h2 class="slide-title">Làm ngay: Tính Trung vị $M_e$ & Tứ phân vị $Q_3$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-3-3',
          question: String.raw`Trong công thức chung $Q_r = u_m + \dfrac{\frac{rn}{4} - \boxed{?}}{n_m}\cdot h$, ô trống là đại lượng nào?`,
          options: [
            String.raw`$n_m$ (tần số chính nhóm đó)`,
            String.raw`$C$ (tổng tần số các nhóm trước)`,
            String.raw`$n$ (tổng số phần tử cả mẫu)`,
            String.raw`$h$ (độ dài của nhóm đó)`
          ],
          correctIndex: 1,
          explain: String.raw`Chữ $C$ là tổng tần số các nhóm đứng TRƯỚC nhóm chứa $Q_r$ — nhớ để tử số luôn không âm!`
        })}

        ${buildExampleBox(
          'wedo-3-3',
          'We Do · Làm chung tính Mₑ',
          String.raw`Lớp 11A ($40$ HS) có điểm: $[4;6)$: $9$ HS; $[6;8)$: $16$ HS; $[8;10)$: $15$ HS. Tính trung vị $M_e$.`,
          [
            {
              title: String.raw`Tìm mốc $k = \dfrac{n}{2}$ và cộng dồn tần số`,
              math: String.raw`$k = \dfrac{40}{2} = 20$. Cộng dồn: $9 \to 9 + 16 = 25 \ge 20 \Rightarrow$ nhóm $[6; 8)$.`,
              why: String.raw`Nhóm $[6; 8)$ là nhóm đầu tiên vượt qua vị trí thứ $20$, nên $u_p = 6,\ C = 9,\ n_p = 16,\ h = 2$.`
            },
            {
              title: 'Thay vào công thức chung',
              math: String.raw`$$M_e = 6 + \frac{20 - 9}{16}\cdot 2 = 6 + \frac{11}{8} = 7{,}375$$`,
              why: String.raw`Kiểm tra: $7{,}375 \in [6; 8)$ — chính xác!`
            }
          ]
        )}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Điểm lớp 11B ($n=40$)</th>
                <th class="center">$[2;4)$</th>
                <th class="center">$[4;6)$</th>
                <th class="center">$[6;8)$</th>
                <th class="center">$[8;10)$</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Số HS ($n_i$)</strong></td>
                <td class="center">$4$</td>
                <td class="center">$14$</td>
                <td class="center">$16$</td>
                <td class="center">$6$</td>
              </tr>
            </tbody>
          </table>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-3-3',
          tag: 'You Do · Điền số Tính Q₃',
          question: String.raw`Từ bảng điểm $40$ học sinh lớp 11B ở trên, hãy tính <strong>tứ phân vị thứ ba $Q_3$</strong>.`,
          answer: '7.5',
          displayAnswer: '7,5',
          placeholder: 'Nhập Q₃ (VD: 7,5)',
          hint: 'Mốc 3n/4 = 30. Cộng dồn: 4 → 18 → 34 ≥ 30 ⇒ nhóm [6; 8), C = 18.',
          explain: String.raw`Ta có $\dfrac{3n}{4} = 30$. Tích lũy: $4 \to 18 \to 34 \ge 30 \Rightarrow$ nhóm $[6; 8)$ có $u_p = 6,\ C = 18,\ n_p = 16,\ h = 2$.<br>$$Q_3 = 6 + \frac{30 - 18}{16}\cdot 2 = 6 + 1{,}5 = 7{,}5$$`
        })}
      `
    },

    /* ===================== CHẶNG 4 · QUAN HỆ SONG SONG TRONG KG (SLIDE 23–28) ===================== */

    /* ===================== SLIDE 23 (THEORY · BÀI 4.1) ===================== */
    {
      id: 23,
      kind: 'theory',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'I Do · Học 1 ý',
      shortChapter: '4.1 Giao tuyến & Giao điểm',
      tocTitle: 'Bài 4.1: Giao tuyến 2 mặt & Giao điểm d ∩ (P)',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Bài 4.1 · I Do</div>
          <h2 class="slide-title">2 trang vở mở ra gặp nhau ở gáy vở — đó chính là Giao tuyến!</h2>
        </div>

        ${SVG_PYRAMID_INTERSECTION}

        <div class="card">
          <div class="card-title"><span class="badge-num">2</span> Hai cách tìm giao tuyến $(P) \cap (Q)$</div>
          <ul class="clean-list">
            <li><strong>Cách 1 (Phổ biến nhất):</strong> Tìm <strong>2 điểm chung</strong> $S, O \Rightarrow$ giao tuyến là $SO$.</li>
            <li><strong>Cách 2 (Có song song):</strong> Tìm <strong>1 điểm chung</strong> $S$ và 2 đường $a\subset(P), b\subset(Q)$ với $a\parallel b \Rightarrow$ giao tuyến qua $S$ và song song $a, b$.</li>
          </ul>
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">3</span> 3 bước tìm giao điểm $M = d \cap (P)$</div>
          <p><strong>B1:</strong> Chọn mặt phụ $(Q) \supset d$ → <strong>B2:</strong> Tìm giao tuyến $\Delta = (Q) \cap (P)$ → <strong>B3:</strong> Lấy $M = d \cap \Delta$.</p>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin mắt ảo không gian</div>
          Hai đường thẳng chỉ cắt nhau khi chúng <strong>cùng nằm trong một mặt phẳng</strong>! Trên hình vẽ 2D thấy hai nét vắt chéo nhau chưa chắc đã cắt nhau đâu nhé!
        </div>
      `
    },

    /* ===================== SLIDE 24 (PRACTICE · BÀI 4.1) ===================== */
    {
      id: 24,
      kind: 'practice',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 4.1',
      tocTitle: 'Thực hành 4.1: Tìm giao tuyến & Đường chéo nhau',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Thực hành 4.1</div>
          <h2 class="slide-title">Làm ngay: Giao tuyến 2 mặt phẳng & Vị trí 2 đường</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-4-1',
          question: String.raw`Nếu $(P)\supset a$, $(Q)\supset b$ với $a \parallel b$ và $M \in (P)\cap(Q)$ thì giao tuyến đi qua $M$ và: $$\boxed{?}$$`,
          options: [
            String.raw`cắt cả hai đường $a$ và $b$`,
            String.raw`vuông góc với $a$ và $b$`,
            String.raw`song song với $a$ và $b$`,
            String.raw`chéo nhau với $a$ và $b$`
          ],
          correctIndex: 2,
          explain: String.raw`Cách 2 tìm giao tuyến: 1 điểm chung $M$ + 2 đường song song $a \parallel b \Rightarrow$ giao tuyến qua $M$ và song song $a, b$!`
        })}

        ${buildExampleBox(
          'wedo-4-1',
          'We Do · Làm chung',
          String.raw`Cho hình chóp $S.ABCD$ (đáy $ABCD$ là tứ giác lồi). Tìm giao tuyến của $(SAC)$ và $(SBD)$.`,
          [
            {
              title: 'Tìm điểm chung thứ nhất (nhìn tên 2 mặt!)',
              math: String.raw`Cả hai mặt đều có chữ $S \Rightarrow S$ là điểm chung thứ nhất.`,
              why: String.raw`Mẹo siêu nhanh: chữ cái trùng nhau trong tên 2 mặt phẳng luôn là điểm chung sẵn có.`
            },
            {
              title: 'Tìm điểm chung thứ hai ở mặt đáy $(ABCD)$',
              math: String.raw`Trong $(ABCD)$, gọi $O = AC \cap BD \Rightarrow O \in (SAC) \cap (SBD)$. Vậy $(SAC) \cap (SBD) = SO$.`,
              why: String.raw`Vì $AC$ và $BD$ cùng nằm trong mặt đáy $(ABCD)$ nên chúng cắt nhau hợp lệ!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-4-1',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang ($AB \parallel CD,\ AB > CD$). Giao tuyến của $(SAB)$ và $(SCD)$ là:`,
          options: [
            String.raw`Đường thẳng $SO$ với $O = AC \cap BD$`,
            String.raw`Đường thẳng $SI$ với $I = AD \cap BC$`,
            String.raw`Đường thẳng $SM$ với $M$ là trung điểm $CD$`,
            String.raw`Đường thẳng $Sx$ qua $S$ và song song $AB, CD$`
          ],
          correctIndex: 3,
          explain: String.raw`Hai mặt phẳng $(SAB)$ và $(SCD)$ có 1 điểm chung là $S$, lại lần lượt chứa hai đường thẳng song song $AB \parallel CD$ nên giao tuyến là đường thẳng $Sx$ đi qua $S$ và song song $AB, CD$.`
        })}

        ${buildTfCard({
          id: 'tf-4-1',
          tag: 'You Do 2 · Đúng/Sai 4 ý',
          intro: String.raw`Phân biệt đường thẳng <strong>song song</strong> và <strong>chéo nhau</strong> trong không gian:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Hai đường thẳng phân biệt không có điểm chung thì luôn song song với nhau.`,
              answer: false,
              explain: String.raw`Sai! Chúng còn có thể <strong>chéo nhau</strong> (không cùng nằm trong mặt phẳng nào).`
            },
            {
              letter: 'b',
              statement: String.raw`Hai đường thẳng đồng phẳng và không có điểm chung thì song song với nhau.`,
              answer: true,
              explain: String.raw`Đúng! Có đủ 2 điều kiện "đồng phẳng" + "không có điểm chung" thì chắc chắn song song.`
            },
            {
              letter: 'c',
              statement: String.raw`Trong hình chóp $S.ABCD$, hai đường thẳng $SA$ và $BC$ chéo nhau.`,
              answer: true,
              explain: String.raw`Đúng! $BC \subset (ABCD)$ còn $SA$ cắt $(ABCD)$ tại $A \notin BC$ nên $SA$ và $BC$ chéo nhau.`
            },
            {
              letter: 'd',
              statement: String.raw`Hai đường thẳng phân biệt cùng song song với đường thứ ba thì song song với nhau.`,
              answer: true,
              explain: String.raw`Đúng theo tính chất bắc cầu của quan hệ song song trong không gian.`
            }
          ]
        })}
      `
    },

    /* ===================== SLIDE 25 (THEORY · BÀI 4.2) ===================== */
    {
      id: 25,
      kind: 'theory',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'I Do · Học 1 ý',
      shortChapter: '4.2 Đường ∥ Mặt & Mặt ∥ Mặt',
      tocTitle: 'Bài 4.2: Quy tắc 3 dòng d ∥ (P) & (P) ∥ (Q)',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Bài 4.2 · I Do</div>
          <h2 class="slide-title">Đủ 3 dòng cho $d \parallel (P)$ & Cần 2 đường CẮT NHAU cho $(P) \parallel (Q)$</h2>
        </div>

        ${SVG_LINE_PARALLEL_PLANE}

        <div class="formula-card compact">
          <div class="formula-label">1) Chứng minh Đường $\parallel$ Mặt — Ghi ĐỦ 3 DÒNG</div>
          $$\left.\begin{aligned}d &\not\subset (P) \\ d &\parallel a \\ a &\subset (P)\end{aligned}\right\} \implies d \parallel (P)$$
        </div>

        <div class="formula-card compact">
          <div class="formula-label">2) Chứng minh Mặt $\parallel$ Mặt — Phải có 2 đường CẮT NHAU</div>
          $$\left.\begin{aligned}a,\ b &\subset (P),\quad a \cap b = I \\ a &\parallel (Q),\quad b \parallel (Q)\end{aligned}\right\} \implies (P) \parallel (Q)$$
        </div>

        <div class="trap-box danger">
          <div class="callout-head">🚫 2 lỗi trừ điểm đau nhất tự luận</div>
          <strong>1)</strong> Quên dòng $d \not\subset (P)$ bị trừ ngay $0{,}25$ điểm!<br>
          <strong>2)</strong> Nếu $a \parallel b$ (không cắt nhau) thì KHÔNG đủ chứng minh $(P) \parallel (Q)$ (tưởng tượng 2 trang sách gập quanh cùng gáy song song!).
        </div>

        <a href="formulas.html?ch=4" class="formula-drill-pill">⚡ Luyện nhớ nhanh công thức Chặng 4 (5 thẻ) →</a>
      `
    },

    /* ===================== SLIDE 26 (PRACTICE · BÀI 4.2) ===================== */
    {
      id: 26,
      kind: 'practice',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 4.2',
      tocTitle: 'Thực hành 4.2: Trị bẫy HHKG & Tự luận (OMN) ∥ (SBC)',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Thực hành 4.2</div>
          <h2 class="slide-title">Làm ngay: Đúng/Sai trị bẫy & Chứng minh $(OMN) \parallel (SBC)$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-4-2',
          question: String.raw`Để chứng minh $d \parallel (P)$ khi đã có $d \parallel a$ và $a \subset (P)$, dòng thứ 3 hay bị quên nhất là: $$\boxed{?}$$`,
          options: [
            String.raw`$d \cap a \ne \emptyset$`,
            String.raw`$a \not\subset (P)$`,
            String.raw`$d$ chéo $a$`,
            String.raw`$d \not\subset (P)$`
          ],
          correctIndex: 3,
          explain: String.raw`Phải ghi đủ 3 dòng: $d \not\subset (P)$, $d \parallel a$, $a \subset (P)$ — thiếu $d \not\subset (P)$ bị trừ ngay $0{,}25$ điểm!`
        })}

        ${buildTfCard({
          id: 'tf-4-2',
          tag: 'You Do 1 · Đúng/Sai 4 ý chuẩn Bộ GD',
          intro: String.raw`Xét tính Đúng / Sai của 4 mệnh đề quen thuộc về quan hệ song song:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Nếu $d \parallel a$ và $a \subset (P)$ thì luôn suy ra $d \parallel (P)$.`,
              answer: false,
              explain: String.raw`Sai! Thiếu điều kiện $d \not\subset (P)$ — vì $d$ hoàn toàn có thể nằm ngay trong $(P)$.`
            },
            {
              letter: 'b',
              statement: String.raw`Nếu $(P) \parallel (Q)$ thì mọi đường thẳng nằm trong $(P)$ đều song song với $(Q)$.`,
              answer: true,
              explain: String.raw`Đúng! Hai mặt phẳng song song không có điểm chung nên mọi đường nằm trong $(P)$ cũng không có điểm chung với $(Q)$.`
            },
            {
              letter: 'c',
              statement: String.raw`Nếu trong $(P)$ có hai đường thẳng song song cùng song song với $(Q)$ thì $(P) \parallel (Q)$.`,
              answer: false,
              explain: String.raw`Sai! Bắt buộc phải là hai đường thẳng <strong>cắt nhau</strong> trong $(P)$ mới suy ra $(P) \parallel (Q)$.`
            },
            {
              letter: 'd',
              statement: String.raw`Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.`,
              answer: true,
              explain: String.raw`Đúng theo tính chất bắc cầu của hai mặt phẳng song song.`
            }
          ]
        })}

        ${buildExampleBox(
          'essay-4-2',
          'You Do 2 · Tự luận bấm mở từng bước',
          String.raw`Cho hình chóp $S.ABCD$ đáy là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm $SA, SD$. Chứng minh $(OMN) \parallel (SBC)$.`,
          [
            {
              title: String.raw`Chứng minh đường thứ nhất $MN \parallel (SBC)$`,
              math: String.raw`$MN$ là đường trung bình $\triangle SAD \Rightarrow MN \parallel AD$. Mà $AD \parallel BC \Rightarrow MN \parallel BC$.<br>Vì $MN \not\subset (SBC)$ và $BC \subset (SBC)$ nên $MN \parallel (SBC)$.`,
              why: String.raw`Ghi trọn vẹn đủ 3 dòng để không mất $0{,}25$ điểm đáng tiếc!`
            },
            {
              title: String.raw`Chứng minh đường thứ hai $OM \parallel (SBC)$`,
              math: String.raw`$O, M$ là trung điểm $AC, SA \Rightarrow OM$ là đường trung bình $\triangle SAC \Rightarrow OM \parallel SC$.<br>Vì $OM \not\subset (SBC)$ và $SC \subset (SBC)$ nên $OM \parallel (SBC)$.`,
              why: String.raw`Chọn $OM$ vì nó cắt $MN$ ngay tại điểm $M$.`
            },
            {
              title: String.raw`Chốt $(OMN) \parallel (SBC)$`,
              math: String.raw`Trong $(OMN)$ có $MN \cap OM = M$, cùng song song $(SBC) \implies (OMN) \parallel (SBC)$.`,
              why: String.raw`Luôn nhấn rõ 2 đường <strong>cắt nhau tại $M$</strong> ở dòng kết luận!`
            }
          ],
          String.raw`Tìm 2 đường trung bình nằm trong $(OMN)$ lần lượt song song với 2 cạnh của $(SBC)$: hãy nhìn $MN$ (trong $\triangle SAD$) và $OM$ (trong $\triangle SAC$)!`
        )}
      `
    },

    /* ===================== SLIDE 27 (THEORY · BÀI 4.3) ===================== */
    {
      id: 27,
      kind: 'theory',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'I Do · Học 1 ý',
      shortChapter: '4.3 Thales, Lăng trụ & Phép chiếu',
      tocTitle: 'Bài 4.3: Thales KG, Hình lăng trụ & Phép chiếu //',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Bài 4.3 · I Do</div>
          <h2 class="slide-title">Thales Không gian, Hình lăng trụ & Phép chiếu song song</h2>
        </div>

        ${SVG_THALES_SPACE}
        ${SVG_PRISM}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Phép chiếu song song</th>
                <th class="center">Kết quả</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Thẳng hàng, song song, trung điểm, tỉ số đoạn cùng phương</td>
                <td class="center"><span class="tag-yes">Bảo toàn ✓</span></td>
              </tr>
              <tr>
                <td>Độ dài đoạn thẳng, góc vuông $90^\circ$, hình tròn</td>
                <td class="center"><span class="tag-no">KHÔNG ✗</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },

    /* ===================== SLIDE 28 (PRACTICE · BÀI 4.3) ===================== */
    {
      id: 28,
      kind: 'practice',
      group: 'Chặng 4 · Hình học Không gian',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 4.3',
      tocTitle: 'Thực hành 4.3: Bài tập Thales KG & Phép chiếu',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 4 · Thực hành 4.3</div>
          <h2 class="slide-title">Làm ngay: Tính đoạn thẳng Thales KG & Nhận diện Phép chiếu</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-4-3',
          question: String.raw`Ba mặt phẳng song song $(P)\parallel(Q)\parallel(R)$ chắn 2 cát tuyến theo Định lí Thales KG: $$\frac{AB}{BC} = \boxed{?}$$`,
          options: [
            String.raw`$\dfrac{A'B'}{B'C'}$`,
            String.raw`$\dfrac{B'C'}{A'B'}$`,
            String.raw`$\dfrac{A'C'}{A'B'}$`,
            String.raw`$\dfrac{A'B'}{A'C'}$`
          ],
          correctIndex: 0,
          explain: String.raw`Đặt đúng thứ tự tầng mặt phẳng tương ứng: $\dfrac{AB}{BC} = \dfrac{A'B'}{B'C'}$!`
        })}

        ${buildExampleBox(
          'wedo-4-3',
          'We Do · Làm chung',
          String.raw`Ba mặt phẳng song song $(P), (Q), (R)$ cắt 2 cát tuyến tại $A, B, C$ và $A', B', C'$. Biết $\dfrac{AB}{BC} = \dfrac{1}{2}$ và $A'B' = 5$, tính $B'C'$.`,
          [
            {
              title: 'Lập tỉ số theo Định lí Thales Không gian',
              math: String.raw`$$\frac{AB}{BC} = \frac{A'B'}{B'C'} \iff \frac{1}{2} = \frac{5}{B'C'} \implies B'C' = 10$$`,
              why: String.raw`Chỉ cần đặt đúng thứ tự tương ứng giữa 3 tầng mặt phẳng $(P)-(Q)-(R)$ rồi nhân chéo!`
            }
          ]
        )}

        ${buildShortAnswerCard({
          id: 'sa-4-3',
          tag: 'You Do 1 · Điền số Thales KG',
          question: String.raw`Ba mặt phẳng đôi một song song $(P), (Q), (R)$ cắt hai cát tuyến $d, d'$ lần lượt tại $A, B, C$ và $A', B', C'$. Biết $AB = 4,\ BC = 6,\ A'B' = 6$. Tính độ dài đoạn $B'C'$.`,
          answer: '9',
          displayAnswer: '9',
          placeholder: 'Nhập độ dài B\'C\'',
          hint: 'Lập tỉ số AB / BC = A\'B\' / B\'C\' rồi nhân chéo.',
          explain: String.raw`Theo Định lí Thales trong không gian: $$\frac{AB}{BC} = \frac{A'B'}{B'C'} \iff \frac{4}{6} = \frac{6}{B'C'} \implies B'C' = \frac{6\cdot 6}{4} = 9$$`
        })}

        ${buildMcqCard({
          id: 'q-4-3',
          tag: 'You Do 2 · Trắc nghiệm',
          question: String.raw`Tính chất nào sau đây <strong>luôn được bảo toàn</strong> qua phép chiếu song song?`,
          options: [
            String.raw`Độ dài của mọi đoạn thẳng bất kì`,
            String.raw`Số đo góc vuông giữa hai đường thẳng`,
            String.raw`Tỉ số độ dài hai đoạn thẳng cùng phương`,
            String.raw`Hình dạng đường tròn trong không gian`
          ],
          correctIndex: 2,
          explain: String.raw`Phép chiếu song song (như ánh nắng chiếu bóng xuống sân) làm méo độ dài, góc vuông và hình tròn (thành elip), nhưng luôn <strong>bảo toàn tỉ số hai đoạn thẳng cùng phương</strong> (nhờ đó trung điểm vẫn chiếu thành trung điểm!).`
        })}
      `
    },

    /* ===================== CHẶNG 5 · GIỚI HẠN & HÀM SỐ LIÊN TỤC (SLIDE 29–34) ===================== */

    /* ===================== SLIDE 29 (THEORY · BÀI 5.1) ===================== */
    {
      id: 29,
      kind: 'theory',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'I Do · Học 1 ý',
      shortChapter: '5.1 Giới hạn dãy số',
      tocTitle: 'Bài 5.1: Giới hạn dãy số — Chia cho vô cực về 0!',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Bài 5.1 · I Do</div>
          <h2 class="slide-title">Chia 1 cái bánh cho 1 tỷ người → phần mỗi người tiến về $0$!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🍰 Trực giác giới hạn ($n \to +\infty$)</div>
          Khi $n$ lớn vô hạn, mọi phân số dạng $\dfrac{c}{n^k}$ và lũy thừa $q^n$ ($|q|<1$) đều nhỏ dần về <strong>$0$</strong>!
        </div>

        <div class="card">
          <div class="card-title"><span class="badge-num">3</span> 3 chiêu tính nhanh mọi giới hạn dãy số</div>
          <div class="flow-steps">
            <div class="flow-step"><span class="step-dot">1</span><span><strong>Đa thức / Đa thức:</strong> Chia tử & mẫu cho $n$ bậc cao nhất (cùng bậc → lấy tỉ số 2 hệ số đầu!).</span></div>
            <div class="flow-step"><span class="step-dot">2</span><span><strong>Lũy thừa $a^n$:</strong> Chia tử & mẫu cho <strong>cơ số lớn nhất</strong>.</span></div>
            <div class="flow-step"><span class="step-dot">3</span><span><strong>Chứa căn ($\infty - \infty$):</strong> Nhân lượng liên hợp $(A - B)(A + B) = A^2 - B^2$.</span></div>
          </div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin tách mũ lũy thừa</div>
          Gặp $3^{n+1}$, hãy tách ngay $3^{n+1} = \mathbf{3}\cdot 3^n$ rồi mới chia cả tử và mẫu cho $3^n$. Đừng quên hệ số $3$ đứng trước nhé!
        </div>
      `
    },

    /* ===================== SLIDE 30 (PRACTICE · BÀI 5.1) ===================== */
    {
      id: 30,
      kind: 'practice',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 5.1',
      tocTitle: 'Thực hành 5.1: Giới hạn lũy thừa & Nhân liên hợp',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Thực hành 5.1</div>
          <h2 class="slide-title">Làm ngay: Giới hạn phân thức, lũy thừa & căn thức</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-5-1',
          question: String.raw`Điền điều kiện đúng cho giới hạn lũy thừa gốc vừa học ở Slide 29: $$\lim q^n = 0 \quad \text{khi } \boxed{?}$$`,
          options: [
            String.raw`$|q| > 1$`,
            String.raw`$|q| < 1$`,
            String.raw`$q > 0$`,
            String.raw`$q < 1$`
          ],
          correctIndex: 1,
          explain: String.raw`Chỉ khi $-1 < q < 1$ (tức $|q| < 1$) thì $q^n$ mới nhỏ dần về $0$!`
        })}

        ${buildExampleBox(
          'wedo-5-1',
          'We Do · Làm chung',
          String.raw`Tính giới hạn $A = \lim \dfrac{3n^2 - 1}{2n^2 + 5n}$.`,
          [
            {
              title: 'Chia cả tử và mẫu cho bậc cao nhất $n^2$',
              math: String.raw`$$A = \lim \frac{3 - \frac{1}{n^2}}{2 + \frac{5}{n}}$$`,
              why: String.raw`Đưa tất cả phần phụ về dạng $\frac{c}{n^k}$ để chúng tự triệt tiêu về $0$.`
            },
            {
              title: String.raw`Thay các số hạng $\to 0$`,
              math: String.raw`$$A = \frac{3 - 0}{2 + 0} = \frac{3}{2}$$`,
              why: String.raw`Mẹo nhẩm: bậc tử = bậc mẫu = $2 \Rightarrow$ lấy ngay tỉ số hệ số đầu $\dfrac{3}{2}$!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-5-1',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Tính giới hạn dãy số $L = \lim \dfrac{2 \cdot 3^n + 1}{3^{n+1} - 2^n}$.`,
          options: [
            String.raw`$\dfrac{2}{3}$`,
            String.raw`$2$`,
            String.raw`$\dfrac{1}{3}$`,
            String.raw`$0$`
          ],
          correctIndex: 0,
          explain: String.raw`Tách $3^{n+1} = 3\cdot 3^n$ rồi chia tử và mẫu cho cơ số lớn nhất $3^n$: $$L = \lim\frac{2 + \left(\frac{1}{3}\right)^n}{3 - \left(\frac{2}{3}\right)^n} = \frac{2 + 0}{3 - 0} = \frac{2}{3}$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-5-1',
          tag: 'You Do 2 · Điền số Nhân liên hợp',
          question: String.raw`Tính giới hạn dãy số $K = \lim \left(\sqrt{n^2 + 6n} - n\right)$.`,
          answer: '3',
          displayAnswer: '3',
          placeholder: 'Nhập kết quả K',
          hint: 'Nhân liên hợp: tử thành (n² + 6n) − n² = 6n, mẫu là √(n² + 6n) + n.',
          explain: String.raw`Nhân lượng liên hợp và chia tử, mẫu cho $n$: $$K = \lim\frac{6n}{\sqrt{n^2+6n}+n} = \lim\frac{6}{\sqrt{1+\frac{6}{n}}+1} = \frac{6}{1+1} = 3$$`
        })}
      `
    },

    /* ===================== SLIDE 31 (THEORY · BÀI 5.2) ===================== */
    {
      id: 31,
      kind: 'theory',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'I Do · Học 1 ý',
      shortChapter: '5.2 Giới hạn hàm số & Bẫy dấu',
      tocTitle: 'Bài 5.2: Vá lỗ 0/0 & Bẫy chết người √(x²) = −x',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Bài 5.2 · I Do</div>
          <h2 class="slide-title">Khử dạng $\dfrac{0}{0}$ & Cẩn thận bẫy $\sqrt{x^2} = -x$ khi $x \to -\infty$!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">🩹 Trực giác "vá lỗ hổng" $\frac{0}{0}$</div>
          Thay $x_0$ vào mà ra $\dfrac{0}{0}$ nghĩa là tử và mẫu cùng ẩn nhân tử $(x - x_0)$. Hãy <strong>phân tích nhân tử</strong> hoặc <strong>nhân liên hợp</strong> để rút gọn $(x - x_0)$, rồi mới thay $x_0$!
        </div>

        <div class="compare-stack">
          <div class="compare-card wrong">
            <div class="compare-head">❌ Bẫy mất điểm (Khi $x \to -\infty$)</div>
            <p>Viết $\sqrt{x^2} = x$ là <strong>SAI</strong> vì $x$ đang âm, còn căn bậc hai không bao giờ âm!</p>
          </div>
          <div class="compare-card right">
            <div class="compare-head">✅ Cách làm chuẩn 100%</div>
            <p>Khi $x \to -\infty$ ($x < 0$): $$\sqrt{x^2} = |x| = \mathbf{-x}$$ Luôn thêm dấu <strong>trừ ($-$)</strong> khi đưa $x$ ra khỏi căn!</p>
          </div>
        </div>

        <div class="tip-box">
          <div class="callout-head">🧮 Mẹo kiểm tra 5 giây bằng Casio CALC</div>
          Nhập biểu thức → bấm <code>CALC</code>: nếu $x \to 2$ thì nhập <code>2.0001</code>; nếu $x \to -\infty$ thì nhập <code>-10^6</code> để đối chiếu dấu và đáp số!
        </div>

        <a href="formulas.html?ch=5" class="formula-drill-pill">⚡ Luyện nhớ nhanh công thức Chặng 5 (6 thẻ) →</a>
      `
    },

    /* ===================== SLIDE 32 (PRACTICE · BÀI 5.2) ===================== */
    {
      id: 32,
      kind: 'practice',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 5.2',
      tocTitle: 'Thực hành 5.2: Khử 0/0 & Trị bẫy x → −∞',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Thực hành 5.2</div>
          <h2 class="slide-title">Làm ngay: Khử dạng $\dfrac{0}{0}$ & Tính giới hạn $x \to -\infty$</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-5-2',
          question: String.raw`Khóa bẫy số 1: Khi $x \to -\infty$ ($x < 0$), đưa $x^2$ ra khỏi căn bậc hai ta được: $$\sqrt{x^2} = |x| = \boxed{?}$$`,
          options: [
            String.raw`$+x$`,
            String.raw`$x^2$`,
            String.raw`$-x$`,
            String.raw`$-x^2$`
          ],
          correctIndex: 2,
          explain: String.raw`Vì $x < 0$ mà căn bậc hai không âm nên $\sqrt{x^2} = |x| = \mathbf{-x}$ (có dấu trừ phía trước!).`
        })}

        ${buildExampleBox(
          'wedo-5-2',
          'We Do · Làm chung 3 bước',
          String.raw`Tính giới hạn $I = \lim\limits_{x \to 2}\dfrac{\sqrt{x + 2} - 2}{x - 2}$.`,
          [
            {
              title: String.raw`Nhận dạng $\dfrac{0}{0}$ và nhân liên hợp tử`,
              math: String.raw`$$I = \lim_{x \to 2}\frac{(x + 2) - 4}{(x - 2)\left(\sqrt{x + 2} + 2\right)}$$`,
              why: String.raw`Thay $x=2$ thấy $\frac{0}{0}$ có căn nên nhân cả tử & mẫu với $(\sqrt{x+2} + 2)$.`
            },
            {
              title: 'Khử nhân tử chung $(x - 2)$',
              math: String.raw`$$I = \lim_{x \to 2}\frac{x - 2}{(x - 2)\left(\sqrt{x + 2} + 2\right)} = \lim_{x \to 2}\frac{1}{\sqrt{x + 2} + 2}$$`,
              why: String.raw`Rút gọn xong $(x-2)$ là đã "vá xong lỗ $\frac{0}{0}$"!`
            },
            {
              title: 'Thay $x = 2$ vào kết quả',
              math: String.raw`$$I = \frac{1}{\sqrt{4} + 2} = \frac{1}{4}$$`,
              why: String.raw`Kiểm tra Casio: <code>CALC x = 2.0001</code> ra ngay $0{,}25 = \frac{1}{4}$!`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-5-2a',
          tag: 'You Do 1 · Trắc nghiệm',
          question: String.raw`Tính giới hạn $\lim\limits_{x \to 3}\dfrac{x^2 - 9}{x - 3}$.`,
          options: [
            String.raw`$3$`,
            String.raw`$6$`,
            String.raw`$0$`,
            String.raw`$9$`
          ],
          correctIndex: 1,
          explain: String.raw`Phân tích $x^2 - 9 = (x - 3)(x + 3)$ rồi rút gọn $(x - 3)$: $$\lim_{x\to 3}\frac{(x-3)(x+3)}{x-3} = \lim_{x\to 3}(x+3) = 6$$`
        })}

        ${buildMcqCard({
          id: 'q-5-2b',
          tag: 'You Do 2 · Trắc nghiệm (Bẫy dấu!)',
          question: String.raw`Tính giới hạn $\lim\limits_{x \to -\infty}\dfrac{\sqrt{4x^2 + 1}}{x - 3}$.`,
          options: [
            String.raw`$2$`,
            String.raw`$4$`,
            String.raw`$-4$`,
            String.raw`$-2$`
          ],
          correctIndex: 3,
          explain: String.raw`Vì $x \to -\infty$ nên $x < 0$, do đó $\sqrt{4x^2 + 1} = \mathbf{-x}\sqrt{4 + \frac{1}{x^2}}$. Chia cả tử và mẫu cho $x$: $$\lim_{x\to -\infty}\frac{-\sqrt{4 + \frac{1}{x^2}}}{1 - \frac{3}{x}} = \frac{-2}{1} = -2$$`
        })}
      `
    },

    /* ===================== SLIDE 33 (THEORY · BÀI 5.3) ===================== */
    {
      id: 33,
      kind: 'theory',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'I Do · Học 1 ý',
      shortChapter: '5.3 Hàm số liên tục & GTTG',
      tocTitle: 'Bài 5.3: Hàm số liên tục ("Vẽ không nhấc bút!")',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Bài 5.3 · I Do</div>
          <h2 class="slide-title">Liên tục = "Vẽ không nhấc bút": Giới hạn phải khớp đúng điểm $f(x_0)$!</h2>
        </div>

        <div class="intuition-box">
          <div class="intuition-label">✏️ Trực giác liền nét & Qua sông</div>
          <strong>1) Liên tục:</strong> Đồ thị là đường liền nét không đứt gãy hay nhảy bậc.<br>
          <strong>2) Định lí Giá trị trung gian:</strong> Đi liền mạch từ bờ âm ($f(a)<0$) sang bờ dương ($f(b)>0$) thì <strong>bắt buộc phải cắt cầu $y=0$</strong> ít nhất $1$ lần!
        </div>

        <div class="anim-lab" data-anim="limit-lab"></div>

        <div class="formula-card">
          <div class="formula-label">Điều kiện liên tục tại $x_0$ & Chứng minh có nghiệm</div>
          $$\lim_{x \to x_0} f(x) = f(x_0)$$
          <div class="formula-note">Nếu hàm tách 2 nhánh trái/phải: $\lim\limits_{x\to x_0^+} f(x) = \lim\limits_{x\to x_0^-} f(x) = f(x_0)$.</div>
        </div>

        <div class="trap-box">
          <div class="callout-head">⚠️ Vắc-xin chứng minh PT $f(x) = 0$ có nghiệm</div>
          Luôn ghi ĐỦ 2 Ý mới được trọn điểm:<br>
          <strong>(1)</strong> Hàm $f(x)$ <strong>liên tục trên đoạn $[a; b]$</strong> (VD: hàm đa thức liên tục trên $\mathbb{R}$).<br>
          <strong>(2)</strong> Trái dấu hai đầu mút: <strong>$f(a)\cdot f(b) < 0$</strong> ⇒ có ít nhất $1$ nghiệm thuộc $(a; b)$.
        </div>
      `
    },

    /* ===================== SLIDE 34 (PRACTICE · BÀI 5.3) ===================== */
    {
      id: 34,
      kind: 'practice',
      group: 'Chặng 5 · Giới hạn & Liên tục',
      badge: 'We Do → You Do · Làm ngay',
      shortChapter: 'Thực hành 5.3',
      tocTitle: 'Thực hành 5.3: Tìm m liên tục & Định lí GTTG',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 5 · Thực hành 5.3</div>
          <h2 class="slide-title">Làm ngay: Tìm $m$ để hàm liên tục & Dùng Định lí GTTG</h2>
        </div>

        ${buildFormulaRecallCard({
          id: 'rec-5-3',
          question: String.raw`Điền vế phải cho điều kiện hàm số $y = f(x)$ liên tục tại điểm $x_0$: $$\lim_{x \to x_0} f(x) = \boxed{?}$$`,
          options: [
            String.raw`$0$`,
            String.raw`$x_0$`,
            String.raw`$1$`,
            String.raw`$f(x_0)$`
          ],
          correctIndex: 3,
          explain: String.raw`Giới hạn hai bên tiến về $x_0$ phải khớp khít đúng giá trị $f(x_0)$ thì đồ thị mới liền nét!`
        })}

        ${buildShortAnswerCard({
          id: 'sa-5-3',
          tag: 'You Do 1 · Điền số Tìm m',
          question: String.raw`Tìm $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 1}{x - 1} & \text{khi } x \ne 1 \\ 2m - 4 & \text{khi } x = 1 \end{cases}$ liên tục tại $x_0 = 1$.`,
          answer: '3',
          displayAnswer: 'm = 3',
          placeholder: 'Nhập giá trị m (VD: 3)',
          hint: 'Tính giới hạn nhánh trên khi x → 1 rồi cho bằng f(1) = 2m − 4.',
          explain: String.raw`Ta có $f(1) = 2m - 4$ và $\lim\limits_{x\to 1} f(x) = \lim\limits_{x\to 1}(x+1) = 2$. Liên tục $\iff 2m - 4 = 2 \iff m = 3$.`
        })}

        ${buildExampleBox(
          'essay-5-3',
          'Xem 3 bước Tự luận chuẩn biểu điểm',
          String.raw`Cách trình bày 3 bước ăn trọn điểm tự luận cho bài tìm $m$ ở trên:`,
          [
            {
              title: 'Tính giá trị $f(1)$',
              math: String.raw`Tại $x = 1$, ta có $f(1) = 2m - 4$.`,
              why: String.raw`Bước dễ nhất — ăn chắc $0{,}25$ điểm mở màn.`
            },
            {
              title: String.raw`Tính giới hạn $\lim\limits_{x \to 1} f(x)$`,
              math: String.raw`$$\lim_{x\to 1} f(x) = \lim_{x\to 1}\frac{(x-1)(x+1)}{x-1} = \lim_{x\to 1}(x+1) = 2$$`,
              why: String.raw`Khử nhân tử chung $(x - 1)$ trước khi thay $x = 1$.`
            },
            {
              title: 'Cho hai giá trị bằng nhau & Kết luận',
              math: String.raw`Hàm số liên tục tại $x_0 = 1 \iff 2m - 4 = 2 \iff m = 3$.`,
              why: String.raw`Nhớ viết câu kết luận rõ: "Vậy $m = 3$ thỏa yêu cầu bài toán."`
            }
          ]
        )}

        ${buildMcqCard({
          id: 'q-5-3',
          tag: 'You Do 2 · Trắc nghiệm GTTG',
          question: String.raw`Để chứng minh PT $f(x) = x^3 - 3x + 1 = 0$ có ít nhất $1$ nghiệm thuộc $(0; 1)$, cặp điều kiện nào sau đây đủ kết luận?`,
          options: [
            String.raw`$f(x)$ liên tục trên $[0;1]$ và $f(0)\cdot f(1) = -1 < 0$`,
            String.raw`$f(x)$ liên tục trên $[0;1]$ và $f(0)\cdot f(1) = 1 > 0$`,
            String.raw`$f(x)$ xác định tại $0;\ 1$ và $f(0) + f(1) = 0$`,
            String.raw`$f(x)$ đơn điệu trên $[0;1]$ và $f(0) - f(1) = 2$`
          ],
          correctIndex: 0,
          explain: String.raw`Tính thử: $f(0) = 1 > 0$ và $f(1) = 1 - 3 + 1 = -1 < 0 \Rightarrow f(0)\cdot f(1) = -1 < 0$. Kết hợp hàm đa thức liên tục trên $[0; 1]$ là đủ 2 điều kiện của Định lí Giá trị trung gian!`
        })}
      `
    },

    /* ===================== CHẶNG 6 · MINI-TEST & TỔNG KẾT (SLIDE 35–36) ===================== */

    /* ===================== SLIDE 35 (PRACTICE · MINI-TEST P1) ===================== */
    {
      id: 35,
      kind: 'practice',
      group: 'Chặng 6 · Mini-Test & Tổng kết',
      badge: 'Mini-Test · Phần 1/2',
      shortChapter: 'Mini-Test (Phần 1)',
      tocTitle: 'Mini-Test (P1): 3 TN trộn 5 chương + 1 Đúng/Sai 4 ý',
      html: String.raw`
        <div>
          <div class="slide-kicker">Chặng 6 · Luyện trộn 5 chuyên đề (Interleaving)</div>
          <h2 class="slide-title">Mini-Test Tổng Hợp HK1 (Phần 1)</h2>
          <p class="slide-lead">Tự nhận diện nhanh dạng toán khi các chương được trộn ngẫu nhiên như đề thi thật!</p>
        </div>

        ${buildMcqCard({
          id: 'q-mt-1',
          tag: 'Mini-Test · Câu 1 (Lượng giác)',
          question: String.raw`Biết $\cos a = \dfrac{2}{3}$, giá trị của $\cos 2a$ bằng:`,
          options: [
            String.raw`$\dfrac{1}{9}$`,
            String.raw`$\dfrac{4}{9}$`,
            String.raw`$-\dfrac{5}{9}$`,
            String.raw`$-\dfrac{1}{9}$`
          ],
          correctIndex: 3,
          explain: String.raw`Đề cho $\cos a$ nên dùng $\cos 2a = 2\cos^2 a - 1 = 2\cdot\dfrac{4}{9} - 1 = \dfrac{8}{9} - 1 = -\dfrac{1}{9}$.`
        })}

        ${buildMcqCard({
          id: 'q-mt-2',
          tag: 'Mini-Test · Câu 2 (Cấp số nhân)',
          question: String.raw`Ba số $2;\ x;\ 18$ theo thứ tự lập thành một cấp số nhân với $x > 0$. Giá trị của $x$ bằng:`,
          options: [
            String.raw`$10$`,
            String.raw`$9$`,
            String.raw`$6$`,
            String.raw`$12$`
          ],
          correctIndex: 2,
          explain: String.raw`Tính chất 3 số liên tiếp của CSN: $x^2 = 2\cdot 18 = 36$. Vì $x > 0 \Rightarrow x = 6$.`
        })}

        ${buildMcqCard({
          id: 'q-mt-3',
          tag: 'Mini-Test · Câu 3 (Giới hạn)',
          question: String.raw`Giới hạn một bên $\lim\limits_{x \to 1^+} \dfrac{2x + 1}{x - 1}$ bằng:`,
          options: [
            String.raw`$-\infty$`,
            String.raw`$+\infty$`,
            String.raw`$2$`,
            String.raw`$3$`
          ],
          correctIndex: 1,
          explain: String.raw`Khi $x \to 1^+$, tử tiến về $3 > 0$, còn mẫu $x - 1 \to 0$ và luôn dương ($x > 1$) nên phân số tiến ra $+\infty$.`
        })}

        ${buildTfCard({
          id: 'tf-mt-1',
          tag: 'Mini-Test · Đúng/Sai 4 ý tổng hợp',
          intro: String.raw`Xét tính Đúng / Sai của 4 nhận định trải đều kiến thức Học kỳ 1:`,
          items: [
            {
              letter: 'a',
              statement: String.raw`Tập xác định của hàm số $y = \tan x$ là $\mathbb{R} \setminus \left\{\dfrac{\pi}{2} + k\pi,\ k \in \mathbb{Z}\right\}$.`,
              answer: true,
              explain: String.raw`$\tan x = \dfrac{\sin x}{\cos x}$ xác định khi $\cos x \ne 0 \iff x \ne \dfrac{\pi}{2} + k\pi$.`
            },
            {
              letter: 'b',
              statement: String.raw`Mọi hình hộp đều có 6 mặt là hình bình hành.`,
              answer: true,
              explain: String.raw`Hình hộp là hình lăng trụ có 2 đáy là hình bình hành và 4 mặt bên cũng là hình bình hành.`
            },
            {
              letter: 'c',
              statement: String.raw`Với mẫu số liệu ghép nhóm rời rạc $[10; 19],\ [20; 29]$, độ dài mỗi nhóm sau hiệu chỉnh là $h = 9$.`,
              answer: false,
              explain: String.raw`Sai! Sau hiệu chỉnh thành $[9{,}5; 19{,}5)$ và $[19{,}5; 29{,}5)$ nên độ dài nhóm là $h = \mathbf{10}$.`
            },
            {
              letter: 'd',
              statement: String.raw`Nếu đa thức $f(x)$ thỏa $f(0) = -2$ và $f(2) = 5$ thì PT $f(x) = 0$ có ít nhất $1$ nghiệm thuộc $(0; 2)$.`,
              answer: true,
              explain: String.raw`Đúng! Hàm đa thức liên tục trên $[0; 2]$ và $f(0)\cdot f(2) = -10 < 0$ (Định lí GTTG).`
            }
          ]
        })}
      `
    },

    /* ===================== SLIDE 36 (PRACTICE · MINI-TEST P2 + SUMMARY) ===================== */
    {
      id: 36,
      kind: 'practice',
      group: 'Chặng 6 · Mini-Test & Tổng kết',
      badge: 'Tổng kết & Bảng điểm',
      shortChapter: 'Tổng kết & Soát bài',
      tocTitle: 'Mini-Test (P2) + Bảng điểm & Checklist 6 việc',
      html: String.raw`
        <div>
          <div class="slide-kicker">Slide cuối · Về đích từ số 0</div>
          <h2 class="slide-title">Mini-Test (Phần 2) & Bảng Tổng kết Điểm Thực hành</h2>
        </div>

        ${buildShortAnswerCard({
          id: 'sa-mt-1',
          tag: 'Mini-Test · Điền số Thống kê',
          question: String.raw`Một lớp $40$ học sinh có số sách đọc trong kì: $[0;2)$: $8$ HS; $[2;4)$: $20$ HS; $[4;6)$: $12$ HS. Tính <strong>trung vị $M_e$</strong>.`,
          answer: '3.2',
          displayAnswer: '3,2',
          placeholder: 'Nhập Mₑ (VD: 3,2)',
          hint: 'n/2 = 20 rơi vào nhóm [2; 4) có C = 8, nₚ = 20, h = 2.',
          explain: String.raw`Tích lũy: $8 \to 28 \ge 20 \Rightarrow$ nhóm $[2; 4)$.<br>$$M_e = 2 + \frac{20 - 8}{20}\cdot 2 = 2 + 1{,}2 = 3{,}2$$`
        })}

        ${buildShortAnswerCard({
          id: 'sa-mt-2',
          tag: 'Mini-Test · Điền số Giới hạn',
          question: String.raw`Tính giới hạn dãy số $B = \lim \dfrac{5n^2 - 3n + 7}{2n^2 + n - 1}$.`,
          answer: '2.5',
          displayAnswer: '5/2 (hoặc 2,5)',
          placeholder: 'Nhập số (VD: 5/2 hoặc 2,5)',
          hint: 'Bậc tử = bậc mẫu = 2 → lấy tỉ số hệ số bậc cao nhất.',
          explain: String.raw`Chia cả tử và mẫu cho $n^2$: $$B = \frac{5}{2} = 2{,}5$$`
        })}

        <div class="score-summary-card" id="scoreSummaryCard">
          <div class="score-summary-top">
            <div>
              <div class="section-label" style="margin:0">Tổng kết điểm thực hành (18 slide)</div>
              <div class="score-big" id="summaryScoreText">0 / 51 câu đúng</div>
            </div>
            <button type="button" class="mini-action-btn" id="summaryResetPracticeBtn">Làm lại tất cả</button>
          </div>
          <div class="score-bar-track" aria-hidden="true">
            <div class="score-bar-fill" id="summaryBarFill"></div>
          </div>
          <div class="score-sub" id="summaryScoreSub">Chạm đáp án ở 18 slide Thực hành để tích lũy điểm từng bước nhỏ!</div>
        </div>

        <div class="checklist-card" id="finalChecklist">
          <div class="checklist-top">
            <span class="checklist-stat" id="checklistStat">Checklist soát bài: 0 / 6</span>
            <button type="button" class="checklist-reset" id="checklistResetBtn">Làm mới</button>
          </div>

          <label class="check-item">
            <input type="checkbox" data-check-id="0">
            <span class="check-text"><strong>Lượng giác:</strong> Không viết lẫn độ & rad; đã xét dấu góc phần tư và $|m| \le 1$.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="1">
            <span class="check-text"><strong>CSC & CSN:</strong> Không nhầm $u_n$ với $S_n$; kiểm tra $|q|<1$ cho tổng vô hạn.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="2">
            <span class="check-text"><strong>Thống kê:</strong> Đã hiệu chỉnh nhóm rời rạc; $M_o, M_e, Q_3$ nằm đúng trong nhóm.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="3">
            <span class="check-text"><strong>Hình không gian:</strong> Ghi đủ 3 dòng cho $d \parallel (P)$ và 2 đường cắt nhau cho $(P) \parallel (Q)$.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="4">
            <span class="check-text"><strong>Giới hạn:</strong> Nhớ dấu trừ $\sqrt{x^2} = -x$ khi $x \to -\infty$; thử lại bằng Casio <code>CALC</code>.</span>
          </label>
          <label class="check-item">
            <input type="checkbox" data-check-id="5">
            <span class="check-text"><strong>Liên tục & Trả lời ngắn:</strong> Ghi đủ 2 ý liên tục + trái dấu; làm tròn đúng yêu cầu đề.</span>
          </label>

          <div class="checklist-done-banner" id="checklistDoneBanner">
            Tuyệt vời! Bạn đã đi trọn hành trình từ số 0 và sẵn sàng tự tin vào phòng thi Cuối HK1!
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
