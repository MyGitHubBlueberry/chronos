import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { VENDOR_CHUNK_GROUPS } from './vite.chunks.constants.js'

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: VENDOR_CHUNK_GROUPS },
      },
    },
  },
  server: {
    host: true,
    proxy: {
      '/api': 'http://backend:3000',
    },
  },
})
