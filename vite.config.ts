import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-plugin/vite'
import tailwindcss from '@tailwindcss/vite' // <-- 1. Import Tailwind
import path from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(), // <-- 2. Add Tailwind to your plugins list
    TanStackRouterVite(), 
    react()
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})