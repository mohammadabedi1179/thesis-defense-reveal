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
      <span class="ag-num">۱</span>
      <div class="ag-body">
        <div class="ag-item-title">مقدمه و بیان مسئله</div>
        <div class="ag-item-sub">ضرورت ناوبری خودران اسکوتر در محیط‌های پویا</div>
      </div>
    </div>

    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۴</span>
      <div class="ag-body">
        <div class="ag-item-title">آموزش و ارزیابی نتایج</div>
        <div class="ag-item-sub">یادگیری مرحله‌ای، سپر ایمنی و مقایسه عملکرد با MPC</div>
      </div>
    </div>

    <div class="ag-item agenda-anim" dir="rtl" data-col="r">
      <span class="ag-num">۲</span>
      <div class="ag-body">
        <div class="ag-item-title">مرور ادبیات و شکاف پژوهشی</div>
        <div class="ag-item-sub">روش‌های کلاسیک، یادگیری تقویتی و محدودیت‌های انتقال به اجرا</div>
      </div>
    </div>

    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۵</span>
      <div class="ag-body">
        <div class="ag-item-title">پیاده‌سازی و نتایج عملی</div>
        <div class="ag-item-sub">زنجیره ادراک، فرمان، کنترل موتور و آزمون‌های واقعی</div>
      </div>
    </div>

    <div class="ag-item agenda-anim" dir="rtl" data-col="r">
      <span class="ag-num">۳</span>
      <div class="ag-body">
        <div class="ag-item-title">طراحی و شبیه‌سازی</div>
        <div class="ag-item-sub">معماری LSTM-SAC، مشاهده حسگری و مدل‌سازی سناریوها</div>
      </div>
    </div>

    <div class="ag-item agenda-anim" dir="rtl" data-col="l">
      <span class="ag-num">۶</span>
      <div class="ag-body">
        <div class="ag-item-title">تحلیل و نتیجه‌گیری</div>
        <div class="ag-item-sub">محدودیت‌ها، درس‌آموخته‌ها، دستاوردها و مسیر ادامه پژوهش</div>
      </div>
    </div>
  </div>

</div>
`;

export function animate(slide) {
  if (!slide) return;

  const q  = (s, sel) => s?.querySelector(sel) ?? null;
  const qa = (s, sel) => s?.querySelectorAll(sel) ?? [];

  gsap.killTweensOf(slide.querySelectorAll('*'));

  gsap.set(qa(slide, '.agenda-anim'), { opacity: 0, y: 26 });
  gsap.set(q(slide, '.ag-divider'), { scaleY: 0, transformOrigin: 'top center', opacity: 0 });
  gsap.set(qa(slide, '.warm-orb'), { opacity: 0, scale: 0.82 });
  gsap.set(q(slide, '.soft-grid'), { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q(slide, '.soft-grid'), { opacity: 0.42, duration: 0.6 }, 0.05);
  tl.to(qa(slide, '.warm-orb'), { opacity: 1, scale: 1, duration: 1.0, stagger: 0.14 }, 0.08);
  tl.to(q(slide, '.ag-header'), { opacity: 1, y: 0, duration: 0.55 }, 0.28);
  tl.to(q(slide, '.ag-divider'), { scaleY: 1, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.55);

  const items = [...slide.querySelectorAll('.ag-item')];

  items.forEach((item, i) => {
    const col = item.dataset.col;
    const delay = col === 'r'
      ? 0.70 + Math.floor(i / 2) * 0.14
      : 0.84 + Math.floor(i / 2) * 0.14;

    tl.to(item, { opacity: 1, y: 0, duration: 0.52 }, delay);
  });
}