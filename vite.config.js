import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { portfolioHtml } from './scripts/portfolio-html.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), portfolioHtml],
})
