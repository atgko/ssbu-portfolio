import { useEffect, useState } from 'react'
import { audioManager } from '../audio/audioManager.ts'
import { Icon } from '../components/Icon/Icon.tsx'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { EMAIL, LINKS, PREFERRED_RULES } from '../data/profile.ts'
import styles from './Contact.module.css'

const COPIED_MS = 2500

/** For visitors whose computer has no mail app, where the Email button does nothing. */
function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const label = { idle: 'Copy address', copied: 'Copied', failed: `Copy it here: ${EMAIL}` }[status]

  useEffect(() => {
    if (status !== 'copied') return
    const timer = window.setTimeout(() => setStatus('idle'), COPIED_MS)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    audioManager.playEffect('forward')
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

export function Contact() {
  return (
    <ScreenFrame screen="contact" title="Contact" footer="Available. Open to new opportunities.">
      <div className={styles.layout}>
        <section className={styles.rules}>
          <p className={styles.search}>
            <span className={styles.bars} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Searching for opponent…
          </p>
          <h1>Preferred rules</h1>
          <dl>
            {PREFERRED_RULES.map((rule) => (
              <div key={rule.label}>
                <dt>{rule.label}</dt>
                <dd>{rule.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.reach}>
          <h2>Get in touch</h2>
          <div className={styles.boxes}>
            {LINKS.map((link) => (
              <a
                key={link.label}
                className={`slab ${styles.box}`}
                href={link.href}
                {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <span>
                  <Icon name={link.icon} />
                  <b>{link.label}</b>
                  {link.detail}
                </span>
              </a>
            ))}
          </div>
          <CopyEmail />
        </section>
      </div>
    </ScreenFrame>
  )
}
