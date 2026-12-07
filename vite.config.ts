import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/useInfiniteScroll.ts', import.meta.url)),
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'useInfiniteScroll.js' : 'useInfiniteScroll.cjs'),
    },
    rollupOptions: {
      external: ['react'],
    },
  },
})
