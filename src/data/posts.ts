export interface Post {
  title: string
  path: string
  type: 'Analysis' | 'Build log' | 'Essay'
  topic: string
  summary: string
  /** Year and month, e.g. '2027-02'. Null until published: listed as in progress, hidden from search engines. */
  published: string | null
  /** A ready-made page in public/, outside the app, so its link has to load the page in full. */
  isStatic?: boolean
}

export const BULLPEN: Post = {
  title: 'Did the Blue Jays bullpen choke when it mattered?',
  path: '/bullpen',
  type: 'Analysis',
  topic: 'Baseball',
  summary:
    'Do relievers get worse when the game is on the line? I checked 715,000 batters they faced from 2015 to 2025, and where the Blue Jays fit.',
  published: '2026-12',
  isStatic: true,
}

export const PULL_TIMING: Post = {
  title: 'Pull timing: when should the starter come out?',
  path: '/pull-timing',
  type: 'Analysis',
  topic: 'Baseball',
  summary:
    'I compared about 47,000 baseball starts with what the average manager would have done, to see which teams really pull their pitchers early. My own team turned out to be average.',
  published: null,
}

/** Newest first. */
export const POSTS: readonly Post[] = [BULLPEN, PULL_TIMING]

export function formatPublished(published: string): string {
  const [year, month] = published.split('-').map(Number)
  return new Date(year ?? 0, (month ?? 1) - 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}
