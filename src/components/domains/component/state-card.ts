import { LitElement, css, html, nothing, type TemplateResult } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import '@/components/common'
import { ICON_NAMES } from '@/components/common'
import '@/components/domains/component/figure-card'
import '@/components/domains/component/token-group'
import '@/components/domains/component/token-item'

export type StateName =
  | 'hover'
  | 'focus'
  | 'active'
  | 'disabled'
  | 'pressed'
  | 'checked'
  | 'selected'
  | 'current'
  | 'warning'
  | 'error'
  | 'success'
  | 'idle'
  | 'pending'
  | 'resolved'
  | 'rejected'
  | 'empty'
  | 'entity'

type StateCardData = {
  state: StateName
  /** 특징 카드 제목에 상태 이름 대신 쓰는 이름. */
  label?: string
  selectors: string[]
  /** 같은 카드를 함께 쓰는 다른 상태 이름. 상태 태그와 같은 색으로 나란히 보인다. */
  aliases?: string[]
  description: string
  tokens: string[]
  note?: string
  /** 도형 대신 썸네일 안에 놓을 내용. */
  figure?: TemplateResult
  /** 이 상태를 화면에 드러내는 컴포넌트. */
  components?: string[]
}

const hoverPointer = html`
  <fff-icon class="hover-pointer" name=${ICON_NAMES.MOUSE_BUTTON}></fff-icon>
`

/** 조작 상태마다 그 상태의 토큰을 입힌 도형과 이름·선택자·설명을 한 카드로 보여 준다. */
const operationStates: StateCardData[] = [
  {
    state: 'hover',
    selectors: [':hover'],
    figure: hoverPointer,
    description: '포인터가 올라와 있음을 표시.',
    tokens: ['interaction-hover-background-color', 'interaction-hover-transform'],
  },
  {
    state: 'focus',
    selectors: [':focus', ':focus-visible'],
    tokens: ['interaction-focus-outline'],
    description: '키보드가 지금 이 요소에 있음을 표시. 포인터로 누른 요소에는 링이 남지 않습니다.',
  },
  {
    state: 'active',
    selectors: [':active'],
    description: '지금 누르고 있음을 표시.',
    tokens: ['interaction-active-background-color', 'interaction-active-shadow'],
  },
  {
    state: 'disabled',
    selectors: ['disabled', ':disabled'],
    description: '지금은 조작을 받지 않음을 표시.',
    tokens: ['interaction-disabled-opacity'],
  },
]

const selectedIndicator = html`
  <fff-selected-indicator selected></fff-selected-indicator>
`

const currentIndicator = html`
  <fff-current-indicator></fff-current-indicator>
`

const dataIcon = (name: string) => html`
  <fff-icon name=${name}></fff-icon>
`

const unimplementedBadge = html`
  <fff-code-tag class="unimplemented" size="small" tone="orange">unimplemented</fff-code-tag>
`

const semanticStates: StateCardData[] = [
  {
    state: 'warning',
    selectors: [],
    description: '진행 전에 사용자의 주의가 필요한 상태입니다.',
    figure: dataIcon(ICON_NAMES.WARNING),
    tokens: ['foreground-warning-color'],
  },
  {
    state: 'error',
    selectors: ['aria-invalid'],
    figure: dataIcon(ICON_NAMES.ERROR),
    description:
      '오류, 실패, 수정이 필요한 상태입니다. 입력값이 유효하지 않으면 aria-invalid로 표시합니다.',
    tokens: ['foreground-danger-color'],
  },
  {
    state: 'success',
    selectors: [],
    aliases: ['info', 'done'],
    figure: unimplementedBadge,
    description: '사용처가 없어 정의하지 않았습니다.',
    note: '성공은 방금 한 작업이 끝났다는 것을, 안내는 알아 두면 좋은 보조 정보를, 완료는 더 할 일이 남지 않았다는 것을 알립니다.',
    tokens: [],
  },
]

const dataStates: StateCardData[] = [
  {
    state: 'idle',
    selectors: [],
    description: '아무 요청도 하지 않은 대기·초기 상태입니다.',
    figure: dataIcon(ICON_NAMES.IDLE),
    tokens: [],
  },
  {
    state: 'pending',
    selectors: [],
    description: '데이터를 가져오는 중이며, 진행 중임을 보여 줍니다.',
    figure: dataIcon(ICON_NAMES.TIMER),
    components: ['fff-spinner'],
    tokens: [],
  },
  {
    state: 'resolved',
    selectors: [],
    description: '데이터를 성공적으로 가져와 정상 UI를 노출합니다.',
    figure: dataIcon(ICON_NAMES.SUCCESS),
    tokens: [],
  },
  {
    state: 'rejected',
    selectors: [],
    description: '데이터를 가져오지 못했습니다. 이유와 다시 시도를 제시합니다.',
    figure: dataIcon(ICON_NAMES.FAILURE),
    components: ['fff-result'],
    tokens: [],
  },
  {
    state: 'empty',
    selectors: [],
    description: '완료되었으나 데이터가 0건입니다. 빈 상태와 다음 행동을 제시합니다.',
    figure: dataIcon(ICON_NAMES.EMPTY),
    components: ['fff-result'],
    tokens: [],
  },
]

const statusDots = ['online', 'live', 'new', 'unread'].map(
  variant => html`
    <fff-status-dot variant=${variant}></fff-status-dot>
  `,
)

const entityStates: StateCardData[] = [
  {
    state: 'entity',
    label: '개체 상태',
    selectors: [],
    aliases: ['online', 'live', 'new', 'unread'],
    description: '사람이나 콘텐츠 같은 개체가 지금 어떤 상태에 있는지를 표시.',
    figure: html`
      ${statusDots}
    `,
    tokens: [],
  },
]

const resultStates: StateCardData[] = [
  {
    state: 'pressed',
    selectors: ['aria-pressed'],
    description:
      '토글 버튼이 눌려 켜진(toggled) 상태를 유지하고 있음을 표시. 단독 토글 버튼과 토글 버튼 그룹의 각 버튼에 모두 쓰입니다.',
    tokens: [],
  },
  {
    state: 'checked',
    selectors: ['aria-checked', 'checked'],
    description: '컨트롤의 on/off 값이 켜져 있음을 표시.',
    note: '눌러서 켜고 끄는 버튼은 Pressed, 값을 고르는 컨트롤은 Checked를 씁니다.',
    tokens: [],
  },
  {
    state: 'selected',
    figure: selectedIndicator,
    selectors: ['aria-selected'],
    components: ['fff-selected-indicator'],
    description: '목록에서 고른 항목임을 표시.',
    tokens: [],
  },
  {
    state: 'current',
    figure: currentIndicator,
    selectors: ['aria-current'],
    components: ['fff-current-indicator'],
    description: '같은 종류의 항목들 가운데 지금 위치한 항목임을 표시.',
    note: 'Current는 내비게이션의 현재 페이지뿐 아니라 단계, 날짜 등 어떤 UI에서든 지금 위치를 표시. 논리상 선택과 다르지만 UI 형태는 선택 상태와 같아 함께 둡니다.',
    tokens: [],
  },
]

export const stateFamilyNames = {
  operation: operationStates.map(({ state }) => state),
  result: resultStates.map(({ state }) => state),
  semantic: semanticStates.map(({ state }) => state),
  data: dataStates.map(({ state }) => state),
  entity: entityStates.map(({ state }) => state),
}

const stateCards = [
  ...operationStates,
  ...resultStates,
  ...semanticStates,
  ...dataStates,
  ...entityStates,
]

export const stateLabel = (state: StateName) =>
  stateCards.find(card => card.state === state)?.label ?? state

// 상태가 쓰는 토큰을 카드 안에 이름·값으로 보여 준다. 토큰이 없는 상태는 그리지 않는다.
export const renderStateTokens = (state: string, tokens: string[]) => {
  if (!tokens.length) return nothing

  return html`
    <fff-token-group aria-label=${`${state} tokens`}>
      ${tokens.map(
        key => html`
          <fff-token-item key=${key}></fff-token-item>
        `,
      )}
    </fff-token-group>
  `
}

@customElement('fff-state-card')
export class StateCard extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    /* 상태마다 그 상태의 토큰을 입힌 사각형 하나를 figure-card의 도형 칸 가운데에 그린다. */
    .state-figure {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-6);
    }

    .state-figure::before {
      content: '';
      width: var(--size-40);
      height: var(--size-40);
      border-radius: var(--border-radius);
      background: var(--background-base-color);
      box-shadow: inset 0 0 0 var(--border-width) var(--border-base-color);
    }

    /* 칸 바탕이 흰색이라 hover 배경 채움이 보이고, 떠오르는 lift도 함께 그린다. */
    .state-figure[data-state='hover']::before {
      background: var(--interaction-hover-background-color);
      transform: var(--interaction-hover-transform);
    }

    /* 포인터를 도형 위에 겹쳐, 도형 가운데에서 오른쪽 아래로 살짝 비켜 올려 둔다. */
    .hover-pointer {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(var(--space-1), var(--space-1));
    }

    .state-figure[data-state='focus']::before {
      outline: var(--interaction-focus-outline);
      outline-offset: var(--space-1);
    }

    .state-figure[data-state='active']::before {
      background: var(--interaction-active-background-color);
      box-shadow: var(--interaction-active-shadow);
    }

    /* 채운 면을 비활성 요소처럼 흐리게 둔다. */
    .state-figure[data-state='disabled']::before {
      background: var(--background-strong-color);
      opacity: var(--interaction-disabled-opacity);
    }

    .state-figure[data-state='pressed']::before,
    .state-figure[data-state='checked']::before,
    .state-figure[data-state='selected']::before,
    .state-figure[data-state='current']::before {
      background: var(--interaction-selected-background-color);
      box-shadow: inset 0 0 0 var(--border-width) var(--interaction-selected-border-color);
    }

    /* 의미 상태의 전경색은 글자·아이콘에 쓰는 색이라, 도형 칸 대신 아이콘에 입힌다. */
    .state-figure[data-state='warning']::before,
    .state-figure[data-state='error']::before {
      display: none;
    }

    .state-figure[data-state='warning'] {
      color: var(--foreground-warning-color);
    }

    .state-figure[data-state='error'] {
      color: var(--foreground-danger-color);
    }

    /* 미구현 상태는 도형 없이 배지만, 칸의 왼쪽 위 모서리에 띄운다. */
    .state-figure[data-state='success']::before {
      display: none;
    }

    .state-figure[data-state='success'] {
      align-self: stretch;
      flex: 1;
    }

    /* 도형 칸 전체를 차지해, 배지를 칸의 왼쪽 위 모서리에 띄운다. 칸의 위 여백(space-4)만큼 올린 뒤 왼쪽과 같은 space-3만큼 안쪽으로 들인다. */
    fff-text[slot='tags'] {
      font-family: var(--font-family-code);
    }

    .unimplemented {
      position: absolute;
      top: calc(var(--space-4) * -1 + var(--space-3));
      left: var(--space-3);
    }

    /* 데이터 상태와 개체 상태는 도형 칸 없이 아이콘이나 점만 보인다. */
    .state-figure[data-state='idle']::before,
    .state-figure[data-state='pending']::before,
    .state-figure[data-state='resolved']::before,
    .state-figure[data-state='rejected']::before,
    .state-figure[data-state='empty']::before,
    .state-figure[data-state='entity']::before {
      display: none;
    }
  `
  @property({ type: String }) state: StateName = 'hover'
  // 있으면 상태 이름·선택자 태그 대신 특징 카드처럼 제목 하나로 보인다.
  @property({ type: String }) heading = ''
  // 특징 카드(heading)에서 Foundations 설명 대신 컴포넌트가 쓴 설명을 보인다.
  @property({ type: String }) description = ''

  render() {
    const card = stateCards.find(({ state }) => state === this.state)
    if (!card) return nothing

    if (this.heading) return this.renderFeatureCard(card, this.description || card.description)

    return this.renderFoundationsCard(card)
  }

  // 특징 카드는 Foundations 상태의 이름과 그림만 가져오고, 선택자·토큰·구현 컴포넌트는 싣지 않는다.
  private renderFeatureCard({ state, figure }: StateCardData, description: string) {
    return html`
      <fff-figure-card description=${description}>
        <span class="state-figure" slot="figure" data-state=${state}>${figure}</span>
        ${this.renderHeading()}
      </fff-figure-card>
    `
  }

  private renderFoundationsCard({
    state,
    selectors,
    aliases = [],
    description,
    tokens,
    note,
    figure,
    components = [],
  }: StateCardData) {
    return html`
      <fff-figure-card description=${description}>
        <span class="state-figure" slot="figure" data-state=${state}>${figure}</span>
        ${this.renderStateTags(state, aliases, selectors)}
        ${components.map(
          component => html`
            <fff-code-tag slot="tags" tone="green">${component}</fff-code-tag>
          `,
        )}
        ${note
          ? html`
              <fff-caption>${note}</fff-caption>
            `
          : nothing}
        ${renderStateTokens(state, tokens)}
      </fff-figure-card>
    `
  }

  private renderHeading() {
    return html`
      <fff-text slot="tags" as="h3" size="14">${this.heading}</fff-text>
    `
  }

  private renderStateTags(state: string, aliases: string[], selectors: string[]) {
    return html`
      ${[state, ...aliases].map(
        name => html`
          <fff-code-tag slot="tags" tone="purple">${name}</fff-code-tag>
        `,
      )}
      ${selectors
        .filter(selector => selector !== state)
        .map(
          selector => html`
            <fff-code-tag slot="tags">${selector}</fff-code-tag>
          `,
        )}
    `
  }
}
