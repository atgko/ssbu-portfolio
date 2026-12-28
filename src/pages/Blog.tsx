import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { SoundToggle } from '../components/SoundToggle/SoundToggle.tsx'
import { StarsBackground } from '../components/StarsBackground/StarsBackground.tsx'
import { audioManager } from '../audio/audioManager.ts'
import { formatPublished, POSTS, type Post } from '../data/posts.ts'
import styles from './Blog.module.css'

function PostEntry({ post }: { post: Post }) {
  const details = (
    <>
      <p className={styles.meta}>
        <span>{post.published ? formatPublished(post.published) : 'In progress'}</span>
        <span>{post.type}</span>
        <span>{post.topic}</span>
      </p>
      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.summary}>{post.summary}</p>
    </>
  )

  if (!post.published) return <div className={styles.entry}>{details}</div>

  return (
    <Link
      to={post.path}
      reloadDocument={post.isStatic}
      className={`${styles.entry} ${styles.entryLink}`}
      onClick={() => audioManager.playEffect('forward')}
    >
      {details}
    </Link>
  )
}

export function Blog() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Blog · Athavan Elangko'
  }, [])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== 'b' || e.ctrlKey || e.metaKey || e.altKey) return
      audioManager.playEffect('back')
      navigate('/')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [navigate])

  return (
    <>
      <StarsBackground />
      <motion.main
        className={styles.page}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <header className={styles.topBar}>
          <Link to="/" className={styles.backBtn} onClick={() => audioManager.playEffect('back')}>
            ← MAIN MENU
          </Link>
          <SoundToggle />
        </header>

        <div className={styles.content}>
          <h1 className={styles.heading}>Blog</h1>
          <p className={styles.intro}>
            Notes on what I build and what I find out. Finished work lives in{' '}
            <Link to="/projects">Projects</Link>.
          </p>
          <ul className={styles.list}>
            {POSTS.map((post) => (
              <li key={post.path}>
                <PostEntry post={post} />
              </li>
            ))}
          </ul>
        </div>
      </motion.main>
    </>
  )
}
