import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'

import '../global.css'
import { Button } from '../components/button'
import { Dialog } from '../components/dialog'

// Lit 문서 페이지(dialog.html)의 예제와 같은 라벨·구성으로 맞춘다. 비교 e2e가 이름으로 짝을 짓는다.
document.body.dataset.theme = localStorage.getItem('theme') ?? 'light'

const probe = window as unknown as { toggles: boolean[] }
probe.toggles = []

function Demo() {
  const [alertOpen, setAlertOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <main style={{ display: 'flex', gap: 8, padding: 32 }}>
      <Button
        aria-controls="dialog-alert"
        aria-haspopup="dialog"
        aria-expanded={alertOpen}
        onClick={() => setAlertOpen(true)}
      >
        Alert
      </Button>
      <Button
        aria-controls="dialog-confirm"
        aria-haspopup="dialog"
        aria-expanded={confirmOpen}
        onClick={() => setConfirmOpen(true)}
      >
        Confirm
      </Button>
      <Dialog
        id="dialog-alert"
        heading="Alert Dialog"
        description="부끄러우니까 보지마요!"
        primaryAction={{ label: '확인', onClick: () => setAlertOpen(false) }}
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        onToggle={({ open }) => probe.toggles.push(open)}
      />
      <Dialog
        id="dialog-confirm"
        heading="페이지를 나가시겠어요?"
        description="저장되지 않은 변경 사항이 있습니다. 이 페이지에서 나가면 변경 사항이 취소됩니다."
        primaryAction={{ label: '계속 수정하기', onClick: () => setConfirmOpen(false) }}
        secondaryAction={{ label: '나가기', onClick: () => setConfirmOpen(false) }}
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
      />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
