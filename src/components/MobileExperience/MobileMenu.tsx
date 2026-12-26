import type { MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import fighterImg from '../../assets/personal/fighter.jpg'
import aeLogo from '../../assets/personal/ae-logo.png'
import { NAME } from '../../data/profile.ts'
import { MENU } from '../HomeMenu/menu.ts'
import { MenuIcon, TileBgDecoration } from '../HomeMenu/MenuArt.tsx'
import styles from './MobileMenu.module.css'

/** The Ultimate home menu, stood upright. */
export function MobileMenu({ isCovered }: { isCovered: boolean }) {
  const navigate = useNavigate()

  function open(e: MouseEvent, path: string) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    // Tells the page that going back in history leads to this menu
    navigate(path, { state: { fromMenu: true } })
  }

  return (
    <div className={styles.menu} inert={isCovered}>
      <header className={styles.bar}>{NAME}</header>
      <nav className={styles.grid} aria-label="Main menu">
        {MENU.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={styles.tile}
            data-area={item.area}
            data-tile={item.path}
            style={{ backgroundColor: item.color }}
            onClick={(e) => open(e, item.path)}
          >
            {item.area === 'smash' ? (
              <img className={styles.photo} src={fighterImg} alt="" />
            ) : (
              <>
                <span className={styles.art}>
                  <TileBgDecoration area={item.area} />
                </span>
                <MenuIcon kind={item.icon} className={styles.icon} />
              </>
            )}
            <b>{item.section}</b>
          </Link>
        ))}
        <span className={styles.emblem} aria-hidden="true">
          <img src={aeLogo} alt="" />
        </span>
      </nav>
      <footer className={styles.bar}>Tap a tile to begin.</footer>
    </div>
  )
}
