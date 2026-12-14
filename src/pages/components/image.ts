import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { componentPropsOf, renderComponentPage } from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'avatar.html', label: 'Avatar' },
  { href: 'surface.html', label: 'Surface' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://nextjs.org/docs/app/api-reference/components/image',
    label: 'Next.js - Image',
  },
  {
    href: 'https://atlassian.design/components/image/examples',
    label: 'Atlassian Design - Image',
  },
  {
    href: 'https://mantine.dev/core/image/',
    label: 'Mantine - Image',
  },
  {
    href: 'https://mui.com/material-ui/react-image-list/',
    label: 'MUI - Image List',
  },
]

const componentProps = componentPropsOf('fff-image')

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Representative',
    description:
      '콘텐츠의 성격을 대표하는 미리보기 이미지를 보여 줍니다. 무엇에 대한 콘텐츠인지 한눈에 알아볼 수 있어야 합니다.',
  },
  {
    heading: 'Interactive - action',
    description:
      '대표 이미지를 눌러 상세 페이지로 이동하거나, 이미지를 크게 보며 상세 정보를 확인합니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Image"
      description="콘텐츠의 성격을 대표하는 이미지나 미디어를 미리 보여 주는 컴포넌트입니다. 사용자는 콘텐츠를 열기 전에 무엇에 대한 것인지 알아볼 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="ratio"
        variant="pill"
        .tabs=${[
          { value: 'ratio', label: 'Ratio' },
          { value: 'caption', label: 'Caption' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="ratio">
        <fff-component-example full-width contained>
          <fff-grid columns="4" column-min-width="160px" gap="4">
            <fff-flex direction="column" gap="2">
              <fff-paragraph>1:1</fff-paragraph>
              <fff-image src="/src/images/temp.png" alt="멋진 풍경" ratio="1:1"></fff-image>
            </fff-flex>
            <fff-flex direction="column" gap="2">
              <fff-paragraph>4:3</fff-paragraph>
              <fff-image
                src="/src/images/temp.png"
                alt="멋진 풍경"
                ratio="4:3"
                href="/video/1025"
              ></fff-image>
            </fff-flex>
            <fff-flex direction="column" gap="2">
              <fff-paragraph>16:9</fff-paragraph>
              <fff-image src="/src/images/temp.png" alt="멋진 풍경" ratio="16:9"></fff-image>
            </fff-flex>
            <fff-flex direction="column" gap="2">
              <fff-paragraph>full</fff-paragraph>
              <fff-image src="/src/images/temp.png" alt="멋진 풍경" ratio="full"></fff-image>
            </fff-flex>
          </fff-grid>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="caption">
        <fff-component-example>
          <fff-image
            src="/src/images/temp.png"
            alt="노을 지는 협재 해변"
            ratio="16:9"
            caption="제주 협재 해변, 2024년 봄"
          ></fff-image>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-image']}
    ></fff-component-props>

    <fff-component-feature-list .features=${componentFeatures}></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="When to use"
        description="콘텐츠를 열기 전에 무엇에 대한 것인지 미리 보여 줄 때 사용합니다."
      ></fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="Behaviors"
        .texts=${['이미지를 불러오지 못하면 대체 이미지를 보인다.']}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="Screen reader">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>alt</fff-code-tag>
            <fff-paragraph>
              이미지가 전하는 내용을 적는다. 비워 두면 장식으로 읽히지 않으므로, 옆에 같은 내용이
              글로 있을 때만 비운다.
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
