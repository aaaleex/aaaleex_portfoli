import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`          → web normal en /dist (para Vercel, Netlify…)
// `npm run build:single`   → un único index.html con todo dentro (JS, CSS, fuentes e imágenes)
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    base: './',
    build: {
      // three.js va en su propio chunk (solo se descarga en escritorio); es grande por naturaleza
      chunkSizeWarningLimit: 1100,
      ...(single && { outDir: 'dist-single', assetsInlineLimit: 100_000_000 }),
    },
  }
})
