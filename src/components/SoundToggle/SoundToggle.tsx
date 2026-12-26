import { useSyncExternalStore } from 'react'
import { audioManager } from '../../audio/audioManager.ts'
import styles from './SoundToggle.module.css'

export function SoundToggle() {
  const isMuted = useSyncExternalStore(audioManager.subscribe, audioManager.isMuted)
  const label = isMuted ? 'Turn sound on' : 'Turn sound off'

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={() => audioManager.setMuted(!isMuted)}
      aria-label={label}
      title={label}
      data-sound-toggle
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M3 9.2v5.6h3.8L12 19V5L6.8 9.2H3z" fill="currentColor" />
        {isMuted ? (
          <path className={styles.cross} d="M15 9l6 6M21 9l-6 6" />
        ) : (
          <path className={styles.waves} d="M15.2 9a4.2 4.2 0 010 6M17.9 6.4a8 8 0 010 11.2" />
        )}
      </svg>
    </button>
  )
}
