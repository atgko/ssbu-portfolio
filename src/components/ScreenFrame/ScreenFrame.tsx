import { useEffect, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { audioManager } from '../../audio/audioManager.ts'
import { useBackToMenu } from '../../hooks/useBackToMenu.ts'
import { useTheme } from '../../theme/ThemeContext.ts'
import { Icon } from '../Icon/Icon.tsx'
import { MeleeBackdrop } from '../MeleeBackdrop/MeleeBackdrop.tsx'
import { SoundToggle } from '../SoundToggle/SoundToggle.tsx'
import styles from './ScreenFrame.module.css'

interface Props {
  screen: 'about' | 'projects' | 'blog' | 'resume' | 'contact'
  title: string
  /** One line in the bottom bar, like the game's help text. */
  footer: string
  children: ReactNode
}

/** Top bar, stage and help line shared by the menu screens. */
export function ScreenFrame({ screen, title, footer, children }: Props) {
  const { theme, notice } = useTheme()
  const isCalm = useReducedMotion()
  useBackToMenu()

  useEffect(() => {
    document.title = `${title} · Athavan Elangko`
  }, [title])

  // Ultimate slides across; Melee moves forward into the screen
  const entrance = theme === 'melee' ? { scale: 0.88 } : { x: 50 }

  return (
    <>
      {theme === 'melee' && <MeleeBackdrop />}
      <motion.div
        className={styles.frame}
        data-screen={screen}
        initial={{ opacity: 0, ...(isCalm ? {} : entrance) }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <header className={styles.top}>
          <Link
            to="/"
            className={styles.back}
            aria-label={`${title}: back to the main menu`}
            onClick={() => audioManager.playEffect('back')}
          >
            <Icon name="back" />
            {title}
          </Link>
          <SoundToggle />
        </header>
        <main className={styles.stage}>{children}</main>
        <footer className={styles.foot} aria-live="polite">
          {notice ?? footer}
        </footer>
      </motion.div>
    </>
  )
}
