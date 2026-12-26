import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { PULL_TIMING, type Post } from './src/data/posts.ts'

const SITE_URL = 'https://athavan.gg'
const META_BLOCK = /<!-- page-meta:start[\s\S]*?page-meta:end -->/

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

// No og:image yet: it will be the headline chart, once the model has results.
function articleMeta(post: Post): string {
  const title = escapeHtml(post.title)
  const summary = escapeHtml(post.summary)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${summary}" />`,
    ...(post.published ? [] : ['<meta name="robots" content="noindex" />']),
    '<meta property="og:type" content="article" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${summary}" />`,
    `<meta property="og:url" content="${SITE_URL}${post.path}" />`,
    '<meta name="twitter:card" content="summary" />',
  ].join('\n    ')
}

/** Link previews don't run JavaScript, so each article gets its own HTML file with its own tags. */
function articlePages(posts: readonly Post[]): Plugin {
  return {
    name: 'article-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      if (page?.type !== 'asset') this.error('index.html is missing from the build')
      const html = page.source.toString()
      if (!META_BLOCK.test(html)) this.error('index.html has no page-meta block')
      for (const post of posts) {
        this.emitFile({
          type: 'asset',
          fileName: `${post.path.slice(1)}/index.html`,
          source: html.replace(META_BLOCK, () => articleMeta(post)),
        })
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), articlePages([PULL_TIMING])],
})
