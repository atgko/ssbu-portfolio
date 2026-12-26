import { CERTIFICATIONS, EDUCATION, EXPERIENCE, TOOLS } from '../../data/resume.ts'
import { Icon } from '../Icon/Icon.tsx'
import shared from './MobilePage.module.css'
import styles from './ResumePage.module.css'

export function ResumePage() {
  return (
    <div className={shared.page} data-screen="resume">
      <div className={`${shared.content} ${styles.content}`}>
        <h2 className={shared.heading}>Resume</h2>
        <a className="btn" href="/resume.pdf" download>
          <Icon name="down" />
          Download PDF
        </a>
        <ul className={styles.jobs}>
          {EXPERIENCE.map((job) => (
            <li key={job.id}>
              <h3>
                {job.title}, {job.org}
              </h3>
              <p className={styles.years}>{job.years}</p>
              <p>{job.highlight}</p>
            </li>
          ))}
        </ul>
        <h3>Education</h3>
        <ul>
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              {e.degree}, {e.school}, {e.year}
            </li>
          ))}
        </ul>
        <h3>Certifications</h3>
        <ul>
          {CERTIFICATIONS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3>Tools</h3>
        <p>{TOOLS}</p>
      </div>
    </div>
  )
}
