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
  photo?: { src: string; alt: string; credit: string; creditUrl: string }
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
  photo: {
    src: '/bullpen/photo.jpg',
    alt: 'Blue Jays players and their manager gather on the mound for a pitching change.',
    credit: 'Photo: Johnmaxmena2, CC BY 4.0, cropped',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Chad_Green_and_club.png',
  },
}

/** Newest first. */
export const POSTS: readonly Post[] = [BULLPEN]

export function formatPublished(published: string): string {
  const [year, month] = published.split('-').map(Number)
  return new Date(year ?? 0, (month ?? 1) - 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })
}
