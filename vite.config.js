import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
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
