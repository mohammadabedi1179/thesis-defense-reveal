export const html = /* html */`
<style>
.s19-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 48% 46%, rgba(125,157,156,.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s19-slide * { box-sizing: border-box; }

.s19-bg-grid {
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

.s19-num {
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

.s19-header {
  position: absolute;
  top: 34px;
  right: 58px;
  left: 58px;
  z-index: 50;
}

.s19-kicker {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s19-header h2 {
  margin: 12px 0 0;
  color: #463F3A;
  font-size: 35px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -.035em;
}

.s19-header p {
  margin: 8px 0 0;
  max-width: 980px;
  color: #6B625B;
  font-size: 14.5px;
  line-height: 1.75;
  font-weight: 650;
}

.s19-main {
  position: absolute;
  top: 176px;
  right: 54px;
  left: 54px;
  bottom: 84px;
  z-index: 30;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 322px;
  gap: 18px;
}

.s19-frame-card {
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

.s19-dashboard-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
  opacity: 1;
  visibility: visible;
}

.s19-frame-badge {
  position: absolute;
  top: 15px;
  right: 16px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.80);
  background: rgba(255,253,249,.88);
  color: #6B625B;
  font-size: 11.5px;
  font-weight: 900;
  box-shadow: 0 10px 22px rgba(70,63,58,.10);
}

.s19-live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7D9D9C;
}

.s19-cards {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.s19-connector {
  position: absolute;
  top: 39px;
  bottom: 39px;
  right: 39px;
  width: 2px;
  opacity: 1;
  background-image:
    repeating-linear-gradient(to bottom, rgba(125,157,156,.65) 0 7px, transparent 7px 14px);
  background-size: 2px 28px;
  animation: s19ConnectorFlow 1.1s linear infinite;
  z-index: 0;
}

@keyframes s19ConnectorFlow {
  to { background-position: 0 -14px; }
}

.s19-card {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-height: 0;
  padding: 58px 18px 15px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,.86);
  background: rgba(255,253,249,.80);
  box-shadow: 0 16px 34px rgba(70,63,58,.08);
  overflow: hidden;
  opacity: 0;
  visibility: hidden;
  transform: translateX(-24px);
  animation: s19AutoReveal .45s ease forwards;
}

.s19-card:nth-of-type(2) { animation-delay: .65s; }
.s19-card:nth-of-type(3) { animation-delay: 1.10s; }
.s19-card:nth-of-type(4) { animation-delay: 1.55s; }

@keyframes s19AutoReveal {
  to {
    opacity: 1;
    visibility: visible;
    transform: translateX(0);
  }
}

.s19-card::after {
  content: "";
  position: absolute;
  left: -35px;
  bottom: -35px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .11;
}

.s19-card.warning::after { background: #C9A27E; opacity: .14; }
.s19-card.danger::after { background: #B85C4A; opacity: .12; }

.s19-card-top {
  position: absolute;
  top: 15px;
  right: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.s19-card-icon {
  width: 40px;
  height: 40px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.88);
  color: #7D9D9C;
  font-size: 18px;
  font-weight: 950;
}

.s19-card.warning .s19-card-icon { color: #B3875E; }
.s19-card.danger .s19-card-icon { color: #B85C4A; }

.s19-card-metric {
  direction: ltr;
  color: #7D9D9C;
  font-size: 20px;
  line-height: 1;
  font-weight: 950;
}

.s19-card.warning .s19-card-metric { color: #B3875E; }
.s19-card.danger .s19-card-metric { color: #B85C4A; }

.s19-card h3 {
  margin: 0;
  color: #463F3A;
  font-size: 17.5px;
  line-height: 1.35;
  font-weight: 950;
}

.s19-card p {
  margin: 7px 0 0;
  color: #6B625B;
  font-size: 12.2px;
  line-height: 1.76;
  font-weight: 650;
}

.s19-footer {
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

.s19-footer-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.s19-footer-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7D9D9C;
}

.s19-footer-dot.timeout { background: #D59667; }
.s19-footer-dot.collision { background: #B85C4A; }

.s19-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s19-slide" dir="rtl">
  <div class="s19-bg-grid"></div>
  <div class="s19-num">اسلاید ۱۹</div>

  <header class="s19-header" id="s19-header">
    <div>
      <span class="s19-kicker">اعتبارسنجی نهایی روی اسکوتر واقعی</span>
      <h2>نتایج اجرای سیاست در آزمون‌های واقعی</h2>
      <p>
        سیاست نهایی در ۲۰ اپیزود مستقل و با استفاده از زنجیره کامل ادراک،
        تصمیم‌گیری، سپر ایمنی و کنترل موتور روی نمونه واقعی ارزیابی شد.
      </p>
    </div>
  </header>

  <main class="s19-main" id="s19-main">
    <section class="s19-frame-card">
      <iframe
        id="s19-dashboard-frame"
        class="s19-dashboard-frame"
        src="/html/interactive_real_world_validation.html"
        title="داشبورد تعاملی نتایج آزمون واقعی"
      ></iframe>

      <div class="s19-frame-badge">
        <span class="s19-live-dot"></span>
        ۲۰ اپیزود مستقل روی سامانه واقعی
      </div>
    </section>

    <aside class="s19-cards">
      <div class="s19-connector"></div>

      <div class="s19-card">
        <div class="s19-card-top">
          <div class="s19-card-icon">✓</div>
          <span class="s19-card-metric">80%</span>
        </div>
        <h3>انتقال عملی موفق</h3>
        <p>۱۶ اجرای موفق نشان می‌دهد زنجیره حسگری تا فرمان موتور در محیط واقعی قابل اجرا بوده است.</p>
      </div>

      <div class="s19-card warning">
        <div class="s19-card-top">
          <div class="s19-card-icon">⏱</div>
          <span class="s19-card-metric">15%</span>
        </div>
        <h3>شکست غالب: اتمام زمان</h3>
        <p>سه مورد ناموفق به برخورد منجر نشدند؛ عامل مسیر را کامل نکرد و به سقف زمانی رسید.</p>
      </div>

      <div class="s19-card danger">
        <div class="s19-card-top">
          <div class="s19-card-icon">!</div>
          <span class="s19-card-metric">5%</span>
        </div>
        <h3>ایمنی هنوز کامل نیست</h3>
        <p>یک برخورد و چند مقدار TTC پایین نشان می‌دهد هنوز حاشیه ایمنی باید تقویت شود.</p>
      </div>
    </aside>
  </main>

  <footer class="s19-footer" id="s19-footer">
    <span class="s19-footer-item"><span class="s19-footer-dot"></span>۱۶ موفقیت</span>
    <i></i>
    <span class="s19-footer-item"><span class="s19-footer-dot timeout"></span>۳ اتمام زمان</span>
    <i></i>
    <span class="s19-footer-item"><span class="s19-footer-dot collision"></span>۱ برخورد</span>
    <i></i>
    <span class="s19-footer-item">عملکرد قابل قبول، اما نیازمند افزایش حاشیه ایمنی و پایداری</span>
  </footer>
</div>
`;

function getS19FrameDocument(frame) {
  try {
    return frame.contentDocument || frame.contentWindow?.document || null;
  } catch {
    return null;
  }
}

function fitS19Dashboard(root) {
  const frame = root.querySelector('#s19-dashboard-frame');
  if (!frame) return;

  const apply = () => {
    const doc = getS19FrameDocument(frame);
    if (!doc || !doc.head) return;

    let style = doc.getElementById('s19-fit-dashboard');
    if (!style) {
      style = doc.createElement('style');
      style.id = 's19-fit-dashboard';
      doc.head.appendChild(style);
    }

    style.textContent = `
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
        height: 100% !important;
        overflow: hidden !important;
        background: transparent !important;
      }

      body { zoom: .62 !important; }

      .wrap {
        width: 161% !important;
        max-width: none !important;
        margin: 0 !important;
        padding: 14px 16px !important;
      }

      header, footer, .actions, .modebar {
        display: none !important;
      }

      .grid {
        height: calc((100vh / .62) - 62px) !important;
        min-height: 0 !important;
        grid-template-columns: 1fr 1fr !important;
        grid-template-rows: 1fr 1fr !important;
        gap: 10px !important;
      }

      .card {
        min-height: 0 !important;
        height: auto !important;
        padding: 4px !important;
        border-radius: 14px !important;
      }

      .chart,
      .js-plotly-plot,
      .plot-container,
      .svg-container {
        width: 100% !important;
        height: 100% !important;
        min-height: 0 !important;
      }
    `;

    try {
      const Plotly = frame.contentWindow?.Plotly;
      if (Plotly) {
        doc.querySelectorAll('.js-plotly-plot').forEach(plot => {
          try {
            Plotly.relayout(plot, {
              showlegend: false,
              margin: { l: 42, r: 18, t: 42, b: 38 },
              autosize: true
            });
            Plotly.Plots.resize(plot);
          } catch {}
        });
      }
      frame.contentWindow?.dispatchEvent(new Event('resize'));
    } catch {}
  };

  frame.onload = () => {
    apply();
    setTimeout(apply, 300);
    setTimeout(apply, 800);
    setTimeout(apply, 1400);
  };

  setTimeout(apply, 300);
  setTimeout(apply, 900);
  setTimeout(apply, 1600);
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s19-slide') || slide;

  const header = root.querySelector('#s19-header');
  const main = root.querySelector('#s19-main');
  const footer = root.querySelector('#s19-footer');

  fitS19Dashboard(root);

  if (!gsap) return;

  gsap.killTweensOf([header, main, footer]);

  gsap.set(header, { autoAlpha: 0, y: -14 });
  gsap.set(main, { autoAlpha: 0, y: 18, scale: .99 });
  gsap.set(footer, { autoAlpha: 0, y: 10 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(header, { autoAlpha: 1, y: 0, duration: .48 }, .05);
  tl.to(main, { autoAlpha: 1, y: 0, scale: 1, duration: .55 }, .18);
  tl.to(footer, { autoAlpha: 1, y: 0, duration: .35 }, .50);
}

export function onClick() {
  return false;
}