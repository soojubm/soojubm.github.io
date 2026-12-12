import path from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  test: {
    // DOM이 필요한 동작은 e2e가 맡는다. 여기서는 순수 로직만 본다.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
