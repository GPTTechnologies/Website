import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/Website/',   // ✅ ONLY repo name, not the full URL
  plugins: [react()],
})
