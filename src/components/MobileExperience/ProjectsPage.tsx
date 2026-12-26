import { useRef, useState, type TouchEvent } from 'react'
import { PROJECTS, type Project } from '../../data/projects.ts'
import shared from './MobilePage.module.css'
import styles from './ProjectsPage.module.css'

function stopSwipe(e: TouchEvent) {
  e.stopPropagation()
}

function Art({ project }: { project: Project }) {
  return (
    <div className={styles.art} style={{ background: project.color }}>
      {project.image ? <img src={project.image} alt="" /> : <b aria-hidden="true">{project.name[0]}</b>}
    </div>
  )
}

export function ProjectsPage() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [project, setProject] = useState<Project>(PROJECTS[0]!)

  function open(next: Project) {
    setProject(next)
    dialog.current?.showModal()
  }

  return (
    <div className={shared.page} data-screen="projects">
      <div className={`${shared.content} ${styles.content}`}>
        <h2 className={shared.heading}>Projects</h2>
        <div className={styles.grid}>
          {PROJECTS.map((p) => (
            <button key={p.id} type="button" className={styles.tile} onClick={() => open(p)}>
              <Art project={p} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* A modal dialog sits above the swipe track; touches inside it must not turn the page. */}
      <dialog
        ref={dialog}
        className={styles.sheet}
        aria-labelledby="project-name"
        onTouchStart={stopSwipe}
        onTouchEnd={stopSwipe}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <div className={styles.sheetBody}>
          <h2 id="project-name">{project.name}</h2>
          <p>{project.description}</p>
          <dl className={styles.facts}>
            <dt>My role</dt>
            <dd>{project.role}</dd>
            <dt>Status</dt>
            <dd>{project.status}</dd>
            <dt>Built with</dt>
            <dd>{project.builtWith}</dd>
          </dl>
          <div className={styles.links}>
            {project.demoUrl && (
              <a className="btn" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                Open {project.name}
              </a>
            )}
            {project.githubUrl && (
              <a className="btn btnAlt" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                See the code
              </a>
            )}
            <button type="button" className="btn btnAlt" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}
