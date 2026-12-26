const PATHS = {
  back: 'M9 7L4 12l5 5M4 12h11a5 5 0 010 10',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  person: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 4-7 8-7s8 2 8 7',
  pin: 'M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  down: 'M12 4v11M7 11l5 5 5-5M4 20h16',
} as const

export type IconName = keyof typeof PATHS

/** Decorative line icon, sized by the surrounding font size. Always pair it with a text label. */
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
