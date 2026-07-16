import './style.css';
import gsap from 'gsap';

export const html = /* html */`
<div class="slide-canvas title-canvas">

  <div class="soft-grid"></div>
  <div class="warm-orb orb-one"></div>
  <div class="warm-orb orb-two"></div>
  <div class="warm-orb orb-three"></div>

  <!-- ── LEFT ZONE: LSTM-SAC network visualization ── -->
  <div class="ts-rl-stage title-anim">
    <div class="ts-rl-card">

      <div class="ts-rl-header">
        <span class="ts-rl-label">شبکه عصبی سیاست‌گذار · LSTM-SAC</span>
        <span class="ts-rl-pulse"></span>
      </div>

      <canvas id="rl-canvas"></canvas>

      <!-- Proposal C: horizontal RL loop (replaces reward curve) -->
      <div class="ts-card-loop">
        <svg class="ts-card-loop-svg" viewBox="0 0 520 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="18"  y="5" width="104" height="32" rx="8" fill="rgba(125,157,156,0.13)" stroke="#7D9D9C" stroke-width="1.2" stroke-opacity="0.55"/>
          <text x="70"  y="25" text-anchor="middle" class="ts-loop-label">مشاهده</text>
          <line x1="123" y1="21" x2="195" y2="21" stroke="#B7A99A" stroke-width="1.4" stroke-dasharray="4 3" stroke-opacity="0.65" class="ts-arrow-h"/>
          <polygon points="191,16 199,21 191,26" fill="#B7A99A" fill-opacity="0.65"/>
          <rect x="197" y="5" width="104" height="32" rx="8" fill="rgba(183,169,154,0.13)" stroke="#B7A99A" stroke-width="1.2" stroke-opacity="0.55"/>
          <text x="249" y="25" text-anchor="middle" class="ts-loop-label">سیاست</text>
          <line x1="302" y1="21" x2="374" y2="21" stroke="#B7A99A" stroke-width="1.4" stroke-dasharray="4 3" stroke-opacity="0.65" class="ts-arrow-h"/>
          <polygon points="370,16 378,21 370,26" fill="#B7A99A" fill-opacity="0.65"/>
          <rect x="376" y="5" width="104" height="32" rx="8" fill="rgba(201,162,126,0.13)" stroke="#C9A27E" stroke-width="1.2" stroke-opacity="0.55"/>
          <text x="428" y="25" text-anchor="middle" class="ts-loop-label">عمل</text>
          <line x1="428" y1="37" x2="428" y2="51" stroke="#C9A27E" stroke-width="1" stroke-opacity="0.35"/>
          <line x1="70"  y1="37" x2="70"  y2="51" stroke="#C9A27E" stroke-width="1" stroke-opacity="0.35"/>
          <line x1="428" y1="51" x2="70"  y2="51" stroke="#C9A27E" stroke-width="1.2" stroke-dasharray="4 3" stroke-opacity="0.38" class="ts-arrow-ret-h"/>
          <polygon points="74,46 66,51 74,56" fill="#C9A27E" fill-opacity="0.45"/>
          <text x="249" y="49" text-anchor="middle" class="ts-loop-small">پاداش</text>
        </svg>
      </div>

      <div class="ts-rl-chips">
        <span class="ts-chip">یادگیری تقویتی عمیق</span>
        <span class="ts-chip">LSTM-SAC</span>
        <span class="ts-chip">سپر محافظتی</span>
        <span class="ts-chip">مسیریابی ایمن</span>
      </div>

    </div>
  </div>

  <!-- ── RIGHT ZONE: text (RTL) ── -->
  <div class="ts-top title-anim" dir="rtl">
    <img class="ts-logo" src="/images/logo.png" alt="لوگو دانشگاه تهران" />
    <div class="ts-meta">
      <span>دانشگاه تهران</span>
      <span class="ts-dot"></span>
      <span>دانشکده مهندسی مکانیک</span>
    </div>
  </div>

  <div class="ts-badge title-anim" dir="rtl">
    دفاعیه پایان‌نامه کارشناسی ارشد
  </div>

  <div class="ts-titles title-anim" dir="rtl">
    <h1 class="ts-fa-title">
      ناوبری خودران اسکوتر برقی
      <br/>در محیط‌های دینامیکی بر پایه
      <br/><span class="ts-accent">یادگیری تقویتی عمیق ایمن</span>
    </h1>
    <p class="ts-en-title" dir="ltr">
      Safe Deep Reinforcement Learning for Autonomous Navigation of an Electric Scooter
    </p>
  </div>

  <div class="ts-divider title-anim"></div>

  <div class="ts-author title-anim" dir="rtl">
    <div class="ts-author-name">محمد مهدی عابدی</div>
    <div class="ts-advisors">
      استادان راهنما: دکتر مسعود شریعت پناهی &nbsp;·&nbsp; دکتر محمدرضا حائری یزدی
    </div>
    <div class="ts-dept">
      گروه طراحی کاربردی &nbsp;·&nbsp; پردیس دانشکده‌های فنی &nbsp;·&nbsp; دانشگاه تهران
    </div>
  </div>

  <div class="ts-bottom title-anim" dir="rtl">
    <span class="ts-index">۰۱ &nbsp;/&nbsp; شروع دفاعیه</span>
    <span class="ts-hint">برای شروع کلیک کنید یا <kbd>فاصله</kbd> را فشار دهید</span>
  </div>

</div>
`;

let rlAnimId = null;
let _titleStep = 0;


function initSACCanvas() {
  const canvas = document.getElementById('rl-canvas');
  if (!canvas) return;
  if (rlAnimId) { cancelAnimationFrame(rlAnimId); rlAnimId = null; }

  // Defer if layout not ready
  const W0 = canvas.offsetWidth, H0 = canvas.offsetHeight;
  if (!W0 || !H0) { rlAnimId = requestAnimationFrame(() => initSACCanvas()); return; }

  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  const W = W0, H = H0;
  canvas.width  = W * DPR;
  canvas.height = H * DPR;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  // Palette
  const C = {
    text: '#463F3A', muted: '#6B625B',
    teal: '#7D9D9C', amber: '#C9A27E', accent: '#B7A99A',
    q1:   '#8AABA6', q2:    '#C4A288',
  };

  // ── Layout: top-to-bottom data flow ─────────────────────────────
  const PAD = 14;
  const IW  = W - PAD * 2;

  // Left column (fixed features) vs right column (obstacles + LSTM)
  const LW  = Math.floor(IW * 0.43);
  const RW  = IW - LW - 12;
  const RX  = PAD + LW + 12;
  const LCX = PAD + LW / 2;
  const RCX = RX + RW / 2;
  const CCX = PAD + IW / 2;   // concat center-x

  // Three MLP columns
  const MW = Math.floor((IW - 16) / 3);
  const MX = [PAD, PAD + MW + 8, PAD + MW * 2 + 16];
  const MC = [PAD + MW/2, PAD + MW*1.5 + 8, PAD + MW*2.5 + 16];

  // Box heights
  const HI = 90, HL = 100, HC = 50, HM = 78, HO = 50;

  // Row tops
  const Y1 = 10;
  const Y2 = Y1 + HI + 44;
  const Y3 = Y2 + HL + 32;
  const Y4 = Y3 + HC + 32;
  const Y5 = Y4 + HM + 26;

  // All boxes
  const bx = {
    fixed:  { x: PAD,  y: Y1, w: LW,   h: HI, cx: LCX, cy: Y1+HI/2 },
    obs:    { x: RX,   y: Y1, w: RW,   h: HI, cx: RCX, cy: Y1+HI/2 },
    lstm:   { x: RX,   y: Y2, w: RW,   h: HL, cx: RCX, cy: Y2+HL/2 },
    cat:    { x: PAD,  y: Y3, w: IW,   h: HC, cx: CCX, cy: Y3+HC/2 },
    actor:  { x: MX[0], y: Y4, w: MW, h: HM, cx: MC[0], cy: Y4+HM/2 },
    q1:     { x: MX[1], y: Y4, w: MW, h: HM, cx: MC[1], cy: Y4+HM/2 },
    q2:     { x: MX[2], y: Y4, w: MW, h: HM, cx: MC[2], cy: Y4+HM/2 },
    outA:   { x: MX[0], y: Y5, w: MW, h: HO, cx: MC[0], cy: Y5+HO/2 },
    outQ1:  { x: MX[1], y: Y5, w: MW, h: HO, cx: MC[1], cy: Y5+HO/2 },
    outQ2:  { x: MX[2], y: Y5, w: MW, h: HO, cx: MC[2], cy: Y5+HO/2 },
  };
  const bot = b => b.y + b.h;

  // ── Nodes ───────────────────────────────────────────────────────
  const allNodes = [];
  function mkN(x, y, r, color) {
    const n = { x, y, r, color, phase: Math.random()*Math.PI*2,
                act: 0.3+Math.random()*0.6, target: 0.3+Math.random()*0.6 };
    allNodes.push(n); return n;
  }

  // Fixed: 14 dots in 2 rows of 7
  const fixedNodes = [];
  { const cols=7, rows=2, spX=(bx.fixed.w-28)/(cols-1);
    for (let r=0; r<rows; r++) for (let c=0; c<cols; c++)
      fixedNodes.push(mkN(bx.fixed.x+14+c*spX, bx.fixed.y+50+r*19, 4.2, C.teal)); }

  // Obstacles: 10 slots, 2×5 grid
  const obsNodes = [];
  { const cols=5, rows=2, spX=(bx.obs.w-28)/(cols-1);
    for (let r=0; r<rows; r++) for (let c=0; c<cols; c++)
      obsNodes.push(mkN(bx.obs.x+14+c*spX, bx.obs.y+50+r*19, 4.2, C.accent)); }

  // LSTM: 5 hidden-state nodes
  const lstmNodes = [];
  { const n=5, spX=(bx.lstm.w-28)/(n-1);
    for (let i=0; i<n; i++)
      lstmNodes.push(mkN(bx.lstm.x+14+i*spX, bx.lstm.cy+18, 5.5, C.teal)); }

  // Concat: 5 merge nodes
  const catNodes = [];
  { const n=5, spX=(bx.cat.w-32)/(n-1);
    for (let i=0; i<n; i++)
      catNodes.push(mkN(bx.cat.x+16+i*spX, bx.cat.cy, 4.8, C.amber)); }

  // MLP boxes: 3×2 nodes each
  function mkMLP(b, color) {
    const ns=[], spX=(b.w-28)/2, spY=b.h-42;
    for (let r=0; r<2; r++) for (let c=0; c<3; c++)
      ns.push(mkN(b.x+14+c*spX, b.y+26+r*spY, 5, color));
    return ns;
  }
  const actorNodes = mkMLP(bx.actor, C.teal);
  const q1Nodes    = mkMLP(bx.q1,    C.q1);
  const q2Nodes    = mkMLP(bx.q2,    C.q2);

  // ── Particles ───────────────────────────────────────────────────
  const particles = [];
  function spawn(x0, y0, x1, y1, color, n=10) {
    for (let i=0; i<n; i++)
      particles.push({ x0, y0, x1, y1, color,
        t: -Math.random()*0.9, speed: 0.004+Math.random()*0.007 });
  }
  // Per-weight-line particles: each dot travels its own node-to-node connection
  function spawnWt(fromNodes, toNodes, color, n=1) {
    fromNodes.forEach(src => toNodes.forEach(dst => {
      for (let k=0; k<n; k++)
        particles.push({ x0:src.x, y0:src.y, x1:dst.x, y1:dst.y,
          color, t:-Math.random()*1.8, speed:0.0025+Math.random()*0.006 });
    }));
  }
  spawnWt(fixedNodes,  catNodes,   C.teal,   1);  // 14×5 = 70 lines
  spawnWt(obsNodes,    lstmNodes,  C.accent,  1);  // 10×5 = 50 lines
  spawnWt(lstmNodes,   catNodes,   C.teal,   1);  //  5×5 = 25 lines
  spawnWt(catNodes,    actorNodes, C.amber,  1);  //  5×6 = 30 lines
  spawnWt(catNodes,    q1Nodes,    C.q1,     1);  //  5×6 = 30 lines
  spawnWt(catNodes,    q2Nodes,    C.q2,     1);  //  5×6 = 30 lines
  // MLP → output boxes: no per-node target, use single path
  spawn(bx.actor.cx, bot(bx.actor), bx.outA.cx,  bx.outA.y,  C.amber, 5);
  spawn(bx.q1.cx,    bot(bx.q1),    bx.outQ1.cx, bx.outQ1.y, C.q1,    5);
  spawn(bx.q2.cx,    bot(bx.q2),    bx.outQ2.cx, bx.outQ2.y, C.q2,    5);

  // ── Helpers ────────────────────────────────────────────────────
  function rrect(b, fill, stroke, r=12, lw=1.3) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, r);
    ctx.fillStyle=fill; ctx.fill();
    if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=lw; ctx.stroke(); }
    ctx.restore();
  }

  function arr(x1, y1, x2, y2, color, alpha=0.55, lw=1.5, dash=[]) {
    ctx.save(); ctx.globalAlpha=alpha; ctx.strokeStyle=color;
    ctx.lineWidth=lw; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha=alpha; ctx.fillStyle=color;
    const a=Math.atan2(y2-y1, x2-x1);
    ctx.beginPath(); ctx.moveTo(x2,y2);
    ctx.lineTo(x2-7*Math.cos(a-0.42), y2-7*Math.sin(a-0.42));
    ctx.lineTo(x2-7*Math.cos(a+0.42), y2-7*Math.sin(a+0.42));
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function lbl(txt, x, y, size=11, weight=600, color=C.muted, align='center') {
    ctx.save(); ctx.textAlign=align; ctx.textBaseline='middle';
    ctx.font=`${weight} ${size}px Vazirmatn,Tahoma,Arial`;
    ctx.fillStyle=color; ctx.fillText(txt,x,y); ctx.restore();
  }

  function drawParticle(p) {
    p.t += p.speed;
    if (p.t > 1) p.t = -Math.random()*0.7;
    if (p.t < 0) return;
    const t2 = p.t<0.5 ? 2*p.t*p.t : -1+(4-2*p.t)*p.t;
    const x = p.x0+(p.x1-p.x0)*t2, y = p.y0+(p.y1-p.y0)*t2;
    const al = Math.sin(p.t*Math.PI);
    ctx.save(); ctx.shadowBlur=10; ctx.shadowColor=p.color;
    ctx.globalAlpha=al*0.82; ctx.fillStyle=p.color;
    ctx.beginPath(); ctx.arc(x,y,2.7,0,Math.PI*2); ctx.fill(); ctx.restore();
  }

  function drawNode(n, tick) {
    n.act += (n.target-n.act)*0.022;
    const rr = n.r*(1+Math.sin(tick*0.038+n.phase)*0.1);
    ctx.save();
    const g = ctx.createRadialGradient(n.x,n.y,0, n.x,n.y,rr*3.2);
    g.addColorStop(0,n.color); g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.globalAlpha=0.1+n.act*0.18; ctx.beginPath(); ctx.arc(n.x,n.y,rr*3,0,Math.PI*2);
    ctx.fillStyle=g; ctx.fill();
    ctx.globalAlpha=0.42+n.act*0.55; ctx.beginPath(); ctx.arc(n.x,n.y,rr,0,Math.PI*2);
    ctx.fillStyle=n.color; ctx.fill();
    ctx.strokeStyle=n.color; ctx.lineWidth=1; ctx.globalAlpha=0.68; ctx.stroke();
    ctx.restore();
  }

  function drawWeights(from, to, color, alpha=0.08) {
    from.forEach(a => to.forEach(b => {
      ctx.save(); ctx.globalAlpha=alpha*a.act*b.act*1.4;
      ctx.strokeStyle=color; ctx.lineWidth=0.65;
      ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      ctx.restore();
    }));
  }

  // LSTM unrolled cells with recurrence arc
  function drawLSTMInternals(tick) {
    const lb = bx.lstm;
    const phase = tick * 0.05;
    const cellW = Math.floor((lb.w - 22) / 3) - 5;
    const cellH = 28;
    const gap = 6;
    const totalCW = 3*cellW + 2*gap;
    const sx = lb.cx - totalCW/2;
    const cy = bot(lb) - cellH - 10;

    // 3 unrolled LSTM cells
    for (let i=0; i<3; i++) {
      const cx = sx + i*(cellW+gap);
      const al = 0.28 + (i===2 ? 0.28 : 0) + 0.1*Math.sin(phase+i*1.1);
      ctx.save(); ctx.globalAlpha=al;
      ctx.beginPath(); ctx.roundRect(cx, cy, cellW, cellH, 4);
      ctx.fillStyle='rgba(125,157,156,0.18)'; ctx.fill();
      ctx.strokeStyle=C.teal; ctx.lineWidth=1; ctx.stroke();
      ctx.globalAlpha = al + 0.25;
      lbl(i<2 ? `h${i+1}` : 'hₙ', cx+cellW/2, cy+cellH/2, 9, 700, C.teal);
      ctx.restore();

      // inter-cell arrow
      if (i < 2) {
        const ax1=cx+cellW+1, ax2=cx+cellW+gap-1, ay=cy+cellH/2;
        ctx.save(); ctx.globalAlpha=0.42+0.08*Math.sin(phase);
        ctx.strokeStyle=C.teal; ctx.lineWidth=1.2;
        ctx.beginPath(); ctx.moveTo(ax1,ay); ctx.lineTo(ax2-4,ay); ctx.stroke();
        ctx.fillStyle=C.teal; ctx.beginPath();
        ctx.moveTo(ax2,ay); ctx.lineTo(ax2-5,ay-3); ctx.lineTo(ax2-5,ay+3);
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
    }

    // Recurrence arc above cells
    const arcCX = sx + totalCW/2;
    const arcY  = cy - 6;
    const arcRX = totalCW * 0.52;
    const arcRY = 12;
    ctx.save();
    ctx.globalAlpha = 0.28 + 0.12*Math.sin(phase*0.8);
    ctx.strokeStyle=C.teal; ctx.lineWidth=1.3; ctx.setLineDash([3,3]);
    ctx.beginPath(); ctx.ellipse(arcCX, arcY, arcRX, arcRY, 0, 0, Math.PI);
    ctx.stroke(); ctx.setLineDash([]);
    // arrowhead at left
    ctx.globalAlpha=0.4; ctx.fillStyle=C.teal;
    ctx.beginPath();
    ctx.moveTo(sx, arcY); ctx.lineTo(sx+5,arcY-4); ctx.lineTo(sx+5,arcY+4);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha=0.38;
    lbl('↺ recurrence', arcCX, arcY-arcRY-7, 8.5, 600, C.teal);
    ctx.restore();
  }

  // ── Main loop ────────────────────────────────────────────────────
  let tick=0, last=0;

  function frame(ts) {
    rlAnimId = requestAnimationFrame(frame);
    if (ts-last < 1000/30) return;
    last=ts; tick++;

    if (tick%40===0) allNodes.forEach(n => { n.target=0.1+Math.random()*0.9; });

    ctx.clearRect(0,0,W,H);

    // Faint card bg
    rrect({x:3,y:3,w:W-6,h:H-6}, 'rgba(250,246,240,0.18)', 'rgba(216,202,189,0.22)', 16);

    // ── Arrows (drawn before boxes so boxes sit on top) ──────────
    arr(bx.fixed.cx,  bot(bx.fixed), bx.fixed.cx, bx.cat.y,   C.teal,  0.42,1.5,[5,4]);
    arr(bx.obs.cx,    bot(bx.obs),   bx.obs.cx,   bx.lstm.y,  C.accent,0.42,1.5,[5,4]);
    arr(bx.lstm.cx,   bot(bx.lstm),  bx.lstm.cx,  bx.cat.y,   C.teal,  0.42,1.5,[5,4]);
    arr(bx.actor.cx,  bot(bx.cat),   bx.actor.cx, bx.actor.y, C.amber, 0.48,1.5,[5,4]);
    arr(bx.q1.cx,     bot(bx.cat),   bx.q1.cx,    bx.q1.y,    C.q1,    0.44,1.5,[5,4]);
    arr(bx.q2.cx,     bot(bx.cat),   bx.q2.cx,    bx.q2.y,    C.q2,    0.44,1.5,[5,4]);
    arr(bx.actor.cx,  bot(bx.actor), bx.outA.cx,  bx.outA.y,  C.amber, 0.55,1.5);
    arr(bx.q1.cx,     bot(bx.q1),    bx.outQ1.cx, bx.outQ1.y, C.q1,    0.50,1.5);
    arr(bx.q2.cx,     bot(bx.q2),    bx.outQ2.cx, bx.outQ2.y, C.q2,    0.50,1.5);

    // Action feedback to critics (dashed)
    const fbY = bot(bx.outA) + 5;
    ctx.save(); ctx.globalAlpha=0.17; ctx.strokeStyle=C.amber;
    ctx.lineWidth=1; ctx.setLineDash([3,5]);
    // outA → Q1
    ctx.beginPath(); ctx.moveTo(bx.outA.cx,bot(bx.outA));
    ctx.lineTo(bx.outA.cx,fbY); ctx.lineTo(bx.outQ1.cx,fbY);
    ctx.lineTo(bx.outQ1.cx,bot(bx.outQ1)); ctx.stroke();
    // outA → Q2
    ctx.beginPath(); ctx.moveTo(bx.outA.cx,bot(bx.outA));
    ctx.lineTo(bx.outA.cx,fbY+6); ctx.lineTo(bx.outQ2.cx,fbY+6);
    ctx.lineTo(bx.outQ2.cx,bot(bx.outQ2)); ctx.stroke();
    ctx.restore();
    lbl('a → Critics', (bx.outA.cx+bx.outQ1.cx)/2, fbY+3, 8, 500, 'rgba(201,162,126,0.46)');

    // ── Weight lines ─────────────────────────────────────────────
    drawWeights(fixedNodes, catNodes,   C.teal,  0.09);
    drawWeights(obsNodes,   lstmNodes,  C.accent, 0.07);
    drawWeights(lstmNodes,  catNodes,   C.teal,  0.10);
    drawWeights(catNodes,   actorNodes, C.amber, 0.09);
    drawWeights(catNodes,   q1Nodes,    C.q1,    0.08);
    drawWeights(catNodes,   q2Nodes,    C.q2,    0.08);

    // ── Boxes ────────────────────────────────────────────────────
    rrect(bx.fixed, 'rgba(125,157,156,0.09)', 'rgba(125,157,156,0.40)');
    rrect(bx.obs,   'rgba(183,169,154,0.09)', 'rgba(183,169,154,0.40)');
    rrect(bx.lstm,  'rgba(125,157,156,0.13)', 'rgba(125,157,156,0.54)', 13);
    rrect(bx.cat,   'rgba(201,162,126,0.13)', 'rgba(201,162,126,0.54)', 11);
    rrect(bx.actor, 'rgba(125,157,156,0.09)', 'rgba(125,157,156,0.45)');
    rrect(bx.q1,    'rgba(138,171,166,0.09)', 'rgba(138,171,166,0.45)');
    rrect(bx.q2,    'rgba(196,162,136,0.09)', 'rgba(196,162,136,0.45)');
    rrect(bx.outA,  'rgba(201,162,126,0.14)', 'rgba(201,162,126,0.50)', 9);
    rrect(bx.outQ1, 'rgba(138,171,166,0.11)', 'rgba(138,171,166,0.46)', 9);
    rrect(bx.outQ2, 'rgba(196,162,136,0.11)', 'rgba(196,162,136,0.46)', 9);

    // ── LSTM internals ───────────────────────────────────────────
    drawLSTMInternals(tick);

    // ── Labels ───────────────────────────────────────────────────
    lbl('ویژگی‌های ثابت',      bx.fixed.cx, bx.fixed.y+14, 11, 800, C.teal);
    lbl('fixed · 14D',          bx.fixed.cx, bx.fixed.y+27,  9.5, 600, C.muted);
    lbl('دنباله موانع',         bx.obs.cx,   bx.obs.y+14,   11, 800, C.accent);
    lbl('obstacles · 10 × 5D',  bx.obs.cx,   bx.obs.y+27,    9.5, 600, C.muted);
    lbl('LSTM Encoder',          bx.lstm.cx,  bx.lstm.y+14,  12.5, 900, C.teal);
    lbl('hidden = 64  ·  layers = 1', bx.lstm.cx, bx.lstm.y+27, 9.5, 600, C.muted);
    lbl('Concat',               bx.cat.cx,   bx.cat.cy-9,   13, 900, C.amber);
    lbl('14D + 64D → 78D',      bx.cat.cx,   bx.cat.cy+9,    9.5, 600, C.muted);
    lbl('Actor',                bx.actor.cx, bx.actor.y+15, 12, 900, C.teal);
    lbl('256 → 256',            bx.actor.cx, bot(bx.actor)-13, 9, 500, C.muted);
    lbl('Critic Q₁',            bx.q1.cx,    bx.q1.y+15,    12, 900, C.q1);
    lbl('256 → 256',            bx.q1.cx,    bot(bx.q1)-13,  9, 500, C.muted);
    lbl('Critic Q₂',            bx.q2.cx,    bx.q2.y+15,    12, 900, C.q2);
    lbl('256 → 256',            bx.q2.cx,    bot(bx.q2)-13,  9, 500, C.muted);
    lbl('μ, log σ(a|s)',        bx.outA.cx,  bx.outA.cy-7,  11, 800, C.amber);
    lbl('→ [v, ω]',             bx.outA.cx,  bx.outA.cy+9,  10, 600, C.muted);
    lbl('Q₁(s, a)',             bx.outQ1.cx, bx.outQ1.cy,   12, 800, C.q1);
    lbl('Q₂(s, a)',             bx.outQ2.cx, bx.outQ2.cy,   12, 800, C.q2);

    // ── Particles ────────────────────────────────────────────────
    particles.forEach(drawParticle);

    // ── Nodes ────────────────────────────────────────────────────
    allNodes.forEach(n => drawNode(n, tick));

    // Footer
    lbl('LSTM-SAC · Actor–Critic · Passive Safety Shield', W/2, H-11, 9.5, 500, 'rgba(107,98,91,0.40)');
  }

  frame(0);
}


export function animate(slide) {
  if (!slide) return;

  _titleStep = 0;

  const q  = (s, sel) => s?.querySelector(sel) ?? null;
  const qa = (s, sel) => s?.querySelectorAll(sel) ?? [];

  gsap.killTweensOf(slide.querySelectorAll('*'));

  const sacCard = q(slide, '.ts-rl-stage');

  const titleItems = [
    q(slide, '.ts-top'),
    q(slide, '.ts-badge'),
    q(slide, '.ts-titles'),
    q(slide, '.ts-divider'),
    q(slide, '.ts-author'),
    q(slide, '.ts-bottom')
  ].filter(Boolean);

  // Background
  gsap.set(q(slide, '.soft-grid'), { opacity: 0 });
  gsap.set(qa(slide, '.warm-orb'), { opacity: 0, scale: 0.82 });

  // Hide all title/right-side content at first
  gsap.set(titleItems, {
    opacity: 0,
    y: 24,
    pointerEvents: 'none'
  });

  gsap.set(q(slide, '.ts-divider'), {
    scaleX: 0,
    transformOrigin: 'right center'
  });

  // Show SAC card first: large, centered, alone
  gsap.set(sacCard, {
    opacity: 0,
    x: 443,
    y: 1,
    scale: 1.14,
    transformOrigin: 'center center'
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(q(slide, '.soft-grid'), {
    opacity: 0.45,
    duration: 0.8
  }, 0.05);

  tl.to(qa(slide, '.warm-orb'), {
    opacity: 1,
    scale: 1,
    duration: 1.1,
    stagger: 0.14
  }, 0.08);

  tl.to(sacCard, {
    opacity: 1,
    duration: 0.9,
    ease: 'power4.out'
  }, 0.20);

  // Start the SAC canvas animation while the big card appears
  tl.add(() => initSACCanvas(), 0.25);
}
function revealTitleAfterSAC(slide) {
  if (!slide) return;

  const q = (sel) => slide.querySelector(sel);

  const sacCard = q('.ts-rl-stage');

  const titleItems = [
    q('.ts-top'),
    q('.ts-badge'),
    q('.ts-titles'),
    q('.ts-divider'),
    q('.ts-author'),
    q('.ts-bottom')
  ].filter(Boolean);

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  // Move SAC card from large center view back to its normal left position
  tl.to(sacCard, {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    duration: 0.9,
    ease: 'power4.inOut'
  }, 0);

  // Reveal title slide content on the right
  tl.to(titleItems, {
    opacity: 1,
    y: 0,
    duration: 0.65,
    stagger: 0.16,
    pointerEvents: 'auto'
  }, 0.35);

  tl.to(q('.ts-divider'), {
    scaleX: 1,
    duration: 0.45,
    ease: 'power3.out'
  }, 1.15);
}
export function onClick(slide) {
  console.log('[TITLE] onClick step:', _titleStep);

  if (_titleStep === 0) {
    revealTitleAfterSAC(slide);
    _titleStep = 1;
    return true;   // stay on slide 1
  }

  return false;    // next click goes to slide 2
}