const MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches
const v = ['a', 'b', 'c'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'a'
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

const star = 'M0-12 2.9-4.1 11.4-3.7 4.8 1.5 7.1 9.7 0 5-7.1 9.7-4.8 1.5-11.4-3.7-2.9-4.1Z'
const S = [
  { id: 'about', n: 'About', t: 'A great place to get started!', ico: '<circle cx="12" cy="12" r="9.5"/><path d="M12 5l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor" stroke="none"/>', deco: `<svg class="deco line" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>` },
  { id: 'projects', n: 'Projects', t: 'See what I have built.', ico: '<circle cx="12" cy="12" r="9.5"/><path d="M12 5.5c-1 2-3.5 3.5-3.5 6.5 0 2.5 1.6 4.5 3.5 4.5s3.5-1.5 3.5-4c0-1.5-1-2.5-1.5-3 .4 1-.5 2-1 2-1.4 0-1-2 0-6z" fill="currentColor" stroke="none"/>', deco: '<svg class="deco" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M0 100 12 62l14 18 18-44 18 38 16-22 16 18 16-44 16 36 16-16 16 20 16-40 16 34 10-10v50Z"/></svg>' },
  { id: 'blog', n: 'Blog', t: 'Notes on what I build and what I find out.', ico: '<path d="M4 20l1.2-4.6L16.4 4.2a2 2 0 012.8 0l.6.6a2 2 0 010 2.8L8.6 18.8zM14.2 6.4l3.4 3.4"/>', deco: `<svg class="deco line" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">${[8, 18, 29, 41, 54, 68].map((r) => `<circle cx="34" cy="50" r="${r}"/>`).join('')}</svg>` },
  { id: 'resume', n: 'Resume', t: 'Everything on one page.', ico: '<path d="M4 13c0-3 2-4.5 8-4.5s8 1.5 8 4.5v6H4zM4 13h16M12 13v3M6 8.5l1-3 4 1 1-2 1 2 4-1 1 3"/>', deco: `<svg class="deco" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path d="${star}" transform="translate(22 30) scale(1.9) rotate(10)"/><path d="${star}" transform="translate(58 62) scale(2.4) rotate(-15)"/><path d="${star}" transform="translate(84 22) scale(1.5) rotate(22)"/></svg>` },
  { id: 'contact', n: 'Contact', t: 'Ready up and send a message.', ico: '<circle cx="12" cy="12" r="9.5"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>', deco: `<svg class="deco line" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><circle cx="50" cy="110" r="50"/>${[-70, -20, 12, 50, 88, 120, 170].map((x) => `<path d="M50 110 ${x}-5"/>`).join('')}</svg>` },
]
const STRENGTHS = [
  ['Deliver on time', 'A $4M upgrade, on time and on budget.', 'Four wealth data systems at TD, delivered in agile sprints.'],
  ['Stay calm under pressure', 'Closed a $3M security fix ahead of its deadline.', 'The vendor slipped, so I rebuilt the plan and tracked the work every week until it was done.'],
  ['Bring people along', '40+ stakeholders, over 90% of commitments met.', 'Quarterly planning across four teams, with every dependency followed to an answer.'],
  ['Build it myself', 'A working AI agent for Paxel.', 'Written in Python with the Claude API, then demoed to their Chief Product Officer.'],
]
const PROJECTS = [
  { n: 'Wayfound', c: '#1b4b8f', i: 'Wayfound-preview.png', f: 'Product lead. Finished.', d: 'Tell it what kind of weekend you want. It checks trails, weather and light, then gives you one plan instead of twenty options.', b: ['Open Wayfound', 'See the code'] },
  { n: 'Chalk', c: '#8c1515', i: 'chalk-preview.png', f: 'Project manager, team of four. Finished.', d: 'Moves a professor’s syllabus to the next term, flags holidays and breaks, and drafts quizzes and assignments.', b: ['See the code'] },
  { n: 'Signal', c: '#5b2a86', i: 'signalbypaxel.png', f: 'AI engineer. Finished.', d: 'Upload transcripts of sales calls and product interviews, get a ranked list of what to act on this week.', b: ['Open Signal'] },
  { n: 'Pull-Timing', c: '#14507a', f: 'Solo. In progress.', d: 'Which baseball teams take their starting pitcher out sooner than everyone else?', b: ['See the code'] },
  { n: 'PocketBeane', c: '#146b2e', f: 'Solo. In progress.', d: 'An assistant general manager for fantasy drafts. It looks for players the room is undervaluing.', b: ['See the code'] },
  { n: 'This site', c: '#a32018', i: 'og-preview.png', f: 'Solo. Finished.', d: 'A portfolio that works like the Super Smash Bros. Ultimate menu, down to the sounds.', b: ['See the code'] },
]
const JOBS = [
  ['Graduate Teaching Assistant, University of Utah', '2026 – Present', 'Project management, Python and product courses.', ['Support graduate courses in project management, Python programming and product management.', 'Give students structured feedback on how they plan and deliver projects.']],
  ['Scrum Master, TD Bank Group', '2024 – 2026', 'Four teams, releases 25% faster.', ['Took over four agile teams and cut release cycle time by 25%.', 'Ran quarterly planning for 40+ stakeholders and met over 90% of commitments.']],
  ['Project Manager, TD Bank Group', '2022 – 2024', 'A $4M upgrade, on time and on budget.', ['Delivered a $4M upgrade of four wealth data systems on time and on budget.', 'Led a $3M security fix that closed ahead of its deadline despite a vendor delay.']],
  ['Project Analyst, TD Bank Group', '2019 – 2022', 'Finances for a $20M+ portfolio.', ['Ran financial planning for 12 data projects worth $20M+.']],
  ['Project Coordinator, RBC', '2017 – 2019', 'Kept 3 teams and 80 people on schedule.', ['Tracked forecasts and milestones for 80 people across 3 teams.']],
]

/* ---------- Section content ---------- */
let project = 0
const bg = (p) => `--c:${p.c};${p.i ? `background-image:url(../../public/${p.i})` : ''}`
const fake = (label, dark) => `<button class="btn ${dark ? 'dark' : ''}">${label}</button>`
const BODY = {
  about: () => `<div class="pic" role="img" aria-label="Athavan, smiling, in a blue suit"></div><div class="pad"><h1>Athavan<br>Elangko</h1><p class="lead">Product and technical program manager. I like taking something ambiguous and shaping it into something that works.</p>${STRENGTHS.map(([n, r, d], i) => `<button class="move" aria-expanded="${i === 0}"><strong>${n}</strong><span><em>${r}</em>${d}</span></button>`).join('')}</div>`,
  projects: () => {
    const p = PROJECTS[project]
    return `<div class="shot" style="${bg(p)}">${p.i ? '' : p.n[0]}</div><div class="pad"><h1>${p.n}</h1><p class="d">${p.d}</p><p class="f">${p.f}</p><div class="btns">${p.b.map((b) => fake(b, b === 'See the code')).join('')}</div></div><div class="stages">${PROJECTS.map((q, i) => `<button data-p="${i}" aria-pressed="${i === project}" style="${bg(q)}"><span>${q.n}</span></button>`).join('')}</div>`
  },
  blog: () => `<div class="pad"><h1>Blog</h1><article><p class="now">In progress</p><h2>Pull timing: when should the starter come out?</h2><p>I compared about 47,000 baseball starts with what the average manager would have done, to see which teams really pull their pitchers early. My own team turned out to be average.</p></article></div>`,
  resume: () => `<div class="pad"><h1>Resume</h1>${fake('Download PDF')}${JOBS.map(([n, y, h, b]) => `<details class="job"><summary><h2>${n}</h2><span>${y}. ${h}</span></summary><ul>${b.map((x) => `<li>${x}</li>`).join('')}</ul></details>`).join('')}<h3>Certifications</h3><p>PMP, CSPO, SAFe 6 Scrum Master, Lean Six Sigma Green Belt</p><h3>Education</h3><p>M.S. Information Systems, University of Utah, 2026</p><p>B.Sc. Computer Science and Statistics, University of Toronto, 2016</p></div>`,
  contact: () => `<div class="pad"><h1>Searching for opponent…</h1><button class="mail"><b>Email me</b>athavan.elangko@gmail.com</button><div class="two">${fake('LinkedIn', 1)}${fake('GitHub', 1)}</div><dl><div><dt>Looking for</dt><dd>Full-time</dd></div><div><dt>Working from</dt><dd>Salt Lake City or remote</dd></div><div><dt>Would move to</dt><dd>Chicago, Toronto or Vancouver</dd></div></dl></div>`,
}
const section = (id) => `<div class="sec s-${id}" data-s="${id}">${BODY[id]()}</div>`
const icon = (s) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${s.ico}</svg>`
const tile = (s) => `<button class="tile" data-s="${s.id}" data-go="${s.id}">${s.deco}${icon(s)}<b>${s.n}</b></button>`

/* ---------- The three shells ---------- */
const SHELL = {
  a: {
    html: () => `<div class="a"><div class="bar"><span>Athavan Elangko</span></div><div class="grid">${S.map((s, i) => tile(s).replace('style=""', '').replace('<button', `<button style="grid-area:${s.id}"`)).join('')}<div class="emblem"><img src="../../src/assets/personal/ae-logo.png" alt=""></div></div><div class="bar foot">Tap a tile to begin.</div></div><div class="page" hidden></div>`,
    go(id, from) {
      const page = $('.page')
      const r = from.getBoundingClientRect()
      this.inset = `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`
      this.from = from
      page.dataset.s = id
      page.innerHTML = `<div class="bar"><button class="back">${S.find((s) => s.id === id).n}</button></div><div class="scroll">${section(id)}</div>`
      page.hidden = false
      $('.a').inert = true
      if (!MOTION) return
      page.animate([{ clipPath: this.inset }, { clipPath: 'inset(0)' }], { duration: 340, easing: 'cubic-bezier(.3,.8,.2,1)' })
      // The page starts as the plain tile color, then its content arrives
      $('.scroll > *', page).animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: 130, fill: 'backwards', easing: 'ease-out' })
    },
    async back() {
      const page = $('.page')
      if (MOTION) await page.animate([{ clipPath: 'inset(0)' }, { clipPath: this.inset }], { duration: 240, easing: 'ease-in' }).finished
      page.hidden = true
      $('.a').inert = false
      this.from.focus({ preventScroll: true })
    },
  },
  b: {
    html: () => `<div class="b"><div class="view"></div><nav class="dock">${S.map(tile).join('')}</nav></div>`,
    go(id) {
      const to = S.findIndex((s) => s.id === id)
      const dir = to >= (this.at ?? 0) ? 1 : -1
      if (to === this.at) return
      const first = this.at === undefined
      this.at = to
      const view = $('.view')
      view.dataset.s = id
      view.innerHTML = section(id)
      view.scrollTop = 0
      $$('.dock .tile').forEach((t, i) => t.setAttribute('aria-pressed', i === to))
      if (MOTION && !first) view.firstChild.animate([{ transform: `translateX(${dir * 100}%) skewX(${dir * -6}deg)` }, { transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.3,.8,.2,1)' })
    },
  },
  c: {
    html: () => `<div class="c">${S.map((s) => `<div class="slice" data-s="${s.id}">${tile(s)}<div class="body"></div></div>`).join('')}</div>`,
    go(id) {
      $('.c').classList.add('open')
      $$('.slice').forEach((el) => {
        const on = el.dataset.s === id
        el.classList.toggle('on', on)
        $('.body', el).innerHTML = on ? `<button class="close" aria-label="Close">×</button>${section(id)}` : ''
        if (on && MOTION) $('.sec', el).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: 120, fill: 'backwards' })
      })
    },
    back() { $('.c').classList.remove('open'); $$('.slice').forEach((el) => { el.classList.remove('on'); $('.body', el).innerHTML = '' }) },
  },
}
const shell = SHELL[v]
const body = document.body
body.innerHTML = shell.html()
if (v === 'b') shell.go('about')

document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]')
  if (go) return shell.go(go.dataset.go, go)
  if (e.target.closest('.back, .close')) return shell.back()
  const move = e.target.closest('.move')
  if (move) {
    const open = move.getAttribute('aria-expanded') === 'true'
    return $$('.move').forEach((m) => m.setAttribute('aria-expanded', m === move && !open))
  }
  const pick = e.target.closest('[data-p]')
  if (!pick) return
  project = +pick.dataset.p
  pick.closest('.sec').innerHTML = BODY.projects()
  $(`[data-p="${project}"]`).focus({ preventScroll: true })
})
/* B also moves with a sideways swipe */
let x0, y0
document.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY }, { passive: true })
document.addEventListener('touchend', (e) => {
  if (v !== 'b') return
  const dx = e.changedTouches[0].clientX - x0
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(e.changedTouches[0].clientY - y0) * 1.5) return
  const next = S[shell.at + (dx < 0 ? 1 : -1)]
  if (next) shell.go(next.id)
})
