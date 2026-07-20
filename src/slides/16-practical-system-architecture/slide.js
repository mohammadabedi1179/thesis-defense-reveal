export const html = /* html */`
<style>
.s15-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 48% 46%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s15-slide * { box-sizing: border-box; }

.s15-bg-grid {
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

.s15-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(18px);
}

.s15-glow-a {
  width: 360px;
  height: 360px;
  right: 13%;
  top: 18%;
  background: rgba(125,157,156,.14);
}

.s15-glow-b {
  width: 290px;
  height: 290px;
  left: 10%;
  bottom: 7%;
  background: rgba(201,162,126,.14);
}

.s15-num {
  position: absolute;
  top: 30px;
  left: 48px;
  z-index: 50;
  font-size: 11px;
  letter-spacing: .22em;
  color: #C9A27E;
  opacity: .62;
  font-weight: 900;
}

.s15-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  z-index: 40;
}

.s15-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s15-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.035em;
}

.s15-header p {
  margin: 8px 0 0;
  max-width: 900px;
  color: #6B625B;
  font-size: 14.5px;
  line-height: 1.75;
  font-weight: 650;
}

.s15-main {
  position: absolute;
  top: 176px;
  right: 54px;
  left: 54px;
  bottom: 84px;
  z-index: 25;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 312px;
  gap: 18px;
}

.s15-frame-card {
  position: relative;
  min-width: 0;
  border-radius: 32px;
  overflow: hidden;
  border: 1px solid rgba(216,202,189,.90);
  background: rgba(250,246,240,.94);
  box-shadow:
    0 30px 78px rgba(70,63,58,.16),
    inset 0 0 0 1px rgba(255,255,255,.42);
}

.s15-diagram-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
  opacity: 1;
}

.s15-frame-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.80);
  background: rgba(255,253,249,.86);
  backdrop-filter: blur(6px);
  color: #6B625B;
  font-size: 11.5px;
  font-weight: 900;
  box-shadow: 0 10px 22px rgba(70,63,58,.10);
}

.s15-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7D9D9C;
  box-shadow: 0 0 0 0 rgba(125,157,156,.6);
  animation: s15LivePulse 1.8s ease-out infinite;
}

@keyframes s15LivePulse {
  0%   { box-shadow: 0 0 0 0 rgba(125,157,156,.55); }
  70%  { box-shadow: 0 0 0 7px rgba(125,157,156,0); }
  100% { box-shadow: 0 0 0 0 rgba(125,157,156,0); }
}

.s15-cards {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.s15-connector {
  position: absolute;
  top: 37px;
  bottom: 37px;
  right: 38px;
  width: 2px;
  background-image: repeating-linear-gradient(to bottom, rgba(125,157,156,.65) 0 7px, transparent 7px 14px);
  background-size: 2px 28px;
  animation: s15ConnectorFlow 1.1s linear infinite;
  z-index: 0;
}

@keyframes s15ConnectorFlow {
  to { background-position: 0 -14px; }
}

.s15-card {
  position: relative;
  z-index: 1;
  min-height: 128px;
  padding: 62px 18px 16px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,.86);
  background: rgba(255,253,249,.78);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
  overflow: hidden;
  cursor: pointer;
  animation: s15CardPulse 4s ease-in-out infinite;
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}

.s15-card:hover {
  animation-play-state: paused;
  transform: translateY(-3px);
  box-shadow: 0 22px 44px rgba(70,63,58,.13);
  border-color: rgba(125,157,156,.55);
}

.s15-card:nth-child(2) { animation-delay: 1.33s; }
.s15-card:nth-child(3) { animation-delay: 2.66s; }

@keyframes s15CardPulse {
  0%, 8%, 100% {
    box-shadow: 0 16px 34px rgba(70,63,58,.08);
    border-color: rgba(216,202,189,.86);
  }
  3% {
    box-shadow: 0 16px 34px rgba(70,63,58,.08), 0 0 0 3px rgba(125,157,156,.30);
    border-color: rgba(125,157,156,.6);
  }
}

.s15-card::after {
  content: "";
  position: absolute;
  left: -34px;
  bottom: -34px;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .12;
}

.s15-card-icon {
  position: absolute;
  top: 17px;
  right: 18px;
  width: 40px;
  height: 40px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.88);
  color: #7D9D9C;
}

.s15-card-icon svg { width: 20px; height: 20px; }

.s15-card h3 {
  margin: 0;
  color: #463F3A;
  font-size: 18px;
  line-height: 1.35;
  font-weight: 950;
}

.s15-card p {
  margin: 8px 0 0;
  color: #6B625B;
  font-size: 12.8px;
  line-height: 1.85;
  font-weight: 650;
}

.s15-footer {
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
  overflow: hidden;
}

.s15-footer-track {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.s15-footer-pulse {
  fill: #B3875E;
  filter: drop-shadow(0 0 3px rgba(201,162,126,.7));
  offset-path: path('M1454 19 L30 19');
  offset-distance: 0%;
  opacity: 0;
  animation: s15FooterPulseTravel 4.4s linear infinite;
}

@keyframes s15FooterPulseTravel {
  0%   { offset-distance: 0%;   opacity: 0; }
  6%   { opacity: 1; }
  94%  { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}

.s15-footer-item {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.s15-footer-icon {
  width: 14px;
  height: 14px;
  color: #7D9D9C;
  flex-shrink: 0;
}

.s15-footer-icon svg { width: 100%; height: 100%; }

.s15-footer i {
  position: relative;
  z-index: 1;
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s15-slide" dir="rtl">
  <div class="s15-bg-grid"></div>
  <div class="s15-glow s15-glow-a"></div>
  <div class="s15-glow s15-glow-b"></div>

  <div class="s15-num">۱۵</div>

  <header class="s15-header" id="s15-header">
    <div>
      <span class="s15-kicker">پیاده‌سازی عملی سامانه</span>
      <h2>معماری عملی سامانه و جریان اجرای واقعی</h2>
      <p>
        سیاست آموزش‌دیده در شبیه‌سازی، در سامانه واقعی به زنجیره حسگری،
        پردازش، تصمیم‌گیری و کنترل پایین‌دست متصل شد.
      </p>
    </div>
  </header>

  <main class="s15-main" id="s15-main">
    <section class="s15-frame-card">
      <iframe
        id="s15-diagram-frame"
        class="s15-diagram-frame"
        src="/html/sensor-control-system-diagram.html"
        title="معماری سیستم حسگری و کنترلی اسکوتر خودران"
      ></iframe>
      <div class="s15-frame-badge">
        <span class="s15-live-dot"></span>
        نمودار سامانهٔ واقعی
      </div>
    </section>

    <aside class="s15-cards">
      <div class="s15-connector"></div>

      <div class="s15-card">
        <div class="s15-card-icon"><svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="9" y="4" width="6" height="3" rx="1" fill="currentColor"/></svg></div>
        <h3>حسگری واقعی</h3>
        <p>دریافت داده از دوربین استریو، IMU، انکودرهای چرخ و حسگرهای فراصوت</p>
      </div>

      <div class="s15-card">
        <div class="s15-card-icon"><svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/><line x1="12" y1="2" x2="12" y2="7" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12" y2="22" stroke="currentColor" stroke-width="2"/><line x1="2" y1="12" x2="7" y2="12" stroke="currentColor" stroke-width="2"/><line x1="17" y1="12" x2="22" y2="12" stroke="currentColor" stroke-width="2"/></svg></div>
        <h3>پردازش و تصمیم‌گیری</h3>
        <p>تجمیع داده‌ها، تشکیل مشاهده، اجرای سیاست یادگیری و تولید فرمان حرکت</p>
      </div>

      <div class="s15-card">
        <div class="s15-card-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M22 12h-3M5 12H2M19.07 4.93l-2.12 2.12M7.05 16.95l-2.12 2.12M19.07 19.07l-2.12-2.12M7.05 7.05L4.93 4.93" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div>
        <h3>کنترل پایین‌دست</h3>
        <p>ارسال فرمان به آردوینو، تولید سیگنال کنترلی و اعمال فرمان به موتورها</p>
      </div>
    </aside>
  </main>

  <footer class="s15-footer" id="s15-footer">
    <svg class="s15-footer-track" viewBox="0 0 1484 38" xmlns="http://www.w3.org/2000/svg">
      <circle class="s15-footer-pulse" r="4"/>
    </svg>

    <span class="s15-footer-item">
      <span class="s15-footer-icon"><svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="9" y="4" width="6" height="3" rx="1" fill="currentColor"/></svg></span>
      دوربین و حسگرها
    </span>
    <i></i>
    <span class="s15-footer-item">
      <span class="s15-footer-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="currentColor"/></svg></span>
      تشکیل مشاهده
    </span>
    <i></i>
    <span class="s15-footer-item">
      <span class="s15-footer-icon"><svg viewBox="0 0 24 24"><circle cx="5" cy="7" r="2" fill="currentColor"/><circle cx="5" cy="17" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/><line x1="7" y1="7" x2="10" y2="11" stroke="currentColor" stroke-width="1.6"/><line x1="7" y1="17" x2="10" y2="13" stroke="currentColor" stroke-width="1.6"/><line x1="14" y1="12" x2="17" y2="12" stroke="currentColor" stroke-width="1.6"/></svg></span>
      عامل یادگیری
    </span>
    <i></i>
    <span class="s15-footer-item">
      <span class="s15-footer-icon"><svg viewBox="0 0 24 24"><path d="M4 12h14M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      فرمان حرکتی
    </span>
    <i></i>
    <span class="s15-footer-item">
      <span class="s15-footer-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><line x1="12" y1="4" x2="12" y2="7" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12" y2="20" stroke="currentColor" stroke-width="2"/><line x1="4" y1="12" x2="7" y2="12" stroke="currentColor" stroke-width="2"/><line x1="17" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="2"/></svg></span>
      موتورهای چرخ
    </span>
  </footer>
</div>
`;

function getFrameDocument(frame) {
  try {
    return frame.contentDocument || frame.contentWindow?.document || null;
  } catch {
    return null;
  }
}

function injectDiagramCss(frame) {
  const doc = getFrameDocument(frame);
  if (!doc || !doc.head) return;

  let style = doc.getElementById('s15-embedded-diagram-style');

  if (!style) {
    style = doc.createElement('style');
    style.id = 's15-embedded-diagram-style';
    doc.head.appendChild(style);
  }

  style.textContent = `
    html,
    body {
      width: 100%;
      min-height: 100%;
      overflow: hidden !important;
      background: transparent !important;
    }

    body {
      padding: 0 10px 8px !important;
    }

    .wrap {
      max-width: none !important;
      width: 100% !important;
      padding: 0 !important;
    }

    .page-head,
    .page-title,
    .page-sub,
    .page-eyebrow {
      display: none !important;
    }

    .stage-outer {
      margin-top: 0 !important;
    }

    .stage {
      transform-origin: top right !important;
    }

    .legend-wrap {
      margin-top: 6px !important;
    }

    .legend {
      padding: 8px 16px !important;
      gap: 20px !important;
      border-radius: 13px !important;
      box-shadow: none !important;
    }

    .legend-text {
      font-size: 10.8px !important;
    }

    .legend-line {
      width: 32px !important;
    }
  `;
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s15-slide') || slide;

  const header = root.querySelector('#s15-header');
  const main = root.querySelector('#s15-main');
  const footer = root.querySelector('#s15-footer');
  const frame = root.querySelector('#s15-diagram-frame');
  const cards = [...root.querySelectorAll('.s15-card')];
  const connector = root.querySelector('.s15-connector');

  const CARD_GROUPS = [
    ['camera', 'imu', 'encoders', 'ultrasonic'],
    ['raspi', 'laptop'],
    ['arduino', 'motorDrivers', 'wheelMotors'],
  ];

  // حذف لایه قبلی در صورت اجرای مجدد انیمیشن
  root.querySelector('.s15-progress-click-layer')?.remove();

  // وضعیت اسلاید از ابتدا تنظیم می‌شود
  const state = {
    step: 0,
    cards,
    connector,
    frame,
  };

  root.__s15State = state;

  if (frame) {
    frame.onload = () => {
      setTimeout(() => injectDiagramCss(frame), 100);
    };

    setTimeout(() => injectDiagramCss(frame), 700);
  }

  function callDiagram(type, ids = []) {
    if (!frame?.contentWindow) return;

    try {
      frame.contentWindow.postMessage(
        {
          type,
          ids,
        },
        '*'
      );
    } catch {
      // iframe هنوز آماده نیست
    }
  }

  // عملکرد hover بعد از ظاهر شدن بلوک‌ها
  cards.forEach((card, index) => {
    const group = CARD_GROUPS[index];

    card.onmouseenter = () => {
      if (group) {
        callDiagram('diagram-activate-group', group);
      }
    };

    card.onmouseleave = () => {
      callDiagram('diagram-clear');
    };
  });

  function revealNextCard() {
    if (state.step >= cards.length) {
      return false;
    }

    const currentIndex = state.step;
    const card = cards[currentIndex];
    const group = CARD_GROUPS[currentIndex];

    state.step += 1;

    // خط اتصال همراه بلوک اول ظاهر می‌شود
    if (currentIndex === 0 && connector) {
      if (gsap) {
        gsap.to(connector, {
          autoAlpha: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        connector.style.opacity = '1';
        connector.style.visibility = 'visible';
      }
    }

    // نمایش بلوک
    if (gsap) {
      gsap.to(card, {
        autoAlpha: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
        onStart: () => {
          card.style.pointerEvents = 'auto';
        },
      });
    } else {
      card.style.opacity = '1';
      card.style.visibility = 'visible';
      card.style.transform = 'translateX(0)';
      card.style.pointerEvents = 'auto';
    }

    // برجسته‌سازی بخش متناظر در نمودار
    if (group) {
      callDiagram('diagram-activate-group', group);

      setTimeout(() => {
        callDiagram('diagram-clear');
      }, 700);
    }

    return true;
  }

  root.__s15RevealNextCard = revealNextCard;

  /*
   * لایه شفاف کلیک
   *
   * دلیل استفاده از این لایه این است که کلیک داخل iframe
   * به صفحه والد منتقل نمی‌شود.
   */
  const clickLayer = document.createElement('div');

  clickLayer.className = 's15-progress-click-layer';

  Object.assign(clickLayer.style, {
    position: 'absolute',
    inset: '0',
    zIndex: '1000',
    background: 'transparent',
    cursor: 'pointer',
    pointerEvents: 'auto',
    touchAction: 'manipulation',
  });

  clickLayer.setAttribute(
    'aria-label',
    'نمایش مرحله بعدی اسلاید'
  );

  clickLayer.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (event.stopImmediatePropagation) {
      event.stopImmediatePropagation();
    }

    revealNextCard();

    /*
     * بعد از نمایش بلوک سوم، لایه کلیک حذف می‌شود.
     * بنابراین کلیک بعدی به سیستم اصلی ارائه می‌رسد
     * و اسلاید عوض می‌شود.
     */
    if (state.step >= cards.length) {
      clickLayer.style.pointerEvents = 'none';

      setTimeout(() => {
        clickLayer.remove();
      }, 80);
    }
  });

  root.appendChild(clickLayer);

  /*
   * حالت بدون GSAP
   */
  if (!gsap) {
    cards.forEach((card) => {
      card.style.opacity = '0';
      card.style.visibility = 'hidden';
      card.style.transform = 'translateX(-24px)';
      card.style.pointerEvents = 'none';
    });

    if (connector) {
      connector.style.opacity = '0';
      connector.style.visibility = 'hidden';
    }

    return;
  }

  gsap.killTweensOf(root.querySelectorAll('*'));

  // عنوان و بخش اصلی در شروع انیمیشن
  gsap.set(header, {
    autoAlpha: 0,
    y: -14,
  });

  gsap.set(main, {
    autoAlpha: 0,
    y: 18,
    scale: 0.99,
  });

  gsap.set(footer, {
    autoAlpha: 0,
    y: 10,
  });

  // هر سه بلوک سمت چپ ابتدا مخفی هستند
  gsap.set(cards, {
    autoAlpha: 0,
    x: -24,
    pointerEvents: 'none',
  });

  // خط اتصال نیز ابتدا مخفی است
  if (connector) {
    gsap.set(connector, {
      autoAlpha: 0,
    });
  }

  const timeline = gsap.timeline({
    defaults: {
      ease: 'power3.out',
    },
  });

  timeline.to(
    header,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.48,
    },
    0.05
  );

  timeline.to(
    main,
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.55,
    },
    0.18
  );

  timeline.to(
    footer,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.35,
    },
    0.5
  );
}

/*
 * سه کلیک اول توسط لایه شفاف مدیریت می‌شوند.
 * پس از حذف لایه، false باعث می‌شود عملکرد عادی
 * تغییر اسلاید اجرا شود.
 */
export function onClick() {
  return false;
}