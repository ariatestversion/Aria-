import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BRAND_NAME } from './src/v0/brand'

// Nom de marque unique (src/v0/brand.ts), repris dans index.html (écran de chargement) : un seul endroit à changer.
const brandHtml = { name: 'brand-html', transformIndexHtml: (html: string) => html.replaceAll('%BRAND_NAME%', BRAND_NAME) }

// GitHub Pages: VITE_BASE=/app/ . Local + Vercel stay at "/".
const base =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
    ?.VITE_BASE || '/'

export default defineConfig({
  plugins: [react(), brandHtml],
  base,
  server: {
    host: true,
    port: 43123,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 43123,
    strictPort: true,
  },
})
