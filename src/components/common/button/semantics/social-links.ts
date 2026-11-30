import { LitElement, css, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import { listItemInteractiveStyles } from '@/components/common/list-item/list-item.styles'
import { resetStyles } from '@/stylesheets/shared.styles'
import '@/components/common/avatar/avatar'
import '@/components/common/icon/icon'
import '@/components/common/list-item/list-item'

const PLATFORMS = [
  { key: 'github', label: 'Github', icon: ICON_NAMES.GITHUB },
  { key: 'pinterest', label: 'Pinterest', icon: ICON_NAMES.PINTEREST },
  { key: 'facebook', label: 'Facebook', icon: ICON_NAMES.FACEBOOK },
  { key: 'notion', label: 'Notion', icon: ICON_NAMES.NOTION },
] as const

type PlatformKey = (typeof PLATFORMS)[number]['key']
type SocialLink = {
  key: PlatformKey
  label: string
  icon: (typeof ICON_NAMES)[keyof typeof ICON_NAMES]
  href: string
}

@customElement('fff-social-links')
export class SocialLinks extends LitElement {
  static styles = [
    resetStyles,
    css`
      a {
        ${listItemInteractiveStyles}
      }
    `,
    css`
      [role='list'] {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      .compact {
        display: flex;
        gap: var(--space-2);
      }

      /* compact은 행이 아니라 아바타를 늘어놓은 묶음이라 행 스킨의 폭 규칙을 따르지 않는다 */
      .compact a {
        width: auto;
      }
    `,
  ]
  @property({ type: String }) github = ''
  @property({ type: String }) pinterest = ''
  @property({ type: String }) facebook = ''
  @property({ type: String }) notion = ''
  @property({ type: Boolean }) compact = false

  render() {
    if (!this.activeLinks.length) return nothing
    return this.compact ? this.renderCompact() : this.renderDefault()
  }

  private get activeLinks() {
    return PLATFORMS.flatMap(({ key, label, icon }) => {
      const href = this[key as PlatformKey]
      if (!href) return []
      return [{ key, label, icon, href }]
    })
  }

  private renderDefault() {
    return html`
      <div role="list">${this.renderDefaultLinks()}</div>
    `
  }

  private renderCompact() {
    return html`
      <div class="compact">${this.renderCompactLinks()}</div>
    `
  }

  private renderDefaultLinks() {
    return this.activeLinks.map(link => this.renderDefaultLink(link))
  }

  private renderDefaultLink({ label, icon, href }: SocialLink) {
    return html`
      <div role="listitem">
        <a href=${href} target="_blank" rel="noopener noreferrer">
          <fff-list-item label=${label} icon=${icon}>
            <fff-icon slot="trailing" name=${ICON_NAMES.EXTERNAL_LINK} size="small"></fff-icon>
          </fff-list-item>
        </a>
      </div>
    `
  }

  private renderCompactLinks() {
    return this.activeLinks.map(link => this.renderCompactLink(link))
  }

  private renderCompactLink({ label, icon, href }: SocialLink) {
    return html`
      <a href=${href} target="_blank" rel="noopener noreferrer" aria-label=${label}>
        <fff-avatar variant="primary" size="32" icon=${icon}></fff-avatar>
      </a>
    `
  }
}
