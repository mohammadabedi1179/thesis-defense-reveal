export const html = /* html */`
<div class="slide-canvas s14-final-slide" dir="rtl">
  <div class="s14-bg-grid"></div>
  <div class="s14-glow glow-a"></div>
  <div class="s14-glow glow-b"></div>


  <header class="s14-header" id="s14-header">
    <div>
      <span class="s14-kicker">۱۵ / ارزیابی نهایی در سناریوی مرحله نهم</span>
      <h2>مقایسه عملکرد مدل پیشنهادی با MPC</h2>
      <p>
        شش حالت نهایی شامل دانشجو، معلم و کنترل‌کننده MPC از نظر نرخ موفقیت،
        برخورد و اثر سپر ایمنی مقایسه شده‌اند.
      </p>
    </div>

    
  </header>

  <div class="s14-frame-shell" id="s14-frame-shell">
    <div class="s14-frame-toolbar">
      <a
        class="s14-open-tab"
        id="s14-open-tab"
        href="${import.meta.env.BASE_URL}html/stage9_final_comparison_interactive_fa.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        نمایش تمام‌صفحه در تب جدید
      </a>

      <a
        class="s14-open-tab s14-open-video"
        id="s14-open-video"
        href="/videos/evaluation_run.webm"
        target="_blank"
        rel="noopener noreferrer"
      >
        نمایش ویدئو در تب جدید
      </a>
    </div>

    <iframe
      id="s14-frame"
      class="s14-frame"
      src="${import.meta.env.BASE_URL}html/stage9_final_comparison_interactive_fa.html"
      title="مقایسه نهایی مرحله نهم"
    ></iframe>

    <div class="s14-loading" id="s14-loading">
      <div class="loading-ring"></div>
      <span>در حال بارگذاری داشبورد مقایسه‌ای...</span>
    </div>
  </div>

  <footer class="s14-footer" id="s14-footer">
    <span>ناحیه مطلوب در نمودار سمت راست: موفقیت بالا و برخورد پایین</span>
    <i></i>
    <span>نتایج MPC به‌عنوان مبنای مدل‌محور مقایسه استفاده شده‌اند</span>
  </footer>
</div>

<style>
.s14-final-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.s14-bg-grid {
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

.s14-glow {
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

.s14-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent, #C9A27E);
  opacity: .58;
  font-weight: 850;
  z-index: 30;
}

.s14-header {
  position: absolute;
  top: 32px;
  right: 58px;
  left: 58px;
  height: 118px;
  z-index: 20;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 28px;
  opacity: 0;
  transform: translateY(-14px);
}

.s14-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s14-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 36px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.03em;
}

.s14-header p {
  margin: 8px 0 0;
  color: #6B625B;
  font-size: 14.5px;
  line-height: 1.75;
  font-weight: 650;
  max-width: 920px;
}

.s14-mini-claim {
  width: 280px;
  flex: 0 0 280px;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,.86);
  background: rgba(250,246,240,.78);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
  padding: 16px 18px;
  margin-top: 4px;
}

.s14-mini-claim span {
  display: block;
  color: #B7A99A;
  font-size: 11px;
  font-weight: 950;
}

.s14-mini-claim strong {
  display: block;
  margin-top: 8px;
  color: #463F3A;
  font-size: 18px;
  line-height: 1.45;
  font-weight: 950;
}

.s14-frame-shell {
  position: absolute;
  top: 160px;
  right: 54px;
  left: 54px;
  bottom: 82px;
  border-radius: 32px;
  overflow: hidden;
  border: 1px solid rgba(216,202,189,.90);
  background:
    linear-gradient(145deg, rgba(250,246,240,.94), rgba(241,232,222,.82));
  box-shadow:
    0 30px 78px rgba(70,63,58,.16),
    inset 0 0 0 1px rgba(255,255,255,.42);
  opacity: 0;
  transform: translateY(24px) scale(.985);
  z-index: 15;
}

.s14-frame-toolbar {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 48px;
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0 16px;
  background: rgba(250,246,240,.94);
  border-bottom: 1px solid rgba(216,202,189,.86);
  backdrop-filter: blur(8px);
}

.s14-open-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(125,157,156,.42);
  background: rgba(250,246,240,.96);
  color: #587877;
  border-radius: 999px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 950;
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 8px 20px rgba(70,63,58,.08);
}

.s14-open-tab:hover {
  background: rgba(125,157,156,.14);
  border-color: rgba(125,157,156,.58);
}

.s14-frame {
  position: absolute;
  left: 0;
  right: 0;
  top: 48px;
  bottom: 0;
  width: 100%;
  height: calc(100% - 48px);
  border: 0;
  background: transparent;
  opacity: 0;
}

.s14-loading {
  position: absolute;
  top: 48px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: rgba(250,246,240,.72);
  color: #6B625B;
  font-size: 14px;
  font-weight: 850;
}

.loading-ring {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid rgba(216,202,189,.95);
  border-top-color: #7D9D9C;
  animation: spin .9s linear infinite;
}

.s14-footer {
  position: absolute;
  right: 58px;
  left: 58px;
  bottom: 32px;
  height: 38px;
  z-index: 20;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: #6B625B;
  box-shadow: 0 12px 28px rgba(70,63,58,.07);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 820;
  opacity: 0;
  transform: translateY(12px);
}

.s14-footer i {
  width: 22px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
`;

function getFrameDocument(frame) {
  try {
    return frame.contentDocument || frame.contentWindow?.document || null;
  } catch {
    return null;
  }
}

function injectFrameTheme(doc) {
  if (!doc || !doc.head) return;

  let style = doc.getElementById('s14-slide-frame-theme');

  if (!style) {
    style = doc.createElement('style');
    style.id = 's14-slide-frame-theme';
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
      padding: 10px 14px 12px !important;
    }

    header.top {
      display: none !important;
    }

    .toolbar {
      margin: 0 0 7px !important;
      gap: 6px !important;
    }

    .filter-btn {
      padding: 5px 10px !important;
      font-size: 10.5px !important;
      box-shadow: none !important;
    }

    .kpi-grid {
      grid-template-columns: repeat(4, minmax(130px, 1fr)) !important;
      gap: 7px !important;
      margin-bottom: 8px !important;
    }

    .kpi-card {
      border-radius: 12px !important;
      padding: 8px 10px !important;
      box-shadow: 0 8px 20px rgba(58,46,34,.055) !important;
    }

    .kpi-card .label {
      font-size: 10px !important;
    }

    .kpi-card .value {
      font-size: 16px !important;
      margin-top: 3px !important;
    }

    .kpi-card .sub {
      font-size: 9.5px !important;
      margin-top: 2px !important;
    }

    .dashboard-grid {
      grid-template-columns: 1.54fr .96fr !important;
      gap: 8px !important;
    }

    .panel,
    .detail {
      border-radius: 13px !important;
      box-shadow: 0 8px 22px rgba(58,46,34,.06) !important;
    }

    .panel {
      padding: 8px 8px 5px !important;
    }

    .panel-head {
      padding: 0 3px 5px !important;
    }

    .panel-title {
      font-size: 11.5px !important;
    }

    .panel-sub {
      font-size: 9px !important;
    }

    .plot {
      height: 305px !important;
    }

    .tradeoff-plot {
      height: 198px !important;
    }

    .side-stack {
      gap: 8px !important;
    }

    .detail {
      padding: 10px !important;
    }

    .detail .badge {
      font-size: 9px !important;
      padding: 4px 8px !important;
    }

    .detail h2 {
      font-size: 14px !important;
      margin: 7px 0 4px !important;
    }

    .detail p {
      font-size: 10px !important;
      margin-bottom: 7px !important;
    }

    .metric-table {
      gap: 5px !important;
    }

    .metric {
      padding: 6px 8px !important;
      border-radius: 9px !important;
    }

    .metric .k {
      font-size: 9px !important;
    }

    .metric .v {
      font-size: 12.5px !important;
    }

    .footnote {
      display: none !important;
    }
  `;
}

function setupFrame(root) {
  const gsap = window.gsap;
  const frame = root.querySelector('#s14-frame');
  const loading = root.querySelector('#s14-loading');

  const doc = getFrameDocument(frame);
  injectFrameTheme(doc);

  if (gsap) {
    gsap.to(frame, {
      opacity: 1,
      duration: .32,
      ease: 'power2.out'
    });

    gsap.to(loading, {
      opacity: 0,
      duration: .25,
      ease: 'power2.out',
      onComplete: () => {
        loading.style.display = 'none';
      }
    });
  } else {
    frame.style.opacity = '1';
    loading.style.display = 'none';
  }
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s14-final-slide') || slide;
  const header = root.querySelector('#s14-header');
  const shell = root.querySelector('#s14-frame-shell');
  const footer = root.querySelector('#s14-footer');
  const frame = root.querySelector('#s14-frame');
  const loading = root.querySelector('#s14-loading');
  const openTab = root.querySelector('#s14-open-tab');

  if (openTab) {
    openTab.onclick = event => {
      event.stopPropagation();
    };
  }

  if (loading) {
    loading.style.display = 'flex';
    loading.style.opacity = '1';
  }

  if (frame) {
    frame.style.opacity = '0';
    frame.onload = () => setupFrame(root);
  }

  if (!gsap) {
    header.style.opacity = '1';
    header.style.transform = 'translateY(0)';
    shell.style.opacity = '1';
    shell.style.transform = 'translateY(0) scale(1)';
    footer.style.opacity = '1';
    footer.style.transform = 'translateY(0)';
    return;
  }

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(header, { opacity: 0, y: -14 });
  gsap.set(shell, { opacity: 0, y: 24, scale: .985 });
  gsap.set(footer, { opacity: 0, y: 12 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(header, {
    opacity: 1,
    y: 0,
    duration: .52
  }, .05);

  tl.to(shell, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: .62
  }, .22);

  tl.to(footer, {
    opacity: 1,
    y: 0,
    duration: .38
  }, .58);

  const doc = getFrameDocument(frame);
  if (doc && doc.readyState !== 'loading') {
    setupFrame(root);
  }
}

export function onClick() {
  return false;
}