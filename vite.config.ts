import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // './' membolehkan folder dist/ dimuat naik ke mana-mana folder di Hostinger (public_html)
  base: './',
  build: {
    chunkSizeWarningLimit: 1200,
  },
})
