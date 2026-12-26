import { Icon } from '../components/Icon/Icon.tsx'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { HOME_BASE, LINKS, PREFERRED_RULES } from '../data/profile.ts'
import { useContactForm, type FormStatus } from '../hooks/useContactForm.ts'
import styles from './Contact.module.css'

const STATUS_TEXT: Record<FormStatus, string> = {
  idle: '',
  sending: '',
  sent: 'Message sent. I’ll reply by email.',
  error: 'That didn’t send. Please email me instead.',
}

function ContactForm() {
  const { status, handleSubmit } = useContactForm()

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <input name="message" type="text" required />
      </label>
      <input name="_gotcha" type="text" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send'}
      </button>
      <p className={styles.status} role="status">
        {STATUS_TEXT[status]}
      </p>
    </form>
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
            <div className={`slab ${styles.box}`}>
              <span>
                <Icon name={HOME_BASE.icon} />
                <b>{HOME_BASE.label}</b>
                {HOME_BASE.detail}
              </span>
            </div>
          </div>
          <ContactForm />
        </section>
      </div>
    </ScreenFrame>
  )
}
