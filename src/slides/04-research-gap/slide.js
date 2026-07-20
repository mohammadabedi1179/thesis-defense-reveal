import gsap from 'gsap';

export const html = /* html */`
<style>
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
}

.rg-title {
  margin: 18px 0 0 0;
  color: #463F3A;
  font-size: 46px;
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

.rg-body {
  position: absolute;
  left: 62px;
  right: 62px;
  top: 150px;
  bottom: 68px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
  align-items: center;
}

.rg-matrix-panel {
  position: relative;
  height: 600px;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,0.88);
  background: linear-gradient(145deg, rgba(250,246,240,0.74), rgba(241,232,222,0.62));
  box-shadow: 0 26px 70px rgba(70,63,58,0.11), inset 0 0 0 1px rgba(255,255,255,0.38);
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
}

.rg-matrix-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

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
  background: linear-gradient(145deg, rgba(250,246,240,0.82), rgba(241,232,222,0.68));
  box-shadow: 0 18px 48px rgba(70,63,58,0.09), inset 0 0 0 1px rgba(255,255,255,0.42);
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

.rg-gap-card.teal { --gap-color: #7D9D9C; }
.rg-gap-card.amber { --gap-color: #C9A27E; }

.rg-gap-icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(216,202,189,0.75);
  background: rgba(250,246,240,0.64);
  flex: 0 0 auto;
  color: #7D9D9C;
  font-size: 22px;
  font-weight: 950;
}

.rg-gap-title {
  margin: 0;
  color: #463F3A;
  font-size: 24px;
  font-weight: 900;
  line-height: 1.2;
}

.rg-gap-keywords {
  margin-top: 7px;
  color: #6B625B;
  font-size: 14.5px;
  font-weight: 600;
  opacity: 0.76;
}

.rg-need-banner {
  position: absolute;
  left: 62px;
  right: 62px;
  bottom: 28px;
  min-height: 58px;
  border-radius: 20px;
  border: 1px solid rgba(216,202,189,0.86);
  background: linear-gradient(90deg, rgba(125,157,156,0.13), rgba(201,162,126,0.12));
  box-shadow: 0 16px 44px rgba(70,63,58,0.08), inset 0 0 0 1px rgba(255,255,255,0.36);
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
}

.rg-need-text span {
  color: #7D9D9C;
}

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

.rg-svg-text {
  font-family: Vazirmatn, Tahoma, Arial;
}

.rg-cell { opacity: 0; }

.rg-head-text {
  fill: #463F3A;
  font-size: 14px;
  font-weight: 900;
}

.rg-small-text {
  fill: #6B625B;
  font-size: 11px;
  font-weight: 650;
}

.rg-row-title {
  fill: #463F3A;
  font-size: 13px;
  font-weight: 850;
}

.rg-row-sub {
  fill: #6B625B;
  font-size: 10px;
  font-weight: 600;
}

.rg-arrow-line {
  stroke: #B7A99A;
  stroke-width: 1.6;
  stroke-dasharray: 5 4;
  opacity: .70;
}

.intro-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 15px;
  border: 1px solid rgba(216,202,189,0.82);
  border-radius: 999px;
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.72);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
}
</style>

<div class="slide-canvas rg-canvas">
  <div class="soft-grid" style="opacity:0.30"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <div class="rg-header">
    <span class="intro-eyebrow">۰۴ / شکاف پژوهشی</span>
    <h2 class="rg-title">شکاف پژوهشی و الزامات روش پیشنهادی</h2>
  </div>

  <div class="rg-body">
    <div class="rg-matrix-panel">
      <div class="rg-matrix-title">تبدیل شکاف‌ها به نیاز طراحی</div>

      <svg class="rg-matrix-svg" viewBox="0 0 760 660" xmlns="http://www.w3.org/2000/svg">
        <rect x="38" y="82" width="684" height="460" rx="22"
              fill="rgba(250,246,240,0.56)"
              stroke="rgba(216,202,189,0.82)" stroke-width="1.4"/>

        <line x1="270" y1="82" x2="270" y2="542" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
        <line x1="500" y1="82" x2="500" y2="542" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>

        <line x1="38" y1="174" x2="722" y2="174" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
        <line x1="38" y1="266" x2="722" y2="266" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
        <line x1="38" y1="358" x2="722" y2="358" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>
        <line x1="38" y1="450" x2="722" y2="450" stroke="rgba(216,202,189,0.75)" stroke-width="1"/>

        <g class="rg-svg-text">
          <text x="615" y="120" text-anchor="middle" class="rg-head-text">شکاف</text>
          <text x="385" y="120" text-anchor="middle" class="rg-head-text">الزام طراحی</text>
          <text x="155" y="120" text-anchor="middle" class="rg-head-text">اثر در روش پیشنهادی</text>
        </g>

        <g class="rg-cell rg-svg-text">
          <text x="615" y="212" text-anchor="middle" class="rg-row-title">محیط پویا</text>
          <text x="615" y="235" text-anchor="middle" class="rg-row-sub">مانع متحرک و مسیر نامطمئن</text>

          <line x1="545" y1="220" x2="455" y2="220" class="rg-arrow-line"/>
          <polygon points="455,220 465,214 465,226" fill="#B7A99A" opacity=".75"/>

          <text x="385" y="212" text-anchor="middle" class="rg-row-title">تصمیم‌گیری تطبیقی</text>
          <text x="385" y="235" text-anchor="middle" class="rg-row-sub">واکنش لحظه‌ای به تغییر صحنه</text>

          <line x1="315" y1="220" x2="225" y2="220" class="rg-arrow-line"/>
          <polygon points="225,220 235,214 235,226" fill="#B7A99A" opacity=".75"/>

          <text x="155" y="212" text-anchor="middle" class="rg-row-title">سیاست یادگیری‌محور</text>
          <text x="155" y="235" text-anchor="middle" class="rg-row-sub">نه قاعده ثابت</text>
        </g>

        <g class="rg-cell rg-svg-text">
          <text x="615" y="304" text-anchor="middle" class="rg-row-title">پلتفرم سنگین</text>
          <text x="615" y="327" text-anchor="middle" class="rg-row-sub">اینرسی، تأخیر و محدودیت توقف</text>

          <line x1="545" y1="312" x2="455" y2="312" class="rg-arrow-line"/>
          <polygon points="455,312 465,306 465,318" fill="#B7A99A" opacity=".75"/>

          <text x="385" y="304" text-anchor="middle" class="rg-row-title">فرمان نرم و پیوسته</text>
          <text x="385" y="327" text-anchor="middle" class="rg-row-sub">سرعت خطی و زاویه‌ای قابل اعمال</text>

          <line x1="315" y1="312" x2="225" y2="312" class="rg-arrow-line"/>
          <polygon points="225,312 235,306 235,318" fill="#B7A99A" opacity=".75"/>

          <text x="155" y="304" text-anchor="middle" class="rg-row-title">کنترل پیوسته</text>
          <text x="155" y="327" text-anchor="middle" class="rg-row-sub">خروجی مستقیم [v, ω]</text>
        </g>

        <g class="rg-cell rg-svg-text">
          <text x="615" y="396" text-anchor="middle" class="rg-row-title">مشاهده ناقص</text>
          <text x="615" y="419" text-anchor="middle" class="rg-row-sub">نویز، تأخیر و دید محدود حسگر</text>

          <line x1="545" y1="404" x2="455" y2="404" class="rg-arrow-line"/>
          <polygon points="455,404 465,398 465,410" fill="#B7A99A" opacity=".75"/>

          <text x="385" y="396" text-anchor="middle" class="rg-row-title">حافظه زمانی</text>
          <text x="385" y="419" text-anchor="middle" class="rg-row-sub">استفاده از تاریخچه مشاهده</text>

          <line x1="315" y1="404" x2="225" y2="404" class="rg-arrow-line"/>
          <polygon points="225,404 235,398 235,410" fill="#B7A99A" opacity=".75"/>

          <text x="155" y="396" text-anchor="middle" class="rg-row-title">رمزگذار LSTM</text>
          <text x="155" y="419" text-anchor="middle" class="rg-row-sub">برای موانع متحرک</text>
        </g>

        <g class="rg-cell rg-svg-text">
          <text x="615" y="488" text-anchor="middle" class="rg-row-title">ایمنی عملی</text>
          <text x="615" y="511" text-anchor="middle" class="rg-row-sub">تابع پاداش به‌تنهایی کافی نیست</text>

          <line x1="545" y1="496" x2="455" y2="496" class="rg-arrow-line"/>
          <polygon points="455,496 465,490 465,502" fill="#B7A99A" opacity=".75"/>

          <text x="385" y="488" text-anchor="middle" class="rg-row-title">کنترل ریسک زمان اجرا</text>
          <text x="385" y="511" text-anchor="middle" class="rg-row-sub">قبل از اعمال فرمان</text>

          <line x1="315" y1="496" x2="225" y2="496" class="rg-arrow-line"/>
          <polygon points="225,496 235,490 235,502" fill="#B7A99A" opacity=".75"/>

          <text x="155" y="488" text-anchor="middle" class="rg-row-title">سپر ایمنی</text>
          <text x="155" y="511" text-anchor="middle" class="rg-row-sub">لایه مستقل محافظتی</text>
        </g>
      </svg>
    </div>

    <div class="rg-gap-panel">
      <div class="rg-gap-card amber">
        <div class="rg-gap-icon">۱</div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">محیط دینامیکی</h3>
          <div class="rg-gap-keywords">موانع متحرک • مسیر نامطمئن • تصمیم لحظه‌ای</div>
        </div>
      </div>

      <div class="rg-gap-card teal">
        <div class="rg-gap-icon">۲</div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">پلتفرم سنگین</h3>
          <div class="rg-gap-keywords">اینرسی • تأخیر توقف • نیاز به فرمان نرم</div>
        </div>
      </div>

      <div class="rg-gap-card amber">
        <div class="rg-gap-icon">۳</div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">مشاهده ناقص و نویزی</h3>
          <div class="rg-gap-keywords">خطای حسگر • تأخیر • وابستگی به تاریخچه</div>
        </div>
      </div>

      <div class="rg-gap-card teal">
        <div class="rg-gap-icon">۴</div>
        <div class="rg-gap-content">
          <h3 class="rg-gap-title">ایمنی در اجرای واقعی</h3>
          <div class="rg-gap-keywords">فراتر از پاداش • کنترل ریسک • جلوگیری از برخورد</div>
        </div>
      </div>
    </div>
  </div>

  <div class="rg-need-banner">
    <div class="rg-need-text">
      نیاز پژوهش: <span>روش پیوسته، حافظه‌دار، ایمن و قابل‌پیاده‌سازی روی سامانه واقعی</span>
    </div>
  </div>

</div>
`;

export function animate(slide) {
  if (!slide) return;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  slide.dataset.step = '0';

  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(q('.rg-header'), { opacity: 0, y: -18 });
  gsap.set(qa('.rg-gap-card'), { opacity: 0, x: 36 });
  gsap.set(q('.rg-matrix-panel'), { opacity: 0, x: -28 });
  gsap.set(qa('.rg-cell'), { opacity: 0, scale: 0.85, transformOrigin: 'center center' });
  gsap.set(q('.rg-need-banner'), { opacity: 0, y: 18 });
  gsap.set(q('.rg-click-hint'), { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('.rg-header'), { opacity: 1, y: 0, duration: 0.55 }, 0.1);
  tl.to(q('.rg-click-hint'), { opacity: 1, duration: 0.35 }, 0.65);
}

export function onClick(slide) {
  if (!slide) return false;

  const q = sel => slide.querySelector(sel);
  const qa = sel => [...slide.querySelectorAll(sel)];

  const step = Number(slide.dataset.step || '0');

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