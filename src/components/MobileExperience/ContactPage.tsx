import { LINKS, PREFERRED_RULES } from '../../data/profile.ts'
import { Icon } from '../Icon/Icon.tsx'
import styles from './ContactPage.module.css'
import shared from './MobilePage.module.css'

export function ContactPage() {
  return (
    <div className={shared.page} data-screen="contact">
      <div className={shared.content}>
        <h2 className={shared.heading}>Contact</h2>
        <p className={styles.search}>Searching for opponent…</p>
        <p>Available. Open to new opportunities.</p>
        <div className={styles.links}>
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <Icon name={link.icon} />
              <span>
                <b>{link.label}</b>
                {link.detail}
              </span>
            </a>
          ))}
        </div>
        <h3 className={styles.rulesHeading}>Preferred rules</h3>
        <dl className={styles.rules}>
          {PREFERRED_RULES.map((rule) => (
            <div key={rule.label}>
              <dt>{rule.label}</dt>
              <dd>{rule.value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.nudge}>Visit on a laptop for the full Smash menu.</p>
      </div>
    </div>
  )
}
