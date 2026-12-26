import React, { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { audioManager } from '../../audio/audioManager.ts'
import { MENU, type MenuItem } from './menu.ts'
import { MenuIcon, TileBgDecoration } from './MenuArt.tsx'
import aeLogo from '../../assets/personal/ae-logo.png'
import styles from './HomeMenu.module.css'

const areaClass: Record<MenuItem['area'], string> = {
  smash: styles.tileSmash ?? '',
  spirits: styles.tileSpirits ?? '',
  games: styles.tileGames ?? '',
  vault: styles.tileVault ?? '',
  online: styles.tileOnline ?? '',
}

/* Keyboard arrow neighbors per tile index. MENU order:
   0 Smash · 1 Spirits · 2 Games · 3 Vault · 4 Online. */
type Neighbors = { up?: number; down?: number; left?: number; right?: number }
const NAV: Record<number, Neighbors> = {
  0: { right: 2, down: 1 },
  1: { up: 0, right: 4 },
  2: { left: 0, down: 3 },
  3: { left: 0, up: 2, down: 4 },
  4: { left: 1, up: 3 },
}

type SplashProps = { arrowAngle: number; ringColor: string }

function CenterSplash({ arrowAngle, ringColor }: SplashProps) {
  const orbitStyle = {
    '--arrow-angle': `${arrowAngle}deg`,
  } as CSSProperties

  const splashStyle = {
    '--ring-color': ringColor,
  } as CSSProperties

  return (
    <div className={styles.splashWrap} aria-hidden="true" style={splashStyle}>
      <div className={styles.centerSplash} data-carry="emblem">
        <img src={aeLogo} alt="AE" className={styles.splashLogo} />
      </div>
      <div className={styles.arrowOrbit} style={orbitStyle}>
        <span className={styles.arrowTip} />
      </div>
    </div>
  )
}

type Props = {
  activeIndex: number
  onActiveChange: (index: number) => void
}

export function HomeMenu({ activeIndex, onActiveChange }: Props) {
  const navigate = useNavigate()
  const [flashIdx, setFlashIdx] = useState<number | null>(null)
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([])
  const targetAngle = MENU[activeIndex]?.arrowAngle ?? 0

  /* Cumulative arrow angle. Each time the target changes we add the SHORTEST
     signed delta to the running value, so 300° → 35° rotates +95° (clockwise),
     not -265° (counter-clockwise whip). */
  const [arrowAngle, setArrowAngle] = useState(targetAngle)
  const shortestTurn = (((targetAngle - arrowAngle) % 360) + 540) % 360 - 180
  if (shortestTurn !== 0) setArrowAngle(arrowAngle + shortestTurn)

  function handleTileClick(e: MouseEvent, path: string, idx: number) {
    e.preventDefault()
    audioManager.playEffect('forward')
    setFlashIdx(idx)
    setTimeout(() => navigate(path), 160)
  }

  function handleTileKeyUp(e: React.KeyboardEvent, path: string, idx: number) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      audioManager.playEffect('forward')
      setFlashIdx(idx)
      setTimeout(() => navigate(path), 160)
    }
  }

  function focusIndex(index: number) {
    onActiveChange(index)
    linkRefs.current[index]?.focus()
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    const focused = document.activeElement
    const currentIndex = linkRefs.current.findIndex((el) => el === focused)
    if (currentIndex === -1) return

    const moves = NAV[currentIndex]
    if (!moves) return

    let target: number | undefined
    if (e.key === 'ArrowRight') target = moves.right
    else if (e.key === 'ArrowLeft') target = moves.left
    else if (e.key === 'ArrowUp') target = moves.up
    else if (e.key === 'ArrowDown') target = moves.down
    else if (e.key === 'Home') target = 0
    else if (e.key === 'End') target = MENU.length - 1

    if (target !== undefined) {
      e.preventDefault()
      focusIndex(target)
    }
  }

  return (
    <nav className={styles.grid} aria-label="Main menu" onKeyDown={handleKeyDown}>
      {MENU.map((item, idx) => {
        const isActive = idx === activeIndex
        const tileClass = [styles.tile, areaClass[item.area], isActive ? styles.tileActive : '']
          .filter(Boolean)
          .join(' ')
        return (
          <a
            key={item.path}
            tabIndex={0}
            role="link"
            onClick={(e) => handleTileClick(e, item.path, idx)}
            className={tileClass}
            data-carry="item"
            data-active={isActive}
            ref={(el) => {
              linkRefs.current[idx] = el
            }}
            onMouseEnter={() => onActiveChange(idx)}
            onFocus={() => onActiveChange(idx)}
            onKeyUp={(e) => handleTileKeyUp(e, item.path, idx)}
            aria-label={`${item.section}: ${item.ssbu}`}
          >
            {flashIdx === idx && <span className={styles.tileFlash} aria-hidden="true" />}
            <span className={styles.bgIcon} aria-hidden="true">
              <TileBgDecoration area={item.area} />
            </span>
            <span className={styles.tileInner}>
              <MenuIcon kind={item.icon} />
              <span className={styles.label} data-carry="label">{item.section}</span>
            </span>
            <span className={styles.perimeterLight} aria-hidden="true" />
          </a>
        )
      })}
      <CenterSplash
        arrowAngle={arrowAngle}
        ringColor={MENU[activeIndex]?.color ?? '#ffffff'}
      />
    </nav>
  )
}
