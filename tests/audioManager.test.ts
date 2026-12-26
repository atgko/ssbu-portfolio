import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'

const MUTE_KEY = 'soundMuted'

class FakeAudio {
  static created: FakeAudio[] = []
  paused = true
  volume = 1
  loop = false
  src: string
  constructor(src: string) {
    this.src = src
    FakeAudio.created.push(this)
  }
  play() {
    this.paused = false
    return Promise.resolve()
  }
  pause() {
    this.paused = true
  }
}

class FakeAudioContext {
  state = 'running'
  resume() {
    return Promise.resolve()
  }
}

const store = new Map<string, string>()
Object.assign(globalThis, {
  Audio: FakeAudio,
  AudioContext: FakeAudioContext,
})
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  },
})

const { AudioManager } = await import('../src/audio/audioManager.ts')

const playing = () => FakeAudio.created.filter((audio) => !audio.paused)

beforeEach(() => {
  store.clear()
  FakeAudio.created = []
})

test('plays music once unlocked', () => {
  const manager = new AudioManager()
  manager.unlock()
  assert.equal(playing().length, 1)
})

test('muting pauses music and unmuting resumes the same track', () => {
  const manager = new AudioManager()
  manager.unlock()
  manager.setMuted(true)
  assert.equal(playing().length, 0)
  manager.setMuted(false)
  assert.equal(playing().length, 1)
  assert.equal(FakeAudio.created.length, 1)
})

test('stays silent when unlocked while muted, including effects', () => {
  store.set(MUTE_KEY, 'true')
  const manager = new AudioManager()
  manager.unlock()
  manager.playEffect('forward')
  assert.equal(manager.isMuted(), true)
  assert.equal(FakeAudio.created.length, 0)
})

test('remembers the choice for the next visit', () => {
  new AudioManager().setMuted(true)
  assert.equal(new AudioManager().isMuted(), true)
})

test('changing theme while muted does not start music', () => {
  const manager = new AudioManager()
  manager.unlock()
  manager.setMuted(true)
  manager.setTheme('melee')
  assert.equal(playing().length, 0)
  manager.setMuted(false)
  assert.match(playing()[0]?.src ?? '', /Melee/)
})

test('a quiet page pauses music and leaving it resumes', () => {
  const manager = new AudioManager()
  manager.unlock()
  manager.setQuiet(true)
  assert.equal(playing().length, 0)
  manager.setQuiet(false)
  assert.equal(playing().length, 1)
})

test('a quiet page never starts music, even if unlocked there', () => {
  const manager = new AudioManager()
  manager.setQuiet(true)
  manager.unlock()
  manager.playEffect('back')
  assert.equal(FakeAudio.created.length, 0)
})

test('notifies subscribers until they unsubscribe', () => {
  const manager = new AudioManager()
  let calls = 0
  const unsubscribe = manager.subscribe(() => calls++)
  manager.setMuted(true)
  unsubscribe()
  manager.setMuted(false)
  assert.equal(calls, 1)
})
