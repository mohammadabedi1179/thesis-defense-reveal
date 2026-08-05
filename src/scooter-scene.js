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
dracoLoader.setDecoderPath(`${import.meta.env.BASE_URL}draco/`);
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

  gltfLoader.load(`${import.meta.env.BASE_URL}models/Scooter_final.glb`,
    gltf => {
      const model = gltf.scene;
      const box   = new THREE.Box3().setFromObject(model);
      const size   = box.getSize(new THREE.Vector3());
      model.scale.setScalar(2.85 / Math.max(size.x, size.y, size.z));
      model.rotation.x = Math.PI;
      model.rotation.y = -0.55;
      // Recompute the box AFTER scale AND rotation — rotation pivots around the
      // model's own local origin, not its bbox center, so centering with a
      // pre-rotation box leaves it off-center once rotated.
      const finalBox = new THREE.Box3().setFromObject(model);
      model.position.sub(finalBox.getCenter(new THREE.Vector3()));
      model.traverse(c => { if (c.isMesh && c.material) c.material.needsUpdate = true; });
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
  new THREE.Vector3( 43, 0,   6),   // 11 ─ curving up after the AI checkpoint
  new THREE.Vector3( 48, 0,   4),   // 12
  new THREE.Vector3( 52, 0,  -2),   // 13 ─ gentle bend back
  new THREE.Vector3( 56, 0,   0),   // 14 ─ SIMULATION checkpoint  ★
  new THREE.Vector3( 62, 0,   6),   // 15 ─ curves up, resuming the journey for leg 5
  new THREE.Vector3( 69, 0,   4),   // 16 ─ end of curriculum phase 1 (no obstacles)
  new THREE.Vector3( 76, 0,  -3),   // 17 ─ end of curriculum phase 2 (static obstacles)
  new THREE.Vector3( 83, 0,   2),   // 18 ─ end of curriculum phase 3 (moving obstacle) / stop
  new THREE.Vector3( 89, 0,  -3),   // 19 ─ curve into the mechanical-parts stretch (leg 6)
  new THREE.Vector3( 95, 0,   4),   // 20 ─ winding through mechanical obstacles
  new THREE.Vector3(101, 0,  -2),   // 21 ─ GEARBOX checkpoint  ★
  new THREE.Vector3(106, 0,   3),   // 22 ─ curve after gearbox, final approach
  new THREE.Vector3(111, 0,  -1),   // 23 ─ GOAL / AprilTag checkpoint  ★ (final stop)
];

// Waypoint indices that receive visible checkpoint rings
const CHECKPOINT_WP_INDICES = [4, 6, 10, 14, 21, 23];
const QUESTION_WP_INDEX     = 4;    // which WAYPOINTS entry has the ? symbol
const MAGNIFIER_WP_INDEX    = 6;    // which WAYPOINTS entry has the magnifier/book symbol
const AI_WP_INDEX           = 10;   // which WAYPOINTS entry has the AI/brain checkpoint
const SIMULATION_WP_INDEX   = 14;   // which WAYPOINTS entry has the simulation/monitor checkpoint
const CURRICULUM_P1_WP      = 16;   // end of curriculum phase 1
const CURRICULUM_P2_WP      = 17;   // end of curriculum phase 2
const CURRICULUM_P3_WP      = 18;   // end of curriculum phase 3 / final stop
const GEARBOX_WP_INDEX      = 21;   // which WAYPOINTS entry has the gearbox checkpoint
const GOAL_WP_INDEX         = 23;   // which WAYPOINTS entry has the goal/AprilTag checkpoint

// Overview camera — elevated and slightly behind the path for the reveal shot
const OV_POS  = new THREE.Vector3(12, 24, 32);
const OV_LOOK = new THREE.Vector3(12,  0,  0);

// ── Curriculum-leg static obstacles (phase 2) — positions verified against the
// actual curve geometry (1.80 units clearance, same margin used elsewhere).
const CURRICULUM_BOX1_POS = new THREE.Vector3(72.89, 0, 2.52);
const CURRICULUM_BOX2_POS = new THREE.Vector3(72.24, 0, -2.47);

// ── Mechanical-parts obstacles (leg 6) — positions verified against the real
// curve geometry, ~1.9 units clearance.
const MECH_SHAFT_POS   = new THREE.Vector3(88.81, 0, -0.96);
const MECH_GEARBOX_POS = new THREE.Vector3(93.63, 0, -0.42);
const MECH_HAMMER_POS  = new THREE.Vector3(97.68, 0,  4.91);

// ── Module-level cinematic state ─────────────────────────────────────────────
let cScene, cRenderer, cCamera, cClock;
let cPipCamera = null;         // scooter's own camera, rendered as a PIP overlay for leg 6
let cPipCameraActive = false;  // gates the second render pass in the loop
let cSensorRaysGroup = null;   // ultrasonic fans + camera FOV frustum, child of cScooterGroup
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
let cSimulationSprite = null; // Sprite: simulation monitor symbol
let cSlideNum8Sprite  = null; // Sprite: "8"
let cGearboxSprite    = null; // Sprite: gearbox symbol
let cGearboxNumSprite = null; // Sprite: "6" (checkpoint 6)
let cAprilTagSprite   = null; // Sprite: AprilTag goal marker
let cGoalNumSprite    = null; // Sprite: "7" (checkpoint 7, final/goal)
let cGoalLight       = null;  // PointLight at path end
let cScooterT        = 0;
let cScooterForward  = new THREE.Vector3(1, 0, 0);

// Extra yaw applied on top of the path-tangent heading, radians. Math.PI = model
// visually drives backward along the path. Live-tune from the browser console:
// window.setScooterHeadingOffset(Math.PI)  — no rebuild needed.
let SCOOTER_HEADING_OFFSET = Math.PI;
if (typeof window !== 'undefined') {
  window.setScooterHeadingOffset = (rad) => { SCOOTER_HEADING_OFFSET = rad; };
}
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

    cPipCamera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 60);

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
    _buildNearMissObstacle();  // dedicated close-call obstacle for leg 2
    _buildCurriculumObstacles();  // phase-2 static obstacles for leg 5
    _buildMechanicalObstacles();  // shaft/gearbox/hammer obstacles for leg 6
    _buildOverlayUI();     // stage-caption + flash-cut DOM elements for leg 4/5
    _buildDigitalTiles();  // Animus-style materialization tiles for leg 4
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
  _setPathDrawn(0);   // no pre-drawn path — scooter doesn't "know" the route yet

  // Face the scooter (and camera) toward the checkpoint direction up front —
  // matches exactly what _playConfusedWander uses as its starting heading,
  // so the first camera snap below doesn't get corrected a moment later.
  {
    const startDir = new THREE.Vector3().subVectors(WAYPOINTS[QUESTION_WP_INDEX], WAYPOINTS[0]);
    startDir.y = 0;
    startDir.normalize();
    cScooterForward.copy(startDir);
    cScooterGroup.rotation.y = Math.atan2(startDir.x, startDir.z) + SCOOTER_HEADING_OFFSET;
  }

  // Reset the two "crowd crossing" pedestrians to their starting spots in case
  // this is a full replay from slide 1 (see _crossPedestrian, triggered below).
  if (cHumans[0]?.mesh) cHumans[0].mesh.position.set(5, cHumans[0].mesh.position.y, 6);
  if (cHumans[1]?.mesh) cHumans[1].mesh.position.set(8, cHumans[1].mesh.position.y, 1);

  if (cQuestionSprite) {
    cQuestionSprite.material.opacity = 0;
    cQuestionSprite.scale.set(1.5, 1.75, 1);
  }

  if (cSlideNumSprite) {
    cSlideNumSprite.material.opacity = 0;
    cSlideNumSprite.scale.set(1.5, 1.75, 1);
  }

  if (cMagnifierSprite) {
    cMagnifierSprite.material.opacity = 0;
    cMagnifierSprite.scale.set(1.5, 1.75, 1);
  }

  if (cSlideNum4Sprite) {
    cSlideNum4Sprite.material.opacity = 0;
    cSlideNum4Sprite.scale.set(1.5, 1.75, 1);
  }

  if (cAISprite) {
    cAISprite.material.opacity = 0;
    cAISprite.scale.set(1.5, 1.75, 1);
  }

  if (cSlideNum6Sprite) {
    cSlideNum6Sprite.material.opacity = 0;
    cSlideNum6Sprite.scale.set(1.5, 1.75, 1);
  }

  if (cSimulationSprite) {
    cSimulationSprite.material.opacity = 0;
    cSimulationSprite.scale.set(1.5, 1.75, 1);
  }

  if (cSlideNum8Sprite) {
    cSlideNum8Sprite.material.opacity = 0;
    cSlideNum8Sprite.scale.set(1.5, 1.75, 1);
  }

  if (cNearMissRing) {
    cNearMissRing.material.opacity = 0;
    cNearMissRing.scale.set(1, 1, 1);
  }

  if (cShieldRing) { cShieldRing.material.opacity = 0; cShieldRing.scale.set(1, 1, 1); }
  if (cShieldGlow) { cShieldGlow.material.opacity = 0; }

  cCheckpointRings.forEach((ring, i) => {
    ring.material.color.setHex(C.checkpoint);
    ring.scale.set(1, 1, 1);

    const isQuestionRing = CHECKPOINT_WP_INDICES[i] === QUESTION_WP_INDEX;
    ring.material.opacity = isQuestionRing ? 0 : 0.55;
  });

  _snapFollowCamera();
  _renderCinematicFrame();   // draw the CORRECT frame first...

  _showCinematicCanvas(canvas);
  canvas.style.opacity = '1';   // ...then reveal it — nothing stale to flash

  await _delay(80);

  // ── 4. Phase 1: scooter wanders confusedly toward FIRST CHECKPOINT ────────
  // So much going on nearby (static obstacles + crossing pedestrians) that it
  // hesitates — advances and retreats along the path (like a car reversing,
  // never turning its head) before finally committing. Camera stays rigidly
  // mounted behind it the whole time (see _playConfusedWander).

  // Crowd-crossing beat: two pedestrians cut across the path while the scooter
  // is en route. Not awaited — they play concurrently with the wander.
  _crossPedestrian(0, 5, -1, 6000);
  _crossPedestrian(1, 8, 6, 2000);

  await _playConfusedWander(QUESTION_WP_INDEX);

  // Minor rings behind the scooter fade out once passed
  if (cCheckpointRings[0]) {
    gsap.to(cCheckpointRings[0].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(280);

  // ── 4b. Checkpoint appears now that it's actually stopped — nothing was
  // visible during the hesitation itself.
  if (cQuestionSprite) {
    gsap.fromTo(cQuestionSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cQuestionSprite.material, { opacity: 1, duration: 0.4 });
  }
  if (cCheckpointRings[1]) {
    gsap.to(cCheckpointRings[1].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(500);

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
  const floorMat = new THREE.MeshStandardMaterial({ color: C.floor, roughness: 0.88, metalness: 0.01 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(180, 70), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(32, 0, -3);
  floor.receiveShadow = true;
  cScene.add(floor);
  cEnvMaterials.push(floorMat);

  const grid = new THREE.GridHelper(110, 44, C.grid, C.grid);
  grid.position.set(13, 0.01, -3);
  grid.material.opacity = 0.28;
  grid.material.transparent = true;
  cScene.add(grid);

  // Walls
  const wMat = new THREE.MeshStandardMaterial({ color: C.wall, roughness: 0.9 });
  cEnvMaterials.push(wMat);
  [
    [180, 5.5, 0.3,   32, 2.75, -27],  // back
    [0.3, 5.5, 70,   -58, 2.75,  -3],  // left
    [0.3, 5.5, 70,   122, 2.75,  -3],  // right
  ].forEach(([w, h, d, x, y, z]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wMat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    cScene.add(m);
  });

  // Ceiling (back-face, subtle warmth)
  const ceilMat = new THREE.MeshStandardMaterial({ color: 0xf0e8e0, roughness: 0.95, side: THREE.BackSide });
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(180, 70), ceilMat);
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(32, 5.5, -3);
  cScene.add(ceil);
  cEnvMaterials.push(ceilMat);

  // Boxes / obstacles — distributed along the full path length
  const bMat = new THREE.MeshStandardMaterial({ color: C.boxes, roughness: 0.82 });
  cEnvMaterials.push(bMat);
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
    [1.8, 1.3, 1.2,  37.5, 0.65,  -6],
    // x=44-45 zone (after AI checkpoint, curving toward simulation checkpoint)
    [2.2, 1.1, 1.4,  44.0, 0.55,   8],
    [1.8, 1.0, 1.3,  45.0, 0.50,  -6],
    // x=50-51 zone (approaching simulation checkpoint)
    [2.0, 1.2, 1.5,  50.5, 0.60,   7],
    [2.2, 0.9, 1.4,  51.5, 0.45,  -5],
  ].forEach(([w, h, d, x, y, z]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat);
    b.position.set(x, y, z);
    b.castShadow = b.receiveShadow = true;
    cScene.add(b);
  });

  // Columns — evenly spaced along both flanks of the corridor
  const cMat = new THREE.MeshStandardMaterial({ color: C.col, roughness: 0.75 });
  cEnvMaterials.push(cMat);
  [
    [-2, 13], [-2, -15],
    [13, 13], [13, -15],
    [27, 13], [27, -15],
    [41, 10], [41, -12],
    [55, 10], [55, -12],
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
      // ─── ? sprite ─────────────────────────────────────────────────────────
      cQuestionSprite = _makeSymbolSprite('?', '#7d9d9c', '#ffffff');
      cQuestionSprite.position.copy(wp);
      cQuestionSprite.position.y = 2.8;
      cQuestionSprite.scale.set(1.5, 1.75, 1);
      cScene.add(cQuestionSprite);

      // ─── 3 sprite (hidden, same position — revealed on arrival) ──────────
      cSlideNumSprite = _makeSymbolSprite('1', '#c9a27e', '#ffffff');
      cSlideNumSprite.position.copy(wp);
      cSlideNumSprite.position.y = 2.8;
      cSlideNumSprite.scale.set(1.5, 1.75, 1);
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
      cMagnifierSprite.scale.set(1.5, 1.75, 1);
      cScene.add(cMagnifierSprite);

      // ─── Slide "4" sprite (hidden until arrival) ─────────────────────────
      cSlideNum4Sprite = _makeSymbolSprite('2', '#c9a27e', '#ffffff');
      cSlideNum4Sprite.position.copy(wp);
      cSlideNum4Sprite.position.y = 2.8;
      cSlideNum4Sprite.scale.set(1.5, 1.75, 1);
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
      cAISprite.scale.set(1.5, 1.75, 1);
      cScene.add(cAISprite);

      // ─── Slide "6" sprite (hidden until arrival) ──────────────────────────
      cSlideNum6Sprite = _makeSymbolSprite('3', '#7d9d9c', '#ffffff');
      cSlideNum6Sprite.position.copy(wp);
      cSlideNum6Sprite.position.y = 2.8;
      cSlideNum6Sprite.scale.set(1.5, 1.75, 1);
      cSlideNum6Sprite.material.opacity = 0;
      cScene.add(cSlideNum6Sprite);
    }

    // ── Simulation checkpoint at SIMULATION_WP_INDEX ──────────────────────────
    const isSimulation = (wpIdx === SIMULATION_WP_INDEX);
    if (isSimulation) {
      // Ground glow disc — terracotta pool under the monitor symbol
      const glowDiscSim = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshBasicMaterial({ color: 0xc2703d, transparent: true, opacity: 0.12 })
      );
      glowDiscSim.rotation.x = -Math.PI / 2;
      glowDiscSim.position.copy(wp);
      glowDiscSim.position.y = 0.02;
      cScene.add(glowDiscSim);

      // ─── Simulation monitor sprite ───────────────────────────────────────
      cSimulationSprite = _makeSimulationSprite();
      cSimulationSprite.position.copy(wp);
      cSimulationSprite.position.y = 2.8;
      cSimulationSprite.scale.set(1.5, 1.75, 1);
      cScene.add(cSimulationSprite);

      // ─── Slide "8" sprite (hidden until arrival) ─────────────────────────
      cSlideNum8Sprite = _makeSymbolSprite('4', '#c2703d', '#ffffff');
      cSlideNum8Sprite.position.copy(wp);
      cSlideNum8Sprite.position.y = 2.8;
      cSlideNum8Sprite.scale.set(1.5, 1.75, 1);
      cSlideNum8Sprite.material.opacity = 0;
      cScene.add(cSlideNum8Sprite);
    }

    // ── Gearbox checkpoint at GEARBOX_WP_INDEX ────────────────────────────────
    const isGearbox = (wpIdx === GEARBOX_WP_INDEX);
    if (isGearbox) {
      const glowDiscGb = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshBasicMaterial({ color: 0x5b7688, transparent: true, opacity: 0.12 })
      );
      glowDiscGb.rotation.x = -Math.PI / 2;
      glowDiscGb.position.copy(wp);
      glowDiscGb.position.y = 0.02;
      cScene.add(glowDiscGb);

      cGearboxSprite = _makeGearboxSprite();
      cGearboxSprite.position.copy(wp);
      cGearboxSprite.position.y = 2.8;
      cGearboxSprite.scale.set(1.5, 1.75, 1);
      cScene.add(cGearboxSprite);

      cGearboxNumSprite = _makeSymbolSprite('5', '#5b7688', '#ffffff');
      cGearboxNumSprite.position.copy(wp);
      cGearboxNumSprite.position.y = 2.8;
      cGearboxNumSprite.scale.set(1.5, 1.75, 1);
      cGearboxNumSprite.material.opacity = 0;
      cScene.add(cGearboxNumSprite);
    }

    // ── Goal / AprilTag checkpoint at GOAL_WP_INDEX (final stop) ──────────────
    const isGoal = (wpIdx === GOAL_WP_INDEX);
    if (isGoal) {
      const glowDiscGoal = new THREE.Mesh(
        new THREE.CircleGeometry(1.7, 32),
        new THREE.MeshBasicMaterial({ color: 0xb8923a, transparent: true, opacity: 0.14 })
      );
      glowDiscGoal.rotation.x = -Math.PI / 2;
      glowDiscGoal.position.copy(wp);
      glowDiscGoal.position.y = 0.02;
      cScene.add(glowDiscGoal);

      cAprilTagSprite = _makeAprilTagSprite();
      cAprilTagSprite.position.copy(wp);
      cAprilTagSprite.position.y = 2.8;
      cAprilTagSprite.scale.set(1.5, 1.75, 1);
      cScene.add(cAprilTagSprite);

      cGoalNumSprite = _makeSymbolSprite('6', '#b8923a', '#ffffff');
      cGoalNumSprite.position.copy(wp);
      cGoalNumSprite.position.y = 2.8;
      cGoalNumSprite.scale.set(1.5, 1.75, 1);
      cGoalNumSprite.material.opacity = 0;
      cScene.add(cGoalNumSprite);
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

// ── Dedicated obstacle for the leg-2 "near-miss" beat ─────────────────────────
// Sits close to the path's dip through the S-bend between the ? and magnifier
// checkpoints. A warning ring around its base stays invisible until triggered.
let cEnvMaterials = [];   // wall/box/column/floor/ceiling materials — see _setBlueprintMode
let cCurriculumBox1 = null;   // phase-2 static obstacle
let cCurriculumBox2 = null;   // phase-2 static obstacle
let cMechShaft   = null;
let cMechGearbox = null;
let cMechHammer  = null;
let cNearMissBox  = null;
let cNearMissRing = null;
let cShieldRing   = null;   // safety-shield ring, child of cScooterGroup (built in _loadScooter)
let cShieldGlow   = null;   // ground glow disc paired with the ring, much more visible than the ring alone
const NEAR_MISS_POS = new THREE.Vector3(18.0, 0, -6.3);

// Builds the shield ring + ground glow disc and attaches both to the given
// group. Shared by the GLB-success and fallback-primitive scooter paths so
// the shield is never silently missing.
function _attachShieldVisual(group) {
  cShieldRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.8, 0.11, 12, 44),
    new THREE.MeshBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0 })
  );
  cShieldRing.rotation.x = Math.PI / 2;
  cShieldRing.position.y = 0.14;
  group.add(cShieldRing);

  cShieldGlow = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 32),
    new THREE.MeshBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0 })
  );
  cShieldGlow.rotation.x = -Math.PI / 2;
  cShieldGlow.position.y = 0.03;
  group.add(cShieldGlow);
}

// ── Sensor-ray visualization (leg 6) ──────────────────────────────────────────
// Ultrasonic fans (front + back) in blue, camera FOV frustum in white — child
// of cScooterGroup so it tracks automatically. Local -Z is this group's true
// forward (SCOOTER_HEADING_OFFSET = π means the +π flips which local axis
// points along the actual direction of travel — verified against how
// _placeScooter derives cScooterGroup.rotation.y from the path tangent).
// Hidden by default; shown only during leg 6.
function _buildSensorRays() {
  if (!cScooterGroup) return;
  cSensorRaysGroup = new THREE.Group();
  cSensorRaysGroup.visible = false;

  const blueMat  = new THREE.LineBasicMaterial({ color: 0x4a7fd6, transparent: true, opacity: 0 });
  const whiteMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
  const fanAngles = [-0.5, -0.25, 0, 0.25, 0.5];

  const frontOrigin = new THREE.Vector3(0, 0.15, -0.55);
  fanAngles.forEach(a => {
    const dir = new THREE.Vector3(Math.sin(a), -0.05, -Math.cos(a)).normalize();
    const end = frontOrigin.clone().addScaledVector(dir, 3.2);
    cSensorRaysGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([frontOrigin, end]), blueMat
    ));
  });

  const backOrigin = new THREE.Vector3(0, 0.15, 0.55);
  fanAngles.forEach(a => {
    const dir = new THREE.Vector3(Math.sin(a), -0.05, Math.cos(a)).normalize();
    const end = backOrigin.clone().addScaledVector(dir, 3.2);
    cSensorRaysGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([backOrigin, end]), blueMat
    ));
  });

  // Camera FOV frustum — converges at the mast, fans out to a rectangle ahead
  const camOrigin = new THREE.Vector3(0, 1.55, -0.15);
  const farDist = 7.5, halfW = 1.6, halfH = 1.0;
  const cornerOffsets = [
    new THREE.Vector3(-halfW,  halfH, -farDist),
    new THREE.Vector3( halfW,  halfH, -farDist),
    new THREE.Vector3( halfW, -halfH, -farDist),
    new THREE.Vector3(-halfW, -halfH, -farDist),
  ];
  cornerOffsets.forEach(offset => {
    const end = camOrigin.clone().add(offset);
    cSensorRaysGroup.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([camOrigin, end]), whiteMat
    ));
  });
  for (let i = 0; i < 4; i++) {
    const a = camOrigin.clone().add(cornerOffsets[i]);
    const b = camOrigin.clone().add(cornerOffsets[(i + 1) % 4]);
    cSensorRaysGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), whiteMat));
  }

  cScooterGroup.add(cSensorRaysGroup);
}

// Fades the sensor rays in/out and toggles the PIP camera together.
function _setSensorVisualization(active) {
  if (!cSensorRaysGroup) return;
  if (active) cSensorRaysGroup.visible = true;
  cSensorRaysGroup.children.forEach(line => {
    gsap.to(line.material, {
      opacity: active ? (line.material.color.getHex() === 0x4a7fd6 ? 0.7 : 0.75) : 0,
      duration: 0.5,
      onComplete: () => { if (!active) cSensorRaysGroup.visible = false; },
    });
  });
  cPipCameraActive = active;
  if (cPipFrameEl) {
    gsap.killTweensOf(cPipFrameEl);
    gsap.to(cPipFrameEl, { opacity: active ? 1 : 0, duration: 0.5 });
  }
}

const SHIELD_COLORS = {
  safe:    { r: 0.49, g: 0.62, b: 0.61, opacity: 0.0,  glowOpacity: 0.0  },  // teal, hidden
  caution: { r: 0.79, g: 0.64, b: 0.49, opacity: 0.80, glowOpacity: 0.22 },  // amber
  danger:  { r: 0.80, g: 0.16, b: 0.12, opacity: 1.0,  glowOpacity: 0.34 },  // warning red
};

// Drives the safety-shield ring + glow toward a target level
// ('safe' | 'caution' | 'danger'). 'danger' adds a pulse and a camera shake
// cue so the moment reads clearly, not just a faint color shift.
function _setShieldLevel(level) {
  if (!cShieldRing || !cShieldGlow) return;
  gsap.killTweensOf(cShieldRing.scale);

  const target = SHIELD_COLORS[level] || SHIELD_COLORS.safe;
  const col = {
    r: cShieldRing.material.color.r,
    g: cShieldRing.material.color.g,
    b: cShieldRing.material.color.b,
  };
  gsap.to(col, {
    r: target.r, g: target.g, b: target.b, duration: 0.4,
    onUpdate: () => {
      cShieldRing.material.color.setRGB(col.r, col.g, col.b);
      cShieldGlow.material.color.setRGB(col.r, col.g, col.b);
    },
  });
  gsap.to(cShieldRing.material, { opacity: target.opacity, duration: 0.4 });
  gsap.to(cShieldGlow.material, { opacity: target.glowOpacity, duration: 0.4 });

  if (level === 'danger') {
    gsap.to(cShieldRing.scale, {
      x: 1.12, y: 1.12, z: 1.12, duration: 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut',
    });
    _shakeCamera(0.09, 260);   // lighter than the near-miss shake — a cue, not a jolt
  } else {
    cShieldRing.scale.set(1, 1, 1);
  }
}

// Continuous, per-frame proximity-based shield — directly sets color/opacity
// each call rather than tweening, since this runs every frame and spawning a
// gsap tween per frame would be wasteful. Always at least dimly visible
// (never fully hidden), brightening and reddening smoothly as minDist shrinks.
const SHIELD_PROXIMITY_SAFE_DIST   = 5.0;
const SHIELD_PROXIMITY_DANGER_DIST = 1.6;
const SHIELD_SAFE_COLOR    = new THREE.Color(0x7d9d9c);
const SHIELD_CAUTION_COLOR = new THREE.Color(0xc9a27e);
const SHIELD_DANGER_COLOR  = new THREE.Color(0xc23326);

function _updateShieldByProximity(minDist) {
  if (!cShieldRing || !cShieldGlow) return;
  const t = THREE.MathUtils.clamp(
    1 - (minDist - SHIELD_PROXIMITY_DANGER_DIST) / (SHIELD_PROXIMITY_SAFE_DIST - SHIELD_PROXIMITY_DANGER_DIST),
    0, 1
  );
  const col = t < 0.5
    ? SHIELD_SAFE_COLOR.clone().lerp(SHIELD_CAUTION_COLOR, t * 2)
    : SHIELD_CAUTION_COLOR.clone().lerp(SHIELD_DANGER_COLOR, (t - 0.5) * 2);

  cShieldRing.material.color.copy(col);
  cShieldGlow.material.color.copy(col);

  const opacity = 0.35 + t * 0.55;   // always visible (min 0.35), up to 0.9 at danger
  cShieldRing.material.opacity = opacity;
  cShieldGlow.material.opacity = opacity * 0.4;

  const scale = 1 + t * 0.12;
  cShieldRing.scale.set(scale, scale, scale);
}

// ── "Calculated path" visualization (leg 2) ───────────────────────────────────
// A dotted line drawn along the curve between two t-values, representing a
// path a naive/static planner would compute in advance. Rebuilt fresh each
// time playCinematic2 runs (cheap, and avoids stale-geometry edge cases on replay).
let cPlannedPathGroup = null;

function _buildPlannedPathVisual(curve, tStart, tEnd) {
  if (cPlannedPathGroup) {
    cScene.remove(cPlannedPathGroup);
    cPlannedPathGroup.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }
  cPlannedPathGroup = new THREE.Group();

  const N = 36;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = tStart + (tEnd - tStart) * (i / N);
    const p = curve.getPoint(Math.max(0, Math.min(1, t)));
    p.y = 0.09;
    pts.push(p);
  }

  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0 })
  );
  cPlannedPathGroup.add(line);

  const dots = [];
  for (let i = 0; i <= N; i += 3) {
    const dot = new THREE.Mesh(
      new THREE.CircleGeometry(0.10, 12),
      new THREE.MeshBasicMaterial({ color: 0x7d9d9c, transparent: true, opacity: 0 })
    );
    dot.rotation.x = -Math.PI / 2;
    dot.position.copy(pts[i]);
    dot.position.y = 0.095;
    cPlannedPathGroup.add(dot);
    dots.push(dot);
  }

  cScene.add(cPlannedPathGroup);
  return { line, dots };
}

// ── Digital-materialization pass (leg 4) ──────────────────────────────────────
// Animus-desync-style effect: environment snaps to a bright cyan wireframe,
// small flat "tiles" fly in from scattered points to assemble a cloud around
// the scooter, hold, then fly back out as everything returns to normal —
// paired with a sharp cyan flash at the trigger moment.
let cDigitalOriginalColors = null;
let cDigitalTiles = null;
const DIGITAL_TILE_COUNT = 90;
const DIGITAL_CYAN = { r: 0.0, g: 0.83, b: 0.91 };   // vivid Animus-style cyan

function _buildDigitalTiles() {
  const geo = new THREE.PlaneGeometry(0.32, 0.32);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x4dd9ec, transparent: true, opacity: 0, side: THREE.DoubleSide,
  });
  cDigitalTiles = new THREE.InstancedMesh(geo, mat, DIGITAL_TILE_COUNT);
  cDigitalTiles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cDigitalTiles.visible = false;
  cScene.add(cDigitalTiles);
}

// Environment materials → vivid cyan wireframe, or back to normal.
function _setEnvDigital(active) {
  if (!cDigitalOriginalColors) {
    cDigitalOriginalColors = cEnvMaterials.map(m => m.color.clone());
  }
  if (active) {
    cEnvMaterials.forEach(m => { m.transparent = true; m.wireframe = true; });
  }
  cEnvMaterials.forEach((m, i) => {
    const target = active ? DIGITAL_CYAN : cDigitalOriginalColors[i];
    gsap.to(m.color, { r: target.r, g: target.g, b: target.b, duration: 0.3 });
    gsap.to(m, {
      opacity: active ? 0.5 : 1,
      duration: 0.3,
      onComplete: () => { if (!active) m.wireframe = false; },
    });
  });
}

// Sharp cyan flash, reusing the montage flash element with a temporary tint.
function _digitalFlash() {
  if (!cFlashEl) return;
  const originalBg = cFlashEl.style.background;
  cFlashEl.style.background = '#00d4e8';
  gsap.killTweensOf(cFlashEl);
  gsap.timeline()
    .set(cFlashEl, { opacity: 0 })
    .to(cFlashEl, { opacity: 0.8, duration: 0.07, ease: 'power1.in' })
    .to(cFlashEl, {
      opacity: 0, duration: 0.32, ease: 'power1.out',
      onComplete: () => { cFlashEl.style.background = originalBg; },
    });
}

// Full sequence: flash → environment goes digital + tiles assemble → hold →
// tiles disperse + environment returns to normal. Self-contained; callers
// fire it without awaiting so travel continues underneath.
async function _playDigitizeTransition() {
  if (!cDigitalTiles || !cScooterGroup) return;

  _digitalFlash();
  _setEnvDigital(true);

  cDigitalTiles.visible = true;
  cDigitalTiles.material.opacity = 0;
  const center = cScooterGroup.position.clone();
  const dummy  = new THREE.Object3D();

  const scattered = [];
  const assembled = [];
  for (let i = 0; i < DIGITAL_TILE_COUNT; i++) {
    const angle  = Math.random() * Math.PI * 2;
    const radius = 1.4 + Math.random() * 3.2;
    const height = Math.random() * 3.2;
    scattered.push(new THREE.Vector3(
      center.x + Math.cos(angle) * radius * 2.4,
      height + 2.5,
      center.z + Math.sin(angle) * radius * 2.4
    ));
    assembled.push(new THREE.Vector3(
      center.x + Math.cos(angle) * radius,
      height * 0.55,
      center.z + Math.sin(angle) * radius
    ));
  }

  const applyPose = (p, opacity) => {
    cDigitalTiles.material.opacity = opacity;
    for (let i = 0; i < DIGITAL_TILE_COUNT; i++) {
      dummy.position.copy(scattered[i]).lerp(assembled[i], p);
      dummy.rotation.set(i * 0.7, p * Math.PI * 3 + i * 1.3, i * 0.4);
      const s = 0.4 + p * 0.6;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      cDigitalTiles.setMatrixAt(i, dummy.matrix);
    }
    cDigitalTiles.instanceMatrix.needsUpdate = true;
  };

  // Materialize
  await new Promise(res => {
    const obj = { p: 0 };
    gsap.to(obj, {
      p: 1, duration: 2.0, ease: 'power2.out',
      onUpdate: () => applyPose(obj.p, Math.min(1, obj.p * 1.4)),
      onComplete: res,
    });
  });

  await _delay(1200);   // hold, fully assembled

  // Dematerialize — environment returns to normal at the same time
  _setEnvDigital(false);
  await new Promise(res => {
    const obj = { p: 1 };
    gsap.to(obj, {
      p: 0, duration: 1.5, ease: 'power2.in',
      onUpdate: () => applyPose(obj.p, obj.p),
      onComplete: res,
    });
  });

  cDigitalTiles.visible = false;
}


// ── Curriculum-leg static obstacles (checkpoint 5, phase 2) ───────────────────
// Offset ~1.8 units either side of the path centerline (z=18) — close enough
// for the proximity shield to react, not close enough to clip the scooter.
// Hidden by default; faded in at the start of phase 2.
function _buildCurriculumObstacles() {
  const mat1 = new THREE.MeshStandardMaterial({ color: C.boxes, roughness: 0.82, transparent: true, opacity: 0 });
  cCurriculumBox1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 1.3), mat1);
  cCurriculumBox1.position.copy(CURRICULUM_BOX1_POS);
  cCurriculumBox1.position.y = 0.55;
  cCurriculumBox1.castShadow = cCurriculumBox1.receiveShadow = true;
  cScene.add(cCurriculumBox1);

  const mat2 = new THREE.MeshStandardMaterial({ color: C.boxes, roughness: 0.82, transparent: true, opacity: 0 });
  cCurriculumBox2 = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.2, 1.4), mat2);
  cCurriculumBox2.position.copy(CURRICULUM_BOX2_POS);
  cCurriculumBox2.position.y = 0.6;
  cCurriculumBox2.castShadow = cCurriculumBox2.receiveShadow = true;
  cScene.add(cCurriculumBox2);
}

// ── Mechanical-parts obstacles (leg 6) — a shaft, a gearbox housing, and a
// hammer, built from primitives with a steel-gray material since there are
// no dedicated GLB assets for these. Hidden by default; faded in as leg 6 starts.
function _buildMechanicalObstacles() {
  const steelMat = () => new THREE.MeshStandardMaterial({
    color: 0x6b6f74, roughness: 0.45, metalness: 0.65, transparent: true, opacity: 0,
  });

  // Shaft — long thin cylinder lying on its side
  cMechShaft = new THREE.Group();
  const shaftBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.6, 16), steelMat());
  shaftBody.rotation.z = Math.PI / 2;
  shaftBody.castShadow = shaftBody.receiveShadow = true;
  cMechShaft.add(shaftBody);
  cMechShaft.position.copy(MECH_SHAFT_POS);
  cMechShaft.position.y = 0.18;
  cScene.add(cMechShaft);

  // Gearbox — boxy housing with a small cylindrical output shaft stub
  cMechGearbox = new THREE.Group();
  const gbHousing = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 1.1), steelMat());
  gbHousing.position.y = 0.5;
  gbHousing.castShadow = gbHousing.receiveShadow = true;
  cMechGearbox.add(gbHousing);
  const gbStub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 14), steelMat());
  gbStub.rotation.z = Math.PI / 2;
  gbStub.position.set(0.85, 0.5, 0);
  gbStub.castShadow = true;
  cMechGearbox.add(gbStub);
  cMechGearbox.position.copy(MECH_GEARBOX_POS);
  cScene.add(cMechGearbox);

  // Hammer — cylindrical handle + rectangular head, leaning against the ground
  cMechHammer = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 10), steelMat());
  handle.position.y = 0.7;
  handle.castShadow = true;
  cMechHammer.add(handle);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.22), steelMat());
  head.position.y = 1.35;
  head.castShadow = true;
  cMechHammer.add(head);
  cMechHammer.rotation.z = 0.35;   // leaning
  cMechHammer.position.copy(MECH_HAMMER_POS);
  cScene.add(cMechHammer);
}


function _buildNearMissObstacle() {
  const mat = new THREE.MeshStandardMaterial({ color: C.boxes, roughness: 0.82 });
  cNearMissBox = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.2, 1.3), mat);
  cNearMissBox.position.copy(NEAR_MISS_POS);
  cNearMissBox.position.y = 0.6;
  cNearMissBox.castShadow = cNearMissBox.receiveShadow = true;
  cScene.add(cNearMissBox);

  cNearMissRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.06, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0xc9a27e, transparent: true, opacity: 0 })
  );
  cNearMissRing.rotation.x = Math.PI / 2;
  cNearMissRing.position.copy(NEAR_MISS_POS);
  cNearMissRing.position.y = 0.08;
  cScene.add(cNearMissRing);
}

// Warning flash (amber → red → fade) + camera shake, fired once as the scooter
// threads past the near-miss obstacle.
function _triggerNearMiss() {
  if (!cNearMissRing) return;

  cNearMissRing.material.opacity = 0.9;
  const col = { r: 0.79, g: 0.64, b: 0.49 };  // amber
  gsap.to(col, {
    r: 0.76, g: 0.20, b: 0.15,                // → warning red
    duration: 0.22, yoyo: true, repeat: 1,
    onUpdate: () => cNearMissRing.material.color.setRGB(col.r, col.g, col.b),
  });
  gsap.to(cNearMissRing.scale, {
    x: 1.4, y: 1.4, z: 1.4, duration: 0.24, ease: 'power2.out',
    onComplete: () => gsap.to(cNearMissRing.scale, { x: 1, y: 1, z: 1, duration: 0.3 }),
  });
  gsap.to(cNearMissRing.material, { opacity: 0, duration: 0.5, delay: 0.55 });

  _shakeCamera(0.16, 380);
}

// ── Curriculum-montage overlay UI (leg 4) ─────────────────────────────────────
// Two plain DOM elements, created once and reused: a top-center stage caption
// and a full-viewport flash-cut overlay, both independent of the 3D canvas.
let cStageCaptionEl = null;
let cFlashEl         = null;
let cPipFrameEl      = null;   // DOM border for the leg-6 scooter-camera PIP overlay

function _buildOverlayUI() {
  if (cStageCaptionEl && cFlashEl) return;   // already built (re-entering scene init)

  cStageCaptionEl = document.createElement('div');
  Object.assign(cStageCaptionEl.style, {
    position: 'fixed', top: '54px', left: '50%',
    padding: '16px 34px', borderRadius: '14px',
    background: 'rgba(250,246,240,0.97)', border: '2px solid #c2703d',
    boxShadow: '0 14px 34px rgba(70,63,58,0.28)',
    fontFamily: 'Vazirmatn, Tahoma, Arial, sans-serif',
    textAlign: 'center', direction: 'rtl',
    opacity: '0', pointerEvents: 'none', zIndex: '150',
    willChange: 'transform, opacity',
  });
  cStageCaptionEl.innerHTML =
    '<div style="font-size:26px;font-weight:800;color:#c2703d;letter-spacing:.02em;">&nbsp;</div>' +
    '<div style="font-size:15px;font-weight:600;color:#463f3a;margin-top:4px;">&nbsp;</div>';
  document.body.appendChild(cStageCaptionEl);
  // xPercent (GSAP's own transform channel) handles the horizontal centering
  // instead of a manually-set CSS transform, so later gsap.to(...,{y:...})
  // calls can't clobber it — GSAP owns the whole transform string this way.
  gsap.set(cStageCaptionEl, { xPercent: -50 });

  cFlashEl = document.createElement('div');
  Object.assign(cFlashEl.style, {
    position: 'fixed', inset: '0',
    background: '#fffaf2',
    opacity: '0', pointerEvents: 'none', zIndex: '140',
  });
  document.body.appendChild(cFlashEl);

  cPipFrameEl = document.createElement('div');
  Object.assign(cPipFrameEl.style, {
    position: 'fixed', top: '2.5%', left: '2.5%', width: '22%', aspectRatio: '16/9',
    border: '3px solid #4a7fd6', borderRadius: '8px',
    boxShadow: '0 8px 24px rgba(30,40,60,0.35), inset 0 0 0 1px rgba(255,255,255,0.5)',
    opacity: '0', pointerEvents: 'none', zIndex: '95',
    transition: 'none',
  });
  const pipLabel = document.createElement('div');
  Object.assign(pipLabel.style, {
    position: 'absolute', bottom: '-26px', left: '0',
    fontFamily: 'Vazirmatn, Tahoma, Arial, sans-serif',
    fontSize: '13px', fontWeight: '700', color: '#4a7fd6',
  });
  pipLabel.textContent = 'دوربین اسکوتر';
  cPipFrameEl.appendChild(pipLabel);
  document.body.appendChild(cPipFrameEl);
}

function _showStageCaption(title, subtitle) {
  if (!cStageCaptionEl) return;
  cStageCaptionEl.children[0].textContent = title;
  cStageCaptionEl.children[1].textContent = subtitle;
  gsap.killTweensOf(cStageCaptionEl);
  gsap.fromTo(cStageCaptionEl,
    { opacity: 0, y: -16, scale: 0.92 },
    { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }
  );
  gsap.to(cStageCaptionEl, { opacity: 0, y: -10, duration: 0.4, delay: 2.6, ease: 'power1.in' });
}

function _hideStageCaption() {
  if (!cStageCaptionEl) return;
  gsap.killTweensOf(cStageCaptionEl);
  gsap.to(cStageCaptionEl, { opacity: 0, duration: 0.3 });
}

// Instantly hides the montage overlay elements — used when the presenter jumps
// away mid-cinematic (e.g. via the slide navigator) rather than letting the
// sequence finish naturally.
export function hideMontageOverlays() {
  if (cStageCaptionEl) { gsap.killTweensOf(cStageCaptionEl); cStageCaptionEl.style.opacity = '0'; }
  if (cFlashEl)         { gsap.killTweensOf(cFlashEl);        cFlashEl.style.opacity = '0'; }
}

function _flashCut() {
  if (!cFlashEl) return;
  gsap.killTweensOf(cFlashEl);
  gsap.timeline()
    .set(cFlashEl, { opacity: 0 })
    .to(cFlashEl, { opacity: 0.94, duration: 0.10, ease: 'power1.in' })
    .to(cFlashEl, { opacity: 0, duration: 0.30, ease: 'power1.out' });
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
      x: 1.8, y: 2.05, z: 1,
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
      x: 1.5, y: 1.75, z: 1,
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
// Simulation-checkpoint icon sprite builder — monitor with a live telemetry trace
// ─────────────────────────────────────────────────────────────────────────────
function _makeSimulationSprite() {
  const SIZE = 256;
  const cv   = document.createElement('canvas');
  cv.width   = SIZE;
  cv.height  = SIZE;
  const ctx  = cv.getContext('2d');
  const cx   = SIZE / 2;
  const cy   = SIZE / 2;
  const R    = 108;

  // Terracotta glow halo rings
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#c2703d';
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Terracotta background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = '#c2703d';
  ctx.fill();

  // Thin inner white border
  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // Monitor frame
  const mw = 118, mh = 82, mx = cx - mw / 2, my = cy - mh / 2 - 8;
  ctx.beginPath();
  ctx.roundRect(mx, my, mw, mh, 8);
  ctx.fillStyle = 'rgba(250,246,240,0.94)';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth   = 8;
  ctx.stroke();

  // Monitor stand
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(cx - 9, my + mh + 2, 18, 12);
  ctx.fillRect(cx - 22, my + mh + 12, 44, 7);

  // Live telemetry trace inside the screen
  ctx.beginPath();
  const traceY = my + mh / 2;
  ctx.moveTo(mx + 10, traceY + 10);
  ctx.lineTo(mx + 28, traceY + 10);
  ctx.lineTo(mx + 38, traceY - 18);
  ctx.lineTo(mx + 50, traceY + 16);
  ctx.lineTo(mx + 62, traceY - 10);
  ctx.lineTo(mx + 76, traceY + 4);
  ctx.lineTo(mx + 90, traceY - 6);
  ctx.lineTo(mx + mw - 10, traceY);
  ctx.strokeStyle = '#c2703d';
  ctx.lineWidth   = 5;
  ctx.lineJoin    = 'round';
  ctx.lineCap     = 'round';
  ctx.stroke();

  // Small "SIM" label at bottom of circle
  ctx.fillStyle    = 'rgba(255,255,255,0.70)';
  ctx.font         = 'bold 20px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SIM', cx, cy + 80);

  const texture  = new THREE.CanvasTexture(cv);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0 });
  return new THREE.Sprite(material);
}


// ─────────────────────────────────────────────────────────────────────────────
// Gearbox-checkpoint icon sprite builder — steel-blue gear symbol
// ─────────────────────────────────────────────────────────────────────────────
function _makeGearboxSprite() {
  const SIZE = 256;
  const cv   = document.createElement('canvas');
  cv.width   = SIZE;
  cv.height  = SIZE;
  const ctx  = cv.getContext('2d');
  const cx   = SIZE / 2;
  const cy   = SIZE / 2;
  const R    = 108;
  const STEEL = '#5b7688';

  // Glow halo rings
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = STEEL;
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = STEEL;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // ── Gear symbol ─────────────────────────────────────────────────────────
  const gCx = cx, gCy = cy - 6;
  const outerR = 46, innerR = 33, holeR = 16;
  const teeth  = 8;

  ctx.fillStyle = 'rgba(250,246,240,0.95)';
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = a0 + (Math.PI * 2) / teeth * 0.5;
    const a2 = a0 + (Math.PI * 2) / teeth;
    ctx.lineTo(gCx + Math.cos(a0) * innerR, gCy + Math.sin(a0) * innerR);
    ctx.lineTo(gCx + Math.cos(a0) * outerR, gCy + Math.sin(a0) * outerR);
    ctx.lineTo(gCx + Math.cos(a1) * outerR, gCy + Math.sin(a1) * outerR);
    ctx.lineTo(gCx + Math.cos(a1) * innerR, gCy + Math.sin(a1) * innerR);
    ctx.lineTo(gCx + Math.cos(a2) * innerR, gCy + Math.sin(a2) * innerR);
  }
  ctx.closePath();
  ctx.fill();

  // Center hole (cut out)
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(gCx, gCy, holeR, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // Small "GB" label at bottom of circle
  ctx.fillStyle    = 'rgba(255,255,255,0.70)';
  ctx.font         = 'bold 20px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GB', cx, cy + 80);

  const texture  = new THREE.CanvasTexture(cv);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0 });
  return new THREE.Sprite(material);
}


// ─────────────────────────────────────────────────────────────────────────────
// AprilTag goal-marker icon sprite builder — square fiducial tag, matching the
// real system's AprilTag-based goal detection
// ─────────────────────────────────────────────────────────────────────────────
function _makeAprilTagSprite() {
  const SIZE = 256;
  const cv   = document.createElement('canvas');
  cv.width   = SIZE;
  cv.height  = SIZE;
  const ctx  = cv.getContext('2d');
  const cx   = SIZE / 2;
  const cy   = SIZE / 2;
  const R    = 108;
  const GOLD = '#b8923a';

  // Glow halo rings
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(cx, cy, R + i * 7, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD;
    ctx.globalAlpha = 0.08 * i;
    ctx.lineWidth   = 6;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Background circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, R - 4, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth   = 3;
  ctx.stroke();

  // ── AprilTag: square, thick black border, inner 5x5 black/white grid ──────
  const tagSize = 92;
  const tagX = cx - tagSize / 2;
  const tagY = cy - tagSize / 2 - 6;

  ctx.fillStyle = '#faf6f0';
  ctx.fillRect(tagX, tagY, tagSize, tagSize);

  const border = tagSize * 0.14;
  ctx.strokeStyle = '#1a1a1a';
  ctx.lineWidth = border;
  ctx.strokeRect(tagX + border / 2, tagY + border / 2, tagSize - border, tagSize - border);

  // Inner 4x4 fiducial cell pattern (fixed, just needs to read as "AprilTag-like")
  const grid = [
    [1, 0, 1, 1],
    [0, 1, 0, 1],
    [1, 1, 0, 0],
    [0, 0, 1, 0],
  ];
  const innerX = tagX + border * 1.4;
  const innerY = tagY + border * 1.4;
  const innerSize = tagSize - border * 2.8;
  const cell = innerSize / 4;
  ctx.fillStyle = '#1a1a1a';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c]) ctx.fillRect(innerX + c * cell, innerY + r * cell, cell, cell);
    }
  }

  // Small "AT" label at bottom of circle
  ctx.fillStyle    = 'rgba(255,255,255,0.75)';
  ctx.font         = 'bold 20px Arial, sans-serif';
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AprilTag', cx, cy + 82);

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
      x: 1.8, y: 2.05, z: 1,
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
      x: 1.5, y: 1.75, z: 1,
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

  // ── 1. Scooter pauses — decides not to move yet ───────────────────────────
  await _delay(1000);

  // ── 2. "Calculated path" draws in — a static plan from an initial algorithm ─
  const startT = cScooterT;                                    // ≈ QUESTION_WP_INDEX
  const t_full = _getArcLengthTForWaypoint(MAGNIFIER_WP_INDEX); // the plan's original destination
  const t_stop = startT + 0.45 * (t_full - startT);             // where the plan gets invalidated

  const { line: plannedLine, dots: plannedDots } = _buildPlannedPathVisual(cPathCurve, startT, t_full);

  gsap.to(plannedLine.material, { opacity: 0.85, duration: 0.3 });
  plannedDots.forEach((d, i) => {
    gsap.to(d.material, { opacity: 0.85, duration: 0.22, delay: i * 0.035 });
  });

  await _delay(1500);

  // ── 3. Scooter follows the calculated path ────────────────────────────────
  cCameraMode = 'FOLLOW';

  // A pedestrian steps toward the path, timed to reach it right as the scooter
  // does — this is the "moving obstacle crosses the plan" beat.
  if (cHumans[4]?.mesh) cHumans[4].mesh.position.set(18, cHumans[4].mesh.position.y, -2);
  _crossPedestrian(4, 18, -5.0, 1500, 1.7);

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t: t_stop,
      duration: 4.0,
      ease: 'sine.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // ── 4. The obstacle has touched the plan — it's invalidated, path turns red ─
  gsap.to(plannedLine.material.color, { r: 0.78, g: 0.18, b: 0.13, duration: 0.3 });
  plannedDots.forEach(d => {
    gsap.to(d.material.color, { r: 0.78, g: 0.18, b: 0.13, duration: 0.3 });
    gsap.to(d.scale, { x: 1.7, y: 1.7, z: 1.7, duration: 0.2, yoyo: true, repeat: 1 });
  });

  await _delay(900);

  // ── 5. Checkpoint 2 appears directly above wherever the scooter stopped ───
  const stopPos = cScooterGroup.position.clone();
  if (cMagnifierSprite) cMagnifierSprite.position.set(stopPos.x, 2.8, stopPos.z);
  if (cSlideNum4Sprite) cSlideNum4Sprite.position.set(stopPos.x, 2.8, stopPos.z);
  if (cCheckpointRings[2]) cCheckpointRings[2].position.set(stopPos.x, 0.1, stopPos.z);

  if (cMagnifierSprite) {
    gsap.fromTo(cMagnifierSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cMagnifierSprite.material, { opacity: 1, duration: 0.4 });
  }
  if (cCheckpointRings[2]) {
    gsap.to(cCheckpointRings[2].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(500);

  // The now-invalidated plan fades away
  gsap.to(plannedLine.material, { opacity: 0, duration: 0.6 });
  plannedDots.forEach(d => gsap.to(d.material, { opacity: 0, duration: 0.6 }));

  // ? ring (checkpoint 1, now behind us) fades out
  if (cCheckpointRings[1]) {
    gsap.to(cCheckpointRings[1].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(300);

  // ── 6. Magnifier → "4" reveal, then hand off to slide 4 ──────────────────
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
      x: 1.8, y: 2.05, z: 1, duration: 0.55, ease: 'back.out(2.2)',
    });
    gsap.to(cSlideNum6Sprite.material, {
      opacity: 1, duration: 0.32, ease: 'power1.out', onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cSlideNum6Sprite.scale, {
      x: 1.5, y: 1.75, z: 1, duration: 0.30, ease: 'power2.out', onComplete: res,
    })
  );
}

async function _triggerSimulationReveal() {
  const ring4 = cCheckpointRings[3];   // ring at SIMULATION_WP_INDEX
  if (ring4) {
    const col = { r: 0.76, g: 0.44, b: 0.24 };  // starts terracotta
    gsap.to(col, {
      r: 0.96, g: 0.93, b: 0.88,                 // fades to warm white
      duration: 0.6,
      onUpdate: () => ring4.material.color.setRGB(col.r, col.g, col.b),
    });
    gsap.to(ring4.scale, {
      x: 1.55, y: 1.55, z: 1.55, duration: 0.30, ease: 'power2.out',
      onComplete: () =>
        gsap.to(ring4.scale, { x: 1, y: 1, z: 1, duration: 0.40, ease: 'power2.in' }),
    });
  }

  if (!cSimulationSprite || !cSlideNum8Sprite) return;

  // Phase A: simulation sprite shrinks and fades out
  await new Promise(res => {
    gsap.to(cSimulationSprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42, ease: 'power2.in',
    });
    gsap.to(cSimulationSprite.material, {
      opacity: 0, duration: 0.38, ease: 'power2.in', onComplete: res,
    });
  });

  // Phase B: "8" pops in with back-ease overshoot
  cSlideNum8Sprite.scale.set(0.1, 0.1, 1);
  await new Promise(res => {
    gsap.to(cSlideNum8Sprite.scale, {
      x: 1.8, y: 2.05, z: 1, duration: 0.55, ease: 'back.out(2.2)',
    });
    gsap.to(cSlideNum8Sprite.material, {
      opacity: 1, duration: 0.32, ease: 'power1.out', onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cSlideNum8Sprite.scale, {
      x: 1.5, y: 1.75, z: 1, duration: 0.30, ease: 'power2.out', onComplete: res,
    })
  );
}

async function _triggerGearboxReveal() {
  const ring5 = cCheckpointRings[4];   // ring at GEARBOX_WP_INDEX
  if (ring5) {
    const col = { r: 0.36, g: 0.46, b: 0.53 };  // starts steel-blue
    gsap.to(col, {
      r: 0.96, g: 0.93, b: 0.88,                 // fades to warm white
      duration: 0.6,
      onUpdate: () => ring5.material.color.setRGB(col.r, col.g, col.b),
    });
    gsap.to(ring5.scale, {
      x: 1.55, y: 1.55, z: 1.55, duration: 0.30, ease: 'power2.out',
      onComplete: () =>
        gsap.to(ring5.scale, { x: 1, y: 1, z: 1, duration: 0.40, ease: 'power2.in' }),
    });
  }

  if (!cGearboxSprite || !cGearboxNumSprite) return;

  // Phase A: gearbox sprite shrinks and fades out
  await new Promise(res => {
    gsap.to(cGearboxSprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42, ease: 'power2.in',
    });
    gsap.to(cGearboxSprite.material, {
      opacity: 0, duration: 0.38, ease: 'power2.in', onComplete: res,
    });
  });

  // Phase B: "6" pops in with back-ease overshoot
  cGearboxNumSprite.scale.set(0.1, 0.1, 1);
  await new Promise(res => {
    gsap.to(cGearboxNumSprite.scale, {
      x: 1.8, y: 2.05, z: 1, duration: 0.55, ease: 'back.out(2.2)',
    });
    gsap.to(cGearboxNumSprite.material, {
      opacity: 1, duration: 0.32, ease: 'power1.out', onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cGearboxNumSprite.scale, {
      x: 1.5, y: 1.75, z: 1, duration: 0.30, ease: 'power2.out', onComplete: res,
    })
  );
}

async function _triggerGoalReveal() {
  const ring6 = cCheckpointRings[5];   // ring at GOAL_WP_INDEX
  if (ring6) {
    const col = { r: 0.72, g: 0.57, b: 0.23 };  // starts gold
    gsap.to(col, {
      r: 0.96, g: 0.93, b: 0.88,                 // fades to warm white
      duration: 0.6,
      onUpdate: () => ring6.material.color.setRGB(col.r, col.g, col.b),
    });
    gsap.to(ring6.scale, {
      x: 1.6, y: 1.6, z: 1.6, duration: 0.32, ease: 'power2.out',
      onComplete: () =>
        gsap.to(ring6.scale, { x: 1, y: 1, z: 1, duration: 0.40, ease: 'power2.in' }),
    });
  }

  if (!cAprilTagSprite || !cGoalNumSprite) return;

  // Phase A: AprilTag sprite shrinks and fades out
  await new Promise(res => {
    gsap.to(cAprilTagSprite.scale, {
      x: 0.1, y: 0.1, z: 0.1,
      duration: 0.42, ease: 'power2.in',
    });
    gsap.to(cAprilTagSprite.material, {
      opacity: 0, duration: 0.38, ease: 'power2.in', onComplete: res,
    });
  });

  // Phase B: "7" pops in with back-ease overshoot
  cGoalNumSprite.scale.set(0.1, 0.1, 1);
  await new Promise(res => {
    gsap.to(cGoalNumSprite.scale, {
      x: 1.8, y: 2.05, z: 1, duration: 0.55, ease: 'back.out(2.2)',
    });
    gsap.to(cGoalNumSprite.material, {
      opacity: 1, duration: 0.32, ease: 'power1.out', onComplete: res,
    });
  });

  // Phase C: settle to resting size
  await new Promise(res =>
    gsap.to(cGoalNumSprite.scale, {
      x: 1.5, y: 1.75, z: 1, duration: 0.30, ease: 'power2.out', onComplete: res,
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
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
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

  // Safety-shield beat: the ring lights up amber approaching the sharp bend,
  // flares to red at the tightest point (near the bend-zone obstacles and a
  // pedestrian who steps closer right as we thread it), then relaxes once clear.
  const shieldCautionT = startT + 0.32 * (t_cp3 - startT);
  const shieldDangerT  = startT + 0.50 * (t_cp3 - startT);
  const shieldRelaxT   = startT + 0.75 * (t_cp3 - startT);
  let shieldPhase = 0;   // 0=safe, 1=caution fired, 2=danger fired, 3=relaxed

  // Pedestrian steps further into the bend right as the scooter threads it —
  // reset first in case of a full replay.
  if (cHumans[8]?.mesh) cHumans[8].mesh.position.set(29, cHumans[8].mesh.position.y, -5);
  _crossPedestrian(8, 29, -6.5, 3000, 1.4);

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t:        t_cp3,
      duration: 8,
      ease:     'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();

        if (shieldPhase === 0 && obj.t >= shieldCautionT) {
          shieldPhase = 1;
          _setShieldLevel('caution');
        } else if (shieldPhase === 1 && obj.t >= shieldDangerT) {
          shieldPhase = 2;
          _setShieldLevel('danger');
        } else if (shieldPhase === 2 && obj.t >= shieldRelaxT) {
          shieldPhase = 3;
          _setShieldLevel('safe');
        }
      },
      onComplete: res,
    });
  });

  // ── 2b. Enter the checkpoint with the shield fully relaxed ────────────────
  _setShieldLevel('safe');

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


export async function playCinematic4({ onPOVReady } = {}) {
  await initCinematicScene();   // no-op — already initialised

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  _showCinematicCanvas(canvas);
  _renderCinematicFrame();

  // Fade the cinematic canvas back in
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(200);

  // ── 1. Simulation sprite pops in at its waypoint ─────────────────────────
  if (cSimulationSprite) {
    gsap.fromTo(cSimulationSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cSimulationSprite.material, { opacity: 1, duration: 0.4 });
  }

  // Ring 4 (simulation ring) fades in
  if (cCheckpointRings[3]) {
    gsap.to(cCheckpointRings[3].material, { opacity: 0.95, duration: 0.45 });
  }

  await _delay(520);

  // ── 2. Scooter resumes travel: current pos → SIMULATION_WP_INDEX ─────────
  const startT = cScooterT;
  const t_cp4  = _getArcLengthTForWaypoint(SIMULATION_WP_INDEX);
  cCameraMode  = 'FOLLOW';

  // Digital-materialization beat: fires 1.5s after travel starts — a direct
  // time delay rather than a curve-position fraction, so it's exact regardless
  // of the travel tween's easing. Not awaited, runs concurrently with travel.
  _delay(300).then(() => _playDigitizeTransition());

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t:        t_cp4,
      duration: 8,
      ease:     'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // AI ring (behind us) fades out
  if (cCheckpointRings[2]) {
    gsap.to(cCheckpointRings[2].material, { opacity: 0, duration: 0.6 });
  }

  await _delay(300);

  // ── 3. Simulation symbol → "8" reveal ─────────────────────────────────────
  await _triggerSimulationReveal();

  await _delay(380);

  // ── 4. Fade canvas out, then hand off to slide 8 ─────────────────────────
  await _animVal(1, 0, 0.65, v => (canvas.style.opacity = v));
  _parkCinematicCanvas(canvas);

  if (onPOVReady) onPOVReady();
}


// Checkpoint 5 — curriculum learning + reward signal, slide 11 → slide 12.
// Resumes the main journey from wherever checkpoint 4 left it (WAYPOINTS 15-18
// extend the same cPathCurve with real turns) rather than a disconnected leg.
// Three phases (~20s total): no obstacles → static obstacles → moving
// obstacle, with the safety shield visible throughout and reacting to live
// proximity, plus the reward ticker and a stage caption for each phase.
export async function playCinematic5({ onPOVReady } = {}) {
  await initCinematicScene();

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  _showCinematicCanvas(canvas);
  _renderCinematicFrame();
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(300);

  cCameraMode = 'FOLLOW';

  // Reward ticker runs the whole leg, concurrently — not awaited.
  _playRewardTicker(14, 1400);

  const startT = cScooterT;   // resumes exactly where checkpoint 4 left off
  const t16 = _getArcLengthTForWaypoint(CURRICULUM_P1_WP);
  const t17 = _getArcLengthTForWaypoint(CURRICULUM_P2_WP);
  const t18 = _getArcLengthTForWaypoint(CURRICULUM_P3_WP);

  async function travel(fromT, toT, durationSec, getMinDist) {
    return new Promise(res => {
      const obj = { t: fromT };
      gsap.to(obj, {
        t: toT,
        duration: durationSec,
        ease: 'power1.inOut',
        onUpdate: () => {
          _placeScooter(obj.t);
          _doFollowCamera();
          _updateShieldByProximity(getMinDist ? getMinDist() : Infinity);
        },
        onComplete: res,
      });
    });
  }

  // ── Phase 1: no obstacles — shield stays calm ─────────────────────────────
  _showStageCaption('مرحله ۱', 'بدون مانع، مسیر باز');
  await travel(startT, t16, 6.5, null);

  // ── Phase 2: static obstacles fade in ─────────────────────────────────────
  _flashCut();
  _showStageCaption('مرحله ۲', 'موانع ایستا');
  if (cCurriculumBox1) gsap.to(cCurriculumBox1.material, { opacity: 1, duration: 0.5 });
  if (cCurriculumBox2) gsap.to(cCurriculumBox2.material, { opacity: 1, duration: 0.5 });

  await travel(t16, t17, 7.0, () => {
    const p = cScooterGroup.position;
    const d1 = cCurriculumBox1 ? p.distanceTo(cCurriculumBox1.position) : Infinity;
    const d2 = cCurriculumBox2 ? p.distanceTo(cCurriculumBox2.position) : Infinity;
    return Math.min(d1, d2);
  });

  // ── Phase 3: moving obstacle — a human crosses the path ───────────────────
  _flashCut();
  _showStageCaption('مرحله ۳', 'مانع متحرک');
  const mover = cHumans[0]?.mesh;
  if (mover) {
    mover.position.set(76.80, mover.position.y, 0.64);
    mover.rotation.y = Math.PI;
  }
  _crossPedestrian(0, 80.88, -4.30, 2600, 2.4);   // verified close-but-clear pass

  await travel(t17, t18, 6.5, () => {
    const p = cScooterGroup.position;
    const dHuman = mover ? p.distanceTo(mover.position) : Infinity;
    const d1 = cCurriculumBox1 ? p.distanceTo(cCurriculumBox1.position) : Infinity;
    const d2 = cCurriculumBox2 ? p.distanceTo(cCurriculumBox2.position) : Infinity;
    return Math.min(dHuman, d1, d2);
  });

  // ── Wrap up ────────────────────────────────────────────────────────────────
  _hideStageCaption();
  _setShieldLevel('safe');   // relax and hide again, ready for future legs
  if (cCurriculumBox1) gsap.to(cCurriculumBox1.material, { opacity: 0, duration: 0.6 });
  if (cCurriculumBox2) gsap.to(cCurriculumBox2.material, { opacity: 0, duration: 0.6 });

  await _delay(400);

  await _animVal(1, 0, 0.65, v => (canvas.style.opacity = v));
  _parkCinematicCanvas(canvas);

  if (onPOVReady) onPOVReady();
}


// Checkpoint 6 — practical implementation / real sensor suite, slide 14 →
// slide 15. Resumes from wherever checkpoint 5 left off (WAYPOINTS 19-21
// extend the same curve). The scooter's ultrasonic sensor fans and camera
// FOV frustum become visible for this leg, plus a live PIP view from the
// scooter's own camera, while it winds past a shaft, a gearbox, and a
// hammer — then a gearbox icon reveals "6".
export async function playCinematic6({ onPOVReady } = {}) {
  await initCinematicScene();

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  _showCinematicCanvas(canvas);
  _renderCinematicFrame();
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(300);

  cCameraMode = 'FOLLOW';

  // Sensor rays + PIP camera come on for this leg specifically
  _setSensorVisualization(true);

  // Mechanical obstacles fade in
  [cMechShaft, cMechGearbox, cMechHammer].forEach(group => {
    if (!group) return;
    group.children.forEach(mesh => gsap.to(mesh.material, { opacity: 1, duration: 0.5 }));
  });

  const startT = cScooterT;   // resumes exactly where checkpoint 5 left off
  const t21 = _getArcLengthTForWaypoint(GEARBOX_WP_INDEX);

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t: t21,
      duration: 9,
      ease: 'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // Gearbox ring fades in as we arrive; ring at the previous checkpoint fades out
  if (cCheckpointRings[3]) gsap.to(cCheckpointRings[3].material, { opacity: 0, duration: 0.6 });

  await _delay(300);

  // ── Gearbox → "6" reveal ──────────────────────────────────────────────────
  if (cGearboxSprite) {
    gsap.fromTo(cGearboxSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cGearboxSprite.material, { opacity: 1, duration: 0.4 });
  }
  if (cCheckpointRings[4]) gsap.to(cCheckpointRings[4].material, { opacity: 0.95, duration: 0.45 });

  await _delay(500);
  await _triggerGearboxReveal();

  await _delay(300);

  // ── Wrap up ────────────────────────────────────────────────────────────────
  _setSensorVisualization(false);
  [cMechShaft, cMechGearbox, cMechHammer].forEach(group => {
    if (!group) return;
    group.children.forEach(mesh => gsap.to(mesh.material, { opacity: 0, duration: 0.6 }));
  });

  await _delay(300);

  await _animVal(1, 0, 0.65, v => (canvas.style.opacity = v));
  _parkCinematicCanvas(canvas);

  if (onPOVReady) onPOVReady();
}


// Checkpoint 7 — the goal, slide 19 → slide 20. Resumes from wherever
// checkpoint 6 left off (WAYPOINTS 22-23 close out the journey). The
// existing warm goal-light portal (_buildGoalMarker) is already positioned
// here automatically, since it always sits at WAYPOINTS[last]. An AprilTag
// icon — matching the real system's AprilTag-based goal detection — reveals
// "7" once the scooter finally arrives.
export async function playCinematic7({ onPOVReady } = {}) {
  await initCinematicScene();

  const canvas = _getCinematicCanvas();
  if (!canvas) return;

  _showCinematicCanvas(canvas);
  _renderCinematicFrame();
  await _animVal(0, 1, 0.65, v => (canvas.style.opacity = v));
  await _delay(300);

  cCameraMode = 'FOLLOW';

  const startT = cScooterT;   // resumes exactly where checkpoint 6 left off
  const t23 = _getArcLengthTForWaypoint(GOAL_WP_INDEX);

  await new Promise(res => {
    const obj = { t: startT };
    gsap.to(obj, {
      t: t23,
      duration: 8.5,
      ease: 'power1.inOut',
      onUpdate: () => {
        _placeScooter(obj.t);
        _doFollowCamera();
      },
      onComplete: res,
    });
  });

  // Gearbox ring (behind us) fades out
  if (cCheckpointRings[4]) gsap.to(cCheckpointRings[4].material, { opacity: 0, duration: 0.6 });

  await _delay(350);

  // ── AprilTag → "7" reveal — the journey's final arrival ──────────────────
  if (cAprilTagSprite) {
    gsap.fromTo(cAprilTagSprite.scale,
      { x: 0.2, y: 0.2, z: 0.2 },
      { x: 1.5, y: 1.75, z: 1, duration: 0.55, ease: 'back.out(1.8)' }
    );
    gsap.to(cAprilTagSprite.material, { opacity: 1, duration: 0.4 });
  }
  if (cCheckpointRings[5]) gsap.to(cCheckpointRings[5].material, { opacity: 0.95, duration: 0.45 });

  await _delay(600);   // a slightly longer beat — this is the journey's end
  await _triggerGoalReveal();

  await _delay(400);

  await _animVal(1, 0, 0.65, v => (canvas.style.opacity = v));
  _parkCinematicCanvas(canvas);

  if (onPOVReady) onPOVReady();
}


// ─────────────────────────────────────────────────────────────────────────────
// Asset loaders
// ─────────────────────────────────────────────────────────────────────────────

function _loadScooter(done) {
  gltfLoader.load(`${import.meta.env.BASE_URL}models/Scooter_final.glb`,
    gltf => {
      cScooterGroup = new THREE.Group();
      const model = gltf.scene;
      const box   = new THREE.Box3().setFromObject(model);
      const size  = box.getSize(new THREE.Vector3());
      model.scale.setScalar(1.3 / Math.max(size.x, size.y, size.z));
      model.rotation.x = Math.PI;
      // Recompute the box AFTER both scale AND rotation. Rotation pivots around
      // the model's own local origin (not its bbox center), so centering with a
      // pre-rotation box leaves X/Z offset once the flip is applied — only Y got
      // silently corrected by the ground-lift step below, X/Z never did.
      const finalBox = new THREE.Box3().setFromObject(model);
      model.position.sub(finalBox.getCenter(new THREE.Vector3()));
      model.traverse(c => { if (c.isMesh) c.castShadow = true; });
      cScooterGroup.add(model);

      // Lift so bottom sits on y = 0
      const box2 = new THREE.Box3().setFromObject(cScooterGroup);
      model.position.y -= box2.min.y;
      model.position.y -= 0.3;   // confirmed correct via setScooterGroundOffset() testing (post centering-fix)
      cScooterGroup.userData.baseModelY = model.position.y;   // remembered so live-tuning is relative, not cumulative
      if (typeof window !== 'undefined') {
        // Live-tune from the browser console: window.setScooterGroundOffset(-0.1)
        // Positive = higher off the ground, negative = lower/into the ground.
        // No rebuild needed — call it, look, call it again.
        window.setScooterGroundOffset = (dy) => {
          model.position.y = cScooterGroup.userData.baseModelY + dy;
        };
      }

      cScene.add(cScooterGroup);
      _placeScooter(cScooterT);   // snap to wherever the animation has reached

      // Safety-shield ring + glow — child of the group so it tracks the scooter
      // for free. Hidden by default; _setShieldLevel() drives it during leg 3.
      _attachShieldVisual(cScooterGroup);
      _buildSensorRays();   // ultrasonic fans + camera frustum, for leg 6

      done();
    },
    null,
    () => {
      cScooterGroup = _fallbackScooter();
      cScene.add(cScooterGroup);
      _placeScooter(cScooterT);   // snap to wherever the animation has reached

      _attachShieldVisual(cScooterGroup);
      _buildSensorRays();   // ultrasonic fans + camera frustum, for leg 6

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

  gltfLoader.load(`${import.meta.env.BASE_URL}models/human.glb`,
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

// ── Pedestrian street-crossing animation (crowd-crossing beat, leg 1) ────────
// Walks cHumans[index] from its current position to (toX, toZ) in a straight
// line, facing the direction of travel, with a light walking bob. Fire-and-
// forget: callers don't await this, it plays concurrently with scooter travel.
// ── Reward-ticker popup (leg 4) ───────────────────────────────────────────────
// Small floating +/- number near the scooter's current position, drifting up
// and fading — a literal read of the reward signal it's being trained against.
function _spawnRewardPopup(text, positive) {
  if (!cScooterGroup) return;
  const SIZE = 128;
  const cv = document.createElement('canvas');
  cv.width = SIZE;
  cv.height = SIZE;
  const ctx = cv.getContext('2d');
  ctx.font = 'bold 52px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.strokeText(text, SIZE / 2, SIZE / 2);
  ctx.fillStyle = positive ? '#7d9d9c' : '#c2703d';
  ctx.fillText(text, SIZE / 2, SIZE / 2);

  const texture  = new THREE.CanvasTexture(cv);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 1 });
  const sprite   = new THREE.Sprite(material);

  sprite.position.copy(cScooterGroup.position);
  sprite.position.x += (Math.random() - 0.5) * 1.2;
  sprite.position.z += (Math.random() - 0.5) * 1.2;
  sprite.position.y = 1.3;
  sprite.scale.set(0.9, 0.9, 1);
  cScene.add(sprite);

  gsap.to(sprite.position, { y: sprite.position.y + 1.1, duration: 1.3, ease: 'power1.out' });
  gsap.to(sprite.material, {
    opacity: 0,
    duration: 1.3,
    ease: 'power1.in',
    onComplete: () => {
      cScene.remove(sprite);
      texture.dispose();
      material.dispose();
    },
  });
}

// Fires a short sequence of reward popups spaced `gapMs` apart, mostly
// positive with an occasional small penalty, for as long as `count` says.
async function _playRewardTicker(count, gapMs) {
  const values = ['+2', '+1', '+3', '−1', '+2', '+4', '+1', '−1', '+2'];
  for (let i = 0; i < count; i++) {
    const v = values[i % values.length];
    _spawnRewardPopup(v, !v.startsWith('−'));
    await _delay(gapMs);
  }
}


async function _crossPedestrian(index, toX, toZ, startDelayMs, durationSec = 1.9) {
  await _delay(startDelayMs);
  const h = cHumans[index];
  if (!h || !h.mesh) return;

  const mesh    = h.mesh;
  const groundY = mesh.position.y;
  const fromX   = mesh.position.x;
  const fromZ   = mesh.position.z;

  mesh.rotation.y = Math.atan2(toX - fromX, toZ - fromZ);

  gsap.to(mesh.position, {
    x: toX, z: toZ, duration: durationSec, ease: 'sine.inOut',
  });

  // Light walking bob, independent of the horizontal tween
  const steps = Math.round(durationSec / 0.22);
  gsap.to(mesh.position, {
    y: groundY + 0.045,
    duration: 0.22,
    yoyo: true,
    repeat: steps,
    ease: 'sine.inOut',
    onComplete: () => { mesh.position.y = groundY; },
  });
}

// ── Confused-wander motion (leg 1) ────────────────────────────────────────────
// Turns WHILE moving — a smooth arc, like transition 3's continuous
// curve-following — rather than stopping to pivot in place. Heading
// interpolates over the segment while position accumulates along whatever
// the CURRENT (changing) heading is each frame, so it genuinely curves.
// deltaAngle = 0 gives a plain straight line; distance < 0 reverses.
async function _wanderArc(distance, deltaAngle, durationSec) {
  return new Promise(res => {
    const startHeading = cScooterGroup.rotation.y;
    const obj = { p: 0 };
    let lastP = 0;
    gsap.to(obj, {
      p: 1,
      duration: durationSec,
      ease: 'sine.inOut',
      onUpdate: () => {
        const dp = obj.p - lastP;
        lastP = obj.p;
        const heading = startHeading + deltaAngle * obj.p;
        cScooterGroup.rotation.y = heading;
        const trueHeading = heading - SCOOTER_HEADING_OFFSET;
        const dir = new THREE.Vector3(Math.sin(trueHeading), 0, Math.cos(trueHeading));
        cScooterGroup.position.addScaledVector(dir, distance * dp);
        cScooterForward.copy(dir);
        _doFollowCamera();   // same lerped camera transition 3 uses — not the instant snap
      },
      onComplete: res,
    });
  });
}

// Forward, backward, turning-while-moving, repeating for about 10 seconds,
// then a multi-step "homing" approach that keeps re-aiming toward the
// checkpoint as it closes in — converges to an exact landing without ever
// needing a stationary pivot (verified numerically before writing this).
async function _playConfusedWander(wpIndex) {
  await _wanderArc(3.0, 0, 1.1);
  await _wanderArc(-1.2, 0, 0.8);
  await _wanderArc(1.0, 0.55, 0.9);     // turns ~32° while creeping forward
  await _wanderArc(3.0, 0, 1.1);
  await _wanderArc(-1.0, 0, 0.7);
  await _wanderArc(1.0, -0.75, 1.0);    // turns back the other way, ~43°
  await _wanderArc(3.5, 0, 1.2);
  await _wanderArc(0.8, 0.35, 0.7);
  await _wanderArc(-1.3, 0, 0.7);

  // Homing approach: recompute the aim toward the checkpoint fresh each step
  // and cover an even fraction of whatever distance remains. Each step's
  // turn angle naturally shrinks as it lines up, reading as steering smoothly
  // into place rather than a mechanical snap.
  const target = WAYPOINTS[wpIndex];
  const HOMING_STEPS = 4;
  for (let i = 0; i < HOMING_STEPS; i++) {
    const toTarget = new THREE.Vector3().subVectors(target, cScooterGroup.position);
    toTarget.y = 0;
    const aimHeading = Math.atan2(toTarget.x, toTarget.z);
    const remaining  = toTarget.length();
    const trueHeading = cScooterGroup.rotation.y - SCOOTER_HEADING_OFFSET;
    let delta = aimHeading - trueHeading;
    delta = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
    const stepDist = remaining / (HOMING_STEPS - i);
    await _wanderArc(stepDist, delta, 0.55);
  }

  cScooterT = _getArcLengthTForWaypoint(wpIndex);   // keep t in sync for the next leg

  // Leg 2 onward drives via _placeScooter(), which sets heading purely from
  // the master path curve's tangent — a different value than whatever this
  // wander happened to end up facing. Settle into that exact heading now,
  // smoothly, so the handoff has nothing to snap.
  const curveTangent = cPathCurve.getTangent(cScooterT).clone();
  curveTangent.y = 0;
  curveTangent.normalize();
  const curveHeading = Math.atan2(curveTangent.x, curveTangent.z);
  const currentTrueHeading = cScooterGroup.rotation.y - SCOOTER_HEADING_OFFSET;
  let finalDelta = curveHeading - currentTrueHeading;
  finalDelta = ((finalDelta + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (Math.abs(finalDelta) > 0.01) {
    await _wanderArc(0, finalDelta, 0.5);
  }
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
    if (cSimulationSprite && cSimulationSprite.material.opacity > 0.02)
      cSimulationSprite.position.y = WAYPOINTS[SIMULATION_WP_INDEX].y + 2.8 + bob;
    if (cSlideNum8Sprite && cSlideNum8Sprite.material.opacity > 0.02)
      cSlideNum8Sprite.position.y = WAYPOINTS[SIMULATION_WP_INDEX].y + 2.8 + bob;
    if (cGearboxSprite && cGearboxSprite.material.opacity > 0.02)
      cGearboxSprite.position.y = WAYPOINTS[GEARBOX_WP_INDEX].y + 2.8 + bob;
    if (cGearboxNumSprite && cGearboxNumSprite.material.opacity > 0.02)
      cGearboxNumSprite.position.y = WAYPOINTS[GEARBOX_WP_INDEX].y + 2.8 + bob;
    if (cAprilTagSprite && cAprilTagSprite.material.opacity > 0.02)
      cAprilTagSprite.position.y = WAYPOINTS[GOAL_WP_INDEX].y + 2.8 + bob;
    if (cGoalNumSprite && cGoalNumSprite.material.opacity > 0.02)
      cGoalNumSprite.position.y = WAYPOINTS[GOAL_WP_INDEX].y + 2.8 + bob;

    cRenderer.render(cScene, cCamera);

    // PIP scooter-camera view (leg 6) — second render pass into a small
    // top-left viewport, using scissor so it doesn't affect the main render.
    if (cPipCameraActive && cPipCamera) {
      const w = cinCanvas.clientWidth || cinCanvas.width;
      const h = cinCanvas.clientHeight || cinCanvas.height;
      const pipW = Math.round(w * 0.22);
      const pipH = Math.round(pipW * 9 / 16);
      const pipX = Math.round(w * 0.025);
      const pipY = Math.round(h - pipH - h * 0.025);   // measured from bottom in GL coords

      const mountOffset = new THREE.Vector3(0, 1.55, -0.15).applyQuaternion(cScooterGroup.quaternion);
      cPipCamera.position.setFromMatrixPosition(cScooterGroup.matrixWorld).add(mountOffset);
      const localFwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cScooterGroup.quaternion);
      const lookTarget = cPipCamera.position.clone().add(localFwd.multiplyScalar(6));
      cPipCamera.lookAt(lookTarget);

      cRenderer.setScissorTest(true);
      cRenderer.setScissor(pipX, pipY, pipW, pipH);
      cRenderer.setViewport(pipX, pipY, pipW, pipH);
      cRenderer.render(cScene, cPipCamera);
      cRenderer.setScissorTest(false);
      cRenderer.setViewport(0, 0, w, h);
    }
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
    cScooterGroup.rotation.y = Math.atan2(tan.x, tan.z) + SCOOTER_HEADING_OFFSET;
  }
  cScooterT = t;
}

let cShakeUntil = 0;   // performance.now() timestamp; camera jitters while now < this
let cShakeMag   = 0;

function _shakeCamera(magnitude = 0.16, durationMs = 380) {
  cShakeMag   = magnitude;
  cShakeUntil = performance.now() + durationMs;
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

  // Near-miss camera shake — decays linearly to zero over the shake window
  if (performance.now() < cShakeUntil) {
    const remaining = (cShakeUntil - performance.now());
    const falloff   = Math.min(1, remaining / 380);
    const m = cShakeMag * falloff;
    cCamera.position.x += (Math.random() - 0.5) * m;
    cCamera.position.y += (Math.random() - 0.5) * m * 0.6;
  }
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