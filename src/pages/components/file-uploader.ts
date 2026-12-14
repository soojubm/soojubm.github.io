import { html, render } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'
import soojubmImage from '@/images/soojubm.png'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'button.html', label: 'Button' },
  { href: 'tag.html', label: 'Tag' },
  { href: 'input.html', label: 'Input' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file',
    label: 'MDN - input type="file"',
  },
  {
    href: 'https://elements.ai-sdk.dev/components/attachments',
    label: 'AI SDK Elements - Attachments',
  },
  {
    href: 'https://seed-design.io/react/components/attachment-display-field',
    label: 'Seed Design - Attachment Display Field',
  },
]

const attachmentItemEvents: ComponentPropItemData[] = [
  { name: 'remove', type: 'CustomEvent', kind: 'event' },
  { name: 'retry', type: 'CustomEvent', kind: 'event' },
]

const attachmentItemProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-attachment-item'),
  ...attachmentItemEvents,
].map(prop => ({ ...prop, usedBy: ['fff-attachment-item'] }))

const dropAreaEvents: ComponentPropItemData[] = [
  { name: 'change', type: 'CustomEvent detail: files', kind: 'event' },
]

const dropAreaProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-drop-area'),
  ...dropAreaEvents,
].map(prop => ({ ...prop, usedBy: ['fff-drop-area'] }))

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-file-uploader'),
  { name: 'change', type: 'CustomEvent detail: files', kind: 'event' },
  ...dropAreaProps,
  ...attachmentItemProps,
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - file',
    description:
      '파일을 받습니다. 첨부한 목록을 보여 주고, 파일마다 따로 지울 수 있게 합니다. 허용 형식과 용량은 고르기 전에 알리고, 첨부에 실패하면 그 이유를 따로 설명합니다.',
  },
]

// 예제용 목록: 받은 파일 이름을 영역 아래에 보여 준다.
const handleDropAreaChange = (event: CustomEvent<{ files: File[] }>) => {
  const result = (event.currentTarget as HTMLElement).nextElementSibling as HTMLElement
  const names = event.detail.files.map(file => file.name).join(', ')

  render(
    html`
      <fff-caption>받은 파일: ${names}</fff-caption>
    `,
    result,
  )
}

// 예제용 재시작 시뮬레이션: 에러를 지우고 진행률을 0부터 올린 뒤 완료되면 비운다.
const handleRetry = (event: Event) => {
  const item = event.currentTarget as HTMLElement
  let progress = 0

  item.removeAttribute('error')
  item.setAttribute('progress', '0')

  const timer = window.setInterval(() => {
    progress += 10
    if (progress >= 100) {
      window.clearInterval(timer)
      item.removeAttribute('progress')
      return
    }
    item.setAttribute('progress', String(progress))
  }, 300)
}

const main = html`
  <fff-main>
    <fff-page-header
      heading="File Uploader"
      description="파일을 첨부하고 첨부한 목록을 관리하는 입력 컨트롤입니다. 사용자는 무엇을 올렸는지 확인하며 제출 전에 첨부를 바로잡을 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-flex direction="column" gap="4">
        <fff-flex direction="column" gap="2">
          <fff-drop-area
            accept=".jpg,.png"
            description="JPG, PNG"
            multiple
            @change=${handleDropAreaChange}
          ></fff-drop-area>
          <div aria-live="polite"></div>
        </fff-flex>
        <fff-keyword-tag-group
          .keywords=${[
            '.jpg, .png 파일만 올릴 수 있습니다.',
            '파일 최대 용량은 500kb입니다.',
            '4개 파일을 선택했습니다.',
          ]}
        ></fff-keyword-tag-group>
        <fff-attachment-item-list heading="첨부한 파일">
          <fff-attachment-item
            file-name="sample-photo.png"
            file-size="70.4 KB"
            preview-url=${soojubmImage}
            type="image/png"
          ></fff-attachment-item>
          <fff-attachment-item
            file-name="sample-document.pdf"
            file-size="46.9 KB"
            type="application/pdf"
          ></fff-attachment-item>
          <fff-attachment-item
            file-name="sample-video.mp4"
            file-size="1.1 MB"
            type="video/mp4"
            progress="45"
          ></fff-attachment-item>
          <fff-attachment-item
            file-name="sample-report.pdf"
            file-size="2.4 MB"
            type="application/pdf"
            error="업로드 실패"
            @retry=${handleRetry}
          ></fff-attachment-item>
        </fff-attachment-item-list>
      </fff-flex>
    </fff-component-example>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="사용자가 기기의 파일을 첨부하고, 제출하기 전에 첨부한 목록을 바로잡아야 할 때 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${[
          '허용 형식이 아닌 파일은 걸러 내고, 올릴 수 없는 파일의 이름을 안내한다.',
          '첨부한 파일은 하나씩 지울 수 있고, 실패한 파일은 다시 올릴 수 있다.',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>role="alert"</fff-code-tag>
            <fff-paragraph>첨부에 실패한 이유를 바로 읽어, 실패를 놓치지 않는다.</fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>aria-label</fff-code-tag>
            <fff-paragraph>
              업로드 진행률과 다시 올리기는 파일 이름과 함께 읽혀, 여러 파일 중 어느 파일의 동작인지
              안다.
            </fff-paragraph>
          </fff-flex>
        </fff-flex>
      </fff-content-section>
    </fff-component-guide>

    <fff-component-related .items=${relatedComponents}></fff-component-related>
    <fff-component-references .items=${componentReferences}></fff-component-references>
    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderComponentPage(main)
