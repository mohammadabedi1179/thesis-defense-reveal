export const html = /* html */`
<style>
.s20-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 40%, rgba(125,157,156,.16), transparent 34%),
    radial-gradient(circle at 18% 82%, rgba(201,162,126,.14), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s20-slide * { box-sizing: border-box; }

.s20-grid {
  position: absolute;
  inset: 0;
  opacity: .42;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,.64) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,.64) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.s20-num {
  position: absolute;
  top: 30px;
  left: 48px;
  z-index: 80;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255,253,249,.72);
  border: 1px solid rgba(216,202,189,.86);
  color: #C9A27E;
  font-size: 13px;
  font-weight: 950;
}

.s20-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  z-index: 50;
}

.s20-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s20-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s20-main {
  position: absolute;
  top: 162px;
  right: 58px;
  left: 58px;
  bottom: 84px;
  display: grid;
  grid-template-columns: 1fr 1.25fr 1fr;
  gap: 16px;
  z-index: 20;
}

.s20-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.s20-card {
  position: relative;
  flex: 1;
  min-height: 0;
  padding: 18px 18px 16px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(255,253,249,.80);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
  overflow: hidden;
  opacity: 0;
  transform: translateY(16px);
  animation: s20Reveal .48s ease forwards;
}

.s20-card:nth-child(1) { animation-delay: .35s; }
.s20-card:nth-child(2) { animation-delay: .75s; }
.s20-card:nth-child(3) { animation-delay: 1.15s; }

@keyframes s20Reveal {
  to { opacity: 1; transform: translateY(0); }
}

.s20-card::after {
  content: "";
  position: absolute;
  left: -38px;
  bottom: -38px;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .11;
}

.s20-card.warn::after { background: #C9A27E; opacity: .14; }
.s20-card.danger::after { background: #B85C4A; opacity: .12; }

.s20-card h3 {
  margin: 0 0 10px;
  font-size: 17px;
  font-weight: 950;
  color: #463F3A;
}

.s20-card p {
  margin: 0;
  color: #6B625B;
  font-size: 12.6px;
  line-height: 1.82;
  font-weight: 680;
}

.s20-icon {
  width: 38px;
  height: 38px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  margin-bottom: 12px;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.88);
  color: #7D9D9C;
  font-size: 18px;
  font-weight: 950;
}

.s20-card.warn .s20-icon { color: #B3875E; }
.s20-card.danger .s20-icon { color: #B85C4A; }

.s20-core {
  position: relative;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,.92);
  background: rgba(255,253,249,.78);
  box-shadow: 0 30px 78px rgba(70,63,58,.14);
  overflow: hidden;
  padding: 34px 34px 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  opacity: 0;
  transform: scale(.985);
  animation: s20Core .55s ease forwards .2s;
}

@keyframes s20Core {
  to { opacity: 1; transform: scale(1); }
}

.s20-core::before {
  content: "";
  position: absolute;
  inset: 16px;
  border-radius: 26px;
  border: 1px dashed rgba(216,202,189,.72);
  pointer-events: none;
}

.s20-core h3 {
  margin: 0;
  font-size: 30px;
  line-height: 1.35;
  font-weight: 950;
  color: #463F3A;
  text-align: center;
}

.s20-equation {
  margin: 28px auto 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 9px;
  direction: rtl;
}

.s20-pill {
  padding: 9px 13px;
  border-radius: 999px;
  background: rgba(250,246,240,.92);
  border: 1px solid rgba(216,202,189,.88);
  color: #6B625B;
  font-size: 13px;
  font-weight: 900;
}

.s20-plus {
  display: grid;
  place-items: center;
  color: #B3875E;
  font-weight: 950;
}

.s20-bottom-note {
  margin-top: 30px;
  padding: 18px 20px;
  border-radius: 22px;
  background: rgba(125,157,156,.10);
  border: 1px solid rgba(125,157,156,.24);
  color: #4E6766;
  font-size: 14px;
  line-height: 1.8;
  font-weight: 850;
  text-align: center;
}

.s20-footer {
  position: absolute;
  right: 58px;
  left: 58px;
  bottom: 32px;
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

.s20-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s20-slide" dir="rtl">
  <div class="s20-grid"></div>
  <div class="s20-num">اسلاید ۲۰</div>

  <header class="s20-header" id="s20-header">
    <div>
      <span class="s20-kicker">تحلیل نهایی سامانه واقعی</span>
      <h2>محدودیت‌ها و درس‌آموخته‌های پیاده‌سازی</h2>
    </div>
  </header>

  <main class="s20-main" id="s20-main">
    <section class="s20-col">
      <div class="s20-card danger">
        <div class="s20-icon">!</div>
        <h3>وابستگی به سپر ایمنی</h3>
        <p>سیاست دانشجو به‌تنهایی ایمنی کامل ندارد و در سناریوهای دشوار همچنان به مداخله سپر وابسته است.</p>
      </div>

      <div class="s20-card warn">
        <div class="s20-icon">◌</div>
        <h3>شکاف شبیه‌سازی تا واقعیت</h3>
        <p>لرزش، نور، تأخیر، لغزش چرخ، خطای کالیبراسیون و ناهمسانی عملگرها در شبیه‌سازی کامل مدل نشده‌اند.</p>
      </div>

      <div class="s20-card">
        <div class="s20-icon">◎</div>
        <h3>ادراک در حرکت</h3>
        <p>دقت عمق در حالت ایستا قابل قبول است، اما در حرکت واقعی خطای فاصله به‌صورت محسوس افزایش پیدا می‌کند.</p>
      </div>
    </section>

    <section class="s20-core">
      <h3>عملکرد موفق حاصل یک جزء نیست؛ حاصل اتصال درست چند لایه است</h3>

      <div class="s20-equation">
        <span class="s20-pill">سیاست یادگیری‌شده</span>
        <span class="s20-plus">+</span>
        <span class="s20-pill">مشاهده حسگری</span>
        <span class="s20-plus">+</span>
        <span class="s20-pill">تخمین وضعیت</span>
        <span class="s20-plus">+</span>
        <span class="s20-pill">کنترل موتور</span>
        <span class="s20-plus">+</span>
        <span class="s20-pill">سپر ایمنی</span>
      </div>

      <div class="s20-bottom-note">
        نتیجه اصلی: سامانه قابل اجراست، اما برای پایداری قابل اعتماد باید ادراک، کنترل حرکتی و ایمنی ذاتی سیاست تقویت شوند.
      </div>
    </section>

    <section class="s20-col">
      <div class="s20-card warn">
        <div class="s20-icon">⌁</div>
        <h3>غیرایده‌آل بودن موتورها</h3>
        <p>ناحیه مرده، اصطکاک سکون، تأخیر، بیش‌جهش و اختلاف میان چهار موتور باعث خطای مسیر و اصلاحات مداوم می‌شود.</p>
      </div>

      <div class="s20-card">
        <div class="s20-icon">20</div>
        <h3>تعداد محدود آزمون واقعی</h3>
        <p>۲۰ اپیزود برای اعتبارسنجی اولیه ارزشمند است، اما برای نتیجه‌گیری آماری قوی کافی نیست.</p>
      </div>

      <div class="s20-card danger">
        <div class="s20-icon">↗</div>
        <h3>تعمیم‌پذیری محدود سناریو</h3>
        <p>نتایج هنوز به محیط‌ها و آرایش‌های مشخص وابسته‌اند و برای محیط‌های پیچیده‌تر به آزمون گسترده‌تر نیاز دارند.</p>
      </div>
    </section>
  </main>

  <footer class="s20-footer" id="s20-footer">
    <span>وابستگی به سپر</span><i></i>
    <span>شکاف شبیه‌سازی تا واقعیت</span><i></i>
    <span>خطای ادراک و حرکت</span><i></i>
    <span>نیاز به آزمون گسترده‌تر</span>
  </footer>
</div>
`;

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s20-slide') || slide;

  const header = root.querySelector('#s20-header');
  const main = root.querySelector('#s20-main');
  const footer = root.querySelector('#s20-footer');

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