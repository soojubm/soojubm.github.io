import type { ReactiveController, ReactiveControllerHost } from 'lit'

import { resolveTabStop, targetIndexForKey, type Orientation } from '@/controllers/roving-focus'
import { getDeepActiveElement } from '@/utils'

type Host = ReactiveControllerHost & HTMLElement

interface RovingFocusControllerOptions {
  // 포커스를 순회할 항목들을 DOM 순서대로 반환한다. 비활성 항목도 포함해 인덱스를 정렬한다.
  getItems: () => HTMLElement[]
  // 방향키 매핑을 결정한다. 함수로 주면 매 입력마다 다시 읽는다.
  orientation?: Orientation | (() => Orientation)
  // 끝에서 반대편 끝으로 이어 순환한다. 기본은 경계에서 멈춘다. 함수로 주면 매 입력마다 다시 읽는다.
  wrap?: boolean | (() => boolean)
  // Tab으로 진입했을 때 tabindex=0이 될 기준 항목. 보통 선택된 항목이다.
  getActiveIndex?: () => number
  // 키보드로 포커스를 옮긴 뒤 호출한다. 이동이 곧 선택인 radiogroup에서 넘긴다.
  onFocusMove?: (index: number) => void
  // true를 돌려주는 동안 tab stop과 방향키를 바깥 컨트롤러에 맡긴다. toolbar 안의 그룹이 넘긴다.
  disabled?: () => boolean
}

/**
 * 항목 중 하나만 Tab 순서에 두고 방향키·Home·End로 항목 사이를 옮겨 다니게 하는 ReactiveController.
 * 비활성 항목은 건너뛰고, 포커스가 그룹 밖에 있으면 기준 항목(보통 선택된 항목)이 Tab 진입점이 된다.
 */
export class RovingFocusController implements ReactiveController {
  constructor(private host: Host, private options: RovingFocusControllerOptions) {
    host.addController(this)
    // 리스너 대상이 host 자신이라 연결이 바뀌어도 유지되므로 생성자에서 한 번만 등록한다.
    host.addEventListener('keydown', this.handleHostKeydown)
    host.addEventListener('focusin', this.handleHostFocusChange)
    host.addEventListener('focusout', this.handleHostFocusChange)
    // 같은 shadow 안에서 옮긴 포커스는 focusin이 host까지 오지 않아 클릭 뒤에도 맞춘다.
    host.addEventListener('click', this.handleHostFocusChange)
  }

  // 렌더 후 항목이 갱신되면 tab stop 하나만 tabindex=0으로 유지한다.
  hostUpdated() {
    this.refresh()
  }

  /** tab stop을 다시 맞춘다. 컴포넌트 렌더와 무관하게 항목이나 기준 항목이 바뀌면 직접 부른다. */
  refresh() {
    if (this.options.disabled?.()) return

    const items = this.options.getItems()
    const tabStop = this.resolveTabStop(items)

    items.forEach((item, index) => {
      item.tabIndex = index === tabStop ? 0 : -1
    })
  }

  private resolveTabStop(items: HTMLElement[]) {
    // 마지막으로 키보드로 옮긴 항목을 기억하지 않으므로 클릭으로 고른 항목과 어긋나지 않는다.
    const focused = items.indexOf(getDeepActiveElement() as HTMLElement)
    const active = this.options.getActiveIndex?.() ?? -1

    return resolveTabStop(this.focusableFlags(items), focused, active)
  }

  private get orientation(): Orientation {
    const orientation = this.options.orientation ?? 'horizontal'
    return typeof orientation === 'function' ? orientation() : orientation
  }

  private focusableFlags(items: HTMLElement[]) {
    return items.map(
      item => !item.hasAttribute('disabled') && item.getAttribute('aria-disabled') !== 'true',
    )
  }

  // 목록 표면이 열릴 때 쓴다.
  focusTabStop() {
    const items = this.options.getItems()
    const tabStop = this.resolveTabStop(items)
    items[tabStop]?.focus()
  }

  private handleHostFocusChange = () => {
    this.refresh()
  }
  private handleHostKeydown = (event: KeyboardEvent) => {
    // 중첩된 그룹이 이미 처리한 키는 바깥 그룹이 다시 처리하지 않는다.
    if (event.defaultPrevented) return
    if (this.options.disabled?.()) return

    const items = this.options.getItems()
    if (items.length === 0) return

    const target = this.targetIndex(event, items)
    if (target === undefined) return

    event.preventDefault()
    items[target]?.focus()
    this.refresh()
    this.options.onFocusMove?.(target)
  }

  private targetIndex(event: KeyboardEvent, items: HTMLElement[]): number | undefined {
    const { wrap = false } = this.options

    return targetIndexForKey(event.key, {
      orientation: this.orientation,
      wrap: typeof wrap === 'function' ? wrap() : wrap,
      focusable: this.focusableFlags(items),
      tabStop: this.resolveTabStop(items),
    })
  }
}
