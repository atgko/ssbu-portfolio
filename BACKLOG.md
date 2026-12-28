# Improvements Backlog

Running tracker for iterative improvements across the SSBU portfolio. Items move from **Open** to **Done**; anything waiting on a decision sits under **Needs your input**. Add new items under the appropriate section as they come up; do not delete done items so the history is preserved.

Format per item: short title, what to change, source / when it was raised. Use checkboxes so progress is scannable.

---

## Needs your input

For Athavan to review (list updated 2026-12-26, after the redesign was built).

### Questions to answer

- [ ] **1. What is the article called?** Still "Pull timing: when should the starter come out?" on the site. Your draft uses "Do the Blue Jays really pull their starters too early?", which says more about what is inside. The share image waits on this.
- [ ] **2. Two gaps in the article only you can fill.** Both are marked in your draft (`pull-timing-model/docs/blog-post.md`) and left out of the page for now:
  - A pull you remember being angry about.
  - Whether you would have sent Cease back out.
- [ ] **3. Which decisions go in the "Pull or stay?" cards?** Suggested: Cease on July 8, Cease on August 22, Soriano on September 14. The results file has no range for a single start, so either the model exports one or the cards say "about 5 batters" without a range.
- [ ] **4. What should PocketBeane say?** The site says "In progress"; your project note says it is parked.
- [ ] **5. Which job title?** The site says "Product and technical program manager"; the resume leads with "Technical project manager".
- [ ] **6. Is Chalk described correctly?** The card says "Project manager, team of four", from the capstone PRD. You also made most of the commits, so "Project manager and developer" may be fairer. A demo link or a better screenshot would help: the picture is the rollover preview from the instructor guide.

### To do

- [ ] **Try the branch locally** (`feat/site-revamp`, then `npm run dev`): Projects, Resume, Contact, About, `/pull-timing`, and the phone version.
- [ ] **Read the About strengths and resume one-liners.** They come from the December 15 resume, but the wording is new.
- [ ] **Check the public resume PDF.** It includes your phone number, as the old one did. It also lists MoMentum, which the site leaves out. Supply another version if you prefer.
- [ ] **Decide when to publish.** Nothing is pushed. Pushing the branch should give a Vercel preview link, which is where `/pull-timing` and its link preview need checking; merging to `main` goes live.

---

## Open

### Redesign follow-ups

- [ ] **Score each finished page** with `/unslop-anything review` before it ships. Only its automatic scan has been run so far, and it raised nothing that needed fixing on the four redesigned pages.
- [ ] **Blog page look and feel.** Projects, Resume, Contact and About now share one style; Blog still has the older dark one.
- [ ] **Build Story page** also has the older look, and its version history stops in May 2026.
- [ ] **Pictures for Pull-Timing and PocketBeane.** Both show a plain "P".

### Blog

- [ ] **Blog page with more than one article.** Waits until a second article is written. The newest keeps the big opening (photo, title, yellow button), made slightly shorter so the list below shows. Older articles go under it, newest first, each with a small photo, title, date and one-line summary. Today every article gets its own full-screen panel. The phone version already lists them newest first, so it can probably stay as it is. _Done when: two or more articles look right on desktop, in Melee mode and on a phone, and one article looks the same as before. Files: `src/pages/Blog.tsx`, `src/pages/Blog.module.css`, `src/data/posts.ts`. Source: 2026-12-28._

### Mobile

- [ ] **Try it on a real phone.** Checked at five sizes in Chrome only. On an iPhone, look at the edges of the screen and the back swipe.

### Melee mode

- [ ] **Check the first switch on a real screen.** In 10 fresh, automated Chrome runs the longest pause was 125 to 215 ms in 7 and 450 to 570 ms in 3, mostly as the switch lands. If it is noticeable on your computer, look there first. _File: `src/theme/carryOver.ts`._

### Pull-Timing article (`/pull-timing`)

Source: "Portfolio Site Backlog: Pull-Timing article", 2026-12-22, based on the Pull-Timing Model PRD. The page now has the full draft and real results, but stays unlisted until `published` is set in `src/data/posts.ts`.

- [ ] **Finish the share preview.** Needs the title, then a 1200 by 630 version of the headline chart, then a test share on LinkedIn and Reddit. "noindex" goes away by itself when `published` is set. _Done when: both show the article's title and chart._
- [ ] **"Pull or stay?" cards.** Situation, guess, then reveal the model's view and what the manager did. Touch, mouse and keyboard; reveal announced to screen readers; one guess per visit; never says a manager was "wrong". Waits on question 3.
- [ ] **Bring in the October leverage study?** Finished in the model repo on December 24, not in the article draft.
- [ ] **Project card at launch.** Change it to "Finished" and link the article, which needs a new field. _File: `src/data/projects.ts`._

**Later, if the first edition does well**

- [ ] Cards for all 30 teams
- [ ] Reader results: how guesses compared with managers and the model (would need somewhere to store guesses)
- [ ] Short screen-recorded walkthrough
- [ ] Second edition after the next completed season

### Housekeeping

- [ ] **Smash icon SVG is a hand-drawn approximation.** Redraw against an actual reference, or swap to an original icon, if a closer match is wanted. _Source: 2026-05-06 round 2._
- [ ] **AZ-900.** Off the site for now. Add it back to `src/data/resume.ts` once earned.
- [ ] **Teaching assistant role** runs into 2027. Close it in `src/data/resume.ts` when it ends.
- [ ] **Resume PDF freshness.** `/public/resume.pdf` is a static file. Replace it after each career change. _Source: code audit 2026-05-11._
- [ ] **`MobileGate` is unused.** Replaced by `MobileExperience` in June 2026; the folder can be deleted.
- [ ] **Two older lint errors** in `HomeMenu` and `useSecretCombo`. They predate this round.

---

## Done

### 2026-12-26: Redesigned pages and article results (branch `feat/site-revamp`, not live yet)

**Decisions from Athavan**

- Mockups: Projects A, Resume B, Contact C, About C.
- Make Salt Lake and AZ-900 come off the site for now.
- The capstone is Chalk. MoMentum stays off, because it is close to the other AI projects.
- Signal covers both sales calls and product interviews.
- The teaching assistant role is active until 2027.
- No "design with intent" skill. No analytics for the article: free options only.

**Built**

- [x] **Projects**: all six in one grid, with plain facts. Power, level, sort and filter are gone. Chalk replaces the "Coming Soon" capstone. _Files: `Projects.tsx`, `src/data/projects.ts`._
- [x] **Resume**: one sheet, one line per job until opened. A short Tools line was added to the mockup's layout. _Files: `Resume.tsx`, `src/data/resume.ts`._
- [x] **Contact**: a large Email button, a copy-address button, LinkedIn and GitHub. No form. Rules are now Looking for, Working from and Would move to. _File: `Contact.tsx`._
- [x] **New share picture**: `public/og-preview.png` now shows the current menu, at the 1200×630 size link previews use. Also used by the "This site" project.
- [x] **Mobile rebuilt** from mockup A, Pocket menu: the Ultimate menu stood upright, with tiles that grow into pages. Each page has its own address, the phone's back button works, and a link to one page skips the intro. It is silent and always in the Ultimate look. Phones no longer load the desktop pages underneath. _Files: `MobileExperience/`, `MenuArt.tsx`, `CopyEmail/`._
- [x] **Resume**: the latest job starts open, on desktop and mobile, to show that jobs expand.
- [x] **After-images fixed** when returning to the main menu and when switching between Ultimate and Melee.
- [x] **Music tries again** on the next key or click if the browser refuses to start it.
- [x] **About**: new photo (#275, cropped only), and four strengths with real results in place of the self-rated stat bars. _Files: `About.tsx`, `src/data/profile.ts`._
- [x] **Phone pages** follow the same designs. Projects are a grid now instead of a sideways carousel, and the resume download moved from Contact to Resume.
- [x] **Melee mode rebuilt** from mockup A with the "Carry over" switch. Melee home menu, one metal frame for the inside pages in each section's color, music that fades between themes, a shorter trip back, a plain fade for reduced motion, and a message saying how to return. The article stays plain. The Melee menu is drawn once after the splash screen to make the first switch smoother. _Files: `src/theme/`, `MeleeMenu/`, `MeleeBackdrop/`, `audioManager.ts`, `screens.css`._
- [x] **The Melee code no longer opens a page** when a menu item has focus, and typing it in the contact form does nothing.
- [x] **Article text and charts**: 30-team chart readable at 375px, plus Blue Jays by season. That replaces the planned league history chart, since the league is always average by definition here. Each chart has a text summary, a numbers table, a source and a date. Includes the Retrosheet notice and links to the code and model card. _Files: `PullTiming.tsx`, `RangeChart/`._
- [x] **Results come from the model's file**: `npm run data:pull-timing -- "C:/data/pull-timing/results/league.json"`. Only team averages are copied. A test fails if the article's main chart claims stop matching the numbers.

---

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
