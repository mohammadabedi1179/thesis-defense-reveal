export const html = /* html */`
<style>
.s22-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 38%, rgba(125,157,156,.17), transparent 34%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,.14), transparent 30%),
    radial-gradient(circle at 82% 18%, rgba(184,92,74,.08), transparent 22%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
  color: #463F3A;
}

.s22-slide * { box-sizing: border-box; }

.s22-grid {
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

.s22-num {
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

.s22-main {
  position: absolute;
  inset: 78px 58px 78px 58px;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  gap: 18px;
  align-items: stretch;
}

.s22-left,
.s22-right {
  position: relative;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,.90);
  background: rgba(255,253,249,.78);
  box-shadow:
    0 28px 70px rgba(70,63,58,.14),
    inset 0 0 0 1px rgba(255,255,255,.35);
  overflow: hidden;
}

.s22-left::before,
.s22-right::before {
  content: "";
  position: absolute;
  inset: 16px;
  border-radius: 26px;
  border: 1px dashed rgba(216,202,189,.72);
  pointer-events: none;
}

.s22-left {
  padding: 42px 38px 34px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.s22-kicker {
  display: inline-block;
  align-self: flex-start;
  margin-bottom: 14px;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,.82);
  background: rgba(250,246,240,.78);
  color: rgba(107,98,91,.72);
  font-size: 12px;
  font-weight: 900;
}

.s22-title {
  margin: 0;
  font-size: 50px;
  line-height: 1.14;
  font-weight: 980;
  letter-spacing: -.03em;
  color: #463F3A;
}

.s22-sub {
  margin: 18px 0 0;
  max-width: 540px;
  color: #6B625B;
  font-size: 16px;
  line-height: 1.95;
  font-weight: 680;
}

.s22-thanks-line {
  margin-top: 28px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  border-radius: 18px;
  background: rgba(125,157,156,.10);
  border: 1px solid rgba(125,157,156,.22);
  color: #4E6766;
  font-size: 14px;
  font-weight: 850;
  width: fit-content;
}

.s22-thanks-line .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #7D9D9C;
}

.s22-right {
  padding: 28px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.s22-panel-title {
  position: relative;
  z-index: 2;
  margin: 2px 4px 4px;
  font-size: 20px;
  line-height: 1.4;
  font-weight: 950;
  color: #463F3A;
}

.s22-card {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  min-height: 0;
  border-radius: 24px;
  border: 1px solid rgba(216,202,189,.86);
  background: rgba(250,246,240,.84);
  box-shadow: 0 14px 30px rgba(70,63,58,.07);
  padding: 16px 16px 14px 64px;
  overflow: hidden;
  opacity: 0;
  transform: translateY(18px);
  animation: s22Reveal .5s ease forwards;
}

.s22-card:nth-of-type(2) { animation-delay: .45s; }
.s22-card:nth-of-type(3) { animation-delay: .75s; }
.s22-card:nth-of-type(4) { animation-delay: 1.05s; }
.s22-card:nth-of-type(5) { animation-delay: 1.35s; }

@keyframes s22Reveal {
  to { opacity: 1; transform: translateY(0); }
}

.s22-card::after {
  content: "";
  position: absolute;
  left: -36px;
  bottom: -36px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #7D9D9C;
  opacity: .10;
}

.s22-card.gold::after { background: #C9A27E; opacity: .13; }
.s22-card.red::after { background: #B85C4A; opacity: .10; }

.s22-icon {
  position: absolute;
  left: 16px;
  top: 16px;
  width: 36px;
  height: 36px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: #FAF6F0;
  border: 1px solid rgba(216,202,189,.88);
  color: #7D9D9C;
  font-size: 17px;
  font-weight: 950;
}

.s22-card.gold .s22-icon { color: #B3875E; }
.s22-card.red .s22-icon { color: #B85C4A; }

.s22-card h3 {
  margin: 0 0 6px;
  font-size: 15.2px;
  line-height: 1.45;
  font-weight: 950;
  color: #463F3A;
}

.s22-card p {
  margin: 0;
  color: #6B625B;
  font-size: 11.8px;
  line-height: 1.78;
  font-weight: 670;
}

.s22-footer {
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

.s22-footer i {
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: rgba(183,169,154,.88);
}
</style>

<div class="slide-canvas s22-slide" dir="rtl">
  <div class="s22-grid"></div>
  <div class="s22-num">اسلاید ۲۲</div>

  <main class="s22-main" id="s22-main">
    <section class="s22-left" id="s22-left">
      <span class="s22-kicker">پایان ارائه</span>

      <h1 class="s22-title">
        سپاسگزارم
      </h1>

      <p class="s22-sub">
        از همراهی، حمایت و راهنمایی همه افرادی که در مسیر انجام این پژوهش
        در کنار من بودند صمیمانه قدردانی می‌کنم.
      </p>

      <div class="s22-thanks-line">
        <span class="dot"></span>
        <span>با تشکر از توجه شما</span>
      </div>
    </section>

    <section class="s22-right" id="s22-right">
      <h2 class="s22-panel-title">قدردانی از</h2>

      <div class="s22-card">
        <div class="s22-icon">UT</div>
        <h3>اعضای گروه سیستم‌ها و فناوری‌ها ـ دانشگاه تهران</h3>
        <p>
          به‌پاس حمایت علمی، آموزشی و فراهم‌کردن بستر لازم برای انجام این پژوهش.
        </p>
      </div>

      <div class="s22-card gold">
        <div class="s22-icon">AI</div>
        <h3>اعضای آزمایشگاه هوش مصنوعی کاربردی</h3>
        <p>
          به‌دلیل همکاری، همفکری، تبادل تجربه و همراهی در مسیر توسعه و ارزیابی سامانه.
        </p>
      </div>

      <div class="s22-card">
        <div class="s22-icon">∞</div>
        <h3>اساتید، داوران و همه همراهان علمی</h3>
        <p>
          برای بازخوردهای ارزشمند، دقت نظر و کمک به ارتقای کیفیت این پایان‌نامه.
        </p>
      </div>

      <div class="s22-card red">
        <div class="s22-icon">♥</div>
        <h3>خانواده</h3>
        <p>
          برای صبر، پشتیبانی همیشگی و دلگرمی در تمام مراحل این مسیر.
        </p>
      </div>

      <div class="s22-card gold">
        <div class="s22-icon">★</div>
        <h3>دوستان</h3>
        <p>
          برای همراهی، انرژی مثبت و حضور ارزشمندشان در این مسیر پژوهشی.
        </p>
      </div>
    </section>
  </main>

  <footer class="s22-footer" id="s22-footer">
    <span>گروه سیستم‌ها و فناوری‌ها</span>
    <i></i>
    <span>آزمایشگاه هوش مصنوعی کاربردی</span>
    <i></i>
    <span>خانواده</span>
    <i></i>
    <span>دوستان</span>
  </footer>
</div>
`;

export function animate(slide) {
  const gsap = window.gsap;
  const root = slide.querySelector('.s22-slide') || slide;

  const left = root.querySelector('#s22-left');
  const right = root.querySelector('#s22-right');
  const footer = root.querySelector('#s22-footer');

  if (!gsap) return;

  gsap.killTweensOf([left, right, footer]);

  gsap.set(left, { autoAlpha: 0, x: 16, scale: .99 });
  gsap.set(right, { autoAlpha: 0, x: -16, scale: .99 });
  gsap.set(footer, { autoAlpha: 0, y: 10 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(left, { autoAlpha: 1, x: 0, scale: 1, duration: .58 }, .08);
  tl.to(right, { autoAlpha: 1, x: 0, scale: 1, duration: .58 }, .20);
  tl.to(footer, { autoAlpha: 1, y: 0, duration: .35 }, .58);
}

export function onClick() {
  return false;
}