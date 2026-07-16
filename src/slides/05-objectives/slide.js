import gsap from 'gsap';

// ─────────────────────────────────────────────────────────────────────────────
// Slide 05 — Research Objectives and Contributions
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<style>
/* ── Slide 05 scoped styles ─────────────────────────────────────────────── */
.obj-canvas {
  position: relative;
  width: 100%; height: 100%;
  background: linear-gradient(145deg, #faf6f0 0%, #f2e8de 55%, #ede0d2 100%);
  overflow: hidden;
  font-family: 'Vazirmatn', 'Tahoma', 'Arial', sans-serif;
}

/* Header */
.obj-header {
  position: absolute;
  top: 40px; right: 68px;
  display: flex; flex-direction: column; align-items: flex-end; gap: 4px;
  z-index: 10;
}
.obj-eyebrow {
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
  color: #7D9D9C; text-transform: uppercase;
}
.obj-title-fa {
  font-size: 26px; font-weight: 800; color: #463F3A; line-height: 1.25; text-align: right;
}
.obj-title-en {
  font-size: 14px; font-weight: 500; color: #B7A99A;
  letter-spacing: 0.04em; direction: ltr;
}

/* ── Two column body ─────────────────────────────────────────────────────── */
.obj-body {
  position: absolute;
  top: 120px; left: 52px; right: 52px; bottom: 52px;
  display: grid;
  grid-template-columns: 1fr 4px 1fr;
  gap: 0 0;
}

/* Divider */
.obj-divider {
  width: 100%;
  background: linear-gradient(to bottom,
    transparent 0%, rgba(183,169,154,0.25) 15%,
    rgba(183,169,154,0.25) 85%, transparent 100%);
  border-radius: 2px;
  opacity: 0;
}

/* ── LEFT: Objectives ────────────────────────────────────────────────────── */
.obj-left {
  padding-right: 40px;
  display: flex; flex-direction: column; gap: 0;
}
.obj-col-label {
  font-size: 12px; font-weight: 800; letter-spacing: 0.12em;
  text-transform: uppercase; margin-bottom: 18px;
  display: flex; align-items: center; gap: 10px;
}
.obj-col-label.amber { color: #C9A27E; }
.obj-col-label.teal  { color: #7D9D9C; }
.obj-col-label .label-dot {
  width: 8px; height: 8px; border-radius: 50%;
  flex-shrink: 0;
}
.obj-col-label.amber .label-dot { background: #C9A27E; }
.obj-col-label.teal  .label-dot { background: #7D9D9C; }

.obj-item {
  display: flex; align-items: flex-start; gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(183,169,154,0.18);
  opacity: 0; transform: translateX(20px);
  text-align: right; direction: rtl;
}
.obj-item:last-child { border-bottom: none; }

.obj-num {
  flex-shrink: 0;
  width: 30px; height: 30px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800; color: #fff;
  margin-top: 3px;
}
.obj-item.amb .obj-num { background: #C9A27E; }
.obj-item.tea .obj-num { background: #7D9D9C; }

.obj-text { flex: 1; }
.obj-text h3 {
  font-size: 14.5px; font-weight: 800; color: #463F3A; margin: 0 0 5px;
  line-height: 1.4;
}
.obj-text p {
  font-size: 12.5px; line-height: 1.65; color: #6B625B; margin: 0;
}
.obj-text em {
  font-size: 11px; color: #B7A99A; direction: ltr;
  display: block; margin-top: 3px; font-style: italic;
}

/* ── RIGHT: Contributions (mirrored layout) ──────────────────────────────── */
.obj-right {
  padding-left: 40px;
  display: flex; flex-direction: column; gap: 0;
}
.obj-right .obj-item {
  direction: rtl; text-align: right;
  transform: translateX(-20px);
}

/* ── Bottom banner ───────────────────────────────────────────────────────── */
.obj-banner {
  position: absolute;
  bottom: 28px; left: 52px; right: 52px;
  background: linear-gradient(90deg, rgba(125,157,156,0.12), rgba(201,162,126,0.10));
  border: 1.5px solid rgba(183,169,154,0.28);
  border-radius: 12px;
  padding: 13px 24px;
  display: flex; align-items: center; justify-content: space-between;
  opacity: 0; transform: translateY(14px);
}
.obj-banner p {
  margin: 0; font-size: 13px; line-height: 1.7;
  color: #463F3A; font-weight: 600; text-align: right; direction: rtl;
}
.obj-banner strong { color: #7D9D9C; }
.obj-banner .slide-id {
  font-size: 11px; font-weight: 700; letter-spacing: 0.12em;
  color: rgba(70,63,58,0.30); text-transform: uppercase;
  flex-shrink: 0; margin-left: 20px;
}
</style>

<div class="slide-canvas obj-canvas">
  <div class="soft-grid" style="opacity:0.3"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <!-- ── HEADER ── -->
  <div class="obj-header" dir="rtl">
    <span class="obj-eyebrow">۰۵ / اهداف و مشارکت‌ها</span>
    <h2 class="obj-title-fa">اهداف پژوهش و مشارکت‌های علمی</h2>
    <span class="obj-title-en">Research Objectives &amp; Contributions</span>
  </div>

  <!-- ── BODY ── -->
  <div class="obj-body">

    <!-- LEFT: Objectives -->
    <div class="obj-left" dir="rtl">
      <div class="obj-col-label amber" dir="rtl">
        <span class="label-dot"></span>اهداف پژوهش
      </div>

      <div class="obj-item amb">
        <div class="obj-text">
          <h3>ناوبری خودران در محیط دینامیکی داخلی بدون GPS</h3>
          <p>طراحی سامانه‌ای که اسکوتر ۴-چرخ‌محرک را در محیط‌های داخلی پویا،
          با موانع متحرک و بدون اتکا به موقعیت‌یاب ماهواره‌ای هدایت کند.</p>
          <em>Autonomous indoor navigation without GPS in the presence of moving obstacles</em>
        </div>
        <div class="obj-num">۱</div>
      </div>

      <div class="obj-item amb">
        <div class="obj-text">
          <h3>توسعه LSTM-SAC با حافظه زمانی</h3>
          <p>توسعه الگوریتم Soft Actor–Critic با لایه LSTM برای استخراج وابستگی‌های
          زمانی از داده‌های حسگری و تصمیم‌گیری پیوسته در شرایط دید محدود.</p>
          <em>LSTM-augmented SAC for temporal reasoning and continuous action output</em>
        </div>
        <div class="obj-num">۲</div>
      </div>

      <div class="obj-item amb">
        <div class="obj-text">
          <h3>ادغام سپر ایمنی رسمی با یادگیری تقویتی</h3>
          <p>طراحی لایه محافظ مبتنی بر قیود فیزیکی که تضمین می‌کند خروجی
          سیاست DRL در هیچ شرایطی از محدوده‌های ایمن تخطی نمی‌کند.</p>
          <em>Formal safety shield ensuring constraint satisfaction at runtime</em>
        </div>
        <div class="obj-num">۳</div>
      </div>

      <div class="obj-item amb">
        <div class="obj-text">
          <h3>آموزش تدریجی با Curriculum Learning</h3>
          <p>طراحی برنامه آموزشی چندمرحله‌ای که پیچیدگی محیط را به‌تدریج
          افزایش می‌دهد تا همگرایی پایدار و تعمیم‌پذیری بهتر حاصل شود.</p>
          <em>Progressive curriculum learning for stable convergence in complex scenes</em>
        </div>
        <div class="obj-num">۴</div>
      </div>
    </div>

    <!-- DIVIDER -->
    <div class="obj-divider"></div>

    <!-- RIGHT: Contributions -->
    <div class="obj-right" dir="rtl">
      <div class="obj-col-label teal" dir="rtl">
        <span class="label-dot"></span>مشارکت‌های علمی
      </div>

      <div class="obj-item tea">
        <div class="obj-text">
          <h3>الگوریتم LSTM-SAC برای پلتفرم‌های سنگین</h3>
          <p>اولین پیاده‌سازی SAC با حافظه LSTM بهینه‌سازی‌شده برای اسکوتر
          برقی ۴WD با قیود دینامیکی جدی و فضای عمل پیوسته.</p>
          <em>First LSTM-SAC implementation optimised for heavy 4WD mobility platforms</em>
        </div>
        <div class="obj-num">۱</div>
      </div>

      <div class="obj-item tea">
        <div class="obj-text">
          <h3>سپر ایمنی ترکیب‌شده با DRL</h3>
          <p>لایه‌ای که در زمان اجرا فرمان‌های ناامن را تصحیح می‌کند، بدون
          آن‌که در فرآیند آموزش سیاست دخالت کند.</p>
          <em>Runtime safety layer decoupled from policy training</em>
        </div>
        <div class="obj-num">۲</div>
      </div>

      <div class="obj-item tea">
        <div class="obj-text">
          <h3>چارچوب محیط هدف‌محور با دینامیک واقعی</h3>
          <p>تعریف محیط Goal-Conditioned با مدل دینامیکی کامل اسکوتر در
          ROS-Gazebo و پیوند مستقیم با پلتفرم واقعی.</p>
          <em>Goal-conditioned environment with full scooter dynamic model in ROS-Gazebo</em>
        </div>
        <div class="obj-num">۳</div>
      </div>

      <div class="obj-item tea">
        <div class="obj-text">
          <h3>ارزیابی شبیه‌سازی و پلتفرم واقعی</h3>
          <p>اعتبارسنجی جامع با معیارهای کمی: نرخ موفقیت، کمینه فاصله ایمن،
          همواری مسیر و زمان رسیدن — در شبیه‌ساز و اسکوتر واقعی.</p>
          <em>Quantitative benchmarking in simulation and on the real scooter platform</em>
        </div>
        <div class="obj-num">۴</div>
      </div>
    </div>
  </div>

  <!-- ── BOTTOM BANNER ── -->
  <div class="obj-banner">
    <p>
      این پژوهش برای اولین بار یک چارچوب <strong>LSTM-SAC + سپر ایمنی</strong>
      را بر روی اسکوتر ۴WD با قیود دینامیکی واقعی در محیط داخلی دینامیکی ارزیابی می‌کند.
    </p>
    <span class="slide-id">۰۵ / Objectives</span>
  </div>
</div>
`;

// ─────────────────────────────────────────────────────────────────────────────
// Animation — staggered reveal, objectives left then contributions right
// ─────────────────────────────────────────────────────────────────────────────
export function animate(slide) {
  if (!slide) return;
  const q  = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  gsap.killTweensOf(slide.querySelectorAll('*'));

  // Initial state
  gsap.set(q('.obj-header'),   { opacity: 0, y: -16 });
  gsap.set(q('.obj-divider'),  { opacity: 0 });
  gsap.set(qa('.obj-item'),    { opacity: 0 });
  gsap.set(qa('.obj-col-label'), { opacity: 0, y: 8 });
  gsap.set(q('.obj-banner'),   { opacity: 0, y: 14 });

  const leftItems  = qa('.obj-left  .obj-item');
  const rightItems = qa('.obj-right .obj-item');

  gsap.set(leftItems,  { x: 20 });
  gsap.set(rightItems, { x: -20 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Header
  tl.to(q('.obj-header'), { opacity: 1, y: 0, duration: 0.6 }, 0.1);

  // Divider fades in
  tl.to(q('.obj-divider'), { opacity: 1, duration: 0.8 }, 0.35);

  // Column labels
  tl.to(qa('.obj-col-label'), { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.4);

  // Left items stagger
  tl.to(leftItems, {
    opacity: 1, x: 0, duration: 0.5, stagger: 0.13,
  }, 0.6);

  // Right items stagger (slightly offset from left)
  tl.to(rightItems, {
    opacity: 1, x: 0, duration: 0.5, stagger: 0.13,
  }, 0.75);

  // Banner last
  tl.to(q('.obj-banner'), { opacity: 1, y: 0, duration: 0.55 }, 1.65);
}
