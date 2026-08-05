export const html = /* html */`
<style>
.s16-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 48% 42%,
      rgba(125, 157, 156, 0.16),
      transparent 32%
    ),
    radial-gradient(
      circle at 17% 85%,
      rgba(201, 162, 126, 0.13),
      transparent 30%
    ),
    linear-gradient(
      145deg,
      #faf6f0 0%,
      #f2e8de 56%,
      #ede0d2 100%
    );
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463f3a;
}

.s16-slide * {
  box-sizing: border-box;
}

.s16-grid {
  position: absolute;
  inset: 0;
  opacity: 0.42;
  pointer-events: none;
  background-image:
    linear-gradient(
      to right,
      rgba(232, 221, 210, 0.64) 1px,
      transparent 1px
    ),
    linear-gradient(
      to bottom,
      rgba(232, 221, 210, 0.64) 1px,
      transparent 1px
    );
  background-size: 68px 68px;
  mask-image:
    radial-gradient(
      circle at 50% 45%,
      black 0%,
      transparent 72%
    );
}

.s16-num {
  position: absolute;
  top: 30px;
  left: 48px;
  z-index: 80;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 253, 249, 0.72);
  border: 1px solid rgba(216, 202, 189, 0.86);
  color: #c9a27e;
  font-size: 13px;
  font-weight: 950;
}

.s16-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  height: 92px;
  z-index: 50;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
}

.s16-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216, 202, 189, 0.82);
  background: rgba(250, 246, 240, 0.72);
  color: rgba(107, 98, 91, 0.72);
  font-size: 12px;
  font-weight: 900;
}

.s16-header h2 {
  margin: 12px 0 0;
  color: #463f3a;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.035em;
}

.s16-main {
  position: absolute;
  top: 142px;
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
  border: 1px solid rgba(216, 202, 189, 0.88);
  background: rgba(255, 253, 249, 0.78);
  border-radius: 26px;
  padding: 20px 16px;
  box-shadow: 0 22px 46px rgba(70, 63, 58, 0.10);
  cursor: pointer;
  overflow: hidden;
  transition:
    transform 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
  touch-action: manipulation;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.s16-step:hover {
  transform: translateY(-6px);
  border-color: rgba(125, 157, 156, 0.9);
  box-shadow: 0 30px 58px rgba(70, 63, 58, 0.16);
}

.s16-step::after {
  content: "";
  position: absolute;
  left: -48px;
  bottom: -48px;
  width: 126px;
  height: 126px;
  border-radius: 50%;
  background: #7d9d9c;
  opacity: 0.12;
  pointer-events: none;
}

.s16-step-no {
  width: 42px;
  height: 42px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  background: #faf6f0;
  border: 1px solid rgba(216, 202, 189, 0.9);
  color: #7d9d9c;
  font-size: 17px;
  font-weight: 950;
}

.s16-step h3 {
  margin: 16px 0 0;
  color: #463f3a;
  font-size: 18px;
  line-height: 1.38;
  font-weight: 950;
}

.s16-step p {
  margin: 9px 0 0;
  color: #6b625b;
  font-size: 11.8px;
  line-height: 1.85;
  font-weight: 650;
}

.s16-mini {
  margin-top: 16px;
  border-radius: 16px;
  padding: 10px 11px;
  background: rgba(250, 246, 240, 0.8);
  border: 1px solid rgba(216, 202, 189, 0.78);
  color: #8c7b6e;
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
  background: #7d9d9c;
  color: white;
  border: 3px solid #faf6f0;
  font-size: 15px;
  font-weight: 950;
  z-index: 5;
  pointer-events: none;
}

.s16-step:first-child .s16-arrow {
  display: none;
}

.s16-footer {
  position: absolute;
  right: 58px;
  left: 58px;
  bottom: 32px;
  z-index: 50;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(216, 202, 189, 0.82);
  background: rgba(250, 246, 240, 0.72);
  color: #6b625b;
  box-shadow: 0 12px 28px rgba(70, 63, 58, 0.07);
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
  background: rgba(183, 169, 154, 0.88);
}

/* مودال */
.s16-modal {
  position: absolute;
  inset: 30px 38px;
  z-index: 200;
  border-radius: 34px;
  overflow: hidden;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transform: scale(0.985);
  border: 1px solid rgba(216, 202, 189, 0.96);
  background: rgba(250, 246, 240, 0.98);
  box-shadow: 0 40px 90px rgba(70, 63, 58, 0.28);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease,
    visibility 0s linear 0.18s;
}

.s16-modal.open {
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
  transform: scale(1);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease,
    visibility 0s linear 0s;
}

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
  background: rgba(250, 246, 240, 0.92);
  border-bottom: 1px solid rgba(216, 202, 189, 0.86);
}

.s16-modal-title {
  color: #463f3a;
  font-size: 17px;
  font-weight: 950;
}

.s16-close {
  position: relative;
  z-index: 20;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  background: #fffdf9;
  color: #b83820;
  font-family: Arial, sans-serif;
  font-size: 24px;
  line-height: 1;
  font-weight: 700;
  box-shadow: 0 8px 20px rgba(70, 63, 58, 0.09);
  transition:
    transform 0.18s ease,
    background-color 0.18s ease;
  touch-action: manipulation;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.s16-close:hover {
  transform: scale(1.07);
  background: #fff5f1;
}

.s16-close:active {
  transform: scale(0.94);
}

.s16-close:focus-visible {
  outline: 3px solid rgba(184, 56, 32, 0.22);
  outline-offset: 2px;
}

.s16-modal iframe {
  position: absolute;
  top: 58px;
  right: 0;
  left: 0;
  bottom: 0;
  width: 100%;
  height: calc(100% - 58px);
  border: 0;
  background: transparent;
}
</style>

<div class="slide-canvas s16-slide" dir="rtl">
  <div class="s16-grid"></div>


  <header class="s16-header" id="s16-header">
    <div>
      <span class="s16-kicker">
        ۱۷ / لایه ادراک در اجرای عملی
      </span>

      <h2>
        از حسگرهای خام تا مشاهده قابل استفاده برای عامل
      </h2>
    </div>
  </header>

  <main class="s16-main" id="s16-main">
    <div class="s16-flow">

      <div
        class="s16-step"
        data-modal="m1"
        role="button"
        tabindex="0"
      >
        <div class="s16-step-no">۱</div>

        <h3>دریافت تصویر استریو</h3>

        <p>
          دریافت فریم‌های چپ و راست از دوربین، انتقال از
          رزبری پای و آماده‌سازی جریان تصویری.
        </p>

        <div class="s16-mini">
          Camera → Pi → Network
        </div>
      </div>

      <div
        class="s16-step"
        data-modal="m2"
        role="button"
        tabindex="0"
      >
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۲</div>

        <h3>استخراج صفحه Y</h3>

        <p>
          حذف مؤلفه‌های رنگ و نگه‌داری روشنایی برای
          سبک‌سازی پردازش و کاهش بار محاسباتی.
        </p>

        <div class="s16-mini">
          YUV420 → Y channel
        </div>
      </div>

      <div
        class="s16-step"
        data-modal="m3"
        role="button"
        tabindex="0"
      >
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۳</div>

        <h3>پردازش استریو</h3>

        <p>
          تولید اختلاف دید، تشخیص هدف و موانع، تخمین عمق
          و پایدارسازی با فیلتر کالمن.
        </p>

        <div class="s16-mini">
          Disparity + YOLO + Kalman
        </div>
      </div>

      <div
        class="s16-step"
        data-modal="m4"
        role="button"
        tabindex="0"
      >
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۴</div>

        <h3>عمق و ابرنقاط</h3>

        <p>
          تبدیل اختلاف مکانی به نقشه عمق و ساختار سه‌بعدی
          برای درک فاصله و موقعیت.
        </p>

        <div class="s16-mini">
          Depth map → Point cloud
        </div>
      </div>

      <div
        class="s16-step"
        data-modal="m5"
        role="button"
        tabindex="0"
      >
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۵</div>

        <h3>حسگرهای فراصوت</h3>

        <p>
          اندازه‌گیری نزدیک‌برد پیرامون اسکوتر و استفاده
          در مشاهده عامل و سپر ایمنی.
        </p>

        <div class="s16-mini">
          SRF05 → Valid ranges
        </div>
      </div>

      <div
        class="s16-step"
        data-modal="m6"
        role="button"
        tabindex="0"
      >
        <div class="s16-arrow">←</div>
        <div class="s16-step-no">۶</div>

        <h3>اودومتری IMU و انکودر</h3>

        <p>
          ترکیب yaw، RPM چرخ‌ها و اصلاح لغزش برای تولید
          وضعیت نسبی و سرعت‌های حرکتی.
        </p>

        <div class="s16-mini">
          IMU + Encoder → Odom
        </div>
      </div>

    </div>
  </main>

  <footer class="s16-footer" id="s16-footer">
    <span>بینایی استریو</span>
    <i></i>

    <span>عمق و موانع</span>
    <i></i>

    <span>فراصوت نزدیک‌برد</span>
    <i></i>

    <span>اودومتری نسبی</span>
    <i></i>

    <span>بردار مشاهده عامل</span>
  </footer>

  <div
    class="s16-modal"
    id="m1"
    role="dialog"
    aria-modal="true"
    aria-label="دریافت تصویر استریو"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        دریافت تصویر استریو
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/acquisition-pipeline-diagram.html"
      title="نمودار دریافت تصویر استریو"
    ></iframe>
  </div>

  <div
    class="s16-modal"
    id="m2"
    role="dialog"
    aria-modal="true"
    aria-label="استخراج صفحه Y"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        استخراج صفحه Y
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/yuv-pipeline-diagram.html"
      title="نمودار استخراج صفحه Y"
    ></iframe>
  </div>

  <div
    class="s16-modal"
    id="m3"
    role="dialog"
    aria-modal="true"
    aria-label="پردازش تصویر استریو"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        پردازش تصویر استریو
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/stereo-vision-pipeline-diagram.html"
      title="نمودار پردازش تصویر استریو"
    ></iframe>
  </div>

  <div
    class="s16-modal"
    id="m4"
    role="dialog"
    aria-modal="true"
    aria-label="عمق و ابرنقاط"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        عمق و ابرنقاط
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/point-cloud-pipeline-diagram.html"
      title="نمودار عمق و ابرنقاط"
    ></iframe>
  </div>

  <div
    class="s16-modal"
    id="m5"
    role="dialog"
    aria-modal="true"
    aria-label="پردازش حسگرهای فراصوت"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        پردازش حسگرهای فراصوت
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/ultrasonic-processing-pipeline-diagram.html"
      title="نمودار پردازش حسگرهای فراصوت"
    ></iframe>
  </div>

  <div
    class="s16-modal"
    id="m6"
    role="dialog"
    aria-modal="true"
    aria-label="اودومتری مبتنی بر IMU و انکودر"
  >
    <div class="s16-modal-head">
      <span class="s16-modal-title">
        اودومتری مبتنی بر IMU و انکودر
      </span>

      <button
        class="s16-close"
        type="button"
        aria-label="بستن پنجره"
      >
        ×
      </button>
    </div>

    <iframe
      src="${import.meta.env.BASE_URL}html/imu-encoder-odometry-pipeline-diagram.html"
      title="نمودار اودومتری مبتنی بر IMU و انکودر"
    ></iframe>
  </div>
</div>
`;


/*
 * جلوگیری کامل از رسیدن کلیک عناصر داخلی
 * به سیستم تعویض اسلاید
 */
function consumeEvent(event) {
  if (!event) return;

  event.preventDefault();
  event.stopPropagation();

  if (typeof event.stopImmediatePropagation === 'function') {
    event.stopImmediatePropagation();
  }

  /*
   * این متغیر برای onClick استفاده می‌شود تا مشخص باشد
   * رویداد قبلاً توسط خود اسلاید مدیریت شده است.
   */
  event.__s16Handled = true;
}


/*
 * بستن تمام مودال‌ها
 */
function closeAllModals(root) {
  if (!root) return;

  root
    .querySelectorAll('.s16-modal.open')
    .forEach(modal => {
      modal.classList.remove('open');
    });
}


/*
 * باز کردن مودال انتخاب‌شده
 */
function openModal(root, modalId) {
  if (!root || !modalId) return;

  closeAllModals(root);

  const modal = root.querySelector(`#${modalId}`);

  if (!modal) return;

  modal.classList.add('open');

  const closeButton = modal.querySelector('.s16-close');

  if (closeButton) {
    requestAnimationFrame(() => {
      closeButton.focus({
        preventScroll: true
      });
    });
  }
}


/*
 * اتصال رویدادها فقط یک مرتبه
 */
function bindModalEvents(root) {
  if (!root) return;

  if (root.dataset.s16EventsBound === '1') {
    return;
  }

  root.dataset.s16EventsBound = '1';


  /*
   * تمام عملیات باز و بسته‌شدن فقط در click انجام می‌شود.
   *
   * مهم:
   * مودال در pointerdown یا touchstart بسته نمی‌شود،
   * چون در آن حالت click بعدی ممکن است روی خود اسلاید بیفتد.
   */
  root.addEventListener(
    'click',
    event => {
      const target =
        event.target instanceof Element
          ? event.target
          : event.target?.parentElement;

      if (!target) return;


      /*
       * بستن مودال
       */
      const closeButton = target.closest('.s16-close');

      if (
        closeButton &&
        root.contains(closeButton)
      ) {
        consumeEvent(event);
        closeAllModals(root);
        return;
      }


      /*
       * باز کردن مودال مربوط به هر بلوک
       */
      const step = target.closest('.s16-step');

      if (
        step &&
        root.contains(step)
      ) {
        consumeEvent(event);

        const modalId = step.dataset.modal;

        openModal(root, modalId);
        return;
      }


      /*
       * هر کلیکی داخل خود مودال باید مصرف شود
       * و نباید به کنترل اسلاید برسد.
       */
      const modal = target.closest('.s16-modal');

      if (
        modal &&
        root.contains(modal)
      ) {
        consumeEvent(event);
      }
    },
    true
  );


  /*
   * پشتیبانی از Enter و Space برای باز کردن بلوک‌ها
   * و Escape برای بستن مودال
   */
  root.addEventListener(
    'keydown',
    event => {
      const target =
        event.target instanceof Element
          ? event.target
          : event.target?.parentElement;

      if (!target) return;


      /*
       * بستن مودال با Escape
       */
      if (
        event.key === 'Escape' &&
        root.querySelector('.s16-modal.open')
      ) {
        consumeEvent(event);
        closeAllModals(root);
        return;
      }


      /*
       * باز کردن بلوک با Enter یا Space
       */
      const step = target.closest('.s16-step');

      if (
        step &&
        root.contains(step) &&
        (
          event.key === 'Enter' ||
          event.key === ' '
        )
      ) {
        consumeEvent(event);

        const modalId = step.dataset.modal;

        openModal(root, modalId);
      }
    },
    true
  );
}


export function animate(slide) {
  const gsap = window.gsap;

  const root =
    slide.querySelector('.s16-slide') ||
    slide;

  bindModalEvents(root);
  closeAllModals(root);

  const header = root.querySelector('#s16-header');
  const main = root.querySelector('#s16-main');
  const footer = root.querySelector('#s16-footer');
  const steps = root.querySelectorAll('.s16-step');

  if (!gsap) {
    return;
  }

  gsap.killTweensOf(
    root.querySelectorAll('*')
  );

  gsap.set(header, {
    opacity: 0,
    y: -14
  });

  gsap.set(main, {
    opacity: 0,
    y: 18,
    scale: 0.99
  });

  gsap.set(footer, {
    opacity: 0,
    y: 10
  });

  gsap.set(steps, {
    opacity: 0,
    y: 14
  });

  const timeline = gsap.timeline({
    defaults: {
      ease: 'power3.out'
    }
  });

  timeline.to(
    header,
    {
      opacity: 1,
      y: 0,
      duration: 0.48
    },
    0.05
  );

  timeline.to(
    main,
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.55
    },
    0.18
  );

  timeline.to(
    steps,
    {
      opacity: 1,
      y: 0,
      duration: 0.42,
      stagger: 0.055
    },
    0.34
  );

  timeline.to(
    footer,
    {
      opacity: 1,
      y: 0,
      duration: 0.35
    },
    0.64
  );
}


/*
 * این تابع توسط سیستم اصلی ارائه فراخوانی می‌شود.
 *
 * true:
 * رویداد توسط خود اسلاید مدیریت شده و نباید
 * به اسلاید بعدی برود.
 *
 * false:
 * کلیک روی فضای عادی اسلاید بوده و سیستم اصلی
 * می‌تواند رفتار معمول خود را اجرا کند.
 */
export function onClick(event) {
  if (!event) {
    return false;
  }

  if (event.__s16Handled === true) {
    return true;
  }

  const target =
    event.target instanceof Element
      ? event.target
      : event.target?.parentElement;

  const root =
    target?.closest?.('.s16-slide') ||
    event.currentTarget?.querySelector?.('.s16-slide') ||
    null;

  const interactiveElement =
    target?.closest?.(
      '.s16-step, .s16-close, .s16-modal'
    );

  const modalIsOpen =
    root?.querySelector?.('.s16-modal.open');


  /*
   * اگر کلیک مربوط به بلوک، مودال یا دکمه بستن باشد،
   * اجازه رفتن به اسلاید بعدی داده نمی‌شود.
   */
  if (
    interactiveElement ||
    modalIsOpen
  ) {
    event.preventDefault();
    event.stopPropagation();

    if (
      typeof event.stopImmediatePropagation === 'function'
    ) {
      event.stopImmediatePropagation();
    }

    return true;
  }


  /*
   * کلیک روی فضای خالی اسلاید:
   * رفتار معمول ارائه حفظ می‌شود.
   */
  return false;
}