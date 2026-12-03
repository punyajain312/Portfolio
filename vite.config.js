import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works at a domain root and also under
  // a sub-path such as username.github.io/Portfolio/.
  base: './',
})
