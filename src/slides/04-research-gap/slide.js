import gsap from 'gsap';

// ─────────────────────────────────────────────────────────────────────────────
// Slide 04 — Research Gap
// Minimal, keyword-based, defense-friendly version
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<style>
/* ═══════════════════════════════════════════════════════════════
   Slide 04 — Research Gap
   Minimal keyword-based layout
   ═══════════════════════════════════════════════════════════════ */

.rg-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: 'Vazirmatn', 'Tahoma', 'Arial', sans-serif;
  background:
    radial-gradient(circle at 82% 18%, rgba(125,157,156,0.16), transparent 28%),
    radial-gradient(circle at 18% 82%, rgba(201,162,126,0.14), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
}

/* Header */
.rg-header {
  position: absolute;
  top: 42px;
  right: 68px;
  z-index: 20;
  direction: rtl;
  text-align: right;
}

.rg-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.70);
  color: rgba(107,98,91,0.70);
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.06em;
}

.rg-title {
  margin: 18px 0 0 0;
  color: #463F3A;
  font-size: 48px;
  line-height: 1.15;
  font-weight: 900;
  letter-spacing: -0.035em;
}

.rg-subtitle {
  margin: 10px 0 0 0;
  color: #6B625B;
  font-size: 19px;
  font-weight: 550;
}

/* Main body */
.rg-body {
  position: absolute;
  left: 62px;
  right: 62px;
  top: 150px;
  bottom: 68px;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 34px;
  align-items: center;
}

/* Matrix panel */
.rg-matrix-panel {
  position: relative;
  height: 600px;
  align-self: center;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,0.88);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.74), rgba(241,232,222,0.62));
  box-shadow:
    0 26px 70px rgba(70,63,58,0.11),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  overflow: hidden;
  opacity: 0;
  transform: translateX(-28px);
}

.rg-matrix-title {
  position: absolute;
  top: 26px;
  right: 30px;
  z-index: 3;
  direction: rtl;
  color: rgba(107,98,91,0.72);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.08em;
}

.rg-matrix-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Gap panel */
.rg-gap-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 18px;
  direction: rtl;
}

.rg-gap-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 96px;
  padding: 18px 22px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,0.88);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.82), rgba(241,232,222,0.68));
  box-shadow:
    0 18px 48px rgba(70,63,58,0.09),
    inset 0 0 0 1px rgba(255,255,255,0.42);
  opacity: 0;
  transform: translateX(36px);
}

.rg-gap-card::after {
  content: "";
  position: absolute;
  right: -1px;
  top: 18px;
  bottom: 18px;
  width: 5px;
  border-radius: 999px;
  background: var(--gap-color, #C9A27E);
}

.rg-gap-icon {
  flex: 0 0 auto;
  width: 54px;
  height: 54px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(216,202,189,0.75);
  background: rgba(250,246,240,0.64);
}

.rg-gap-icon svg {
  width: 31px;
  height: 31px;
}

.rg-gap-content {
  flex: 1;
  text-align: right;
}

.rg-gap-title {
  margin: 0;
  color: #463F3A;
  font-size: 25px;
  font-weight: 900;
  line-height: 1.2;
}

.rg-gap-keywords {
  margin-top: 7px;
  color: #6B625B;
  font-size: 15px;
  font-weight: 600;
  opacity: 0.76;
}

.rg-gap-card.teal {
  --gap-color: #7D9D9C;
}

.rg-gap-card.amber {
  --gap-color: #C9A27E;
}

/* Need banner */
.rg-need-banner {
  position: absolute;
  left: 62px;
  right: 62px;
  bottom: 28px;
  min-height: 58px;
  border-radius: 20px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(90deg, rgba(125,157,156,0.13), rgba(201,162,126,0.12));
  box-shadow:
    0 16px 44px rgba(70,63,58,0.08),
    inset 0 0 0 1px rgba(255,255,255,0.36);
  display: flex;
  align-items: center;
  justify-content: center;
  direction: rtl;
  opacity: 0;
  transform: translateY(18px);
}

.rg-need-text {
  color: #463F3A;
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -0.02em;
}

.rg-need-text span {
  color: #7D9D9C;
}

/* Bottom small hint */
.rg-click-hint {
  position: absolute;
  left: 70px;
  bottom: 98px;
  color: rgba(70,63,58,0.34);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

/* Matrix SVG text */
.rg-svg-text {
  font-family: Vazirmatn, Tahoma, Arial;
}

.rg-cell {
  opacity: 0;
}

.rg-row-label {
  fill: #463F3A;
  font-size: 14px;
  font-weight: 800;
}

.rg-row-sub {
  fill: #B7A99A;
  font-size: 10px;
  font-weight: 700;
}

.rg-col-title {
  fill: #463F3A;
  font-size: 13px;
  font-weight: 850;
}

.rg-col-sub {
  fill: #B7A99A;
  font-size: 10px;
  font-weight: 650;
}

.rg-dot-empty {
  fill: none;
  stroke: #B7A99A;
  stroke-width: 3;
  opacity: 0.72;
}

.rg-dot-half {
  fill: #E0B37E;
  opacity: 0.88;
}

.rg-dot-full {
  fill: #7D9D9C;
  opacity: 0.94;
}

.rg-legend-text {
  fill: #6B625B;
  font-size: 11px;
  font-weight: 650;
}
</style>

<div class="slide-canvas rg-canvas">
  <div class="soft-grid" style="opacity:0.30"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <!-- Header -->
  <div class="rg-header">
    <span class="rg-eyebrow">۰۴ / شکاف پژوهشی</span>
    <h2 class="rg-title">شکاف پژوهشی</h2>
    <p class="rg-subtitle">از روش‌های موجود تا نیاز پژوهش حاضر</p>
  </div>

  <!-- Body -->
  <div class="rg-body">

    <!-- Left matrix -->
    <div class="rg-matrix-panel">
      <div class="rg-matrix-title">مقایسه فشرده رویکردها</div>

      <svg class="rg-matrix-svg" viewBox="0 0 760 660" xmlns="http://www.w3.org/2000/svg">

        <!-- Background grid -->
        <g opacity="0.38">
          <rect x="38" y="82" width="684" height="460" rx="22"
                fill="rgba(250,246,240,0.56)"
                stroke="rgba(216,202,189,0.82)" stroke-width="1.4"/>

          <line x1="210" y1="82" x2="210" y2="542" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
          <line x1="380" y1="82" x2="380" y2="542" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
          <line x1="550" y1="82" x2="550" y2="542" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>

          <line x1="38" y1="174" x2="722" y2="174" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
          <line x1="38" y1="266" x2="722" y2="266" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
          <line x1="38" y1="358" x2="722" y2="358" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
          <line x1="38" y1="450" x2="722" y2="450" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
        </g>

        <!-- Highlight this work column -->
        <rect x="550" y="82" width="172" height="460" rx="22"
              fill="rgba(125,157,156,0.08)"
              stroke="rgba(125,157,156,0.26)" stroke-width="1.2"/>

        <!-- Column headers -->
        <g class="rg-svg-text">
          <text x="124" y="118" text-anchor="middle" class="rg-col-title">روش‌های کلاسیک</text>
          <text x="124" y="139" text-anchor="middle" class="rg-col-sub">APF / DWA / MPC</text>

          <text x="295" y="118" text-anchor="middle" class="rg-col-title">DRL پایه</text>
          <text x="295" y="139" text-anchor="middle" class="rg-col-sub">مدل‌های ساده‌تر</text>

          <text x="636" y="118" text-anchor="middle" class="rg-col-title" fill="#7D9D9C">این پژوهش</text>
          <text x="636" y="139" text-anchor="middle" class="rg-col-sub">LSTM-SAC + Shield</text>
        </g>

        <!-- Row labels -->
        <g class="rg-svg-text">
          <text x="470" y="214" text-anchor="middle" class="rg-row-label">محیط دینامیکی</text>
          <text x="470" y="235" text-anchor="middle" class="rg-row-sub">Dynamic scene</text>

          <text x="470" y="306" text-anchor="middle" class="rg-row-label">پلتفرم سنگین</text>
          <text x="470" y="327" text-anchor="middle" class="rg-row-sub">Heavy platform</text>

          <text x="470" y="398" text-anchor="middle" class="rg-row-label">ایمنی فعال</text>
          <text x="470" y="419" text-anchor="middle" class="rg-row-sub">Runtime safety</text>

          <text x="470" y="490" text-anchor="middle" class="rg-row-label">فرمان قابل‌اجرا</text>
          <text x="470" y="511" text-anchor="middle" class="rg-row-sub">Executable command</text>
        </g>

        <!-- Dots: Classical column -->
        <g class="rg-cell">
          <circle cx="124" cy="220" r="13" class="rg-dot-half"/>
          <circle cx="124" cy="312" r="13" class="rg-dot-empty"/>
          <circle cx="124" cy="404" r="13" class="rg-dot-half"/>
          <circle cx="124" cy="496" r="13" class="rg-dot-half"/>
        </g>

        <!-- Dots: DRL column -->
        <g class="rg-cell">
          <circle cx="295" cy="220" r="13" class="rg-dot-half"/>
          <circle cx="295" cy="312" r="13" class="rg-dot-empty"/>
          <circle cx="295" cy="404" r="13" class="rg-dot-empty"/>
          <circle cx="295" cy="496" r="13" class="rg-dot-half"/>
        </g>

        <!-- Dots: This work column -->
        <g class="rg-cell">
          <circle cx="636" cy="220" r="13" class="rg-dot-full"/>
          <circle cx="636" cy="312" r="13" class="rg-dot-full"/>
          <circle cx="636" cy="404" r="13" class="rg-dot-full"/>
          <circle cx="636" cy="496" r="13" class="rg-dot-full"/>
        </g>

        <!-- Legend -->
        <g class="rg-svg-text" transform="translate(80, 590)">
          <circle cx="0" cy="0" r="9" class="rg-dot-full"/>
          <text x="18" y="4" class="rg-legend-text">زیاد</text>

          <circle cx="94" cy="0" r="9" class="rg-dot-half"/>
          <text x="112" y="4" class="rg-legend-text">متوسط</text>

          <circle cx="210" cy="0" r="9" class="rg-dot-empty"/>
          <text x="228" y="4" class="rg-legend-text">کم</text>
        </g>
      </svg>
    </div>

    <!-- Right gap cards -->
    <div class="rg-gap-panel">

      <div class="rg-gap-card amber">
        <div class="rg-gap-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="11" cy="12" r="5" stroke="#C9A27E" stroke-width="2"/>
            <circle cx="22" cy="10" r="4" stroke="#7D9D9C" stroke-width="2"/>
            <path d="M5 25C7 20 15 20 17 25" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
            <path d="M17 24C19 20 26 20 28 24" stroke="#7D9D9C" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">محیط دینامیکی</h3>
          <div class="rg-gap-keywords">موانع متحرک • مسیر نامطمئن</div>
        </div>
      </div>

      <div class="rg-gap-card teal">
        <div class="rg-gap-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <rect x="6" y="12" width="20" height="10" rx="3" stroke="#7D9D9C" stroke-width="2"/>
            <circle cx="10" cy="24" r="3" stroke="#463F3A" stroke-width="2"/>
            <circle cx="22" cy="24" r="3" stroke="#463F3A" stroke-width="2"/>
            <path d="M16 7V12" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">پلتفرم سنگین</h3>
          <div class="rg-gap-keywords">اینرسی • تأخیر توقف • محدودیت موتور</div>
        </div>
      </div>

      <div class="rg-gap-card amber">
        <div class="rg-gap-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M16 4L26 8V16C26 23 16 28 16 28C16 28 6 23 6 16V8L16 4Z"
                  stroke="#7D9D9C" stroke-width="2" stroke-linejoin="round"/>
            <path d="M11 16L15 20L22 12" stroke="#C9A27E" stroke-width="2.4"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">ایمنی فعال</h3>
          <div class="rg-gap-keywords">فراتر از تابع پاداش</div>
        </div>
      </div>

      <div class="rg-gap-card teal">
        <div class="rg-gap-icon">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M5 23C10 10 20 26 27 9" stroke="#7D9D9C" stroke-width="2.5"
                  stroke-linecap="round"/>
            <path d="M7 8H25" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"
                  stroke-dasharray="3 4"/>
          </svg>
        </div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">فرمان قابل‌اجرا</h3>
          <div class="rg-gap-keywords">نرم • پیوسته • مناسب پلتفرم واقعی</div>
        </div>
      </div>

    </div>
  </div>

  <!-- Bottom need statement -->
  <div class="rg-need-banner">
    <div class="rg-need-text">
      نیاز پژوهش: <span>ناوبری یادگیری‌محور، ایمن و قابل‌پیاده‌سازی</span>
    </div>
  </div>

  <div class="rg-click-hint">click to reveal</div>
</div>
`;

// ─────────────────────────────────────────────────────────────────────────────
// Animation
// Step 0: only header
// Step 1: reveal keyword gap cards
// Step 2: reveal matrix + need statement
// ─────────────────────────────────────────────────────────────────────────────

export function animate(slide) {
  if (!slide) return;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  slide.dataset.step = '0';

  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(q('.rg-header'), {
    opacity: 0,
    y: -18
  });

  gsap.set(qa('.rg-gap-card'), {
    opacity: 0,
    x: 36
  });

  gsap.set(q('.rg-matrix-panel'), {
    opacity: 0,
    x: -28
  });

  gsap.set(qa('.rg-cell'), {
    opacity: 0,
    scale: 0.85,
    transformOrigin: 'center center'
  });

  gsap.set(q('.rg-need-banner'), {
    opacity: 0,
    y: 18
  });

  gsap.set(q('.rg-click-hint'), {
    opacity: 0
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('.rg-header'), {
    opacity: 1,
    y: 0,
    duration: 0.55
  }, 0.1);

  tl.to(q('.rg-click-hint'), {
    opacity: 1,
    duration: 0.35
  }, 0.65);
}

export function onClick(slide) {
  if (!slide) return false;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  const step = Number(slide.dataset.step || '0');

  // Step 1 — reveal all research gap keyword cards
  if (step === 0) {
    gsap.to(qa('.rg-gap-card'), {
      opacity: 1,
      x: 0,
      duration: 0.52,
      stagger: 0.12,
      ease: 'back.out(1.45)'
    });

    slide.dataset.step = '1';
    return true;
  }

  // Step 2 — reveal matrix and need statement
  if (step === 1) {
    gsap.to(q('.rg-matrix-panel'), {
      opacity: 1,
      x: 0,
      duration: 0.62,
      ease: 'power3.out'
    });

    gsap.to(qa('.rg-cell'), {
      opacity: 1,
      scale: 1,
      duration: 0.32,
      stagger: 0.10,
      delay: 0.28,
      ease: 'back.out(1.8)'
    });

    gsap.to(q('.rg-need-banner'), {
      opacity: 1,
      y: 0,
      duration: 0.52,
      delay: 0.42,
      ease: 'power3.out'
    });

    gsap.to(q('.rg-click-hint'), {
      opacity: 0,
      duration: 0.25
    });

    slide.dataset.step = '2';
    return true;
  }

  return false;
}