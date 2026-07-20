let _step = 0;
let _scaleAccum = { right: 0, left: 0 };

export const html = /* html */ `
<div class="slide-canvas s12-slide" dir="rtl">

  <div class="s12-grid"></div>
  <div class="s12-glow glow-a"></div>
  <div class="s12-glow glow-b"></div>

  <div class="density-field" id="density-field">
    <span class="density-dot t0" style="left:47%;top:27%;width:4px;height:4px"></span>
    <span class="density-dot t0" style="left:89%;top:14%;width:3px;height:3px"></span>
    <span class="density-dot t0" style="left:74%;top:20%;width:4px;height:4px"></span>
    <span class="density-dot t0" style="left:80%;top:15%;width:5px;height:5px"></span>
    <span class="density-dot t0" style="left:33%;top:12%;width:3px;height:3px"></span>
    <span class="density-dot t0" style="left:61%;top:61%;width:3px;height:3px"></span>

    <span class="density-dot t1" style="left:36%;top:19%;width:5px;height:5px"></span>
    <span class="density-dot t1" style="left:60%;top:15%;width:5px;height:5px"></span>
    <span class="density-dot t1" style="left:21%;top:36%;width:5px;height:5px"></span>
    <span class="density-dot t1" style="left:86%;top:82%;width:3px;height:3px"></span>
    <span class="density-dot t1" style="left:79%;top:82%;width:4px;height:4px"></span>
    <span class="density-dot t1" style="left:12%;top:36%;width:3px;height:3px"></span>

    <span class="density-dot t2" style="left:77%;top:25%;width:4px;height:4px"></span>
    <span class="density-dot t2" style="left:59%;top:26%;width:5px;height:5px"></span>
    <span class="density-dot t2" style="left:21%;top:81%;width:4px;height:4px"></span>
    <span class="density-dot t2" style="left:77%;top:31%;width:3px;height:3px"></span>
    <span class="density-dot t2" style="left:80%;top:81%;width:5px;height:5px"></span>
    <span class="density-dot t2" style="left:30%;top:55%;width:3px;height:3px"></span>

    <span class="density-dot t3" style="left:76%;top:16%;width:5px;height:5px"></span>
    <span class="density-dot t3" style="left:13%;top:87%;width:3px;height:3px"></span>
    <span class="density-dot t3" style="left:69%;top:76%;width:4px;height:4px"></span>
    <span class="density-dot t3" style="left:46%;top:67%;width:5px;height:5px"></span>
    <span class="density-dot t3" style="left:64%;top:54%;width:4px;height:4px"></span>
    <span class="density-dot t3" style="left:37%;top:31%;width:5px;height:5px"></span>
  </div>

  <div class="s12-num">۱۲</div>

  <div class="s12-header" id="s12-header">
    <span class="s12-tag">طراحی پاداش و راهبرد آموزش</span>
    <h2 class="s12-title">مسیر بلوغ عامل از محیط ساده تا ادراک کامل</h2>
    <p class="s12-subtitle">
      عامل با پاداش چندبخشی هدایت شد و با آموزش مرحله‌ای و سازوکار معلم–دانشجو به سناریوی نهایی رسید.
    </p>
  </div>

  <!-- LEFT — balance scale -->
  <div class="mega-block scale-block" id="scale-block">
    <div class="block-head">
      <span class="block-eyebrow">تعادل پاداش</span>
      <strong class="block-title">هدایت در برابر بازدارندگی</strong>
    </div>

    <div class="scale-illustration">
      <svg class="scale-bg-svg" viewBox="0 0 724 600" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="panGlowRight" cx="50%" cy="20%" r="75%">
            <stop offset="0" stop-color="#7D9D9C" stop-opacity="0.38"/>
            <stop offset="1" stop-color="#7D9D9C" stop-opacity="0.04"/>
          </radialGradient>
          <radialGradient id="panGlowLeft" cx="50%" cy="20%" r="75%">
            <stop offset="0" stop-color="#B24C42" stop-opacity="0.32"/>
            <stop offset="1" stop-color="#B24C42" stop-opacity="0.04"/>
          </radialGradient>
          <linearGradient id="postShine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#463F3A" stop-opacity=".22"/>
            <stop offset=".5" stop-color="#463F3A" stop-opacity=".55"/>
            <stop offset="1" stop-color="#463F3A" stop-opacity=".22"/>
          </linearGradient>
        </defs>

        <ellipse class="scale-base-shadow" cx="362" cy="582" rx="100" ry="9"/>
        <path class="scale-base" d="M302 578 L422 578 L442 558 L422 538 L302 538 L282 558 Z"/>
        <path class="scale-post" d="M348 538 L376 538 L370 165 L354 165 Z"/>
        <ellipse class="scale-post-ring" cx="362" cy="470" rx="18" ry="4.5"/>
        <ellipse class="scale-post-ring" cx="362" cy="280" rx="15" ry="4"/>
        <ellipse class="scale-post-cap" cx="362" cy="163" rx="20" ry="5.5"/>
        <line class="scale-finial-stem" x1="362" y1="150" x2="362" y2="163"/>
        <circle class="scale-finial" cx="362" cy="138" r="10"/>
        <circle class="scale-pivot" cx="362" cy="150" r="7"/>

        <g class="scale-beam-group" id="scale-beam-group">
          <line class="scale-beam" x1="110" y1="150" x2="614" y2="150"/>
          <circle class="scale-beam-ball" cx="110" cy="150" r="9"/>
          <circle class="scale-beam-ball" cx="614" cy="150" r="9"/>
          <circle class="scale-beam-medallion" cx="362" cy="150" r="8"/>
          <line class="scale-chain" x1="110" y1="150" x2="100" y2="350"/>
          <line class="scale-chain" x1="110" y1="150" x2="240" y2="350"/>
          <line class="scale-chain" x1="614" y1="150" x2="484" y2="350"/>
          <line class="scale-chain" x1="614" y1="150" x2="624" y2="350"/>
          <path class="scale-pan-bowl pan-bowl-left"  d="M40 350 Q170 410 300 350 Z"/>
          <path class="scale-pan-bowl pan-bowl-right" d="M424 350 Q554 410 684 350 Z"/>
          <ellipse class="scale-pan-rim" cx="170" cy="350" rx="130" ry="12"/>
          <ellipse class="scale-pan-rim" cx="554" cy="350" rx="130" ry="12"/>
        </g>
      </svg>

      <div class="pan-caption cap-right">سیگنال‌های هدایت‌کننده</div>
      <div class="pan-chips pan-right" id="pan-right">
        <span class="reward-chip pos" style="font-size:13.1px" data-weight="2.0">پیشرفت به هدف</span>
        <span class="reward-chip pos" style="font-size:11.7px" data-weight="0.6">هم‌راستایی تطبیقی</span>
        <span class="reward-chip pos" style="font-size:32px" data-weight="100">رسیدن موفق</span>
      </div>

      <div class="pan-caption cap-left">بازدارنده‌های ایمنی و نرمی</div>
      <div class="pan-chips pan-left" id="pan-left">
        <span class="reward-chip neg" style="font-size:11px" data-weight="0.2">جریمه زمان</span>
        <span class="reward-chip neg" style="font-size:12.2px" data-weight="1.0">خطر TTC</span>
        <span class="reward-chip neg" style="font-size:11px" data-weight="0.2">تغییر شدید فرمان</span>
        <span class="reward-chip neg" style="font-size:12.2px" data-weight="1.0">نزدیکی فراصوت</span>
        <span class="reward-chip neg" style="font-size:15.4px" data-weight="6.0">هزینه سپر</span>
        <span class="reward-chip neg" style="font-size:32px" data-weight="100">برخورد</span>
        <span class="reward-chip neg" style="font-size:17px" data-weight="10">پایان زمان</span>
      </div>
    </div>
  </div>

  <!-- RIGHT — curriculum table + zigzag path -->
  <div class="mega-block zigzag-block" id="zigzag-block">
    <div class="block-head">
      <span class="block-eyebrow">مسیر یادگیری</span>
      <strong class="block-title">از ساده به ادراک کامل</strong>
    </div>

    <div class="curriculum-panel" id="curriculum-panel">
      <div class="curriculum-title">مراحل یادگیری مرحله‌ای</div>

      <div class="curriculum-table">
        <div class="c-head">مرحله</div><div class="c-head">ایستا</div><div class="c-head">متحرک</div><div class="c-head">هدف</div><div class="c-head">سرعت</div><div class="c-head">موفقیت</div><div class="c-head">دستیار</div>

        <div>0</div><div>0</div><div>0</div><div>خیر</div><div>0.0</div><div>90%</div><div>0</div>
        <div>1</div><div>2</div><div>0</div><div>خیر</div><div>0.0</div><div>88%</div><div>60</div>
        <div>2</div><div>1</div><div>1</div><div>خیر</div><div>0.0</div><div>85%</div><div>80</div>
        <div>3</div><div>2</div><div>2</div><div>خیر</div><div>0.0</div><div>80%</div><div>80</div>
        <div>4</div><div>2</div><div>0</div><div>خیر</div><div>0.0</div><div>82%</div><div>180</div>
        <div>5</div><div>2</div><div>2</div><div>خیر</div><div>0.0</div><div>78%</div><div>250</div>
        <div>6</div><div>2</div><div>2</div><div>خیر</div><div>0.0</div><div>80%</div><div>0</div>
        <div>7</div><div>2</div><div>3</div><div>بله</div><div>0.2</div><div>75%</div><div>0</div>
        <div>8</div><div>2</div><div>4</div><div>بله</div><div>0.5</div><div>72%</div><div>0</div>
        <div>9</div><div>3</div><div>4</div><div>بله</div><div>0.5</div><div>80%</div><div>0</div>
      </div>

      <div class="curriculum-note">
        روند کلی: افزایش تدریجی پیچیدگی محیط، کاهش وابستگی به دستیار، و رسیدن به سناریوی نهایی.
      </div>
    </div>

    <div class="zigzag-illustration" id="zigzag-illustration">
      <svg class="zigzag-svg" viewBox="0 0 724 600" xmlns="http://www.w3.org/2000/svg">
        <path class="zigzag-line" id="zigzag-line" d="M511 538 L213 362 L511 191 L213 67"/>
        <g class="path-markers" id="path-markers">
          <circle class="path-marker" cx="511" cy="538" r="6" style="animation-delay:0s"/>
          <circle class="path-marker" cx="213" cy="362" r="6" style="animation-delay:.3s"/>
          <circle class="path-marker" cx="511" cy="191" r="6" style="animation-delay:.6s"/>
          <circle class="path-marker" cx="213" cy="67"  r="6" style="animation-delay:.9s"/>
        </g>
      </svg>

      <div class="zz-row" id="zz-row-0" style="left:336px;top:471px">
        <div class="zz-head">
          <span class="zz-dots"><i class="dot on"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></span>
          <span class="zz-stage">مرحله ۰ &middot; شروع ساده</span>
        </div>
        <div class="zz-desc">بدون مانع، هدف ثابت — یادگیری اصل رسیدن</div>
        <div class="zz-dep">
          <span class="zz-dep-label">وابستگی به معلم</span>
          <span class="zz-balls"><i class="ball on"></i><i class="ball"></i><i class="ball"></i><i class="ball"></i></span>
        </div>
      </div>

      <div class="zz-row" id="zz-row-1" style="left:38px;top:295px">
        <div class="zz-head">
          <span class="zz-dots"><i class="dot on"></i><i class="dot on"></i><i class="dot"></i><i class="dot"></i></span>
          <span class="zz-stage">مراحل ۱ تا ۳ &middot; مهارت پایه</span>
        </div>
        <div class="zz-desc">ورود تدریجی موانع ایستا و متحرک، رسیدن + اجتناب</div>
        <div class="zz-dep">
          <span class="zz-dep-label">وابستگی به معلم</span>
          <span class="zz-balls"><i class="ball on"></i><i class="ball on"></i><i class="ball on"></i><i class="ball"></i></span>
        </div>
      </div>

      <div class="zz-row" id="zz-row-2" style="left:336px;top:124px">
        <div class="zz-head">
          <span class="zz-dots"><i class="dot on"></i><i class="dot on"></i><i class="dot on"></i><i class="dot"></i></span>
          <span class="zz-stage">مراحل ۴ تا ۶ &middot; انتقال ادراکی</span>
        </div>
        <div class="zz-desc">دشواری تقریباً ثابت، انتقال تدریجی از هندسه دقیق به ادراک</div>
        <div class="zz-dep">
          <span class="zz-dep-label">وابستگی به معلم</span>
          <span class="zz-balls"><i class="ball on"></i><i class="ball on"></i><i class="ball on"></i><i class="ball on"></i></span>
        </div>
      </div>

      <div class="zz-row" id="zz-row-3" style="left:38px;top:0px">
        <div class="zz-head">
          <span class="zz-dots"><i class="dot on"></i><i class="dot on"></i><i class="dot on"></i><i class="dot on"></i></span>
          <span class="zz-stage">مراحل ۷ تا ۹ &middot; محیط نهایی</span>
        </div>
        <div class="zz-desc">ادراک کامل، هدف و موانع متحرک بیشتر</div>
        <div class="zz-dep">
          <span class="zz-dep-label">وابستگی به معلم</span>
          <span class="zz-balls"><i class="ball on"></i><i class="ball"></i><i class="ball"></i><i class="ball"></i></span>
        </div>
      </div>
    </div>
  </div>

  <div class="s12-hint" id="s12-hint">click to reveal</div>
</div>

<style>
.s12-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.s12-grid {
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

.s12-glow {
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

.density-field {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.density-dot {
  position: absolute;
  border-radius: 50%;
  background: rgba(178,76,66,.55);
  opacity: 0;
  transform: scale(.4);
  transition: opacity .6s ease, transform .6s ease;
}

.density-dot.t3 {
  animation: densityDrift 5s ease-in-out infinite;
}

@keyframes densityDrift {
  0%, 100% { margin: 0; }
  50% { margin: 5px 4px; }
}

.s12-num {
  position: absolute;
  top: 30px;
  left: 48px;
  font-size: 11px;
  letter-spacing: .22em;
  color: var(--accent, #C9A27E);
  opacity: .55;
  font-weight: 700;
}

.s12-header {
  position: absolute;
  top: 36px;
  right: 62px;
  left: 62px;
  z-index: 10;
  opacity: 1;
}

.s12-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.72);
  color: rgba(107,98,91,.70);
  font-size: 12px;
  font-weight: 850;
}

.s12-title {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 42px;
  line-height: 1.12;
  font-weight: 950;
  letter-spacing: -0.03em;
}

.s12-subtitle {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 17px;
  font-weight: 620;
}

.mega-block {
  position: absolute;
  top: 172px;
  bottom: 56px;
  width: 726px;
  box-sizing: border-box;
  border-radius: 30px;
  border: 1px solid rgba(216,202,189,.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,.90), rgba(241,232,222,.68));
  box-shadow:
    0 24px 58px rgba(70,63,58,.10),
    inset 0 0 0 1px rgba(255,255,255,.34);
  padding: 0;
  overflow: hidden;
}

.scale-block { left: 62px; }
.zigzag-block { right: 62px; }

.block-head {
  height: 70px;
  box-sizing: border-box;
  padding: 20px 24px 0;
  border-bottom: 1px solid rgba(216,202,189,.72);
}

.block-eyebrow {
  display: block;
  color: #B7A99A;
  font-size: 12px;
  font-weight: 950;
}

.block-title {
  display: block;
  margin-top: 5px;
  color: #463F3A;
  font-size: 19px;
  font-weight: 950;
}

/* Curriculum table */
.curriculum-panel {
  position: absolute;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 21px 24px;
  box-sizing: border-box;
  direction: rtl;
  z-index: 7;
}

.curriculum-title {
  color: #463F3A;
  font-size: 22px;
  font-weight: 1000;
  margin-bottom: 15px;
}

.curriculum-table {
  display: grid;
  grid-template-columns: .72fr repeat(6, 1fr);
  border: 1px solid rgba(216,202,189,.86);
  border-radius: 20px;
  overflow: hidden;
  background: rgba(250,246,240,.74);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.38);
}

.curriculum-table div {
  min-height: 32px;
  display: grid;
  place-items: center;
  color: #6B625B;
  font-size: 11.7px;
  font-weight: 780;
  border-left: 1px solid rgba(216,202,189,.55);
  border-bottom: 1px solid rgba(216,202,189,.55);
}

.curriculum-table div:nth-child(7n) {
  border-left: none;
}

.curriculum-table .c-head {
  background: rgba(125,157,156,.13);
  color: #463F3A;
  font-size: 12.2px;
  font-weight: 950;
}

.curriculum-note {
  margin-top: 14px;
  padding: 12px 15px;
  border-radius: 18px;
  background: rgba(201,162,126,.10);
  border: 1px solid rgba(201,162,126,.25);
  color: #6B625B;
  font-size: 13px;
  font-weight: 780;
  line-height: 1.7;
}

/* Scale */
.scale-illustration {
  position: absolute;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
}

.scale-bg-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.scale-base-shadow { fill: rgba(70,63,58,.12); }
.scale-base { fill: rgba(107,98,91,.48); }
.scale-post { fill: url(#postShine); }

.scale-post-ring,
.scale-post-cap {
  fill: none;
  stroke: rgba(107,98,91,.5);
  stroke-width: 2;
}

.scale-finial-stem {
  stroke: rgba(107,98,91,.5);
  stroke-width: 2.4;
}

.scale-finial {
  fill: rgba(183,169,154,.9);
  stroke: rgba(107,98,91,.5);
  stroke-width: 1.4;
}

.scale-pivot { fill: rgba(107,98,91,.6); }

.scale-beam-group {
  transform-origin: 362px 150px;
  transform: rotate(var(--tilt, 0deg));
  transition: transform .8s cubic-bezier(.4,0,.2,1);
}

.scale-beam {
  stroke: rgba(70,63,58,.6);
  stroke-width: 5;
  stroke-linecap: round;
}

.scale-beam-ball {
  fill: rgba(183,169,154,.92);
  stroke: rgba(107,98,91,.5);
  stroke-width: 1.4;
}

.scale-beam-medallion { fill: rgba(183,169,154,.7); }

.scale-chain {
  stroke: rgba(107,98,91,.42);
  stroke-width: 1.6;
  stroke-linecap: round;
}

.scale-pan-bowl {
  stroke: rgba(107,98,91,.4);
  stroke-width: 1.6;
}

.pan-bowl-left  { fill: url(#panGlowLeft); }
.pan-bowl-right { fill: url(#panGlowRight); }

.scale-pan-rim {
  fill: none;
  stroke: rgba(107,98,91,.5);
  stroke-width: 2;
}

.pan-caption {
  position: absolute;
  top: 312px;
  width: 260px;
  text-align: center;
  color: #B7A99A;
  font-size: 11.5px;
  font-weight: 900;
}

.cap-right { left: 424px; }
.cap-left  { left: 40px; }

.pan-chips {
  position: absolute;
  bottom: 190px;
  width: 260px;
  height: 240px;
  display: flex;
  flex-wrap: wrap-reverse;
  align-content: flex-start;
  justify-content: center;
  gap: 6px;
}

.pan-right { left: 424px; }
.pan-left  { left: 40px; }

.reward-chip {
  padding: .5em .85em;
  border-radius: 999px;
  font-weight: 850;
  white-space: nowrap;
  border: 1px solid transparent;
}

.reward-chip.pos {
  background: rgba(125,157,156,.16);
  border-color: rgba(125,157,156,.34);
  color: #4F7877;
}

.reward-chip.neg {
  background: rgba(178,76,66,.10);
  border-color: rgba(178,76,66,.28);
  color: #93413A;
}

/* Zigzag */
.zigzag-illustration {
  position: absolute;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  z-index: 5;
}

.zigzag-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.zigzag-line {
  fill: none;
  stroke: rgba(183,169,154,.65);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1080;
  stroke-dashoffset: 1080;
  transition: stroke-dashoffset 1s ease;
}

.path-markers {
  opacity: 0;
  transition: opacity .5s ease;
}

.path-marker {
  fill: #B24C42;
  transform-box: fill-box;
  transform-origin: center;
  animation: pathMarkerBlink 1.3s ease-in-out infinite;
}

@keyframes pathMarkerBlink {
  0%, 100% { opacity: .4; transform: scale(1); }
  50%      { opacity: 1;  transform: scale(1.4); }
}

.zz-row {
  position: absolute;
  width: 350px;
  border-radius: 22px;
  border: 1px solid rgba(216,202,189,.84);
  background:
    linear-gradient(145deg, rgba(250,246,240,.94), rgba(241,232,222,.78));
  box-shadow: 0 14px 32px rgba(70,63,58,.10);
  padding: 14px 16px;
}

.zz-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.zz-dots {
  display: flex;
  gap: 3px;
  flex-shrink: 0;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(178,76,66,.22);
}

.dot.on { background: #B24C42; }

.zz-stage {
  color: #463F3A;
  font-size: 15px;
  font-weight: 950;
}

.zz-desc {
  margin-top: 6px;
  color: #6B625B;
  font-size: 12px;
  font-weight: 720;
  line-height: 1.5;
}

.zz-dep {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid rgba(216,202,189,.6);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.zz-dep-label {
  color: #B7A99A;
  font-size: 10.5px;
  font-weight: 900;
}

.zz-balls {
  display: flex;
  gap: 4px;
}

.ball {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(201,162,126,.22);
}

.ball.on { background: #C9A27E; }

.s12-hint {
  position: absolute;
  left: 72px;
  bottom: 24px;
  color: rgba(70,63,58,.34);
  font-size: 11px;
  font-weight: 850;
  letter-spacing: .10em;
  text-transform: uppercase;
  opacity: 1;
}
</style>
`;

function updateBeamTilt(root) {
  const beam = root.querySelector('#scale-beam-group');
  if (!beam) return;

  const diff = _scaleAccum.right - _scaleAccum.left;
  const angle = Math.max(-9, Math.min(9, diff * 1.25));
  beam.style.setProperty('--tilt', angle.toFixed(2) + 'deg');
}

function dropChip(el) {
  if (!el || el.dataset.dropped === '1') return;

  el.dataset.dropped = '1';

  const w = parseFloat(el.dataset.weight) || 0;
  const side =
    el.parentElement && el.parentElement.id === 'pan-right'
      ? 'right'
      : 'left';

  _scaleAccum[side] += Math.sqrt(w);

  const gsap = window.gsap;

  if (gsap) {
    gsap.fromTo(
      el,
      { opacity: 0, y: -160, scale: 0.5 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'bounce.out' }
    );
  } else {
    el.style.opacity = '1';
  }

  const root = el.closest('.s12-slide');
  if (root) updateBeamTilt(root);
}

function showStep(root, step) {
  const gsap = window.gsap;
  const q = sel => root.querySelector(sel);

  _step = step;

  const rightChips = [...root.querySelectorAll('#pan-right .reward-chip')];
  const leftChips = [...root.querySelectorAll('#pan-left .reward-chip')];

  // Step 1: table fades out, zigzag illustration appears
  if (step === 1) {
    const curriculumPanel = q('#curriculum-panel');
    const zigzagIllustration = q('#zigzag-illustration');
    const zzLine = q('#zigzag-line');
    const markers = q('#path-markers');

    if (gsap) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to(
        curriculumPanel,
        {
          opacity: 0,
          y: -16,
          duration: 0.36,
          onComplete: () => {
            if (curriculumPanel) curriculumPanel.style.display = 'none';
          }
        },
        0
      );

      tl.to(
        zigzagIllustration,
        {
          opacity: 1,
          y: 0,
          duration: 0.5
        },
        0.22
      );

      tl.call(
        () => {
          if (zzLine) zzLine.style.strokeDashoffset = '0';
          if (markers) markers.style.opacity = '1';
        },
        null,
        0.34
      );
    } else {
      if (curriculumPanel) curriculumPanel.style.display = 'none';
      if (zigzagIllustration) zigzagIllustration.style.opacity = '1';
      if (zzLine) zzLine.style.strokeDashoffset = '0';
      if (markers) markers.style.opacity = '1';
    }
  }

  // Steps 2–5: zigzag cards, bottom to top
  if (step >= 2 && step <= 5) {
    const row = q('#zz-row-' + (step - 2));

    if (row) {
      if (gsap) {
        gsap.to(row, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'back.out(1.6)'
        });
      } else {
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
      }
    }
  }

  // Step 6: left scale block appears
  if (step === 6) {
    const scaleBlock = q('#scale-block');

    if (scaleBlock) {
      if (gsap) {
        gsap.to(scaleBlock, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out'
        });
      } else {
        scaleBlock.style.opacity = '1';
        scaleBlock.style.transform = 'translateY(0)';
      }
    }
  }

  // Steps 7–9: guiding rewards
  if (step >= 7 && step <= 9) {
    dropChip(rightChips[step - 7]);
  }

  // Steps 10–16: deterrents
  if (step >= 10 && step <= 16) {
    dropChip(leftChips[step - 10]);
  }

  if (step >= 3) {
    root.querySelectorAll('.density-dot.t1').forEach(el => {
      el.style.opacity = '.5';
      el.style.transform = 'scale(1)';
    });
  }

  if (step >= 8) {
    root.querySelectorAll('.density-dot.t2').forEach(el => {
      el.style.opacity = '.5';
      el.style.transform = 'scale(1)';
    });
  }

  if (step >= 12) {
    root.querySelectorAll('.density-dot.t3').forEach(el => {
      el.style.opacity = '.5';
      el.style.transform = 'scale(1)';
    });
  }

  if (step >= 16) {
    const hint = q('#s12-hint');

    if (gsap && hint) {
      gsap.to(hint, {
        opacity: 0,
        duration: 0.25
      });
    } else if (hint) {
      hint.style.opacity = '0';
    }
  }
}

function advanceStep(root) {
  if (_step >= 16) return false;

  showStep(root, _step + 1);
  return true;
}

export function animate(slide) {
  const root = slide.querySelector('.s12-slide') || slide;
  const gsap = window.gsap;
  const q = sel => root.querySelector(sel);

  _step = 0;
  _scaleAccum = { right: 0, left: 0 };

  const chips = root.querySelectorAll('.reward-chip');

  chips.forEach(el => {
    delete el.dataset.dropped;

    if (gsap) {
      gsap.set(el, {
        opacity: 0,
        y: -160,
        scale: 0.5
      });
    } else {
      el.style.opacity = '0';
    }
  });

  const beam = q('#scale-beam-group');
  if (beam) beam.style.setProperty('--tilt', '0deg');

  root.querySelectorAll('.density-dot').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'scale(.4)';
  });

  const scaleBlock = q('#scale-block');
  const zzBlock = q('#zigzag-block');
  const curriculumPanel = q('#curriculum-panel');
  const zigzagIllustration = q('#zigzag-illustration');
  const zzLine = q('#zigzag-line');
  const pathMarkers = q('#path-markers');
  const zzRows = root.querySelectorAll('.zz-row');

  if (zzLine) zzLine.style.strokeDashoffset = '1080';
  if (pathMarkers) pathMarkers.style.opacity = '0';

  if (curriculumPanel) {
    curriculumPanel.style.display = 'block';
  }

  zzRows.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
  });

  if (gsap) {
    gsap.killTweensOf(root.querySelectorAll('*'));

    gsap.set(q('#s12-header'), {
      opacity: 0,
      y: -18
    });

    gsap.set(q('#s12-hint'), {
      opacity: 0
    });

    // Right block appears first
    gsap.set(zzBlock, {
      opacity: 0,
      y: 20
    });

    // Table visible inside right block
    gsap.set(curriculumPanel, {
      opacity: 1,
      y: 0
    });

    // Zigzag hidden until click 1
    gsap.set(zigzagIllustration, {
      opacity: 0,
      y: 16
    });

    gsap.set(zzRows, {
      opacity: 0,
      y: 14
    });

    // Left block hidden until step 6
    gsap.set(scaleBlock, {
      opacity: 0,
      y: 20
    });

    const tl = gsap.timeline({
      defaults: {
        ease: 'power3.out'
      }
    });

    tl.to(
      q('#s12-header'),
      {
        opacity: 1,
        y: 0,
        duration: 0.55
      },
      0.1
    );

    tl.to(
      zzBlock,
      {
        opacity: 1,
        y: 0,
        duration: 0.6
      },
      0.4
    );

    tl.to(
      q('#s12-hint'),
      {
        opacity: 1,
        duration: 0.35
      },
      0.95
    );

    root.querySelectorAll('.density-dot.t0').forEach(el => {
      gsap.to(el, {
        opacity: 0.35,
        scale: 1,
        duration: 0.6,
        delay: 1.1
      });
    });
  } else {
    const header = q('#s12-header');
    const hint = q('#s12-hint');

    if (header) header.style.opacity = '1';
    if (hint) hint.style.opacity = '1';
    if (zzBlock) zzBlock.style.opacity = '1';
    if (scaleBlock) scaleBlock.style.opacity = '0';
    if (curriculumPanel) curriculumPanel.style.opacity = '1';
    if (zigzagIllustration) zigzagIllustration.style.opacity = '0';
  }

  root.onclick = event => {
    const handled = advanceStep(root);

    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
}

export function onClick(slide) {
  const root =
    slide?.querySelector?.('.s12-slide') ||
    document.querySelector('.s12-slide');

  if (!root) return false;

  return advanceStep(root);
}