import { useRef, useState, type KeyboardEvent } from 'react'
import { audioManager } from '../audio/audioManager.ts'
import { pickerStep } from './pickerStep.ts'

/** One-of-many picker: click or tab to an item, or move between items with the arrow keys. */
export function usePicker(count: number) {
  const [selected, setSelected] = useState(0)
  const items = useRef<(HTMLButtonElement | null)[]>([])

  function pick(index: number) {
    if (index === selected) return
    audioManager.playEffect('forward')
    setSelected(index)
  }

  function itemProps(index: number) {
    return {
      type: 'button' as const,
      'aria-pressed': index === selected,
      ref: (element: HTMLButtonElement | null) => {
        items.current[index] = element
      },
      onClick: () => pick(index),
      onKeyDown: (e: KeyboardEvent) => {
        const next = pickerStep(e.key, index, count)
        if (next === null) return
        e.preventDefault()
        items.current[next]?.focus()
        pick(next)
      },
    }
  }

  return { selected, itemProps }
}
