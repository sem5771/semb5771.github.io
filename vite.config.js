import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Naam van de GitHub-repo, met een / ervoor en erachter
  base: '/semb5771.github.io/',
  plugins: [react(), tailwindcss()],
})
