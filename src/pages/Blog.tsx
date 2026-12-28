import { Link } from 'react-router-dom'
import { audioManager } from '../audio/audioManager.ts'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { formatPublished, POSTS, type Post } from '../data/posts.ts'
import styles from './Blog.module.css'

function PostPhoto({ photo }: { photo: NonNullable<Post['photo']> }) {
  return (
    <figure className={styles.photo}>
      <img src={photo.src} alt={photo.alt} />
      <figcaption>
        <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer">
          {photo.credit}
        </a>
      </figcaption>
    </figure>
  )
}

function PostPanel({ post }: { post: Post }) {
  return (
    <article className={styles.post}>
      <div className={styles.words}>
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
        <p>{post.published ? formatPublished(post.published) : 'In progress'}</p>
        {post.published && (
          <Link
            className="btn"
            to={post.path}
            reloadDocument={post.isStatic}
            aria-label={`Read the article: ${post.title}`}
            onClick={() => audioManager.playEffect('forward')}
          >
            Read the article
          </Link>
        )}
      </div>
      {post.photo && <PostPhoto photo={post.photo} />}
    </article>
  )
}

export function Blog() {
  return (
    <ScreenFrame screen="blog" title="Blog" footer="Notes on what I build and what I find out.">
      <h1 className={styles.hidden}>Blog</h1>
      {POSTS.map((post) => (
        <PostPanel key={post.path} post={post} />
      ))}
    </ScreenFrame>
  )
}
