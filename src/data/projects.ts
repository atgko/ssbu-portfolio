export type ProjectStatus = 'Finished' | 'In progress'

export interface Project {
  id: string
  name: string
  role: string
  status: ProjectStatus
  description: string
  builtWith: string
  demoUrl: string | null
  githubUrl: string | null
  /** Page on this site about how it was made. */
  storyPath: string | null
  /** Background behind the picture, or behind the initial when there is no picture. */
  color: string
  image: string | null
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'wayfound',
    name: 'Wayfound',
    role: 'Product lead',
    status: 'Finished',
    description:
      'Tell it what kind of weekend you want. It checks trails, weather and light, then gives you one plan instead of twenty options.',
    builtWith: 'Conversational AI, live weather, trail data',
    demoUrl: 'https://wayfound-chi.vercel.app/',
    githubUrl: 'https://github.com/atgko/wayfound',
    storyPath: null,
    color: '#1b4b8f',
    image: '/Wayfound-preview.png',
  },
  {
    id: 'chalk',
    name: 'Chalk',
    role: 'Project manager, team of four',
    status: 'Finished',
    description:
      'Moves a professor’s syllabus to the next term. It shifts every date, flags holidays and breaks, and drafts quizzes and assignments for them to review. Our master’s capstone at the University of Utah.',
    builtWith: 'Python, Streamlit, a choice of AI providers',
    demoUrl: null,
    githubUrl: 'https://github.com/atgko/chalk',
    storyPath: null,
    color: '#8c1515',
    image: '/chalk-preview.png',
  },
  {
    id: 'signal',
    name: 'Signal',
    role: 'AI engineer',
    status: 'Finished',
    description:
      'Upload transcripts of sales calls and product interviews, get a ranked list of what to act on this week. Built and shipped for Paxel in two days.',
    builtWith: 'Python, Claude API, Streamlit',
    demoUrl: 'https://signalbypaxel.streamlit.app/',
    githubUrl: null,
    storyPath: null,
    color: '#5b2a86',
    image: '/signalbypaxel.png',
  },
  {
    id: 'pull-timing',
    name: 'Pull-Timing',
    role: 'Solo',
    status: 'In progress',
    description:
      'Which baseball teams take their starting pitcher out sooner than everyone else? A model that compares about 47,000 starts with what the average manager would have done.',
    builtWith: 'Python, Retrosheet play-by-play data, statistical modeling',
    demoUrl: null,
    githubUrl: 'https://github.com/atgko/mlb-pitching-changes',
    storyPath: null,
    color: '#14507a',
    image: null,
  },
  {
    id: 'pocketbeane',
    name: 'PocketBeane',
    role: 'Solo',
    status: 'In progress',
    description:
      'An assistant general manager for fantasy drafts. It looks for players the rest of the room is undervaluing.',
    builtWith: 'Claude API, Next.js',
    demoUrl: null,
    githubUrl: 'https://github.com/atgko/pocketbeane',
    storyPath: null,
    color: '#146b2e',
    image: null,
  },
  {
    id: 'ssbu-portfolio',
    name: 'This site',
    role: 'Solo',
    status: 'Finished',
    description:
      'A portfolio that works like the Super Smash Bros. Ultimate menu, down to the sounds.',
    builtWith: 'React, TypeScript, Vite',
    demoUrl: null,
    githubUrl: 'https://github.com/atgko/ssbu-portfolio',
    storyPath: '/build-story',
    color: '#a32018',
    image: '/og-preview.png',
  },
]
