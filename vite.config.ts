import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Base relativa: funciona em usuario.github.io/qualquer-repo/ e em domínio próprio.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
