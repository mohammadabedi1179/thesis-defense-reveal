import * as THREE from 'three';
import { GLTFLoader }    from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader }   from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

// ─────────────────────────────────────────────────────────────────────────────
// Shared GLTF loader (Draco-ready)
// ─────────────────────────────────────────────────────────────────────────────
const gltfLoader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');
gltfLoader.setDRACOLoader(dracoLoader);

// ─────────────────────────────────────────────────────────────────────────────
// SCENE A — Slide-1 viewport  (unchanged interactive 3-D panel)
// ─────────────────────────────────────────────────────────────────────────────
let viewportReady = false;

export function initScooterScene() {
  if (viewportReady) return;
  viewportReady = true;

  const container = document.getElementById('scooter-viewport');
  const loadingEl = document.getElementById('model-loading');
  if (!container) return;

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, container.clientWidth / container.clientHeight, 0.01, 1000);
  camera.position.set(4.2, 2.4, 5.2);
  camera.lookAt(0, 0.45, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, {
    target:          new THREE.Vector3(0, 0.35, 0),
    enableDamping:   true,
    dampingFactor:   0.08,
    minDistance:     2.4,
    maxDistance:     10.0,
    minPolarAngle:   Math.PI * 0.18,
    maxPolarAngle:   Math.PI * 0.72,
    rotateSpeed:     0.55,
    zoomSpeed:       0.75,
    panSpeed:        0.45,
  });
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  renderer.domElement.addEventListener('pointerdown', e => e.stopPropagation());
  renderer.domElement.addEventListener('wheel',       e => e.stopPropagation(), { passive: true });

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cabd, 2.8));
  const key  = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(4, 5, 6);   scene.add(key);
  const fill = new THREE.DirectionalLight(0xc9a27e, 1.2); fill.position.set(-4, 2, 3); scene.add(fill);
  const rim  = new THREE.DirectionalLight(0x7d9d9c, 1.6); rim.position.set(-2, 4, -5); scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(2.5, 64),
    new THREE.MeshBasicMaterial({ color: 0x463f3a, transparent: true, opacity: 0.08, depthWrite: false })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.42;
  scene.add(ground);

  const modelGroup = new THREE.Group();
  scene.add(modelGroup);

  gltfLoader.load('/models/Scooter_final.glb',
    gltf => {
      const model = gltf.scene;
      const box   = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size   = box.getSize(new THREE.Vector3());
      model.position.sub(center);
      model.scale.setScalar(2.85 / Math.max(size.x, size.y, size.z));
      model.traverse(c => { if (c.isMesh && c.material) c.material.needsUpdate = true; });
      model.rotation.x = Math.PI;
      model.rotation.y = -0.55;
      modelGroup.add(model);
      if (loadingEl) loadingEl.style.display = 'none';
    },
    xhr => { if (loadingEl && xhr.total) loadingEl.innerText = `Loading scooter model... ${Math.round(xhr.loaded / xhr.total * 100)}%`; },
    ()  => { if (loadingEl) loadingEl.innerText = ''; console.warn('Scooter_final.glb not found — viewport empty'); }
  );

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    modelGroup.position.y  = Math.sin(t * 1.4)  * 0.025;
    modelGroup.rotation.y  = Math.sin(t * 0.28) * 0.08;
    controls.update();
    renderer.render(scene, camera);
  })();
}


// ─────────────────────────────────────────────────────────────────────────────
// SCENE B — Full-screen cinematic  (winding path + ? → 3 checkpoint reveal)
// ─────────────────────────────────────────────────────────────────────────────

// Warm indoor palette — matches the presentation theme exactly
const C = {
  bg:          0xf5ede3,
  floor:       0xeee0d0,
  wall:        0xe5d9cc,
  grid:        0xd8cabd,
  path:        0xc9a27e,   // --secondary
  checkpoint:  0x7d9d9c,  // --primary
  boxes:       0xcfc0b0,
  col:         0xd8cabd,
};

// ── Path waypoints — 11 points for a winding, dramatic course ────────────────
// The route curves left/right across the indoor space so the follow-cam
// reveals the environment progressively before arriving at the AI checkpoint.
const WAYPOINTS = [
  new THREE.Vector3(  0, 0,   0),   // 0 ─ start
  new THREE.Vector3(  3, 0,   4),   // 1
  new THREE.Vector3(  7, 0,   4),   // 2
  new THREE.Vector3( 11, 0,   1),   // 3 ─ minor ring
  new THREE.Vector3( 15, 0,   3),   // 4 ─ FIRST CHECKPOINT: question mark  ★
  new THREE.Vector3( 18, 0,  -5),   // 5
  new THREE.Vector3( 21, 0,   2),   // 6 ─ magnifier checkpoint
  new THREE.Vector3( 25, 0,   0),   // 7 ─ bend entry
  new THREE.Vector3( 29, 0,  -8),   // 8 ─ sharp LEFT bend  ←
  new THREE.Vector3( 34, 0,  -6),   // 9 ─ straightening out
  new THREE.Vector3( 39, 0,   0),   // 10 ─ AI checkpoint  ★
];

// Waypoint indices that receive visible checkpoint rings
const CHECKPOINT_WP_INDICES = [4, 6, 10];
const QUESTION_WP_INDEX     = 4;    // which WAYPOINTS entry has the ? symbol
const MAGNIFIER_WP_INDEX    = 6;    // which WAYPOINTS entry has the magnifier/book symbol
const AI_WP_INDEX           = 10;   // which WAYPOINTS entry has the AI/brain checkpoint

// Overview camera — elevated and slightly behind the path for the reveal shot
const OV_POS  = new THREE.Vector3(12, 24, 32);
const OV_LOOK = new THREE.Vector3(12,  0,  0);

// ── Module-level cinematic state ─────────────────────────────────────────────
let cScene, cRenderer, cCamera, cClock;
let cScooterGroup   = null;
let cHumans         = [];
let cPathCurve, cPathLine;
let cCheckpointRings = [];    // one THREE.Mesh torus per CHECKPOINT_WP_INDICES entry
let cQuestionSprite  = null;  // Sprite: "?"
let cSlideNumSprite  = null;  // Sprite: "3"
let cMagnifierSprite = null;  // Sprite: magnifier on book
let cSlideNum4Sprite = null;  // Sprite: "4"
let cAISprite        = null;  // Sprite: AI neural network symbol
let cSlideNum6Sprite = null;  // Sprite: "6"
let cGoalLight       = null;  // PointLight at path end
let cScooterT        = 0;
let cScooterForward  = new THREE.Vector3(1, 0, 0);
let cCameraMode      = 'OVERVIEW'; // OVERVIEW | FOLLOW | POV
let cReady           = false;
let cReadyPromise    = null;

// ─────────────────────────────────────────────────────────────────────────────
// Canvas visibility helpers
// ─────────────────────────────────────────────────────────────────────────────

function _getCinematicCanvas() {
  return document.getElementById('cinematic-canvas');
}

function _parkCinematicCanvas(canvas = _getCinematicCanvas()) {
  if (!canvas) return;

  gsap.killTweensOf(canvas);

  Object.assign(canvas.style, {
    display: 'block',
    opacity: '0',
    visibility: 'visible',
    pointerEvents: 'none',
    zIndex: '0',
  });
}

function _showCinematicCanvas(canvas = _getCinematicCanvas()) {
  if (!canvas) return;

  gsap.killTweensOf(canvas);

  Object.assign(canvas.style, {
    display: 'block',
    opacity: '0',
    visibility: 'visible',
    pointerEvents: 'auto',
    zIndex: '80',
  });
}

function _renderCinematicFrame() {
  if (!cRenderer || !cScene || !cCamera) return;

  try {
    cRenderer.compile(cScene, cCamera);
  } catch (err) {
    console.warn('Cinematic compile skipped:', err);
  }

  try {
    cRenderer.render(cScene, cCamera);
  } catch (err) {
    console.warn('Cinematic render skipped:', err);
  }
}

function _snapFollowCamera() {
  if (!cScooterGroup || !cCamera) return;

  const behind = cScooterForward.clone().multiplyScalar(-7);
  const camPos = cScooterGroup.position
    .clone()
    .add(behind)
    .add(new THREE.Vector3(0, 4, 0));

  const lookAt = cScooterGroup.position
    .clone()
    .add(new THREE.Vector3(0, 0.8, 0));

  cCamera.position.copy(camPos);
  cCamera.lookAt(lookAt);
}


// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

export function preloadCinematicScene() {
  _parkCinematicCanvas();

  return initCinematicScene().then(() => {
    _parkCinematicCanvas();
    return true;
  });
}
export function initCinematicScene() {
  if (cReadyPromise) return cReadyPromise;

  cReadyPromise = new Promise(resolve => {
    const canvas = _getCinematicCanvas();
    if (!canvas) { resolve(); return; }
    // Keep preload invisible on slide 1.
    _parkCinematicCanvas(canvas);

    cRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    cRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    cRenderer.setSize(window.innerWidth, window.innerHeight);
    cRenderer.outputColorSpace  = THREE.SRGBColorSpace;
    cRenderer.toneMapping       = THREE.ACESFilmicToneMapping;
    cRenderer.toneMappingExposure = 1.05;
    cRenderer.shadowMap.enabled = true;
    cRenderer.shadowMap.type    = THREE.PCFSoftShadowMap;

    cScene = new THREE.Scene();
    cScene.background = new THREE.Color(C.bg);
    cScene.fog = new THREE.Fog(C.bg, 48, 100);

    cCamera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 250);
    cCamera.position.copy(OV_POS);
    cCamera.lookAt(OV_LOOK);

    cClock = new THREE.Clock();

    window.addEventListener('resize', () => {
      cCamera.aspect = window.innerWidth / window.innerHeight;
      cCamera.updateProjectionMatrix();
      cRenderer.setSize(window.innerWidth, window.innerHeight);
    });

    _buildLighting();
    _buildEnvironment();
    _buildPath();
    _buildCheckpoints();   // rings + ? sprite + hidden 3 sprite
    _buildGoalMarker();    // warm glow portal at path end
    _startLoop();

    // ── Wait for both GLTF models, then pre-compile ALL shader programs
    //    (environment + scooter PBR + human PBR + shadow variants) across
    //    several hidden frames BEFORE resolving.  Only once the GPU is fully
    //    warm does the promise resolve, so the very first visible render during
    //    the cinematic is instant with zero shader-compilation stall.
    let pending = 2;
    const onModelReady = () => {
      if (--pending > 0) return;   // wait for both models
      _preWarmGPU(() => { cReady = true; resolve(); });
    };

    _loadScooter(onModelReady);
    _loadHumans(onModelReady);
  });

  return cReadyPromise;
}

// ── Main cinematic sequence ───────────────────────────────────────────────────
export async function playCinematic({ onPOVReady } = {}) {
  await initCinematicScene();

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  // ── Reset everything to a VISIBLE first frame ─────────────────────────────
  // The old version intentionally showed an almost empty scene for several seconds.
  // This version shows the scooter scene immediately.
  cScooterT = 0;
  cCameraMode = 'FOLLOW';

  _placeScooter(0);
  _setPathDrawn(1);

  if (cQuestionSprite) {
    cQuestionSprite.material.opacity = 1;
    cQuestionSprite.scale.set(3.0, 3.5, 1);
  }

  if (cSlideNumSprite) {
    cSlideNumSprite.material.opacity = 0;
    cSlideNumSprite.scale.set(3.0, 3.5, 1);
  }

  if (cMagnifierSprite) {
    cMagnifierSprite.material.opacity = 0;
    cMagnifierSprite.scale.set(3.0, 3.5, 1);
  }

  if (cSlideNum4Sprite) {
    cSlideNum4Sprite.material.opacity = 0;
    cSlideNum4Sprite.scale.set(3.0, 3.5, 1);
  }

  if (cAISprite) {
    cAISprite.material.opacity = 0;
    cAISprite.scale.set(3.0, 3.5, 1);
  }

  if (cSlideNum6Sprite) {
    cSlideNum6Sprite.material.opacity = 0;
    cSlideNum6Sprite.scale.set(3.0, 3.5, 1);
  }

  cCheckpointRings.forEach((ring, i) => {
    ring.material.color.setHex(C.checkpoint);
    ring.scale.set(1, 1, 1);

    const isQuestionRing = CHECKPOINT_WP_INDICES[i] === QUESTION_WP_INDEX;
    ring.material.opacity = isQuestionRing ? 0.95 : 0.55;
  });

  _snapFollowCamera();

  _showCinematicCanvas(canvas);
  canvas.style.opacity = '1';
  _renderCinematicFrame();

  await _delay(80);

  // ── 4. Phase 1: scooter travels start → FIRST CHECKPOINT ─────────────────
  // Arc-length parameterised t so we stop exactly on the waypoint
  const t_cp1 = _getArcLengthTForWaypoint(QUESTION_WP_INDEX);
  cCameraMode  = 'FOLLOW';

  await new Promise(res => {
    const obj = { t: 0 };
    gsap.to(obj, {
      t:        t_cp1,
      duration: 10,
      ease:     'power1.inOut',   // gentle deceleration as it approaches the ?
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // Minor rings behind the scooter fade out once passed
  if (cCheckpointRings[0]) {
    gsap.to(cCheckpointRings[0].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(280);

  // ── 5. Question-mark checkpoint reveal: ? → 3 ────────────────────────────
  await _triggerQuestionMarkReveal();

  // Trigger slide transition immediately — no extra click needed.
  // The "3" is the reveal; slide 3 appears right as it settles.
  if (onPOVReady) onPOVReady();
}

// ── Smooth exit from POV back to overview ────────────────────────────────────
export async function exitCinematic({ onComplete } = {}) {
  const canvas = document.getElementById('cinematic-canvas');

  if (cScooterGroup) {
    const behind   = cScooterForward.clone().multiplyScalar(-7);
    const pullPos  = cScooterGroup.position.clone().add(behind).add(new THREE.Vector3(0, 4, 0));
    const pullLook = cScooterGroup.position.clone().add(new THREE.Vector3(0, 0.5, 0));
    await _animCamera(pullPos, pullLook, 1.2);
  }

  await _delay(250);
  await _animVal(1, 0, 0.8, v => { if (canvas) canvas.style.opacity = v; });

  _parkCinematicCanvas(canvas);

  if (onComplete) onComplete();
}


// ─────────────────────────────────────────────────────────────────────────────
// Private builders
// ─────────────────────────────────────────────────────────────────────────────

function _buildLighting() {
  cScene.add(new THREE.AmbientLight(0xfff8f0, 0.7));
  cScene.add(new THREE.HemisphereLight(0xffffff, 0xe0d0c0, 1.6));

  const sun = new THREE.DirectionalLight(0xfffaf0, 2.8);
  sun.position.set(12, 22, 18);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 70 });
  sun.shadow.mapSize.set(1024, 1024);
  cScene.add(sun);

  const acc = new THREE.DirectionalLight(0xc9a27e, 0.7);
  acc.position.set(-8, 8, -6);
  cScene.add(acc);

  const back = new THREE.DirectionalLight(0x7d9d9c, 0.5);
  back.position.set(2, 5, -14);
  cScene.add(back);
}

function _buildEnvironment() {
  // Floor — extended to cover the longer winding path (x: 0–26)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(110, 70),
    new THREE.MeshStandardMaterial({ color: C.floor, roughness: 0.88, metalness: 0.01 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(13, 0, -3);
  floor.receiveShadow = true;
  cScene.add(floor);

  const grid = new THREE.GridHelper(110, 44, C.grid, C.grid);
  grid.position.set(13, 0.01, -3);
  grid.material.opacity = 0.28;
  grid.material.transparent = true;
  cScene.add(grid);

  // Walls
  const wMat = new THREE.MeshStandardMaterial({ color: C.wall, roughness: 0.9 });
  [
    [110, 5.5, 0.3,   13, 2.75, -27],  // back
    [0.3, 5.5, 70,   -40, 2.75,  -3],  // left
    [0.3, 5.5, 70,    66, 2.75,  -3],  // right
  ].forEach(([w, h, d, x, y, z]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wMat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    cScene.add(m);
  });

  // Ceiling (back-face, subtle warmth)
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(110, 70),
    new THREE.MeshStandardMaterial({ color: 0xf0e8e0, roughness: 0.95, side: THREE.BackSide })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(13, 5.5, -3);
  cScene.add(ceil);

  // Boxes / obstacles — distributed along the full path length
  const bMat = new THREE.MeshStandardMaterial({ color: C.boxes, roughness: 0.82 });
  [
    // x=3-5 zone (near start)
    [2.5, 1.1, 1.4,   3.5, 0.55,   8],
    [2.5, 0.8, 1.4,   3.5, 1.50,   8],
    // x=8-10 zone
    [2.2, 1.0, 1.3,   8.5, 0.50,  -9],
    [1.8, 1.3, 1.2,   9.5, 0.65,  -9],
    // x=12-13 zone (just before checkpoint)
    [2.5, 1.1, 1.4,  12.5, 0.55,   9],
    [2.5, 0.8, 1.4,  12.5, 1.50,   9],
    // x=17-18 zone (just after checkpoint)
    [2.5, 1.1, 1.4,  17.5, 0.55,  -9],
    [2.0, 1.0, 1.4,  18.5, 0.50,  -9],
    // x=21-23 zone (near end of old path)
    [1.8, 1.4, 1.8,  21.5, 0.70,   8],
    [2.0, 1.1, 1.6,  23.0, 0.55,  -6],
    // x=27-28 zone (bend entry)
    [2.2, 1.2, 1.5,  27.0, 0.60,   9],
    [1.8, 0.9, 1.3,  27.5, 0.45,   9],
    // x=31-32 zone (inside the bend)
    [2.4, 1.3, 1.6,  31.0, 0.65,   5],
    [2.0, 1.0, 1.4,  32.0, 0.50,   5],
    // x=36-37 zone (approaching AI checkpoint)
    [2.2, 1.1, 1.4,  36.0, 0.55,   7],
    [1.8, 1.3, 1.2,  37.5, 0.65,  -4],
  ].forEach(([w, h, d, x, y, z]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat);
    b.position.set(x, y, z);
    b.castShadow = b.receiveShadow = true;
    cScene.add(b);
  });

  // Columns — evenly spaced along both flanks of the corridor
  const cMat = new THREE.MeshStandardMaterial({ color: C.col, roughness: 0.75 });
  [
    [-2, 13], [-2, -15],
    [13, 13], [13, -15],
    [27, 13], [27, -15],
    [41, 10], [41, -12],
  ].forEach(([x, z]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 5.5, 8), cMat);
    col.position.set(x, 2.75, z);
    col.castShadow = true;
    cScene.add(col);
  });
}

function _buildPath() {
  cPathCurve = new THREE.CatmullRomCurve3(WAYPOINTS, false, 'catmullrom', 0.5);

  const pts = cPathCurve.getPoints(300);
  cPathLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: C.path, transparent: true, opacity: 0, linewidth: 2 })
  );
  cPathLine.position.y = 0.06;
  cScene.add(cPathLine);
}

function _buildCheckpoints() {
  cCheckpointRings = [];

  CHECKPOINT_WP_INDICES.forEach((wpIdx, listIdx) => {
    const wp      = WAYPOINTS[wpIdx];
    const isFirst = (wpIdx === QUESTION_WP_INDEX);
    const radius  = isFirst ? 1.05 : 0.70;

    // Horizontal torus ring on the floor
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, isFirst ? 0.075 : 0.055, 10, 36),
      new THREE.MeshBasicMaterial({ color: C.checkpoint, transparent: true, opacity: 0 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.copy(wp);
    ring.position.y = 0.1;
    cScene.add(ring);
    cCheckpointRings.push(ring);

    if (isFirst) {
      // Ground glow disc — pools light under the ? symbol
      const glowDisc = new THREE.Mesh(
        new THREE.CircleGeometry(1.8, 32),
        new THREE.MeshBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0.12 })
      );
      glowDisc.rotation.x = -Math.PI / 2;
      glowDisc.position.copy(wp);
      glowDisc.position.y = 0.02;
      cScene.add(glowDisc);

      // ─── ? sprite ─────────────────────────────────────────────────────────
      cQuestionSprite = _makeSymbolSprite('?', '#7d9d9c', '#ffffff');
      cQuestionSprite.position.copy(wp);
      cQuestionSprite.position.y = 2.8;
      cQuestionSprite.scale.set(3.0, 3.5, 1);
      cScene.add(cQuestionSprite);

      // ─── 3 sprite (hidden, same position — revealed on arrival) ──────────
      cSlideNumSprite = _makeSymbolSprite('3', '#c9a27e', '#ffffff');
      cSlideNumSprite.position.copy(wp);
      cSlideNumSprite.position.y = 2.8;
      cSlideNumSprite.scale.set(3.0, 3.5, 1);
      cSlideNumSprite.material.opacity = 0;
      cScene.add(cSlideNumSprite);
    }

    // ── Magnifier checkpoint at MAGNIFIER_WP_INDEX ───────────────────────────
    const isMagnifier = (wpIdx === MAGNIFIER_WP_INDEX);
    if (isMagnifier) {
      // Ground glow disc — amber pool under the magnifier symbol
      const glowDisc2 = new THREE.Mesh(
        new THREE.CircleGeometry(1.4, 32),
        new THREE.MeshBasicMaterial({ color: 0xc9a27e, transparent: true, opacity: 0.10 })
      );
      glowDisc2.rotation.x = -Math.PI / 2;
      glowDisc2.position.copy(wp);
      glowDisc2.position.y = 0.02;
      cScene.add(glowDisc2);

      // ─── Magnifier+Book sprite ───────────────────────────────────────────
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

    // ── AI checkpoint at AI_WP_INDEX ─────────────────────────────────────────
    const isAI = (wpIdx === AI_WP_INDEX);
    if (isAI) {
      // Ground glow disc — teal pool under the AI symbol
      const glowDiscAI = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0.14 })
      );
      glowDiscAI.rotation.x = -Math.PI / 2;
      glowDiscAI.position.copy(wp);
      glowDiscAI.position.y = 0.02;
      cScene.add(glowDiscAI);

      // ─── AI neural network sprite ──────────────────────────────────────────
      cAISprite = _makeAISprite();
      cAISprite.position.copy(wp);
      cAISprite.position.y = 2.8;
      cAISprite.scale.set(3.0, 3.5, 1);
      cScene.add(cAISprite);

      // ─── Slide "6" sprite (hidden until arrival) ──────────────────────────
      cSlideNum6Sprite = _makeSymbolSprite('6', '#7d9d9c', '#ffffff');
      cSlideNum6Sprite.position.copy(wp);
      cSlideNum6Sprite.position.y = 2.8;
      cSlideNum6Sprite.scale.set(3.0, 3.5, 1);
      cSlideNum6Sprite.material.opacity = 0;
      cScene.add(cSlideNum6Sprite);
    }
  });
}

function _buildGoalMarker() {
  // Warm portal at the end of the path — gives visual motivation for the drive
  const end = WAYPOINTS[WAYPOINTS.length - 1];

  // Ambient point light — pulsed in the render loop
  cGoalLight = new THREE.PointLight(0xc9a27e, 2.8, 14);
  cGoalLight.position.copy(end);
  cGoalLight.position.y = 2;
  cScene.add(cGoalLight);
}

// ── Creates a canvas-texture Sprite showing a single character in a circle ───
function _makeSymbolSprite(char, bgHex, textHex) {
  const SIZE  = 256;
  const cv    = document.createElement('canvas');
  cv.width    = SIZE;
  cv.height   = SIZE;
  const ctx   = cv.getContext('2d');
  const cx    = SIZE / 2;
  const cy    = SIZE / 2;
  const R     = 108;

  // Outer glow halo (multiple soft rings)
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = bgHex;
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Filled background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = bgHex;
  ctx.fill();

  // Thin inner border
  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // Character — slightly larger for '?' which has ascenders
  const fontSize = char === '?' ? 138 : 126;
  ctx.fillStyle  = textHex;
  ctx.font       = `bold ${fontSize}px "Arial", sans-serif`;
  ctx.textAlign  = 'center';
  ctx.textBaseline = 'middle';
  // Nudge '?' down slightly so it sits visually centred in the circle
  ctx.fillText(char, cx, cy + (char === '?' ? 6 : 2));

  const texture   = new THREE.CanvasTexture(cv);
  const material  = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0 });
  return new THREE.Sprite(material);
}

// ─────────────────────────────────────────────────────────────────────────────
// Checkpoint reveal:  ? ──► 3
// ─────────────────────────────────────────────────────────────────────────────
async function _triggerQuestionMarkReveal() {
  const cp1Ring = cCheckpointRings[1]; // the ? ring (index 1 of CHECKPOINT_WP_INDICES)

  // Pulse the ring colour from teal → warm accent
  if (cp1Ring) {
    const col = { r: 0.49, g: 0.62, b: 0.61 };  // #7d9d9c in 0–1
    gsap.to(col, {
      r: 0.79, g: 0.64, b: 0.49,                 // #c9a27e
      duration: 0.5,
      onUpdate: () => cp1Ring.material.color.setRGB(col.r, col.g, col.b),
    });
    // Ring scale pulse — grows then settles
    gsap.to(cp1Ring.scale, { x: 1.45, y: 1.45, z: 1.45, duration: 0.28, ease: 'power2.out',
      onComplete: () => gsap.to(cp1Ring.scale, { x: 1, y: 1, z: 1, duration: 0.35, ease: 'power2.in' }) });
  }

  if (!cQuestionSprite || !cSlideNumSprite) return;

  // ── Phase A: spin-shrink ? out ────────────────────────────────────────────
  await new Promise(res => {
    gsap.to(cQuestionSprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42,
      ease: 'power2.in',
    });
    gsap.to(cQuestionSprite.material, {
      opacity: 0,
      duration: 0.38,
      ease: 'power2.in',
      onComplete: res,
    });
  });

  // ── Phase B: pop-in 3 with back-ease overshoot ────────────────────────────
  cSlideNumSprite.scale.set(0.1, 0.1, 1);

  await new Promise(res => {
    gsap.to(cSlideNumSprite.scale, {
      x: 3.6, y: 4.1, z: 1,
      duration: 0.55,
      ease: 'back.out(2.2)',
    });
    gsap.to(cSlideNumSprite.material, {
      opacity: 1,
      duration: 0.32,
      ease: 'power1.out',
      onComplete: res,
    });
  });

  // ── Phase C: settle to resting size ──────────────────────────────────────
  await new Promise(res =>
    gsap.to(cSlideNumSprite.scale, {
      x: 3.0, y: 3.5, z: 1,
      duration: 0.30,
      ease: 'power2.out',
      onComplete: res,
    })
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// Magnifier-on-book sprite builder
// ─────────────────────────────────────────────────────────────────────────────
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

  // Magnifying glass lens (offset toward top-left of circle)
  const lx = cx - 22, ly = cy - 22, lr = 54;

  ctx.beginPath();
  ctx.arc(lx, ly, lr, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(250, 246, 240, 0.94)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(lx, ly, lr, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth   = 11;
  ctx.stroke();

  // Book / text lines inside the lens
  ctx.fillStyle = '#8B6540';
  [
    { x: lx - 29, w: 58, y: ly - 20, h: 7 },
    { x: lx - 25, w: 50, y: ly -  9, h: 5 },
    { x: lx - 25, w: 50, y: ly +  0, h: 5 },
    { x: lx - 25, w: 50, y: ly +  9, h: 5 },
    { x: lx - 18, w: 36, y: ly + 18, h: 5 },
  ].forEach(l => {
    ctx.fillRect(l.x, l.y, l.w, l.h);
  });

  // Handle — bottom-right at 45° outward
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


// ─────────────────────────────────────────────────────────────────────────────
// AI neural-network sprite builder
// ─────────────────────────────────────────────────────────────────────────────
function _makeAISprite() {
  const SIZE = 256;
  const cv   = document.createElement('canvas');
  cv.width   = SIZE;
  cv.height  = SIZE;
  const ctx  = cv.getContext('2d');
  const cx   = SIZE / 2;
  const cy   = SIZE / 2;
  const R    = 108;

  // Teal glow halo rings
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#7d9d9c';
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Teal background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = '#7d9d9c';
  ctx.fill();

  // Thin inner white border
  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // ── Neural network diagram: 3 input → 3 hidden → 1 output ────────────────
  const nodeR = 11;

  const layers = [
    [ [cx - 52, cy - 36], [cx - 52, cy], [cx - 52, cy + 36] ],
    [ [cx,      cy - 36], [cx,      cy], [cx,      cy + 36] ],
    [ [cx + 52, cy] ],
  ];

  // Draw connecting lines first (under nodes)
  ctx.strokeStyle = 'rgba(255,255,255,0.50)';
  ctx.lineWidth   = 2.5;
  layers[0].forEach(([ax, ay]) => {
    layers[1].forEach(([bx, by]) => {
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    });
  });
  layers[1].forEach(([ax, ay]) => {
    layers[2].forEach(([bx, by]) => {
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    });
  });

  // Draw nodes on top
  layers.forEach((layer, li) => {
    layer.forEach(([nx, ny]) => {
      ctx.beginPath();
      ctx.arc(nx, ny, nodeR, 0, Math.PI * 2);
      ctx.fillStyle = li === 2 ? '#f5ede3' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth   = 2;
      ctx.stroke();
    });
  });

  // Small "AI" label at bottom of circle
  ctx.fillStyle    = 'rgba(255,255,255,0.70)';
  ctx.font         = 'bold 20px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AI', cx, cy + 80);

  const texture  = new THREE.CanvasTexture(cv);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0 });
  return new THREE.Sprite(material);
}


// ─────────────────────────────────────────────────────────────────────────────
// Checkpoint reveal:  magnifier ──► 4
// ─────────────────────────────────────────────────────────────────────────────
async function _triggerMagnifierReveal() {
  const ring2 = cCheckpointRings[2];   // ring at MAGNIFIER_WP_INDEX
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


// ─────────────────────────────────────────────────────────────────────────────
// Second cinematic: resumes from ? checkpoint → magnifier → slide 4
// ─────────────────────────────────────────────────────────────────────────────
export async function playCinematic2({ onPOVReady } = {}) {
  await initCinematicScene();   // no-op — already initialised by first cinematic

  const canvas = _getCinematicCanvas();
  if (!canvas) return;
  _showCinematicCanvas(canvas);
  _renderCinematicFrame();

  // Fade the 3-D canvas back in (exitCinematic faded it to 0 when leaving slide 3 POV)
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(200);

  // ── 1. Magnifier sprite pops in at its waypoint ───────────────────────────
  if (cMagnifierSprite) {
    gsap.fromTo(cMagnifierSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 3.0, y: 3.5, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cMagnifierSprite.material, { opacity: 1, duration: 0.4 });
  }

  // Ring 2 (magnifier's ring) to full brightness
  if (cCheckpointRings[2]) {
    gsap.to(cCheckpointRings[2].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(520);

  // ── 2. Scooter resumes travel: current pos → MAGNIFIER_WP_INDEX ──────────
  const startT = cScooterT;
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

  // ? ring behind us fades out
  if (cCheckpointRings[1]) {
    gsap.to(cCheckpointRings[1].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(300);

  // ── 3. Magnifier → "4" reveal ─────────────────────────────────────────────
  await _triggerMagnifierReveal();

  if (onPOVReady) onPOVReady();
}


// ─────────────────────────────────────────────────────────────────────────────
// Checkpoint reveal:  AI symbol ──► 6
// ─────────────────────────────────────────────────────────────────────────────
async function _triggerAIReveal() {
  const ring3 = cCheckpointRings[3];   // ring at AI_WP_INDEX
  if (ring3) {
    const col = { r: 0.49, g: 0.62, b: 0.61 };  // starts teal
    gsap.to(col, {
      r: 0.96, g: 0.93, b: 0.88,                 // fades to warm white
      duration: 0.6,
      onUpdate: () => ring3.material.color.setRGB(col.r, col.g, col.b),
    });
    gsap.to(ring3.scale, {
      x: 1.55, y: 1.55, z: 1.55, duration: 0.30, ease: 'power2.out',
      onComplete: () =>
        gsap.to(ring3.scale, { x: 1, y: 1, z: 1, duration: 0.40, ease: 'power2.in' }),
    });
  }

  if (!cAISprite || !cSlideNum6Sprite) return;

  // Phase A: AI sprite shrinks and fades out
  await new Promise(res => {
    gsap.to(cAISprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42, ease: 'power2.in',
    });
    gsap.to(cAISprite.material, {
      opacity: 0, duration: 0.38, ease: 'power2.in', onComplete: res,
    });
  });

  // Phase B: "6" pops in with back-ease overshoot
  cSlideNum6Sprite.scale.set(0.1, 0.1, 1);
  await new Promise(res => {
    gsap.to(cSlideNum6Sprite.scale, {
      x: 3.6, y: 4.1, z: 1, duration: 0.55, ease: 'back.out(2.2)',
    });
    gsap.to(cSlideNum6Sprite.material, {
      opacity: 1, duration: 0.32, ease: 'power1.out', onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cSlideNum6Sprite.scale, {
      x: 3.0, y: 3.5, z: 1, duration: 0.30, ease: 'power2.out', onComplete: res,
    })
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// Third cinematic: resumes from magnifier checkpoint → AI checkpoint → slide 6
// ─────────────────────────────────────────────────────────────────────────────
export async function playCinematic3({ onPOVReady } = {}) {
  await initCinematicScene();   // no-op — already initialised

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  _showCinematicCanvas(canvas);
  _renderCinematicFrame();

  // Fade the cinematic canvas back in
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(200);

  // ── 1. AI sprite pops in at its waypoint ─────────────────────────────────
  if (cAISprite) {
    gsap.fromTo(cAISprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 3.0, y: 3.5, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cAISprite.material, { opacity: 1, duration: 0.4 });
  }

  // Ring 3 (AI ring) fades in
  if (cCheckpointRings[3]) {
    gsap.to(cCheckpointRings[3].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(520);

  // ── 2. Scooter resumes travel: current pos → AI_WP_INDEX ─────────────────
  const startT = cScooterT;
  const t_cp3  = _getArcLengthTForWaypoint(AI_WP_INDEX);
  cCameraMode  = 'FOLLOW';

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t:        t_cp3,
      duration: 8,
      ease:     'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // Magnifier ring (behind us) fades out
  if (cCheckpointRings[2]) {
    gsap.to(cCheckpointRings[2].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(300);

  // ── 3. AI symbol → "6" reveal ─────────────────────────────────────────────
  await _triggerAIReveal();

  await _delay(380);

  // ── 4. Fade canvas out, then hand off to slide 6 ─────────────────────────
  await _animVal(1, 0, 0.65, v => (canvas.style.opacity = v));
  _parkCinematicCanvas(canvas);

  if (onPOVReady) onPOVReady();
}


// ─────────────────────────────────────────────────────────────────────────────
// Asset loaders
// ─────────────────────────────────────────────────────────────────────────────

function _loadScooter(done) {
  gltfLoader.load('/models/Scooter_final.glb',
    gltf => {
      cScooterGroup = new THREE.Group();
      const model = gltf.scene;
      const box   = new THREE.Box3().setFromObject(model);
      model.position.sub(box.getCenter(new THREE.Vector3()));
      const size  = box.getSize(new THREE.Vector3());
      model.scale.setScalar(1.3 / Math.max(size.x, size.y, size.z));
      model.rotation.x = Math.PI;
      model.traverse(c => { if (c.isMesh) c.castShadow = true; });
      cScooterGroup.add(model);

      // Lift so bottom sits on y = 0
      const box2 = new THREE.Box3().setFromObject(cScooterGroup);
      model.position.y -= box2.min.y;

      cScene.add(cScooterGroup);
      _placeScooter(cScooterT);   // snap to wherever the animation has reached
      done();
    },
    null,
    () => {
      cScooterGroup = _fallbackScooter();
      cScene.add(cScooterGroup);
      _placeScooter(cScooterT);   // snap to wherever the animation has reached
      done();
    }
  );
}

function _loadHumans(done) {
  // Spread pedestrians evenly along both sides of the full path
  const positions = [
    // ── Pre-bend corridor ─────────────────────────────────────────────────────
    // alternating sides ~2-3 units from path centerline
    [ 5, 0,  6],   // path z≈4  → human 2 above  (positive side)
    [ 8, 0,  1],   // path z≈4  → human 3 below  (negative side)
    [11, 0,  4],   // path z≈1  → human 3 above
    [14, 0, -1],   // path z≈2  → human 3 below
    [18, 0, -2],   // path z≈-5 → human 3 above
    [21, 0,  4],   // path z≈2  → human 2 above
    [24, 0, -2],   // path z≈1  → human 3 below

    // ── Bend zone — path dips to z≈-8 to navigate around these ───────────────
    [27, 0, -1],   // path z≈-4 → human 3 above
    [29, 0, -5],   // path z≈-8 → human 3 above
    [32, 0, -5],   // path z≈-7 → human 2 above
    [35, 0, -2],   // path z≈-5 → human 3 above
    [38, 0,  1],   // path z≈-1 → human 2 above
  ];

  gltfLoader.load('/models/human.glb',
    gltf => {
      positions.forEach((pos, i) => {
        const clone = gltf.scene.clone(true);
        const box   = new THREE.Box3().setFromObject(clone);
        const size  = box.getSize(new THREE.Vector3());
        clone.scale.setScalar(1.7 / Math.max(size.x, size.y, size.z));
        const box2  = new THREE.Box3().setFromObject(clone);
        clone.position.set(pos[0], -box2.min.y, pos[2]);
        clone.rotation.y = i * 0.78;
        cScene.add(clone);
        cHumans.push({ mesh: clone, t: Math.random() * Math.PI * 2 });
      });
      done();
    },
    null,
    () => {
      positions.forEach((pos, i) => {
        const h = _fallbackHuman();
        h.position.set(...pos);
        h.rotation.y = i * 0.78;
        cScene.add(h);
        cHumans.push({ mesh: h, t: Math.random() * Math.PI * 2 });
      });
      done();
    }
  );
}

// ── GPU warm-up: render N hidden frames so every shader variant (including
// PBR materials from the GLTF models) is compiled before the canvas is ever
// made visible.  The canvas stays at CSS opacity:0 the whole time so the
// user sees nothing — but the GPU driver compiles all programs up-front.
function _preWarmGPU(onComplete, frames = 8) {
  let remaining = frames;
  const tick = () => {
    try { cRenderer.compile(cScene, cCamera); } catch (_) {}
    try { cRenderer.render(cScene, cCamera); } catch (_) {}
    if (--remaining > 0) {
      requestAnimationFrame(tick);
    } else {
      if (onComplete) onComplete();
    }
  };
  requestAnimationFrame(tick);
}

function _startLoop() {
  const cinCanvas = document.getElementById('cinematic-canvas');
  (function loop() {
    requestAnimationFrame(loop);
    // Skip GPU work entirely when the canvas is hidden (slide 1/2 normal mode)
    if (!cinCanvas || parseFloat(cinCanvas.style.opacity || '0') < 0.01) return;

    const t = cClock.getElapsedTime();

    // Idle human sway
    cHumans.forEach(h => { h.mesh.rotation.y += Math.sin(t * 0.3 + h.t) * 0.0015; });

    // Checkpoint ring rotation — each at its own speed for visual variety
    cCheckpointRings.forEach((r, i) => { r.rotation.z = t * (0.35 + i * 0.12); });

    // Goal light pulse
    if (cGoalLight) cGoalLight.intensity = 2.4 + Math.sin(t * 2.2) * 0.55;

    // Sprites gently float up and down when visible
    const bob = Math.sin(t * 1.6) * 0.09;
    if (cQuestionSprite && cQuestionSprite.material.opacity > 0.02)
      cQuestionSprite.position.y = WAYPOINTS[QUESTION_WP_INDEX].y + 2.8 + bob;
    if (cSlideNumSprite && cSlideNumSprite.material.opacity > 0.02)
      cSlideNumSprite.position.y = WAYPOINTS[QUESTION_WP_INDEX].y + 2.8 + bob;
    if (cMagnifierSprite && cMagnifierSprite.material.opacity > 0.02)
      cMagnifierSprite.position.y = WAYPOINTS[MAGNIFIER_WP_INDEX].y + 2.8 + bob;
    if (cSlideNum4Sprite && cSlideNum4Sprite.material.opacity > 0.02)
      cSlideNum4Sprite.position.y = WAYPOINTS[MAGNIFIER_WP_INDEX].y + 2.8 + bob;
    if (cAISprite && cAISprite.material.opacity > 0.02)
      cAISprite.position.y = WAYPOINTS[AI_WP_INDEX].y + 2.8 + bob;
    if (cSlideNum6Sprite && cSlideNum6Sprite.material.opacity > 0.02)
      cSlideNum6Sprite.position.y = WAYPOINTS[AI_WP_INDEX].y + 2.8 + bob;

    cRenderer.render(cScene, cCamera);
  })();
}


// ─────────────────────────────────────────────────────────────────────────────
// Private helpers
// ─────────────────────────────────────────────────────────────────────────────

function _placeScooter(t) {
  if (!cScooterGroup || !cPathCurve) return;
  const pos = new THREE.Vector3();
  cPathCurve.getPoint(t, pos);
  pos.y = 0;
  cScooterGroup.position.copy(pos);

  const tan = new THREE.Vector3();
  cPathCurve.getTangent(t, tan);
  tan.y = 0;
  if (tan.length() > 0.001) {
    cScooterForward.copy(tan).normalize();
    cScooterGroup.rotation.y = Math.atan2(tan.x, tan.z);
  }
  cScooterT = t;
}

function _doFollowCamera() {
  if (cCameraMode !== 'FOLLOW' || !cScooterGroup) return;
  const behind = cScooterForward.clone().multiplyScalar(-7);
  const tp     = cScooterGroup.position.clone().add(behind).add(new THREE.Vector3(0, 4, 0));
  const tl     = cScooterGroup.position.clone().add(new THREE.Vector3(0, 0.8, 0));
  cCamera.position.lerp(tp, 0.045);
  const cd = new THREE.Vector3();
  cCamera.getWorldDirection(cd);
  cd.multiplyScalar(8).add(cCamera.position);
  cCamera.lookAt(cd.lerp(tl, 0.045));
}

// Returns the arc-length parameterised t value (0–1) that brings the scooter
// closest to the given waypoint on the curve.
function _getArcLengthTForWaypoint(wpIndex) {
  if (!cPathCurve) return wpIndex / (WAYPOINTS.length - 1);
  const SAMPLES = 500;
  const pts     = cPathCurve.getPoints(SAMPLES);
  const target  = WAYPOINTS[wpIndex];
  let minDist   = Infinity;
  let bestT     = 0;
  pts.forEach((p, i) => {
    const d = p.distanceTo(target);
    if (d < minDist) { minDist = d; bestT = i / SAMPLES; }
  });
  return bestT;
}

function _setPathDrawn(f) {
  if (!cPathLine || !cPathCurve) return;
  const pts = cPathCurve.getPoints(300);
  cPathLine.geometry.setFromPoints(pts.slice(0, Math.max(2, Math.floor(f * 301))));
  cPathLine.material.opacity = f > 0 ? 0.72 : 0;
}

function _animCamera(toPos, toLook, dur, ease = 'power2.inOut') {
  return new Promise(res => {
    const cp = { x: cCamera.position.x, y: cCamera.position.y, z: cCamera.position.z };
    const cd = new THREE.Vector3();
    cCamera.getWorldDirection(cd);
    cd.multiplyScalar(8).add(cCamera.position);
    const cl = { x: cd.x, y: cd.y, z: cd.z };
    gsap.to(cp, { x: toPos.x, y: toPos.y, z: toPos.z, duration: dur, ease,
      onUpdate: () => cCamera.position.set(cp.x, cp.y, cp.z) });
    gsap.to(cl, { x: toLook.x, y: toLook.y, z: toLook.z, duration: dur, ease,
      onUpdate: () => cCamera.lookAt(cl.x, cl.y, cl.z), onComplete: res });
  });
}

function _animVal(from, to, dur, onUpdate) {
  return new Promise(res => {
    const o = { v: from };
    gsap.to(o, { v: to, duration: dur, ease: 'power2.inOut',
      onUpdate: () => onUpdate(o.v), onComplete: res });
  });
}

function _delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// ── Fallback meshes when GLTF models are absent ───────────────────────────────

function _fallbackScooter() {
  const g   = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x7d9d9c, metalness: 0.55, roughness: 0.35 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.9), mat);
  body.position.y = 0.35; g.add(body);
  const wMat = new THREE.MeshStandardMaterial({ color: 0x463f3a });
  [[-0.7, -0.35], [0.7, -0.35]].forEach(([x, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 12), wMat);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.15, z); g.add(w);
  });
  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.03, 0.03),
    new THREE.MeshBasicMaterial({ color: 0xc9a27e }));
  strip.position.set(0, 0.62, 0.46); g.add(strip);
  return g;
}

function _fallbackHuman() {
  const g   = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xb7a99a, roughness: 0.9 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.85, 8), mat);
  torso.position.y = 1.0; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), mat);
  head.position.y = 1.6; g.add(head);
  [[-0.1], [0.1]].forEach(([x]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.65, 6), mat);
    leg.position.set(x, 0.42, 0); g.add(leg);
  });
  return g;
}