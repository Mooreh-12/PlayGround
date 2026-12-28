import { defineConfig } from 'vite';

// Celujemy w starsze WebView (Android 8+ z aktualizowanym WebView) — bez tego
// Vite 8 generuje składnię (m.in. static blocks, private fields), której
// WebView 83 na Androidzie 11 nie potrafi sparsować.
export default defineConfig({
  base: './',
  build: {
    target: ['chrome74', 'safari12'],
    cssTarget: ['chrome74', 'safari12'],
  },
});
