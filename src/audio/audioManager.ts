type Theme = 'ssbu' | 'melee'
type EffectType = 'break' | 'forward' | 'back' | 'arrive'

const EFFECTS: Record<Theme, Record<EffectType, string>> = {
  ssbu: {
    break:   '/sounds/ssbubreak.wav',
    forward: '/sounds/se_menu_movieedit_cut.wav',
    back:    '/sounds/ssbuback.wav',
    arrive:  '/sounds/ssbuforward.wav',
  },
  melee: {
    break:   '/sounds/ssbubreak.wav',
    forward: '/sounds/meleeforwarad.wav',
    back:    '/sounds/meleeback.wav',
    arrive:  '/sounds/meleeforwarad.wav',
  },
}

const MUSIC: Record<Theme, string> = {
  ssbu:  '/sounds/Super Smash Bros Ultimate - Menu Theme.mp3',
  melee: '/sounds/Super Smash Bros Melee - Menu Music Extended.mp3',
}

const EFFECT_VOLUME = 0.55
const MUSIC_VOLUME  = 0.28
const FADE_STEP_MS  = 40

const MUTE_KEY = 'soundMuted'

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true'
  } catch {
    return false // Storage can be blocked, e.g. in some private windows
  }
}

function saveMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, String(muted))
  } catch {
    // The choice still applies to this visit
  }
}

export class AudioManager {
  private theme: Theme = 'ssbu'
  /** Kept for the whole visit, so each theme picks up where it left off. */
  private tracks = new Map<Theme, HTMLAudioElement>()
  private fadeTimer: ReturnType<typeof setInterval> | undefined
  private musicUnlocked = false
  private muted = readMuted()
  private quiet = false
  private hasPreloaded = false
  private ctx: AudioContext | null = null
  private buffers = new Map<string, AudioBuffer>()
  private listeners = new Set<() => void>()

  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext()
    }
    return this.ctx
  }

  /** Called by the portfolio, not on import, so quiet pages never download sounds. */
  preload(): void {
    if (this.hasPreloaded) return
    this.hasPreloaded = true
    const paths = new Set(Object.values(EFFECTS).flatMap((effects) => Object.values(effects)))
    for (const path of paths) {
      void this.loadBuffer(path)
    }
  }

  private async loadBuffer(path: string): Promise<void> {
    try {
      const ctx = this.getCtx()
      const res = await fetch(path)
      const raw = await res.arrayBuffer()
      const buf = await ctx.decodeAudioData(raw)
      this.buffers.set(path, buf)
    } catch {
      // Silently fail — HTMLAudioElement fallback handles it
    }
  }

  // Arrow functions so React's useSyncExternalStore can take them directly.
  isMuted = (): boolean => this.muted

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    saveMuted(muted)
    // Turning sound on is a click, so the browser now allows music.
    if (!muted) this.musicUnlocked = true
    this.syncMusic()
    this.listeners.forEach((listener) => listener())
  }

  /** Quiet pages (articles) never play sound, whatever the visitor's setting. */
  setQuiet(quiet: boolean): void {
    this.quiet = quiet
    this.syncMusic()
  }

  /** With `fadeMs`, the old music fades out while the new one fades in. */
  setTheme(theme: Theme, fadeMs = 0): void {
    this.theme = theme
    this.syncMusic(fadeMs)
  }

  unlock(): void {
    if (this.musicUnlocked) return
    this.musicUnlocked = true
    this.syncMusic()
  }

  playEffect(type: EffectType): void {
    if (this.muted || this.quiet) return
    const path = EFFECTS[this.theme][type]
    const ctx = this.getCtx()
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    const buf = this.buffers.get(path)
    if (buf) {
      const source = ctx.createBufferSource()
      source.buffer = buf
      const gain = ctx.createGain()
      gain.gain.value = EFFECT_VOLUME
      source.connect(gain)
      gain.connect(ctx.destination)
      source.start(0)
    } else {
      // Buffer not ready yet — fall back to HTMLAudioElement
      const audio = new Audio(path)
      audio.volume = EFFECT_VOLUME
      audio.play().catch(() => {})
    }
  }

  private syncMusic(fadeMs = 0): void {
    clearInterval(this.fadeTimer)
    if (!this.musicUnlocked || this.muted || this.quiet) {
      this.tracks.forEach((track) => track.pause())
      return
    }
    const next = this.track(this.theme)
    const others = [...this.tracks.values()].filter((track) => track !== next)
    if (fadeMs > 0 && next.paused) next.volume = 0
    if (next.paused) next.play().catch(this.retryOnInput)
    if (fadeMs > 0) {
      this.crossfade(next, others, fadeMs)
      return
    }
    next.volume = MUSIC_VOLUME
    others.forEach((track) => track.pause())
  }

  /** The browser can refuse to start music. Try again the next time the visitor does something. */
  private retryOnInput = (): void => {
    const retry = () => {
      removeEventListener('pointerdown', retry, true)
      removeEventListener('keydown', retry, true)
      this.syncMusic()
    }
    addEventListener('pointerdown', retry, true)
    addEventListener('keydown', retry, true)
  }

  private crossfade(next: HTMLAudioElement, others: HTMLAudioElement[], fadeMs: number): void {
    const from = next.volume
    const startedAt = Date.now()
    const othersFrom = others.map((track) => track.volume)
    this.fadeTimer = setInterval(() => {
      const done = Math.min(1, (Date.now() - startedAt) / fadeMs)
      next.volume = from + (MUSIC_VOLUME - from) * done
      others.forEach((track, i) => {
        track.volume = (othersFrom[i] ?? 0) * (1 - done)
      })
      if (done < 1) return
      clearInterval(this.fadeTimer)
      others.forEach((track) => track.pause())
    }, FADE_STEP_MS)
  }

  private track(theme: Theme): HTMLAudioElement {
    const existing = this.tracks.get(theme)
    if (existing) return existing
    const audio = new Audio(MUSIC[theme])
    audio.loop = true
    this.tracks.set(theme, audio)
    return audio
  }
}

export const audioManager = new AudioManager()
