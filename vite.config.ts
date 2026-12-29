import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react()],
  // "demo" genera una versión que funciona sin servidor ni rutas propias
  base: mode === 'demo' ? './' : '/',
  build: {
    outDir: mode === 'demo' ? 'preview' : 'build',
    copyPublicDir: !isSsrBuild,
  },
}));
