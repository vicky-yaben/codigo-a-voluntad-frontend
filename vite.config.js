import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // Puerto de tu backend para desarrollo (modificar en el back el prefijo de las rutas a /api)
        changeOrigin: true,
      },
    },
  },
})
