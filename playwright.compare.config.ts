import { defineConfig, devices } from '@playwright/test'

const LIT_PORT = Number(process.env.E2E_PORT ?? 9200)
const REACT_PORT = Number(process.env.E2E_REACT_PORT ?? 9300)

// Lit 구현과 React 구현을 같은 기준으로 견주는 비교 테스트. 두 서버를 함께 띄운다.
export default defineConfig({
  testDir: 'e2e/compare',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1280, height: 800 },
    baseURL: `http://localhost:${LIT_PORT}`,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: [
    {
      command: `npm run manifest && npx webpack serve --mode=development --port ${LIT_PORT} --no-hot --no-live-reload`,
      url: `http://localhost:${LIT_PORT}/index.html`,
      reuseExistingServer: true,
      timeout: 180_000,
    },
    {
      command: `npm --prefix react run dev`,
      url: `http://localhost:${REACT_PORT}/button.html`,
      reuseExistingServer: true,
      timeout: 60_000,
    },
  ],
})
