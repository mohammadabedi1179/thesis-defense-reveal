let revealFrame = null;
let revealItems = [];
let revealStep = 0;
let isReady = false;

export const html = /* html */`
<div class="slide-canvas lstm-embed-slide" dir="rtl">
  <div class="soft-grid"></div>
  <div class="lstm-glow glow-a"></div>
  <div class="lstm-glow glow-b"></div>

  <div class="slide-num">۱۰</div>
  <div class="rl-header" id="rl-header">
    <span class="obj-eyebrow">۱۱ /  معماری شبکه</span>
    <h2 class="rl-title">معماری شبکه پیشنهادی</h2>
  </div>

  <div class="iframe-shell" id="iframe-shell">
    <iframe
      id="lstm-sac-frame"
      class="html-frame"
      src="${import.meta.env.BASE_URL}html/lstm-sac-architecture.html"
      title="LSTM-SAC Architecture"
      scrolling="no"
    ></iframe>

    <div class="frame-loading" id="frame-loading">
      <div class="frame-ring"></div>
      <span>در حال بارگذاری معماری LSTM-SAC...</span>
    </div>
  </div>

  <div class="iframe-hint" id="iframe-hint">click to reveal blocks</div>
</div>

<style>
.lstm-embed-slide {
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

.lstm-glow {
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

.iframe-shell {
  position: absolute;
  left: 70px;
  right: 70px;
  top: 54px;
  bottom: 72px;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.78), rgba(241,232,222,0.62));
  overflow: hidden;
  box-shadow:
    0 26px 70px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  opacity: 0;
  transform: translateY(24px);
}

.html-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
  opacity: 0;
  transform: scale(.985);
  transform-origin: center center;
}

.frame-loading {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #6B625B;
  font-size: 14px;
  font-weight: 750;
  background: rgba(250,246,240,0.72);
}

.frame-ring {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid rgba(216,202,189,0.95);
  border-top-color: #7D9D9C;
  animation: frameSpin .9s linear infinite;
}

@keyframes frameSpin {
  to { transform: rotate(360deg); }
}

.iframe-hint {
  position: absolute;
  left: 72px;
  bottom: 34px;
  z-index: 20;
  color: rgba(70,63,58,.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: .10em;
  text-transform: uppercase;
  pointer-events: none;
  opacity: 0;
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

/* Header */
.rl-header {
  position: absolute;
  top: 38px;
  right: 62px;
  left: 62px;
  z-index: 20;
  text-align: right;
  opacity: 0;
}
.rl-title {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 42px;
  line-height: 1.16;
  font-weight: 950;
  letter-spacing: -0.035em;
}

.obj-eyebrow {
  display: inline-flex;
  align-items: center;
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.70);
  font-size: 14px;
  font-weight: 850;
  letter-spacing: 0.04em;
}


</style>
`;
function getFrameDocument(frame) {
  try {
    return frame.contentDocument || frame.contentWindow?.document || null;
  } catch (e) {
    return null;
  }
}

function injectThemeToIframe(doc) {
  if (!doc || !doc.head) return;

  let style = doc.getElementById('lstm-slide-theme-style');

  if (!style) {
    style = doc.createElement('style');
    style.id = 'lstm-slide-theme-style';
    doc.head.appendChild(style);
  }

  style.textContent = `
    :root {
      --bg:#FAF6F0;
      --edge:#D8CABD;
      --text:#463F3A;
      --muted:#6B625B;
      --paper:rgba(250,246,240,.78);
      --blue:#4A6FA0;
      --green:#5F9E5A;
      --purple:#7A5FB0;
      --orange:#C9A27E;
      --red:#C2544A;
    }

    html,
    body {
      width: 100%;
      height: 100%;
      overflow: hidden !important;
      background: transparent !important;
    }

    body {
      min-height: 100%;
      color: var(--text);
      font-family: Vazirmatn, Tahoma, Arial, sans-serif !important;
    }

    body::before {
      display: none !important;
    }

    .wrap {
      max-width: none !important;
      width: 100% !important;
      height: 100vh !important;
      margin: 0 !important;
      padding: 28px 30px 36px !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-start !important;
    }

    .page-head {
      margin: 0 0 14px !important;
      opacity: 0;
      transform: translateY(-18px);
      transition:
        opacity .55s cubic-bezier(.22,.61,.36,1),
        transform .55s cubic-bezier(.22,.61,.36,1);
    }

    .page-head.show {
      opacity: 1;
      transform: translateY(0);
    }

    .eyebrow {
      color: #C9A27E !important;
      font-weight: 850 !important;
      letter-spacing: .14em !important;
      margin-bottom: 8px !important;
    }

    h1 {
      color: #463F3A !important;
      font-size: 31px !important;
      line-height: 1.14 !important;
      font-weight: 950 !important;
      margin: 0 0 8px !important;
    }

    .sub {
      color: #6B625B !important;
      font-size: 13.5px !important;
      font-weight: 650 !important;
    }

    .modebar {
      margin: 10px 0 12px !important;
      opacity: 0;
      transform: translateY(-10px);
      transition:
        opacity .45s cubic-bezier(.22,.61,.36,1),
        transform .45s cubic-bezier(.22,.61,.36,1);
    }

    .modebar.show {
      opacity: 1;
      transform: translateY(0);
    }

    .stage-outer {
      flex: 1 !important;
      margin-top: 0 !important;
      opacity: 0;
      transform: translateY(24px);
      transition:
        opacity .62s cubic-bezier(.22,.61,.36,1),
        transform .62s cubic-bezier(.22,.61,.36,1);
    }

    .stage-outer.show {
      opacity: 1;
      transform: translateY(0);
    }

    .stage {
      transform-origin: top center !important;
    }

    .row {
      gap: 18px !important;
      justify-content: center !important;
      transform: translateX(100px) !important;
    }

    .col {
      background:
        linear-gradient(145deg, rgba(250,246,240,.88), rgba(241,232,222,.68)) !important;
      border-width: 1px !important;
      border-color: rgba(216,202,189,.88) !important;
      border-radius: 28px !important;
      box-shadow:
        0 22px 54px rgba(70,63,58,.10),
        inset 0 0 0 1px rgba(255,255,255,.36) !important;
      opacity: 0 !important;
      transform: translateY(34px) scale(.985) !important;
      transition:
        opacity .52s cubic-bezier(.22,.61,.36,1),
        transform .52s cubic-bezier(.22,.61,.36,1),
        box-shadow .3s ease !important;
      pointer-events: auto !important;
    }

    .col.show {
      opacity: 1 !important;
      transform: translateY(0) scale(1) !important;
    }

    .col:hover {
      box-shadow:
        0 26px 64px rgba(70,63,58,.13),
        inset 0 0 0 1px rgba(255,255,255,.42) !important;
    }

    .col > .title {
      font-size: 13.5px !important;
      font-weight: 950 !important;
      color: #463F3A !important;
    }

    .sec {
      border-width: 1px !important;
      background: rgba(250,246,240,.58) !important;
      border-color: rgba(216,202,189,.78) !important;
      border-radius: 18px !important;
    }

    .box {
      border-radius: 12px !important;
      border: 1px solid rgba(216,202,189,.78) !important;
      background: rgba(250,246,240,.78) !important;
      color: #463F3A !important;
    }

    .lstmBox {
      border-radius: 18px !important;
      border: 1px solid rgba(122,95,176,.35) !important;
      background: rgba(122,95,176,.10) !important;
    }

    .catFinal {
      opacity: 1 !important;
    }

    .qval {
      border-radius: 12px !important;
      background: rgba(250,246,240,.74) !important;
    }

    .avBox {
      border-radius: 18px !important;
      background:
        linear-gradient(to right, transparent calc(50% - 1px), rgba(216,202,189,.85) calc(50% - 1px), rgba(216,202,189,.85) calc(50% + 1px), transparent calc(50% + 1px)),
        linear-gradient(to bottom, transparent calc(50% - 1px), rgba(216,202,189,.85) calc(50% - 1px), rgba(216,202,189,.85) calc(50% + 1px), transparent calc(50% + 1px)),
        rgba(250,246,240,.70) !important;
    }

    .switch {
      box-shadow: 0 8px 22px rgba(70,63,58,.10);
    }
  `;
}

function collectRevealItems(doc) {
  revealItems = [
    doc.querySelector('.colInput'),
    doc.querySelector('.colFeat'),
    doc.querySelector('.colCat'),
    doc.querySelector('.colSAC'),
    doc.querySelector('.colAct')
  ].filter(Boolean);
}

function resetReveal(doc) {
  revealStep = 0;

  collectRevealItems(doc);

  revealItems.forEach(el => {
    el.classList.remove('show');
  });
}

function revealNextBlock() {
  if (!revealItems.length) return false;

  if (revealStep < revealItems.length) {
    revealItems[revealStep].classList.add('show');
    revealStep += 1;
    return true;
  }

  return false;
}

function setupIframeReveal(frame, slideRoot) {
  const doc = getFrameDocument(frame);
  if (!doc || !doc.body) return;

  injectThemeToIframe(doc);
  resetReveal(doc);

  const gsap = window.gsap;
  const loading = slideRoot.querySelector('#frame-loading');
  const hint = slideRoot.querySelector('#iframe-hint');

  const pageHead = doc.querySelector('.page-head');
  const modebar = doc.querySelector('.modebar');
  const stageOuter = doc.querySelector('.stage-outer');

  requestAnimationFrame(() => {
    pageHead?.classList.add('show');
    modebar?.classList.add('show');
    stageOuter?.classList.add('show');
  });

  if (loading) {
    gsap?.to(loading, {
      opacity: 0,
      duration: .32,
      ease: 'power2.out',
      onComplete: () => {
        loading.style.display = 'none';
      }
    });

    if (!gsap) loading.style.display = 'none';
  }

  gsap?.to(frame, {
    opacity: 1,
    scale: 1,
    duration: .52,
    ease: 'power3.out'
  });

  if (!gsap) {
    frame.style.opacity = '1';
    frame.style.transform = 'scale(1)';
  }

  gsap?.to(hint, {
    opacity: 1,
    duration: .35,
    delay: .45,
    ease: 'power3.out'
  });

  if (!doc.body.dataset.lstmRevealBound) {
    doc.body.dataset.lstmRevealBound = '1';

    doc.addEventListener('click', function(e) {
      if (e.target.closest('#modeSwitch')) return;

      const handled = revealNextBlock();

      if (handled) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  isReady = true;
}

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.lstm-embed-slide') || slide;
  const shell = root.querySelector('#iframe-shell');
  const frame = root.querySelector('#lstm-sac-frame');
  const hint = root.querySelector('#iframe-hint');
  const loading = root.querySelector('#frame-loading');

  revealFrame = frame;
  revealItems = [];
  revealStep = 0;
  isReady = false;

  if (loading) {
    loading.style.display = 'flex';
    loading.style.opacity = '1';
  }

  if (frame) {
    frame.style.opacity = '0';
    frame.style.transform = 'scale(.985)';
  }

  if (gsap) {
    gsap.killTweensOf(root.querySelectorAll('*'));

    gsap.set(shell, {
      opacity: 0,
      y: 24
    });

    gsap.set(hint, {
      opacity: 0
    });

    gsap.to(shell, {
      opacity: 1,
      y: 0,
      duration: .62,
      delay: .18,
      ease: 'power3.out'
    });
  } else {
    shell.style.opacity = '1';
    shell.style.transform = 'translateY(0)';
    if (hint) hint.style.opacity = '1';
  }

  if (!frame) return;

  frame.onload = () => {
    setupIframeReveal(frame, root);
  };

  const doc = getFrameDocument(frame);
  if (doc && doc.readyState !== 'loading') {
    setupIframeReveal(frame, root);
  }
}

export function onClick(slide) {
  if (!revealFrame) return false;

  const doc = getFrameDocument(revealFrame);
  if (!doc || !doc.body) return false;

  if (!isReady || !revealItems.length) {
    setupIframeReveal(revealFrame, slide.querySelector('.lstm-embed-slide') || slide);
  }

  const handled = revealNextBlock();

  if (handled) return true;

  return false;
}