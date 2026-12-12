/** 값에 천 단위 구분을 넣고 단위를 붙인다. 화면 표시와 aria-valuetext가 같은 문구를 쓴다. */
export const formatSliderValue = (value: number, unit: string) => `${value.toLocaleString()}${unit}`
