import { defineConfig, mergeConfig } from 'vitest/config'
import base from './vite.config.js'

export default defineConfig(env =>
  mergeConfig(
    base(env),
    defineConfig({
      test: {
        environment: 'jsdom',
        environmentOptions: {
          jsdom: { url: 'http://localhost/' },
        },
        globals: true,
        setupFiles: ['./tests/setup.js'],
        css: false,
        testTimeout: 15000,
      },
    }),
  ),
)
