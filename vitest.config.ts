import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fromRoot('./src'),
      'content-collections': fromRoot('./.content-collections/generated/index.js'),
    },
  },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/test/setup.ts', css: false },
})
