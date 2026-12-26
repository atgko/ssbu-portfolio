import { useTheme } from '../../theme/ThemeContext.ts'
import { MeleeBackdrop } from '../MeleeBackdrop/MeleeBackdrop.tsx'
import styles from './StarsBackground.module.css'

export function StarsBackground() {
  const { theme } = useTheme()
  if (theme === 'melee') return <MeleeBackdrop />

  return (
    <div className={styles.root} aria-hidden="true">
      <div className={`${styles.layer} ${styles.layerFar}`} />
      <div className={`${styles.layer} ${styles.layerMid}`} />
      <div className={`${styles.layer} ${styles.layerNear}`} />
    </div>
  )
}
