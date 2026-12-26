import { useEffect } from 'react'
import { COMBO, comboStep } from './comboStep.ts'

const TIMEOUT_MS = 2000

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement

/** Pass a stable function: a new one starts the code over. */
export function useSecretCombo(onMatch: () => void): void {
  useEffect(() => {
    let entered = 0
    let timer = 0
    let isSwallowingSpace = false

    function handleKeyDown(e: KeyboardEvent) {
      if (isTyping(e.target)) return
      window.clearTimeout(timer)
      entered = comboStep(entered, e.key)
      if (entered < COMBO.length) {
        timer = window.setTimeout(() => (entered = 0), TIMEOUT_MS)
        return
      }
      entered = 0
      isSwallowingSpace = true
      e.preventDefault()
      onMatch()
    }

    // Letting go of the last Space must not also open the focused menu item
    function handleKeyUp(e: KeyboardEvent) {
      if (!isSwallowingSpace || e.key !== ' ') return
      isSwallowingSpace = false
      e.preventDefault()
      e.stopPropagation()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp, true)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp, true)
      window.clearTimeout(timer)
    }
  }, [onMatch])
}
