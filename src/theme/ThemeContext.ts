import { createContext, useContext } from 'react'

export type Theme = 'ssbu' | 'melee'

interface ThemeState {
  theme: Theme
  /** Shown in the help line for a few seconds after switching games. */
  notice: string | null
}

export const ThemeContext = createContext<ThemeState>({ theme: 'ssbu', notice: null })

export const useTheme = () => useContext(ThemeContext)
