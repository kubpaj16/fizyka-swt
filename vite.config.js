import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/fizyka-swt/', // To sprawia, że obrazki i style działają na GitHub Pages
})