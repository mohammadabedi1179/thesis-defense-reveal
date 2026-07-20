// ─────────────────────────────────────────────────────────────────────────────
// Slide 06 — یادگیری تقویتی در ناوبری اسکوتر
// Inspired by state-representation interaction diagram
// Click-through: 2 steps before advancing
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<div class="slide-canvas rl-slide" dir="rtl">

  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>
  <div class="warm-orb orb-three"></div>

  <div class="rl-num">۰۶</div>

  <!-- Header -->
  <div class="rl-header" id="rl-header">
    <span class="obj-eyebrow">۰۷ /  پیش زمینه نظری</span>
    <h2 class="rl-title">یادگیری تقویتی در ناوبری اسکوتر</h2>
  </div>

  <!-- Main interaction diagram -->
  <div class="rl-stage" id="rl-stage">

    <svg class="rl-lines" viewBox="0 0 1320 520" xmlns="http://www.w3.org/2000/svg">

      <defs>
        <marker id="rl-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5"
                markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill="#7D9D9C"/>
        </marker>

        <marker id="rl-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5"
                markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 Z" fill="#C9A27E"/>
        </marker>
      </defs>

      <!-- Observation: left environment → agent -->
      <path id="rl-obs-path"
            d="M 270 255 C 415 255, 460 255, 500 255"
            fill="none"
            stroke="#7D9D9C"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="10 9"
            marker-end="url(#rl-arrow-blue)"/>

      <!-- Action: agent → right environment -->
      <path id="rl-action-path"
            d="M 820 255 C 850 255, 905 255, 1050 255"
            fill="none"
            stroke="#7D9D9C"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="10 9"
            marker-end="url(#rl-arrow-blue)"/>

      <!-- Reward: next environment → agent, clean upper arc -->
      <path id="rl-reward-path"
            d="M 1100 155 C 1040 48, 755 38, 660 125"
            fill="none"
            stroke="#C9A27E"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="2 10"
            marker-end="url(#rl-arrow-amber)"/>

      <!-- Observation label -->
      <g>
        <rect x="337" y="205" width="78" height="48" rx="16"
              fill="rgba(250,246,240,0.80)"
              stroke="rgba(216,202,189,0.72)"
              stroke-width="1"/>
        <text x="376" y="225" text-anchor="middle" class="rl-svg-label teal">
          مشاهده
        </text>
        <text x="376" y="246" text-anchor="middle" class="rl-svg-eq">
          O<tspan baseline-shift="sub">t</tspan>
        </text>
      </g>

      <!-- Action label -->
      <g>
        <rect x="887" y="205" width="78" height="48" rx="16"
              fill="rgba(250,246,240,0.80)"
              stroke="rgba(216,202,189,0.72)"
              stroke-width="1"/>
        <text x="926" y="225" text-anchor="middle" class="rl-svg-label teal">
          کنش
        </text>
        <text x="926" y="246" text-anchor="middle" class="rl-svg-eq">
          a<tspan baseline-shift="sub">t</tspan>
        </text>
      </g>

      <!-- Reward label -->
      <g>
        <rect x="835" y="55" width="86" height="48" rx="16"
              fill="rgba(250,246,240,0.84)"
              stroke="rgba(201,162,126,0.36)"
              stroke-width="1"/>
        <text x="878" y="75" text-anchor="middle" class="rl-svg-label amber">
          پاداش
        </text>
        <text x="878" y="96" text-anchor="middle" class="rl-svg-eq amber">
          r<tspan baseline-shift="sub">t</tspan>
        </text>
      </g>

    </svg>

    <!-- Left environment -->
    <div class="rl-node rl-env-left" id="rl-env-left">
      <div class="rl-node-kicker">محیط در گام فعلی</div>
      <div class="rl-node-title">
        مشاهده کنشگر
      </div>
      <div class="rl-node-sub">
        داده‌های حسگری و وضعیت نسبی هدف و موانع
      </div>
      <div class="rl-node-eq" dir="ltr">O<sub>t</sub></div>
    </div>

    <!-- Agent -->
    <div class="rl-node rl-agent" id="rl-agent">
      <div class="rl-policy-icon">
        <svg viewBox="0 0 64 64" fill="none">
          <!-- input nodes -->
          <circle cx="14" cy="18" r="4" stroke="white" stroke-width="2"/>
          <circle cx="14" cy="32" r="4" stroke="white" stroke-width="2"/>
          <circle cx="14" cy="46" r="4" stroke="white" stroke-width="2"/>

          <!-- hidden nodes -->
          <circle cx="32" cy="24" r="4" stroke="white" stroke-width="2"/>
          <circle cx="32" cy="40" r="4" stroke="white" stroke-width="2"/>

          <!-- output nodes -->
          <circle cx="50" cy="24" r="4" stroke="white" stroke-width="2"/>
          <circle cx="50" cy="40" r="4" stroke="white" stroke-width="2"/>

          <!-- connections -->
          <path d="M18 18L28 24M18 18L28 40M18 32L28 24M18 32L28 40M18 46L28 24M18 46L28 40"
                stroke="white" stroke-width="1.4" opacity="0.55"/>
          <path d="M36 24L46 24M36 24L46 40M36 40L46 24M36 40L46 40"
                stroke="white" stroke-width="1.4" opacity="0.55"/>

          <!-- velocity symbols -->
          <text x="50" y="18" text-anchor="middle"
                fill="white" font-size="8" font-weight="800"
                font-family="Vazirmatn, Tahoma, Arial">v</text>
          <text x="50" y="54" text-anchor="middle"
                fill="white" font-size="8" font-weight="800"
                font-family="Vazirmatn, Tahoma, Arial">ω</text>
        </svg>
      </div>
      <div class="rl-node-kicker">کنشگر</div>
      <div class="rl-node-title">
        سیاست کنترلی
      </div>
      <div class="rl-node-sub">
        انتخاب فرمان مناسب برای حرکت اسکوتر
      </div>
      <div class="rl-node-eq" dir="ltr">π(a | O)</div>
    </div>

    <!-- Right environment -->
    <div class="rl-node rl-env-right" id="rl-env-right">
      <div class="rl-node-kicker">محیط در گام بعدی</div>
      <div class="rl-node-title">
        مشاهده بعدی
      </div>
      <div class="rl-node-sub">
        نتیجه اعمال فرمان و تغییر وضعیت محیط
      </div>
      <div class="rl-node-eq" dir="ltr">O<sub>t+1</sub></div>
    </div>

    <!-- Sensors under left and right environments -->
    <div class="rl-sensor-row rl-sensors-left" id="rl-sensors-left">
      <div class="rl-sensor-card">
        <div class="rl-sensor-icon cam">
          <svg viewBox="0 0 44 44" fill="none">
            <rect x="6" y="14" width="32" height="20" rx="4"/>
            <circle cx="16" cy="24" r="5"/>
            <circle cx="28" cy="24" r="5"/>
          </svg>
        </div>
        <span>دوربین استریو</span>
      </div>

      <div class="rl-sensor-card">
        <div class="rl-sensor-icon us">
          <svg viewBox="0 0 44 44" fill="none">
            <rect x="8" y="16" width="28" height="12" rx="3"/>
            <circle cx="16" cy="22" r="4"/>
            <circle cx="28" cy="22" r="4"/>
            <path d="M4 22c0-3 1-5 2-6M40 22c0-3-1-5-2-6" stroke-dasharray="1 3"/>
          </svg>
        </div>
        <span>فراصوت</span>
      </div>

      <div class="rl-sensor-card">
        <div class="rl-sensor-icon imu">
          <svg viewBox="0 0 44 44" fill="none">
            <rect x="12" y="12" width="20" height="20" rx="3"/>
            <path d="M22 12V4M22 4l-4 4M22 4l4 4"/>
            <path d="M32 22h8M40 22l-4-4M40 22l-4 4"/>
          </svg>
        </div>
        <span>IMU</span>
      </div>

      <div class="rl-sensor-card">
        <div class="rl-sensor-icon enc">
          <svg viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="14"/>
            <circle cx="22" cy="22" r="3"/>
            <path d="M22 8v4M22 30v4M8 22h4M30 22h4"/>
          </svg>
        </div>
        <span>انکودر</span>
      </div>
    </div>

    <div class="rl-sensor-row rl-sensors-right" id="rl-sensors-right">
      <div class="rl-sensor-card mini">
        <span>مشاهده به‌روزشده</span>
      </div>
      <div class="rl-sensor-card mini">
        <span>فاصله جدید</span>
      </div>
      <div class="rl-sensor-card mini">
        <span>وضعیت حرکت</span>
      </div>
      <div class="rl-sensor-card mini">
        <span>ریسک برخورد</span>
      </div>
    </div>

  </div>

  <!-- Mapping strip -->
  <div class="rl-map-strip" id="rl-map-strip">

    <div class="rl-map-item">
      <span>مشاهده</span>
      <strong>هدف، موانع، حسگرها</strong>
    </div>

    <div class="rl-map-item">
      <span>عمل</span>
      <strong>سرعت خطی و زاویه‌ای</strong>
    </div>

    <div class="rl-map-item">
      <span>پاداش</span>
      <strong>پیشرفت، ایمنی، نرمی حرکت</strong>
    </div>

    <div class="rl-map-item">
      <span>هدف آموزش</span>
      <strong>یادگیری سیاست بهتر در طول زمان</strong>
    </div>

  </div>


</div>

<style>
/* ═══════════════════════════════════════════════════════════════
   Slide 06 — RL Navigation Loop
   ═══════════════════════════════════════════════════════════════ */

.rl-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 78% 18%, rgba(125,157,156,0.14), transparent 28%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.rl-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent);
  opacity: .55;
  font-weight: 700;
}

.obj-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.70);
  font-size: 14px;
  font-weight: 850;
  letter-spacing: 0.04em;
}

/* Header */
.rl-header {
  position: absolute;
  top: 38px;
  right: 62px;
  left: 62px;
  z-index: 20;
  text-align: right;
  opacity: 0;
}

.rl-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.70);
  font-size: 12px;
  font-weight: 850;
}

.rl-title {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 42px;
  line-height: 1.16;
  font-weight: 950;
  letter-spacing: -0.035em;
}

.rl-subtitle {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 18px;
  font-weight: 600;
}

/* Main stage */
.rl-stage {
  position: absolute;
  left: 62px;
  right: 62px;
  top: 150px;
  height: 500px;
  border-radius: 32px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.78), rgba(241,232,222,0.60));
  box-shadow:
    0 26px 70px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  overflow: hidden;
  opacity: 0;
  transform: translateY(24px);
}

.rl-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 3;
  pointer-events: none;
  opacity: 0;
}

.rl-svg-label {
  font-family: Vazirmatn, Tahoma, Arial;
  font-size: 17px;
  font-weight: 950;
}

.rl-svg-label.teal {
  fill: #7D9D9C;
}

.rl-svg-label.amber,
.rl-svg-eq.amber {
  fill: #C9A27E;
}

.rl-svg-eq {
  font-family: Vazirmatn, Tahoma, Arial;
  font-size: 15px;
  font-weight: 850;
  fill: #7D9D9C;
}

/* Nodes */
.rl-node {
  position: absolute;
  width: 280px;
  height: 170px;
  border-radius: 28px;
  border: 1.8px solid rgba(216,202,189,0.90);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.92), rgba(241,232,222,0.74));
  box-shadow:
    0 22px 58px rgba(70,63,58,0.11),
    inset 0 0 0 1px rgba(255,255,255,0.42);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  text-align: center;
  z-index: 8;
  opacity: 0;
  transform: translateY(18px);
}

.rl-env-left {
  left: 80px;
  top: 155px;
  border-color: rgba(125,157,156,0.42);
}

.rl-agent {
  left: 50%;
  top: 125px;
  transform: translateX(-50%) translateY(18px);
  width: 300px;
  height: 220px;
  border-radius: 34px;
  border-color: rgba(125,157,156,0.55);
}

.rl-env-right {
  right: 80px;
  top: 155px;
  border-color: rgba(201,162,126,0.46);
}

.rl-policy-icon {
  width: 62px;
  height: 62px;
  border-radius: 22px;
  background:
    linear-gradient(145deg, #7D9D9C, #6f8f8e);
  display: grid;
  place-items: center;
  margin-bottom: 4px;
  box-shadow:
    0 14px 34px rgba(125,157,156,0.26),
    inset 0 0 0 1px rgba(255,255,255,0.22);
}

.rl-policy-icon svg {
  width: 48px;
  height: 48px;
}

.rl-node-kicker {
  color: #B7A99A;
  font-size: 12px;
  font-weight: 900;
}

.rl-node-title {
  color: #463F3A;
  font-size: 24px;
  font-weight: 1000;
  line-height: 1.2;
}

.rl-node-sub {
  color: #6B625B;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.55;
  max-width: 230px;
  opacity: 0.82;
}

.rl-node-eq {
  margin-top: 3px;
  color: #7D9D9C;
  font-size: 19px;
  font-weight: 950;
}

/* Sensor rows */
.rl-sensor-row {
  position: absolute;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  z-index: 7;
  opacity: 0;
  transform: translateY(16px);
}

.rl-sensors-left {
  left: 72px;
  bottom: 34px;
  width: 300px;
}

.rl-sensors-right {
  right: 72px;
  bottom: 34px;
  width: 300px;
}

.rl-sensor-card {
  height: 74px;
  border-radius: 18px;
  border: 1px solid rgba(216,202,189,0.78);
  background: rgba(250,246,240,0.70);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #6B625B;
  font-size: 10.5px;
  font-weight: 800;
  text-align: center;
}

.rl-sensor-card.mini {
  font-size: 11px;
  line-height: 1.35;
  padding: 0 8px;
}

.rl-sensor-icon svg {
  width: 28px;
  height: 28px;
  stroke: #7D9D9C;
  stroke-width: 1.8;
  fill: none;
}

.rl-sensor-icon.enc svg circle:nth-child(2) {
  fill: #7D9D9C;
}

/* Map strip */
.rl-map-strip {
  position: absolute;
  left: 62px;
  right: 62px;
  bottom: 92px;
  height: 78px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,0.84);
  background:
    linear-gradient(90deg, rgba(125,157,156,0.11), rgba(201,162,126,0.10));
  box-shadow:
    0 16px 44px rgba(70,63,58,0.08),
    inset 0 0 0 1px rgba(255,255,255,0.36);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  overflow: hidden;
  opacity: 0;
  transform: translateY(18px);
}

.rl-map-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-left: 1px solid rgba(216,202,189,0.50);
  text-align: center;
  opacity: 0;
  transform: translateY(12px);
}

.rl-map-item:last-child {
  border-left: none;
}

.rl-map-item span {
  color: #B7A99A;
  font-size: 12px;
  font-weight: 900;
}

.rl-map-item strong {
  color: #463F3A;
  font-size: 16px;
  font-weight: 950;
}

/* Bottom */
.rl-bottom {
  position: absolute;
  left: 62px;
  right: 62px;
  bottom: 28px;
  height: 50px;
  border-radius: 18px;
  border: 1px solid rgba(216,202,189,0.78);
  background: rgba(250,246,240,0.66);
  color: #6B625B;
  font-size: 14px;
  font-weight: 720;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(14px);
}

.rl-bottom strong {
  color: #463F3A;
}

.rl-click-hint {
  position: absolute;
  left: 72px;
  bottom: 146px;
  color: rgba(70,63,58,0.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  opacity: 0;
}
</style>
`;

// ─────────────────────────────────────────────────────────────────────────────
// Animation
// Step 0: header + core loop
// Step 1: sensors + updated observation context
// Step 2: mapping strip + connection to SAC/LSTM
// ─────────────────────────────────────────────────────────────────────────────

let _step = 0;

export function animate(slide) {
  const gsap = window.gsap;
  if (!gsap || !slide) return;

  _step = 0;
  gsap.killTweensOf(slide.querySelectorAll('*'));

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  gsap.set(q('#rl-header'), { opacity: 0, y: -18 });
  gsap.set(q('#rl-stage'), { opacity: 0, y: 24 });
  gsap.set(q('.rl-lines'), { opacity: 0 });

  gsap.set(q('#rl-env-left'), { opacity: 0, y: 18 });
  gsap.set(q('#rl-agent'), { opacity: 0, xPercent: -50, y: 18 });
  gsap.set(q('#rl-env-right'), { opacity: 0, y: 18 });

  gsap.set(q('#rl-sensors-left'), { opacity: 0, y: 16 });
  gsap.set(q('#rl-sensors-right'), { opacity: 0, y: 16 });

  gsap.set(q('#rl-map-strip'), { opacity: 0, y: 18 });
  gsap.set(qa('.rl-map-item'), { opacity: 0, y: 12 });

  gsap.set(q('#rl-bottom'), { opacity: 0, y: 14 });
  gsap.set(q('#rl-click-hint'), { opacity: 0 });

  gsap.to(q('#rl-obs-path'), {
    strokeDashoffset: -38,
    duration: 2.6,
    ease: 'none',
    repeat: -1
  });

  gsap.to(q('#rl-action-path'), {
    strokeDashoffset: -38,
    duration: 2.6,
    ease: 'none',
    repeat: -1
  });

  gsap.to(q('#rl-reward-path'), {
    strokeDashoffset: -38,
    duration: 3.1,
    ease: 'none',
    repeat: -1
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('#rl-header'), {
    opacity: 1,
    y: 0,
    duration: 0.55
  }, 0.1);

  tl.to(q('#rl-stage'), {
    opacity: 1,
    y: 0,
    duration: 0.60
  }, 0.36);

  tl.to(q('#rl-env-left'), {
    opacity: 1,
    y: 0,
    duration: 0.44
  }, 0.70);

  tl.to(q('#rl-agent'), {
    opacity: 1,
    y: 0,
    duration: 0.50,
    ease: 'back.out(1.55)'
  }, 0.86);

  tl.to(q('#rl-env-right'), {
    opacity: 1,
    y: 0,
    duration: 0.44
  }, 1.06);

  /* arrows appear only after the blocks */
  tl.to(q('.rl-lines'), {
    opacity: 1,
    duration: 0.55,
    ease: 'power3.out'
  }, 1.42);

  tl.to(q('#rl-click-hint'), {
    opacity: 1,
    duration: 0.35
  }, 1.75);
}

export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap || !slide) return false;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  _step++;

  // Step 1 — reveal sensors and updated observation context
  if (_step === 1) {
    gsap.to(q('#rl-sensors-left'), {
      opacity: 1,
      y: 0,
      duration: 0.46,
      ease: 'power3.out'
    });

    gsap.to(q('#rl-sensors-right'), {
      opacity: 1,
      y: 0,
      duration: 0.46,
      delay: 0.12,
      ease: 'power3.out'
    });

    return true;
  }

  // Step 2 — reveal mapping and connection to algorithm
  if (_step === 2) {
    gsap.to(q('#rl-map-strip'), {
      opacity: 1,
      y: 0,
      duration: 0.48,
      ease: 'power3.out'
    });

    gsap.to(qa('.rl-map-item'), {
      opacity: 1,
      y: 0,
      duration: 0.36,
      stagger: 0.07,
      delay: 0.14,
      ease: 'power3.out'
    });

    gsap.to(q('#rl-bottom'), {
      opacity: 1,
      y: 0,
      duration: 0.42,
      delay: 0.34,
      ease: 'power3.out'
    });

    gsap.to(q('#rl-click-hint'), {
      opacity: 0,
      duration: 0.25
    });

    return true;
  }

  return false;
}