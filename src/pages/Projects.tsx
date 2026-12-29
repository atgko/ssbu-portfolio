import { Link } from 'react-router-dom'
import { audioManager } from '../audio/audioManager.ts'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { PROJECTS, type Project } from '../data/projects.ts'
import { usePicker } from '../hooks/usePicker.ts'
import styles from './Projects.module.css'

function Art({ project }: { project: Project }) {
  return (
    <div className={styles.art} style={{ background: project.color }}>
      {project.image ? (
        <img src={project.image} alt="" data-photo={project.photo ? '' : undefined} />
      ) : (
        <b aria-hidden="true">{project.name[0]}</b>
      )}
    </div>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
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
      {project.storyPath && (
        <Link
          className="btn"
          to={project.storyPath}
          onClick={() => audioManager.playEffect('forward')}
        >
          Read how it was built
        </Link>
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
  )
}

export function Projects() {
  const { selected, itemProps } = usePicker(PROJECTS.length)
  const project = PROJECTS[selected]!

  return (
    <ScreenFrame screen="projects" title="Projects" footer={`Built with: ${project.builtWith}`}>
      <div className={styles.layout}>
        <section className={styles.detail} aria-label="Selected project">
          <Art project={project} />
          <h1>{project.name}</h1>
          <p className={styles.description}>{project.description}</p>
          <dl className={styles.facts}>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>
          <ProjectLinks project={project} />
          {project.photo && (
            <p className={styles.credit}>
              <a href={project.photo.creditUrl} target="_blank" rel="noopener noreferrer">
                {project.photo.credit}
              </a>
            </p>
          )}
        </section>
        <div className={styles.grid} role="group" aria-label="All projects">
          {PROJECTS.map((p, i) => (
            <button key={p.id} className={styles.tile} {...itemProps(i)}>
              <Art project={p} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    </ScreenFrame>
  )
}
