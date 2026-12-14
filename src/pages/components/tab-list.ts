import { html } from 'lit'

import type {
  ComponentFeatureItem,
  ComponentStateItem,
  ComponentPropItemData,
  ComponentReferenceItemData,
  ComponentRelatedItemData,
} from '@/components/domains/component'

import { ICON_NAMES } from '@/components/common'
import {
  componentPropsOf,
  subComponentPropsOf,
  renderComponentPage,
} from '@/components/domains/component'

const relatedComponents: ComponentRelatedItemData[] = [
  { href: 'pattern.html?tab=disclosure', label: 'Disclosure' },
  { href: 'top-bar.html', label: 'Top Bar' },
]

const componentReferences: ComponentReferenceItemData[] = [
  {
    href: 'https://developer.apple.com/documentation/swiftui/navigationstack',
    label: 'SwiftUI - NavigationStack',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/tab-views',
    label: 'Apple HIG - Tab Views',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/components/selection-and-input/segmented-controls/',
    label: 'Apple HIG - Segmented Controls',
  },
  { href: 'https://material.io/components/tabs', label: 'Material Design 2 - Tabs' },
  {
    href: 'https://m3.material.io/components/top-app-bar/overview',
    label: 'Material Design 3 - Top App Bar',
  },
  {
    href: 'https://m2.material.io/components/bottom-navigation',
    label: 'Material Design 2 - Bottom Navigation',
  },
  {
    href: 'https://m3.material.io/components/navigation-bar/overview',
    label: 'Material Design 3 - Navigation Bar',
  },
  {
    href: 'https://developer.apple.com/design/human-interface-guidelines/components/navigation-and-search/tab-bars',
    label: 'Apple HIG - Tab Bars',
  },
]

const componentProps: ComponentPropItemData[] = [
  ...componentPropsOf('fff-tab-list'),
  ...subComponentPropsOf('fff-tab-panel'),
  { name: 'change', type: 'CustomEvent detail: value', kind: 'event' },
]

const componentFeatures: ComponentFeatureItem[] = [
  {
    heading: 'Interactive - selection',
    description:
      '여러 탭 중 하나를 골라 그 내용을 봅니다. 페이지 링크, 콘텐츠 정렬, 콘텐츠 필터 또는 탭투스크롤로 사용하지 마세요.',
  },
  {
    heading: 'Glanceable',
    description: '최대 2단어를 넘지 않도록 작성하고 두 줄이 되지 않도록 작성합니다.',
  },
]

const tabItemsOf = (prefix: string, labels: string[]) =>
  labels.map((label, index) => ({ value: `${prefix}-${index}`, label }))

const productTabs = [
  '상품 정보',
  '상세 설명',
  '구매 후기',
  '상품 문의',
  '배송·교환·반품 안내',
  '판매자 정보',
]

const productTabItems = tabItemsOf('product', productTabs)

const settingsTabs = ['프로필', '계정 보안', '알림 설정', '개인정보 보호', '결제 수단', '연결된 앱']

const settingsTabItems = tabItemsOf('settings', settingsTabs)

const componentStates: ComponentStateItem[] = [
  {
    state: 'selected',
    description: '지금 보고 있는 탭을 표현하는 맥락에서 갖습니다.',
  },
]

const main = html`
  <fff-main>
    <fff-page-header
      heading="Tab List"
      description="한 페이지 안에서 같은 맥락의 콘텐츠 뷰를 전환하는 내비게이션입니다. 탭을 누르면 해당 뷰 하나만 보이고 선택된 탭이 표시되므로, 사용자는 페이지를 떠나지 않고 관련 정보 사이를 오가며 지금 어느 뷰를 보고 있는지 알 수 있습니다."
    ></fff-page-header>

    <fff-flex direction="column" gap="4">
      <fff-tab-list
        value="variant"
        variant="pill"
        .tabs=${[
          { value: 'variant', label: 'Variant' },
          { value: 'overflow', label: 'Overflow' },
        ]}
      ></fff-tab-list>
      <fff-tab-panel value="variant">
        <fff-component-example>
          <fff-flex direction="column" gap="3">
            <fff-tab-list
              value="daily"
              variant="pill"
              .tabs=${[
                { value: 'daily', label: '일간' },
                { value: 'weekly', label: '주간' },
                { value: 'monthly', label: '월간' },
              ]}
            ></fff-tab-list>

            <fff-tab-panel value="daily">
              <span aria-hidden="true">📅</span>
              오늘 생성된 데이터...
            </fff-tab-panel>
            <fff-tab-panel value="weekly">
              <span aria-hidden="true">🗓️</span>
              이번 주 누적 데이터...
            </fff-tab-panel>
            <fff-tab-panel value="monthly">
              <span aria-hidden="true">📊</span>
              이번 달 정산 데이터...
            </fff-tab-panel>
          </fff-flex>
          <fff-separator level="section"></fff-separator>
          <fff-flex direction="column" gap="3">
            <fff-tab-list
              value="posts"
              variant="text"
              .tabs=${[
                { value: 'posts', label: '게시글' },
                { value: 'comments', label: '댓글' },
                { value: 'bookmarks', label: '북마크' },
              ]}
            ></fff-tab-list>
            <fff-tab-panel value="posts">
              <span aria-hidden="true">📝</span>
              작성한 게시글...
            </fff-tab-panel>
            <fff-tab-panel value="comments">
              <span aria-hidden="true">💬</span>
              작성한 댓글...
            </fff-tab-panel>
            <fff-tab-panel value="bookmarks">
              <span aria-hidden="true">🔖</span>
              저장한 북마크...
            </fff-tab-panel>
          </fff-flex>
          <fff-separator level="section"></fff-separator>
          <fff-flex direction="column" gap="3">
            <fff-code-tag tone="orange">Duplicated</fff-code-tag>
            <fff-tab-list
              value="menu1"
              variant="line"
              .tabs=${[
                { value: 'menu1', label: '첫 번째 메뉴' },
                { value: 'menu2', label: '두 번째 메뉴' },
                { value: 'menu3', label: '세 번째 메뉴' },
              ]}
            ></fff-tab-list>

            <fff-tab-panel value="menu1">
              <span aria-hidden="true">🍎</span>
              1번 콘텐츠 영역입니다.
            </fff-tab-panel>
            <fff-tab-panel value="menu2">
              <span aria-hidden="true">🍌</span>
              2번 콘텐츠 영역입니다.
            </fff-tab-panel>
            <fff-tab-panel value="menu3">
              <span aria-hidden="true">🍇</span>
              3번 콘텐츠 영역입니다.
            </fff-tab-panel>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
      <fff-tab-panel value="overflow">
        <fff-component-example>
          <fff-flex direction="column" gap="4">
            <fff-flex direction="column" gap="3">
              <fff-tab-list
                value="product-0"
                variant="line"
                .tabs=${productTabItems}
              ></fff-tab-list>

              ${productTabs.map(
                (label, index) => html`
                  <fff-tab-panel value="product-${index}">${label} 영역입니다.</fff-tab-panel>
                `,
              )}
            </fff-flex>

            <fff-flex direction="column" gap="3">
              <fff-tab-list
                value="settings-0"
                variant="pill"
                .tabs=${settingsTabItems}
              ></fff-tab-list>

              ${settingsTabs.map(
                (label, index) => html`
                  <fff-tab-panel value="settings-${index}">${label} 설정 영역입니다.</fff-tab-panel>
                `,
              )}
            </fff-flex>
          </fff-flex>
        </fff-component-example>
      </fff-tab-panel>
    </fff-flex>

    <fff-component-props
      .props=${componentProps}
      .tokenElements=${['fff-tab-list', 'fff-tab']}
    ></fff-component-props>

    <fff-component-feature-list
      .features=${componentFeatures}
      .states=${componentStates}
    ></fff-component-feature-list>

    <fff-component-guide>
      <fff-content-section
        heading-level="3"
        heading="플로우 설계 패턴"
        description="탭은 6개 이내로 둡니다. 항목이 더 많으면 목록으로 나열하고, 항목을 눌러 다음 화면으로 넘어가게 합니다."
      >
        <fff-grid columns="1" gap="6">
          <fff-figure-card height="10rem">
            <fff-flex slot="figure" gap="4" style="width: 60%">
              <fff-surface
                variant="elevated"
                style="--surface-padding: var(--space-2); flex: 1; min-width: 0"
              >
                <fff-flex
                  direction="column"
                  justify-content="space-between"
                  gap="3"
                  style="height: 100%"
                >
                  <fff-flex direction="column" gap="1">
                    <fff-avatar variant="primary" size="32" icon=${ICON_NAMES.INFO}></fff-avatar>
                    <fff-text>상품 정보</fff-text>
                  </fff-flex>
                  <fff-icon name=${ICON_NAMES.NEXT} size="16"></fff-icon>
                </fff-flex>
              </fff-surface>
              <fff-surface
                variant="elevated"
                style="--surface-padding: var(--space-2); flex: 1; min-width: 0"
              >
                <fff-flex
                  direction="column"
                  justify-content="space-between"
                  gap="3"
                  style="height: 100%"
                >
                  <fff-flex direction="column" gap="1">
                    <fff-avatar
                      variant="primary"
                      size="32"
                      icon=${ICON_NAMES.DOCUMENT}
                    ></fff-avatar>
                    <fff-text>상세 설명</fff-text>
                  </fff-flex>
                  <fff-icon name=${ICON_NAMES.NEXT} size="16"></fff-icon>
                </fff-flex>
              </fff-surface>
              <fff-surface
                variant="elevated"
                style="--surface-padding: var(--space-2); flex: 1; min-width: 0"
              >
                <fff-flex
                  direction="column"
                  justify-content="space-between"
                  gap="3"
                  style="height: 100%"
                >
                  <fff-flex direction="column" gap="1">
                    <fff-avatar variant="primary" size="32" icon=${ICON_NAMES.COMMENT}></fff-avatar>
                    <fff-text>구매 후기</fff-text>
                  </fff-flex>
                  <fff-icon name=${ICON_NAMES.NEXT} size="16"></fff-icon>
                </fff-flex>
              </fff-surface>
            </fff-flex>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>
      <fff-content-section
        heading-level="3"
        heading="탭과 필터의 구분"
        description="탭은 다른 뷰로 넘어가는 내비게이션이라 한 단계로만 둡니다. 같은 목록을 거르는 카테고리와 패널 안의 하위 구분은 필터로 나눕니다."
      >
        <fff-grid columns="1" gap="6">
          <fff-figure-card height="10rem">
            <fff-flex slot="figure" direction="column" gap="3" style="width: 80%">
              <fff-tab-list
                value="flat-1"
                variant="line"
                .tabs=${[
                  { value: 'flat-1', label: '상품' },
                  { value: 'flat-2', label: '후기' },
                ]}
              ></fff-tab-list>
              <fff-tab-panel value="flat-1">
                <fff-filter-button-group
                  mode="single"
                  .values=${['top']}
                  .options=${[
                    { value: 'top', label: '상의' },
                    { value: 'bottom', label: '하의' },
                  ]}
                ></fff-filter-button-group>
              </fff-tab-panel>
              <fff-tab-panel value="flat-2">후기 영역입니다.</fff-tab-panel>
            </fff-flex>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>
      <fff-content-section
        heading-level="3"
        heading="탭 히스토리 및 상태 관리"
        description="페이지를 대표하는 탭은 선택 상태를 URL에 남깁니다. 탭 리스트에 search-param을 지정하면 선택한 탭이 URL에 담기고, 그 값으로 탭이 열립니다."
        .texts=${[
          '페이지를 대표하는 탭은 선택 상태를 URL에 남긴다. 새로고침하거나 링크를 공유해도 사용자가 보던 탭이 그대로 열린다',
          '탭 전환은 뒤로 가기 기록에 쌓지 않는다. 쌓이면 뒤로 갈 때 탭을 하나씩 거슬러 가느라 이전 페이지로 돌아가지 못한다',
          '문서 예제나 시트 안의 탭에는 쓰지 않는다',
        ]}
      ></fff-content-section>

      <fff-content-section heading-level="3" heading="접근성">
        <fff-flex direction="column" gap="4">
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Tab Key</fff-code-tag>
            <fff-paragraph>
              선택된 탭 하나에 들어오고 다시 누르면 탭 목록을 벗어나, 키보드 사용자는 탭을 모두
              지나지 않고 바로 내용으로 넘어간다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Arrow Keys</fff-code-tag>
            <fff-paragraph>
              좌우로 옮기면 그 탭이 바로 선택된다. 양 끝이 이어져 마지막 탭에서 첫 탭으로 바로
              돌아간다.
            </fff-paragraph>
          </fff-flex>
          <fff-flex gap="3" align-items="center">
            <fff-code-tag>Home·End Key</fff-code-tag>
            <fff-paragraph>첫 탭과 마지막 탭으로 바로 옮겨 선택한다.</fff-paragraph>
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
