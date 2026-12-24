import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Shared links need the full address of the preview picture. Vercel gives us the site's address.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
const fullAddress = {
  name: 'full-address',
  transformIndexHtml: (html) => (site ? html.replace('content="./og.jpg"', `content="https://${site}/og.jpg"`) : html),
}

export default defineConfig({
  base: './',
  plugins: [react(), fullAddress],
  build: { chunkSizeWarningLimit: 700 },
})
