import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import temp from '../../../src/images/soojubm.png'
import {
  AttachmentItem,
  AttachmentItemList,
  DropArea,
  FileUploader,
} from '../components/file-uploader'

// Lit 문서 페이지(file-uploader.html)의 예제와 같은 구성으로 맞춘다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

declare global {
  interface Window {
    events: unknown[]
  }
}
window.events = []

const section = { display: 'flex', flexDirection: 'column', gap: 48 } as const

function Demo() {
  return (
    <main style={{ ...section, padding: 32, width: 960 }}>
      <div data-demo="uploader">
        <FileUploader
          accept=".jpg,.png"
          maxSize="500kb"
          multiple
          onChange={detail =>
            window.events.push({ type: 'change', detail: detail.files.map(f => f.name) })
          }
        />
      </div>
      <div data-demo="items">
        <AttachmentItemList heading="첨부한 파일">
          <AttachmentItem
            fileName="sample-photo.png"
            fileSize="70.4 KB"
            previewUrl={temp}
            type="image/png"
          />
          <AttachmentItem
            fileName="sample-document.pdf"
            fileSize="46.9 KB"
            type="application/pdf"
          />
          <AttachmentItem
            fileName="sample-video.mp4"
            fileSize="1.1 MB"
            type="video/mp4"
            progress={45}
          />
          <AttachmentItem
            fileName="sample-report.pdf"
            fileSize="2.4 MB"
            type="application/pdf"
            error="업로드 실패"
            onRetry={() => window.events.push({ type: 'retry' })}
          />
        </AttachmentItemList>
      </div>
      <div data-demo="drop-single">
        <DropArea
          accept=".jpg,.png"
          onChange={detail =>
            window.events.push({ type: 'drop-single', detail: detail.files.map(f => f.name) })
          }
        />
      </div>
      <div data-demo="drop">
        <DropArea
          accept=".jpg,.png"
          description="JPG, PNG"
          multiple
          onChange={detail =>
            window.events.push({ type: 'drop', detail: detail.files.map(f => f.name) })
          }
        />
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
