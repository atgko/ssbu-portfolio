import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CALM_QUERY } from '../../theme/timing.ts'
import type { MenuItem } from '../HomeMenu/menu.ts'
import { Section } from './sections.tsx'
import styles from './MobilePage.module.css'

const GROW_MS = 340
const SHRINK_MS = 240
const EASE = 'cubic-bezier(0.3, 0.8, 0.2, 1)'
const FULL = { clipPath: 'inset(0px)' }

const SCREEN: Record<MenuItem['area'], string> = {
  smash: 'about',
  spirits: 'projects',
  games: 'blog',
  vault: 'resume',
  online: 'contact',
}

const findTile = (path: string) => document.querySelector<HTMLElement>(`[data-tile="${path}"]`)

/** The part of the screen covered by a page's tile. */
function tileShape(path: string): Keyframe | null {
  const tile = findTile(path)?.getBoundingClientRect()
  if (!tile) return null
  const right = window.innerWidth - tile.right
  const bottom = window.innerHeight - tile.bottom
  return { clipPath: `inset(${tile.top}px ${right}px ${bottom}px ${tile.left}px)` }
}

const isCalm = () => window.matchMedia(CALM_QUERY).matches

/** A section that grows out of its menu tile and shrinks back into it. */
export function MobilePage({ item }: { item: MenuItem }) {
  const navigate = useNavigate()
  const { state } = useLocation()
  const isFromMenu = state?.fromMenu === true
  const page = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const backButton = useRef<HTMLButtonElement>(null)
  const isLeaving = useRef(false)

  useEffect(() => {
    document.title = `${item.section} · Athavan Elangko`
  }, [item])

  useLayoutEffect(() => {
    if (!isFromMenu) return
    backButton.current?.focus({ preventScroll: true })
    const from = tileShape(item.path)
    if (!from || isCalm()) return
    const grow = page.current!.animate([from, FULL], { duration: GROW_MS, easing: EASE })
    const arrive = content.current!.animate(
      [
        { opacity: 0, transform: 'translateY(26px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260, delay: 130, fill: 'backwards', easing: 'ease-out' },
    )
    return () => {
      grow.cancel()
      arrive.cancel()
    }
  }, [isFromMenu, item])

  // However the visitor leaves, the menu picks up at the tile they opened
  useEffect(() => () => findTile(item.path)?.focus({ preventScroll: true }), [item])

  async function goBack() {
    if (isLeaving.current) return
    isLeaving.current = true
    const to = tileShape(item.path)
    if (to && !isCalm()) {
      await page.current!.animate([FULL, to], {
        duration: SHRINK_MS,
        easing: 'ease-in',
        fill: 'forwards',
      }).finished
    }
    if (isFromMenu) navigate(-1)
    else navigate('/', { replace: true })
  }

  return (
    <div className={styles.page} ref={page} data-screen={SCREEN[item.area]}>
      <header className={styles.top}>
        <button
          type="button"
          ref={backButton}
          className={styles.back}
          onClick={goBack}
          aria-label={`${item.section}: back to the main menu`}
        >
          <span aria-hidden="true">‹</span>
          {item.section}
        </button>
      </header>
      <main className={styles.scroll}>
        <div className={styles.content} ref={content}>
          <Section area={item.area} />
        </div>
      </main>
    </div>
  )
}
