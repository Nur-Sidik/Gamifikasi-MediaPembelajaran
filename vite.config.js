import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // WAJIB biar semua path jadi relative (./assets/...)
  plugins: [react()],
  build: {
    outDir: 'dist',
    // Target browser minimum sesuai ketentuan Ruang Murid
    target: ['es2015', 'chrome64', 'edge79', 'firefox67', 'safari12'],
  },
})