# Improvements Backlog

Running tracker for iterative improvements across the SSBU portfolio. Items move from **Open** to **Done**; anything waiting on a decision sits under **Needs your input**. Add new items under the appropriate section as they come up; do not delete done items so the history is preserved.

Format per item: short title, what to change, source / when it was raised. Use checkboxes so progress is scannable.

---

## Needs your input

For Athavan to review next session (list updated 2026-12-26).

### Questions to answer

- [ ] **1. Which mockup for each page?** Open `design/mockups/index.html`. Ideas can be mixed between options.

  | Page | Options | Claude's pick | Why |
  |---|---|---|---|
  | Projects | A Collection, B Stage select, C Results | A | Shows all six at once, and works for projects without screenshots |
  | Resume | A Vault, B One sheet, C Route | B | Fastest for a recruiter to read |
  | Contact | A Online menu, B Versus, C Rules | B | You on one side, "Your team here" on the other |
  | About | A Fighter select, B Challenger, C Move set | C | Replaces the self-rated stat bars with real results |

  - Contact A and B drop the request form; C keeps a one-line version. Is dropping it fine?
  - The mockups leave out the About stat bars and the project "power" and "level" numbers, because nothing backs them up. Is that fine?
- [ ] **2. Which photo goes on the About page?** Not the two blue-suit photos (#275 and #277). Until then the current one stays. It replaces `src/assets/personal/fighter.jpg`, which the mobile page also uses.
- [ ] **3. Should Make Salt Lake and AZ-900 stay on the Resume page?** Neither is in the new base resume. Both are still on the site.
- [ ] **4. What should these projects say?**
  - [ ] **Capstone:** still "Coming Soon / TBD", but the degree finished in December 2026.
  - [ ] **PocketBeane:** says "In Progress"; your project note says it is parked.
  - [ ] **Signal:** the site says "pharma sales call transcripts"; the resume says "user-interview transcripts".
  - [ ] **MoMentum:** People's Choice Award at Hack for Humanity, in the resume but not on the site. Add it?
- [ ] **5. Which job title?** The site says "Product Manager · Technical Program Manager"; the new resume leads with "Technical project manager".
- [ ] **6. Is the teaching assistant role still current?** The resume says "February 2026 – Present", which the site now uses. The old site entry said February to August 2026.
- [ ] **7. Which "design with intent" skill did you mean?** Several GitHub projects share the name, so none was installed. Send the link if you still want it.
- [ ] **8. Which analytics tool for the article?** It must work on launch day. Vercel Web Analytics needs a paid plan for custom events, so check your plan or choose another tool.
- [ ] **9. What is the article called?** "Pull timing: when should the starter come out?" is a working title.

### To do

- [ ] **Read the shortened resume bullets** on the Resume page. They were condensed from the December 15 base resume.
- [ ] **Check the public resume PDF.** It includes your phone number, as the old one did. Supply a version without it if you prefer.
- [ ] **Try the branch locally** (`feat/site-revamp`, then `npm run dev`): sound button, Blog, `/pull-timing`, About, Contact and Resume.
- [ ] **Decide when to publish.** Nothing is pushed. Pushing the branch should give a Vercel preview link, which is also where `/pull-timing` and its link preview need checking; merging to `main` goes live.
- [ ] **Pull-Timing model outputs:** results file format with sample data, the decisions to feature, and the final headline. The article's charts wait on these.

---

## Open

### Redesigns (2026-12-26)

Tools: Impeccable, Hallmark, unslop-anything and Anthropic's frontend-design skill (installed in `~/.claude/skills`). Rule for every page: balance the game language with labels anyone can understand.

- [ ] **Projects.** Find a better way to display projects. Three options to weigh.
- [ ] **Resume.** Reads as AI-generated and has too many words. Reimagine it on top of the new base resume.
- [ ] **Contact.** Reads as AI-generated. Keep the four boxes and "Searching for Opponent". The request form takes a lot of space and repeats Email; decide its future as part of the redesign (it stays until then).
- [ ] **About.** Rethink the page, keeping the "Selected" tag and an unfiltered photo.
- [ ] **Blog.** Look and feel can follow once the directions above are chosen.
- [ ] **Mobile pages** follow the chosen directions.
- [ ] **Score each finished page** with `/unslop-anything review` before it ships.

### Pull-Timing article (`/pull-timing`)

Source: "Portfolio Site Backlog: Pull-Timing article", 2026-12-22, based on the Pull-Timing Model PRD.

**Reaching the article**

- [ ] **Finish the share preview.** The page already serves its own title and description. Still needed: the headline chart as the share image, removing "noindex" (happens by itself when `published` is set in `src/data/posts.ts`), and a test share on LinkedIn and Reddit. _Done when: both show the article's title and chart._

**Charts and interactive parts** (blocked on the results file)

- [ ] **30-team league chart.** Batters early or late with intervals, Blue Jays highlighted, close calls visibly different. _Done when: all 30 team names are readable at 375px wide without sideways scrolling._
- [ ] **"Pull or stay?" cards.** Situation, guess, then reveal the model's view with its interval and what the manager did. Touch, mouse and keyboard; reveal announced to screen readers; one guess per visit; never says a manager was "wrong".
- [ ] **League history chart**, 2015 to 2025.
- [ ] **Accessible charts.** Never color alone, a text summary for each, reduced motion respected.
- [ ] **Load results from a data file.** One small JSON export from the model; no raw pitch data on the site.

**Measuring adoption**

- [ ] **Anonymous analytics.** Article views, first guesses and completed sets of guesses, no personal data. Must work on launch day. _Done when: a full run-through on a phone and a laptop shows up correctly._

**Notices**

- [ ] **Retrosheet notice**, shown prominently if any of its data is used: "The information used here was obtained free of charge from and is copyrighted by Retrosheet. Interested parties may contact Retrosheet at www.retrosheet.org."
- [ ] **Source and date on every chart**, plus a line saying this is independent analysis, not an official MLB product.
- [ ] **Link to the model card** and its known limits.
- [ ] **No player photos or team logos.**

**Should have**

- [ ] **Project card at launch.** The card is in the list as "In Progress". At launch, change it to "Shipped" and link the article, which needs a new field. _File: `src/data/projects.ts`._
- [ ] **PocketBeane status** (see "Needs your input").
- [ ] **Headline chart as an image** for Reddit and LinkedIn, also used as the share image.

**Later, if the first edition does well**

- [ ] Cards for all 30 teams
- [ ] Reader results: how guesses compared with managers and the model
- [ ] Short screen-recorded walkthrough
- [ ] Second edition after the next completed season

### Housekeeping

- [ ] **Smash icon SVG is a hand-drawn approximation.** Redraw against an actual reference, or swap to an original icon, if a closer match is wanted. _Source: 2026-05-06 round 2._
- [ ] **AZ-900 is "In Progress".** Flip to Earned once held, or remove (see "Needs your input"). _Source: code audit 2026-05-11._
- [ ] **Resume PDF freshness.** `/public/resume.pdf` is a static file. Replace it after each career change. _Source: code audit 2026-05-11._
- [ ] **`MobileGate` is unused.** Replaced by `MobileExperience` in June 2026; the folder can be deleted.
- [ ] **Three older lint errors** in `HomeMenu`, `useSecretCombo` and `Projects` (refs and state set during render or effects). They predate this round.

---

## Done

### 2026-12-26: Blog, article route, sound and plain wording (branch `feat/site-revamp`, not live yet)

- [x] **Fonts no longer change size on first load.** They came from Google after the page was drawn; now they are served from the site and preloaded. The splash title measures 840px from the first frame. _Files: `src/styles/fonts.css`, `index.html`._
- [x] **Sound on/off button** on every desktop page, including the splash screen. Muted shows a red cross, and the choice is remembered. _Files: `SoundToggle/`, `audioManager.ts`, `tests/audioManager.test.ts`._
- [x] **Skills replaced by Blog**, on desktop and mobile. `/skills` goes to `/blog`. Unpublished posts are listed as "In progress" with no link. _Files: `Blog.tsx`, `src/data/posts.ts`._
- [x] **`/pull-timing` page**: opens and scrolls on phones, works on refresh, loads without the portfolio's code or sounds, never plays music, has a 65 to 75 character column with room for wide charts, plain styling with gold accents, and links to the portfolio, GitHub, LinkedIn and email. The article's repo link appears once it is added. _Files: `ArticleLayout`, `PullTiming.tsx`, `vite.config.ts`, `vercel.json`._
- [x] **About**: "Education" and "Experience" labels, photo effects removed, "Selected" tag kept.
- [x] **Contact**: "Available", and preferred rules in plain words.
- [x] **Resume facts corrected** from the December 15 base resume, with shorter bullets, one shared data file and the new PDF. Humber College and the teaching assistant role added; mobile now shows experience. _File: `src/data/resume.ts`._
- [x] **Mobile swipes scroll tall pages first**, then change page.
- [x] **Pull-Timing project card** added as "In Progress".
- [x] **Redesign mockups**: 12 options in `design/mockups/`.

---

### 2026-05-11 — Round 6 (experience timeline + meta audit)

- [x] **Experience timeline — TA and event-chair roles added.** `Teaching Assistant, Eccles School of Business` (Feb–Aug 2026) and `Event Chair, Make Salt Lake` (Jan 2026–Present) added to `EXPERIENCE` in `Skills.tsx`. _Done: 2026-05-11._
- [x] **OG / social-sharing meta tags verified.** `index.html` has `og:type`, `og:title`, `og:description`, `og:image`, `og:url`, and full Twitter card tags — all correctly wired to `https://athavan.gg`. _Verified: 2026-05-11._

---

### 2026-05-11 — Round 5+ (all pages shipped; 5-tile layout restored)

> **Note:** Round 4's 4-tile layout (Skills+Resume merged, Build Story dropped) was superseded. The grid reverted to the current **5-tile** layout: Smash / Spirits on the left column; Games, Vault, Online stacked in the right column. Skills and Resume are separate tiles again. The "confirm Skills naming" and "/resume & /build-story routes" open items from round 4 are resolved by this reversion.

- [x] **5-tile layout restored.** `grid-template-areas` in `HomeMenu.module.css` has `smash`, `spirits`, `games`, `vault`, `online` — 5 distinct areas. Keyboard `NAV` map covers indices 0–4. _File: `HomeMenu.module.css`, `HomeMenu.tsx`._
- [x] **Vault / Resume tile is its own page.** `/resume` route resolves to the full Archive screen (Experience, Education, Certifications, Skills tabs + Download PDF button). _File: `Resume.tsx`, `App.tsx`._
- [x] **Build Story accessible via Projects spirit.** `/build-story` route is a full Patch Notes page; it is linked from the SSBU Portfolio spirit card in the Projects grid (`buildStoryUrl: '/build-story'`). _File: `BuildStory.tsx`, `Projects.tsx`._
- [x] **Audio system implemented.** `audioManager.ts` — Web Audio API with `HTMLAudioElement` fallback; navigation effects (forward/back/break), SSBU background music, Melee theme, effect preloading. _File: `src/audio/audioManager.ts`._
- [x] **Melee Easter egg.** Secret combo L → R → A → Space toggles `data-theme="melee"` on `<html>`, swaps audio theme, and shows a toast notification. _File: `App.tsx`, `hooks/useSecretCombo.ts`._
- [x] **Mobile gate as interactive flip card.** Replaced "desktop only" static screen with a 3-D flip card: front shows fighter photo / name / title; back shows bio, meta, stat bars, LinkedIn/Email/GitHub links. _File: `MobileGate.tsx`, `MobileGate.module.css`._
- [x] **Screen flash on tile click.** Each home tile flashes white for 160 ms before navigating. _File: `HomeMenu.tsx`, `HomeMenu.module.css`._
- [x] **404 page styled as Nintendo Switch error screen.** `/src/pages/NotFound.tsx` + `NotFound.module.css`. _Files: `NotFound.tsx`, `NotFound.module.css`._
- [x] **Contact form wired to Formspree with honeypot.** `Contact.tsx` posts JSON to Formspree; hidden `_gotcha` field silently drops bot submissions. _File: `Contact.tsx`._
- [x] **All 6 portfolio pages shipped.** About (Fighter Select), Projects (Spirit Collection), Skills (Games & More), Resume (Archive/Vault), Contact (Online lobby), Build Story (Patch Notes) — all routes live. _Files: `About.tsx`, `Projects.tsx`, `Skills.tsx`, `Resume.tsx`, `Contact.tsx`, `BuildStory.tsx`._
- [x] **Build Story intro narrative added.** "About This Build" section with four narrative paragraphs, live site + GitHub links, desktop note, and Melee Easter egg PS — inserted before the Version History patch log. _File: `BuildStory.tsx`, `BuildStory.module.css`._
- [x] **GitHub links wired for Wayfound and SSBU Portfolio spirits.** `wayfound: 'https://github.com/atgko/wayfound'`, `ssbu-portfolio: 'https://github.com/atgko/ssbu-portfolio'`. _File: `Projects.tsx`._
- [x] **AI Tools & Prompting skill category added to Skills page.** `Intermediate · 2+` yrs; skills: Claude / Claude Code, Prompt Engineering, ChatGPT / GPT-4, Cursor, AI-assisted Workflows. _File: `Skills.tsx`._
- [x] **Sort & filter buttons wired on Projects page.** Sort cycles Status → Power↓ → Power↑ → Name A–Z; Filter cycles all → Shipped → In Progress → Coming Soon. _File: `Projects.tsx`._
- [x] **Contact page player card, matchmaking bar, rules bar, and platform cards.** Full Online lobby aesthetic with "Searching for Opponent…" pulse, preferred-rules chips, LinkedIn/Email/GitHub/Location cards. _File: `Contact.tsx`._

---

### 2026-05-06 — Home screen fidelity round 4

_(Note: superseded by round 5 — the 4-tile merge was reverted to 5 tiles.)_

- [x] **Tiles fused down to 4 — later reverted.** Skills and Resume were briefly merged; Build Story tile was dropped. Both were undone in a subsequent session. _Superseded._
- [x] **White ring is now thick + constant; no protrusion past its outer edge.** Ring grew from `5 px` → `14 px` border on `.centerSplash`. Old `.tab` removed. _File: `HomeMenu.module.css`._
- [x] **Active tile shrinks toward its outer corner.** Per-tile `transform-origin` plus `scale(0.96)` on active state. _File: `HomeMenu.module.css`._
- [x] **White bulge + black arrow stay inside the ring's white area.** `.bulge` straddles ring's outer edge; `.arrowTip` is a black triangle inside the bulge. Both ride the rotating `.arrowOrbit`. _File: `HomeMenu.module.css`, `HomeMenu.tsx`._
- [x] **Arrow angles re-derived for layout geometry.** _File: `menu.ts`._

---

### 2026-05-06 — Home screen fidelity round 3

- [x] **Layout matches the 5-block SSBU reference.** (Superseded by round 4's 4-block layout, then restored by round 5.) _File: `HomeMenu.module.css`._
- [x] **Build Story moved to a corner shortcut.** (Superseded by round 4 — Build dropped; now a full page at `/build-story`.) _File: `HomeMenu.module.css`._
- [x] **Tiles renamed to portfolio section names.** Tiles show `About / Projects / Skills / Resume / Contact`. _File: `HomeMenu.tsx`._
- [x] **Icon + label centering biased away from the central circle.** Per-tile `--justify` / `--align` / `--pad` CSS variables. _File: `HomeMenu.module.css`._
- [x] **Center splash sized to touch all tiles.** _File: `HomeMenu.module.css`._
- [x] **Hover arrow rotates with the active tile.** Driven by `--arrow-angle` per active tile. _Files: `HomeMenu.tsx`, `HomeMenu.module.css`._
- [x] **Keyboard nav uses a per-tile neighbor map.** _File: `HomeMenu.tsx`._

---

### 2026-05-06 — Home screen fidelity round 2

- [x] **Splash text no longer clashes with the menu.** PressStart overlay has radial dark backdrop + `backdrop-filter: blur(10px) saturate(0.6)`. _File: `PressStart.module.css`._
- [x] **Tile icons light up on hover / focus / active.** _File: `HomeMenu.module.css`._
- [x] **Icons mirror the SSBU reference more closely.** _File: `HomeMenu.tsx`._

---

### 2026-05-06 — M1 baseline

- [x] **Press Start splash + sessionStorage gate, animated stars, tile menu, top/bottom Switch bars, live clock.** Initial M1 implementation. _Files: `StarsBackground/`, `PressStart/`, `HomeMenu/`, `Home.*`._
