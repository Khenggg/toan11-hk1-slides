/* ==========================================================================
   Toán 11 GDPT 2018 — 5 Interactive Concept Simulations (60fps SVG)
   Implements: Focus+Context, clean rAF/timer lifecycle, prefers-reduced-motion
   Zero external dependencies · Optimized for iPhone 14 (390x844px)
   ========================================================================== */

(function () {
  const activeCleanups = [];

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function renderMathSafe(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      strict: 'ignore'
    });
  }

  function fmtVi(num, digits) {
    const fixed = Number(num).toFixed(digits);
    const cleaned = fixed === '-0.00' || fixed === '-0.0' ? fixed.slice(1) : fixed;
    return cleaned.replace('.', ',').replace('-', '−');
  }

  function unmount() {
    while (activeCleanups.length) {
      const fn = activeCleanups.pop();
      try {
        fn();
      } catch (_) {
        /* Ignore cleanup errors */
      }
    }
  }

  /* ========================================================================
     1. SLIDE 5 — TRIG LAB: WHY cos HORIZONTAL, sin VERTICAL, tan (x=1), cot (y=1)
     ======================================================================== */
  function mountTrigLab(host) {
    const CX = 142;
    const CY = 140;
    const R = 62;
    const AX = CX + R; // 204 (tangent x = 1)
    const BY = CY - R; // 78  (tangent y = 1)

    const PROOFS = {
      all: {
        tone: 'all',
        html: String.raw`<strong>Nguyên lý chung ($OM = 1$):</strong> Trong $\triangle OMH$ vuông tại $H$, ngang $OH = \cos\alpha$, đứng $MH = \sin\alpha$. Kéo dài tia $OM$ chạm tiếp tuyến đứng ($x=1$) ra $\tan\alpha$, chạm tiếp tuyến ngang ($y=1$) ra $\cot\alpha$!`
      },
      cos: {
        tone: 'cos',
        html: String.raw`<strong>Vì sao $\cos$ nằm NGANG?</strong> Trong $\triangle OMH$ vuông tại $H$ ($OM=1$): $\cos\alpha = \dfrac{\text{Kề}}{\text{Huyền}} = \dfrac{OH}{1} = OH \Rightarrow$ chính là đoạn <strong>nằm ngang</strong> trên trục $Ox$!`
      },
      sin: {
        tone: 'sin',
        html: String.raw`<strong>Vì sao $\sin$ thẳng ĐỨNG?</strong> Trong $\triangle OMH$ vuông tại $H$ ($OM=1$): $\sin\alpha = \dfrac{\text{Đối}}{\text{Huyền}} = \dfrac{MH}{1} = MH \Rightarrow$ chính là <strong>chiều cao thẳng đứng</strong> theo trục $Oy$!`
      },
      tan: {
        tone: 'tan',
        html: String.raw`<strong>Vì sao $\tan$ ở tiếp tuyến ĐỨNG $x=1$?</strong> Trong $\triangle OAT$ vuông tại $A$ ($OA=1$): $\tan\alpha = \dfrac{\text{Đối}}{\text{Kề}} = \dfrac{AT}{1} = AT$. Tại $90^\circ$, tia $OM \parallel x=1$ không cắt $\Rightarrow \tan 90^\circ$ <strong>không xác định</strong>!`
      },
      cot: {
        tone: 'cot',
        html: String.raw`<strong>Vì sao $\cot$ ở tiếp tuyến NGANG $y=1$?</strong> Trong $\triangle OBS$ vuông tại $B$ ($OB=1$): $\cot\alpha = \dfrac{\text{Kề}}{\text{Đối}} = \dfrac{BS}{1} = BS$. Tại $0^\circ, 180^\circ$, tia $OM \parallel y=1 \Rightarrow \cot$ <strong>không xác định</strong>!`
      }
    };

    host.innerHTML = `
      <div class="anim-tabs" role="tablist" aria-label="Chọn hàm lượng giác để soi nguyên lý">
        <button type="button" class="anim-tab is-active" data-focus="all" data-tone="all">Tất cả</button>
        <button type="button" class="anim-tab" data-focus="cos" data-tone="cos">cos (ngang)</button>
        <button type="button" class="anim-tab" data-focus="sin" data-tone="sin">sin (đứng)</button>
        <button type="button" class="anim-tab" data-focus="tan" data-tone="tan">tan (x=1)</button>
        <button type="button" class="anim-tab" data-focus="cot" data-tone="cot">cot (y=1)</button>
      </div>

      <div class="anim-stage">
        <svg viewBox="0 0 340 248" role="img" aria-label="Mô phỏng động giải thích vì sao cos nằm ngang, sin thẳng đứng, tan ở tiếp tuyến x=1 và cot ở tiếp tuyến y=1">
          <defs>
            <marker id="tg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-muted)" />
            </marker>
          </defs>

          <!-- Axes Ox, Oy -->
          <line x1="16" y1="140" x2="324" y2="140" stroke="var(--svg-muted)" stroke-width="1.2" marker-end="url(#tg-arr)" />
          <line x1="142" y1="236" x2="142" y2="14" stroke="var(--svg-muted)" stroke-width="1.2" marker-end="url(#tg-arr)" />
          <text x="320" y="154" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="end">Ox</text>
          <text x="150" y="22" font-size="10.5" font-weight="700" fill="var(--svg-muted)">Oy</text>

          <!-- Unit Circle -->
          <circle cx="142" cy="140" r="62" fill="none" stroke="var(--svg-ink)" stroke-width="1.6" />

          <!-- Subtle Triangle Highlights (Focus + Context) -->
          <polygon data-el="tri-omh" class="anim-layer" points="142,140 190,140 190,102" fill="var(--svg-accent-soft)" opacity="0.7" />
          <polygon data-el="tri-oat" class="anim-layer" points="142,140 204,140 204,92" fill="var(--svg-ok-soft)" opacity="0" />
          <polygon data-el="tri-obs" class="anim-layer" points="142,140 142,78 221,78" fill="var(--svg-cot-soft)" opacity="0" />

          <!-- TAN Layer: vertical tangent x = 1 -->
          <g data-layer="tan" class="anim-layer">
            <line x1="204" y1="22" x2="204" y2="236" stroke="var(--svg-ok)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />
            <text x="210" y="31" font-size="10" font-weight="800" fill="var(--svg-ok)">Trục tan (x=1)</text>
            <line data-el="tan-ray" x1="142" y1="140" x2="204" y2="92" stroke="var(--svg-ok)" stroke-width="1.3" stroke-dasharray="3 3" />
            <line data-el="tan-seg" x1="204" y1="140" x2="204" y2="92" stroke="var(--svg-ok)" stroke-width="3.6" stroke-linecap="round" />
            <circle data-el="tan-dot" cx="204" cy="92" r="4" fill="var(--svg-ok)" />
            <text data-el="tan-lbl" x="212" y="96" font-size="11" font-weight="800" fill="var(--svg-ok)">T</text>
          </g>

          <!-- COT Layer: horizontal tangent y = 1 -->
          <g data-layer="cot" class="anim-layer">
            <line x1="16" y1="78" x2="324" y2="78" stroke="var(--svg-cot)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.65" />
            <text x="18" y="69" font-size="10" font-weight="800" fill="var(--svg-cot)">Trục cot (y=1)</text>
            <line data-el="cot-ray" x1="142" y1="140" x2="221" y2="78" stroke="var(--svg-cot)" stroke-width="1.3" stroke-dasharray="3 3" />
            <line data-el="cot-seg" x1="142" y1="78" x2="221" y2="78" stroke="var(--svg-cot)" stroke-width="3.6" stroke-linecap="round" />
            <circle data-el="cot-dot" cx="221" cy="78" r="4" fill="var(--svg-cot)" />
            <text data-el="cot-lbl" x="221" y="68" font-size="11" font-weight="800" fill="var(--svg-cot)" text-anchor="middle">S</text>
          </g>

          <!-- COS Layer: horizontal OH -->
          <g data-layer="cos" class="anim-layer">
            <line data-el="cos-seg" x1="142" y1="140" x2="190" y2="140" stroke="var(--svg-accent)" stroke-width="3.8" stroke-linecap="round" />
            <text data-el="cos-lbl" x="166" y="155" font-size="11" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">cos</text>
          </g>

          <!-- SIN Layer: vertical MH + projection OK -->
          <g data-layer="sin" class="anim-layer">
            <line data-el="sin-proj" x1="190" y1="102" x2="142" y2="102" stroke="var(--svg-warn)" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7" />
            <line data-el="sin-oy" x1="142" y1="140" x2="142" y2="102" stroke="var(--svg-warn)" stroke-width="2.2" opacity="0.55" />
            <line data-el="sin-seg" x1="190" y1="140" x2="190" y2="102" stroke="var(--svg-warn)" stroke-width="3.8" stroke-linecap="round" />
            <text data-el="sin-lbl" x="197" y="124" font-size="11" font-weight="800" fill="var(--svg-warn)">sin</text>
          </g>

          <!-- Right angle marker at H -->
          <path data-el="right-ang" class="anim-layer" d="" fill="none" stroke="var(--svg-muted)" stroke-width="1.3" />

          <!-- Angle Arc & Radius OM = 1 -->
          <path data-el="arc-alpha" d="" fill="none" stroke="var(--svg-accent)" stroke-width="2" />
          <line data-el="radius-om" x1="142" y1="140" x2="190" y2="102" stroke="var(--svg-ink)" stroke-width="2.2" stroke-linecap="round" />
          <text data-el="r1-lbl" x="160" y="114" font-size="9.5" font-weight="800" fill="var(--svg-ink)" text-anchor="middle">R=1</text>

          <!-- Anchor Points O, A, B, H, M -->
          <circle cx="142" cy="140" r="3" fill="var(--svg-ink)" />
          <text x="132" y="153" font-size="10.5" font-weight="700" fill="var(--svg-muted)">O</text>

          <circle cx="204" cy="140" r="3" fill="var(--svg-ok)" />
          <text x="210" y="153" font-size="10" font-weight="700" fill="var(--svg-ok)">A(1;0)</text>

          <circle cx="142" cy="78" r="3" fill="var(--svg-cot)" />
          <text x="136" y="72" font-size="10" font-weight="700" fill="var(--svg-cot)" text-anchor="end">B(0;1)</text>

          <circle data-el="pt-h" cx="190" cy="140" r="3" fill="var(--svg-accent)" />
          <circle data-el="pt-m" cx="190" cy="102" r="4.8" fill="var(--svg-ink)" stroke="var(--svg-fill)" stroke-width="1.6" />
          <text data-el="lbl-m" x="197" y="96" font-size="11.5" font-weight="800" fill="var(--svg-ink)">M</text>

          <!-- Undefined status banner inside SVG (shown at 0/90/180/270 deg) -->
          <g data-el="undef-pill" style="display:none">
            <rect x="16" y="216" width="214" height="22" rx="6" fill="var(--danger-bg)" stroke="var(--danger-border)" stroke-width="1.2" />
            <text data-el="undef-txt" x="123" y="231" font-size="10.5" font-weight="800" fill="var(--danger-ink)" text-anchor="middle">∥ trục tan → Không xác định!</text>
          </g>
        </svg>
      </div>

      <div class="anim-proof" data-el="proof" data-tone="all"></div>

      <div class="anim-readout-grid">
        <div class="anim-readout" data-tone="cos" data-read="cos">
          <div class="anim-readout-name">cos α</div>
          <div class="anim-readout-val" data-val="cos">0,79</div>
        </div>
        <div class="anim-readout" data-tone="sin" data-read="sin">
          <div class="anim-readout-name">sin α</div>
          <div class="anim-readout-val" data-val="sin">0,62</div>
        </div>
        <div class="anim-readout" data-tone="tan" data-read="tan">
          <div class="anim-readout-name">tan α</div>
          <div class="anim-readout-val" data-val="tan">0,78</div>
        </div>
        <div class="anim-readout" data-tone="cot" data-read="cot">
          <div class="anim-readout-name">cot α</div>
          <div class="anim-readout-val" data-val="cot">1,28</div>
        </div>
      </div>

      <div class="anim-ctrl-row">
        <button type="button" class="anim-play-btn" data-el="play-btn">▶ Quay</button>
        <input type="range" class="anim-range" data-el="slider" min="0" max="360" step="1" value="38" aria-label="Kéo góc alpha từ 0 đến 360 độ">
        <span class="anim-angle-pill" data-el="angle-lbl">38°</span>
      </div>

      <div class="anim-presets" aria-label="Chọn nhanh góc đặc biệt">
        <button type="button" class="anim-chip" data-deg="30">30°</button>
        <button type="button" class="anim-chip" data-deg="45">45°</button>
        <button type="button" class="anim-chip" data-deg="60">60°</button>
        <button type="button" class="anim-chip" data-deg="90">90°</button>
        <button type="button" class="anim-chip" data-deg="135">135°</button>
        <button type="button" class="anim-chip" data-deg="210">210°</button>
      </div>
    `;

    const q = (sel) => host.querySelector(sel);
    const tabs = host.querySelectorAll('.anim-tab');
    const chips = host.querySelectorAll('.anim-chip');
    const layers = {
      cos: q('[data-layer="cos"]'),
      sin: q('[data-layer="sin"]'),
      tan: q('[data-layer="tan"]'),
      cot: q('[data-layer="cot"]')
    };
    const reads = {
      cos: q('[data-read="cos"]'),
      sin: q('[data-read="sin"]'),
      tan: q('[data-read="tan"]'),
      cot: q('[data-read="cot"]')
    };

    const triOmh = q('[data-el="tri-omh"]');
    const triOat = q('[data-el="tri-oat"]');
    const triObs = q('[data-el="tri-obs"]');
    const cosSeg = q('[data-el="cos-seg"]');
    const cosLbl = q('[data-el="cos-lbl"]');
    const sinSeg = q('[data-el="sin-seg"]');
    const sinProj = q('[data-el="sin-proj"]');
    const sinOy = q('[data-el="sin-oy"]');
    const sinLbl = q('[data-el="sin-lbl"]');
    const tanRay = q('[data-el="tan-ray"]');
    const tanSeg = q('[data-el="tan-seg"]');
    const tanDot = q('[data-el="tan-dot"]');
    const tanLbl = q('[data-el="tan-lbl"]');
    const cotRay = q('[data-el="cot-ray"]');
    const cotSeg = q('[data-el="cot-seg"]');
    const cotDot = q('[data-el="cot-dot"]');
    const cotLbl = q('[data-el="cot-lbl"]');
    const rightAng = q('[data-el="right-ang"]');
    const arcAlpha = q('[data-el="arc-alpha"]');
    const radiusOm = q('[data-el="radius-om"]');
    const r1Lbl = q('[data-el="r1-lbl"]');
    const ptH = q('[data-el="pt-h"]');
    const ptM = q('[data-el="pt-m"]');
    const lblM = q('[data-el="lbl-m"]');
    const undefPill = q('[data-el="undef-pill"]');
    const undefTxt = q('[data-el="undef-txt"]');
    const proofEl = q('[data-el="proof"]');
    const slider = q('[data-el="slider"]');
    const angleLbl = q('[data-el="angle-lbl"]');
    const playBtn = q('[data-el="play-btn"]');
    const valCos = q('[data-val="cos"]');
    const valSin = q('[data-val="sin"]');
    const valTan = q('[data-val="tan"]');
    const valCot = q('[data-val="cot"]');

    let deg = 38;
    let focus = 'all';
    let playing = false;
    let rafId = null;
    let lastTs = 0;

    function updateProof() {
      const info = PROOFS[focus] || PROOFS.all;
      proofEl.setAttribute('data-tone', info.tone);
      proofEl.innerHTML = info.html;
      renderMathSafe(proofEl);
    }

    function applyFocus() {
      tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.focus === focus));
      const allOn = focus === 'all';
      Object.keys(layers).forEach((k) => {
        const dimmed = !allOn && focus !== k;
        layers[k].classList.toggle('anim-dim', dimmed);
        reads[k].classList.toggle('anim-dim', dimmed);
      });
      triOmh.style.opacity = allOn || focus === 'cos' || focus === 'sin' ? '0.75' : '0.12';
      triOat.style.opacity = focus === 'tan' ? '0.85' : '0';
      triObs.style.opacity = focus === 'cot' ? '0.85' : '0';
      rightAng.classList.toggle('anim-dim', !allOn && focus !== 'cos' && focus !== 'sin');
      updateProof();
      renderGeometry();
    }

    function renderGeometry() {
      const normDeg = ((deg % 360) + 360) % 360;
      const rad = (normDeg * Math.PI) / 180;
      const c = Math.cos(rad);
      const s = Math.sin(rad);

      const mx = CX + R * c;
      const my = CY - R * s;

      /* Point M, H, Radius OM, label R=1 */
      ptM.setAttribute('cx', mx.toFixed(1));
      ptM.setAttribute('cy', my.toFixed(1));
      ptH.setAttribute('cx', mx.toFixed(1));
      ptH.setAttribute('cy', String(CY));
      radiusOm.setAttribute('x2', mx.toFixed(1));
      radiusOm.setAttribute('y2', my.toFixed(1));

      const mOffX = c >= 0 ? 9 : -15;
      const mOffY = s >= 0 ? -7 : 14;
      lblM.setAttribute('x', (mx + mOffX).toFixed(1));
      lblM.setAttribute('y', (my + mOffY).toFixed(1));

      /* R=1 label perpendicular to OM */
      const midX = CX + (R * 0.52) * c - s * 10;
      const midY = CY - (R * 0.52) * s - c * 10;
      r1Lbl.setAttribute('x', midX.toFixed(1));
      r1Lbl.setAttribute('y', midY.toFixed(1));

      /* Angle arc */
      if (normDeg > 2 && normDeg < 358) {
        const ar = 17;
        const ax = CX + ar * c;
        const ay = CY - ar * s;
        const largeArc = normDeg > 180 ? 1 : 0;
        arcAlpha.setAttribute('d', `M ${CX + ar} ${CY} A ${ar} ${ar} 0 ${largeArc} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`);
      } else {
        arcAlpha.setAttribute('d', '');
      }

      /* Triangle OMH & right-angle marker */
      triOmh.setAttribute('points', `${CX},${CY} ${mx.toFixed(1)},${CY} ${mx.toFixed(1)},${my.toFixed(1)}`);
      if (Math.abs(c) > 0.14 && Math.abs(s) > 0.14) {
        const sxDir = c > 0 ? -7 : 7;
        const syDir = s > 0 ? -7 : 7;
        rightAng.setAttribute(
          'd',
          `M ${(mx + sxDir).toFixed(1)} ${CY} L ${(mx + sxDir).toFixed(1)} ${(CY + syDir).toFixed(1)} L ${mx.toFixed(1)} ${(CY + syDir).toFixed(1)}`
        );
      } else {
        rightAng.setAttribute('d', '');
      }

      /* COS horizontal OH */
      cosSeg.setAttribute('x2', mx.toFixed(1));
      cosLbl.setAttribute('x', ((CX + mx) / 2).toFixed(1));
      cosLbl.setAttribute('y', s >= 0 ? '155' : '133');
      cosLbl.style.opacity = Math.abs(c) > 0.22 ? '1' : '0';

      /* SIN vertical MH + Oy projection */
      sinSeg.setAttribute('x1', mx.toFixed(1));
      sinSeg.setAttribute('x2', mx.toFixed(1));
      sinSeg.setAttribute('y2', my.toFixed(1));
      sinProj.setAttribute('x1', mx.toFixed(1));
      sinProj.setAttribute('y1', my.toFixed(1));
      sinProj.setAttribute('y2', my.toFixed(1));
      sinOy.setAttribute('y2', my.toFixed(1));
      sinLbl.setAttribute('x', (mx + (c >= 0 ? 7 : -25)).toFixed(1));
      sinLbl.setAttribute('y', ((CY + my) / 2 + 4).toFixed(1));
      sinLbl.style.opacity = Math.abs(s) > 0.22 ? '1' : '0';

      /* TAN on vertical tangent x = 1 (AX = 204) */
      const tanUndef = Math.abs(c) < 0.018;
      if (tanUndef) {
        tanRay.style.display = 'none';
        tanSeg.style.display = 'none';
        tanDot.style.display = 'none';
        tanLbl.style.display = 'none';
        triOat.setAttribute('points', '');
        valTan.textContent = 'K.X.Đ';
        valTan.classList.add('is-undef');
      } else {
        const tanVal = s / c;
        const tanClamp = Math.max(-1.55, Math.min(1.85, tanVal));
        const ty = CY - R * tanClamp;
        const isClamped = Math.abs(tanVal) > 1.85 || tanVal < -1.55;
        tanRay.style.display = '';
        tanSeg.style.display = '';
        tanDot.style.display = isClamped ? 'none' : '';
        tanLbl.style.display = isClamped ? 'none' : '';
        tanRay.setAttribute('x1', String(CX));
        tanRay.setAttribute('y1', String(CY));
        tanRay.setAttribute('x2', String(AX));
        tanRay.setAttribute('y2', ty.toFixed(1));
        tanSeg.setAttribute('y2', ty.toFixed(1));
        tanDot.setAttribute('cy', ty.toFixed(1));
        tanLbl.setAttribute('y', (ty + (tanClamp >= 0 ? -5 : 13)).toFixed(1));
        triOat.setAttribute('points', `${CX},${CY} ${AX},${CY} ${AX},${ty.toFixed(1)}`);
        valTan.textContent = fmtVi(tanVal, 2);
        valTan.classList.remove('is-undef');
      }

      /* COT on horizontal tangent y = 1 (BY = 78) */
      const cotUndef = Math.abs(s) < 0.018;
      if (cotUndef) {
        cotRay.style.display = 'none';
        cotSeg.style.display = 'none';
        cotDot.style.display = 'none';
        cotLbl.style.display = 'none';
        triObs.setAttribute('points', '');
        valCot.textContent = 'K.X.Đ';
        valCot.classList.add('is-undef');
      } else {
        const cotVal = c / s;
        const cotClamp = Math.max(-1.95, Math.min(2.75, cotVal));
        const sx = CX + R * cotClamp;
        const isClamped = cotVal > 2.75 || cotVal < -1.95;
        cotRay.style.display = '';
        cotSeg.style.display = '';
        cotDot.style.display = isClamped ? 'none' : '';
        cotLbl.style.display = isClamped ? 'none' : '';
        cotRay.setAttribute('x1', String(CX));
        cotRay.setAttribute('y1', String(CY));
        cotRay.setAttribute('x2', sx.toFixed(1));
        cotRay.setAttribute('y2', String(BY));
        cotSeg.setAttribute('x2', sx.toFixed(1));
        cotDot.setAttribute('cx', sx.toFixed(1));
        cotLbl.setAttribute('x', sx.toFixed(1));
        triObs.setAttribute('points', `${CX},${CY} ${CX},${BY} ${sx.toFixed(1)},${BY}`);
        valCot.textContent = fmtVi(cotVal, 2);
        valCot.classList.remove('is-undef');
      }

      /* Undefined status banner when parallel to tangent */
      if (tanUndef && (focus === 'all' || focus === 'tan')) {
        undefPill.style.display = '';
        undefTxt.textContent = 'OM ∥ trục tan (x=1) → tan K.X.Đ!';
      } else if (cotUndef && (focus === 'all' || focus === 'cot')) {
        undefPill.style.display = '';
        undefTxt.textContent = 'OM ∥ trục cot (y=1) → cot K.X.Đ!';
      } else {
        undefPill.style.display = 'none';
      }

      /* Numeric readouts & slider sync */
      valCos.textContent = fmtVi(c, 2);
      valSin.textContent = fmtVi(s, 2);
      const rounded = Math.round(normDeg);
      slider.value = String(rounded);
      angleLbl.textContent = `${rounded}°`;
      chips.forEach((ch) => ch.classList.toggle('is-active', Number(ch.dataset.deg) === rounded));
    }

    function stopAnim() {
      playing = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      playBtn.textContent = '▶ Quay';
    }

    function tick(ts) {
      if (!playing) return;
      if (lastTs) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        deg = (deg + 32 * dt) % 360;
        renderGeometry();
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    }

    function startAnim() {
      if (playing) return;
      playing = true;
      lastTs = 0;
      playBtn.textContent = '⏸ Dừng';
      rafId = requestAnimationFrame(tick);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        focus = tab.dataset.focus || 'all';
        applyFocus();
      });
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        stopAnim();
        deg = Number(chip.dataset.deg || 0);
        renderGeometry();
      });
    });

    slider.addEventListener('input', () => {
      stopAnim();
      deg = Number(slider.value);
      renderGeometry();
    });

    playBtn.addEventListener('click', () => {
      if (playing) stopAnim();
      else startAnim();
    });

    applyFocus();
    activeCleanups.push(stopAnim);
  }

  /* ========================================================================
     2. SLIDE 9 — WAVE LAB: ROTATING CIRCLE DRAWS sin x & cos x IN REAL TIME
     ======================================================================== */
  function mountWaveLab(host) {
    const CX = 52;
    const CY = 82;
    const R = 36;
    const WX0 = 114;
    const WW = 208; // x from 114 to 322

    function buildWavePath(fn, maxDeg) {
      const steps = Math.max(2, Math.ceil(maxDeg / 3));
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const aDeg = (i / steps) * maxDeg;
        const rad = (aDeg * Math.PI) / 180;
        const x = WX0 + (aDeg / 360) * WW;
        const y = CY - R * fn(rad);
        d += (i === 0 ? 'M ' : ' L ') + `${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    }

    const fullSinGuide = buildWavePath(Math.sin, 360);
    const fullCosGuide = buildWavePath(Math.cos, 360);

    host.innerHTML = `
      <div class="anim-tabs" role="tablist" aria-label="Chọn đồ thị sóng">
        <button type="button" class="anim-tab is-active" data-mode="sin" data-tone="cos">y = sin x</button>
        <button type="button" class="anim-tab" data-mode="cos" data-tone="sin">y = cos x</button>
        <button type="button" class="anim-tab" data-mode="both" data-tone="all">Cả 2 sóng</button>
      </div>

      <div class="anim-stage">
        <svg viewBox="0 0 340 166" role="img" aria-label="Mô phỏng đường tròn quay vẽ trực tiếp đồ thị sóng sin x và cos x">
          <!-- Horizontal bounds +1 / -1 & axis -->
          <line x1="16" y1="46" x2="328" y2="46" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="16" y1="118" x2="328" y2="118" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="4 3" />
          <line x1="12" y1="82" x2="330" y2="82" stroke="var(--svg-muted)" stroke-width="1.2" />
          <line x1="52" y1="126" x2="52" y2="36" stroke="var(--svg-muted)" stroke-width="1.1" />
          <line x1="114" y1="130" x2="114" y2="32" stroke="var(--svg-muted)" stroke-width="1.3" />

          <text x="108" y="49" font-size="10" font-weight="700" fill="var(--svg-muted)" text-anchor="end">1</text>
          <text x="108" y="121" font-size="10" font-weight="700" fill="var(--svg-muted)" text-anchor="end">−1</text>
          <text x="114" y="142" font-size="10" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">0</text>
          <text x="166" y="142" font-size="10" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">π/2</text>
          <text x="218" y="142" font-size="10" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">π</text>
          <text x="270" y="142" font-size="10" font-weight="600" fill="var(--svg-muted)" text-anchor="middle">3π/2</text>
          <text x="322" y="142" font-size="10.5" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">2π</text>
          <text x="218" y="158" font-size="10.5" font-weight="700" fill="var(--svg-accent)" text-anchor="middle">1 vòng quay = 1 chu kì T = 2π</text>

          <!-- Left unit circle -->
          <circle cx="52" cy="82" r="36" fill="none" stroke="var(--svg-ink)" stroke-width="1.5" />
          <line data-el="w-radius" x1="52" y1="82" x2="88" y2="82" stroke="var(--svg-ink)" stroke-width="1.8" />
          <line data-el="w-sin-bar" x1="88" y1="82" x2="88" y2="82" stroke="var(--svg-accent)" stroke-width="2.6" />
          <line data-el="w-cos-bar" x1="52" y1="82" x2="88" y2="82" stroke="var(--svg-warn)" stroke-width="2.6" />

          <!-- Faint guide curves -->
          <path data-el="guide-sin" d="${fullSinGuide}" fill="none" stroke="var(--svg-accent)" stroke-width="1.4" opacity="0.2" />
          <path data-el="guide-cos" d="${fullCosGuide}" fill="none" stroke="var(--svg-warn)" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.2" />

          <!-- Live drawn wave curves -->
          <path data-el="live-sin" d="" fill="none" stroke="var(--svg-accent)" stroke-width="2.6" stroke-linecap="round" />
          <path data-el="live-cos" d="" fill="none" stroke="var(--svg-warn)" stroke-width="2.2" stroke-dasharray="5 3" stroke-linecap="round" />

          <!-- Horizontal projection connector from circle M to wave sin point -->
          <line data-el="w-conn" x1="88" y1="82" x2="114" y2="82" stroke="var(--svg-accent)" stroke-width="1.3" stroke-dasharray="3 3" />

          <!-- Moving dots -->
          <circle data-el="w-dot-m" cx="88" cy="82" r="4.2" fill="var(--svg-ink)" stroke="var(--svg-fill)" stroke-width="1.4" />
          <circle data-el="w-dot-sin" cx="114" cy="82" r="4.2" fill="var(--svg-accent)" />
          <circle data-el="w-dot-cos" cx="114" cy="46" r="4" fill="var(--svg-warn)" />

          <!-- Legend -->
          <text x="52" y="24" font-size="10" font-weight="800" fill="var(--svg-muted)" text-anchor="middle">Vòng tròn quay</text>
          <text x="220" y="24" font-size="10" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">Độ cao M vẽ thành sóng</text>
        </svg>
      </div>

      <div class="anim-ctrl-row">
        <button type="button" class="anim-play-btn" data-el="w-play">▶ Chạy sóng</button>
        <input type="range" class="anim-range" data-el="w-slider" min="0" max="360" step="1" value="135" aria-label="Kéo góc quay từ 0 đến 360 độ">
        <span class="anim-angle-pill" data-el="w-deg">135°</span>
      </div>
    `;

    const q = (sel) => host.querySelector(sel);
    const tabs = host.querySelectorAll('.anim-tab');
    const wRadius = q('[data-el="w-radius"]');
    const wSinBar = q('[data-el="w-sin-bar"]');
    const wCosBar = q('[data-el="w-cos-bar"]');
    const guideSin = q('[data-el="guide-sin"]');
    const guideCos = q('[data-el="guide-cos"]');
    const liveSin = q('[data-el="live-sin"]');
    const liveCos = q('[data-el="live-cos"]');
    const wConn = q('[data-el="w-conn"]');
    const dotM = q('[data-el="w-dot-m"]');
    const dotSin = q('[data-el="w-dot-sin"]');
    const dotCos = q('[data-el="w-dot-cos"]');
    const playBtn = q('[data-el="w-play"]');
    const slider = q('[data-el="w-slider"]');
    const degLbl = q('[data-el="w-deg"]');

    let mode = 'sin';
    let deg = 135;
    let playing = false;
    let rafId = null;
    let lastTs = 0;

    function draw() {
      const d = Math.max(0, Math.min(360, deg));
      const rad = (d * Math.PI) / 180;
      const c = Math.cos(rad);
      const s = Math.sin(rad);

      const mx = CX + R * c;
      const my = CY - R * s;
      const wx = WX0 + (d / 360) * WW;
      const wySin = CY - R * s;
      const wyCos = CY - R * c;

      wRadius.setAttribute('x2', mx.toFixed(1));
      wRadius.setAttribute('y2', my.toFixed(1));
      dotM.setAttribute('cx', mx.toFixed(1));
      dotM.setAttribute('cy', my.toFixed(1));

      wSinBar.setAttribute('x1', mx.toFixed(1));
      wSinBar.setAttribute('x2', mx.toFixed(1));
      wSinBar.setAttribute('y2', my.toFixed(1));
      wCosBar.setAttribute('x2', mx.toFixed(1));

      const showSin = mode === 'sin' || mode === 'both';
      const showCos = mode === 'cos' || mode === 'both';

      guideSin.style.display = showSin ? '' : 'none';
      liveSin.style.display = showSin ? '' : 'none';
      dotSin.style.display = showSin ? '' : 'none';
      wSinBar.style.display = showSin ? '' : 'none';
      wConn.style.display = showSin ? '' : 'none';

      guideCos.style.display = showCos ? '' : 'none';
      liveCos.style.display = showCos ? '' : 'none';
      dotCos.style.display = showCos ? '' : 'none';
      wCosBar.style.display = showCos ? '' : 'none';

      if (showSin) {
        liveSin.setAttribute('d', d > 0 ? buildWavePath(Math.sin, d) : '');
        dotSin.setAttribute('cx', wx.toFixed(1));
        dotSin.setAttribute('cy', wySin.toFixed(1));
        wConn.setAttribute('x1', mx.toFixed(1));
        wConn.setAttribute('y1', my.toFixed(1));
        wConn.setAttribute('x2', wx.toFixed(1));
        wConn.setAttribute('y2', wySin.toFixed(1));
      }

      if (showCos) {
        liveCos.setAttribute('d', d > 0 ? buildWavePath(Math.cos, d) : '');
        dotCos.setAttribute('cx', wx.toFixed(1));
        dotCos.setAttribute('cy', wyCos.toFixed(1));
      }

      const rDeg = Math.round(d);
      slider.value = String(rDeg);
      degLbl.textContent = `${rDeg}°`;
    }

    function stop() {
      playing = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      playBtn.textContent = '▶ Chạy sóng';
    }

    function tick(ts) {
      if (!playing) return;
      if (lastTs) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        deg = (deg + 58 * dt) % 360;
        draw();
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (playing) return;
      playing = true;
      lastTs = 0;
      playBtn.textContent = '⏸ Dừng';
      rafId = requestAnimationFrame(tick);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        mode = tab.dataset.mode || 'sin';
        tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.mode === mode));
        draw();
      });
    });

    slider.addEventListener('input', () => {
      stop();
      deg = Number(slider.value);
      draw();
    });

    playBtn.addEventListener('click', () => {
      if (playing) stop();
      else start();
    });

    draw();
    if (!prefersReducedMotion()) {
      start();
    }
    activeCleanups.push(stop);
  }

  /* ========================================================================
     3. SLIDE 15 — BOUNCE LAB: GEOMETRIC SERIES CONVERGING TO 36 m
     ======================================================================== */
  function mountBounceLab(host) {
    const GROUND_Y = 122;
    const SCALE = 100 / 12; // 12m = 100px (y = 22..122)

    /* Legs: initial drop (12m) + 6 decreasing parabolic bounces (6, 3, 1.5, 0.75, 0.375, 0.1875) */
    const LEGS = [
      { type: 'drop', x0: 28, x1: 54, h: 12, dist: 12, dur: 0.62, lbl: '12m' },
      { type: 'arc', x0: 54, x1: 136, h: 6, dist: 12, dur: 0.88, lbl: '6m' },
      { type: 'arc', x0: 136, x1: 198, h: 3, dist: 6, dur: 0.64, lbl: '3m' },
      { type: 'arc', x0: 198, x1: 244, h: 1.5, dist: 3, dur: 0.46, lbl: '1,5m' },
      { type: 'arc', x0: 244, x1: 277, h: 0.75, dist: 1.5, dur: 0.34, lbl: '' },
      { type: 'arc', x0: 277, x1: 300, h: 0.375, dist: 0.75, dur: 0.25, lbl: '' },
      { type: 'arc', x0: 300, x1: 318, h: 0.1875, dist: 0.75, dur: 0.2, lbl: '' } // tail rounds cleanly to 36.0m limit
    ];

    function sampleLeg(leg, u) {
      const x = leg.x0 + (leg.x1 - leg.x0) * u;
      let y;
      if (leg.type === 'drop') {
        y = GROUND_Y - leg.h * SCALE * (1 - u * u);
      } else {
        y = GROUND_Y - leg.h * SCALE * (4 * u * (1 - u));
      }
      return { x, y };
    }

    /* Prebuild full path points for progressive trail drawing */
    const samples = [];
    let cumDist = 0;
    let cumTime = 0;
    LEGS.forEach((leg, li) => {
      const N = 20;
      for (let i = 0; i <= N; i++) {
        if (li > 0 && i === 0) continue;
        const u = i / N;
        const pt = sampleLeg(leg, u);
        samples.push({
          t: cumTime + leg.dur * u,
          x: pt.x,
          y: pt.y,
          dist: cumDist + leg.dist * u,
          legIdx: li,
          u
        });
      }
      cumDist += leg.dist;
      cumTime += leg.dur;
    });
    const TOTAL_TIME = cumTime;

    function pathUpTo(count) {
      let d = '';
      for (let i = 0; i < count; i++) {
        const p = samples[i];
        d += (i === 0 ? 'M ' : ' L ') + `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }
      return d;
    }

    host.innerHTML = `
      <div class="anim-stage">
        <svg viewBox="0 0 340 144" role="img" aria-label="Mô phỏng quả bóng thả từ 12m nảy nhỏ dần và tổng quãng đường hội tụ về 36m">
          <!-- Ground -->
          <line x1="14" y1="122" x2="328" y2="122" stroke="var(--svg-ink)" stroke-width="1.6" />
          <line x1="28" y1="22" x2="28" y2="122" stroke="var(--svg-grid)" stroke-width="1" stroke-dasharray="3 3" />

          <!-- Subtle full guide trajectory -->
          <path d="${pathUpTo(samples.length)}" fill="none" stroke="var(--svg-grid)" stroke-width="1.3" stroke-dasharray="3 3" />

          <!-- Live drawn trajectory -->
          <path data-el="b-trail" d="" fill="none" stroke="var(--svg-accent)" stroke-width="2.2" stroke-linecap="round" />

          <!-- Peak labels -->
          <text data-peak="0" x="18" y="25" font-size="10.5" font-weight="800" fill="var(--svg-accent)">12m</text>
          <text data-peak="1" x="95" y="64" font-size="10.5" font-weight="800" fill="var(--svg-warn)" text-anchor="middle" opacity="0">6m (×2)</text>
          <text data-peak="2" x="167" y="90" font-size="10" font-weight="800" fill="var(--svg-warn)" text-anchor="middle" opacity="0">3m (×2)</text>
          <text data-peak="3" x="221" y="103" font-size="9.5" font-weight="700" fill="var(--svg-muted)" text-anchor="middle" opacity="0">1,5m</text>
          <text data-peak="6" x="316" y="108" font-size="10.5" font-weight="800" fill="var(--svg-ok)" text-anchor="end" opacity="0">→ 36 m!</text>

          <!-- Ball -->
          <circle data-el="b-ball" cx="28" cy="22" r="5.5" fill="var(--svg-warn)" stroke="var(--svg-fill)" stroke-width="1.6" />

          <text x="170" y="137" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="middle">Rơi đầu 12m + 2×(6 + 3 + 1,5 + …) → S = 36 m</text>
        </svg>
      </div>

      <div class="anim-status-bar">
        <button type="button" class="anim-play-btn" data-el="b-play">▶ Thả bóng</button>
        <span class="anim-metric" data-el="b-dist">Quãng đường: 0,0 / 36 m</span>
      </div>
    `;

    const q = (sel) => host.querySelector(sel);
    const trail = q('[data-el="b-trail"]');
    const ball = q('[data-el="b-ball"]');
    const distEl = q('[data-el="b-dist"]');
    const playBtn = q('[data-el="b-play"]');
    const peaks = {
      1: q('[data-peak="1"]'),
      2: q('[data-peak="2"]'),
      3: q('[data-peak="3"]'),
      6: q('[data-peak="6"]')
    };

    let rafId = null;
    let startTime = 0;

    function renderAtTime(elapsed) {
      const clamped = Math.max(0, Math.min(TOTAL_TIME, elapsed));
      let idx = 0;
      while (idx < samples.length - 1 && samples[idx + 1].t <= clamped) {
        idx++;
      }
      const cur = samples[idx];
      trail.setAttribute('d', pathUpTo(idx + 1));
      ball.setAttribute('cx', cur.x.toFixed(1));
      ball.setAttribute('cy', cur.y.toFixed(1));

      const isDone = clamped >= TOTAL_TIME - 0.005;
      const shownDist = isDone ? 36 : cur.dist;
      distEl.textContent = isDone
        ? 'Quãng đường: 36,0 m (Hội tụ!)'
        : `Quãng đường: ${fmtVi(shownDist, 1)} / 36 m`;

      if (peaks[1]) peaks[1].setAttribute('opacity', cur.legIdx > 1 || (cur.legIdx === 1 && cur.u >= 0.45) ? '1' : '0');
      if (peaks[2]) peaks[2].setAttribute('opacity', cur.legIdx > 2 || (cur.legIdx === 2 && cur.u >= 0.45) ? '1' : '0');
      if (peaks[3]) peaks[3].setAttribute('opacity', cur.legIdx > 3 || (cur.legIdx === 3 && cur.u >= 0.45) ? '1' : '0');
      if (peaks[6]) peaks[6].setAttribute('opacity', isDone ? '1' : '0');
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function playOnce() {
      stop();
      if (prefersReducedMotion()) {
        renderAtTime(TOTAL_TIME);
        playBtn.textContent = '↺ Thả lại';
        return;
      }
      playBtn.textContent = '↺ Thả lại';
      startTime = performance.now();
      function step(now) {
        const elapsed = (now - startTime) / 1000;
        renderAtTime(elapsed);
        if (elapsed < TOTAL_TIME) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = null;
        }
      }
      rafId = requestAnimationFrame(step);
    }

    playBtn.addEventListener('click', playOnce);

    if (prefersReducedMotion()) {
      renderAtTime(TOTAL_TIME);
      playBtn.textContent = '↺ Thả lại';
    } else {
      playOnce();
    }

    activeCleanups.push(stop);
  }

  /* ========================================================================
     4. SLIDE 19 — MODE LAB: STAGED HISTOGRAM + DIAGONAL INTERSECTION REVEAL
     ======================================================================== */
  function mountModeLab(host) {
    host.innerHTML = `
      <div class="anim-stage">
        <svg viewBox="0 0 340 162" role="img" aria-label="Hoạt họa từng bước dựng cột tần số và hai đường chéo xác định Mốt Mo">
          <line x1="36" y1="130" x2="320" y2="130" stroke="var(--svg-muted)" stroke-width="1.4" />
          <line x1="36" y1="130" x2="36" y2="18" stroke="var(--svg-muted)" stroke-width="1.4" />
          <text x="28" y="22" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="end">n</text>

          <!-- 5 Bars growing from baseline y=130 -->
          <rect class="mode-bar" data-bar="0" x="52" y="96" width="52" height="34" rx="3" fill="var(--svg-grid)" opacity="0.55" stroke="var(--svg-muted)" stroke-width="1" />
          <rect class="mode-bar" data-bar="1" x="104" y="68" width="52" height="62" rx="3" fill="var(--svg-grid)" opacity="0.82" stroke="var(--svg-muted)" stroke-width="1.2" />
          <rect class="mode-bar" data-bar="2" x="156" y="28" width="60" height="102" rx="3" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="2.2" />
          <rect class="mode-bar" data-bar="3" x="216" y="80" width="52" height="50" rx="3" fill="var(--svg-grid)" opacity="0.82" stroke="var(--svg-muted)" stroke-width="1.2" />
          <rect class="mode-bar" data-bar="4" x="268" y="106" width="42" height="24" rx="3" fill="var(--svg-grid)" opacity="0.55" stroke="var(--svg-muted)" stroke-width="1" />

          <!-- Bar labels -->
          <text class="mode-fade" data-stage="lbl" x="130" y="62" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">nₘ₋₁</text>
          <text class="mode-fade" data-stage="peak" x="186" y="20" font-size="11.5" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">nₘ (Cao nhất)</text>
          <text class="mode-fade" data-stage="lbl" x="242" y="74" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">nₘ₊₁</text>

          <!-- 2 Diagonals drawn via stroke-dashoffset -->
          <path class="mode-draw-line" data-stage="diag1" d="M 156 68 L 216 28" pathLength="1" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" stroke-dasharray="1" />
          <path class="mode-draw-line" data-stage="diag2" d="M 156 28 L 216 80" pathLength="1" fill="none" stroke="var(--svg-warn)" stroke-width="1.8" stroke-dasharray="1" />

          <!-- Intersection + vertical drop to Mo -->
          <circle class="mode-fade" data-stage="drop" cx="182" cy="51" r="3.8" fill="var(--svg-warn)" />
          <path class="mode-draw-line" data-stage="dropLine" d="M 182 51 L 182 130" pathLength="1" fill="none" stroke="var(--svg-warn)" stroke-width="2" />
          <circle class="mode-fade" data-stage="mo" cx="182" cy="130" r="3.8" fill="var(--svg-warn)" />

          <text x="156" y="145" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">uₘ</text>
          <text class="mode-fade" data-stage="mo" x="182" y="155" font-size="12" font-weight="800" fill="var(--svg-warn)" text-anchor="middle">Mₒ</text>
          <text x="216" y="145" font-size="11" font-weight="700" fill="var(--svg-ink)" text-anchor="middle">uₘ₊₁</text>
        </svg>
      </div>

      <div class="anim-status-bar">
        <button type="button" class="anim-play-btn" data-el="m-replay">▶ Xem lại cách dựng Mₒ</button>
        <span class="anim-metric" data-el="m-step">4 bước: Cột → Đỉnh → Chéo → Mₒ</span>
      </div>
    `;

    const bars = host.querySelectorAll('.mode-bar');
    const lbls = host.querySelectorAll('[data-stage="lbl"]');
    const peak = host.querySelector('[data-stage="peak"]');
    const diag1 = host.querySelector('[data-stage="diag1"]');
    const diag2 = host.querySelector('[data-stage="diag2"]');
    const dropDot = host.querySelector('[data-stage="drop"]');
    const dropLine = host.querySelector('[data-stage="dropLine"]');
    const moEls = host.querySelectorAll('[data-stage="mo"]');
    const replayBtn = host.querySelector('[data-el="m-replay"]');
    const stepText = host.querySelector('[data-el="m-step"]');

    const timers = [];

    function clearTimers() {
      while (timers.length) clearTimeout(timers.pop());
    }

    function showFinalInstant() {
      bars.forEach((b) => b.classList.add('is-shown'));
      lbls.forEach((el) => el.classList.add('is-shown'));
      peak.classList.add('is-shown');
      diag1.classList.add('is-drawn');
      diag2.classList.add('is-drawn');
      dropDot.classList.add('is-shown');
      dropLine.classList.add('is-drawn');
      moEls.forEach((el) => el.classList.add('is-shown'));
      stepText.textContent = 'Mₒ nằm trong cột cao nhất [uₘ; uₘ₊₁)';
    }

    function playSequence() {
      clearTimers();
      if (prefersReducedMotion()) {
        showFinalInstant();
        return;
      }

      /* Reset cleanly */
      bars.forEach((b) => b.classList.remove('is-shown'));
      lbls.forEach((el) => el.classList.remove('is-shown'));
      peak.classList.remove('is-shown');
      diag1.classList.remove('is-drawn');
      diag2.classList.remove('is-drawn');
      dropDot.classList.remove('is-shown');
      dropLine.classList.remove('is-drawn');
      moEls.forEach((el) => el.classList.remove('is-shown'));
      stepText.textContent = 'Bước 1: Dựng 5 cột tần số…';

      /* Stage 1: Staggered bars (70ms apart) */
      bars.forEach((bar, i) => {
        timers.push(setTimeout(() => bar.classList.add('is-shown'), 60 + i * 70));
      });

      /* Stage 2: Highlight tallest bar + neighbor labels */
      timers.push(setTimeout(() => {
        lbls.forEach((el) => el.classList.add('is-shown'));
        peak.classList.add('is-shown');
        stepText.textContent = 'Bước 2: Chọn cột cao nhất nₘ';
      }, 480));

      /* Stage 3: Draw 2 diagonal cross lines */
      timers.push(setTimeout(() => {
        diag1.classList.add('is-drawn');
        stepText.textContent = 'Bước 3: Nối 2 đường chéo tới cột kề';
      }, 860));
      timers.push(setTimeout(() => {
        diag2.classList.add('is-drawn');
      }, 1180));

      /* Stage 4: Drop vertical line to Mo */
      timers.push(setTimeout(() => {
        dropDot.classList.add('is-shown');
        dropLine.classList.add('is-drawn');
        stepText.textContent = 'Bước 4: Gióng xuống ra ngay Mₒ!';
      }, 1580));
      timers.push(setTimeout(() => {
        moEls.forEach((el) => el.classList.add('is-shown'));
      }, 1900));
    }

    replayBtn.addEventListener('click', playSequence);
    playSequence();
    activeCleanups.push(clearTimers);
  }

  /* ========================================================================
     5. SLIDE 33 — LIMIT / CONTINUITY LAB: CONTINUOUS vs DISCONTINUOUS HOLE
     ======================================================================== */
  function mountLimitLab(host) {
    const mapX = (x) => 54 + x * 64;   // x: 0..4 -> 54..310
    const mapY = (y) => 128 - y * 17;  // y: 0..6 -> 128..26

    host.innerHTML = `
      <div class="anim-tabs" role="tablist" aria-label="Chọn trạng thái hàm tại x = 2">
        <button type="button" class="anim-tab is-active" data-cont="yes" data-tone="tan">Lấp lỗ: f(2) = 4 (Liên tục ✓)</button>
        <button type="button" class="anim-tab" data-cont="no" data-tone="sin">Lệch điểm: f(2) = 2 (Gián đoạn ✗)</button>
      </div>

      <div class="anim-stage">
        <svg viewBox="0 0 340 154" role="img" aria-label="Mô phỏng hàm liên tục vẽ một nét tại x=2 so với hàm gián đoạn bị lệch điểm">
          <defs>
            <marker id="lm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-muted)" />
            </marker>
          </defs>

          <!-- Axes -->
          <line x1="30" y1="128" x2="322" y2="128" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#lm-arr)" />
          <line x1="54" y1="142" x2="54" y2="14" stroke="var(--svg-muted)" stroke-width="1.3" marker-end="url(#lm-arr)" />
          <text x="322" y="141" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="end">x</text>
          <text x="61" y="21" font-size="10.5" font-weight="700" fill="var(--svg-muted)">y</text>

          <!-- Guides for x0 = 2, y = 4, y = 2 -->
          <line x1="182" y1="60" x2="182" y2="128" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="4 3" />
          <line x1="54" y1="60" x2="182" y2="60" stroke="var(--svg-grid)" stroke-width="1.2" stroke-dasharray="4 3" />
          <line data-el="jump-guide" x1="54" y1="94" x2="182" y2="94" stroke="var(--svg-danger)" stroke-width="1.1" stroke-dasharray="3 3" opacity="0" />

          <text x="182" y="142" font-size="11" font-weight="800" fill="var(--svg-accent)" text-anchor="middle">x₀ = 2</text>
          <text x="46" y="64" font-size="11" font-weight="800" fill="var(--svg-ok)" text-anchor="end">4</text>
          <text x="46" y="98" font-size="10.5" font-weight="700" fill="var(--svg-muted)" text-anchor="end">2</text>

          <!-- Line y = x + 2 (x from 0.2 to 3.8) -->
          <line x1="${mapX(0.2)}" y1="${mapY(2.2)}" x2="${mapX(3.8)}" y2="${mapY(5.8)}" stroke="var(--svg-accent)" stroke-width="2.6" stroke-linecap="round" />
          <text x="276" y="34" font-size="10.5" font-weight="700" fill="var(--svg-accent)">y = x + 2</text>

          <!-- Special point at x0 = 2: continuous fill vs hollow hole + jumped dot -->
          <circle data-el="pt-cont" cx="182" cy="60" r="5.2" fill="var(--svg-ok)" stroke="var(--svg-fill)" stroke-width="1.6" />
          <circle data-el="pt-hole" cx="182" cy="60" r="5.2" fill="var(--svg-fill)" stroke="var(--svg-danger)" stroke-width="2.2" style="display:none" />
          <circle data-el="pt-jump" cx="182" cy="94" r="5" fill="var(--svg-danger)" stroke="var(--svg-fill)" stroke-width="1.6" style="display:none" />
          <text data-el="lbl-jump" x="192" y="98" font-size="10.5" font-weight="800" fill="var(--svg-danger)" style="display:none">f(2) = 2 (lệch!)</text>

          <!-- Moving probe dot + guide lines -->
          <line data-el="probe-vx" x1="127" y1="74" x2="127" y2="128" stroke="var(--svg-warn)" stroke-width="1.2" stroke-dasharray="3 2" />
          <line data-el="probe-hy" x1="54" y1="74" x2="127" y2="74" stroke="var(--svg-warn)" stroke-width="1.2" stroke-dasharray="3 2" />
          <circle data-el="probe-dot" cx="127" cy="74" r="4.6" fill="var(--svg-warn)" stroke="var(--svg-fill)" stroke-width="1.5" />
        </svg>
      </div>

      <div class="anim-proof" data-el="lm-proof" data-tone="tan"></div>

      <div class="anim-ctrl-row">
        <button type="button" class="anim-play-btn" data-el="lm-play">▶ Chạy x → 2</button>
        <input type="range" class="anim-range" data-el="lm-slider" min="0.5" max="3.5" step="0.05" value="1.15" aria-label="Kéo giá trị x tiến tới 2">
        <span class="anim-angle-pill" data-el="lm-read">x=1,15</span>
      </div>
    `;

    const q = (sel) => host.querySelector(sel);
    const tabs = host.querySelectorAll('.anim-tab');
    const ptCont = q('[data-el="pt-cont"]');
    const ptHole = q('[data-el="pt-hole"]');
    const ptJump = q('[data-el="pt-jump"]');
    const lblJump = q('[data-el="lbl-jump"]');
    const jumpGuide = q('[data-el="jump-guide"]');
    const probeVx = q('[data-el="probe-vx"]');
    const probeHy = q('[data-el="probe-hy"]');
    const probeDot = q('[data-el="probe-dot"]');
    const proofEl = q('[data-el="lm-proof"]');
    const playBtn = q('[data-el="lm-play"]');
    const slider = q('[data-el="lm-slider"]');
    const readEl = q('[data-el="lm-read"]');

    let isContinuous = true;
    let xVal = 1.15;
    let rafId = null;

    function updateModeUi() {
      tabs.forEach((t) => t.classList.toggle('is-active', (t.dataset.cont === 'yes') === isContinuous));
      ptCont.style.display = isContinuous ? '' : 'none';
      ptHole.style.display = isContinuous ? 'none' : '';
      ptJump.style.display = isContinuous ? 'none' : '';
      lblJump.style.display = isContinuous ? 'none' : '';
      jumpGuide.setAttribute('opacity', isContinuous ? '0' : '0.8');

      if (isContinuous) {
        proofEl.setAttribute('data-tone', 'tan');
        proofEl.innerHTML = String.raw`<strong>Liên tục ✓</strong> Khi $x \to 2$, $f(x) \to 4 = f(2)$ — điểm chạm khít lỗ tròn, <strong>vẽ 1 nét không nhấc bút</strong>!`;
      } else {
        proofEl.setAttribute('data-tone', 'danger');
        proofEl.innerHTML = String.raw`<strong>Gián đoạn ✗</strong> Hai bên cùng tiến tới $\lim\limits_{x\to 2} f(x) = 4$, nhưng $f(2) = 2 \ne 4$ — <strong>hở lỗ, phải nhấc bút</strong>!`;
      }
      renderMathSafe(proofEl);
      drawProbe();
    }

    function drawProbe() {
      const atTwo = Math.abs(xVal - 2) < 0.025;
      const yVal = atTwo ? (isContinuous ? 4 : 2) : xVal + 2;
      const px = mapX(xVal);
      const py = mapY(yVal);

      probeDot.setAttribute('cx', px.toFixed(1));
      probeDot.setAttribute('cy', py.toFixed(1));
      probeVx.setAttribute('x1', px.toFixed(1));
      probeVx.setAttribute('x2', px.toFixed(1));
      probeVx.setAttribute('y1', py.toFixed(1));
      probeHy.setAttribute('x2', px.toFixed(1));
      probeHy.setAttribute('y1', py.toFixed(1));
      probeHy.setAttribute('y2', py.toFixed(1));

      slider.value = xVal.toFixed(2);
      readEl.textContent = `x=${fmtVi(xVal, 2)} · y=${fmtVi(yVal, 2)}`;
    }

    function stopGlide() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      playBtn.textContent = '▶ Chạy x → 2';
    }

    function runGlide() {
      stopGlide();
      if (prefersReducedMotion()) {
        xVal = 2.0;
        drawProbe();
        return;
      }
      playBtn.textContent = '⏸ Dừng';
      const t0 = performance.now();
      const DUR = 2600; // 1.3s from left (0.6->2), 1.3s from right (3.4->2)
      function step(now) {
        const el = now - t0;
        if (el < DUR / 2) {
          const k = el / (DUR / 2);
          const e = 1 - Math.pow(1 - k, 3);
          xVal = 0.6 + (2.0 - 0.6) * e;
          drawProbe();
          rafId = requestAnimationFrame(step);
        } else if (el < DUR) {
          const k = (el - DUR / 2) / (DUR / 2);
          const e = 1 - Math.pow(1 - k, 3);
          xVal = 3.4 - (3.4 - 2.0) * e;
          drawProbe();
          rafId = requestAnimationFrame(step);
        } else {
          xVal = 2.0;
          drawProbe();
          stopGlide();
        }
      }
      rafId = requestAnimationFrame(step);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        isContinuous = tab.dataset.cont === 'yes';
        updateModeUi();
      });
    });

    slider.addEventListener('input', () => {
      stopGlide();
      xVal = Number(slider.value);
      drawProbe();
    });

    playBtn.addEventListener('click', () => {
      if (rafId) stopGlide();
      else runGlide();
    });

    updateModeUi();
    activeCleanups.push(stopGlide);
  }

  /* ========================================================================
     PUBLIC API: window.SlideAnimations.mount(containerEl) / unmount()
     ======================================================================== */
  function mount(containerEl) {
    unmount();
    if (!containerEl) return;

    containerEl.querySelectorAll('[data-anim]').forEach((host) => {
      const type = host.dataset.anim;
      if (type === 'trig-lab') mountTrigLab(host);
      else if (type === 'wave-lab') mountWaveLab(host);
      else if (type === 'bounce-lab') mountBounceLab(host);
      else if (type === 'mode-lab') mountModeLab(host);
      else if (type === 'limit-lab') mountLimitLab(host);
    });
  }

  window.SlideAnimations = { mount, unmount };
})();
