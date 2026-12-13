import { useEffect, type RefObject } from 'react'

import { lockBodyScroll, unlockBodyScroll } from '../../../src/controllers/scroll-lock-controller'

/**
 * 열린 동안 배경 스크롤을 잠그고 나머지 화면을 inert로 만들어 포커스를 표면 안에 가둔다.
 * 열릴 때 `[autofocus]` 자손이나 표면이 포커스를 받고, 닫히면 연 요소로 돌려준다.
 * 이미 inert인 요소는 그 요소가 상태를 소유하므로 건드리지 않는다. 모달이 겹쳐 열리는 경우는 다루지 않는다.
 */
export function useModalSurface(surfaceRef: RefObject<HTMLElement | null>, open: boolean) {
  useEffect(() => {
    const surface = surfaceRef.current
    if (!open || !surface) return

    const returnFocusElement = document.activeElement as HTMLElement | null
    lockBodyScroll()

    // 표면을 담은 body 자식(portal 컨테이너)은 남기고 나머지를 포커스 밖으로 뺀다.
    const inerted = [...document.body.children].filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && !element.contains(surface) && !element.inert,
    )
    inerted.forEach(element => {
      element.inert = true
    })

    // 네이티브 dialog처럼 autofocus를 단 자손이 있으면 그 요소가, 없으면 표면 자체가 포커스를 받는다.
    ;(surface.querySelector<HTMLElement>('[autofocus]') ?? surface).focus()

    return () => {
      unlockBodyScroll()
      inerted.forEach(element => {
        element.inert = false
      })
      returnFocusElement?.focus()
    }
  }, [open])
}
