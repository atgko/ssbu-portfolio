/** Resume content shared by the desktop and mobile pages. Source: base resume, 2026-12-15. */

export interface ExperienceItem {
  id: string
  title: string
  org: string
  years: string
  /** Exact dates and place, shown once a job is opened. */
  period: string
  /** The one line to read if you read nothing else. */
  highlight: string
  bullets: readonly string[]
}

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'utah-ta',
    title: 'Graduate Teaching Assistant',
    org: 'University of Utah',
    years: '2026 – Present',
    period: 'February 2026 – Present, Salt Lake City',
    highlight: 'Project management, Python and product courses.',
    bullets: [
      'Support graduate courses in project management, Python programming and product management.',
      'Give students structured feedback on how they plan and deliver projects.',
    ],
  },
  {
    id: 'td-sm',
    title: 'Scrum Master',
    org: 'TD Bank Group',
    years: '2024 – 2026',
    period: 'March 2024 – January 2026, Wealth Management, Toronto',
    highlight: 'Four teams, releases 25% faster.',
    bullets: [
      'Took over four agile teams and cut release cycle time by 25%.',
      'Ran quarterly planning for 40+ stakeholders and met over 90% of commitments.',
      'Planned 2–3 production releases a quarter, about 15 digital features a year.',
    ],
  },
  {
    id: 'td-pm',
    title: 'Project Manager',
    org: 'TD Bank Group',
    years: '2022 – 2024',
    period: 'April 2022 – March 2024, Wealth Management, Toronto',
    highlight: 'A $4M upgrade, on time and on budget.',
    bullets: [
      'Delivered a $4M upgrade of four wealth data systems on time and on budget.',
      'Led a $3M security fix that closed ahead of its deadline despite a vendor delay.',
      'Held budget forecasts to 95%+ accuracy across 3–4 projects at a time.',
    ],
  },
  {
    id: 'td-pa',
    title: 'Project Analyst',
    org: 'TD Bank Group',
    years: '2019 – 2022',
    period: 'April 2019 – April 2022, Wealth Management, Toronto',
    highlight: 'Finances for a $20M+ portfolio.',
    bullets: [
      'Ran financial planning for 12 data projects worth $20M+.',
      'Onboarded, trained and mentored three new analysts.',
    ],
  },
  {
    id: 'rbc',
    title: 'Project Coordinator',
    org: 'RBC',
    years: '2017 – 2019',
    period: 'December 2017 – April 2019, Finance IT, Toronto',
    highlight: 'Kept 3 teams and 80 people on schedule.',
    bullets: [
      'Tracked forecasts and milestones for 80 people across 3 teams.',
      'Designed an intake process that cut last-minute requests to the data modeling team.',
    ],
  },
]

/** Opened when the page loads, so visitors can see that jobs expand. */
export const FEATURED_JOB_ID = 'td-pm'

export const EDUCATION = [
  { degree: 'M.S. Information Systems', school: 'University of Utah', year: '2026' },
  { degree: 'Project Management certificate', school: 'Humber College', year: '2017' },
  {
    degree: 'B.Sc. Computer Science and Statistics',
    school: 'University of Toronto',
    year: '2016',
  },
] as const

export const CERTIFICATIONS = [
  'Project Management Professional (PMP)',
  'Certified Scrum Product Owner (CSPO)',
  'SAFe 6 Scrum Master',
  'Lean Six Sigma Green Belt',
] as const

export const TOOLS =
  'Jira, Confluence, MS Project, Power Automate, Python, SQL, Claude API, Tableau'

export const RESUME_SUMMARY =
  'More than eight years delivering technology and data projects at two of Canada’s largest banks. Now also building with AI.'
