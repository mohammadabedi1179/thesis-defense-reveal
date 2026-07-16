import gsap from 'gsap';

// ─────────────────────────────────────────────────────────────────────────────
// Slide 04 — Research Gap and Motivation
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<style>
/* ── Slide 04 scoped styles ─────────────────────────────────────────────── */
.rg-canvas {
  position: relative;
  width: 100%; height: 100%;
  background: linear-gradient(145deg, #faf6f0 0%, #f2e8de 55%, #ede0d2 100%);
  overflow: hidden;
  font-family: 'Vazirmatn', 'Tahoma', 'Arial', sans-serif;
}

/* Header */
.rg-header {
  position: absolute;
  top: 42px; right: 68px;
  display: flex; flex-direction: column; align-items: flex-end;
  gap: 4px;
  z-index: 10;
}
.rg-eyebrow {
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
  color: #7D9D9C; text-transform: uppercase;
}
.rg-title-fa {
  font-size: 26px; font-weight: 800; color: #463F3A; line-height: 1.25;
  text-align: right;
}
.rg-title-en {
  font-size: 15px; font-weight: 500; color: #B7A99A;
  letter-spacing: 0.04em; direction: ltr;
}

/* ── LEFT PANEL — Comparison matrix SVG ─────────────────────────────────── */
.rg-left {
  position: absolute;
  left: 52px; top: 110px;
  width: 610px; height: 720px;
}
.rg-matrix-svg { width: 100%; height: 100%; }

/* ── RIGHT PANEL — Gap cards ─────────────────────────────────────────────── */
.rg-right {
  position: absolute;
  right: 64px; top: 118px;
  width: 820px;
  display: flex; flex-direction: column; gap: 18px;
}
.rg-section-label {
  font-size: 13px; font-weight: 700; letter-spacing: 0.1em;
  color: #B7A99A; text-align: right; margin-bottom: 4px;
}
.rg-gap-card {
  display: flex; align-items: flex-start; gap: 16px;
  background: rgba(255,252,248,0.72);
  border: 1.5px solid rgba(201,162,126,0.22);
  border-radius: 14px;
  padding: 18px 22px;
  backdrop-filter: blur(6px);
  box-shadow: 0 2px 16px rgba(150,120,90,0.06);
  opacity: 0; transform: translateX(32px);
}
.rg-gap-card.teal-card {
  border-color: rgba(125,157,156,0.25);
  background: rgba(250,252,251,0.72);
}
.rg-gap-num {
  flex-shrink: 0;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: #C9A27E;
  color: #fff; font-size: 16px; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  margin-top: 2px;
}
.rg-gap-card.teal-card .rg-gap-num { background: #7D9D9C; }
.rg-gap-body { flex: 1; text-align: right; }
.rg-gap-title {
  font-size: 16px; font-weight: 800; color: #463F3A;
  margin: 0 0 6px;
}
.rg-gap-desc {
  font-size: 13.5px; line-height: 1.7; color: #6B625B; margin: 0;
}
.rg-gap-en {
  font-size: 11.5px; color: #B7A99A; direction: ltr;
  display: block; margin-top: 4px; font-style: italic;
}

/* Bottom motivation banner */
.rg-motivation {
  background: linear-gradient(90deg, rgba(201,162,126,0.14), rgba(125,157,156,0.12));
  border: 1.5px solid rgba(201,162,126,0.30);
  border-radius: 12px;
  padding: 16px 22px;
  text-align: right;
  opacity: 0; transform: translateY(16px);
}
.rg-motivation p {
  margin: 0; font-size: 14px; line-height: 1.75; color: #463F3A; font-weight: 600;
}
.rg-motivation strong { color: #C9A27E; }

/* Bottom index bar */
.rg-bottom {
  position: absolute;
  bottom: 28px; left: 60px; right: 60px;
  display: flex; justify-content: space-between; align-items: center;
}
.rg-index {
  font-size: 12px; font-weight: 700; letter-spacing: 0.12em;
  color: rgba(70,63,58,0.35); text-transform: uppercase;
}
</style>

<div class="slide-canvas rg-canvas">
  <div class="soft-grid" style="opacity:0.35"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <!-- ── HEADER ── -->
  <div class="rg-header" dir="rtl">
    <span class="rg-eyebrow">۰۴ / شکاف پژوهشی</span>
    <h2 class="rg-title-fa">شکاف پژوهشی و انگیزه</h2>
    <span class="rg-title-en">Research Gap &amp; Motivation</span>
  </div>

  <!-- ── LEFT: Comparison matrix ── -->
  <div class="rg-left">
    <svg class="rg-matrix-svg" viewBox="0 0 580 740" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="glow-teal" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="glow-amber" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <!-- Magnifier clip path for lens -->
        <clipPath id="lens-clip">
          <circle cx="62" cy="62" r="52"/>
        </clipPath>
      </defs>

      <!-- ── Section label ─────────────────────────────────────── -->
      <text x="290" y="28" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="12" font-weight="700"
            fill="#B7A99A" letter-spacing="1">مقایسه رویکردها</text>

      <!-- ── Column headers ────────────────────────────────────── -->
      <!-- Col 1: Classical (x=130) -->
      <rect x="58" y="38" width="138" height="52" rx="10"
            fill="rgba(183,169,154,0.15)" stroke="#B7A99A" stroke-width="1.2"/>
      <text x="127" y="60" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="13" font-weight="800" fill="#6B625B">روش‌های کلاسیک</text>
      <text x="127" y="78" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#B7A99A">DWA / APF / MPC</text>

      <!-- Col 2: Existing DRL (x=278) -->
      <rect x="212" y="38" width="138" height="52" rx="10"
            fill="rgba(125,157,156,0.10)" stroke="#7D9D9C" stroke-width="1.2"/>
      <text x="281" y="60" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="13" font-weight="800" fill="#5B8887">DRL پایه موجود</text>
      <text x="281" y="78" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#7D9D9C">پلتفرم‌های ساده</text>

      <!-- Col 3: This work (x=432) — highlighted -->
      <rect x="366" y="33" width="148" height="62" rx="12"
            fill="rgba(201,162,126,0.13)" stroke="#C9A27E" stroke-width="2"
            filter="url(#glow-amber)"/>
      <text x="440" y="58" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="13" font-weight="800" fill="#8B6540">این پایان‌نامه ★</text>
      <text x="440" y="76" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#C9A27E">LSTM-SAC + Shield</text>

      <!-- ── Row definitions (5 criteria) ─────────────────────── -->
      <!-- Row heights start at y=110, each row ~110px tall -->

      <!-- ROW 1: Dynamic env with real moving obstacles -->
      <rect x="6" y="108" width="568" height="104" rx="8"
            fill="rgba(250,246,240,0.5)"/>
      <text x="44" y="148" font-family="Vazirmatn,Tahoma,Arial" font-size="12" font-weight="700" fill="#463F3A" text-anchor="start" transform="rotate(-90,44,148)">
      </text>
      <!-- Row label (RTL, right-aligned in left margin) -->
      <text x="50" y="153" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="11.5" font-weight="700" fill="#463F3A">
        <tspan x="50" dy="0">محیط</tspan>
        <tspan x="50" dy="16">دینامیکی</tspan>
        <tspan x="50" dy="14" font-size="9" fill="#B7A99A">Dynamic Env</tspan>
      </text>
      <!-- Col 1: partial -->
      <text x="127" y="163" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#E07070" font-weight="700" class="rg-cell-mark" opacity="0">✗</text>
      <!-- Col 2: partial -->
      <text x="281" y="163" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="22" fill="#E09050" font-weight="700" class="rg-cell-mark" opacity="0">△</text>
      <text x="281" y="180" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="9" fill="#7D9D9C" opacity="0" class="rg-cell-mark">محیط ساده</text>
      <!-- Col 3: check -->
      <text x="440" y="163" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#7D9D9C" font-weight="900" class="rg-cell-mark" filter="url(#glow-teal)" opacity="0">✓</text>

      <!-- ROW 2: Real heavy platform -->
      <rect x="6" y="218" width="568" height="104" rx="8"
            fill="rgba(245,241,237,0.5)"/>
      <text x="50" y="265" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="11.5" font-weight="700" fill="#463F3A">
        <tspan x="50" dy="0">پلتفرم</tspan>
        <tspan x="50" dy="16">واقعی سنگین</tspan>
        <tspan x="50" dy="14" font-size="9" fill="#B7A99A">Real Platform</tspan>
      </text>
      <text x="127" y="275" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#E07070" font-weight="700" class="rg-cell-mark" opacity="0">✗</text>
      <text x="281" y="275" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#E07070" font-weight="700" class="rg-cell-mark" opacity="0">✗</text>
      <text x="440" y="275" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#7D9D9C" font-weight="900" class="rg-cell-mark" filter="url(#glow-teal)" opacity="0">✓</text>

      <!-- ROW 3: Formal safety -->
      <rect x="6" y="328" width="568" height="104" rx="8"
            fill="rgba(250,246,240,0.5)"/>
      <text x="50" y="372" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="11.5" font-weight="700" fill="#463F3A">
        <tspan x="50" dy="0">ایمنی</tspan>
        <tspan x="50" dy="16">رسمی</tspan>
        <tspan x="50" dy="14" font-size="9" fill="#B7A99A">Formal Safety</tspan>
      </text>
      <text x="127" y="382" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="22" fill="#E09050" font-weight="700" class="rg-cell-mark" opacity="0">△</text>
      <text x="127" y="397" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="9" fill="#B7A99A" class="rg-cell-mark" opacity="0">قواعد ثابت</text>
      <text x="281" y="382" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#E07070" font-weight="700" class="rg-cell-mark" opacity="0">✗</text>
      <text x="440" y="382" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#7D9D9C" font-weight="900" class="rg-cell-mark" filter="url(#glow-teal)" opacity="0">✓</text>

      <!-- ROW 4: Continuous action + smooth motion -->
      <rect x="6" y="438" width="568" height="104" rx="8"
            fill="rgba(245,241,237,0.5)"/>
      <text x="50" y="482" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="11.5" font-weight="700" fill="#463F3A">
        <tspan x="50" dy="0">حرکت</tspan>
        <tspan x="50" dy="16">هموار</tspan>
        <tspan x="50" dy="14" font-size="9" fill="#B7A99A">Smooth Motion</tspan>
      </text>
      <text x="127" y="492" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="22" fill="#E09050" font-weight="700" class="rg-cell-mark" opacity="0">△</text>
      <text x="281" y="492" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="22" fill="#E09050" font-weight="700" class="rg-cell-mark" opacity="0">△</text>
      <text x="281" y="507" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="9" fill="#7D9D9C" class="rg-cell-mark" opacity="0">جریمه پایه</text>
      <text x="440" y="492" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#7D9D9C" font-weight="900" class="rg-cell-mark" filter="url(#glow-teal)" opacity="0">✓</text>

      <!-- ROW 5: GPS-free indoor -->
      <rect x="6" y="548" width="568" height="104" rx="8"
            fill="rgba(250,246,240,0.5)"/>
      <text x="50" y="592" text-anchor="middle"
            font-family="Vazirmatn,Tahoma,Arial" font-size="11.5" font-weight="700" fill="#463F3A">
        <tspan x="50" dy="0">بدون GPS</tspan>
        <tspan x="50" dy="16">داخل ساختمان</tspan>
        <tspan x="50" dy="14" font-size="9" fill="#B7A99A">GPS-free Indoor</tspan>
      </text>
      <text x="127" y="602" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#E07070" font-weight="700" class="rg-cell-mark" opacity="0">✗</text>
      <text x="281" y="602" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="22" fill="#E09050" font-weight="700" class="rg-cell-mark" opacity="0">△</text>
      <text x="440" y="602" text-anchor="middle" font-family="Vazirmatn,Tahoma,Arial"
            font-size="28" fill="#7D9D9C" font-weight="900" class="rg-cell-mark" filter="url(#glow-teal)" opacity="0">✓</text>

      <!-- ── Row dividers ──────────────────────────────────────── -->
      <line x1="6" y1="216" x2="574" y2="216" stroke="#D8CABD" stroke-width="0.8" opacity="0.6"/>
      <line x1="6" y1="326" x2="574" y2="326" stroke="#D8CABD" stroke-width="0.8" opacity="0.6"/>
      <line x1="6" y1="436" x2="574" y2="436" stroke="#D8CABD" stroke-width="0.8" opacity="0.6"/>
      <line x1="6" y1="546" x2="574" y2="546" stroke="#D8CABD" stroke-width="0.8" opacity="0.6"/>

      <!-- ── Column dividers ───────────────────────────────────── -->
      <line x1="200" y1="100" x2="200" y2="660" stroke="#D8CABD" stroke-width="0.8" opacity="0.5"/>
      <line x1="354" y1="100" x2="354" y2="660" stroke="#D8CABD" stroke-width="0.8" opacity="0.5"/>

      <!-- ── "This Work" column highlight overlay ──────────────── -->
      <rect x="360" y="100" width="214" height="560" rx="10"
            fill="rgba(201,162,126,0.05)" stroke="none"/>

      <!-- ── Legend ─────────────────────────────────────────────── -->
      <g transform="translate(6, 668)">
        <circle cx="12" cy="10" r="6" fill="#7D9D9C" opacity="0.9"/>
        <text x="22" y="14" font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#6B625B">✓ = پوشش کامل</text>
        <circle cx="130" cy="10" r="6" fill="#E09050" opacity="0.8"/>
        <text x="140" y="14" font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#6B625B">△ = جزئی</text>
        <circle cx="218" cy="10" r="6" fill="#E07070" opacity="0.8"/>
        <text x="228" y="14" font-family="Vazirmatn,Tahoma,Arial" font-size="10" fill="#6B625B">✗ = فاقد پوشش</text>
      </g>
    </svg>
  </div>

  <!-- ── RIGHT: Gap cards ── -->
  <div class="rg-right" dir="rtl">
    <div class="rg-section-label">شکاف‌های پژوهشی شناسایی‌شده از مرور ادبیات</div>

    <!-- Gap 1 -->
    <div class="rg-gap-card">
      <div>
        <div class="rg-gap-body">
          <h3 class="rg-gap-title">محیط‌های دینامیکی واقع‌گرایانه</h3>
          <p class="rg-gap-desc">
            محیط‌های شلوغ با موانع متحرک و غیرقابل‌پیش‌بینی هنوز به‌خوبی پوشش داده نشده‌اند.
            <em class="rg-gap-en">Limited realistic dynamic-obstacle benchmarks</em>
          </p>
        </div>
      </div>
      <div class="rg-gap-num">۱</div>
    </div>

    <!-- Gap 2 -->
    <div class="rg-gap-card teal-card">
      <div>
        <div class="rg-gap-body">
          <h3 class="rg-gap-title">پلتفرم‌های حرکتی با قیود دینامیکی جدی</h3>
          <p class="rg-gap-desc">
            بیشتر مطالعات روی ربات‌های سبک انجام شده‌اند، نه پلتفرم‌های سنگین با اینرسی واقعی.
            <em class="rg-gap-en">Heavy mobility platforms are rarely studied</em>
          </p>
        </div>
      </div>
      <div class="rg-gap-num">۲</div>
    </div>

    <!-- Gap 3 -->
    <div class="rg-gap-card">
      <div>
        <div class="rg-gap-body">
          <h3 class="rg-gap-title">پایداری و ایمنی تضمین‌شده در کاربردهای واقعی</h3>
          <p class="rg-gap-desc">
            ایمنی معمولاً فقط در تابع پاداش دیده می‌شود و سپر ایمنی فعال کمتر استفاده شده است.
            <em class="rg-gap-en">Weak integration of active safety shields</em>
          </p>
        </div>
      </div>
      <div class="rg-gap-num">۳</div>
    </div>

    <!-- Gap 4 -->
    <div class="rg-gap-card teal-card">
      <div>
        <div class="rg-gap-body">
          <h3 class="rg-gap-title">چارچوب تصمیم‌گیری تطبیقی متوازن</h3>
          <p class="rg-gap-desc">
            هنوز چارچوبی واحد برای تعادل بین کارایی، نرمی حرکت و ایمنی وجود ندارد.
            <em class="rg-gap-en">Efficiency, smoothness, and safety are not jointly balanced</em>
          </p>
        </div>
      </div>
      <div class="rg-gap-num">۴</div>
    </div>

    <!-- Motivation banner -->
    <div class="rg-motivation">
      <p>
        بنابراین هدف این پژوهش، طراحی یک چارچوب <strong>LSTM-SAC ایمن</strong>
        برای ناوبری اسکوتر در محیط‌های دینامیکی بدون GPS است.
      </p>
    </div>
  </div>

  <!-- Bottom bar -->
  <div class="rg-bottom">
    <span class="rg-index">۰۴&nbsp;/&nbsp;Research Gap</span>
    <span class="rg-index" dir="rtl" style="font-size:11px;color:rgba(70,63,58,0.25)">
      برای ادامه کلیک کنید
    </span>
  </div>
</div>
`;

// ─────────────────────────────────────────────────────────────────────────────
// Animation
// ─────────────────────────────────────────────────────────────────────────────

export function animate(slide) {
  if (!slide) return;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  slide.dataset.step = '0';

  gsap.killTweensOf(slide);
  gsap.killTweensOf(slide.querySelectorAll('*'));

  // Force base slide visible
  gsap.set(slide, {
    opacity: 1,
    visibility: 'visible',
    display: 'block',
    scale: 1,
    x: 0,
    y: 0,
    zIndex: 10,
    clearProps: 'transform'
  });

  gsap.set(q('.rg-canvas'), {
    opacity: 1,
    visibility: 'visible',
    display: 'block',
    width: '100%',
    height: '100%',
    minHeight: '900px'
  });

  // Always visible at slide start
  gsap.set(q('.rg-header'), {
    opacity: 1,
    visibility: 'visible',
    display: 'flex',
    x: 0,
    y: 0
  });

  gsap.set(q('.rg-right'), {
    opacity: 1,
    visibility: 'visible',
    display: 'flex'
  });

  gsap.set(q('.rg-section-label'), {
    opacity: 1,
    visibility: 'visible',
    display: 'block'
  });

  gsap.set(q('.rg-bottom'), {
    opacity: 1,
    visibility: 'visible',
    display: 'flex'
  });

  // Hidden step elements
  gsap.set(qa('.rg-gap-card'), {
    opacity: 0,
    visibility: 'hidden',
    x: 32
  });

  gsap.set(q('.rg-motivation'), {
    opacity: 0,
    visibility: 'hidden',
    y: 16
  });

  gsap.set(q('.rg-left'), {
    opacity: 0,
    visibility: 'hidden',
    x: -28
  });

  gsap.set(qa('.rg-cell-mark'), {
    opacity: 0
  });
}

export function onClick(slide) {
  if (!slide) return false;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  const cards = qa('.rg-gap-card');
  const step = Number(slide.dataset.step || '0');

  if (step < cards.length) {
    const card = cards[step];

    gsap.set(card, {
      visibility: 'visible',
      display: 'flex'
    });

    gsap.to(card, {
      opacity: 1,
      x: 0,
      duration: 0.45,
      ease: 'power3.out'
    });

    slide.dataset.step = String(step + 1);
    return true;
  }

  if (step === cards.length) {
    const motivation = q('.rg-motivation');
    const left = q('.rg-left');
    const marks = qa('.rg-cell-mark');

    gsap.set([motivation, left], {
      visibility: 'visible'
    });

    gsap.to(motivation, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      ease: 'power3.out'
    });

    gsap.to(left, {
      opacity: 1,
      x: 0,
      duration: 0.6,
      delay: 0.1,
      ease: 'power3.out'
    });

    gsap.to(marks, {
      opacity: 1,
      duration: 0.3,
      stagger: 0.035,
      delay: 0.4,
      ease: 'power2.out'
    });

    slide.dataset.step = String(step + 1);
    return true;
  }

  return false;
}