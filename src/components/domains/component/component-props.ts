import { LitElement, html, nothing, type PropertyValues } from 'lit'
import { customElement, property } from 'lit/decorators.js'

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

const isComponentTag = (tag: string): tag is ComponentTag => tag in componentManifest

// manifest의 type은 `'a' | 'b' = 'a'` 꼴이라 따옴표를 벗겨 값으로 쓴다.
const unquote = (text = '') => text.trim().replace(/^'(.*)'$/, '$1')

const defaultValueOf = (tags: string[], name: string): [string, string][] => {
  const prop = tags
    .filter(isComponentTag)
    .flatMap(tag => componentManifest[tag])
    .find(item => item.name === name)
  if (!prop) return []

  const [, defaultText] = prop.type.split(' = ')
  return [[name, unquote(defaultText)]]
}

@customElement('fff-component-props')
export class ComponentProps extends LitElement {
  static styles = componentPropsStyles
  @property({ attribute: false }) props: ComponentPropItemData[] = []
  /** 공개 토큰을 prop 아래에 카드로 보여 줄 컴포넌트 태그. */
  @property({ attribute: false }) tokenElements: string[] = []
  /** 토큰 카드 맨 앞에 이름을 보여 줄 공유 스타일. */
  @property({ attribute: false }) tokenStyles: string[] = []
  /** 토큰 카드가 기본값 기준으로 값을 보여 줄 prop 이름. 기본값은 선언에서 읽는다. */
  @property({ attribute: false }) tokenStates: string[] = []
  /** 다른 면 안에 담길 때 자기 틀의 여백과 모서리를 없앤다. */
  @property({ type: Boolean, reflect: true }) flush = false
  private tokenState: Record<string, string> = {}

  protected willUpdate(changed: PropertyValues<this>) {
    if (!changed.has('tokenElements') && !changed.has('tokenStates')) return

    // 기본값도 reflect되는 속성이라, 기본값 기준이어야 카드가 실제로 먹은 값을 보여 준다.
    this.tokenState = Object.fromEntries(
      this.tokenStates.flatMap(name => defaultValueOf(this.tokenElements, name)),
    )
  }

  render() {
    return html`
      <section class="component-props component-content-frame">
        ${this.renderPropList()} ${this.renderTokens()}
      </section>
    `
  }

  private renderPropList() {
    if (!this.props.length) return nothing

    return html`
      <fff-component-collapse>
        <div class="component-props-list">${this.props.map(prop => this.renderPropItem(prop))}</div>
      </fff-component-collapse>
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
    if (!items.length && !this.tokenStyles.length) return nothing

    const styleItems = this.tokenStyles.map(
      name =>
        html`
          <fff-token-item key="styles" .styleName=${name}></fff-token-item>
        `,
    )

    return html`
      <div class="component-tokens">
        <fff-token-group aria-label="토큰">${styleItems}${items}</fff-token-group>
      </div>
    `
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
