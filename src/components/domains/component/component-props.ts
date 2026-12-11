import { LitElement, html, nothing, type PropertyValues } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'

import type { OptionItem } from '@/types'

import '@/components/common'
import '@/components/domains/component/component-collapse'
import { componentPropsStyles } from '@/components/domains/component/component.styles'
import '@/components/domains/component/token-group'
import '@/components/domains/component/token-item'
import { hostTokenNames } from '@/components/domains/component/token-values'
import { componentManifest, type ComponentTag } from '@/generated/component-manifest'

export interface ComponentPropItemData {
  name: string
  type: string
  kind?: 'event'
  optional?: boolean
  /** 이 항목을 실제로 쓰는 컴포넌트 태그. 행 오른쪽에 태그로 보여 준다. */
  usedBy?: string[]
}

/**
 * 컴포넌트 선언(@property)에서 만든 prop 목록. 이름·타입·기본값을 문서에 손으로 옮겨 적지 않는다.
 * 선언이 바뀌면 npm run manifest로 다시 만든다. 이벤트·slot은 선언에서 읽을 수 없어 페이지가 덧붙인다.
 */
export const componentPropsOf = (tag: ComponentTag) => componentManifest[tag]

/** 계열이 함께 물려받는 prop(모든 태그에 같은 이름으로 있는 prop). 공통 prop을 한 번만 적을 때 쓴다. */
export const sharedPropsOf = (...tags: ComponentTag[]) =>
  componentManifest[tags[0]].filter(prop =>
    tags.every(tag => componentManifest[tag].some(({ name }) => name === prop.name)),
  )

/**
 * 부모 페이지에 함께 전시하는 sub-component의 prop. 이름 앞에 태그를 붙여 어느 요소의 prop인지 가른다.
 * written에 이미 적은 prop(sharedPropsOf 결과 등)을 주면 같은 이름은 빼고 그 태그가 더하는 것만 남긴다.
 */
export const subComponentPropsOf = (tag: ComponentTag, written: ComponentPropItemData[] = []) =>
  componentManifest[tag]
    .filter(prop => !written.some(({ name }) => name === prop.name))
    .map(prop => ({ ...prop, name: `${tag} ${prop.name}` }))

interface TokenStateOption {
  name: string
  options: OptionItem[]
  value: string
}

const isComponentTag = (tag: string): tag is ComponentTag => tag in componentManifest

// manifest의 type은 `'a' | 'b' = 'a'` 꼴이라 따옴표를 벗겨 값으로 쓴다.
const unquote = (text = '') => text.trim().replace(/^'(.*)'$/, '$1')

const tokenStateOf = (tags: string[], name: string): TokenStateOption | undefined => {
  const prop = tags
    .filter(isComponentTag)
    .flatMap(tag => componentManifest[tag])
    .find(item => item.name === name)
  if (!prop) return undefined

  const [typeText, defaultText] = prop.type.split(' = ')
  const values = typeText.split(' | ').map(value => unquote(value))
  const options = values.map(value => ({ value, label: value }))
  return { name, options, value: unquote(defaultText) }
}

@customElement('fff-component-props')
export class ComponentProps extends LitElement {
  static styles = componentPropsStyles
  @property({ attribute: false }) props: ComponentPropItemData[] = []
  /** 공개 토큰을 prop 아래에 카드로 보여 줄 컴포넌트 태그. */
  @property({ attribute: false }) tokenElements: string[] = []
  /** 토큰 카드 위에 토글로 두는 prop 이름. 값을 고르면 그 값에서 바뀌는 토큰이 하이라이트된다. 값과 기본값은 선언에서 읽는다. */
  @property({ attribute: false }) tokenStates: string[] = []
  /** 다른 면 안에 담길 때 자기 틀의 여백과 모서리를 없앤다. */
  @property({ type: Boolean, reflect: true }) flush = false
  @state() private tokenState: Record<string, string> = {}
  private tokenStateOptions: TokenStateOption[] = []

  protected willUpdate(changed: PropertyValues<this>) {
    if (!changed.has('tokenElements') && !changed.has('tokenStates')) return

    // 기본값도 reflect되는 속성이라, 토글은 기본값에서 시작해야 카드가 실제로 먹은 값을 보여 준다.
    this.tokenStateOptions = this.tokenStates.flatMap(
      name => tokenStateOf(this.tokenElements, name) ?? [],
    )
    this.tokenState = Object.fromEntries(
      this.tokenStateOptions.map(({ name, value }) => [name, value]),
    )
  }

  render() {
    return html`
      <section class="component-props component-content-frame">
        <fff-component-collapse>
          <div class="component-props-list">
            ${this.props.map(prop => this.renderPropItem(prop))}
          </div>
        </fff-component-collapse>
        ${this.renderTokens()}
      </section>
    `
  }

  private renderTokens() {
    const items = this.tokenElements.flatMap(tagName =>
      hostTokenNames(tagName).map(
        name =>
          html`
            <fff-token-item
              element=${tagName}
              key=${name}
              .state=${this.tokenState}
            ></fff-token-item>
          `,
      ),
    )
    if (!items.length) return nothing

    return html`
      <div class="component-tokens">
        ${this.renderTokenStates()}
        <fff-token-group aria-label="토큰">${items}</fff-token-group>
      </div>
    `
  }

  private renderTokenStates() {
    if (!this.tokenStateOptions.length) return nothing

    return html`
      <fff-toolbar aria-label="토큰 상태">
        ${this.tokenStateOptions.map(
          ({ name, options }) => html`
            <fff-toggle-button-group
              aria-label=${name}
              value=${this.tokenState[name]}
              .options=${options}
              @change=${(event: CustomEvent<{ value: string }>) =>
                this.handleTokenStateChange(name, event)}
            ></fff-toggle-button-group>
          `,
        )}
      </fff-toolbar>
    `
  }

  private handleTokenStateChange(name: string, event: CustomEvent<{ value: string }>) {
    // 토큰 카드만 바꾸는 문서 안의 상태라 페이지로 알리지 않는다.
    event.stopPropagation()

    this.tokenState = { ...this.tokenState, [name]: event.detail.value }
  }

  private renderPropItem({ name, type, kind, optional, usedBy = [] }: ComponentPropItemData) {
    const label = kind === 'event' ? `@${name}` : `${name}${optional ? '?' : ''}`
    // 기본값(` = x`)은 manifest의 type에 남겨 두고 표시에서만 뺀다.
    const [typeText] = type.split(' = ')
    const values = typeText.split(' | ')

    return html`
      <fff-tag-group>
        <fff-code-tag tone="blue">${label}</fff-code-tag>
        ${values.map(
          value =>
            html`
              <fff-code-tag>${value}</fff-code-tag>
            `,
        )}
        ${usedBy.map(
          tag =>
            html`
              <fff-code-tag tone="green">${tag}</fff-code-tag>
            `,
        )}
      </fff-tag-group>
    `
  }
}
