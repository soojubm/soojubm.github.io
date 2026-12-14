import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { unsafeHTML } from 'lit/directives/unsafe-html.js'
import * as Prism from 'prismjs'
import 'prismjs/components/prism-typescript'

import { codeBlockStyles } from '@/components/common/code-block/code-block.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import '@/components/common/icon-button/semantics/copy-button'

// Lit 바인딩 값(${...}, 한 단계 중첩까지)을 속성값으로 인식시킨다. 따옴표가 섞여 있으면 태그 전체가 매칭에서 빠진다.
const bindingValue = String.raw`\$\{(?:[^{}]|\{[^{}]*\})*\}`
const markupTag = (Prism.languages.markup as unknown as Record<string, unknown>).tag as {
  pattern: RegExp
  inside: Record<string, { pattern: RegExp }>
}
markupTag.pattern = new RegExp(
  markupTag.pattern.source.replace(`(?:"[^"]*"|`, `(?:${bindingValue}|"[^"]*"|`),
)
markupTag.inside['attr-value'].pattern = new RegExp(
  markupTag.inside['attr-value'].pattern.source.replace(
    `(?:"[^"]*"|`,
    `(?:${bindingValue}|"[^"]*"|`,
  ),
)

export type CodeBlockVariant = 'default' | 'plain'

@customElement('fff-code-block')
export class CodeBlock extends LitElement {
  static styles = [resetStyles, codeBlockStyles]
  @property({ type: String, reflect: true }) variant: CodeBlockVariant = 'default'
  @property({ type: String }) code = ''
  @property({ type: String }) language = 'markup'
  @property({ type: Boolean }) copyable = true

  render() {
    return html`
      <pre><code>${this.renderCode()}</code></pre>
      ${this.renderCopyButton()}
    `
  }

  private renderCopyButton() {
    if (!this.copyable) return nothing

    return html`
      <fff-copy-button value=${this.code}></fff-copy-button>
    `
  }

  private renderCode() {
    const grammar = Prism.languages[this.language]
    if (!grammar) return this.code

    return unsafeHTML(Prism.highlight(this.code, grammar, this.language))
  }
}
