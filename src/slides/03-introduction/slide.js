import './style.css';
import gsap from 'gsap';

// ── Per-slide mutable state (reset on each animate() call) ─────────────────
let _step     = 0;
let _moTweens = [];   // GSAP repeat tweens for moving obstacles

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT LOGIC
//
// Scooter center  ≈ (127, 582)       Goal center ≈ (1345, 55)
// Diagonal from scooter to goal at key x-values (y = 582 + (55-582)*(x-127)/(1345-127)):
//   x=390  → y≈461    x=720  → y≈320    x=1060 → y≈186    x=1185 → y≈144
//
// Static obstacles (dark, ✕): placed ABOVE the path so path curves below them.
//   SO1 (390, 420)  path below at ≈452  gap≈32px ✓
//   SO2 (720, 285)  path below at ≈322  gap≈37px ✓
//   SO3 (1060,152)  path below at ≈185  gap≈33px ✓
//
// Moving obstacles (teal person): start BELOW the path, oscillate UP across it.
//   MO1 start (490, 508)   path≈400  initial-gap=108px  peak y=508-165=343 → crosses ✓
//   MO2 start (820, 372)   path≈272  initial-gap=100px  peak y=372-155=217 → crosses ✓
//   MO3 start (1185, 238)  path≈144  initial-gap= 94px  peak y=238-175= 63 → crosses ✓
//
// Path (bezier, threads between static above and moving below):
//   M 127 582 C 250 508, 380 452, 510 400
//             C 640 348, 750 318, 850 278
//             C 950 238, 1080 190, 1200 148
//             C 1270 120, 1310 85, 1345 55
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<div class="slide-canvas intro-canvas">
  <div class="soft-grid intro-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <!-- Title (always visible) -->
  <div class="intro-header" dir="rtl" style="opacity:0">
    <span class="intro-eyebrow">۰۳ / مقدمه و بیان مسئله</span>
    <h2 class="intro-title">ناوبری خودران در محیط‌های دینامیکی</h2>
    <p class="intro-sub">حرکت ایمن به سمت هدف، بدون GPS و در حضور موانع</p>
    <div class="intro-keywords" style="margin-top:12px; display:inline-flex; gap:14px; align-items:center; padding:8px 16px; border-radius:999px; border:1px solid rgba(216,202,189,0.78); background:rgba(250,246,240,0.62); color:#7D9D9C; font-size:18px; font-weight:850; letter-spacing:0.02em;">ایمن • روان • قابل‌اجرا</div>
  </div>

  <!-- Scenario diagram -->
  <div class="intro-scene" style="opacity:0">
    <svg class="intro-svg" viewBox="0 0 1464 668" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow-amber" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <marker id="arr-path" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#C9A27E" opacity="0.85"/>
        </marker>
        <style>
          .goal-ring-pulse {
            transform-box:fill-box; transform-origin:center;
            animation: gp 2.2s ease-in-out infinite;
          }
          @keyframes gp {
            0%,100%{ transform:scale(1);   opacity:.55; }
            50%    { transform:scale(1.8); opacity:.10; }
          }
        </style>
      </defs>

      <!-- Floor + grid -->
      <rect x="4" y="4" width="1456" height="660" rx="18"
            fill="rgba(250,246,240,0.58)" stroke="rgba(216,202,189,0.65)" stroke-width="1.5"/>
      <g stroke="rgba(216,202,189,0.24)" stroke-width="0.7">
        <line x1="120" y1="4" x2="120" y2="664"/><line x1="240" y1="4" x2="240" y2="664"/>
        <line x1="360" y1="4" x2="360" y2="664"/><line x1="480" y1="4" x2="480" y2="664"/>
        <line x1="600" y1="4" x2="600" y2="664"/><line x1="720" y1="4" x2="720" y2="664"/>
        <line x1="840" y1="4" x2="840" y2="664"/><line x1="960" y1="4" x2="960" y2="664"/>
        <line x1="1080" y1="4" x2="1080" y2="664"/><line x1="1200" y1="4" x2="1200" y2="664"/>
        <line x1="1320" y1="4" x2="1320" y2="664"/>
        <line x1="4" y1="80"  x2="1460" y2="80"/> <line x1="4" y1="160" x2="1460" y2="160"/>
        <line x1="4" y1="240" x2="1460" y2="240"/><line x1="4" y1="320" x2="1460" y2="320"/>
        <line x1="4" y1="400" x2="1460" y2="400"/><line x1="4" y1="480" x2="1460" y2="480"/>
        <line x1="4" y1="560" x2="1460" y2="560"/>
      </g>

      <!-- Navigation path (hidden until final reveal) -->
      <path class="nav-path" opacity="0"
            d="M 127 582
               C 250 508, 380 452, 510 400
               C 640 348, 750 318, 850 278
               C 950 238, 1080 190, 1200 148
               C 1270 120, 1310 85, 1345 55"
            fill="none" stroke="#C9A27E" stroke-width="3.5"
            stroke-dasharray="12 8" marker-end="url(#arr-path)"/>

      <!-- ROBOT (always visible) -->
      <g class="robot-group" transform="translate(80, 557)">
        <circle cx="47" cy="25" r="55"
                fill="none" stroke="#7D9D9C" stroke-width="1" stroke-dasharray="4 5" opacity="0.18"/>
        <circle cx="47" cy="25" r="98"
                fill="none" stroke="#7D9D9C" stroke-width="0.8" stroke-dasharray="3 7" opacity="0.10"/>
        <rect x="4" y="11" width="86" height="30" rx="8" fill="#7D9D9C" opacity="0.90"/>
        <ellipse cx="18" cy="11" rx="10" ry="5" fill="#3D3830" opacity="0.72"/>
        <ellipse cx="76" cy="11" rx="10" ry="5" fill="#3D3830" opacity="0.72"/>
        <ellipse cx="18" cy="41" rx="10" ry="5" fill="#3D3830" opacity="0.72"/>
        <ellipse cx="76" cy="41" rx="10" ry="5" fill="#3D3830" opacity="0.72"/>
        <polygon points="92,26 110,19 110,33" fill="#7D9D9C" opacity="0.72"/>
        <text x="47" y="64" text-anchor="middle"
              font-family="Vazirmatn,Tahoma,Arial" font-size="13" fill="#7D9D9C" opacity="0.82">اسکوتر</text>
      </g>

      <!-- GOAL (hidden → step 1) -->
      <g class="goal-group" opacity="0" transform="translate(1345, 55)">
        <circle class="goal-ring-pulse" cx="0" cy="0" r="34"
                fill="none" stroke="#C9A27E" stroke-width="1.5"/>
        <circle cx="0" cy="0" r="21"
                fill="rgba(201,162,126,0.18)" stroke="#C9A27E" stroke-width="2" opacity="0.88"/>
        <circle cx="0" cy="0" r="9" fill="#C9A27E" opacity="0.95"/>
        <text x="0" y="50" text-anchor="middle"
              font-family="Vazirmatn,Tahoma,Arial" font-size="13" fill="#C9A27E" opacity="0.82">هدف</text>
      </g>

      <!-- STATIC OBSTACLES (hidden → step 2) — placed ABOVE path -->
      <g class="static-obs-group" opacity="0">
        <g class="so" transform="translate(390, 420)">
          <circle cx="0" cy="0" r="22" fill="rgba(70,63,58,0.74)" stroke="rgba(50,44,40,0.9)" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="none" stroke="rgba(250,246,240,0.35)" stroke-width="1.5"/>
          <line x1="-7" y1="-7" x2="7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="7" y1="-7" x2="-7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <text x="0" y="-32" text-anchor="middle"
                font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(70,63,58,0.65)">مانع ثابت</text>
        </g>
        <g class="so" transform="translate(720, 285)">
          <circle cx="0" cy="0" r="22" fill="rgba(70,63,58,0.74)" stroke="rgba(50,44,40,0.9)" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="none" stroke="rgba(250,246,240,0.35)" stroke-width="1.5"/>
          <line x1="-7" y1="-7" x2="7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="7" y1="-7" x2="-7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <text x="0" y="-32" text-anchor="middle"
                font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(70,63,58,0.65)">مانع ثابت</text>
        </g>
        <g class="so" transform="translate(1060, 152)">
          <circle cx="0" cy="0" r="22" fill="rgba(70,63,58,0.74)" stroke="rgba(50,44,40,0.9)" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="9" fill="none" stroke="rgba(250,246,240,0.35)" stroke-width="1.5"/>
          <line x1="-7" y1="-7" x2="7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="7" y1="-7" x2="-7" y2="7" stroke="rgba(250,246,240,0.40)" stroke-width="1.8" stroke-linecap="round"/>
          <text x="0" y="-32" text-anchor="middle"
                font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(70,63,58,0.65)">مانع ثابت</text>
        </g>
      </g>

      <!-- MOVING OBSTACLES (hidden → step 3) -->
      <g class="moving-obs-group" opacity="0">

        <g class="mo mo1" transform="translate(490, 508)">
          <g class="mo-motion">
            <g class="mo-body">
              <circle cx="0" cy="-15" r="13" fill="rgba(125,157,156,0.85)" stroke="#4E7877" stroke-width="1.5"/>
              <rect x="-10" y="0" width="20" height="24" rx="7"
                    fill="rgba(125,157,156,0.75)" stroke="#4E7877" stroke-width="1.3"/>
              <line x1="0" y1="-28" x2="0" y2="-48"
                    stroke="#4E7877" stroke-width="2" stroke-linecap="round"/>
              <polygon points="-5,-44 0,-54 5,-44" fill="#4E7877" opacity="0.8"/>
              <text x="0" y="46" text-anchor="middle"
                    font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(78,120,119,0.80)">مانع متحرک</text>
            </g>
          </g>
        </g>

        <g class="mo mo2" transform="translate(820, 372)">
          <g class="mo-motion">
            <g class="mo-body">
              <circle cx="0" cy="-15" r="13" fill="rgba(125,157,156,0.85)" stroke="#4E7877" stroke-width="1.5"/>
              <rect x="-10" y="0" width="20" height="24" rx="7"
                    fill="rgba(125,157,156,0.75)" stroke="#4E7877" stroke-width="1.3"/>
              <line x1="-10" y1="-22" x2="-26" y2="-38"
                    stroke="#4E7877" stroke-width="2" stroke-linecap="round"/>
              <polygon points="-30,-30 -30,-42 -18,-38" fill="#4E7877" opacity="0.8"/>
              <text x="0" y="46" text-anchor="middle"
                    font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(78,120,119,0.80)">مانع متحرک</text>
            </g>
          </g>
        </g>

        <g class="mo mo3" transform="translate(1185, 238)">
          <g class="mo-motion">
            <g class="mo-body">
              <circle cx="0" cy="-15" r="13" fill="rgba(125,157,156,0.85)" stroke="#4E7877" stroke-width="1.5"/>
              <rect x="-10" y="0" width="20" height="24" rx="7"
                    fill="rgba(125,157,156,0.75)" stroke="#4E7877" stroke-width="1.3"/>
              <line x1="0" y1="-28" x2="0" y2="-48"
                    stroke="#4E7877" stroke-width="2" stroke-linecap="round"/>
              <polygon points="-5,-44 0,-54 5,-44" fill="#4E7877" opacity="0.8"/>
              <text x="0" y="46" text-anchor="middle"
                    font-family="Vazirmatn,Tahoma,Arial" font-size="12" fill="rgba(78,120,119,0.80)">مانع متحرک</text>
            </g>
          </g>
        </g>

      </g>

    </svg>
  </div>

  <!-- Callouts — appear when comet reaches goal -->
  <div class="intro-callout ic-obstacles" style="opacity:0" dir="rtl">
    <svg class="ic-icon" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="10" r="6" fill="none" stroke="#B7A99A" stroke-width="1.8"/>
      <rect x="4" y="16" width="10" height="9" rx="3" fill="none" stroke="#B7A99A" stroke-width="1.5"/>
      <circle cx="20" cy="8" r="5" fill="none" stroke="#C9A27E" stroke-width="1.6"/>
      <rect x="15" y="13" width="10" height="8" rx="3" fill="none" stroke="#C9A27E" stroke-width="1.4"/>
    </svg>
    <div class="ic-body">
      <div class="ic-title">موانع متحرک</div>
      <div class="ic-sub">مسیر نامطمئن</div>
    </div>
  </div>

  <div class="intro-callout ic-realtime" style="opacity:0" dir="rtl">
    <svg class="ic-icon" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
      <circle cx="14" cy="14" r="12" fill="none" stroke="#7D9D9C" stroke-width="1.8"/>
      <line x1="14" y1="6" x2="14" y2="14" stroke="#7D9D9C" stroke-width="2" stroke-linecap="round"/>
      <line x1="14" y1="14" x2="20" y2="18" stroke="#C9A27E" stroke-width="2" stroke-linecap="round"/>
      <circle cx="14" cy="14" r="2.5" fill="#7D9D9C"/>
    </svg>
    <div class="ic-body">
      <div class="ic-title">فرمان برخط</div>
      <div class="ic-sub">سرعت خطی و زاویه‌ای</div>
    </div>
  </div>

  <div class="intro-callout ic-safety" style="opacity:0" dir="rtl">
    <svg class="ic-icon" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 3 L24 7 L24 15 C24 21 14 26 14 26 C14 26 4 21 4 15 L4 7 Z"
            fill="none" stroke="#7D9D9C" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M9 14 L13 18 L20 11" stroke="#C9A27E" stroke-width="2.2"
            fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <div class="ic-body">
      <div class="ic-title">ادراک نویزی</div>
      <div class="ic-sub">دوربین و حسگر محلی</div>
    </div>
  </div>

  <div class="intro-callout ic-gps" style="opacity:0" dir="rtl">
    <svg class="ic-icon" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 3 C14 3,22 10,22 16 C22 21 14 26 14 26 C14 26 6 21 6 16 C6 10 14 3 14 3Z"
            fill="none" stroke="#B7A99A" stroke-width="1.8"/>
      <circle cx="14" cy="15" r="3.5" fill="none" stroke="#B7A99A" stroke-width="1.5"/>
      <line x1="4" y1="4" x2="24" y2="24" stroke="#C9A27E" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
    <div class="ic-body">
      <div class="ic-title">دینامیک اسکوتر</div>
      <div class="ic-sub">اینرسی و تأخیر پاسخ</div>
    </div>
  </div>

</div>
`;

// ─────────────────────────────────────────────────────────────────────────────
// STEP RUNNERS
// ─────────────────────────────────────────────────────────────────────────────

function step0_initial(slide) {
  // Clean up any comet dots from a previous run
  slide.querySelectorAll('.comet-dot').forEach(d => d.remove());

  gsap.set(slide.querySelector('.soft-grid'),         { opacity: 0, clipPath: 'inset(0 100% 0 0)' });
  gsap.set(slide.querySelectorAll('.warm-orb'),       { opacity: 0, scale: 0.80 });
  gsap.set(slide.querySelector('.intro-header'),      { opacity: 0, y: -24 });
  gsap.set(slide.querySelector('.intro-scene'),       { opacity: 0, y: 22 });
  gsap.set(slide.querySelector('.robot-group'),       { opacity: 0, scale: 0, transformOrigin: '47px 26px' });
  gsap.set(slide.querySelector('.goal-group'),        { opacity: 0 });
  gsap.set(slide.querySelector('.static-obs-group'),  { opacity: 0 });
  gsap.set(slide.querySelector('.moving-obs-group'),  { opacity: 0 });
  gsap.set(slide.querySelector('.nav-path'),          { opacity: 0 });
  gsap.set(slide.querySelectorAll('.intro-callout'), {
    opacity: 0,
    y: 18,
    scale: 0.94,
    filter: 'blur(6px)',
    transformOrigin: 'center center'
  });

  // Reset moving obstacle positions
  slide.querySelectorAll('.mo-motion').forEach(m => gsap.set(m, { x: 0, y: 0 }));
  slide.querySelectorAll('.mo-body').forEach(m => gsap.set(m, { opacity: 0, scale: 0 }));

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to(slide.querySelector('.soft-grid'),
    { opacity: 0.44, clipPath: 'inset(0 0% 0 0)', duration: 1.0, ease: 'power2.inOut' }, 0.1);
  tl.to(slide.querySelectorAll('.warm-orb'),
    { opacity: 1, scale: 1, duration: 1.1, stagger: 0.18 }, 0.1);
  tl.to(slide.querySelector('.intro-header'),
    { opacity: 1, y: 0, duration: 0.60, ease: 'back.out(1.6)' }, 0.28);
  tl.to(slide.querySelector('.intro-scene'),
    { opacity: 1, y: 0, duration: 0.65, ease: 'power4.out' }, 0.48);
  tl.to(slide.querySelector('.robot-group'),
    { opacity: 1, scale: 1, duration: 0.80, ease: 'elastic.out(1, 0.55)' }, 0.90);
}

function step1_goal(slide) {
  const g = slide.querySelector('.goal-group');
  gsap.set(g, { scale: 0, transformOrigin: '0px 0px' });
  gsap.to(g, { opacity: 1, scale: 1, duration: 0.85, ease: 'elastic.out(1, 0.50)' });
}

function step2_staticObs(slide) {
  const group = slide.querySelector('.static-obs-group');
  const sos   = slide.querySelectorAll('.so');
  gsap.set(sos, { scale: 0, transformOrigin: 'center center', transformBox: 'fill-box' });
  gsap.to(group, { opacity: 1, duration: 0.05 });
  gsap.to(sos,   { scale: 1, duration: 0.55, stagger: 0.20, ease: 'back.out(2.2)' });
}

function step3_movingObs(slide) {
  const group = slide.querySelector('.moving-obs-group');
  const bodies = slide.querySelectorAll('.mo-body');
  const motions = slide.querySelectorAll('.mo-motion');

  _moTweens.forEach(t => t.kill());
  _moTweens = [];

  gsap.set(group, { opacity: 1 });

  // Important:
  // Do NOT animate .mo itself.
  // .mo contains the fixed SVG translate(x,y).
  gsap.set(motions, {
    x: 0,
    y: 0
  });

  gsap.set(bodies, {
    opacity: 0,
    scale: 0,
    transformOrigin: 'center center',
    transformBox: 'fill-box'
  });

  gsap.to(bodies, {
    opacity: 1,
    scale: 1,
    duration: 0.58,
    stagger: 0.22,
    ease: 'back.out(2.2)',
    onComplete() {
      _moTweens = [
        gsap.to(motions[0], {
          y: -165,
          duration: 5.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.0
        }),

        gsap.to(motions[1], {
          x: -28,
          y: -155,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.8
        }),

        gsap.to(motions[2], {
          y: -175,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.4
        })
      ];
    }
  });
}

function showFinalCallouts(slide) {
  const callouts = slide.querySelectorAll('.intro-callout');

  if (!callouts.length) return;

  gsap.killTweensOf(callouts);

  gsap.set(callouts, {
    display: 'flex',
    visibility: 'visible',
    opacity: 0,
    x: 0,
    y: 26,
    scale: 0.90,
    filter: 'blur(8px)',
    zIndex: 999,
    pointerEvents: 'auto',
    transformOrigin: 'center center'
  });

  gsap.to(callouts, {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    duration: 0.70,
    stagger: 0.18,
    ease: 'back.out(1.8)',
    overwrite: true
  });
}

function step4_path(slide) {
  const path = slide.querySelector('.nav-path');
  if (!path) return;

  const pathLen = path.getTotalLength();
  const ns = 'http://www.w3.org/2000/svg';
  const svg = slide.querySelector('.intro-svg');

  // Prepare path as a drawn route
  gsap.set(path, {
    attr: { opacity: 1 },
    opacity: 1,
    strokeDasharray: `${pathLen} ${pathLen}`,
    strokeDashoffset: pathLen,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  });

  // Create comet: main dot + two trail dots
  const makeDot = (r, fill, op) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('r', r);
    c.setAttribute('fill', fill);
    c.setAttribute('opacity', op);
    c.setAttribute('filter', 'url(#glow-amber)');
    c.classList.add('comet-dot');
    svg.appendChild(c);
    return c;
  };

  const dot = makeDot(8, '#C9A27E', '0');
  const trail1 = makeDot(5, '#C9A27E', '0');
  const trail2 = makeDot(3.5, '#D4B899', '0');

  const DURATION = 2.5;
  const TRAIL = 0.065;
  const prog = { t: 0 };

  const tl = gsap.timeline();

  tl.to(prog, {
    t: 1,
    duration: DURATION,
    ease: 'power2.inOut',

    onStart() {
      gsap.to(dot, {
        attr: { opacity: 0.95 },
        duration: 0.18
      });

      gsap.to(trail1, {
        attr: { opacity: 0.52 },
        duration: 0.20,
        delay: 0.06
      });

      gsap.to(trail2, {
        attr: { opacity: 0.30 },
        duration: 0.22,
        delay: 0.12
      });
    },

    onUpdate() {
      const t = prog.t;

      const pt = path.getPointAtLength(t * pathLen);
      dot.setAttribute('cx', pt.x);
      dot.setAttribute('cy', pt.y);

      const pt1 = path.getPointAtLength(Math.max(0, t - TRAIL) * pathLen);
      trail1.setAttribute('cx', pt1.x);
      trail1.setAttribute('cy', pt1.y);

      const pt2 = path.getPointAtLength(Math.max(0, t - TRAIL * 2.2) * pathLen);
      trail2.setAttribute('cx', pt2.x);
      trail2.setAttribute('cy', pt2.y);
    },

    onComplete() {
      // Comet explosion at goal
      gsap.to(dot, {
        attr: { r: 32, opacity: 0 },
        duration: 0.55,
        ease: 'power3.out'
      });

      gsap.to(trail1, {
        attr: { opacity: 0 },
        duration: 0.30
      });

      gsap.to(trail2, {
        attr: { opacity: 0 },
        duration: 0.24
      });

      // Convert the temporary draw-path into a normal persistent dashed path.
      gsap.set(path, {
        attr: { opacity: 0.82 },
        opacity: 0.82,
        strokeDasharray: '12 8',
        strokeDashoffset: 0,
        strokeWidth: 3.5
      });

      // Goal arrival pulse
      const ring = slide.querySelector('.goal-ring-pulse');
      if (ring) ring.style.animation = 'none';

      const innerCircle = slide.querySelector('.goal-group circle:nth-child(2)');
      if (innerCircle) {
        gsap.to(innerCircle, {
          scale: 1.3,
          duration: 0.28,
          ease: 'back.out(3)',
          yoyo: true,
          repeat: 1,
          transformBox: 'fill-box',
          transformOrigin: 'center'
        });
      }

      // Final explanation boxes
      showFinalCallouts(slide);
    }
  }, 0);

  // Draw the path itself while the comet moves
  tl.to(path, {
    strokeDashoffset: 0,
    duration: DURATION,
    ease: 'power2.inOut'
  }, 0);

  // Fallback: keep path visible and show callouts even if onComplete is interrupted
  gsap.delayedCall(DURATION + 0.75, () => {
    gsap.set(path, {
      attr: { opacity: 0.82 },
      opacity: 0.82,
      strokeDasharray: '12 8',
      strokeDashoffset: 0,
      strokeWidth: 3.5
    });

    const firstCallout = slide.querySelector('.intro-callout');
    if (firstCallout && Number(gsap.getProperty(firstCallout, 'opacity')) < 0.1) {
      showFinalCallouts(slide);
    }
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────────────────────────────────────

export function animate(slide) {
  _step = 0;
  _moTweens.forEach(t => t.kill());
  _moTweens = [];
  step0_initial(slide);
}

// Returns true  → handled internally (stay on slide 3)
// Returns false → main.js calls deck.next()
export function onClick(slide) {
  _step++;

  // Click 1: show the target.
  if (_step === 1) {
    step1_goal(slide);
    return true;
  }

  // Click 2: show both static and moving obstacles.
  // This keeps the intro slide fast and avoids over-clicking during the defense.
  if (_step === 2) {
    step2_staticObs(slide);
    gsap.delayedCall(0.45, () => step3_movingObs(slide));
    return true;
  }

  // Click 3: draw the route and reveal the four keyword callouts.
  if (_step === 3) {
    const movingGroup = slide.querySelector('.moving-obs-group');
    if (movingGroup && Number(gsap.getProperty(movingGroup, 'opacity')) < 0.1) {
      step3_movingObs(slide);
    }
    step4_path(slide);
    return true;
  }

  return false;   // 4th click → advance to slide 4
}