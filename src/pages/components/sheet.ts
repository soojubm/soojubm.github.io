import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'
import type { ActionConfig } from '@/types'

import {
  componentPropsOf,
  openStateMethods,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'dialog.html', label: 'Dialog' },
  { href: 'popover.html', label: 'Popover' },
  { href: 'surface.html', label: 'Surface' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://developer.mozilla.org/ko/docs/Web/API/Popover_API',
    label: 'MDN - Popover API',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/components/presentation/action-sheets',
    label: 'Apple HIG - Action Sheets',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/sheets',
    label: 'Apple HIG - Sheets',
  },
  {
    href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alertdialog_role',
    label: 'MDN - alertdialog Role',
  },
  {
    href: 'https://mobbin.com/glossary/bottom-sheet',
    label: 'Mobbin - Bottom Sheet',
  },
  {
    href: 'https://ogp.me/',
    label: 'Open Graph Protocol',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-sheet'),
  { name: 'slot: default', type: 'HTMLElement', optional: true },
  ...openStateMethods,
  { name: 'toggle', type: 'CustomEvent<{ open: boolean }>', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Modality',
    description:
      '배경 상호작용을 차단하며, backdrop·ESC·닫기 버튼으로 사용자가 흐름을 빠져나갈 수 있어야 합니다.',
  },
  {
    heading: 'Contextual',
    description:
      '현재 페이지 위에 열려 backdrop 너머로 보던 화면이 그대로 남습니다. 사용자는 페이지를 옮기지 않고 하위 작업을 마친 뒤, 방금 있던 자리로 돌아옵니다.',
  },
]

const primaryAction: ActionConfig = { label: '저장', onClick: () => {} }
const secondaryAction: ActionConfig = { label: '취소', onClick: () => {} }

renderComponentPage(sheetPageTemplate())

function sheetPageTemplate() {
  return html`
    <fff-main>
      <fff-page-header
        heading="Sheet"
        description="화면 위를 덮어 독립된 작업 공간을 여는 modal 표면입니다. 화면 가장자리에서 밀려 들어와 배경 상호작용을 막고 backdrop·ESC·닫기 버튼으로 닫히므로, 사용자는 현재 페이지를 벗어나지 않고 하위 작업에 집중한 뒤 원래 흐름으로 돌아갈 수 있습니다."
      ></fff-page-header>

      <fff-component-aka
        .items=${['Drawer', 'Panel', 'Bottom Sheet', 'Side Sheet', 'Modal']}
      ></fff-component-aka>

      <fff-component-example>${sheetExampleTemplate()}</fff-component-example>

      <fff-component-props
        .props=${componentProps}
        .tokenElements=${['fff-sheet']}
      ></fff-component-props>

      <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

      <fff-component-guide>
        <fff-content-section
          heading-level="3"
          heading="안전마진을 고려하세요"
          description="패널이 닿은 화면 변에는 노치·홈 인디케이터 영역만큼 여백이 더해집니다. footer 유무와 상관없이 같은 여백이 유지되므로, footer나 사용하는 쪽에서 따로 두지 않습니다."
        >
          <fff-surface radius="large">
            <fff-flex justify-content="center">
              <fff-bottom-sheet-preview safe-area></fff-bottom-sheet-preview>
            </fff-flex>
          </fff-surface>
        </fff-content-section>

        <fff-content-section
          heading-level="3"
          heading="접근성"
          .texts=${[
            'sheet가 열리면 키보드 포커스도 sheet 안으로 들어옵니다. 닫기 전에는 뒤 화면으로 넘어가지 않아, 가려진 곳에서 길을 잃지 않습니다.',
            '닫으면 포커스가 sheet를 열었던 자리로 돌아와, 하던 일을 바로 이어 갈 수 있습니다.',
          ]}
        >
          <fff-flex direction="column" gap="4">
            <fff-flex gap="3" align-items="center">
              <fff-code-tag>Esc Key</fff-code-tag>
              <fff-paragraph>닫습니다. 끌어내릴 수 없어도 닫을 방법이 있습니다.</fff-paragraph>
            </fff-flex>
          </fff-flex>
        </fff-content-section>
      </fff-component-guide>
      <fff-component-related .items=${relatedComponents}></fff-component-related>
      <fff-component-references .items=${componentReferences}></fff-component-references>
      <fff-component-pager></fff-component-pager>
    </fff-main>
  `
}

function sheetExampleTemplate() {
  return html`
    <fff-button-group>
      <fff-button aria-controls="top-sheet" aria-haspopup="dialog">Top</fff-button>
      <fff-button aria-controls="bottom-sheet" aria-haspopup="dialog">Bottom</fff-button>
      <fff-button aria-controls="left-sheet" aria-haspopup="dialog">Left</fff-button>
      <fff-button aria-controls="right-sheet" aria-haspopup="dialog">Right</fff-button>
    </fff-button-group>

    <fff-sheet id="top-sheet" placement="top" heading="Top Sheet">
      <fff-paragraph>
        상단 트리거에서 여는 검색·알림처럼 시작점이 위쪽인 흐름에 씁니다.
      </fff-paragraph>
    </fff-sheet>
    <fff-sheet
      id="bottom-sheet"
      placement="bottom"
      height="360px"
      heading="Bottom Sheet"
      .primaryAction=${primaryAction}
      .secondaryAction=${secondaryAction}
    >
      <fff-menu-item-group size="large">
        <fff-menu-item-action size="medium" label="검색"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="저장"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="공유"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="보관"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="숨기기"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="신고"></fff-menu-item-action>
        <fff-menu-item-action size="medium" label="삭제" destructive></fff-menu-item-action>
      </fff-menu-item-group>
    </fff-sheet>
    <fff-sheet id="left-sheet" placement="left" heading="Left Sheet">
      <fff-paragraph>왼쪽 패널 콘텐츠</fff-paragraph>
    </fff-sheet>
    <fff-sheet id="right-sheet" placement="right" heading="Right Sheet">
      <fff-paragraph>오른쪽 패널 콘텐츠</fff-paragraph>
    </fff-sheet>
  `
}
