const ICONS = {
  back: '<path d="M9 7L4 12l5 5M4 12h11a5 5 0 010 10"/>',
  sound: '<path d="M3 9v6h4l5 4V5L7 9H3zM16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 6l9 7 9-7"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  work: '<rect x="3" y="8" width="18" height="12" rx="1"/><path d="M9 8V5h6v3M3 13h18"/>',
  school: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M9 10L6 3h12l-3 7"/>',
  tool: '<path d="M14 7a4 4 0 015-4l-2 3 1 1 3-2a4 4 0 01-5 5L8 18a2 2 0 01-3-3z"/>',
  down: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
}
const icon = (name) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

/** Wrap each option in the shared top and bottom bars, and wire the A/B/C switcher. */
function setup(title, options) {
  document.body.innerHTML = options.map((o) => `
    <section class="option" id="${o.id}" aria-label="Option ${o.id.toUpperCase()}: ${o.name}">
      <header class="top"><a class="back" href="index.html">${icon('back')}${title}</a><span class="snd">${icon('sound')}</span></header>
      <main class="stage ${o.id}-stage">${o.html}</main>
      <footer class="foot" aria-live="polite">${o.foot}</footer>
    </section>`).join('') + `
    <nav class="switch" aria-label="Mockup options"><a href="index.html">All</a>${options.map((o) =>
      `<button data-go="${o.id}">${o.id.toUpperCase()} ${o.name}</button>`).join('')}</nav>`
  const show = (id) => {
    $$('.option').forEach((s) => s.classList.toggle('on', s.id === id))
    $$('[data-go]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.go === id))
    history.replaceState(null, '', '#' + id)
  }
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => show(b.dataset.go)))
  options.forEach((o) => o.run?.($('#' + o.id)))
  show(options.some((o) => '#' + o.id === location.hash) ? location.hash.slice(1) : 'a')
}

/** One-of-many picker: click, hover-free, arrow keys work through native focus. */
function picker(root, sel, onPick) {
  const items = $$(sel, root)
  const pick = (i) => { items.forEach((el, k) => el.setAttribute('aria-pressed', k === i)); onPick(i, items[i]) }
  items.forEach((el, i) => {
    el.addEventListener('click', () => pick(i))
    el.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      const next = (i + step + items.length) % items.length
      items[next].focus(); pick(next)
    })
  })
  pick(0)
}
