import { useState } from 'react'
import { Link } from 'react-router-dom'
import fighterImg from '../../assets/personal/fighter.jpg'
import { formatPublished, POSTS } from '../../data/posts.ts'
import { INTRO, LINKS, NAME, PREFERRED_RULES, STRENGTHS, TITLE } from '../../data/profile.ts'
import { PROJECTS, type Project } from '../../data/projects.ts'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, TOOLS } from '../../data/resume.ts'
import { CopyEmail } from '../CopyEmail/CopyEmail.tsx'
import type { MenuItem } from '../HomeMenu/menu.ts'
import { Icon } from '../Icon/Icon.tsx'
import styles from './sections.module.css'

function AboutSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className={styles.about}>
      <img
        className={styles.photo}
        src={fighterImg}
        alt="Athavan, smiling, in a blue suit in front of autumn trees"
      />
      <div className={styles.pad}>
        <h1>{NAME}</h1>
        <p className={styles.lead}>
          {TITLE}. {INTRO}
        </p>
        <ul>
          {STRENGTHS.map((strength, i) => (
            <li key={strength.name}>
              <button
                type="button"
                className={styles.move}
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <strong>{strength.name}</strong>
                {open === i && (
                  <span>
                    <em>{strength.result}</em>
                    {strength.detail}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Picture({ project }: { project: Project }) {
  return project.image ? (
    <img src={project.image} alt="" data-photo={project.photo ? '' : undefined} />
  ) : (
    <b aria-hidden="true">{project.name[0]}</b>
  )
}

function ProjectsSection() {
  const [project, setProject] = useState<Project>(PROJECTS[0]!)

  return (
    <div className={styles.projects}>
      <div className={styles.shot} style={{ background: project.color }}>
        <Picture project={project} />
      </div>
      <div className={styles.pad} aria-live="polite">
        <h1>{project.name}</h1>
        <p className={styles.description}>{project.description}</p>
        <p className={styles.fact}>
          {project.role}. {project.status}.
        </p>
        <p className={styles.builtWith}>Built with {project.builtWith}.</p>
        <div className={styles.links}>
          {project.demoUrl && (
            <a className="btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Open {project.name}
            </a>
          )}
          {project.articlePath && (
            <a className="btn" href={project.articlePath}>
              Read the article
            </a>
          )}
          {project.githubUrl && (
            <a
              className="btn btnAlt"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              See the code
            </a>
          )}
        </div>
        {project.photo && (
          <p className={styles.credit}>
            <a href={project.photo.creditUrl} target="_blank" rel="noopener noreferrer">
              {project.photo.credit}
            </a>
          </p>
        )}
      </div>
      <div className={styles.stages} role="group" aria-label="All projects">
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            type="button"
            style={{ background: p.color }}
            aria-pressed={p === project}
            onClick={() => setProject(p)}
          >
            <Picture project={p} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function BlogSection() {
  return (
    <div className={`${styles.blog} ${styles.pad}`}>
      <h1>Blog</h1>
      {POSTS.map((post) => (
        <article key={post.path}>
          <p className={styles.when}>
            {post.published ? formatPublished(post.published) : 'In progress'}
          </p>
          {post.photo && <img src={post.photo.src} alt={post.photo.alt} />}
          <h2>
            {post.published ? (
              <Link to={post.path} reloadDocument={post.isStatic}>
                {post.title}
              </Link>
            ) : (
              post.title
            )}
          </h2>
          <p>{post.summary}</p>
          {post.photo && (
            <p className={styles.credit}>
              <a href={post.photo.creditUrl} target="_blank" rel="noopener noreferrer">
                {post.photo.credit}
              </a>
            </p>
          )}
        </article>
      ))}
    </div>
  )
}

function ResumeSection() {
  return (
    <div className={`${styles.resume} ${styles.pad}`}>
      <h1>Resume</h1>
      <a className="btn" href="/resume.pdf" download>
        <Icon name="down" />
        Download PDF
      </a>
      {EXPERIENCE.map((job, i) => (
        // The latest job starts open, to show that they all do
        <details key={job.id} className={styles.job} open={i === 0}>
          <summary>
            <h2>
              {job.title}, {job.org}
            </h2>
            <span>
              {job.years}. {job.highlight}
            </span>
          </summary>
          <ul>
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </details>
      ))}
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
    </div>
  )
}

function ContactSection() {
  const [email, ...others] = LINKS

  return (
    <div className={`${styles.contact} ${styles.pad}`}>
      <h1>Searching for opponent…</h1>
      <a className={styles.mail} href={email.href}>
        <b>Email me</b>
        {email.detail}
      </a>
      <CopyEmail />
      <div className={styles.pair}>
        {others.map((link) => (
          <a
            key={link.label}
            className="btn btnAlt"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
      <dl>
        {PREFERRED_RULES.map((rule) => (
          <div key={rule.label}>
            <dt>{rule.label}</dt>
            <dd>{rule.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** What each home-menu item opens. */
export function Section({ area }: { area: MenuItem['area'] }) {
  switch (area) {
    case 'smash':
      return <AboutSection />
    case 'spirits':
      return <ProjectsSection />
    case 'games':
      return <BlogSection />
    case 'vault':
      return <ResumeSection />
    case 'online':
      return <ContactSection />
  }
}
