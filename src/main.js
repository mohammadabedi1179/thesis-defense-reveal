import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import gsap from 'gsap';

import './shared.css';
import { preloadCinematicScene, playCinematic, playCinematic2, playCinematic3, playCinematic4, playCinematic5, playCinematic6, playCinematic7, exitCinematic, hideMontageOverlays } from './scooter-scene.js';

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE REGISTRY — explicit imports, zero magic
// Each slide.js exports:  html · animate(slide) · onClick?(slide)→bool
// ─────────────────────────────────────────────────────────────────────────────
import * as Slide01 from './slides/01-title/slide.js';
import * as Slide02 from './slides/02-agenda/slide.js';
import * as Slide03 from './slides/03-introduction/slide.js';
import * as Slide04 from './slides/04-research-gap/slide.js';
import * as Slide05 from './slides/05-method-selection-lstm-sac/slide.js';
import * as Slide06 from './slides/06-objectives/slide.js';
import * as Slide07 from './slides/07-rl-background/slide.js';
import * as Slide08 from './slides/08-architecture/slide.js';
import * as Slide09 from './slides/09-simulation-training/slide.js';
import * as Slide10 from './slides/10-observation/slide.js';
import * as Slide11 from './slides/11-LSTM-SAC/slide.js';
import * as Slide12 from './slides/12-safety-shield/slide.js';
import * as Slide13 from './slides/13-training-procedure/slide.js';
import * as Slide14 from './slides/14-training-results/slide.js';
import * as Slide15 from './slides/15-evaluation-comparison/slide.js';
import * as Slide16 from './slides/16-practical-system-architecture/slide.js';
import * as Slide17 from './slides/17-real-observation-pipeline/slide.js';
import * as Slide18 from './slides/18-real-policy-command-execution/slide.js';
import * as Slide19 from './slides/19-real-subsystem-validation/slide.js';
import * as Slide20 from './slides/20-real-results-validation/slide.js';
import * as Slide21 from './slides/21-limitations-lessons-learned/slide.js';
import * as Slide22 from './slides/22-achievements-objectives-future-work/slide.js';
import * as Slide23 from './slides/23-thank-you/slide.js';
import * as Slide24 from './slides/24-questions/slide.js';


import Config01 from './slides/01-title/config.json';
import Config02 from './slides/02-agenda/config.json';
import Config03 from './slides/03-introduction/config.json';
import Config04 from './slides/04-research-gap/config.json';
import Config05 from './slides/05-method-selection-lstm-sac/config.json';
import Config06 from './slides/06-objectives/config.json';
import Config07 from './slides/07-rl-background/config.json';
import Config08 from './slides/08-architecture/config.json';
import Config09 from './slides/09-simulation-training/config.json';
import Config10 from './slides/10-observation/config.json';
import Config11 from './slides/11-LSTM-SAC/config.json';
import Config12 from './slides/12-safety-shield/config.json';
import Config13 from './slides/13-training-procedure/config.json';
import Config14 from './slides/14-training-results/config.json';
import Config15 from './slides/15-evaluation-comparison/config.json';
import Config16 from './slides/16-practical-system-architecture/config.json';
import Config17 from './slides/17-real-observation-pipeline/config.json';
import Config18 from './slides/18-real-policy-command-execution/config.json';
import Config19 from './slides/19-real-subsystem-validation/config.json';
import Config20 from './slides/20-real-results-validation/config.json';
import Config21 from './slides/21-limitations-lessons-learned/config.json';
import Config22 from './slides/22-achievements-objectives-future-work/config.json';
import Config23 from './slides/23-thank-you/config.json';
import Config24 from './slides/24-questions/config.json';


const SLIDES = [
  { config: Config01, ...Slide01 },
  { config: Config02, ...Slide02 },
  { config: Config03, ...Slide03 },
  { config: Config04, ...Slide04 },
  { config: Config05, ...Slide05 },
  { config: Config06, ...Slide06 },
  { config: Config07, ...Slide07 },
  { config: Config08, ...Slide08 },
  { config: Config09, ...Slide09 },
  { config: Config10, ...Slide10 },
  { config: Config11, ...Slide11 },
  { config: Config12, ...Slide12 },
  { config: Config13, ...Slide13 },
  { config: Config14, ...Slide14 },
  { config: Config15, ...Slide15 },
  { config: Config16, ...Slide16 },
  { config: Config17, ...Slide17 },
  { config: Config18, ...Slide18 },
  { config: Config19, ...Slide19 },
  { config: Config20, ...Slide20 },
  { config: Config21, ...Slide21 },
  { config: Config22, ...Slide22 },
  { config: Config23, ...Slide23 },
  { config: Config24, ...Slide24 },


];

// state → full slide module
const moduleMap = Object.fromEntries(SLIDES.map(s => [s.config.state, s]));

// Inject <section> elements
const container = document.getElementById('slides-container');
SLIDES.forEach(({ config, html }) => {
  const section = document.createElement('section');
  section.dataset.state      = config.state;
  section.dataset.transition = config.transition ?? 'none';
  section.classList.add(config.state);
  section.innerHTML = html ?? '';
  container.appendChild(section);
});

// ─────────────────────────────────────────────────────────────────────────────
// Reveal.js
// ─────────────────────────────────────────────────────────────────────────────
const deck = new Reveal({
  hash: false,
  controls: false,
  progress: false,
  center: false,
  keyboard: false,
  touch: false,
  transition: 'none',
  backgroundTransition: 'none',
  width: 1600,
  height: 900,
  margin: 0,
  pause: false,
});

window.deck = deck;
window.gsap = gsap;

// ─────────────────────────────────────────────────────────────────────────────
// State machine
// ─────────────────────────────────────────────────────────────────────────────
const STATES = {
  SLIDE: 'SLIDE',
  PLAYING: 'PLAYING',
  POV: 'POV',
  EXITING: 'EXITING',
};

let appState = STATES.SLIDE;
let blocked  = false;

// How long to sit in POV mode after the checkpoint number reveal before
// automatically continuing to the next slide (presenter can still click/Space
// to skip ahead sooner — see handleAdvance()).
const POV_AUTO_ADVANCE_MS = 0;
let povAutoAdvanceTimer = null;

// Preload the cinematic scene while slide 1 is visible.
// This is the important part.
let cinematicPreloadPromise = null;

function startCinematicPreload() {
  if (!cinematicPreloadPromise) {
    cinematicPreloadPromise = preloadCinematicScene().catch(err => {
      console.error('Cinematic preload failed:', err);
      cinematicPreloadPromise = null;
      return false;
    });
  }

  return cinematicPreloadPromise;
}

async function runCinematicTransition() {
  if (blocked) return;

  blocked = true;
  appState = STATES.PLAYING;

  // Important: do not fade the slide before preload finishes.
  // Otherwise you get blank/slow first cinematic.
  await startCinematicPreload();

  const s1 = deck.getCurrentSlide();

  await new Promise(res =>
    gsap.to(s1, {
      scale: 1.06,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.in',
      onComplete: res,
    })
  );

  await playCinematic({
    onPOVReady: () => {
      deck.next();

      appState = STATES.POV;
      blocked = false;

      document.documentElement.classList.add('pov-mode');

      const hud = document.getElementById('pov-hud');
      if (hud) {
        gsap.to(hud, {
          opacity: 1,
          duration: 0.55,
          delay: 0.2,
        });
      }

      const hint = document.querySelector('.pov-nav-hint');
      if (hint) {
        gsap.fromTo(
          hint,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, delay: 0.6 }
        );
      }

      const s2 = deck.getCurrentSlide();
      moduleMap[s2?.dataset?.state]?.animate?.(s2);

      // Auto-advance to the slide after a short beat — presenter can still
      // click/press space to skip ahead sooner via the normal handleAdvance path.
      povAutoAdvanceTimer = setTimeout(() => {
        if (appState === STATES.POV) exitPOVMode();
      }, POV_AUTO_ADVANCE_MS);
    },
  });
}

function goToHtmlSlide(index) {
  blocked = true;
  appState = STATES.PLAYING;

  document.documentElement.classList.remove('pov-mode');
  hideMontageOverlays();

  const canvas = document.getElementById('cinematic-canvas');
  if (canvas) {
    gsap.killTweensOf(canvas);
    gsap.set(canvas, {
      opacity: 0,
      visibility: 'visible',
      pointerEvents: 'none',
      zIndex: 0,
      display: 'block',
    });
  }

  const hud = document.getElementById('pov-hud');
  if (hud) {
    gsap.killTweensOf(hud);
    gsap.set(hud, {
      opacity: 0,
      visibility: 'hidden',
      pointerEvents: 'none',
    });
  }

  deck.slide(index, 0, 0);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      deck.layout();
      deck.sync();

      const slide = deck.getCurrentSlide();

      if (!slide) {
        console.error('No current slide after deck.slide()', index);
        blocked = false;
        appState = STATES.SLIDE;
        return;
      }

      gsap.killTweensOf(slide);
      gsap.killTweensOf(slide.querySelectorAll('*'));

      gsap.set(slide, {
        opacity: 1,
        visibility: 'visible',
        display: 'block',
        scale: 1,
        x: 0,
        y: 0,
        zIndex: 10,
        clearProps: 'transform',
      });

      const slideCanvas = slide.querySelector('.slide-canvas');
      if (slideCanvas) {
        gsap.set(slideCanvas, {
          opacity: 1,
          visibility: 'visible',
          display: 'block',
          width: '100%',
          height: '100%',
          minHeight: '900px',
        });
      }

      runSlide(slide);

      appState = STATES.SLIDE;
      blocked = false;
    });
  });
}

// Slide 3 → 4 cinematic
async function runCinematicTransition2() {
  if (blocked) return;

  blocked = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s3 = deck.getCurrentSlide();

  await new Promise(res =>
    gsap.to(s3, {
      scale: 1.06,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.in',
      onComplete: res,
    })
  );

  await playCinematic2({
    onPOVReady: () => {
      goToHtmlSlide(3);
    },
  });
}

async function runCinematicTransition3() {
  if (blocked) return;

  blocked  = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s5 = deck.getCurrentSlide();
  await new Promise(res =>
    gsap.to(s5, {
      scale: 1.06, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: res,
    })
  );

  await playCinematic3({
    onPOVReady: () => {
      deck.next();

      gsap.set(s5, { opacity: 1, scale: 1, clearProps: 'transform' });

      const s6 = deck.getCurrentSlide();
      if (s6) {
        gsap.set(s6, { opacity: 1, scale: 1, visibility: 'visible' });
        moduleMap[s6?.dataset?.state]?.animate?.(s6);
      }

      appState = STATES.SLIDE;
      blocked  = false;
    },
  });
}

async function runCinematicTransition4() {
  if (blocked) return;

  blocked  = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s7 = deck.getCurrentSlide();
  await new Promise(res =>
    gsap.to(s7, {
      scale: 1.06, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: res,
    })
  );

  await playCinematic4({
    onPOVReady: () => {
      deck.next();

      gsap.set(s7, { opacity: 1, scale: 1, clearProps: 'transform' });

      const s8 = deck.getCurrentSlide();
      if (s8) {
        gsap.set(s8, { opacity: 1, scale: 1, visibility: 'visible' });
        moduleMap[s8?.dataset?.state]?.animate?.(s8);
      }

      appState = STATES.SLIDE;
      blocked  = false;
    },
  });
}

async function runCinematicTransition5() {
  if (blocked) return;

  blocked  = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s11 = deck.getCurrentSlide();
  await new Promise(res =>
    gsap.to(s11, {
      scale: 1.06, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: res,
    })
  );

  await playCinematic5({
    onPOVReady: () => {
      deck.next();

      gsap.set(s11, { opacity: 1, scale: 1, clearProps: 'transform' });

      const s12 = deck.getCurrentSlide();
      if (s12) {
        gsap.set(s12, { opacity: 1, scale: 1, visibility: 'visible' });
        moduleMap[s12?.dataset?.state]?.animate?.(s12);
      }

      appState = STATES.SLIDE;
      blocked  = false;
    },
  });
}

async function runCinematicTransition6() {
  if (blocked) return;

  blocked  = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s14 = deck.getCurrentSlide();
  await new Promise(res =>
    gsap.to(s14, {
      scale: 1.06, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: res,
    })
  );

  await playCinematic6({
    onPOVReady: () => {
      deck.next();

      gsap.set(s14, { opacity: 1, scale: 1, clearProps: 'transform' });

      const s15 = deck.getCurrentSlide();
      if (s15) {
        gsap.set(s15, { opacity: 1, scale: 1, visibility: 'visible' });
        moduleMap[s15?.dataset?.state]?.animate?.(s15);
      }

      appState = STATES.SLIDE;
      blocked  = false;
    },
  });
}

async function runCinematicTransition7() {
  if (blocked) return;

  blocked  = true;
  appState = STATES.PLAYING;

  await startCinematicPreload();

  const s19 = deck.getCurrentSlide();
  await new Promise(res =>
    gsap.to(s19, {
      scale: 1.06, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: res,
    })
  );

  await playCinematic7({
    onPOVReady: () => {
      deck.next();

      gsap.set(s19, { opacity: 1, scale: 1, clearProps: 'transform' });

      const s20 = deck.getCurrentSlide();
      if (s20) {
        gsap.set(s20, { opacity: 1, scale: 1, visibility: 'visible' });
        moduleMap[s20?.dataset?.state]?.animate?.(s20);
      }

      appState = STATES.SLIDE;
      blocked  = false;
    },
  });
}

async function exitPOVMode() {
  if (blocked) return;

  clearTimeout(povAutoAdvanceTimer);

  blocked = true;
  appState = STATES.EXITING;

  const s2 = deck.getCurrentSlide();

  // Reset slide elements to opacity:0 and start their entrance animation NOW,
  // before the 3D canvas begins fading. The camera pull-back (1.2s) + pause (0.25s)
  // give the animation time to play so that as the canvas fades out the slide
  // is already animating in cleanly — no flash of fully-visible elements.
  moduleMap[s2?.dataset?.state]?.animate?.(s2);

  const hud = document.getElementById('pov-hud');
  if (hud) {
    gsap.to(hud, {
      opacity: 0,
      duration: 0.4,
    });
  }

  gsap.to(s2, {
    opacity: 1,
    scale: 1,
    duration: 0.5,
    clearProps: 'transform',
  });

  await exitCinematic({
    onComplete: () => {
      document.documentElement.classList.remove('pov-mode');

      gsap.set(s2, { opacity: 1 });

      appState = STATES.SLIDE;
      blocked = false;
    },
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Input
// ─────────────────────────────────────────────────────────────────────────────
async function handleAdvance() {
  if (blocked) return;

  const h = deck.getIndices().h;

  if (appState === STATES.SLIDE) {
    const curSlide = deck.getCurrentSlide();
    const mod = moduleMap[curSlide?.dataset?.state];

    if (typeof mod?.onClick === 'function') {
      const handled = mod.onClick(curSlide);

      if (handled) {
        return;
      }
    }

    // IMPORTANT:
    // Do not enter slide 2 until the cinematic is fully preloaded.
    // The user stays on slide 1 while preload finishes.
    if (h === 0) {
      goToHtmlSlide(1);
      return;
    }

    if (h === 1) {
      runCinematicTransition();

    } else if (h === 2) {
      runCinematicTransition2();

    } else if (h === 3) {
      goToHtmlSlide(4);

    } else if (h===4){
    goToHtmlSlide(5);
    
    } else if (h === 5) {
      // Slide 5 → cinematic → Slide 6 (RL background)
      runCinematicTransition3();

    } else if (h === 7) {
      // Slide 7 → cinematic → Slide 8 (simulation & training)
      runCinematicTransition4();

    } else if (h === 11) {
      // Slide 11 (safety-shield) → cinematic → Slide 12 (training procedure)
      runCinematicTransition5();

    } else if (h === 14) {
      // Slide 14 (evaluation comparison) → cinematic → Slide 15 (practical implementation)
      runCinematicTransition6();

    } else if (h === 19) {
      // Slide 19 (real results validation) → cinematic → Slide 20 (limitations/lessons)
      runCinematicTransition7();

    } else {
      deck.next();
    }

  } else if (appState === STATES.POV) {
    exitPOVMode();
  }
}

const NEXT_KEYS = new Set([
  'Space',
  'ArrowRight',
  'PageDown',
  'Enter',
  'N',
]);

const PREV_KEYS = new Set([
  'ArrowLeft',
  'PageUp',
  'Backspace',
  'P',
]);

function handleBack() {
  if (blocked) return;

  if (appState !== STATES.SLIDE) return;

  const currentSlide = deck.getCurrentSlide();

  gsap.set(currentSlide, {
    opacity: 1,
    scale: 1,
  });

  deck.prev();

  const newSlide = deck.getCurrentSlide();

  if (newSlide) {
    gsap.set(newSlide, {
      opacity: 1,
      scale: 1,
    });

    runSlide(newSlide);
  }
}

window.addEventListener('keydown', e => {
  if (NEXT_KEYS.has(e.code)) {
    e.preventDefault();
    handleAdvance();
    return;
  }

  if (PREV_KEYS.has(e.code)) {
    e.preventDefault();
    handleBack();
    return;
  }
});

document.addEventListener('click', e => {
  if (e.target.id === 'cinematic-canvas' && appState === STATES.PLAYING) return;
  handleAdvance();
});

// ─────────────────────────────────────────────────────────────────────────────
// Slide navigator tile
// ─────────────────────────────────────────────────────────────────────────────
const navToggle   = document.getElementById('slide-nav-toggle');
const navBackdrop = document.getElementById('slide-nav-backdrop');
const navPanel    = document.getElementById('slide-nav-panel');
const navList     = document.getElementById('slide-nav-list');

// A couple of slides don't set a "title" in their config.json — fall back to
// something readable rather than leaving the row blank.
const FALLBACK_TITLES = {
  'rl-background': 'مبانی یادگیری تقویتی',
  'sac-lstm-why':   'چرا LSTM-SAC؟',
};

SLIDES.forEach((s, i) => {
  const li = document.createElement('li');
  li.className = 'slide-nav-item';
  li.dataset.index = String(i);

  const order = document.createElement('span');
  order.className = 'slide-nav-order';
  order.textContent = String(i + 1);

  const title = document.createElement('span');
  title.className = 'slide-nav-title';
  title.textContent = s.config.title || FALLBACK_TITLES[s.config.state] || s.config.state;

  li.append(order, title);

  li.addEventListener('click', (e) => {
    e.stopPropagation();
    if (blocked) return;   // mid-transition — ignore rather than fight the state machine
    closeNavPanel();
    goToHtmlSlide(i);
  });

  navList.appendChild(li);
});

function updateNavHighlight() {
  const currentIndex = deck.getIndices().h;
  navList.querySelectorAll('.slide-nav-item').forEach(li => {
    li.classList.toggle('is-current', Number(li.dataset.index) === currentIndex);
  });
}

function openNavPanel() {
  updateNavHighlight();
  navToggle.classList.add('is-open');
  navBackdrop.classList.add('is-open');
  navPanel.classList.add('is-open');
}

function closeNavPanel() {
  navToggle.classList.remove('is-open');
  navBackdrop.classList.remove('is-open');
  navPanel.classList.remove('is-open');
}

navToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  if (navPanel.classList.contains('is-open')) {
    closeNavPanel();
  } else {
    openNavPanel();
  }
});

navBackdrop.addEventListener('click', (e) => {
  e.stopPropagation();
  closeNavPanel();
});

navPanel.addEventListener('click', (e) => e.stopPropagation());

window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') closeNavPanel();
});

deck.on('slidechanged', updateNavHighlight);

// ─────────────────────────────────────────────────────────────────────────────
// Reveal lifecycle
// ─────────────────────────────────────────────────────────────────────────────
function runSlide(slide) {
  moduleMap[slide?.dataset?.state]?.animate?.(slide);
}

deck.on('ready', e => {
  startCinematicPreload();
  runSlide(e.currentSlide);
});

deck.on('slidechanged', e => {
  if (appState === STATES.SLIDE) {
    runSlide(e.currentSlide);
  }
});

deck.initialize();