import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { audioManager } from '../../audio/audioManager.ts'
import { formatPublished, type Post } from '../../data/posts.ts'
import styles from './ArticleLayout.module.css'

interface Props {
  post: Post
  repoUrl?: string
  children: ReactNode
}

/**
 * Reading layout for long posts. Children sit in a 65 to 75 character column;
 * add data-width="wide" to a figure to let a chart use more of the page.
 */
export function ArticleLayout({ post, repoUrl, children }: Props) {
  useEffect(() => {
    document.title = `${post.title} · Athavan Elangko`
  }, [post.title])

  useEffect(() => {
    audioManager.setQuiet(true)
    return () => audioManager.setQuiet(false)
  }, [])

  return (
    <div className={styles.page} data-theme="ssbu">
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Athavan Elangko
        </Link>
        <Link to="/blog">Blog</Link>
      </header>

      <main className={styles.main}>
        <article className={styles.article}>
          <h1>{post.title}</h1>
          <p className={styles.byline}>
            By Athavan Elangko, {post.published ? formatPublished(post.published) : 'in progress'}
          </p>
          {children}
        </article>
      </main>

      <footer className={styles.footer}>
        <p>Written by Athavan Elangko, who builds things and manages technical projects.</p>
        <nav aria-label="More from Athavan">
          <Link to="/">Portfolio</Link>
          {repoUrl && <a href={repoUrl}>Code for this article</a>}
          <a href="https://github.com/atgko">GitHub</a>
          <a href="https://www.linkedin.com/in/athavan-elangko">LinkedIn</a>
          <a href="mailto:athavan.elangko@gmail.com">Email</a>
        </nav>
      </footer>
    </div>
  )
}
