import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { HomeMenu } from '../components/HomeMenu/HomeMenu.tsx'
import { MENU } from '../components/HomeMenu/menu.ts'
import { MeleeMenu } from '../components/MeleeMenu/MeleeMenu.tsx'
import { PressStart } from '../components/PressStart/PressStart.tsx'
import { SoundToggle } from '../components/SoundToggle/SoundToggle.tsx'
import { warmUp } from '../theme/carryOver.ts'
import { useTheme } from '../theme/ThemeContext.ts'
import styles from './Home.module.css'

const ENTER = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.22, ease: 'easeOut' },
} as const

function formatTime(d: Date): string {
  const hh = d.getHours().toString().padStart(2, '0')
  const mm = d.getMinutes().toString().padStart(2, '0')
  return `${hh}:${mm}`
}

/**
 * Both menus stay laid out, with only one visible, so the Melee switch can carry
 * each item from its place in one to its place in the other.
 */
export function Home() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [now, setNow] = useState<Date>(() => new Date())
  const { theme, notice } = useTheme()
  const worlds = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Athavan Elangko | Portfolio'
  }, [])

  // After the splash, so it does not compete with loading the page
  const prepareMelee = useCallback(() => {
    if (worlds.current) void warmUp(worlds.current)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  const active = MENU[activeIndex] ?? MENU[0]
  if (!active) return null

  return (
    <>
      <PressStart onDone={prepareMelee} />
      <div className={styles.worlds} ref={worlds} data-worlds>
        <motion.main
          className={`${styles.world} ${styles.home}`}
          data-world="ssbu"
          data-theme="ssbu"
          data-current={theme === 'ssbu'}
          {...ENTER}
        >
          <header className={styles.topBar} data-carry="late">
            <span className={styles.brand}>
              Athavan <em>Elangko</em>
            </span>
            <span className={styles.topRight}>
              <span>P1</span>
              <span className={styles.battery} aria-hidden="true" />
              <SoundToggle />
            </span>
          </header>

          <section className={styles.stage}>
            <HomeMenu activeIndex={activeIndex} onActiveChange={setActiveIndex} />
          </section>

          <footer className={styles.bottomBar} data-carry="late">
            <span className={styles.activeSection}>{active.section}</span>
            <span className={styles.tagline}>{notice ?? active.tagline}</span>
            <span className={styles.clock}>{formatTime(now)}</span>
          </footer>
        </motion.main>

        <motion.main
          className={styles.world}
          data-world="melee"
          data-theme="melee"
          data-current={theme === 'melee'}
          {...ENTER}
        >
          <MeleeMenu activeIndex={activeIndex} onActiveChange={setActiveIndex} />
        </motion.main>
      </div>
    </>
  )
}
