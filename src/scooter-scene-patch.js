// ═══════════════════════════════════════════════════════════════════════════
// PATCH for scooter-scene.js  — Slide 3→4 Cinematic (Magnifier Checkpoint)
// Apply each block to the indicated location in the original file.
// ═══════════════════════════════════════════════════════════════════════════


// ── BLOCK 1: Add after line 141 (after QUESTION_WP_INDEX constant) ───────
const MAGNIFIER_WP_INDEX = 6;   // waypoint index for the magnifier/book checkpoint


// ── BLOCK 2: Add after line 154 (after cSlideNumSprite declaration) ──────
let cMagnifierSprite = null;   // Sprite: magnifier on book
let cSlideNum4Sprite = null;   // Sprite: "4"


// ── BLOCK 3: Inside playCinematic(), after the cSlideNumSprite reset block
//    (currently around lines 234-237), ADD these lines:
if (cMagnifierSprite) {
  cMagnifierSprite.material.opacity = 0;
  cMagnifierSprite.scale.set(3.0, 3.5, 1);
}
if (cSlideNum4Sprite) {
  cSlideNum4Sprite.material.opacity = 0;
  cSlideNum4Sprite.scale.set(3.0, 3.5, 1);
}


// ── BLOCK 4: Inside _buildCheckpoints(), add after the closing `if (isFirst)`
//    block (around line 477, after the closing brace of the isFirst block).
//    This goes INSIDE the forEach loop:
const isMagnifier = (wpIdx === MAGNIFIER_WP_INDEX);
if (isMagnifier) {
  // Ground glow disc — warm amber pool under the magnifier symbol
  const glowDisc2 = new THREE.Mesh(
    new THREE.CircleGeometry(1.4, 32),
    new THREE.MeshBasicMaterial({ color: 0xc9a27e, transparent: true, opacity: 0.10 })
  );
  glowDisc2.rotation.x = -Math.PI / 2;
  glowDisc2.position.copy(wp);
  glowDisc2.position.y = 0.02;
  cScene.add(glowDisc2);

  // ─── Magnifier+Book sprite ────────────────────────────────────────────
  cMagnifierSprite = _makeMagnifierSprite();
  cMagnifierSprite.position.copy(wp);
  cMagnifierSprite.position.y = 2.8;
  cMagnifierSprite.scale.set(3.0, 3.5, 1);
  cScene.add(cMagnifierSprite);

  // ─── Slide "4" sprite (hidden until arrival) ─────────────────────────
  cSlideNum4Sprite = _makeSymbolSprite('4', '#c9a27e', '#ffffff');
  cSlideNum4Sprite.position.copy(wp);
  cSlideNum4Sprite.position.y = 2.8;
  cSlideNum4Sprite.scale.set(3.0, 3.5, 1);
  cSlideNum4Sprite.material.opacity = 0;
  cScene.add(cSlideNum4Sprite);
}


// ── BLOCK 5: In the render loop (_startLoop function), after lines 700-702
//    (the existing sprite bobbing for cQuestionSprite / cSlideNumSprite),
//    ADD these lines:
const MAGNIFIER_WP = WAYPOINTS[MAGNIFIER_WP_INDEX];
if (cMagnifierSprite && cMagnifierSprite.material.opacity > 0.02)
  cMagnifierSprite.position.y = MAGNIFIER_WP.y + 2.8 + bob;
if (cSlideNum4Sprite && cSlideNum4Sprite.material.opacity > 0.02)
  cSlideNum4Sprite.position.y = MAGNIFIER_WP.y + 2.8 + bob;


// ── BLOCK 6: New private function — add after _makeSymbolSprite (line ~539) ─
function _makeMagnifierSprite() {
  const SIZE = 256;
  const cv   = document.createElement('canvas');
  cv.width   = SIZE;
  cv.height  = SIZE;
  const ctx  = cv.getContext('2d');
  const cx   = SIZE / 2;
  const cy   = SIZE / 2;
  const R    = 108;

  // Amber glow halo rings
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#c9a27e';
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Amber filled background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = '#c9a27e';
  ctx.fill();

  // Thin white inner border
  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // ── Magnifying glass lens ───────────────────────────────────────────────
  const lx = cx - 22, ly = cy - 22, lr = 54;

  // Lens fill (white/cream)
  ctx.beginPath();
  ctx.arc(lx, ly, lr, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(250, 246, 240, 0.94)';
  ctx.fill();

  // Lens border (thick white ring)
  ctx.beginPath();
  ctx.arc(lx, ly, lr, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth   = 11;
  ctx.stroke();

  // ── Book lines inside the lens ──────────────────────────────────────────
  ctx.fillStyle = '#8B6540';  // warm dark amber for text lines
  const lines = [
    { x: lx - 29, w: 58, y: ly - 20, h: 7 },
    { x: lx - 25, w: 50, y: ly - 9,  h: 5 },
    { x: lx - 25, w: 50, y: ly + 0,  h: 5 },
    { x: lx - 25, w: 50, y: ly + 9,  h: 5 },
    { x: lx - 18, w: 36, y: ly + 18, h: 5 },
  ];
  lines.forEach(l => {
    ctx.beginPath();
    ctx.roundRect(l.x, l.y, l.w, l.h, 2);
    ctx.fill();
  });

  // ── Handle ──────────────────────────────────────────────────────────────
  // Drawn from bottom-right of lens outward at 45°
  ctx.beginPath();
  ctx.moveTo(lx + lr * 0.66, ly + lr * 0.66);
  ctx.lineTo(lx + lr * 1.60, ly + lr * 1.60);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth   = 15;
  ctx.lineCap     = 'round';
  ctx.stroke();

  const texture  = new THREE.CanvasTexture(cv);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0 });
  return new THREE.Sprite(material);
}


// ── BLOCK 7: New private function — add after _triggerQuestionMarkReveal ───
async function _triggerMagnifierReveal() {
  // Ring 2 (at MAGNIFIER_WP_INDEX) pulses from teal → amber
  const ring2 = cCheckpointRings[2];
  if (ring2) {
    const col = { r: 0.49, g: 0.62, b: 0.61 };
    gsap.to(col, {
      r: 0.79, g: 0.64, b: 0.49,
      duration: 0.5,
      onUpdate: () => ring2.material.color.setRGB(col.r, col.g, col.b),
    });
    gsap.to(ring2.scale, {
      x: 1.45, y: 1.45, z: 1.45, duration: 0.28, ease: 'power2.out',
      onComplete: () => gsap.to(ring2.scale, { x: 1, y: 1, z: 1, duration: 0.35, ease: 'power2.in' }),
    });
  }

  if (!cMagnifierSprite || !cSlideNum4Sprite) return;

  // Phase A: magnifier shrinks and fades out
  await new Promise(res => {
    gsap.to(cMagnifierSprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42,
      ease: 'power2.in',
    });
    gsap.to(cMagnifierSprite.material, {
      opacity: 0,
      duration: 0.38,
      ease: 'power2.in',
      onComplete: res,
    });
  });

  // Phase B: "4" pops in with back-ease overshoot
  cSlideNum4Sprite.scale.set(0.1, 0.1, 1);

  await new Promise(res => {
    gsap.to(cSlideNum4Sprite.scale, {
      x: 3.6, y: 4.1, z: 1,
      duration: 0.55,
      ease: 'back.out(2.2)',
    });
    gsap.to(cSlideNum4Sprite.material, {
      opacity: 1,
      duration: 0.32,
      ease: 'power1.out',
      onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cSlideNum4Sprite.scale, {
      x: 3.0, y: 3.5, z: 1,
      duration: 0.30,
      ease: 'power2.out',
      onComplete: res,
    })
  );
}


// ── BLOCK 8: New exported function — add before exitCinematic or at end ───
// This is the second cinematic: resumes path from ? checkpoint → magnifier
export async function playCinematic2({ onPOVReady } = {}) {
  await initCinematicScene();   // no-op — already initialized

  // ── 1. Magnifier sprite pops in at its waypoint ───────────────────────
  if (cMagnifierSprite) {
    gsap.fromTo(cMagnifierSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 3.0, y: 3.5, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cMagnifierSprite.material, { opacity: 1, duration: 0.4 });
  }

  // Ring 2 (the magnifier's ring) fades in — previously was at opacity 0.55
  // from the first cinematic ring reveal; re-confirm full brightness
  if (cCheckpointRings[2]) {
    gsap.to(cCheckpointRings[2].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(520);

  // ── 2. Scooter resumes travel: current pos → MAGNIFIER_WP_INDEX ──────
  const startT = cScooterT;                               // stored by _placeScooter
  const t_cp2  = _getArcLengthTForWaypoint(MAGNIFIER_WP_INDEX);
  cCameraMode  = 'FOLLOW';

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t:        t_cp2,
      duration: 9,
      ease:     'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // Ring at ? checkpoint fades out (passed behind us)
  if (cCheckpointRings[1]) {
    gsap.to(cCheckpointRings[1].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(300);

  // ── 3. Magnifier → "4" reveal ─────────────────────────────────────────
  await _triggerMagnifierReveal();

  // Trigger slide 4 transition — no extra click needed
  if (onPOVReady) onPOVReady();
}
