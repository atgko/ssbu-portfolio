# Improvements Backlog

Running tracker for iterative improvements across the SSBU portfolio. Items move from **Open** to **Done**; anything waiting on a decision sits under **Needs your input**. Add new items under the appropriate section as they come up; do not delete done items so the history is preserved.

Format per item: short title, what to change, source / when it was raised. Use checkboxes so progress is scannable.

---

## Needs your input

Everything here is waiting on Athavan. Nothing else is blocked by these.

- [ ] **New About photo.** The file has not been chosen yet. It replaces `src/assets/personal/fighter.jpg` (used by the About page and the mobile fighter page).
- [ ] **Pick a direction for each redesign.** Mockups for Projects, Resume, Contact and About are in `design/mockups/`. See "Redesigns" below.
- [ ] **Confirm resume facts.** Make Salt Lake and AZ-900 are on the site but not in the new base resume. Keep or drop them?
- [ ] **Confirm project facts.** Capstone still says "Coming Soon / TBD" although the degree finished in December 2026. PocketBeane says "In Progress" but the project note says it is parked. Signal is described as using "pharma sales call transcripts" on the site and "user-interview transcripts" in the resume. MoMentum (People's Choice Award, Hack for Humanity) is in the resume but not on the site.
- [ ] **Job title.** The site says "Product Manager · Technical Program Manager"; the new resume leads with "Technical project manager".
- [ ] **Analytics tool.** Needed before the Pull-Timing article launches. Vercel Web Analytics needs a paid plan for custom events, so check the plan or choose another tool.
- [ ] **Pull-Timing model outputs.** Results file format with sample data, the decisions to feature, and the final headline.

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

- [ ] **Let phones open the article.** `MobileExperience` covers every route at 960px and below. Skip it on `/pull-timing`. _Done when: opening it directly on a phone shows the article and it scrolls normally._
- [ ] **Add the route.** _Done when: opening and refreshing the URL directly both work._
- [ ] **Give the article its own share preview** in the served HTML. _Done when: a test share on LinkedIn and Reddit shows the article's title and chart._
- [ ] **Load the article separately** from the rest of the site.

**Reading the article**

- [ ] **A calm reading layout**: 65 to 75 character column, comfortable line height, strong contrast, and a way for charts to go wider.
- [ ] **No music or sound on this page.**
- [ ] **Decide how much Smash styling carries over.** Suggestion: site fonts and gold accent in the header and footer, plain body, no Nintendo artwork.
- [ ] **A way back and onward**: portfolio, GitHub repo and contact links.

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

- [ ] **Project card.** Pull-Timing as "In Progress", then "Shipped" with a link at launch. The link may need a new field. _File: `src/data/projects.ts`._
- [ ] **PocketBeane status** (see "Needs your input").
- [ ] **Headline chart as an image** for Reddit and LinkedIn, also used as the share image.

**Later, if the first edition does well**

- [ ] Cards for all 30 teams
- [ ] Reader results: how guesses compared with managers and the model
- [ ] Short screen-recorded walkthrough
- [ ] Second edition after the next completed season

### Site changes (2026-12-26)

- [ ] **Fonts visibly change on first load.** Not by design: fonts come from Google after the page is drawn, so the splash title shrinks from 1033px to 840px wide at a 1440px window.
- [ ] **Sound on/off button.** Speaker icon; muted shows a red slash. Remembers the choice.
- [ ] **Skills becomes Blog.** Flat list, newest first, each entry with month, type, title and a short summary; posts are their own pages. Modeled on how justinmillheim.com/blog works, not how it looks. Old `/skills` links go to `/blog`.
- [ ] **About wording and photo.** "Universe" to "Education", "Series" to "Experience"; remove the effects over the photo, keep the "Selected" tag.
- [ ] **Contact wording.** "Available Jan 2027" to "Available"; rules become Looking for, Location, Remote and Relocation in plain words.
- [ ] **Resume facts from the new base resume.** The site has RBC as December 2019 to April 2022 (should be December 2017 to April 2019) and TD as ongoing (ended January 2026). Replace the PDF too.

### Housekeeping

- [ ] **Smash icon SVG is a hand-drawn approximation.** Redraw against an actual reference, or swap to an original icon, if a closer match is wanted. _Source: 2026-05-06 round 2._
- [ ] **AZ-900 is "In Progress".** Flip to Earned once held, or remove (see "Needs your input"). _Source: code audit 2026-05-11._
- [ ] **Resume PDF freshness.** `/public/resume.pdf` is a static file. Replace it after each career change. _Source: code audit 2026-05-11._
- [ ] **`MobileGate` is unused.** Replaced by `MobileExperience` in June 2026; the folder can be deleted.
- [ ] **Three older lint errors** in `HomeMenu`, `useSecretCombo` and `Projects` (refs and state set during render or effects). They predate this round.

---

## Done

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
