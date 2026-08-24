import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  // Served from https://<org>.github.io/ARA-Technologies-New/, not domain
  // root -- without this, built asset URLs resolve to "/", 404, and the
  // page renders blank.
  base: '/ARA-Technologies-New/',
})
