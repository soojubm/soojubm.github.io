import '@/components/common'
import { html } from 'lit'

import type { Dialog } from '@/components/overlay/dialog/dialog'

import { ICON_NAMES } from '@/components/common'

const closeDialog = () => {
  document.querySelector<Dialog>('#pattern-feedback-dialog')?.close()
}

export const feedbackPanel = html`
  <fff-tab-panel value="feedback">
    <fff-content-section-list>
      <fff-paragraph-group>
        <fff-paragraph>
          사용자 행동의 결과를 알릴 때는 결과가 사용자의 흐름을 얼마나 끊어야 하는지에 따라 전하는
          방식을 고릅니다. 결과의 무게와 방식이 맞으므로, 사용자는 가벼운 결과에 하던 일이 끊기지
          않고 놓치면 안 되는 결과는 놓치지 않습니다.
        </fff-paragraph>
        <fff-text-list
          variant="check"
          .texts=${[
            '결과가 화면 변화로 드러나면 따로 알리지 않는다. 로그인한 뒤 홈으로 이동해 피드가 보이면 이미 알려진 결과라, 같은 내용을 한 번 더 알리면 사용자의 주의만 흩어진다',
          ]}
        ></fff-text-list>
      </fff-paragraph-group>

      <fff-content-section heading-level="3" heading="전하는 방식">
        <fff-grid columns="2" gap="6">
          <fff-figure-card
            description="놓쳐도 흐름에 지장이 없는 결과를 잠깐 알립니다. 사용자는 하던 일을 멈추거나 따로 닫지 않고 결과를 확인합니다."
          >
            <div slot="figure">
              <fff-button aria-controls="pattern-feedback-toast">저장</fff-button>
              <fff-toast id="pattern-feedback-toast">저장되었습니다.</fff-toast>
            </div>
            <fff-code-tag slot="tags" tone="blue">transient</fff-code-tag>
            <fff-code-tag slot="tags">fff-toast</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="다시 확인해야 할 내용을 맥락 곁에 남깁니다. 사용자는 보던 자리를 떠나지 않고 필요할 때 내용을 다시 읽습니다."
          >
            <fff-notice
              slot="figure"
              variant="warning"
              description="결제 수단이 곧 만료됩니다."
            ></fff-notice>
            <fff-code-tag slot="tags" tone="blue">contextual</fff-code-tag>
            <fff-code-tag slot="tags">fff-notice</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="한 화면 전체가 작업의 결과일 때 결과를 화면으로 전하고 다음 행동을 잇습니다. 사용자는 결과를 확인한 자리에서 다음 단계를 고릅니다."
          >
            <fff-result
              slot="figure"
              avatar-icon=${ICON_NAMES.DOCUMENT_CHECK}
              heading="주문이 완료되었습니다."
            ></fff-result>
            <fff-code-tag slot="tags" tone="blue">page</fff-code-tag>
            <fff-code-tag slot="tags">fff-result</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="되돌리기 어려운 작업을 실행하기 전에 그 결과를 알리고 확인을 받습니다. 사용자는 작업이 실행되기 전에 한 번 더 판단합니다."
          >
            <div slot="figure">
              <fff-button aria-controls="pattern-feedback-dialog" aria-haspopup="dialog">
                삭제
              </fff-button>
              <fff-dialog
                id="pattern-feedback-dialog"
                heading="게시글을 삭제하시겠어요?"
                description="삭제한 게시글은 복구할 수 없습니다."
                .primaryAction=${{ label: '취소', onClick: closeDialog }}
                .secondaryAction=${{ label: '삭제', onClick: closeDialog }}
              ></fff-dialog>
            </div>
            <fff-code-tag slot="tags" tone="blue">modal</fff-code-tag>
            <fff-code-tag slot="tags">fff-dialog</fff-code-tag>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>
    </fff-content-section-list>
  </fff-tab-panel>
`
