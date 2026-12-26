/** Resume content shared by the desktop and mobile pages. Source: base resume, 2026-12-15. */

export interface ExperienceItem {
  id: string
  title: string
  org: string
  period: string
  location: string
  bullets: string[]
  color: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  school: string
  period: string
  location: string
  color: string
}

export interface CertItem {
  id: string
  name: string
  code: string
  issuer: string
  status: 'Earned' | 'In Progress'
  color: string
}

export interface SkillGroup {
  label: string
  color: string
  skills: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'utah-ta',
    title: 'Graduate Teaching Assistant',
    org: 'University of Utah',
    period: 'February 2026 – Present',
    location: 'Salt Lake City, UT',
    bullets: [
      'Support graduate courses in Project Management, Python Programming and Product Management',
      'Give students structured feedback on how they plan and deliver projects',
    ],
    color: '#cc2200',
  },
  {
    id: 'make-slc',
    title: 'Event Committee Chair',
    org: 'Make Salt Lake',
    period: 'January 2026 – July 2026',
    location: 'Salt Lake City, UT',
    bullets: ['Planned and ran monthly makerspace events with 60+ attendees and 4+ classes at once'],
    color: '#e86b1a',
  },
  {
    id: 'td-sm',
    title: 'Scrum Master, Wealth Management',
    org: 'TD Bank Group',
    period: 'March 2024 – January 2026',
    location: 'Toronto, ON',
    bullets: [
      'Took over four agile teams and cut release cycle time by 25%',
      'Ran quarterly planning for 40+ stakeholders and met over 90% of commitments',
      'Planned 2–3 production releases a quarter, about 15 digital features a year',
    ],
    color: '#2a78ff',
  },
  {
    id: 'td-pm',
    title: 'Project Manager, Wealth Management',
    org: 'TD Bank Group',
    period: 'April 2022 – March 2024',
    location: 'Toronto, ON',
    bullets: [
      'Led a $3M security remediation that closed ahead of its deadline despite a vendor delay',
      'Delivered a $4M upgrade of four wealth data systems on time and on budget',
      'Held budget forecasts to 95%+ accuracy across 3–4 projects at a time',
    ],
    color: '#22aa55',
  },
  {
    id: 'td-pa',
    title: 'Project Analyst, Wealth Management',
    org: 'TD Bank Group',
    period: 'April 2019 – April 2022',
    location: 'Toronto, ON',
    bullets: [
      'Ran financial planning for a $20M+ data portfolio of 12 projects',
      'Onboarded, trained and mentored three new analysts',
    ],
    color: '#f5c518',
  },
  {
    id: 'rbc',
    title: 'Project Coordinator, Finance IT',
    org: 'RBC',
    period: 'December 2017 – April 2019',
    location: 'Toronto, ON',
    bullets: [
      'Tracked forecasts and milestones for a portfolio covering 80 people across 3 teams',
      'Designed an intake process that cut last-minute requests to the data modeling team',
    ],
    color: '#d4377d',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'utah-ms',
    degree: 'Master of Science in Information Systems',
    institution: 'University of Utah',
    school: 'David Eccles School of Business',
    period: 'December 2026',
    location: 'Salt Lake City, UT',
    color: '#cc2200',
  },
  {
    id: 'humber-pm',
    degree: 'Ontario Graduate Certificate, Project Management',
    institution: 'Humber College',
    school: '',
    period: 'May 2017',
    location: 'Toronto, ON',
    color: '#22aa55',
  },
  {
    id: 'uoft-bsc',
    degree: 'Honors Bachelor of Science',
    institution: 'University of Toronto',
    school: 'Computer Science and Statistics',
    period: 'May 2016',
    location: 'Toronto, ON',
    color: '#2a78ff',
  },
]

export const CERTIFICATIONS: CertItem[] = [
  { id: 'pmp', name: 'Project Management Professional', code: 'PMP', issuer: 'PMI', status: 'Earned', color: '#2a78ff' },
  { id: 'cspo', name: 'Certified Scrum Product Owner', code: 'CSPO', issuer: 'Scrum Alliance', status: 'Earned', color: '#22aa55' },
  { id: 'safe', name: 'Certified SAFe 6 Scrum Master', code: 'SAFe 6', issuer: 'Scaled Agile', status: 'Earned', color: '#f5c518' },
  { id: 'lssgb', name: 'Lean Six Sigma Green Belt', code: 'LSSGB', issuer: 'IASSC', status: 'Earned', color: '#efa322' },
  { id: 'azure', name: 'Azure Fundamentals', code: 'AZ-900', issuer: 'Microsoft', status: 'In Progress', color: '#6c3ad1' },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Delivery',
    color: '#2a78ff',
    skills: ['Agile, waterfall and hybrid', 'Scheduling & critical path', 'Risk & issue logs', 'Change control', 'Steering committees'],
  },
  {
    label: 'Money & vendors',
    color: '#22aa55',
    skills: ['Budget management', 'Estimation', 'Vendor & SOW management'],
  },
  {
    label: 'Tools',
    color: '#f5c518',
    skills: ['Jira', 'Confluence', 'MS Project', 'Clarity PPM', 'SharePoint', 'Power Automate', 'Excel', 'Claude Code'],
  },
  {
    label: 'Technical',
    color: '#d4377d',
    skills: ['Python', 'SQL', 'Claude API', 'Tableau'],
  },
]
