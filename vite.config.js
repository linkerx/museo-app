import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const src = (p) => fileURLToPath(new URL(`./src/${p}`, import.meta.url))

export default defineConfig({
  plugins: [react()],
  // Los estáticos viejos se siguen sirviendo en /public/... (así los referencia el código)
  publicDir: 'static',
  resolve: {
    // Equivale al resolve.modules del webpack viejo: import X from 'wp/list'
    alias: [
      // moment: usar siempre la build ESM, la misma que importan sus archivos de idioma
      { find: /^moment$/, replacement: 'moment/dist/moment.js' },
      { find: /^app$/, replacement: src('components/app.jsx') },
      { find: /^(wp|utils|views)\//, replacement: src('components/$1/') },
    ],
  },
  css: {
    preprocessorOptions: {
      less: {
        paths: [src('less')],
        // Less 4 dejó de calcular divisiones sin paréntesis; el código es de Less 2
        math: 'always',
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
