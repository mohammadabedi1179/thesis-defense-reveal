export const html = /* html */`
<style>
.s17-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 48% 42%, rgba(125,157,156,.16), transparent 32%),
    radial-gradient(circle at 17% 85%, rgba(201,162,126,.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s17-slide * { box-sizing: border-box; }

.s17-grid {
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

.s17-num {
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

.s17-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  height: 92px;
  z-index: 50;
}

.s17-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s17-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s17-main {
  position: absolute;
  top: 142px;
  right: 58px;
  left: 58px;
  bottom: 86px;
  z-index: 30;
}

.s17-corridor {
  position: relative;
  height: 100%;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(255,253,249,.46);
  box-shadow:
    0 28px 70px rgba(70,63,58,.11),
    inset 0 0 0 1px rgba(255,255,255,.42);
  padding: 34px 30px 84px;
  overflow: visible;
}

.s17-rail {
  position: absolute;
  right: 58px;
  left: 58px;
  top: 50%;
  height: 5px;
  border-radius: 999px;
  background:
    linear-gradient(to left,
      rgba(125,157,156,.85),
      rgba(201,162,126,.88),
      rgba(185,121,30,.75));
  opacity: .42;
}

.s17-pulse {
  position: absolute;
  top: calc(50% - 6px);
  right: 58px;
  width: 13px;
  height: 13px;
  border-radius: 999px;
  background: #B3875E;
  box-shadow: 0 0 0 5px rgba(201,162,126,.16);
  animation: s17Travel 5.2s linear infinite;
}

@keyframes s17Travel {
  0% { right: 58px; opacity: 0; }
  7% { opacity: 1; }
  92% { opacity: 1; }
  100% { right: calc(100% - 70px); opacity: 0; }
}

.s17-flow {
  position: relative;
  z-index: 5;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 13px;
  align-items: center;
  direction: rtl;
}

.s17-card {
  position: relative;
  min-height: 245px;
  border-radius: 28px;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(255,253,249,.82);
  box-shadow: 0 18px 42px rgba(70,63,58,.09);
  padding: 20px 16px 16px;
  overflow: hidden;

  transition:
    opacity .44s ease,
    transform .44s ease,
    box-shadow .28s ease,
    border-color .28s ease,
    background .28s ease;
}

/* بلوک‌ها فقط هنگام اجرای انیمیشن مخفی می‌شوند */
.s17-slide.s17-playing .s17-card {
  opacity: 0;
  visibility: hidden;
  transform: translateX(-34px) scale(.97);
}

/* هر بلوک با اضافه‌شدن این کلاس ظاهر می‌شود */
.s17-slide.s17-playing .s17-card.s17-show {
  opacity: 1;
  visibility: visible;
  transform: translateX(0) scale(1);
}

/* حفظ انیمیشن هاور پس از ظاهرشدن */
.s17-slide.s17-playing .s17-card.s17-show:hover {
  transform: translateY(-18px) scale(1.075);
}

.s17-card:hover {
  transform: translateY(-18px) scale(1.075);
  z-index: 20;
  border-color: rgba(125,157,156,.92);
  background: rgba(255,253,249,.96);
  box-shadow: 0 34px 72px rgba(70,63,58,.20);
}

.s17-card::after {
  content: "";
  position: absolute;
  left: -48px;
  bottom: -48px;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .12;
}

.s17-card.command::after { background: #C9A27E; }
.s17-card.safety::after { background: #B83820; }
.s17-card.motor::after { background: #B9791E; }

.s17-step-no {
  width: 42px;
  height: 42px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.9);
  color: #7D9D9C;
  font-size: 17px;
  font-weight: 950;
}

.s17-card.command .s17-step-no { color: #B9791E; }
.s17-card.safety .s17-step-no { color: #B83820; }
.s17-card.motor .s17-step-no { color: #B9791E; }

.s17-card h3 {
  margin: 18px 0 0;
  color: #463F3A;
  font-size: 18px;
  line-height: 1.42;
  font-weight: 950;
}

.s17-mini {
  margin-top: 20px;
  border-radius: 16px;
  padding: 10px 10px;
  background: rgba(250,246,240,.82);
  border: 1px solid rgba(216,202,189,.78);
  color: #8C7B6E;
  font-size: 10.5px;
  line-height: 1.55;
  font-weight: 800;
  direction: ltr;
  text-align: center;
}

.s17-keywords {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height .28s ease, opacity .22s ease;
}

.s17-card:hover .s17-keywords {
  max-height: 150px;
  opacity: 1;
}

.s17-chip {
  padding: 5px 8px;
  border-radius: 999px;
  background: rgba(250,246,240,.96);
  border: 1px solid rgba(216,202,189,.85);
  color: #6B625B;
  font-size: 10.2px;
  font-weight: 850;
  white-space: nowrap;
}

.s17-arrow {
  position: absolute;
  top: 50%;
  left: -22px;
  transform: translateY(-50%);
  width: 31px;
  height: 31px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #7D9D9C;
  color: white;
  border: 3px solid #FAF6F0;
  font-size: 15px;
  font-weight: 950;
  z-index: 7;
}

.s17-card:first-child .s17-arrow { display: none; }

.s17-failsafe {
  position: absolute;
  right: 34px;
  left: 34px;
  bottom: 24px;
  z-index: 8;
  height: 44px;
  border-radius: 999px;
  border: 1px solid rgba(184,56,32,.22);
  background: rgba(255,253,249,.78);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #6B625B;
  font-size: 12px;
  font-weight: 850;
  box-shadow: 0 12px 28px rgba(70,63,58,.07);
}

.s17-failsafe strong {
  color: #B83820;
  font-weight: 950;
}

.s17-footer {
  position: absolute;
  right: 58px;
  left: 58px;
  bottom: 32px;
  z-index: 50;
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

.s17-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s17-slide" dir="rtl">
  <div class="s17-grid"></div>
  <div class="s17-num">اسلاید ۱۷</div>

  <header class="s17-header" id="s17-header">
    <div>
      <span class="s17-kicker">اجرای مدل و اعمال فرمان</span>
      <h2>از خروجی سیاست تا فرمان ایمن موتور</h2>
    </div>
  </header>

  <main class="s17-main" id="s17-main">
    <section class="s17-corridor">
      <div class="s17-rail"></div>
      <div class="s17-pulse"></div>

      <div class="s17-flow">
        <div class="s17-card">
          <div class="s17-step-no">۱</div>
          <h3>مشاهده واقعی</h3>
          <div class="s17-mini">Real observation vector</div>
          <div class="s17-keywords">
            <span class="s17-chip">بینایی</span>
            <span class="s17-chip">فراصوت</span>
            <span class="s17-chip">اودومتری</span>
            <span class="s17-chip">حافظه زمانی</span>
          </div>
        </div>

        <div class="s17-card">
          <div class="s17-arrow">←</div>
          <div class="s17-step-no">۲</div>
          <h3>اجرای سیاست</h3>
          <div class="s17-mini">LSTM-SAC inference</div>
          <div class="s17-keywords">
            <span class="s17-chip">LSTM-SAC</span>
            <span class="s17-chip">وزن ثابت</span>
            <span class="s17-chip">بدون آموزش</span>
            <span class="s17-chip">خروجی پیوسته</span>
          </div>
        </div>

        <div class="s17-card command">
          <div class="s17-arrow">←</div>
          <div class="s17-step-no">۳</div>
          <h3>فرمان خام عامل</h3>
          <div class="s17-mini">action → (v, ω)</div>
          <div class="s17-keywords">
            <span class="s17-chip">کنش نرمال‌شده</span>
            <span class="s17-chip">سرعت خطی</span>
            <span class="s17-chip">سرعت زاویه‌ای</span>
            <span class="s17-chip">cmd_vel</span>
          </div>
        </div>

        <div class="s17-card safety">
          <div class="s17-arrow">←</div>
          <div class="s17-step-no">۴</div>
          <h3>ایمنی و محدودسازی</h3>
          <div class="s17-mini">limit + safety shield</div>
          <div class="s17-keywords">
            <span class="s17-chip">محدودسازی</span>
            <span class="s17-chip">وضعیت خطر</span>
            <span class="s17-chip">اصلاح فرمان</span>
            <span class="s17-chip">توقف اضطراری</span>
          </div>
        </div>

        <div class="s17-card command">
          <div class="s17-arrow">←</div>
          <div class="s17-step-no">۵</div>
          <h3>تبدیل به RPM</h3>
          <div class="s17-mini">cmd_vel → 4×RPM</div>
          <div class="s17-keywords">
            <span class="s17-chip">چهار موتور</span>
            <span class="s17-chip">UDP</span>
            <span class="s17-chip">Raspberry Pi</span>
            <span class="s17-chip">قالب اجرایی</span>
          </div>
        </div>

        <div class="s17-card motor">
          <div class="s17-arrow">←</div>
          <div class="s17-step-no">۶</div>
          <h3>کنترل پایین‌دست</h3>
          <div class="s17-mini">Arduino + Encoder feedback</div>
          <div class="s17-keywords">
            <span class="s17-chip">USB/Serial</span>
            <span class="s17-chip">Arduino</span>
            <span class="s17-chip">Motor driver</span>
            <span class="s17-chip">Feedback control</span>
          </div>
        </div>
      </div>

      <div class="s17-failsafe">
        <strong>Fail-safe:</strong>
        <span>اگر فرمان تازه‌ای دریافت نشود، فرمان صفر ارسال می‌شود تا حرکت ناخواسته ادامه پیدا نکند.</span>
      </div>
    </section>
  </main>

  <footer class="s17-footer" id="s17-footer">
    <span>مشاهده واقعی</span>
    <i></i>
    <span>استنتاج مدل</span>
    <i></i>
    <span>فرمان v,ω</span>
    <i></i>
    <span>سپر ایمنی</span>
    <i></i>
    <span>RPM موتورها</span>
    <i></i>
    <span>اجرای فیزیکی</span>
  </footer>
</div>
`;

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s17-slide') || slide;

  const header = root.querySelector('#s17-header');
  const main = root.querySelector('#s17-main');
  const footer = root.querySelector('#s17-footer');
  const fail = root.querySelector('.s17-failsafe');

  /*
   * به‌دلیل RTL بودن چیدمان، reverse باعث می‌شود
   * ترتیب نمایش از بلوک سمت چپ به سمت راست باشد.
   */
  const cards = [
    ...root.querySelectorAll('.s17-card')
  ].reverse();

  /*
   * پاک‌کردن تایمرهای قبلی هنگام ورود مجدد به اسلاید
   */
  if (root.__s17Timers) {
    root.__s17Timers.forEach((timer) => {
      clearTimeout(timer);
    });
  }

  root.__s17Timers = [];

  /*
   * بازنشانی کامل بلوک‌ها
   */
  root.classList.add('s17-playing');

  cards.forEach((card) => {
    card.classList.remove('s17-show');
  });

  /*
   * مجبورکردن مرورگر به ثبت وضعیت مخفی اولیه
   */
  void root.offsetWidth;

  /*
   * نمایش بلوک‌ها از چپ به راست
   * فاصله شروع هر بلوک: ۰.۵ ثانیه
   */
  cards.forEach((card, index) => {
    const timer = setTimeout(() => {
      card.classList.add('s17-show');
    }, 400 + index * 500);

    root.__s17Timers.push(timer);
  });

  /*
   * اگر GSAP در دسترس نبود، انیمیشن بلوک‌ها همچنان
   * با CSS و setTimeout اجرا می‌شود.
   */
  if (!gsap) {
    return;
  }

  gsap.killTweensOf([
    header,
    main,
    footer,
    fail,
  ]);

  gsap.set(header, {
    opacity: 0,
    y: -14,
  });

  gsap.set(main, {
    opacity: 0,
    y: 18,
    scale: 0.99,
  });

  gsap.set(footer, {
    opacity: 0,
    y: 10,
  });

  gsap.set(fail, {
    opacity: 0,
    y: 10,
  });

  const tl = gsap.timeline({
    defaults: {
      ease: 'power3.out',
    },
  });

  tl.to(
    header,
    {
      opacity: 1,
      y: 0,
      duration: 0.48,
    },
    0.05
  );

  tl.to(
    main,
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.55,
    },
    0.18
  );

  tl.to(
    fail,
    {
      opacity: 1,
      y: 0,
      duration: 0.35,
    },
    3.4
  );

  tl.to(
    footer,
    {
      opacity: 1,
      y: 0,
      duration: 0.35,
    },
    3.55
  );
}

export function onClick() {
  return false;
}