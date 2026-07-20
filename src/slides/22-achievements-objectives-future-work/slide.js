export const html = /* html */`
<style>
.s21-slide {
  position: relative; overflow: hidden;
  background:
    radial-gradient(circle at 50% 42%, rgba(125,157,156,.16), transparent 34%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,.14), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}
.s21-slide * { box-sizing: border-box; }

.s21-grid {
  position: absolute; inset: 0; opacity: .42; pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,.64) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,.64) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.s21-num {
  position: absolute; top: 30px; left: 48px; z-index: 80;
  padding: 6px 12px; border-radius: 999px;
  background: rgba(255,253,249,.72);
  border: 1px solid rgba(216,202,189,.86);
  color: #C9A27E; font-size: 13px; font-weight: 950;
}

.s21-header {
  position: absolute; top: 34px; right: 58px; left: 58px; z-index: 50;
}
.s21-kicker {
  display: inline-block; padding: 6px 13px; border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px; font-weight: 900;
}
.s21-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s21-main {
  position: absolute;
  top: 156px; right: 58px; left: 58px; bottom: 84px;
  display: grid;
  grid-template-columns: 1fr 1.1fr 1fr;
  gap: 16px;
  z-index: 20;
}

.s21-panel {
  position: relative;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.9);
  background: rgba(255,253,249,.76);
  box-shadow: 0 24px 62px rgba(70,63,58,.12);
  overflow: hidden;
  padding: 22px 20px;
  opacity: 0;
  transform: translateY(18px);
  animation: s21Reveal .52s ease forwards;
}
.s21-panel:nth-child(1) { animation-delay: .25s; }
.s21-panel:nth-child(2) { animation-delay: .45s; }
.s21-panel:nth-child(3) { animation-delay: .65s; }

@keyframes s21Reveal {
  to { opacity: 1; transform: translateY(0); }
}

.s21-panel::before {
  content: "";
  position: absolute;
  inset: 14px;
  border-radius: 24px;
  border: 1px dashed rgba(216,202,189,.68);
  pointer-events: none;
}

.s21-panel-title {
  position: relative;
  z-index: 2;
  margin: 0 0 18px;
  font-size: 21px;
  font-weight: 950;
  color: #463F3A;
}

.s21-list {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.s21-item {
  position: relative;
  padding: 12px 48px 12px 13px;
  min-height: 64px;
  border-radius: 20px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.82);
  box-shadow: 0 10px 24px rgba(70,63,58,.06);
}

.s21-badge {
  position: absolute;
  right: 12px; top: 12px;
  width: 28px; height: 28px;
  border-radius: 11px;
  display: grid; place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.88);
  color: #7D9D9C;
  font-size: 12px;
  font-weight: 950;
}

.s21-item h3 {
  margin: 0 0 4px;
  font-size: 14.2px;
  font-weight: 950;
  color: #463F3A;
}

.s21-item p {
  margin: 0;
  color: #6B625B;
  font-size: 11.6px;
  line-height: 1.65;
  font-weight: 670;
}

.s21-core {
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.s21-score {
  position: relative;
  z-index: 2;
  width: 215px;
  height: 215px;
  margin: 0 auto 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle, rgba(255,253,249,.96) 0 48%, transparent 49%),
    conic-gradient(#7D9D9C 0 80%, #C9A27E 80% 95%, #B85C4A 95% 100%);
  box-shadow: 0 22px 50px rgba(70,63,58,.13);
}

.s21-score-inner {
  width: 132px;
  height: 132px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.86);
}

.s21-score-inner strong {
  display: block;
  font-size: 42px;
  line-height: 1;
  color: #7D9D9C;
  font-weight: 950;
}

.s21-score-inner span {
  display: block;
  margin-top: 7px;
  color: #6B625B;
  font-size: 12px;
  font-weight: 850;
}

.s21-core h3 {
  position: relative;
  z-index: 2;
  margin: 0 auto;
  max-width: 520px;
  font-size: 25px;
  line-height: 1.45;
  font-weight: 950;
  color: #463F3A;
}

.s21-core-note {
  position: relative;
  z-index: 2;
  margin-top: 22px;
  padding: 16px 18px;
  border-radius: 22px;
  background: rgba(125,157,156,.10);
  border: 1px solid rgba(125,157,156,.24);
  color: #4E6766;
  font-size: 13.2px;
  line-height: 1.8;
  font-weight: 850;
}

.s21-footer {
  position: absolute;
  right: 58px; left: 58px; bottom: 32px;
  z-index: 40;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: #6B625B;
  box-shadow: 0 12px 28px rgba(70,63,58,.07);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 820;
}

.s21-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s21-slide" dir="rtl">
  <div class="s21-grid"></div>
  <div class="s21-num">اسلاید ۲۱</div>

  <header class="s21-header" id="s21-header">
    <span class="s21-kicker">جمع‌بندی نهایی پژوهش</span>
    <h2>دستاوردها، پاسخ به اهداف و مسیر ادامه کار</h2>
  </header>

  <main class="s21-main" id="s21-main">
    <section class="s21-panel">
      <h2 class="s21-panel-title">دستاوردهای اصلی</h2>
      <div class="s21-list">
        <div class="s21-item">
          <div class="s21-badge">۱</div>
          <h3>چارچوب معلم--دانشجو</h3>
          <p>انتقال از مشاهده ایده‌آل به مشاهده مبتنی بر حسگر برای اجرای واقعی.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">۲</div>
          <h3>آموزش مرحله‌ای و سپر ایمنی</h3>
          <p>افزایش تدریجی دشواری و کاهش برخورد در سناریوهای پیچیده.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">۳</div>
          <h3>مقایسه با MPC</h3>
          <p>برتری سیاست یادگیری‌شده در محیط پویا و مبتنی بر داده حسگری.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">۴</div>
          <h3>پیاده‌سازی واقعی</h3>
          <p>اجرای زنجیره کامل ادراک، تصمیم‌گیری، ایمنی و فرمان موتور روی اسکوتر.</p>
        </div>
      </div>
    </section>

    <section class="s21-panel s21-core">
      <div class="s21-score">
        <div class="s21-score-inner">
          <div>
            <strong>80%</strong>
            <span>موفقیت عملی</span>
          </div>
        </div>
      </div>

      <h3>چارچوب پیشنهادی از سطح شبیه‌سازی عبور کرد و اجرای عملی اولیه آن تأیید شد</h3>

      <div class="s21-core-note">
        اما نتیجه هنوز پایان مسیر نیست؛ سامانه برای اعتمادپذیری بالاتر به ادراک دقیق‌تر،
        کنترل حرکتی مقاوم‌تر و ایمنی ذاتی بیشتر نیاز دارد.
      </div>
    </section>

    <section class="s21-panel">
      <h2 class="s21-panel-title">پیشنهادهای ادامه پژوهش</h2>
      <div class="s21-list">
        <div class="s21-item">
          <div class="s21-badge">↗</div>
          <h3>بهبود ادراک و تخمین وضعیت</h3>
          <p>ترکیب حسگرها، فیلتر مقاوم‌تر، کاهش نویز، تأخیر و خطای عمق در حرکت.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">◇</div>
          <h3>کاهش شکاف شبیه‌سازی تا واقعیت</h3>
          <p>مدل‌سازی نویز، تأخیر، عملگرها و آموزش با اغتشاش‌های دینامیکی.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">✓</div>
          <h3>ایمنی ذاتی و سپر تطبیقی</h3>
          <p>یادگیری از مداخلات سپر و تنظیم آستانه‌ها بر اساس ریسک و کیفیت ادراک.</p>
        </div>
        <div class="s21-item">
          <div class="s21-badge">+</div>
          <h3>آزمون‌های گسترده‌تر</h3>
          <p>محیط‌های بیشتر، نور متفاوت، آرایش‌های متنوع مانع و معیارهای فراتر از موفقیت.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="s21-footer" id="s21-footer">
    <span>معلم--دانشجو</span><i></i>
    <span>سپر ایمنی</span><i></i>
    <span>اجرای واقعی</span><i></i>
    <span>بهبود ادراک، کنترل و ایمنی</span>
  </footer>
</div>
`;

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s21-slide') || slide;

  const header = root.querySelector('#s21-header');
  const main = root.querySelector('#s21-main');
  const footer = root.querySelector('#s21-footer');

  if (!gsap) return;

  gsap.killTweensOf([header, main, footer]);

  gsap.set(header, { autoAlpha: 0, y: -14 });
  gsap.set(main, { autoAlpha: 0, y: 18, scale: .99 });
  gsap.set(footer, { autoAlpha: 0, y: 10 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(header, { autoAlpha: 1, y: 0, duration: .48 }, .05);
  tl.to(main, { autoAlpha: 1, y: 0, scale: 1, duration: .55 }, .18);
  tl.to(footer, { autoAlpha: 1, y: 0, duration: .35 }, .55);
}

export function onClick() {
  return false;
}