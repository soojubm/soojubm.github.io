import { LitElement } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { html, literal, type StaticValue } from 'lit/static-html.js'

import {
  textStyles,
  type TextColor,
  type TextMaxLines,
  type TextSize,
  type TextWeight,
} from '@/components/common/text/text.styles'
import { resetStyles } from '@/stylesheets/shared.styles'

export type TextAs = 'span' | 'p' | 'strong' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

const TEXT_TAGS: Record<TextAs, StaticValue> = {
  span: literal`span`,
  p: literal`p`,
  strong: literal`strong`,
  h1: literal`h1`,
  h2: literal`h2`,
  h3: literal`h3`,
  h4: literal`h4`,
  h5: literal`h5`,
  h6: literal`h6`,
}

@customElement('fff-text')
export class Text extends LitElement {
  static styles = [resetStyles, textStyles]
  @property({ type: String }) as: TextAs = 'span'
  @property({ type: String, reflect: true }) size: TextSize = '14'
  @property({ type: String, reflect: true }) weight: TextWeight = 'medium'
  @property({ type: String, reflect: true }) color: TextColor = 'inherit'
  @property({ type: Boolean, reflect: true }) centered = false
  @property({ type: String, attribute: 'max-lines', reflect: true }) maxLines: TextMaxLines = ''

  render() {
    // 목록에 없는 값은 기본 태그로 그려 임의 태그가 만들어지지 않게 한다.
    const tag = TEXT_TAGS[this.as] ?? TEXT_TAGS.span
    // eslint-disable-next-line lit/binding-positions, lit/no-invalid-html -- lit/static-html의 태그 자리 바인딩이라 정상이다. 규칙이 일반 html 태그만 가정해 오탐한다.
    return html`<${tag}><slot></slot></${tag}>`
  }
}
