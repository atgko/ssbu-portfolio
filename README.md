# athavan.gg 🎮

> **"A new challenger approaches."**

**athavan.gg** is a personal portfolio site built as a faithful recreation of the **Super Smash Bros. Ultimate** UI. Every section maps to a menu item from the game — each page replicates the actual SSBU screen it represents, not just the aesthetic.

Built with React + Vite. Deployed at [athavan.gg](https://athavan.gg).

---

## 🌐 Live Site

**[athavan.gg](https://athavan.gg)**

---

## The Concept

Most portfolio sites look the same. This one doesn't.

The idea came from seeing Persona 3-themed portfolios circulating on Instagram — developers building sites that replicate a game's UI as a portfolio shell. The execution made the work memorable in a way that a standard `firstname.com` never could.

SSBU was the natural choice. The game's UI has a clear information hierarchy, distinct screen types for different content, and a visual language that's immediately recognizable. Every section of a portfolio — About, Projects, Blog, Resume, Contact — maps cleanly onto a screen that already exists in the game.

The result is a portfolio that shows personality and technical execution at the same time.

---

## Screen Mapping

| SSBU Menu | Portfolio Section | Screen Replicated |
|---|---|---|
| **Smash** | About | Fighter Select / Character Profile |
| **Spirits** | Projects | Spirit Collection |
| **Games & More** | Blog | List of posts; each article is its own page |
| **Vault** | Resume | Archive Screen |
| **Online** | Contact | Matchmaking Lobby |
| **Build Story** | This project | Patch Notes / Dev Log |

---

## Features

| Feature | Description |
|---|---|
| 🎮 **Fighter Profile** | About page as a move set — four strengths, each backed by a real result |
| 👻 **Spirit Collection** | All projects in one grid; pick one to see what it does, my role, and its status |
| 🗂 **Vault** | Resume on one sheet — one line per job until you open it, with a downloadable PDF |
| 🌐 **Matchmaking Lobby** | Contact page with my preferred rules, one large Email button, a copy-address button, LinkedIn and GitHub |
| 📱 **Pocket Menu** | On phones, the Smash menu stands upright and each tile grows into its page |
| 🔗 **athavan.gg** | Custom `.gg` domain — a nod to the game that inspired it |

---

## Mobile Experience

The desktop layout doesn't translate to mobile — and rather than force it, the mobile experience was designed separately as its own thing.

Mobile visitors get:

1. **Unlock sequence** — "New challenger approaching", tap to unlock, white flash
2. **The menu, upright** — the same five tiles as the desktop menu, with my photo on About
3. **Tiles that grow into pages** — and shrink back when you return; the phone's back button works too
4. **Stage-select projects** — thumbnails stay under your thumb while the details change above
5. **A real address for every page** — a link to one page skips the intro

sessionStorage remembers the unlock, so the intro plays once per visit.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | CSS Modules + custom SSBU design tokens |
| Animation | Framer Motion |
| Routing | React Router |
| Hosting | Vercel |
| Domain | Cloudflare (athavan.gg) |

---

## Design Tokens

All SSBU visual fidelity is anchored to a shared token file:

```css
:root {
  --ssbu-bg-primary: #0a0a1a;
  --ssbu-bg-panel: #12122a;
  --ssbu-gold: #f5c518;
  --ssbu-gold-light: #ffe066;
  --ssbu-red: #cc2200;
  --ssbu-blue: #1a4fff;
  --ssbu-glow: 0 0 16px rgba(245, 197, 24, 0.7);
  --ssbu-font-display: 'Rajdhani', sans-serif;
  --ssbu-font-body: 'Exo 2', sans-serif;
}
```

Nintendo IP assets are isolated in `/src/assets/nintendo/` for clean replaceability if needed.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/atgko/athavan-gg.git
cd athavan-gg
npm install
```

### Run Locally

```bash
npm run dev
```

Open `http://localhost:5173` to see it running.

### Build for Production

```bash
npm run build
```

---

## Project Structure

```
/
├── public/
│   └── resume.pdf
├── src/
│   ├── assets/
│   │   ├── nintendo/        # SSBU visual assets (isolated)
│   │   └── personal/        # Photos and custom art
│   ├── components/
│   │   ├── HomeScreen/
│   │   ├── FighterCard/
│   │   ├── SpiritsGrid/
│   │   ├── VaultScreen/
│   │   ├── OnlineLobby/
│   │   └── BuildStory/
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Blog.jsx
│   │   ├── Resume.jsx
│   │   ├── Contact.jsx
│   │   └── BuildStory.jsx
│   ├── styles/
│   │   └── ssbu-tokens.css
│   └── App.jsx
├── CLAUDE.md
├── package.json
└── vite.config.js
```

---

## Design Decisions Worth Knowing

These were deliberate choices — not limitations:

**Desktop-first, mobile-separate.** The SSBU UI is a desktop experience by design — complex layouts, hover states, and precise visual chrome that doesn't survive a viewport squeeze. Rather than degrade it, mobile gets its own purpose-built experience with the same personality.

**Maximum fidelity over loose inspiration.** The goal was always to replicate SSBU screens, not just theme a portfolio with gold colors. Each page was built by studying the actual game UI and matching its information hierarchy, not just its palette.

**Nintendo assets isolated by design.** All IP-adjacent assets live in a single folder. If they ever need to come out, the structure accommodates it without a refactor.

**`.gg` domain.** A deliberate choice — `.gg` is the standard gaming domain ("good game") and signals the portfolio's personality before anyone clicks a link.

**CLAUDE.md included in repo.** The project was built with Claude Code. The `CLAUDE.md` brief lives in the repo as documentation of the build process and a reference for anyone curious about AI-assisted development workflows.

---

## Roadmap

**Phase 1 — Desktop (Complete)** All six pages, SSBU-faithful UI, Vercel deploy, custom domain

**Phase 2 — Mobile (Complete)** Unlock sequence, upright menu, tiles that grow into pages

**Phase 3 — Build Story page (Complete)** Behind-the-scenes page documenting the inspiration, process, and tech decisions

**Phase 4 — Polish (Complete)** Home screen photo, additional project Spirit cards, resume PDF, vignette on fighter photo

---

## Background

This project started as a Claude Code familiarization exercise during my MSIS program at the University of Utah. The scope was deliberately constrained — one portfolio site, built iteratively across focused sessions — to learn how to work effectively with AI coding tools before applying them to more complex projects.

It turned into something I'm genuinely proud of.

The Persona 3 portfolio trend on Instagram showed that a game-themed portfolio could be both technically credible and immediately memorable. SSBU was the right choice for me — I know the UI well, the screen types map cleanly to portfolio sections, and the `.gg` domain was available.

Every design decision in this codebase came from asking: *does this look like the actual game?* If the answer was no, it wasn't done yet.

---

## PM Portfolio Context

athavan.gg is one artifact in a broader portfolio built during the University of Utah MSIS program. Other projects include:

- **[Wayfound](https://github.com/atgko/wayfound)** — AI adventure planning agent for the Mountain West
- **PocketBeane** — AI fantasy sports GM assistant
- **[Chalk](https://github.com/atgko/chalk)** — capstone project: keeps course syllabi current from term to term and drafts course materials

---

## Connect

**Athavan Elangko**
[athavan.gg](https://athavan.gg) · [github.com/atgko](https://github.com/atgko) · [LinkedIn](https://linkedin.com/in/athavan-elangko)
