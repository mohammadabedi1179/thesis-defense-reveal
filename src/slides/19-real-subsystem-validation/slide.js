export const html = /* html */`
<style>
.s18-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 48% 42%, rgba(125,157,156,.16), transparent 32%),
    radial-gradient(circle at 17% 85%, rgba(201,162,126,.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s18-slide * { box-sizing: border-box; }

.s18-grid {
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

.s18-num {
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

.s18-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  height: 88px;
  z-index: 50;
}

.s18-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s18-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s18-main {
  position: absolute;
  top: 132px;
  right: 58px;
  left: 58px;
  bottom: 76px;
  z-index: 30;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 286px;
  gap: 14px;
}

.s18-stage {
  position: relative;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.9);
  background: rgba(255,253,249,.76);
  box-shadow: 0 28px 70px rgba(70,63,58,.13);
  overflow: hidden;
}

.s18-stage::before {
  content: "";
  position: absolute;
  inset: 12px;
  border-radius: 24px;
  border: 1px dashed rgba(216,202,189,.70);
  pointer-events: none;
  z-index: 2;
}

.s18-chart {
  position: absolute;
  inset: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(.985);
  transition: opacity .32s ease, transform .32s ease;
  pointer-events: none;
}

.s18-chart.active {
  opacity: 1;
  transform: scale(1);
}

.s18-chart img {
  display: block;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 18px;
}

.s18-side {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.s18-tab {
  position: relative;
  flex: 1;
  min-height: 88px;
  border-radius: 23px;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(255,253,249,.78);
  box-shadow: 0 14px 30px rgba(70,63,58,.08);
  padding: 13px 13px 11px;
  cursor: pointer;
  overflow: hidden;
  transition: .24s ease;
  user-select: none;
}

.s18-tab:hover,
.s18-tab.active {
  transform: translateX(-6px);
  border-color: rgba(125,157,156,.92);
  background: rgba(255,253,249,.96);
  box-shadow: 0 22px 44px rgba(70,63,58,.14);
}

.s18-tab::after {
  content: "";
  position: absolute;
  left: -34px;
  bottom: -34px;
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .12;
}

.s18-tab.warn::after { background: #C9A27E; }
.s18-tab.motor::after { background: #B9791E; }
.s18-tab.safety::after { background: #B83820; }

.s18-tab-no {
  width: 33px;
  height: 33px;
  border-radius: 13px;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.9);
  color: #7D9D9C;
  font-size: 14px;
  font-weight: 950;
}

.s18-tab h3 {
  margin: 9px 0 0;
  color: #463F3A;
  font-size: 15.2px;
  line-height: 1.35;
  font-weight: 950;
}

.s18-mini {
  margin-top: 6px;
  direction: ltr;
  text-align: left;
  color: #8C7B6E;
  font-size: 9.5px;
  font-weight: 850;
}

.s18-footer {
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

.s18-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}

.s18-main .s18-chart {
  opacity: 0 !important;
  z-index: 1;
}

.s18-main:not(:has(.s18-tab:hover)) .s18-chart[data-chart="0"],
.s18-main:has(.s18-tab[data-chart="0"]:hover) .s18-chart[data-chart="0"],
.s18-main:has(.s18-tab[data-chart="1"]:hover) .s18-chart[data-chart="1"],
.s18-main:has(.s18-tab[data-chart="2"]:hover) .s18-chart[data-chart="2"],
.s18-main:has(.s18-tab[data-chart="3"]:hover) .s18-chart[data-chart="3"],
.s18-main:has(.s18-tab[data-chart="4"]:hover) .s18-chart[data-chart="4"] {
  opacity: 1 !important;
  transform: scale(1) !important;
  z-index: 5;
}

.s18-main:has(.s18-tab:hover) .s18-tab {
  opacity: 1 !important;
}

</style>

<div class="slide-canvas s18-slide" dir="rtl">
  <div class="s18-grid"></div>

  <header class="s18-header" id="s18-header">
    <div>
      <span class="s18-kicker">۱۹ / اعتبارسنجی عملی زیرسامانه‌ها</span>
      <h2>ارزیابی ادراک، جهت‌یابی و پاسخ حرکتی سامانه واقعی</h2>
    </div>
  </header>

  <main class="s18-main" id="s18-main">
    <section class="s18-stage">
      <div class="s18-chart active" data-chart="0">
        <img src="${import.meta.env.BASE_URL}images/depth_accuracy_thesis_style.png">
      </div>
      <div class="s18-chart" data-chart="1">
        <img src="${import.meta.env.BASE_URL}images/sim_goal_error_vs_true_depth.png">
      </div>
      <div class="s18-chart" data-chart="2">
        <img src="${import.meta.env.BASE_URL}images/sim_goal_bearing_analysis.png">
      </div>
      <div class="s18-chart" data-chart="3">
        <img src="${import.meta.env.BASE_URL}images/desk_quat_test_yaw_comparison.png">
      </div>
      <div class="s18-chart" data-chart="4">
        <img src="${import.meta.env.BASE_URL}images/motor_response_summary_slide.png">
      </div>
    </section>

    <aside class="s18-side">
      <div class="s18-tab active" data-chart="0">
        <div class="s18-tab-no">۱</div>
        <h3>دقت عمق استریو</h3>
        <div class="s18-mini">Stereo depth accuracy</div>
      </div>

      <div class="s18-tab warn" data-chart="1">
        <div class="s18-tab-no">۲</div>
        <h3>خطای عمق در حرکت</h3>
        <div class="s18-mini">Depth error vs true depth</div>
      </div>

      <div class="s18-tab" data-chart="2">
        <div class="s18-tab-no">۳</div>
        <h3>زاویه هدف</h3>
        <div class="s18-mini">Bearing estimation</div>
      </div>

      <div class="s18-tab safety" data-chart="3">
        <div class="s18-tab-no">۴</div>
        <h3>جهت‌یابی IMU</h3>
        <div class="s18-mini">Yaw / heading comparison</div>
      </div>

      <div class="s18-tab motor" data-chart="4">
        <div class="s18-tab-no">۵</div>
        <h3>پاسخ موتور</h3>
        <div class="s18-mini">RPM tracking summary</div>
      </div>
    </aside>
  </main>

  <footer class="s18-footer" id="s18-footer">
    <span>عمق استریو</span><i></i>
    <span>خطای عمق</span><i></i>
    <span>زاویه هدف</span><i></i>
    <span>IMU</span><i></i>
    <span>موتورها</span>
  </footer>
</div>
`;

function s18Activate(root, index) {
  const key = String(index);

  root.querySelectorAll('.s18-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.chart === key);
  });

  root.querySelectorAll('.s18-chart').forEach(chart => {
    chart.classList.toggle('active', chart.dataset.chart === key);
  });
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s18-slide') || slide;

  const tabs = root.querySelectorAll('.s18-tab');

  s18Activate(root, 0);

  tabs.forEach(tab => {
    if (tab.dataset.hoverBound === '1') return;
    tab.dataset.hoverBound = '1';

    tab.addEventListener('mouseenter', () => {
      s18Activate(root, tab.dataset.chart);
    });

    tab.addEventListener('pointerenter', () => {
      s18Activate(root, tab.dataset.chart);
    });
  });

  const header = root.querySelector('#s18-header');
  const main = root.querySelector('#s18-main');
  const footer = root.querySelector('#s18-footer');

  if (!gsap) return;

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(header, { opacity: 0, y: -14 });
  gsap.set(main, { opacity: 0, y: 18, scale: .99 });
  gsap.set(tabs, { opacity: 0, x: -18, scale: .98 });
  gsap.set(footer, { opacity: 0, y: 10 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(header, { opacity: 1, y: 0, duration: .48 }, .05);
  tl.to(main, { opacity: 1, y: 0, scale: 1, duration: .55 }, .18);
  tl.to(tabs, { opacity: 1, x: 0, scale: 1, duration: .36, stagger: .06 }, .34);
  tl.to(footer, { opacity: 1, y: 0, duration: .35 }, .66);
}

export function onClick() {
  return false;
}