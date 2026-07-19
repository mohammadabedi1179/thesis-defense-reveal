let _activeMetric = null;

const METRICS = {
  reward: {
    eyebrow: 'Reward',
    title: 'یادگیری هدفمند',
    result: 'پاداش بهتر شد و رفتار حرکت به سمت هدف شکل گرفت.',
    teacher: '/html/17_reward_quantile_band_interactive_teacher.html',
    student: '/html/17_reward_quantile_band_interactive_student.html'
  },
  stagewise: {
    eyebrow: 'Curriculum',
    title: 'پایداری مرحله‌ای',
    result: 'افزایش تدریجی دشواری باعث فروپاشی آموزش نشد.',
    teacher: '/html/18_stagewise_distribution_summary_interactive_teacher.html',
    student: '/html/18_stagewise_distribution_summary_interactive_student.html'
  },
  losses: {
    eyebrow: 'Loss',
    title: 'پایداری به‌روزرسانی',
    result: 'روند زیان کنشگر و منتقد، آموزش را قابل ردیابی کرد.',
    teacher: '/html/05_losses_interactive_teacher.html',
    student: '/html/05_losses_interactive_student.html'
  },
  shield: {
    eyebrow: 'Shield',
    title: 'ردیابی شدت خطر',
    result: 'سطوح سپر، مواجهه عامل با نواحی خطر را نشان دادند.',
    teacher: '/html/28_shield_severity_evolution_interactive_teacher.html',
    student: '/html/28_shield_severity_evolution_interactive_student.html'
  }
};

export const html = /* html */`
<div class="slide-canvas s13-slide" dir="rtl" data-view="main">
  <div class="s13-grid"></div>
  <div class="s13-glow glow-a"></div>
  <div class="s13-glow glow-b"></div>

  <div class="s13-num">۱۳</div>

  <div class="s13-header" id="s13-header">
    <span class="s13-tag">نتایج آموزش در شبیه‌سازی</span>
    <h2>چهار شاهد اصلی از روند آموزش</h2>
    <p>
      اسلاید اصلی فقط پیام تحلیلی هر نمودار را نشان می‌دهد؛
      نمودار کامل معلم یا دانشجو با کلیک باز می‌شود.
    </p>
  </div>

  <div class="metric-grid" id="metric-grid">
    <div class="metric-card" data-metric="reward">
      <div class="metric-eyebrow">Reward</div>
      <div class="metric-title">یادگیری هدفمند</div>
      <div class="metric-result">پاداش بهتر شد و رفتار حرکت به سمت هدف شکل گرفت.</div>
      <div class="metric-footer">پاداش تجمعی</div>
    </div>

    <div class="metric-card" data-metric="stagewise">
      <div class="metric-eyebrow">Curriculum</div>
      <div class="metric-title">پایداری مرحله‌ای</div>
      <div class="metric-result">افزایش تدریجی دشواری باعث فروپاشی آموزش نشد.</div>
      <div class="metric-footer">توزیع مرحله‌ای</div>
    </div>

    <div class="metric-card" data-metric="losses">
      <div class="metric-eyebrow">Loss</div>
      <div class="metric-title">پایداری به‌روزرسانی</div>
      <div class="metric-result">روند زیان کنشگر و منتقد، آموزش را قابل ردیابی کرد.</div>
      <div class="metric-footer">Actor / Critic</div>
    </div>

    <div class="metric-card" data-metric="shield">
      <div class="metric-eyebrow">Shield</div>
      <div class="metric-title">ردیابی شدت خطر</div>
      <div class="metric-result">سطوح سپر، مواجهه عامل با نواحی خطر را نشان دادند.</div>
      <div class="metric-footer">Shield Severity</div>
    </div>
  </div>

  <div class="s13-summary" id="s13-summary">
    <span>یادگیری شکل گرفت</span>
    <i></i>
    <span>Curriculum پایدار ماند</span>
    <i></i>
    <span>آموزش قابل ردیابی بود</span>
    <i></i>
    <span>ریسک با سپر پایش شد</span>
  </div>

  <div class="choice-panel" id="choice-panel">
    <button class="choice-back" id="choice-back">بازگشت</button>

    <div class="choice-head">
      <span id="choice-eyebrow">Reward</span>
      <strong id="choice-title">یادگیری هدفمند</strong>
      <p id="choice-result">نتیجه نمودار</p>
    </div>

    <div class="choice-cards">
      <div class="agent-card teacher" data-agent="teacher">
        <div class="agent-label">Teacher</div>
        <b>معلم</b>
        <small>مشاهده دقیق / هندسه تمیز</small>
        <em>نمایش نمودار معلم</em>
      </div>

      <div class="agent-card student" data-agent="student">
        <div class="agent-label">Student</div>
        <b>دانشجو</b>
        <small>مشاهده ادراکی / انتقال دشوارتر</small>
        <em>نمایش نمودار دانشجو</em>
      </div>
    </div>
  </div>

  <div class="chart-modal" id="chart-modal">
    <div class="modal-backdrop" id="modal-backdrop"></div>

    <div class="modal-shell" id="modal-shell">
      <div class="modal-topbar">
        <div>
          <span id="modal-agent">Teacher</span>
          <strong id="modal-title">Reward</strong>
        </div>
        <button id="modal-close">بازگشت به انتخاب معلم/دانشجو</button>
      </div>

      <iframe
        id="chart-frame"
        class="chart-frame"
        src="about:blank"
        title="Training chart"
        scrolling="no"
      ></iframe>

      <div class="frame-loading" id="frame-loading">
        <div class="loading-ring"></div>
        <span>در حال بارگذاری نمودار...</span>
      </div>
    </div>
  </div>
</div>

<style>
.s13-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.s13-grid {
  position: absolute;
  inset: 0;
  opacity: .48;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,.64) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,.64) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.s13-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(18px);
}

.glow-a {
  width: 360px;
  height: 360px;
  right: 13%;
  top: 18%;
  background: rgba(125,157,156,.14);
}

.glow-b {
  width: 290px;
  height: 290px;
  left: 10%;
  bottom: 7%;
  background: rgba(201,162,126,.14);
}

.s13-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent, #C9A27E);
  opacity: .55;
  font-weight: 700;
  z-index: 30;
}

.s13-header {
  position: absolute;
  top: 38px;
  right: 62px;
  left: 62px;
  z-index: 10;
  text-align: right;
  opacity: 0;
}

.s13-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.70);
  font-size: 12px;
  font-weight: 850;
}

.s13-header h2 {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 42px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.03em;
}

.s13-header p {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 17px;
  font-weight: 620;
  max-width: 900px;
}

.metric-grid {
  position: absolute;
  top: 218px;
  right: 70px;
  left: 70px;
  height: 420px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
  z-index: 10;
  opacity: 0;
}

.metric-card {
  position: relative;
  height: 100%;
  border-radius: 32px;
  border: 1px solid rgba(216,202,189,.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,.90), rgba(241,232,222,.68));
  box-shadow:
    0 22px 54px rgba(70,63,58,.10),
    inset 0 0 0 1px rgba(255,255,255,.36);
  padding: 24px 22px;
  overflow: hidden;
  cursor: pointer;
  transition:
    transform .25s ease,
    box-shadow .25s ease,
    border-color .25s ease,
    filter .25s ease;
}

.metric-card:hover {
  transform: translateY(-7px);
  border-color: rgba(125,157,156,.48);
  box-shadow:
    0 30px 72px rgba(70,63,58,.15),
    inset 0 0 0 1px rgba(255,255,255,.44);
}

.metric-card::before {
  content: "";
  position: absolute;
  left: -60px;
  top: -60px;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: rgba(125,157,156,.10);
}

.metric-eyebrow {
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: .08em;
  text-transform: uppercase;
  direction: ltr;
}

.metric-title {
  margin-top: 18px;
  color: #463F3A;
  font-size: 27px;
  font-weight: 950;
  line-height: 1.22;
}

.metric-result {
  margin-top: 22px;
  color: #6B625B;
  font-size: 16px;
  font-weight: 730;
  line-height: 1.75;
}

.metric-footer {
  position: absolute;
  right: 22px;
  bottom: 24px;
  color: rgba(107,98,91,.55);
  font-size: 12px;
  font-weight: 900;
}

.s13-summary {
  position: absolute;
  right: 70px;
  left: 70px;
  bottom: 84px;
  height: 64px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.70);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  z-index: 10;
  opacity: 0;
}

.s13-summary span {
  color: #463F3A;
  font-size: 14px;
  font-weight: 900;
}

.s13-summary i {
  width: 28px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.86);
}

/* Choice panel */
.choice-panel {
  position: absolute;
  right: 140px;
  left: 140px;
  top: 172px;
  height: 510px;
  z-index: 60;
  border-radius: 36px;
  border: 1px solid rgba(216,202,189,.90);
  background:
    linear-gradient(145deg, rgba(250,246,240,.96), rgba(241,232,222,.88));
  box-shadow:
    0 34px 90px rgba(70,63,58,.20),
    inset 0 0 0 1px rgba(255,255,255,.42);
  padding: 34px;
  display: none;
  opacity: 0;
  transform: translateY(24px) scale(.985);
}

.s13-slide[data-view="choice"] .choice-panel {
  display: block;
}

.s13-slide[data-view="choice"] .metric-grid,
.s13-slide[data-view="choice"] .s13-summary {
  filter: blur(4px);
  opacity: .22 !important;
  pointer-events: none;
}

.choice-back {
  position: absolute;
  left: 26px;
  top: 24px;
  border: 1px solid rgba(216,202,189,.84);
  background: rgba(250,246,240,.70);
  color: #6B625B;
  border-radius: 999px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
}

.choice-back:hover {
  background: rgba(232,221,210,.66);
}

.choice-head {
  text-align: center;
}

.choice-head span {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.70);
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
  direction: ltr;
}

.choice-head strong {
  display: block;
  margin-top: 18px;
  color: #463F3A;
  font-size: 40px;
  font-weight: 950;
}

.choice-head p {
  margin: 12px auto 0;
  max-width: 760px;
  color: #6B625B;
  font-size: 17px;
  font-weight: 720;
  line-height: 1.75;
}

.choice-cards {
  margin-top: 42px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}

.agent-card {
  position: relative;
  height: 220px;
  border-radius: 30px;
  padding: 28px;
  border: 1px solid rgba(216,202,189,.84);
  background:
    linear-gradient(145deg, rgba(250,246,240,.86), rgba(241,232,222,.68));
  box-shadow:
    0 22px 54px rgba(70,63,58,.10),
    inset 0 0 0 1px rgba(255,255,255,.34);
  cursor: pointer;
  overflow: hidden;
  transition:
    transform .25s ease,
    box-shadow .25s ease,
    border-color .25s ease;
}

.agent-card:hover {
  transform: translateY(-7px);
  box-shadow:
    0 30px 72px rgba(70,63,58,.15),
    inset 0 0 0 1px rgba(255,255,255,.44);
}

.agent-card.teacher {
  border-color: rgba(74,111,160,.22);
}

.agent-card.student {
  border-color: rgba(122,95,176,.24);
}

.agent-label {
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: .09em;
  text-transform: uppercase;
  direction: ltr;
}

.agent-card b {
  display: block;
  margin-top: 16px;
  color: #463F3A;
  font-size: 36px;
  font-weight: 950;
}

.agent-card small {
  display: block;
  margin-top: 10px;
  color: #6B625B;
  font-size: 15px;
  font-weight: 760;
}

.agent-card em {
  position: absolute;
  right: 28px;
  bottom: 24px;
  font-style: normal;
  color: rgba(107,98,91,.55);
  font-size: 12px;
  font-weight: 900;
}

/* Modal */
.chart-modal {
  position: absolute;
  inset: 0;
  z-index: 120;
  display: none;
  opacity: 0;
}

.s13-slide[data-view="modal"] .chart-modal {
  display: block;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(70,63,58,.34);
  backdrop-filter: blur(5px);
}

.modal-shell {
  position: absolute;
  left: 38px;
  right: 38px;
  top: 32px;
  bottom: 32px;
  border-radius: 34px;
  overflow: hidden;
  border: 1px solid rgba(216,202,189,.92);
  background:
    linear-gradient(145deg, rgba(250,246,240,.96), rgba(241,232,222,.84));
  box-shadow:
    0 34px 90px rgba(70,63,58,.27),
    inset 0 0 0 1px rgba(255,255,255,.42);
  transform: scale(.97);
}

.modal-topbar {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 58px;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  background: rgba(250,246,240,.90);
  border-bottom: 1px solid rgba(216,202,189,.86);
  backdrop-filter: blur(8px);
}

.modal-topbar span {
  display: inline-block;
  margin-left: 10px;
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
  direction: ltr;
}

.modal-topbar strong {
  color: #463F3A;
  font-size: 16px;
  font-weight: 950;
}

#modal-close {
  border: 1px solid rgba(216,202,189,.84);
  background: rgba(250,246,240,.70);
  color: #6B625B;
  border-radius: 999px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
}

#modal-close:hover {
  background: rgba(232,221,210,.66);
}

.chart-frame {
  position: absolute;
  left: 0;
  right: 0;
  top: 58px;
  bottom: 0;
  width: 100%;
  height: calc(100% - 58px);
  border: 0;
  background: transparent;
  opacity: 0;
}

.frame-loading {
  position: absolute;
  top: 58px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  display: none;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #6B625B;
  font-size: 14px;
  font-weight: 800;
  background: rgba(250,246,240,.72);
}

.loading-ring {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid rgba(216,202,189,.95);
  border-top-color: #7D9D9C;
  animation: spin .9s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
`;

function getRoot(slide) {
  return slide?.querySelector?.('.s13-slide') || document.querySelector('.s13-slide') || slide;
}

function getFrameDocument(frame) {
  try {
    return frame.contentDocument || frame.contentWindow?.document || null;
  } catch {
    return null;
  }
}

function injectFrameTheme(doc) {
  if (!doc || !doc.head) return;

  let style = doc.getElementById('s13-frame-theme');

  if (!style) {
    style = doc.createElement('style');
    style.id = 's13-frame-theme';
    doc.head.appendChild(style);
  }

  style.textContent = `
    html,
    body {
      background: transparent !important;
      overflow: hidden !important;
    }

    #app {
      height: 100vh !important;
      padding: 12px 14px 14px !important;
      background: transparent !important;
    }

    #plot-title {
      font-size: 14px !important;
      font-weight: 650 !important;
      color: #6B625B !important;
    }

    .tile {
      border-radius: 12px !important;
      border: 1px solid rgba(216,202,189,.82) !important;
      background: rgba(250,246,240,.72) !important;
    }

    .ctrl-btn {
      border: 1px solid rgba(216,202,189,.82) !important;
      border-radius: 8px !important;
      background: rgba(250,246,240,.66) !important;
    }
  `;
}

function openChoice(root, metricKey) {
  const gsap = window.gsap;
  const metric = METRICS[metricKey];

  if (!metric) return;

  _activeMetric = metricKey;

  root.querySelector('#choice-eyebrow').textContent = metric.eyebrow;
  root.querySelector('#choice-title').textContent = metric.title;
  root.querySelector('#choice-result').textContent = metric.result;

  const panel = root.querySelector('#choice-panel');

  root.setAttribute('data-view', 'choice');

  if (gsap) {
    gsap.killTweensOf(panel);
    gsap.fromTo(
      panel,
      { opacity: 0, y: 24, scale: .985 },
      { opacity: 1, y: 0, scale: 1, duration: .42, ease: 'power3.out' }
    );
  } else {
    panel.style.opacity = '1';
    panel.style.transform = 'translateY(0) scale(1)';
  }
}

function closeChoice(root) {
  const gsap = window.gsap;
  const panel = root.querySelector('#choice-panel');

  _activeMetric = null;

  if (gsap) {
    gsap.to(panel, {
      opacity: 0,
      y: 24,
      scale: .985,
      duration: .26,
      ease: 'power2.out',
      onComplete: () => root.setAttribute('data-view', 'main')
    });
  } else {
    root.setAttribute('data-view', 'main');
  }
}

function openChart(root, agent) {
  const gsap = window.gsap;
  const metric = METRICS[_activeMetric];

  if (!metric) return;

  const modal = root.querySelector('#chart-modal');
  const shell = root.querySelector('.modal-shell');
  const frame = root.querySelector('#chart-frame');
  const loading = root.querySelector('#frame-loading');

  const src = metric[agent];

  root.querySelector('#modal-agent').textContent =
    agent === 'teacher' ? 'Teacher / معلم' : 'Student / دانشجو';

  root.querySelector('#modal-title').textContent = metric.title;

  if (loading) {
    loading.style.display = 'flex';
    loading.style.opacity = '1';
  }

  frame.style.opacity = '0';
  frame.src = src;

  frame.onload = () => {
    const doc = getFrameDocument(frame);
    injectFrameTheme(doc);

    if (gsap) {
      gsap.to(frame, {
        opacity: 1,
        duration: .28,
        ease: 'power2.out'
      });

      gsap.to(loading, {
        opacity: 0,
        duration: .22,
        ease: 'power2.out',
        onComplete: () => {
          loading.style.display = 'none';
        }
      });
    } else {
      frame.style.opacity = '1';
      loading.style.display = 'none';
    }
  };

  root.setAttribute('data-view', 'modal');

  if (gsap) {
    gsap.killTweensOf([modal, shell]);
    gsap.fromTo(
      modal,
      { opacity: 0 },
      { opacity: 1, duration: .28, ease: 'power2.out' }
    );
    gsap.fromTo(
      shell,
      { scale: .97, y: 16 },
      { scale: 1, y: 0, duration: .38, ease: 'power3.out' }
    );
  } else {
    modal.style.opacity = '1';
    shell.style.transform = 'scale(1)';
  }
}

function closeChart(root) {
  const gsap = window.gsap;
  const modal = root.querySelector('#chart-modal');
  const shell = root.querySelector('.modal-shell');
  const frame = root.querySelector('#chart-frame');

  if (gsap) {
    gsap.to(modal, {
      opacity: 0,
      duration: .24,
      ease: 'power2.out',
      onComplete: () => {
        root.setAttribute('data-view', 'choice');
        frame.src = 'about:blank';
      }
    });

    gsap.to(shell, {
      scale: .97,
      y: 16,
      duration: .24,
      ease: 'power2.out'
    });
  } else {
    root.setAttribute('data-view', 'choice');
    frame.src = 'about:blank';
  }
}

function bindInteractions(root) {
  root.querySelectorAll('.metric-card').forEach(card => {
    card.onclick = e => {
      e.preventDefault();
      e.stopPropagation();
      openChoice(root, card.dataset.metric);
    };
  });

  root.querySelectorAll('.agent-card').forEach(card => {
    card.onclick = e => {
      e.preventDefault();
      e.stopPropagation();
      openChart(root, card.dataset.agent);
    };
  });

  root.querySelector('#choice-back').onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    closeChoice(root);
  };

  root.querySelector('#modal-close').onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    closeChart(root);
  };

  root.querySelector('#modal-backdrop').onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    closeChart(root);
  };

  root.querySelector('#modal-shell').onclick = e => {
    if (root.getAttribute('data-view') === 'modal') {
      e.preventDefault();
      e.stopPropagation();
      closeChart(root);
    }
  };

  root.querySelector('#chart-frame').onclick = e => {
    e.stopPropagation();
  };
}

export function animate(slide) {
  const root = getRoot(slide);
  const gsap = window.gsap;
  const q = sel => root.querySelector(sel);

  root.setAttribute('data-view', 'main');
  bindInteractions(root);

  _activeMetric = null;

  if (!gsap) {
    q('#s13-header').style.opacity = '1';
    q('#metric-grid').style.opacity = '1';
    q('#s13-summary').style.opacity = '1';
    return;
  }

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(q('#s13-header'), { opacity: 0, y: -18 });
  gsap.set(q('#metric-grid'), { opacity: 0, y: 24 });
  gsap.set(q('#s13-summary'), { opacity: 0, y: 18 });

  gsap.set(root.querySelectorAll('.metric-card'), {
    opacity: 0,
    y: 18,
    scale: .985
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('#s13-header'), {
    opacity: 1,
    y: 0,
    duration: .55
  }, .06);

  tl.to(q('#metric-grid'), {
    opacity: 1,
    y: 0,
    duration: .50
  }, .30);

  tl.to(root.querySelectorAll('.metric-card'), {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: .48,
    stagger: .08
  }, .43);

  tl.to(q('#s13-summary'), {
    opacity: 1,
    y: 0,
    duration: .42
  }, .90);
}

export function onClick(slide) {
  const root = getRoot(slide);

  if (!root) return false;

  const view = root.getAttribute('data-view');

  if (view === 'modal') {
    closeChart(root);
    return true;
  }

  if (view === 'choice') {
    closeChoice(root);
    return true;
  }

  return false;
}