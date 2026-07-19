import './style.css';
import gsap from 'gsap';

export const html = /* html */`
<div class="slide-canvas agenda-canvas">

  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>

  <div class="ag-header agenda-anim" dir="rtl">
    <span class="ag-eyebrow">۰۲ / ساختار ارائه</span>
    <h2 class="ag-title-main">محتوای ارائه</h2>
  </div>

  <div class="ag-divider"></div>

  <div class="ag-grid">
    <div class="ag-item agenda-anim" dir="rtl" data-col="r">
      <span class="ag-num">۰۱</span>
      <div class="ag-body"><div class="ag-item-title">مقدمه و بیان مسئله</div><div class="ag-item-sub">ناوبری خودران اسکوتر برقی در محیط‌های دینامیکی</div></div>
    </div>
    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۰۴</span>
      <div class="ag-body"><div class="ag-item-title">طراحی و شبیه‌سازی</div><div class="ag-item-sub">معماری LSTM-SAC، سپر ایمنی و یادگیری مرحله‌ای</div></div>
    </div>
    <div class="ag-item agenda-anim" dir="rtl" data-col="r">
      <span class="ag-num">۰۲</span>
      <div class="ag-body"><div class="ag-item-title">مروری بر ادبیات</div><div class="ag-item-sub">روش‌های کلاسیک، یادگیری ماشین و الگوریتم‌های یادگیری تقویتی</div></div>
    </div>
    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۰۵</span>
      <div class="ag-body"><div class="ag-item-title">پیاده‌سازی عملی</div><div class="ag-item-sub">ساخت نمونه، لایه ادراک حسگری و آزمون‌های واقعی</div></div>
    </div>
    <div class="ag-item agenda-anim" dir="rtl" data-col="r">
      <span class="ag-num">۰۳</span>
      <div class="ag-body"><div class="ag-item-title">چهارچوب نظری</div><div class="ag-item-sub">فرآیند تصمیم‌گیری مارکوف، بهینه‌سازی آنتروپی و الگوریتم SAC</div></div>
    </div>
    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۰۶</span>
      <div class="ag-body"><div class="ag-item-title">نتایج و ارزیابی</div><div class="ag-item-sub">تحلیل عملکرد، مقایسه با خطوط پایه و جمع‌بندی</div></div>
    </div>
  </div>

  <div class="pov-nav-hint" dir="rtl">
    ادامه به صورت خودکار · برای رد شدن سریع‌تر <kbd>فاصله</kbd> را فشار دهید
  </div>

</div>
`;

export function animate(slide) {
  if (!slide) return;
  const q  = (s,sel) => s?.querySelector(sel)    ?? null;
  const qa = (s,sel) => s?.querySelectorAll(sel) ?? [];

  gsap.killTweensOf(slide.querySelectorAll('*'));
  gsap.set(qa(slide,'.agenda-anim'), {opacity:0, y:26});
  gsap.set(q(slide,'.ag-divider'),   {scaleY:0, transformOrigin:'top center', opacity:0});
  gsap.set(qa(slide,'.warm-orb'),    {opacity:0, scale:0.82});
  gsap.set(q(slide,'.soft-grid'),    {opacity:0});

  const tl = gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to(q(slide,'.soft-grid'),    {opacity:0.42, duration:0.6}, 0.05);
  tl.to(qa(slide,'.warm-orb'),    {opacity:1, scale:1, duration:1.0, stagger:0.14}, 0.08);
  tl.to(q(slide,'.ag-header'),    {opacity:1, y:0, duration:0.55}, 0.28);
  tl.to(q(slide,'.ag-divider'),   {scaleY:1, opacity:1, duration:0.7, ease:'power2.out'}, 0.55);
  const items = [...slide.querySelectorAll('.ag-item')];
  items.forEach((item, i) => {
    const col   = item.dataset.col;
    const delay = col === 'r' ? 0.70 + Math.floor(i/2)*0.14 : 0.84 + Math.floor(i/2)*0.14;
    tl.to(item, {opacity:1, y:0, duration:0.52}, delay);
  });
}
