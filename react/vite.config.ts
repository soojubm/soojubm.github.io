import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  server: {
    // 전역 토큰·리셋 CSS는 Lit 쪽 src/stylesheets를 그대로 쓴다.
    fs: { allow: ['..'] },
  },
})
