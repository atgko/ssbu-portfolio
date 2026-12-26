const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

/** Index an arrow key moves to, wrapping at both ends. Null for any other key. */
export function pickerStep(key: string, index: number, count: number): number | null {
  const step = STEPS[key]
  return step === undefined ? null : (index + step + count) % count
}
