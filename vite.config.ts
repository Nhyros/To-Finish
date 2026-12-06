import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'; // Import the plugin

// https://vite.dev/config/
export default defineConfig({
  base: '/To-Finish/',
  plugins: [react(),
    tailwindcss()
  ],
  
})
