# Autonomous Navigation of a Four-Wheel-Drive Scooter

### Interactive Master's Thesis Defense Presentation

An interactive, browser-based thesis defense presentation built with **Reveal.js**, **GSAP**, **Three.js**, and **Vite**.

The presentation accompanies the Master's thesis:

> **Autonomous Navigation of a Four-Wheel-Drive Scooter in Dynamic Environments Using Reinforcement Learning**

The project presents the design, simulation, training, safety architecture, implementation, and real-world validation of an autonomous four-wheel-drive scooter using an **LSTM-SAC reinforcement-learning policy** and an active **safety shield**.

---

## Overview

This is not a conventional static slide deck. It combines:

- Modular HTML/CSS/JavaScript slides
- Click-driven incremental reveals
- Custom slide navigation
- GSAP-based animations and transitions
- Three.js cinematic scenes
- Interactive plots and embedded HTML dashboards
- Images, videos, and 3D scooter assets
- Persian right-to-left presentation content
- Custom keyboard and mouse controls

The deck uses Reveal.js as the presentation engine, while navigation and transitions are managed through a custom state machine in `src/main.js`.

---

## Thesis Information

| Item | Details |
|---|---|
| Degree | Master of Science |
| University | University of Tehran |
| Faculty | Faculty of Mechanical Engineering |
| Field | Applied Design |
| Author | Mohammad Mahdi Abedi |
| Thesis topic | Autonomous navigation of a four-wheel-drive scooter in dynamic environments |
| Main method | LSTM-SAC deep reinforcement learning |
| Safety mechanism | Active safety shield |
| Evaluation | Simulation and real-world experiments |

---

## Key Features

### Interactive slide system

Each slide is implemented as an independent module containing its own:

- HTML markup
- CSS styling
- Entrance animation
- Optional click-handling logic
- Metadata configuration

This structure keeps the presentation maintainable and prevents all slide logic from being concentrated in one large file.

### Cinematic 3D transitions

The presentation includes a custom Three.js scooter scene with multiple cinematic transitions between major sections. The 3D scene is preloaded to reduce blank frames and loading delays during the presentation.

### Embedded technical material

The deck supports locally hosted:

- Interactive HTML visualizations
- Experimental dashboards
- Training and evaluation plots
- Recorded `.webm` videos
- 3D models and Draco-compressed assets
- Thesis figures and system diagrams

### Custom navigation

Native Reveal.js controls are disabled. Navigation is handled by the project's own input and state-management logic so that slide-level interactions occur before the deck advances.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| [Reveal.js](https://revealjs.com/) | Presentation framework |
| [GSAP](https://gsap.com/) | Animations and transitions |
| [Three.js](https://threejs.org/) | 3D scooter scenes |
| [Vite](https://vite.dev/) | Development server and production build |
| HTML/CSS/JavaScript | Slide layout, styling, and interaction |

Versions currently declared in `package.json`:

```text
Reveal.js  6.0.1
GSAP       3.15.0
Three.js   0.184.0
Vite       8.0.16
```

---

## Project Structure

```text
thesis-defense-reveal/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── src/
│   ├── main.js
│   ├── shared.css
│   ├── scooter-scene.js
│   ├── scooter-scene-patch.js
│   └── slides/
│       ├── 01-title/
│       │   ├── config.json
│       │   ├── slide.js
│       │   └── style.css
│       ├── 02-agenda/
│       ├── ...
│       └── 24-questions/
└── public/
    ├── draco/
    ├── html/
    ├── images/
    ├── models/
    ├── plots/
    └── videos/
```

### Important files

| File or directory | Responsibility |
|---|---|
| `src/main.js` | Registers slides, initializes Reveal.js, handles navigation, and controls cinematic transitions |
| `src/shared.css` | Global presentation styling |
| `src/scooter-scene.js` | Three.js cinematic scooter scene |
| `src/slides/` | Individual slide modules |
| `public/html/` | Standalone interactive HTML visualizations |
| `public/images/` | Images and diagrams |
| `public/models/` | 3D model assets |
| `public/plots/` | Training, evaluation, and validation plots |
| `public/videos/` | Recorded experiment and demonstration videos |
| `public/draco/` | Draco decoder assets used by compressed 3D models |

---

## Presentation Contents

The repository currently contains 24 slides:

1. Title
2. Agenda
3. Introduction
4. Research gap
5. Selection of LSTM-SAC
6. Research objectives
7. Reinforcement-learning background
8. Proposed architecture
9. Simulation and training environment
10. Observation space
11. LSTM-SAC architecture
12. Safety shield
13. Training procedure
14. Training results
15. Evaluation comparison
16. Practical system architecture
17. Real-world observation pipeline
18. Policy command execution
19. Real subsystem validation
20. Real-world results and validation
21. Limitations and lessons learned
22. Achievements, objectives, and future work
23. Thank-you slide
24. Questions

---

## Requirements

Install one of the Node.js versions supported by Vite 8:

- Node.js `20.19+`, or
- Node.js `22.12+`

Also install:

- npm
- A modern Chromium-based browser, Firefox, or Safari
- Git, when cloning the repository

Because the presentation uses JavaScript modules, local media, and 3D assets, do **not** run it by double-clicking `index.html`. Use the Vite development or preview server.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/mohammadabedi1179/thesis-defense-reveal.git
cd thesis-defense-reveal
```

Install the exact dependency versions recorded in `package-lock.json`:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local address printed by Vite in the terminal. It is usually similar to:

```text
http://localhost:5173
```

The development server is configured with `--host 0.0.0.0`, so the presentation can also be opened from another device on the same local network by using the host computer's local IP address.

---

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Currently not implemented |

Production workflow:

```bash
npm run build
npm run preview
```

Always test the production build before the defense. Development mode can hide path, caching, and asset-loading problems that appear only after building.

---

## Presentation Controls

### Move forward

Use any of the following:

- Mouse click
- `Space`
- `ArrowRight`
- `PageDown`
- `Enter`
- `N`

A click may first reveal the next element within the current slide. The deck advances only after the slide's internal interaction steps have finished.

### Move backward

Use:

- `ArrowLeft`
- `PageUp`
- `Backspace`
- `P`

### Slide navigator

Use the slide-navigation control in the presentation interface to open the complete slide list and jump directly to a slide.

Press `Escape` to close the navigator.

> The deck intentionally disables Reveal.js native keyboard and touch navigation. Input is routed through the custom navigation logic in `src/main.js`.

---

## Slide Module Architecture

Each slide normally contains three files:

```text
src/slides/<number>-<name>/
├── config.json
├── slide.js
└── style.css
```

### `config.json`

Defines the slide metadata:

```json
{
  "order": 25,
  "state": "example-slide",
  "transition": "none",
  "title": "Example Slide"
}
```

The `state` value must be unique because it is used to connect the rendered slide to its JavaScript module.

### `slide.js`

A slide module exports its markup and animation behavior:

```js
import "./style.css";
import gsap from "gsap";

export const html = /* html */ `
  <div class="example-slide">
    <h1>Example Slide</h1>
  </div>
`;

export function animate(slide) {
  if (!slide) return;

  gsap.fromTo(
    slide.querySelector("h1"),
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.7 }
  );
}

export function onClick(slide) {
  // Return true when the click is consumed by this slide.
  // Return false when the presentation should advance.
  return false;
}
```

### `style.css`

Keep slide-specific styles inside the slide directory. Use `src/shared.css` only for styles shared across the entire presentation.

---

## Adding a New Slide

1. Create a new numbered directory inside `src/slides/`.

```text
src/slides/25-example/
```

2. Add:

```text
config.json
slide.js
style.css
```

3. Import the slide and its configuration in `src/main.js`.

```js
import * as Slide25 from "./slides/25-example/slide.js";
import Config25 from "./slides/25-example/config.json";
```

4. Add the module to the `SLIDES` array.

```js
const SLIDES = [
  // Existing slides...
  { config: Config25, ...Slide25 },
];
```

5. Restart the development server when necessary and test:

- Forward navigation
- Backward navigation
- Re-entry animation
- Direct navigation from the slide navigator
- Interaction with buttons, videos, iframes, and modal elements

Do not rely only on sequential navigation. A slide must also work correctly when opened directly from the navigator.

---

## Working With Public Assets

Files placed inside `public/` are served from the root URL.

Examples:

```html
<img src="/images/example.png" alt="Example" />

<video controls>
  <source src="/videos/test.webm" type="video/webm" />
</video>

<iframe src="/html/interactive_dashboard.html"></iframe>
```

Recommended asset locations:

```text
public/images/   Static figures, logos, and diagrams
public/plots/    Generated training and evaluation plots
public/videos/   Experiment and implementation recordings
public/html/     Standalone interactive dashboards
public/models/   GLB, GLTF, texture, and related 3D assets
public/draco/    Draco decoder files
```

Use lowercase filenames without spaces when possible. Asset paths are case-sensitive after deployment, even when they appear to work on a case-insensitive local filesystem.

---

## Interactive HTML and Video Content

Standalone visualizations should be stored in `public/html/` and opened with a path such as:

```js
window.open("/html/example.html", "_blank", "noopener,noreferrer");
```

Videos can be opened in a new tab or displayed inside a slide:

```js
window.open("/videos/example.webm", "_blank", "noopener,noreferrer");
```

When a button, card, modal, iframe, or video control is clicked, stop event propagation where necessary. Otherwise, the global presentation click handler may interpret the interaction as a request to advance:

```js
button.addEventListener("click", (event) => {
  event.stopPropagation();
  // Button action
});
```

The same rule applies when closing a modal.

---

## Building for Production

Create the production bundle:

```bash
npm run build
```

Vite writes the result to:

```text
dist/
```

Test it locally:

```bash
npm run preview
```

The generated `dist/` directory is the deployable static website. Do not deploy the source directory as though it were the production build.

---

## GitHub Pages Deployment

For deployment as a GitHub project page, set the Vite base path to the repository name:

```js
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/thesis-defense-reveal/",
  resolve: {
    alias: {
      "reveal.js/dist/reveal.css": resolve(
        process.cwd(),
        "node_modules/reveal.js/dist/reveal.css"
      ),
    },
  },
});
```

Then build the project:

```bash
npm run build
```

Deploy the contents of `dist/` through GitHub Pages or a GitHub Actions workflow.

When a custom domain or root-domain deployment is used, the correct `base` value may instead be `/`.

After deployment, explicitly test:

- Images
- `.webm` videos
- Interactive HTML pages
- Three.js model loading
- Draco decoder loading
- Direct slide navigation
- Browser refresh behavior

---

## Troubleshooting

### The page is blank

Check the browser console and verify that:

- Dependencies were installed successfully
- The app was started through Vite
- JavaScript files contain no syntax errors
- The current Node.js version is supported
- Asset paths point to existing files

Run:

```bash
npm ci
npm run dev
```

### A slide appears white during a transition

A white frame usually indicates one of the following:

- The next slide is hidden by an unfinished GSAP state
- A transition leaves `opacity`, `visibility`, `display`, or `transform` in the wrong state
- A Three.js scene has not finished loading
- The slide is advanced before its asynchronous transition completes

Inspect the transition state in `src/main.js` and make sure `blocked` is not released too early.

### A button click unexpectedly advances the presentation

Stop propagation inside the interactive element:

```js
element.addEventListener("click", (event) => {
  event.stopPropagation();
});
```

For complex slide interactions, implement `onClick(slide)` and return `true` while the slide still has unrevealed content.

### Images, videos, or HTML dashboards do not load after deployment

Check:

- Filename capitalization
- Repository base path
- Leading slashes in public asset URLs
- Whether the file was committed
- Whether the file exists inside the production build
- Browser support for the selected video codec

### The 3D scene loads slowly

Possible improvements:

- Reduce model and texture size
- Keep Draco compression enabled
- Preload models before the relevant transition
- Avoid unnecessarily large image textures
- Test on the actual defense computer
- Close GPU-intensive applications before presenting

### The presentation is slow on the defense computer

Before the defense:

1. Build and test the production version.
2. Disable unnecessary browser extensions.
3. Close unrelated tabs and applications.
4. Use a locally served build rather than depending on internet access.
5. Verify that hardware acceleration is enabled.
6. Keep a static PDF backup available.

---

## Reliability Checklist for the Defense

Before presenting, verify all of the following on the actual computer and display system:

- [ ] `npm ci` completes without errors
- [ ] `npm run build` completes without errors
- [ ] `npm run preview` opens the complete deck
- [ ] Every slide opens from the navigator
- [ ] Forward and backward controls work
- [ ] All staged click animations work
- [ ] All videos play with sound when required
- [ ] Every external-tab button opens the correct file
- [ ] Interactive HTML dashboards load
- [ ] The 3D scooter scene loads before it is needed
- [ ] No browser console errors appear
- [ ] The presentation fits the projector resolution
- [ ] A local backup exists
- [ ] A PDF or video fallback exists

Do not treat a successful run on the development computer as sufficient. Test the exact build, browser, screen, and connection arrangement that will be used during the defense.

---

## Repository Maintenance

The repository should not track generated dependencies.

Add a `.gitignore` file containing at least:

```gitignore
node_modules/
dist/
.DS_Store
*.log
```

If `node_modules/` has already been committed, remove it from Git tracking:

```bash
git rm -r --cached node_modules
git add .gitignore package.json package-lock.json
git commit -m "Remove node_modules and add gitignore"
```

Keep `package-lock.json` committed so that `npm ci` can reproduce the dependency tree.

---

## Academic Use and Citation

This repository contains the interactive presentation materials for Mohammad Mahdi Abedi's Master's thesis at the University of Tehran.

When reusing research figures, results, source code, or presentation components, cite the thesis and this repository appropriately. Add the final thesis citation, defense date, publication link, or DOI here once publicly available.

Suggested placeholder:

```bibtex
@mastersthesis{abedi_autonomous_scooter,
  author  = {Mohammad Mahdi Abedi},
  title   = {Autonomous Navigation of a Four-Wheel-Drive Scooter in Dynamic Environments Using Reinforcement Learning},
  school  = {University of Tehran},
  year    = {2026}
}
```

---

## Author

**Mohammad Mahdi Abedi**

Master's student, Applied Design  
Faculty of Mechanical Engineering  
University of Tehran

GitHub: [mohammadabedi1179](https://github.com/mohammadabedi1179)

---

## License

`package.json` currently declares the project license as **ISC**.

A dedicated `LICENSE` file should be added to the repository so that reuse terms are explicit and unambiguous.
