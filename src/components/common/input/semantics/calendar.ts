import { LitElement, type PropertyValues, css, html } from 'lit'
import { customElement, property, query, state } from 'lit/decorators.js'

import { ICON_NAMES } from '@/components/common/icon/icon-names'
import '@/components/common/icon-button/icon-button'
import { focusRingStyles, resetStyles } from '@/stylesheets/shared.styles'
import { emit } from '@/utils'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

const KEY_DAY_OFFSETS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
}

// Date의 ISO 변환은 UTC 기준이라 날짜가 하루 밀릴 수 있어 지역 시간으로 직접 만든다.
const toDateValue = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

const parseDateValue = (value: string) => {
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (toDateValue(date) !== value) return undefined
  return date
}

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

// 옮겨 간 달에 같은 날짜가 없으면 그 달의 마지막 날로 맞춘다.
const addMonths = (date: Date, months: number) => {
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate()
  const day = Math.min(date.getDate(), lastDay)
  return new Date(date.getFullYear(), date.getMonth() + months, day)
}

@customElement('fff-calendar')
export class Calendar extends LitElement {
  static styles = [
    resetStyles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--space-2);
        align-items: center;
      }

      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        align-self: stretch;
      }

      table {
        border-collapse: collapse;
        text-align: center;
      }

      th {
        height: var(--size-32);
        font-weight: var(--font-weight-normal);
        color: var(--foreground-subtle-color);
      }

      td button {
        width: var(--size-32);
        height: var(--size-32);
        border-radius: var(--border-radius);
        text-align: center;
        color: var(--foreground-base-color);
        cursor: pointer;

        &:hover {
          background: var(--background-subtle-color);
        }

        &:focus-visible {
          ${focusRingStyles};
        }

        &[aria-current='date'] {
          font-weight: var(--font-weight-bold);
          text-decoration: underline;
        }
      }

      td[aria-selected='true'] button {
        background: var(--primary-color);
        color: var(--foreground-on-primary-color);
      }
    `,
  ]
  /** 선택한 날짜. `YYYY-MM-DD` */
  @property({ type: String }) value = ''
  // 방향키로 옮겨 다니는 날짜. 보이는 달은 이 날짜를 따른다.
  @state() private activeDate = new Date()
  @query('td button[tabindex="0"]') private activeButton?: HTMLButtonElement

  render() {
    const year = this.activeDate.getFullYear()
    const month = this.activeDate.getMonth()
    const title = `${year}년 ${month + 1}월`

    return html`
      <header>
        <fff-icon-button
          size="small"
          icon=${ICON_NAMES.PREVIOUS}
          aria-label="이전 달"
          @click=${this.handlePreviousClick}
        ></fff-icon-button>
        <span aria-live="polite">${title}</span>
        <fff-icon-button
          size="small"
          icon=${ICON_NAMES.NEXT}
          aria-label="다음 달"
          @click=${this.handleNextClick}
        ></fff-icon-button>
      </header>
      <table role="grid" aria-label=${title} @keydown=${this.handleGridKeydown}>
        <thead>
          <tr>
            ${WEEKDAYS.map(
              weekday => html`
                <th scope="col" abbr=${`${weekday}요일`}>${weekday}</th>
              `,
            )}
          </tr>
        </thead>
        <tbody>
          ${this.weeks.map(
            week => html`
              <tr>${week.map(date => this.renderDay(date))}</tr>
            `,
          )}
        </tbody>
      </table>
    `
  }

  protected willUpdate(changed: PropertyValues) {
    if (!changed.has('value')) return

    this.activeDate = parseDateValue(this.value) ?? new Date()
  }

  focus(options?: FocusOptions) {
    this.activeButton?.focus(options)
  }

  private get weeks() {
    const year = this.activeDate.getFullYear()
    const month = this.activeDate.getMonth()
    const leadingBlanks = new Date(year, month, 1).getDay()
    const dayCount = new Date(year, month + 1, 0).getDate()
    const weekCount = Math.ceil((leadingBlanks + dayCount) / 7)

    return Array.from({ length: weekCount }, (_, week) =>
      Array.from({ length: 7 }, (_, weekday) => {
        const day = week * 7 + weekday - leadingBlanks + 1
        if (day < 1 || day > dayCount) return undefined
        return new Date(year, month, day)
      }),
    )
  }

  private renderDay(date: Date | undefined) {
    if (!date) {
      return html`
        <td></td>
      `
    }

    const value = toDateValue(date)
    const isToday = value === toDateValue(new Date())
    const isActive = value === toDateValue(this.activeDate)

    return html`
      <td aria-selected=${value === this.value}>
        <button
          type="button"
          tabindex=${isActive ? 0 : -1}
          aria-label=${`${date.getMonth() + 1}월 ${date.getDate()}일`}
          aria-current=${isToday ? 'date' : 'false'}
          @click=${() => this.handleDayClick(value)}
        >
          ${date.getDate()}
        </button>
      </td>
    `
  }

  private handlePreviousClick() {
    this.activeDate = addMonths(this.activeDate, -1)
  }

  private handleNextClick() {
    this.activeDate = addMonths(this.activeDate, 1)
  }

  private handleDayClick(value: string) {
    this.value = value
    emit(this, 'change', { value })
  }

  private async handleGridKeydown(event: KeyboardEvent) {
    const offset = KEY_DAY_OFFSETS[event.key]
    if (offset === undefined) return

    event.preventDefault()
    this.activeDate = addDays(this.activeDate, offset)
    await this.updateComplete
    this.focus()
  }
}
