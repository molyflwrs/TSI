import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        etiquetas: resolve(root, 'etiquetas.html'),
        folhetos: resolve(root, 'folhetos.html')
      }
    }
  }
});