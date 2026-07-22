import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Относительный путь для корректной работы на GitHub Pages
  server: {
    host: '0.0.0.0', // Привязка ко всем сетевым интерфейсам (127.0.0.1 и localhost)
    port: 5173,
  }
})
