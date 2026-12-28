import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Each HTML page has to be listed, or the production build leaves it out.
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        workflowBuilder: path.resolve(
          import.meta.dirname,
          'src/experiments/workflow-builder/index.html',
        ),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
