export const html = /* html */`
<style>
.s16-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 48% 42%, rgba(125,157,156,.16), transparent 32%),
    radial-gradient(circle at 17% 85%, rgba(201,162,126,.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s16-slide * { box-sizing: border-box; }

.s16-grid {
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

.s16-num {
  position: absolute;
  top: 30px;
  left: 48px;
  z-index: 80;
  font-size: 11px;
  letter-spacing: .22em;
  color: #C9A27E;
  opacity: .62;
  font-weight: 900;
}

.s16-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  height: 118px;
  z-index: 50;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
}

.s16-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s16-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s16-header p {
  margin: 8px 0 0;
  max-width: 900px;
  color: #6B625B;
  font-size: 14.5px;
  line-height: 1.75;
  font-weight: 650;
}

.s16-message {
  width: 286px;
  flex: 0 0 286px;
  margin-top: 4px;
  padding: 16px 18px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,.86);
  background: rgba(255,253,249,.78);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
}

.s16-message span {
  display: block;
  color: #B7A99A;
  font-size: 11px;
  font-weight: 950;
}

.s16-message strong {
  display: block;
  margin-top: 8px;
  color: #463F3A;
  font-size: 18px;
  line-height: 1.45;
  font-weight: 950;
}

.s16-main {
  position: absolute;
  top: 164px;
  right: 58px;
  left: 58px;
  bottom: 86px;
  z-index: 30;
}

.s16-flow {
  position: relative;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  align-items: stretch;
}

.s16-step {
  position: relative;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(255,253,249,.78);
  border-radius: 26px;
  padding: 20px 16px;
  box-shadow: 0 22px 46px rgba(70,63,58,.10);
  cursor: pointer;
  overflow: hidden;
  transition: .25s ease;
}

.s16-step:hover {
  transform: translateY(-6px);
  border-color: rgba(125,157,156,.9);
  box-shadow: 0 30px 58px rgba(70,63,58,.16);
}

.s16-step::after {
  content: "";
  position: absolute;
  left: -48px;
  bottom: -48px;
  width: 126px;
  height: 126px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .12;
}

.s16-step-no {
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

.s16-step h3 {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 18px;
  line-height: 1.38;
  font-weight: 950;
}

.s16-step p {
  margin: 9px 0 0;
  color: #6B625B;
  font-size: 11.8px;
  line-height: 1.85;
  font-weight: 650;
}

.s16-mini {
  margin-top: 16px;
  border-radius: 16px;
  padding: 10px 11px;
  background: rgba(250,246,240,.8);
  border: 1px solid rgba(216,202,189,.78);
  color: #8C7B6E;
  font-size: 10.7px;
  line-height: 1.55;
  font-weight: 750;
  direction: ltr;
  text-align: center;
}

.s16-arrow {
  position: absolute;
  top: 50%;
  left: -23px;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #7D9D9C;
  color: white;
  border: 3px solid #FAF6F0;
  font-size: 15px;
  font-weight: 950;
  z-index: 5;
}

.s16-step:first-child .s16-arrow { display: none; }

.s16-footer {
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

.s16-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}

.s16-modal {
  position: absolute;
  inset: 30px 38px;
  z-index: 200;
  border-radius: 34px;
  overflow: hidden;
  display: none;
  border: 1px solid rgba(216,202,189,.96);
  background: rgba(250,246,240,.98);
  box-shadow: 0 40px 90px rgba(70,63,58,.28);
}

.s16-modal.open { display: block; }

.s16-modal-head {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 58px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  background: rgba(250,246,240,.92);
  border-bottom: 1px solid rgba(216,202,189,.86);
}

.s16-modal-title {
  color: #463F3A;
  font-size: 17px;
  font-weight: 950;
}

.s16-close {
  border: 0;
  cursor: pointer;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: #FFFDF9;
  color: #B83820;
  font-size: 20px;
  font-weight: 950;
  box-shadow: 0 8px 20px rgba(70,63,58,.09);
}

.s16-modal iframe {
  position: absolute;
  right: 0;
  left: 0;
  bottom: 0;
  top: 58px;
  width: 100%;
  height: calc(100% - 58px);
  border: 0;
  background: transparent;
}
</style>

<div class="slide-canvas s16-slide" dir="rtl">
  <div class="s16-grid"></div>
  <div class="s16-num">۱۶</div>

  <header class="s16-header" id="s16-header">
    <div>
      <span class="s16-kicker">لایه ادراک در اجرای عملی</span>
      <h2>از حسگرهای خام تا مشاهده قابل استفاده برای عامل</h2>
      <p>
        لایه ادراک عملی از شش مسیر مکمل تشکیل شد: دریافت تصویر، استخراج روشنایی،
        پردازش استریو، تولید عمق، داده‌های فراصوت و اودومتری مبتنی بر IMU و انکودر.
      </p>
    </div>

    <div class="s16-message">
      <span>پیام اصلی</span>
      <strong>مشاهده واقعی حاصل ترکیب بینایی، فراصوت و اودومتری است</strong>
    </div>
  </header>

  <main class="s16-main" id="s16-main">
    <div class="s16-flow">
      <div class="s16-step" data-modal="m1">
        <div class="s16-step-no">۱</div>
        <h3>دریافت تصویر استریو</h3>
        <p>دریافت فریم‌های چپ و راست از دوربین، انتقال از رزبری پای و آماده‌سازی جریان تصویری.</p>
        <div class="s16-mini">Camera → Pi → Network</div>
      </div>

      <div class="s16-step" data-modal="m2">
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۲</div>
        <h3>استخراج صفحه Y</h3>
        <p>حذف مؤلفه‌های رنگ و نگه‌داری روشنایی برای سبک‌سازی پردازش و کاهش بار محاسباتی.</p>
        <div class="s16-mini">YUV420 → Y channel</div>
      </div>

      <div class="s16-step" data-modal="m3">
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۳</div>
        <h3>پردازش استریو</h3>
        <p>تولید اختلاف دید، تشخیص هدف و موانع، تخمین عمق و پایدارسازی با فیلتر کالمن.</p>
        <div class="s16-mini">Disparity + YOLO + Kalman</div>
      </div>

      <div class="s16-step" data-modal="m4">
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۴</div>
        <h3>عمق و ابرنقاط</h3>
        <p>تبدیل اختلاف مکانی به نقشه عمق و ساختار سه‌بعدی برای درک فاصله و موقعیت.</p>
        <div class="s16-mini">Depth map → Point cloud</div>
      </div>

      <div class="s16-step" data-modal="m5">
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۵</div>
        <h3>حسگرهای فراصوت</h3>
        <p>اندازه‌گیری نزدیک‌برد پیرامون اسکوتر و استفاده در مشاهده عامل و سپر ایمنی.</p>
        <div class="s16-mini">SRF05 → Valid ranges</div>
      </div>

      <div class="s16-step" data-modal="m6">
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۶</div>
        <h3>اودومتری IMU و انکودر</h3>
        <p>ترکیب yaw، RPM چرخ‌ها و اصلاح لغزش برای تولید وضعیت نسبی و سرعت‌های حرکتی.</p>
        <div class="s16-mini">IMU + Encoder → Odom</div>
      </div>
    </div>
  </main>

  <footer class="s16-footer" id="s16-footer">
    <span>بینایی استریو</span><i></i>
    <span>عمق و موانع</span><i></i>
    <span>فراصوت نزدیک‌برد</span><i></i>
    <span>اودومتری نسبی</span><i></i>
    <span>بردار مشاهده عامل</span>
  </footer>

  <div class="s16-modal" id="m1">
    <div class="s16-modal-head">
      <span class="s16-modal-title">دریافت تصویر استریو</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/acquisition-pipeline-diagram.html"></iframe>
  </div>

  <div class="s16-modal" id="m2">
    <div class="s16-modal-head">
      <span class="s16-modal-title">استخراج صفحه Y</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/yuv-pipeline-diagram.html"></iframe>
  </div>

  <div class="s16-modal" id="m3">
    <div class="s16-modal-head">
      <span class="s16-modal-title">پردازش تصویر استریو</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/stereo-vision-pipeline-diagram.html"></iframe>
  </div>

  <div class="s16-modal" id="m4">
    <div class="s16-modal-head">
      <span class="s16-modal-title">عمق و ابرنقاط</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/point-cloud-pipeline-diagram.html"></iframe>
  </div>

  <div class="s16-modal" id="m5">
    <div class="s16-modal-head">
      <span class="s16-modal-title">پردازش حسگرهای فراصوت</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/ultrasonic-processing-pipeline-diagram.html"></iframe>
  </div>

  <div class="s16-modal" id="m6">
    <div class="s16-modal-head">
      <span class="s16-modal-title">اودومتری مبتنی بر IMU و انکودر</span>
      <button class="s16-close">×</button>
    </div>
    <iframe src="/html/imu-encoder-odometry-pipeline-diagram.html"></iframe>
  </div>
</div>
`;

function bindModalEvents(root) {
  const steps = root.querySelectorAll('.s16-step');
  const modals = root.querySelectorAll('.s16-modal');
  const closes = root.querySelectorAll('.s16-close');

  const closeAll = () => modals.forEach(m => m.classList.remove('open'));

  steps.forEach(step => {
    if (step.dataset.bound === '1') return;
    step.dataset.bound = '1';

    const open = ev => {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();

      closeAll();
      const modal = root.querySelector('#' + step.dataset.modal);
      if (modal) modal.classList.add('open');

      return false;
    };

    step.addEventListener('pointerdown', open, true);
    step.addEventListener('click', open, true);
    step.addEventListener('touchstart', open, true);
  });

  closes.forEach(btn => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';

    const close = ev => {
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();

      closeAll();
      return false;
    };

    btn.addEventListener('pointerdown', close, true);
    btn.addEventListener('click', close, true);
    btn.addEventListener('touchstart', close, true);
  });
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s16-slide') || slide;

  bindModalEvents(root);

  const header = root.querySelector('#s16-header');
  const main = root.querySelector('#s16-main');
  const footer = root.querySelector('#s16-footer');
  const steps = root.querySelectorAll('.s16-step');

  if (!gsap) return;

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(header, { opacity: 0, y: -14 });
  gsap.set(main, { opacity: 0, y: 18, scale: .99 });
  gsap.set(footer, { opacity: 0, y: 10 });
  gsap.set(steps, { opacity: 0, y: 14 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(header, { opacity: 1, y: 0, duration: .48 }, .05);
  tl.to(main, { opacity: 1, y: 0, scale: 1, duration: .55 }, .18);
  tl.to(steps, { opacity: 1, y: 0, duration: .42, stagger: .055 }, .34);
  tl.to(footer, { opacity: 1, y: 0, duration: .35 }, .64);
}

export function onClick(event) {
  if (event?.target?.closest?.('.s16-step, .s16-close, .s16-modal')) {
    event.preventDefault();
    event.stopPropagation();
    return false;
  }

  return false;
}