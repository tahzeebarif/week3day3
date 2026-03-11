import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://day-2-task-1.vercel.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
