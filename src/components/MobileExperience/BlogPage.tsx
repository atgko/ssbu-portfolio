import { Link } from 'react-router-dom'
import { formatPublished, POSTS } from '../../data/posts.ts'
import styles from './BlogPage.module.css'

export function BlogPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <h2 className={styles.heading}>Blog</h2>
        <p className={styles.intro}>Notes on what I build and what I find out.</p>
        <ul className={styles.list}>
          {POSTS.map((post) => (
            <li key={post.path} className={styles.entry}>
              <span className={styles.meta}>
                {post.published ? formatPublished(post.published) : 'In progress'}
              </span>
              <h3 className={styles.title}>
                {post.published ? <Link to={post.path}>{post.title}</Link> : post.title}
              </h3>
              <p className={styles.summary}>{post.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
