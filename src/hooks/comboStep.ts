/** The Melee code: L, R, A, Space, like holding L + R + A + Start. */
export const COMBO = ['l', 'r', 'a', ' '] as const

const IGNORED = ['shift', 'control', 'alt', 'meta', 'capslock', 'tab']

/** How many keys of the code have been entered after this one. */
export function comboStep(entered: number, key: string): number {
  const pressed = key.toLowerCase()
  if (IGNORED.includes(pressed)) return entered
  if (pressed === COMBO[entered]) return entered + 1
  return pressed === COMBO[0] ? 1 : 0
}
