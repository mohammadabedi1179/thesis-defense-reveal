let _step = 0;

let _encTween = null;
let _shieldMoveTimer = null;
let _shieldClockTimer = null;
let _shieldElapsedSec = 0;

const SHIELD_SLOTS = [
  { left: 50, top: 50, penalty: '×2.4', zone: 'danger' },
  { left: 62, top: 43, penalty: '×1.6', zone: 'warn' },
  { left: 71, top: 31, penalty: '×1.0', zone: 'safe' },
  { left: 39, top: 37, penalty: '×1.6', zone: 'warn' },
  { left: 30, top: 28, penalty: '×1.0', zone: 'safe' },
  { left: 47, top: 57, penalty: '×2.4', zone: 'danger' },
];

export const html = /* html */ `
<div class="slide-canvas p9-slide" dir="rtl" data-active="default">
  <div class="soft-grid"></div>
  <div class="p9-num">۰۹</div>

  <div class="p9-header" id="p9-header">
    <span class="p9-tag">ساخت مشاهده عامل</span>
    <h2 class="p9-title">نمایش فشرده محیط برای عامل</h2>
  </div>

  <!-- Main observation dictionary -->
  <div class="obs-formula" id="obs-formula" dir="ltr">
    O<sub>t</sub> = { s<sub>t</sub><sup>fixed</sup> , O<sub>t</sub><sup>obstacles</sup> }
  </div>

  <!-- connector lines -->
  <svg class="obs-links" viewBox="0 0 1600 900" preserveAspectRatio="none">
    <path id="obs-link-right" class="obs-link-path" d="M800,168 C870,190 1010,220 1180,290"></path>
    <path id="obs-link-left"  class="obs-link-path" d="M800,168 C730,190 590,220 420,290"></path>
  </svg>

  <div class="p9-stage" id="p9-stage">

    <!-- LEFT: obstacle matrix -->
    <div class="obstacle-panel panel" id="obstacle-panel">
      <div class="panel-head">
        <span>ماتریس موانع</span>
        <strong dir="ltr">O<sub>t</sub> ∈ R<sup>10×5</sup></strong>
      </div>

      <div class="obstacle-card" data-view="obstacles">
        <b>تا ۱۰ مانع نزدیک</b>
        <small>هر مانع با پنج ویژگی توصیف می‌شود</small>

        <div class="matrix-mini" dir="ltr">
          <span>x<sub>i</sub></span>
          <span>y<sub>i</sub></span>
          <span>d<sub>i</sub></span>
          <span>v<sub>x</sub><sup>rel</sup></span>
          <span>v<sub>y</sub><sup>rel</sup></span>
        </div>
      </div>
    </div>

    <!-- CENTER: dynamic viewport -->
    <div class="viewport" id="viewport">
      <div class="viewport-label">Dynamic Observation View</div>

      <!-- default -->
      <div class="view view-default">
        <div class="idle-observation">
          <div class="idle-orbit"></div>
          <div class="idle-core" dir="ltr">Observation</div>
          <div class="idle-dot d1"></div>
          <div class="idle-dot d2"></div>
          <div class="idle-dot d3"></div>
          <div class="idle-dot d4"></div>
        </div>
      </div>

      <!-- 1. goal -->
      <div class="view view-goal">
        <div class="goal-scene">
          <div class="goal-road"></div>
          <div class="goal-lane"></div>

          <div class="goal-track">
            <div class="goal-bbox"></div>
            <div class="goal-target"></div>
          </div>
        </div>
      </div>

      <!-- 2. robot / encoder -->
      <div class="view view-robot">
        <div class="wheel-stage">
          <div class="wheel-rig">
            <div class="wheel"></div>
            <div class="wheel-hub"></div>
            <div class="encoder-sensor"></div>
            <div class="encoder-beam"></div>
          </div>

          <div class="encoder-info">
            <div class="encoder-row">
              <span>پالس انکودر</span>
              <strong id="p9-enc-count" dir="ltr">0</strong>
            </div>
            <div class="encoder-formula" dir="ltr">
              ΔN / Δt → ω<sub>wheel</sub> → v
            </div>
          </div>
        </div>
      </div>

      <!-- 3. ultrasonic -->
      <div class="view view-ultrasonic">
        <div class="ultra-stage">
          <div class="ultra-arc a1"></div>
          <div class="ultra-arc a2"></div>
          <div class="ultra-arc a3"></div>
          <div class="ultra-arc a4"></div>
          <div class="ultra-arc a5"></div>
          <div class="ultra-arc a6"></div>

          <div class="ultra-axis-line"></div>

          <div class="ultra-meter-axis" dir="ltr">
            <span class="m05">۰.۵ m</span>
            <span class="m10">۱.۰ m</span>
            <span class="m15">۱.۵ m</span>
            <span class="m20">۲.۰ m</span>
            <span class="m25">۲.۵ m</span>
            <span class="m30">۳.۰ m</span>
          </div>

          <div class="ultra-sweep"></div>
          <div class="ultra-center">اسکوتر</div>
        </div>
      </div>

      <!-- 4. previous command -->
      <div class="view view-command">
        <div class="command-stage">
          <div class="memory-chip" dir="ltr">a<sub>t-1</sub></div>

          <div class="command-lane lane-v">
            <span dir="ltr">v<sub>t-1</sub></span>
            <div class="command-bar">
              <div class="command-fill fill-v"></div>
            </div>
            <strong dir="ltr">0.62</strong>
          </div>

          <div class="command-lane lane-w">
            <span dir="ltr">ω<sub>t-1</sub></span>
            <div class="command-bar">
              <div class="command-fill fill-w"></div>
            </div>
            <strong dir="ltr">0.18</strong>
          </div>

          <div class="command-flow">
            <div class="flow-node n1"></div>
            <div class="flow-node n2"></div>
            <div class="flow-node n3"></div>
            <div class="flow-arrow"></div>
            <div class="flow-chip">حافظه فرمان قبلی</div>
          </div>
        </div>
      </div>

      <!-- 5. shield -->
      <div class="view view-shield">
        <div class="shield-stage">
          <div class="shield-grid"></div>

          <div class="shield-zone zone-safe"></div>
          <div class="shield-zone zone-warn"></div>
          <div class="shield-zone zone-danger"></div>

          <div class="shield-scooter">اسکوتر</div>
          <div class="shield-obstacle zone-warn" id="shield-obstacle"></div>

          <div class="shield-hud">
            <div class="shield-box">
              <span>زمان مداخله</span>
              <strong id="shield-stopwatch" dir="ltr">00:00</strong>
            </div>
            <div class="shield-box">
              <span>ضریب جریمه</span>
              <strong id="shield-penalty" dir="ltr">×1.6</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- 6. Obstacles + detailed LSTM -->
      <div class="view view-obstacles">
        <div class="obstacles-stage">

          <div class="lstm-board">
            <svg class="lstm-svg" viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg">

              <!-- input sequence tokens -->
              <g class="lstm-input-tokens">
                <rect x="24"  y="76" width="70" height="36" rx="12"/>
                <rect x="24"  y="122" width="70" height="36" rx="12"/>
                <text x="59" y="99" text-anchor="middle">O<tspan baseline-shift="sub">t-1</tspan></text>
                <text x="59" y="145" text-anchor="middle">O<tspan baseline-shift="sub">t</tspan></text>
              </g>

              <!-- cell-state highway -->
              <path class="lstm-cell-line" d="M 126 44 H 644"/>
              <circle class="cell-op op-forget" cx="222" cy="44" r="13"/>
              <circle class="cell-op op-update" cx="412" cy="44" r="13"/>
              <text class="op-symbol" x="222" y="49" text-anchor="middle">×</text>
              <text class="op-symbol" x="412" y="49" text-anchor="middle">+</text>

              <!-- hidden-state highway -->
              <path class="lstm-hidden-line" d="M 126 154 H 644"/>

              <!-- LSTM cell body -->
              <rect class="lstm-shell" x="144" y="68" width="440" height="74" rx="22"/>

              <!-- gates -->
              <g class="gate gate-f">
                <rect x="170" y="84" width="74" height="42" rx="13"/>
                <text x="207" y="110" text-anchor="middle">f</text>
              </g>

              <g class="gate gate-i">
                <rect x="262" y="84" width="74" height="42" rx="13"/>
                <text x="299" y="110" text-anchor="middle">i</text>
              </g>

              <g class="gate gate-g">
                <rect x="354" y="84" width="74" height="42" rx="13"/>
                <text x="391" y="110" text-anchor="middle">g</text>
              </g>

              <g class="gate gate-o">
                <rect x="446" y="84" width="74" height="42" rx="13"/>
                <text x="483" y="110" text-anchor="middle">o</text>
              </g>

              <!-- internal connections -->
              <path class="lstm-inner-link" d="M94 94 H170"/>
              <path class="lstm-inner-link" d="M94 140 C150 140, 180 124, 262 105"/>
              <path class="lstm-inner-link" d="M336 105 H354"/>
              <path class="lstm-inner-link" d="M428 105 H446"/>
              <path class="lstm-inner-link" d="M520 105 C570 105, 590 130, 644 154"/>

              <!-- recurrent feedback loop -->
              <path class="lstm-recurrent" d="M 534 72 C 548 20, 184 20, 198 72"/>

              <!-- output embedding -->
              <g class="lstm-output">
                <rect x="626" y="126" width="76" height="54" rx="17"/>
                <text x="664" y="149" text-anchor="middle">h<tspan baseline-shift="sub">t</tspan></text>
                <text x="664" y="168" text-anchor="middle">embed</text>
              </g>

              <!-- animated pulses -->
              <circle class="lstm-pulse main" r="4"/>
              <circle class="lstm-pulse cell" r="4"/>
              <circle class="lstm-pulse hidden" r="3.5"/>

              <!-- labels -->
              <text class="lstm-board-label" x="146" y="28">cell state</text>
              <text class="lstm-board-label" x="146" y="176">hidden state</text>
              <text class="lstm-title-svg" x="360" y="22" text-anchor="middle">Obstacle Sequence Encoder</text>
            </svg>
          </div>

          <div class="obs-track t1">
            <div class="obs-bbox"></div>
            <div class="obs-person"></div>
          </div>

          <div class="obs-track t2">
            <div class="obs-bbox"></div>
            <div class="obs-person"></div>
          </div>

          <div class="obs-track t3">
            <div class="obs-bbox"></div>
            <div class="obs-person"></div>
          </div>

        </div>
      </div>
    </div>

    <!-- RIGHT: fixed vector -->
    <div class="fixed-panel panel" id="fixed-panel">
      <div class="panel-head">
        <span>بردار ثابت</span>
        <strong dir="ltr">s<sub>t</sub><sup>fixed</sup> ∈ R<sup>15</sup></strong>
      </div>

      <div class="feature-card" data-view="goal">
        <b>هدف</b>
        <small>فاصله، زاویه و سرعت نسبی هدف</small>
      </div>

      <div class="feature-card" data-view="robot">
        <b>ربات</b>
        <small>سرعت چرخ از انکودر و وضعیت حرکتی</small>
      </div>

      <div class="feature-card" data-view="ultrasonic">
        <b>فراصوت</b>
        <small>فاصله موانع پیرامون اسکوتر</small>
      </div>

      <div class="feature-card" data-view="command">
        <b>فرمان قبلی</b>
        <small>حافظه عمل قبلی برای پیوستگی تصمیم</small>
      </div>

      <div class="feature-card" data-view="shield">
        <b>سپر ایمنی</b>
        <small>ناحیه خطر، زمان مداخله و ضریب جریمه</small>
      </div>
    </div>
  </div>

  <div class="p9-hint p9-click-hint" id="p9-click-hint">click to reveal</div>
  <div class="p9-hint p9-hover-hint" id="p9-hover-hint">hover over the blocks</div>
</div>

<style>
.p9-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 45%, rgba(125,157,156,.16), transparent 32%),
    radial-gradient(circle at 18% 82%, rgba(201,162,126,.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.soft-grid {
  position: absolute;
  inset: 0;
  opacity: .45;
  background-image:
    linear-gradient(to right, rgba(232,221,210,.62) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,.62) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.p9-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent);
  opacity: .55;
  font-weight: 700;
}

.p9-header {
  position: absolute;
  top: 38px;
  right: 62px;
  left: 62px;
  z-index: 20;
  text-align: right;
  opacity: 0;
}

.p9-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.70);
  font-size: 12px;
  font-weight: 850;
}

.p9-title {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 43px;
  line-height: 1.14;
  font-weight: 950;
}

.obs-formula {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 12px 28px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.88);
  background: rgba(250,246,240,.92);
  color: #463F3A;
  font-size: 24px;
  font-weight: 950;
  box-shadow: 0 16px 36px rgba(70,63,58,.10);
  opacity: 0;
  z-index: 30;
  white-space: nowrap;
}

.obs-links {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 1;
  z-index: 12;
}

.obs-link-path {
  fill: none;
  stroke: rgba(183,169,154,.9);
  stroke-width: 2.4;
  stroke-dasharray: 6 8;
  stroke-linecap: round;
  opacity: 0;
}

.p9-stage {
  position: absolute;
  left: 62px;
  right: 62px;
  top: 270px;
  height: 470px;
  opacity: 0;
  pointer-events: none;
}

.panel {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 278px;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.86);
  background: linear-gradient(145deg, rgba(250,246,240,.86), rgba(241,232,222,.66));
  box-shadow: 0 22px 54px rgba(70,63,58,.10);
  padding: 18px;
}

.fixed-panel { right: 0; }
.obstacle-panel { left: 0; }

.panel-head {
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(216,202,189,.72);
  margin-bottom: 14px;
}

.panel-head span {
  display: block;
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
}

.panel-head strong {
  display: block;
  margin-top: 6px;
  color: #463F3A;
  font-size: 18px;
  font-weight: 950;
}

.feature-card,
.obstacle-card {
  border-radius: 20px;
  border: 1px solid rgba(216,202,189,.78);
  background: rgba(250,246,240,.64);
  padding: 13px 14px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: .25s ease;
}

.feature-card:hover,
.obstacle-card:hover,
.feature-card.active,
.obstacle-card.active {
  transform: scale(1.035);
  background: rgba(250,246,240,.96);
  box-shadow: 0 14px 34px rgba(70,63,58,.12);
  border-color: rgba(125,157,156,.42);
}

.feature-card b,
.obstacle-card b {
  display: block;
  color: #463F3A;
  font-size: 15px;
  font-weight: 950;
}

.feature-card small,
.obstacle-card small {
  display: block;
  margin-top: 5px;
  color: #6B625B;
  font-size: 11.5px;
  font-weight: 720;
  line-height: 1.45;
}

.matrix-mini {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.matrix-mini span {
  padding: 5px 8px;
  border-radius: 999px;
  background: rgba(201,162,126,.12);
  color: #6B625B;
  font-size: 11px;
  font-weight: 850;
}

.viewport {
  position: absolute;
  right: 310px;
  left: 310px;
  top: 0;
  bottom: 0;
  border-radius: 34px;
  border: 1px solid rgba(125,157,156,.34);
  background: #171c20;
  overflow: hidden;
  box-shadow: 0 26px 70px rgba(70,63,58,.18);
}

.viewport-label {
  position: absolute;
  top: 16px;
  left: 20px;
  color: rgba(250,246,240,.70);
  font-size: 12px;
  font-weight: 850;
  letter-spacing: .08em;
  direction: ltr;
  z-index: 20;
}

.view {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity .35s ease;
  pointer-events: none;
}

.p9-slide[data-active="default"] .view-default,
.p9-slide[data-active="goal"] .view-goal,
.p9-slide[data-active="robot"] .view-robot,
.p9-slide[data-active="ultrasonic"] .view-ultrasonic,
.p9-slide[data-active="command"] .view-command,
.p9-slide[data-active="shield"] .view-shield,
.p9-slide[data-active="obstacles"] .view-obstacles {
  opacity: 1;
}

/* default */
.view-default {
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at 50% 45%, rgba(125,157,156,.18), transparent 40%),
    #171c20;
}

.idle-observation {
  position: relative;
  width: 310px;
  height: 310px;
}

.idle-core {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 150px;
  height: 150px;
  transform: translate(-50%, -50%);
  border-radius: 38px;
  background:
    radial-gradient(circle at 50% 35%, rgba(250,246,240,.18), rgba(250,246,240,.07));
  border: 1px solid rgba(250,246,240,.20);
  display: grid;
  place-items: center;
  color: #FAF6F0;
  font-size: 22px;
  font-weight: 950;
  letter-spacing: .03em;
  box-shadow:
    0 18px 50px rgba(0,0,0,.22),
    inset 0 0 0 1px rgba(255,255,255,.04);
}

.idle-orbit {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px dashed rgba(125,157,156,.42);
  animation: idleSpin 9s linear infinite;
}

.idle-orbit::before {
  content: "";
  position: absolute;
  inset: 58px;
  border-radius: 50%;
  border: 1px dashed rgba(201,162,126,.36);
}

.idle-dot {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #7D9D9C;
  box-shadow: 0 0 14px rgba(125,157,156,.55);
}

.idle-dot.d1 { left: 50%; top: 0; transform: translateX(-50%); }
.idle-dot.d2 { right: 20px; top: 76px; background: #C9A27E; box-shadow: 0 0 14px rgba(201,162,126,.55); }
.idle-dot.d3 { left: 50%; bottom: 0; transform: translateX(-50%); }
.idle-dot.d4 { left: 20px; top: 76px; background: #C9A27E; box-shadow: 0 0 14px rgba(201,162,126,.55); }

@keyframes idleSpin {
  to { transform: rotate(360deg); }
}

/* goal */
.goal-scene {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #86bfdb 0 44%, #69727a 44% 100%);
}

.goal-road {
  position: absolute;
  left: 50%;
  bottom: -10%;
  width: 72%;
  height: 62%;
  transform: translateX(-50%);
  clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%);
  background: #41484e;
}

.goal-lane {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 4px;
  height: 64%;
  transform: translateX(-50%);
  background: repeating-linear-gradient(to bottom, white 0 26px, transparent 26px 54px);
  opacity: .78;
}

.goal-track {
  position: absolute;
  width: 84px;
  height: 84px;
  animation: goalMove 4.8s ease-in-out infinite alternate;
}

.goal-target {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 34px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #C6443C;
  box-shadow: 0 0 0 12px rgba(198,68,60,.18), 0 0 26px rgba(198,68,60,.45);
}

.goal-bbox {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  border: 3px solid #5FCE76;
  box-shadow: 0 0 22px rgba(95,206,118,.22);
}

@keyframes goalMove {
  0%   { left: 60%; top: 30%; }
  35%  { left: 53%; top: 38%; }
  70%  { left: 45%; top: 49%; }
  100% { left: 38%; top: 59%; }
}

/* wheel / encoder */
.wheel-stage {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(125,157,156,.12), transparent 34%), #171c20;
}

.wheel-rig {
  position: absolute;
  left: 50%;
  top: 43%;
  width: 220px;
  height: 220px;
  transform: translate(-50%, -50%);
}

.wheel {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 18px solid #384048;
  background:
    repeating-conic-gradient(from 0deg, rgba(250,246,240,.92) 0 7deg, transparent 7deg 20deg),
    radial-gradient(circle at center, #5d6670 0 38%, transparent 39%);
  animation: spinWheel 1.1s linear infinite;
}

.wheel-hub {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 34px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: #FAF6F0;
  z-index: 2;
}

.encoder-sensor {
  position: absolute;
  left: 50%;
  top: -16px;
  width: 24px;
  height: 16px;
  margin-left: -12px;
  border-radius: 5px;
  background: #C9A27E;
  box-shadow: 0 0 14px rgba(201,162,126,.65);
  animation: sensorBlink .35s steps(1) infinite;
}

.encoder-beam {
  position: absolute;
  left: 50%;
  top: 0;
  width: 2px;
  height: 38px;
  transform: translateX(-50%);
  background: linear-gradient(to bottom, rgba(201,162,126,.95), rgba(201,162,126,0));
}

.encoder-info {
  position: absolute;
  right: 34px;
  bottom: 36px;
  text-align: left;
}

.encoder-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: rgba(250,246,240,.72);
  font-size: 13px;
  font-weight: 800;
}

.encoder-row strong {
  color: #FAF6F0;
  font-size: 24px;
  font-weight: 950;
}

.encoder-formula {
  margin-top: 8px;
  color: #C9A27E;
  font-size: 17px;
  font-weight: 850;
}

@keyframes spinWheel { to { transform: rotate(360deg); } }
@keyframes sensorBlink { 50% { opacity: .35; box-shadow: none; } }

/* ultrasonic */
.ultra-stage {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% calc(100% - 64px), rgba(125,157,156,.16), transparent 12%),
    #171c20;
  overflow: hidden;
}

.ultra-arc {
  position: absolute;
  left: 50%;
  bottom: 64px;
  transform: translateX(-50%);
  border-radius: 999px 999px 0 0;
  border: 2px solid rgba(125,157,156,.34);
  border-bottom: none;
}

.a1 { width: 110px; height: 55px; }
.a2 { width: 190px; height: 95px; }
.a3 { width: 270px; height: 135px; }
.a4 { width: 350px; height: 175px; }
.a5 { width: 430px; height: 215px; }
.a6 { width: 510px; height: 255px; }

.ultra-axis-line {
  position: absolute;
  left: 50%;
  bottom: 64px;
  width: 2px;
  height: 255px;
  transform: translateX(-50%);
  background: linear-gradient(
    to top,
    rgba(250,246,240,.10),
    rgba(250,246,240,.30),
    rgba(250,246,240,.10)
  );
  z-index: 4;
}

.ultra-meter-axis span {
  position: absolute;
  left: 50%;
  transform: translate(-50%, 50%);
  padding: 5px 10px;
  min-width: 62px;
  text-align: center;
  border-radius: 999px;
  background: rgba(23,28,32,.76);
  border: 1px solid rgba(250,246,240,.18);
  color: rgba(250,246,240,.86);
  font-size: 12px;
  font-weight: 900;
  z-index: 7;
  box-shadow: 0 8px 20px rgba(0,0,0,.18);
}

.ultra-meter-axis .m05 { bottom: 119px; }
.ultra-meter-axis .m10 { bottom: 159px; }
.ultra-meter-axis .m15 { bottom: 199px; }
.ultra-meter-axis .m20 { bottom: 239px; }
.ultra-meter-axis .m25 { bottom: 279px; }
.ultra-meter-axis .m30 { bottom: 319px; }

.ultra-sweep {
  position: absolute;
  left: 50%;
  bottom: 64px;
  width: 2px;
  height: 255px;
  transform-origin: bottom center;
  background: linear-gradient(
    to top,
    rgba(95,206,118,0),
    rgba(95,206,118,.98)
  );
  box-shadow: 0 0 16px rgba(95,206,118,.46);
  z-index: 5;
  animation: sweepRadar 2.35s ease-in-out infinite alternate;
}

.ultra-center {
  position: absolute;
  left: 50%;
  bottom: 46px;
  transform: translateX(-50%);
  padding: 8px 15px;
  border-radius: 999px;
  background: #FAF6F0;
  color: #463F3A;
  font-size: 13px;
  font-weight: 950;
  z-index: 8;
}

@keyframes sweepRadar {
  0%   { transform: translateX(-50%) rotate(-68deg); }
  100% { transform: translateX(-50%) rotate(68deg); }
}
/* previous command */
.command-stage {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, rgba(201,162,126,.10), transparent 34%),
    #171c20;
}

.memory-chip {
  position: absolute;
  left: 50%;
  top: 88px;
  transform: translateX(-50%);
  width: 130px;
  height: 76px;
  border-radius: 20px;
  background: rgba(201,162,126,.16);
  border: 1px solid rgba(201,162,126,.35);
  color: #FAF6F0;
  display: grid;
  place-items: center;
  font-size: 28px;
  font-weight: 950;
  box-shadow: 0 0 22px rgba(201,162,126,.14);
}

.command-lane {
  position: absolute;
  left: 90px;
  right: 90px;
  height: 58px;
  display: grid;
  grid-template-columns: 88px 1fr 60px;
  align-items: center;
  gap: 14px;
}

.lane-v { top: 210px; }
.lane-w { top: 286px; }

.command-lane span,
.command-lane strong {
  color: #FAF6F0;
  font-size: 18px;
  font-weight: 900;
}

.command-lane strong {
  text-align: right;
  color: #C9A27E;
}

.command-bar {
  height: 18px;
  border-radius: 999px;
  background: rgba(250,246,240,.10);
  border: 1px solid rgba(250,246,240,.14);
  overflow: hidden;
}

.command-fill {
  height: 100%;
  border-radius: 999px;
  animation: fillPulse 2.4s ease-in-out infinite;
}

.fill-v { width: 68%; background: linear-gradient(90deg, #7D9D9C, #A7D6D5); }
.fill-w { width: 42%; background: linear-gradient(90deg, #C9A27E, #E8BE97); animation-delay: .4s; }

.command-flow {
  position: absolute;
  left: 50%;
  bottom: 46px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
}

.flow-node {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #FAF6F0;
  box-shadow: 0 0 10px rgba(250,246,240,.42);
}

.n1 { animation: pulseNode 1.2s infinite; }
.n2 { animation: pulseNode 1.2s .2s infinite; }
.n3 { animation: pulseNode 1.2s .4s infinite; }

.flow-arrow {
  width: 48px;
  height: 2px;
  background: linear-gradient(90deg, #C9A27E, #C9A27E);
  position: relative;
}

.flow-arrow::after {
  content: "";
  position: absolute;
  right: -1px;
  top: 50%;
  width: 8px;
  height: 8px;
  border-top: 2px solid #C9A27E;
  border-right: 2px solid #C9A27E;
  transform: translateY(-50%) rotate(45deg);
}

.flow-chip {
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(201,162,126,.14);
  border: 1px solid rgba(201,162,126,.40);
  color: #C9A27E;
  font-size: 12.5px;
  font-weight: 850;
}

@keyframes fillPulse { 50% { transform: scaleX(1.04); } }
@keyframes pulseNode {
  0%, 100% { opacity: .25; }
  50% { opacity: 1; }
}

/* shield */
.shield-stage {
  position: absolute;
  inset: 0;
  background: #171c20;
  overflow: hidden;
}

.shield-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(125,157,156,.12) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(125,157,156,.12) 1px, transparent 1px);
  background-size: 38px 38px;
}

.shield-zone {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
}

.zone-safe {
  width: 320px;
  height: 320px;
  border: 2px solid rgba(95,206,118,.26);
  background: rgba(95,206,118,.06);
}

.zone-warn {
  width: 210px;
  height: 210px;
  border: 2px solid rgba(233,178,74,.34);
  background: rgba(233,178,74,.09);
}

.zone-danger {
  width: 112px;
  height: 112px;
  border: 2px solid rgba(198,68,60,.44);
  background: rgba(198,68,60,.13);
  animation: riskPulse 1.7s ease-in-out infinite;
}

.shield-scooter {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 9px 14px;
  border-radius: 999px;
  background: #FAF6F0;
  color: #463F3A;
  font-size: 13px;
  font-weight: 950;
  z-index: 3;
}

.shield-obstacle {
  position: absolute;
  width: 16px;
  height: 16px;
  margin-left: -8px;
  margin-top: -8px;
  border-radius: 50%;
  background: #C6443C;
  box-shadow: 0 0 16px rgba(198,68,60,.45);
  z-index: 4;
  transition: left .6s ease, top .6s ease;
}

.shield-hud {
  position: absolute;
  right: 22px;
  top: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 5;
}

.shield-box {
  min-width: 150px;
  padding: 12px 14px;
  border-radius: 18px;
  background: rgba(250,246,240,.10);
  border: 1px solid rgba(250,246,240,.14);
}

.shield-box span {
  display: block;
  color: rgba(250,246,240,.72);
  font-size: 11px;
  font-weight: 850;
}

.shield-box strong {
  display: block;
  margin-top: 6px;
  color: #FAF6F0;
  font-size: 22px;
  font-weight: 950;
}

@keyframes riskPulse {
  50% { opacity: .6; }
}

/* obstacles + LSTM */
.obstacles-stage {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, #88bdd7 0 42%, #676f77 42% 100%);
  overflow: hidden;
}

.lstm-board {
  position: absolute;
  left: 50%;
  top: 14px;
  width: 740px;
  height: 184px;
  transform: translateX(-50%);
  border-radius: 24px;
  background:
    radial-gradient(circle at 50% 20%, rgba(125,157,156,.18), transparent 55%),
    rgba(23,28,32,.82);
  border: 1px solid rgba(250,246,240,.16);
  box-shadow:
    0 18px 38px rgba(0,0,0,.22),
    inset 0 0 0 1px rgba(255,255,255,.05);
  z-index: 8;
  overflow: hidden;
}

.lstm-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.lstm-title-svg {
  fill: rgba(250,246,240,.86);
  font-size: 13px;
  font-weight: 900;
  letter-spacing: .04em;
  font-family: Arial, sans-serif;
}

.lstm-board-label {
  fill: rgba(250,246,240,.48);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .05em;
  font-family: Arial, sans-serif;
}

.lstm-input-tokens rect {
  fill: rgba(201,162,126,.16);
  stroke: rgba(201,162,126,.45);
  stroke-width: 1.5;
}

.lstm-input-tokens text {
  fill: #FAF6F0;
  font-size: 13px;
  font-weight: 900;
  font-family: Arial, sans-serif;
}

.lstm-cell-line {
  fill: none;
  stroke: rgba(250,246,240,.68);
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-dasharray: 7 8;
  animation: lstmDash 1.1s linear infinite;
}

.lstm-hidden-line {
  fill: none;
  stroke: rgba(125,157,156,.72);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 6 8;
  animation: lstmDash 1.25s linear infinite;
}

.lstm-shell {
  fill: rgba(250,246,240,.06);
  stroke: rgba(250,246,240,.18);
  stroke-width: 1.5;
}

.cell-op {
  fill: rgba(23,28,32,.94);
  stroke: rgba(250,246,240,.42);
  stroke-width: 1.5;
}

.op-symbol {
  fill: #FAF6F0;
  font-size: 16px;
  font-weight: 900;
  font-family: Arial, sans-serif;
}

.gate rect {
  stroke-width: 1.6;
  transition: filter .25s ease;
}

.gate text {
  fill: #FAF6F0;
  font-size: 18px;
  font-weight: 950;
  font-family: Arial, sans-serif;
}

.gate-f rect {
  fill: rgba(201,162,126,.17);
  stroke: rgba(201,162,126,.48);
  animation: gateGlow 2.3s ease-in-out infinite;
}

.gate-i rect {
  fill: rgba(125,157,156,.18);
  stroke: rgba(125,157,156,.50);
  animation: gateGlow 2.3s ease-in-out .25s infinite;
}

.gate-g rect {
  fill: rgba(111,203,159,.14);
  stroke: rgba(111,203,159,.48);
  animation: gateGlow 2.3s ease-in-out .50s infinite;
}

.gate-o rect {
  fill: rgba(250,246,240,.10);
  stroke: rgba(250,246,240,.36);
  animation: gateGlow 2.3s ease-in-out .75s infinite;
}

.lstm-inner-link {
  fill: none;
  stroke: rgba(125,157,156,.36);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.lstm-recurrent {
  fill: none;
  stroke: rgba(201,162,126,.72);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 5 6;
  animation: lstmDash 1.1s linear infinite;
}

.lstm-output rect {
  fill: rgba(250,246,240,.12);
  stroke: rgba(250,246,240,.35);
  stroke-width: 1.5;
}

.lstm-output text {
  fill: #FAF6F0;
  font-size: 13px;
  font-weight: 900;
  font-family: Arial, sans-serif;
}

.lstm-pulse {
  fill: #FAF6F0;
  filter: drop-shadow(0 0 6px rgba(250,246,240,.78));
}

.lstm-pulse.main {
  offset-path: path('M 94 94 H 170 H 244 H 262 H 336 H 354 H 428 H 446 H 520 C570 105, 590 130, 644 154');
  offset-distance: 0%;
  animation: lstmPulseMain 2.8s linear infinite;
}

.lstm-pulse.cell {
  fill: #C9A27E;
  offset-path: path('M 126 44 H 644');
  offset-distance: 0%;
  animation: lstmPulseCell 2.35s linear infinite;
}

.lstm-pulse.hidden {
  fill: #7D9D9C;
  offset-path: path('M 126 154 H 644');
  offset-distance: 0%;
  animation: lstmPulseHidden 2.65s linear infinite;
}

@keyframes lstmDash {
  to { stroke-dashoffset: -18; }
}

@keyframes gateGlow {
  0%, 100% { filter: drop-shadow(0 0 0 rgba(250,246,240,0)); }
  50% { filter: drop-shadow(0 0 8px rgba(250,246,240,.22)); }
}

@keyframes lstmPulseMain {
  0% { offset-distance: 0%; opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}

@keyframes lstmPulseCell {
  0% { offset-distance: 0%; opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}

@keyframes lstmPulseHidden {
  0% { offset-distance: 0%; opacity: 0; }
  12% { opacity: 1; }
  88% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}

.obs-track {
  position: absolute;
  width: 88px;
  height: 152px;
  z-index: 5;
}

.obs-person {
  position: absolute;
  left: 50%;
  bottom: 13px;
  width: 40px;
  height: 96px;
  transform: translateX(-50%);
  border-radius: 18px 18px 10px 10px;
  background: #B24C42;
  box-shadow: 0 14px 24px rgba(0,0,0,.18);
  z-index: 2;
}

.obs-person::before {
  content: "";
  position: absolute;
  left: 50%;
  top: -28px;
  width: 28px;
  height: 28px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: #E8B893;
}

.obs-bbox {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 82px;
  height: 142px;
  transform: translateX(-50%);
  border-radius: 12px;
  border: 3px solid #5FCE76;
  box-shadow:
    0 0 0 4px rgba(95,206,118,.12),
    0 0 18px rgba(95,206,118,.34);
  z-index: 4;
  animation: boxBlink 1.5s ease-in-out infinite;
}

.t1 {
  left: 122px;
  bottom: 64px;
  animation: obstMove1 4.6s ease-in-out infinite alternate;
}

.t2 {
  left: 332px;
  bottom: 76px;
  animation: obstMove2 3.9s ease-in-out infinite alternate;
}

.t3 {
  right: 118px;
  bottom: 84px;
  animation: obstMove3 4.2s ease-in-out infinite alternate;
}

@keyframes obstMove1 {
  0% { transform: translateX(0) scale(1.02); }
  100% { transform: translateX(56px) scale(1.08); }
}

@keyframes obstMove2 {
  0% { transform: translateX(0) scale(.86); }
  100% { transform: translateX(-48px) scale(.90); }
}

@keyframes obstMove3 {
  0% { transform: translateX(0) scale(.74); }
  100% { transform: translateX(-38px) scale(.78); }
}

@keyframes boxBlink {
  0%, 100% {
    box-shadow:
      0 0 0 4px rgba(95,206,118,.12),
      0 0 18px rgba(95,206,118,.26);
  }
  50% {
    box-shadow:
      0 0 0 7px rgba(95,206,118,.18),
      0 0 26px rgba(95,206,118,.48);
  }
}
.p9-hint {
  position: absolute;
  left: 72px;
  bottom: 34px;
  color: rgba(70,63,58,.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: .10em;
  text-transform: uppercase;
  opacity: 0;
}

.p9-hover-hint {
  bottom: 34px;
}
</style>
`;

function stopEncoderCounter() {
  if (_encTween) {
    _encTween.kill();
    _encTween = null;
  }
}

function startEncoderCounter(root) {
  const gsap = window.gsap;
  const el = root.querySelector('#p9-enc-count');
  if (!gsap || !el) return;

  stopEncoderCounter();

  const obj = { v: 0 };
  _encTween = gsap.to(obj, {
    v: 480,
    duration: 2.8,
    ease: 'none',
    repeat: -1,
    onUpdate: () => {
      el.textContent = Math.round(obj.v);
    }
  });
}

function stopShieldDemo(root) {
  if (_shieldMoveTimer) {
    clearInterval(_shieldMoveTimer);
    _shieldMoveTimer = null;
  }

  if (_shieldClockTimer) {
    clearInterval(_shieldClockTimer);
    _shieldClockTimer = null;
  }

  _shieldElapsedSec = 0;

  if (!root) return;

  const stopwatch = root.querySelector('#shield-stopwatch');
  const penalty = root.querySelector('#shield-penalty');
  const dot = root.querySelector('#shield-obstacle');

  if (stopwatch) stopwatch.textContent = '00:00';
  if (penalty) penalty.textContent = '×1.6';
  if (dot) {
    dot.style.left = '62%';
    dot.style.top = '43%';
    dot.className = 'shield-obstacle zone-warn';
  }
}

function startShieldDemo(root) {
  stopShieldDemo(root);

  const dot = root.querySelector('#shield-obstacle');
  const stopwatch = root.querySelector('#shield-stopwatch');
  const penalty = root.querySelector('#shield-penalty');
  if (!dot || !stopwatch || !penalty) return;

  let idx = 1;

  function applyZone() {
    const z = SHIELD_SLOTS[idx % SHIELD_SLOTS.length];
    dot.style.left = z.left + '%';
    dot.style.top = z.top + '%';
    dot.className = 'shield-obstacle zone-' + z.zone;
    penalty.textContent = z.penalty;
    _shieldElapsedSec = 0;
    stopwatch.textContent = '00:00';
    idx++;
  }

  applyZone();

  _shieldMoveTimer = setInterval(() => {
    applyZone();
  }, 3200);

  _shieldClockTimer = setInterval(() => {
    _shieldElapsedSec++;
    const m = String(Math.floor(_shieldElapsedSec / 60)).padStart(2, '0');
    const s = String(_shieldElapsedSec % 60).padStart(2, '0');
    stopwatch.textContent = m + ':' + s;
  }, 1000);
}

function stopAllViewFx(root) {
  stopEncoderCounter();
  stopShieldDemo(root);
}

function activateView(root, view) {
  root.setAttribute('data-active', view);
  stopAllViewFx(root);

  if (view === 'robot') startEncoderCounter(root);
  if (view === 'shield') startShieldDemo(root);
}

function bindHover(root) {
  const cards = [...root.querySelectorAll('[data-view]')];
  const stage = root.querySelector('#p9-stage');

  cards.forEach((card) => {
    card.onmouseenter = () => {
      cards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      activateView(root, card.dataset.view);
    };
  });

  if (stage) {
    stage.onmouseleave = () => {
      cards.forEach((c) => c.classList.remove('active'));
      activateView(root, 'default');
    };
  }
}

export function animate(slide) {
  const gsap = window.gsap;
  if (!gsap || !slide) return;

  _step = 0;

  const root = slide.querySelector('.p9-slide') || slide;
  const q = (sel) => root.querySelector(sel);

  stopAllViewFx(root);
  root.setAttribute('data-active', 'default');

  gsap.killTweensOf(root.querySelectorAll('*'));

  gsap.set(q('#p9-header'), { opacity: 0, y: -18 });
  gsap.set(q('#obs-formula'), {
    opacity: 0,
    left: '50%',
    top: '50%',
    xPercent: -50,
    yPercent: -50,
    scale: 1.04
  });

  gsap.set(q('#p9-stage'), { opacity: 0 });
  gsap.set(q('#fixed-panel'), { opacity: 0, x: 22 });
  gsap.set(q('#viewport'), { opacity: 0, scale: 0.96 });
  gsap.set(q('#obstacle-panel'), { opacity: 0, x: -22 });
  gsap.set(q('#obs-link-right'), { opacity: 0 });
  gsap.set(q('#obs-link-left'), { opacity: 0 });
  gsap.set(q('#p9-click-hint'), { opacity: 0 });
  gsap.set(q('#p9-hover-hint'), { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q('#p9-header'), {
    opacity: 1,
    y: 0,
    duration: 0.55
  }, 0.08);

  tl.to(q('#obs-formula'), {
    opacity: 1,
    scale: 1,
    duration: 0.55
  }, 0.45);

  tl.to(q('#p9-click-hint'), {
    opacity: 1,
    duration: 0.35
  }, 1.0);

  bindHover(root);
}

export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap || !slide) return false;

  const root = slide.querySelector('.p9-slide') || slide;
  const q = (sel) => root.querySelector(sel);

  _step++;

  if (_step === 1) {
    gsap.to(q('#obs-formula'), {
      top: '168px',
      scale: 0.98,
      duration: 0.55,
      ease: 'power3.out'
    });

    gsap.to(q('#obs-link-right'), {
      opacity: 1,
      duration: 0.35,
      delay: 0.15
    });

    gsap.to(q('#p9-stage'), {
      opacity: 1,
      duration: 0.2,
      onStart: () => {
        q('#p9-stage').style.pointerEvents = 'auto';
      }
    });

    gsap.to(q('#viewport'), {
      opacity: 1,
      scale: 1,
      duration: 0.52,
      delay: 0.18,
      ease: 'power3.out'
    });

    gsap.to(q('#fixed-panel'), {
      opacity: 1,
      x: 0,
      duration: 0.48,
      delay: 0.22,
      ease: 'power3.out'
    });

    gsap.to(q('#p9-click-hint'), {
      opacity: 0.25,
      duration: 0.25
    });

    gsap.to(q('#p9-hover-hint'), {
      opacity: 1,
      duration: 0.35,
      delay: 0.55
    });

    return true;
  }

  if (_step === 2) {
    gsap.to(q('#obs-link-left'), {
      opacity: 1,
      duration: 0.35
    });

    gsap.to(q('#obstacle-panel'), {
      opacity: 1,
      x: 0,
      duration: 0.48,
      ease: 'power3.out'
    });

    gsap.to(q('#p9-click-hint'), {
      opacity: 0,
      duration: 0.25
    });

    return true;
  }

  return false;
}