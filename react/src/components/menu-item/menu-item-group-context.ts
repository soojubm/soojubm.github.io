import { createContext } from 'react'

export type MenuItemGroupRole = 'menu' | 'radiogroup'

/** 그룹이 행에 알리는 값. 행의 role을 정할 때 쓴다. 그룹 밖이면 null이다. */
export const MenuItemGroupContext = createContext<{ role: MenuItemGroupRole } | null>(null)
