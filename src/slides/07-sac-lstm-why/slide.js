// ─────────────────────────────────────────────────────────────────────────────
// Slide 07 — چرا SAC + LSTM؟
// 7 click-through steps before advancing
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<div class="slide-canvas sl-slide" dir="rtl">

  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <div class="sl-num">۰۷</div>

  <!-- ── HEADER ─────────────────────────────────────────────── -->
  <div class="sl-header" id="sl-hdr">
    <span class="sl-tag">انتخاب الگوریتم</span>
    <h2 class="sl-title">چرا <span class="sl-hl-teal">SAC</span> + <span class="sl-hl-amber">LSTM</span>؟</h2>
    <div class="sl-rule" id="sl-rule"></div>
  </div>

  <!-- ══════════════════════════════════════════════════════════
       LEFT COLUMN — WHY SAC
  ══════════════════════════════════════════════════════════ -->
  <div class="sl-left" id="sl-left">

    <!-- Section label -->
    <div class="sl-section-label teal-label" id="sl-sac-label" style="opacity:0">
      <span class="sl-section-icon">⚡</span> چرا SAC؟
    </div>

    <!-- Algorithm comparison table -->
    <div class="sl-table-wrap" id="sl-table-wrap" style="opacity:0;transform:translateY(12px)">
      <table class="sl-table">
        <thead>
          <tr>
            <th>الگوریتم</th>
            <th>فضای پیوسته</th>
            <th>Off-Policy</th>
            <th>اکتشاف خودکار</th>
            <th>پایداری</th>
          </tr>
        </thead>
        <tbody id="sl-tbody">
          <tr class="sl-row" id="sl-row-dqn"  style="opacity:0">
            <td class="sl-algo-name">DQN</td>
            <td class="bad">✗</td><td class="ok">✓</td>
            <td class="bad">✗</td><td class="ok">✓</td>
          </tr>
          <tr class="sl-row" id="sl-row-ddpg" style="opacity:0">
            <td class="sl-algo-name">DDPG</td>
            <td class="ok">✓</td><td class="ok">✓</td>
            <td class="bad">✗</td><td class="bad">✗</td>
          </tr>
          <tr class="sl-row" id="sl-row-td3"  style="opacity:0">
            <td class="sl-algo-name">TD3</td>
            <td class="ok">✓</td><td class="ok">✓</td>
            <td class="bad">✗</td><td class="ok">✓</td>
          </tr>
          <tr class="sl-row sl-row-sac" id="sl-row-sac" style="opacity:0">
            <td class="sl-algo-name sac-name">SAC ★</td>
            <td class="best">✓</td><td class="best">✓</td>
            <td class="best">✓</td><td class="best">✓</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- SAC advantage card -->
    <div class="sl-adv-card" id="sl-adv-card" style="opacity:0;transform:translateY(10px)">
      <div class="sl-adv-eq" dir="ltr">J(π) = Σ 𝔼 [ r(s,a) + α · H(π(·|s)) ]</div>
      <div class="sl-adv-grid">
        <div class="sl-adv-item" id="sl-adv-1" style="opacity:0">
          <span class="sl-adv-icon">🎲</span>
          <span>سیاست <strong>تصادفی</strong> — اکتشاف ذاتی</span>
        </div>
        <div class="sl-adv-item" id="sl-adv-2" style="opacity:0">
          <span class="sl-adv-icon">⚖️</span>
          <span>تنظیم خودکار <strong>آنتروپی</strong> α</span>
        </div>
        <div class="sl-adv-item" id="sl-adv-3" style="opacity:0">
          <span class="sl-adv-icon">📦</span>
          <span><strong>Off-policy</strong> — کارایی نمونه بالا</span>
        </div>
        <div class="sl-adv-item" id="sl-adv-4" style="opacity:0">
          <span class="sl-adv-icon">🛡️</span>
          <span>پایداری برتر در محیط <strong>دینامیک</strong></span>
        </div>
      </div>
    </div>

  </div>

  <!-- ══════════════════════════════════════════════════════════
       RIGHT COLUMN — WHY LSTM + COMBINATION
  ══════════════════════════════════════════════════════════ -->
  <div class="sl-right">

    <!-- Section label -->
    <div class="sl-section-label amber-label" id="sl-lstm-label" style="opacity:0">
      <span class="sl-section-icon">🔁</span> چرا LSTM؟
    </div>

    <!-- Temporal sequence diagram -->
    <div class="sl-temporal-card" id="sl-temporal-card" style="opacity:0;transform:translateY(12px)">
      <div class="sl-temporal-title">دنباله زمانی موانع — حافظه ضروری است</div>
      <div class="sl-temporal-row">
        <!-- 3 timestep cells -->
        <div class="sl-ts-cell" id="sl-ts-0" style="opacity:0;transform:scale(0.7)">
          <div class="sl-ts-obs">o<sub>t-2</sub></div>
          <div class="sl-ts-data">
            <div class="sl-ts-bar" style="width:60%"></div>
            <div class="sl-ts-bar" style="width:35%"></div>
            <div class="sl-ts-bar" style="width:80%"></div>
          </div>
        </div>
        <div class="sl-ts-arrow" id="sl-tsa-0" style="opacity:0">→</div>
        <div class="sl-ts-cell" id="sl-ts-1" style="opacity:0;transform:scale(0.7)">
          <div class="sl-ts-obs">o<sub>t-1</sub></div>
          <div class="sl-ts-data">
            <div class="sl-ts-bar" style="width:45%"></div>
            <div class="sl-ts-bar" style="width:70%"></div>
            <div class="sl-ts-bar" style="width:55%"></div>
          </div>
        </div>
        <div class="sl-ts-arrow" id="sl-tsa-1" style="opacity:0">→</div>
        <div class="sl-ts-cell active" id="sl-ts-2" style="opacity:0;transform:scale(0.7)">
          <div class="sl-ts-obs">o<sub>t</sub></div>
          <div class="sl-ts-data">
            <div class="sl-ts-bar" style="width:30%"></div>
            <div class="sl-ts-bar" style="width:85%"></div>
            <div class="sl-ts-bar" style="width:65%"></div>
          </div>
        </div>
        <div class="sl-ts-arrow lstm-arrow" id="sl-tsa-2" style="opacity:0">→</div>

        <!-- LSTM cell -->
        <div class="sl-lstm-cell" id="sl-lstm-cell" style="opacity:0;transform:scale(0.7)">
          <div class="sl-lstm-label">LSTM</div>
          <div class="sl-lstm-hidden">h<sub>64</sub></div>
          <div class="sl-lstm-gates" id="sl-lstm-gates">
            <span class="sl-gate" id="sl-gate-f" style="opacity:0">f</span>
            <span class="sl-gate" id="sl-gate-i" style="opacity:0">i</span>
            <span class="sl-gate" id="sl-gate-o" style="opacity:0">o</span>
          </div>
        </div>
      </div>
      <div class="sl-temporal-note" id="sl-temporal-note" style="opacity:0">
        موانع متحرک: دانستن مسیر قبلی، پیش‌بینی مسیر آینده را ممکن می‌کند
      </div>
    </div>

    <!-- Combination architecture -->
    <div class="sl-combo-card" id="sl-combo-card" style="opacity:0;transform:translateY(12px)">
      <div class="sl-combo-title">معماری ترکیبی <span dir="ltr">LSTM-SAC</span></div>

      <div class="sl-arch-row">

        <!-- Inputs -->
        <div class="sl-arch-col inputs-col">
          <div class="sl-arch-box obs-fixed" id="sl-box-fixed" style="opacity:0">
            <div class="sl-arch-box-title">ویژگی‌های ثابت</div>
            <div class="sl-arch-box-sub" dir="ltr">14D</div>
          </div>
          <div class="sl-arch-box obs-obstacles" id="sl-box-obs" style="opacity:0">
            <div class="sl-arch-box-title">دنباله موانع</div>
            <div class="sl-arch-box-sub" dir="ltr">10 × 5</div>
          </div>
        </div>

        <!-- Arrow 1 -->
        <div class="sl-arch-arrows" id="sl-arr-1" style="opacity:0">
          <div class="sl-arch-arr-line top-arr"></div>
          <div class="sl-arch-arr-line bot-arr"></div>
        </div>

        <!-- LSTM -->
        <div class="sl-arch-col middle-col">
          <div class="sl-arch-spacer"></div>
          <div class="sl-arch-box lstm-box" id="sl-box-lstm" style="opacity:0">
            <div class="sl-arch-box-title">LSTM</div>
            <div class="sl-arch-box-sub" dir="ltr">hidden 64</div>
          </div>
        </div>

        <!-- Arrow 2 + concat -->
        <div class="sl-arch-arrows" id="sl-arr-2" style="opacity:0">
          <div class="sl-arch-arr-line top-arr short"></div>
          <div class="sl-arch-arr-line merge-arr"></div>
        </div>

        <div class="sl-arch-col middle-col">
          <div class="sl-arch-box concat-box" id="sl-box-concat" style="opacity:0">
            <div class="sl-arch-box-title">Concat</div>
            <div class="sl-arch-box-sub" dir="ltr">78D</div>
          </div>
        </div>

        <!-- Arrow 3 -->
        <div class="sl-arch-arrow-right" id="sl-arr-3" style="opacity:0">→</div>

        <!-- Actor / Critic -->
        <div class="sl-arch-col output-col">
          <div class="sl-arch-box actor-box" id="sl-box-actor" style="opacity:0">
            <div class="sl-arch-box-title">Actor</div>
            <div class="sl-arch-box-sub" dir="ltr">aₜ ∈ ℝ²</div>
          </div>
          <div class="sl-arch-box critic-box" id="sl-box-critic" style="opacity:0">
            <div class="sl-arch-box-title">2× Critic</div>
            <div class="sl-arch-box-sub" dir="ltr">Q(s,a)</div>
          </div>
        </div>

      </div>
    </div>

  </div>

  <!-- ── BOTTOM NOTE ─────────────────────────────────────────── -->
  <div class="sl-bottom" id="sl-bottom" style="opacity:0">
    نتیجه: ترکیب <strong>حافظه زمانی LSTM</strong> + <strong>پایداری SAC</strong>
    → عامل می‌تواند موانع متحرک را پیش‌بینی کرده و اعمال هموار و ایمن تولید کند
    <span class="sl-bottom-arrow">← اسلاید بعدی</span>
  </div>

</div>

<style>
/* ── Base ──────────────────────────────────────────────────── */
.sl-slide {
  background: var(--bg);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}
.sl-num {
  position: absolute; top: 30px; left: 48px;
  font-size: 11px; letter-spacing: .22em;
  color: var(--accent); opacity: .5; font-weight: 600;
}

/* ── Header ─────────────────────────────────────────────────── */
.sl-header { position: absolute; top: 36px; right: 52px; left: 52px; opacity: 0; }
.sl-tag {
  display: inline-block; font-size: 11px; letter-spacing: .2em;
  font-weight: 700; color: var(--primary); margin-bottom: 7px; text-transform: uppercase;
}
.sl-title { margin: 0 0 12px; font-size: 27px; font-weight: 800; color: var(--text); }
.sl-hl-teal  { color: var(--primary); }
.sl-hl-amber { color: var(--secondary); }
.sl-rule {
  height: 2px; width: 0;
  background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 55%, transparent 100%);
  border-radius: 2px;
}

/* ── Columns ─────────────────────────────────────────────────── */
.sl-left {
  position: absolute; top: 148px; right: 52px; width: 640px;
  display: flex; flex-direction: column; gap: 14px;
}
.sl-right {
  position: absolute; top: 148px; left: 52px; width: 860px;
  display: flex; flex-direction: column; gap: 14px;
}

/* ── Section labels ─────────────────────────────────────────── */
.sl-section-label {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13px; font-weight: 700; letter-spacing: .06em;
  padding: 5px 14px; border-radius: 20px;
  width: fit-content;
}
.sl-section-icon { font-size: 15px; }
.teal-label  { background: rgba(125,157,156,0.14); color: var(--primary); border: 1px solid rgba(125,157,156,0.3); }
.amber-label { background: rgba(201,162,126,0.14); color: var(--secondary); border: 1px solid rgba(201,162,126,0.3); }

/* ── Algorithm comparison table ─────────────────────────────── */
.sl-table-wrap {
  background: rgba(250,246,240,0.85);
  border: 1px solid var(--edge); border-radius: 12px;
  overflow: hidden; box-shadow: 0 2px 12px rgba(70,63,58,0.06);
}
.sl-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.sl-table thead tr {
  background: rgba(125,157,156,0.10);
}
.sl-table th {
  padding: 10px 14px; text-align: center; font-weight: 700;
  color: var(--muted); font-size: 11.5px; letter-spacing: .04em;
  border-bottom: 1px solid var(--edge);
}
.sl-table th:first-child { text-align: right; }
.sl-row td {
  padding: 9px 14px; text-align: center;
  border-bottom: 1px solid rgba(183,169,154,0.15);
  color: var(--text); transition: background 0.2s;
}
.sl-algo-name { text-align: right !important; font-weight: 700; font-family: monospace; }
.bad  { color: #c9836a; font-weight: 700; font-size: 15px; }
.ok   { color: var(--accent); font-weight: 700; font-size: 15px; }
.best { color: var(--primary); font-weight: 700; font-size: 15px; }
.sl-row-sac { background: rgba(125,157,156,0.07); }
.sl-row-sac td { font-weight: 700; }
.sac-name { color: var(--primary) !important; font-size: 14px; }

/* ── SAC advantage card ──────────────────────────────────────── */
.sl-adv-card {
  background: rgba(250,246,240,0.85);
  border: 1px solid var(--edge); border-radius: 12px;
  padding: 14px 18px;
  box-shadow: 0 2px 12px rgba(70,63,58,0.06);
}
.sl-adv-eq {
  font-family: 'Courier New', monospace; font-size: 13px; font-weight: 600;
  color: var(--primary); background: rgba(125,157,156,0.09);
  border-radius: 7px; padding: 8px 14px; margin-bottom: 12px;
  text-align: center;
}
.sl-adv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.sl-adv-item {
  display: flex; align-items: flex-start; gap: 7px;
  font-size: 12.5px; color: var(--muted); line-height: 1.5;
  background: rgba(125,157,156,0.05);
  border: 1px solid rgba(125,157,156,0.15);
  border-radius: 8px; padding: 8px 10px;
}
.sl-adv-icon { font-size: 14px; flex-shrink: 0; }
.sl-adv-item strong { color: var(--text); }

/* ── Temporal diagram ────────────────────────────────────────── */
.sl-temporal-card {
  background: rgba(250,246,240,0.85);
  border: 1px solid var(--edge); border-radius: 12px;
  padding: 14px 18px;
  box-shadow: 0 2px 12px rgba(70,63,58,0.06);
}
.sl-temporal-title {
  font-size: 12px; font-weight: 700; letter-spacing: .06em;
  color: var(--muted); margin-bottom: 14px;
}
.sl-temporal-row {
  display: flex; align-items: center; gap: 8px;
}
.sl-ts-cell {
  background: rgba(183,169,154,0.12);
  border: 1.5px solid rgba(183,169,154,0.3);
  border-radius: 9px; padding: 10px 12px; min-width: 90px;
}
.sl-ts-cell.active {
  background: rgba(125,157,156,0.12);
  border-color: rgba(125,157,156,0.4);
}
.sl-ts-obs {
  font-family: 'Courier New', monospace; font-size: 13px; font-weight: 700;
  color: var(--muted); margin-bottom: 7px; text-align: center;
}
.sl-ts-cell.active .sl-ts-obs { color: var(--primary); }
.sl-ts-data { display: flex; flex-direction: column; gap: 4px; }
.sl-ts-bar {
  height: 6px; border-radius: 3px; background: var(--accent); opacity: 0.6;
}
.sl-ts-cell.active .sl-ts-bar { background: var(--primary); opacity: 0.7; }
.sl-ts-arrow {
  font-size: 18px; color: var(--accent); font-weight: 300; flex-shrink: 0;
}
.lstm-arrow { color: var(--primary); font-weight: 700; }

.sl-lstm-cell {
  background: rgba(125,157,156,0.15);
  border: 2px solid var(--primary);
  border-radius: 10px; padding: 10px 14px;
  text-align: center; min-width: 80px;
  position: relative;
}
.sl-lstm-label { font-size: 13px; font-weight: 800; color: var(--primary); }
.sl-lstm-hidden {
  font-family: 'Courier New', monospace; font-size: 11px;
  color: var(--muted); margin: 3px 0 8px;
}
.sl-lstm-gates { display: flex; justify-content: center; gap: 5px; }
.sl-gate {
  font-size: 10px; font-weight: 700;
  background: var(--primary); color: white;
  border-radius: 4px; padding: 2px 5px;
}
.sl-temporal-note {
  margin-top: 12px; font-size: 12px; color: var(--muted);
  border-right: 3px solid var(--secondary);
  padding-right: 10px; line-height: 1.5;
}

/* ── Combination architecture ────────────────────────────────── */
.sl-combo-card {
  background: rgba(250,246,240,0.85);
  border: 1px solid var(--edge); border-radius: 12px;
  padding: 14px 18px;
  box-shadow: 0 2px 12px rgba(70,63,58,0.06);
  flex: 1;
}
.sl-combo-title {
  font-size: 12px; font-weight: 700; letter-spacing: .06em;
  color: var(--muted); margin-bottom: 14px;
}
.sl-arch-row {
  display: flex; align-items: center; gap: 6px;
  justify-content: center;
}
.sl-arch-col { display: flex; flex-direction: column; gap: 8px; }
.inputs-col  { min-width: 108px; }
.middle-col  { min-width: 80px; }
.output-col  { min-width: 100px; }
.sl-arch-spacer { height: 40px; }

.sl-arch-box {
  border-radius: 9px; padding: 8px 12px; text-align: center;
  border: 1.5px solid;
}
.sl-arch-box-title { font-size: 12px; font-weight: 700; }
.sl-arch-box-sub {
  font-family: 'Courier New', monospace; font-size: 11px;
  margin-top: 2px; opacity: 0.75;
}
.obs-fixed    { background: rgba(183,169,154,0.12); border-color: rgba(183,169,154,0.4); color: var(--muted); }
.obs-obstacles{ background: rgba(201,162,126,0.12); border-color: rgba(201,162,126,0.4); color: var(--secondary); }
.lstm-box     { background: rgba(125,157,156,0.15); border-color: var(--primary); color: var(--primary); }
.concat-box   { background: rgba(70,63,58,0.06); border-color: rgba(70,63,58,0.25); color: var(--text); }
.actor-box    { background: rgba(125,157,156,0.12); border-color: rgba(125,157,156,0.4); color: var(--primary); }
.critic-box   { background: rgba(201,162,126,0.12); border-color: rgba(201,162,126,0.4); color: var(--secondary); }

.sl-arch-arrows { display: flex; flex-direction: column; gap: 20px; align-items: center; }
.sl-arch-arr-line {
  width: 32px; height: 2px; background: var(--accent); position: relative;
}
.sl-arch-arr-line::after {
  content: '→'; position: absolute; right: -10px; top: -9px;
  color: var(--accent); font-size: 14px;
}
.sl-arch-arr-line.short { width: 20px; }
.sl-arch-arr-line.merge-arr { background: var(--primary); }
.sl-arch-arr-line.merge-arr::after { color: var(--primary); }

.sl-arch-arrow-right {
  font-size: 22px; color: var(--muted); flex-shrink: 0;
  align-self: center;
}

/* ── Bottom ─────────────────────────────────────────────────── */
.sl-bottom {
  position: absolute; bottom: 28px; left: 52px; right: 52px;
  text-align: center; font-size: 13.5px; color: var(--muted);
  background: rgba(232,221,210,0.35); border: 1px solid var(--edge);
  border-radius: 8px; padding: 10px 20px;
}
.sl-bottom strong { color: var(--text); }
.sl-bottom-arrow { margin-right: 14px; color: var(--primary); font-weight: 700; font-size: 12px; }
</style>
`;

// ── State ──────────────────────────────────────────────────────────────────────
let _step = 0;

// ── animate(): auto header only ───────────────────────────────────────────────
export function animate(slide) {
  const gsap = window.gsap;
  if (!gsap) return;

  _step = 0;

  gsap.killTweensOf(slide.querySelectorAll('*'));

  // Reset all animated elements
  const resetTargets = slide.querySelectorAll(
    '#sl-sac-label,#sl-table-wrap,#sl-row-dqn,#sl-row-ddpg,#sl-row-td3,#sl-row-sac,' +
    '#sl-adv-card,#sl-adv-1,#sl-adv-2,#sl-adv-3,#sl-adv-4,' +
    '#sl-lstm-label,#sl-temporal-card,#sl-ts-0,#sl-ts-1,#sl-ts-2,' +
    '#sl-tsa-0,#sl-tsa-1,#sl-tsa-2,#sl-lstm-cell,' +
    '#sl-gate-f,#sl-gate-i,#sl-gate-o,#sl-temporal-note,' +
    '#sl-combo-card,#sl-box-fixed,#sl-box-obs,#sl-arr-1,#sl-box-lstm,' +
    '#sl-arr-2,#sl-box-concat,#sl-arr-3,#sl-box-actor,#sl-box-critic,' +
    '#sl-bottom'
  );
  gsap.set(resetTargets, { opacity: 0 });
  gsap.set('#sl-table-wrap,#sl-adv-card,#sl-temporal-card,#sl-combo-card', { y: 12 });
  gsap.set('#sl-ts-0,#sl-ts-1,#sl-ts-2,#sl-lstm-cell', { scale: 0.7 });
  gsap.set(slide.querySelector('#sl-rule'), { width: 0 });

  const hdr = slide.querySelector('#sl-hdr');
  gsap.set(hdr, { opacity: 0, y: -12 });

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.to(hdr, { opacity: 1, y: 0, duration: 0.55 }, 0.1)
    .to(slide.querySelector('#sl-rule'), { width: '100%', duration: 0.7, ease: 'power3.out' }, 0.35);
}

// ── onClick(): step-by-step ───────────────────────────────────────────────────
export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap) return false;

  _step++;

  switch (_step) {

    // ── Step 1: SAC label + table wrapper appear, rows stagger in ─────────
    case 1: {
      const tl = gsap.timeline();
      tl.to('#sl-sac-label', { opacity: 1, duration: 0.35 })
        .to('#sl-table-wrap', { opacity: 1, y: 0, duration: 0.45 }, '-=0.1')
        .to(['#sl-row-dqn','#sl-row-ddpg','#sl-row-td3','#sl-row-sac'], {
          opacity: 1, duration: 0.35, stagger: 0.14,
        }, '-=0.1');
      return true;
    }

    // ── Step 2: SAC equation + 4 advantage items stagger ──────────────────
    case 2: {
      const tl = gsap.timeline();
      tl.to('#sl-adv-card', { opacity: 1, y: 0, duration: 0.45 })
        .to(['#sl-adv-1','#sl-adv-2','#sl-adv-3','#sl-adv-4'], {
          opacity: 1, duration: 0.32, stagger: 0.1, ease: 'power2.out',
        }, '-=0.1');
      return true;
    }

    // ── Step 3: LSTM label + temporal card + 3 obs cells stagger ──────────
    case 3: {
      const tl = gsap.timeline();
      tl.to('#sl-lstm-label', { opacity: 1, duration: 0.35 })
        .to('#sl-temporal-card', { opacity: 1, y: 0, duration: 0.45 }, '-=0.1')
        .to('#sl-ts-0', { opacity: 1, scale: 1, duration: 0.38, ease: 'back.out(2)' }, '-=0.1')
        .to('#sl-tsa-0', { opacity: 1, duration: 0.2 }, '-=0.1')
        .to('#sl-ts-1', { opacity: 1, scale: 1, duration: 0.38, ease: 'back.out(2)' }, '-=0.15')
        .to('#sl-tsa-1', { opacity: 1, duration: 0.2 }, '-=0.1')
        .to('#sl-ts-2', { opacity: 1, scale: 1, duration: 0.38, ease: 'back.out(2)' }, '-=0.15')
        .to('#sl-tsa-2', { opacity: 1, duration: 0.2 }, '-=0.1');
      return true;
    }

    // ── Step 4: LSTM cell pops in + 3 gates flash in + note ───────────────
    case 4: {
      const tl = gsap.timeline();
      tl.to('#sl-lstm-cell', { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' })
        .to('#sl-gate-f', { opacity: 1, duration: 0.22 }, '-=0.05')
        .to('#sl-gate-i', { opacity: 1, duration: 0.22 }, '-=0.1')
        .to('#sl-gate-o', { opacity: 1, duration: 0.22 }, '-=0.1')
        .to('#sl-temporal-note', { opacity: 1, duration: 0.38 }, '-=0.05');

      // Pulse the LSTM cell gently after it appears
      tl.call(() => {
        gsap.to(slide.querySelector('#sl-lstm-cell'), {
          boxShadow: '0 0 0 4px rgba(125,157,156,0.25)',
          repeat: 3, yoyo: true, duration: 0.5,
        });
      }, [], '+=0.1');
      return true;
    }

    // ── Step 5: Combination architecture — boxes appear left to right ──────
    case 5: {
      const tl = gsap.timeline();
      tl.to('#sl-combo-card', { opacity: 1, y: 0, duration: 0.4 })
        .to(['#sl-box-fixed','#sl-box-obs'], {
          opacity: 1, duration: 0.35, stagger: 0.1, ease: 'back.out(1.8)',
        }, '-=0.1')
        .to('#sl-arr-1', { opacity: 1, duration: 0.3 }, '-=0.05')
        .to('#sl-box-lstm', { opacity: 1, duration: 0.35, ease: 'back.out(1.8)' }, '-=0.05')
        .to('#sl-arr-2', { opacity: 1, duration: 0.3 }, '-=0.05')
        .to('#sl-box-concat', { opacity: 1, duration: 0.35, ease: 'back.out(1.8)' }, '-=0.05')
        .to('#sl-arr-3', { opacity: 1, duration: 0.3 }, '-=0.05')
        .to(['#sl-box-actor','#sl-box-critic'], {
          opacity: 1, duration: 0.32, stagger: 0.1, ease: 'back.out(1.8)',
        }, '-=0.05');
      return true;
    }

    // ── Step 6: Bottom summary note ────────────────────────────────────────
    case 6: {
      gsap.to('#sl-bottom', { opacity: 1, duration: 0.45, ease: 'power2.out' });
      return true;
    }

    // ── Done ───────────────────────────────────────────────────────────────
    default:
      return false;
  }
}
