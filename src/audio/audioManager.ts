type Theme = 'ssbu' | 'melee'
type EffectType = 'break' | 'forward' | 'back'

const EFFECTS: Record<Theme, Record<EffectType, string>> = {
  ssbu: {
    break:   '/sounds/ssbubreak.wav',
    forward: '/sounds/se_menu_movieedit_cut.wav',
    back:    '/sounds/ssbuback.wav',
  },
  melee: {
    break:   '/sounds/ssbubreak.wav',
    forward: '/sounds/meleeforwarad.wav',
    back:    '/sounds/meleeback.wav',
  },
}

const MUSIC: Record<Theme, string> = {
  ssbu:  '/sounds/Super Smash Bros Ultimate - Menu Theme.mp3',
  melee: '/sounds/Super Smash Bros Melee - Menu Music Extended.mp3',
}

const EFFECT_VOLUME = 0.55
const MUSIC_VOLUME  = 0.28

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
  private bgMusic: HTMLAudioElement | null = null
  private currentMusicSrc: string | null = null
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

  setTheme(theme: Theme): void {
    this.theme = theme
    this.syncMusic()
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

  private syncMusic(): void {
    if (this.musicUnlocked && !this.muted && !this.quiet) {
      this.startMusic(MUSIC[this.theme])
    } else {
      this.bgMusic?.pause()
    }
  }

  private startMusic(src: string): void {
    if (this.bgMusic && this.currentMusicSrc === src) {
      if (this.bgMusic.paused) this.bgMusic.play().catch(() => {})
      return
    }
    if (this.bgMusic) {
      this.bgMusic.pause()
      this.bgMusic.src = ''
    }
    const audio = new Audio(src)
    audio.volume = MUSIC_VOLUME
    audio.loop = true
    audio.play().catch(() => {})
    this.bgMusic = audio
    this.currentMusicSrc = src
  }
}

export const audioManager = new AudioManager()
