import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base path lets the built site be hosted from any folder.
// Flat output (no assets/ subfolder) makes drag-and-drop uploads simple.
export default defineConfig({
  base: './',
  build: { assetsDir: '' },
  plugins: [react()],
});
