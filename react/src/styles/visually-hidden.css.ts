import { style } from '@vanilla-extract/css'

/** 화면에서만 숨기고 스크린리더에는 전달한다. */
export const visuallyHiddenStyles = style({
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
})
