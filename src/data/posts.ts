export interface Post {
  title: string
  path: string
  type: 'Analysis' | 'Build log' | 'Essay'
  topic: string
  summary: string
  /** Year and month, e.g. '2027-02'. Null until published: listed as in progress, hidden from search engines. */
  published: string | null
}

export const PULL_TIMING: Post = {
  title: 'Pull timing: when should the starter come out?',
  path: '/pull-timing',
  type: 'Analysis',
  topic: 'Baseball',
  summary:
    'A model that looks at every moment a manager could have pulled the starting pitcher, and estimates how many batters early or late the actual call was.',
  published: null,
}

/** Newest first. */
export const POSTS: readonly Post[] = [PULL_TIMING]

export function formatPublished(published: string): string {
  const [year, month] = published.split('-').map(Number)
  return new Date(year ?? 0, (month ?? 1) - 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}
