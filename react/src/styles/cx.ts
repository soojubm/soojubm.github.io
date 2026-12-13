/** 거짓 값을 걸러 class 이름을 이어 붙인다. */
export const cx = (...names: (string | false | null | undefined)[]) =>
  names.filter(Boolean).join(' ')
