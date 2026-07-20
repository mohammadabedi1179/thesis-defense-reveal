import gsap from 'gsap';

// ─────────────────────────────────────────────────────────────────────────────
// Slide 05 — Research Response
// Clean orbit-core version, Persian-first, low text
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<style>
/* ═══════════════════════════════════════════════════════════════
   Slide 05 — Research Response to Gaps
   Clean orbit-core version
   ═══════════════════════════════════════════════════════════════ */

.obj-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: 'Vazirmatn', 'Tahoma', 'Arial', sans-serif;
  background:
    radial-gradient(circle at 50% 47%, rgba(125,157,156,0.18), transparent 30%),
    radial-gradient(circle at 18% 82%, rgba(201,162,126,0.14), transparent 30%),
    radial-gradient(circle at 82% 16%, rgba(125,157,156,0.10), transparent 26%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 55%, #ede0d2 100%);
}

.obj-canvas::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(216,202,189,0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(216,202,189,0.15) 1px, transparent 1px);
  background-size: 76px 76px;
  mask-image: radial-gradient(circle at 50% 52%, black 0%, transparent 78%);
  opacity: 0.48;
}

/* Header */
.obj-header {
  position: absolute;
  top: 42px;
  right: 68px;
  z-index: 20;
  direction: rtl;
  text-align: right;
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

.obj-title {
  margin: 18px 0 0 0;
  color: #463F3A;
  font-size: 48px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.04em;
}

.obj-subtitle {
  margin: 10px 0 0 0;
  color: #6B625B;
  font-size: 19px;
  font-weight: 620;
}

/* Main stage */
.obj-stage {
  position: absolute;
  left: 70px;
  right: 70px;
  top: 132px;
  bottom: 124px;
  z-index: 5;
}

.obj-field {
  position: absolute;
  left: 50%;
  top: 51%;
  width: 980px;
  height: 610px;
  transform: translate(-50%, -50%);
}

/* Orbit SVG */
.obj-orbit-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  opacity: 0;
}

.obj-orbit-path {
  fill: none;
  stroke: rgba(201,162,126,0.30);
  stroke-width: 1.8;
  stroke-dasharray: 10 10;
}

.obj-orbit-path.teal {
  stroke: rgba(125,157,156,0.32);
}

.obj-orbit-path.soft {
  stroke: rgba(216,202,189,0.35);
  stroke-width: 1.2;
  stroke-dasharray: 7 9;
}

/* Central core */
.obj-core {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 318px;
  height: 318px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 37%, rgba(250,246,240,0.98), rgba(241,232,222,0.88) 58%, rgba(201,162,126,0.18) 100%);
  border: 1.8px solid rgba(216,202,189,0.88);
  box-shadow:
    0 28px 84px rgba(70,63,58,0.18),
    0 0 0 16px rgba(250,246,240,0.42),
    0 0 0 34px rgba(125,157,156,0.055),
    inset 0 0 0 1px rgba(255,255,255,0.52);
  display: grid;
  place-items: center;
  z-index: 10;
  opacity: 0;
}

.obj-core::before {
  content: "";
  position: absolute;
  inset: 24px;
  border-radius: 50%;
  border: 1px dashed rgba(125,157,156,0.32);
  animation: obj-spin 20s linear infinite;
}

.obj-core::after {
  content: "";
  position: absolute;
  inset: 48px;
  border-radius: 50%;
  border: 1px solid rgba(201,162,126,0.25);
}

@keyframes obj-spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.obj-core-text {
  position: relative;
  text-align: center;
  direction: rtl;
  z-index: 3;
}

.obj-core-kicker {
  color: #B7A99A;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.06em;
  margin-bottom: 13px;
}

.obj-core-main {
  color: #463F3A;
  font-size: 34px;
  font-weight: 1000;
  line-height: 1.16;
}

.obj-core-main span {
  color: #7D9D9C;
}

.obj-core-sub {
  margin-top: 13px;
  color: #6B625B;
  font-size: 14px;
  font-weight: 760;
  opacity: 0.82;
}

/* Satellite cards */
.obj-satellite {
  position: absolute;
  width: 238px;
  height: 150px;
  border-radius: 28px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.90), rgba(241,232,222,0.72));
  box-shadow:
    0 22px 58px rgba(70,63,58,0.12),
    inset 0 0 0 1px rgba(255,255,255,0.44);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  direction: rtl;
  text-align: center;
  z-index: 12;
  opacity: 0;
}

.obj-satellite::before {
  content: "";
  position: absolute;
  top: 18px;
  right: 18px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--sat-color, #C9A27E);
  box-shadow: 0 0 0 7px rgba(201,162,126,0.10);
}

.obj-satellite.teal {
  --sat-color: #7D9D9C;
}

.obj-satellite.amber {
  --sat-color: #C9A27E;
}

.obj-sat-icon {
  width: 48px;
  height: 48px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: rgba(250,246,240,0.66);
  border: 1px solid rgba(216,202,189,0.78);
}

.obj-sat-icon svg {
  width: 30px;
  height: 30px;
}

.obj-sat-title {
  color: #463F3A;
  font-size: 21px;
  font-weight: 1000;
  line-height: 1.15;
}

.obj-sat-sub {
  color: #6B625B;
  font-size: 12.8px;
  font-weight: 720;
  line-height: 1.45;
  opacity: 0.78;
  max-width: 176px;
}

/* Satellite positions */
.obj-sat-1 {
  left: calc(50% - 119px);
  top: 4px;
}

.obj-sat-2 {
  right: 34px;
  top: calc(50% - 75px);
}

.obj-sat-3 {
  left: calc(50% - 119px);
  bottom: 4px;
}

.obj-sat-4 {
  left: 34px;
  top: calc(50% - 75px);
}

.obj-gap-tags {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 980px;
  height: 610px;
  transform: translate(-50%, -50%);
  z-index: 8;
  pointer-events: none;
}

.obj-gap-tag {
  position: absolute;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.78);
  background: rgba(250,246,240,0.78);
  color: rgba(107,98,91,0.80);
  font-size: 12.5px;
  font-weight: 850;
  direction: rtl;
  opacity: 0;
  box-shadow: 0 8px 24px rgba(70,63,58,0.06);
  white-space: nowrap;

  /* مرکز هر بلوک روی نقطه تقاطع قرار بگیرد */
  transform: translate(-50%, -50%);
}

/* چهار نقطه تقاطع دو بیضی */
.obj-tag-1 {
  left: 690px;
  top: 113px;
}

.obj-tag-2 {
  left: 290px;
  top: 113px;
}

.obj-tag-3 {
  left: 690px;
  top: 497px;
}

.obj-tag-4 {
  left: 290px;
  top: 497px;
}

/* Outcome strip */
.obj-outcome-strip {
  position: absolute;
  left: 70px;
  right: 70px;
  bottom: 30px;
  height: 72px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(90deg, rgba(125,157,156,0.12), rgba(201,162,126,0.12));
  box-shadow:
    0 18px 48px rgba(70,63,58,0.09),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  overflow: hidden;
  opacity: 0;
  transform: translateY(18px);
}

.obj-outcome {
  display: flex;
  align-items: center;
  justify-content: center;
  direction: rtl;
  color: #463F3A;
  font-size: 22px;
  font-weight: 1000;
  border-left: 1px solid rgba(216,202,189,0.52);
  opacity: 0;
  transform: translateY(14px);
}

.obj-outcome:last-child {
  border-left: none;
}

.obj-outcome span {
  color: #7D9D9C;
  margin-left: 8px;
}

/* Click hint */
.obj-click-hint {
  position: absolute;
  left: 76px;
  bottom: 112px;
  color: rgba(70,63,58,0.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  z-index: 30;
}
</style>

<div class="slide-canvas obj-canvas">

  <!-- Header -->
  <div class="obj-header">
    <span class="obj-eyebrow">۰۵ / اهداف و مشارکت‌ها</span>
    <h2 class="obj-title">پاسخ پژوهش به شکاف‌ها</h2>
    <p class="obj-subtitle">یک چارچوب یادگیری‌محور، ایمن و قابل‌اجرا</p>
  </div>

  <!-- Central stage -->
  <div class="obj-stage">
    <div class="obj-field">

      <!-- Orbits -->
      <svg class="obj-orbit-svg" viewBox="0 0 980 610" xmlns="http://www.w3.org/2000/svg">
        <ellipse class="obj-orbit-path" cx="490" cy="305" rx="390" ry="224"/>
        <ellipse class="obj-orbit-path teal" cx="490" cy="305" rx="280" ry="275"/>
        <circle class="obj-orbit-path soft" cx="490" cy="305" r="192"/>
      </svg>

      <!-- Small gap tags -->
      <div class="obj-gap-tags">
        <div class="obj-gap-tag obj-tag-1">محیط دینامیکی</div>
        <div class="obj-gap-tag obj-tag-2">پلتفرم سنگین</div>
        <div class="obj-gap-tag obj-tag-3">ایمنی فعال</div>
        <div class="obj-gap-tag obj-tag-4">فرمان قابل‌اجرا</div>
      </div>

      <!-- Core -->
      <div class="obj-core">
        <div class="obj-core-text">
          <div class="obj-core-kicker">چارچوب پیشنهادی</div>
          <div class="obj-core-main">
            <span>LSTM-SAC</span><br/>
            + سپر ایمنی
          </div>
          <div class="obj-core-sub">تصمیم‌گیری پیوسته با لایه محافظ</div>
        </div>
      </div>

      <!-- Satellite 1 -->
      <div class="obj-satellite obj-sat-1 amber">
        <div class="obj-sat-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="8" cy="24" r="4" stroke="#7D9D9C" stroke-width="2"/>
            <circle cx="24" cy="8" r="5" stroke="#C9A27E" stroke-width="2"/>
            <path d="M10 22C14 16 18 14 22 10" stroke="#7D9D9C" stroke-width="2.4"
                  stroke-linecap="round" stroke-dasharray="4 4"/>
          </svg>
        </div>
        <div class="obj-sat-title">ناوبری هدف‌محور</div>
        <div class="obj-sat-sub">حرکت به سمت هدف در محیط داخلی</div>
      </div>

      <!-- Satellite 2 -->
      <div class="obj-satellite obj-sat-2 teal">
        <div class="obj-sat-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <rect x="6" y="8" width="20" height="16" rx="4" stroke="#7D9D9C" stroke-width="2"/>
            <path d="M10 16H22" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
            <path d="M16 10V22" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
            <circle cx="16" cy="16" r="3" fill="#7D9D9C" opacity="0.55"/>
          </svg>
        </div>
        <div class="obj-sat-title">حافظه زمانی</div>
        <div class="obj-sat-sub">پردازش دنباله موانع با LSTM</div>
      </div>

      <!-- Satellite 3 -->
      <div class="obj-satellite obj-sat-3 amber">
        <div class="obj-sat-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 4L26 8V16C26 23 16 28 16 28C16 28 6 23 6 16V8L16 4Z"
                  stroke="#7D9D9C" stroke-width="2" stroke-linejoin="round"/>
            <path d="M11 16L15 20L22 12" stroke="#C9A27E" stroke-width="2.4"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="obj-sat-title">سپر ایمنی</div>
        <div class="obj-sat-sub">کاهش ریسک فرمان‌های پرخطر</div>
      </div>

      <!-- Satellite 4 -->
      <div class="obj-satellite obj-sat-4 teal">
        <div class="obj-sat-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <rect x="5" y="17" width="22" height="8" rx="3" stroke="#7D9D9C" stroke-width="2"/>
            <circle cx="10" cy="26" r="2.5" fill="#463F3A" opacity="0.70"/>
            <circle cx="22" cy="26" r="2.5" fill="#463F3A" opacity="0.70"/>
            <path d="M8 10H24" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
            <path d="M11 7L8 10L11 13" stroke="#C9A27E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 7L24 10L21 13" stroke="#C9A27E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="obj-sat-title">اعتبارسنجی عملی</div>
        <div class="obj-sat-sub">از شبیه‌سازی تا اسکوتر واقعی</div>
      </div>

    </div>
  </div>

  <!-- Outcome strip -->
  <div class="obj-outcome-strip">
    <div class="obj-outcome"><span>●</span>تطبیقی</div>
    <div class="obj-outcome"><span>●</span>ایمن</div>
    <div class="obj-outcome"><span>●</span>روان</div>
    <div class="obj-outcome"><span>●</span>قابل‌اجرا</div>
  </div>

  <div class="obj-click-hint">click to reveal</div>
</div>
`;

// ─────────────────────────────────────────────────────────────────────────────
// Animation
// Step 0: header + core
// Step 1: orbit + satellites
// Step 2: outcome strip
// ─────────────────────────────────────────────────────────────────────────────

export function animate(slide) {
  if (!slide) return;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  slide.dataset.step = '0';

  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(q('.obj-header'), {
    opacity: 0,
    y: -18
  });

  gsap.set(q('.obj-orbit-svg'), {
    opacity: 0
  });

  gsap.set(q('.obj-core'), {
    opacity: 0,
    scale: 0.82,
    xPercent: -50,
    yPercent: -50
  });

  gsap.set(qa('.obj-satellite'), {
    opacity: 0,
    y: 24,
    scale: 0.92
  });

  gsap.set(qa('.obj-gap-tag'), {
    opacity: 0,
    y: 10
  });

  gsap.set(q('.obj-outcome-strip'), {
    opacity: 0,
    y: 18
  });

  gsap.set(qa('.obj-outcome'), {
    opacity: 0,
    y: 14
  });

  gsap.set(q('.obj-click-hint'), {
    opacity: 0
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('.obj-header'), {
    opacity: 1,
    y: 0,
    duration: 0.55
  }, 0.1);

  tl.to(q('.obj-core'), {
    opacity: 1,
    scale: 1,
    duration: 0.72,
    ease: 'back.out(1.85)'
  }, 0.50);

  tl.to(q('.obj-click-hint'), {
    opacity: 1,
    duration: 0.35
  }, 1.05);
}

export function onClick(slide) {
  if (!slide) return false;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  const step = Number(slide.dataset.step || '0');

  // Step 1 — reveal orbit, gap tags, and research components
  if (step === 0) {
    gsap.to(q('.obj-orbit-svg'), {
      opacity: 1,
      duration: 0.60,
      ease: 'power3.out'
    });

    gsap.to(qa('.obj-gap-tag'), {
      opacity: 1,
      y: 0,
      duration: 0.38,
      stagger: 0.08,
      delay: 0.10,
      ease: 'power3.out'
    });

    gsap.to(qa('.obj-satellite'), {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.56,
      stagger: 0.13,
      delay: 0.20,
      ease: 'back.out(1.55)'
    });

    slide.dataset.step = '1';
    return true;
  }

  // Step 2 — reveal final outcome strip
  if (step === 1) {
    gsap.to(q('.obj-outcome-strip'), {
      opacity: 1,
      y: 0,
      duration: 0.50,
      ease: 'power3.out'
    });

    gsap.to(qa('.obj-outcome'), {
      opacity: 1,
      y: 0,
      duration: 0.38,
      stagger: 0.08,
      delay: 0.18,
      ease: 'power3.out'
    });

    gsap.to(q('.obj-click-hint'), {
      opacity: 0,
      duration: 0.25
    });

    slide.dataset.step = '2';
    return true;
  }

  return false;
}