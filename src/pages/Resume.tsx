import { audioManager } from '../audio/audioManager.ts'
import { Icon } from '../components/Icon/Icon.tsx'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { NAME } from '../data/profile.ts'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_JOB_ID,
  RESUME_SUMMARY,
  TOOLS,
  type ExperienceItem,
} from '../data/resume.ts'
import styles from './Resume.module.css'

function Job({ job }: { job: ExperienceItem }) {
  return (
    <details className={styles.job} open={job.id === FEATURED_JOB_ID}>
      <summary onClick={() => audioManager.playEffect('forward')}>
        <h2>
          {job.title}, {job.org}
        </h2>
        <span className={styles.years}>{job.years}</span>
        <span className={styles.highlight}>{job.highlight}</span>
      </summary>
      <p className={styles.period}>{job.period}</p>
      <ul>
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </details>
  )
}

export function Resume() {
  return (
    <ScreenFrame screen="resume" title="Resume" footer="Select a job to see more about it.">
      <div className={styles.sheet}>
        <aside className={styles.side}>
          <h1>{NAME}</h1>
          <p>{RESUME_SUMMARY}</p>
          <a className="btn" href="/resume.pdf" download onClick={() => audioManager.playEffect('forward')}>
            <Icon name="down" />
            Download PDF
          </a>
          <h2>Education</h2>
          <ul>
            {EDUCATION.map((e) => (
              <li key={e.degree}>
                {e.degree}, {e.school}, {e.year}
              </li>
            ))}
          </ul>
          <h2>Certifications</h2>
          <ul>
            {CERTIFICATIONS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <h2>Tools</h2>
          <p>{TOOLS}</p>
        </aside>
        <section aria-label="Experience">
          {EXPERIENCE.map((job) => (
            <Job key={job.id} job={job} />
          ))}
        </section>
      </div>
    </ScreenFrame>
  )
}
