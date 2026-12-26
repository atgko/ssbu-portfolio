/** Facts and contact details shared by the desktop and mobile pages. */

export const NAME = 'Athavan Elangko'
export const TITLE = 'Product and technical program manager'
export const BACKGROUND =
  '8+ years in banking and fintech. M.S. Information Systems, University of Utah.'
export const INTRO =
  'I like taking something ambiguous and shaping it into something that works.'

export interface Strength {
  name: string
  result: string
  detail: string
}

/** Each strength is backed by something in the base resume. */
export const STRENGTHS: readonly Strength[] = [
  {
    name: 'Deliver on time',
    result: 'A $4M upgrade, on time and on budget.',
    detail: 'Four wealth data systems at TD, delivered in agile sprints.',
  },
  {
    name: 'Stay calm under pressure',
    result: 'Closed a $3M security fix ahead of its deadline.',
    detail:
      'The vendor slipped, so I rebuilt the plan and tracked the work every week until it was done.',
  },
  {
    name: 'Bring people along',
    result: '40+ stakeholders, over 90% of commitments met.',
    detail: 'Quarterly planning across four teams, with every dependency followed to an answer.',
  },
  {
    name: 'Build it myself',
    result: 'A working AI agent for Paxel.',
    detail: 'Written in Python with the Claude API, then demoed to their Chief Product Officer.',
  },
]

export const LINKS = [
  {
    icon: 'mail',
    label: 'Email',
    detail: 'athavan.elangko@gmail.com',
    href: 'mailto:athavan.elangko@gmail.com',
  },
  {
    icon: 'person',
    label: 'LinkedIn',
    detail: 'in/athavan-elangko',
    href: 'https://www.linkedin.com/in/athavan-elangko',
  },
  { icon: 'code', label: 'GitHub', detail: '@atgko', href: 'https://github.com/atgko' },
] as const

export const HOME_BASE = { icon: 'pin', label: 'Salt Lake City', detail: 'Mountain Time' } as const

export const PREFERRED_RULES = [
  { label: 'Looking for', value: 'Full-time' },
  { label: 'Location', value: 'Salt Lake City, Chicago, Toronto, Vancouver' },
  { label: 'Remote', value: 'Open to remote' },
  { label: 'Relocation', value: 'Open to relocating' },
] as const
