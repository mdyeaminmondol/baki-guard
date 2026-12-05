import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:artifact` inlines everything into one HTML file for hosting as a single page.
export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === 'artifact' && viteSingleFile()].filter(Boolean),
}))
