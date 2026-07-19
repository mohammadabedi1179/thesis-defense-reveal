export const html = /* html */`
<style>
.s23-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 42%, rgba(125,157,156,.18), transparent 34%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,.14), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s23-slide * { box-sizing: border-box; }

.s23-grid {
  position: absolute;
  inset: 0;
  opacity: .40;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,.60) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,.60) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.s23-num {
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

.s23-main {
  position: absolute;
  inset: 82px 58px 78px;
  border-radius: 38px;
  border: 1px solid rgba(216,202,189,.92);
  background: rgba(255,253,249,.76);
  box-shadow:
    0 30px 78px rgba(70,63,58,.14),
    inset 0 0 0 1px rgba(255,255,255,.35);
  overflow: hidden;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 54px;
}

.s23-main::before {
  content: "";
  position: absolute;
  inset: 18px;
  border-radius: 30px;
  border: 1px dashed rgba(216,202,189,.72);
  pointer-events: none;
}

.s23-kicker {
  position: relative;
  z-index: 2;
  display: inline-block;
  margin-bottom: 18px;
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.78);
  color: rgba(107,98,91,.72);
  font-size: 13px;
  font-weight: 900;
}

.s23-title {
  position: relative;
  z-index: 2;
  margin: 0;
  font-size: 64px;
  line-height: 1.15;
  font-weight: 980;
  letter-spacing: -.04em;
  color: #463F3A;
}

.s23-question {
  position: relative;
  z-index: 2;
  margin-top: 24px;
  font-size: 34px;
  line-height: 1.45;
  font-weight: 950;
  color: #7D9D9C;
}

.s23-sub {
  position: relative;
  z-index: 2;
  margin: 22px auto 0;
  max-width: 760px;
  color: #6B625B;
  font-size: 17px;
  line-height: 1.9;
  font-weight: 700;
}

.s23-mark {
  position: absolute;
  z-index: 1;
  font-size: 260px;
  line-height: 1;
  font-weight: 950;
  color: rgba(125,157,156,.085);
  pointer-events: none;
}

.s23-mark.one {
  right: 110px;
  top: 80px;
}

.s23-mark.two {
  left: 120px;
  bottom: 48px;
  color: rgba(201,162,126,.105);
  transform: rotate(-10deg);
}

.s23-footer {
  position: absolute;
  right: 58px;
  left: 58px;
  bottom: 28px;
  z-index: 40;
  height: 40px;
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

.s23-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s23-slide" dir="rtl">
  <div class="s23-grid"></div>
  <div class="s23-num">اسلاید ۲۳</div>

  <main class="s23-main" id="s23-main">
    <div class="s23-mark one">؟</div>
    <div class="s23-mark two">؟</div>

    <div>
      <span class="s23-kicker">پایان ارائه</span>
      <h1 class="s23-title">سپاسگزارم</h1>
      <div class="s23-question">در خدمت پرسش‌های شما هستم</div>
      <p class="s23-sub">
        خوشحال می‌شوم دیدگاه‌ها، پرسش‌ها و پیشنهادهای شما را درباره مسیر پژوهش،
        نتایج عملی و ادامه توسعه سامانه بشنوم.
      </p>
    </div>
  </main>

  <footer class="s23-footer" id="s23-footer">
    <span>پرسش و پاسخ</span>
    <i></i>
    <span>نقد و پیشنهاد</span>
    <i></i>
    <span>ادامه مسیر پژوهش</span>
  </footer>
</div>
`;

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s23-slide') || slide;

  const main = root.querySelector('#s23-main');
  const footer = root.querySelector('#s23-footer');

  if (!gsap) return;

  gsap.killTweensOf([main, footer]);

  gsap.set(main, { autoAlpha: 0, y: 18, scale: .985 });
  gsap.set(footer, { autoAlpha: 0, y: 10 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(main, { autoAlpha: 1, y: 0, scale: 1, duration: .62 }, .08);
  tl.to(footer, { autoAlpha: 1, y: 0, duration: .35 }, .48);
}

export function onClick() {
  return false;
}