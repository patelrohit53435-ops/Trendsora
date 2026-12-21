import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const apiTarget = 'http://localhost:5000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API and upload requests to the local Express server.
    proxy: {
      '/api': apiTarget,
      '/uploads': apiTarget,
    },
  },
})
