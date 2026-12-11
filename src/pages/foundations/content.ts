import { html, type TemplateResult } from 'lit'

import type { IconSpecimenRole } from '@/components/domains/component'

import { ICON_CATALOG } from '@/components/common'
import { code } from '@/components/domains/component'
import { renderPage } from '@/components/layouts/base-layouts'

/** 한 카드로 묶어 보여 줄 짝. 뜻이 서로 맞서는 역할은 나란히 놓아야 대비가 읽힌다. */
const ROLE_PAIRS = [
  ['GRID_VIEW', 'LIST_VIEW'],
  ['HIDE', 'VIEW'],
  ['LIGHT_MODE', 'DARK_MODE'],
  ['COPY', 'COPY_SUCCESS'],
  ['BACK', 'FORWARD'],
  ['PREVIOUS', 'NEXT'],
  ['SCROLL_TOP', 'SCROLL_BOTTOM'],
  ['BOOKMARK', 'BOOKMARK_SELECTED'],
  ['FAVORITE', 'FAVORITE_SELECTED'],
  ['LIKE', 'LIKE_SELECTED'],
  ['TREND_UP', 'TREND_DOWN'],
]

/** 카테고리의 역할을 카드 단위로 묶는다. 짝의 뒤쪽 역할은 앞쪽 카드에 합쳐진다. */
const groupRoles = (icons: Record<string, string>) => {
  const paired = new Set(ROLE_PAIRS.flat())

  return Object.entries(icons)
    .filter(([role]) => !paired.has(role) || ROLE_PAIRS.some(([first]) => first === role))
    .map(([role, name]): IconSpecimenRole[] => {
      const pair = ROLE_PAIRS.find(([first]) => first === role)
      if (!pair) return [{ role, name }]

      return pair.map(pairRole => ({ role: pairRole, name: icons[pairRole] }))
    })
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const renderIconCatalog = () =>
  Object.entries(ICON_CATALOG)
    .filter(([, icons]) => Object.keys(icons).length > 0)
    .map(
      ([category, icons]) => html`
        <fff-content-section heading-level="4" heading=${capitalize(category)}>
          <fff-grid columns="6" column-min-width="4rem" gap="6">
            ${groupRoles(icons).map(
              roles => html`
                <fff-icon-specimen .roles=${roles}></fff-icon-specimen>
              `,
            )}
          </fff-grid>
        </fff-content-section>
      `,
    )

/** 그 밖의 선택 그룹이 따르는 키. 키마다 다른 색 태그로 나타낸다. */
/** 이름이 어디서 어떻게 전해지는지를 보여 주는 카드. 도형은 실제 컴포넌트로 보인다. */
const nameCards: {
  figure: TemplateResult
  tags: { text: string; tone: 'blue' | 'yellow' }[]
  description: string
}[] = [
  {
    figure: html`
      <fff-icon-button icon="arrow-right" aria-label="다음"></fff-icon-button>
    `,
    tags: [{ text: 'aria-label', tone: 'blue' }],
    description:
      '화면에 글자가 없어도 버튼의 이름을 들을 수 있게 한다. 이름이 없으면 무엇을 하는 버튼인지 알 수 없다',
  },
  {
    figure: html`
      <fff-toggle-button-group
        aria-label="텍스트 정렬"
        value="center"
        .options=${[
          { value: 'left', label: '왼쪽' },
          { value: 'center', label: '가운데' },
          { value: 'right', label: '오른쪽' },
        ]}
      ></fff-toggle-button-group>
    `,
    tags: [{ text: 'aria-label', tone: 'blue' }],
    description:
      "묶음 전체에는 항상 이름을 준다. 이름이 없으면 '왼쪽·가운데·오른쪽'만 들려 무엇을 고르는지 알 수 없다",
  },
  {
    figure: html`
      <fff-toggle-button-group
        hidden-label
        value="grid"
        .options=${[
          { value: 'grid', icon: 'grid', label: 'Grid view' },
          { value: 'list', icon: 'list', label: 'List view' },
        ]}
      ></fff-toggle-button-group>
    `,
    tags: [
      { text: 'hidden-label', tone: 'blue' },
      { text: 'aria-label', tone: 'blue' },
    ],
    description:
      '아이콘만 보여줄 때는 hidden-label을 켜면 label이 화면 텍스트 대신 aria-label로 옮겨진다',
  },
  {
    figure: html`
      <fff-toggle-button-group
        value="grid"
        .options=${[
          { value: 'grid', label: 'Grid' },
          { value: 'list', label: 'List' },
        ]}
      ></fff-toggle-button-group>
    `,
    tags: [
      { text: 'aria-pressed', tone: 'yellow' },
      { text: 'checked', tone: 'yellow' },
      { text: 'aria-selected', tone: 'yellow' },
    ],
    description: '레이블에는 선택지 이름만 쓴다. 선택 여부는 이 속성이 전달한다',
  },
]

const POPUP_TONES = {
  Modal: 'orange',
  'Non-modal': 'green',
} as const

/** 팝업 종류별로 포커스가 어떻게 움직이는지. */
const popupKinds: { kind: keyof typeof POPUP_TONES; description: TemplateResult }[] = [
  {
    kind: 'Modal',
    description: html`
      뒤 화면을 막고 사용자를 overlay 안에 둔다. 열 때 포커스를 overlay 안으로 옮기고, 닫을 때 열기
      직전 자리로 되돌린다. 포커스가 밖에 남으면 키보드·스크린리더 사용자는 overlay가 열린 줄 모르고
      뒤 화면을 헤매며, 되돌리지 않으면 닫힌 overlay에 포커스가 남아 사라진다
    `,
  },
  {
    kind: 'Non-modal',
    description: html`
      뒤 화면과 계속 상호작용할 수 있다. 열고 닫을 때의 포커스는 모달과 같게 옮기되, 바깥을 눌러
      닫을 때는 눌린 요소의 포커스를 유지한다. 눌린 요소가 이미 포커스를 받았는데 트리거로 되돌리면
      사용자가 방금 고른 곳에서 포커스를 빼앗는다
    `,
  },
]

const popupComponents: { name: string; kind: keyof typeof POPUP_TONES }[] = [
  { name: 'fff-dialog', kind: 'Modal' },
  { name: 'fff-sheet', kind: 'Modal' },
  { name: 'fff-popover', kind: 'Non-modal' },
]

const KEY_TONES = {
  'Tab Key': 'purple',
  'Enter·Space Key': 'pink',
  'Arrow Keys': 'cyan',
} as const

/** 각 키가 선택 그룹에서 하는 일. */
const keyLegend: { key: keyof typeof KEY_TONES; description: TemplateResult }[] = [
  {
    key: 'Tab Key',
    description: html`
      그룹에 한 번만 들어오고, 선택된 항목에 포커스가 놓인다. 항목 사이는 Arrow Keys로 옮기며
      ${code('RovingFocusController')}가 이 동작을 맡는다
    `,
  },
  {
    key: 'Arrow Keys',
    description: html`
      항목 사이로 포커스를 옮긴다. 끝 항목에서 더 눌러도 멈추지만 탭과 라디오 그룹은 반대편 끝으로
      이어진다. 탭과 라디오 그룹에서는 포커스를 옮기는 것이 곧 선택이다
    `,
  },
  {
    key: 'Enter·Space Key',
    description: html`
      포커스가 놓인 버튼을 눌러 선택을 확정한다. 포커스를 옮긴 뒤 버튼을 눌러 선택하는 탭만 쓴다
    `,
  },
]

const groupKeys: { name: string; keys: (keyof typeof KEY_TONES)[] }[] = [
  { name: 'fff-toggle-button-group', keys: ['Tab Key', 'Enter·Space Key'] },
  { name: 'fff-filter-button-group', keys: ['Tab Key', 'Enter·Space Key'] },
  { name: 'fff-menu-item-group', keys: ['Tab Key'] },
  { name: 'fff-select', keys: ['Tab Key'] },
]

const menuRoleRows = html`
  <tr>
    <th scope="row"><fff-code-tag>menu</fff-code-tag></th>
    <td>
      <fff-code-tag>menuitem</fff-code-tag>
      <fff-code-tag>menuitemcheckbox</fff-code-tag>
    </td>
    <td>그룹에 한 번만 들어온다</td>
    <td>항목 사이를 옮기고, 끝에서 멈춘다</td>
    <td>fff-menu-item-group, fff-menu-item-checkbox-group</td>
  </tr>
  <tr>
    <th scope="row"><fff-code-tag>radiogroup</fff-code-tag></th>
    <td><fff-code-tag>radio</fff-code-tag></td>
    <td>선택된 항목으로 들어온다</td>
    <td>항목을 옮기면 곧 선택되고, 끝에서 반대편으로 이어진다</td>
    <td>fff-menu-item-radio-group</td>
  </tr>
  <tr>
    <th scope="row"><fff-code-tag>group</fff-code-tag></th>
    <td><fff-code-tag>checkbox</fff-code-tag></td>
    <td>항목마다 멈춘다</td>
    <td>없다. Space로 켜고 끈다</td>
    <td>fff-checkbox-group</td>
  </tr>
  <tr>
    <th scope="row"><fff-code-tag>list</fff-code-tag></th>
    <td><fff-code-tag>listitem</fff-code-tag></td>
    <td>안의 링크·버튼마다 멈춘다</td>
    <td>없다</td>
    <td>사이트 내비게이션</td>
  </tr>
`

const terms = [
  {
    term: 'Message',
    meaning: '사용자의 관점에서 다음에 할 일을 알려주는 문구',
    example: '"확인 후 진행해주세요"',
  },
  {
    term: 'Description',
    meaning: '시스템을 주어로 대상이 무엇을 하는지 서술하는 설명',
    example: '"이 컴포넌트는 ~를 수행합니다"',
  },
  {
    term: 'Label',
    meaning:
      '대상을 가리키는 이름. 화면에서의 위치가 아니라 대상이 이미 갖고 있는 이름을 그대로 쓰고, 추가 설명은 description으로 나눈다',
    example: '목록 행의 사람 이름, 설정 항목의 이름',
  },
  {
    term: 'Heading',
    meaning: '구획·표면·메시지의 제목. 아래에 오는 내용을 한 구로 가리킨다',
    example: '섹션 제목, 다이얼로그 제목',
  },
  {
    term: 'Placeholder',
    meaning: '값을 입력하기 전 필드 안에 보이는 안내',
    example: '"컴포넌트, 패턴을 검색하세요"',
  },
  {
    term: 'Validation text',
    meaning: '입력값이 규칙을 어긴 이유를 필드 아래에서 알리는 문구',
    example: '"이미 등록된 이메일입니다."',
  },
]

/** 용어의 뜻은 description으로, 예는 figure로, 용어 이름은 code-tag로 단다. */
const renderTermCard = ({ term, meaning, example }: (typeof terms)[number]) => html`
  <fff-figure-card description=${meaning}>
    <fff-paragraph slot="figure">${example}</fff-paragraph>
    <fff-code-tag slot="tags">${term}</fff-code-tag>
  </fff-figure-card>
`

/** 같은 규칙의 맞는 예와 틀린 예를 한 쌍의 카드로 보인다. */
const renderDoDontPair = (
  doCard: { description: string; figure: TemplateResult },
  dontCard: { description: string; figure: TemplateResult },
) => html`
  <fff-grid columns="2" column-min-width="16rem" gap="6">
    <fff-figure-card description=${doCard.description}>
      ${doCard.figure}
      <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
    </fff-figure-card>
    <fff-figure-card description=${dontCard.description}>
      ${dontCard.figure}
      <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
    </fff-figure-card>
  </fff-grid>
`

const main = html`
  <fff-main>
    <fff-page-header
      heading="Content"
      description="텍스트의 이름과 어조, 아이콘의 뜻을 정합니다. 훑어 읽는 콘텐츠를 한 곳에서 정하므로, 사용자는 어디서든 같은 말과 기호를 같은 뜻으로 읽습니다."
    ></fff-page-header>

    <fff-page-body>
      <fff-tab-list
        value="writing"
        variant="text"
        search-param="tab"
        .tabs=${[
          { value: 'writing', label: 'Writing' },
          { value: 'iconography', label: 'Iconography' },
          { value: 'accessibility', label: 'Accessibility' },
        ]}
      ></fff-tab-list>

      <fff-tab-panel value="writing">
        <fff-content-section-list>
          <fff-content-section heading-level="3" heading="콜 투 액션">
            <fff-content-section-list size="small">
              <fff-content-section heading-level="4" heading="제목과 같은 동사 쓰기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card
                    description="트리거 버튼 레이블은 다이얼로그 제목의 동사와 페어링합니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center" gap="2">
                      <fff-heading level="5">저장하지 않고 나갈까요?</fff-heading>
                      <fff-button>나가기</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="버튼과 제목의 동사가 다르면 무엇이 열릴지 다시 해석해야 합니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center" gap="2">
                      <fff-heading level="5">저장하지 않고 나갈까요?</fff-heading>
                      <fff-button>닫기</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
              <fff-content-section heading-level="4" heading="결과를 예측할 수 있게 쓰기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card description="실행 결과를 예측할 수 있는 레이블을 씁니다.">
                    <fff-flex slot="figure" align-items="center" gap="3">
                      <fff-button>장바구니에 담기</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="레이블만으로 결과가 전해지지 않으면 눌러 보기 전에는 알 수 없습니다."
                  >
                    <fff-flex slot="figure" align-items="center" gap="3">
                      <fff-button>확인</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
              <fff-content-section heading-level="4" heading="긍정문으로 묻기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card
                    description="질문은 긍정문으로 묻고, 실행 레이블은 사용자 시점의 동사로 씁니다."
                  >
                    <fff-flex slot="figure" align-items="center" gap="3">
                      <fff-heading level="5">변경 사항을 저장할까요?</fff-heading>
                      <fff-button>저장</fff-button>
                      <fff-button>취소</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="부정어 질문에 예·아니오로 답하게 하면 어느 쪽이 실행인지 헷갈립니다."
                  >
                    <fff-flex slot="figure" align-items="center" gap="3">
                      <fff-heading level="5">저장하지 않고 나갈까요?</fff-heading>
                      <fff-button>예</fff-button>
                      <fff-button>아니오</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
              <fff-content-section heading-level="4" heading="사용자 관점으로 이름 짓기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card
                    description="사용자가 하는 일의 관점에서 받는 쪽으로 이름 짓습니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center">
                      <fff-caption>쿠폰</fff-caption>
                      <fff-button>받기</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="시스템이 하는 일의 관점에서 보내는 쪽으로 이름 지으면 사용자가 하는 일이 가려집니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center">
                      <fff-caption>쿠폰</fff-caption>
                      <fff-button>보내기</fff-button>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
            </fff-content-section-list>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="분류명">
            <fff-content-section-list size="small">
              <fff-content-section heading-level="4" heading="나열되는 값은 태그로 나누기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card
                    description="나열되는 값은 tag로 끊어, 훑는 것만으로 구분됩니다."
                  >
                    <fff-keyword-tag-group
                      slot="figure"
                      .keywords=${['무선', '블루투스', '방수']}
                    ></fff-keyword-tag-group>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="문장·쉼표·슬래시로 이으면 값의 경계가 흐려져 하나씩 읽어야 구분됩니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center" gap="1">
                      <fff-paragraph>무선이고 블루투스를 지원하며 방수가 됩니다</fff-paragraph>
                      <fff-paragraph>무선, 블루투스, 방수</fff-paragraph>
                      <fff-paragraph>무선/블루투스/방수</fff-paragraph>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
              <fff-content-section heading-level="4" heading="분류명은 제목 위 캡션으로 나누기">
                <fff-grid columns="2" column-min-width="16rem" gap="6">
                  <fff-figure-card
                    description="분류명은 제목 위 캡션으로 나눠, 제목만 훑어도 핵심이 보입니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center">
                      <fff-caption>결제</fff-caption>
                      <fff-heading level="4">카드 간편결제</fff-heading>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="green">Do</fff-code-tag>
                  </fff-figure-card>

                  <fff-figure-card
                    description="대시나 괄호로 이으면 두 이름이 한 덩어리로 읽혀 핵심이 묻힙니다."
                  >
                    <fff-flex slot="figure" direction="column" align-items="center" gap="1">
                      <fff-heading level="4">결제 - 카드 간편결제</fff-heading>
                      <fff-heading level="4">카드 간편결제 (결제)</fff-heading>
                    </fff-flex>
                    <fff-code-tag slot="tags" tone="red">Don't</fff-code-tag>
                  </fff-figure-card>
                </fff-grid>
              </fff-content-section>
            </fff-content-section-list>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="제목"
            .texts=${[
              '텍스트는 짧게 유지하고 훑어볼 수 있는 덩어리로 나눈다. 간결한 문구는 사용자가 서비스를 이해하고 다룰 수 있다는 신뢰를 만든다',
              '태그라인의 행갈이는 작성 단계에서 정한다. 글자 또는 단어의 수를 제한하고 개행 조건을 정의해, 작은 화면에서도 인상을 남긴다',
            ]}
          >
            <fff-component-notice heading="잘린 제목의 전체를 보여주는 방법을 정한다">
              폴더블·워치처럼 화면이 점점 작아져 제목이 잘릴 수 있다. 자를지 여부를 정하는 시대는
              지났다. 잘렸을 때 사용자가 전체 제목을 확인하는 방법이 필요하다.
            </fff-component-notice>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="용어"
            description="단어(word) → 구(phrase) → 문장(sentence) → 문단(paragraph)"
          >
            <fff-grid columns="3" column-min-width="16rem" gap="6">
              ${terms.map(renderTermCard)}
            </fff-grid>
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="iconography">
        <fff-content-section-list>
          <fff-content-section-list>
            <fff-paragraph>
              아이콘은 장식으로 쓰지 않습니다. 좁은 공간에서 레이블을 대신하거나 인접한 시각 정보
              더미에서 상태와 행동 가능성을 분명히 할 때 사용합니다.
            </fff-paragraph>

            <fff-content-section
              heading-level="3"
              heading="하나의 아이콘, 하나의 의미"
              description="같은 아이콘을 맥락마다 다른 뜻으로 재사용하지 않습니다. 의미가 흔들리면 사용자가 매번 다시 해석해야 합니다."
            >
              ${renderDoDontPair(
                {
                  description: '뜻마다 아이콘을 하나씩 정해, 어디서나 같은 아이콘으로 나타냅니다.',
                  figure: html`
                    <fff-button-group slot="figure">
                      <fff-icon-button icon="heart" aria-label="좋아요"></fff-icon-button>
                      <fff-icon-button icon="bookmark" aria-label="보관"></fff-icon-button>
                      <fff-icon-button icon="star" aria-label="즐겨찾기"></fff-icon-button>
                    </fff-button-group>
                  `,
                },
                {
                  description:
                    '같은 하트를 좋아요와 보관에 함께 쓰면 누를 때마다 뜻을 다시 해석해야 합니다.',
                  figure: html`
                    <fff-button-group slot="figure">
                      <fff-icon-button icon="heart" aria-label="좋아요"></fff-icon-button>
                      <fff-icon-button icon="heart" aria-label="보관"></fff-icon-button>
                    </fff-button-group>
                  `,
                },
              )}
            </fff-content-section>

            <fff-content-section
              heading-level="3"
              heading="중복 표현하지 않기"
              description="보이는 레이블이 이미 가리키는 것을 아이콘으로 되풀이하지 않습니다. 남는 아이콘은 뜻을 지니면 대체 텍스트를 주고, 순수한 장식이면 접근성 트리에서 숨깁니다."
            >
              ${renderDoDontPair(
                {
                  description:
                    '레이블이 있으면 레이블만 두고, 아이콘만 남으면 대체 텍스트를 줍니다.',
                  figure: html`
                    <fff-button-group slot="figure">
                      <fff-button>삭제</fff-button>
                      <fff-icon-button icon="trash" aria-label="삭제"></fff-icon-button>
                    </fff-button-group>
                  `,
                },
                {
                  description:
                    '레이블이 가리키는 것을 아이콘으로 되풀이하면 같은 뜻을 두 번 읽게 됩니다.',
                  figure: html`
                    <fff-button-group slot="figure">
                      <fff-button icon="trash">삭제</fff-button>
                    </fff-button-group>
                  `,
                },
              )}
            </fff-content-section>

            <fff-content-section
              heading-level="3"
              heading="장식적인 용도로 쓰지 않기"
              description="형제 항목 목록에서 대비가 필요하거나 사용자의 실수를 막을 수 있을 때 아이콘을 사용합니다."
            >
              ${renderDoDontPair(
                {
                  description:
                    '반복되는 항목은 서로 다른 아이콘으로 구분하고, 파괴적 항목은 실수를 막도록 드러냅니다.',
                  figure: html`
                    <fff-menu-item-group slot="figure" aria-label="계정 메뉴">
                      <fff-menu-item-action icon="person" label="프로필"></fff-menu-item-action>
                      <fff-menu-item-action icon="gear" label="설정"></fff-menu-item-action>
                      <fff-menu-item-action
                        icon="trash"
                        label="계정 삭제"
                        destructive
                      ></fff-menu-item-action>
                    </fff-menu-item-group>
                  `,
                },
                {
                  description:
                    '항목마다 같은 아이콘을 달면 구분에 도움이 되지 않고 장식에 그칩니다.',
                  figure: html`
                    <fff-menu-item-group slot="figure" aria-label="계정 메뉴">
                      <fff-menu-item-action icon="gift" label="프로필"></fff-menu-item-action>
                      <fff-menu-item-action icon="gift" label="설정"></fff-menu-item-action>
                      <fff-menu-item-action
                        icon="gift"
                        label="계정 삭제"
                        destructive
                      ></fff-menu-item-action>
                    </fff-menu-item-group>
                  `,
                },
              )}
            </fff-content-section>

            <fff-content-section
              heading-level="3"
              heading="널리 통용되는 기호 쓰기"
              description="낯선 기호는 사용자가 뜻을 매번 다시 해석해야 합니다."
            >
              ${renderDoDontPair(
                {
                  description: '검색은 돋보기처럼 누구나 아는 기호로 나타냅니다.',
                  figure: html`
                    <fff-icon-button slot="figure" icon="loop" aria-label="검색"></fff-icon-button>
                  `,
                },
                {
                  description: '낯선 기호는 뜻을 짐작할 수 없어 눌러 보기 전에는 알 수 없습니다.',
                  figure: html`
                    <fff-icon-button
                      slot="figure"
                      icon="eye-frame"
                      aria-label="검색"
                    ></fff-icon-button>
                  `,
                },
              )}
            </fff-content-section>
          </fff-content-section-list>

          <fff-content-section-list size="small">
            <fff-text-block
              level="3"
              heading="쓰이는 아이콘"
              description="역할은 icon-names.ts의 ICON_CATALOG 한 곳에서만 정의합니다. 아이콘이 필요한 곳은 이를 펼친 맵 ICON_NAMES에서 가져옵니다. 파일 이름은 ICON_NAMES를 거쳐 쓰고, 여러 역할이 같은 파일을 써도 역할마다 값을 따로 두며 역할이 갈라지면 그 역할의 값만 바꿉니다."
            ></fff-text-block>
            <fff-content-section-list>${renderIconCatalog()}</fff-content-section-list>
          </fff-content-section-list>
        </fff-content-section-list>
      </fff-tab-panel>

      <fff-tab-panel value="accessibility">
        <fff-content-section-list>
          <fff-content-section heading-level="3" heading="이름">
            <fff-grid columns="4" gap="6">
              ${nameCards.map(
                ({ figure, tags, description }) => html`
                  <fff-figure-card description=${description}>
                    <fff-flex slot="figure" align-items="center">${figure}</fff-flex>
                    ${tags.map(
                      ({ text, tone }) => html`
                        <fff-code-tag slot="tags" tone=${tone}>${text}</fff-code-tag>
                      `,
                    )}
                  </fff-figure-card>
                `,
              )}
            </fff-grid>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="list와 group">
            <fff-grid columns="2" column-min-width="16rem" gap="6">
              <fff-figure-card
                description="같은 종류의 항목을 나열할 때 쓰며, 스크린리더 사용자는 항목 수를 듣고 하나씩 옮겨 다닌다"
              >
                <fff-list-item-group slot="figure" gap="0">
                  <fff-list-item label="수줍이"></fff-list-item>
                  <fff-list-item label="김하늘"></fff-list-item>
                </fff-list-item-group>
                <fff-code-tag slot="tags">role="list"</fff-code-tag>
              </fff-figure-card>
              <fff-figure-card
                description="묶음 이름을 알아야 안의 항목을 이해할 때 이름과 함께 쓰며, 줄 이름이 없으면 role도 두지 않는다"
              >
                <fff-button-group slot="figure" role="group" aria-label="답변 평가">
                  <fff-button>좋음</fff-button>
                  <fff-button>나쁨</fff-button>
                </fff-button-group>
                <fff-code-tag slot="tags">role="group"</fff-code-tag>
                <fff-code-tag slot="tags" tone="blue">aria-label</fff-code-tag>
              </fff-figure-card>
            </fff-grid>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="팝업을 여는 트리거">
            <fff-content-section-list
              size="small"
              .texts=${[
                html`
                  트리거는 어떤 패널이 열리는지 미리 알린다. 누르기 전에 스크린리더가 열릴 패널을
                  안내해야, 사용자가 열린 뒤의 조작을 예상할 수 있다.
                `,
              ]}
            >
              <fff-grid columns="3" column-min-width="16rem" gap="6">
                <fff-figure-card description="메뉴를 여는 트리거는 menu로 둔다">
                  <fff-button slot="figure">더보기</fff-button>
                  <fff-code-tag slot="tags">aria-haspopup="menu"</fff-code-tag>
                </fff-figure-card>
                <fff-figure-card description="옵션 목록을 여는 트리거는 listbox로 둔다">
                  <fff-button slot="figure">정렬</fff-button>
                  <fff-code-tag slot="tags">aria-haspopup="listbox"</fff-code-tag>
                </fff-figure-card>
                <fff-figure-card
                  description="토글·슬라이더 같은 컨트롤을 넣은 패널은 menu·listbox 어느 쪽에도 맞지 않아, aria-haspopup을 빼고 열림 여부만 알린다"
                >
                  <fff-button slot="figure">설정</fff-button>
                  <fff-code-tag slot="tags">aria-expanded</fff-code-tag>
                </fff-figure-card>
              </fff-grid>
            </fff-content-section-list>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="팝업의 포커스">
            <fff-flex direction="column" gap="4">
              <fff-flex direction="column" gap="4">
                ${popupKinds.map(
                  ({ kind, description }) => html`
                    <fff-flex direction="column" align-items="flex-start" gap="1">
                      <fff-code-tag tone=${POPUP_TONES[kind]}>${kind}</fff-code-tag>
                      <fff-paragraph>${description}</fff-paragraph>
                    </fff-flex>
                  `,
                )}
              </fff-flex>
              <fff-flex direction="column" gap="2">
                ${popupComponents.map(
                  ({ name, kind }) => html`
                    <fff-tag-group>
                      <fff-code-tag>${name}</fff-code-tag>
                      <fff-code-tag tone=${POPUP_TONES[kind]}>${kind}</fff-code-tag>
                    </fff-tag-group>
                  `,
                )}
              </fff-flex>
            </fff-flex>
          </fff-content-section>

          <fff-content-section heading-level="3" heading="선택 그룹의 키보드">
            <fff-flex direction="column" gap="4">
              <fff-flex direction="column" gap="4">
                ${keyLegend.map(
                  ({ key, description }) => html`
                    <fff-flex direction="column" align-items="flex-start" gap="1">
                      <fff-code-tag tone=${KEY_TONES[key]}>${key}</fff-code-tag>
                      <fff-paragraph>${description}</fff-paragraph>
                    </fff-flex>
                  `,
                )}
              </fff-flex>
              <fff-flex direction="column" gap="2">
                ${groupKeys.map(
                  ({ name, keys }) => html`
                    <fff-tag-group>
                      <fff-code-tag>${name}</fff-code-tag>
                      ${keys.map(
                        key => html`
                          <fff-code-tag tone=${KEY_TONES[key]}>${key}</fff-code-tag>
                        `,
                      )}
                    </fff-tag-group>
                  `,
                )}
                <fff-tag-group>
                  <fff-code-tag>fff-tab-list</fff-code-tag>
                  <fff-code-tag tone="cyan">Arrow Keys</fff-code-tag>
                </fff-tag-group>
                <fff-tag-group>
                  <fff-code-tag>fff-menu-item-radio-group</fff-code-tag>
                  <fff-code-tag>radio</fff-code-tag>
                  <fff-code-tag tone="cyan">Arrow Keys</fff-code-tag>
                </fff-tag-group>
              </fff-flex>
            </fff-flex>
          </fff-content-section>

          <fff-content-section
            heading-level="3"
            heading="메뉴와 선택 그룹의 role"
            .texts=${[
              html`
                ${code('menuitemcheckbox')}는 ${code('menu')} 안에서만 쓰고, 밖에서는
                ${code('checkbox')}를 쓴다
              `,
              html`
                ${code('menu')}는 방향키로 항목을 옮기는 목록이다. 링크마다 Tab으로 지나가야 하는
                내비게이션은 ${code('list')}로 둔다
              `,
            ]}
          >
            <fff-table
              caption="목록 role별 항목 role과 키보드 동작"
              .rows=${menuRoleRows}
              .columns=${[
                { label: '그룹 role' },
                { label: '항목 role' },
                { label: 'Tab' },
                { label: '방향키' },
                { label: '사용처' },
              ]}
            ></fff-table>
          </fff-content-section>
        </fff-content-section-list>
      </fff-tab-panel>
    </fff-page-body>
  </fff-main>
`

renderPage(main)
