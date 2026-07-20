// ─────────────────────────────────────────────────────────────────────────────
// Slide 08 — معماری کلی سامانه پیشنهادی
// Click-through: 5 steps before advancing
//
// NOTE: all text lives in plain HTML divs (not SVG <text>) — matches the
// 07-sac-lstm-why pattern. SVG is used only for the ribbon curves, the
// connecting arrows, and the hub's decorative circle — none of which carry
// text — so there's no bidi/text-anchor ambiguity to fight.
// ─────────────────────────────────────────────────────────────────────────────

export const html = /* html */`
<div class="slide-canvas sa-slide" dir="rtl">

  <!-- Backgrounds -->
  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <!-- Slide number -->

  <!-- ── HEADER ──────────────────────────────────────────────── -->
  <div class="sa-header" id="sa-hdr">
    <span class="obj-eyebrow">۰۸ /  معماری سیستم</span>
    <h2 class="sa-title">معماری کلی سامانه پیشنهادی</h2>
    <div class="sa-rule" id="sa-rule"></div>
  </div>

  <!-- ── DIAGRAM ─────────────────────────────────────────────── -->
  <div class="sa-diagram" id="sa-diagram">

    <!-- Background graphics only — no text anywhere in this SVG -->
    <svg class="sa-svg-bg" viewBox="0 0 1600 700" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="sa-arrhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#6B625B"/>
        </marker>
        <linearGradient id="sa-ribbon-grad" gradientUnits="userSpaceOnUse" x1="1310" y1="0" x2="1000" y2="0">
          <stop offset="0" stop-color="#C9A27E" stop-opacity="0.30"/>
          <stop offset="1" stop-color="#C9A27E" stop-opacity="0.05"/>
        </linearGradient>
        <radialGradient id="sa-hub-grad" cx="35%" cy="30%" r="75%">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#FAF6F0"/>
          <stop offset="100%" stop-color="#EFE6DA"/>
        </radialGradient>
        <filter id="sa-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#463F3A" flood-opacity="0.14"/>
        </filter>
      </defs>

      <!-- faint sonar rings behind the hub -->
      <g opacity=".5">
        <circle cx="1000" cy="258" r="130" fill="none" stroke="#C9A27E" stroke-width="1" opacity=".12"/>
        <circle cx="1000" cy="258" r="175" fill="none" stroke="#C9A27E" stroke-width="1" opacity=".08"/>
        <circle cx="1000" cy="258" r="220" fill="none" stroke="#C9A27E" stroke-width="1" opacity=".05"/>
      </g>

      <!-- 4 tapered flow ribbons, sensors -> hub -->
      <g id="sa-ribbons">
        <path id="sa-ribbon-fill-1" class="sa-ribbon-fill" opacity="0" fill="url(#sa-ribbon-grad)"
          d="M1310,75 C1150,75 1180,199 1046,201 L1046,207 C1182,205 1150,81 1310,83 Z"/>
        <path id="sa-ribbon-fill-2" class="sa-ribbon-fill" opacity="0" fill="url(#sa-ribbon-grad)"
          d="M1310,185 C1150,185 1100,233 1069,235 L1069,241 C1102,239 1150,191 1310,193 Z"/>
        <path id="sa-ribbon-fill-3" class="sa-ribbon-fill" opacity="0" fill="url(#sa-ribbon-grad)"
          d="M1310,295 C1150,295 1102,277 1069,279 L1069,285 C1100,283 1150,301 1310,303 Z"/>
        <path id="sa-ribbon-fill-4" class="sa-ribbon-fill" opacity="0" fill="url(#sa-ribbon-grad)"
          d="M1310,405 C1150,405 1180,317 1046,315 L1046,321 C1182,323 1150,411 1310,413 Z"/>

        <path id="sa-ribbon-1" class="sa-ribbon-line" d="M1310,79 C1150,79 1180,203 1046,203"
          fill="none" stroke="#B3875E" stroke-width="1.6" stroke-dasharray="300" stroke-dashoffset="300" stroke-linecap="round"/>
        <path id="sa-ribbon-2" class="sa-ribbon-line" d="M1310,189 C1150,189 1100,237 1069,237"
          fill="none" stroke="#B3875E" stroke-width="1.6" stroke-dasharray="300" stroke-dashoffset="300" stroke-linecap="round"/>
        <path id="sa-ribbon-3" class="sa-ribbon-line" d="M1310,299 C1150,299 1102,281 1069,281"
          fill="none" stroke="#B3875E" stroke-width="1.6" stroke-dasharray="300" stroke-dashoffset="300" stroke-linecap="round"/>
        <path id="sa-ribbon-4" class="sa-ribbon-line" d="M1310,409 C1150,409 1180,318 1046,318"
          fill="none" stroke="#B3875E" stroke-width="1.6" stroke-dasharray="300" stroke-dashoffset="300" stroke-linecap="round"/>
      </g>

      <!-- Hub decorative circle (label is a separate HTML div on top) -->
      <g id="sa-hub-graphic" style="opacity:0">
        <circle id="sa-hub-pulse" cx="1000" cy="258" r="72" fill="none" stroke="#C9A27E" stroke-width="1.5"/>
        <circle cx="1000" cy="258" r="64" fill="url(#sa-hub-grad)" stroke="#B3875E" stroke-width="2.4" filter="url(#sa-shadow)"/>
      </g>

      <!-- Arrows -->
      <path id="sa-arr-1" d="M 926 259 H 862" stroke="#6B625B" stroke-width="2.4"
        stroke-dasharray="80" stroke-dashoffset="80" marker-end="url(#sa-arrhead)"/>
      <path id="sa-arr-2" d="M 555 259 H 448" stroke="#6B625B" stroke-width="2.4"
        stroke-dasharray="120" stroke-dashoffset="120" marker-end="url(#sa-arrhead)"/>
    </svg>

    <!-- ═══ HTML overlay — all text lives here ═══ -->

    <div class="sa-sensor-count" id="sa-sensor-count" style="opacity:0">۴ منبع حسی مستقل</div>

    <!-- 4 sensor cards -->
    <div class="sa-sensor-card" id="sa-sensor-1" style="opacity:0;left:1310px;top:40px">
      <div class="sa-chip-text">
        <div class="sa-chip-title">دوربین استریو</div>
        <div class="sa-chip-sub">تخمین عمق و هدف</div>
      </div>
      <div class="sa-chip-icon">
        <svg viewBox="0 0 40 40"><rect x="9" y="12" width="22" height="16" rx="3" fill="none" stroke="#B3875E" stroke-width="2"/><circle cx="20" cy="20" r="5.5" fill="none" stroke="#B3875E" stroke-width="2"/><rect x="25" y="8" width="6" height="5" rx="1.5" fill="#B3875E"/></svg>
      </div>
    </div>

    <div class="sa-sensor-card" id="sa-sensor-2" style="opacity:0;left:1310px;top:150px">
      <div class="sa-chip-text">
        <div class="sa-chip-title">تشخیص هدف AprilTag</div>
        <div class="sa-chip-sub">موقعیت‌یابی دقیق هدف</div>
      </div>
      <div class="sa-chip-icon">
        <svg viewBox="0 0 40 40"><rect x="8" y="8" width="24" height="24" fill="none" stroke="#B3875E" stroke-width="2"/><circle cx="13" cy="13" r="1.7" fill="#B3875E"/><circle cx="27" cy="13" r="1.7" fill="#B3875E"/><circle cx="13" cy="27" r="1.7" fill="#B3875E"/><circle cx="27" cy="27" r="1.7" fill="#B3875E"/><rect x="17" y="17" width="6" height="6" fill="#B3875E"/></svg>
      </div>
    </div>

    <div class="sa-sensor-card" id="sa-sensor-3" style="opacity:0;left:1310px;top:260px">
      <div class="sa-chip-text">
        <div class="sa-chip-title">ردیابی عابر YOLO</div>
        <div class="sa-chip-sub">تشخیص پویا و مسیر عابران</div>
      </div>
      <div class="sa-chip-icon">
        <svg viewBox="0 0 40 40"><rect x="7" y="10" width="24" height="24" rx="2" fill="none" stroke="#B3875E" stroke-width="1.6" stroke-dasharray="2.5 2.5"/><circle cx="18" cy="17" r="3.2" fill="#B3875E"/><path d="M11,27 Q18,21 25,27 L25,34 L11,34 Z" fill="#B3875E" opacity=".85"/></svg>
      </div>
    </div>

    <div class="sa-sensor-card" id="sa-sensor-4" style="opacity:0;left:1310px;top:370px">
      <div class="sa-chip-text">
        <div class="sa-chip-title">حسگرهای فراصوت ×۵</div>
        <div class="sa-chip-sub">پوشش نزدیک‌برد و ایمنی</div>
      </div>
      <div class="sa-chip-icon">
        <svg viewBox="0 0 40 40"><path d="M12,20 q7,-17 14,0 M12,20 q7,17 14,0" fill="none" stroke="#B3875E" stroke-width="1.4" opacity=".65"/><path d="M16,20 q3.5,-9 7,0 M16,20 q3.5,9 7,0" fill="none" stroke="#B3875E" stroke-width="1.9"/><circle cx="19.5" cy="20" r="2.8" fill="#B3875E"/></svg>
      </div>
    </div>

    <!-- Fusion hub label -->
    <div class="sa-hub" id="sa-hub" style="opacity:0;left:925px;top:183px">
      <div class="sa-hub-title">بردار مشاهده</div>
      <div class="sa-hub-eq" dir="ltr">o<sub>t</sub> → s<sub>t</sub></div>
    </div>

    <!-- Decision block -->
    <div class="sa-decision" id="sa-decision" style="opacity:0;left:555px;top:115px;width:305px;height:290px">
      <div class="sa-box-accent"></div>
      <div class="sa-box-title">لایهٔ تصمیم‌گیری</div>
      <div class="sa-box-eyebrow sa-eyebrow-teal" dir="ltr">RL DECISION · CORE CONTRIBUTION</div>
      <div class="sa-hr"></div>

      <div class="sa-lstm-chip" id="sa-lstm-chip">
        <div class="sa-chip-text">
          <div class="sa-chip-title">سیاست LSTM-SAC</div>
          <div class="sa-eq-line" dir="ltr">z<sub>t</sub> = concat(14D, LSTM 64) → 78D</div>
        </div>
        <div class="sa-chip-icon">
          <svg viewBox="0 0 40 40">
            <g stroke="#5E8483" stroke-width="1.4">
              <line x1="10" y1="12" x2="20" y2="9"/><line x1="10" y1="12" x2="20" y2="20"/><line x1="10" y1="12" x2="20" y2="30"/>
              <line x1="10" y1="20" x2="20" y2="9"/><line x1="10" y1="20" x2="20" y2="20"/><line x1="10" y1="20" x2="20" y2="30"/>
              <line x1="10" y1="28" x2="20" y2="9"/><line x1="10" y1="28" x2="20" y2="20"/><line x1="10" y1="28" x2="20" y2="30"/>
              <line x1="20" y1="20" x2="30" y2="20"/>
            </g>
            <circle cx="10" cy="12" r="3" fill="#5E8483"/><circle cx="10" cy="20" r="3" fill="#5E8483"/><circle cx="10" cy="28" r="3" fill="#5E8483"/>
            <circle cx="20" cy="9" r="2.6" fill="#5E8483"/><circle cx="20" cy="20" r="2.6" fill="#5E8483"/><circle cx="20" cy="30" r="2.6" fill="#5E8483"/>
            <circle cx="30" cy="20" r="3" fill="#5E8483"/>
          </svg>
        </div>
      </div>

      <div class="sa-shield-chip" id="sa-shield-chip">
        <div class="sa-chip-text">
          <div class="sa-chip-title">سپر ایمنی غیرفعال</div>
          <div class="sa-chip-sub">محدودسازی سرعت بر پایهٔ فاصله</div>
        </div>
        <div class="sa-chip-icon">
          <svg viewBox="0 0 40 40"><path d="M20,8 L31,13 V25 C31,33 26,38 20,41 C14,38 9,33 9,25 V13 Z" fill="none" stroke="#5E8483" stroke-width="2"/><path d="M14,23 L18,27 L27,17" fill="none" stroke="#5E8483" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>

      <div class="sa-hr"></div>
      <div class="sa-out-line" id="sa-out-line" dir="ltr">OUTPUT → a<sub>t</sub> = (v<sub>t</sub>, ω<sub>t</sub>)</div>
    </div>

    <!-- Control block -->
    <div class="sa-control" id="sa-control" style="opacity:0;left:215px;top:150px;width:225px;height:220px">
      <div class="sa-box-title" style="font-size:19px">لایهٔ کنترل</div>
      <div class="sa-box-eyebrow sa-eyebrow-accent" dir="ltr">ACTUATION</div>
      <div class="sa-scooter-icon">
        <svg viewBox="0 0 100 70" stroke="#9C8B78" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6,52 H94"/>
          <path d="M14,52 L14,30 Q14,22 24,22 H58"/>
          <path d="M58,10 L58,26"/>
          <path d="M50,10 H66"/>
          <circle cx="22" cy="60" r="9" fill="#FAF6F0"/>
          <circle cx="86" cy="60" r="9" fill="#FAF6F0"/>
          <circle cx="22" cy="60" r="2.6" fill="#9C8B78" stroke="none"/>
          <circle cx="86" cy="60" r="2.6" fill="#9C8B78" stroke="none"/>
        </svg>
      </div>
      <div class="sa-chip-sub">سینماتیک رانش لغزشی</div>
      <div class="sa-chip-sub">اعمال فرمان به ۴ موتور</div>
    </div>

  </div>

  <!-- ── BOTTOM NOTE ─────────────────────────────────────────── -->
  <div class="sa-bottom" id="sa-bottom" style="opacity:0">
    همجوشی چهار جریان حسی مستقل → سیاست <strong>LSTM-SAC</strong> با <strong>سپر ایمنی غیرفعال</strong>
    → فرمان حرکتی برای رانش لغزشی
    <span class="sa-bottom-arrow">← اسلاید بعدی</span>
  </div>

</div>

<style>
/* ── Base ──────────────────────────────────────────────────── */
.sa-slide {
  background: var(--bg);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}
.sa-num {
  position: absolute; top: 30px; left: 48px;
  font-size: 11px; letter-spacing: .22em;
  color: var(--accent); opacity: .5; font-weight: 600;
}

/* ── Header ─────────────────────────────────────────────────── */
.sa-header { position: absolute; top: 36px; right: 52px; left: 52px; opacity: 0; }
.sa-tag {
  display: inline-block; font-size: 11px; letter-spacing: .2em;
  font-weight: 700; color: var(--primary); margin-bottom: 7px; text-transform: uppercase;
}
.sa-title { margin: 0 0 12px; font-size: 27px; font-weight: 800; color: var(--text); }
.sa-rule {
  height: 2px; width: 0;
  background: linear-gradient(90deg, var(--primary) 0%, var(--secondary) 55%, transparent 100%);
  border-radius: 2px;
}

/* ── Diagram container — SVG bg + HTML overlay share one coordinate frame ── */
.sa-diagram {
  position: absolute; top: 150px; left: 0; width: 1600px; height: 700px;
}
.sa-svg-bg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }

.sa-sensor-count {
  position: absolute; top: 8px; left: 50px;
  font-size: 13px; font-weight: 700; letter-spacing: .04em; color: var(--secondary);
}

/* ── Sensor / chip cards ──────────────────────────────────────── */
.sa-sensor-card {
  position: absolute; width: 250px; height: 78px;
  background: var(--paper, #FAF6F0); border: 1.6px solid var(--secondary);
  border-radius: 15px; box-shadow: 0 8px 18px rgba(70,63,58,0.10);
  display: flex; align-items: center; gap: 12px; padding: 0 14px;
  box-sizing: border-box;
}
.sa-chip-text { flex: 1; min-width: 0; text-align: right; }
.sa-chip-title { font-weight: 700; font-size: 14.5px; color: var(--text); }
.sa-chip-sub   { font-weight: 400; font-size: 11.5px; color: var(--muted); margin-top: 2px; }
.sa-chip-icon  {
  flex-shrink: 0; width: 38px; height: 38px; border-radius: 50%;
  background: rgba(201,162,126,0.14); display: flex; align-items: center; justify-content: center;
}
.sa-chip-icon svg { width: 26px; height: 26px; }

/* ── Fusion hub ───────────────────────────────────────────────── */
.sa-hub {
  position: absolute; width: 150px; height: 150px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; gap: 4px;
}
.sa-hub-title { font-weight: 700; font-size: 15px; color: var(--text); }
.sa-hub-eq {
  font-size: 14px; font-weight: 700; color: var(--primary);
}

/* ── Decision / control boxes ────────────────────────────────── */
.sa-decision, .sa-control {
  position: absolute; box-sizing: border-box;
  background: var(--paper, #FAF6F0); border-radius: 20px;
  box-shadow: 0 10px 24px rgba(70,63,58,0.12);
  padding: 20px 22px; text-align: right;
}
.sa-decision { border: 3px solid var(--primary); background: linear-gradient(rgba(125,157,156,0.07),rgba(125,157,156,0.07)), var(--paper, #FAF6F0); }
.sa-control  { border: 2.6px solid var(--accent); background: linear-gradient(rgba(183,169,154,0.08),rgba(183,169,154,0.08)), var(--paper, #FAF6F0); }

.sa-box-accent {
  position: absolute; top: 0; right: 0; bottom: 0; width: 9px;
  background: #5E8483; border-radius: 0 20px 20px 0;
}
.sa-box-title { font-weight: 800; font-size: 21px; color: var(--text); }
.sa-box-eyebrow {
  font-size: 11px; font-weight: 700;
  letter-spacing: .08em; margin-top: 3px;
}
.sa-eyebrow-teal   { color: #5E8483; }
.sa-eyebrow-accent { color: #9C8B78; }

.sa-hr { height: 1px; background: var(--edge); margin: 12px 0; }

.sa-lstm-chip, .sa-shield-chip {
  display: flex; align-items: center; gap: 12px; padding: 10px 12px;
  border-radius: 12px; margin-bottom: 10px; box-sizing: border-box;
}
.sa-lstm-chip   { background: #fff; border: 1.6px solid var(--primary); }
.sa-shield-chip { background: #fff; border: 1.4px solid var(--edge); }
.sa-lstm-chip .sa-chip-icon, .sa-shield-chip .sa-chip-icon {
  background: rgba(125,157,156,0.13);
}
.sa-lstm-chip .sa-chip-icon svg, .sa-shield-chip .sa-chip-icon svg { width: 28px; height: 28px; }
.sa-eq-line {
  font-size: 12px; font-weight: 700;
  color: var(--primary); margin-top: 3px;
}
.sa-out-line {
  font-size: 12.5px; font-weight: 600; color: var(--muted);
  text-align: left;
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

.sa-scooter-icon { margin: 10px 0 8px; }
.sa-scooter-icon svg { width: 96px; height: auto; }
.sa-control .sa-chip-sub { font-size: 12.5px; margin-top: 4px; }

/* ── Bottom ─────────────────────────────────────────────────── */
.sa-bottom {
  position: absolute; bottom: 28px; left: 52px; right: 52px;
  text-align: center; font-size: 13.5px; color: var(--muted);
  background: rgba(232,221,210,0.35); border: 1px solid var(--edge);
  border-radius: 8px; padding: 10px 20px;
}
.sa-bottom strong { color: var(--text); }
.sa-bottom-arrow { margin-right: 14px; color: var(--primary); font-weight: 700; font-size: 12px; }
</style>
`;

// ── State ──────────────────────────────────────────────────────────────────────
let _step = 0;
let _pulseTween = null;

// ── animate(): reset + auto header ────────────────────────────────────────────
export function animate(slide) {
  const gsap = window.gsap;
  if (!gsap) return;

  _step = 0;

  if (_pulseTween) { _pulseTween.kill(); _pulseTween = null; }
  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(slide.querySelectorAll(
    '#sa-sensor-1,#sa-sensor-2,#sa-sensor-3,#sa-sensor-4,#sa-sensor-count,' +
    '.sa-ribbon-fill,#sa-hub-graphic,#sa-hub,#sa-arr-1,#sa-arr-2,#sa-decision,' +
    '#sa-lstm-chip,#sa-shield-chip,#sa-out-line,#sa-control,#sa-bottom'
  ), { opacity: 0 });

  gsap.set(slide.querySelectorAll('.sa-sensor-card'), { scale: 0.85, transformOrigin: '50% 50%' });
  gsap.set(slide.querySelector('#sa-hub-graphic'), { scale: 0.7, transformOrigin: '1000px 258px' });
  gsap.set(slide.querySelector('#sa-hub'), { scale: 0.7, transformOrigin: '50% 50%' });
  gsap.set(slide.querySelectorAll('.sa-ribbon-line'), { strokeDashoffset: 300 });
  gsap.set(slide.querySelector('#sa-arr-1'), { strokeDashoffset: 80 });
  gsap.set(slide.querySelector('#sa-arr-2'), { strokeDashoffset: 120 });
  gsap.set(slide.querySelector('#sa-decision'), { scale: 0.94, transformOrigin: '0% 50%' });
  gsap.set(slide.querySelector('#sa-control'), { scale: 0.94, transformOrigin: '100% 50%' });
  gsap.set(slide.querySelector('#sa-rule'), { width: 0 });

  const hdr = slide.querySelector('#sa-hdr');
  gsap.set(hdr, { opacity: 0, y: -12 });

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  tl.to(hdr, { opacity: 1, y: 0, duration: 0.55 }, 0.1)
    .to(slide.querySelector('#sa-rule'), { width: '100%', duration: 0.7, ease: 'power3.out' }, 0.35);
}

// ── onClick(): step-by-step reveal ────────────────────────────────────────────
export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap) return false;

  _step++;

  switch (_step) {

    // ── Step 1: 4 sensor cards stagger in ──────────────────────────────────
    case 1: {
      const tl = gsap.timeline();
      tl.to('#sa-sensor-count', { opacity: 1, duration: 0.3 })
        .to(['#sa-sensor-1', '#sa-sensor-2', '#sa-sensor-3', '#sa-sensor-4'], {
          opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.8)', stagger: 0.12,
        }, '-=0.1');
      return true;
    }

    // ── Step 2: ribbons draw in, hub pops in and starts pulsing ────────────
    case 2: {
      const tl = gsap.timeline();
      tl.to('.sa-ribbon-line', { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut', stagger: 0.1 })
        .to('.sa-ribbon-fill', { opacity: 1, duration: 0.5, stagger: 0.1 }, '-=0.6')
        .to('#sa-hub-graphic', { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '-=0.15')
        .to('#sa-hub', { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2)' }, '-=0.4');

      tl.call(() => {
        _pulseTween = gsap.to(slide.querySelector('#sa-hub-pulse'), {
          attr: { r: 92 }, opacity: 0.15, duration: 1.5, ease: 'sine.out',
          repeat: -1, repeatDelay: 0.3,
          onRepeat: () => gsap.set(slide.querySelector('#sa-hub-pulse'), { attr: { r: 72 }, opacity: 0.55 }),
        });
      });
      return true;
    }

    // ── Step 3: arrow -> decision box -> LSTM-SAC + shield chips ───────────
    case 3: {
      const tl = gsap.timeline();
      tl.to('#sa-arr-1', { strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut' })
        .to('#sa-decision', { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.1')
        .to('#sa-lstm-chip', { opacity: 1, duration: 0.35 }, '-=0.05')
        .to('#sa-shield-chip', { opacity: 1, duration: 0.35 }, '-=0.1')
        .to('#sa-out-line', { opacity: 1, duration: 0.3 }, '-=0.05');
      return true;
    }

    // ── Step 4: arrow -> control box + scooter kinematics ──────────────────
    case 4: {
      const tl = gsap.timeline();
      tl.to('#sa-arr-2', { strokeDashoffset: 0, duration: 0.4, ease: 'power2.inOut' })
        .to('#sa-control', { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '-=0.1');
      return true;
    }

    // ── Step 5: bottom summary note ─────────────────────────────────────────
    case 5: {
      gsap.to('#sa-bottom', { opacity: 1, duration: 0.45, ease: 'power2.out' });
      return true;
    }

    // ── Done ───────────────────────────────────────────────────────────────
    default:
      return false;
  }
}