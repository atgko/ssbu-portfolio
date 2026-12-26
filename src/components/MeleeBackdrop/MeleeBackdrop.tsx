import { useState } from 'react'
import type { CSSProperties } from 'react'
import styles from './MeleeBackdrop.module.css'

/** Blue grid and slow light rings behind every Melee screen. */
export function MeleeBackdrop() {
  // Start each copy at the same point in the loop, so nothing jumps between pages
  const [clock] = useState(() => `${-performance.now()}ms`)

  return (
    <div className={styles.space} style={{ '--clock': clock } as CSSProperties} aria-hidden="true">
      <svg viewBox="-100 -100 200 200" strokeWidth=".5">
        <circle r="34" />
        <circle r="52" strokeWidth="1.6" strokeDasharray="110 40 60 20" />
        <ellipse rx="92" ry="38" transform="rotate(24)" />
        <ellipse rx="96" ry="52" transform="rotate(-38)" strokeWidth="1" />
        <circle r="76" strokeDasharray="4 3" />
      </svg>
    </div>
  )
}
