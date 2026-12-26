import styles from './UnlockScreen.module.css'

interface Props {
  onTap: () => void
}

export function UnlockScreen({ onTap }: Props) {
  return (
    <button type="button" className={styles.screen} onClick={onTap}>
      <span className={styles.burst} aria-hidden="true" />
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.star} aria-hidden="true" />
      <span className={styles.challenger}>NEW CHALLENGER APPROACHING</span>
      <span className={styles.tapHint}>TAP TO UNLOCK</span>
    </button>
  )
}
