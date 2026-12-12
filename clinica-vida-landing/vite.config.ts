import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' funciona em qualquer subcaminho do GitHub Pages (usuario.github.io/repositorio/)
export default defineConfig({ base: './', plugins: [react()] })
