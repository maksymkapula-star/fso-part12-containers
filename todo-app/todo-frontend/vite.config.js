import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // nginx proxies the dev server as http://app:5173
    allowedHosts: ['app'],
    // file events do not cross Windows/macOS bind mounts, so the dev containers poll instead
    watch: { usePolling: process.env.VITE_USE_POLLING === 'true' },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
