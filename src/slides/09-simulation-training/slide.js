import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

let viewerState = null;
let _step = 0;

export const html = /* html */`
<div class="slide-canvas sim-slide" dir="rtl">
  <div class="soft-grid"></div>

  <div class="sim-header">
    <span class="sim-tag">۰۸ / بستر شبیه‌سازی</span>
    <h2>محیط شبیه‌سازی و مدل اسکوتر</h2>
    <p>نمای سه‌بعدی مدل اسکوتر برای آموزش و ارزیابی در بستر ROS/Gazebo</p>
  </div>

  <div id="scooter-viewer" class="scooter-viewer">
    <div class="viewer-loading">
      <div class="viewer-ring"></div>
      <span>در حال بارگذاری مدل سه‌بعدی...</span>
    </div>

    <div class="sim-overlay" id="sim-overlay">

      <div class="sim-pill sim-pill-ros">
        <span class="sim-pill-kicker">بستر نرم‌افزاری</span>
        <strong>ROS / Gazebo</strong>
      </div>

      <div class="sim-pill sim-pill-model">
        <span class="sim-pill-kicker">مدل پلتفرم</span>
        <strong>اسکوتر چهارچرخ محرک</strong>
      </div>

      <div class="sim-pill sim-pill-sensors">
        <span class="sim-pill-kicker">ادراک مجازی</span>
        <strong>دوربین، فراصوت، IMU، انکودر</strong>
      </div>

      <div class="sim-pill sim-pill-obstacles">
        <span class="sim-pill-kicker">سناریوی محیط</span>
        <strong>هدف و موانع انسانی متحرک</strong>
      </div>

      <div class="sim-ros-panel" id="sim-ros-panel">
        <div class="sim-ros-head">
          <span>ROS/Gazebo Abstraction</span>
          <strong>پیاده‌سازی نرم‌افزاری شبیه‌سازی</strong>
        </div>

        <div class="sim-ros-flow">

          <div class="sim-ros-node">
            <b>Gazebo World</b>
            <small>مدل اسکوتر، هدف و موانع</small>
            <div class="sim-ros-keywords">
              <em>مانع انسانی متحرک</em>
              <em>مدل نیروی اجتماعی</em>
              <em>هدف با رنگ مشخص</em>
              <em>صحنه آموزشی</em>
            </div>
          </div>

          <div class="sim-ros-arrow"></div>

          <div class="sim-ros-node">
            <b>Virtual Sensors</b>
            <small>داده‌های دوربین، فاصله و حرکت</small>
            <div class="sim-ros-keywords">
              <em>تصویر دوربین</em>
              <em>فاصله فراصوت</em>
              <em>IMU</em>
              <em>انکودر چرخ‌ها</em>
            </div>
          </div>

          <div class="sim-ros-arrow"></div>

          <div class="sim-ros-node">
            <b>Observation Builder</b>
            <small>ساخت بردار مشاهده عامل</small>
            <div class="sim-ros-keywords">
              <em>فاصله هدف</em>
              <em>زاویه هدف</em>
              <em>نزدیک‌ترین مانع</em>
              <em>ویژگی‌های زمانی</em>
            </div>
          </div>

          <div class="sim-ros-arrow"></div>

          <div class="sim-ros-node strong">
            <b>Policy + Shield</b>
            <small>تصمیم‌گیری و کنترل ایمنی</small>
            <div class="sim-ros-keywords">
              <em>LSTM-SAC</em>
              <em>فرمان پیوسته</em>
              <em>بررسی ریسک</em>
              <em>اصلاح فرمان</em>
            </div>
          </div>

          <div class="sim-ros-arrow"></div>

          <div class="sim-ros-node">
            <b>Command Publisher</b>
            <small>ارسال فرمان سرعت خطی و زاویه‌ای</small>
            <div class="sim-ros-keywords">
              <em>سرعت خطی</em>
              <em>سرعت زاویه‌ای</em>
              <em>محدودسازی فرمان</em>
              <em>کنترل پایین‌سطح</em>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>

  <div class="viewer-hint">
    کلیک برای نمایش بخش‌ها | چرخش: کلیک چپ | بزرگ‌نمایی: اسکرول | جابه‌جایی: کلیک راست
  </div>
</div>

<style>
.sim-slide {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 48%, rgba(125,157,156,0.16), transparent 32%),
    radial-gradient(circle at 18% 84%, rgba(201,162,126,0.13), transparent 30%),
    linear-gradient(145deg, #faf6f0 0%, #f2e8de 56%, #ede0d2 100%);
  font-family: Vazirmatn, Tahoma, Arial, sans-serif;
}

.soft-grid {
  position: absolute;
  inset: 0;
  opacity: 0.48;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(232,221,210,0.65) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(232,221,210,0.65) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(circle at 50% 45%, black 0%, transparent 72%);
}

.sim-header {
  position: absolute;
  top: 38px;
  right: 62px;
  z-index: 20;
  text-align: right;
  opacity: 0;
}

.sim-tag {
  display: inline-block;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.82);
  background: rgba(250,246,240,0.72);
  color: rgba(107,98,91,0.70);
  font-size: 12px;
  font-weight: 850;
}

.sim-header h2 {
  margin: 16px 0 0;
  color: #463F3A;
  font-size: 44px;
  font-weight: 950;
  line-height: 1.14;
}

.sim-header p {
  margin: 10px 0 0;
  color: #6B625B;
  font-size: 18px;
  font-weight: 620;
}

.scooter-viewer {
  position: absolute;
  left: 80px;
  right: 80px;
  top: 150px;
  bottom: 82px;
  border-radius: 34px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.72), rgba(241,232,222,0.58));
  overflow: hidden;
  box-shadow:
    0 26px 70px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.38);
  opacity: 0;
  transform: translateY(24px);
}

.scooter-viewer canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.viewer-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #6B625B;
  font-size: 14px;
  font-weight: 700;
  z-index: 14;
  background: rgba(250,246,240,0.72);
}

.viewer-ring {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid rgba(216,202,189,0.95);
  border-top-color: #7D9D9C;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Overlay */
.sim-overlay {
  position: absolute;
  inset: 0;
  z-index: 8;
  pointer-events: none;
  opacity: 1;
}

/* Simulation labels on the left side */
.sim-pill {
  position: absolute;
  min-width: 210px;
  border-radius: 22px;
  border: 1px solid rgba(216,202,189,0.86);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.82), rgba(241,232,222,0.68));
  box-shadow:
    0 18px 44px rgba(70,63,58,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.36);
  padding: 14px 18px;
  text-align: right;
  opacity: 0;
  transform: translateY(14px);
}

.sim-pill::before {
  content: "";
  position: absolute;
  top: 18px;
  right: 18px;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #7D9D9C;
  box-shadow: 0 0 0 7px rgba(125,157,156,0.12);
}

.sim-pill-obstacles::before {
  background: #C9A27E;
  box-shadow: 0 0 0 7px rgba(201,162,126,0.13);
}

.sim-pill-kicker {
  display: block;
  margin-right: 20px;
  color: #B7A99A;
  font-size: 11.5px;
  font-weight: 900;
  margin-bottom: 5px;
}

.sim-pill strong {
  display: block;
  margin-right: 20px;
  color: #463F3A;
  font-size: 15px;
  font-weight: 950;
  line-height: 1.35;
}

.sim-pill-ros {
  top: 30px;
  left: 30px;
  right: auto;
  width: 260px;
}

.sim-pill-model {
  top: 112px;
  left: 30px;
  right: auto;
  width: 260px;
}

.sim-pill-sensors {
  top: 194px;
  left: 30px;
  right: auto;
  bottom: auto;
  width: 260px;
}

.sim-pill-obstacles {
  top: 276px;
  left: 30px;
  right: auto;
  bottom: auto;
  width: 260px;
}

/* Compact ROS/Gazebo abstraction panel */
.sim-ros-panel {
  position: absolute;
  top: 108px;
  right: 30px;
  width: 286px;
  border-radius: 26px;
  border: 1px solid rgba(216,202,189,0.88);
  background:
    linear-gradient(145deg, rgba(250,246,240,0.88), rgba(241,232,222,0.72));
  box-shadow:
    0 22px 54px rgba(70,63,58,0.11),
    inset 0 0 0 1px rgba(255,255,255,0.36);
  padding: 16px;
  opacity: 0;
  transform: translateX(18px);
  pointer-events: auto;
}

.sim-ros-head {
  text-align: right;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(216,202,189,0.72);
  margin-bottom: 12px;
}

.sim-ros-head span {
  display: block;
  color: #7D9D9C;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.04em;
  direction: ltr;
}

.sim-ros-head strong {
  display: block;
  margin-top: 5px;
  color: #463F3A;
  font-size: 13px;
  font-weight: 950;
}

.sim-ros-flow {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 7px;
}

.sim-ros-node {
  position: relative;
  border-radius: 17px;
  border: 1px solid rgba(216,202,189,0.70);
  background: rgba(250,246,240,0.68);
  padding: 9px 12px;
  text-align: right;
  overflow: hidden;
  transition:
    transform 0.28s ease,
    background 0.28s ease,
    border-color 0.28s ease,
    box-shadow 0.28s ease,
    padding 0.28s ease;
  transform-origin: center right;
}

.sim-ros-node:hover {
  transform: scale(1.055);
  background: rgba(250,246,240,0.96);
  border-color: rgba(125,157,156,0.42);
  box-shadow: 0 16px 38px rgba(70,63,58,0.13);
  padding: 11px 13px 12px;
  z-index: 5;
}

.sim-ros-node b {
  display: block;
  color: #463F3A;
  font-size: 12.5px;
  font-weight: 950;
  direction: ltr;
  text-align: left;
}

.sim-ros-node small {
  display: block;
  margin-top: 4px;
  color: #6B625B;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.45;
}

.sim-ros-node.strong {
  border-color: rgba(201,162,126,0.52);
  background: rgba(201,162,126,0.11);
}

.sim-ros-node.strong:hover {
  background: rgba(250,246,240,0.96);
  border-color: rgba(201,162,126,0.62);
}

.sim-ros-node.strong b {
  color: #C9A27E;
}

.sim-ros-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 0;
  max-height: 0;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    max-height 0.30s ease,
    opacity 0.24s ease,
    margin-top 0.24s ease,
    transform 0.24s ease;
}

.sim-ros-node:hover .sim-ros-keywords {
  margin-top: 9px;
  max-height: 90px;
  opacity: 1;
  transform: translateY(0);
}

.sim-ros-keywords em {
  font-style: normal;
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid rgba(216,202,189,0.72);
  background: rgba(125,157,156,0.09);
  color: #6B625B;
  font-size: 10px;
  font-weight: 850;
  line-height: 1.2;
}

.sim-ros-node.strong .sim-ros-keywords em {
  background: rgba(201,162,126,0.11);
}

.sim-ros-arrow {
  width: 2px;
  height: 12px;
  margin: -2px auto;
  background: linear-gradient(180deg, #7D9D9C, #C9A27E);
  border-radius: 999px;
  position: relative;
}

.sim-ros-arrow::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -2px;
  width: 7px;
  height: 7px;
  border-right: 2px solid #C9A27E;
  border-bottom: 2px solid #C9A27E;
  transform: translateX(-50%) rotate(45deg);
}

.viewer-hint {
  position: absolute;
  left: 50%;
  bottom: 38px;
  transform: translateX(-50%);
  color: rgba(107,98,91,0.76);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
}
</style>
`;

export function animate(slide) {
  const gsap = window.gsap;

  _step = 0;

  gsap?.fromTo(
    slide.querySelector('.sim-header'),
    { opacity: 0, y: -18 },
    { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
  );

  gsap?.fromTo(
    slide.querySelector('.scooter-viewer'),
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.62, delay: 0.25, ease: 'power3.out' }
  );

  gsap?.fromTo(
    slide.querySelector('.viewer-hint'),
    { opacity: 0, y: 8, xPercent: -50 },
    { opacity: 1, y: 0, xPercent: -50, duration: 0.45, delay: 0.7, ease: 'power3.out' }
  );

  gsap?.set(slide.querySelector('#sim-overlay'), { opacity: 1 });

  gsap?.set(slide.querySelectorAll('.sim-pill'), {
    opacity: 0,
    y: 14
  });

  gsap?.set(slide.querySelector('#sim-ros-panel'), {
    opacity: 0,
    x: 18
  });

  initScooterViewer(slide);
}

export function onClick(slide) {
  const gsap = window.gsap;
  if (!gsap || !slide) return false;

  _step++;

  if (_step === 1) {
    gsap.to(slide.querySelectorAll('.sim-pill'), {
      opacity: 1,
      y: 0,
      duration: 0.46,
      stagger: 0.08,
      ease: 'power3.out'
    });

    return true;
  }

  if (_step === 2) {
    gsap.to(slide.querySelector('#sim-ros-panel'), {
      opacity: 1,
      x: 0,
      duration: 0.50,
      ease: 'power3.out'
    });

    gsap.to(slide.querySelector('.viewer-hint'), {
      opacity: 0,
      duration: 0.25
    });

    return true;
  }

  return false;
}

function initScooterViewer(slide) {
  const container = slide.querySelector('#scooter-viewer');
  if (!container) return;

  cleanupViewer();

  const loading = container.querySelector('.viewer-loading');

  if (loading) {
    loading.style.display = 'flex';
    loading.innerHTML = `
      <div class="viewer-ring"></div>
      <span>در حال بارگذاری مدل سه‌بعدی...</span>
    `;
  }

  const MODEL_URL = '/models/Scooter-final-draco.glb';
  const MODEL_ROTATION = { x: -Math.PI, y: -Math.PI, z: 0 };

  const scene = new THREE.Scene();
  const rect = container.getBoundingClientRect();

  const camera = new THREE.PerspectiveCamera(
    35,
    rect.width / rect.height,
    0.01,
    1000
  );

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(rect.width, rect.height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);

  Object.assign(controls, {
    enableDamping: true,
    dampingFactor: 0.08,
    rotateSpeed: 0.6,
    zoomSpeed: 0.8,
    panSpeed: 0.5,
    autoRotate: true,
    autoRotateSpeed: 0.75
  });

  controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: THREE.MOUSE.PAN
  };

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cabd, 2.8));

  const key = new THREE.DirectionalLight(0xffffff, 3.2);
  key.position.set(4, 5, 6);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xc9a27e, 1.2);
  fill.position.set(-4, 2, 3);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0x7d9d9c, 1.6);
  rim.position.set(-2, 4, -5);
  scene.add(rim);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(1, 96),
    new THREE.MeshBasicMaterial({
      color: 0x463f3a,
      transparent: true,
      opacity: 0.055,
      depthWrite: false
    })
  );

  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  gltfLoader.load(
    MODEL_URL,
    (gltf) => {
      const model = gltf.scene;

      model.rotation.set(
        MODEL_ROTATION.x,
        MODEL_ROTATION.y,
        MODEL_ROTATION.z
      );

      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;

      model.position.sub(center);
      scene.add(model);

      const fitDist =
        (maxDim / (2 * Math.tan((camera.fov * Math.PI / 180) / 2))) * 1.55;

      camera.position.set(
        fitDist * 0.7,
        fitDist * 0.55,
        fitDist * 0.9
      );

      camera.near = maxDim / 100;
      camera.far = maxDim * 100;
      camera.updateProjectionMatrix();

      controls.target.set(0, size.y * 0.05, 0);
      controls.minDistance = maxDim * 0.3;
      controls.maxDistance = maxDim * 4;
      controls.update();

      ground.position.y = box.min.y - center.y - 0.001;
      ground.scale.setScalar(maxDim * 1.25);

      if (loading) loading.style.display = 'none';
    },
    undefined,
    (err) => {
      console.error('GLB load error:', err);

      if (loading) {
        loading.innerHTML = '<span>خطا در بارگذاری مدل. مسیر فایل را بررسی کن.</span>';
      }
    }
  );

  function resize() {
    const r = container.getBoundingClientRect();
    if (!r.width || !r.height) return;

    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    renderer.setSize(r.width, r.height);
  }

  window.addEventListener('resize', resize);

  viewerState = {
    raf: null,
    renderer,
    controls,
    resize,
    scene
  };

  function loop() {
    viewerState.raf = requestAnimationFrame(loop);
    controls.update();
    renderer.render(scene, camera);
  }

  loop();
}

function cleanupViewer() {
  if (!viewerState) return;

  if (viewerState.raf) {
    cancelAnimationFrame(viewerState.raf);
  }

  if (viewerState.resize) {
    window.removeEventListener('resize', viewerState.resize);
  }

  if (viewerState.controls) {
    viewerState.controls.dispose();
  }

  if (viewerState.scene) {
    viewerState.scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();

      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose && m.dispose());
        } else if (obj.material.dispose) {
          obj.material.dispose();
        }
      }
    });
  }

  if (viewerState.renderer) {
    viewerState.renderer.dispose();

    const canvas = viewerState.renderer.domElement;
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
  }

  viewerState = null;
}