import '@/components/common'
import { html } from 'lit'

import type { OptionItem } from '@/types'

import { code } from '@/components/domains/component'
import '@/components/domains/ui-placeholder'

const genreOptions: OptionItem[] = [
  { label: '전체', value: 'all' },
  { label: '드라마', value: 'drama' },
  { label: '코미디', value: 'comedy' },
  { label: '다큐멘터리', value: 'documentary' },
]

export const listPanel = html`
  <fff-tab-panel value="list">
    <fff-content-section-list>
      <fff-paragraph-group>
        <fff-paragraph>
          목록을 훑다가 범위를 좁히고, 순서와 보기 방식을 바꾸고, 남은 항목을 이어서 보는
          흐름입니다. 조작이 목록 곁에 모여 있고 바꾼 결과가 같은 목록에 바로 나타나므로, 사용자는
          화면을 벗어나지 않고 찾는 항목에 가까워집니다.
        </fff-paragraph>
        <fff-text-list
          variant="check"
          .texts=${[
            '조작의 결과는 같은 목록에 바로 반영한다. 조작을 누른 뒤 다른 화면으로 넘어가면 사용자가 무엇을 바꿨는지 잃고 되돌아와야 한다',
          ]}
        ></fff-text-list>
      </fff-paragraph-group>

      <fff-content-section
        heading-level="3"
        heading="목록 조작"
        .texts=${[
          '범위·순서·보기 방식을 서로 다른 조작으로 나눈다. 세 가지가 각각 다른 것을 바꾸므로, 사용자는 원하는 변화를 한 가지씩 골라 얻는다',
          html`
            필터는 선택지를 모두 보여 주고 정렬은 현재 값만 보여 준다. 정렬 목록까지 펼쳐 두면
            조작이 목록보다 먼저 눈에 들어와, 사용자가 목록에 닿기 전에 시선이 걸린다.
            ${code('fff-sort-selector')}가 이 규칙을 담당한다
          `,
          '필터를 적용하면 남은 결과의 개수를 함께 알린다. 걸러진 뒤 몇 개가 남았는지 알아야 사용자가 범위를 더 좁힐지 넓힐지 판단한다',
        ]}
      >
        <fff-component-example>
          <fff-flex direction="column" gap="4">
            <fff-filter-button-group
              aria-label="장르"
              mode="single"
              .values=${['all']}
              .options=${genreOptions}
            ></fff-filter-button-group>
            <fff-flex align-items="center" justify-content="space-between" gap="2">
              <fff-paragraph role="status" size="small" color="light">24 작품</fff-paragraph>
              <fff-flex align-items="center" gap="2">
                <fff-view-mode-switcher></fff-view-mode-switcher>
                <fff-sort-selector></fff-sort-selector>
              </fff-flex>
            </fff-flex>
            <fff-grid columns="3">
              <fff-ui-placeholder></fff-ui-placeholder>
              <fff-ui-placeholder></fff-ui-placeholder>
              <fff-ui-placeholder></fff-ui-placeholder>
            </fff-grid>
          </fff-flex>
        </fff-component-example>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="남은 항목 보기"
        .texts=${[
          '더 볼 항목이 없으면 더 불러오기 버튼을 없앤다. 눌러도 달라지는 것이 없는 버튼이 남으면 사용자가 목록의 끝에 닿았는지 알 수 없다',
        ]}
      >
        <fff-grid columns="2" gap="6">
          <fff-figure-card
            description="다음 항목을 같은 목록에 이어 붙입니다. 사용자는 읽던 자리를 잃지 않고 계속 훑습니다."
          >
            <fff-show-more-button slot="figure"></fff-show-more-button>
            <fff-code-tag slot="tags">fff-show-more-button</fff-code-tag>
          </fff-figure-card>
          <fff-figure-card
            description="첫 페이지와 마지막 페이지 번호로 전체 분량을 보여 줍니다. 사용자는 얼마나 남았는지 가늠하고 원하는 위치로 바로 이동합니다."
          >
            <fff-pagination slot="figure" current-page="7" page-count="50"></fff-pagination>
            <fff-code-tag slot="tags">fff-pagination</fff-code-tag>
          </fff-figure-card>
        </fff-grid>
      </fff-content-section>

      <fff-content-section
        heading-level="3"
        heading="접근성"
        .texts=${[
          html`
            필터 묶음에는 무엇을 거르는지 이름을 준다. ${code('aria-label')}로 "장르"처럼 붙이면
            스크린리더 사용자가 이 버튼들이 어떤 기준의 선택지인지 안다
          `,
          html`
            필터의 선택 상태는 소리로도 전한다. 각 버튼이 ${code('aria-pressed')}로 눌림 여부를
            알리므로, 색이나 체크 표시를 볼 수 없어도 어떤 범위가 적용됐는지 안다
          `,
          html`
            아이콘만 있는 보기 전환 버튼에는 "그리드 보기"·"목록 보기"처럼 이름을 준다. 아이콘은
            소리로 읽히지 않으므로 이름이 없으면 무엇을 바꾸는 버튼인지 알 수 없다
          `,
          html`
            결과 개수는 ${code('role="status"')}로 알린다. 필터를 바꿔 개수가 달라져도 포커스는
            필터에 있으므로, 스크린리더 사용자는 개수가 바뀐 것을 따로 읽어 주지 않으면 조작의
            결과를 알 수 없다
          `,
          html`
            페이지 이동은 이름을 가진 내비게이션으로 감싼다. ${code('fff-pagination')}은
            ${code('nav')}에 이름을 주고 이전·다음 버튼의 이름을 "이전 페이지로 이동"처럼 목적지까지
            알려 준다
          `,
        ]}
      ></fff-content-section>
    </fff-content-section-list>
  </fff-tab-panel>
`
