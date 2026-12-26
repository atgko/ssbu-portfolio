import { useEffect, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { audioManager } from '../../audio/audioManager.ts'
import { useBackToMenu } from '../../hooks/useBackToMenu.ts'
import { Icon } from '../Icon/Icon.tsx'
import { SoundToggle } from '../SoundToggle/SoundToggle.tsx'
import styles from './ScreenFrame.module.css'

interface Props {
  screen: 'about' | 'projects' | 'resume' | 'contact'
  title: string
  /** One line in the bottom bar, like the game's help text. */
  footer: string
  children: ReactNode
}

/** Top bar, stage and help line shared by the menu screens. */
export function ScreenFrame({ screen, title, footer, children }: Props) {
  useBackToMenu()

  useEffect(() => {
    document.title = `${title} · Athavan Elangko`
  }, [title])

  return (
    <motion.div
      className={styles.frame}
      data-screen={screen}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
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
        {footer}
      </footer>
    </motion.div>
  )
}
