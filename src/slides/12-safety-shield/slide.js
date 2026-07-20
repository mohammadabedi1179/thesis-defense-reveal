let _bound = false;

export const html = /* html */`
<div class="slide-canvas shield-flow-slide" dir="rtl" data-rules="closed" data-modal="closed">
  <div class="soft-grid"></div>
  <div class="shield-glow glow-a"></div>
  <div class="shield-glow glow-b"></div>

  <div class="slide-num">۱۱</div>

  <div class="shield-header" id="shield-header">
    <span class="shield-tag">سپر ایمنی</span>
    <h2>از فرمان سیاست تا فرمان ایمن</h2>
    <p>فرمان خروجی LSTM-SAC قبل از اجرا از یک لایه بررسی خطر عبور می‌کند.</p>
  </div>

  <div class="shield-flow-stage" id="shield-flow-stage">

    <div class="flow-card policy-card" id="policy-card">
      <span class="card-index">۰۱</span>
      <b>فرمان خروجی سیاست</b>
      <small dir="ltr">a<sub>t</sub> = (v<sub>policy</sub>, ω<sub>policy</sub>)</small>

      <div class="cmd-visual">
        <div class="cmd-chip" dir="ltr">v = 0.72</div>
        <div class="cmd-chip" dir="ltr">ω = 0.18</div>
      </div>
    </div>

    <div class="flow-link"></div>

    <div class="flow-card check-card" id="check-card">
      <span class="card-index">۰۲</span>
      <b>بررسی سطح خطر</b>
      <small>سپر بینایی + سپر فراصوت</small>

      <div class="risk-mini">
        <span class="safe"></span>
        <span class="caution"></span>
        <span class="danger"></span>
        <span class="critical"></span>
      </div>

      <em>کلیک برای نمایش سپرها</em>
    </div>

    <div class="flow-link"></div>

    <div class="flow-card apply-card" id="apply-card">
      <span class="card-index">۰۳</span>
      <b>اعمال فرمان نهایی</b>
      <small dir="ltr">(v<sub>safe</sub>, ω<sub>safe</sub>)</small>

      <div class="cmd-visual final">
        <div class="cmd-chip" dir="ltr">v ↓</div>
        <div class="cmd-chip" dir="ltr">ω ±</div>
      </div>

      <em>کلیک برای نمایش قوانین اصلاح</em>
    </div>

  </div>

  <div class="rules-panel" id="rules-panel">
    <div class="rules-head">
      <span>قوانین اصلاح فرمان</span>
      <strong>در صورت فعال شدن سپر</strong>
    </div>

    <div class="rule-row caution">
      <b>احتیاط</b>
      <span>جلو &lt; ۰.۸m یا مانع بینایی &lt; ۲.۵m یا کنار &lt; ۰.۵m</span>
      <em dir="ltr">v ≤ 0.40</em>
    </div>

    <div class="rule-row danger">
      <b>خطر</b>
      <span>جلو &lt; ۰.۵m یا مانع بینایی &lt; ۱.۵m</span>
      <em dir="ltr">v ≤ 0.10 , ω ± 0.50</em>
    </div>

    <div class="rule-row critical">
      <b>بحرانی</b>
      <span>فراصوت &lt; ۰.۲۵m یا مانع بینایی &lt; ۰.۹m</span>
      <em dir="ltr">v = -0.15 / 0 , ω = ±0.8</em>
    </div>

    <div class="rule-note">
      در حالت بحرانی، اگر پشت اسکوتر آزاد نباشد، عقب‌روی حذف می‌شود و فقط چرخش انجام می‌گیرد.
    </div>
  </div>

  <div class="shield-modal" id="shield-modal">
    <div class="modal-backdrop"></div>

    <div class="modal-shell" id="modal-shell">
      <iframe
        id="shield-frame"
        class="shield-frame"
        src="/html/ultrasonic-safety-shield.html"
        title="Ultrasonic Safety Shield"
        scrolling="no"
      ></iframe>

      <div class="modal-close">کلیک برای بازگشت</div>
    </div>
  </div>

  <div class="shield-hint" id="shield-hint">
    روی بلوک بررسی خطر یا اعمال فرمان کلیک کن
  </div>
</div>

<style>
.shield-flow-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.soft-grid {
  position: absolute;
  inset: 0;
  opacity: 0.48;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,0.65) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,0.65) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.shield-glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(18px);
}

.glow-a {
  width: 360px;
  height: 360px;
  right: 15%;
  top: 20%;
  background: rgba(125,157,156,.14);
}

.glow-b {
  width: 290px;
  height: 290px;
  left: 12%;
  bottom: 7%;
  background: rgba(201,162,126,.14);
}

.slide-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent, #C9A27E);
  opacity: .55;
  font-weight: 700;
  z-index: 20;
}

.shield-header {
  position: absolute;
  top: 38px;
  right: 62px;
  z-index: 20;
  text-align: right;
  opacity: 0;
}

.shield-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.70);
  font-size: 12px;
  font-weight: 850;
}

.shield-header h2 {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 44px;
  font-weight: 950;
  line-height: 1.14;
}

.shield-header p {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 18px;
  font-weight: 620;
}

.shield-flow-stage {
  position: absolute;
  left: 82px;
  right: 82px;
  top: 205px;
  height: 250px;
  display: grid;
  grid-template-columns: 1fr 70px 1fr 70px 1fr;
  align-items: center;
  opacity: 0;
  transform: translateY(24px);
}

.flow-card {
  position: relative;
  height: 230px;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,.88), rgba(241,232,222,.68));
  box-shadow:
    0 22px 54px rgba(70,63,58,.10),
    inset 0 0 0 1px rgba(255,255,255,.36);
  padding: 24px 24px 20px;
  cursor: pointer;
  overflow: hidden;
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.flow-card:hover {
  transform: translateY(-6px);
  box-shadow:
    0 28px 68px rgba(70,63,58,.14),
    inset 0 0 0 1px rgba(255,255,255,.42);
  border-color: rgba(125,157,156,.42);
}

.card-index {
  position: absolute;
  top: 18px;
  left: 22px;
  color: rgba(183,169,154,.78);
  font-size: 13px;
  font-weight: 950;
  direction: ltr;
}

.flow-card b {
  display: block;
  color: #463F3A;
  font-size: 23px;
  font-weight: 950;
  margin-top: 10px;
}

.flow-card small {
  display: block;
  margin-top: 10px;
  color: #6B625B;
  font-size: 15px;
  font-weight: 780;
}

.flow-card em {
  position: absolute;
  right: 24px;
  bottom: 18px;
  font-style: normal;
  color: rgba(107,98,91,.58);
  font-size: 12px;
  font-weight: 850;
}

.flow-link {
  height: 3px;
  border-radius: 999px;
  background: repeating-linear-gradient(
    to left,
    rgba(183,169,154,.95) 0 9px,
    transparent 9px 17px
  );
  position: relative;
}

.flow-link::after {
  content: "";
  position: absolute;
  left: -2px;
  top: 50%;
  width: 10px;
  height: 10px;
  border-left: 3px solid rgba(183,169,154,.95);
  border-bottom: 3px solid rgba(183,169,154,.95);
  transform: translateY(-50%) rotate(45deg);
}

.cmd-visual {
  display: flex;
  gap: 10px;
  margin-top: 32px;
  direction: ltr;
}

.cmd-chip {
  padding: 10px 13px;
  border-radius: 15px;
  background: rgba(125,157,156,.11);
  border: 1px solid rgba(125,157,156,.24);
  color: #463F3A;
  font-size: 16px;
  font-weight: 950;
}

.cmd-visual.final .cmd-chip {
  background: rgba(201,162,126,.13);
  border-color: rgba(201,162,126,.28);
}

.risk-mini {
  position: relative;
  width: 156px;
  height: 92px;
  margin-top: 28px;
}

.risk-mini span {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  border-radius: 999px 999px 0 0;
  border-bottom: none;
}

.risk-mini .safe {
  width: 154px;
  height: 77px;
  border: 3px solid rgba(95,158,90,.28);
  background: rgba(95,158,90,.06);
}

.risk-mini .caution {
  width: 116px;
  height: 58px;
  border: 3px solid rgba(242,193,78,.34);
  background: rgba(242,193,78,.08);
}

.risk-mini .danger {
  width: 78px;
  height: 39px;
  border: 3px solid rgba(242,153,74,.38);
  background: rgba(242,153,74,.10);
}

.risk-mini .critical {
  width: 40px;
  height: 20px;
  border: 3px solid rgba(229,72,77,.48);
  background: rgba(229,72,77,.14);
  animation: criticalPulse 1.4s ease-in-out infinite;
}

@keyframes criticalPulse {
  50% { filter: drop-shadow(0 0 12px rgba(229,72,77,.35)); }
}

.rules-panel {
  position: absolute;
  left: 82px;
  right: 82px;
  bottom: 82px;
  height: 160px;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,.88), rgba(241,232,222,.68));
  box-shadow:
    0 22px 54px rgba(70,63,58,.10),
    inset 0 0 0 1px rgba(255,255,255,.36);
  padding: 18px 22px;
  opacity: 0;
  transform: translateY(24px);
  pointer-events: none;
}

.rules-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(216,202,189,.72);
  margin-bottom: 10px;
}

.rules-head span {
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
}

.rules-head strong {
  color: #463F3A;
  font-size: 17px;
  font-weight: 950;
}

.rule-row {
  display: grid;
  grid-template-columns: 90px 1fr 190px;
  align-items: center;
  gap: 14px;
  min-height: 28px;
  color: #6B625B;
  font-size: 12.5px;
  font-weight: 760;
}

.rule-row b {
  font-size: 13px;
  font-weight: 950;
}

.rule-row.caution b { color: #C69A2E; }
.rule-row.danger b { color: #D17B33; }
.rule-row.critical b { color: #C2544A; }

.rule-row em {
  font-style: normal;
  direction: ltr;
  color: #463F3A;
  font-size: 13px;
  font-weight: 950;
  text-align: left;
}

.rule-note {
  margin-top: 7px;
  color: rgba(107,98,91,.70);
  font-size: 11.5px;
  font-weight: 760;
}

.shield-modal {
  position: absolute;
  inset: 0;
  z-index: 100;
  display: none;
  opacity: 0;
}

.shield-flow-slide[data-modal="open"] .shield-modal {
  display: block;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(70,63,58,.30);
  backdrop-filter: blur(5px);
}

.modal-shell {
  position: absolute;
  left: 42px;
  right: 42px;
  top: 36px;
  bottom: 36px;
  border-radius: 34px;
  overflow: hidden;
  border: 1px solid rgba(216,202,189,.90);
  background:
    linear-gradient(145deg, rgba(250,246,240,.94), rgba(241,232,222,.82));
  box-shadow:
    0 34px 90px rgba(70,63,58,.25),
    inset 0 0 0 1px rgba(255,255,255,.42);
  transform: scale(.965);
}

.shield-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
}

.modal-close {
  position: absolute;
  left: 24px;
  bottom: 22px;
  z-index: 5;
  padding: 8px 13px;
  border-radius: 999px;
  background: rgba(70,63,58,.72);
  color: #fff;
  font-size: 11px;
  font-weight: 850;
  pointer-events: none;
}

.shield-hint {
  position: absolute;
  left: 50%;
  bottom: 34px;
  transform: translateX(-50%);
  color: rgba(70,63,58,.42);
  font-size: 12px;
  font-weight: 850;
  opacity: 0;
  pointer-events: none;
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

function injectShieldTheme(doc) {
  if (!doc || !doc.head) return;

  let style = doc.getElementById('shield-modal-theme-style');

  if (!style) {
    style = doc.createElement('style');
    style.id = 'shield-modal-theme-style';
    doc.head.appendChild(style);
  }

  style.textContent = `
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden !important;
      background: transparent !important;
    }

    body::before {
      display: none !important;
    }

    .wrap {
      max-width: none !important;
      width: 100% !important;
      height: 100vh !important;
      margin: 0 !important;
      padding: 28px 36px 28px !important;
      background: transparent !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-start !important;
      align-items: center !important;
    }

    h1 {
      font-size: 30px !important;
      font-weight: 950 !important;
      color: #463F3A !important;
      margin-bottom: 7px !important;
    }

    .sub {
      font-size: 13.5px !important;
      color: #6B625B !important;
      margin-bottom: 12px !important;
    }

    .eyebrow {
      display: inline-block !important;
      padding: 6px 13px !important;
      border-radius: 999px !important;
      border: 1px solid rgba(216,202,189,.82) !important;
      background: rgba(250,246,240,.72) !important;
      color: rgba(194,84,74,.88) !important;
      font-weight: 850 !important;
      margin-bottom: 8px !important;
    }

    .toggle {
      border: 1px solid rgba(216,202,189,.88) !important;
      background: rgba(250,246,240,.82) !important;
      box-shadow: 0 12px 28px rgba(70,63,58,.08) !important;
      margin-bottom: 4px !important;
    }

    .stageWrap {
      max-width: 840px !important;
      margin-top: 4px !important;
    }

    svg#scene {
      filter: drop-shadow(0 22px 46px rgba(70,63,58,.10));
    }

    .legend {
      margin-top: 8px !important;
      border: 1px solid rgba(216,202,189,.88) !important;
      background:
        linear-gradient(145deg, rgba(250,246,240,.86), rgba(241,232,222,.68)) !important;
      box-shadow: 0 16px 36px rgba(70,63,58,.08) !important;
    }

    .hint {
      margin-top: 7px !important;
    }
  `;
}

function openModal(root) {
  const gsap = window.gsap;
  const modal = root.querySelector('#shield-modal');
  const shell = root.querySelector('#modal-shell');
  const frame = root.querySelector('#shield-frame');

  root.setAttribute('data-modal', 'open');

  const doc = getFrameDocument(frame);
  if (doc && doc.readyState !== 'loading') injectShieldTheme(doc);

  frame.onload = () => {
    const d = getFrameDocument(frame);
    injectShieldTheme(d);
  };

  if (gsap) {
    gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: .32, ease: 'power2.out' });
    gsap.fromTo(shell, { scale: .965, y: 18 }, { scale: 1, y: 0, duration: .42, ease: 'power3.out' });
  } else {
    modal.style.opacity = '1';
    shell.style.transform = 'scale(1)';
  }
}

function closeModal(root) {
  const gsap = window.gsap;
  const modal = root.querySelector('#shield-modal');
  const shell = root.querySelector('#modal-shell');

  if (gsap) {
    gsap.to(modal, {
      opacity: 0,
      duration: .25,
      ease: 'power2.out',
      onComplete: () => root.setAttribute('data-modal', 'closed')
    });

    gsap.to(shell, { scale: .965, y: 18, duration: .25, ease: 'power2.out' });
  } else {
    root.setAttribute('data-modal', 'closed');
  }
}

function openRules(root) {
  const gsap = window.gsap;
  const panel = root.querySelector('#rules-panel');
  const hint = root.querySelector('#shield-hint');

  root.setAttribute('data-rules', 'open');

  if (!panel) return;

  panel.style.pointerEvents = 'auto';

  if (gsap) {
    gsap.killTweensOf(panel);

    gsap.to(panel, {
      opacity: 1,
      y: 0,
      duration: 0.46,
      ease: 'power3.out'
    });

    gsap.to(hint, {
      opacity: 0,
      duration: 0.25
    });
  } else {
    panel.style.opacity = '1';
    panel.style.transform = 'translateY(0)';
    if (hint) hint.style.opacity = '0';
  }
}

function bindInteractions(root) {
  if (root.dataset.bound === '1') return;
  root.dataset.bound = '1';

  root.querySelector('#check-card')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openModal(root);
  });

  root.querySelector('#modal-shell')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeModal(root);
  });

  root.querySelector('#apply-card')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openRules(root);
  });
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.shield-flow-slide') || slide;

  root.setAttribute('data-rules', 'closed');
  root.setAttribute('data-modal', 'closed');
  root.dataset.bound = '0';
  bindInteractions(root);

  const q = sel => root.querySelector(sel);

  if (!gsap) return;

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(q('#shield-header'), { opacity: 0, y: -18 });
  gsap.set(q('#shield-flow-stage'), { opacity: 0, y: 24 });
  gsap.set(q('#rules-panel'), {
    opacity: 0,
    y: 24,
    pointerEvents: 'none'
  });
  gsap.set(q('#shield-hint'), { opacity: 0 });

  const cards = root.querySelectorAll('.flow-card, .flow-link');
  gsap.set(cards, { opacity: 0, y: 18 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('#shield-header'), { opacity: 1, y: 0, duration: .55 }, .08);
  tl.to(q('#shield-flow-stage'), { opacity: 1, y: 0, duration: .58 }, .30);
  tl.to(cards, { opacity: 1, y: 0, duration: .48, stagger: .08 }, .52);
  tl.to(q('#shield-hint'), { opacity: 1, duration: .35 }, 1.05);
}

export function onClick(slide) {
  const root = slide.querySelector('.shield-flow-slide') || slide;

  if (root.getAttribute('data-modal') === 'open') {
    closeModal(root);
    return true;
  }

  return false;
}