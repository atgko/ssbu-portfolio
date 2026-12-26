import type { Theme } from './ThemeContext.ts'

/** Going into Melee is the surprise; coming back is quicker. */
export const CARRY_MS: Record<Theme, number> = { melee: 1150, ssbu: 800 }
export const PAGE_FADE_MS: Record<Theme, number> = { melee: 700, ssbu: 500 }
export const CALM_FADE_MS = 500
export const NOTICE_MS = 4500
/** Below this the phone version covers the desktop pages. */
export const DESKTOP_QUERY = '(min-width: 961px)'
export const CALM_QUERY = '(prefers-reduced-motion: reduce)'
