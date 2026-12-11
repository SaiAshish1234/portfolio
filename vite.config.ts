import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const isVercel = process.env.VERCEL === '1'

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(isVercel ? [] : [cloudflare()])],
  build: isVercel ? { outDir: 'dist' } : undefined,
  server: { port: 5302, strictPort: false },
})
