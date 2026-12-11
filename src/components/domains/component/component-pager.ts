import { LitElement, css, html } from 'lit'
import { customElement } from 'lit/decorators.js'

import '@/components/common/link/semantics/pager'
import { findAdjacentDocs } from '@/sitemap'
import { getCurrentPageId } from '@/utils'

@customElement('fff-component-pager')
export class ComponentPager extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin-inline: calc(var(--layout-padding-inline) * -1 + var(--space-4));
    }
  `
  private docs = findAdjacentDocs(getCurrentPageId())

  render() {
    const { previous, next } = this.docs

    return html`
      <fff-pager
        aria-label="문서 이동"
        .previous=${previous && {
          href: `${previous.id}.html`,
          heading: previous.name,
          description: '이전 문서',
        }}
        .next=${next && { href: `${next.id}.html`, heading: next.name, description: '다음 문서' }}
      ></fff-pager>
    `
  }
}
