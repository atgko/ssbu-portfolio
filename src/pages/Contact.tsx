import { CopyEmail } from '../components/CopyEmail/CopyEmail.tsx'
import { Icon } from '../components/Icon/Icon.tsx'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { LINKS, PREFERRED_RULES } from '../data/profile.ts'
import styles from './Contact.module.css'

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
          <div className={styles.copy}>
            <CopyEmail />
          </div>
        </section>
      </div>
    </ScreenFrame>
  )
}
