import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  // GitHub Pages serves this repo at /thesis-defense-reveal/, not the domain
  // root — every asset path in the app is built relative to this via
  // import.meta.env.BASE_URL, which Vite derives from this setting.
  base: '/thesis-defense-reveal/',
  resolve: {
    alias: {
      // Reveal 6 does not export its CSS through the package exports field;
      // this alias maps the import to the actual file, bypassing the check.
      'reveal.js/dist/reveal.css': resolve(
        process.cwd(),
        'node_modules/reveal.js/dist/reveal.css'
      ),
    },
  },
});
