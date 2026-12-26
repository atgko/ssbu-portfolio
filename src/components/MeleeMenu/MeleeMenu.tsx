import { useRef } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import aeLogo from '../../assets/personal/ae-logo.png'
import { audioManager } from '../../audio/audioManager.ts'
import { pickerStep } from '../../hooks/pickerStep.ts'
import { useTheme } from '../../theme/ThemeContext.ts'
import { CALM_QUERY } from '../../theme/timing.ts'
import { MENU } from '../HomeMenu/menu.ts'
import { MeleeBackdrop } from '../MeleeBackdrop/MeleeBackdrop.tsx'
import { SoundToggle } from '../SoundToggle/SoundToggle.tsx'
import styles from './MeleeMenu.module.css'

const PUSH_MS = 240

interface Props {
  activeIndex: number
  onActiveChange: (index: number) => void
}

/** The home menu in Melee mode. Same sections, links and keys as HomeMenu. */
export function MeleeMenu({ activeIndex, onActiveChange }: Props) {
  const navigate = useNavigate()
  const { notice } = useTheme()
  const screen = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLAnchorElement | null)[]>([])
  const active = MENU[activeIndex]!

  /** Melee moves into the next screen instead of sliding across. */
  async function open(path: string) {
    audioManager.playEffect('forward')
    if (!window.matchMedia(CALM_QUERY).matches) {
      const frames = [
        { transform: 'none', opacity: 1 },
        { transform: 'scale(1.35)', opacity: 0 },
      ]
      await screen.current?.animate(frames, {
        duration: PUSH_MS,
        easing: 'ease-in',
        fill: 'forwards',
      }).finished
    }
    navigate(path)
  }

  function handleClick(e: MouseEvent, path: string) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    void open(path)
  }

  function handleKeyDown(e: KeyboardEvent, index: number) {
    const next = pickerStep(e.key, index, MENU.length)
    if (next === null) return
    e.preventDefault()
    bars.current[next]?.focus()
  }

  return (
    <>
      <MeleeBackdrop />
      <div className={styles.screen} ref={screen}>
        <header className={styles.top} data-carry="late">
          <span>Athavan Elangko</span>
          <SoundToggle />
        </header>
        <div className={styles.frame} data-carry="late">
          <h1>Main Menu</h1>
        </div>
        <div className={styles.emblem} data-carry="emblem" aria-hidden="true">
          <img src={aeLogo} alt="" className={styles.logo} />
        </div>
        <div className={styles.next} data-carry="late" aria-hidden="true">
          <p>Next screen</p>
          <ul>
            {active.inside.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Main menu">
          {MENU.map((item, i) => (
            <Link
              key={item.path}
              to={item.path}
              className={styles.bar}
              style={{ '--i': i, '--even': i % 2 ? 0 : 1 } as CSSProperties}
              ref={(element) => {
                bars.current[i] = element
              }}
              data-carry="item"
              data-active={i === activeIndex}
              onMouseEnter={() => onActiveChange(i)}
              onFocus={() => onActiveChange(i)}
              onClick={(e) => handleClick(e, item.path)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              onKeyUp={(e) => {
                if (e.key === ' ') void open(item.path)
              }}
            >
              <span data-carry="label">{item.section}</span>
            </Link>
          ))}
        </nav>
        <p className={styles.help} data-carry="late">
          {notice ?? active.tagline}
        </p>
      </div>
    </>
  )
}
