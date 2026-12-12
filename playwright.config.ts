import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.E2E_PORT ?? 9200)

export default defineConfig({
  testDir: 'e2e',
  // 스냅샷은 테스트 파일 옆이 아니라 한 폴더에 모은다.
  // 화면 기준선은 macOS에서 만든 것만 쓴다. OS마다 글꼴 렌더가 달라 다른 OS에서는 어긋난다.
  snapshotPathTemplate: 'e2e/__snapshots__/{projectName}/{arg}{ext}',
  fullyParallel: true,
  // 문서 페이지가 많아 병렬로 돌릴 때 렌더가 늦어 화면이 한 번 흔들리는 일이 있다. 한 번만 다시 시도한다.
  retries: 1,
  forbidOnly: !!process.env.CI,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    contextOptions: { reducedMotion: 'reduce' },
  },
  expect: {
    toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0.002 },
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
    },
    {
      name: 'dark',
      testMatch: /visual\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
      metadata: { theme: 'dark' },
    },
    {
      name: 'mobile',
      testMatch: /visual\.spec\.ts/,
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    // live reload가 켜져 있으면 소스를 고칠 때 열린 페이지가 새로고침돼 테스트가 끊긴다.
    command: `npm run manifest && npx webpack serve --mode=development --port ${PORT} --no-hot --no-live-reload`,
    url: `http://localhost:${PORT}/index.html`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
})
