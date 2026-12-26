import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../../data/resume.ts'
import styles from './ResumePage.module.css'

const STATUS_COLOR = { Earned: '#22cc66', 'In Progress': '#f5c518' } as const

export function ResumePage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>

        <header className={styles.header}>
          <span className={styles.headerLabel}>ARCHIVE</span>
          <div className={styles.headerAccent} />
        </header>

        <p className={styles.sectionHeading}>EXPERIENCE</p>

        <div className={styles.eduList}>
          {EXPERIENCE.map(e => (
            <div key={e.id} className={styles.eduEntry}>
              <div className={styles.eduAccent} style={{ background: e.color }} />
              <div className={styles.eduBody}>
                <span className={styles.eduDegree}>{e.title}</span>
                <span className={styles.eduSchool}>{e.org}</span>
                <span className={styles.eduPeriod}>{e.period}</span>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.sectionHeading}>EDUCATION</p>

        <div className={styles.eduList}>
          {EDUCATION.map(e => (
            <div key={e.id} className={styles.eduEntry}>
              <div className={styles.eduAccent} style={{ background: e.color }} />
              <div className={styles.eduBody}>
                <span className={styles.eduDegree}>{e.degree}</span>
                <span className={styles.eduSchool}>{e.institution}</span>
                {e.school && <span className={styles.eduSub}>{e.school}</span>}
                <span className={styles.eduPeriod}>{e.period}</span>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.sectionHeading}>CERTIFICATIONS</p>

        <div className={styles.certList}>
          {CERTIFICATIONS.map(c => (
            <div key={c.code} className={styles.certEntry}>
              <div className={styles.certCode} style={{ background: c.color }}>{c.code}</div>
              <div className={styles.certBody}>
                <span className={styles.certName}>{c.name}</span>
                <span className={styles.certIssuer}>{c.issuer}</span>
              </div>
              <span
                className={styles.certStatus}
                style={{ color: STATUS_COLOR[c.status], borderColor: STATUS_COLOR[c.status] }}
              >
                {c.status === 'Earned' ? '✓' : '⟳'}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
