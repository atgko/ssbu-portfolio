import type { Theme } from './ThemeContext.ts'
import { CARRY_MS } from './timing.ts'
import styles from './carryOver.module.css'

const EASE = 'cubic-bezier(0.3, 0.7, 0.15, 1)'
const STAGGER_MS = 40
const LATE_IN_MS = 350
const LATE_OUT_MS = 180
/** Same points in both shapes, so the browser can morph between them. */
const SHAPE: Record<Theme, string> = {
  // Reaches past the tile, to keep the ring around the selected one
  ssbu: 'polygon(-12px -12px, calc(100% + 12px) -12px, calc(100% + 12px) 62%, calc(100% + 12px) calc(100% + 12px), -12px calc(100% + 12px), -12px 50%)',
  melee:
    'polygon(26px 0px, calc(100% + 0px) 0px, calc(100% + 0px) 62%, calc(100% - 26px) calc(100% + 0px), 0px calc(100% + 0px), 0px 50%)',
}

const parts = (world: Element, name: string) => [
  ...world.querySelectorAll<HTMLElement>(`[data-carry="${name}"]`),
]

const box = (element: Element) => {
  const { left, top, width, height } = element.getBoundingClientRect()
  return { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` }
}

const itemLook = (item: Element, theme: Theme) => ({
  ...box(item),
  backgroundColor: getComputedStyle(item).backgroundColor,
  clipPath: SHAPE[theme],
})

const labelLook = (label: Element) => {
  const { left, top, height } = label.getBoundingClientRect()
  const { fontSize, color, textShadow } = getComputedStyle(label)
  return { left: `${left}px`, top: `${top + height / 2}px`, fontSize, color, textShadow }
}

const emblemLook = (emblem: Element) => {
  const { borderTopWidth, borderTopColor, boxShadow } = getComputedStyle(emblem)
  return { ...box(emblem), borderWidth: borderTopWidth, borderColor: borderTopColor, boxShadow }
}

/** A copy of the item without its label, to ride along inside a stand-in. */
function skin(item: HTMLElement, theme: Theme) {
  const copy = item.cloneNode(true) as HTMLElement
  copy.querySelectorAll('[data-carry="label"]').forEach((label) => {
    ;(label as HTMLElement).style.visibility = 'hidden'
  })
  copy.removeAttribute('data-carry')
  const holder = document.createElement('div')
  holder.className = styles.skin ?? ''
  holder.dataset.theme = theme
  holder.append(copy)
  return holder
}

function look(world: HTMLElement, theme: Theme) {
  const emblem = parts(world, 'emblem')[0]!
  const labels = parts(world, 'label')
  return {
    items: parts(world, 'item').map((item) => itemLook(item, theme)),
    skins: parts(world, 'item').map((item) => skin(item, theme)),
    labels: labels.map(labelLook),
    names: labels.map((label) => label.textContent ?? ''),
    font: getComputedStyle(labels[0]!).fontFamily,
    emblem: emblemLook(emblem),
    logo: emblem.querySelector('img')!,
  }
}

function add(parent: HTMLElement, className: string | undefined, text = '') {
  const element = document.createElement('div')
  element.className = className ?? ''
  element.textContent = text
  parent.append(element)
  return element
}

/**
 * Turns one home menu into the other. Stand-ins for the tiles, their labels and the emblem travel
 * from where they are to where they will be, while the new menu opens in a circle behind them.
 * Each starts as an exact copy of the old item and ends as one of the new, so the real ones can be
 * hidden and shown in a single frame. Fading them instead left after-images.
 * `apply` changes the theme; both menus are always laid out, so both ends can be measured.
 */
export async function carryOver(
  worlds: HTMLElement,
  to: Theme,
  apply: () => void,
  onArrive: () => void,
): Promise<void> {
  const from: Theme = to === 'melee' ? 'ssbu' : 'melee'
  const leaving = worlds.querySelector<HTMLElement>(`[data-world="${from}"]`)
  const coming = worlds.querySelector<HTMLElement>(`[data-world="${to}"]`)
  if (!leaving || !coming) return apply()

  const ms = CARRY_MS[to]
  const start = look(leaving, from)
  leaving.dataset.showing = 'back'
  coming.dataset.showing = 'front'
  worlds.inert = true
  apply()
  const end = look(coming, to)

  const flight = add(worlds, styles.flight)
  const running: Animation[] = []
  const play = (el: Element, frames: Keyframe[], duration: number, delay = 0, easing = EASE) =>
    running.push(el.animate(frames, { duration, delay, easing, fill: 'both' }))
  const fadeIn = [{ opacity: 0 }, { opacity: 1 }]
  const fadeOut = [{ opacity: 1 }, { opacity: 0 }]
  const hidden = [{ opacity: 0 }, { opacity: 0 }]

  start.items.forEach((item, i) => {
    const standIn = add(flight, styles.item)
    const [oldSkin, newSkin] = [start.skins[i]!, end.skins[i]!]
    standIn.append(oldSkin, newSkin)
    play(standIn, [item, end.items[i]!], ms, i * STAGGER_MS)
    play(oldSkin, fadeOut, ms * 0.35, i * STAGGER_MS, 'linear')
    play(newSkin, fadeIn, ms * 0.45, ms * 0.35 + i * STAGGER_MS, 'linear')
  })
  const labels = start.labels.map((label, i) => {
    const element = add(flight, styles.label, start.names[i])
    element.style.fontFamily = start.font
    play(element, [label, end.labels[i]!], ms, i * STAGGER_MS)
    return element
  })

  const emblem = add(flight, styles.emblem)
  const [oldLogo, newLogo] = [start.logo, end.logo].map(
    (logo) => logo.cloneNode(true) as HTMLElement,
  )
  emblem.append(oldLogo!, newLogo!)
  play(emblem, [start.emblem, end.emblem], ms)
  // Two logos, because blending one from blue to gold would pass through green
  play(oldLogo!, fadeOut, ms * 0.6)
  play(newLogo!, fadeIn, ms * 0.6)

  for (const world of [leaving, coming]) {
    const real = [...parts(world, 'item'), ...parts(world, 'emblem')]
    real.forEach((el) => play(el, hidden, ms))
  }
  parts(leaving, 'late').forEach((el) => play(el, fadeOut, LATE_OUT_MS, 0, 'linear'))
  parts(coming, 'late').forEach((el) => play(el, fadeIn, LATE_IN_MS, ms - 200))

  const center = `${parseFloat(start.emblem.left) + parseFloat(start.emblem.width) / 2}px ${
    parseFloat(start.emblem.top) + parseFloat(start.emblem.height) / 2
  }px`
  const circle = (radius: string) => ({ clipPath: `circle(${radius} at ${center})` })
  play(coming, [circle('0px'), circle('130%')], ms, 120, 'ease-in-out')

  const timers = [
    window.setTimeout(() => labels.forEach((l) => (l.style.fontFamily = end.font)), ms * 0.45),
    window.setTimeout(onArrive, ms * 0.8),
  ]

  try {
    await Promise.all(running.map((animation) => animation.finished))
  } finally {
    timers.forEach((timer) => window.clearTimeout(timer))
    running.forEach((animation) => animation.cancel())
    flight.remove()
    delete leaving.dataset.showing
    delete coming.dataset.showing
    worlds.inert = false
  }
}

let isWarm = false

/**
 * Draws the Melee menu once behind the Ultimate one. In the mockup, the first switch froze for
 * about 600 ms without this. It helps most of the time, not always (see BACKLOG.md).
 */
export async function warmUp(worlds: HTMLElement): Promise<void> {
  // Only once per visit: on later returns the Ultimate menu is still fading in, and this would show through
  if (isWarm) return
  isWarm = true
  await document.fonts.ready
  const melee = worlds.querySelector<HTMLElement>('[data-world="melee"]')
  if (!melee || worlds.inert || document.documentElement.dataset.theme === 'melee') return
  melee.dataset.showing = 'under'
  const frames = [{ clipPath: 'circle(0px at 50% 50%)' }, { clipPath: 'circle(130% at 50% 50%)' }]
  await melee.animate(frames, 250).finished
  if (melee.dataset.showing === 'under') delete melee.dataset.showing
}
