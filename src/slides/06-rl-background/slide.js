// ─────────────────────────────────────────────────────────────────────────────
// Slide 06 — یادگیری تقویتی: مبانی و کاربرد در ناوبری
// Click-through: 7 steps before advancing
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<div class="slide-canvas rl-slide" dir="rtl">

  <!-- Backgrounds -->
  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>
  <div class="warm-orb orb-three"></div>

  <!-- Slide number -->
  <div class="rl-num">۰۶</div>

  <!-- ── HEADER ──────────────────────────────────────────────── -->
  <div class="rl-header" id="rl-hdr">
    <span class="rl-tag">پیش‌زمینه نظری</span>
    <h2 class="rl-title">یادگیری تقویتی — مبانی و کاربرد در ناوبری</h2>
    <div class="rl-rule" id="rl-rule"></div>
  </div>

  <!-- ── LEFT: RL LOOP DIAGRAM ──────────────────────────────── -->
  <div class="rl-left" id="rl-left">

    <div class="rl-loop-card" id="rl-loop-card">
      <div class="rl-loop-title">حلقه تعاملی یادگیری تقویتی</div>

      <svg class="rl-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">

        <!-- Agent box -->
        <g id="rl-agent" style="opacity:0">
          <rect x="32" y="138" width="172" height="78" rx="14"
            fill="rgba(125,157,156,0.13)" stroke="#7d9d9c" stroke-width="2.2"/>
          <text class="rl-box-title" x="118" y="168" text-anchor="middle">عامل</text>
          <text class="rl-box-sub"   x="118" y="188" text-anchor="middle">Agent</text>
        </g>

        <!-- Environment box -->
        <g id="rl-env" style="opacity:0">
          <rect x="436" y="138" width="172" height="78" rx="14"
            fill="rgba(201,162,126,0.13)" stroke="#c9a27e" stroke-width="2.2"/>
          <text class="rl-box-title" x="522" y="168" text-anchor="middle">محیط</text>
          <text class="rl-box-sub"   x="522" y="188" text-anchor="middle">Environment</text>
        </g>

        <!-- ACTION arrow (top arc: agent → env) -->
        <path id="rl-action-path" class="rl-arc"
          d="M 204 158 C 280 68 360 68 436 158"
          stroke="#7d9d9c" fill="none" stroke-width="2.4"
          stroke-dasharray="340" stroke-dashoffset="340" stroke-linecap="round"/>
        <polygon id="rl-action-head" class="rl-arrowhead action-head"
          points="436,158 422,148 428,164" style="opacity:0"/>
        <g id="rl-action-label" style="opacity:0">
          <text class="rl-arc-fa"  x="320" y="54" text-anchor="middle">عمل</text>
          <text class="rl-arc-eq"  x="320" y="71" text-anchor="middle">aₜ</text>
        </g>

        <!-- REWARD arrow (bottom-left arc: env → agent) -->
        <path id="rl-reward-path" class="rl-arc"
          d="M 436 196 C 370 282 270 282 204 196"
          stroke="#c9a27e" fill="none" stroke-width="2.4"
          stroke-dasharray="320" stroke-dashoffset="320" stroke-linecap="round"/>
        <polygon id="rl-reward-head" class="rl-arrowhead reward-head"
          points="204,196 216,208 208,192" style="opacity:0"/>
        <g id="rl-reward-label" style="opacity:0">
          <text class="rl-arc-fa amber" x="320" y="296" text-anchor="middle">پاداش</text>
          <text class="rl-arc-eq amber" x="320" y="313" text-anchor="middle">rₜ</text>
        </g>

        <!-- STATE arrow (wide dashed arc: env → agent) -->
        <path id="rl-state-path" class="rl-arc"
          d="M 436 176 C 530 340 110 340 204 176"
          stroke="#b7a99a" fill="none" stroke-width="2" stroke-dasharray="8 5"
          stroke-linecap="round" opacity="0"/>
        <polygon id="rl-state-head" class="rl-arrowhead state-head"
          points="204,176 216,188 208,172" style="opacity:0"/>
        <g id="rl-state-label" style="opacity:0">
          <text class="rl-arc-fa muted" x="320" y="348" text-anchor="middle">حالت بعدی</text>
          <text class="rl-arc-eq muted" x="320" y="363" text-anchor="middle">sₜ₊₁</text>
        </g>

        <!-- Pulse dots (hidden until step 4) -->
        <circle id="rl-dot-a" class="rl-dot teal-dot" r="6" cx="204" cy="158" opacity="0"/>
        <circle id="rl-dot-r" class="rl-dot amber-dot" r="6" cx="436" cy="196" opacity="0"/>

      </svg>

      <!-- Reward counter strip -->
      <div class="rl-reward-strip" id="rl-reward-strip" style="opacity:0">
        <span class="rl-rstrip-label">گام زمانی:</span>
        <span class="rl-rstrip-val" id="rl-step-val">t = 0</span>
        <div class="rl-rstrip-sep"></div>
        <span class="rl-rstrip-label">پاداش تجمعی:</span>
        <div class="rl-rbar-wrap">
          <div class="rl-rbar-fill" id="rl-rbar-fill" style="width:0%"></div>
        </div>
        <span class="rl-rstrip-num" id="rl-rstrip-num">0</span>
      </div>
    </div>

    <!-- Objective box (appears on step 4) -->
    <div class="rl-obj-box" id="rl-obj-box" style="opacity:0;transform:translateY(14px)">
      <span class="rl-obj-icon">🎯</span>
      <span class="rl-obj-text">
        هدف: بیشینه‌سازی
        <strong>مجموع پاداش‌های تنزیل‌شده</strong>:
        <span class="rl-eq" dir="ltr">G = Σ γᵗ rₜ</span>
      </span>
    </div>

  </div>

  <!-- ── RIGHT: CONCEPT CARDS ───────────────────────────────── -->
  <div class="rl-right">

    <!-- Card 1: MDP -->
    <div class="rl-card" id="rl-card-mdp" style="opacity:0;transform:translateX(-28px)">
      <div class="rl-card-bar c-teal"></div>
      <div class="rl-card-inner">
        <div class="rl-card-head">
          <span class="rl-card-icon">🔄</span>
          <span class="rl-card-name">فرایند تصمیم‌گیری مارکوف</span>
          <span class="rl-card-en">MDP</span>
        </div>
        <div class="rl-mdp-badges" id="rl-mdp-badges">
          <span class="rl-badge b-s">S</span>
          <span class="rl-badge b-a">A</span>
          <span class="rl-badge b-p">P</span>
          <span class="rl-badge b-r">R</span>
          <span class="rl-badge b-g">γ</span>
        </div>
        <div class="rl-badge-labels">
          <span>فضای حالت</span>
          <span>فضای عمل</span>
          <span>انتقال</span>
          <span>پاداش</span>
          <span>تخفیف</span>
        </div>
      </div>
    </div>

    <!-- Card 2: Policy -->
    <div class="rl-card" id="rl-card-pi" style="opacity:0;transform:translateX(-28px)">
      <div class="rl-card-bar c-amber"></div>
      <div class="rl-card-inner">
        <div class="rl-card-head">
          <span class="rl-card-icon">🧠</span>
          <span class="rl-card-name">سیاست کنترلی</span>
          <span class="rl-card-en">Policy π</span>
        </div>
        <div class="rl-pi-body">
          <div class="rl-pi-eq" dir="ltr">aₜ ~ π(a | sₜ)</div>
          <div class="rl-pi-grid" id="rl-pi-grid">
            <!-- 3×3 gridworld: filled by JS -->
          </div>
        </div>
      </div>
    </div>

    <!-- Card 3: Why RL -->
    <div class="rl-card" id="rl-card-why" style="opacity:0;transform:translateX(-28px)">
      <div class="rl-card-bar c-muted"></div>
      <div class="rl-card-inner">
        <div class="rl-card-head">
          <span class="rl-card-icon">🤖</span>
          <span class="rl-card-name">چرا یادگیری تقویتی برای ناوبری؟</span>
        </div>
        <ul class="rl-why-list" id="rl-why-list">
          <li style="opacity:0">محیط <strong>دینامیک</strong> و غیرقطعی — بدون نقشه از پیش‌ساخته</li>
          <li style="opacity:0">فضای عمل <strong>پیوسته</strong> (سرعت خطی و زاویه‌ای)</li>
          <li style="opacity:0">یادگیری از <strong>تجربه مستقیم</strong> بدون مدل صریح محیط</li>
        </ul>
      </div>
    </div>

  </div>

  <!-- ── BOTTOM NOTE ─────────────────────────────────────────── -->
  <div class="rl-bottom" id="rl-bottom" style="opacity:0">
    در این پژوهش: الگوریتم <strong>SAC</strong> با حافظه زمانی <strong>LSTM</strong>
    روی این چارچوب پیاده‌سازی شده — اسلاید بعدی ←
  </div>

</div>

<style>
/* ── Layout ──────────────────────────────────────────────── */
.rl-slide {
  background: var(--bg);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}
.rl-num {
  position: absolute; top: 30px; left: 48px;
  font-size: 11px; letter-spacing: .22em;
  color: var(--accent); opacity: .5; font-weight: 600;
}

/* ── Header ─────────────────────────────────────────────── */
.rl-header {
  position: absolute; top: 36px; right: 52px; left: 52px;
  opacity: 0;
}
.rl-tag {
  display: inline-block;
  font-size: 11px; letter-spacing: .2em; font-weight: 700;
  color: var(--primary); margin-bottom: 7px;
  text-transform: uppercase;
}
.rl-title {
  margin: 0 0 12px; font-size: 27px; font-weight: 800;
  color: var(--text); line-height: 1.3;
}
.rl-rule {
  height: 2px; width: 0;
  background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 55%, transparent 100%);
  border-radius: 2px;
}

/* ── Left column ─────────────────────────────────────────── */
.rl-left {
  position: absolute;
  top: 148px; right: 52px; width: 680px;
  display: flex; flex-direction: column; gap: 14px;
}

.rl-loop-card {
  background: rgba(250,246,240,0.7);
  border: 1px solid var(--edge); border-radius: 14px;
  padding: 18px 20px 14px;
  box-shadow: 0 2px 18px rgba(70,63,58,0.07);
  opacity: 0;
}
.rl-loop-title {
  font-size: 12px; font-weight: 700; letter-spacing: .08em;
  color: var(--muted); margin-bottom: 8px;
}
.rl-svg { width: 100%; display: block; }

/* SVG text */
.rl-box-title {
  font-family: Vazirmatn, Arial; font-size: 17px; font-weight: 700;
  fill: var(--text);
}
.rl-box-sub {
  font-family: Vazirmatn, Arial; font-size: 11px; font-weight: 400;
  fill: var(--muted);
}
.rl-arc-fa {
  font-family: Vazirmatn, Arial; font-size: 12px; font-weight: 700;
  fill: #7d9d9c;
}
.rl-arc-eq {
  font-family: 'Courier New', monospace; font-size: 11px; font-weight: 600;
  fill: #7d9d9c;
}
.rl-arc-fa.amber, .rl-arc-eq.amber { fill: #c9a27e; }
.rl-arc-fa.muted, .rl-arc-eq.muted { fill: #b7a99a; }
.rl-arrowhead { }
.action-head { fill: #7d9d9c; }
.reward-head { fill: #c9a27e; }
.state-head  { fill: #b7a99a; }
.rl-dot { }
.teal-dot  { fill: #7d9d9c; }
.amber-dot { fill: #c9a27e; }

/* Reward strip */
.rl-reward-strip {
  display: flex; align-items: center; gap: 10px;
  margin-top: 10px; padding: 8px 12px;
  background: rgba(125,157,156,0.07);
  border: 1px solid rgba(125,157,156,0.18);
  border-radius: 8px;
  font-size: 12px; color: var(--muted);
}
.rl-rstrip-label { font-weight: 600; white-space: nowrap; }
.rl-rstrip-val { color: var(--primary); font-weight: 700; font-family: monospace; }
.rl-rstrip-sep { width: 1px; height: 16px; background: var(--edge); }
.rl-rbar-wrap {
  flex: 1; height: 8px; background: rgba(125,157,156,0.15);
  border-radius: 4px; overflow: hidden;
}
.rl-rbar-fill {
  height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  transition: width 0.05s linear;
}
.rl-rstrip-num {
  font-weight: 700; color: var(--secondary); font-family: monospace;
  min-width: 28px; text-align: left;
}

/* Objective box */
.rl-obj-box {
  display: flex; align-items: flex-start; gap: 10px;
  background: rgba(125,157,156,0.08);
  border: 1px solid rgba(125,157,156,0.22);
  border-radius: 10px; padding: 12px 16px;
  font-size: 13.5px; color: var(--text); line-height: 1.65;
}
.rl-obj-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
.rl-obj-text strong { color: var(--primary); }
.rl-eq {
  display: inline-block;
  font-family: 'Courier New', monospace; font-size: 12.5px;
  color: var(--primary); background: rgba(125,157,156,0.12);
  border-radius: 4px; padding: 1px 7px; margin-right: 4px;
}

/* ── Right column ─────────────────────────────────────────── */
.rl-right {
  position: absolute;
  top: 148px; left: 52px; width: 820px;
  display: flex; flex-direction: column; gap: 16px;
}
.rl-card {
  background: rgba(250,246,240,0.85);
  border: 1px solid var(--edge); border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(70,63,58,0.06);
  display: flex;
}
.rl-card-bar { width: 5px; flex-shrink: 0; }
.c-teal  { background: var(--primary); }
.c-amber { background: var(--secondary); }
.c-muted { background: #9e8c7c; }

.rl-card-inner { padding: 14px 18px; flex: 1; }
.rl-card-head {
  display: flex; align-items: center; gap: 8px;
  margin-bottom: 10px;
}
.rl-card-icon { font-size: 16px; }
.rl-card-name { font-size: 15px; font-weight: 700; color: var(--text); flex: 1; }
.rl-card-en {
  font-family: monospace; font-size: 12px; font-weight: 600;
  color: var(--muted); background: rgba(70,63,58,0.07);
  border-radius: 5px; padding: 2px 8px;
}

/* MDP badges */
.rl-mdp-badges {
  display: flex; gap: 10px; margin-bottom: 5px;
}
.rl-badge {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 10px;
  font-family: 'Courier New', monospace; font-size: 18px; font-weight: 700;
  opacity: 0; transform: scale(0.4);
}
.b-s { background: rgba(125,157,156,0.18); color: var(--primary); border: 1.5px solid rgba(125,157,156,0.4); }
.b-a { background: rgba(201,162,126,0.18); color: var(--secondary); border: 1.5px solid rgba(201,162,126,0.4); }
.b-p { background: rgba(183,169,154,0.18); color: var(--accent); border: 1.5px solid rgba(183,169,154,0.4); }
.b-r { background: rgba(125,157,156,0.12); color: var(--primary); border: 1.5px solid rgba(125,157,156,0.3); }
.b-g { background: rgba(201,162,126,0.12); color: var(--secondary); border: 1.5px solid rgba(201,162,126,0.3); }

.rl-badge-labels {
  display: flex; gap: 10px;
  font-size: 10px; color: var(--muted);
}
.rl-badge-labels span { width: 40px; text-align: center; }

/* Policy card */
.rl-pi-body { display: flex; align-items: center; gap: 20px; }
.rl-pi-eq {
  font-family: 'Courier New', monospace; font-size: 15px; font-weight: 600;
  color: var(--secondary); background: rgba(201,162,126,0.1);
  border-radius: 8px; padding: 8px 14px; white-space: nowrap;
}
.rl-pi-grid {
  display: grid; grid-template-columns: repeat(3, 32px);
  grid-template-rows: repeat(3, 32px); gap: 3px;
  flex-shrink: 0;
}
.rl-pi-cell {
  width: 32px; height: 32px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px;
  opacity: 0;
}
.rl-pi-cell.s-normal  { background: rgba(125,157,156,0.12); color: var(--primary); font-weight: 700; }
.rl-pi-cell.s-goal    { background: rgba(201,162,126,0.25); color: var(--secondary); font-weight: 700; font-size: 15px; }
.rl-pi-cell.s-wall    { background: rgba(70,63,58,0.14); color: var(--muted); }

/* Why RL list */
.rl-why-list {
  margin: 0; padding-right: 18px; list-style: none;
  display: flex; flex-direction: column; gap: 7px;
}
.rl-why-list li {
  font-size: 13px; color: var(--muted); line-height: 1.6;
  padding-right: 6px; position: relative;
}
.rl-why-list li::before {
  content: '✓';
  position: absolute; right: -14px;
  color: var(--primary); font-weight: 700;
}
.rl-why-list li strong { color: var(--text); }

/* Bottom note */
.rl-bottom {
  position: absolute; bottom: 28px; left: 52px; right: 52px;
  text-align: center; font-size: 13.5px; color: var(--muted);
  background: rgba(232,221,210,0.35); border: 1px solid var(--edge);
  border-radius: 8px; padding: 10px 20px;
}
.rl-bottom strong { color: var(--text); }
</style>
`;

// ── State ──────────────────────────────────────────────────────────────────────
let _step = 0;

// ── animate(): auto-run on slide entry (header only) ──────────────────────────
export function animate(slide) {
  const gsap = window.gsap;
  if (!gsap) return;

  _step = 0;

  // Kill any lingering tweens
  gsap.killTweensOf(slide.querySelectorAll('*'));

  // Reset everything
  const toHide = slide.querySelectorAll(
    '#rl-left, #rl-loop-card, #rl-agent, #rl-env, ' +
    '#rl-action-path, #rl-action-head, #rl-action-label, ' +
    '#rl-reward-path, #rl-reward-head, #rl-reward-label, ' +
    '#rl-state-path, #rl-state-head, #rl-state-label, ' +
    '#rl-dot-a, #rl-dot-r, #rl-reward-strip, #rl-obj-box, ' +
    '#rl-card-mdp, #rl-card-pi, #rl-card-why, #rl-bottom'
  );
  gsap.set(toHide, { opacity: 0 });
  gsap.set('#rl-card-mdp, #rl-card-pi, #rl-card-why', { x: -28 });
  gsap.set('#rl-obj-box', { y: 14 });
  gsap.set('#rl-bottom', { y: 8 });
  gsap.set(slide.querySelectorAll('.rl-badge'), { opacity: 0, scale: 0.4 });
  gsap.set(slide.querySelectorAll('.rl-pi-cell'), { opacity: 0, scale: 0.5 });
  gsap.set(slide.querySelectorAll('#rl-why-list li'), { opacity: 0, x: -12 });
  gsap.set(slide.querySelector('#rl-action-path'), { strokeDashoffset: 340 });
  gsap.set(slide.querySelector('#rl-reward-path'), { strokeDashoffset: 320 });
  gsap.set(slide.querySelector('#rl-state-path'),  { opacity: 0 });
  gsap.set(slide.querySelector('#rl-rbar-fill'),    { width: '0%' });
  gsap.set(slide.querySelector('#rl-rule'),          { width: 0 });

  // Build policy grid
  _buildPolicyGrid(slide);

  // Header auto-animates
  const hdr = slide.querySelector('#rl-hdr');
  gsap.set(hdr, { opacity: 0, y: -12 });

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.to(hdr,  { opacity: 1, y: 0, duration: 0.55 }, 0.1)
    .to(slide.querySelector('#rl-rule'), { width: '100%', duration: 0.7, ease: 'power3.out' }, 0.35)
    .to(slide.querySelector('.rl-left'),      { opacity: 1, duration: 0.01 }, 0.6)
    .to(slide.querySelector('#rl-loop-card'), { opacity: 1, duration: 0.5  }, 0.65);
}

// ── onClick(): step-by-step reveal ────────────────────────────────────────────
export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap) return false;

  _step++;

  switch (_step) {

    // ── Step 1: Agent + Environment boxes pop in ───────────────────────────
    case 1: {
      gsap.fromTo('#rl-agent',
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }
      );
      gsap.fromTo('#rl-env',
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)', delay: 0.12 }
      );
      return true;
    }

    // ── Step 2: Action arrow draws itself ──────────────────────────────────
    case 2: {
      const tl = gsap.timeline();
      tl.to(slide.querySelector('#rl-action-path'),
        { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }
      )
      .to('#rl-action-head',  { opacity: 1, duration: 0.2 }, '-=0.05')
      .to('#rl-action-label', { opacity: 1, duration: 0.3, y: 0 }, '-=0.1');
      return true;
    }

    // ── Step 3: Reward arrow draws itself ──────────────────────────────────
    case 3: {
      const tl = gsap.timeline();
      tl.to(slide.querySelector('#rl-reward-path'),
        { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }
      )
      .to('#rl-reward-head',  { opacity: 1, duration: 0.2 }, '-=0.05')
      .to('#rl-reward-label', { opacity: 1, duration: 0.3 }, '-=0.1');
      return true;
    }

    // ── Step 4: State arrow + pulse dots + reward counter + objective ──────
    case 4: {
      const tl = gsap.timeline();

      // State arrow fade in (dashed — no dashoffset trick needed)
      tl.to(slide.querySelector('#rl-state-path'), { opacity: 1, duration: 0.5 })
        .to('#rl-state-head',  { opacity: 1, duration: 0.2 }, '-=0.2')
        .to('#rl-state-label', { opacity: 1, duration: 0.3 }, '-=0.1')

      // Reward strip appears
        .to('#rl-reward-strip', { opacity: 1, duration: 0.4 }, '-=0.1')

      // Pulse dots appear and start looping
        .to('#rl-dot-a', { opacity: 1, duration: 0.25 }, '-=0.2')
        .to('#rl-dot-r', { opacity: 1, duration: 0.25 }, '-=0.15')

      // Objective box slides up
        .to('#rl-obj-box', { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.1');

      // Animate the reward bar and step counter
      tl.call(() => {
        _animateRewardCounter(slide);
        _startPulseDots(slide);
      }, [], 0.5);

      return true;
    }

    // ── Step 5: MDP card + badge stagger ──────────────────────────────────
    case 5: {
      const tl = gsap.timeline();
      tl.to('#rl-card-mdp', { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' })
        .to(slide.querySelectorAll('.rl-badge'), {
          opacity: 1, scale: 1,
          duration: 0.38, ease: 'back.out(2.5)',
          stagger: 0.09,
        }, '-=0.1');
      return true;
    }

    // ── Step 6: Policy card + gridworld stagger ────────────────────────────
    case 6: {
      const tl = gsap.timeline();
      tl.to('#rl-card-pi', { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' })
        .to(slide.querySelectorAll('.rl-pi-cell'), {
          opacity: 1, scale: 1,
          duration: 0.28, ease: 'back.out(1.8)',
          stagger: 0.055,
        }, '-=0.1');
      return true;
    }

    // ── Step 7: Why RL card + list items stagger + bottom note ────────────
    case 7: {
      const tl = gsap.timeline();
      tl.to('#rl-card-why', { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' })
        .to(slide.querySelectorAll('#rl-why-list li'), {
          opacity: 1, x: 0,
          duration: 0.38, stagger: 0.14, ease: 'power2.out',
        }, '-=0.05')
        .to('#rl-bottom', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.1');
      return true;
    }

    // ── Done: let the slide advance ────────────────────────────────────────
    default:
      return false;
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function _buildPolicyGrid(slide) {
  // 3×3 gridworld: row-major, arrows show optimal policy toward bottom-right goal
  const cells = [
    { cls: 's-normal', txt: '→' },
    { cls: 's-normal', txt: '→' },
    { cls: 's-wall',   txt: '▪' },
    { cls: 's-normal', txt: '↓' },
    { cls: 's-normal', txt: '→' },
    { cls: 's-normal', txt: '↓' },
    { cls: 's-normal', txt: '→' },
    { cls: 's-normal', txt: '→' },
    { cls: 's-goal',   txt: '★' },
  ];
  const grid = slide.querySelector('#rl-pi-grid');
  if (!grid) return;
  grid.innerHTML = '';
  cells.forEach(c => {
    const div = document.createElement('div');
    div.className = `rl-pi-cell ${c.cls}`;
    div.textContent = c.txt;
    grid.appendChild(div);
  });
}

function _animateRewardCounter(slide) {
  const gsap = window.gsap;
  const barFill = slide.querySelector('#rl-rbar-fill');
  const numEl   = slide.querySelector('#rl-rstrip-num');
  const stepEl  = slide.querySelector('#rl-step-val');

  if (!barFill || !numEl || !stepEl) return;

  const obj = { val: 0, step: 0 };
  gsap.to(obj, {
    val: 87, step: 12,
    duration: 3.5,
    ease: 'power1.out',
    repeat: -1,
    repeatDelay: 1.2,
    yoyo: true,
    onUpdate: () => {
      const v = Math.round(obj.val);
      const s = Math.round(obj.step);
      numEl.textContent   = v;
      stepEl.textContent  = `t = ${s}`;
      barFill.style.width = `${Math.min(100, v)}%`;
    },
  });
}

function _startPulseDots(slide) {
  const gsap  = window.gsap;
  const dotA  = slide.querySelector('#rl-dot-a');
  const dotR  = slide.querySelector('#rl-dot-r');

  if (!dotA || !dotR) return;

  // Action dot: pulses between agent and env (approximate mid-path)
  gsap.to(dotA, {
    motionPath: {
      path: slide.querySelector('#rl-action-path'),
      align: slide.querySelector('#rl-action-path'),
      autoRotate: false,
      start: 0, end: 1,
    },
    duration: 1.5, ease: 'sine.inOut',
    repeat: -1, repeatDelay: 0.8,
  });

  // Reward dot: pulses back from env to agent
  gsap.to(dotR, {
    motionPath: {
      path: slide.querySelector('#rl-reward-path'),
      align: slide.querySelector('#rl-reward-path'),
      autoRotate: false,
      start: 0, end: 1,
    },
    duration: 1.5, ease: 'sine.inOut',
    repeat: -1, repeatDelay: 0.8,
    delay: 0.75,
  });
}
