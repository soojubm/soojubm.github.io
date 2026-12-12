// Playwright가 내부에서 쓰는 PNG 디코더. 비교 테스트가 픽셀을 직접 세려고 가져다 쓰며 공개 API가 아니다.
declare module 'playwright-core/lib/utilsBundle' {
  export const PNG: {
    sync: {
      read(buffer: Buffer): { width: number; height: number; data: Uint8Array }
    }
  }
}
