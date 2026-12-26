const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const body = document.body
const stage = $('#stage')
const emblem = $('#emblem')

const MENU = [
  { n: 'About', area: 'about', c: '#c8281f', t: 'A great place to get started!', next: ['Who I am', 'Four strengths'] },
  { n: 'Projects', area: 'projects', c: '#1f8f43', t: 'See what I have built.', next: ['Wayfound', 'Chalk', 'Signal', 'and three more'] },
  { n: 'Blog', area: 'blog', c: '#2a78ff', t: 'Notes on what I build and what I find out.', next: ['Pull timing'] },
  { n: 'Resume', area: 'resume', c: '#d4377d', t: 'Everything on one page.', next: ['Experience', 'Education', 'Download PDF'] },
  { n: 'Contact', area: 'contact', c: '#efa322', t: 'Ready up and send a message.', next: ['Email', 'LinkedIn', 'GitHub'] },
]
const PROJECTS = [
  { n: 'Wayfound', c: '#1b4b8f', img: 'Wayfound-preview.png', r: 'Product lead', s: 'Finished', k: 'Conversational AI, live weather, trail data', d: 'Tell it what kind of weekend you want. It checks trails, weather and light, then gives you one plan instead of twenty options.' },
  { n: 'Chalk', c: '#8c1515', img: 'chalk-preview.png', r: 'Project manager, team of four', s: 'Finished', k: 'Python, Streamlit, a choice of AI providers', d: 'Moves a professor’s syllabus to the next term, flags holidays and breaks, and drafts quizzes and assignments for review.' },
  { n: 'Signal', c: '#5b2a86', img: 'signalbypaxel.png', r: 'AI engineer', s: 'Finished', k: 'Python, Claude API, Streamlit', d: 'Upload transcripts of sales calls and product interviews, get a ranked list of what to act on this week.' },
  { n: 'Pull-Timing', c: '#14507a', r: 'Solo', s: 'In progress', k: 'Python, Retrosheet play-by-play data', d: 'Which baseball teams take their starting pitcher out sooner than everyone else?' },
  { n: 'PocketBeane', c: '#146b2e', r: 'Solo', s: 'In progress', k: 'Claude API, Next.js', d: 'An assistant general manager for fantasy drafts.' },
  { n: 'This site', c: '#a32018', img: 'og-preview.png', r: 'Solo', s: 'Finished', k: 'React, TypeScript, Vite', d: 'A portfolio that works like the Super Smash Bros. Ultimate menu, down to the sounds.' },
]
/* Ultimate neighbors by arrow key; Melee is a plain list */
const NEAR = [{ r: 2, d: 1 }, { u: 0, r: 4 }, { l: 0, d: 3 }, { l: 0, u: 2, d: 4 }, { l: 1, u: 3 }]
const HOW_BACK = { melee: 'Melee mode. Press L, R, A, Space to go back.', ultimate: 'Back to Ultimate.' }

const state = { item: 0, project: 0, move: 'carry', slow: 1, busy: false, said: '' }
const game = () => body.dataset.game
const view = () => body.dataset.view

/* ---------- Markup ---------- */
const rings = '<svg viewBox="-100 -100 200 200" stroke-width=".5" aria-hidden="true"><circle r="34"/><circle r="52" stroke-width="1.6" stroke-dasharray="110 40 60 20"/><ellipse rx="92" ry="38" transform="rotate(24)"/><ellipse rx="96" ry="52" transform="rotate(-38)" stroke-width="1"/><circle r="76" stroke-dasharray="4 3"/></svg>'
const space = `<div class="space">${rings}</div>`
$('#ultimate').innerHTML = `<div class="tiles">${MENU.map((m) => `<button class="tile" style="--c:${m.c};grid-area:${m.area}">${m.n}</button>`).join('')}</div><footer class="tag"></footer>`
$('#melee').innerHTML = `${space}<div class="frame"><h1 class="title">Main Menu</h1></div><div class="next"></div><div class="bars">${MENU.map((m, i) => `<button class="bar" style="--i:${i};--off:${i - 2};--even:${i % 2 ? 0 : 1}"><span>${m.n}</span></button>`).join('')}</div><p class="help tag"></p>`
const art = (p) => `<div class="art" style="--c:${p.c}">${p.img ? `<img src="../../public/${p.img}" alt="">` : p.n[0]}</div>`
$('#inside').innerHTML = `${space}<div class="frame"><button class="title back">Projects</button></div><header class="p-top"><button class="p-back back">Projects</button></header><div class="p-body"><div class="p-detail"></div><div class="p-grid">${PROJECTS.map((p) => `<button>${art(p)}<span>${p.n}</span></button>`).join('')}</div></div><footer class="p-foot tag"></footer><p class="help tag"></p>`

/* ---------- Drawing the current state ---------- */
function draw() {
  const m = MENU[state.item]
  const p = PROJECTS[state.project]
  emblem.style.setProperty('--ring', m.c)
  for (const set of ['.tile', '.bar']) $$(set).forEach((el, i) => el.setAttribute('aria-pressed', i === state.item))
  $('.next').innerHTML = `<small>Next screen</small><ul>${m.next.map((x) => `<li>${x}</li>`).join('')}</ul>`
  $$('.p-grid button').forEach((el, i) => el.setAttribute('aria-pressed', i === state.project))
  $('.p-detail').innerHTML = `${art(p)}<h1>${p.n}</h1><p>${p.d}</p><dl><div><dt>My role</dt><dd>${p.r}</dd></div><div><dt>Status</dt><dd>${p.s}</dd></div></dl>`
  $$('.tag').forEach((el) => { el.textContent = state.said || (el.closest('#inside') ? `Built with: ${p.k}` : m.t) })
  $('.inside .help').style.visibility = game() === 'melee' ? 'inherit' : 'hidden'
  $('#go').textContent = game() === 'melee' ? 'Switch to Ultimate' : 'Switch to Melee'
}
let sayTimer
function say(text) {
  state.said = text
  clearTimeout(sayTimer)
  sayTimer = setTimeout(() => { state.said = ''; draw() }, 4500)
}

/* ---------- Sound ---------- */
const dir = '../../public/sounds/'
const VOLUME = 0.28
const music = { ultimate: 'Super Smash Bros Ultimate - Menu Theme.mp3', melee: 'Super Smash Bros Melee - Menu Music Extended.mp3' }
for (const k in music) {
  music[k] = Object.assign(new Audio(dir + encodeURIComponent(music[k])), { loop: true, volume: 0, preload: 'auto' })
}
const FX = {
  ultimate: { forward: 'se_menu_movieedit_cut.wav', back: 'ssbuback.wav', arrive: 'ssbuforward.wav' },
  melee: { forward: 'meleeforwarad.wav', back: 'meleeback.wav', arrive: 'meleeforwarad.wav' },
}
let soundOn = true
let started = false
function fx(name, of = game()) {
  if (!soundOn) return
  const a = new Audio(dir + FX[of][name])
  a.volume = 0.5
  a.play().catch(() => {})
}
/** Old music fades out while the new one fades in. Each picks up where it left off. */
let fadeId = 0
function crossfade(to, ms, gap = 0) {
  const id = ++fadeId
  const from = to === 'melee' ? 'ultimate' : 'melee'
  const a = music[from].volume
  const b = music[to].volume
  const goal = soundOn && started ? VOLUME : 0
  if (goal) music[to].play().catch(() => {})
  const t0 = performance.now()
  const part = (t) => Math.min(1, Math.max(0, t))
  const step = (now) => {
    if (id !== fadeId) return
    const t = now - t0
    music[from].volume = a * (1 - part(t / ms))
    music[to].volume = b + (goal - b) * part((t - gap) / ms)
    if (t < ms + gap) return requestAnimationFrame(step)
    music[from].pause()
    if (!goal) music[to].pause()
  }
  requestAnimationFrame(step)
}
addEventListener('pointerdown', start, { once: true, capture: true })
addEventListener('keydown', start, { once: true, capture: true })
function start() { if (!started) { started = true; crossfade(game(), 400) } }

/* ---------- Animation helpers ---------- */
const EASE = 'cubic-bezier(.3,.7,.15,1)'
const anim = (el, frames, ms, delay = 0, easing = EASE) =>
  el.animate(frames, { duration: ms * state.slow, delay: delay * state.slow, easing, fill: 'both' }).finished
const wait = (ms) => new Promise((r) => setTimeout(r, ms * state.slow))
const settle = () => document.getAnimations().filter((a) => !(a instanceof CSSAnimation)).forEach((a) => a.cancel())
const box = (el) => {
  const r = el.getBoundingClientRect()
  const s = stage.getBoundingClientRect()
  return { left: `${r.left - s.left}px`, top: `${r.top - s.top}px`, width: `${r.width}px`, height: `${r.height}px` }
}
const emblemLook = () => {
  const e = getComputedStyle(emblem)
  return { left: e.left, top: e.top, width: e.width, borderWidth: e.borderTopWidth, borderColor: e.borderTopColor, boxShadow: e.boxShadow }
}
const arrive = (ms, delay = 0) => $$('.bar').forEach((b, i) => anim(b, [{ transform: 'translateX(-60cqw)' }, { transform: 'none' }], ms, delay + i * 45))

/* ---------- The switches. Each gets the game it is going to. ---------- */
const MOVES = {
  /* The emblem holds the center, and each label travels to its new place. */
  async carry(to) {
    const ms = to === 'melee' ? 1150 : 800
    const old = game() === 'melee' ? $$('.bar') : $$('.tile')
    const look = (el, melee, i) => ({
      ...box(el),
      background: melee ? (i === state.item ? '#ffe11f' : '#171104') : MENU[i].c,
      clipPath: melee ? 'polygon(26px 0, 100% 0, 100% 62%, calc(100% - 26px) 100%, 0 100%, 0 50%)' : 'polygon(0px 0, 100% 0, 100% 62%, calc(100% - 0px) 100%, 0 100%, 0 50%)',
    })
    // Labels travel on their own, so they land exactly where the real ones sit
    const text = (el, melee, i) => {
      const range = document.createRange()
      range.selectNodeContents(el)
      const r = range.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      return {
        left: `${r.left - s.left}px`,
        top: `${r.top + r.height / 2 - s.top}px`,
        fontSize: getComputedStyle(el).fontSize,
        color: melee ? (i === state.item ? '#000000' : '#d9a326') : '#ffffff',
      }
    }
    const textFrom = old.map((el, i) => text(el, game() === 'melee', i))
    const from = old.map((el, i) => look(el, game() === 'melee', i))
    const ringA = emblemLook()
    const leaving = $(game() === 'melee' ? '#melee' : '#ultimate')
    body.dataset.game = to
    draw()
    const coming = $(to === 'melee' ? '#melee' : '#ultimate')
    leaving.classList.add('showing')
    coming.style.zIndex = 1
    const now = to === 'melee' ? $$('.bar') : $$('.tile')
    const ringB = emblemLook()
    const at = `${parseFloat(ringA.left)}px ${parseFloat(ringA.top)}px`
    ;[...old, ...now].forEach((el) => { el.style.opacity = 0 })
    crossfade(to, ms * state.slow)
    const jobs = MENU.map((m, i) => {
      const g = Object.assign(document.createElement('div'), { className: 'ghost' })
      const label = Object.assign(document.createElement('b'), { className: 'ghost-label', textContent: m.n })
      label.style.fontFamily = to === 'melee' ? 'Rajdhani' : 'Arial'
      $('#ghosts').append(g, label)
      const end = look(now[i], to === 'melee', i)
      setTimeout(() => { label.style.fontFamily = to === 'melee' ? 'Arial' : 'Rajdhani' }, ms * 0.45 * state.slow)
      anim(label, [textFrom[i], text(now[i], to === 'melee', i)], ms, i * 40)
      return anim(g, [from[i], end], ms, i * 40)
    })
    jobs.push(anim(emblem, [ringA, ringB], ms), anim($(to === 'melee' ? '.gold' : '.blue', emblem), [{ opacity: 0 }, { opacity: 1 }], ms * 0.6), anim($(to === 'melee' ? '.blue' : '.gold', emblem), [{ opacity: 1 }, { opacity: 0 }], ms * 0.6))
    jobs.push(anim(coming, [{ clipPath: `circle(0 at ${at})` }, { clipPath: `circle(130% at ${at})` }], ms, 120, 'ease-in-out'))
    if (to === 'melee') $$('#melee :is(.frame, .next, .help)').forEach((el) => jobs.push(anim(el, [{ opacity: 0 }, { opacity: 1 }], 350, ms - 100)))
    wait(ms * 0.8).then(() => fx('arrive', to))
    await Promise.all(jobs)
    leaving.classList.remove('showing')
    coming.style.zIndex = ''
    ;[...old, ...now].forEach((el) => { el.style.opacity = '' })
    // Fade the stand-ins out over the real thing, so borders do not pop in
    await anim($('#ghosts'), [{ opacity: 1 }, { opacity: 0 }], 160, 0, 'linear')
    $('#ghosts').replaceChildren()
  },
  /* Lights down, the emblem turns over, lights up on the other game. */
  async disc(to) {
    const down = to === 'melee' ? 550 : 350
    const up = to === 'melee' ? 700 : 450
    const worlds = [$('#ultimate'), $('#melee'), $('#inside')]
    crossfade(to, down * state.slow, (down + 250) * state.slow)
    await Promise.all(worlds.map((w) => anim(w, [{ opacity: 1 }, { opacity: 0 }], down, 0, 'ease-in')))
    const ringA = emblemLook()
    body.dataset.game = to
    const ringB = emblemLook()
    body.dataset.game = to === 'melee' ? 'ultimate' : 'melee'
    await anim(emblem, [{ ...ringA, transform: 'rotateY(0)' }, { left: ringB.left, top: ringB.top, width: ringB.width, transform: 'rotateY(90deg)' }], 260, 0, 'ease-in')
    body.dataset.game = to
    draw()
    anim(emblem, [{ ...ringB, transform: 'rotateY(-90deg)' }, { ...ringB, transform: 'rotateY(0)' }], 300, 0, 'ease-out')
    await wait(200)
    fx('arrive', to)
    if (to === 'melee') arrive(520)
    await Promise.all(worlds.map((w) => anim(w, [{ opacity: 0 }, { opacity: 1 }], up, 0, 'ease-out')))
    await wait(to === 'melee' ? 120 : 0)
  },
  /* The abrupt one, for comparison. No white flash, but the whole screen changes at once. */
  async cut(to) {
    crossfade(to, 150 * state.slow)
    fx('arrive', to)
    body.dataset.game = to
    draw()
    if (to === 'melee') arrive(300)
    await wait(530)
  },
  /* Reduced motion: nothing travels, the screens simply fade. */
  async fade(to) {
    crossfade(to, 600 * state.slow)
    await anim(stage, [{ opacity: 1 }, { opacity: 0.12 }], 220, 0, 'linear')
    body.dataset.game = to
    draw()
    await anim(stage, [{ opacity: 0.12 }, { opacity: 1 }], 280, 0, 'linear')
  },
}
/* Inside a page the layout does not move, so carrying over is a change of skin. */
async function reskin(to) {
  const ms = to === 'melee' ? 700 : 500
  crossfade(to, ms * state.slow)
  await anim($('#inside'), [{ opacity: 1 }, { opacity: 0.15 }], ms * 0.4, 0, 'ease-in')
  body.dataset.game = to
  draw()
  fx('arrive', to)
  await anim($('#inside'), [{ opacity: 0.15 }, { opacity: 1 }], ms * 0.6, 0, 'ease-out')
}

async function toggle() {
  if (state.busy) return
  state.busy = true
  await ready
  const to = game() === 'melee' ? 'ultimate' : 'melee'
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  say(HOW_BACK[to])
  const move = calm ? 'fade' : state.move
  try {
    await (view() === 'projects' && move === 'carry' ? reskin(to) : MOVES[move](to))
  } finally {
    settle()
    state.busy = false
    draw()
  }
}

/* ---------- Moving around ---------- */
function pick(i) {
  if (state.busy || i === state.item) return
  state.item = i
  state.said = ''
  fx('forward')
  draw()
}
async function open(i) {
  if (state.busy) return
  state.item = i
  if (MENU[i].n !== 'Projects') { say('Only Projects opens in this mockup.'); return draw() }
  state.busy = true
  fx('forward')
  const home = $(game() === 'melee' ? '#melee' : '#ultimate')
  // Melee pushes into the next screen; Ultimate slides across
  const push = game() === 'melee' && !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (push) await anim(home, [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.35)', opacity: 0 }], 260, 0, 'ease-in')
  body.dataset.view = 'projects'
  state.said = ''
  draw()
  await anim($('#inside'), [{ opacity: 0, transform: push ? 'scale(.88)' : 'translateX(50px)' }, { opacity: 1, transform: 'none' }], 300)
  settle()
  state.busy = false
  $('.p-grid button').focus({ preventScroll: true })
}
async function back() {
  if (state.busy || view() === 'home') return
  fx('back')
  body.dataset.view = 'home'
  state.said = ''
  draw()
  $$(game() === 'melee' ? '.bar' : '.tile')[state.item].focus()
}
const home = (set) => $$(set).forEach((el, i) => {
  el.addEventListener('mouseenter', () => pick(i))
  el.addEventListener('focus', () => pick(i))
  el.addEventListener('click', () => open(i))
})
home('.tile')
home('.bar')
$$('.back').forEach((el) => el.addEventListener('click', back))
$$('.p-grid button').forEach((el, i) => el.addEventListener('click', () => { state.project = i; state.said = ''; fx('forward'); draw() }))

/* L, R, A, Space. The last Space must not also press whatever has focus. */
const CODE = ['l', 'r', 'a', ' ']
let typed = 0
let eatSpace = false
addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase()
  typed = key === CODE[typed] ? typed + 1 : key === 'l' ? 1 : 0
  if (typed === CODE.length) { typed = 0; eatSpace = true; e.preventDefault(); return toggle() }
  if (e.target.closest('.controls')) return
  if (key === 'b' || key === 'escape') return back()
  const dirKey = { arrowup: 'u', arrowdown: 'd', arrowleft: 'l', arrowright: 'r' }[key]
  if (!dirKey) return
  e.preventDefault()
  if (state.busy) return
  if (view() === 'projects') {
    state.project = (state.project + { u: 3, d: 3, l: 5, r: 1 }[dirKey]) % 6
    state.said = ''
    fx('forward')
    draw()
    return $$('.p-grid button')[state.project].focus()
  }
  const next = game() === 'melee' ? { u: (state.item + 4) % 5, d: (state.item + 1) % 5 }[dirKey] : NEAR[state.item][dirKey]
  if (next !== undefined) $$(game() === 'melee' ? '.bar' : '.tile')[next].focus()
})
addEventListener('keyup', (e) => { if (e.key === ' ' && eatSpace) { eatSpace = false; e.preventDefault() } }, true)

/* ---------- Mockup controls ---------- */
const mark = (set, v) => $$(`[data-set=${set}] button`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v))
const setHome = (v) => { body.dataset.home = v; mark('home', v); history.replaceState(null, '', '#' + v) }
$$('[data-set=home] button').forEach((b) => b.addEventListener('click', () => {
  if (state.busy) return
  setHome(b.dataset.v)
  body.dataset.view = 'home'
  if (game() === 'melee') draw()
  else toggle()
}))
$$('[data-set=move] button').forEach((b) => b.addEventListener('click', () => { state.move = b.dataset.v; mark('move', state.move); toggle() }))
$('#go').addEventListener('click', toggle)
$('#slow').addEventListener('click', (e) => { state.slow = state.slow === 1 ? 3 : 1; e.currentTarget.setAttribute('aria-pressed', state.slow === 3) })
$('#sound').addEventListener('click', (e) => { soundOn = !soundOn; e.currentTarget.setAttribute('aria-pressed', soundOn); crossfade(game(), 200) })
setHome(['a', 'b', 'c'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'a')
mark('move', state.move)
draw()

/* The first switch froze for about 600 ms while the browser drew the Melee screen
   for the first time. Draw it once, hidden behind the current menu, right after loading. */
async function warmUp() {
  await document.fonts.ready
  const [melee, ultimate] = [$('#melee'), $('#ultimate')]
  ultimate.style.zIndex = 1
  melee.classList.add('showing')
  await Promise.all([
    melee.animate([{ clipPath: 'circle(0 at 50% 50%)' }, { clipPath: 'circle(130% at 50% 50%)' }], 250).finished,
    $('.gold', emblem).animate([{ opacity: 0.01 }, { opacity: 0.02 }], 250).finished,
  ])
  melee.classList.remove('showing')
  ultimate.style.zIndex = ''
}
const ready = warmUp()
