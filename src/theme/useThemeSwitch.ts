import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { audioManager } from '../audio/audioManager.ts'
import { carryOver } from './carryOver.ts'
import type { Theme } from './ThemeContext.ts'
import {
  CALM_FADE_MS,
  CALM_QUERY,
  CARRY_MS,
  DESKTOP_QUERY,
  NOTICE_MS,
  PAGE_FADE_MS,
} from './timing.ts'

const NOTICE: Record<Theme, string> = {
  melee: 'Melee mode. Press L, R, A, Space to go back.',
  ssbu: 'Back to Ultimate.',
}

const matches = (query: string) => window.matchMedia(query).matches

// The attribute outlives this component, which unmounts while an article is open.
const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'melee' ? 'melee' : 'ssbu'

/** Dim the page, change its look, and bring it back. */
async function fadeOver(ms: number, apply: () => void) {
  const page = document.getElementById('root')
  if (!page) return apply()
  const out = page.animate([{ opacity: 1 }, { opacity: 0.12 }], {
    duration: ms * 0.45,
    fill: 'forwards',
  })
  await out.finished
  apply()
  const back = page.animate([{ opacity: 0.12 }, { opacity: 1 }], { duration: ms * 0.55 })
  out.cancel()
  await back.finished
}

export function useThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const [notice, setNotice] = useState<string | null>(null)
  const isSwitching = useRef(false)
  const noticeTimer = useRef(0)

  useEffect(() => () => window.clearTimeout(noticeTimer.current), [])

  const toggle = useCallback(async () => {
    if (isSwitching.current) return
    isSwitching.current = true

    const to: Theme = currentTheme() === 'melee' ? 'ssbu' : 'melee'
    const apply = () => {
      document.documentElement.dataset.theme = to
      flushSync(() => {
        setTheme(to)
        setNotice(NOTICE[to])
      })
    }
    const home = document.querySelector<HTMLElement>('[data-worlds]')
    const hadMenuFocus = document.activeElement?.matches('[data-carry="item"]') ?? false
    const isCalm = matches(CALM_QUERY)

    window.clearTimeout(noticeTimer.current)
    try {
      if (home && !isCalm && matches(DESKTOP_QUERY)) {
        audioManager.setTheme(to, CARRY_MS[to])
        await carryOver(home, to, apply, () => audioManager.playEffect('arrive'))
      } else {
        const ms = isCalm ? CALM_FADE_MS : PAGE_FADE_MS[to]
        audioManager.setTheme(to, ms)
        await fadeOver(ms, () => {
          apply()
          audioManager.playEffect('arrive')
        })
      }
    } finally {
      isSwitching.current = false
      noticeTimer.current = window.setTimeout(() => setNotice(null), NOTICE_MS)
    }
    // The focused item just went out of sight; carry on from the same one in the other menu
    if (hadMenuFocus) {
      document
        .querySelector<HTMLElement>(`[data-world="${to}"] [data-carry="item"][data-active="true"]`)
        ?.focus()
    }
  }, [])

  return { theme, notice, toggle }
}
