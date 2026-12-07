import { html, render } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'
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

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-file-uploader'),
  { name: 'change', type: 'CustomEvent detail: files', kind: 'event' },
]

const dropAreaProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-drop-area'),
  { name: 'change', type: 'CustomEvent detail: files', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Input - file',
    description: '자유 입력 대신 파일을 첨부받고, 첨부한 목록을 보여주며 개별로 제거합니다.',
  },
  {
    heading: 'Feedback',
    description:
      '허용 형식은 accept, 용량은 max-size로 미리 알리고, 선택 결과는 첨부 목록과 상태 텍스트로 전달합니다. 실패는 별도의 에러 메시지로 설명합니다.',
  },
]

const exampleCode = `<fff-file-uploader accept=".jpg,.png" max-size="500kb" multiple></fff-file-uploader>`

const dropAreaCode = `<fff-drop-area accept=".jpg,.png" description="JPG, PNG" multiple></fff-drop-area>`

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
      description="파일을 첨부하고 첨부한 목록을 관리하는 입력 컨트롤입니다. 첨부 버튼과 파일 목록을 한 단위로 묶어 허용 형식을 미리 알리고 파일마다 제거할 수 있게 하므로, 사용자는 무엇을 올렸는지 확인하며 제출 전에 첨부를 바로잡을 수 있습니다."
    ></fff-page-header>

    <fff-component-example>
      <fff-file-uploader accept=".jpg,.png" max-size="500kb" multiple></fff-file-uploader>
    </fff-component-example>
    <fff-component-code .code=${exampleCode}></fff-component-code>

    <fff-component-props .props=${componentProps}></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-section
      heading="AttachmentItemList"
      description="미리보기가 의미 있는 이미지는 썸네일로, 그 외 파일은 유형과 크기로 표현합니다."
    >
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
    </fff-component-section>

    <fff-component-section
      heading="Drag and Drop Area"
      description="파일을 끌어다 놓아 첨부하는 영역입니다. 끌어다 놓기 어려운 환경에서는 영역을 눌러 고릅니다."
      .code=${dropAreaCode}
    >
      <fff-drop-area
        accept=".jpg,.png"
        description="JPG, PNG"
        multiple
        @change=${handleDropAreaChange}
      ></fff-drop-area>
      <div aria-live="polite"></div>
    </fff-component-section>

    <fff-component-props .props=${dropAreaProps}></fff-component-props>

    <fff-component-related .items=${relatedComponents}></fff-component-related>

    <fff-component-references .items=${componentReferences}></fff-component-references>

    <fff-component-pager></fff-component-pager>
  </fff-main>
`

renderPage(main)
