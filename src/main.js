import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import gsap from 'gsap';

import './shared.css';
import { preloadCinematicScene, playCinematic, playCinematic2, playCinematic3, exitCinematic } from './scooter-scene.js';

// ─────────────────────────────────────────────────────────────────────────────
// SLIDE REGISTRY — explicit imports, zero magic
// Each slide.js exports:  html · animate(slide) · onClick?(slide)→bool
// ─────────────────────────────────────────────────────────────────────────────
import * as Slide01 from './slides/01-title/slide.js';
import * as Slide02 from './slides/02-agenda/slide.js';
import * as Slide03 from './slides/03-introduction/slide.js';
import * as Slide04 from './slides/04-research-gap/slide.js';
import * as Slide05 from './slides/05-objectives/slide.js';
import * as Slide06 from './slides/06-rl-background/slide.js';
import * as Slide07 from './slides/07-sac-lstm-why/slide.js';

import Config01 from './slides/01-title/config.json';
import Config02 from './slides/02-agenda/config.json';
import Config03 from './slides/03-introduction/config.json';
import Config04 from './slides/04-research-gap/config.json';
import Config05 from './slides/05-objectives/config.json';
import Config06 from './slides/06-rl-background/config.json';
import Config07 from './slides/07-sac-lstm-why/config.json';

const SLIDES = [
  { config: Config01, ...Slide01 },
  { config: Config02, ...Slide02 },
  { config: Config03, ...Slide03 },
  { config: Config04, ...Slide04 },
  { config: Config05, ...Slide05 },
  { config: Config06, ...Slide06 },
  { config: Config07, ...Slide07 },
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
    },
  });
}

function goToHtmlSlide(index) {
  blocked = true;
  appState = STATES.PLAYING;

  document.documentElement.classList.remove('pov-mode');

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

async function exitPOVMode() {
  if (blocked) return;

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

    } else if (h === 4) {
      // Slide 5 → cinematic → Slide 6 (RL background)
      runCinematicTransition3();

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