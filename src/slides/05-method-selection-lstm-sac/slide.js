import gsap from 'gsap';

export const html = /* html */`
<style>
.method-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: 'Vazirmatn', 'Tahoma', 'Arial', sans-serif;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 82%, rgba(201,162,126,0.14), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 58%, #ede0d2 100%);
}

.method-canvas::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(216,202,189,0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(216,202,189,0.15) 1px, transparent 1px);
  background-size: 76px 76px;
  opacity: 0.42;
}

.method-header {
  position: absolute;
  top: 42px;
  right: 68px;
  z-index: 20;
  direction: rtl;
  text-align: right;
}

.method-eyebrow {
  display: inline-flex;
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.72);
  font-size: 14px;
  font-weight: 850;
}

.method-title {
  margin: 18px 0 0;
  color: #463F3A;
  font-size: 48px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.04em;
}

.method-subtitle {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 19px;
  font-weight: 620;
}

.method-stage {
  position: absolute;
  left: 68px;
  right: 68px;
  top: 150px;
  bottom: 112px;
  z-index: 5;
}

/* Core */

.method-core {
  position: absolute;
  left: 50%;
  top: 45%;
  width: 310px;
  height: 310px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background:
    radial-gradient(circle at 50% 38%, rgba(250,246,240,0.98), rgba(241,232,222,0.88) 60%, rgba(201,162,126,0.18));
  border: 1.8px solid rgba(216,202,189,0.88);
  box-shadow:
    0 26px 76px rgba(70,63,58,0.17),
    0 0 0 18px rgba(250,246,240,0.40),
    0 0 0 36px rgba(125,157,156,0.055);
  display: grid;
  place-items: center;
  direction: rtl;
  text-align: center;
  z-index: 10;
}

.method-core::before {
  content: "";
  position: absolute;
  inset: 26px;
  border-radius: 50%;
  border: 1px dashed rgba(125,157,156,0.34);
}

.method-core-kicker {
  color: #B7A99A;
  font-size: 13px;
  font-weight: 900;
  margin-bottom: 13px;
}

.method-core-main {
  color: #463F3A;
  font-size: 31px;
  font-weight: 1000;
  line-height: 1.2;
}

.method-core-main span {
  color: #7D9D9C;
}

.method-core-sub {
  margin-top: 12px;
  color: #6B625B;
  font-size: 14px;
  font-weight: 760;
}

/* Rejection cards */

.method-group-title {
  position: absolute;
  direction: rtl;
  color: #6B625B;
  font-size: 15px;
  font-weight: 900;
  opacity: 0;
}

.method-group-title.left {
  left: 44px;
  top: 18px;
}

.method-group-title.right {
  right: 44px;
  top: 18px;
}

.method-card {
  position: absolute;
  width: 245px;
  min-height: 92px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,0.86);
  background: rgba(250,246,240,0.78);
  box-shadow:
    0 18px 48px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.42);
  direction: rtl;
  text-align: right;
  padding: 16px 18px 15px;
  opacity: 0;
  z-index: 12;
}

.method-card::before {
  content: "";
  position: absolute;
  top: 18px;
  right: 18px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #C9A27E;
  box-shadow: 0 0 0 7px rgba(201,162,126,0.10);
}

.method-name {
  padding-right: 18px;
  color: #463F3A;
  font-size: 20px;
  font-weight: 1000;
  line-height: 1.25;
}

.method-note {
  margin-top: 8px;
  color: #6B625B;
  font-size: 13.3px;
  font-weight: 720;
  line-height: 1.55;
}

.method-tag {
  margin-top: 11px;
  display: inline-flex;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(201,162,126,0.12);
  color: #9A7354;
  font-size: 11px;
  font-weight: 900;
}

.card-classic { left: 40px; top: 58px; }
.card-supervised { left: 40px; top: 178px; }
.card-imitation { left: 40px; top: 298px; }

.card-dqn { right: 40px; top: 58px; }
.card-ppo { right: 40px; top: 178px; }
.card-ddpg { right: 40px; top: 298px; }

/* SAC panel */

.sac-panel {
  position: absolute;
  left: 55px;
  right: 55px;
  top: 20px;
  bottom: 18px;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,0.88);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.90), rgba(241,232,222,0.78));
  box-shadow:
    0 26px 70px rgba(70,63,58,0.12),
    inset 0 0 0 1px rgba(255,255,255,0.42);
  opacity: 0;
  z-index: 14;
  direction: rtl;
  padding: 28px 34px;
}

.sac-panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 22px;
}

.sac-kicker {
  display: inline-flex;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(125,157,156,0.34);
  background: rgba(125,157,156,0.11);
  color: #587877;
  font-size: 12px;
  font-weight: 900;
}

.sac-title {
  margin-top: 10px;
  color: #463F3A;
  font-size: 34px;
  font-weight: 1000;
  line-height: 1.15;
}

.sac-title span {
  color: #7D9D9C;
}

.sac-summary {
  color: #6B625B;
  font-size: 15px;
  font-weight: 750;
  line-height: 1.75;
  max-width: 440px;
}

.sac-flow {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}

.sac-unit {
  min-height: 104px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.74);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,0.36);
  padding: 16px 14px;
  text-align: center;
  opacity: 0;
  transform: translateY(14px);
}

.sac-unit-name {
  color: #463F3A;
  font-size: 18px;
  font-weight: 1000;
}

.sac-unit-note {
  margin-top: 8px;
  color: #6B625B;
  font-size: 12.5px;
  font-weight: 720;
  line-height: 1.55;
}

.sac-unit.key {
  border-color: rgba(125,157,156,0.42);
  background: rgba(125,157,156,0.11);
}

.sac-work {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 14px;
}

.sac-box {
  border-radius: 25px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.70);
  padding: 16px 18px;
  opacity: 0;
  transform: translateY(14px);
}

.sac-box-title {
  color: #463F3A;
  font-size: 17px;
  font-weight: 1000;
  margin-bottom: 9px;
}

.sac-box-text {
  color: #6B625B;
  font-size: 13.5px;
  font-weight: 730;
  line-height: 1.75;
}

.sac-box-text strong {
  color: #7D9D9C;
  font-weight: 1000;
}

/* LSTM add-on */

.lstm-panel {
  position: absolute;
  left: 110px;
  right: 110px;
  bottom: 26px;
  min-height: 78px;
  border-radius: 26px;
  border: 1px solid rgba(125,157,156,0.38);
  background:
    linear-gradient(90deg, rgba(125,157,156,0.14), rgba(250,246,240,0.82));
  box-shadow:
    0 18px 48px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.40);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  direction: rtl;
  padding: 0 24px;
  opacity: 0;
  transform: translateY(18px);
  z-index: 18;
}

.lstm-title {
  color: #463F3A;
  font-size: 22px;
  font-weight: 1000;
  white-space: nowrap;
}

.lstm-text {
  color: #6B625B;
  font-size: 14px;
  font-weight: 760;
  line-height: 1.7;
}

.lstm-text span {
  color: #7D9D9C;
  font-weight: 1000;
}

/* Final bottom */

.method-bottom {
  position: absolute;
  left: 70px;
  right: 70px;
  bottom: 30px;
  min-height: 76px;
  border-radius: 26px;
  border: 1px solid rgba(125,157,156,0.36);
  background:
    linear-gradient(90deg, rgba(125,157,156,0.13), rgba(201,162,126,0.10));
  box-shadow:
    0 18px 48px rgba(70,63,58,0.09),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  padding: 0 26px;
  direction: rtl;
  opacity: 0;
  transform: translateY(18px);
  z-index: 22;
}

.method-needs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px;
}

.method-needs-title {
  color: #463F3A;
  font-size: 16px;
  font-weight: 1000;
  margin-left: 4px;
}

.method-need {
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.78);
  background: rgba(250,246,240,0.82);
  color: #6B625B;
  font-size: 12.5px;
  font-weight: 850;
}

.method-next {
  color: #587877;
  font-size: 17px;
  font-weight: 1000;
  white-space: nowrap;
}

.method-next span {
  color: #463F3A;
}

.method-click-hint {
  position: absolute;
  left: 76px;
  bottom: 112px;
  color: rgba(70,63,58,0.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  z-index: 30;
}
</style>

<div class="slide-canvas method-canvas">

  <div class="method-header">
    <span class="method-eyebrow">۰۵ / انتخاب روش</span>
    <h2 class="method-title">چرا LSTM-SAC؟</h2>
    <p class="method-subtitle">از رد روش‌های پیشین تا انتخاب سیاست پیوسته و پایدار</p>
  </div>

  <div class="method-stage">

    <div class="method-core">
      <div>
        <div class="method-core-kicker">نیاز مسئله</div>
        <div class="method-core-main">
          ناوبری <span>پیوسته</span><br/>
          در محیط <span>پویا</span>
        </div>
        <div class="method-core-sub">سرعت خطی و زاویه‌ای</div>
      </div>
    </div>

    <div class="method-group-title left">روش‌های غیرتقویتی</div>
    <div class="method-group-title right">گزینه‌های یادگیری تقویتی</div>

    <div class="method-card card-classic">
      <div class="method-name">روش‌های کلاسیک</div>
      <div class="method-note">وابسته به مدل / قاعده</div>
      <div class="method-tag">ضعیف در محیط پویا</div>
    </div>

    <div class="method-card card-supervised">
      <div class="method-name">یادگیری نظارت‌شده</div>
      <div class="method-note">نیازمند داده برچسب‌خورده</div>
      <div class="method-tag">نه برای تصمیم تعاملی</div>
    </div>

    <div class="method-card card-imitation">
      <div class="method-name">یادگیری تقلیدی</div>
      <div class="method-note">وابسته به داده خبره</div>
      <div class="method-tag">تعمیم محدود</div>
    </div>

    <div class="method-card card-dqn">
      <div class="method-name">DQN</div>
      <div class="method-note">فرمان گسسته</div>
      <div class="method-tag">نامناسب برای کنترل پیوسته</div>
    </div>

    <div class="method-card card-ppo">
      <div class="method-name">PPO</div>
      <div class="method-note">پایدار اما نمونه‌بر</div>
      <div class="method-tag">کندتر در آموزش طولانی</div>
    </div>

    <div class="method-card card-ddpg">
      <div class="method-name">DDPG / TD3</div>
      <div class="method-note">پیوسته اما حساس‌تر</div>
      <div class="method-tag">نویز و تنظیمات</div>
    </div>

    <div class="sac-panel">
      <div class="sac-panel-head">
        <div>
          <div class="sac-kicker">انتخاب اصلی</div>
          <div class="sac-title">
            <span>SAC</span>: سیاست پیوسته با اکتشاف پایدار
          </div>
        </div>

        <div class="sac-summary">
          SAC بین بیشینه‌کردن پاداش و حفظ اکتشاف تعادل ایجاد می‌کند؛
          برای فرمان‌های پیوسته اسکوتر مناسب‌تر از روش‌های گسسته و حساس است.
        </div>
      </div>

      <div class="sac-flow">
        <div class="sac-unit key">
          <div class="sac-unit-name">Actor</div>
          <div class="sac-unit-note">تولید فرمان پیوسته</div>
        </div>

        <div class="sac-unit">
          <div class="sac-unit-name">Critic ×2</div>
          <div class="sac-unit-note">ارزیابی کیفیت فرمان</div>
        </div>

        <div class="sac-unit key">
          <div class="sac-unit-name">Entropy</div>
          <div class="sac-unit-note">اکتشاف کنترل‌شده</div>
        </div>

        <div class="sac-unit">
          <div class="sac-unit-name">Replay Buffer</div>
          <div class="sac-unit-note">استفاده بهتر از تجربه‌ها</div>
        </div>

        <div class="sac-unit">
          <div class="sac-unit-name">Target Net</div>
          <div class="sac-unit-note">کاهش نوسان آموزش</div>
        </div>
      </div>

      <div class="sac-work">
        <div class="sac-box">
          <div class="sac-box-title">چگونه کار می‌کند؟</div>
          <div class="sac-box-text">
            Actor فرمان <strong>v و ω</strong> را تولید می‌کند؛
            Criticها کیفیت آن را می‌سنجند؛
            Entropy مانع گیرکردن سیاست در رفتارهای تکراری می‌شود.
          </div>
        </div>

        <div class="sac-box">
          <div class="sac-box-title">مزیت برای این پژوهش</div>
          <div class="sac-box-text">
            فرمان پیوسته، اکتشاف بهتر، پایداری بیشتر،
            و سازگاری بالاتر با ناوبری عملی.
          </div>
        </div>
      </div>
    </div>

    <div class="lstm-panel">
      <div class="lstm-title">افزودن LSTM</div>
      <div class="lstm-text">
        برای جبران <span>مشاهده ناقص</span>، استفاده از تاریخچه حسگری،
        و واکنش بهتر به <span>موانع متحرک</span>.
      </div>
    </div>

  </div>

  <div class="method-bottom">
    <div class="method-needs">
      <span class="method-needs-title">جمع‌بندی انتخاب:</span>
      <span class="method-need">فرمان پیوسته</span>
      <span class="method-need">اکتشاف پایدار</span>
      <span class="method-need">حافظه زمانی</span>
      <span class="method-need">موانع متحرک</span>
      <span class="method-need">اجرای واقعی</span>
    </div>

    <div class="method-next">
      نتیجه: <span>LSTM-SAC</span>
    </div>
  </div>

  <div class="method-click-hint">click to reveal</div>

</div>
`;

export function animate(slide) {
  if (!slide) return;

  const q = selector => slide.querySelector(selector);
  const qa = selector => [...slide.querySelectorAll(selector)];

  slide.dataset.step = '0';

  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(q('.method-header'), {
    opacity: 0,
    y: -18
  });

  gsap.set(q('.method-core'), {
    opacity: 0,
    scale: 0.82,
    xPercent: -50,
    yPercent: -50
  });

  gsap.set(qa('.method-group-title'), {
    opacity: 0,
    y: 8
  });

  gsap.set(qa('.method-card'), {
    opacity: 0,
    y: 22,
    scale: 0.94
  });

  gsap.set(q('.sac-panel'), {
    opacity: 0,
    y: 18,
    scale: 0.985
  });

  gsap.set(qa('.sac-unit'), {
    opacity: 0,
    y: 14
  });

  gsap.set(qa('.sac-box'), {
    opacity: 0,
    y: 14
  });

  gsap.set(q('.lstm-panel'), {
    opacity: 0,
    y: 18
  });

  gsap.set(q('.method-bottom'), {
    opacity: 0,
    y: 18
  });

  gsap.set(q('.method-click-hint'), {
    opacity: 0
  });

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  tl.to(q('.method-header'), {
    opacity: 1,
    y: 0,
    duration: 0.55
  }, 0.08);

  tl.to(q('.method-core'), {
    opacity: 1,
    scale: 1,
    duration: 0.72,
    ease: 'back.out(1.85)'
  }, 0.42);

  tl.to(q('.method-click-hint'), {
    opacity: 1,
    duration: 0.30
  }, 0.98);
}

export function onClick(slide) {
  if (!slide) return false;

  const q = selector => slide.querySelector(selector);
  const step = Number(slide.dataset.step || '0');

  if (step === 0) {
    gsap.to(q('.method-group-title.left'), {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: 'power3.out'
    });

    gsap.to([
      q('.card-classic'),
      q('.card-supervised'),
      q('.card-imitation')
    ], {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.48,
      stagger: 0.11,
      delay: 0.10,
      ease: 'back.out(1.45)'
    });

    slide.dataset.step = '1';
    return true;
  }

  if (step === 1) {
    gsap.to(q('.method-group-title.right'), {
      opacity: 1,
      y: 0,
      duration: 0.35,
      ease: 'power3.out'
    });

    gsap.to([
      q('.card-dqn'),
      q('.card-ppo'),
      q('.card-ddpg')
    ], {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.48,
      stagger: 0.11,
      delay: 0.10,
      ease: 'back.out(1.45)'
    });

    slide.dataset.step = '2';
    return true;
  }

  if (step === 2) {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' }
    });

    tl.to([
      q('.method-core'),
      q('.method-group-title.left'),
      q('.method-group-title.right'),
      q('.card-classic'),
      q('.card-supervised'),
      q('.card-imitation'),
      q('.card-dqn'),
      q('.card-ppo'),
      q('.card-ddpg')
    ], {
      opacity: 0,
      y: -12,
      scale: 0.985,
      duration: 0.32,
      stagger: 0.025
    }, 0);

    tl.to(q('.sac-panel'), {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.52
    }, 0.22);

    tl.to(slide.querySelectorAll('.sac-unit'), {
      opacity: 1,
      y: 0,
      duration: 0.38,
      stagger: 0.08
    }, 0.40);

    tl.to(slide.querySelectorAll('.sac-box'), {
      opacity: 1,
      y: 0,
      duration: 0.38,
      stagger: 0.10
    }, 0.72);

    slide.dataset.step = '3';
    return true;
  }

  if (step === 3) {
    gsap.to(q('.lstm-panel'), {
      opacity: 1,
      y: 0,
      duration: 0.50,
      ease: 'power3.out'
    });

    slide.dataset.step = '4';
    return true;
  }

  if (step === 4) {
    gsap.to(q('.method-bottom'), {
      opacity: 1,
      y: 0,
      duration: 0.52,
      ease: 'power3.out'
    });

    gsap.to(q('.method-click-hint'), {
      opacity: 0,
      duration: 0.25
    });

    slide.dataset.step = '5';
    return true;
  }

  return false;
}