import { useEffect, useState } from 'react'
import { EMAIL } from '../../data/profile.ts'
import styles from './CopyEmail.module.css'

const COPIED_MS = 2500

/** For visitors whose computer has no mail app, where the Email button does nothing. */
export function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const label = { idle: 'Copy address', copied: 'Copied', failed: `Copy it here: ${EMAIL}` }[status]

  useEffect(() => {
    if (status !== 'copied') return
    const timer = window.setTimeout(() => setStatus('idle'), COPIED_MS)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <button type="button" className={`btn ${styles.copy}`} onClick={copy} aria-live="polite">
      {label}
    </button>
  )
}
