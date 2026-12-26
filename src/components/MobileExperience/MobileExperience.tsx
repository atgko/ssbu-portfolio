import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, useLocation } from 'react-router-dom'
import { audioManager } from '../../audio/audioManager.ts'
import { MENU } from '../HomeMenu/menu.ts'
import { MobileMenu } from './MobileMenu.tsx'
import { MobilePage } from './MobilePage.tsx'
import { UnlockScreen } from './UnlockScreen.tsx'
import styles from './MobileExperience.module.css'

const UNLOCK_KEY = 'unlockSeen'

/** Phones and small tablets: a menu whose tiles grow into the pages. */
export function MobileExperience() {
  const { pathname } = useLocation()
  const item = MENU.find((entry) => entry.path === pathname)
  // Someone who follows a link to one page goes straight to it
  const [phase, setPhase] = useState<'unlock' | 'flash' | 'menu'>(() =>
    item || sessionStorage.getItem(UNLOCK_KEY) ? 'menu' : 'unlock',
  )

  // Silent, and always the Ultimate look: there is no sound button here, and the Melee code
  // needs a keyboard. Matters when someone narrows a desktop window.
  useEffect(() => {
    document.documentElement.dataset.theme = ''
    audioManager.setTheme('ssbu')
    audioManager.setQuiet(true)
    return () => audioManager.setQuiet(false)
  }, [])

  useEffect(() => {
    if (!item) document.title = 'Athavan Elangko | Portfolio'
  }, [item])

  function finishFlash() {
    sessionStorage.setItem(UNLOCK_KEY, 'true')
    setPhase('menu')
  }

  if (!item && pathname !== '/') return <Navigate to="/" replace />

  return (
    <div className={styles.container}>
      {phase === 'unlock' && <UnlockScreen onTap={() => setPhase('flash')} />}

      <AnimatePresence>
        {phase === 'flash' && (
          <motion.div
            className={styles.flashOverlay}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.6, times: [0, 0.35, 0.55, 1], ease: 'easeInOut' }}
            onAnimationComplete={finishFlash}
          />
        )}
      </AnimatePresence>

      {phase !== 'unlock' && <MobileMenu isCovered={item !== undefined} />}
      {item && <MobilePage key={item.path} item={item} />}
    </div>
  )
}
